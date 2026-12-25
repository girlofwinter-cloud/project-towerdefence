import { C, tc, rng, f1 } from './lib.mjs';
// Wegpunkte (Kachel) aus caravan.json, vorne/hinten verlängert bis zum Rand der Szene
export const WP = [[-1, 6], [2, 6], [2, 4], [5, 4], [5, 1], [14, 1], [14, 4], [17, 4], [17, 11], [14, 11], [14, 8], [12, 8], [12, 6], [7, 6], [7, 8], [5, 8], [5, 11], [8, 11]];
export function centerline() {
  const P = WP.map(([c, r]) => tc(c, r));
  P[0] = [-345, P[0][1]]; P[P.length - 1] = [412, P[P.length - 1][1]];
  const R = 34, out = [];
  const push = (p) => out.push(p);
  let cur = P[0];
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1];
    const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const u1 = [(b[0] - a[0]) / l1, (b[1] - a[1]) / l1], u2 = [(c[0] - b[0]) / l2, (c[1] - b[1]) / l2];
    const p1 = [b[0] - u1[0] * R, b[1] - u1[1] * R], p2 = [b[0] + u2[0] * R, b[1] + u2[1] * R];
    for (let t = 0; t <= 1.0001; t += 0.1) { // quadratische Kurve
      push([(1 - t) * (1 - t) * p1[0] + 2 * (1 - t) * t * b[0] + t * t * p2[0], (1 - t) * (1 - t) * p1[1] + 2 * (1 - t) * t * b[1] + t * t * p2[1]]);
    }
  }
  // Gesamtlinie: Start, Ecken-Kurven, Ende; dicht abtasten
  const poly = [P[0], ...out, P[P.length - 1]];
  const res = [poly[0]];
  for (let i = 1; i < poly.length; i++) {
    const [x0, y0] = poly[i - 1], [x1, y1] = poly[i]; const L = Math.hypot(x1 - x0, y1 - y0); const n = Math.max(1, Math.round(L / 5));
    for (let k = 1; k <= n; k++) res.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]);
  }
  return res;
}
const noise = (seed, f) => { const r = rng(seed); const ph = [r() * 6.28, r() * 6.28, r() * 6.28]; return (s) => (Math.sin(s * f + ph[0]) * 0.5 + Math.sin(s * f * 2.3 + ph[1]) * 0.3 + Math.sin(s * f * 5.1 + ph[2]) * 0.2); };
export function pathData() {
  const cl = centerline(); const n = cl.length;
  const nrm = cl.map((p, i) => { const a = cl[Math.max(0, i - 1)], b = cl[Math.min(n - 1, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L]; });
  let s = 0; const arc = cl.map((p, i) => { if (i) s += Math.hypot(p[0] - cl[i - 1][0], p[1] - cl[i - 1][1]); return s; });
  const nL = noise(11, 0.045), nR = noise(29, 0.05), nM = noise(7, 0.11), nM2 = noise(41, 0.09);
  const poly = (extra, ka = 0, kb = 0, step = 1) => {
    const L = [], Rr = [];
    for (let i = 0; i < n; i += step) { const w = 17.5 + extra; L.push([cl[i][0] + nrm[i][0] * (w + 2.2 * nL(arc[i]) + ka * nM(arc[i])), cl[i][1] + nrm[i][1] * (w + 2.2 * nL(arc[i]) + ka * nM(arc[i]))]); Rr.push([cl[i][0] - nrm[i][0] * (w + 2.2 * nR(arc[i]) + kb * nM2(arc[i])), cl[i][1] - nrm[i][1] * (w + 2.2 * nR(arc[i]) + kb * nM2(arc[i]))]); }
    const pts = [...L, ...Rr.reverse()];
    return 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
  };
  return { cl, nrm, arc, groove: poly(3.6, 0, 0, 1), edge: poly(0.4, 0, 0, 1), earth: poly(-3.2, 0.7, 0.7, 1), mid: poly(-8.6, 2.4, 2.4, 2), poly };
}
// Punkt auf dem Weg: Abstand zur Mittellinie
export function distToPath(cl, x, y) { let m = 1e9; for (const p of cl) { const d = Math.hypot(p[0] - x, p[1] - y); if (d < m) m = d; } return m; }

export const pathTiles = () => { const s = new Set(); for (let i = 1; i < WP.length; i++) { let [c, r] = WP[i - 1]; const [c1, r1] = WP[i]; const dc = Math.sign(c1 - c), dr = Math.sign(r1 - r); for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14) s.add(c + ',' + r); if (c === c1 && r === r1) break; c += dc; r += dr; } } return s; };
