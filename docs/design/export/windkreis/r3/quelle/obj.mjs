// Bauteile der Landschaft im Strich der Weltkarte (Zypresse, runder Busch, Zelt, Saeule), Licht von links oben.
import { C, S, f, rr, rng, smooth, blob, poly, taper, num } from './lib.mjs';
// langer Morgenschatten nach rechts unten
export function schatten(s, x, y, w, len, op = .2) {
  s.p(smooth([[x - w * .5, y - 1], [x, y - w * .16], [x + len * .55, y + len * .06], [x + len, y + len * .22], [x + len * .9, y + len * .3], [x + len * .45, y + len * .22], [x - w * .2, y + w * .2]]), C.shade, 0, { op });
  s.e(x, y, w * .55, w * .17, C.shade, 0, { op: op * .9 });
}
export function zypresse(s, x, y, k = 1, seed = 1) {
  const r = rng(seed), lean = rr(r, -4, 4);
  s.p(`M${f(x - 3 * k)} ${f(y + 1)}L${f(x - 2 * k)} ${f(y - 10 * k)}H${f(x + 2.5 * k)}L${f(x + 3.5 * k)} ${f(y + 1)}Z`, C.trunk, 2);
  const P = (a, b) => `${f(x + a * k + lean * k * (-b / 80))} ${f(y + b * k)}`;
  s.p(`M${P(0, -82)}C${P(8, -74)} ${P(18, -52)} ${P(16, -32)}C${P(15, -14)} ${P(9, -7)} ${P(0, -6)}C${P(-10, -7)} ${P(-17, -15)} ${P(-17, -31)}C${P(-17, -52)} ${P(-8, -74)} ${P(0, -82)}Z`, C.cyp, 2.6 * Math.min(1.2, k));
  s.p(`M${P(-1, -76)}C${P(-9, -66)} ${P(-14, -48)} ${P(-13, -31)}C${P(-13, -20)} ${P(-10, -15)} ${P(-7, -13)}C${P(-9, -30)} ${P(-6, -52)} ${P(-1, -76)}Z`, C.cypL);
  s.p(`M${P(3, -70)}C${P(12, -54)} ${P(16, -36)} ${P(13, -20)}C${P(11, -11)} ${P(5, -8)} ${P(1, -8)}C${P(9, -24)} ${P(9, -46)} ${P(3, -70)}Z`, C.cypD);
  s.l(`M${P(5, -48)}Q${P(8, -44)} ${P(8, -38)}M${P(-2, -30)}Q${P(1, -26)} ${P(1, -21)}`, C.cypL, 2.2 * k);
}
export function busch(s, x, y, k = 1, seed = 1) {
  const r = rng(seed);
  const pts = [[-26, -4], [-24, -18], [-12, -23], [-6, -32], [9, -30], [16, -22], [27, -16], [25, -3], [12, 3], [0, 0], [-14, 3]].map(([a, b]) => [x + a * k * rr(r, .92, 1.08), y + b * k * rr(r, .92, 1.08)]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i <= pts.length; i++) { const a = pts[i - 1], b = pts[i % pts.length]; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - x, dy = my - (y - 13 * k), L = Math.hypot(dx, dy) || 1; d += `Q${f(mx + dx / L * 6 * k)} ${f(my + dy / L * 6 * k)} ${f(b[0])} ${f(b[1])}`; }
  s.p(d + 'Z', C.bush, 2.4 * Math.min(1.15, k));
  s.p(smooth([[x - 20 * k, y - 15 * k], [x - 6 * k, y - 27 * k], [x + 9 * k, y - 25 * k], [x + 6 * k, y - 17 * k], [x - 7 * k, y - 16 * k]]), C.bushL);
  s.p(smooth([[x - 18 * k, y - 2 * k], [x + 2 * k, y - 7 * k], [x + 22 * k, y - 11 * k], [x + 21 * k, y - 3 * k], [x + 6 * k, y]]), C.bushD);
  s.l(`M${f(x - 14 * k)} ${f(y - 17 * k)}l${f(7 * k)} ${f(-4 * k)}M${f(x + 1)} ${f(y - 24 * k)}l${f(6 * k)} ${f(1 * k)}M${f(x + 9 * k)} ${f(y - 13 * k)}l${f(7 * k)} ${f(-3 * k)}`, '#f3f0d8', 2.2 * k);
}
export function tuft(s, x, y, col = C.gDD, k = 1) { s.l(`M${f(x - 6 * k)} ${f(y - 4 * k)}Q${f(x - 2 * k)} ${f(y - 3 * k)} ${f(x - k)} ${f(y)}Q${f(x - k)} ${f(y - 7 * k)} ${f(x + k)} ${f(y - 10 * k)}Q${f(x + k)} ${f(y - 4 * k)} ${f(x + 2 * k)} ${f(y)}Q${f(x + 4 * k)} ${f(y - 6 * k)} ${f(x + 8 * k)} ${f(y - 6 * k)}`, col, 2 * k); }
export function fels(s, x, y, k = 1) { s.e(x + 5 * k, y + 1, 14 * k, 3.5 * k, C.shade, 0, { op: .2 }); s.p(`M${f(x - 11 * k)} ${f(y)}L${f(x - 8 * k)} ${f(y - 10 * k)}L${f(x + 2 * k)} ${f(y - 13 * k)}L${f(x + 11 * k)} ${f(y - 5 * k)}L${f(x + 10 * k)} ${f(y + 1)}Q${f(x)} ${f(y + 3 * k)} ${f(x - 11 * k)} ${f(y)}Z`, C.pet, 2); s.p(`M${f(x - 7 * k)} ${f(y - 8 * k)}L${f(x + 2 * k)} ${f(y - 11 * k)}L${f(x + 6 * k)} ${f(y - 8 * k)}L${f(x - 4 * k)} ${f(y - 4 * k)}Z`, C.petL); }
// Zelt wie auf der Weltkarte (rot, creme, Goldfirst)
export function zelt(s, x, y, k = 1) {
  const tr = (d) => num(d, (a, b) => [x + (a - 99) * k, y + (b + 47) * k]);
  s.e(x + 10 * k, y + 1, 20 * k, 4.5 * k, C.shade, 0, { op: .28 });
  s.p(tr('M84.96 -48Q91.98 -54.24 94.32 -63.6L104.46 -62.04Q106.8 -55.02 113.82 -48.78L102.12 -46.44Z'), C.red, 2);
  s.p(tr('M84.96 -48L94.32 -63.6L102.12 -46.44Z'), C.cream, 1.8);
  s.p(tr('M90.42 -48L94.32 -58.14L96.66 -47.22Z'), C.ink);
  s.l(tr('M94.32 -64.38L104.46 -62.82M99.78 -61.26L107.58 -49.56'), C.gold, 2.2);
}
// ionische Saeule wie links auf der Weltkarte; h = Hoehe, bruch = abgebrochen
export function saeule(s, x, y, h, w = 22, bruch = false) {
  schatten(s, x, y, w + 8, h * .9, .2);
  const x0 = x - w / 2, x1 = x + w / 2, t = y - h;
  s.p(`M${x0 - 4} ${y - 8}H${x1 + 4}L${x1 + 5} ${y}Q${x} ${y + 3} ${x0 - 5} ${y}Z`, C.crD, 2.6);
  const top = bruch ? `L${x0 + 1} ${t + 4}L${x - 3} ${t - 5}L${x + 1} ${t + 6}L${x1 - 5} ${t - 1}L${x1 - 1} ${t + 9}` : `L${x0 + 1} ${t}H${x1 - 1}`;
  s.p(`M${x0} ${y - 8}${top}L${x1} ${y - 8}Z`, C.cr, 2.8);
  s.p(`M${x1 - w * .3} ${y - 9}V${t + 10}L${x1 - 2} ${t + 11}V${y - 9}Z`, C.crD);
  s.l(`M${x0 + w * .3} ${y - 11}V${t + 12}M${x0 + w * .52} ${y - 11}V${t + 12}`, C.line, 1.4, { op: .6 });
  s.l(`M${x0 + 1} ${y - h * .45}l${w * .35} ${5}l${-3} ${7}`, C.ink, 1.6);
  if (!bruch) { s.p(`M${x0 - 3} ${t}H${x1 + 3}V${t - 5}H${x0 - 3}Z`, C.gold, 2.2); s.p(`M${x0 - 8} ${t - 5}H${x1 + 8}L${x1 + 10} ${t - 15}Q${x} ${t - 18} ${x0 - 10} ${t - 15}Z`, C.crL, 2.6); for (const sx of [x0 - 6, x1 + 6]) { s.c(sx, t - 6, 7, C.cr, 2.2); s.c(sx, t - 6, 2.4, C.crD); } }
}
export function block(s, x, y, w, h, col = C.cr) { s.p(`M${x} ${y}L${x + 1} ${y - h}Q${x + w / 2} ${y - h - 2} ${x + w} ${y - h + 1}L${x + w - 1} ${y}Z`, col, 2.4); s.p(`M${x + w} ${y - h + 1}l7 -5v${h - 2}l-8 ${6}Z`, C.crD, 2); s.p(`M${x + 1} ${y - h}l7 -5h${w - 1}l-7 6Z`, C.crL, 2); s.l(`M${x + w * .6} ${y - h + 2}l-3 ${h * .4}l4 ${h * .3}`, C.line, 1.4); }
