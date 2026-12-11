// Eiswelt neu (Bauvorlagen docs/design/elemente/Karte-Eiswelt-Neu.md und Karte-Eiswelt-Albtraum-Neu.md): bewegte Figuren und Lichter über der
// gemalten Szene (src/scenes/ice-scene.js bzw. ice-nightmare-scene.js, die Szene selbst rastert painted-pirates.js): Frostfeuer, Fahnen,
// Rauch, Orcas, Möwen, Eisglitzer, Fensterlichter, Laternenhöfe, Schneetreiben (Albtraum: Schneesturm, Geisterfeuer, Eisaugen, Eisgeister,
// Frostfunken, Nebelhauch, Fledermäuse). Neue Klassen flacker und tauchen (ICE_MOTION); die übrigen kommen aus painted-meadow.js
// (meadowPose, das auf coastPose zurückfällt). Nur Zeichnen, keine Spiel-Logik.
// Koordinaten: Rahmen-px; ctx steht im Feld (0,0 = Feldecke). reduced: alles in Anfangslage, hideReduced-Figuren und Schnee entfallen.
import { FRAME_MARGIN, ICE_MOTION as M, ICE_NM_MOTION as MN } from './config.js';
import { parseFigure, drawElements, boxOf } from './svg-figure.js';
import { meadowPose, compactPositions } from './painted-meadow.js';
import { ICE_FIGURES, ICE_POSITIONS, ICE_WINDOWS, ICE_LAMPS } from './scenes/ice-scene.js';
import { ICE_NM_FIGURES, ICE_NM_POSITIONS, ICE_NM_WINDOWS, ICE_NM_LAMPS } from './scenes/ice-nightmare-scene.js';

const TWO_PI = 2 * Math.PI;
const lerp = (a, b, k) => a + (b - a) * k;
const frac = (v) => ((v % 1) + 1) % 1;
const swing01 = (t, period) => (1 - Math.cos((TWO_PI * t) / period)) / 2;

// Lage einer Figur der Klasse klass zur Zeit tt (s, schon um die Phase verschoben); null = unsichtbar
export function icePose(klass, tt, reduced = false) {
  const t = reduced ? 0 : tt;
  const P = { dx: 0, dy: 0, sx: 1, sy: 1, alpha: 1, rot: 0 };
  switch (klass) {
    case 'flacker': { const k = swing01(t, M.flacker.period); P.sx = lerp(1, M.flacker.sx, k); P.sy = lerp(1, M.flacker.sy, k); return P; }
    case 'tauchen': {
      const u = frac(t / M.tauchen.period), K = M.tauchen.keys;
      let i = 0;
      while (i + 2 < K.length && u > K[i + 1][0]) i++;
      const [u0, x0, y0, a0] = K[i], [u1, x1, y1, a1] = K[i + 1], k = Math.max(0, Math.min(1, (u - u0) / (u1 - u0)));
      P.dx = lerp(x0, x1, k); P.dy = lerp(y0, y1, k); P.alpha = lerp(a0, a1, k);
      return P.alpha > 1e-6 ? P : null;
    }
    default: return meadowPose(klass, tt, reduced);
  }
}

const cache = { false: null, true: null };
// Figuren je Look einmal lesen; Handy-Auswahl (compact) einmal berechnen
function dataFor(night, compact) {
  if (!cache[night]) {
    const figs = night ? ICE_NM_FIGURES : ICE_FIGURES;
    const parsed = { els: {}, box: {} };
    for (const [name, svg] of Object.entries(figs)) {
      const els = parseFigure(svg).all;
      parsed.els[name] = els;
      parsed.box[name] = els.length ? boxOf(els) : [0, 0, 0, 0];
    }
    cache[night] = { parsed, positions: { false: night ? ICE_NM_POSITIONS : ICE_POSITIONS, true: null } };
  }
  const d = cache[night];
  if (compact && !d.positions.true) d.positions.true = compactPositions(d.positions.false, (night ? MN : M).compact);
  return { parsed: d.parsed, positions: d.positions[compact ? 'true' : 'false'] };
}

// Schneeflocken [x, y, Ebene, Phase] je Look einmal berechnen (Mulberry32, steht in jedem Lauf gleich)
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const flakeCache = {};
export function iceFlakes(night) {
  if (!flakeCache[night]) {
    const S = (night ? MN : M).snow, rand = rng(S.seed), [wx, wy, ww, wh] = S.wrap;
    flakeCache[night] = S.layers.flatMap((L, i) => Array.from({ length: L.count }, () => [wx + rand() * ww, wy + rand() * wh, i, rand()]));
  }
  return flakeCache[night];
}
export function iceFlakePos([x, y, layer, ph], t, night) {
  const S = (night ? MN : M).snow, L = S.layers[layer], [wx, wy, ww, wh] = S.wrap;
  const sway = S.sway.amp * Math.sin(TWO_PI * (t / S.sway.period + ph));
  return [x + sway, wy + (((y - wy + L.speed * t) % wh) + wh) % wh];
}

function drawSnow(ctx, t, night, compact) {
  const S = (night ? MN : M).snow;
  ctx.fillStyle = S.color;
  const flakes = iceFlakes(night);
  flakes.forEach((fl, i) => {
    if (compact && S.compactKeep && i % Math.round(1 / S.compactKeep) !== 0) return;
    const [x, y] = iceFlakePos(fl, t, night), L = S.layers[fl[2]];
    ctx.globalAlpha = L.alpha;
    ctx.beginPath();
    ctx.arc(x, y, L.size / 2, 0, TWO_PI);
    ctx.fill();
  });
}

// Fensterlicht: warmer Hof um die Scheibe, flackert (Kerzen wie XMAS_MOTION.window), Laternenhöfe atmen (wie XMAS_MOTION.lamp)
function drawLights(ctx, t, reduced, night) {
  const W = (night ? MN : M).window, L = M.lamp;
  ctx.fillStyle = W.color;
  (night ? ICE_NM_WINDOWS : ICE_WINDOWS).forEach(([x, y, r], i) => {
    const k = lerp(W.alpha[0], W.alpha[1], reduced ? 0.5 : swing01(t - i * W.phase, W.period));
    for (const [m, a] of W.rings) {
      ctx.globalAlpha = a * k;
      ctx.beginPath();
      ctx.arc(x, y, r * m, 0, TWO_PI);
      ctx.fill();
    }
  });
  const kl = reduced ? 1 : lerp(L.alpha[0], L.alpha[1], swing01(t, L.period));
  ctx.fillStyle = L.color;
  for (const [x, y, r] of night ? ICE_NM_LAMPS : ICE_LAMPS) {
    for (const [m, a] of L.rings) {
      ctx.globalAlpha = a * kl;
      ctx.beginPath();
      ctx.arc(x, y, r * m, 0, TWO_PI);
      ctx.fill();
    }
  }
}

// Alles pro Frame (Nebel vor den Figuren, wie in der Bauvorlage); t in s; night: Albtraum; compact: Handy (weniger Figuren)
export function drawIceMotion(ctx, t, reduced = false, night = false, compact = false) {
  const { parsed: f, positions } = dataFor(!!night, !!compact);
  const hide = (night ? MN : M).hideReduced;
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  drawLights(ctx, t, reduced, !!night);
  for (const [name, x, y, klass, phase, scale, opacity] of positions) {
    const els = f.els[name];
    if (!els || (reduced && hide.includes(name))) continue;
    const P = icePose(klass, t - phase, reduced);
    if (!P) continue;
    if (name.startsWith('nebel-band')) P.alpha *= meadowPose('atem', t - phase, reduced).alpha; // Nebelbänder atmen
    P.alpha *= opacity;
    if (!(P.alpha > 0)) continue;
    let pivot = [0, 0];
    if (klass === 'wave') { const b = f.box[name]; pivot = [b[0], (b[1] + b[3]) / 2]; } // Fahnentuch: linke Kante, Mitte der Höhe
    ctx.save();
    ctx.translate(x + P.dx, y + P.dy);
    if (scale !== 1) ctx.scale(scale, scale);
    if (P.rot) { ctx.translate(pivot[0], pivot[1]); ctx.rotate((P.rot * Math.PI) / 180); ctx.translate(-pivot[0], -pivot[1]); }
    if (P.sx !== 1 || P.sy !== 1) { ctx.translate(pivot[0], pivot[1]); ctx.scale(P.sx, P.sy); ctx.translate(-pivot[0], -pivot[1]); }
    if (P.alpha < 1) ctx.globalAlpha *= P.alpha;
    drawElements(ctx, els);
    ctx.restore();
  }
  if (!reduced) drawSnow(ctx, t, !!night, !!compact);
  ctx.restore();
}
