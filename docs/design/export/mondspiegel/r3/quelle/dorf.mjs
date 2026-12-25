// Mondspiegel: Nacht in Farbe, Quellenvolk bei Fackeln
import * as G from './volk/gemein.mjs';
import { distToPath as dp, pathData } from './weg.mjs';
let CL; const distToPath = (x, y) => dp((CL ??= pathData().cl), x, y);
const { S, C, INK, str, hauch, ln, ink, flat, nacht, wiese, blumen, bach, becken, steg, busch, haus, stand, krugreihe, leine, ofen, herd } = G;
const WIESE = ['#123248', '#24615c', '#58ad96'];
const WASSER = ['#8d86a8', '#17708c', '#35d0cc', '#c4fff0'];
export const gruen = () => str((s) => {
  // kuehle Nachtfarbe auf dem Boden
  flat(s, 'M-340 130H1240V680H-340Z', '#3b3a9a', .16);
  hauch(s, 120, 560, 330, 220, '#1f8f9a', .16, 8); hauch(s, 800, 250, 300, 190, '#6a48b0', .14, 8); hauch(s, 780, 600, 260, 140, '#b0407a', .1, 8);
  [[-70, 450, 112, 130], [-210, 600, 150, 90], [-230, 360, 130, 80], [970, 450, 114, 130], [1120, 600, 150, 90], [1130, 360, 130, 80], [150, 590, 70, 22]]
    .forEach(([x, y, rx, ry], i) => wiese(s, x, y, rx, ry, 40 + i * 3, WIESE, distToPath, .7));
  flat(s, 'M-340 -10H1240V70H-340Z', '#5a6488', .2);
});
export const BACH_L = [[32, 420], [16, 462], [30, 506], [8, 548], [4, 584]];
export const BACH_R = [[868, 424], [884, 466], [870, 510], [892, 552], [896, 586]];
export const FACKELN = [[60, 490], [122, 490], [142, 170], [200, 170], [418, 250], [482, 250], [700, 170], [762, 170], [780, 490], [842, 490], [590, 568], [304, 566], [722, 486], [-96, 560], [996, 560], [-34, 440], [934, 440]];
export const dorf = () => {
  const bauten = str((s) => {
    bach(s, BACH_L, 14, WASSER); bach(s, BACH_R, 14, WASSER); becken(s, 4, 602, 32, 16, WASSER); becken(s, 896, 602, 32, 16, WASSER); steg(s, 22, 500); steg(s, 878, 500);
    haus(s, -34, 394, 50, 40, { segelCol: C.wine }); haus(s, -178, 420, 58, 46, { segelCol: '#23899a', tuer: C.wine }); haus(s, -236, 556, 50, 38, { segelCol: C.saff });
    haus(s, 934, 394, 50, 40, { segelCol: '#23899a', tuer: C.wine }); haus(s, 1078, 420, 58, 46, { segelCol: C.wine }); haus(s, 1140, 556, 50, 38, { segelCol: C.saff });
    stand(s, -38, 490, C.wine, 'krug'); stand(s, 938, 490, '#23899a', 'obst'); krugreihe(s, -74, 560, 4); krugreihe(s, 940, 564, 3); ofen(s, -150, 500); leine(s, 1018, 1070, 494); leine(s, -140, -88, 608); herd(s, -44, 620); herd(s, 946, 620);
  });
  const extra = str((s) => {
    // erleuchtete Fenster, Lichthoefe
    for (const [x, y, w, h] of [[-34, 394, 50, 40], [-178, 420, 58, 46], [-236, 556, 50, 38], [934, 394, 50, 40], [1078, 420, 58, 46], [1140, 556, 50, 38]]) { const fx = x + w / 2 - 13, fy = y - h * .58; hauch(s, fx + 4, fy + 5, 20, 16, C.sun, .55, 5); s.path(`M${fx} ${fy}h8v9h-8Z`, '#ffd86a', { stroke: INK, sw: 1.6 }); }
    // Laternenschnuere
    for (const [x0, x1, y] of [[-150, -20, 334], [920, 1050, 334]]) { ln(s, `M${x0} ${y}V${y + 60}M${x1} ${y}V${y + 60}`, INK, 4); ln(s, `M${x0} ${y}Q${(x0 + x1) / 2} ${y + 20} ${x1} ${y}`, '#c7ad88', 1.8); }
    for (const [x, y] of FACKELN) hauch(s, x, y - 14, 36, 25, '#ff9a3c', .34, 7);
    for (const [x, y, n, c] of [[150, 590, 6, C.pink], [-96, 440, 7, C.saff], [-60, 634, 8, '#7fe8ff'], [960, 636, 8, '#7fe8ff']]) blumen(s, x, y, n, c, x + 900, distToPath);
    [[-112, 366, .9, C.pink], [30, 372, .6, C.wine], [996, 366, .9, C.pink], [870, 374, .6, C.wine], [-260, 470, 1, C.viol], [1180, 470, 1, C.viol]].forEach(([x, y, k, c], i) => busch(s, x, y, k, c, 60 + i));
  });
  return nacht(bauten, [.7, .7, .9]) + extra;
};
export const FIG = {};
const tag = ['steht-wein', 'steht-terra', 'steht-tuerkis', 'sitzt-wein', 'sitzt-terra', 'sitzt-tuerkis', 'jubelt-wein', 'jubelt-terra', 'traegerin', 'traeger', 'pilger', 'hirte', 'deuterin', 'kind', 'toepfer', 'weberin', 'ziege', 'ziege-frisst', 'katze', 'katze-schwanz', 'vogel', 'vogel-flug', 'wimpel-wein', 'wimpel-terra', 'tuch-wein', 'tuch-tuerkis', 'tuch-saffran', 'fisch', 'boot'];
for (const n of tag) FIG['n-' + n] = nacht(G.F[n], [.74, .74, .92]);
for (const c of ['wein', 'terra', 'tuerkis']) FIG['n-fackel-' + c] = FIG['n-steht-' + c] + str((s) => { ln(s, 'M8 -2L12 -23', INK, 4); ln(s, 'M8 -2L12 -23', '#8a5a34', 1.8); });
for (const n of ['herdfeuer', 'rauch-warm', 'laterne', 'wasserstrich', 'wasserfunkel', 'seerosenring']) FIG[n] = G.F[n];
FIG.himmelslampe = str((s) => { s.circ(0, 0, 11, '#ffb050', { op: .3 }); s.path('M-5 -6Q0 -9 5 -6L4 5H-4Z', '#ff9a3c', { stroke: INK, sw: 1.3 }); s.ell(0, 1, 2.2, 3.6, '#fff0b0'); });
FIG.gluehwurm = str((s) => { s.circ(0, 0, 6, '#d8ff8a', { op: .28 }); s.circ(0, 0, 2.2, '#f4ffc0'); });
const L = G.liste(11); export const A = L.A;
FACKELN.filter((_, i) => ![1, 3, 5, 7, 9].includes(i)).forEach(([x, y], i) => {
  const c = ['wein', 'terra', 'tuerkis'][i % 3], rechts = x > 450;
  L.mensch('n-fackel-' + c, x, y, { sx: i % 2 ? -1 : 1 });
  L.add('herdfeuer', x + (i % 2 ? -12 : 12), y - 22, 'flackern', { p: .7, ph: i, s: .6 });
});
L.mensch('n-deuterin', 690, 488, { p: 4.2 }); L.mensch('n-sitzt-wein', 334, 488); L.mensch('n-kind', 560, 568, { amp: .09 }); L.mensch('n-toepfer', 340, 567);
L.rauch(690, 432); L.rauch(-150, 472, { h: 56 }); L.rauch(-44, 610); L.rauch(946, 610);
L.add('herdfeuer', -44, 620, 'flackern', { p: .7, ph: 1, s: .8 }); L.add('herdfeuer', 946, 620, 'flackern', { p: .7, ph: 2, s: .8 });
[[-128, 352], [-96, 360], [-62, 361], [942, 352], [974, 361], [1008, 358]].forEach(([x, y], i) => L.add('laterne', x, y, 'wiegen', { p: 3.6 + (i % 3) * .4, ph: i, amp: 7 }));
[['n-tuch-wein', 1030], ['n-tuch-saffran', 1045], ['n-tuch-tuerkis', 1058], ['n-tuch-tuerkis', -128], ['n-tuch-wein', -112], ['n-tuch-saffran', -98]].forEach(([n, x], i) => L.add(n, x, i < 3 ? 497 : 611, 'wiegen', { p: 3, ph: i, amp: 8 }));
L.mensch('n-weberin', -130, 560, { amp: .03 }); L.mensch('n-steht-terra', 1010, 450); L.mensch('n-steht-wein', -10, 496); L.mensch('n-steht-tuerkis', 906, 496);
L.add('n-ziege', -8, 436, 'nicken', { p: 6, ph: 1, amp: -6 }); L.add('n-ziege-frisst', 906, 436, 'nicken', { p: 5, ph: 0, amp: 8 }); L.add('n-katze', 1010, 620, 'atmen', { p: 3, ph: 2, amp: .06 });
[0, .5].forEach((p, i) => L.add(i === 1 ? 'n-pilger' : 'n-traegerin', 0, 0, 'gehen', { pts: [[-160, 648], [120, 654], [420, 650], [700, 656], [1060, 646]], v: 12, ph: p }));
// zwei Himmelslaternen, weit am Rand
[[-90, 320, 0], [990, 300, .5]].forEach(([x, y, ph]) => L.add('himmelslampe', x, y, 'steigen', { p: 16, ph, h: 130, drift: 26, al: 1, s: 1.3, luft: true }));
L.fluss(BACH_L, 5); L.fluss(BACH_R, 5);
[[4, 600], [896, 600], [24, 470], [878, 476]].forEach(([x, y]) => L.add('wasserfunkel', x, y, 'glitzern', { p: 2.4, ph: L.ph(), s: .8 }));
L.add('seerosenring', 4, 602, 'ring', { p: 3, ph: 0 }); L.add('seerosenring', 896, 602, 'ring', { p: 2.6, ph: .5 });
[[150, 570], [-70, 430], [960, 436], [-200, 500], [1100, 520]].forEach(([x, y], i) => L.add('gluehwurm', x, y, 'flattern', { p: 8 + (i % 4), ph: L.ph(), rx: 20, ry: 11, luft: true }));

G.rueckzug(A);
