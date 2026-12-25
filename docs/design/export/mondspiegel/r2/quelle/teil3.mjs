// Teil 3: Zuschauer (Figuren) und die ruhigen Bauten. Licht von oben links, Schatten nach unten rechts.
import { P, L, E, Ci, f, R, blob, smooth, poly, halo, star, K } from './lib.mjs';
export const C = { l: '#f0e5c8', m: '#d3bf9a', s: '#a8957c', d: '#857568', li: '#fff6e0', line: '#7a5f66', gold: '#e3b552', ton: '#c9733a', turk: '#64dcd0', fels: '#a1968a', felsL: '#c6bba6', felsS: '#6f6b74' };
const GL = [
  (x, y, k) => `M${x} ${y - 5 * k}V${y + 5 * k}M${x} ${y - k}L${x + 4 * k} ${y - 4 * k}`,
  (x, y, k) => `M${x - 3 * k} ${y - 4 * k}L${x} ${y + 4 * k}L${x + 3 * k} ${y - 4 * k}M${x - 3 * k} ${y}H${x + 3 * k}`,
  (x, y, k) => `M${x - 3 * k} ${y - 4 * k}H${x + 3 * k}V${y + 4 * k}H${x - 3 * k}M${x - 3 * k} ${y}H${x}`,
  (x, y, k) => `M${x - 4 * k} ${y + 4 * k}L${x} ${y - 5 * k}L${x + 4 * k} ${y + 4 * k}M${x} ${y - k}V${y + 4 * k}`,
  (x, y, k) => `M${x - 3 * k} ${y - 3 * k}L${x + 3 * k} ${y + 3 * k}M${x + 3 * k} ${y - 3 * k}L${x - 3 * k} ${y + 3 * k}M${x} ${y - 5 * k}V${y + 5 * k}`,
];
export const glyph = (i, x, y, k = 1, c = C.line, op = .9) => L(GL[i % 5](x, y, k), c, f(1.8 * k), { opacity: op });
// langer flacher Schatten
export const wurf = (x, y, w, len) => P(`M${f(x - w / 2)} ${f(y - 2)}Q${f(x - w * .2)} ${f(y + 8)} ${f(x + w * .25)} ${f(y + 5)}L${f(x + w / 2 + len)} ${f(y + len * .32)}Q${f(x + w / 2 + len + 14)} ${f(y + len * .32 - 12)} ${f(x + w / 2 + len * .75)} ${f(y + len * .32 - 20)}L${f(x + w / 2)} ${f(y - 8)}Z`, '#2f3550', 0, { opacity: .3 });
// Zuschauer: schlichte Steinfigur auf Thronblock (Weltkarte), ohne Gesicht
export function zuschauer(i, wach) {
  let o = wurf(0, -2, 66, 46);
  if (wach) o += halo(0, -66, 58, 58, C.turk, .16) + E(0, -1, 54, 13, C.turk, 0, { opacity: .35 });
  o += P('M-40 -2H40L36 6H-36Z', C.s, 2.6);
  // Rueckenlehne
  o += P('M-31 -10V-60Q-31 -68 -23 -68H23Q31 -68 31 -60V-10Z', C.m, 3) + P('M17 -66H23Q29 -66 29 -60V-12H17Z', C.s) + L('M-27 -63H20', C.li, 2.4);
  // Sockel
  o += P('M-35 -3V-30H35V-3Z', C.m, 3) + P('M-38 -30H38L35 -37H-35Z', C.l, 2.6) + P('M20 -29H34V-5H20Z', C.s) + L('M-33 -34H30', C.li, 2);
  o += glyph(i, 0, -16, 1.7, wach ? C.turk : C.line, 1);
  if (wach) o += halo(0, -16, 13, 13, C.turk, .18);
  // Koerper: Mantelkegel mit Schaerpe
  o += P('M-23 -36C-19 -52 -14 -70 -9 -78Q0 -84 9 -78C14 -70 20 -52 23 -36Q0 -30 -23 -36Z', C.l, 2.8) + P('M5 -79C13 -70 20 -52 22 -37L11 -34C12 -52 10 -68 5 -79Z', C.m);
  o += L(i % 2 ? 'M-19 -46L13 -62' : 'M19 -46L-13 -62', C.s, 4) + L('M-7 -73C-12 -60 -15 -48 -16 -40', C.li, 2.2);
  if (wach) o += E(0, -96, 13, 16, C.li, 2.8) + P('M4 -110C16 -104 15 -88 6 -81C10 -90 10 -102 4 -110Z', C.m) + L('M-10 -101Q-6 -110 3 -111', C.turk, 3) + L('M-22 -40C-18 -55 -14 -68 -9 -77', C.turk, 2.6, { opacity: .9 }) + star(0, -124, 8, '#d8fff6') ;
  else o += E(1, -86, 12.5, 14, C.l, 2.8) + P('M-12 -90Q-10 -104 1 -102Q13 -104 14 -89Q1 -97 -12 -90Z', C.m, 2.2);
  return o;
}
// Felsblock / Felskegel aus dem Gipfelstein
function kegel(x, y, w, h) {
  let o = wurf(x, y, w * .9, h * .55);
  o += P(`M${x - w / 2} ${y}C${x - w * .34} ${y - h * .3} ${x - w * .2} ${y - h} ${x - 1} ${y - h}C${x + w * .2} ${y - h} ${x + w * .3} ${y - h * .35} ${x + w / 2} ${y - 2}Q${x} ${y + 9} ${x - w / 2} ${y}Z`, C.fels, 3);
  o += P(`M${x + 2} ${y - h + 3}C${x + w * .18} ${y - h + 5} ${x + w * .28} ${y - h * .35} ${x + w * .47} ${y - 3}L${x + w * .12} ${y + 1}C${x + w * .2} ${y - h * .45} ${x + w * .1} ${y - h * .72} ${x + 2} ${y - h + 3}Z`, C.felsS);
  o += P(`M${x - w * .16} ${y - h * .72}C${x - w * .1} ${y - h * .97} ${x - w * .04} ${y - h + 2} ${x} ${y - h + 3}C${x - w * .08} ${y - h * .75} ${x - w * .14} ${y - h * .45} ${x - w * .3} ${y - h * .18}Z`, C.felsL);
  return o + L(`M${x - 2} ${y - h * .6}l5 ${h * .2}l-4 ${h * .18}`, C.felsS, 2);
}
export function quader(x, y, w, h, t = 9) {
  return wurf(x, y, w, h * .8) + P(`M${x - w / 2} ${y - h}l${t} ${-t}H${x + w / 2 + t}l${-t} ${t}Z`, C.l, 2.6) + P(`M${x + w / 2} ${y - h}l${t} ${-t}V${y - t}L${x + w / 2} ${y}Z`, C.s, 2.6) + P(`M${x - w / 2} ${y - h}H${x + w / 2}V${y}H${x - w / 2}Z`, C.m, 2.8) + L(`M${x - w / 2 + 4} ${y - h + 4}H${x + w / 2 - 6}`, C.li, 2) + L(`M${x + R(-w * .2, w * .25)} ${y - h + 2}l-4 ${h * .4}l5 ${h * .25}`, C.line, 1.4);
}
const trommel = (x, y, w, h) => wurf(x, y, w, 20) + P(`M${x - w / 2} ${y - h}V${y - 6}Q${x} ${y + 6} ${x + w / 2} ${y - 6}V${y - h}Z`, C.m, 2.8) + P(`M${x + w * .18} ${y - h + 6}V${y - 3}Q${x + w * .4} ${y - 4} ${x + w / 2 - 1} ${y - 7}V${y - h}Z`, C.s) + E(x, y - h, w / 2, w * .2, C.l, 2.6) + E(x, y - h, w * .24, w * .09, C.m, 1.4) + [-.28, 0].map((q) => L(`M${f(x + w * q)} ${y - h + 10}V${y - 4}`, C.s, 2)).join('');
function stumpf(x, y, h, w = 24) {
  const t = y - h, a = w / 2;
  return wurf(x, y, w + 8, h * .5) + P(`M${x - a - 5} ${y}L${x - a - 4} ${y - 8}H${x + a + 4}L${x + a + 5} ${y}Z`, C.l, 2.4) + P(`M${x - a} ${y - 8}L${x - a * .88} ${t + 8}L${x - a * .35} ${t - 2}L${x} ${t + 10}L${x + a * .5} ${t}L${x + a * .9} ${t + 12}L${x + a} ${y - 8}Z`, C.l, 2.8) + P(`M${x + a * .25} ${y - 9}L${x + a * .2} ${t + 13}L${x + a * .8} ${t + 14}L${x + a * .9} ${y - 9}Z`, C.s) + [-.45, -.05].map((q) => L(`M${f(x + a * q)} ${y - 12}L${f(x + a * q * .9)} ${t + 14}`, C.m, 2)).join('') + L(`M${x - a * .72} ${y - 11}L${x - a * .64} ${t + 12}`, C.li, 2.4);
}
function liegt(x, y, len, rd) {
  let o = wurf(x + len / 2, y, len, 22);
  o += P(`M${x} ${y - rd}H${x + len * .62}l-5 ${rd * .35}l8 ${rd * .3}l-4 ${rd * .35}H${x}Q${x - 9} ${y - rd / 2} ${x} ${y - rd}Z`, C.m, 2.8) + P(`M${x + len * .7} ${y - rd + 3}H${x + len}V${y + 3}H${x + len * .68}l5 ${-rd * .4}l-7 ${-rd * .3}Z`, C.m, 2.8);
  for (const [a, b] of [[x, x + len * .58], [x + len * .73, x + len - 3]]) o += L(`M${a + 3} ${y - rd + 5}H${b}`, C.li, 2.6) + L(`M${a} ${y - rd * .45}H${b}`, C.s, 2) + L(`M${a} ${y - 5}H${b}`, C.s, 5);
  return o + E(x + len, y - rd / 2 + 3, 6, rd / 2, C.l, 2.4) + E(x + len, y - rd / 2 + 3, 2.6, rd * .2, C.s);
}
function krug(x, y, k = 1) { return E(x + 3, y, 10 * k, 3 * k, '#2f3550', 0, { opacity: .3 }) + P(`M${x - 4 * k} ${y - 28 * k}Q${x - 14 * k} ${y - 18 * k} ${x - 11 * k} ${y - 7 * k}Q${x - 8 * k} ${y} ${x} ${y}Q${x + 8 * k} ${y} ${x + 11 * k} ${y - 7 * k}Q${x + 14 * k} ${y - 18 * k} ${x + 4 * k} ${y - 28 * k}Z`, '#c47550', 2.4) + P(`M${x - 4 * k} ${y - 27 * k}Q${x - 12 * k} ${y - 18 * k} ${x - 10 * k} ${y - 9 * k}Q${x - 8 * k} ${y - 20 * k} ${x - 2 * k} ${y - 27 * k}Z`, '#e59e70') + P(`M${x - 6 * k} ${y - 31 * k}H${x + 6 * k}L${x + 4 * k} ${y - 27 * k}H${x - 4 * k}Z`, '#a05632', 2) + L(`M${x - 10 * k} ${y - 14 * k}Q${x} ${y - 11 * k} ${x + 10 * k} ${y - 14 * k}`, C.l, 1.6); }
function schale(x, y) { return wurf(x, y, 24, 18) + P(`M${x - 10} ${y}L${x - 3} ${y - 24}H${x + 3}L${x + 10} ${y}H${x + 5}L${x} ${y - 14}L${x - 5} ${y}Z`, '#8a6438', 2.2) + P(`M${x - 16} ${y - 32}Q${x} ${y - 13} ${x + 16} ${y - 32}Z`, C.gold, 2.6) + E(x, y - 32, 16, 4, '#a87c3a', 2.2); }
export function zelt(x, y, w, h) { return wurf(x, y, w * .8, 30) + P(`M${x - w / 2} ${y}L${x - 3} ${y - h}H${x + 3}L${x + w / 2} ${y}Q${x} ${y + 4} ${x - w / 2} ${y}Z`, C.l, 2.8) + P(`M${x - w * .28} ${y + 1}L${x - 2} ${y - h + 1}H${x + 1}L${x - w * .12} ${y + 2}Z`, '#c0503c') + P(`M${x + w * .14} ${y + 2}L${x + 2} ${y - h + 1}H${x + 4}L${x + w * .34} ${y + 1}Z`, '#c0503c') + P(`M${x - 6} ${y + 2}L${x + 1} ${y - h * .55}L${x + 8} ${y + 2}Z`, '#4a3040', 2) + L(`M${x} ${y - h}v-9`, K, 2.4) + P(`M${x} ${y - h - 9}l14 3l-14 5Z`, '#c0503c', 1.8); }
// Kacheln -> Rahmen-px: x = 50 + c*40, y = 50 + r*40
export const BAU = {
  torfels: () => kegel(70, 246, 60, 74) + kegel(110, 286, 48, 92) + kegel(72, 290, 54, 54) + E(94, 291, 8, 5, C.felsL, 2) + E(125, 289, 6, 4, C.fels, 2),
  liegt: () => liegt(56, 366, 108, 26) + E(52, 368, 8, 5, C.m, 2),
  stumpf: () => stumpf(190, 286, 44) + stumpf(192, 328, 26, 26) + E(176, 328, 7, 4.5, C.m, 2),
  truemmer: () => quader(150, 208, 28, 16) + quader(190, 209, 22, 22) + E(171, 209, 7, 5, C.m, 2),
  dreifuss: () => {
    let o = E(690, 490, 40, 15, '#2f3550', 0, { opacity: .25 }) + wurf(690, 486, 62, 40) + E(690, 484, 39, 13, C.m, 2.8) + E(690, 479, 39, 12, C.l, 2.8) + E(690, 479, 26, 7, C.m, 1.6);
    for (const [a, b] of [[-28, -18], [28, 18], [0, 0]]) o += L(`M${690 + a} 480Q${690 + a * 1.25} 456 ${690 + b} 430`, K, 10) + L(`M${690 + a} 480Q${690 + a * 1.25} 456 ${690 + b} 430`, a < 0 ? '#e3b552' : a > 0 ? '#9a7434' : '#c49642', 5.4) + E(690 + a, 481, 6, 3.4, '#9a7434', 2);
    o += L('M672 456Q690 464 708 456', '#9a7434', 4) + P('M656 424Q690 468 724 424Z', '#c49642', 3) + P('M663 429Q674 448 688 452Q672 438 670 428Z', '#f0cc74') + E(690, 424, 34, 9, '#e3b552', 3) + E(690, 424, 26, 5.6, '#2f5a5e', 1.8) + E(688, 424, 18, 3.4, '#64dcd0', 0);
    for (const q of [-32, 32]) o += L(`M${690 + q} 422q${q > 0 ? 11 : -11} -12 ${q > 0 ? 2 : -2} -19`, K, 6.4) + L(`M${690 + q} 422q${q > 0 ? 11 : -11} -12 ${q > 0 ? 2 : -2} -19`, '#e3b552', 3);
    return o;
  },
  nabel: () => {
    let o = E(330, 488, 40, 13, '#2f3550', 0, { opacity: .2 }) + wurf(330, 484, 56, 46) + E(330, 482, 38, 12, C.m, 2.8) + E(330, 477, 38, 11, C.l, 2.8);
    o += P('M303 476C300 440 312 408 330 408C348 408 360 440 357 476Q330 489 303 476Z', C.l, 3) + P('M336 410C352 418 361 446 356 475Q348 480 340 481C346 456 346 428 336 410Z', C.m) + L('M312 468C309 444 316 422 326 415', C.li, 3);
    for (const d of ['M306 458Q330 470 354 458', 'M307 438Q330 450 353 438', 'M316 419Q330 427 344 419', 'M306 458L319 444L307 438M319 444L330 463L342 444L330 446L319 444M354 458L342 444L353 438M307 438L319 424L330 446L342 424L353 438M319 424L330 411L342 424', 'M319 471L330 463L342 471']) o += L(d, C.s, 2.2);
    return o + Ci(330, 405, 5.5, C.gold, 2.2) + glyph(3, 330, 476, .9, C.line);
  },
  nadeln: () => kegel(312, 202, 46, 96) + kegel(348, 208, 38, 58) + E(294, 206, 8, 5, C.fels, 2),
  stufen: () => quader(568, 208, 58, 22, 10) + quader(562, 186, 40, 20, 10) + quader(553, 166, 22, 18, 9) + glyph(1, 556, 197, 1, C.line) + glyph(4, 574, 197, 1, C.line) + E(602, 206, 7, 5, C.m, 2),
  bank: () => quader(427, 366, 30, 24) + quader(466, 368, 36, 18) + glyph(0, 466, 359, .9) + L('M446 368l4 -12', C.line, 2),
  liegt2: () => liegt(575, 366, 104, 24) + E(687, 368, 7, 5, C.m, 2),
  trommeln: () => trommel(232, 320, 32, 30) + trommel(270, 324, 30, 18) + E(251, 324, 6, 4, C.m, 2),
  stele: () => wurf(670, 208, 24, 44) + P('M655 208H685L682 198H658Z', C.m, 2.6) + P('M660 198L662 140L671 127L680 140L681 198Z', C.l, 3) + P('M672 132L679 141L680 196H673Z', C.s) + [0, 3, 2].map((g, i) => glyph(g, 669, 148 + i * 17, 1.1, '#7a5f66')).join(''),
  schale: () => schale(590, 446),
  gaben: () => E(330, 566, 36, 9, C.m, 2.4) + krug(310, 564, 1.1) + krug(330, 568, .8) + schale(361, 566),
  zelt: () => zelt(572, 568, 58, 60) + krug(606, 570, .7) + L('M619 570V540', K, 4) + L('M619 570V540', '#8a6438', 2) + P('M614 540h10l-2 -6h-6Z', C.gold, 2),
};
