// Straße der Riesen V2: Mal-Helfer (S, smooth, blob aus karawanenrast/quelle/lib.mjs). Koordinaten Rahmen-px (Kachel 40, Feld ab 50,50).
export const T = 40, OX = 50, OY = 50;
export const tc = (c, r) => [OX + T * c + T / 2, OY + T * r + T / 2];
export const tl = (c, r) => [OX + T * c, OY + T * r];
export const C = {
  ink:'#2b1a10',
  moos:'#718140', moosL:'#8a964a', moosLL:'#b3b35e', moosD:'#58703e', moosDD:'#435b45', gold:'#d9b04c', goldL:'#f0d074',
  shade:'#3d3a5c', storm:'#5a4a7a', light:'#ffe9a8', lightC:'#fff4cf',
  marbL:'#fdf3dc', marb:'#ead9b8', marbM:'#c9ae88', marbD:'#9d8578', marbLine:'#77606a',
  slab:'#edd29a', slabL:'#f9e6b6', slabD:'#dbba82', bed:'#c9a871', edge:'#856440', groove:'#4a3320',
  bronze:'#b9823a', bronzeL:'#e6b860', bronzeD:'#7c5428', verd:'#5fa08a', verdD:'#3d7464',
  water:'#6fb6c4', waterL:'#c4ecec', waterD:'#3c7f98', sky:'#ffd9a0',
  olive:'#8fa36a', oliveL:'#b5c286', oliveD:'#5f7a52', trunk:'#8a6244', trunkD:'#5e3f2e',
  cyp:'#3f6444', cypL:'#5f8552', cypD:'#2a4a3a',
  wood:'#a4672f', woodD:'#7a4520', tent:'#c0503c', tentL:'#d9755a', cream:'#f3dcc0', blue:'#3f78a8',
  flame:'#ff7a1f', flameM:'#ffb02e', flameC:'#fff0a0', lamp:'#ffe9a0', flower:'#e86a5a', flower2:'#f6e27a', flower3:'#d9c4f0',
};
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const f1 = (n) => (Math.round(n * 10) / 10).toString();
export class S {
  constructor() { this.o = []; }
  add(s) { this.o.push(s); return this; }
  attrs(fill, op = {}) {
    let a = ` fill="${fill || 'none'}"`;
    if (op.stroke) a += ` stroke="${op.stroke}" stroke-width="${op.sw ?? 2.4}" stroke-linejoin="${op.join || 'round'}"` + (op.cap ? ` stroke-linecap="${op.cap}"` : '') + (op.dash ? ` stroke-dasharray="${op.dash}"` : '');
    if (op.op !== undefined && op.op < 1) a += ` opacity="${f1(op.op * 100) / 100}"`;
    return a;
  }
  path(d, fill, op = {}) { if (op.stroke === undefined && fill !== null && !op.nostroke) op = { stroke: C.ink, ...op }; return this.add(`<path d="${d}"${this.attrs(fill, op)}/>`); }
  line(d, stroke, sw = 2, op = {}) { return this.add(`<path d="${d}"${this.attrs(null, { stroke, sw, cap: 'round', ...op })}/>`); }
  ell(cx, cy, rx, ry, fill, op = {}) { return this.add(`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"${this.attrs(fill, op)}/>`); }
  circ(cx, cy, r, fill, op = {}) { return this.add(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}"${this.attrs(fill, op)}/>`); }
  rect(x, y, w, h, rx, fill, op = {}) { return this.add(`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${rx ? ` rx="${rx}"` : ''}${this.attrs(fill, op)}/>`); }
  shadow(cx, cy, rx, ry, op = 0.28) { return this.ell(cx, cy, rx, ry, C.shade, { op }); }
  toString() { return this.o.join('\n'); }
}
// geschlossene glatte Kurve durch Punkte (Catmull-Rom -> Cubic)
export function smooth(pts, closed = true) {
  const n = pts.length; const P = (i) => pts[(i + n) % n];
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = closed ? P(i - 1) : pts[Math.max(0, i - 1)], p1 = P(i), p2 = closed ? P(i + 1) : pts[i + 1], p3 = closed ? P(i + 2) : pts[Math.min(n - 1, i + 2)];
    d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
export function blob(cx, cy, rx, ry, n, j, r) {
  const pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const k = 1 + (r() - 0.5) * 2 * j; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  return smooth(pts);
}
export const rr = (r, a, b) => a + (b - a) * r();
