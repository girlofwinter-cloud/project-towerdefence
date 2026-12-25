// Zauber des Magiers (Effekt 'wardCast' aus der Logik): Runenkreis am Boden und Lichtfäden zu den geschützten
// Gegnern. Nur Zeichnen; Magier und Ziele werden verfolgt, sonst gilt der Ort beim Wirken.
import { ENEMY_STYLE } from './config.js';

const C = ENEMY_STYLE.mage.cast;
const TWO_PI = Math.PI * 2;
const clamp01 = (v) => Math.max(0, Math.min(1, v));

export function drawWardCast(ctx, fx, reduced, enemyById) {
  const age = fx.max - fx.ttl;
  if (!(age >= 0) || !Number.isFinite(fx.x) || !Number.isFinite(fx.y)) return;
  const grow = reduced ? 1 : clamp01(age / C.grow);
  const m = enemyById.get(fx.enemyId) ?? fx;
  ctx.save();
  ctx.globalAlpha = clamp01(fx.ttl / C.fade);
  ctx.lineCap = 'round';
  runeCircle(ctx, m.x, m.y + C.foot, C.radius * (0.5 + 0.5 * grow), reduced ? 0 : age * C.spin);
  for (const t of fx.targets ?? []) {
    const e = enemyById.get(t.id) ?? t;
    if (e.hidden) continue;
    thread(ctx, m, e, grow);
  }
  ctx.restore();
}

// Jeder Strich liegt auf einer dunklen Unterlage, damit er auch auf Schnee und Sand lesbar bleibt
function strokeGlow(ctx) {
  for (const [color, width] of [[C.halo, C.line + C.glow], [C.ink, C.line + 2], [C.color, C.line]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function runeCircle(ctx, x, y, r, turn) {
  ctx.beginPath();
  for (const k of [1, 0.68]) {
    ctx.moveTo(x + r * k, y);
    ctx.ellipse(x, y, r * k, r * k * C.flat, 0, 0, TWO_PI);
  }
  // Runen: kleine Winkel zwischen den beiden Ringen, drehen mit
  for (let i = 0; i < C.runes; i++) {
    const a = turn + (i / C.runes) * TWO_PI;
    const px = x + Math.cos(a) * r * 0.84, py = y + Math.sin(a) * r * 0.84 * C.flat;
    ctx.moveTo(px - C.rune, py + C.rune * C.flat);
    ctx.lineTo(px, py - C.rune);
    ctx.lineTo(px + C.rune, py + C.rune * C.flat);
  }
  strokeGlow(ctx);
}

// Faden als Bogen vom Magier zum Ziel; grow lässt ihn herauswachsen, der Lichtpunkt ist die Spitze
function thread(ctx, from, to, grow) {
  const cx = (from.x + to.x) / 2, cy = (from.y + to.y) / 2 - C.sag;
  // Teilstück der quadratischen Kurve bis zum Anteil grow
  const qx = from.x + (cx - from.x) * grow, qy = from.y + (cy - from.y) * grow;
  const rx = cx + (to.x - cx) * grow, ry = cy + (to.y - cy) * grow;
  const ex = qx + (rx - qx) * grow, ey = qy + (ry - qy) * grow;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.quadraticCurveTo(qx, qy, ex, ey);
  strokeGlow(ctx);
  ctx.fillStyle = C.color;
  ctx.beginPath();
  ctx.arc(ex, ey, C.dot, 0, TWO_PI);
  ctx.fill();
}
