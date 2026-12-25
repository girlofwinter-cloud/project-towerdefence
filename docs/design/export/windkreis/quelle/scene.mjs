import fs from 'fs';
import { C, S, tc, rng, f, rr, smooth, blob, poly, star } from './lib.mjs';
import { WEG, PATHSET, paintWeg, distToWeg } from './weg.mjs';
import * as O from './obj.mjs';
const { rune, pebbles, tuft, flower, menhir, stoneDisc, windTree, rock, cypress, tent, harp, schaf } = O;
const D = new URL('../', import.meta.url).pathname;

// ---------- Hindernisse ----------
const box = (c0, c1, r0, r1) => { const o = []; for (let c = c0; c <= c1; c++) for (let r = r0; r <= r1; r++) o.push([c, r]); return o; };
export const GRUPPEN = [
  ['Windstein (Wahrzeichen)', box(9, 10, 6, 8)], ['Freiraum hinter dem Windstein (bemooste Platten)', box(9, 10, 5, 5)], ['Opfertreppe vor dem Windstein', box(9, 10, 9, 9)],
  ['Lochstein (Windstein-Kreis NW)', box(4, 5, 2, 3)], ['Windbogen (Kreis N)', box(9, 10, 2, 3)], ['Wirbelstein (Kreis NO)', box(14, 15, 2, 3)],
  ['Pilzfels (Kreis SO)', box(14, 15, 11, 12)], ['Schwebesteine (Kreis S)', box(9, 10, 11, 12)], ['Flossenstein (Kreis SW)', box(4, 5, 11, 12)],
  ['Windeiche am Eingang', box(0, 2, 5, 6)], ['Krater der schwebenden Wiese', box(0, 2, 8, 11)],
  ['Wolkenschaf-Pferch', box(0, 1, 0, 1)], ['Windorgel', box(17, 19, 8, 10)],
];
export const BLOCK = new Set(GRUPPEN.flatMap(([, t]) => t.map(String)));
for (const k of BLOCK) if (PATHSET.has(k)) throw new Error('Hindernis auf Weg ' + k);
export const FREI = 280 - PATHSET.size - BLOCK.size;
fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ gruppen: GRUPPEN.map(([name, kacheln]) => ({ name, kacheln })), gesperrt: BLOCK.size, wegkacheln: PATHSET.size, freieBauplaetze: FREI, weggelasseneBloeckeAusWegJson: 'die sechs namenlosen Blöcke sind durch die sechs Windsteine (2x2) ersetzt' }, null, 1));

function scene() {
  const s = new S(); const r = rng(1234);
  s.add(`<rect x="-340" y="-10" width="1580" height="680" fill="${C.g1}"/>`);
  for (let i = 0; i < 150; i++) { const x = rr(r, -340, 1240), y = rr(r, -10, 670); s.p(blob(x, y, rr(r, 30, 95), rr(r, 16, 48), 11, .24, r), [C.g2, C.g2, C.g3, C.gD][i % 4], 0, { op: rr(r, .28, .55) }); }
  for (const [x, y, rx, ry] of [[-120, 30, 330, 150], [150, 70, 260, 130], [620, 40, 200, 80], [-40, 220, 190, 90]]) for (const k of [1, .7, .42]) s.p(blob(x, y, rx * k, ry * k, 14, .1, r), C.gSun, 0, { op: .12 });
  for (let i = 0; i < 5; i++) { const x = -300 + i * 240; s.p(poly([[x, -10], [x + 70, -10], [x + 420, 670], [x + 300, 670]]), C.gSun, 0, { op: .06 }); }
  // Runenkreis im Boden, verbindet die sechs Windsteine
  const el = (rx, ry, cx = 450, cy = 366) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}Z`;
  s.l(el(230, 184), C.gDD, 22, { op: .5 }); s.l(el(230, 184), C.petL, 10, { op: .65 }); s.l(el(230, 184), C.petD, 1.8, { dash: '3 17', op: .9 });
  s.l(el(98, 76, 450, 384), C.gDD, 15, { op: .5 }); s.l(el(98, 76, 450, 384), C.petLL, 5, { op: .6 });
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283 + .13; rune(s, i, 450 + Math.cos(a) * 230, 366 + Math.sin(a) * 184, .42, C.petD, 2.2, .8); }
  // niedergedrücktes Gras in Wirbeln
  for (let i = 0; i < 52; i++) { const x = rr(r, -330, 1230), y = rr(r, 0, 660); if (distToWeg(x, y) < 30) continue; const w = rr(r, 16, 34); s.l(`M${f(x)} ${f(y)}q${f(w * .7)} ${f(-w * .34)} ${f(w * 1.4)} 0q${f(w * .28)} ${f(w * .2)} 0 ${f(w * .34)}q${f(-w * .28)} ${f(w * .04)} ${f(-w * .2)} ${f(-w * .14)}`, C.g3, 2.4, { op: .7 }); }
  for (let i = 0; i < 640; i++) { const x = rr(r, -336, 1236), y = rr(r, 4, 668); if (distToWeg(x, y) < 29) continue; const k = r();
    if (k < .66) tuft(s, x, y, rr(r, .6, 1.05), k < .34 ? C.leafD : C.gDD, k < .5 ? C.leafLL : C.g3);
    else if (k < .84) for (let j = 0; j < 3; j++) flower(s, x + rr(r, -8, 8), y + rr(r, -5, 5), [C.flower, C.flower2, C.flower3][(i + j) % 3], rr(r, .6, .9));
    else if (k < .93) s.p(blob(x, y, rr(r, 2.5, 6), rr(r, 2, 4), 7, .25, r), C.petL, 1.4);
    else s.p(`M${f(x)} ${f(y)}q5 -6 11 -2q-4 6 -11 2Z`, [C.leafLL, C.goldL, C.coralL][i % 3], 1.2); }

  // ---------- Außenrand links: Quelle mit Bach, Lager der Wettenden ----------
  const bank = (w, col, sw = 0, op = 1) => s.p(smooth([[-348, 540 - w], [-270, 520 - w], [-200, 510 - w * 1.1], [-140, 468 - w * 1.6], [-72, 464 - w * 1.7], [-28, 508 - w * .6], [-52, 548 + w], [-116, 558 + w], [-176, 546 + w], [-254, 568 + w], [-348, 592 + w]]), col, sw, { op });
  bank(12, C.gDD, 0, .7); bank(5, C.petL, 2.6); bank(-2, C.water, 2.4);
  s.p(blob(-98, 506, 42, 20, 12, .1, r), C.waterD); s.p(blob(-104, 501, 26, 11, 10, .14, r), C.mint, 0, { op: .7 });
  for (let i = 0; i < 16; i++) { const x = rr(r, -330, -68), y = x > -190 ? rr(r, 490, 530) : rr(r, 535, 565); s.l(`M${f(x)} ${f(y)}q7 -3 14 0t12 0`, C.waterL, 1.8, { op: .85 }); }
  for (const [x, y] of [[-142, 447], [-38, 466], [-28, 542], [-122, 564], [-210, 505], [-292, 592], [-72, 454]]) rock(s, x, y, rr(r, 18, 30), rr(r, 13, 22), Math.abs(x), x % 2 ? undefined : 2);
  s.p(blob(-96, 395, 82, 28, 14, .14, r), C.sandD, 0, { op: .65 }); s.p(blob(-94, 392, 62, 20, 12, .16, r), C.sand, 0, { op: .6 });
  tent(s, -126, 390, 50, C.coral, C.coralL); tent(s, -68, 404, 40, C.teal, C.mint);
  s.l('M-34 390l-12 8M-34 398l-12 -8', C.trunkD, 4); s.p('M-40 396q-8 -10 0 -20q1 8 6 10q3 6 -6 10Z', '#ffb02e', 1.8); s.p('M-40 394q-3 -5 0 -9q4 6 0 9Z', C.rune);
  harp(s, -48, 176, 86); harp(s, -215, 322, 70);
  // ---------- rechts: der Wetttisch (alle Würfel zeigen die Sechs: Anemor mogelt) ----------
  s.p(blob(912, 250, 62, 40, 14, .1, r), C.petL, 2.4); s.p(blob(912, 250, 44, 27, 12, .08, r), C.petM, 0, { op: .7 });
  s.sh(930, 270, 46, 11); s.p('M884 244L890 266L902 266L902 250ZM940 244L934 266L922 266L922 250Z', C.petD, 2.6);
  s.p('M870 240Q871 223 912 223Q953 223 954 240Q953 253 912 254Q871 253 870 240Z', C.pet, 3); s.p('M877 238Q881 226 912 226Q943 226 947 238Q931 247 912 247Q890 247 877 238Z', C.petM);
  const die = (x, y) => { s.p(`M${x} ${y - 20}l15 6v15l-15 7l-15 -7v-15Z`, C.cream, 2.4); s.p(`M${x} ${y - 7}l15 -7v15l-15 7Z`, C.sandD, 1.8); for (const a of [-5, 5]) for (const b of [-3, 0, 3]) s.c(x + a + b * .6 * 1, y - 14 + b - a * .0, 1.3, C.ink); };
  die(895, 236); die(928, 233);
  for (const [x, y] of [[866, 280], [876, 287], [950, 274], [958, 282], [946, 286]]) s.e(x, y, 5.5, 3.4, C.gold, 1.6);
  // Fußspur mit Flügelsandale: er war schon am Tisch
  for (const [x, y] of [[868, 312], [884, 328], [872, 346]]) { s.e(x, y, 4, 7, C.gDD, 0, { op: .9 }); s.l(`M${x + 5} ${y - 2}q6 -6 11 -5M${x + 5} ${y + 1}q6 -3 9 -2`, C.cloud, 1.8); }
  harp(s, 1090, 395, 72);
  tent(s, 1010, 505, 46, C.coral, C.coralL);
  const drum = (x, y, k) => { s.sh(x + 8, y + 14 * k, 34 * k, 8 * k); s.p(`M${x - 26 * k} ${y - 13 * k}L${x + 22 * k} ${y - 16 * k}Q${x + 34 * k} ${y - 2 * k} ${x + 24 * k} ${y + 13 * k}L${x - 24 * k} ${y + 15 * k}Z`, C.petL, 2.6); s.e(x - 25 * k, y + k, 9 * k, 14 * k, C.petLL, 2.4); s.e(x - 25 * k, y + k, 4 * k, 6 * k, C.petM, 1.4); s.l(`M${x - 10 * k} ${y - 9 * k}L${x + 22 * k} ${y - 11 * k}M${x - 10 * k} ${y + 8 * k}L${x + 24 * k} ${y + 6 * k}`, C.petM, 2.4); };
  drum(1090, 195, 1.1); drum(1132, 214, .8); drum(-270, 205, 1.2); drum(930, 600, 1);
  menhir(s, 1010, 330, 40, 92, 1, { lean: 5 }); menhir(s, 1048, 336, 22, 40, 3);
  menhir(s, -150, 250, 46, 104, 4, { lean: -4 }); menhir(s, -108, 256, 24, 44, 2);
  menhir(s, 1140, 560, 44, 98, 5, { lean: -3 }); menhir(s, -262, 462, 36, 80, 0, { lean: 4 });
  pebbles(s, -148, 256, 30, 6, 3); pebbles(s, 1020, 336, 28, 6, 4);

  // ---------- Weg ----------
  paintWeg(s);
  for (const [c, rw] of [[3, 7], [13, 7]]) { const [x, y] = tc(c, rw); s.c(x, y, 18, C.petL, 2.4); s.c(x, y, 14, C.petD, 1.4); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; s.c(x + Math.cos(a) * 16, y + Math.sin(a) * 16, 1.2, C.petD); } }

  // ---------- Bauten im Feld, hinten nach vorn ----------
  // Wolkenschaf-Pferch (0..1 x 0..1)
  s.p(blob(90, 96, 42, 32, 14, .07, r), C.leafL, 0, { op: .8 });
  const zaun = (pts) => { for (let i = 0; i < pts.length - 1; i++) { s.o2(`M${pts[i][0]} ${pts[i][1] - 8}L${pts[i + 1][0]} ${pts[i + 1][1] - 8}`, C.trunk, 2.6); } for (const [x, y] of pts) s.o2(`M${x} ${y}V${y - 13}`, C.sandD, 3.4); };
  zaun([[52, 112], [52, 84], [62, 66], [86, 58], [110, 60], [126, 74], [128, 104]]);
  schaf(s, 74, 88, .9, 1); schaf(s, 104, 104, 1, -1, true); schaf(s, 72, 120, .85, 1);
  zaun([[54, 126], [78, 128]]); zaun([[112, 128], [128, 122]]);
  // Kreis Nord
  O.windbogen(s, 450, 208); O.lochstein(s, 250, 208); O.wirbelstein(s, 650, 208);
  // Windeiche (0..2 x 5..6)
  s.p(blob(110, 299, 62, 30, 14, .1, r), C.gDD, 0, { op: .6 });
  pebbles(s, 132, 322, 34, 8, 8); rock(s, 158, 326, 30, 24, 21, 1);
  windTree(s, 80, 324, 1.04, 41, 1);
  for (const [x, y] of [[60, 326], [110, 327], [132, 310]]) tuft(s, x, y, 1.1);
  // Krater (0..2 x 8..11): die Wiese ist ausgerissen; das Stück schwebt darüber
  const kr = (rx, ry, dy, col, sw, j = .15) => s.p(blob(110, 474 + dy, rx, ry, 22, j, rng(77)), col, sw);
  kr(63, 58, 0, C.soilL, 3); kr(54, 49, 4, C.soil, 2); kr(44, 37, 11, '#47312f', 0); kr(30, 22, 19, '#2a1f22', 0);
  for (const [x, y, x2, y2] of [[50, 440, 28, 428], [170, 450, 188, 440], [60, 520, 42, 532], [160, 522, 178, 530], [112, 532, 118, 548]]) s.l(`M${x} ${y}L${(x + x2) / 2 + 4} ${(y + y2) / 2 - 3}L${x2} ${y2}`, C.ink, 2.4);
  for (const [x, y, w] of [[50, 462, 9], [170, 478, 8], [66, 524, 11], [150, 528, 10], [42, 500, 7]]) rock(s, x, y, w * 2, w * 1.4, x);
  s.e(112, 500, 42, 15, C.ink, 0, { op: .34 });
  for (const [x, y, x2, y2] of [[64, 512, 76, 424], [158, 516, 144, 426], [108, 526, 108, 446]]) { s.o2(`M${x} ${y}L${x2} ${y2}`, C.sandD, 1.8); s.o2(`M${x} ${y + 3}l-3 -13`, C.trunk, 4); }
  // Windorgel (17..19 x 8..10): Steinpfeifen auf einem Stufensockel
  stoneDisc(s, 790, 466, 59, 25, 91);
  s.p('M740 480Q736 452 752 448L828 448Q846 452 841 480Q790 494 740 480Z', C.pet, 3); s.e(790, 452, 48, 13, C.petL, 2.6);
  s.p('M746 481Q790 492 836 481', 'none', 0, { stroke: C.gold, sw: 3 });
  const pipe = (x, h, w, i) => { const b = 458, t = b - h; s.p(`M${x - w / 2} ${b}L${x - w / 2} ${t}L${x + w / 2} ${t}L${x + w / 2} ${b}Q${x} ${b + 6} ${x - w / 2} ${b}Z`, C.pet, 2.8); s.p(`M${x - w / 2 + 2} ${t + 3}h${f(w * .3)}V${b - 3}h${f(-w * .3)}Z`, C.petL); s.p(`M${x + w / 2 - 2} ${t + 3}h${f(-w * .22)}V${b - 2}h${f(w * .22)}Z`, C.petD); s.e(x, t, w / 2 + 2, 5.4, C.gold, 2.4); s.e(x, t, w / 2 - 2.6, 2.8, C.petD, 1.2); s.p(`M${x - 3.6} ${b - 22}q3.6 -8 7.2 0v7q-3.6 3 -7.2 0Z`, '#1f3a40', 1.6); s.l(`M${x - w / 2} ${b - 9}h${w}`, C.goldD, 2.6); };
  [[749, 38, 14], [765, 56, 15], [782, 76, 17], [801, 68, 17], [819, 50, 15], [834, 33, 13]].forEach(([x, h, w], i) => pipe(x, h, w, i));
  for (const [x, i] of [[763, 1], [800, 3], [832, 5]]) rune(s, i, x, 470, .5, C.rune, 2);
  menhir(s, 744, 486, 16, 24, 2, { lean: -2 }); pebbles(s, 836, 486, 12, 4, 92); tuft(s, 752, 490, 1.1); tuft(s, 846, 484, 1); flower(s, 814, 488, C.flower2); flower(s, 822, 485, C.flower3);
  // Platten hinter und Treppe vor dem Windstein
  for (const [x, y, w] of [[432, 268, 16], [466, 272, 14], [450, 260, 11], [424, 286, 10], [478, 284, 11]]) { s.p(blob(x, y, w, w * .55, 8, .14, r), C.petL, 2); s.p(blob(x - 3, y - 3, w * .4, w * .2, 7, .3, r), C.leafL); }
  for (const [y, w] of [[444, 34], [434, 30], [424, 26]]) { s.p(`M${450 - w} ${y}Q450 ${y + 8} ${450 + w} ${y}L${450 + w - 3} ${y + 8}Q450 ${y + 16} ${450 - w + 3} ${y + 8}Z`, C.petM, 2.4); s.p(`M${450 - w} ${y}Q450 ${y - 8} ${450 + w} ${y}Q450 ${y + 8} ${450 - w} ${y}Z`, C.petLL, 2.2); }
  for (const [x, i] of [[418, 0], [482, 2]]) { s.sh(x + 5, 446, 10, 3); s.p(`M${x - 8} 432Q${x - 7} 443 ${x} 443Q${x + 7} 443 ${x + 8} 432Z`, C.goldD, 2.2); s.e(x, 432, 8.5, 3, C.gold, 1.8); s.p(`M${x - 4} 430q-2 -8 4 -14q1 6 4 8q2 4 -3 7Z`, '#ffb02e', 1.6); }
  // Windstein
  windstein(s);
  // Kreis Süd
  O.schwebeSockel(s, 450, 568); O.flossenstein(s, 250, 568); O.pilzfels(s, 650, 568);

  // ---------- Rand: Wald und Vordergrund ----------
  const trees = [];
  const grove = (cx, cy, rx, ry, n, seed) => { const g = rng(seed); for (let i = 0; i < n; i++) trees.push([cx + rr(g, -rx, rx), cy + rr(g, -ry, ry), rr(g, 40, 72), rr(g, 3, 9), Math.floor(g() * 1e6), g()]); };
  grove(-290, 90, 50, 80, 9, 2); grove(-180, 60, 60, 46, 7, 3); grove(-300, 385, 36, 36, 4, 4); grove(-230, 650, 110, 22, 9, 5); grove(-70, 662, 50, 10, 3, 15);
  grove(1150, 80, 80, 70, 10, 6); grove(1180, 260, 50, 56, 5, 7); grove(1185, 440, 50, 50, 5, 8); grove(1010, 650, 110, 22, 8, 9); grove(1090, 36, 40, 16, 3, 10); grove(-60, 46, 44, 22, 3, 11);
  trees.sort((a, b) => a[1] - b[1]);
  for (const [x, y, h, lean, seed, k] of trees) if (k < .62) cypress(s, x, y, h, lean, seed); else windTree(s, x, y, h / 92, seed, 1);
  for (let x = -330; x < 1236; x += 23) { for (const [y, k] of [[44, .9], [636, 1.2], [664, 1.35]]) { const yy = y + rr(r, -6, 5), xx = x + rr(r, -9, 9); if (distToWeg(xx, yy) < 30) continue; tuft(s, xx, yy, k * rr(r, .8, 1.15), C.leafD, C.leafLL); if (r() < .3) flower(s, xx + 9, yy - 3, [C.flower, C.flower2, C.flower3][Math.floor(r() * 3)], .9); } }
  for (const [x, y] of [[190, 632], [320, 638], [590, 634], [740, 640], [180, 36], [330, 30], [560, 34], [770, 36]]) rock(s, x, y, rr(r, 16, 26), rr(r, 11, 18), x + y, x % 3 ? undefined : (x % 5));
  for (const [x, y, k] of [[390, 652, 2], [520, 648, 5], [810, 646, 1], [85, 646, 3], [250, 40, 0], [660, 30, 4]]) menhir(s, x, y, 15, 26, k, { lean: 2 });
  return s;
}

function windstein(s) {
  const x = 450, y = 402;
  s.p(`M${x - 8} ${y - 6}L${x + 86} ${y + 8}L${x + 128} ${y + 40}L${x + 92} ${y + 52}L${x + 24} ${y + 14}Z`, C.shade, 0, { op: .26 });
  s.e(x, y - 2, 56, 21, C.gDD, 0, { op: .65 });
  s.p(`M${x - 50} ${y - 10}Q${x - 52} ${y + 14} ${x} ${y + 16}Q${x + 52} ${y + 14} ${x + 50} ${y - 10}Z`, C.pet, 3);
  s.e(x, y - 10, 50, 16, C.petL, 3);
  s.p(`M${x - 40} ${y - 16}Q${x - 42} ${y + 2} ${x} ${y + 3}Q${x + 42} ${y + 2} ${x + 40} ${y - 16}Z`, C.petM, 2.4);
  s.e(x, y - 16, 40, 12, C.petLL, 2.4);
  for (let i = -3; i <= 3; i++) rune(s, i + 3, x + i * 13, y + 9 - Math.abs(i) * 1.6, .34, C.rune, 1.6, .9);
  s.p(`M${x - 34} ${y - 14}Q${x - 38} ${y - 50} ${x - 40} ${y - 94}L${x - 31} ${y - 132}Q${x - 24} ${y - 150} ${x - 4} ${y - 163}Q${x + 6} ${y - 168} ${x + 17} ${y - 156}L${x + 34} ${y - 130}Q${x + 42} ${y - 98} ${x + 37} ${y - 58}L${x + 35} ${y - 15}Q${x} ${y - 7} ${x - 34} ${y - 14}Z`, C.pet, 4);
  s.p(`M${x - 36} ${y - 92}L${x - 28} ${y - 130}Q${x - 21} ${y - 147} ${x - 3} ${y - 159}L${x + 10} ${y - 158}Q${x - 8} ${y - 142} ${x - 17} ${y - 119}Q${x - 23} ${y - 82} ${x - 21} ${y - 20}L${x - 30} ${y - 18}Q${x - 34} ${y - 56} ${x - 36} ${y - 92}Z`, C.petM);
  s.p(`M${x + 13} ${y - 155}L${x + 31} ${y - 128}Q${x + 37} ${y - 97} ${x + 34} ${y - 58}L${x + 32} ${y - 17}L${x + 17} ${y - 14}Q${x + 25} ${y - 74} ${x + 20} ${y - 119}Z`, C.petD);
  s.l(`M${x - 31} ${y - 128}L${x - 6} ${y - 141}L${x + 25} ${y - 131}`, C.gold, 4.4);
  s.l(`M${x - 36} ${y - 48}L${x - 8} ${y - 38}L${x + 35} ${y - 50}`, C.gold, 3.6);
  s.l(`M${x - 24} ${y - 143}l6 -5M${x + 31} ${y - 80}l-7 6l5 8M${x - 35} ${y - 66}l9 3`, C.petD, 2);
  s.e(x, y - 90, 32, 34, C.mint, 0, { op: .26 });
  const tri = 'M450 312C450 297 470 295 472 309C473 319 463 322 460 315M450 312C463 320 456 339 443 334C433 331 435 320 443 321M450 312C437 320 424 305 434 295C442 287 453 293 448 300';
  s.l(tri, C.petD, 10); s.l(tri, C.rune, 4.8); s.c(450, 312, 4.4, C.cream, 1.8);
  s.p(`M${x - 35} ${y - 13}L${x - 35} ${y - 38}Q${x - 25} ${y - 55} ${x - 14} ${y - 38}L${x - 14} ${y - 11}Z`, '#1f3a40', 2.8);
  s.p(`M${x - 31} ${y - 14}L${x - 31} ${y - 36}Q${x - 25} ${y - 47} ${x - 18} ${y - 36}L${x - 18} ${y - 13}Z`, C.mint, 0, { op: .85 });
  s.p(`M${x - 28} ${y - 15}L${x - 28} ${y - 32}Q${x - 25} ${y - 39} ${x - 21} ${y - 32}L${x - 21} ${y - 15}Z`, C.mintL);
  const r = rng(99);
  for (const [dx, dy, w] of [[30, -20, 12], [-4, -12, 16], [-45, -2, 9], [45, -4, 10]]) s.p(blob(x + dx, y + dy, w, 5, 9, .3, r), C.leafL, 1.8);
  pebbles(s, x + 36, y + 12, 14, 4, 51); pebbles(s, x - 34, y + 13, 10, 3, 52);
  tuft(s, x + 52, y + 2, 1); flower(s, x + 26, y - 1, C.flower2); flower(s, x - 40, y + 5, C.flower);
}

const s = scene();
export const SCENE = s.toString();
fs.writeFileSync(D + 'windkreis-scene.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${SCENE}\n</svg>\n`);
console.log('Weg', PATHSET.size, 'gesperrt', BLOCK.size, 'frei', FREI);
