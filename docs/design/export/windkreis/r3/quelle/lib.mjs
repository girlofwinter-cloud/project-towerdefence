// Mal-Helfer Windkreis R2. Rahmen-px, Kachel 40, Feld ab (50,50). Farben: Ort Runenhain (Weltkarte), Strich Akt III.
export const T = 40, OX = 50, OY = 50;
export const tc = (c, r) => [OX + T * c + T / 2, OY + T * r + T / 2];
export const C = {
  ink: '#2b1a10',
  // Stein des Runenhains (runenhain.svg)
  pet: '#567378', petL: '#739b95', petLL: '#9dc0b4', petD: '#415a63', petDD: '#30434d', gold: '#f2c14e', goldL: '#ffe4a0', rune: '#fff6a1', runeHi: '#fffaf0', tuerk: '#64dcd0', mint: '#84ead5', teal: '#509996',
  // Hang (orte-ansicht)
  g: '#87a893', gL: '#a9c6a6', gLL: '#bcd1a6', gD: '#7e9e92', gDD: '#587a7a', meadow: '#b4c381', meadowL: '#cbd08e',
  berg: '#a7c4ae', bergD: '#88a597', bergL: '#c2d6b8', nebel: '#e8f2d8', nebelK: '#cfe0dc', warm: '#ffe3a0', kuehl: '#6f6a96', shade: '#3a4466',
  // Baum
  cyp: '#527d70', cypD: '#3c6260', cypL: '#9fb877', bush: '#7c9c6b', bushL: '#abc07c', bushD: '#5b7d5f', trunk: '#7a5a48',
  // Stein der Riesen, Zelt, Weg
  cr: '#f6e8cd', crD: '#c7ad88', crS: '#a78a86', crL: '#fff6e0', line: '#7a5f66', red: '#da5340', cream: '#fff3d2',
  p0: '#46301f', p1: '#654327', p2: '#8a6340', p3: '#a67d55', p4: '#bd966a', pk: '#d9bd8e',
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
    if (op.op !== undefined && op.op < 1) a += ` opacity="${Math.round(op.op * 1000) / 1000}"`;
    return a;
  }
  p(d, fill, sw = 0, op = {}) { return this.add(`<path d="${d}"${this.a(fill, sw ? { stroke: C.ink, sw, ...op } : op)}/>`); }
  l(d, stroke, sw = 2, op = {}) { return this.add(`<path d="${d}"${this.a(null, { stroke, sw, ...op })}/>`); }
  e(x, y, rx, ry, fill, sw = 0, op = {}) { return this.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"${this.a(fill, sw ? { stroke: C.ink, sw, ...op } : op)}/>`); }
  c(x, y, r, fill, sw = 0, op = {}) { return this.e(x, y, r, r, fill, sw, op); }
  toString() { return this.o.join('\n'); }
}
export const poly = (pts, z = true) => 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L') + (z ? 'Z' : '');
export function smooth(pts, closed = true) {
  const n = pts.length, P = (i) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2); d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return d + (closed ? 'Z' : '');
}
export function blob(x, y, rx, ry, n, j, r) { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, k = 1 + (r() - .5) * 2 * j; p.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]); } return smooth(p); }
// Catmull-Rom dicht abtasten
export function sample(pts, m = 12) { const out = [], n = pts.length, P = (i) => pts[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < n - 1; i++) { const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2); for (let k = 0; k < m; k++) { const t = k / m, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } }
  out.push(pts[n - 1]); return out; }
// spitz auslaufendes Band (nie harte Enden): up/down = Breite ueber und unter der Linie
export function taper(pts, up, down, ex = .8) {
  const l = sample(pts), n = l.length, A = [], B = [];
  l.forEach((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, w = Math.pow(Math.max(0, Math.sin(Math.PI * i / (n - 1))), ex);
    A.push([p[0] - nx * up * w, p[1] - ny * up * w]); B.push([p[0] + nx * down * w, p[1] + ny * down * w]); });
  return poly([...A, ...B.reverse()]);
}
export const num = (d, fx) => { let i = 0, px = 0; return d.replace(/-?\d+(\.\d+)?/g, (m) => { if (i++ % 2 === 0) { px = +m; return '\u0001'; } const [x, y] = fx(px, +m); return `${f(x)} ${f(y)}`; }).replace(/\u0001[ ,]*/g, ''); };
export const shadowPoly = (s, pts, op = .22) => s.p(poly(pts), C.shade, 0, { op });
// weicher Nebelballen ohne Rand: mehrere durchscheinende Lagen (wie ein radialer Verlauf, ohne Filter)
export function hauch(s, x, y, rx, ry, col, op, n = 6) { for (let i = 0; i < n; i++) { const k = 1 - i / (n + .6); s.e(x, y, rx * k, ry * k, col, 0, { op: op / n * 1.7 }); } }
// zusammenhaengende Schwade: ueberlappende Ballen entlang einer Linie, an den Enden duenner
export function schwade(s, pts, r0, col, op, seed, flachheit = .42) {
  const q = rng(seed), l = sample(pts, 14), L = l.reduce((a, p, i) => a + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0), n = Math.max(2, Math.round(L / (r0 * .75)));
  for (let i = 0; i <= n; i++) { const p = l[Math.round(i / n * (l.length - 1))], w = .45 + .55 * Math.sin(Math.PI * (i + .5) / (n + 1)); hauch(s, p[0] + rr(q, -r0 * .25, r0 * .25), p[1] + rr(q, -r0 * flachheit * .35, r0 * flachheit * .35), r0 * w * rr(q, .85, 1.35), r0 * w * flachheit * rr(q, .8, 1.25), col, op, 6); }
}
export const stern4 = (x, y, r) => `M${f(x)} ${f(y - r)}Q${f(x + r * .13)} ${f(y - r * .13)} ${f(x + r)} ${f(y)}Q${f(x + r * .13)} ${f(y + r * .13)} ${f(x)} ${f(y + r)}Q${f(x - r * .13)} ${f(y + r * .13)} ${f(x - r)} ${f(y)}Q${f(x - r * .13)} ${f(y - r * .13)} ${f(x)} ${f(y - r)}Z`;
