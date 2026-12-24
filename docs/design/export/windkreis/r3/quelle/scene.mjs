import fs from 'fs';
import { C, S, T, tc, rng, rr, f, smooth, blob, poly, taper, num, hauch, schwade } from './lib.mjs';
import { paintWeg, PATHSET, distToWeg } from './weg.mjs';
import * as O from './obj.mjs';
import { stimmung } from './licht.mjs';
import { STEINE, geomOf, geom, stein } from './stones.mjs';

export const SCHEIBE = { x: 450, y: 376, rx: 232, ry: 180 };
// Gesperrte Kacheln, je Gruppe
export const GRUPPEN = {
  'Windstein (schwebender Stein)': [[9, 5], [10, 5], [9, 6], [10, 6], [9, 7], [10, 7], [9, 8], [10, 8], [9, 9], [10, 9]],
  'Kreisstein hinten links': [[6, 2], [6, 3]], 'Kreisstein hinten rechts': [[13, 2], [13, 3]],
  'Kreisstein Mitte links': [[4, 5], [4, 6], [4, 7]], 'Kreisstein Mitte rechts': [[15, 5], [15, 6]],
  'Kreisstein vorn links': [[6, 11], [6, 12]], 'Kreisstein vorn rechts': [[13, 11], [13, 12]],
  'Saeulen am Eingang': [[0, 5], [1, 5], [0, 6], [1, 6]],
  'Buschgruppe am Eingang': [[2, 5], [2, 6], [4, 8], [5, 8]],
  'Zypressenhain am Eingang': [[0, 8], [1, 8], [2, 8], [0, 9], [1, 9], [2, 9]],
  'Umgestuerzter Steinriese': [[0, 12], [1, 12], [2, 12], [0, 13], [1, 13], [2, 13]],
  'Haine oben links': [[0, 0], [1, 0], [0, 1], [1, 1]],
  'Berghang oben rechts': [[17, 0], [18, 0], [19, 0], [18, 1], [19, 1], [18, 2], [19, 2], [19, 3]],
  'Zypressen rechts Mitte': [[18, 5], [19, 5], [18, 6], [19, 6]],
  'Reisezelte': [[17, 9], [18, 9]],
  'Zypressenhain rechts unten': [[18, 11], [19, 11], [17, 12], [18, 12], [19, 12]],
};
export const BLOCK = new Set(Object.values(GRUPPEN).flat().map((t) => t.join(',')));
export const FREI = 280 - PATHSET.size - BLOCK.size;

const R = rng(77);
const s = new S();
const flat = (d, col, op = 1) => s.p(d, col, 0, { op });
// ---------- 1 Grund: Hang in Graugruen, warmes Morgenlicht von links oben ----------
flat('M-340 -10H1240V670H-340Z', C.g);
const weich = (x, y, rx, ry, col, op, seed, n = 3) => { const q = rng(seed); for (let i = 0; i < n; i++) flat(blob(x, y, rx * (1 - i * .16), ry * (1 - i * .16), 11, .1, q), col, op); };
weich(-60, 120, 520, 330, C.meadow, .2, 3, 5);
weich(-200, 420, 330, 260, C.meadow, .22, 4, 4);
weich(60, 40, 360, 220, C.meadowL, .16, 5, 4);
weich(-120, -40, 420, 250, C.warm, .14, 6, 5);
weich(640, 120, 280, 130, C.warm, .06, 12, 4);
// Morgensonne: breite, weich auslaufende Bahnen von links oben
if (0) for (const [pts, w, op] of [[[[-330, 10], [-100, 130], [180, 250], [420, 330]], 46, .07], [[[-200, -10], [60, 70], [330, 130], [640, 190]], 30, .07], [[[-330, 160], [-150, 280], [60, 380], [280, 470]], 38, .06]]) for (const k of [1, .66, .36]) flat(taper(pts, w * k, w * k, 1), C.warm, op);
weich(1020, 560, 460, 300, C.gDD, .15, 8, 4);
weich(900, 420, 330, 270, C.kuehl, .06, 9, 4);
weich(300, 640, 300, 90, C.gL, .3, 10);
weich(700, 90, 260, 110, C.gL, .28, 11);
// Gelaendekaemme: lange Linien mit Schattenseite, spitz auslaufend
const kamm = (pts, tief = 34, op = .26) => { flat(taper(pts, 0, tief * 1.5, .9), C.gDD, op * .45); flat(taper(pts, 0, tief * .8, .9), C.gDD, op * .6); flat(taper(pts, 0, tief * .3, .9), C.gDD, op); flat(taper(pts.map(([x, y]) => [x, y - 1]), 6, 1, .9), C.gLL, .3); s.l(smooth(pts.slice(1, -1), false), C.gDD, 1.4, { op: .32 }); };
kamm([[-340, 250], [-250, 200], [-160, 206], [-70, 160], [30, 128], [120, 96], [190, 40]], 40);
kamm([[-340, 530], [-240, 470], [-150, 488], [-50, 448], [60, 456], [130, 420], [170, 380]], 36);
kamm([[-90, 300], [-20, 270], [60, 284], [130, 250], [200, 252], [250, 226]], 22, .2);
kamm([[30, 660], [140, 596], [260, 632], [380, 600], [480, 640], [580, 612], [640, 650]], 24, .22);
kamm([[650, 586], [730, 540], [790, 550], [870, 500], [960, 508], [1060, 450], [1240, 440]], 46, .3);
kamm([[690, 420], [760, 396], [830, 410], [900, 372], [990, 380], [1120, 330]], 30, .22);
kamm([[150, 60], [260, 34], [360, 58], [470, 36], [580, 60], [660, 30]], 18, .2);
// ---------- 2 Berg hinten rechts (wie auf der Weltkarte), Huegel links ----------
const berg = (body, seite, grat) => { s.p(body, C.berg, 3); flat(seite, C.bergD, .9); s.l(grat, C.bergL, 6, { op: .8 }); };
flat('M835 20C880 70 930 92 990 130C1070 176 1160 180 1240 210V330C1100 330 960 300 870 222C830 190 800 110 835 20Z', C.gDD, .2);
s.p('M880 70C910 30 944 -2 976 -10H1068C1104 30 1150 78 1240 110V170C1100 160 960 130 880 70Z', C.bergL, 2.6);
s.p('M722 78C748 66 770 50 788 30C802 12 816 4 834 4C852 4 866 18 880 40C904 76 940 90 968 112C1010 148 1066 168 1120 174C1170 180 1210 196 1240 204V262C1180 252 1100 262 1030 246C960 232 896 210 850 178C814 150 788 116 766 100C752 90 736 88 722 78Z', C.berg, 3);
flat('M834 4C852 4 866 18 880 40C904 76 940 90 968 112C1010 148 1066 168 1120 174C1170 180 1210 196 1240 204V258C1170 246 1100 254 1032 240C970 228 920 210 886 190C900 164 878 140 862 116C848 96 874 76 854 52C842 36 846 16 834 4Z', C.bergD);
s.l('M834 4C846 16 842 36 854 52C874 76 848 96 862 116C878 140 900 164 886 190', C.ink, 2);
flat('M762 66C778 56 794 34 808 16C816 8 824 6 832 8C820 26 802 54 778 74Z', C.bergL, .9);
s.l('M790 82Q812 108 842 122M920 120Q940 150 976 166M1040 184Q1080 206 1130 208M812 60Q820 76 836 84', C.bergD, 3);
// Huegel am linken Rand
s.p('M-340 40C-290 4 -250 -10 -226 -10H-60C-20 2 8 30 40 42C58 49 74 50 90 52C60 66 20 60 -20 72C-70 88 -130 70 -180 92C-236 116 -292 96 -340 122Z', C.berg, 2.8);
flat('M-118 -10H-60C-20 2 8 30 40 42C58 49 74 50 90 52C58 62 30 56 0 58C-36 56 -58 34 -74 20C-88 8 -104 2 -118 -10Z', C.bergD, .8);
s.l('M-200 30Q-166 6 -128 2M-60 46Q-36 58 -6 56', C.bergL, 4);
// Grasflecken in Gruppen (nicht gleichmaessig)
for (const [cx, cy, n] of [[-250, 340, 7], [-60, 420, 5], [130, 90, 4], [120, 540, 4], [250, 640, 5], [640, 645, 4], [780, 300, 4], [770, 620, 5], [1000, 360, 6], [1100, 560, 7], [520, 40, 3], [80, 200, 4], [-290, 590, 6], [800, 200, 3], [670, 170, 2], [240, 450, 3], [640, 270, 2]]) {
  for (let i = 0; i < n; i++) { const x = cx + rr(R, -34, 34), y = cy + rr(R, -18, 18); if (distToWeg(x, y) > 30) O.tuft(s, x, y, R() < .7 ? C.gDD : C.cyp, rr(R, .7, 1.05)); }
  for (let i = 0; i < 3; i++) { const x = cx + rr(R, -44, 44), y = cy + rr(R, -24, 24); if (distToWeg(x, y) > 28) s.e(x, y, rr(R, 3, 6), rr(R, 1.6, 2.8), R() < .5 ? C.gD : C.gLL, 0, { op: .9 }); }
}
// ---------- 3 Die Steinscheibe mit tuerkisem Lichtrand (Weltkarte), flach im Hang ----------
{ const { x, y, rx, ry } = SCHEIBE;
  for (const [k, op] of [[1.19, .08], [1.14, .13], [1.095, .25]]) s.e(x, y + 6, rx * k, ry * k, C.mint, 0, { op });
  s.e(x, y + 6, rx + 14, ry + 12, C.mint, 0, { op: .55 });
  s.e(x, y + 9, rx, ry, C.petD, 3.4);                     // Kante (Dicke)
  s.e(x, y, rx, ry, C.teal, 3);
  s.e(x, y + 3, rx - 17, ry - 15, C.petD);
  s.e(x, y + 6, rx - 21, ry - 20, C.pet);
  // Steinfugen und Facetten
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832 + .1; s.l(`M${f(x + Math.cos(a) * (rx - 15))} ${f(y + Math.sin(a) * (ry - 13) + 2)}L${f(x + Math.cos(a) * (rx - 2))} ${f(y + Math.sin(a) * (ry - 2))}`, C.petDD, 1.8, { op: .6 }); }
  flat(`M${x - rx + 24} ${y}A${rx - 24} ${ry - 22} 0 0 1 ${x} ${y - ry + 24}C${x - 90} ${y - ry + 50} ${x - 180} ${y - 80} ${x - rx + 24} ${y}Z`, C.petL, .34);
  s.e(x, y + 6, rx * .62, ry * .6, null, 0, { stroke: C.petL, sw: 2, op: .65 });
  s.e(x, y + 6, rx * .62 - 7, ry * .6 - 6, null, 0, { stroke: C.petDD, sw: 1.6, op: .6 });
  // eingeritzte Runen am inneren Ring (Glyphen der Steine)
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.2832 + .26, px = x + Math.cos(a) * rx * .73, py = y + 6 + Math.sin(a) * ry * .72; if (distToWeg(px, py) < 30) continue; const g = [`M-5 -4L0 -7L6 -3L-2 3L5 6`, `M-5 2Q-2 -8 6 -3L2 0L6 5`, `M-5 -5L4 -5L-3 1L5 1L2 6`][i % 3]; s.l(num(g, (u, v) => [px + u, py + v]), C.petLL, 2, { op: .55 }); }
  hauch(s, x, y + 8, rx * .66, ry * .66, C.petDD, .5, 8);
  // tuerkiser Lichtbogen vorn und Stern in der Mitte
  s.l(`M${x - 118} ${y + 82}Q${x} ${y + 124} ${x + 118} ${y + 82}`, C.tuerk, 3.4);
  s.l(`M${x - 150} ${y - 74}Q${x - 90} ${y - 122} ${x - 30} ${y - 128}`, C.tuerk, 2.6, { op: .55 });
  for (const [a, b] of [[.95, 1.5], [3.5, 4.1], [4.9, 5.6]]) s.l(`M${f(x + Math.cos(a) * (rx + 8))} ${f(y + 6 + Math.sin(a) * (ry + 6))}A${rx + 8} ${ry + 6} 0 0 1 ${f(x + Math.cos(b) * (rx + 8))} ${f(y + 6 + Math.sin(b) * (ry + 6))}`, '#e2fff4', 3, { op: .85 });
}
// Alte Fliesen (flach, bebaubar): roter Faden des Akts
function mosaik(cx, cy, w, h, seed) { const q = rng(seed), g = 9.5, nx = Math.round(w / g), ny = Math.round(h / g), dreh = rr(q, -.14, .14), co = Math.cos(dreh), si = Math.sin(dreh);
  const P = (u, v) => [cx + u * co - v * si, cy + u * si + v * co];
  flat(blob(cx, cy, w * .6, h * .66, 13, .18, q), C.gDD, .26);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const u = (i - nx / 2 + (j % 2) * .3) * g, v = (j - ny / 2) * g, m = Math.hypot((u + g / 2) / (w / 2), (v + g / 2) / (h / 2));
    if (m > .92 + q() * .34 || q() < .06) continue;
    const col = m < .34 ? C.gold : m < .6 ? (((i + j) % 2) ? C.petL : C.pet) : (q() < .2 ? C.crD : C.cr);
    const J = () => rr(q, .3, 1.7);
    s.p(poly([P(u + J(), v + J()), P(u + g - J(), v + J()), P(u + g - J(), v + g - J()), P(u + J(), v + g - J())]), col, 0, { op: .66 }); }
  s.l(`M${f(cx - w * .3)} ${f(cy - h * .3)}l${f(w * .14)} ${f(h * .2)}l${f(-w * .04)} ${f(h * .2)}`, C.gDD, 2, { op: .7 });
}
mosaik(108, 196, 74, 52, 5); mosaik(652, 516, 58, 40, 8); mosaik(378, 610, 56, 30, 21); mosaik(-150, 300, 90, 56, 31);
// Nebel am Boden, unter dem Weg
export const fahne = (s, x, y, len, hoch, op = .3, col = C.nebel) => schwade(s, [[x - len / 2, y + 4], [x - len * .18, y - hoch * .5], [x + len * .16, y + hoch * .3], [x + len / 2, y - 2]], hoch * 2.6, col, op * .5, Math.round(x + y * 7 + 2000), .4);
fahne(s, -150, 236, 360, 24, .55); fahne(s, 90, 468, 260, 17, .42); fahne(s, 790, 254, 250, 18, .5); fahne(s, 230, 66, 300, 14, .4); fahne(s, 930, 470, 420, 24, .5);
// ---------- 4 lange Morgenschatten der Steine auf Scheibe und Hang ----------
for (const st of STEINE) { const g = geomOf(st), w = g.w; O.schatten(s, st.x, st.y + 3, w * 1.05, g.h * (st.id === 'gross' ? .95 : .8), st.id === 'gross' ? .3 : .24); }
// ---------- 5 Weg ----------
paintWeg(s);
// Ziel: alte Schwellenplatte, in der der Prozessionsweg endet
s.p(blob(385, 351, 25, 21, 10, .06, rng(3)), C.p0, 0, { op: .5 }); s.p(blob(384, 348, 23, 19, 10, .07, rng(4)), C.pet, 2.6); s.e(383, 347, 14, 11, null, 0, { stroke: C.petLL, sw: 2 }); s.p('M383 337Q385 345 394 347Q385 349 383 357Q381 349 372 347Q381 345 383 337Z', C.rune, 1.4, { stroke: C.petDD });
// grosser Bodenschatten, Lichtkreis und Stern unter dem grossen Stein
hauch(s, 450, 444, 104, 34, '#10202c', .8, 8);
s.e(450, 444, 64, 20, C.tuerk, 0, { op: .2 }); s.e(450, 444, 46, 14, C.mint, 0, { op: .26 }); s.e(450, 444, 28, 9, C.rune, 0, { op: .34 });
s.p('M450 428Q453 440 482 444Q453 448 450 462Q447 448 418 444Q447 440 450 428Z', C.rune, 1.6, { stroke: C.petDD });
for (const st of STEINE.slice(1)) { s.e(st.x, st.y + 2, geomOf(st).w * .7, 8, C.petDD, 0, { op: .42 }); s.e(st.x, st.y + 2, geomOf(st).w * .5, 5, C.tuerk, 0, { op: .24 }); }
for (const [x, y, w, len] of [[310, 100, 70, 90], [590, 100, 80, 100], [196, 200, 40, 110], [716, 230, 44, 80], [196, 500, 50, 110], [430, 590, 90, 110], [640, 590, 60, 90], [150, 350, 36, 90]]) O.schatten(s, x - 16, y - 8, w, len, .13);
// Gras, das sich den Weg zurueckholt
{ const q = rng(41); for (let i = 0; i < 46; i++) { const c = 3 + Math.floor(q() * 14), waag = q() < .6; const x = waag ? tc(c, 0)[0] + rr(q, -18, 18) : [190, 710, 310, 590][i % 4] + (q() < .5 ? -19 : 19), y = waag ? [110, 590, 230, 470][i % 4] + (q() < .5 ? -16 : 19) : rr(q, 140, 560); if (distToWeg(x, y) > 15 && distToWeg(x, y) < 23) { s.p(blob(x, y, rr(q, 6, 11), rr(q, 3, 5), 8, .3, q), C.gD, 0, { op: .75 }); O.tuft(s, x, y + 2, C.cyp, .65); } } }
// kleine Steinchen unter den schwebenden Steinen
for (const st of STEINE) { const g = geomOf(st); for (const [dx, dy, k] of [[-.42, 4, .8], [.38, 7, .6], [.1, 10, .4]]) O.fels(s, st.x + g.w * dx, st.y + dy, k * (st.id === 'gross' ? 1 : .62)); }

// ---------- 6 Haine, Saeulen, Zelte: dichte Gruppen am Rand, rechts am dichtesten ----------
const baeume = [];
const Z = (x, y, k) => baeume.push(['z', x, y, k]), B = (x, y, k) => baeume.push(['b', x, y, k]);
// rechts (wie auf der Weltkarte): Band aus Zypressen und runden Bueschen
[[800, 90, .6], [884, 132, 1.05], [912, 118, 1.3], [948, 142, .9], [1020, 250, 1.1], [1052, 228, 1.45], [1086, 262, 1], [830, 118, .85]].forEach((a) => Z(...a));
[[790, 118, .8], [830, 164, .95], [862, 184, .7], [916, 176, 1], [1000, 286, 1.1]].forEach((a) => B(...a));
[[797, 288, 1], [833, 276, 1.3], [884, 320, .9], [920, 344, 1.15], [1130, 420, 1.2], [1168, 396, 1.45], [1204, 436, 1]].forEach((a) => Z(...a));
[[816, 320, .9], [864, 346, 1.15], [824, 362, .65], [950, 376, .9], [1110, 448, 1.1]].forEach((a) => B(...a));
[[803, 540, 1.1], [838, 566, 1.35], [874, 532, .9], [770, 606, .85], [930, 590, 1.2], [968, 626, 1.5], [1008, 596, 1.05], [1150, 660, 1.3]].forEach((a) => Z(...a));
[[790, 566, .8], [824, 608, 1.15], [885, 586, 1], [900, 630, 1.25], [756, 640, .9], [866, 648, .9], [1060, 640, 1.1]].forEach((a) => B(...a));
// Eingang unten: Hain
[[72, 454, .95], [104, 436, 1.2], [140, 462, .9], [-18, 470, 1.25], [-60, 452, .9]].forEach((a) => Z(...a));
[[66, 484, .9], [110, 488, 1.15], [150, 486, .75], [20, 490, .9], [-90, 486, .9]].forEach((a) => B(...a));
// Eingang: Buesche
B(150, 290, .72); B(152, 322, .62); B(232, 408, .8); B(268, 402, .68);
// oben links und linker Rand
[[72, 98, .9], [102, 80, .7], [-28, 140, 1.1], [-200, 150, 1.2], [-232, 176, .85], [-166, 180, .9]].forEach((a) => Z(...a));
[[100, 120, .8], [60, 128, .65], [-196, 196, 1], [-140, 196, .8]].forEach((a) => B(...a));
[[-270, 420, 1.3], [-306, 440, .95], [-236, 450, .9], [-180, 640, 1.2], [-304, 250, 1]].forEach((a) => Z(...a));
[[-260, 466, 1.05], [-206, 470, .75], [-140, 656, .9]].forEach((a) => B(...a));
for (const [t, x, y, k] of baeume) O.schatten(s, x, y, (t === 'z' ? 26 : 40) * k, (t === 'z' ? 64 : 34) * k, .2);
// ferner Nebel: liegt hinter den Hainen und am Fuss des Berges
schwade(s, [[660, 40], [760, 96], [880, 190], [1020, 246], [1240, 250]], 70, '#dff2e6', .34, 101);
schwade(s, [[-340, 92], [-200, 120], [-60, 84], [80, 60]], 48, '#f3f2d4', .26, 102);
schwade(s, [[120, 40], [320, 24], [520, 52], [700, 20]], 42, '#e4f4e2', .3, 103);
schwade(s, [[760, 350], [880, 330], [1010, 392], [1240, 370]], 66, '#d6ece6', .42, 104);
schwade(s, [[-340, 400], [-200, 420], [-60, 446], [110, 424]], 54, '#e2f0dc', .36, 105);
schwade(s, [[720, 540], [860, 520], [1000, 560], [1240, 520]], 60, '#d6ece6', .32, 106);
const szene = baeume.map((a) => [a[2], () => (a[0] === 'z' ? O.zypresse(s, a[1], a[2], a[3], Math.round(a[1] * 3 + a[2])) : O.busch(s, a[1], a[2], a[3], Math.round(a[1] + a[2] * 3)))]);
// Saeulen am Eingang (Weltkarte links)
szene.push([326, () => O.saeule(s, 72, 326, 104, 22)], [334, () => O.saeule(s, 118, 332, 62, 20, true)],
  [330, () => { O.block(s, 84, 331, 20, 13); O.tuft(s, 92, 332, C.cypD); }],
  // Saeulen am linken Bildrand
  [586, () => O.saeule(s, -236, 586, 132, 26)], [556, () => O.saeule(s, -186, 556, 78, 24)], [612, () => O.saeule(s, -272, 612, 54, 22, true)],
  // Reisezelte als Massstab
  [424, () => { O.zelt(s, 754, 448, 1.55); }], [436, () => O.zelt(s, 792, 462, 1.15)]);
szene.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());
// feiner Nebel zwischen den Staemmen
for (const [x, y, len, h] of [[110, 470, 190, 13], [-240, 210, 220, 13], [880, 612, 260, 14], [900, 356, 210, 12], [1060, 440, 230, 13], [90, 132, 150, 10]]) fahne(s, x, y, len, h, .5);
// Tuerkisschein des Scheibenrands auf Hang und Nebel
for (const [x, y, rx, ry] of [[222, 392, 70, 110], [678, 392, 70, 110], [450, 562, 190, 44], [450, 196, 170, 34]]) hauch(s, x, y, rx, ry, C.mint, .17, 7);
export const BAEUME = baeume;
// Runenlicht: Lichtkreise auf Boden und Nebel
for (const [x, y, rx, ry, op] of [[450, 320, 150, 130, .16], [310, 196, 62, 40, .24], [590, 196, 62, 40, .24], [230, 308, 58, 44, .24], [670, 308, 58, 44, .24], [310, 544, 52, 30, .26], [590, 544, 52, 30, .26]]) { hauch(s, x, y, rx, ry, C.tuerk, op, 7); hauch(s, x, y, rx * .45, ry * .45, C.mint, op * .6, 5); }
// Lichtkanten an den Baeumen: zur Scheibe hin tuerkis, zum Sonnenaufgang hin warm
for (const [t, x, y, k] of baeume) { const d = Math.hypot(x - 450, y - 360); if (t === 'z') { const seite = x < 450 ? 1 : -1; if (d < 520) s.l(`M${f(x + seite * 11 * k)} ${f(y - 55 * k)}Q${f(x + seite * 17 * k)} ${f(y - 34 * k)} ${f(x + seite * 12 * k)} ${f(y - 14 * k)}`, C.mint, 2.4 * k, { op: d < 380 ? .9 : .5 }); if (x < 140 && y < 320) s.l(`M${f(x - 3 * k)} ${f(y - 77 * k)}Q${f(x - 15 * k)} ${f(y - 58 * k)} ${f(x - 16 * k)} ${f(y - 34 * k)}`, '#ffc58c', 2.6 * k, { op: .85 }); } else { if (d < 470) s.l(`M${f(x + (x < 450 ? 6 : -22) * k)} ${f(y - 30 * k)}q${f(10 * k)} ${f(-4 * k)} ${f(16 * k)} ${f(6 * k)}`, C.mint, 2.2 * k, { op: .7 }); if (x < 140 && y < 220) s.l(`M${f(x - 24 * k)} ${f(y - 17 * k)}q${f(8 * k)} ${f(-12 * k)} ${f(20 * k)} ${f(-13 * k)}`, '#ffc58c', 2.4 * k, { op: .8 }); } }
// Gleich geht die Sonne auf: schmaler warmer Streifen oben links hinter dem Huegel
for (const [w, col, op] of [[40, '#ffb27a', .1], [24, '#ffb27a', .14], [13, '#ffc58c', .24], [6, '#ffdca4', .42]]) flat(taper([[-340, 30], [-220, 0], [-90, -2], [60, 6], [210, -4], [330, -8]], w * .7, w, .5), col, op);
s.l('M-336 39C-290 4 -250 -10 -226 -8M-64 -8C-20 2 8 30 40 41C58 48 74 49 88 51', '#ffc58c', 2.6, { op: .9 });
s.l('M724 76C748 64 770 49 788 29C802 12 816 4 833 4', '#ffc58c', 2.4, { op: .75 });
// Reisende: winzig, mit Stab
const wanderer = (x, y, col) => { s.e(x + 5, y + 1, 9, 2.5, C.shade, 0, { op: .3 }); s.l(`M${x + 6} ${y}L${x + 7} ${y - 17}`, C.ink, 1.6); s.p(`M${x - 4} ${y}Q${x - 6} ${y - 11} ${x} ${y - 13}Q${x + 5} ${y - 11} ${x + 4} ${y}Z`, col, 1.6); s.c(x, y - 15, 3.4, '#e8b98c', 1.4); };
wanderer(732, 462, C.cream); wanderer(816, 470, '#c9733a');
// Krug
s.e(776, 476, 8, 2.5, C.shade, 0, { op: .3 }); s.p('M768 466Q766 474 773 475Q780 474 778 466L776 462H770Z', '#c9733a', 1.6);
// ---------- 7 Der umgestuerzte Steinriese unten links, halb im Hang ----------
{ const gr = geom(2, 1.3, 1.7, -1.47);
  s.p(smooth([[-112, 594], [-30, 556], [80, 578], [178, 590], [206, 614], [90, 634], [-40, 632], [-120, 620]]), C.shade, 0, { op: .24 });
  stein(s, gr, 170, 590, { runes: 'matt', sw: 3.2, schein: false });
  // gebrochen: ein Spalt durch den Riesen
  s.p('M22 534L40 556L30 570L48 588L40 614L58 612L62 590L46 570L56 556L42 532Z', C.g, 0); s.l('M22 534L40 556L30 570L48 588L40 614M42 532L56 556L46 570L62 590L58 612', C.ink, 2.8);
  // Hang hat ihn halb verschluckt: Erde, Moos, Gras ueber der Unterkante
  flat('M-132 614C-100 592 -76 612 -52 602C-24 590 -4 618 24 608C54 600 72 622 100 612C128 602 150 616 182 602Q204 608 214 626C160 652 60 660 -20 654C-80 656 -126 640 -132 614Z', C.g);
  s.l('M-118 608C-94 596 -76 612 -52 602M-36 600C-20 592 -4 618 24 608M40 605C56 604 72 622 100 612M118 608C134 604 150 614 166 608', C.gDD, 2.6);
  flat(taper([[-110, 624], [-40, 616], [20, 630], [90, 622], [190, 626]], 6, 10, .8), C.gD, .55);
  for (const [x, y, k] of [[-60, 570, 1.1], [30, 566, .8], [70, 580, .6]]) { s.p(blob(x, y, 17 * k, 8 * k, 9, .25, rng(x + 600)), C.bush, 1.6); s.p(blob(x - 2, y - 2, 9 * k, 4 * k, 7, .2, rng(x + 9)), C.cypL); }
  for (const [x, y] of [[-96, 618], [-44, 612], [8, 618], [52, 622], [118, 620], [180, 614]]) O.tuft(s, x, y, C.cypD, 1.1);
  O.fels(s, 196, 624, 1.1); O.fels(s, -126, 600, 1.4);
}
// Mauerreste aus dem Stein der Riesen: roter Faden des Akts
O.block(s, 196, 586, 18, 12);
for (const [x, y, w, h] of [[858, 452, 26, 16], [888, 462, 18, 12], [868, 438, 16, 10], [96, 196, 0, 0], [-120, 372, 30, 18], [-86, 378, 20, 12]]) if (w) { s.e(x + w, y + 1, w * .8, 4, C.shade, 0, { op: .24 }); O.block(s, x, y, w, h); O.tuft(s, x + w + 4, y + 2, C.cypD); }
export const SCENE = stimmung(s.toString());
fs.writeFileSync(new URL('../windkreis-scene.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680">\n${SCENE}\n</svg>\n`);
console.log('Formen', s.o.length, 'gesperrt', BLOCK.size, 'Weg', PATHSET.size, 'frei', FREI);
