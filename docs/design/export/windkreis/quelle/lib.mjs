// Mal-Helfer (aus strasse-der-riesen/v2/quelle/lib.mjs, Palette neu für den Windkreis). Rahmen-px, Kachel 40, Feld ab (50,50).
export const T = 40, OX = 50, OY = 50;
export const tc = (c, r) => [OX + T * c + T / 2, OY + T * r + T / 2];
export const C = {
  ink: '#2b1a10', g1: '#6fab88', g2: '#82bd94', g3: '#a3d19f', gSun: '#e4ecac', gD: '#579479', gDD: '#447b6c',
  petD: '#3d555c', pet: '#567378', petM: '#739b95', petL: '#9cc2b4', petLL: '#c6e0cf',
  gold: '#f2c14e', goldL: '#ffe8a0', goldD: '#b98425', rune: '#fff6a1', mint: '#84ead5', mintL: '#d4fff0', teal: '#2f8f8a',
  sand: '#efdcab', sandL: '#f8ebc4', sandD: '#d5b97f', edge: '#a98a58', soil: '#7d5a45', soilD: '#5a3f36', soilL: '#a47c5a',
  leaf: '#4c8f6a', leafL: '#7fbc7c', leafLL: '#b4d98a', leafD: '#336a58', trunk: '#8a6650', trunkD: '#5e4237',
  coral: '#e0684a', coralL: '#f49a70', cream: '#fbf1d8', water: '#5fc1c4', waterL: '#c2f0e6', waterD: '#3a8f99',
  flower: '#fff3d2', flower2: '#f7d95c', flower3: '#c9b6f0', white: '#f8fffb', cloud: '#eefbf4', cloudD: '#bfe0da', shade: '#22444a',
};
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const f = (n) => Math.round(n * 10) / 10;
export const rr = (r, a, b) => a + (b - a) * r();
export class S {
  constructor() { this.o = []; }
  add(s) { this.o.push(s); return this; }
  a(fill, op) {
    let a = ` fill="${fill || 'none'}"`;
    if (op.stroke) a += ` stroke="${op.stroke}" stroke-width="${op.sw ?? 2.4}" stroke-linejoin="round" stroke-linecap="round"` + (op.dash ? ` stroke-dasharray="${op.dash}"` : '');
    if (op.op !== undefined && op.op < 1) a += ` opacity="${Math.round(op.op * 100) / 100}"`;
    return a;
  }
  p(d, fill, sw = 0, op = {}) { return this.add(`<path d="${d}"${this.a(fill, sw ? { stroke: C.ink, sw, ...op } : op)}/>`); }
  l(d, stroke, sw = 2, op = {}) { return this.add(`<path d="${d}"${this.a(null, { stroke, sw, ...op })}/>`); }
  o2(d, col, sw) { return this.l(d, C.ink, sw + 4).l(d, col, sw); }
  e(cx, cy, rx, ry, fill, sw = 0, op = {}) { return this.add(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}"${this.a(fill, sw ? { stroke: C.ink, sw, ...op } : op)}/>`); }
  c(cx, cy, r, fill, sw = 0, op = {}) { return this.e(cx, cy, r, r, fill, sw, op); }
  sh(cx, cy, rx, ry, op = 0.28) { return this.e(cx, cy, rx, ry, C.shade, 0, { op }); }
  toString() { return this.o.join('\n'); }
}
export function smooth(pts, closed = true) {
  const n = pts.length; const P = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2);
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
export const blob = (cx, cy, rx, ry, n, j, r) => smooth(Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, k = 1 + (r() - 0.5) * 2 * j; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }));
export const poly = (pts, z = true) => 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L') + (z ? 'Z' : '');
export const star = (s, x, y, r, c, op = 1) => s.p(`M${f(x)} ${f(y - r)}Q${f(x + r * .14)} ${f(y - r * .14)} ${f(x + r * .75)} ${f(y)}Q${f(x + r * .14)} ${f(y + r * .14)} ${f(x)} ${f(y + r)}Q${f(x - r * .14)} ${f(y + r * .14)} ${f(x - r * .75)} ${f(y)}Q${f(x - r * .14)} ${f(y - r * .14)} ${f(x)} ${f(y - r)}Z`, c, 0, { op });
