// B-289 Pirateninseln (Bauvorlage docs/design/elemente/Karte-Pirateninseln.md): die Szene kommt als fertige SVG des
// designers (src/scenes/pirates-scene.js). Sie wird einmal mit parseFigure gelesen, je Größe einmal mit drawElements in
// ein Offscreen-Canvas gezeichnet (statt buildPaintedSvg + Bild); pro Frame kommen nur Hai, Strudel und Kringel dazu.
// Nur Zeichnen, keine Spiel-Logik (Hai und Strudel haben noch keine Wirkung). Koordinaten: Rahmen-px.
import { VIEW_WIDTH, VIEW_HEIGHT, FRAME_MARGIN, PIRATE_MOTION, TILE, PAINTED_STYLE } from './config.js';
import { parseFigure, drawElements, GRADIENTS } from './svg-figure.js';
import { FLAG } from './render-painted.js';
import { PIRATES_SCENE, PIRATES_SHARK, PIRATES_SHARK_BITE, PIRATES_WHIRL, PIRATES_CURL, PIRATES_CURLS } from './scenes/pirates-scene.js';
import { COAST_SCENE } from './scenes/coast-scene.js';
import { COAST_GHOST_SCENE } from './scenes/coast-ghost-scene.js';
import { drawCoastMotion } from './painted-coast.js';
import { XMAS_SCENE } from './scenes/xmas-scene.js';
import { drawXmasMotion } from './painted-weihnacht.js';
import { FORK_SCENE } from './scenes/fork-scene.js';
import { FORK_NM_SCENE } from './scenes/fork-nightmare-scene.js';
import { drawForkMotion } from './painted-fork.js';
import { MEADOW_SCENE } from './scenes/meadow-scene.js';
import { MEADOW_NM_SCENE } from './scenes/meadow-nightmare-scene.js';
import { drawMeadowMotion } from './painted-meadow.js';
import { ICE_SCENE } from './scenes/ice-scene.js';
import { ICE_NM_SCENE } from './scenes/ice-nightmare-scene.js';
import { drawIceMotion } from './painted-ice.js';
import { VOLCANO_SCENE } from './scenes/volcano-scene.js';
import { VOLCANO_NM_SCENE } from './scenes/volcano-nightmare-scene.js';
import { drawVolcanoMotion } from './painted-volcano.js';
import { PIRATES_NM_SEA, PIRATES_NM_SCENE, PIRATES_NM_AURORA, PIRATES_NM_AURORA_SKY, PIRATES_NM_ORCA, PIRATES_NM_ORCA_BITE, PIRATES_NM_WHIRL,
  PIRATES_NM_CURL, PIRATES_NM_FLAKE, PIRATES_NM_FLAKES, PIRATES_NM_FLAG } from './scenes/pirates-nightmare-scene.js';

// Szenen, die als fertige SVG vorliegen (MAPS.<id>.theme.painted.scene); <name>-nm = Albtraum-Fassung (B-291)
const SCENES = { pirates: PIRATES_SCENE, 'pirates-nm': PIRATES_NM_SCENE, coast: COAST_SCENE, 'coast-nm': COAST_GHOST_SCENE, xmas: XMAS_SCENE, fork: FORK_SCENE, 'fork-nm': FORK_NM_SCENE, meadow: MEADOW_SCENE, 'meadow-nm': MEADOW_NM_SCENE, ice: ICE_SCENE, 'ice-nm': ICE_NM_SCENE, volcano: VOLCANO_SCENE, 'volcano-nm': VOLCANO_NM_SCENE }; // B-299: coast-nm = Geisterflotte; B-298: coast = Küstenwache (Figuren in painted-coast.js)
// B-291: Szenen mit eigenem Meer: Wasser der Szene ist durchsichtig, dazwischen liegt die Polarlicht-Spiegelung
const SEAS = { 'pirates-nm': PIRATES_NM_SEA };
// Name der Szene für den Look ('normal' | 'nightmare'); ohne Albtraum-Fassung die normale Szene
export const sceneFor = (name, look = 'normal') => (look === 'nightmare' && SCENES[`${name}-nm`] ? `${name}-nm` : name);
// Hat die Szene ein eigenes Meer (dann zeichnet der Aufrufer Meer und Polarlicht unter das gerasterte Bild)?
export const hasUnderlay = (name) => !!SEAS[name];
const isNm = (look) => look === 'nightmare';
let parsed = null; // einmal beim ersten Gebrauch lesen
// viewBox [x, y, Breite, Höhe] einer SVG (Rasterfläche des Polarlichts)
const viewBoxOf = (svg) => svg.match(/viewBox="([^"]+)"/)[1].trim().split(/[\s,]+/).map(Number);
function whirlParts(svg) {
  const w = parseFigure(svg);
  return { body: w.groups.filter((g) => g.name === 'main').flatMap((g) => g.els), eyes: [w.groups.find((g) => g.name === 'eye0').els, w.groups.find((g) => g.name === 'eye1').els] };
}
function figures() {
  if (!parsed) {
    const whirl = whirlParts(PIRATES_WHIRL);
    const nmWhirl = whirlParts(PIRATES_NM_WHIRL);
    const orca = parseFigure(PIRATES_NM_ORCA);
    const nmFlag = parseFigure(PIRATES_NM_FLAG);
    parsed = {
      scenes: {},
      shark: parseFigure(PIRATES_SHARK).all,
      sharkBite: parseFigure(PIRATES_SHARK_BITE).all,
      whirlBody: whirl.body,
      eyes: whirl.eyes,
      curl: parseFigure(PIRATES_CURL).all,
      flag: parseFigure(FLAG.svg).all,
      // B-291 Albtraum: Orca (ohne/mit Fontäne spout), Eisloch, weiße Kringel, Flocke, Polarlicht, Meer
      nm: {
        shark: orca.groups.filter((g) => g.name !== 'spout').flatMap((g) => g.els),
        spout: orca.groups.filter((g) => g.name === 'spout').flatMap((g) => g.els),
        sharkBite: parseFigure(PIRATES_NM_ORCA_BITE).all,
        whirlBody: nmWhirl.body,
        eyes: nmWhirl.eyes,
        curl: parseFigure(PIRATES_NM_CURL).all,
        flake: parseFigure(PIRATES_NM_FLAKE).all,
        flag: nmFlag.groups.map((g) => ({ cloth: g.name === 'cloth', els: g.els })), // Reihenfolge wie im SVG
        aurora: { all: parseFigure(PIRATES_NM_AURORA).all, viewBox: viewBoxOf(PIRATES_NM_AURORA) },
        sky: { all: parseFigure(PIRATES_NM_AURORA_SKY).all, viewBox: viewBoxOf(PIRATES_NM_AURORA_SKY) },
      },
    };
  }
  return parsed;
}
export function sceneElements(name) {
  const f = figures();
  if (!SCENES[name]) return null;
  return (f.scenes[name] ??= parseFigure(SCENES[name]).all);
}
// Meer-Element der Szene: eigenes Meer (SEAS) oder das erste Element der Szene
function seaOf(name) {
  if (!SCENES[name]) return null;
  return SEAS[name] ? (figures().scenes[`${name}:sea`] ??= parseFigure(SEAS[name]).all[0]) : sceneElements(name)[0];
}
// Meer-Verlauf über die Fläche box [x0, y0, x1, y1] (Rahmen-px), außerhalb des Verlaufs geklemmt
function fillSea(ctx, sea, box) {
  if (!(sea?.grad && GRADIENTS[sea.grad] && typeof ctx.createLinearGradient === 'function')) return;
  const [, y0, , y1] = sea.box;
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  if (!g) return;
  for (const [o, c] of GRADIENTS[sea.grad].stops) g.addColorStop(o, c);
  ctx.fillStyle = g;
  ctx.fillRect(box[0], box[1], box[2] - box[0], box[3] - box[1]);
}

// Szene zeichnen: ctx steht so, dass Rahmen-px passen (0,0 = Canvas-Ecke). Vorab das Meer über die ganze Fläche
// (gleicher Verlauf wie das erste rect der Szene, außerhalb geklemmt), damit bei hohen Fenstern kein Streifen bleibt.
// flags: Wellenfahnen der gebauten Szene (buildPaintedScene(...).flags, Entwurfs-px ab Feldecke), Tuch und Mast wie auf
// allen Karten (FLAG aus render-painted.js); die Zahl zeichnet render.js darüber.
// B-291: water false = Szenen mit eigenem Meer (SEAS) ohne Meer und Polarlicht (Wasser bleibt durchsichtig, der Aufrufer
// zeichnet beides pro Frame darunter); sonst Meer und Polarlicht still darunter.
export function drawSceneOn(ctx, name, box, flags = [], { water = true } = {}) {
  const els = sceneElements(name);
  if (!els) return false;
  if (water || !SEAS[name]) fillSea(ctx, seaOf(name), box);
  if (water && SEAS[name]) drawAurora(ctx, 0, true);
  drawElements(ctx, els);
  if (SEAS[name]) return true; // B-291: Albtraum-Szene: Nordsee-Fahne weht pro Frame (drawPirateMotion)
  const k = TILE / PAINTED_STYLE.unit; // Entwurfs-px -> Rahmen-px
  for (const fl of flags) {
    if (fl.kind !== 'flag') continue;
    ctx.save();
    ctx.translate(FRAME_MARGIN + fl.tx * k, FRAME_MARGIN + fl.ty * k);
    ctx.scale(fl.s * k, fl.s * k);
    drawElements(ctx, figures().flag);
    ctx.restore();
  }
  return true;
}

// Rasterung (nur Browser): Canvas width x height Geräte-px; der Spiel-Canvas (w x h Geräte-px) liegt darin ab (l, t).
export async function rasterizeScene(name, { width, height }, { w, h, l, t }, flags = []) {
  if (typeof document === 'undefined' || !SCENES[name]) return null;
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.round(width));
  cv.height = Math.max(1, Math.round(height));
  const ctx = cv.getContext('2d');
  const sx = w / VIEW_WIDTH, sy = h / VIEW_HEIGHT;
  ctx.setTransform(sx, 0, 0, sy, l, t);
  drawSceneOn(ctx, name, [-l / sx, -t / sy, (cv.width - l) / sx, (cv.height - t) / sy], flags, { water: false });
  return cv;
}
// B-291: Meer unter ein gerastertes Bild ohne Meer (Szenen mit eigenem Meer), z. B. #backdrop; b: Canvas width x height
// Geräte-px, der Spiel-Canvas (w x h Geräte-px) liegt darin ab (l, t). Polarlicht nicht (das bewegt sich, siehe drawUnderlay).
export function drawSeaRaster(b, name, { width, height }, { w, h, l, t }) {
  if (!SEAS[name]) return false;
  const sx = w / VIEW_WIDTH, sy = h / VIEW_HEIGHT;
  b.save();
  b.setTransform(sx, 0, 0, sy, l, t);
  fillSea(b, seaOf(name), [-l / sx, -t / sy, (width - l) / sx, (height - t) / sy]);
  b.restore();
  return true;
}

// Vorschaubild (Startmenü): Szene plus Hai, Strudel und Kringel still in Ruhepose; ctx in Rahmen-px (0,0 = Canvas-Ecke)
// B-291: Albtraum-Szene (<name>-nm) mit Orca, Eisloch, Polarlicht und Schnee still
export function drawSceneThumb(ctx, name) {
  if (!drawSceneOn(ctx, name, [0, 0, VIEW_WIDTH, VIEW_HEIGHT])) return false;
  ctx.save();
  ctx.translate(FRAME_MARGIN, FRAME_MARGIN);
  if (name === 'coast' || name === 'coast-nm') drawCoastMotion(ctx, 0, true, name === 'coast-nm'); // B-298: Küstenwache, Figuren in Anfangslage
  else if (name === 'fork' || name === 'fork-nm') drawForkMotion(ctx, 0, true, name === 'fork-nm'); // Erntefest: Figuren in Anfangslage
  else if (name === 'meadow' || name === 'meadow-nm') drawMeadowMotion(ctx, 0, true, name === 'meadow-nm'); // Wiese neu: Figuren in Anfangslage
  else if (name === 'ice' || name === 'ice-nm') drawIceMotion(ctx, 0, true, name === 'ice-nm'); // Eiswelt neu: Figuren in Anfangslage
  else if (name === 'volcano' || name === 'volcano-nm') drawVolcanoMotion(ctx, 0, true, name === 'volcano-nm'); // Vulkan neu: Figuren in Anfangslage
  else if (name === 'xmas') drawXmasMotion(ctx, 0, true); // B-303b: Weihnachtsdorf, Lichter und Schnee in Ruhe
  else drawPirateMotion(ctx, 0, true, null, SEAS[name] ? 'nightmare' : 'normal');
  ctx.restore();
  return true;
}
// Vorschaubild rastern (nur Browser): ganzer Canvas VIEW_WIDTH x VIEW_HEIGHT mal scale, wie rasterizePainted
export async function rasterizeSceneThumb(name, scale) {
  if (typeof document === 'undefined' || !SCENES[name]) return null;
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.round(VIEW_WIDTH * scale));
  cv.height = Math.max(1, Math.round(VIEW_HEIGHT * scale));
  const ctx = cv.getContext('2d');
  ctx.scale(scale, scale);
  drawSceneThumb(ctx, name);
  return cv;
}
// Grundfarbe einer Szene (erste Farbe des Meer-Verlaufs), z. B. bis ein Vorschaubild fertig ist; null ohne Szene
export function sceneGround(name) {
  const sea = seaOf(name);
  return sea?.grad ? GRADIENTS[sea.grad].stops[0][1] : sea?.fill ?? null;
}

// Hub einer Schwingung (0 -> amp -> 0) zur Zeit t in s, ease-in-out wie im Entwurf (Kosinus)
const swing = (t, period, amp) => (amp * (1 - Math.cos((2 * Math.PI * t) / period))) / 2;

// Fortschritt des Sprungs 0..1..0: bis zum Zuschnappen (snap s) hoch, danach bis life s zurück (je Viertel-Sinus)
export function biteLift(bite) {
  const t = bite.t ?? bite.u * (bite.life ?? 1), life = bite.life ?? 1, tp = bite.snap ?? life / 2;
  if (t <= 0 || t >= life) return 0;
  return t < tp ? Math.sin((Math.PI / 2) * (t / tp)) : Math.cos((Math.PI / 2) * ((t - tp) / (life - tp)));
}
// Maul offen: openLead s vor dem Zuschnappen bis zum Zuschnappen (danach normale Figur)
export function biteOpen(bite, reduced = false) {
  if (!bite || reduced) return false;
  const tp = bite.snap ?? (bite.life ?? 1) / 2;
  return bite.t >= tp - PIRATE_MOTION.shark.openLead && bite.t < tp;
}
// Lage des Hais (Rahmen-px) zur Zeit t; bite: laufender Biss { t, life, snap, x, y } (Gegner in Feld-px) oder null.
// Biss: vom Ruheplatz zum Gegner (Kopf biteDy unter ihm), Höhepunkt beim Zuschnappen, und zurück; reduced: kein Sprung.
export function sharkPose(t, reduced = false, bite = null) {
  const S = PIRATE_MOTION.shark;
  const [hx, hy] = S.anchor;
  const rest = [hx, hy - (reduced ? 0 : swing(t, S.period, S.bob))];
  if (!bite || reduced) return rest;
  const k = biteLift(bite);
  const tx = bite.x + FRAME_MARGIN, ty = bite.y + FRAME_MARGIN + S.biteDy;
  return [rest[0] + (tx - rest[0]) * k, rest[1] + (ty - rest[1]) * k];
}

// Hai, Strudel und Kringel; ctx steht im Feld (0,0 = Feldecke, Rahmen-px minus FRAME_MARGIN). reduced: Anfangslage.
// bite: laufender Biss des Hais (siehe sharkPose). B-291: look 'nightmare' = Orca, Eisloch, weiße Kringel, darüber
// Polarlicht-Saum und Schnee (gleiche Anker und Zeiten).
export function drawPirateMotion(ctx, t, reduced = false, bite = null, look = 'normal') {
  const f = figures();
  const F = isNm(look) ? f.nm : f;
  const M = PIRATE_MOTION;
  const tt = reduced ? 0 : t;
  const wave = (ph) => (reduced ? 0 : swing(tt - (M.curl.phases[ph] ?? 0), M.curl.period, M.curl.swing)); // CSS: Verzögerung negativ
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  // Kringel: schwingen waagrecht, Versatz je Phase
  for (const [x, y, ph] of PIRATES_CURLS) {
    ctx.save();
    ctx.translate(x + wave(ph), y);
    drawElements(ctx, F.curl);
    ctx.restore();
  }
  // Strudel: Körper steht, Augen drehen um ihre Mitte
  const [wx, wy] = M.whirl.anchor;
  ctx.save();
  ctx.translate(wx, wy);
  drawElements(ctx, F.whirlBody);
  const a = (2 * Math.PI * ((tt / M.whirl.spin) % 1));
  M.whirl.eyes.forEach(([ex, ey], i) => {
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate(a);
    ctx.translate(-ex, -ey);
    drawElements(ctx, F.eyes[i]);
    ctx.restore();
  });
  ctx.restore();
  if (isNm(look)) drawNmFlag(ctx, tt, F.flag);
  ctx.restore();
  // Hai in Ruhe unter den Figuren; springt er (Biss, ohne reduced motion), zeichnet ihn render.js über den Figuren
  if (!sharkLeaps(bite, reduced)) drawShark(ctx, t, reduced, bite, look);
  if (isNm(look)) {
    drawAuroraSky(ctx, t, reduced);
    drawSnow(ctx, t, reduced);
  }
}

// Springt der Hai gerade (dann liegt er über den Gegnern, damit das Zuschnappen sichtbar ist)?
export function sharkLeaps(bite, reduced = false) {
  return !!bite && !reduced;
}

// Hai: wippt nach oben und zurück, um den Anker auf scale vergrößert; beim Biss Sprung zum Gegner, Maul kurz offen.
// ctx steht im Feld wie bei drawPirateMotion. B-291 Albtraum: Orca mit Fontäne (spoutPose), Biss-Pose des Orcas.
export function drawShark(ctx, t, reduced = false, bite = null, look = 'normal') {
  const f = figures(), S = PIRATE_MOTION.shark;
  const F = isNm(look) ? f.nm : f;
  const [px, py] = sharkPose(reduced ? 0 : t, reduced, bite);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  ctx.translate(px, py);
  ctx.scale(S.scale, S.scale);
  const open = biteOpen(bite, reduced);
  drawElements(ctx, open ? F.sharkBite : F.shark);
  const sp = isNm(look) && !open ? spoutPose(t, reduced) : null;
  if (sp && sp.alpha > 0) {
    const [ox, oy] = PIRATE_MOTION.nm.spout.origin;
    ctx.globalAlpha *= sp.alpha;
    ctx.translate(ox, oy);
    ctx.scale(sp.sx, sp.sy);
    ctx.translate(-ox, -oy);
    drawElements(ctx, F.spout);
  }
  ctx.restore();
}

// ---------- B-291: Albtraum „Eisige Nordsee“ (Fontäne, Polarlicht, Schnee) ----------
// Maßstab des Fahnentuchs zur Zeit t: pendelt je period s pro Richtung (Sinus) von [1, 1] zu scale
export function flagClothScale(t) {
  const F = PIRATE_MOTION.nm.flag, k = swing(t, 2 * F.period, 1);
  return [1 + (F.scale[0] - 1) * k, 1 + (F.scale[1] - 1) * k];
}
// Nordsee-Fahne am Fuß; ctx in Rahmen-px. Das Tuch weht um pivot, Mast und Eiszapfen stehen
function drawNmFlag(ctx, t, parts) {
  const F = PIRATE_MOTION.nm.flag, [sx, sy] = flagClothScale(t), [px, py] = F.pivot;
  ctx.save();
  ctx.translate(F.foot[0], F.foot[1]);
  for (const p of parts) {
    if (!p.cloth) { drawElements(ctx, p.els); continue; }
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(sx, sy);
    ctx.translate(-px, -py);
    drawElements(ctx, p.els);
    ctx.restore();
  }
  ctx.restore();
}
// Fontäne zur Zeit t (s): Schlüssel [Anteil, Deckkraft, Maßstab x, Maßstab y] linear, nach dem letzten unsichtbar;
// reduced: unsichtbar. Rückgabe { alpha, sx, sy }.
export function spoutPose(t, reduced = false) {
  const P = PIRATE_MOTION.nm.spout;
  if (reduced) return { alpha: 0, sx: P.keys[0][2], sy: P.keys[0][3] };
  const u = (((t / P.period) % 1) + 1) % 1;
  const last = P.keys[P.keys.length - 1];
  if (u >= last[0]) return { alpha: 0, sx: last[2], sy: last[3] };
  let i = 0;
  while (u >= P.keys[i + 1][0]) i++;
  const [u0, a0, x0, y0] = P.keys[i], [u1, a1, x1, y1] = P.keys[i + 1];
  const k = (u - u0) / (u1 - u0);
  return { alpha: a0 + (a1 - a0) * k, sx: x0 + (x1 - x0) * k, sy: y0 + (y1 - y0) * k };
}
// Polarlicht-Lage (def = PIRATE_MOTION.nm.aurora bzw. .sky): pendelt je period s pro Richtung (Sinus) zwischen alpha[0]
// ohne Versatz und alpha[1] mit Versatz shift; reduced: stillAlpha ohne Versatz. Rückgabe { alpha, dx, dy } (Rahmen-px).
export function auroraPose(def, t, reduced = false) {
  if (reduced) return { alpha: PIRATE_MOTION.nm.stillAlpha, dx: 0, dy: 0 };
  const k = swing(t, 2 * def.period, 1);
  if (!k) return { alpha: def.alpha[0], dx: 0, dy: 0 };
  return { alpha: def.alpha[0] + (def.alpha[1] - def.alpha[0]) * k, dx: def.shift[0] * k, dy: def.shift[1] * k };
}
// Lage der Schneeflocke [x, y, Maßstab, Ebene] zur Zeit t (Rahmen-px): fällt je Ebene in periods s um drift, umlaufend
// im Rahmen wrap; reduced: Startlage
export function flakePos([x, y, , layer], t, reduced = false) {
  const S = PIRATE_MOTION.nm.snow;
  const [wx, wy, ww, wh] = S.wrap;
  const u = reduced ? 0 : t / S.periods[layer];
  if (!u) return [x, y];
  const mod = (v, m) => ((v % m) + m) % m;
  return [wx + mod(x - wx + S.drift[0] * u, ww), wy + mod(y - wy + S.drift[1] * u, wh)];
}
// Bild einer Polarlicht-Ebene, einmal gerastert (nur Browser; sonst null und es wird direkt gezeichnet)
const auroraRasters = new Map();
function auroraRaster(key, fig) {
  if (auroraRasters.has(key)) return auroraRasters.get(key);
  let r = null;
  if (typeof document !== 'undefined' && fig.viewBox) {
    const [x0, y0, vw, vh] = fig.viewBox, k = PIRATE_MOTION.nm.aurora.rasterScale;
    const cv = document.createElement('canvas');
    cv.width = Math.round(vw * k);
    cv.height = Math.round(vh * k);
    const c = cv.getContext('2d');
    if (c) {
      c.setTransform(k, 0, 0, k, -x0 * k, -y0 * k);
      drawElements(c, fig.all);
      // links und rechts weich ausblenden (edgeFade Rahmen-px), damit am Szenenrand keine gerade Kante steht
      const fade = PIRATE_MOTION.nm.edgeFade * k;
      if (fade > 0 && typeof c.createLinearGradient === 'function') {
        const g = c.createLinearGradient(0, 0, cv.width, 0);
        const f = Math.min(0.5, fade / cv.width);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(f, 'rgba(0,0,0,1)');
        g.addColorStop(1 - f, 'rgba(0,0,0,1)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.globalCompositeOperation = 'destination-in';
        c.fillStyle = g;
        c.fillRect(0, 0, cv.width, cv.height);
        c.globalCompositeOperation = 'source-over';
      }
      r = { cv, x0, y0, vw, vh };
    }
  }
  auroraRasters.set(key, r);
  return r;
}
// Ebene zeichnen: ctx in Rahmen-px, mit Deckkraft und Versatz der Pose
function drawAuroraLayer(ctx, key, fig, pose) {
  ctx.save();
  ctx.globalAlpha *= pose.alpha;
  const r = auroraRaster(key, fig);
  if (r) ctx.drawImage(r.cv, r.x0 + pose.dx, r.y0 + pose.dy, r.vw, r.vh);
  else {
    ctx.translate(pose.dx, pose.dy);
    drawElements(ctx, fig.all);
  }
  ctx.restore();
}
// Polarlicht-Spiegelung im Wasser; ctx in Rahmen-px (0,0 = Canvas-Ecke)
function drawAurora(ctx, t, reduced) {
  drawAuroraLayer(ctx, 'aurora', figures().nm.aurora, auroraPose(PIRATE_MOTION.nm.aurora, t, reduced));
}
// Meer und Polarlicht-Spiegelung unter dem gerasterten Bild einer Szene mit eigenem Meer (hasUnderlay); ctx steht im Feld
// wie bei drawPirateMotion. sea false: nur das Polarlicht (Seitenzonen: das Meer liegt dort schon in #backdrop).
export function drawUnderlay(ctx, name, t, reduced = false, { sea = true } = {}) {
  if (!SEAS[name]) return false;
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  if (sea) fillSea(ctx, seaOf(name), [0, 0, VIEW_WIDTH, VIEW_HEIGHT]);
  drawAurora(ctx, t, reduced);
  ctx.restore();
  return true;
}
// Polarlicht-Saum oben; ctx steht im Feld
function drawAuroraSky(ctx, t, reduced) {
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  drawAuroraLayer(ctx, 'sky', figures().nm.sky, auroraPose(PIRATE_MOTION.nm.sky, t, reduced));
  ctx.restore();
}
// Schneefall: 40 Flocken in zwei Ebenen; ctx steht im Feld
function drawSnow(ctx, t, reduced) {
  const flake = figures().nm.flake;
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const fl of PIRATES_NM_FLAKES) {
    const [x, y] = flakePos(fl, t, reduced);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(fl[2], fl[2]);
    drawElements(ctx, flake);
    ctx.restore();
  }
  ctx.restore();
}
