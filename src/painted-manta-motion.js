// Manta Bay: Bewegung im Spiel. Die gemalte Szene ist ein Standbild ohne die beweglichen Gruppen; jede Gruppe wird
// einmal als Bildchen gerastert und pro Frame verschoben. Nur Zeichnen, keine Spiel-Logik.
// Koordinaten: Entwurfs-px (Kachel 57, Feld ab 0,0); Werte der Bewegung: MANTA_MOTION in painted-manta-bucht.js.
import { TILE, MANTA_NIGHT } from './config.js';
import { MANTA_MOTION as M, COAST } from './painted-manta-bucht.js';
import { FIGUREN, NB_MOTION as NB, SCHATTEN, LOCH, HELL, STRAHL, keil } from './painted-manta-nacht.js';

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

// ---------- Albtraum (B-326): Lage der Figuren und Schwenk der Kegel zur Zeit t ----------
export function nachtFigur(kind, t, reduced = false) {
  if (kind === 'blitz') {
    const { dur, on, alpha, scale } = NB.blitz, s = frac(t / dur) * dur;
    return { alpha: !reduced && s < on[2] ? keyed(s, alpha, on) : 0, scale };
  }
  if (kind === 'funkel') return { alpha: NB.funkel.deck * (reduced ? NB.funkel.still : keyed(frac(t / NB.funkel.dur), NB.funkel.alpha)), scale: 1 };
  const f = NB.firework;
  if (reduced) return { alpha: f.still.alpha, scale: f.still.scale };
  const u = frac(t / f.dur);
  return { alpha: keyed(u, f.alpha, f.keys), scale: keyed(u, f.scale, f.keys) };
}
export const kegelWinkel = (k, t, reduced = false) => (reduced ? 0 : -k.sweep * Math.cos((2 * Math.PI * t) / k.dur));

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
// Ausschnitt, den ein schwenkender Kegel samt Lichtfleck je erreicht (Entwurfs-px)
function schwenkBox(k) {
  const pts = keil(k).match(/-?[\d.]+/g).map(Number), [sx, sy] = k.src, [ax, ay] = k.aim;
  const xy = [];
  for (let i = 0; i < pts.length; i += 2) xy.push([pts[i], pts[i + 1]]);
  for (const [dx, dy] of [[-1.5, 0], [1.5, 0], [0, -1.5], [0, 1.5]]) xy.push([ax + dx * k.w, ay + dy * k.w]);
  const alle = [];
  for (let step = -4; step <= 4; step++) {
    const a = k.sweep * (step / 4) * RAD, c = Math.cos(a), sn = Math.sin(a);
    for (const [x, y] of xy) alle.push([sx + c * (x - sx) - sn * (y - sy), sy + sn * (x - sx) + c * (y - sy)]);
  }
  const xs = alle.map((q) => q[0]), ys = alle.map((q) => q[1]);
  return [Math.floor(Math.min(...xs)), Math.floor(Math.min(...ys)), Math.ceil(Math.max(...xs) - Math.min(...xs)) + 2, Math.ceil(Math.max(...ys) - Math.min(...ys)) + 2];
}

// Albtraum: Figuren einmal rastern, je schwenkendem Kegel die Ausschnitte ohne Schatten und in Tagfarben
async function buildNacht(night, scale) {
  const figs = {};
  for (const [name, body] of Object.entries(FIGUREN)) {
    const feuer = name.startsWith('feuer'), r = feuer ? 64 : 16, gross = feuer ? 1.3 : 1;
    const px = Math.ceil(2 * r * scale * gross);
    figs[name] = { r, canvas: await svgImage(body, [-r, -r, 2 * r, 2 * r], px, px) };
  }
  const kegel = [];
  for (const k of night.kegel) {
    const box = schwenkBox(k), w = Math.ceil(box[2] * scale), h = Math.ceil(box[3] * scale);
    const open = await svgImage(night.open, box, w, h);
    const hell = await svgImage(night.hell, box, w, h);
    // Lichter liegen auch auf den Leuten und Bauten: nur dort, wo das Hell-Bild deckt
    const lc = hell.getContext('2d');
    lc.globalCompositeOperation = 'source-atop';
    lc.drawImage(await svgImage(night.licht, box, w, h), 0, 0);
    lc.globalCompositeOperation = 'source-over';
    const off = document.createElement('canvas'), out = document.createElement('canvas');
    off.width = out.width = w; off.height = out.height = h;
    const o = off.getContext('2d');
    const rund = (stops) => { const g = o.createRadialGradient(0, 0, 0, 0, 0, 1); for (const [at, a] of stops) g.addColorStop(at, `rgba(0,0,0,${a})`); return g; };
    const [sx, sy] = k.src, [ax, ay] = k.aim;
    const strahl = o.createLinearGradient(sx, sy, ax, ay);
    const hex = (a) => k.col + Math.round(a * 255).toString(16).padStart(2, '0');
    strahl.addColorStop(0, hex(k.mast ? STRAHL.mast : STRAHL.leute));
    strahl.addColorStop(1, hex(STRAHL.ziel));
    kegel.push({
      ...k, box, off, out, o, open, hell, strahl, keil: new Path2D(keil(k)),
      loch: rund([[0, 1], [0.6, 0.9], [1, 0]]), licht: rund([[0, 1], [0.68, 0.92], [1, 0]]),
    });
  }
  return { figs, kegel, blitze: night.blitze, funkel: night.funkel, feuerwerk: night.feuerwerk };
}

export async function buildMantaSprites(split, view, base) {
  const defs = split.shared + split.defs, scale = base.width / view.w;
  const probe = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  probe.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
  probe.innerHTML = defs + split.sprites.map((s) => `<g>${s.svg}</g>`).join('');
  document.body.appendChild(probe);
  const boxes = [...probe.children].slice(-split.sprites.length).map((el) => el.getBBox());
  probe.remove();
  const list = [];
  // Albtraum: Bildchen liegen unter dem Schatten, deshalb in Ruhelage mit dem Schatten abdunkeln (halbe Auflösung reicht)
  const half = scale / 2;
  const shade = split.night ? await svgImage(split.night.shadow, [view.x, view.y, view.w, view.h], Math.ceil(view.w * half), Math.ceil(view.h * half)) : null;
  for (let i = 0; i < split.sprites.length; i++) {
    const s = split.sprites[i], b = boxes[i];
    const x = b.x - PAD, y = b.y - PAD, w = b.width + 2 * PAD, h = b.height + 2 * PAD;
    if (x > view.x + view.w + 60 || y > view.y + view.h + 60 || x + w < view.x - 60 || y + h < view.y - 60) continue;
    const canvas = await svgImage(defs + s.svg, [x, y, w, h], Math.max(1, Math.ceil(w * scale)), Math.max(1, Math.ceil(h * scale)));
    if (shade) {
      const c = canvas.getContext('2d');
      c.globalCompositeOperation = 'source-atop';
      c.drawImage(shade, (x - view.x) * half, (y - view.y) * half, w * half, h * half, 0, 0, canvas.width, canvas.height);
      c.globalCompositeOperation = 'source-over';
    }
    list.push({ kind: s.kind, px: s.x, py: s.y, phase: +s.phase, below: s.below, x, y, w, h, canvas });
  }
  const top = await svgImage(defs + split.top, [view.x, view.y, view.w, view.h], base.width, base.height);
  const c = top.getContext('2d');
  c.globalCompositeOperation = 'source-in';
  c.drawImage(base, 0, 0);
  const night = split.night ? await buildNacht(split.night, scale) : null;
  return { list, top, view, night };
}

// Dort, wo Stege über der Küste liegen, keine Schaumstriche (Entwurfs-px x, y, w, h)
const NO_SURF = [[-316, 646, 272, 62], [136, 30, 70, 108]];
let coastPath = null, noSurf = null;
function drawSurf(ctx, t, reduced, night) {
  if (typeof Path2D !== 'function') return;
  if (!coastPath) {
    coastPath = new Path2D(COAST);
    noSurf = new Path2D();
    noSurf.rect(-4000, -4000, 9000, 9000);
    for (const r of NO_SURF) noSurf.rect(...r);
  }
  ctx.save();
  ctx.clip(noSurf, 'evenodd');
  ctx.strokeStyle = night ? MANTA_NIGHT.surf : '#fffef1';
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

// Schwenkender Kegel: nimmt den Schatten weg (Bild ohne Schatten durch die Maske), Leute im Licht, Strahl. Alles in
// einen eigenen Puffer (k.out), neu nur wenn er sich um NB.schwenk Grad weitergedreht hat; je Frame ein drawImage.
function malKegel(k, stufe) {
  const o = k.o, out = k.out.getContext('2d'), [bx, by, bw, bh] = k.box, [sx, sy] = k.src, [ax, ay] = k.aim;
  const winkel = stufe * NB.schwenk * RAD, kx = k.off.width / bw, ky = k.off.height / bh;
  const feld = (c) => c.setTransform(kx, 0, 0, ky, -bx * kx, -by * ky);
  const drehen = (c) => { c.translate(sx, sy); c.rotate(winkel); c.translate(-sx, -sy); };
  const bild = (img, keilAlpha, verlauf, fleckAlpha) => {
    o.setTransform(1, 0, 0, 1, 0, 0);
    o.globalCompositeOperation = 'source-over';
    o.clearRect(0, 0, k.off.width, k.off.height);
    feld(o);
    drehen(o);
    o.fillStyle = `rgba(0,0,0,${keilAlpha})`;
    o.fill(k.keil);
    o.translate(ax, ay);
    o.scale(k.w * 1.5, k.w * 1.2);
    o.globalAlpha = fleckAlpha;
    o.fillStyle = verlauf;
    o.beginPath();
    o.arc(0, 0, 1, 0, 2 * Math.PI);
    o.fill();
    o.globalAlpha = 1;
    o.setTransform(1, 0, 0, 1, 0, 0);
    o.globalCompositeOperation = 'source-in';
    o.drawImage(img, 0, 0);
    out.drawImage(k.off, 0, 0);
  };
  out.setTransform(1, 0, 0, 1, 0, 0);
  out.clearRect(0, 0, k.out.width, k.out.height);
  bild(k.open, LOCH.keil, k.loch, SCHATTEN.loch);
  bild(k.hell, HELL.keil, k.licht, HELL.fleck);
  feld(out);
  drehen(out);
  out.fillStyle = k.strahl;
  out.fill(k.keil);
  k.stufe = stufe;
}
function drawKegel(ctx, k, t, reduced) {
  const stufe = Math.round(kegelWinkel(k, t, reduced) / NB.schwenk);
  if (stufe !== k.stufe) malKegel(k, stufe);
  ctx.drawImage(k.out, ...k.box);
}

// Kegel und Figuren des Albtraums (ctx in Entwurfs-px); außerhalb des Ausschnitts wird nichts gezeichnet
export function drawMantaNacht(ctx, night, view, t, reduced = false) {
  for (const k of night.kegel) drawKegel(ctx, k, t, reduced);
  const vorher = ctx.globalAlpha;
  const figur = (name, x, y, p, k = 1) => {
    if (p.alpha <= 0.01) return;
    const f = night.figs[name], r = f.r * p.scale * k;
    if (x + r < view.x || y + r < view.y || x - r > view.x + view.w || y - r > view.y + view.h) return;
    ctx.globalAlpha = p.alpha;
    ctx.drawImage(f.canvas, x - r, y - r, 2 * r, 2 * r);
  };
  for (const [x, y, phase] of night.funkel) figur('funkel', x, y, nachtFigur('funkel', t + phase, reduced));
  night.blitze.forEach(([x, y, phase]) => figur('blitz', x, y, nachtFigur('blitz', t + phase, reduced)));
  for (const [x, y, name, phase, k] of night.feuerwerk) figur(name, x, y, nachtFigur('firework', t + phase, reduced), k);
  ctx.globalAlpha = vorher;
}

// ctx steht im Feld (0,0 = Feldecke, Spiel-px). Reihenfolge: Brandung und Haine/Meer, dann Strecke und Bauten, dann der Rest.
export function drawMantaMotion(ctx, sprites, t, reduced = false) {
  if (!sprites) return;
  const { list, top, view, night } = sprites;
  ctx.save();
  ctx.scale(K, K);
  drawSurf(ctx, t, reduced, !!night);
  for (const s of list) if (s.below) drawSprite(ctx, s, t, reduced);
  ctx.drawImage(top, view.x, view.y, view.w, view.h);
  for (const s of list) if (!s.below) drawSprite(ctx, s, t, reduced);
  if (night) drawMantaNacht(ctx, night, view, t, reduced);
  ctx.restore();
}
