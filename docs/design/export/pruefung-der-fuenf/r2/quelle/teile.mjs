// Bausteine Runde 3: Wolken, Schatten vom Tor weg, Goldsaum, Saeulen/Fluegel in den Farben der Weltkarte.
import { C, S, smooth, blob, rng, rr, f1 } from './lib.mjs';
export const INK = C.ink, N = { stroke: null, nostroke: true };
export const LICHT = [-500, -420];
export const flat = (s, d, col, op = 1) => s.path(d, col, { ...N, op });
export const poly = (pts) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
// langer Schatten vom Torlicht weg
export function wurf(s, cx, base, w, len, op = 0.26) {
  const dx = cx - LICHT[0], dy = base - LICHT[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L * 0.55;
  const nx = -uy, ny = ux, nl = Math.hypot(nx, ny) || 1, h = w / 2;
  const a = [cx + nx / nl * h, base + ny / nl * h], b = [cx - nx / nl * h, base - ny / nl * h];
  const ex = cx + ux * len, ey = base + uy * len;
  flat(s, `M${f1(a[0])} ${f1(a[1])}Q${f1((a[0] + ex) / 2 + nx / nl * 6)} ${f1((a[1] + ey) / 2 + ny / nl * 6)} ${f1(ex + nx / nl * h * 0.4)} ${f1(ey + ny / nl * h * 0.4)}Q${f1(ex + ux * 16)} ${f1(ey + uy * 16)} ${f1(ex - nx / nl * h * 0.6)} ${f1(ey - ny / nl * h * 0.6)}L${f1(b[0])} ${f1(b[1])}Z`, C.flX, op);
}
// Wolke: bauschige Oberkante, flacher Bauch, goldener Saum zum Tor hin
export function wolke(s, cx, cy, w, h, seed, o = {}) {
  const r = rng(seed), col = o.col || '#fbeadc', unter = o.unter || '#cbb8da', linie = o.linie || '#8a74a6';
  const n = Math.max(3, Math.round(w / 42)), pts = [];
  for (let i = 0; i <= n; i++) { const u = i / n; pts.push([cx - w / 2 + w * u, cy - h * (0.12 + 0.88 * Math.sin(Math.PI * u) ** 0.7) * (i === 0 || i === n ? 0.1 : rr(r, 0.55, 0.85))]); }
  let top = `M${f1(cx - w / 2)} ${f1(cy)}`;
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1]; const k = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.62; top += `C${f1(a[0] + 2)} ${f1(a[1] - k)} ${f1(b[0] - 4)} ${f1(b[1] - k)} ${f1(b[0])} ${f1(b[1])}`; }
  const d = top + `Q${f1(cx + w / 2 + h * 0.3)} ${f1(cy)} ${f1(cx + w * 0.4)} ${f1(cy + h * 0.14)}Q${f1(cx)} ${f1(cy + h * 0.3)} ${f1(cx - w * 0.4)} ${f1(cy + h * 0.14)}Z`;
  s.path(d, col, { stroke: linie, sw: o.sw ?? 1.8, op: o.op ?? 1 });
  flat(s, `M${f1(cx - w * 0.46)} ${f1(cy)}Q${f1(cx - w * 0.2)} ${f1(cy - h * 0.34)} ${f1(cx + w * 0.02)} ${f1(cy - h * 0.06)}Q${f1(cx + w * 0.24)} ${f1(cy - h * 0.4)} ${f1(cx + w * 0.47)} ${f1(cy)}Q${f1(cx + w * 0.1)} ${f1(cy + h * 0.24)} ${f1(cx - w * 0.46)} ${f1(cy)}Z`, unter, (o.op ?? 1) * 0.85);
  if (o.saum !== false) { const g = cx < LICHT[0] ? 1 : -1; const i0 = g > 0 ? Math.floor(n / 2) : 0; for (let i = i0; i < i0 + Math.ceil(n / 2) && i < n; i++) { const a = pts[i], b = pts[i + 1], k = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.62; s.line(`M${f1(a[0] + 4)} ${f1(a[1] - k * 0.4)}C${f1(a[0] + 8)} ${f1(a[1] - k * 0.9)} ${f1(b[0] - 9)} ${f1(b[1] - k * 0.9)} ${f1(b[0] - 3)} ${f1(b[1] - k * 0.3)}`, '#ffd469', 2.4, { op: (o.op ?? 1) * 0.95 }); } }
}
// Kantiger Felsblock in Flieder, Lichtseite zum Tor, Goldsaum
export function brocken(s, x, y, k = 1, seed = 1) {
  const r = rng(seed + Math.round(x)), g = x < LICHT[0] ? 1 : -1;
  wurf(s, x, y, 26 * k, 26 * k);
  const P = [[-18, 0], [-16, -12], [-6, -20 - rr(r, 0, 5)], [8, -18 - rr(r, 0, 4)], [18, -8], [17, 1], [0, 4]].map(([a, b]) => [x + a * k, y + b * k]);
  s.path(poly(P), C.fl, { sw: 2.4 });
  flat(s, poly([P[1], P[2], P[3], [x + 2 * k, y - 9 * k], [x - 12 * k, y - 8 * k]]), C.flLL);
  flat(s, poly([[x + 2 * k, y - 9 * k], P[3], P[4], P[5], P[6]]), C.flD, 0.85);
  s.line(g > 0 ? poly([P[2], P[3], P[4], P[5]]).replace('Z', '') : poly([P[0], P[1], P[2]]).replace('Z', ''), '#ffd469', 2, { op: 0.9 });
}
export function zypresse(s, x, y, k = 1) {
  wurf(s, x, y, 18 * k, 54 * k);
  s.path(`M${x} ${y - 66 * k}C${x + 9 * k} ${y - 54 * k} ${x + 14 * k} ${y - 30 * k} ${x + 12 * k} ${y - 14 * k}Q${x + 9 * k} ${y - 2 * k} ${x} ${y - 2 * k}Q${x - 10 * k} ${y - 3 * k} ${x - 12 * k} ${y - 16 * k}C${x - 13 * k} ${y - 34 * k} ${x - 8 * k} ${y - 54 * k} ${x} ${y - 66 * k}Z`, '#4f6f70', { sw: 2.4 });
  flat(s, `M${x + 1} ${y - 58 * k}C${x + 8 * k} ${y - 46 * k} ${x + 11 * k} ${y - 26 * k} ${x + 8 * k} ${y - 10 * k}Q${x + 2 * k} ${y - 24 * k} ${x + 1} ${y - 58 * k}Z`, '#769590');
  const g = x < LICHT[0] ? 1 : -1;
  s.line(`M${x + g * 2 * k} ${y - 62 * k}C${x + g * 11 * k} ${y - 48 * k} ${x + g * 13 * k} ${y - 32 * k} ${x + g * 11 * k} ${y - 16 * k}`, '#ffd469', 1.8, { op: 0.85 });
}
// Bergkraut: blaugruene Buesche mit kleinen Blueten
export function kraut(s, x, y, k = 1, seed = 1) {
  const r = rng(seed * 31 + Math.round(x * 3 + y));
  for (let i = -3; i <= 3; i++) s.line(`M${f1(x + i * 2 * k)} ${f1(y)}q${f1(i * 0.8 * k)} ${f1(-6 * k)} ${f1(i * 2.4 * k)} ${f1((-10 - rr(r, 0, 5) + Math.abs(i)) * k)}`, i % 2 ? '#5f7f78' : '#7c9a8a', 1.8);
  const bl = r() < 0.5 ? '#fffaf0' : r() < 0.5 ? '#8a5fb0' : '#ffd469';
  for (let i = 0; i < 4; i++) s.circ(x + rr(r, -9, 9) * k, y - rr(r, 7, 14) * k, 1.9 * k, bl, { stroke: INK, sw: 0.7 });
}
// Ionische Saeule wie auf der Weltkarte: Creme, goldenes Kapitell
export function saeule(s, x, y, h, w = 24, o = {}) {
  const t = y - h, a = w / 2;
  if (o.wurf !== false) wurf(s, x, y, w, h * 0.55);
  s.path(`M${x - a - 5} ${y}L${x - a - 4} ${y - 9}L${x + a + 4} ${y - 9}L${x + a + 5} ${y}Z`, C.cr, { sw: 2.4 });
  if (o.bruch) s.path(`M${x - a} ${y - 9}L${x - a * 0.9} ${t + 8}L${x - a * 0.4} ${t - 2}L${x - a * 0.1} ${t + 9}L${x + a * 0.45} ${t}L${x + a * 0.9} ${t + 12}L${x + a} ${y - 9}Z`, C.cr, { sw: 2.8 });
  else s.path(`M${x - a} ${y - 9}L${x - a * 0.86} ${t + 8}L${x + a * 0.86} ${t + 8}L${x + a} ${y - 9}Z`, C.cr, { sw: 2.8 });
  flat(s, `M${x + a * 0.25} ${y - 10}L${x + a * 0.2} ${t + 14}L${x + a * 0.78} ${t + 14}L${x + a * 0.9} ${y - 10}Z`, C.crD);
  for (const q of [-0.5, -0.1]) s.line(`M${f1(x + a * q)} ${y - 13}L${f1(x + a * q * 0.9)} ${t + 16}`, C.crD, 2);
  s.line(`M${x - a * 0.78} ${y - 12}L${x - a * 0.66} ${t + 14}`, C.crL, 2.6);
  s.line(`M${x - a * 0.9} ${y - h * 0.45}l${w * 0.5} 2l${-w * 0.12} 7`, C.crS, 1.4);
  if (!o.bruch) {
    s.path(`M${x - a - 1} ${t + 12}H${x + a + 1}L${x + a + 2} ${t + 5}H${x - a - 2}Z`, C.gold, { sw: 1.8 });
    s.path(`M${x - a - 6} ${t - 3}Q${x} ${t - 7} ${x + a + 6} ${t - 3}L${x + a + 4} ${t + 5}H${x - a - 4}Z`, C.crL, { sw: 2.2 });
    for (const q of [-1, 1]) { s.circ(x + q * (a + 2), t + 4, 4.6, C.cr, { stroke: INK, sw: 1.6 }); s.circ(x + q * (a + 2), t + 4, 1.6, C.crS, N); }
  }
}
// Goldener Tempelfluegel (Weltkarte): von der Wurzel (x0,y0) zur Spitze, g = -1 links / 1 rechts
export function fluegel(s, x0, y0, g, len, hoch, o = {}) {
  const X = (u) => f1(x0 + g * u * len), Y = (v) => f1(y0 - v * hoch);
  s.path(`M${X(0)} ${Y(-0.55)}C${X(0.62)} ${Y(-0.5)} ${X(1.02)} ${Y(0.2)} ${X(1)} ${Y(1)}C${X(0.72)} ${Y(0.5)} ${X(0.4)} ${Y(0.5)} ${X(0)} ${Y(0.42)}Z`, C.gold, { sw: 2.6 });
  s.path(`M${X(0)} ${Y(-0.55)}C${X(0.45)} ${Y(-0.55)} ${X(0.7)} ${Y(-0.2)} ${X(0.86)} ${Y(0.22)}C${X(0.52)} ${Y(-0.02)} ${X(0.24)} ${Y(0.02)} ${X(0)} ${Y(0.04)}Z`, C.cr, { sw: 2 });
  s.path(`M${X(0)} ${Y(-0.55)}C${X(0.3)} ${Y(-0.6)} ${X(0.48)} ${Y(-0.45)} ${X(0.62)} ${Y(-0.24)}C${X(0.36)} ${Y(-0.3)} ${X(0.18)} ${Y(-0.25)} ${X(0)} ${Y(-0.2)}Z`, C.crL, { sw: 1.8 });
  s.line(`M${X(0.18)} ${Y(0.34)}C${X(0.5)} ${Y(0.32)} ${X(0.76)} ${Y(0.4)} ${X(0.92)} ${Y(0.74)}`, C.crL, 3.2);
  for (const u of [0.42, 0.62]) s.line(`M${X(u)} ${Y(0.06)}Q${X(u + 0.1)} ${Y(0.14)} ${X(u + 0.15)} ${Y(0.34)}`, C.goldD, 1.8);
}
export function funke(s, x, y, k = 1, col = '#fff6a1', op = 1) { flat(s, `M${x} ${y - 7 * k}Q${x + k} ${y - k} ${x + 7 * k} ${y}Q${x + k} ${y + k} ${x} ${y + 7 * k}Q${x - k} ${y + k} ${x - 7 * k} ${y}Q${x - k} ${y - k} ${x} ${y - 7 * k}Z`, col, op); }
