// Manta Bay: Bewegung im Spiel. Die gemalte Szene ist ein Standbild ohne die beweglichen Gruppen; jede Gruppe wird
// einmal als Bildchen gerastert und pro Frame verschoben. Nur Zeichnen, keine Spiel-Logik.
// Koordinaten: Entwurfs-px (Kachel 57, Feld ab 0,0); Werte der Bewegung: MANTA_MOTION in painted-manta-bucht.js.
import { TILE } from './config.js';
import { MANTA_MOTION as M, COAST } from './painted-manta-bucht.js';

const U = 57, K = TILE / U, RAD = Math.PI / 180, PAD = 10;
const frac = (v) => ((v % 1) + 1) % 1;
// Werte linear entlang der Schlüssel lesen (ohne keys gleich verteilt), wie SMIL in der Vorschau
export function keyed(u, values, keys = values.map((_, i) => i / (values.length - 1))) {
  let i = 0;
  while (i < values.length - 2 && u > keys[i + 1]) i++;
  const k = Math.min(1, Math.max(0, (u - keys[i]) / (keys[i + 1] - keys[i] || 1)));
  return values[i] + (values[i + 1] - values[i]) * k;
}

// Lage einer Gruppe zur Zeit t (s, inklusive Phase); reduced: Ruhelage
export function mantaPose(kind, t, reduced = false) {
  const pose = { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1, alpha: 1 };
  const m = M[kind];
  if (reduced || !m?.dur) return pose;
  const u = frac(t / m.dur);
  const k = (values, keys) => keyed(u, values, keys);
  switch (kind) {
    case 'bob': pose.dy = k([0, -m.dy, 0, m.dy, 0]); pose.rot = k([0, m.rot, 0, -m.rot, 0]); break;
    case 'sway': pose.rot = k([0, m.rot, 0, -m.rot * 0.5, 0]); break;
    case 'flag': pose.sx = k([1, m.sx, 1]); break;
    case 'drift': case 'float': pose.dx = k([0, m.dx, 0]); pose.dy = k([0, m.dy, 0]); break;
    case 'glide': pose.dx = k([0, m.dx, 0]); pose.dy = k([0, m.dy, 0]); pose.rot = k([0, m.rot, 0]); break;
    case 'ring': pose.sx = pose.sy = k([1, m.scale[1], 1, m.scale[0], 1]); break;
    case 'orbit': pose.dx = k([0, m.r, 2 * m.r, m.r, 0]); pose.dy = k([0, -m.r, 0, m.r, 0]); break;
    case 'hop': pose.dy = k([0, m.dy, 0]); break;
    case 'rotor': pose.rot = k([0, 90]); break;
    case 'leap':
      pose.dy = k([0, m.dy, 8, 8, 0], [0, 0.11, 0.22, 0.9, 1]);
      pose.alpha = k([1, 1, 0, 0, 1], [0, m.show * 0.8, m.show, 0.93, 1]); break;
    case 'jump':
      pose.dx = k([0, m.dx / 2, m.dx, -8, 0], [0, 0.17, 0.34, 0.9, 1]);
      pose.dy = k([0, m.dy, 6, 6, 0], [0, 0.17, 0.34, 0.9, 1]);
      pose.rot = k([0, 0, m.rot, -m.rot, 0], [0, 0.17, 0.34, 0.9, 1]);
      pose.alpha = k([1, 1, 0, 0, 1], [0, 0.27, m.show, 0.92, 1]); break;
    default: break;
  }
  return pose;
}

const svgImage = async (body, box, w, h) => {
  const url = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box.join(' ')}" preserveAspectRatio="none">${body}</svg>`], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    cv.getContext('2d').drawImage(img, 0, 0, w, h);
    return cv;
  } finally {
    URL.revokeObjectURL(url);
  }
};

// Bildchen bauen. split: von mantaScene und buildPaintedSvg gefüllt; view: sichtbarer Ausschnitt { x, y, w, h } in
// Entwurfs-px; base: fertiges Standbild desselben Ausschnitts. top: daraus ausgeschnitten, was über Hainen und
// Meeresleben liegt (Strecke, Tribünen, Dach), und wird pro Frame wieder darüber gelegt.
export async function buildMantaSprites(split, view, base) {
  const defs = split.shared + split.defs, scale = base.width / view.w;
  const probe = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  probe.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
  probe.innerHTML = defs + split.sprites.map((s) => `<g>${s.svg}</g>`).join('');
  document.body.appendChild(probe);
  const boxes = [...probe.children].slice(-split.sprites.length).map((el) => el.getBBox());
  probe.remove();
  const list = [];
  for (let i = 0; i < split.sprites.length; i++) {
    const s = split.sprites[i], b = boxes[i];
    const x = b.x - PAD, y = b.y - PAD, w = b.width + 2 * PAD, h = b.height + 2 * PAD;
    if (x > view.x + view.w + 60 || y > view.y + view.h + 60 || x + w < view.x - 60 || y + h < view.y - 60) continue;
    const canvas = await svgImage(defs + s.svg, [x, y, w, h], Math.max(1, Math.ceil(w * scale)), Math.max(1, Math.ceil(h * scale)));
    list.push({ kind: s.kind, px: s.x, py: s.y, phase: +s.phase, below: s.below, x, y, w, h, canvas });
  }
  const top = await svgImage(defs + split.top, [view.x, view.y, view.w, view.h], base.width, base.height);
  const c = top.getContext('2d');
  c.globalCompositeOperation = 'source-in';
  c.drawImage(base, 0, 0);
  return { list, top, view };
}

// Dort, wo Stege über der Küste liegen, keine Schaumstriche (Entwurfs-px x, y, w, h)
const NO_SURF = [[-316, 646, 272, 62], [136, 30, 70, 108]];
let coastPath = null, noSurf = null;
function drawSurf(ctx, t, reduced) {
  if (typeof Path2D !== 'function') return;
  if (!coastPath) {
    coastPath = new Path2D(COAST);
    noSurf = new Path2D();
    noSurf.rect(-4000, -4000, 9000, 9000);
    for (const r of NO_SURF) noSurf.rect(...r);
  }
  ctx.save();
  ctx.clip(noSurf, 'evenodd');
  ctx.strokeStyle = '#fffef1';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 6;
  ctx.globalAlpha = 0.95;
  ctx.setLineDash([53, 6, 3, 8, 24, 11, 2, 2, 9, 2]);
  ctx.lineDashOffset = reduced ? 0 : -M.surf.dash * frac(t / M.surf.dur);
  ctx.stroke(coastPath);
  ctx.restore();
}

function drawSprite(ctx, s, t, reduced) {
  const P = mantaPose(s.kind, t + s.phase, reduced);
  if (P.alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = P.alpha;
  ctx.translate(s.px + P.dx, s.py + P.dy);
  if (P.rot) ctx.rotate(P.rot * RAD);
  if (P.sx !== 1 || P.sy !== 1) ctx.scale(P.sx, P.sy);
  ctx.drawImage(s.canvas, s.x - s.px, s.y - s.py, s.w, s.h);
  ctx.restore();
}

// ctx steht im Feld (0,0 = Feldecke, Spiel-px). Reihenfolge: Brandung und Haine/Meer, dann Strecke und Bauten, dann der Rest.
export function drawMantaMotion(ctx, sprites, t, reduced = false) {
  if (!sprites) return;
  const { list, top, view } = sprites;
  ctx.save();
  ctx.scale(K, K);
  drawSurf(ctx, t, reduced);
  for (const s of list) if (s.below) drawSprite(ctx, s, t, reduced);
  ctx.drawImage(top, view.x, view.y, view.w, view.h);
  for (const s of list) if (!s.below) drawSprite(ctx, s, t, reduced);
  ctx.restore();
}
