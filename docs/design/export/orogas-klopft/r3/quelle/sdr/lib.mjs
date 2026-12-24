// Strasse der Riesen: Mal-Helfer (aus Karawanenrast uebernommen). Koordinaten Rahmen-px (Kachel 40, Feld ab 50,50).
export const T = 40, OX = 50, OY = 50;
export const tc = (c, r) => [OX + T * c + T / 2, OY + T * r + T / 2];
export const tl = (c, r) => [OX + T * c, OY + T * r];
export const C = {
  ink: '#2b1a10',
  ground: '#d8b45a', groundL: '#e8c96e', groundLL: '#f7df94', groundD: '#bd9443', meadow: '#a5a64c', meadowL: '#c2bc5e', meadowD: '#77833a',
  shade: '#6b4470',
  mL: '#fbf0d6', m: '#e6d3ae', mD: '#c4a984', mS: '#9c846f', mLine: '#7a6350',
  bronze: '#b9772f', bronzeL: '#e6ab50', bronzeD: '#7a4a22', patina: '#4e9c8c', patinaL: '#83c4ae',
  red: '#b4493a', redL: '#d56a50', gold: '#f2c14e', goldL: '#ffe08a',
  cyp: '#47683a', cypD: '#324d2e', cypL: '#6e8f47', olive: '#8f9e66', oliveD: '#697c4c', oliveL: '#bac48a', trunk: '#9a744c', trunkD: '#6f4f30',
  wood: '#a4672f', woodD: '#7a4520', cream: '#f3dcc0', tent: '#c0503c', tentL: '#d9755a', furL: '#e3b87c',
  pathGroove: '#4f3222', pathEdge: '#6e472f', pathEarth: '#8d6041', pathMid: '#a3764f', flag: '#c9a87d', flagL: '#dfc396',
  water: '#3fa9b4', waterL: '#9ad9d2', glow: '#ffd86a', glowL: '#fff0b0', flame: '#ff7a1f', flameM: '#ffb02e', flameC: '#fff0a0', door: '#452a22',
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
