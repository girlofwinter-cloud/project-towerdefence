// Akt III: bewegte Endbosse (Zyklop, Medusa) und versteinerte Türme (Bauvorlage docs/design/elemente/Gegner-Akt-III.md,
// Werte AKT3_STYLE). Nur Zeichnen, keine Spiel-Logik. Alle Koordinaten der Endbosse in Figur-px (Box 0,0 bis w,h).
import { AKT3_STYLE as A, FIGURE_STYLE as S, TILE, ENEMY_STYLE } from './config.js';
import { AKT3_FX } from './figures-akt3.js';
import { enemyFigure } from './figures.js';
import { parseFigure, drawElements, withAlpha } from './svg-figure.js';
import { dprOf } from './sprites.js';

const U = TILE / S.unit;
const TWO_PI = Math.PI * 2;
const wave = (time, period) => 0.5 - 0.5 * Math.cos((TWO_PI * time) / period); // 0 -> 1 -> 0, Start 0

function around(ctx, [x, y], fn) {
  ctx.translate(x, y);
  fn();
  ctx.translate(-x, -y);
}

// Zyklop: Staubwolke je Schritt hinter der Figur, Risse wippen nicht mit, Glut und Auge pulsen
function drawZyklop(ctx, f, time, pose) {
  const C = A.zyklop, step = A.gait.zyklop.step;
  const age = (((time / step + pose.seed) % 1) + 1) % 1 * step;
  if (age < C.dust.life) {
    const p = age / C.dust.life, k = C.dust.from + (C.dust.to - C.dust.from) * p;
    ctx.save();
    ctx.translate(0, pose.bob);
    ctx.globalAlpha *= 1 - p;
    around(ctx, C.dust.pivot, () => ctx.scale(k, k));
    drawElements(ctx, enemyFigure('zyklop', false, 1).els);
    ctx.restore();
  }
  for (const g of f.live) {
    if (g.name === 'risse') {
      ctx.save();
      ctx.translate(0, pose.bob); // Hub aufheben
      around(ctx, [f.w / 2, f.h], () => ctx.rotate(-pose.sway));
      const glow = 1 - (1 - C.crackAlpha) * wave(time, C.crackPulse);
      for (const el of g.els) {
        const lit = el.stroke === C.crackGlow;
        if (lit) { ctx.save(); ctx.globalAlpha *= glow; }
        drawElements(ctx, [el]);
        if (lit) ctx.restore();
      }
      ctx.restore();
    } else if (g.name === 'augeglut') {
      const p = wave(time, C.eye.pulse), k = 1 + (C.eye.scale - 1) * p;
      ctx.save();
      ctx.globalAlpha *= 1 - (1 - C.eye.alpha) * p;
      around(ctx, C.eye.pivot, () => ctx.scale(k, k));
      drawElements(ctx, g.els);
      ctx.restore();
    } else drawElements(ctx, g.els);
  }
}

// Medusa: Schlangen mit Zungen pendeln um ihre Wurzel, Zungen blinken, Steine schweben, Aura-Striche laufen
function drawMedusa(ctx, f, time) {
  const M = A.medusa;
  for (const g of f.live) {
    const snake = /^(schlange|zunge)(\d)$/.exec(g.name);
    if (snake) {
      const i = Number(snake[2]) - 1;
      const t = time - i * M.offset;
      const tongue = (((t % (M.tongueOn + M.tongueOff)) + M.tongueOn + M.tongueOff) % (M.tongueOn + M.tongueOff)) < M.tongueOn;
      if (snake[1] === 'zunge' && !tongue) continue;
      ctx.save();
      around(ctx, M.snakes[i], () => ctx.rotate(Math.sin((TWO_PI * t) / M.period) * (M.angle * Math.PI) / 180));
      drawElements(ctx, g.els);
      ctx.restore();
    } else if (g.name === 'steine') {
      ctx.save();
      ctx.translate(0, -M.stoneFloat * wave(time, M.stonePeriod));
      drawElements(ctx, g.els);
      ctx.restore();
    } else if (g.name === 'aura') {
      ctx.save();
      ctx.lineDashOffset = -M.dashSpeed * time;
      drawElements(ctx, g.els);
      ctx.restore();
    } else drawElements(ctx, g.els);
  }
}

// Endboss mit bewegten Teilen statt Sprite. pose: { bob, sway, seed } der Gang-Bewegung des Aufrufers
export function drawAkt3Boss(ctx, f, fig, time, pose) {
  if (fig === 'zyklop') drawZyklop(ctx, f, time, pose);
  else drawMedusa(ctx, f, time);
}

// ---------- versteinerter Turm ----------
// Der Turm steht still: einmal in einen eigenen Puffer zeichnen und den Grau-Filter beim Kopieren anwenden,
// je Bild nur ein drawImage. Ohne ctx.filter bleibt der Turm farbig (das Zeichen am Turm zeigt den Zustand).
const buffers = new WeakMap();
const newCanvas = (w, h) => {
  if (typeof document === 'undefined' || !document.createElement) return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

export function drawPetrifiedTower(ctx, t, key, paint) {
  const x = t.x - TILE * 1.5, y = t.y - TILE * 2.5, w = TILE * 3, h = TILE * 3.5;
  const dpr = dprOf(ctx);
  const full = `${key}:${dpr}`;
  let hit = buffers.get(t);
  if (!hit || hit.key !== full) {
    const raw = newCanvas(Math.ceil(w * dpr), Math.ceil(h * dpr));
    const out = raw && newCanvas(raw.width, raw.height);
    const rc = out && raw.getContext('2d'), oc = out && out.getContext('2d');
    if (rc && oc) {
      rc.setTransform(dpr, 0, 0, dpr, -x * dpr, -y * dpr);
      paint(rc);
      if ('filter' in oc) oc.filter = A.stone.filter;
      oc.drawImage(raw, 0, 0);
      hit = { key: full, canvas: out };
      buffers.set(t, hit);
    } else hit = null;
  }
  if (hit) { ctx.drawImage(hit.canvas, x, y, w, h); return; }
  ctx.save();
  if ('filter' in ctx) ctx.filter = A.stone.filter;
  paint(ctx);
  ctx.restore();
}

let fx = null;
const fxParts = () => (fx ??= { stone: parseFigure(AKT3_FX.stone.svg).all, beam: parseFigure(AKT3_FX.beam.svg).all });
const footY = (t) => t.y + S.towerFoot * U;

// Zeichen versteinert.svg über dem Turm (Turmfuß = SVG-Punkt anchor), blendet ein
export function drawStoneSign(ctx, t, time, reduced = false) {
  const age = time - (t.petrifiedAt ?? -Infinity);
  ctx.save();
  ctx.globalAlpha *= reduced || !(age < A.stone.fade) ? 1 : Math.max(0, age / A.stone.fade);
  ctx.translate(t.x, footY(t));
  ctx.scale(U, U);
  ctx.translate(-A.stone.anchor[0], -A.stone.anchor[1]);
  drawElements(ctx, fxParts().stone);
  ctx.restore();
}

// Blickstrahl (Effekt 'petrify'): von Medusas Augenmitte zum Turm gestreckt, wächst und flackert
export function drawPetrifyBeam(ctx, e, reduced = false) {
  const beam = AKT3_FX.beam, f = enemyFigure('medusa', false);
  const x0 = e.fromX, y0 = e.fromY + S.enemyFoot * U - (f.h - A.medusa.eyes[1]) * U;
  const x1 = e.x, y1 = e.y + S.towerFoot * U - A.stone.aim * TILE;
  const age = Math.max(0, e.max - e.ttl);
  const len = Math.hypot(x1 - x0, y1 - y0) * (reduced ? 1 : Math.min(1, age / A.stone.grow));
  if (!(len > 0)) return;
  ctx.save();
  if (!reduced && Math.floor(age / A.stone.flickerStep) % 2) ctx.globalAlpha *= A.stone.flicker;
  ctx.translate(x0, y0);
  ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
  ctx.scale(len / beam.w, U * A.stone.beamHeight);
  ctx.translate(0, -beam.h / 2);
  drawElements(ctx, fxParts().beam);
  ctx.restore();
}

// Schriftzug über dem versteinerten Turm, solange er steht (nie über den oberen Feldrand); springt beim Erscheinen auf
export function drawStoneLabel(ctx, t, time, reduced = false) {
  const L = A.stone.label;
  const age = time - (t.petrifiedAt ?? -Infinity);
  const k = reduced || !(age < L.pop) ? 1 : 1 + L.popScale * (1 - Math.max(0, age) / L.pop);
  ctx.save();
  ctx.translate(t.x, Math.max(L.size, footY(t) - L.above));
  ctx.scale(k, k);
  ctx.font = L.font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = L.line;
  ctx.strokeStyle = L.ink;
  ctx.strokeText(L.text, 0, 0);
  ctx.fillStyle = L.color;
  ctx.fillText(L.text, 0, 0);
  ctx.restore();
}

// Schild-Kreis der Amazone um die Figur (x, y = Figurmitte, r in Spiel-px)
export function drawShieldRing(ctx, x, y, r) {
  const N = ENEMY_STYLE.necro, C = A.shield;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = withAlpha(N.shieldColor, C.fill);
  ctx.fill();
  ctx.strokeStyle = N.ink;
  ctx.lineWidth = C.ink;
  ctx.stroke();
  ctx.strokeStyle = N.shieldColor;
  ctx.lineWidth = C.line;
  ctx.stroke();
  ctx.restore();
}
