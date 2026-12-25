// Erdweg (Handschrift Abschnitt 4): links gerechnet, rechts gespiegelt
import { P, L, E, f, R, rng } from './lib.mjs';
const WL = [[9, -1], [9, 2], [3, 2], [3, 6], [7, 6], [7, 9], [2, 9], [2, 12], [8, 12]];
function centerline() {
  const Pn = WL.map(([c, r]) => [50 + 40 * c + 20, 50 + 40 * r + 20]); Pn[0] = [430, -14]; Pn[Pn.length - 1] = [416, 550];
  const Rd = 30, out = [Pn[0]];
  for (let i = 1; i < Pn.length - 1; i++) {
    const a = Pn[i - 1], b = Pn[i], c = Pn[i + 1], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const p1 = [b[0] - (b[0] - a[0]) / l1 * Rd, b[1] - (b[1] - a[1]) / l1 * Rd], p2 = [b[0] + (c[0] - b[0]) / l2 * Rd, b[1] + (c[1] - b[1]) / l2 * Rd];
    for (let t = 0; t <= 1.001; t += .1) out.push([(1 - t) ** 2 * p1[0] + 2 * (1 - t) * t * b[0] + t * t * p2[0], (1 - t) ** 2 * p1[1] + 2 * (1 - t) * t * b[1] + t * t * p2[1]]);
  }
  out.push(Pn[Pn.length - 1]);
  const res = [out[0]];
  for (let i = 1; i < out.length; i++) { const [x0, y0] = out[i - 1], [x1, y1] = out[i], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 5)); for (let k = 1; k <= n; k++) res.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]); }
  return res;
}
export const CL = centerline();
const nrm = CL.map((p, i) => { const a = CL[Math.max(0, i - 1)], b = CL[Math.min(CL.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
const arc = []; CL.reduce((s, p, i) => { const v = i ? s + Math.hypot(p[0] - CL[i - 1][0], p[1] - CL[i - 1][1]) : 0; arc.push(v); return v; }, 0);
const noise = (seed, fr) => { const r = rng(seed), ph = [r() * 6.28, r() * 6.28, r() * 6.28]; return (s) => Math.sin(s * fr + ph[0]) * .5 + Math.sin(s * fr * 2.3 + ph[1]) * .3 + Math.sin(s * fr * 5.1 + ph[2]) * .2; };
const nL = noise(11, .045), nR = noise(29, .05), nM = noise(7, .11), nM2 = noise(41, .09);
const poly = (extra, ka = 0, kb = 0, mir = false) => { const A = [], B = []; CL.forEach((p, i) => { const w = 16.6 + extra, a = w + 2.2 * nL(arc[i]) + ka * nM(arc[i]), b = w + 2.2 * nR(arc[i]) + kb * nM2(arc[i]); A.push([p[0] + nrm[i][0] * a, p[1] + nrm[i][1] * a]); B.push([p[0] - nrm[i][0] * b, p[1] - nrm[i][1] * b]); }); return 'M' + [...A, ...B.reverse()].map((q) => `${f(mir ? 900 - q[0] : q[0])} ${f(q[1])}`).join('L') + 'Z'; };
export const dist = (x, y) => { const X = x > 450 ? 900 - x : x; let m = 1e9; for (const p of CL) { const d = Math.hypot(p[0] - X, p[1] - y); if (d < m) m = d; } return m; };
export function weg() {
  let o = '';
  for (const [e, ka, kb, c, op] of [[7, 0, 0, '#7a4f30', .28], [3.6, 0, 0, '#46261a'], [1, 0, 0, '#64361f'], [-2.6, .7, .7, '#80452a'], [-8.4, 2.4, 2.4, '#985734']]) for (const m of [false, true]) o += P(poly(e, ka, kb, m), c, 0, op ? { opacity: op } : {});
  for (let i = 0; i < 190; i++) {
    const k = Math.floor(R(2, CL.length - 2)), p = CL[k], n = nrm[k], off = R(-11, 11), y = p[1] + n[1] * off, q = R(0, 1);
    for (const m of [0, 1]) { const x = m ? 900 - (p[0] + n[0] * off) : p[0] + n[0] * off;
      if (q < .45) o += E(x, y, R(1.6, 3), R(1.1, 2), '#b57648', 0, { opacity: .95 }) ;
      else if (q < .7) o += L(`M${f(x - 5)} ${f(y)}q5 -2.4 10 0`, '#c08a5c', 1.8, { opacity: .55 });
      else o += E(x, y, R(3, 5), R(1.6, 2.6), '#46261a', 0, { opacity: .3 }); }
  }
  return o;
}
