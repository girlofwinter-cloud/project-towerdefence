import { C, tc, rng, f, rr, poly, blob } from './lib.mjs';
export const WP = [[-1, 2], [6, 2], [6, 6], [2, 6], [2, 11], [9, 11], [9, 4], [13, 4], [13, 10], [17, 10], [17, -1]];
export function line(cells, R = 34) {
  const P = cells.map(([c, r]) => tc(c, r)); P[0] = [-350, P[0][1]]; P[P.length - 1] = [P[P.length - 1][0], -14];
  const pl = [P[0]];
  for (let k = 1; k < P.length - 1; k++) {
    const a = P[k - 1], b = P[k], c = P[k + 1];
    const u = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const u1 = u(a, b), u2 = u(b, c), p1 = [b[0] - u1[0] * R, b[1] - u1[1] * R], p2 = [b[0] + u2[0] * R, b[1] + u2[1] * R];
    for (let t = 0; t <= 1.001; t += 0.125) pl.push([0, 1].map((j) => (1 - t) ** 2 * p1[j] + 2 * (1 - t) * t * b[j] + t * t * p2[j]));
  }
  pl.push(P[P.length - 1]);
  const res = [pl[0]];
  for (let k = 1; k < pl.length; k++) { const [x0, y0] = pl[k - 1], [x1, y1] = pl[k]; const m = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 5)); for (let j = 1; j <= m; j++) res.push([x0 + (x1 - x0) * j / m, y0 + (y1 - y0) * j / m]); }
  return res.map(([x, y]) => [x + 2.4 * Math.sin(y * .047 + 1) + 1.1 * Math.sin(y * .13), y + 2.4 * Math.sin(x * .043) + 1.1 * Math.sin(x * .117 + 2)]);
}
export const ROUTE = line(WP);
export const distToWeg = (x, y) => { let m = 1e9; for (const p of ROUTE) { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < m) m = d; } return Math.sqrt(m); };
export function band(l, half, seed, wob) {
  const r = rng(seed), ph = [r() * 6, r() * 6, r() * 6, r() * 6], L = [], R = []; let d = 0;
  l.forEach((p, i) => {
    if (i) d += Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]);
    const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1, nx = -dy / n, ny = dx / n;
    const wl = half + wob * (Math.sin(d * 0.07 + ph[0]) * 0.65 + Math.sin(d * 0.21 + ph[1]) * 0.35), wr = half + wob * (Math.sin(d * 0.06 + ph[2]) * 0.65 + Math.sin(d * 0.19 + ph[3]) * 0.35);
    L.push([p[0] + nx * wl, p[1] + ny * wl]); R.push([p[0] - nx * wr, p[1] - ny * wr]);
  });
  return poly([...L, ...R.reverse()]);
}
export function paintWeg(s) {
  const layer = (half, fill, wob, seed, op) => s.p(band(ROUTE, half, seed, wob), fill, 0, op || {});
  layer(25.5, C.shade, 3.2, 3, { op: .14 });
  layer(21.6, C.p0, 2, 4); layer(19, C.p1, 1.8, 5); layer(16.2, C.p2, 2.4, 6); layer(12, C.p3, 3, 7); layer(6.5, C.p4, 3.6, 8, { op: .6 });
  const r = rng(5), l = ROUTE, seen = [];
  for (let i = 2; i < l.length - 2; i += 3) {
    const p = l[i]; if (p[0] < -345 || seen.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 9)) continue; seen.push(p);
    const x = p[0] + rr(r, -10, 10), y = p[1] + rr(r, -10, 10), k = r();
    if (k < .24) { const rx = rr(r, 3.5, 7), ry = rr(r, 2.5, 4.5); s.p(blob(x, y + 1.2, rx, ry, 7, .16, r), C.p0, 0, { op: .7 }); s.p(blob(x, y, rx, ry, 7, .2, r), k < .12 ? '#d8bd8a' : '#bfa882', 1, { stroke: C.p0 }); }
    else if (k < .56) s.c(x, y, rr(r, 1.1, 2.6), k < .44 ? C.pk : C.p1);
    else if (k < .64) s.l(`M${f(x - 5)} ${f(y)}q5 ${f(rr(r, -3, 3))} 10 ${f(rr(r, -2, 2))}`, C.p1, 1.6);
  }
  for (let i = 5; i < l.length - 5; i += 8) {
    const a = l[i - 1], b = l[i + 1], p = l[i], n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, side = r() < .5 ? 1 : -1;
    const x = p[0] - (b[1] - a[1]) / n * 22 * side, y = p[1] + (b[0] - a[0]) / n * 22 * side;
    if (distToWeg(x, y) < 18) continue;
    if (r() < .6) s.l(`M${f(x - 5)} ${f(y - 2)}q2 1 4 5q0 -6 2 -10q0 5 1 10q2 -5 6 -6`, C.gDD, 1.8);
    else s.e(x, y, rr(r, 3, 5), rr(r, 2, 3.2), C.crD, 1.2);
  }
}
