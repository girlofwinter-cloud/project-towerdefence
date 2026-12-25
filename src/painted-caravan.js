// Karawanenrast (B-387, Bauvorlage docs/design/elemente/Karte-Karawanenrast.md): bewegte Figuren und
// Sandkörner über der gemalten Szene (src/scenes/caravan-scene.js, die Szene selbst rastert painted-pirates.js). Nur Zeichnen,
// keine Spiel-Logik. Ebenen von unten: Szene, Figuren (Reihenfolge CARAVAN_POSITIONS), Sandtreiben; danach Türme und Gegner.
// Koordinaten: Rahmen-px; ctx steht im Feld (0,0 = Feldecke). reduced: Figuren in Grundstellung, Sterne, Dunst und Sandtreiben entfallen.
// Handy und Tablet zeigen den Sand wie der Desktop (Mensch 24.12.).
import { FRAME_MARGIN, VIEW_WIDTH, VIEW_HEIGHT, CARAVAN_MOTION as M } from './config.js';
import { parseFigure, drawElements, boxOf } from './svg-figure.js';
import { CARAVAN_FIGURES, CARAVAN_POSITIONS } from './scenes/caravan-scene.js';

const TWO_PI = 2 * Math.PI;
// Breite Fenster: Sand, Nebel und Schleier füllen auch die Seitenzonen (render.js drawSideMotion, ext = Zonen in Rahmen-px), damit
// der Rand nicht klarer wirkt als die Karte. Körner leben in einem breiteren Gebiet (EXTRA px je Seite), gezeichnet wird nur das Sichtbare.
const EXTRA = 700, DW = VIEW_WIDTH + 2 * EXTRA, K = DW / VIEW_WIDTH, BIG = 6000;
let vis = [0, VIEW_WIDTH]; // sichtbarer x-Bereich in Rahmen-px des laufenden Aufrufs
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

// Sandtreiben: kleine Sandkörner treiben mit dem Wind von links unten nach rechts oben über das ganze Bild, wackeln leicht
// und werden von Böen dichter und dünner. Lage deterministisch (Mulberry32), ohne Zufall pro Frame; Werte CARAVAN_MOTION.sand
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// Körner je Ebene (Anzahl n je 900 px Breite); withKeep: zusätzlicher Zufallswert keep für einen Dichte-Verlauf (Riesen)
export function makeGrains(layers, seed, withKeep = false) {
  const r = rng(seed);
  return layers.map((L) => Array.from({ length: Math.round(L.n * K) }, () => {
    const g = { x: r() * DW - EXTRA, y: r() * VIEW_HEIGHT, size: lerp(L.size[0], L.size[1], r()), phase: r() * TWO_PI, thr: r() };
    if (withKeep) g.keep = r();
    return g;
  }));
}
let sandCache = null;
const sandGrains = () => (sandCache ??= makeGrains(M.sand.layers, 387));
const wrap = (v, n) => ((v % n) + n) % n;
const wrapX = (v) => wrap(v + EXTRA, DW) - EXTRA;
const seen = (x, v = vis) => x >= v[0] - 4 && x <= v[1] + 4;
// Stärke des Sandsturms zur Zeit t (0 = ruhig, 1 = Höhepunkt) und die bis t zusätzlich getriebene Strecke (in s Wind)
export function stormLevel(t) {
  const S = M.storm, u = (wrap(t - S.start, S.period)) / S.length;
  return u < 1 ? Math.sin(Math.PI * u) ** 2 : 0;
}
// Aufklaren: 0 = Dunst wie immer, 1 = Höhepunkt der klaren Sicht; Dunstfaktor = 1 - amount * clearLevel
export function clearLevel(t) {
  const C = M.clear, u = wrap(t - C.start, C.period) / C.length;
  return u < 1 ? Math.sin(Math.PI * u) ** 2 : 0;
}
const hazeFactor = (t) => 1 - M.clear.amount * clearLevel(t);
function stormDrift(t) {
  const S = M.storm, k = t - S.start;
  if (k <= 0) return 0;
  const n = Math.floor(k / S.period), rest = Math.min(k - n * S.period, S.length);
  return (n * S.length + rest - (S.length / (2 * Math.PI)) * Math.sin((2 * Math.PI * rest) / S.length)) / 2; // Integral von sin²
}
// Körner zeichnen (Karawanenrast und Straße der Riesen). vis: sichtbarer x-Bereich; e/tt: Sturmstärke und Windzeit;
// density(x) 0..1: Anteil der Körner an dieser Stelle, Deckkraft mal min(1, 4 * Dichte)
export function drawGrains(ctx, t, S, grains, { vis: range, e = 0, tt = t, density = null }) {
  const a = (S.dir * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a);
  ctx.save();
  ctx.lineCap = 'round';
  S.layers.forEach((L, i) => {
    ctx.fillStyle = L.color;
    for (const g of grains[i]) {
      const x = wrapX(g.x + dx * L.speed * tt), y = wrap(g.y + dy * L.speed * tt + L.wobble * Math.sin(t * 1.3 + g.phase), VIEW_HEIGHT);
      if (!seen(x, range)) continue;
      const dens = density ? density(x) : 1;
      if (density && g.keep >= dens) continue;
      const gust = 0.5 + 0.5 * Math.sin((TWO_PI * (t - x / 400)) / S.gust); // Bö wandert nach rechts über das Bild
      if (g.thr > 0.35 + 0.65 * gust + (e ? M.storm.grains * e : 0)) continue; // in der Flaute sind weniger Körner da, im Sturm mehr
      ctx.globalAlpha = Math.min(0.85, L.alpha * (0.5 + 0.5 * gust) * (1 + 0.5 * e)) * Math.min(1, 4 * dens);
      ctx.beginPath();
      ctx.arc(x - FRAME_MARGIN, y - FRAME_MARGIN, g.size, 0, TWO_PI);
      ctx.fill();
      if (e > 0.05) { // kurzer Schweif gegen die Windrichtung
        ctx.strokeStyle = L.color;
        ctx.lineWidth = g.size * 1.2;
        ctx.beginPath();
        ctx.moveTo(x - FRAME_MARGIN, y - FRAME_MARGIN);
        ctx.lineTo(x - FRAME_MARGIN - dx * M.storm.trail * e, y - FRAME_MARGIN - dy * M.storm.trail * e);
        ctx.stroke();
      }
    }
  });
  ctx.restore();
}
export function drawSand(ctx, t) {
  const e = stormLevel(t), tt = t + M.storm.drift * stormDrift(t); // im Sturm treiben die Körner schneller
  ctx.save();
  drawGrains(ctx, t, M.sand, sandGrains(), { vis, e, tt });
  if (e > 0.02) drawFineSand(ctx, t, e);
  ctx.restore();
}
// Feinsand im Sturm: viele winzige Körner (kleine Quadrate), fast waagerecht, wachsen mit der Stärke e
let fineCache = null;
function drawFineSand(ctx, t, e) {
  const F = M.storm.fine, a = (F.dir * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a);
  if (!fineCache) {
    const r = rng(2112);
    fineCache = Array.from({ length: Math.round(F.n * K) }, () => ({ x: r() * DW - EXTRA, y: r() * VIEW_HEIGHT, size: lerp(F.size[0], F.size[1], r()), phase: r() * TWO_PI, speed: F.speed * (0.7 + 0.6 * r()) }));
  }
  const n = Math.round(F.n * K * e), tt = t + M.storm.drift * stormDrift(t);
  ctx.fillStyle = F.color;
  ctx.globalAlpha = F.alpha * Math.min(1, 0.4 + e);
  for (let i = 0; i < n; i++) {
    const g = fineCache[i];
    const fx = wrapX(g.x + dx * g.speed * tt), x = fx - FRAME_MARGIN, y = wrap(g.y + dy * g.speed * tt + F.wobble * Math.sin(t * 2.1 + g.phase), VIEW_HEIGHT) - FRAME_MARGIN;
    if (seen(fx)) ctx.fillRect(x, y, g.size * 2, g.size * 2);
  }
}

// Sandnebel: große, weiche Schwaden (Radialverlauf, flach gedrückt) treiben langsam mit dem Wind und werden von den Böen dichter
let hazeCache = null;
function hazeBlobs() {
  if (!hazeCache) {
    const r = rng(1221), H = M.haze;
    hazeCache = Array.from({ length: Math.round(H.n * K) }, () => ({ x: r() * DW - EXTRA, y: r() * VIEW_HEIGHT, rad: lerp(H.radius[0], H.radius[1], r()), phase: r() * TWO_PI }));
  }
  return hazeCache;
}
// Dunstschleier: ruhiger Verlauf über dem ganzen Bild (oben dichter), immer da
export function drawVeil(ctx, t = 0) {
  const V = M.haze.veil, f = hazeFactor(t), g = ctx.createLinearGradient(0, -FRAME_MARGIN, 0, VIEW_HEIGHT - FRAME_MARGIN);
  g.addColorStop(0, `rgba(${V.color}, ${V.top * f})`);
  g.addColorStop(1, `rgba(${V.color}, ${V.bottom * f})`);
  ctx.fillStyle = g;
  ctx.fillRect(-BIG, -BIG, 2 * BIG, 2 * BIG); // Verlauf läuft nach oben und unten aus, Seitenzonen inklusive
}
export function drawHaze(ctx, t) {
  const H = M.haze, a = (M.sand.dir * Math.PI) / 180, e = stormLevel(t);
  ctx.save();
  if (e > 0.01) { ctx.fillStyle = `rgba(${M.storm.tintColor}, ${M.storm.tint * e})`; ctx.fillRect(-BIG, -BIG, 2 * BIG, 2 * BIG); } // warmer Schleier
  if (e > 0.02) { // Sandschwaden: breite, flache Bänder fegen im Sturm durchs Bild
    const SH = M.storm.sheets;
    for (let i = 0; i < SH.n; i++) {
      const r = rng(900 + i), rad = lerp(SH.radius[0], SH.radius[1], r()), y0 = r() * VIEW_HEIGHT, x0 = r() * DW - EXTRA;
      const x = wrap(x0 + SH.speed * (t + M.storm.drift * 3 * stormDrift(t)) + EXTRA + rad, DW + 2 * rad) - EXTRA - rad;
      if (x + rad < vis[0] || x - rad > vis[1]) continue;
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rad);
      g.addColorStop(0, `rgba(${H.color}, ${SH.alpha * e})`);
      g.addColorStop(1, `rgba(${H.color}, 0)`);
      ctx.save();
      ctx.translate(x - FRAME_MARGIN, y0 - FRAME_MARGIN);
      ctx.scale(1, SH.flat);
      ctx.fillStyle = g;
      ctx.fillRect(-rad, -rad, 2 * rad, 2 * rad);
      ctx.restore();
    }
  }
  for (const b of hazeBlobs()) {
    const x = wrap(b.x + Math.cos(a) * H.speed * (t + M.storm.drift * 4 * stormDrift(t)) + EXTRA + b.rad, DW + 2 * b.rad) - EXTRA - b.rad, y = wrap(b.y + Math.sin(a) * H.speed * t, VIEW_HEIGHT);
    if (x + b.rad < vis[0] || x - b.rad > vis[1]) continue;
    const k = 0.55 + 0.45 * Math.sin((TWO_PI * t) / M.sand.gust + b.phase);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, b.rad);
    g.addColorStop(0, `rgba(${H.color}, ${Math.min(0.6, H.alpha * k * hazeFactor(t) * (1 + M.storm.haze * stormLevel(t)))})`);
    g.addColorStop(1, `rgba(${H.color}, 0)`);
    drawBlob(ctx, x, y, b.rad, H.flat, g);
  }
  ctx.restore();
}
// Eine Nebelschwade: flach gedrückter Verlauf g um (x, y) in Rahmen-px (Karawanenrast und Straße der Riesen)
export function drawBlob(ctx, x, y, rad, flat, g) {
  ctx.save();
  ctx.translate(x - FRAME_MARGIN, y - FRAME_MARGIN);
  ctx.scale(1, flat);
  ctx.fillStyle = g;
  ctx.fillRect(-rad, -rad, 2 * rad, 2 * rad);
  ctx.restore();
}

// Nur Sandschwaden und Sandsturm wie in der Karawanenrast, ohne Figuren und Dunstschleier (Orogas klopft, Mensch 25.12.)
export function drawSandWind(ctx, t, ext = null) {
  vis = [-(ext?.l || 0), VIEW_WIDTH + (ext?.r || 0)];
  drawHaze(ctx, t);
  drawSand(ctx, t);
}

// Alles pro Frame; t in s
export function drawCaravanMotion(ctx, t, reduced = false, ext = null) {
  const d = data();
  vis = [-(ext?.l || 0), VIEW_WIDTH + (ext?.r || 0)];
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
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
  drawVeil(ctx, reduced ? 0 : t); // ctx steht im Feld, nicht im Rahmen
  if (!reduced) { drawHaze(ctx, t); drawSand(ctx, t); }
}
