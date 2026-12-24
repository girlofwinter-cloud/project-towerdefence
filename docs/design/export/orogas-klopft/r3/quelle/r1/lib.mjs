// Orogas klopft: Mal-Helfer (aus Strasse der Riesen), eigene Palette. Rahmen-px, Kachel 40, Feld ab (50,50).
export const T = 40, OX = 50, OY = 50;
export const tc = (c, r) => [OX + T * c + T / 2, OY + T * r + T / 2];
export const tl = (c, r) => [OX + T * c, OY + T * r];
export const C = {
  ink: '#2b1a10',
  ground: '#a8767a', groundL: '#c08a78', groundLL: '#dca07c', groundD: '#8d627a', groundDD: '#6a4668', shade: '#4a2b52',
  mL: '#fbeedd', m: '#e4ccb4', mD: '#bd9c94', mS: '#93737f', mLine: '#735866',
  gold: '#f2c14e', goldL: '#ffe08a', goldD: '#b98526', bronze: '#a9663a', bronzeL: '#d8925a', bronzeD: '#6e3d2a', teal: '#4f8f8c', tealL: '#7fc4b8', tealD: '#39696c',
  rock: '#8d6a78', rockL: '#ae8a8c', rockLL: '#d3a590', rockD: '#664b6b', rockDD: '#4e3858',
  moss: '#7d9140', mossL: '#a5b84c', mossD: '#566d2f', robe: '#66782f',
  cyp: '#4f6a42', cypD: '#37502f', cypL: '#789150', olive: '#8f9e66', oliveD: '#687a4a', oliveL: '#b9c488', trunk: '#8a6048',
  sky: '#4d376c', skyL: '#6c4a7c', cloud: '#b57ea6', cloudL: '#eba99c', cloudLL: '#ffd0a4', cloudD: '#84608f', far: '#665083', farL: '#8d6790',
  pathGroove: '#4f3222', pathEdge: '#b07a5c', pathEarth: '#dcb088', pathMid: '#ebc99b', flag: '#f5dcb2', flagD: '#c99a78',
  wood: '#8a4f3c', woodD: '#63362f', woodL: '#a9684a', glow: '#ffc84a', glowL: '#fff0b0', glowD: '#f08a2c', flame: '#ff7a1f', flameM: '#ffb02e', flameC: '#fff0a0',
  skin: '#b49d8d', skinL: '#d0baa8', skinD: '#8d766c', beard: '#c4ad99', beardL: '#ddc9b3', beardD: '#977f72',
  anemor: '#66c79c', pyrrheus: '#ee7438', chionea: '#a5dcf2', selandra: '#bd9ce8', brontar: '#ffd23f', cream: '#fff5e0',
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
export const NO = { stroke: null, nostroke: true };
export const flat = (s, d, col, op = 1) => s.path(d, col, { ...NO, op });
export const poly = (pts) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
