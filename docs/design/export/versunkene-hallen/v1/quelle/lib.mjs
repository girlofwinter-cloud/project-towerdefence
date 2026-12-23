// Mal-Helfer der Versunkenen Hallen (aus strasse-der-riesen/v1/quelle/lib.mjs). Koordinaten Rahmen-px (Kachel 40, Feld ab 50,50).
export const T = 40, OX = 50, OY = 50;
export const C = {
  ink: '#2b1a10',
  sea: '#38bcb8', seaD: '#27a0a6', seaDD: '#1a7f8e', seaL: '#66d2c4', seaLL: '#a7ecd9', foam: '#eafff2',
  ground: '#b6c776', groundL: '#cbd88c', groundLL: '#dfe7a4', groundD: '#98ae60', tuft: '#6f8f4a',
  mL: '#fdf6e3', m: '#eedfbd', mD: '#cdb48a', mS: '#a68f72', mLine: '#8a735a',
  path: '#f4e7c4', pathL: '#fff6dc', pathD: '#d9c195', pathRim: '#8a6c4c',
  gold: '#f2c14e', goldL: '#ffe79a', goldD: '#c8901f',
  coral: '#d0603c', coralL: '#f08b62', coralD: '#9c3f28',
  stone: '#d3c6ae', stoneL: '#efe6d0', stoneD: '#a9997f', stoneS: '#857660',
  moss: '#7ea55f', shade: '#1d5a66', wood: '#a4672f', woodD: '#7a4520', cream: '#f3dcc0', tent: '#c0503c',
  hair: '#d8cbb2', hairD: '#b2a084', glow: '#ffd86a',
};
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const rr = (r, a, b) => a + (b - a) * r();
export const f1 = (n) => (Math.round(n * 10) / 10).toString();
export class S {
  constructor() { this.o = []; }
  add(s) { this.o.push(s); return this; }
  attrs(fill, op = {}) {
    let a = ` fill="${fill || 'none'}"`;
    if (op.stroke) a += ` stroke="${op.stroke}" stroke-width="${op.sw ?? 2.4}" stroke-linejoin="round"` + (op.cap ? ` stroke-linecap="${op.cap}"` : '');
    if (op.op !== undefined && op.op < 1) a += ` opacity="${Math.round(op.op * 100) / 100}"`;
    return a;
  }
  path(d, fill, op = {}) { if (op.stroke === undefined && !op.nostroke) op = { stroke: C.ink, ...op }; return this.add(`<path d="${d}"${this.attrs(fill, op)}/>`); }
  flat(d, fill, op) { return this.add(`<path d="${d}"${this.attrs(fill, { op })}/>`); }
  line(d, stroke, sw = 2, op) { return this.add(`<path d="${d}"${this.attrs(null, { stroke, sw, cap: 'round', op })}/>`); }
  ell(cx, cy, rx, ry, fill, op = {}) { return this.add(`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"${this.attrs(fill, op)}/>`); }
  circ(cx, cy, r, fill, op = {}) { return this.add(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}"${this.attrs(fill, op)}/>`); }
  rect(x, y, w, h, fill, op = {}, rx = 0) { return this.add(`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${rx ? ` rx="${rx}"` : ''}${this.attrs(fill, op)}/>`); }
  poly(pts, fill, op = {}) { return this.path('M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z', fill, op); }
  toString() { return this.o.join('\n'); }
}
export function smooth(pts, closed = true) {
  const n = pts.length, P = (i) => pts[(i + n) % n];
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = closed ? P(i - 1) : pts[Math.max(0, i - 1)], p1 = P(i), p2 = closed ? P(i + 1) : pts[i + 1], p3 = closed ? P(i + 2) : pts[Math.min(n - 1, i + 2)];
    d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
export function blob(cx, cy, rx, ry, n, j, r) {
  const pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = 1 + (r() - 0.5) * 2 * j; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  return smooth(pts);
}
export const star4 = (x, y, r) => `M${f1(x)} ${f1(y - r)}Q${f1(x + r * 0.1)} ${f1(y - r * 0.1)} ${f1(x + r * 0.65)} ${f1(y)}Q${f1(x + r * 0.1)} ${f1(y + r * 0.1)} ${f1(x)} ${f1(y + r)}Q${f1(x - r * 0.1)} ${f1(y + r * 0.1)} ${f1(x - r * 0.65)} ${f1(y)}Q${f1(x - r * 0.1)} ${f1(y - r * 0.1)} ${f1(x)} ${f1(y - r)}Z`;
