// Pruefung der Fuenf: Mal-Helfer (aus Strasse der Riesen uebernommen). Rahmen-px: Kachel 40, Feld ab (50,50).
export const T = 40, OX = 50, OY = 50;
export const tc = (c, r) => [OX + T * c + T / 2, OY + T * r + T / 2];
export const INK = '#2b1a10';
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const f1 = (n) => (Math.round(n * 10) / 10).toString();
export class S {
  constructor() { this.o = []; }
  add(s) { this.o.push(s); return this; }
  at(fill, op) {
    let a = ` fill="${fill || 'none'}"`;
    if (op.stroke) a += ` stroke="${op.stroke}" stroke-width="${op.sw ?? 2.2}" stroke-linejoin="round" stroke-linecap="round"` + (op.dash ? ` stroke-dasharray="${op.dash}"` : '');
    if (op.op !== undefined && op.op < 1) a += ` opacity="${Math.round(op.op * 100) / 100}"`;
    return a;
  }
  p(d, fill, sw = 2, op) { return this.add(`<path d="${d}"${this.at(fill, { stroke: INK, sw, op })}/>`); }
  f(d, fill, op) { return this.add(`<path d="${d}"${this.at(fill, { op })}/>`); }
  l(d, col, sw = 1.6, op, dash) { return this.add(`<path d="${d}"${this.at(null, { stroke: col, sw, op, dash })}/>`); }
  e(cx, cy, rx, ry, fill, sw = 0, op, col = INK) { return this.add(`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"${this.at(fill, { stroke: sw ? col : null, sw, op })}/>`); }
  c(cx, cy, r, fill, sw = 0, op, col = INK) { return this.add(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}"${this.at(fill, { stroke: sw ? col : null, sw, op })}/>`); }
  toString() { return this.o.join('\n'); }
}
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
export const star = (x, y, r) => `M${f1(x)} ${f1(y - r)}Q${f1(x + r * 0.16)} ${f1(y - r * 0.16)} ${f1(x + r)} ${f1(y)}Q${f1(x + r * 0.16)} ${f1(y + r * 0.16)} ${f1(x)} ${f1(y + r)}Q${f1(x - r * 0.16)} ${f1(y + r * 0.16)} ${f1(x - r)} ${f1(y)}Q${f1(x - r * 0.16)} ${f1(y - r * 0.16)} ${f1(x)} ${f1(y - r)}Z`;
export const spiral = (x, y, r, dir = 1, turns = 1.7) => { let d = ''; for (let i = 0; i <= 22; i++) { const t = i / 22, a = t * turns * Math.PI * 2 * dir, q = r * (1 - t * 0.85); d += `${i ? 'L' : 'M'}${f1(x + Math.cos(a) * q)} ${f1(y + Math.sin(a) * q)}`; } return d; };
export const flame = (s, x, y, h, w) => { s.p(`M${x} ${y - h}C${x + w * 0.2} ${y - h * 0.62} ${x + w} ${y - h * 0.5} ${x + w * 0.8} ${y - h * 0.18}Q${x + w * 0.6} ${y + 1} ${x} ${y}Q${x - w * 0.8} ${y + 1} ${x - w * 0.8} ${y - h * 0.28}C${x - w * 0.8} ${y - h * 0.5} ${x - w * 0.3} ${y - h * 0.45} ${x} ${y - h}Z`, '#ff7a1f', 1.4); s.f(`M${x} ${y - h * 0.6}Q${x + w * 0.55} ${y - h * 0.25} ${x} ${y - 1.5}Q${x - w * 0.5} ${y - h * 0.22} ${x} ${y - h * 0.6}Z`, '#ffd23f'); };
export const bolt = (x, y, k = 1) => `M${f1(x + 3 * k)} ${f1(y - 14 * k)}L${f1(x - 6 * k)} ${f1(y + 2 * k)}L${f1(x)} ${f1(y + 1 * k)}L${f1(x - 4 * k)} ${f1(y + 14 * k)}L${f1(x + 8 * k)} ${f1(y - 4 * k)}L${f1(x + 2 * k)} ${f1(y - 3 * k)}L${f1(x + 7 * k)} ${f1(y - 14 * k)}Z`;
// Wolke: flache Unterseite, bauschige Oberseite
export const cloud = (s, x, y, w, h, op, sw = 1.6, col = '#ffffff', sh = '#d5e4f4') => {
  const d = `M${f1(x - w)} ${f1(y)}Q${f1(x - w * 1.08)} ${f1(y - h * 0.55)} ${f1(x - w * 0.62)} ${f1(y - h * 0.55)}Q${f1(x - w * 0.55)} ${f1(y - h * 1.15)} ${f1(x - w * 0.12)} ${f1(y - h * 0.92)}Q${f1(x + w * 0.2)} ${f1(y - h * 1.45)} ${f1(x + w * 0.52)} ${f1(y - h * 0.82)}Q${f1(x + w * 1.02)} ${f1(y - h * 0.8)} ${f1(x + w)} ${f1(y)}Q${f1(x)} ${f1(y + h * 0.3)} ${f1(x - w)} ${f1(y)}Z`;
  if (sw) s.p(d, col, sw, op); else s.f(d, col, op);
  s.f(`M${f1(x - w * 0.86)} ${f1(y - 2)}Q${f1(x - w * 0.3)} ${f1(y - h * 0.34)} ${f1(x + w * 0.1)} ${f1(y - h * 0.1)}Q${f1(x + w * 0.55)} ${f1(y - h * 0.38)} ${f1(x + w * 0.9)} ${f1(y - 2)}Q${f1(x)} ${f1(y + h * 0.18)} ${f1(x - w * 0.86)} ${f1(y - 2)}Z`, sh, op);
};
