// Zwei Wege (aus DRAFT_MAPS.giants), zusammengefuehrt in Zeile 6. Rand-Rauschen haengt am Ort, damit das gemeinsame Stueck deckungsgleich ist.
import { tc, f1 } from './lib.mjs';
export const WPA = [[3, -1], [3, 3], [7, 3], [7, 6], [13, 6], [13, 11], [17, 11], [17, 14]];
export const WPB = [[-1, 11], [3, 11], [3, 9], [7, 9], [7, 6], [13, 6], [13, 2], [17, 2], [17, 5], [20, 5]];
function line(WP, start, end) {
  const P = WP.map(([c, r]) => tc(c, r)); P[0] = start(P[0]); P[P.length - 1] = end(P[P.length - 1]);
  const R = 30, poly = [P[0]];
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1];
    const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const u1 = [(b[0] - a[0]) / l1, (b[1] - a[1]) / l1], u2 = [(c[0] - b[0]) / l2, (c[1] - b[1]) / l2];
    const p1 = [b[0] - u1[0] * R, b[1] - u1[1] * R], p2 = [b[0] + u2[0] * R, b[1] + u2[1] * R];
    for (let t = 0; t <= 1.0001; t += 0.1) poly.push([(1 - t) * (1 - t) * p1[0] + 2 * (1 - t) * t * b[0] + t * t * p2[0], (1 - t) * (1 - t) * p1[1] + 2 * (1 - t) * t * b[1] + t * t * p2[1]]);
  }
  poly.push(P[P.length - 1]);
  const res = [poly[0]];
  for (let i = 1; i < poly.length; i++) { const [x0, y0] = poly[i - 1], [x1, y1] = poly[i]; const L = Math.hypot(x1 - x0, y1 - y0); const n = Math.max(1, Math.round(L / 5)); for (let k = 1; k <= n; k++) res.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]); }
  return res;
}
export const lines = [
  line(WPA, ([x]) => [x, -70], ([x]) => [x, 730]),
  line(WPB, ([, y]) => [-350, y], ([, y]) => [1250, y]),
];
const nz = (x, y, s) => Math.sin(x * 0.047 + y * 0.031 + s) * 0.55 + Math.sin(x * 0.11 - y * 0.09 + s * 2.7) * 0.3 + Math.sin(x * 0.23 + y * 0.19 + s * 5) * 0.15;
export function normals(cl) { return cl.map((p, i) => { const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L]; }); }
export function band(cl, half, amp, seed) {
  const n = normals(cl), L = [], R = [];
  for (let i = 0; i < cl.length; i++) {
    const [x, y] = cl[i];
    for (const [arr, sg] of [[L, 1], [R, -1]]) { const bx = x + n[i][0] * half * sg, by = y + n[i][1] * half * sg; const w = half + amp * nz(bx, by, seed); arr.push([x + n[i][0] * w * sg, y + n[i][1] * w * sg]); }
  }
  return 'M' + [...L, ...R.reverse()].map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
}
export function distToPath(x, y) { let m = 1e9; for (const cl of lines) for (const p of cl) { const d = Math.hypot(p[0] - x, p[1] - y); if (d < m) m = d; } return m; }
