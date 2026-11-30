// B-258 Schutzbruch (Bauvorlage docs/design/elemente/Effekte-Schutzbruch.md), nur Zeichnen.
// Effekt 'shieldBreak' (type 'ward' | 'shell' | 'elite' | 'armor') aus der Logik: Ring mit Scherben um den Kopf, Schild-Glyphe mit
// Riss über dem Lebensbalken, dazu das passende Bruchstück (Blasen-Bögen, Käfer-Splitter, Elite-Bogen in 2 Stücken).
// Werte in MASTER_FX.shieldBreak, Farben aus ENEMY_STYLE (Blase, Platte, Elite-Bogen). Transparenz über globalAlpha in save/restore.
import { MASTER_FX, ENEMY_STYLE } from './config.js';

const SB = MASTER_FX.shieldBreak;
const INK = MASTER_FX.ink;
const MAGE = ENEMY_STYLE.mage, BEETLE = ENEMY_STYLE.beetle, ELITE = ENEMY_STYLE.elite;
const DEG = Math.PI / 180;
const TYPES = new Set(['ward', 'shell', 'elite', 'armor']); // armor: nur Ring und Glyphe, kein Bruchstück
const ok = (...v) => v.every(Number.isFinite);
const clamp01 = (v) => (v > 0 ? (v < 1 ? v : 1) : 0);

// Alter des Zeichens nach der Versetzung (Gewitter: delay); vor dem Start negativ
export function shieldBreakAge(fx) {
  const age = fx.max - fx.ttl - (fx.delay || 0);
  return Number.isFinite(age) ? age : NaN;
}

// Ring: Radius (Spiel-px) und Deckkraft nach Alter; reduced: statisch reducedRing Sekunden. Außerhalb: null
export function shieldBreakRing(age, reduced = false, scale = 1) {
  if (!(age >= 0)) return null;
  if (reduced) return age < SB.reducedRing ? { r: SB.ring * scale, alpha: 1 } : null;
  if (age >= SB.life) return null;
  const u = age / SB.life;
  const k = SB.ringFrom + (SB.ringTo - SB.ringFrom) * u;
  const alpha = u < SB.fadeFrom ? 1 : 1 - (u - SB.fadeFrom) / (1 - SB.fadeFrom);
  return { r: SB.ring * k * scale, alpha };
}

// Glyphe: Breite, Höhe (Spiel-px, mit Pop) und Deckkraft; steht glyphLife, blendet in glyphFade aus. Außerhalb: null
export function shieldGlyph(age, reduced = false, scale = 1) {
  if (!(age >= 0) || age >= SB.glyphLife + SB.glyphFade) return null;
  const [from, dur] = SB.pop;
  const pop = reduced || age >= dur ? 1 : from + (1 - from) * (age / dur);
  const alpha = age < SB.glyphLife ? 1 : 1 - (age - SB.glyphLife) / SB.glyphFade;
  return { w: SB.glyph[0] * pop * scale, h: SB.glyph[1] * pop * scale, alpha };
}

// at: Lage am Gegner { x, head, bar, top, foot, wardR, plates } (render-master); mark = Ring/Scherben/Glyphe zeichnen
// (je Gegner höchstens eins je minGap). Kaputte Werte oder unbekannte Art: nichts.
export function drawShieldBreak(ctx, fx, at, reduced = false, mark = true) {
  if (!fx || !TYPES.has(fx.type) || !at || !ok(at.x, at.head, at.bar)) return;
  const age = shieldBreakAge(fx);
  if (!(age >= 0)) return;
  const scale = Number.isFinite(fx.scale) && fx.scale > 0 ? fx.scale : 1;
  ctx.save();
  if (!reduced && age < SB.piece.life) drawPiece(ctx, fx.type, at, age / SB.piece.life, scale);
  if (fx.type === 'shell' && age < SB.slotLife && ok(at.plates)) drawSlot(ctx, at);
  if (mark) {
    const ring = shieldBreakRing(age, reduced, scale);
    if (ring) drawRing(ctx, at, ring, reduced ? null : clamp01(age / SB.life), scale);
    const g = shieldGlyph(age, reduced, scale);
    if (g) drawGlyph(ctx, at.x, at.bar - SB.glyphLift * scale - g.h / 2, g);
  }
  ctx.restore();
}

function drawRing(ctx, at, ring, u, scale) {
  ctx.globalAlpha = ring.alpha * SB.inkAlpha;
  ctx.strokeStyle = INK;
  ctx.lineWidth = SB.inkW;
  ctx.beginPath();
  ctx.arc(at.x, at.head, ring.r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = ring.alpha;
  ctx.strokeStyle = SB.color;
  ctx.lineWidth = SB.ringW;
  ctx.stroke();
  if (u === null) return; // reduced: keine fliegenden Scherben
  const d = (SB.shardFrom + (SB.shardTo - SB.shardFrom) * u) * scale;
  const hw = (SB.shardSize[0] / 2) * scale, hl = (SB.shardSize[1] / 2) * scale;
  ctx.fillStyle = SB.color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = SB.shardInkW;
  for (let i = 0; i < SB.shards; i++) {
    const a = (SB.shardAngle + (i * 360) / SB.shards) * DEG;
    const c = Math.cos(a), s = Math.sin(a);
    const cx = at.x + c * d, cy = at.head + s * d;
    // Raute, lange Achse nach außen
    ctx.beginPath();
    ctx.moveTo(cx + c * hl, cy + s * hl);
    ctx.lineTo(cx - s * hw, cy + c * hw);
    ctx.lineTo(cx - c * hl, cy - s * hl);
    ctx.lineTo(cx + s * hw, cy - c * hw);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

// Schild mit Riss (Bezugsbox 24 × 28 der Vorlage, auf g.w × g.h skaliert), Mitte (x, y)
function drawGlyph(ctx, x, y, g) {
  const sx = g.w / 24, sy = g.h / 28, ox = x - g.w / 2, oy = y - g.h / 2;
  const P = (px, py) => [ox + px * sx, oy + py * sy];
  ctx.globalAlpha = clamp01(g.alpha);
  ctx.beginPath();
  ctx.moveTo(...P(12, 0));
  ctx.lineTo(...P(24, 4));
  ctx.quadraticCurveTo(...P(24, 20), ...P(12, 28));
  ctx.quadraticCurveTo(...P(0, 20), ...P(0, 4));
  ctx.closePath();
  ctx.fillStyle = SB.glyphFill;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = SB.glyphInkW;
  ctx.stroke();
  ctx.lineWidth = SB.crackW;
  ctx.beginPath();
  ctx.moveTo(...P(13, 1));
  ctx.lineTo(...P(9, 10));
  ctx.lineTo(...P(15, 14));
  ctx.lineTo(...P(10, 27));
  ctx.stroke();
}

// B-258 Rüstung gebrochen: kleiner Riss-Schild mit Mitte (x, y), solange die Rüstung fehlt; rest = verbleibende Sekunden
export function drawArmorBroken(ctx, x, y, rest, reduced = false) {
  if (!ok(x, y, rest) || !(rest > 0)) return;
  const AM = SB.armorMark;
  const alpha = reduced || rest >= AM.fadeOut ? 1 : rest / AM.fadeOut;
  ctx.save();
  drawGlyph(ctx, x, y, { w: AM.size[0], h: AM.size[1], alpha });
  ctx.restore();
}

// Lage der entfernten (rechten) Käferplatte über dem Lebensbalken
function platePos(at) {
  const n = Math.max(1, at.plates);
  const total = n * BEETLE.segW + (n - 1) * BEETLE.segGap;
  return [at.x + total / 2 - BEETLE.segW / 2, at.bar - BEETLE.lift - BEETLE.segH / 2];
}

// Leerer Platz der Platte: gestrichelter Rahmen
function drawSlot(ctx, at) {
  const [cx, cy] = platePos(at);
  ctx.globalAlpha = 1;
  ctx.setLineDash(SB.slotDash);
  ctx.strokeStyle = INK;
  ctx.lineWidth = BEETLE.line;
  ctx.strokeRect(cx - BEETLE.segW / 2, cy - BEETLE.segH / 2, BEETLE.segW, BEETLE.segH);
  ctx.setLineDash([]);
}

function drawPiece(ctx, type, at, u, scale) {
  ctx.globalAlpha = 1 - u;
  if (type === 'ward') {
    if (!ok(at.wardR)) return;
    const r = at.wardR + SB.piece.ward * u * scale;
    const step = (Math.PI * 2) / SB.arcs, len = SB.arcLen * DEG;
    ctx.strokeStyle = MAGE.wardRing;
    ctx.lineWidth = SB.arcW;
    for (let i = 0; i < SB.arcs; i++) {
      const a0 = i * step + (step - len) / 2;
      ctx.beginPath();
      ctx.arc(at.x, at.y ?? at.head, r, a0, a0 + len);
      ctx.stroke();
    }
  } else if (type === 'elite') {
    if (!ok(at.top, at.foot)) return;
    const h = at.foot - at.top, cy = at.top + h / 2, r = h * ELITE.arcR;
    const half = ELITE.arcSpan / 2, gap = (SB.eliteGap * DEG) / 2;
    for (const [a0, a1] of [[-half, -gap], [gap, half]]) {
      const mid = (a0 + a1) / 2, d = SB.piece.elite * u * scale;
      const cx = at.x + Math.cos(mid) * d, y = cy + Math.sin(mid) * d;
      ctx.beginPath();
      ctx.arc(cx, y, r, a0, a1);
      ctx.strokeStyle = INK;
      ctx.lineWidth = SB.eliteInkW;
      ctx.stroke();
      ctx.strokeStyle = ELITE.shield;
      ctx.lineWidth = SB.eliteW;
      ctx.stroke();
    }
  } else if (type === 'shell') {
    const [px, py] = platePos(at);
    const d = (SB.piece.shell * u * scale) / Math.SQRT2; // nach rechts oben
    ctx.fillStyle = BEETLE.fill;
    ctx.strokeStyle = BEETLE.ink;
    ctx.lineWidth = BEETLE.line;
    for (let i = 0; i < SB.splinters; i++) {
      const sz = SB.splinterSize[0] + ((SB.splinterSize[1] - SB.splinterSize[0]) * i) / Math.max(1, SB.splinters - 1);
      const sx = px + d + (i - 1) * sz * (1 + u), sy = py - d - i * sz * u;
      ctx.beginPath();
      ctx.moveTo(sx, sy - sz / 2);
      ctx.lineTo(sx + sz / 2, sy + sz / 2);
      ctx.lineTo(sx - sz / 2, sy + sz / 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }
}
