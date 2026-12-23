// Zwei Stege aus DRAFT_MAPS.hallen (Wegpunkte in Kacheln), weiche Ecken, unregelmäßige Ränder.
import { f1, T, OX, OY } from './lib.mjs';
export const WPA = [[-1, 6], [3, 6], [3, 2], [8, 2], [8, 4], [12, 4], [12, 2], [15, 2], [15, 6], [20, 6]];
export const WPB = [[-1, 6], [3, 6], [3, 11], [8, 11], [8, 9], [12, 9], [12, 11], [15, 11], [15, 6], [20, 6]];
const tc = ([c, r]) => [OX + c * T + T / 2, OY + r * T + T / 2];
function line(WP) {
  const P = WP.map(tc); P[0] = [-352, P[0][1]]; P[P.length - 1] = [1252, P[P.length - 1][1]];
  const R = 22, poly = [P[0]];
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1];
    const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const p1 = [b[0] - (b[0] - a[0]) / l1 * R, b[1] - (b[1] - a[1]) / l1 * R], p2 = [b[0] + (c[0] - b[0]) / l2 * R, b[1] + (c[1] - b[1]) / l2 * R];
    for (let t = 0; t <= 1.0001; t += 0.1) poly.push([(1 - t) ** 2 * p1[0] + 2 * (1 - t) * t * b[0] + t * t * p2[0], (1 - t) ** 2 * p1[1] + 2 * (1 - t) * t * b[1] + t * t * p2[1]]);
  }
  poly.push(P[P.length - 1]);
  const res = [poly[0]];
  for (let i = 1; i < poly.length; i++) { const [x0, y0] = poly[i - 1], [x1, y1] = poly[i]; const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 5)); for (let k = 1; k <= n; k++) res.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]); }
  return res;
}
export const lines = [line(WPA), line(WPB)];
export const normals = (cl) => cl.map((p, i) => { const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L]; });
const nz = (x, y, s) => Math.sin(x * 0.047 + y * 0.031 + s) * 0.55 + Math.sin(x * 0.11 - y * 0.09 + s * 2.7) * 0.3 + Math.sin(x * 0.23 + y * 0.19 + s * 5) * 0.15;
export function band(cl, half, amp, seed, dy = 0) {
  const n = normals(cl), L = [], R = [];
  for (let i = 0; i < cl.length; i++) {
    const [x, y] = cl[i];
    for (const [arr, sg] of [[L, 1], [R, -1]]) { const w = half + amp * nz(x + n[i][0] * half * sg, y + n[i][1] * half * sg, seed); arr.push([x + n[i][0] * w * sg, y + dy + n[i][1] * w * sg]); }
  }
  return 'M' + [...L, ...R.reverse()].map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
}
export function distToPath(x, y) { let m = 1e9; for (const cl of lines) for (const p of cl) { const d = Math.hypot(p[0] - x, p[1] - y); if (d < m) m = d; } return m; }
