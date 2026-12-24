// Akt III: malt die unsichtbare SVG-Szene (render-old-world.js) samt Bewegung auf ein Canvas.
// Grund: CSS-Animationen im großen Inline-SVG flackerten auf Handy und Tablet. Ruhende Formen liegen einmal
// als Zwischenbild vor, bewegte Gruppen werden pro Bild nur verschoben, skaliert und überblendet.
import { OLD_WORLD_ISLAND, WORLD_VIEW } from './config.js';

// ---------- Bewegung (reine Rechnung, ohne DOM) ----------
const CURVES = { linear: null, 'ease-in-out': [0.42, 0, 0.58, 1] };

export function ease(name, x) {
  const curve = CURVES[name];
  if (!curve) return x;
  const [x1, y1, x2, y2] = curve;
  const at = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  let low = 0, high = 1;
  for (let i = 0; i < 20; i++) {
    const mid = (low + high) / 2;
    if (at(x1, x2, mid) < x) low = mid; else high = mid;
  }
  return at(y1, y2, (low + high) / 2);
}

function parseCss(css) {
  const transform = /transform:([^;]+)/.exec(css)?.[1] ?? '';
  const opacity = /opacity:([^;]+)/.exec(css)?.[1];
  const ops = [...transform.matchAll(/(\w+)\(([^)]*)\)/g)]
    .map(([, name, args]) => [name, args.split(',').map(parseFloat)]);
  return { ops, opacity: opacity === undefined ? null : parseFloat(opacity) };
}

// Keyframes eines Eintrags aus insel-motion.json, nach Zeit sortiert
export function keyframes(frames) {
  return Object.entries(frames).map(([time, css]) => ({ at: Number(time) / 100, ...parseCss(css) }))
    .sort((a, b) => a.at - b.at);
}

// Stand zur Zeit timeMs; delay wie animation-delay (negativ = schon unterwegs). Kurve gilt je Abschnitt, wie in CSS.
export function sample(keys, easing, ms, delay, timeMs) {
  const phase = ((((timeMs - delay) / ms) % 1) + 1) % 1;
  let next = keys.findIndex((key) => key.at > phase);
  if (next < 1) next = keys.length - 1;
  const from = keys[next - 1], to = keys[next];
  const t = ease(easing, (phase - from.at) / (to.at - from.at));
  const mix = (a, b) => a + (b - a) * t;
  return {
    ops: from.ops.map(([name, args], i) => [name, args.map((value, j) => mix(value, to.ops[i][1][j]))]),
    opacity: from.opacity === null ? null : mix(from.opacity, to.opacity),
  };
}

// ---------- Szene einlesen ----------
const PAINT = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'stroke-dashoffset'];
const RAD = Math.PI / 180;

function pathOf(el) {
  const n = (name) => Number(el.getAttribute(name) ?? 0);
  if (el.localName === 'path') return new Path2D(el.getAttribute('d'));
  const path = new Path2D();
  if (el.localName === 'circle') path.arc(n('cx'), n('cy'), n('r'), 0, 2 * Math.PI);
  else if (el.localName === 'ellipse') path.ellipse(n('cx'), n('cy'), n('rx'), n('ry'), 0, 0, 2 * Math.PI);
  else if (el.localName === 'rect' && path.roundRect) path.roundRect(n('x'), n('y'), n('width'), n('height'), n('rx'));
  else if (el.localName === 'rect') path.rect(n('x'), n('y'), n('width'), n('height'));
  else return null;
  return path;
}

// Rahmen nach der Matrix (Knoten-Koordinaten)
function boxIn(matrix, { x, y, width, height }, pad) {
  const points = [[x - pad, y - pad], [x + width + pad, y - pad], [x - pad, y + height + pad], [x + width + pad, y + height + pad]]
    .map(([px, py]) => matrix.transformPoint({ x: px, y: py }));
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

const union = (a, b) => (a ? [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])] : b);

const area = (box) => (box[2] - box[0]) * (box[3] - box[1]);
const SPREAD = 20000; // Szene-px², die ein gemeinsames Zwischenbild zusätzlich leer lassen darf

function textShape(el, matrix, alpha, paint) {
  const style = getComputedStyle(el);
  return {
    text: el.textContent, font: `${style.fontWeight} ${el.getAttribute('font-size')}px ${style.fontFamily}`,
    fill: paint.fill, matrix, alpha, box: boxIn(matrix, el.getBBox(), 4),
  };
}

// Baum aus Zwischenbildern ('run'), laufenden Formen ('live') und bewegten Gruppen ('move'), in Zeichenreihenfolge
function read(svgRoot, motions) {
  const root = { children: [], box: null };
  const add = (node, type, shape) => {
    let last = node.children.at(-1);
    // Weit verstreute Formen trennen: sonst entstehen riesige, fast leere Zwischenbilder
    if (last?.type !== type || area(union(last.box, shape.box)) > area(last.box) + area(shape.box) + SPREAD) {
      node.children.push(last = { type, shapes: [], box: null });
    }
    last.shapes.push(shape);
    last.box = union(last.box, shape.box);
    node.box = union(node.box, shape.box);
  };
  const walk = (el, node, matrix, alpha, inherited) => {
    if (el.localName === 'style' || el.style.display === 'none') return;
    const own = el.transform?.baseVal.consolidate()?.matrix;
    let m = own ? matrix.multiply(own) : matrix;
    const paint = { ...inherited };
    for (const name of PAINT) if (el.hasAttribute(name)) paint[name] = el.getAttribute(name);
    const motion = motions.get(el.getAttribute('data-fx'));
    const opacity = Number(el.getAttribute('opacity') ?? 1);
    let target = node, a = alpha * opacity, move;
    if (motion) {
      move = { type: 'move', motion, delay: motion.delays[Number(el.getAttribute('data-i'))] ?? 0,
        matrix: m, alpha, rest: opacity, children: [], box: null };
      node.children.push(move);
      target = move; m = new DOMMatrix(); a = 1;
    }
    if (el.localName === 'g' || el.localName === 'svg') {
      for (const child of el.children) walk(child, target, m, a, paint);
    } else if (el.localName === 'text') add(target, 'run', textShape(el, m, a, paint));
    else {
      const path = pathOf(el);
      if (!path) return;
      const width = Number(paint['stroke-width'] ?? 1);
      const shape = {
        path, matrix: m, alpha: a, width,
        fill: paint.fill ?? '#000', stroke: paint.stroke,
        cap: paint['stroke-linecap'] ?? 'butt', join: paint['stroke-linejoin'] ?? 'miter',
        dash: paint['stroke-dasharray']?.split(/[\s,]+/).map(Number), dashOffset: Number(paint['stroke-dashoffset'] ?? 0),
        box: boxIn(m, el.getBBox(), paint.stroke ? width * 2 : 2),
      };
      add(target, el.classList.contains('way-open') ? 'live' : 'run', shape);
    }
    if (move?.box) node.box = union(node.box, boxIn(move.matrix, {
      x: move.box[0], y: move.box[1], width: move.box[2] - move.box[0], height: move.box[3] - move.box[1],
    }, 0));
  };
  for (const child of svgRoot.children) walk(child, root, new DOMMatrix(), 1, {});
  return root;
}

// ---------- Zeichnen ----------
function paintShape(ctx, shape, alpha, march = 0) {
  ctx.save();
  const { a, b, c, d, e, f } = shape.matrix;
  ctx.transform(a, b, c, d, e, f);
  ctx.globalAlpha = alpha * shape.alpha;
  if (shape.text !== undefined) {
    ctx.font = shape.font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = shape.fill;
    ctx.fillText(shape.text, 0, 0);
  } else {
    if (shape.fill !== 'none') { ctx.fillStyle = shape.fill; ctx.fill(shape.path); }
    if (shape.stroke && shape.stroke !== 'none') {
      ctx.strokeStyle = shape.stroke;
      ctx.lineWidth = shape.width;
      ctx.lineCap = shape.cap;
      ctx.lineJoin = shape.join;
      ctx.setLineDash(shape.dash ?? []);
      ctx.lineDashOffset = shape.dashOffset - march;
      ctx.stroke(shape.path);
    }
  }
  ctx.restore();
}

// Zwischenbild je Lauf ruhender Formen; clip begrenzt große Bilder auf den sichtbaren Ausschnitt
function bake(node, k, clip, bitmaps) {
  for (const child of node.children) {
    if (child.type === 'move') {
      const { a, b, isIdentity } = child.matrix;
      bake(child, k * Math.hypot(a, b), isIdentity ? clip : null, bitmaps);
    }
    if (child.type !== 'run') continue;
    let [x0, y0, x1, y1] = child.box;
    if (clip) [x0, y0, x1, y1] = [Math.max(x0, clip[0]), Math.max(y0, clip[1]), Math.min(x1, clip[2]), Math.min(y1, clip[3])];
    const width = Math.ceil((x1 - x0) * k), height = Math.ceil((y1 - y0) * k);
    if (width <= 0 || height <= 0) continue;
    const image = document.createElement('canvas');
    image.width = width;
    image.height = height;
    const ctx = image.getContext('2d');
    ctx.scale(k, k);
    ctx.translate(-x0, -y0);
    for (const shape of child.shapes) paintShape(ctx, shape, 1);
    child.image = image;
    child.at = [x0, y0, width / k, height / k];
    bitmaps.push(image);
  }
}

function draw(ctx, node, alpha, time) {
  for (const child of node.children) {
    if (child.type === 'run') {
      if (!child.image) continue;
      ctx.globalAlpha = alpha;
      ctx.drawImage(child.image, ...child.at);
    } else if (child.type === 'live') {
      const { step, period } = WORLD_VIEW.march;
      const march = time === null ? 0 : step * ((time / (period * 1000)) % 1);
      for (const shape of child.shapes) paintShape(ctx, shape, alpha, march);
    } else if (child.box) {
      const { motion, delay } = child;
      const state = time === null ? { ops: [], opacity: null } : sample(motion.keys, motion.easing, motion.ms, delay, time);
      const a2 = alpha * child.alpha * (state.opacity ?? child.rest);
      if (a2 <= 0.005) continue;
      ctx.save();
      const { a, b, c, d, e, f } = child.matrix;
      ctx.transform(a, b, c, d, e, f);
      const [x0, y0, x1, y1] = child.box;
      const ox = x0 + (x1 - x0) * motion.origin[0], oy = y0 + (y1 - y0) * motion.origin[1];
      ctx.translate(ox, oy);
      for (const [name, [first, second]] of state.ops) {
        if (name === 'translate') ctx.translate(first, second ?? 0);
        else if (name === 'translateY') ctx.translate(0, first);
        else if (name === 'scale') ctx.scale(first, second ?? first);
        else if (name === 'scaleX') ctx.scale(first, 1);
        else if (name === 'rotate') ctx.rotate(first * RAD);
        else if (name === 'skewY') ctx.transform(1, Math.tan(first * RAD), 0, 1, 0, 0);
      }
      ctx.translate(-ox, -oy);
      draw(ctx, child, a2, time);
      ctx.restore();
    }
  }
}

export function motionTable(animations) {
  return new Map(animations.map(({ id, ms, easing, frames, delays, origin }) => [id, {
    ms, easing, delays, keys: keyframes(frames),
    origin: origin.split(' ').map((part) => parseFloat(part) / 100),
  }]));
}

// Hängt das Canvas in root ein. update() nach jeder Änderung an der Szene oder ihrer Lage aufrufen.
export function mountPainter(root, svgRoot, animations) {
  const canvas = document.createElement('canvas');
  canvas.className = 'old-world-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  root.append(canvas);
  const ctx = canvas.getContext('2d');
  const motions = motionTable(animations);
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let tree = null;
  let bitmaps = [];
  let place = null; // { x, y, scale }: Lage der Szene-Koordinate (0,0) im Fenster
  let key = '';
  let dirty = true;
  let last = 0;

  function build() {
    const width = root.clientWidth, height = root.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, OLD_WORLD_ISLAND.paint.maxDpr);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    for (const image of bitmaps) image.width = image.height = 0; // Speicher sofort freigeben
    bitmaps = [];
    tree = read(svgRoot, motions);
    const { x, y, scale } = place;
    const margin = OLD_WORLD_ISLAND.paint.margin;
    const clip = [-x / scale - margin, -y / scale - margin, (width - x) / scale + margin, (height - y) / scale + margin];
    bake(tree, scale * dpr, clip, bitmaps);
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * x, dpr * y);
    dirty = false;
    // Schild-Schrift noch nicht geladen: danach neu malen
    for (const text of svgRoot.querySelectorAll('text')) {
      const font = `32px ${getComputedStyle(text).fontFamily}`;
      if (document.fonts && !document.fonts.check(font)) document.fonts.load(font).then(() => { dirty = true; }).catch(() => {});
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!place || !canvas.getClientRects().length) return; // Insel nicht zu sehen
    if (!dirty && (still.matches || now - last < 1000 / OLD_WORLD_ISLAND.paint.fps - 2)) return;
    last = now;
    if (dirty) build();
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    draw(ctx, tree, 1, still.matches ? null : now);
  }
  requestAnimationFrame(frame);
  still.addEventListener?.('change', () => { dirty = true; });

  return function update(next, state) {
    const nextKey = JSON.stringify([next, root.clientWidth, root.clientHeight, window.devicePixelRatio, state]);
    place = next;
    if (nextKey !== key) { key = nextKey; dirty = true; }
  };
}
