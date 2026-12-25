// Die Bauten (links heil, rechts verfallen) und das Wahrzeichen
import { P, L, E, Ci, f, R, blob, smooth, star, halo, K } from './lib.mjs';
import { C, schatten, riss, tuft, ranke, zeichen, quader, krug, scherbe, zypresse, olive, saeule, liegt, trommel, zuschauer } from './teile.mjs';
const at = (x, y, body, k = 1) => `<g transform="translate(${x} ${y})${k !== 1 ? ` scale(${k})` : ''}">${body}</g>`;
export const kopf = (x, y) => E(x + 3, y + 8, 14, 5, '#7a4472', 0, { opacity: .3 }) + E(x, y, 12, 11, C.l, 2.6) + P(`M${x - 11} ${y - 4}Q${x - 8} ${y - 13} ${x + 2} ${y - 11}Q${x + 11} ${y - 10} ${x + 12} ${y - 2}Q${x} ${y - 9} ${x - 11} ${y - 4}Z`, C.m, 2);
// Schallgefaess (Echeion): bronzenes Klanggefaess im Steinsockel
function glocke(x, y, gruen) {
  const a = gruen ? '#8aa08a' : '#e3a94e', b = gruen ? '#5f7a6c' : '#b06c2e', c = gruen ? '#b7c7ae' : '#ffd98a';
  return P(`M${x - 17} ${y - 62}C${x - 20} ${y - 48} ${x - 34} ${y - 40} ${x - 30} ${y - 20}Q${x - 26} ${y - 4} ${x} ${y - 3}Q${x + 26} ${y - 4} ${x + 30} ${y - 20}C${x + 34} ${y - 40} ${x + 20} ${y - 48} ${x + 17} ${y - 62}Z`, a, 3) + P(`M${x + 9} ${y - 58}C${x + 14} ${y - 46} ${x + 28} ${y - 38} ${x + 26} ${y - 20}Q${x + 22} ${y - 9} ${x + 8} ${y - 6}C${x + 20} ${y - 22} ${x + 12} ${y - 40} ${x + 9} ${y - 58}Z`, b) + L(`M${x - 23} ${y - 20}C${x - 26} ${y - 33} ${x - 16} ${y - 42} ${x - 12} ${y - 52}`, c, 3.4) + E(x, y - 62, 23, 8, c, 3) + E(x, y - 61, 17, 5, '#4a2c24', 0) + L(`M${x - 27} ${y - 32}Q${x} ${y - 24} ${x + 27} ${y - 32}`, gruen ? '#54695c' : '#8a5624', 3) + zeichen(x, y - 17, .9, gruen ? '#3f564a' : '#7a3f1c');
}
export const BAU = {
  randL: () => at(130, 122, zuschauer('heil'), .98),
  randR: () => at(770, 122, zuschauer('kopflos'), .98),
  torL: () => at(330, 124, zuschauer('heil'), 1),
  torR: () => at(570, 124, zuschauer('halb'), 1),
  pfeilerL: () => saeule(390, 122, 76, 22),
  pfeilerR: () => saeule(510, 122, 46, 22, false) + liegt(516, 128, 22, 12),
  bankL: () => quader(362, 204, 56, 17, 9) + krug(402, 204, .8) + L('M340 190H380', C.ton, 3),
  bankR: () => quader(524, 204, 30, 18, 9) + P('M545 204L549 188L572 194L568 207Z', C.m, 2.6) + L('M550 191L568 196', C.li, 2) + ranke([[506, 198], [522, 182], [540, 188], [556, 204]]) + scherbe(582, 204, .9),
  gefaessL: () => schatten(250, 242, 70, 24) + E(250, 236, 37, 12, C.s, 2.8) + E(250, 230, 37, 12, C.li, 2.8) + glocke(250, 232, false) + L('M222 232Q250 244 278 232', C.gold, 2.6),
  gefaessR: () => schatten(650, 242, 70, 20) + E(650, 236, 37, 12, C.s, 2.8) + E(650, 230, 37, 12, C.l, 2.8) + at(656, 238, `<g transform="rotate(38) translate(0 8)">${glocke(0, 0, true)}${L('M-6 -55L4 -40L-4 -28L6 -10', '#2b1a10', 2)}</g>`, .92) + ranke([[618, 236], [628, 224], [642, 232], [660, 242]]) + scherbe(618, 244, 1, '#6f8c7c') + scherbe(690, 236, .8, '#6f8c7c'),
  gebaelkL: () => saeule(266, 402, 74, 20) + saeule(316, 402, 74, 20) + P('M246 318H336V304H246Z', C.l, 2.8) + P('M252 304L260 294H322L330 304Z', C.li, 2.4) + L('M250 310H332', C.gold, 3) + zeichen(291, 311, .55, C.rost) + P('M282 319h18l-1 30q-4 5 -8 0q-4 5 -8 0Z', '#c0503c', 2.2) + L('M286 325v18', '#e8805c', 2) + krug(336, 404, .7),
  gebaelkR: () => saeule(634, 402, 74, 20) + saeule(584, 402, 38, 20, false) + P('M582 362L640 318L650 332L596 374Z', C.m, 2.8) + L('M590 362L640 324', C.li, 2.4) + L('M614 346l6 9', C.line, 1.6) + ranke([[642, 398], [632, 372], [640, 348], [634, 330]]) + quader(562, 406, 22, 13, 6) + scherbe(606, 408, .8, C.m),
  trommelnL: () => trommel(230, 404, 32, 24) + trommel(230, 378, 30, 22) + trommel(229, 354, 28, 20) + E(229, 334, 6, 3, C.gold, 2),
  trommelnR: () => trommel(670, 404, 32, 24) + trommel(664, 376, 28, 16) + trommel(678, 414, 24, 12) + tuft(688, 402, '#76884a', 1.2) + tuft(652, 410, '#76884a'),
  oliveL: () => olive(246, 516, .98) + quader(280, 520, 20, 12, 6) + krug(214, 522, 1) + krug(228, 526, .72, '#d98c4c'),
  oliveR: () => olive(654, 516, .9) + L('M660 484Q672 462 690 456M668 470Q666 452 674 440', '#8a5a34', 3) + quader(620, 520, 22, 12, 6) + krug(686, 522, .8) + scherbe(696, 526) + scherbe(676, 530, .8) + tuft(632, 524, '#76884a', 1.3) + tuft(666, 528, '#76884a'),
  zypresseL: () => zypresse(190, 522, 104, 30),
  zypresseR: () => zypresse(710, 522, 88, 28, 10) + zypresse(722, 526, 42, 16) + ranke([[696, 520], [704, 500], [714, 488]]),
  opfer: () => quader(446, 204, 56, 18, 8) + L('M424 190H470', C.gold, 3) + P('M434 178Q450 192 466 178Z', C.gold, 2.6) + E(450, 178, 16, 4.5, '#3f8f8c', 2.2) + star(450, 170, 7, '#fff6a1') + riss(470, 188, 15) + ranke([[482, 204], [480, 192], [470, 184]]) + scherbe(496, 206, .8),
  fuenfte: () => at(450, 488, zuschauer('halb'), .92),
  klangstein: () => klangstein(),
  quelle: () => quelle(),
};
export const BASIS = { randL: 122, randR: 122, torL: 124, torR: 124, pfeilerL: 122, pfeilerR: 128, bankL: 204, bankR: 204, gefaessL: 242, gefaessR: 242, gebaelkL: 402, gebaelkR: 402, trommelnL: 404, trommelnR: 414, oliveL: 520, oliveR: 520, zypresseL: 522, zypresseR: 522, fuenfte: 488, opfer: 204, klangstein: 368, quelle: 575 };
// Klangstein: hochkant stehender Lochstein, links glatt, rechts geborsten
export function klangstein() {
  const x = 450, y = 307;
  let o = schatten(450, 366, 84, 24) + E(450, 362, 43, 14, C.s, 3) + E(450, 355, 43, 14, C.l, 3) + E(450, 353, 30, 8.5, C.m, 2);
  for (let a = 0; a < 360; a += 45) o += L(`M${f(450 + Math.cos(a / 57.3) * 32)} ${f(354 + Math.sin(a / 57.3) * 9.5)}l${f(Math.cos(a / 57.3) * 9)} ${f(Math.sin(a / 57.3) * 3)}`, C.line, 1.5);
  // Fuss
  o += P('M428 356L436 342H464L472 356Q450 363 428 356Z', C.m, 2.6);
  // Ring (rechts oben ein Ausbruch)
  o += P(`M${x} ${y + 45}C${x - 28} ${y + 45} ${x - 48} ${y + 24} ${x - 48} ${y - 3}C${x - 48} ${y - 32} ${x - 27} ${y - 55} ${x} ${y - 55}C${x + 12} ${y - 55} ${x + 21} ${y - 52} ${x + 29} ${y - 47}L${x + 26} ${y - 36}L${x + 38} ${y - 36}C${x + 45} ${y - 27} ${x + 48} ${y - 16} ${x + 48} ${y - 3}C${x + 48} ${y + 24} ${x + 28} ${y + 45} ${x} ${y + 45}Z`, C.l, 3.4);
  o += P(`M${x + 24} ${y - 34}C${x + 40} ${y - 22} ${x + 46} ${y - 3} ${x + 41} ${y + 15}C${x + 34} ${y + 36} ${x + 16} ${y + 43} ${x + 3} ${y + 44}C${x + 26} ${y + 30} ${x + 36} ${y - 4} ${x + 24} ${y - 34}Z`, C.s);
  o += L(`M${x - 39} ${y - 3}C${x - 39} ${y - 27} ${x - 23} ${y - 45} ${x - 2} ${y - 46}`, C.li, 4) + E(x, y - 4, 27, 29, C.d, 3) + E(x, y - 4, 23, 25.5, '#2f6a72', 2) + E(x, y - 1, 20.5, 21.5, '#4fc4bc', 0) + E(x, y + 3, 16, 16.5, '#8fe3d6', 0);
  for (const s of [-1, 1]) for (const [r, w] of [[5, 2.6], [11, 2.2], [17, 1.8]]) o += L(`M${x + s * r * .55} ${y - 2 - r * .8}Q${x + s * r * 1.25} ${y - 2} ${x + s * r * .55} ${y - 2 + r * .8}`, '#eafff6', w, { opacity: s < 0 ? .95 : .6 });
  o += Ci(x, y - 2, 2.6, '#eafff6');
  o += L(`M${x - 33} ${y - 2}C${x - 33} ${y - 22} ${x - 19} ${y - 38} ${x} ${y - 39}C${x + 6} ${y - 39} ${x + 11} ${y - 37} ${x + 15} ${y - 35}`, C.gold, 3.4) + L(`M${x - 33} ${y - 2}C${x - 33} ${y + 20} ${x - 19} ${y + 33} ${x} ${y + 34}C${x + 14} ${y + 34} ${x + 26} ${y + 25} ${x + 31} ${y + 12}`, C.gold, 3.4);
  o += zeichen(x - 38, y - 17, .75, C.rost, 1) + zeichen(x + 37, y + 16, .75, C.rost, -1) + riss(x + 30, y - 36, 22) + riss(x + 36, y + 2, 14);
  return o + P(`M${x + 52} ${y + 50}l4 -10l11 2l-2 10Z`, C.m, 2.2);
}
// Quelle wie auf der Weltkarte
export function quelle() {
  let o = E(456, 572, 62, 14, '#7a4472', 0, { opacity: .3 }) + E(450, 549, 44, 33, C.s, 3.2) + E(450, 544, 44, 31, C.li, 3) + E(450, 545, 35, 23, '#3f7a7c', 2.6) + E(450, 548, 32, 19, '#4fbdb4', 0) + E(450, 551, 26, 13, '#64dcd0', 0) + E(445, 553, 13, 5, '#eafff4', 0);
  for (let a = 20; a < 360; a += 40) o += L(`M${f(450 + Math.cos(a / 57.3) * 36)} ${f(544 + Math.sin(a / 57.3) * 24)}L${f(450 + Math.cos(a / 57.3) * 43.5)} ${f(544 + Math.sin(a / 57.3) * 30.5)}`, '#8f8076', 1.8);
  for (const s of [-1, 1]) o += L(`M${450 + s * 28} 546C${450 + s * 30} 510 ${450 + s * 18} 496 450 500C${450 - s * 2} 512 450 526 450 546`, '#3fb8b0', 6, { opacity: .55 }) + L(`M${450 + s * 28} 546C${450 + s * 30} 510 ${450 + s * 18} 496 450 500`, '#eafff8', 2.2);
  o += halo(450, 498, 18, 18, '#a8f4e4', .2) + star(450, 498, 13, '#fff6a1') + Ci(437, 553, 2.6, '#fff') + Ci(465, 557, 2, '#fff');
  return o + Ci(450, 585, 11, C.gold, 2.4) + Ci(450, 585, 7.2, '#3f686c', 1.4) + zeichen(450, 585, .7, '#fff6a1');
}
