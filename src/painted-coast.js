// B-298 Küstenwache (Bauvorlage docs/design/elemente/Karte-Kuestenwacht.md): bewegte Figuren über der gemalten Szene
// (src/scenes/coast-scene.js, die Szene selbst rastert painted-pirates.js) und Boote unter den Gegnern im Wasser.
// Nur Zeichnen, keine Spiel-Logik. Koordinaten: Rahmen-px; ctx steht im Feld (0,0 = Feldecke), wie bei drawPirateMotion.
// Werte der Bewegung: COAST_MOTION und COAST_BOAT (config.js). reduced: alles in Anfangslage (siehe coastPose).
import { FRAME_MARGIN, COAST_MOTION as M, COAST_BOAT as B, ENEMY_TYPES } from './config.js';
import { parseFigure, drawElements, boxOf } from './svg-figure.js';
import { COAST_FIGURES, COAST_POSITIONS } from './scenes/coast-scene.js';
import { COAST_GHOST_FIGURES, COAST_GHOST_POSITIONS } from './scenes/coast-ghost-scene.js';
import { inBoatWater } from './game.js';
import { facingFor } from './enemy-fx.js';
import { enemyFootY } from './render-enemies.js';

const RAD = Math.PI / 180;
const TWO_PI = 2 * Math.PI;
const frac = (v) => ((v % 1) + 1) % 1;
// Hub 0 -> 1 -> 0 (Kosinus) zur Zeit t in s mit voller Periode period
const swing01 = (t, period) => (1 - Math.cos((TWO_PI * t) / period)) / 2;
const lerp = (a, b, k) => a + (b - a) * k;
// Dreieck 0 -> 1 -> 0 mit Spitze bei peak (Anteil), linear
const tri = (u, peak) => (u < peak ? u / peak : (1 - u) / (1 - peak));
// Schlüssel [Anteil, v1, v2, ...] linear lesen; vor dem ersten und nach dem letzten Schlüssel null
function keyAt(keys, u) {
  if (u < keys[0][0] || u >= keys[keys.length - 1][0]) return null;
  let i = 0;
  while (u >= keys[i + 1][0]) i++;
  const k = (u - keys[i][0]) / (keys[i + 1][0] - keys[i][0]);
  return keys[i].slice(1).map((v, j) => lerp(v, keys[i + 1][j + 1], k));
}

// Lage einer Figur der Klasse klass zur Zeit tt (s, schon um die Phase verschoben).
// Rückgabe { dx, dy, sx, sy, alpha, rot } (Versatz Rahmen-px, Maßstab um den Pivot der Figur, Deckkraft, Drehung in Grad)
// oder null, wenn die Figur gerade unsichtbar ist. schaumDir: Richtung der Figur (Grad), der Schaum zieht in ihr.
export function coastPose(klass, tt, reduced = false, schaumDir = 0) {
  const P = { dx: 0, dy: 0, sx: 1, sy: 1, alpha: 1, rot: 0 };
  const t = reduced ? 0 : tt;
  switch (klass) {
    case 'bob': P.dy = -M.bob.amp * swing01(t, M.bob.period); return P;
    case 'curl': P.dx = M.curl.offset + M.curl.swing * swing01(t, M.curl.period); return P;
    case 'wave': { const k = swing01(t, M.wave.period); P.sx = lerp(1, M.wave.scale[0], k); P.sy = lerp(1, M.wave.scale[1], k); return P; }
    case 'spin': P.rot = 360 * frac(t / M.spin.period); return P;
    case 'rise': {
      if (reduced) { P.alpha = M.rise.still; return P; }
      const u = frac(t / M.rise.period), s = lerp(M.rise.scale[0], M.rise.scale[1], u);
      P.dx = M.rise.shift[0] * u; P.dy = M.rise.shift[1] * u; P.sx = P.sy = s; P.alpha = M.rise.alpha * tri(u, M.rise.peak);
      return P;
    }
    case 'drift2': { const k = swing01(t, M.drift2.period); P.dx = M.drift2.shift[0] * k; P.dy = M.drift2.shift[1] * k; return P; } // B-299: langsamerer Nebel
    case 'drift': { const k = swing01(t, M.drift.period); P.dx = M.drift.shift[0] * k; P.dy = M.drift.shift[1] * k; return P; }
    case 'flick': { const k = swing01(t, M.flick.period); P.sx = lerp(1, M.flick.scale[0], k); P.sy = lerp(1, M.flick.scale[1], k); return P; }
    case 'ember': {
      if (reduced) return null;
      const u = frac(t / M.ember.period);
      P.dx = M.ember.shift[0] * u; P.dy = M.ember.shift[1] * u; P.alpha = tri(u, M.ember.peak);
      return P;
    }
    case 'flash': {
      if (reduced) return null;
      const u = frac(t / M.flash.period);
      if (u >= M.flash.on) return null;
      P.sx = P.sy = lerp(1, M.flash.grow, u / M.flash.on);
      return P;
    }
    case 'puffa': {
      if (reduced) return null;
      const u = frac(t / M.puffa.period);
      P.dx = M.puffa.shift[0] * u; P.dy = M.puffa.shift[1] * u; P.sx = P.sy = lerp(M.puffa.scale[0], M.puffa.scale[1], u);
      P.alpha = M.puffa.alpha * tri(u, M.puffa.peak);
      return P;
    }
    case 'ball': {
      if (reduced) return null;
      const u = frac(t / M.ball.period);
      if (u >= M.ball.fall) return null;
      P.dy = -M.ball.height * (1 - u / M.ball.fall);
      return P;
    }
    case 'splash': {
      if (reduced) return null;
      const v = keyAt(M.splash.keys, frac(t / M.splash.period));
      if (!v) return null;
      [P.alpha, P.sx, P.sy] = v;
      return P;
    }
    case 'ring': {
      const u = frac(t / M.ring.period), e = 1 - (1 - u) * (1 - u); // ease-out
      P.sx = P.sy = lerp(M.ring.scale[0], M.ring.scale[1], e); P.alpha = lerp(M.ring.alpha[0], M.ring.alpha[1], e);
      return P;
    }
    case 'schaum': {
      const k = swing01(t, M.schaum.period);
      P.dx = M.schaum.shift * k * Math.cos(schaumDir * RAD); P.dy = M.schaum.shift * k * Math.sin(schaumDir * RAD);
      P.alpha = lerp(M.schaum.alpha[0], M.schaum.alpha[1], k);
      return P;
    }
    case 'glitzer': P.alpha = lerp(M.glitzer.alpha[0], M.glitzer.alpha[1], swing01(t, M.glitzer.period)); return P;
    case 'gull': {
      const u = frac(t / M.gull.period), n = M.gull.path.length - 1, i = Math.min(n - 1, Math.floor(u * n)), k = u * n - i;
      P.dx = lerp(M.gull.path[i][0], M.gull.path[i + 1][0], k); P.dy = lerp(M.gull.path[i][1], M.gull.path[i + 1][1], k);
      return P;
    }
    case 'leap': {
      if (reduced) return null;
      const v = keyAt(M.leap.keys, frac(t / M.leap.period));
      if (!v) return null;
      [P.dy, P.rot, P.alpha] = v;
      return P;
    }
    case 'swing': P.rot = reduced ? 0 : -M.swing.deg + 2 * M.swing.deg * swing01(t, M.swing.period); return P;
    case 'walk': P.dy = M.walk.shift * swing01(t, M.walk.period); return P;
    case 'licht': // B-333: Alvas Lichtschein pulsiert und wippt mit Käfig und Schiff (bob)
      P.dy = -M.bob.amp * swing01(t, M.bob.period);
      P.alpha = reduced ? M.licht.still : lerp(M.licht.alpha[0], M.licht.alpha[1], swing01(t, M.licht.period));
      return P;
    default: return P; // 'static'
  }
}

// B-299: Look der Figuren und Boote: false = Normal, true = Albtraum (Geisterflotte); der Renderer setzt ihn je Frame
let ghost = false;
export function setCoastGhost(on) { ghost = !!on; }
const parsedBy = { false: null, true: null };
function figures() {
  if (!parsedBy[ghost]) {
    const parsed = { els: {}, box: {} };
    for (const [name, svg] of Object.entries(ghost ? COAST_GHOST_FIGURES : COAST_FIGURES)) {
      const els = parseFigure(svg).all;
      parsed.els[name] = els;
      parsed.box[name] = els.length ? boxOf(els) : [0, 0, 0, 0];
    }
    parsedBy[ghost] = parsed;
  }
  return parsedBy[ghost];
}

// Eine Figur mit Lage P zeichnen: Ursprung der Figur bei (x, y) plus Versatz, dann Drehung/Spiegelung/Skala der Platzierung
// (rot, mirror, scale), dann die Bewegung um pivot (Figurkoordinaten)
function drawPosed(ctx, name, x, y, rot, mirror, scale, P, pivot = [0, 0]) {
  drawElsPosed(ctx, figures().els[name], x, y, rot, mirror, scale, P, pivot);
}
function drawElsPosed(ctx, els, x, y, rot, mirror, scale, P, pivot) {
  if (!els || !(P.alpha > 0)) return;
  ctx.save();
  ctx.translate(x + P.dx, y + P.dy);
  if (rot) ctx.rotate(rot * RAD);
  if (mirror) ctx.scale(-1, 1);
  if (scale !== 1) ctx.scale(scale, scale);
  if (P.rot) { ctx.translate(pivot[0], pivot[1]); ctx.rotate(P.rot * RAD); ctx.translate(-pivot[0], -pivot[1]); }
  if (P.sx !== 1 || P.sy !== 1) { ctx.translate(pivot[0], pivot[1]); ctx.scale(P.sx, P.sy); ctx.translate(-pivot[0], -pivot[1]); }
  if (P.alpha < 1) ctx.globalAlpha *= P.alpha;
  drawElements(ctx, els);
  ctx.restore();
}

// Pivot der Bewegung je Klasse in Figurkoordinaten: Fahnentuch dreht/skaliert um die linke Kante (Mitte der Höhe), Augen um ihre Mitte
function pivotOf(klass, name) {
  if (klass === 'wave') { const b = figures().box[name]; return [b[0], (b[1] + b[3]) / 2]; }
  if (klass === 'spin') return M.spin.pivots[name] ?? [0, 0];
  return [0, 0];
}

// Figuren der Liste [Figur, x, y, Klasse, Phase, Drehung, spiegeln, Skala] in ihrer Reihenfolge; ctx in Rahmen-px
function drawList(ctx, elsOf, positions, t, reduced, pivot) {
  for (const [name, x, y, klass, phase, rot, mirror, scale] of positions) {
    const P = coastPose(klass, t - phase, reduced, rot);
    if (P && name.startsWith('nebel-band')) P.alpha *= reduced ? M.atem.still : lerp(M.atem.alpha[0], 1, swing01(t - phase, M.atem.period)); // Nebelbänder atmen
    if (P) drawElsPosed(ctx, elsOf(name), x, y, rot, mirror, scale, P, pivot(klass, name));
  }
}
// B-333: dieselben Klassen für andere Szenen (Pirateninseln Akt II); ctx steht im Feld, elsOf(Figur) liefert die Elemente
export function drawPlacements(ctx, elsOf, positions, t, reduced = false) {
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  drawList(ctx, elsOf, positions, t, reduced, () => [0, 0]);
  ctx.restore();
}

// Alle Figuren über der Szene in der Reihenfolge der Liste (Boote, Galeone, Möwen stehen am Ende); ctx steht im Feld.
// t in s, reduced: Anfangslage (prefers-reduced-motion)
// look: Geisterflotte (Albtraum) oder Normal; ohne Angabe der mit setCoastGhost gesetzte
export function drawCoastMotion(ctx, t, reduced = false, look = ghost) {
  const before = ghost;
  ghost = !!look;
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  drawList(ctx, (name) => figures().els[name], ghost ? COAST_GHOST_POSITIONS : COAST_POSITIONS, t, reduced, pivotOf);
  ctx.restore();
  ghost = before;
}

// ---------- Gegnerboote ----------
// Fahrt des Gegners: waagerecht ('h', gespiegelt bei Fahrt nach links) oder senkrecht ('v'); groß für Bosse und Trolle
export function boatPoseOf(e, path) {
  const a = facingFor(path, e.dist);
  const horizontal = Math.abs(Math.cos(a)) >= Math.abs(Math.sin(a));
  return { dir: horizontal ? 'h' : 'v', flip: horizontal && Math.cos(a) < 0, big: (ENEMY_TYPES[e.type]?.radius ?? 0) >= B.bigRadius };
}
export const boatFigure = (pose) => `boot${pose.big ? '-gross' : ''}-${pose.dir}`;
export const wakeFigure = (pose) => `kielwasser${pose.big ? '-gross' : ''}-${pose.dir}`;

// Boot (und Kielwasser) bei (x, y) = Fußpunkt des Gegners; wake false: ohne Kielwasser (Boot liegt am Steg)
function drawBoat(ctx, pose, x, y, id, time, reduced, wake, alpha = 1) {
  const bob = coastPose('bob', time - ((id * B.bobPhase) % M.bob.period), reduced);
  ctx.save();
  if (alpha < 1) ctx.globalAlpha *= alpha;
  if (wake) {
    const k = reduced ? 0 : swing01(time, M.schaum.period);
    const W = { dx: 0, dy: 0, sx: 1, sy: 1, alpha: lerp(M.schaum.alpha[0], 1, k), rot: 0 };
    const s = M.schaum.shift * k * (pose.flip ? -1 : 1);
    if (pose.dir === 'h') W.dx = s; else W.dy = s;
    drawPosed(ctx, wakeFigure(pose), x, y - 1, 0, pose.flip, 1, W);
  }
  drawPosed(ctx, boatFigure(pose), x, y - 0.5, 0, pose.flip, 1, bob);
  ctx.restore();
}

// Boote der Gegner im Wasser und der gelandeten Gegner am Steg (blenden aus), vom Renderer pro Frame verwaltet.
// Je Gegner-Id { pose, x, y, left } (left = Spielzeit der Landung oder null)
const boats = new Map();
let boatTime = 0;
// Boote nachführen (einmal pro Frame vor den Figuren); pathOf(e) liefert den Weg des Gegners
export function trackBoats(state, pathOf) {
  if (state.time < boatTime) boats.clear(); // neues Spiel
  boatTime = state.time;
  const alive = new Set();
  for (const e of state.enemies) {
    alive.add(e.id);
    if (e.hidden) continue;
    if (inBoatWater(state, e)) boats.set(e.id, { pose: boatPoseOf(e, pathOf(e)), x: e.x, y: enemyFootY(e), left: null });
    else { const b = boats.get(e.id); if (b && b.left === null) b.left = state.time; }
  }
  for (const [id, b] of boats) if (!alive.has(id) || (b.left !== null && state.time - b.left >= B.fade)) boats.delete(id);
}
// Boote gelandeter Gegner (ohne Gegner, Kielwasser aus), Deckkraft 1 -> 0 in B.fade s
export function drawLandedBoats(ctx, state, reduced = false) {
  for (const [id, b] of boats) {
    if (b.left === null) continue;
    drawBoat(ctx, b.pose, b.x, b.y, id, state.time, reduced, false, 1 - (state.time - b.left) / B.fade);
  }
}
// Boot unter einem Gegner im Wasser (vor drawEnemy aufrufen); path: Weg des Gegners
export function drawBoatUnder(ctx, e, path, time, reduced = false) {
  drawBoat(ctx, boatPoseOf(e, path), e.x, enemyFootY(e), e.id, time, reduced, true);
}

// ---------- Einschläge im Wasser ----------
// Kanonentreffer im Wasser (Explosion der Kanone auf einer Meer-Kachel): Fontäne und Ring an (x, y + hit.dy), je Effekt einmal
const splashes = [];
let splashTime = 0;
const seen = new WeakSet();
export function trackSplashes(state, reduced = false) {
  if (state.time < splashTime) splashes.length = 0; // neues Spiel
  splashTime = state.time;
  for (const fx of state.effects || []) {
    if (fx.kind !== 'explosion' || fx.meteor || seen.has(fx)) continue;
    seen.add(fx);
    if (!reduced && inBoatWater(state, fx)) splashes.push({ x: fx.x, y: fx.y + B.hit.dy, t0: state.time });
  }
  for (let i = splashes.length - 1; i >= 0; i--) if (state.time - splashes[i].t0 >= B.hit.life) splashes.splice(i, 1);
}
export function drawSplashes(ctx, state) {
  for (const s of splashes) {
    const age = state.time - s.t0;
    const f = coastPose('splash', age + M.splash.keys[0][0] * M.splash.period);
    if (f) drawPosed(ctx, 'fontaene', s.x, s.y, 0, 0, 1, f);
    drawPosed(ctx, 'ring', s.x, s.y, 0, 0, 1, coastPose('ring', age));
  }
}
