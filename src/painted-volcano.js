// Vulkan neu (Bauvorlagen docs/design/elemente/Karte-Vulkan-Neu.md und Karte-Vulkan-Albtraum-Neu.md): Lava-Fließanimation, Brücke und
// bewegte Figuren über der gemalten Szene (src/scenes/volcano-scene.js bzw. volcano-nightmare-scene.js, die Szene selbst rastert
// painted-pirates.js): Drache mit Feuer-Takt (10 s) und Rauch, Rauchfäden, Glutfunken, Schatzglanz, Glutringe am Stromeinlauf
// (Albtraum: Feuerball, Funkenflug, Aschenregen, brennende Ruinen, Augen). Nur Zeichnen, keine Spiel-Logik.
// Ebenen von unten (vulkan-motion.json, Feld ebenen): Szene, Fließanimation, Brücke [13,11], Figuren; danach zeichnet render.js Türme und Gegner.
// Koordinaten: Rahmen-px; ctx steht im Feld (0,0 = Feldecke). reduced: Figuren in Anfangslage, Linien stehen, Bänder und hideReduced entfallen.
import { FRAME_MARGIN, VOLCANO_MOTION as M } from './config.js';
import { parseFigure, drawElements, boxOf } from './svg-figure.js';
import { compactPositions } from './painted-meadow.js';
import { VOLCANO_FIGURES, VOLCANO_POSITIONS, VOLCANO_BRIDGE, VOLCANO_GLINT, VOLCANO_HIDE_REDUCED } from './scenes/volcano-scene.js';
import { VOLCANO_NM_FIGURES, VOLCANO_NM_POSITIONS, VOLCANO_NM_BRIDGE, VOLCANO_NM_GLINT, VOLCANO_NM_HIDE_REDUCED } from './scenes/volcano-nightmare-scene.js';

const TWO_PI = 2 * Math.PI;
const lerp = (a, b, k) => a + (b - a) * k;
const frac = (v) => ((v % 1) + 1) % 1;
const ease = (k) => (1 - Math.cos(Math.PI * k)) / 2; // weich zwischen zwei Stützstellen
const swing01 = (u) => (1 - Math.cos(TWO_PI * u)) / 2; // 0 -> 1 -> 0 über einen Takt

// Wert aus Stützstellen [[Anteil, Wert, ...], ...] bei Anteil u (linear, mit smooth weich); gibt das Wertefeld zurück
function sample(keys, u, smooth = false) {
  let i = 0;
  while (i + 2 < keys.length && u > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  const k0 = b[0] === a[0] ? 1 : Math.min(1, Math.max(0, (u - a[0]) / (b[0] - a[0])));
  const k = smooth ? ease(k0) : k0;
  return a.slice(1).map((v, j) => lerp(v, b[j + 1], k));
}

// Lage einer Figur der Klasse klass bei Taktanteil u (0..1); null = unsichtbar. dx, dy: Verschiebung im Bild; lx, ly: im Anteil von
// Figurbreite und -höhe in Richtung der Figur (nach der Drehung); rot: zusätzliche Drehung in Grad; pivot: Drehpunkt für sx, sy
export function volcanoPose(klass, u, reduced = false, night = false) {
  const P = { dx: 0, dy: 0, lx: 0, ly: 0, sx: 1, sy: 1, alpha: 1, rot: 0, pivot: [0, 0] };
  const t = reduced ? 0 : u;
  switch (klass) {
    case 'rise': {
      const R = M.rise, to = night ? R.toNm : R.to;
      P.alpha = sample(R.alpha, t)[0];
      P.dx = to[0] * t; P.dy = to[1] * t;
      P.sx = P.sy = lerp(R.scale[0], R.scale[1], t);
      break;
    }
    case 'funke': {
      const F = M.funke;
      P.alpha = sample(F.alpha, t)[0];
      P.dx = F.to[0] * t + F.sway * Math.sin(TWO_PI * t); P.dy = F.to[1] * t;
      break;
    }
    case 'glitzer': P.alpha = lerp(M.glitzer.alpha[0], M.glitzer.alpha[1], swing01(t)); break;
    case 'atmen': { const k = swing01(t); P.sx = lerp(1, M.atmen.sx, k); P.sy = lerp(1, M.atmen.sy, k); P.pivot = M.atmen.pivot; break; }
    case 'kopf': P.rot = sample(M.kopf.keys, t, true)[0]; break;
    case 'schwanz': P.rot = lerp(M.schwanz.deg[0], M.schwanz.deg[1], swing01(t)); break;
    case 'fluegel': P.rot = sample(M.fluegel.keys, t, true)[0]; break;
    case 'feuerstoss': { const [a, s] = sample(M.feuerstoss.keys, t); P.alpha = a; P.sx = P.sy = s; break; }
    case 'puff': {
      const Q = M.puff, [f0, f1] = Q.fade;
      if (t < f0 || t > f1) P.alpha = 0;
      else {
        const k = (t - f0) / (f1 - f0);
        P.alpha = Q.alpha * (1 - k); P.dx = Q.to[0] * k; P.dy = Q.to[1] * k; P.sx = P.sy = lerp(Q.scale[0], Q.scale[1], k);
      }
      break;
    }
    case 'ringe': P.alpha = M.ringe.alpha * (1 - t); P.sx = P.sy = lerp(M.ringe.scale[0], M.ringe.scale[1], t); break;
    case 'blink': {
      const [a, b, c, d] = M.blink.shut;
      P.alpha = t < a || t >= d ? 1 : t < b ? 1 - (t - a) / (b - a) : t < c ? 0 : (t - c) / (d - c);
      break;
    }
    case 'fall': {
      const F = M.fall;
      P.alpha = sample(F.alpha, t)[0];
      P.dx = lerp(F.from[0], F.to[0], t); P.dy = lerp(F.from[1], F.to[1], t); P.rot = F.deg * t;
      break;
    }
    case 'flacker': {
      const F = M.flacker, n = F.sx.length, k = t * n, i = Math.floor(k) % n, j = (i + 1) % n, e = ease(k - Math.floor(k));
      P.sx = lerp(F.sx[i], F.sx[j], e); P.sy = lerp(F.sy[i], F.sy[j], e);
      P.alpha = lerp(F.alpha[0], F.alpha[1], swing01(t)); P.pivot = F.pivot;
      break;
    }
    case 'ball': {
      const [on, fade, off] = M.ball.fire;
      if (t < on || t > off) P.alpha = 0;
      else {
        const k = (t - on) / (off - on);
        P.alpha = t < fade ? 1 : 1 - (t - fade) / (off - fade);
        P.lx = M.ball.travel * k; P.sx = P.sy = lerp(M.ball.scale[0], M.ball.scale[1], k);
      }
      break;
    }
    case 'funkenflug': {
      const [a] = sample(M.funkenflug.keys, t);
      P.alpha = a;
      const k = Math.min(1, Math.max(0, (t - 0.14) / (0.55 - 0.14)));
      P.lx = M.funkenflug.to[0] * k; P.ly = M.funkenflug.to[1] * k;
      break;
    }
    case 'puff2': {
      const [a] = sample(M.puff2.keys, t), k = Math.min(1, Math.max(0, (t - 0.34) / (0.8 - 0.34)));
      P.alpha = a; P.sx = P.sy = lerp(M.puff2.scale[0], M.puff2.scale[1], k); P.dy = M.puff2.dy * k;
      break;
    }
    case 'drift': { const k = swing01(t); P.dx = lerp(-M.drift.dx, M.drift.dx, ease(t < 0.5 ? t * 2 : 2 - t * 2)); P.alpha = lerp(M.drift.alpha[0], M.drift.alpha[1], k); break; }
    default: break;
  }
  return P.alpha > 1e-6 ? P : null;
}

// ---------- Figuren, Brücke und Lava-Daten je Look einmal lesen ----------
const cache = { false: null, true: null };
function dataFor(night, compact) {
  if (!cache[night]) {
    const figs = night ? VOLCANO_NM_FIGURES : VOLCANO_FIGURES;
    const parsed = { els: {}, box: {} };
    for (const [name, svg] of Object.entries(figs)) {
      const els = parseFigure(svg).all;
      parsed.els[name] = els;
      parsed.box[name] = els.length ? boxOf(els) : [0, 0, 0, 0];
    }
    cache[night] = {
      parsed,
      bridge: parseFigure(night ? VOLCANO_NM_BRIDGE : VOLCANO_BRIDGE).all,
      glint: night ? VOLCANO_NM_GLINT : VOLCANO_GLINT,
      hide: night ? VOLCANO_NM_HIDE_REDUCED : VOLCANO_HIDE_REDUCED,
      positions: { false: night ? VOLCANO_NM_POSITIONS : VOLCANO_POSITIONS, true: null },
    };
  }
  const d = cache[night];
  if (compact && !d.positions.true) d.positions.true = compactPositions(d.positions.false, night ? M.compactNm : M.compact);
  return { ...d, positions: d.positions[compact ? 'true' : 'false'] };
}

// ---------- Fließanimation der Lava (Ebene 2) ----------
const lengthCache = new WeakMap();
function cumulative(points) {
  if (!lengthCache.has(points)) {
    const cum = [0];
    for (let i = 1; i < points.length; i++) cum.push(cum[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
    lengthCache.set(points, cum);
  }
  return lengthCache.get(points);
}
// Punkt bei Weglänge s auf dem Pfad
function pointAt(points, cum, s) {
  let i = 1;
  while (i < cum.length - 1 && cum[i] < s) i++;
  const k = cum[i] === cum[i - 1] ? 0 : (s - cum[i - 1]) / (cum[i] - cum[i - 1]);
  return [lerp(points[i - 1][0], points[i][0], k), lerp(points[i - 1][1], points[i][1], k)];
}
// Teilpfad von Weglänge s0 bis s1 als Punktliste
export function slicePath(points, s0, s1) {
  const cum = cumulative(points), out = [pointAt(points, cum, s0)];
  for (let i = 1; i < points.length - 1; i++) if (cum[i] > s0 && cum[i] < s1) out.push(points[i]);
  out.push(pointAt(points, cum, s1));
  return out;
}
const BAND_STEPS = 4; // Band in Stufen: Deckkraft steigt zum Kopf
function strokePoly(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
}
export function drawLavaFlow(ctx, glint, t, reduced) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const S of glint.streaks) {
    ctx.strokeStyle = S.color; ctx.globalAlpha = S.alpha; ctx.lineWidth = S.width;
    ctx.setLineDash(S.dash);
    ctx.lineDashOffset = reduced ? 0 : -((t * S.speed) % (S.dash[0] + S.dash[1]));
    strokePoly(ctx, S.points);
  }
  ctx.setLineDash([]);
  ctx.lineDashOffset = 0;
  if (!reduced) {
    for (const B of glint.bands) {
      const total = cumulative(B.points).at(-1);
      ctx.strokeStyle = B.color; ctx.lineWidth = B.width;
      for (let k = 0; k * B.gap < total; k++) {
        const head = (t * B.speed + k * B.gap) % total;
        for (let j = 0; j < BAND_STEPS; j++) {
          const s0 = Math.max(0, head - B.length + (B.length * j) / BAND_STEPS), s1 = Math.max(0, head - B.length + (B.length * (j + 1)) / BAND_STEPS);
          if (s1 - s0 < 0.5) continue;
          ctx.globalAlpha = (B.alpha * (j + 1)) / BAND_STEPS;
          strokePoly(ctx, slicePath(B.points, s0, s1));
        }
      }
    }
  }
  ctx.restore();
}

// Alles pro Frame; t in s; night: Albtraum; compact: Handy (weniger Figuren)
export function drawVolcanoMotion(ctx, t, reduced = false, night = false, compact = false) {
  const d = dataFor(!!night, !!compact);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  drawLavaFlow(ctx, d.glint, t, reduced);
  drawElements(ctx, d.bridge); // Brücke über der Fließanimation: Bänder laufen sichtbar darunter durch
  for (const [name, x, y, klass, phase, period, scale, rot] of d.positions) {
    const els = d.parsed.els[name];
    if (!els || (reduced && d.hide.includes(name))) continue;
    const P = volcanoPose(klass, frac((t + phase) / period), reduced, !!night);
    if (!P) continue;
    const [bx0, by0, bx1, by1] = d.parsed.box[name];
    ctx.save();
    ctx.translate(x + P.dx, y + P.dy);
    if (rot + P.rot) ctx.rotate(((rot + P.rot) * Math.PI) / 180);
    if (P.lx || P.ly) ctx.translate(P.lx * (bx1 - bx0), P.ly * (by1 - by0));
    if (scale !== 1) ctx.scale(scale, scale);
    if (P.sx !== 1 || P.sy !== 1) { ctx.translate(P.pivot[0], P.pivot[1]); ctx.scale(P.sx, P.sy); ctx.translate(-P.pivot[0], -P.pivot[1]); }
    if (P.alpha < 1) ctx.globalAlpha *= P.alpha;
    drawElements(ctx, els);
    ctx.restore();
  }
  ctx.restore();
}
