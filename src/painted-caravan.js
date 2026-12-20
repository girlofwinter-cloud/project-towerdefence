// Karawanenrast (B-387, Bauvorlage docs/design/elemente/Karte-Karawanenrast.md): Lichtkreise der Laternen, bewegte Figuren und
// Sandtreiben über der gemalten Szene (src/scenes/caravan-scene.js, die Szene selbst rastert painted-pirates.js). Nur Zeichnen,
// keine Spiel-Logik. Ebenen von unten: Szene, Lichtkreise, Figuren (Reihenfolge CARAVAN_POSITIONS), Sandtreiben; danach Türme und Gegner.
// Koordinaten: Rahmen-px; ctx steht im Feld (0,0 = Feldecke). reduced: Figuren in Grundstellung, Sterne, Dunst und Sandtreiben entfallen.
// compact (Handy): ohne Sandtreiben.
import { FRAME_MARGIN, VIEW_WIDTH, VIEW_HEIGHT, CARAVAN_MOTION as M } from './config.js';
import { parseFigure, drawElements, boxOf } from './svg-figure.js';
import { CARAVAN_LIGHT, CARAVAN_FIGURES, CARAVAN_POSITIONS } from './scenes/caravan-scene.js';

const TWO_PI = 2 * Math.PI;
const lerp = (a, b, k) => a + (b - a) * k;
const swing01 = (t, period) => (1 - Math.cos((TWO_PI * t) / period)) / 2; // 0 -> 1 -> 0 je Periode
const sine = (t, period) => Math.sin((TWO_PI * t) / period); // -1 .. 1

// Lage einer Figur der Klasse klass zur Zeit t (s, schon um die Phase verschoben); null = unsichtbar
export function caravanPose(klass, t, reduced = false) {
  const P = { dx: 0, dy: 0, sx: 1, sy: 1, alpha: 1, rot: 0, skew: 0, pivot: [0, 0] };
  if (reduced && (klass === 'funkeln' || klass === 'dunst')) return null;
  const tt = reduced ? 0 : t;
  switch (klass) {
    case 'wedel': P.rot = M.wedel.deg * sine(tt, M.wedel.period); break;
    case 'flackern': { const k = swing01(tt, M.flackern.period); P.sx = lerp(1, M.flackern.sx, k); P.sy = lerp(1, M.flackern.sy, k); break; }
    case 'laterne': P.rot = M.laterne.deg * sine(tt, M.laterne.period); break;
    case 'wimpel': { const k = swing01(tt, M.wimpel.period); P.sx = lerp(1, M.wimpel.sx, k); P.skew = M.wimpel.skew * k; P.pivot = M.wimpel.pivot; break; }
    case 'glanz': P.alpha = lerp(M.glanz.alpha[1], M.glanz.alpha[0], swing01(tt, M.glanz.period)); break; // Grundstellung (t = 0): hell
    case 'funkeln': { const k = swing01(tt, M.funkeln.period); P.alpha = lerp(M.funkeln.alpha[0], M.funkeln.alpha[1], k); P.sx = P.sy = lerp(M.funkeln.scale[0], M.funkeln.scale[1], k); break; }
    case 'dunst': { const u = sine(tt, M.dunst.period), k = (u + 1) / 2; P.dx = M.dunst.dx * u; P.alpha = lerp(M.dunst.alpha[0], M.dunst.alpha[1], k); P.sx = lerp(1, M.dunst.scaleX, k); break; }
    default: break; // kamel: Teile in drawCaravanMotion
  }
  return P;
}

// Figuren einmal lesen (Teile je Figur getrennt, damit Kopf und Schwanz des Kamels sich einzeln bewegen)
let cache = null;
function data() {
  if (!cache) {
    cache = {};
    for (const [name, svg] of Object.entries(CARAVAN_FIGURES)) {
      const g = parseFigure(svg);
      cache[name] = { all: g.all, groups: g.groups, box: g.all.length ? boxOf(g.all) : [0, 0, 0, 0] };
    }
    cache.light = parseFigure(CARAVAN_LIGHT).all;
  }
  return cache;
}

// Kamel: Rumpf fest, Kopf kaut (Hub und Winkel), Schwanz schlägt; t in s (mit Phase)
function drawCamel(ctx, name, fig, t, reduced) {
  const K = M.kamel.kopf, S = M.kamel.schwanz;
  for (const g of fig.groups) {
    let dy = 0, rot = 0, pivot = [0, 0];
    if (!reduced && g.name === 'kopf') {
      const k = swing01(t, K.period);
      dy = lerp(0, K.dy, k); rot = lerp(K.deg[0], K.deg[1], k); pivot = K.pivot[name];
    } else if (!reduced && g.name === 'schwanz') {
      rot = lerp(S.deg[0], S.deg[1], swing01(t, S.period)); pivot = S.pivot[name];
    }
    ctx.save();
    ctx.translate(0, dy);
    if (rot) { ctx.translate(pivot[0], pivot[1]); ctx.rotate((rot * Math.PI) / 180); ctx.translate(-pivot[0], -pivot[1]); }
    drawElements(ctx, g.els);
    ctx.restore();
  }
}

// Sandtreiben: kurze Streifen laufen von links unten nach rechts oben über das Feld und blenden ein und aus.
// Anzahl, Länge, Tempo je Tiefe in CARAVAN_MOTION.sand; Lage deterministisch (Mulberry32), ohne Zufall pro Frame
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let sandCache = null;
function sandStreaks() {
  if (!sandCache) {
    const r = rng(387);
    sandCache = M.sand.layers.map((L) => Array.from({ length: L.n }, () => ({ x: r() * VIEW_WIDTH, y: r() * VIEW_HEIGHT, len: lerp(L.len[0], L.len[1], r()), phase: r() })));
  }
  return sandCache;
}
export function drawSand(ctx, t) {
  const a = (M.sand.dir * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), span = Math.hypot(VIEW_WIDTH, VIEW_HEIGHT);
  ctx.save();
  ctx.lineCap = 'round';
  M.sand.layers.forEach((L, i) => {
    ctx.strokeStyle = L.color;
    ctx.lineWidth = L.width;
    for (const s of sandStreaks()[i]) {
      const life = (span / L.speed) * 0.25, u = (((t / life + s.phase) % 1) + 1) % 1; // eine Lebensdauer = Weg über ein Viertel der Diagonale
      const x = s.x + dx * L.speed * life * u - FRAME_MARGIN, y = s.y + dy * L.speed * life * u - FRAME_MARGIN;
      ctx.globalAlpha = L.alpha * Math.sin(Math.PI * u);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + dx * s.len, y + dy * s.len);
      ctx.stroke();
    }
  });
  ctx.restore();
}

// Alles pro Frame; t in s
export function drawCaravanMotion(ctx, t, reduced = false, compact = false) {
  const d = data();
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  drawElements(ctx, d.light); // Lichtkreise: ruhig, immer sichtbar (Läufer nur dort sichtbar)
  for (const [name, x, y, klass, phase, flip] of CARAVAN_POSITIONS) {
    const fig = d[name];
    if (!fig) continue;
    const P = caravanPose(klass, t + phase, reduced);
    if (!P || !(P.alpha > 0)) continue;
    ctx.save();
    ctx.translate(x + P.dx, y + P.dy);
    if (flip) ctx.scale(-1, 1);
    if (P.rot) ctx.rotate((P.rot * Math.PI) / 180);
    if (P.sx !== 1 || P.sy !== 1 || P.skew) {
      ctx.translate(P.pivot[0], P.pivot[1]);
      ctx.transform(P.sx, 0, Math.tan((P.skew * Math.PI) / 180), P.sy, 0, 0);
      ctx.translate(-P.pivot[0], -P.pivot[1]);
    }
    if (P.alpha < 1) ctx.globalAlpha *= P.alpha;
    if (klass === 'kamel') drawCamel(ctx, name, fig, t + phase, reduced); else drawElements(ctx, fig.all);
    ctx.restore();
  }
  ctx.restore();
  if (!reduced && !compact) { ctx.save(); ctx.translate(0, 0); drawSand(ctx, t); ctx.restore(); }
}
