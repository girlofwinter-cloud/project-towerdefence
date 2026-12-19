// B-214 Klagegeist (Bauvorlage docs/design/elemente/Gegner-Klagegeist.md): Vorwarn-Ring, Lähm-Puls, Mundbögen,
// Zerfasern beim Tod und die Lähm-Plakette am Turm. Nur Darstellung; Zeiten und Radien kommen aus dem Spielzustand
// (e.wailAt, t.stunned, t.stunMax), Maße und Farben aus ENEMY_STYLE.wail (config.js).
import { ENEMY_TYPES, ENEMY_STYLE, FIGURE_STYLE as S, TILE } from './config.js';
import { towerFigure, towerBranchFig } from './figures.js';
import { towerScaleOf } from './render-towers.js';

const W = ENEMY_STYLE.wail;
const TWO_PI = Math.PI * 2;
const U = TILE / S.unit; // Entwurfs-px -> Spiel-px
const FOOT_E = S.enemyFoot * U;
const FOOT_T = S.towerFoot * U;
const FIG_H = 56; // Höhe der Figur (figures.js, ENEMY_SVG.wail) in Entwurfs-px

// CSS-px je Spiel-px aus der aktuellen Transformation (für Mindestgrößen auf dem Handy); ohne Transformation 1
function cssScale(ctx) {
  const m = typeof ctx.getTransform === 'function' ? ctx.getTransform() : null;
  const s = m ? Math.hypot(m.a, m.b) / (globalThis.devicePixelRatio || 1) : 1;
  return Number.isFinite(s) && s > 0 ? s : 1;
}
const minPx = (ctx, v, min) => Math.max(v, min / cssScale(ctx));

// Zusätzliches Anheben der Figur kurz nach dem Puls (Entwurfs-px); reduziert: 0
export function wailPulseLift(e, time, reduced = false) {
  const def = ENEMY_TYPES.wail;
  if (reduced || !(e.wailAt > 0) || !Number.isFinite(time)) return 0;
  const since = time - (e.wailAt - def.stunInterval);
  return since >= 0 && since < W.mouthLife ? W.pulseLift * (1 - since / W.mouthLife) : 0;
}

// Anteil der Vorwarnung 0..1 (0 = keine, 1 = Puls jetzt): die letzten chargeTime Sekunden vor e.wailAt
export function wailCharge(e, time) {
  if (e.type !== 'wail' || !(e.wailAt > 0) || !Number.isFinite(time)) return 0;
  const rem = e.wailAt - time;
  return rem > 0 && rem <= W.chargeTime ? 1 - rem / W.chargeTime : 0;
}

// Vorwarn-Ring: gestrichelter Kreis mit dem Lähm-Radius um den Gegner, blendet ein (unter den Figuren)
export function drawWailCharge(ctx, e, time, glow = W.glow) {
  const c = wailCharge(e, time);
  if (!(c > 0)) return;
  ctx.save();
  ctx.globalAlpha = W.chargeAlpha * c;
  ctx.strokeStyle = glow;
  ctx.lineWidth = minPx(ctx, W.chargeWidth, W.ringMinWidth);
  if (typeof ctx.setLineDash === 'function') ctx.setLineDash(W.chargeDash);
  ctx.beginPath();
  ctx.arc(e.x, e.y, ENEMY_TYPES.wail.stunRadius * TILE, 0, TWO_PI);
  ctx.stroke();
  if (typeof ctx.setLineDash === 'function') ctx.setLineDash([]);
  ctx.restore();
}

// Ringe des Pulses zum Alter age: [{ r, width, alpha }]; reduziert ein stehender Ring bei vollem Radius
export function wailRings(fx, reduced = false) {
  const age = fx.max - fx.ttl;
  const out = [];
  if (!(age >= 0) || !(fx.r > 0)) return out;
  if (reduced) {
    if (age < W.ringLife) out.push({ r: fx.r, width: W.ringWidth[0], alpha: 1 - age / W.ringLife });
    return out;
  }
  const r0 = W.ringStart * TILE;
  for (let i = 0; i < W.rings; i++) {
    const a = age - i * W.ringGap;
    if (!(a >= 0 && a < W.ringLife)) continue;
    const u = a / W.ringLife;
    out.push({ r: r0 + (fx.r - r0) * u, width: W.ringWidth[0] + (W.ringWidth[1] - W.ringWidth[0]) * u, alpha: 1 - u });
  }
  return out;
}

// Lähm-Puls (unter den Figuren): Schallringe auf dunkler Unterlage
export function drawWailPulse(ctx, fx, reduced = false, glow = W.glow) {
  const rings = wailRings(fx, reduced);
  if (!rings.length || !Number.isFinite(fx.x) || !Number.isFinite(fx.y)) return;
  ctx.save();
  for (const ring of rings) {
    const w = minPx(ctx, ring.width, W.ringMinWidth);
    ctx.beginPath();
    ctx.arc(fx.x, fx.y, ring.r, 0, TWO_PI);
    ctx.globalAlpha = ring.alpha * W.ringBackAlpha;
    ctx.strokeStyle = W.ink;
    ctx.lineWidth = w + W.ringBackPad;
    ctx.stroke();
    ctx.globalAlpha = ring.alpha;
    ctx.strokeStyle = glow;
    ctx.lineWidth = w;
    ctx.stroke();
  }
  ctx.restore();
}

// Mundbögen „)))“ nach dem Puls (über den Figuren), am Ort des Pulses auf Mundhöhe
export function drawWailMouth(ctx, fx, glow = W.glow) {
  const age = fx.max - fx.ttl;
  if (!(age >= 0 && age < W.mouthLife) || !Number.isFinite(fx.x) || !Number.isFinite(fx.y)) return;
  const y = fx.y + FOOT_E - (FIG_H - W.mouthY + W.hover) * U;
  ctx.save();
  ctx.globalAlpha = 1 - age / W.mouthLife;
  ctx.strokeStyle = glow;
  ctx.lineWidth = minPx(ctx, W.chargeWidth, W.ringMinWidth);
  ctx.lineCap = 'round';
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath();
    ctx.arc(fx.x, y, (4 + 3 * i) * U, -0.6, 0.6);
    ctx.stroke();
  }
  ctx.restore();
}

// Tod: fadePuffs Wölkchen in Lakenfarbe steigen auf und blenden aus; reduziert ohne Steigen
export function drawWailFade(ctx, fx, reduced = false) {
  const u = 1 - fx.ttl / fx.max;
  if (!(u >= 0 && u < 1) || !Number.isFinite(fx.x) || !Number.isFinite(fx.y)) return;
  const y = fx.y + FOOT_E - (FIG_H / 2) * U + W.fadeSink * u - (reduced ? 0 : W.fadeRise * u);
  ctx.save();
  ctx.globalAlpha = W.fadeAlpha * (1 - u);
  ctx.fillStyle = W.body;
  for (let i = 0; i < W.fadePuffs; i++) {
    const dx = (i - (W.fadePuffs - 1) / 2) * W.fadeR * 2;
    ctx.beginPath();
    ctx.arc(fx.x + dx, y - (i % 2) * W.fadeR, W.fadeR * (1 + 0.5 * u), 0, TWO_PI);
    ctx.fill();
  }
  ctx.restore();
}

// Lage der Plakette über einem gelähmten Turm (Spiel-px): Mitte badgeLift über der Oberkante der Turm-Box
export function stunBadgeAt(t, level = t.level) {
  const lv = Math.min(3, Math.max(1, Math.round(level) || 1));
  const fb = towerBranchFig(t, lv);
  const f = towerFigure(t.type, lv, S.trim, fb);
  const top = f ? t.y + FOOT_T + (f.box[1] - f.h) * towerScaleOf(t.type, lv, fb) : t.y - TILE / 2;
  return { x: t.x, y: top - W.badgeLift };
}

// Spirale der Plakette (Entwurf: 'M0 0 Q2 -2 3 0 Q3 4 -1 4 Q-5 3 -5 -1 Q-4 -6 1 -6 Q6 -5 6 0'), Mitte 0/0, r 8
export const STUN_SPIRAL = [[0, 0], [2, -2, 3, 0], [3, 4, -1, 4], [-5, 3, -5, -1], [-4, -6, 1, -6], [6, -5, 6, 0]];

// Lähm-Plakette (über allen Figuren): dunkler Kreis mit cremefarbenem Rand, drehende Spirale, Restzeit-Bogen.
// Nicht nur Farbe: Form (Spirale) und ablaufender Bogen zeigen die Lähmung.
export function drawTowerStun(ctx, t, time, reduced = false, level = t.level, glow = W.glow) {
  if (!(t.stunned > 0)) return;
  const { x, y } = stunBadgeAt(t, level);
  const r = minPx(ctx, W.badgeR, W.badgeRMin);
  const k = r / W.badgeR;
  const rest = Math.max(0, Math.min(1, t.stunned / (t.stunMax > 0 ? t.stunMax : t.stunned)));
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TWO_PI);
  ctx.fillStyle = W.ink;
  ctx.fill();
  ctx.strokeStyle = W.cream;
  ctx.lineWidth = W.badgeLine * k;
  ctx.stroke();
  // Restzeit-Bogen ab oben im Uhrzeigersinn
  const a0 = -Math.PI / 2, a1 = a0 + TWO_PI * rest;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, W.arcR * k, a0, a1);
  ctx.strokeStyle = W.ink;
  ctx.lineWidth = W.arcBack * k;
  ctx.stroke();
  ctx.strokeStyle = glow;
  ctx.lineWidth = W.arcWidth * k;
  ctx.stroke();
  // Spirale, dreht spinHz Umdrehungen je Sekunde (reduziert: steht)
  ctx.save();
  if (!reduced && Number.isFinite(time)) ctx.rotate(TWO_PI * W.spinHz * time);
  ctx.scale(k, k);
  ctx.beginPath();
  for (const p of STUN_SPIRAL) {
    if (p.length === 2) ctx.moveTo(p[0], p[1]);
    else ctx.quadraticCurveTo(p[0], p[1], p[2], p[3]);
  }
  ctx.strokeStyle = glow;
  ctx.lineWidth = W.spiralWidth;
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}
