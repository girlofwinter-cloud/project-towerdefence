// Gemalte Bauteile: Runensteine, Windsteine (vom Wind geschliffen), Windbaum usw. Fußpunkt-Koordinaten in Rahmen-px.
import { C, rng, f, rr, smooth, blob, poly, star } from './lib.mjs';
export const RUNES = [
  'M-7 -8Q3 -14 7 -4Q8 4 -2 4L-6 -1M-2 4L-4 10',
  'M-8 -7L2 -10L-4 -1L7 -2L-1 8L8 9',
  'M-6 9L-6 -9L6 -4L-6 1L6 9',
  'M0 -11L0 10M-7 -6L0 0L7 -6M-6 8L0 3L6 8',
  'M6 -8Q-9 -9 -7 2Q-4 10 4 7Q10 2 2 -1Q-3 0 0 3',
  'M-7 -9L7 -9L-7 9L7 9M-3 0L3 0',
];
export const runeD = (i, x, y, k) => RUNES[i % RUNES.length].replace(/(-?\d+) (-?\d+)/g, (_, a, b) => `${f(x + a * k)} ${f(y + b * k)}`);
export const rune = (s, i, x, y, k, col, sw, op = 1) => s.l(runeD(i, x, y, k), col, sw, { op });
export const glowRune = (s, i, x, y, k) => { s.e(x, y, 13 * k, 14 * k, C.mint, 0, { op: .28 }); rune(s, i, x, y, k, C.petD, 4.4 * k + 1.4); rune(s, i, x, y, k, C.rune, 2.2 * k + .7); };
export function pebbles(s, x, y, w, n, seed) { const r = rng(seed); for (let i = 0; i < n; i++) { const px = x + rr(r, -w, w), py = y + rr(r, -4, 5); s.p(blob(px, py, rr(r, 4, 8), rr(r, 3, 5), 7, .2, r), r() < .5 ? C.petM : C.petL, 1.8); } }
export function tuft(s, x, y, k = 1, col = C.leafD, light = C.leafLL) {
  s.l(`M${f(x - 7 * k)} ${f(y - 4 * k)}Q${f(x - 3 * k)} ${f(y - 3 * k)} ${f(x - 2 * k)} ${f(y)}Q${f(x - 1 * k)} ${f(y - 8 * k)} ${f(x + 2 * k)} ${f(y - 11 * k)}Q${f(x + 1 * k)} ${f(y - 5 * k)} ${f(x + 2 * k)} ${f(y)}Q${f(x + 4 * k)} ${f(y - 6 * k)} ${f(x + 9 * k)} ${f(y - 7 * k)}`, col, 1.8 * Math.max(.8, k));
  s.l(`M${f(x)} ${f(y - 1)}Q${f(x + 2 * k)} ${f(y - 6 * k)} ${f(x + 6 * k)} ${f(y - 9 * k)}`, light, 1.3);
}
export function flower(s, x, y, col, k = 1) { for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; s.c(x + Math.cos(a) * 2.8 * k, y + Math.sin(a) * 2.4 * k, 2.1 * k, col); } s.c(x, y, 1.5 * k, C.goldD); }
export function menhir(s, x, y, w, h, ri, o = {}) {
  const hw = w / 2, t = y - h, lean = o.lean || 0;
  const pts = [[x - hw * .82, y - 2], [x - hw, y - h * .58], [x - hw * .72 + lean, t + h * .12], [x - hw * .22 + lean, t], [x + hw * .62 + lean, t + h * .04], [x + hw + lean * .5, t + h * .2], [x + hw * .84, y - h * .2], [x + hw * .52, y + 3], [x - hw * .3, y + 5]];
  if (!o.noShadow) s.p(poly([[x - hw * .5, y + 4], [x + hw * .7, y - 6], [x + hw + h * .45, y + h * .08], [x + hw * .4 + h * .4, y + h * .16]]), C.shade, 0, { op: .24 });
  s.p(poly(pts), C.pet, 3);
  s.p(poly([[x - hw * .84, y - h * .58], [x - hw * .62 + lean, t + h * .14], [x - hw * .2 + lean, t + h * .04], [x + hw * .42 + lean, t + h * .06], [x + hw * .02 + lean * .6, t + h * .16], [x - hw * .36, t + h * .26], [x - hw * .5, y - 6], [x - hw * .7, y - 12]]), C.petM);
  s.p(poly([[x + hw * .42 + lean, t + h * .07], [x + hw * .9 + lean * .5, t + h * .22], [x + hw * .76, y - h * .2], [x + hw * .46, y - 1], [x + hw * .2, y - 8], [x + hw * .44, y - h * .5]]), C.petD);
  s.l(`M${f(x - hw * .7 + lean * .6)} ${f(t + h * .2)}L${f(x + hw * .3 + lean * .6)} ${f(t + h * .13)}L${f(x + hw * .56 + lean * .5)} ${f(t + h * .24)}`, C.gold, 2.6);
  s.l(`M${f(x - hw * .72)} ${f(y - h * .2)}L${f(x - hw * .1)} ${f(y - h * .11)}L${f(x + hw * .48)} ${f(y - h * .2)}`, C.gold, 2.6);
  glowRune(s, ri, x + lean * .4, y - h * .5, w / 40);
}
export function stoneDisc(s, x, y, rx, ry, seed) {
  const r = rng(seed);
  s.p(blob(x, y + 2, rx + 7, ry + 5, 14, .07, r), C.gDD, 0, { op: .7 });
  s.p(blob(x, y, rx, ry, 14, .05, r), C.petL, 2.4);
  s.e(x, y + 1, rx * .72, ry * .68, C.petM, 0, { op: .7 });
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + .2; s.l(`M${f(x + Math.cos(a) * rx * .74)} ${f(y + Math.sin(a) * ry * .74)}L${f(x + Math.cos(a + .05) * rx * .95)} ${f(y + Math.sin(a + .05) * ry * .95)}`, C.petD, 1.6); }
}
const moss = (s, x, y, w, seed) => { const r = rng(seed); s.p(blob(x, y, w, w * .34, 9, .3, r), C.leafL, 1.8); s.e(x - w * .2, y - w * .08, w * .45, w * .14, C.leafLL); };
const ground = (s, x, y, seed) => { // Grundscheibe und Schlagschatten für 2x2-Bauten (Fuß = untere Kachelkante)
  s.p(poly([[x - 10, y - 14], [x + 44, y - 12], [x + 78, y + 2], [x + 14, y + 4]]), C.shade, 0, { op: .2 });
  stoneDisc(s, x, y - 20, 38, 18, seed);
};
// Lochstein: dicker Block mit ausgeblasenem Loch
export function lochstein(s, x, y) {
  ground(s, x, y, 61);
  s.p(`M${x - 34} ${y - 14}Q${x - 40} ${y - 44} ${x - 28} ${y - 64}Q${x - 18} ${y - 82} ${x + 4} ${y - 79}Q${x + 30} ${y - 78} ${x + 35} ${y - 52}Q${x + 40} ${y - 30} ${x + 30} ${y - 12}Q${x} ${y - 4} ${x - 34} ${y - 14}ZM${x - 12} ${y - 46}Q${x - 14} ${y - 62} ${x + 2} ${y - 62}Q${x + 18} ${y - 60} ${x + 15} ${y - 44}Q${x + 10} ${y - 32} ${x - 2} ${y - 33}Q${x - 11} ${y - 35} ${x - 12} ${y - 46}Z`, C.pet, 0);
  // Umriss und Loch getrennt (der Parser füllt ohne evenodd)
  s.p(`M${x - 34} ${y - 14}Q${x - 40} ${y - 44} ${x - 28} ${y - 64}Q${x - 18} ${y - 82} ${x + 4} ${y - 79}Q${x + 30} ${y - 78} ${x + 35} ${y - 52}Q${x + 40} ${y - 30} ${x + 30} ${y - 12}Q${x} ${y - 4} ${x - 34} ${y - 14}Z`, C.pet, 3.2);
  s.p(`M${x - 34} ${y - 30}Q${x - 36} ${y - 52} ${x - 26} ${y - 64}Q${x - 16} ${y - 76} ${x + 4} ${y - 75}Q${x - 16} ${y - 68} ${x - 20} ${y - 52}Q${x - 22} ${y - 36} ${x - 18} ${y - 16}L${x - 29} ${y - 18}Z`, C.petM);
  s.p(`M${x + 20} ${y - 70}Q${x + 33} ${y - 58} ${x + 34} ${y - 42}Q${x + 36} ${y - 26} ${x + 28} ${y - 14}L${x + 17} ${y - 11}Q${x + 28} ${y - 40} ${x + 20} ${y - 70}Z`, C.petD);
  s.p(`M${x - 12} ${y - 46}Q${x - 14} ${y - 62} ${x + 2} ${y - 62}Q${x + 18} ${y - 60} ${x + 15} ${y - 44}Q${x + 10} ${y - 32} ${x - 2} ${y - 33}Q${x - 11} ${y - 35} ${x - 12} ${y - 46}Z`, C.g1, 3);
  s.p(`M${x - 11} ${y - 48}Q${x - 11} ${y - 60} ${x + 2} ${y - 60}Q${x + 14} ${y - 59} ${x + 14} ${y - 49}Q${x + 1} ${y - 56} ${x - 11} ${y - 48}Z`, C.petD);
  s.l(`M${x - 8} ${y - 39}q8 -6 18 -2`, C.g3, 2.4);
  s.l(`M${x - 26} ${y - 20}L${x} ${y - 14}L${x + 24} ${y - 22}`, C.gold, 3);
  glowRune(s, 0, x - 24, y - 46, .5); glowRune(s, 4, x + 24, y - 38, .5);
  moss(s, x - 10, y - 76, 16, 4); pebbles(s, x + 22, y - 6, 14, 4, 8); tuft(s, x - 34, y - 8, 1);
}
// Windbogen: zwei Pfeiler, dünn geschliffen, ein Bogen darüber
export function windbogen(s, x, y) {
  ground(s, x, y, 62);
  s.p(`M${x - 39} ${y - 10}Q${x - 30} ${y - 30} ${x - 33} ${y - 48}Q${x - 34} ${y - 70} ${x - 12} ${y - 77}Q${x + 6} ${y - 82} ${x + 24} ${y - 73}Q${x + 38} ${y - 62} ${x + 32} ${y - 40}Q${x + 30} ${y - 26} ${x + 39} ${y - 9}L${x + 16} ${y - 7}Q${x + 14} ${y - 26} ${x + 17} ${y - 42}Q${x + 18} ${y - 57} ${x + 1} ${y - 56}Q${x - 15} ${y - 55} ${x - 14} ${y - 38}Q${x - 12} ${y - 22} ${x - 16} ${y - 7}Z`, C.pet, 3.2);
  s.p(`M${x - 34} ${y - 14}Q${x - 26} ${y - 34} ${x - 29} ${y - 50}Q${x - 29} ${y - 68} ${x - 10} ${y - 73}Q${x + 8} ${y - 77} ${x + 20} ${y - 70}Q${x + 2} ${y - 68} ${x - 12} ${y - 62}Q${x - 22} ${y - 54} ${x - 21} ${y - 36}Q${x - 21} ${y - 22} ${x - 24} ${y - 13}Z`, C.petM);
  s.p(`M${x + 24} ${y - 70}Q${x + 35} ${y - 60} ${x + 30} ${y - 40}Q${x + 28} ${y - 26} ${x + 35} ${y - 11}L${x + 26} ${y - 10}Q${x + 20} ${y - 38} ${x + 24} ${y - 70}Z`, C.petD);
  s.l(`M${x - 24} ${y - 62}Q${x} ${y - 72} ${x + 24} ${y - 61}`, C.gold, 3);
  glowRune(s, 3, x + 1, y - 68, .46); glowRune(s, 1, x - 24, y - 30, .5); glowRune(s, 5, x + 26, y - 30, .5);
  moss(s, x + 12, y - 76, 13, 9); pebbles(s, x, y - 8, 10, 3, 11); flower(s, x - 6, y - 12, C.flower2); flower(s, x + 7, y - 8, C.flower);
}
// Wirbelstein: gedrehter Turm aus verdrehten Schichten
export function wirbelstein(s, x, y) {
  ground(s, x, y, 63);
  const seg = [[0, 62, 0], [-19, 54, -5], [-37, 48, 6], [-54, 38, -4], [-68, 28, 3]];
  seg.forEach(([dy, w, dx], i) => {
    const cx = x + dx, cy = y - 14 + dy;
    s.p(`M${cx - w / 2} ${cy - 7}Q${cx - w * .56} ${cy + 6} ${cx - w * .2} ${cy + 7}Q${cx + w * .2} ${cy + 9} ${cx + w * .5} ${cy - 2}Q${cx + w * .6} ${cy - 16} ${cx + w * .24} ${cy - 17}Q${cx - w * .1} ${cy - 20} ${cx - w / 2} ${cy - 7}Z`, C.pet, 3);
    s.p(`M${cx - w * .44} ${cy - 8}Q${cx - w * .12} ${cy - 17} ${cx + w * .26} ${cy - 14}Q${cx + w * .46} ${cy - 13} ${cx + w * .46} ${cy - 7}Q${cx + w * .1} ${cy - 12} ${cx - w * .44} ${cy - 8}Z`, C.petL);
    s.l(`M${cx - w * .36} ${cy + 1}Q${cx} ${cy + 7} ${cx + w * .4} ${cy - 5}`, i % 2 ? C.gold : C.petD, 2.6);
  });
  star(s, x + 3, y - 100, 8, C.rune); s.e(x + 3, y - 100, 12, 12, C.mint, 0, { op: .22 });
  glowRune(s, 4, x - 4, y - 36, .55);
  pebbles(s, x - 26, y - 8, 10, 3, 21); pebbles(s, x + 28, y - 10, 8, 2, 22); tuft(s, x + 34, y - 6, 1);
}
// Pilzfels: vom Wind unten abgeschliffen
export function pilzfels(s, x, y) {
  ground(s, x, y, 64);
  s.p(`M${x - 24} ${y - 9}Q${x - 6} ${y - 24} ${x - 9} ${y - 52}L${x + 10} ${y - 54}Q${x + 6} ${y - 26} ${x + 26} ${y - 10}Q${x} ${y - 2} ${x - 24} ${y - 9}Z`, C.pet, 3);
  s.p(`M${x - 18} ${y - 12}Q${x - 2} ${y - 26} ${x - 4} ${y - 52}L${x + 1} ${y - 52}Q${x - 1} ${y - 24} ${x - 9} ${y - 10}Z`, C.petM);
  for (const dy of [-22, -33, -44]) s.l(`M${x - 6} ${y + dy}q7 3 13 -1`, C.petD, 2);
  s.p(`M${x - 40} ${y - 58}Q${x - 42} ${y - 76} ${x - 20} ${y - 84}Q${x + 4} ${y - 94} ${x + 27} ${y - 82}Q${x + 44} ${y - 72} ${x + 38} ${y - 58}Q${x + 20} ${y - 49} ${x} ${y - 50}Q${x - 26} ${y - 48} ${x - 40} ${y - 58}Z`, C.pet, 3.2);
  s.p(`M${x - 35} ${y - 66}Q${x - 32} ${y - 78} ${x - 16} ${y - 81}Q${x + 4} ${y - 90} ${x + 24} ${y - 79}Q${x + 2} ${y - 80} ${x - 10} ${y - 73}Q${x - 24} ${y - 72} ${x - 35} ${y - 66}Z`, C.petL);
  s.l(`M${x - 32} ${y - 57}Q${x} ${y - 48} ${x + 30} ${y - 58}`, C.gold, 3);
  glowRune(s, 2, x, y - 66, .6);
  moss(s, x + 10, y - 86, 18, 31); s.l(`M${x + 26} ${y - 82}q6 10 2 20M${x - 30} ${y - 76}q-6 8 -3 18`, C.leafD, 2.4);
  pebbles(s, x + 22, y - 6, 12, 4, 33); pebbles(s, x - 28, y - 6, 8, 2, 34); tuft(s, x - 36, y - 6, 1.1);
}
// Schwebesteine: der Wind hält sie in der Luft (nur der Sockel steht; Brocken sind animiert)
export function schwebeSockel(s, x, y) {
  ground(s, x, y, 65);
  s.e(x, y - 22, 20, 9, C.petD, 2.4); s.e(x, y - 23, 13, 5.5, C.mint, 0, { op: .8 }); s.e(x, y - 23, 7, 3, C.mintL);
  for (const [dx, dy, w, h] of [[-27, -17, 16, 20], [28, -18, 16, 18], [-14, -34, 11, 13], [16, -33, 10, 12]]) menhir(s, x + dx, y + dy, w, h, 3, { noShadow: true, lean: dx < 0 ? -2 : 2 });
  pebbles(s, x, y - 6, 22, 5, 41);
}
export function schwebeBrocken(s, x, y) {
  s.e(x, y - 32, 30, 20, C.mint, 0, { op: .2 });
  const stone = (cx, cy, w, h, ri) => { s.p(`M${cx - w} ${cy - h * .2}L${cx - w * .5} ${cy - h}L${cx + w * .55} ${cy - h * .85}L${cx + w} ${cy}L${cx + w * .3} ${cy + h}L${cx - w * .6} ${cy + h * .7}Z`, C.pet, 3); s.p(`M${cx - w * .8} ${cy - h * .24}L${cx - w * .45} ${cy - h * .82}L${cx + w * .45} ${cy - h * .7}L${cx - w * .1} ${cy - h * .34}Z`, C.petM); if (ri !== undefined) glowRune(s, ri, cx, cy, w / 34); };
  stone(x, y - 40, 22, 17, 5); stone(x - 26, y - 56, 8, 7); stone(x + 25, y - 60, 10, 8); stone(x + 7, y - 70, 6, 5);
}
// Flossenstein: schräge Klinge, die sich gegen den Wind lehnt
export function flossenstein(s, x, y) {
  ground(s, x, y, 66);
  menhir(s, x - 4, y - 12, 34, 84, 1, { noShadow: true, lean: 17 });
  menhir(s, x + 20, y - 8, 24, 52, 4, { noShadow: true, lean: 12 });
  menhir(s, x - 27, y - 7, 18, 28, 0, { noShadow: true, lean: 6 });
  pebbles(s, x, y - 4, 24, 5, 44); tuft(s, x + 35, y - 8, 1); flower(s, x - 36, y - 6, C.flower3);
}
export function windTree(s, x, y, k, seed, dir = 1) {
  const r = rng(seed), X = (v) => x + v * k * dir, Y = (v) => y + v * k;
  s.sh(X(34), Y(0), 52 * k, 13 * k, .3);
  s.p(`M${X(-14)} ${Y(1)}Q${X(-3)} ${Y(-8)} ${X(-4)} ${Y(-24)}Q${X(-2)} ${Y(-48)} ${X(22)} ${Y(-60)}L${X(30)} ${Y(-54)}Q${X(12)} ${Y(-44)} ${X(10)} ${Y(-28)}Q${X(8)} ${Y(-8)} ${X(18)} ${Y(1)}Q${X(8)} ${Y(-2)} ${X(2)} ${Y(3)}Q${X(-4)} ${Y(-1)} ${X(-14)} ${Y(1)}Z`, C.trunk, 3);
  s.l(`M${X(2)} ${Y(-6)}Q${X(1)} ${Y(-32)} ${X(20)} ${Y(-54)}`, C.trunkD, 2.4);
  s.l(`M${X(0)} ${Y(-30)}Q${X(-10)} ${Y(-42)} ${X(-18)} ${Y(-46)}`, C.ink, 6 * k); s.l(`M${X(0)} ${Y(-30)}Q${X(-10)} ${Y(-42)} ${X(-18)} ${Y(-46)}`, C.trunk, 3 * k);
  for (const [cx, cy, rx, ry] of [[-22, -52, 20, 13], [6, -66, 30, 18], [42, -70, 30, 17], [66, -58, 24, 13], [30, -52, 30, 14]]) {
    s.p(blob(X(cx), Y(cy), rx * k, ry * k, 11, .17, r), C.leafD, 3);
    s.p(blob(X(cx - 3), Y(cy - 3), rx * k * .76, ry * k * .68, 10, .16, r), C.leaf);
    s.p(blob(X(cx - 8), Y(cy - 7), rx * k * .42, ry * k * .34, 8, .2, r), C.leafL);
    for (let i = 0; i < 5; i++) { const px = X(cx + rr(r, -rx * .6, rx * .6)), py = Y(cy + rr(r, -ry * .6, ry * .3)); s.l(`M${f(px)} ${f(py)}q${f(4 * dir)} -3 ${f(8 * dir)} 0`, C.leafLL, 1.7); }
  }
  for (const [a, b] of [[80, -62], [88, -52], [74, -44]]) s.p(`M${X(a)} ${Y(b)}q${5 * dir} -5 ${10 * dir} -2q${-4 * dir} 6 ${-10 * dir} 2Z`, C.leafL, 1.4);
}
export function rock(s, x, y, w, h, seed, ri) {
  const r = rng(seed);
  s.sh(x + w * .2, y, w * .62, h * .2, .28);
  s.p(smooth([[x - w / 2, y - 2], [x - w * .42, y - h * .62], [x - w * .08, y - h], [x + w * .3, y - h * .8], [x + w / 2, y - h * .3], [x + w * .34, y + 3], [x - w * .1, y + 4]]), C.pet, 2.8);
  s.p(smooth([[x - w * .36, y - h * .56], [x - w * .08, y - h * .9], [x + w * .2, y - h * .76], [x - w * .04, y - h * .52], [x - w * .24, y - h * .28]]), C.petM);
  if (ri !== undefined) glowRune(s, ri, x + w * .1, y - h * .38, w / 80);
  s.p(blob(x - w * .3, y - h * .66, w * .16, h * .1, 8, .25, r), C.leafL, 1.4);
}
export function cypress(s, x, y, h, lean, seed) {
  const r = rng(seed), w = h * .26;
  s.sh(x + h * .22, y + 1, h * .3, h * .08, .28);
  s.p(`M${x - 3} ${y}L${x - 2} ${y - 9}L${x + 3} ${y - 9}L${x + 4} ${y}Z`, C.trunkD, 2);
  s.p(`M${f(x + lean)} ${f(y - h)}C${f(x + lean * .4 - w * .5)} ${f(y - h * .75)} ${f(x - w)} ${f(y - h * .45)} ${f(x - w * .55)} ${f(y - 8)}Q${f(x)} ${f(y - 1)} ${f(x + w * .62)} ${f(y - 9)}C${f(x + w)} ${f(y - h * .46)} ${f(x + w * .7 + lean * .5)} ${f(y - h * .7)} ${f(x + lean)} ${f(y - h)}Z`, C.leafD, 2.8);
  s.p(`M${f(x + lean * .8)} ${f(y - h * .9)}C${f(x - w * .5)} ${f(y - h * .66)} ${f(x - w * .7)} ${f(y - h * .4)} ${f(x - w * .34)} ${f(y - 14)}Q${f(x - w * .1)} ${f(y - h * .45)} ${f(x + lean * .8)} ${f(y - h * .9)}Z`, C.leaf);
  for (let i = 0; i < 5; i++) { const yy = y - rr(r, 14, h * .7); s.l(`M${f(x + rr(r, -w * .4, w * .2))} ${f(yy)}q5 -2 8 -7`, C.leafL, 1.8); }
}
export function tent(s, x, y, w, col, colL) {
  s.sh(x + w * .2, y + 1, w * .7, w * .16);
  s.p(`M${x - w / 2} ${y}Q${x - w * .16} ${y - w * .28} ${x} ${y - w * .72}Q${x + w * .18} ${y - w * .28} ${x + w / 2} ${y}Z`, C.cream, 2.6);
  s.p(`M${x} ${y - w * .72}Q${x + w * .18} ${y - w * .28} ${x + w / 2} ${y}L${x + w * .2} ${y}Q${x + w * .1} ${y - w * .4} ${x} ${y - w * .72}Z`, col, 2);
  s.p(`M${x} ${y - w * .72}Q${x - w * .12} ${y - w * .36} ${x - w * .34} ${y}L${x - w * .22} ${y}Z`, colL);
  s.p(`M${x - w * .13} ${y}Q${x - w * .02} ${y - w * .2} ${x} ${y - w * .36}Q${x + w * .04} ${y - w * .2} ${x + w * .14} ${y}Z`, '#4a2b20', 1.8);
  s.l(`M${x} ${y - w * .72}v-9`, C.ink, 2); s.p(`M${x} ${y - w * .72 - 9}l13 3l-13 4Z`, C.coral, 1.6);
}
export function harp(s, x, y, h) {
  s.sh(x + 16, y + 1, 26, 6);
  s.p(`M${x - 9} ${y}L${x - 6} ${y - 7}L${x + 6} ${y - 7}L${x + 9} ${y}Z`, C.petM, 2.4);
  s.o2(`M${x} ${y - 6}V${y - h}`, C.goldD, 3.4);
  s.o2(`M${x - 24} ${y - h + 8}Q${x} ${y - h - 2} ${x + 24} ${y - h + 8}`, C.gold, 3.4);
  for (const [d, len] of [[-21, 30], [-11, 40], [11, 36], [21, 24]]) { s.l(`M${x + d} ${y - h + 6}v10`, C.ink, 1.4); s.p(`M${x + d - 3} ${y - h + 15}h6v${f(len * .55)}l-3 4l-3 -4Z`, C.petL, 1.8); }
  s.c(x, y - h - 7, 8, C.gold, 2.6); s.l(`M${x} ${y - h - 7}q6 -4 3 3M${x} ${y - h - 7}q-1 7 -6 1M${x} ${y - h - 7}q-5 -4 3 -5`, C.ink, 1.6);
}
// Wolkenschaf (Fuß x,y)
export function schaf(s, x, y, k = 1, dir = 1, wach = false) {
  s.sh(x + 6 * k, y + 1, 18 * k, 4 * k, .22);
  for (const d of [-7, 7]) s.o2(`M${f(x + d * k)} ${f(y - 8 * k)}V${f(y - 1)}`, C.trunkD, 2);
  const puff = [[-12, -13, 8], [-3, -19, 10], [9, -16, 9], [13, -9, 7], [-10, -7, 7], [2, -9, 10]];
  for (const [a, b, r] of puff) s.c(x + a * k * dir, y + b * k, r * k, C.cloudD, 2.4);
  for (const [a, b, r] of puff) s.c(x + a * k * dir - 1, y + b * k - 1.5, (r - 1.6) * k, C.cloud);
  const hx = x + 17 * k * dir, hy = y - 17 * k;
  s.e(hx, hy, 6.5 * k, 7.5 * k, C.trunk, 2.2); s.e(hx - 6 * k * dir, hy - 4 * k, 4 * k, 2.4 * k, C.trunk, 1.8);
  s.c(hx - 1 * k * dir, hy - 7 * k, 4 * k, C.cloud, 1.8);
  if (wach) { s.c(hx + 2 * k * dir, hy - 1, 1.6, C.ink); } else s.l(`M${f(hx)} ${f(hy - 1)}q${f(2 * k * dir)} 2 ${f(4 * k * dir)} 0`, C.ink, 1.4);
}
