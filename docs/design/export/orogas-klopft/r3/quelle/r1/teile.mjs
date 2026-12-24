// Wiederkehrende Teile: Steine, Buesche, Saeulen, Symbole der fuenf Goetter.
import { C, S, smooth, blob, rng, rr, f1, NO, flat, poly } from './lib.mjs';
const I = C.ink;
export const GODS = ['anemor', 'pyrrheus', 'chionea', 'selandra', 'brontar'];
export const symbol = (s, god, x, y, k = 1, col = I, w = 1.9) => {
  const L = (d) => s.line(d, col, w * k);
  if (god === 'anemor') L(`M${f1(x - 7 * k)} ${f1(y - 2 * k)}H${f1(x + 2 * k)}Q${f1(x + 6 * k)} ${f1(y - 3 * k)} ${f1(x + 4 * k)} ${f1(y - 6 * k)}Q${f1(x + 1 * k)} ${f1(y - 7 * k)} ${f1(x + 1 * k)} ${f1(y - 4 * k)}M${f1(x - 7 * k)} ${f1(y + 2 * k)}H${f1(x + 4 * k)}Q${f1(x + 8 * k)} ${f1(y + 3 * k)} ${f1(x + 5 * k)} ${f1(y + 6 * k)}Q${f1(x + 2 * k)} ${f1(y + 7 * k)} ${f1(x + 2 * k)} ${f1(y + 4 * k)}`);
  if (god === 'pyrrheus') L(`M${f1(x)} ${f1(y - 8 * k)}Q${f1(x + 8 * k)} ${f1(y - 1 * k)} ${f1(x + 4 * k)} ${f1(y + 5 * k)}Q${f1(x)} ${f1(y + 9 * k)} ${f1(x - 4 * k)} ${f1(y + 5 * k)}Q${f1(x - 8 * k)} ${f1(y)} ${f1(x - 2 * k)} ${f1(y - 3 * k)}Q${f1(x - 1 * k)} ${f1(y + 1 * k)} ${f1(x + 1 * k)} ${f1(y + 1 * k)}Q${f1(x + 3 * k)} ${f1(y - 3 * k)} ${f1(x)} ${f1(y - 8 * k)}Z`);
  if (god === 'chionea') L(`M${f1(x)} ${f1(y - 7 * k)}V${f1(y + 7 * k)}M${f1(x - 6 * k)} ${f1(y - 3.5 * k)}L${f1(x + 6 * k)} ${f1(y + 3.5 * k)}M${f1(x - 6 * k)} ${f1(y + 3.5 * k)}L${f1(x + 6 * k)} ${f1(y - 3.5 * k)}`);
  if (god === 'selandra') L(`M${f1(x + 3 * k)} ${f1(y - 7 * k)}Q${f1(x - 8 * k)} ${f1(y - 6 * k)} ${f1(x - 6 * k)} ${f1(y + 1 * k)}Q${f1(x - 4 * k)} ${f1(y + 8 * k)} ${f1(x + 5 * k)} ${f1(y + 5 * k)}Q${f1(x - 3 * k)} ${f1(y + 3 * k)} ${f1(x - 2 * k)} ${f1(y - 1 * k)}Q${f1(x - 2 * k)} ${f1(y - 5 * k)} ${f1(x + 3 * k)} ${f1(y - 7 * k)}Z`);
  if (god === 'brontar') L(`M${f1(x + 2 * k)} ${f1(y - 8 * k)}L${f1(x - 4 * k)} ${f1(y + 1 * k)}H${f1(x + 1 * k)}L${f1(x - 2 * k)} ${f1(y + 8 * k)}L${f1(x + 5 * k)} ${f1(y - 2 * k)}H${f1(x)}Z`);
};
export function tuft(s, x, y, col = C.mossD, k = 1) { s.line(`M${f1(x - 4 * k)} ${f1(y)}Q${f1(x - 3 * k)} ${f1(y - 5 * k)} ${f1(x - 6 * k)} ${f1(y - 7 * k)}M${f1(x)} ${f1(y)}Q${f1(x)} ${f1(y - 6 * k)} ${f1(x + 1)} ${f1(y - 9 * k)}M${f1(x + 4 * k)} ${f1(y)}Q${f1(x + 3 * k)} ${f1(y - 5 * k)} ${f1(x + 7 * k)} ${f1(y - 7 * k)}`, col, 1.8); }
export function moos(s, x, y, rx, ry, r, col = C.moss, op = 1) { s.path(blob(x, y, rx, ry, 9, 0.32, r), col, { sw: 1.6, op }); flat(s, blob(x - rx * 0.2, y - ry * 0.3, rx * 0.5, ry * 0.4, 7, 0.3, r), C.mossL, op); }
export function stein(s, x, y, k = 1) {
  s.ell(x - 3 * k, y + 1, 11 * k, 3 * k, C.shade, { op: 0.3 });
  s.path(`M${f1(x - 9 * k)} ${f1(y)}Q${f1(x - 10 * k)} ${f1(y - 9 * k)} ${f1(x - 2 * k)} ${f1(y - 11 * k)}Q${f1(x + 9 * k)} ${f1(y - 10 * k)} ${f1(x + 10 * k)} ${f1(y)}Q${f1(x)} ${f1(y + 3 * k)} ${f1(x - 9 * k)} ${f1(y)}Z`, C.rockL, { sw: 2 });
  flat(s, `M${f1(x - 6 * k)} ${f1(y - 3 * k)}Q${f1(x - 6 * k)} ${f1(y - 9 * k)} ${f1(x + 2 * k)} ${f1(y - 9 * k)}Q${f1(x - 2 * k)} ${f1(y - 6 * k)} ${f1(x - 6 * k)} ${f1(y - 3 * k)}Z`, C.rockLL);
}
export function busch(s, x, y, k = 1, bluete = false) {
  s.ell(x - 5 * k, y + 2, 20 * k, 5 * k, C.shade, { op: 0.3 });
  s.path(smooth([[x - 17 * k, y], [x - 16 * k, y - 11 * k], [x - 5 * k, y - 18 * k], [x + 8 * k, y - 16 * k], [x + 17 * k, y - 7 * k], [x + 13 * k, y + 1], [x, y + 3]]), C.oliveD, { sw: 2.4 });
  flat(s, smooth([[x - 7 * k, y - 8 * k], [x - 2 * k, y - 15 * k], [x + 10 * k, y - 14 * k], [x + 12 * k, y - 7 * k], [x + 2 * k, y - 4 * k]]), C.olive);
  for (const [dx, dy] of [[-2, -12], [6, -10], [-9, -7]]) s.circ(x + dx * k, y + dy * k, (bluete ? 2.6 : 1.8) * k, bluete ? C.cream : C.oliveL, NO);
}
export function zypresse(s, x, y, k = 1) {
  s.ell(x - 18 * k, y + 2, 26 * k, 5 * k, C.shade, { op: 0.3 });
  s.path(`M${x - 3 * k} ${y}V${y - 10 * k}H${x + 3 * k}V${y}Z`, C.trunk, { sw: 2 });
  s.path(`M${x} ${y - 74 * k}Q${x + 15 * k} ${y - 50 * k} ${x + 13 * k} ${y - 26 * k}Q${x + 11 * k} ${y - 7 * k} ${x} ${y - 6 * k}Q${x - 11 * k} ${y - 7 * k} ${x - 13 * k} ${y - 26 * k}Q${x - 14 * k} ${y - 50 * k} ${x} ${y - 74 * k}Z`, C.cyp, { sw: 2.6 });
  flat(s, `M${x + 2} ${y - 68 * k}Q${x + 13 * k} ${y - 46 * k} ${x + 11 * k} ${y - 26 * k}Q${x + 10 * k} ${y - 12 * k} ${x + 3 * k} ${y - 9 * k}Q${x + 7 * k} ${y - 30 * k} ${x + 2} ${y - 68 * k}Z`, C.cypL);
  for (const [dx, dy] of [[-6, -24], [-3, -42], [3, -20], [-7, -36]]) s.line(`M${x + dx * k} ${y + dy * k}q${2 * k} ${5 * k} ${5 * k} ${6 * k}`, C.cypD, 1.6);
}
export function oelbaum(s, x, y, k = 1) {
  s.ell(x - 14 * k, y + 2, 34 * k, 8 * k, C.shade, { op: 0.3 });
  s.path(`M${x - 6 * k} ${y}Q${x - 1 * k} ${y - 16 * k} ${x - 10 * k} ${y - 30 * k}L${x - 2 * k} ${y - 30 * k}Q${x + 1 * k} ${y - 22 * k} ${x + 3 * k} ${y - 20 * k}Q${x + 8 * k} ${y - 30 * k} ${x + 14 * k} ${y - 34 * k}Q${x + 6 * k} ${y - 18 * k} ${x + 7 * k} ${y}Z`, C.trunk, { sw: 2.4 });
  s.path(smooth([[x - 34 * k, y - 34 * k], [x - 30 * k, y - 52 * k], [x - 12 * k, y - 54 * k], [x - 2 * k, y - 66 * k], [x + 18 * k, y - 58 * k], [x + 34 * k, y - 48 * k], [x + 28 * k, y - 30 * k], [x + 8 * k, y - 28 * k], [x - 14 * k, y - 26 * k]]), C.oliveD, { sw: 2.8 });
  flat(s, smooth([[x - 26 * k, y - 42 * k], [x - 18 * k, y - 52 * k], [x - 6 * k, y - 50 * k], [x + 4 * k, y - 62 * k], [x + 18 * k, y - 52 * k], [x + 26 * k, y - 46 * k], [x + 6 * k, y - 44 * k]]), C.olive);
  for (const [dx, dy] of [[-22, -40], [2, -54], [16, -40], [-6, -36]]) s.line(`M${x + dx * k} ${y + dy * k}l${6 * k} ${-3 * k}`, C.oliveL, 2.4);
}
// Ionische Saeule (Fuss x,y; Hoehe h; Breite w)
export function saeule(s, x, y, h, w = 16, broken = false) {
  const x0 = x - w / 2, x1 = x + w / 2, t = y - h;
  s.path(poly([[x0, y], [x1, y - 2], [x1 - h * 0.45, y + h * 0.1], [x0 - h * 0.45, y + h * 0.13]]), C.shade, { ...NO, op: 0.2 });
  s.path(`M${x0 - 4} ${y}H${x1 + 4}V${y - 6}H${x0 - 4}Z`, C.mD, { sw: 2.2 });
  const top = broken ? `L${x0 + 1} ${t + 5}L${x0 + w * 0.3} ${t - 2}L${x0 + w * 0.55} ${t + 7}L${x1 - 1} ${t + 2}` : `L${x0 + 1.5} ${t}L${x1 - 1.5} ${t}`;
  s.path(`M${x0} ${y - 6}${top}L${x1} ${y - 6}Z`, C.m, { sw: 2.4 });
  flat(s, `M${x0 + 1.5} ${y - 7}L${x0 + 2.5} ${t + 6}L${x0 + w * 0.34} ${t + 3}L${x0 + w * 0.34} ${y - 7}Z`, C.mL);
  flat(s, `M${x1 - w * 0.24} ${y - 7}L${x1 - w * 0.24} ${t + 5}L${x1 - 1.5} ${t + 6}L${x1 - 1.5} ${y - 7}Z`, C.mD);
  s.line(`M${f1(x0 + w * 0.5)} ${y - 9}L${f1(x0 + w * 0.5)} ${t + 10}`, C.mLine, 1.3, { op: 0.7 });
  if (!broken) { s.path(`M${x0 - 4} ${t + 1}H${x1 + 4}L${x1 + 6} ${t - 7}H${x0 - 6}Z`, C.mL, { sw: 2.2 }); for (const sx of [x0 - 2, x1 + 2]) { s.circ(sx, t - 1, 4.2, C.gold, { stroke: I, sw: 1.8 }); s.circ(sx, t - 1, 1.4, C.goldD, NO); } }
}
// Feuerschale auf Sockel (Fuss x,y)
export function schale(s, x, y, k = 1) {
  s.ell(x - 8 * k, y + 1, 17 * k, 5 * k, C.shade, { op: 0.32 });
  s.path(`M${x - 8 * k} ${y}L${x - 5 * k} ${y - 16 * k}H${x + 5 * k}L${x + 8 * k} ${y}Z`, C.m, { sw: 2.4 });
  flat(s, `M${x + 2 * k} ${y - 14 * k}H${x + 4 * k}L${x + 6 * k} ${y - 2 * k}H${x + 2 * k}Z`, C.mD);
  s.path(`M${x - 14 * k} ${y - 24 * k}H${x + 14 * k}Q${x + 12 * k} ${y - 14 * k} ${x} ${y - 14 * k}Q${x - 12 * k} ${y - 14 * k} ${x - 14 * k} ${y - 24 * k}Z`, C.bronze, { sw: 2.6 });
  s.ell(x, y - 24 * k, 14 * k, 4 * k, C.bronzeD, { stroke: I, sw: 2.2 });
  s.ell(x, y - 24 * k, 9 * k, 2.4 * k, C.flameM, NO);
  s.line(`M${x - 9 * k} ${y - 20 * k}Q${x} ${y - 16 * k} ${x + 9 * k} ${y - 20 * k}`, C.bronzeL, 1.8);
}
export const maeander = (s, x, y, n, k = 1, col = C.goldD, w = 1.8, vertical = false) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const u = i * 12 * k;
    const p = [[0, 8], [0, 0], [9, 0], [9, 6], [4, 6], [4, 3.5], [6, 3.5]].map(([a, b]) => [a * k + u, b * k]);
    d += 'M' + p.map(([a, b]) => vertical ? `${f1(x + b)} ${f1(y + a)}` : `${f1(x + a)} ${f1(y + b)}`).join('L') + (i < n - 1 ? (vertical ? `M${f1(x + 8 * k)} ${f1(y + u)}L${f1(x + 8 * k)} ${f1(y + u + 12 * k)}` : `M${f1(x + u)} ${f1(y + 8 * k)}H${f1(x + u + 12 * k)}`) : '');
  }
  s.line(d, col, w);
};
