export { S, rng, rr, f1, smooth, blob, tc, tl } from './sdr/lib.mjs';
import { f1, smooth } from './sdr/lib.mjs';
export const INK = '#2b1a10';
export const C = {
  ink: INK,
  g: '#dcae78', gL: '#ecc48a', gLL: '#fadfa6', gD: '#c6946e', gDD: '#a37a7a', gX: '#74537a',
  warm: '#ff9446', sun: '#ffc95e', cool: '#4f62ac', shade: '#46346e',
  // Fels der drei Gipfel (Weltkarte Orakel)
  r: '#c3ae9f', rL: '#dccab4', rD: '#a08d8e', rDD: '#7d6a76',
  // behauener Stein der Koepfe
  h: '#d9c6ab', hL: '#f4e5c6', hLL: '#fff6e0', hD: '#b09a90', hDD: '#85707a',
  cr: '#f6e8cd', crD: '#c7ad88', crS: '#a78a86', crL: '#fff6e0', line: '#7a5f66', brown: '#917868',
  q: '#64dcd0', qL: '#a9f0e4', qLL: '#e4fff6', qD: '#2f9c98', qDD: '#3f6a70', qX: '#27494f',
  gold: '#f2c14e', goldL: '#ffe9a6', goldD: '#c08a2c', ember: '#ff8a2a', emberL: '#ffc55a', emberC: '#fff0b0',
  maw: '#3a1622', mawL: '#6a2430',
  p0: '#46261a', p1: '#64361f', p2: '#80452a', p3: '#985734', p4: '#b57648',
  sky1: '#35549c', sky2: '#7a66ae', sky3: '#e4707e', sky4: '#ffb45c',
  red: '#c8442e', cream: '#f3dcc0',
  wine: '#9c2c4c', wineL: '#c04a68', terra: '#cc5c32', terraL: '#e8844a', saff: '#f4ac28', pink: '#dc4890', pinkD: '#aa2a6c', viol: '#7a54c0', white: '#fff8e8',
  grass: '#8aa436', grassL: '#b6c648', grassD: '#5a7c34', leaf: '#356a3a', leafL: '#63a044',
  sea: '#1f8fae', seaL: '#4cc2c4', wat: '#2fb6c0', watL: '#9be6da', watD: '#1d7486',
  skin: '#e8b084', skinD: '#b97a52', hair: '#4a2a20', wood: '#a4672f', woodD: '#6f4324',
};
export const poly = (pts, z = true) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + (z ? 'Z' : '');
export const sm = (pts, z = true) => smooth(pts, z);
export function sample(pts, m = 10) { const out = [], n = pts.length, P = (i) => pts[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < n - 1; i++) { const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2); for (let k = 0; k < m; k++) { const t = k / m, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } }
  out.push(pts[n - 1]); return out; }
// Band mit spitz auslaufenden Enden (nie harte Enden)
export function taper(pts, up, down, ex = .8) {
  const l = sample(pts), n = l.length, A = [], B = [];
  l.forEach((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, w = Math.pow(Math.max(0, Math.sin(Math.PI * i / (n - 1))), ex);
    A.push([p[0] - nx * up * w, p[1] - ny * up * w]); B.push([p[0] + nx * down * w, p[1] + ny * down * w]); });
  return poly([...A, ...B.reverse()]);
}
export const stern4 = (x, y, r) => `M${f1(x)} ${f1(y - r)}Q${f1(x + r * .14)} ${f1(y - r * .14)} ${f1(x + r)} ${f1(y)}Q${f1(x + r * .14)} ${f1(y + r * .14)} ${f1(x)} ${f1(y + r)}Q${f1(x - r * .14)} ${f1(y + r * .14)} ${f1(x - r)} ${f1(y)}Q${f1(x - r * .14)} ${f1(y - r * .14)} ${f1(x)} ${f1(y - r)}Z`;
// Kurzformen auf einer S-Instanz
export const flat = (s, d, col, op = 1) => s.path(d, col, { stroke: null, nostroke: true, op });
export const ink = (s, d, col, sw = 3) => s.path(d, col, { stroke: INK, sw, cap: 'round' });
export const ln = (s, d, col, sw = 1.8, op = 1) => s.line(d, col, sw, { op });
// weicher Hauch ohne Rand
export function hauch(s, x, y, rx, ry, col, op, n = 5) { for (let i = 0; i < n; i++) { const k = 1 - i / (n + .5); s.ell(x, y, rx * k, ry * k, col, { op: op / n * 1.6 }); } }
