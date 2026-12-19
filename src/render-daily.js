// B-366b: Zeichnen der Tagesserien-Belohnungen (Glühwürmchen, Zierwimpel, Mondlicht). Nur Optik, keine Spiel-Logik.
// Aktivierung und Wimpelfarbe kommen aus cosmetics.js (activeCosmetics(...).daily); Maße und Bewegung in config.js (DAILY_FX).
import { DAILY_FX, PENNANT_COLORS } from './config.js';
import { towerTop } from './render-towers.js';

const FX = DAILY_FX;
const TAU = Math.PI * 2;
const hash = (i, salt) => { const s = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453; return s - Math.floor(s); }; // 0..1, fest je Index
const mix = ([a, b], k) => a + (b - a) * k;

// Anzahl der Glühwürmchen: Handy (compact) halbiert, mindestens 1 bei n > 0
export const fireflyCount = (n, compact) => (n > 0 ? Math.max(1, Math.round(compact ? n * FX.fireflies.compactFactor : n)) : 0);

// Ein Glühwürmchen i um (cx, cy): Ort, Radius, Deckkraft; reduced = Standbild
export function fireflyPose(i, time, reduced, out = {}) {
  const F = FX.fireflies;
  const a0 = hash(i, 1) * TAU;
  const orbit = mix(F.orbit, hash(i, 2));
  const period = mix(F.period, hash(i, 3));
  const float = mix(F.float, hash(i, 4));
  const blink = mix(F.blink, hash(i, 5));
  const t = reduced ? 0 : time;
  out.dx = Math.cos(a0) * orbit + Math.sin((t / period + hash(i, 6)) * TAU) * float * 0.5;
  out.dy = Math.sin(a0) * orbit * 0.6 - F.lift * hash(i, 7) + Math.cos((t / period + hash(i, 8)) * TAU) * float * 0.5;
  out.r = mix(F.radius, hash(i, 9));
  out.alpha = reduced ? F.still : F.alphaMax * (0.55 + 0.45 * Math.sin((t / blink + hash(i, 10)) * TAU));
  return out;
}

const pose = {};
function drawFirefly(ctx, x, y, p) {
  const F = FX.fireflies;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
  const g = ctx.createRadialGradient(x, y, 0, x, y, p.r * F.glowScale);
  g.addColorStop(0, `rgba(${F.glow},${F.glowAlpha})`);
  g.addColorStop(1, `rgba(${F.glow},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, p.r * F.glowScale, 0, TAU);
  ctx.fill();
  ctx.fillStyle = F.core;
  ctx.beginPath();
  ctx.arc(x, y, p.r, 0, TAU);
  ctx.fill();
  ctx.restore();
}

// Spielfeld: Glühwürmchen schweben um die Türme (verteilt reihum), nie ohne Türme
export function drawTowerFireflies(ctx, towers, time, { reduced = false, compact = false } = {}) {
  if (!towers.length) return;
  const n = fireflyCount(FX.fireflies.towers, compact);
  for (let i = 0; i < n; i++) {
    const t = towers[i % towers.length];
    fireflyPose(i, time, reduced, pose);
    drawFirefly(ctx, t.x + pose.dx, t.y + pose.dy, pose);
  }
}

// Weltkarte (Kartenkoordinaten): Glühwürmchen um offene Orte
export function drawWorldFireflies(ctx, spots, time, { reduced = false, compact = false } = {}) {
  if (!spots.length) return;
  const n = fireflyCount(FX.fireflies.world, compact);
  for (let i = 0; i < n; i++) {
    const [x, y] = spots[i % spots.length];
    fireflyPose(i, time, reduced, pose);
    drawFirefly(ctx, x + pose.dx * 1.6, y + pose.dy * 1.6, pose);
  }
}

// Zierwimpel auf der Turmspitze (towerTop misst die echte Figur); color = Schlüssel aus PENNANT_COLORS
export function drawPennant(ctx, tower, level, color, time, reduced = false) {
  const P = FX.pennant;
  const [x, y] = towerTop(tower, level, pennantTop);
  const fill = PENNANT_COLORS[color]?.color ?? PENNANT_COLORS.rot.color;
  const swing = reduced ? 0 : Math.sin((time / P.sway) * TAU) * P.deg * Math.PI / 180;
  ctx.save();
  ctx.translate(x, y);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = P.ink;
  ctx.lineWidth = P.poleWidth;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -P.pole);
  ctx.stroke();
  ctx.translate(0, -P.pole);
  ctx.rotate(swing);
  ctx.beginPath(); // Fahne: Q-Kurve oben, Kerbe am Ende
  ctx.moveTo(0, 1);
  ctx.quadraticCurveTo(P.flagW / 2, 4, P.flagW, 0);
  ctx.lineTo(P.flagW * 0.86, P.flagH * 0.5);
  ctx.lineTo(P.flagW, P.flagH);
  ctx.quadraticCurveTo(P.flagW / 2, P.flagH - 4, 0, P.flagH - 1);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = P.flagWidth;
  ctx.stroke();
  ctx.restore();
}
const pennantTop = [0, 0];

// Weltkarte Mondlicht (Karten-px nach place()): kühle Tönung über die ganze Fläche (kein Abdunkeln), warme Laternen-Pools an den Orten
export function drawMoonlight(ctx, w, h, lamps, time, reduced = false) {
  const M = FX.moon;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = `rgba(${M.tint},${M.tintAlpha})`;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
  lamps.forEach(([x, y], i) => {
    const k = reduced ? 1 : 1 - M.pulseDepth * 0.5 * (1 + Math.sin((time / M.pulse + i * 0.37) * TAU));
    const cy = y + M.lampDy;
    const g = ctx.createRadialGradient(x, cy, 0, x, cy, M.lampR);
    g.addColorStop(0, `rgba(${M.lamp},${M.lampAlpha * k})`);
    g.addColorStop(1, `rgba(${M.lamp},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, cy, M.lampR, 0, TAU);
    ctx.fill();
  });
}
