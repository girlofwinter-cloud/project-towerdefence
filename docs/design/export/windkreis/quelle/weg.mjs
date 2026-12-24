// Wege aus weg.json: Wind A = waypoints, Wind B = extraPaths[0]
import fs from 'fs';
import { C, tc, rng, f, rr, poly, blob } from './lib.mjs';
export const WEG = JSON.parse(fs.readFileSync(new URL('../../../wt/docs/design/export/windkreis/weg.json', import.meta.url)));
export const WA = WEG.waypoints, WB = WEG.extraPaths[0];
export function tiles(wp) { const out = []; for (let i = 1; i < wp.length; i++) { let [c, r] = wp[i - 1]; const [c1, r1] = wp[i]; for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14) out.push(c + ',' + r); if (c === c1 && r === r1) break; c += Math.sign(c1 - c); r += Math.sign(r1 - r); } } return out; }
export const PATHSET = new Set([...tiles(WA), ...tiles(WB)]);
export function line(cells, ext = false, R = 24) {
  const P = cells.map(([c, r]) => tc(c, r));
  if (ext) P[0] = [-350, P[0][1]];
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
  return res;
}
export const ROUTE_A = line(WA, true), ROUTE_B = line(WB, true);
// Hälften (nur die nicht gemeinsamen Stücke), in Laufrichtung
export const HALF = {
  a: [line([[3, 7], [3, 1], [16, 1], [16, 7]]), line([[13, 7], [13, 10], [6, 10], [6, 7]])],
  b: [line([[3, 7], [3, 13], [16, 13], [16, 7]]), line([[13, 7], [13, 4], [6, 4], [6, 7]])],
};
// kurze Füllstücke an den Gabeln, damit zwei gerundete Ecken keine Taille lassen
const stueck = (c) => Array.from({ length: 11 }, (_, i) => [tc(c, 7)[0], tc(c, 7)[1] - 25 + i * 5]);
const LINES = [ROUTE_A, ROUTE_B, stueck(3), stueck(6), stueck(13), stueck(16), Array.from({ length: 8 }, (_, i) => [tc(8, 7)[0] + i * 5, tc(8, 7)[1]])];
export const distToWeg = (x, y) => { let m = 1e9; for (const l of LINES) for (const p of l) { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < m) m = d; } return Math.sqrt(m); };
export function paintWeg(s) {
  const band = (l, half, seed, wob) => {
    const r = rng(seed), ph = [r() * 6, r() * 6, r() * 6, r() * 6], L = [], R = []; let d = 0;
    l.forEach((p, i) => {
      if (i) d += Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]);
      const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1, nx = -dy / n, ny = dx / n;
      const wl = half + wob * (Math.sin(d * 0.07 + ph[0]) * 0.65 + Math.sin(d * 0.21 + ph[1]) * 0.35), wr = half + wob * (Math.sin(d * 0.06 + ph[2]) * 0.65 + Math.sin(d * 0.19 + ph[3]) * 0.35);
      L.push([p[0] + nx * wl, p[1] + ny * wl]); R.push([p[0] - nx * wr, p[1] - ny * wr]);
    });
    return poly([...L, ...R.reverse()]);
  };
  const layer = (half, fill, wob, op) => LINES.forEach((l, i) => s.p(band(l, half, 11 + i, wob), fill, 0, op || {}));
  layer(24.5, C.gD, 2.6, { op: .75 });
  layer(20.6, C.ink, 1.5);
  layer(17.8, C.edge, 1.5);
  layer(15.4, C.sandD, 1.5);
  layer(12, C.sand, 2.4);
  const r = rng(5), seen = [];
  for (const l of LINES) for (let i = 2; i < l.length - 2; i += 3) {
    const p = l[i]; if (p[0] < -345 || seen.some((q) => Math.abs(q[0] - p[0]) < 7 && Math.abs(q[1] - p[1]) < 7)) continue; seen.push(p);
    const x = p[0] + rr(r, -9, 9), y = p[1] + rr(r, -9, 9), k = r();
    if (k < .2) s.p(blob(x, y, rr(r, 5, 8), rr(r, 3.5, 5.5), 7, .18, r), k < .1 ? '#c9d3bb' : '#d9d8bd', 1.1, { stroke: C.edge });
    else if (k < .42) s.e(x, y, rr(r, 3, 9), rr(r, 2, 5), C.sandL, 0, { op: .8 });
    else if (k < .6) s.c(x, y, rr(r, 1, 2.1), k < .5 ? C.edge : C.petM);
    else if (k < .66) s.l(`M${f(x - 4)} ${f(y)}q4 ${f(rr(r, -3, 3))} 8 ${f(rr(r, -2, 2))}`, C.sandD, 1.6);
  }
  for (const l of LINES) for (let i = 6; i < l.length - 6; i += 13) {
    const a = l[i - 1], b = l[i + 1], p = l[i], n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, side = r() < .5 ? 1 : -1;
    const x = p[0] - (b[1] - a[1]) / n * 20 * side, y = p[1] + (b[0] - a[0]) / n * 20 * side;
    if (distToWeg(x, y) < 17) continue;
    s.l(`M${f(x - 5)} ${f(y - 2)}q2 1 3 4q0 -5 1 -8q1 4 2 8q1 -4 4 -5`, C.leafD, 1.6);
  }
}
