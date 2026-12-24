// Karawanenrast: Mal-Helfer. Koordinaten Rahmen-px (Kachel 40, Feld ab 50,50).
export const T = 40, OX = 50, OY = 50;
export const tc = (c, r) => [OX + T * c + T / 2, OY + T * r + T / 2];
export const tl = (c, r) => [OX + T * c, OY + T * r];
export const C = {
  ink: '#2b1a10',
  sand: '#e8954d', sandL: '#f5b565', sandLL: '#ffd593', sandD: '#c9733a', sun: '#ffe08a', sunCore: '#fff0c8', streak: '#ffe9a8',
  dune: '#7a4472',        // neu: dune-shadow
  water: '#35b8b0', waterL: '#8fe6d6', waterD: '#1f8d94', // neu: oasis-water
  tent: '#c0503c', tentD: '#8f3a32', tentL: '#d9755a', cream: '#f3dcc0', // neu: tent-red
  stoneL: '#ffecd0', stone: '#e3c9a4', stoneM: '#c7ad88', stoneD: '#a78a86', stoneLine: '#7a5f66',
  pathGroove: '#46261a', pathEdge: '#64361f', pathEarth: '#80452a', pathMid: '#985734', pathL: '#b57648',
  grass: '#7f9a3a', grassL: '#adbd52', tuft: '#4b5c24', palm: '#5d8a3a', palmD: '#3f6a30', palmL: '#8fb04a', trunk: '#a0703e', trunkD: '#7a4f2a',
  fur: '#c98f55', furD: '#9a6a3e', furL: '#e3b87c', wood: '#a4672f', woodD: '#7a4520', gold: '#f2c14e', lamp: '#ffe9a0', flame: '#ff7a1f', flameM: '#ffb02e', flameC: '#fff0a0',
  rune: '#6b4a8a',
  // Goetterberg (goetterberg.svg)
  fl: '#b7a0d0', flL: '#cdb9e0', flLL: '#e9def4', flD: '#957cb8', flDD: '#7a619f', flX: '#5c467f', rose: '#dd9fc4', roseL: '#efc3da',
  cr: '#f6e8cd', crL: '#fffaf0', crD: '#c7ad88', crS: '#a89072', pet: '#50777a', petL: '#509996', tuerk: '#64dcd0', petD: '#35565c', goldD: '#c89430', glut: '#ffd469', glutL: '#fff6a1',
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
  shadow(cx, cy, rx, ry, op = 0.28) { return this.ell(cx, cy, rx, ry, C.dune, { op }); }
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
