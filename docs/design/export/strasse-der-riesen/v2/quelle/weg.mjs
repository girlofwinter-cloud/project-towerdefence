// Weg: beide Routen aus DRAFT_MAPS.giants, Ecken gerundet, Riesenpflaster ohne Mittellinie
import { C, tc, rng, f1, smooth, rr } from './lib.mjs';
export const ROUTES = [
  [[3, -1], [3, 3], [7, 3], [7, 6], [13, 6], [13, 11], [17, 11], [17, 14]],
  [[-1, 11], [3, 11], [3, 9], [7, 9], [7, 6], [13, 6], [13, 2], [17, 2], [17, 5], [20, 5]],
];
const ENDS = [[[null, -40], [null, 705]], [[-350, null], [1250, null]]];
export function centerline(i) {
  const P = ROUTES[i].map(([c, r]) => tc(c, r));
  const [a0, a1] = ENDS[i];
  P[0] = [a0[0] ?? P[0][0], a0[1] ?? P[0][1]]; const n = P.length - 1; P[n] = [a1[0] ?? P[n][0], a1[1] ?? P[n][1]];
  const R = 26, poly = [P[0]];
  for (let k = 1; k < P.length - 1; k++) {
    const a = P[k - 1], b = P[k], c = P[k + 1];
    const u = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const u1 = u(a, b), u2 = u(b, c), p1 = [b[0] - u1[0] * R, b[1] - u1[1] * R], p2 = [b[0] + u2[0] * R, b[1] + u2[1] * R];
    for (let t = 0; t <= 1.001; t += 0.125) poly.push([0, 1].map((j) => (1 - t) ** 2 * p1[j] + 2 * (1 - t) * t * b[j] + t * t * p2[j]));
  }
  poly.push(P[P.length - 1]);
  const res = [poly[0]];
  for (let k = 1; k < poly.length; k++) { const [x0, y0] = poly[k - 1], [x1, y1] = poly[k]; const m = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 6)); for (let j = 1; j <= m; j++) res.push([x0 + (x1 - x0) * j / m, y0 + (y1 - y0) * j / m]); }
  return res;
}
// gerade Füllstücke an den Kreuzungen, damit die beiden gerundeten Ecken keine Taille lassen
const stueck = (c, r0, r1) => { const [x, y0] = tc(c, r0), [, y1] = tc(c, r1); const m = Math.round((y1 - y0) / 6); return Array.from({ length: m + 1 }, (_, i) => [x, y0 + (y1 - y0) * i / m]); };
export const LINES = [centerline(0), centerline(1), stueck(7, 5.35, 6.65), stueck(13, 5.35, 6.65)];
export const distToWeg = (x, y) => { let m = 1e9; for (const l of LINES) for (const p of l) { const d = Math.hypot(p[0] - x, p[1] - y); if (d < m) m = d; } return m; };
function band(cl, half, seed, wob) {
  const r = rng(seed), ph = [r() * 6, r() * 6, r() * 6, r() * 6];
  const L = [], R = []; let s = 0;
  cl.forEach((p, i) => {
    if (i) s += Math.hypot(p[0] - cl[i - 1][0], p[1] - cl[i - 1][1]);
    const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    const wl = half + wob * (Math.sin(s * 0.07 + ph[0]) * 0.6 + Math.sin(s * 0.19 + ph[1]) * 0.4), wr = half + wob * (Math.sin(s * 0.06 + ph[2]) * 0.6 + Math.sin(s * 0.17 + ph[3]) * 0.4);
    L.push([p[0] + nx * wl, p[1] + ny * wl]); R.push([p[0] - nx * wr, p[1] - ny * wr]);
  });
  return 'M' + [...L, ...R.reverse()].map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
}
export function weg(s) {
  // Schicht für Schicht beide Routen, damit die Kreuzstücke nahtlos verschmelzen
  const layer = (half, fill, wob, op = {}) => LINES.forEach((l, i) => s.path(band(l, half, 3 + i * 7, wob), fill, { stroke: null, nostroke: true, ...op }));
  LINES.slice(0, 2).forEach((l, i) => s.path(band(l, 22.5, 3 + i * 7, 2.6), '#56642f', { stroke: null, nostroke: true, op: 0.55 }));
  layer(19.8, C.groove, 1.4);
  layer(17.6, C.edge, 1.3);
  layer(15.8, C.bed, 1.2);
  // Riesenpflaster: versetztes Raster mit Zufall, Platten auf das Wegband beschnitten, keine durchgehende Fuge
  const r = rng(77); const G = 11.6;
  for (let gy = -52; gy < 720; gy += G) for (let gx = -360 + (Math.round(gy / G) % 2) * 6; gx < 1260; gx += G + 1.2) {
    const x = gx + (r() - 0.5) * 7, y = gy + (r() - 0.5) * 7; if (distToWeg(x, y) > 13) continue;
    const pts = []; const n = 5 + Math.floor(r() * 2), a0 = r() * 6.28, R = rr(r, 5.6, 8.6);
    for (let k = 0; k < n; k++) { const a = a0 + k / n * 6.283; let px = x + Math.cos(a) * R * rr(r, 0.8, 1.2), py = y + Math.sin(a) * R * rr(r, 0.75, 1.1);
      // Ecken ins Band ziehen
      for (let j = 0; j < 6 && distToWeg(px, py) > 15.4; j++) { px = x + (px - x) * 0.75; py = y + (py - y) * 0.75; }
      pts.push([px, py]); }
    const col = [C.slab, C.slab, C.slabL, C.slabD, C.slabL][Math.floor(r() * 5)];
    s.path('M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z', col, { stroke: C.edge, sw: 1.3 });
    if (r() < 0.16) s.line(`M${f1(x - 3)} ${f1(y - 2)}Q${f1(x)} ${f1(y - 4)} ${f1(x + 3)} ${f1(y - 2.6)}`, C.lightC, 1.4, { op: 0.9 });
    if (r() < 0.05) s.line(`M${f1(x)} ${f1(y - 3)}l2 3l-2 3`, C.edge, 1.1);
  }
  // Grasbüschel und Kiesel am Rand
  for (const l of LINES) for (let i = 4; i < l.length - 4; i += 5) {
    const a = l[i - 1], b = l[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; const side = r() < 0.5 ? 1 : -1;
    const x = l[i][0] - dy / L * side * rr(r, 19, 23), y = l[i][1] + dx / L * side * rr(r, 19, 23); if (distToWeg(x, y) < 17.5) continue;
    if (r() < 0.6) s.line(`M${f1(x - 4)} ${f1(y - 4)}Q${f1(x - 2)} ${f1(y)} ${f1(x - 1)} ${f1(y + 2)}M${f1(x + 1)} ${f1(y - 6)}L${f1(x + 1)} ${f1(y + 2)}M${f1(x + 5)} ${f1(y - 3)}Q${f1(x + 3)} ${f1(y)} ${f1(x + 3)} ${f1(y + 2)}`, r() < 0.5 ? '#4d5e2c' : C.moosLL, 1.8);
    else s.ell(x, y, rr(r, 2, 3.6), rr(r, 1.6, 2.6), C.marbM, { sw: 1.2 });
  }
}
