// Echo: heller Mittag. Links lebt das Quellenvolk, rechts die verlassene Haelfte (gespiegelt, x' = 900 - x)
import * as G from './volk/gemein.mjs';
import { dist } from './weg.mjs';
const { S, C, INK, str, hauch, ln, flat, wiese, blumen, bach, becken, steg, busch, haus, ruine, ranke, stand, krugreihe, leine, ofen, herd } = G;
const SATT = ['#4f7a34', '#93b23c', '#d6e066'], WILD = ['#4c6a48', '#85a068', '#c0cc90'];
const WASSER = ['#e6d3ae', '#1d7486', '#2fb6c0', '#a8eee0'], TROCKEN = ['#cbbfa6', '#6d7a70', '#7f9a8a', '#b9cbb4'];
const dw = (x, y) => dist(x, y);
export const gruen = () => str((s) => {
  flat(s, 'M-340 -10H1240V66H-340Z', '#e6e0d4', .34); hauch(s, 140, 420, 280, 220, '#ffd070', .12, 8); hauch(s, 760, 420, 280, 220, '#7f8fd0', .16, 8);
  [[-70, 440, 108, 130], [-220, 580, 150, 100], [-230, 330, 130, 80], [120, 590, 70, 20]].forEach(([x, y, rx, ry], i) => {
    wiese(s, x, y, rx, ry, 70 + i * 3, SATT, dw, .72); wiese(s, 900 - x, y, rx, ry, 70 + i * 3, WILD, dw, .72);
  });
});
export const BACH_L = [[30, 372], [14, 420], [28, 466], [8, 512], [16, 556]];
export const BACH_R = BACH_L.map(([x, y]) => [900 - x, y]);
export const dorf = () => str((s) => {
  bach(s, BACH_L, 13, WASSER); bach(s, BACH_R, 9, TROCKEN); becken(s, 6, 574, 32, 17, WASSER); becken(s, 894, 574, 32, 17, TROCKEN); steg(s, 20, 446); steg(s, 880, 446);
  haus(s, -34, 382, 50, 40, { segelCol: C.wine }); haus(s, -182, 410, 60, 46, { segelCol: '#23899a', tuer: C.wine }); haus(s, -224, 540, 52, 40, { segelCol: C.saff });
  ruine(s, 934, 382, 50, 40, 3); ruine(s, 1082, 410, 60, 46, 5); ruine(s, 1124, 540, 52, 40, 7);
  stand(s, -38, 490, C.terra, 'obst'); krugreihe(s, -62, 540, 3); ofen(s, -140, 620); herd(s, -58, 620); krugreihe(s, -250, 620, 4); leine(s, -218, -164, 468);
  // rechte Haelfte: eingestuerzter Stand, Scherben, Ranken
  ln(s, 'M918 492L914 458M962 492L974 466', INK, 4.6); ln(s, 'M918 492L914 458M962 492L974 466', '#a4672f', 2);
  s.path('M912 462L958 470L952 486L934 478L918 484Z', '#a78a86', { stroke: INK, sw: 2 });
  for (const [x, y, k] of [[928, 530, 1], [960, 540, .8], [1050, 618, 1], [944, 622, .7]]) s.path(`M${x - 9 * k} ${y}Q${x - 11 * k} ${y - 9 * k} ${x - 2 * k} ${y - 11 * k}L${x + k} ${y - 5 * k}L${x + 8 * k} ${y - 8 * k}Q${x + 11 * k} ${y - 2 * k} ${x + 6 * k} ${y}Z`, '#c98a62', { stroke: INK, sw: 1.8 });
  [[1020, 470, 34], [1158, 390, 40], [884, 556, 26], [1096, 366, 30]].forEach(([x, y, l], i) => ranke(s, x, y, l, 90 + i));
  [[-118, 352, .9, C.pink], [-262, 470, 1, C.wine], [-90, 620, .8, C.pink], [34, 640, .7, C.wine]].forEach(([x, y, k, c], i) => { busch(s, x, y, k, c, 110 + i); busch(s, 900 - x, y, k * 1.15, '#d8e0b0', 110 + i); });
  [[-90, 440, 8, C.red], [-200, 350, 8, C.saff], [120, 590, 6, C.red], [-180, 600, 8, C.viol]].forEach(([x, y, n, c], i) => { blumen(s, x, y, n, c, 120 + i, dw); blumen(s, 900 - x, y, Math.ceil(n * .6), C.white, 140 + i, dw); });
});
export const FIG = G.F;
const L = G.liste(23); export const A = L.A;
const { add, mensch, aufflug, rauch } = L;
// links: Menschen auf den Hindernissen; rechts gespiegelt: Tiere und Voegel
mensch('deuterin', 345, 208, { p: 4.2 });                 // Steinbank am Eingang
mensch('steht-tuerkis', 222, 248); mensch('kind', 280, 248, { amp: .09, p: 1.8 });   // Schallgefaess
mensch('weberin', 252, 406, { amp: .03 }); mensch('pilger', 322, 405);      // Buehnenrest
mensch('toepfer', 220, 527); add('herdfeuer', 268, 528, 'flackern', { p: .7, ph: 0, s: .8 }); rauch(268, 510);
mensch('traeger', 232, 408);                                // Saeulentrommeln
add('katze', 668, 250, 'atmen', { p: 3.4, ph: 1, amp: .06 }); add('katze-schwanz', 676, 249, 'wiegen', { p: 3, ph: 0, amp: 16 });
add('ziege', 632, 406, 'nicken', { p: 6, ph: 2, amp: -6 }); add('ziege-frisst', 580, 408, 'nicken', { p: 5, ph: 0, amp: 8 });
add('ziege-frisst', 674, 528, 'nicken', { p: 4.5, ph: 1, amp: 8 }); add('zicklein', 634, 528, 'huepfen', { p: 2.6, ph: 0, amp: 6 });
aufflug(555, 208, 11, .05); aufflug(664, 406, 9, .4); aufflug(960, 331, 13, .7); aufflug(1070, 362, 10, .2);
// Doerfer im Rand
mensch('steht-wein', -66, 494); mensch('steht-terra', -6, 496); mensch('sitzt-tuerkis', -30, 622); mensch('steht-tuerkis', -204, 424); mensch('hirte', -4, 410); add('ziege', -6, 446, 'nicken', { p: 6, ph: 1, amp: -6 });
rauch(-140, 590, { h: 56 }); rauch(-58, 608);
add('herdfeuer', -58, 620, 'flackern', { p: .7, ph: 2, s: .8 });
[['tuch-wein', -206], ['tuch-saffran', -192], ['tuch-tuerkis', -178]].forEach(([n, x], i) => add(n, x, 471, 'wiegen', { p: 3, ph: i, amp: 8 }));
add('katze', 938, 490, 'atmen', { p: 3, ph: 2, amp: .06 }); add('ziege', 1100, 470, 'nicken', { p: 7, ph: 3, amp: -6 }); add('ziege-frisst', 912, 410, 'nicken', { p: 5.5, ph: 1, amp: 8 });
[0, .5].forEach((p, i) => add(i === 1 ? 'pilger' : 'traegerin', 0, 0, 'gehen', { pts: [[-200, 650], [40, 656], [240, 648], [410, 652]], v: 11, ph: p }));
L.fluss(BACH_L, 4);
add('boot', -210, 80, 'treiben', { p: 26, ph: 1, amp: 26, s: .7 });
[[-150, 30], [1050, 34]].forEach(([x, y], i) => add('moewe', x, y, 'kreisen', { p: 14 + i * 2, ph: L.ph(), rx: 44, ry: 7, luft: true }));
[[6, 572], [26, 468]].forEach(([x, y]) => add('wasserfunkel', x, y, 'glitzern', { p: 2.4, ph: L.ph(), s: .8 }));
add('seerosenring', 6, 574, 'ring', { p: 3, ph: 0 }); add('fisch', 2, 574, 'kreisen', { p: 9, ph: 0, rx: 20, ry: 6, dreh: true, s: .8 });
[[-60, 430, 'gelb'], [-190, 520, 'pink'], [130, 580, 'blau']].forEach(([x, y, c], i) => add('falter-' + c, x, y, 'flattern', { p: 7 + (i % 4), ph: L.ph(), rx: 22, ry: 11, s: .85 }));
for (let i = 0; i < 3; i++) add('bluetenblatt', 560 + i * 40, 160 + i * 30, 'wehtfort', { p: 14, ph: i / 8, dx: 170, dy: 70, s: .9 });

G.rueckzug(A);
