// Gemeinsame Zeichenhilfen für Karten mit bewegten SVG-Figuren über der gemalten Szene (Windkreis, Orogas klopft).
// Nur Zeichnen, keine Spiel-Logik.
import { VIEW_WIDTH } from './config.js';
import { parseFigure, drawElements, boxOf } from './svg-figure.js';

export const TWO_PI = 2 * Math.PI;
export const lerp = (a, b, k) => a + (b - a) * k;
export const clamp01 = (v) => Math.max(0, Math.min(1, v));
export const wrap = (v, n) => ((v % n) + n) % n;
export const swing01 = (t, period) => (1 - Math.cos((TWO_PI * t) / period)) / 2; // 0 -> 1 -> 0 je Periode
// Stützstellen [[u, Wert], ...] linear verbunden (u 0..1)
export const track = (u, keys) => {
  let i = 1;
  while (i < keys.length - 1 && keys[i][0] < u) i++;
  const [a, va] = keys[i - 1], [b, vb] = keys[i];
  return lerp(va, vb, clamp01((u - a) / (b - a)));
};

// side: nur, was aus dem Canvas in die Seitenzonen breiter Fenster ragt
export const shownIn = (side) => (side ? (x, r) => x - r < 0 || x + r > VIEW_WIDTH : () => true);

// Figurensatz: sources = { Name: SVG }, cfg = { step, max } der Auflösungsstufen.
// Jede Figur wird einmal in Bildschirmauflösung vorgerendert und je Frame nur noch als Bild gelegt
// (res = Geräte-px je Canvas-Einheit); ohne document (Node) wird direkt gezeichnet.
export function figureSet(sources, cfg) {
  let parsed = null;
  const sprites = new Map(); // name -> { canvas, res }
  let res = 1;
  const figures = () => (parsed ??= Object.fromEntries(Object.entries(sources).map(([name, svg]) => {
    const els = parseFigure(svg).all;
    const [x0, y0, x1, y1] = boxOf(els);
    return [name, { els, box: [Math.floor(x0) - 2, Math.floor(y0) - 2, Math.ceil(x1 - x0) + 4, Math.ceil(y1 - y0) + 4] }];
  })));
  const setResolution = (ctx) => {
    const m = ctx.getTransform?.();
    const k = m ? Math.hypot(m.a, m.b) : 1;
    res = Math.min(cfg.max, Math.max(1, Math.ceil(k / cfg.step) * cfg.step));
  };
  const spriteOf = (name) => {
    if (typeof document === 'undefined') return null;
    let sp = sprites.get(name);
    if (!sp || sp.res !== res) {
      const { els, box: [x, y, w, h] } = figures()[name];
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(w * res);
      canvas.height = Math.ceil(h * res);
      const c = canvas.getContext('2d');
      c.scale(res, res);
      c.translate(-x, -y);
      drawElements(c, els);
      sprites.set(name, (sp = { canvas, res }));
    }
    return sp;
  };
  // Figur an (x, y). s/sx/sy Maßstab, rot, skew (Neigung in y, rad), alpha, pivot = Drehpunkt in Figur-Koordinaten
  const draw = (ctx, name, x, y, o, shown) => {
    const { s = 1, sx = s, sy = s, rot = 0, skew = 0, alpha = 1, pivot } = o;
    const figure = figures()[name];
    const reach = Math.max(Math.abs(figure.box[0]), Math.abs(figure.box[0] + figure.box[2])) * Math.abs(sx); // ragt die Figur aus dem Canvas?
    if (!(alpha > 0) || !shown(x, reach)) return;
    ctx.save();
    ctx.translate(x, y);
    if (pivot) ctx.translate(pivot[0], pivot[1]);
    if (rot) ctx.rotate(rot);
    if (skew) ctx.transform(1, Math.tan(skew), 0, 1, 0, 0);
    if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
    if (pivot) ctx.translate(-pivot[0], -pivot[1]);
    if (alpha < 1) ctx.globalAlpha *= alpha;
    const sp = spriteOf(name);
    if (sp) ctx.drawImage(sp.canvas, figure.box[0], figure.box[1], sp.canvas.width / sp.res, sp.canvas.height / sp.res);
    else drawElements(ctx, figure.els);
    ctx.restore();
  };
  return { figures, setResolution, draw };
}
