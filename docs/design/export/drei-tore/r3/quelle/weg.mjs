import { tc, rng } from './lib.mjs';
import { WP } from './geo.mjs';
// Rahmen-px. Start im Maul (links x 34, oben y 66, rechts x 866), Ende im Quellrand.
const start = { links: [24, 150], oben: [470, 80], rechts: [876, 150] };
export function centerline(key) {
  const P = WP[key].map(([c, r]) => tc(c, r)); P[0] = start[key]; P[P.length - 1] = [545, P[P.length - 1][1]];
  const R = 24, out = [P[0]];
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1];
    const u = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const u1 = u(a, b), u2 = u(b, c);
    if (Math.abs(u1[0] - u2[0]) + Math.abs(u1[1] - u2[1]) < .01) continue;
    const p1 = [b[0] - u1[0] * R, b[1] - u1[1] * R], p2 = [b[0] + u2[0] * R, b[1] + u2[1] * R];
    for (let t = 0; t <= 1.001; t += .125) out.push([(1 - t) ** 2 * p1[0] + 2 * (1 - t) * t * b[0] + t * t * p2[0], (1 - t) ** 2 * p1[1] + 2 * (1 - t) * t * b[1] + t * t * p2[1]]);
  }
  out.push(P[P.length - 1]);
  const res = [out[0]];
  for (let i = 1; i < out.length; i++) { const [x0, y0] = out[i - 1], [x1, y1] = out[i], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 5)); for (let k = 1; k <= n; k++) res.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]); }
  return res;
}
const noise = (seed, f) => { const r = rng(seed); const ph = [r() * 6.28, r() * 6.28, r() * 6.28]; return (x, y) => Math.sin((x + y) * f + ph[0]) * .5 + Math.sin((x - y * 1.3) * f * 2.3 + ph[1]) * .3 + Math.sin((x * 1.7 + y) * f * 3.1 + ph[2]) * .2; };
// Band um die Mittellinie; Rauschen haengt am Ort, damit gemeinsame Stuecke deckungsgleich sind
export function band(cl, halb, rau = 2, seed = 11) {
  const n = noise(seed, .06), L = [], R = [];
  cl.forEach((p, i) => { const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    const w1 = halb + rau * n(p[0] + nx * 20, p[1] + ny * 20), w2 = halb + rau * n(p[0] - nx * 20, p[1] - ny * 20);
    L.push([p[0] + nx * w1, p[1] + ny * w1]); R.push([p[0] - nx * w2, p[1] - ny * w2]); });
  return 'M' + [...L, ...R.reverse()].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
}
export const KEYS = ['links', 'oben', 'rechts'];
export const CL = Object.fromEntries(KEYS.map((k) => [k, centerline(k)]));
export const distWeg = (x, y) => Math.min(...KEYS.flatMap((k) => CL[k].map((p) => Math.hypot(p[0] - x, p[1] - y))));
