// Die Runentore, Runde 2: drei Terrassen des Runenhains ueber dem Nebelmeer, erstes Morgenlicht von links oben
import fs from 'fs';
import { C, S, tc, rng, rr, f, smooth, blob, poly, taper, num, hauch, schwade, stern4 } from './lib.mjs';
import { paintWeg, distToWeg } from './weg.mjs';
import * as O from './obj.mjs';
import { geom, stein } from './stones.mjs';

const s = new S();
const flat = (d, col, op = 1) => s.p(d, col, 0, { op });
const weich = (x, y, rx, ry, col, op, seed, n = 3) => { const q = rng(seed); for (let i = 0; i < n; i++) flat(blob(x, y, rx * (1 - i * .16), ry * (1 - i * .16), 11, .1, q), col, op); };
const F = { sky: '#c4dbd2', skyD: '#9dc0c0', skyDD: '#7ba2ab', tief: '#4d727e', tiefer: '#3a5a6a', wolke: '#f4efda', wolkeS: '#b9d3cb', morgen: '#ffe6ae', rose: '#f7d3ae',
  fels: '#87917c', felsL: '#b0ad8c', felsD: '#5d7068', felsDD: '#425a5c', fern: '#8fb0ac', fernL: '#d5ddc2', fernD: '#769a9e' };

// Wolkenballen ohne Kontur: kuehle Unterseite, helle Kuppen links oben
export function wolken(s, x, y, rx, ry, seed, op = 1, hell = F.wolke) {
  const q = rng(seed), n = Math.max(4, Math.round(rx / ry * 2.2)), L = [];
  for (let i = 0; i < n; i++) { const t = (i + .5) / n, h = Math.sin(Math.PI * t); L.push([x - rx + 2 * rx * t + rr(q, -6, 6), y - h * ry * .45 + rr(q, -3, 3), ry * (.45 + .6 * h) * rr(q, .85, 1.2)]); }
  for (const [a, b, r] of L) s.e(a + 5, b + r * .34, r * 1.25, r * .8, F.wolkeS, 0, { op: .55 * op });
  for (const [a, b, r] of L) s.e(a, b, r * 1.1, r * .72, hell, 0, { op: .72 * op });
  for (const [a, b, r] of L) s.e(a - r * .28, b - r * .22, r * .6, r * .36, '#fffaf0', 0, { op: .55 * op });
}

// ---------- 1 Himmel und Nebelmeer ----------
flat('M-340 -10H1240V670H-340Z', F.sky);
weich(-250, 20, 640, 260, F.morgen, .2, 3, 5);
weich(-300, -20, 420, 180, F.rose, .2, 4, 4);
weich(980, 640, 560, 320, F.skyD, .2, 5, 5);
weich(-200, 640, 420, 200, F.skyD, .15, 6, 4);
// ferne Berge links
s.p('M-340 66C-300 40 -268 26 -240 8C-226 0 -214 2 -202 14C-180 36 -156 38 -134 30C-112 22 -96 34 -78 52C-58 70 -20 74 10 90L-340 100Z', F.fern, 0, { op: .85 });
flat('M-240 8C-232 24 -244 38 -262 46C-282 52 -296 62 -300 72L-340 80V66C-300 40 -268 26 -240 8ZM-134 30C-138 44 -156 50 -170 62C-150 60 -130 52 -120 42Z', F.fernL, .9);
// der schlafende Riese (Orogas), nur als Bergform: Haupt links, Brust, Bauch, angezogenes Knie
// Profil eines Liegenden von links: Haar, Stirn, Augenmulde, Nase, Lippen, Bart, Hals, Brust mit Haenden, Bauch, Knie, Fuesse
const KAMM = 'M606 132C660 124 700 118 726 104C736 78 750 62 770 60C778 59 783 64 786 70C792 60 802 46 812 38C816 44 816 58 818 64C822 58 828 57 830 63C834 60 840 59 840 66C848 54 862 52 868 64C872 76 872 84 880 86C886 64 898 50 912 48C912 38 924 34 930 42C940 40 948 50 952 62C962 66 968 70 974 70C984 54 994 30 1004 28C1014 30 1026 60 1036 80C1046 84 1052 72 1054 60C1062 54 1070 60 1070 72C1074 98 1150 108 1240 122';
const RIESE = KAMM + 'V170C1100 190 760 190 606 150Z';
s.p(RIESE, '#668e99', 0);
flat('M726 104C736 78 750 62 770 60C758 68 752 80 750 92C744 110 724 118 696 122C710 116 720 110 726 104ZM786 70C792 60 802 46 812 38C806 50 804 62 806 72C798 80 790 78 786 70ZM840 66C848 54 862 52 868 64C858 62 850 68 848 78C844 80 840 74 840 66ZM880 86C886 64 898 50 912 48C900 58 896 70 896 82C892 96 878 98 866 96C874 94 878 92 880 86ZM974 70C984 54 994 30 1004 28C996 40 992 54 992 68C988 86 974 92 958 94C968 86 970 80 974 70Z', '#dfe2c4', .95);
s.l(KAMM, '#2f5060', 3.2);
// Haar, geschlossenes Lid als lange Felsfalte, Bart, Haende auf der Brust, Arm
s.l('M736 100Q722 112 700 118M748 84Q738 104 718 114M780 76Q788 82 798 76M826 72Q822 86 828 98M840 72Q838 88 846 100M856 72Q858 86 854 96M912 48Q920 58 934 56M914 56Q924 64 938 62M886 100Q910 78 940 70', '#3d6674', 2.4, { op: .9 });
s.l('M750 66C756 62 764 59 770 60M800 49C804 45 808 40 812 38M848 57C854 53 862 54 866 61M910 40C914 36 924 36 928 42M992 40C996 32 1000 28 1004 28', '#fff0c4', 3.6, { op: .95 });
// Wolkengurt am Fuss des Riesen und hinter den Terrassen
wolken(s, 634, 124, 90, 22, 11, .95); wolken(s, 890, 134, 160, 20, 12, .85); wolken(s, 1140, 116, 140, 30, 13, .9);
wolken(s, 170, 22, 120, 18, 14, .55); wolken(s, -90, 110, 150, 26, 15, .85); wolken(s, 480, 28, 80, 16, 16, .5);

// ferne, kleinere Terrassen im Meer (Tiefe): flacher Ruecken, Felssockel, zwei Zypressen
function insel(x, y, k, seed, baum = 2) {
  const q = rng(seed);
  s.p(smooth([[x - 58 * k, y], [x - 30 * k, y + 30 * k], [x - 12 * k, y + 68 * k], [x + 4 * k, y + 46 * k], [x + 22 * k, y + 58 * k], [x + 56 * k, y + 2 * k]]), F.felsD, 0, { op: .9 });
  flat(smooth([[x - 58 * k, y], [x - 30 * k, y + 30 * k], [x - 12 * k, y + 68 * k], [x - 10 * k, y + 24 * k]]), F.fels, .9);
  s.p(blob(x, y, 60 * k, 17 * k, 12, .12, q), '#8fae92', 2);
  flat(blob(x - 12 * k, y - 4 * k, 34 * k, 8 * k, 9, .15, q), '#bcd1a6', .9);
  for (let i = 0; i < baum; i++) { const bx = x + (i - (baum - 1) / 2) * 24 * k + rr(q, -5, 5); O.zypresse(s, bx, y + 3 * k, k * rr(q, .45, .65), seed + i); }
  wolken(s, x, y + 58 * k, 72 * k, 17 * k, seed + 30, .92);
}
insel(-190, 240, .95, 41, 3); insel(-262, 392, .62, 43); insel(1010, 260, 1.05, 45, 3); insel(1140, 420, .7, 46); insel(960, 560, .5, 47, 1); insel(-140, 600, .7, 48, 2); insel(-300, 130, .45, 49, 1); insel(1180, 210, .45, 50, 1);
for (const [x, y, rx, ry, seed] of [[-230, 330, 110, 24, 61], [-260, 560, 150, 34, 62], [1080, 350, 130, 28, 63], [1040, 520, 160, 34, 64], [1180, 600, 110, 30, 65], [-60, 660, 150, 30, 66], [-300, 640, 120, 30, 67], [930, 190, 90, 18, 68], [-120, 370, 80, 18, 69]]) wolken(s, x, y, rx, ry, seed, .8);

// ---------- 2 Die drei Terrassen ----------
// Umriss im Uhrzeigersinn, leicht wellig
function rand(pts, seed, j = 3, keep = () => false) {
  const q = rng(seed), out = [];
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 26));
    const ruhig = keep(a) && keep(b);
    for (let k = 0; k < m; k++) { const t = k / m, w = ruhig ? 0 : (k ? rr(q, -j, j) : 0); out.push([a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) / L * w, a[1] + (b[1] - a[1]) * t + (b[0] - a[0]) / L * w]); } }
  return out;
}
const grat = (p) => p[0] < 56 && p[1] > 440 && p[1] < 500;
export const T1 = rand([[-34, 74], [6, 54], [62, 48], [128, 62], [206, 50], [262, 58], [286, 74], [289, 150], [281, 232], [287, 330], [281, 420], [260, 446], [256, 486], [282, 508], [288, 590], [262, 612], [214, 604], [170, 622], [104, 614], [52, 620], [6, 592], [-22, 556], [-10, 532], [60, 530], [130, 534], [204, 528], [210, 496], [120, 492], [50, 490], [-20, 496], [-110, 488], [-200, 498], [-340, 492], [-340, 450], [-240, 446], [-130, 452], [-40, 446], [40, 448], [120, 450], [200, 446], [208, 414], [140, 408], [56, 412], [-2, 404], [-36, 372], [-48, 300], [-30, 236], [-52, 150]], 71, 3.4, grat);
export const T2 = rand([[342, 66], [372, 50], [420, 60], [470, 46], [540, 56], [590, 48], [598, 72], [605, 160], [597, 260], [604, 370], [599, 470], [605, 560], [600, 574], [578, 580], [568, 614], [520, 620], [470, 606], [420, 622], [374, 612], [368, 576], [339, 570], [336, 470], [343, 380], [335, 300], [341, 200], [337, 120]], 72, 3.4);
export const T3 = rand([[658, 62], [700, 52], [724, 66], [730, 116], [760, 130], [806, 132], [826, 140], [866, 134], [890, 152], [910, 230], [894, 300], [908, 380], [892, 440], [914, 512], [892, 572], [852, 592], [822, 602], [818, 700], [764, 700], [760, 604], [712, 612], [676, 598], [656, 606], [654, 500], [661, 400], [655, 300], [662, 200], [654, 120]], 73, 3.4);
const TS = [T1, T2, T3];
const shift = (p, dx, dy) => p.map(([x, y]) => [x + dx, y + dy]);
// Schatten auf das Meer (Hoehe!): nach rechts unten versetzt
for (const T of TS) { flat(smooth(shift(T, 26, 92)), F.tiefer, .1); flat(smooth(shift(T, 16, 76)), F.tiefer, .1); }
// Felssockel, der in die Wolken haengt: spitz zulaufende Pfeiler
const pfeiler = (x, y, w, h, seed) => { const q = rng(seed); const A = [[x - w, y], [x - w * .8, y + h * .34], [x - w * .38, y + h * .52], [x - w * .3, y + h * .82], [x - w * .02, y + h], [x + w * .18, y + h * .62], [x + w * .55, y + h * .5], [x + w * .66, y + h * .22], [x + w, y]].map(([a, b]) => [a + rr(q, -4, 4), b]); s.p(poly(A), F.felsD, 2.4); flat(poly([A[0], A[1], A[2], A[3], A[4], [x - w * .1, y + h * .4], [x - w * .34, y]]), F.fels); s.l(`M${f(x - w * .6)} ${f(y + 8)}l${f(w * .12)} ${f(h * .34)}M${f(x + w * .34)} ${f(y + 10)}l${f(-w * .08)} ${f(h * .3)}`, F.felsDD, 2.4); };
pfeiler(70, 600, 62, 92, 1); pfeiler(226, 602, 46, 66, 2); pfeiler(432, 604, 70, 96, 3); pfeiler(546, 604, 40, 60, 4); pfeiler(700, 598, 40, 72, 5); pfeiler(862, 578, 34, 92, 6);
pfeiler(-240, 490, 26, 74, 7); pfeiler(-92, 488, 34, 96, 8);
const G = C.g;
for (const [n, T] of TS.entries()) {
  // Felswand unter der Kante, in Schichten
  s.p(smooth(shift(T, 0, 38)), F.felsDD, 2.6);
  flat(smooth(shift(T, 0, 28)), F.felsD);
  flat(smooth(shift(T, 0, 15)), F.fels);
  flat(smooth(shift(T, 0, 6)), F.felsL);
}
// senkrechte Klueftung der Waende
{ const q = rng(91); for (const T of TS) for (let i = 0; i < T.length; i++) { const a = T[i], b = T[(i + 1) % T.length]; if (b[0] < a[0] && q() < .62) { const x = a[0] + rr(q, -6, 6), y = a[1] + 8; s.l(`M${f(x)} ${f(y)}l${f(rr(q, -4, 4))} ${f(rr(q, 10, 17))}l${f(rr(q, -3, 5))} ${f(rr(q, 8, 14))}`, F.felsDD, 2.2, { op: .9 }); if (q() < .5) s.l(`M${f(x + 6)} ${f(y - 1)}l${f(rr(q, -2, 4))} ${f(rr(q, 8, 14))}`, '#cfc9a2', 2.4, { op: .8 }); } } }
for (const T of TS) s.p(smooth(T), G, 3.2);
// Lichtlippe links und oben, Schattenkante rechts
for (const [n, T] of TS.entries()) { for (let i = 0; i < T.length; i++) { const a = T[i], b = T[(i + 1) % T.length]; const dx = b[0] - a[0], dy = b[1] - a[1]; if (a[0] < -300 || b[0] < -300) continue; const L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; if (dx - dy > L * .5) s.l(`M${f(a[0] + nx * 4)} ${f(a[1] + ny * 4)}L${f(b[0] + nx * 4)} ${f(b[1] + ny * 4)}`, '#e2e3b0', 3.6, { op: .95 }); else if (dy > L * .6) s.l(`M${f(a[0] + nx * 4)} ${f(a[1] + ny * 4)}L${f(b[0] + nx * 4)} ${f(b[1] + ny * 4)}`, C.gDD, 4, { op: .55 }); } }

// ---------- 3 Boden: ein Hang, der zerrissen wurde (Farben und Kaemme laufen ueber alle drei) ----------
weich(70, 150, 170, 150, C.meadow, .2, 101, 5); weich(110, 250, 150, 190, C.meadowL, .1, 102, 3); weich(450, 150, 100, 110, C.meadow, .18, 103, 4); weich(700, 160, 44, 90, C.meadow, .2, 104, 3);
weich(90, 130, 190, 90, C.warm, .11, 105, 5);
weich(200, 560, 80, 40, C.meadow, .2, 106, 3);
weich(830, 470, 56, 120, C.gDD, .11, 107, 4); weich(540, 540, 60, 56, C.gDD, .1, 108, 3); weich(770, 300, 84, 200, C.kuehl, .045, 109, 4);
const STRIPS = [[-44, 274], [350, 590], [668, 884]];
const inStrip = (x) => STRIPS.some(([a, b]) => x > a && x < b);
const kamm = (pts, tief, op = .3) => { for (const [a, b] of STRIPS) { const l = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 10; k++) { const t = k / 10, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t; if (x > a && x < b) l.push([x, y]); } if (l.length < 6) continue; const m = l.filter((_, i) => i % 4 === 0 || i === l.length - 1); flat(taper(m, 0, tief, .7), C.gDD, op * .6); flat(taper(m, 0, tief * .4, .7), C.gDD, op); flat(taper(m.map(([x, y]) => [x, y - 1]), 5, 1, .7), C.gLL, .6); } };
kamm([[-40, 190], [70, 130], [180, 118], [320, 176], [450, 150], [560, 190], [700, 250], [800, 222], [900, 250]], 26);
kamm([[-40, 368], [90, 330], [200, 372], [320, 410], [430, 372], [560, 396], [660, 450], [780, 424], [900, 460]], 30);
kamm([[-40, 592], [80, 556], [190, 580], [340, 560], [470, 584], [600, 540], [700, 570], [800, 540], [900, 556]], 18, .22);
// Grasbueschel und helle Flecken in Gruppen
{ const q = rng(222); for (const [cx, cy, n] of [[20, 110, 6], [230, 100, 3], [130, 330, 4], [0, 340, 4], [110, 570, 5], [250, 340, 3], [380, 80, 4], [560, 110, 4], [360, 600, 3], [530, 560, 5], [560, 300, 3], [680, 90, 2], [860, 190, 3], [870, 420, 4], [720, 560, 4], [380, 300, 3]]) {
  for (let i = 0; i < n; i++) { const x = cx + rr(q, -30, 30), y = cy + rr(q, -16, 16); if (distToWeg(x, y) > 30 && inStrip(x)) O.tuft(s, x, y, q() < .7 ? C.gDD : C.cyp, rr(q, .7, 1.05)); }
  for (let i = 0; i < 3; i++) { const x = cx + rr(q, -40, 40), y = cy + rr(q, -22, 22); if (distToWeg(x, y) > 28 && inStrip(x)) s.e(x, y, rr(q, 3, 6), rr(q, 1.6, 2.8), q() < .5 ? C.gD : C.gLL, 0, { op: .9 }); } } }

// ---------- 4 Die zerbrochene Steinscheibe (Weltkarte), ueber alle drei Terrassen gerissen ----------
export const SCH = { x: 450, y: 334, rx: 352, ry: 236 };
const ell = (k, a, dy = 0) => [SCH.x + Math.cos(a) * SCH.rx * k, SCH.y + dy + Math.sin(a) * SCH.ry * k];
// Scheibenflaeche je Terrasse (auf den Streifen beschnitten)
function flaeche(k, col, op, dy = 0) { for (const [a, b] of STRIPS) { const top = [], bot = []; for (let x = a; x <= b + .1; x += (b - a) / 30) { const u = (x - SCH.x) / (SCH.rx * k); if (Math.abs(u) > 1) continue; const h = Math.sqrt(1 - u * u) * SCH.ry * k; top.push([x, SCH.y + dy - h]); bot.push([x, SCH.y + dy + h]); } if (top.length > 1) flat(poly([...top, ...bot.reverse()]), col, op); } }
flaeche(1, C.teal, .2); flaeche(.86, C.petD, .13); flaeche(.62, C.pet, .12);
// Ring aus Steinsegmenten mit Fugen; wo der Riss ist, endet er gebrochen
{ const q = rng(333), N = 56; for (let i = 0; i < N; i++) { const a0 = i / N * 6.2832 + .02, a1 = (i + .92) / N * 6.2832 + .02; const p = [ell(1.0, a0), ell(1.0, a1), ell(.935, a1), ell(.935, a0)]; if (!p.every(([x]) => inStrip(x))) continue; if (q() < .1) continue;
  s.p(poly(shift(p, 0, 4)), C.petDD, 0, { op: .75 }); s.p(poly(p), q() < .5 ? C.pet : C.petL, 1.6, { stroke: C.petDD }); if (q() < .2) s.l(poly([p[0], [(p[1][0] + p[3][0]) / 2, (p[1][1] + p[3][1]) / 2]], false), C.petDD, 1.4); } }
// tuerkiser Lichtrand: weich nach aussen, klare Linie innen
const bogen = (k, col, sw, op, dy = 0) => { for (const [a, b] of STRIPS) { for (const half of [-1, 1]) { const l = []; for (let x = a; x <= b + .1; x += 9) { const u = (x - SCH.x) / (SCH.rx * k); if (Math.abs(u) > .995) continue; l.push([x, SCH.y + dy + half * Math.sqrt(1 - u * u) * SCH.ry * k]); } if (l.length > 2) s.l(poly(l, false), col, sw, { op }); } } };
bogen(.915, C.mint, 16, .13); bogen(.915, C.mint, 9, .22); bogen(.915, C.tuerk, 3.4, .95); bogen(.915, '#e2fff4', 1.4, .8);
bogen(.6, C.petL, 2.2, .5); bogen(.565, C.petDD, 1.6, .35);
{ const q = rng(44); for (let i = 0; i < 30; i++) { const a = i / 30 * 6.2832 + .1, [px, py] = ell(.76, a); if (distToWeg(px, py) < 30 || !inStrip(px - 8) || !inStrip(px + 8)) continue; const g = [`M-5 -4L0 -7L6 -3L-2 3L5 6`, `M-5 2Q-2 -8 6 -3L2 0L6 5`, `M-5 -5L4 -5L-3 1L5 1L2 6`][i % 3]; s.l(num(g, (u, v) => [px + u, py + v]), '#d8f3e4', 2, { op: .6 }); } }

// Alte Fliesen (flach, bebaubar): roter Faden des Akts
function mosaik(cx, cy, w, h, seed) { const q = rng(seed), g = 9.5, nx = Math.round(w / g), ny = Math.round(h / g), dreh = rr(q, -.14, .14), co = Math.cos(dreh), si = Math.sin(dreh);
  const P = (u, v) => [cx + u * co - v * si, cy + u * si + v * co];
  flat(blob(cx, cy, w * .6, h * .66, 13, .18, q), C.gDD, .2);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const u = (i - nx / 2 + (j % 2) * .3) * g, v = (j - ny / 2) * g, m = Math.hypot((u + g / 2) / (w / 2), (v + g / 2) / (h / 2));
    if (m > .92 + q() * .34 || q() < .08) continue;
    const col = m < .34 ? C.gold : m < .6 ? (((i + j) % 2) ? C.petL : C.pet) : (q() < .2 ? C.crD : C.cr);
    const J = () => rr(q, .3, 1.7);
    s.p(poly([P(u + J(), v + J()), P(u + g - J(), v + J()), P(u + g - J(), v + g - J()), P(u + J(), v + g - J())]), col, 0, { op: .62 }); }
}
mosaik(150, 108, 62, 40, 5); mosaik(538, 104, 56, 38, 8); mosaik(712, 488, 40, 40, 21); mosaik(112, 560, 70, 34, 31);

// ---------- 5 Weg ----------
paintWeg(s);

// ---------- 6 Die Risse: Waende und Tiefe zwischen den Terrassen ----------
function riss(x0, x1, seed) {
  // Innenwaende: rechts die besonnte Westwand, links die Schattenwand
  const T = x0 < 450 ? T1 : T2, U = x0 < 450 ? T2 : T3;
  const links = T.filter(([x, y]) => x > x0 - 36 && x < x0 + 14 && y > 64 && y < 600).sort((a, b) => a[1] - b[1]);
  const rechts = U.filter(([x, y]) => x > x1 - 14 && x < x1 + 14 && y > 58 && y < 600).sort((a, b) => a[1] - b[1]);
  const q = rng(seed);
  s.p(poly([...links, ...[...links].reverse().map(([x, y]) => [x + 9 + 2 * Math.sin(y * .09), y + 3])]), F.felsDD, 1.8);
  s.p(poly([...rechts, ...[...rechts].reverse().map(([x, y]) => [x - 14 - 3 * Math.sin(y * .07 + seed), y + 6])]), F.felsL, 2);
  for (const [x, y] of rechts) if (q() < .8) s.l(`M${f(x - 2)} ${f(y + 3)}l${f(-rr(q, 5, 9))} ${f(rr(q, 4, 9))}`, F.felsD, 1.8);
  // Kantenlicht und Grasfransen
  for (const [x, y] of links) if (q() < .34) s.l(`M${f(x - 8)} ${f(y - 2)}q6 0 8 4q1 4 4 8M${f(x - 3)} ${f(y - 1)}q3 4 1 12`, C.cyp, 2);
}
// Tiefe in den Rissen
for (const [x, seed] of [[312, 5], [630, 9]]) { for (const [w, col, op] of [[24, F.tief, .75], [17, F.tiefer, .8], [8, '#294554', .7]]) flat(taper([[x, 40], [x - 3, 110], [x + 2, 230], [x - 2, 380], [x + 3, 520], [x, 690]], w, w, .25), col, op); s.l(smooth([[x, 40], [x - 3, 160], [x + 3, 300], [x - 2, 440], [x + 2, 600]], false), C.tuerk, 3, { op: .35 });
  for (const [y, k] of [[300, .7], [470, 1]]) { hauch(s, x - 8, y, 30 * k, 9 * k, F.wolke, .7, 5); hauch(s, x + 10, y + 7, 26 * k, 7 * k, F.wolke, .6, 5); } }
riss(286, 338, 5); riss(603, 656, 9);
// Reste der alten Bruecke: zwei Stuempfe und ein gerissenes Seil (ohne Bruecke!)
const stumpf = (x, y, dir) => { s.p(`M${x} ${y}h${dir * 14}l${dir * 3} 4l${-dir * 2} 6l${dir * 3} 3H${x}Z`, C.crD, 2.2); s.p(`M${x} ${y}h${dir * 14}l${dir * 3} 4H${x}Z`, C.cr, 2); s.l(`M${x + dir * 2} ${y}v-13M${x + dir * 2} ${y + 16}v-12`, C.trunk, 3.4); s.c(x + dir * 2, y - 13, 2.6, C.cr, 1.4); };
stumpf(277, 372, 1); stumpf(346, 366, -1); stumpf(277, 402, 1); stumpf(346, 398, -1);
s.l('M279 361Q292 392 300 418M344 355Q332 376 330 408M279 391Q288 408 284 434', '#6f5a48', 1.8);
// Schatten-Steinbrocken, die im Riss schweben
const brockenF = (x, y, k, seed) => { const q = rng(seed); const p = [[-14, -4], [-6, -10], [8, -9], [15, -2], [6, 4], [2, 14], [-5, 6]].map(([a, b]) => [x + a * k * rr(q, .85, 1.15), y + b * k]); s.p(poly(p), F.felsD, 1.8); flat(poly([p[0], p[1], p[2], p[3], [x, y - 2 * k]]), '#87a893'); s.l(poly([p[4], p[5], p[6]], false), F.felsL, 1.6); };
brockenF(312, 130, 1, 3); brockenF(308, 540, .8, 4); brockenF(631, 190, .7, 5); brockenF(628, 472, 1.05, 6);

for (const [x, s0] of [[312, 401], [630, 402]]) { wolken(s, x, 52, 48, 16, s0, .95); wolken(s, x, 614, 46, 24, s0 + 5, .95); }
// ---------- 7 Schatten der Steine und Bauten (Licht von links oben) ----------
for (const [x, y, w, len] of [[450, 164, 82, 110], [170, 248, 58, 70], [731, 252, 48, 60]]) { s.e(x, y + 3, w * .7, w * .18, C.shade, 0, { op: .34 }); O.schatten(s, x, y + 2, w, len, .2); s.e(x, y + 2, w * .52, w * .13, C.mint, 0, { op: .4 }); s.e(x, y + 2, w * .3, w * .08, C.rune, 0, { op: .42 }); }
// Sockel der schwebenden Steine: flache dunkle Steinscheiben mit Tuerkisrand
for (const [x, y, rx, ry] of [[450, 160, 44, 17], [170, 240, 36, 15], [731, 244, 30, 13]]) { s.e(x, y + 3, rx + 7, ry + 5, C.mint, 0, { op: .42 }); s.e(x, y + 4, rx, ry, C.petDD, 2.4); s.e(x, y, rx, ry, C.pet, 2.4); s.e(x, y + 1, rx * .72, ry * .7, C.petD); s.l(`M${x - rx * .5} ${y + ry * .42}Q${x} ${y + ry * .72} ${x + rx * .5} ${y + ry * .42}`, C.tuerk, 2.4); }
for (const [x, y, k] of [[404, 158, 1], [498, 170, .8], [134, 244, .9], [208, 250, .7], [764, 250, .8], [700, 256, .6]]) O.fels(s, x, y, k);
// Kreisstein Mitte: Truemmer und Sockel (Kacheln 10,4..6 / 11,5)
{ const x = 471, y = 326; s.e(x + 2, y + 2, 26, 9, C.shade, 0, { op: .34 }); O.schatten(s, x, y, 40, 56, .18); s.p(blob(x, y - 1, 22, 10, 10, .12, rng(7)), C.petD, 2.4); s.e(x, y - 3, 14, 6, C.mint, 0, { op: .5 }); O.block(s, 488, 298, 22, 15); O.fels(s, 512, 312, 1); O.tuft(s, 484, 300, C.cypD); O.fels(s, 455, 334, .8); }

// ---------- 8 Bauten auf den gesperrten Kacheln, hinten nach vorn ----------
const szene = [];
const put = (y, fn) => szene.push([y, fn]);
// Tor-Sockel: Schwellstein unter jedem Torfuss
export const TORE = [
  { id: 'a-ein', t: [5, 2], src: [0, 4] }, { id: 'a-aus', t: [8, 3], src: [3, 6] }, { id: 'b-ein', t: [12, 11], src: [1, 5] }, { id: 'b-aus', t: [15, 2], src: [4, 3] },
];
export const torFuss = ([c, r]) => { const [x, y] = tc(c, r); return { x, y, hinten: [x + 17, y - 21], vorn: [x - 18, y + 37] }; };
for (const [i, tor] of TORE.entries()) { const t = torFuss(tor.t);
  for (const [k, p] of [['hinten', t.hinten], ['vorn', t.vorn]]) put(p[1] - 4, () => { s.e(p[0] + 10, p[1] + 2, 20, 6, C.shade, 0, { op: .3 }); O.schatten(s, p[0], p[1], 20, k === 'hinten' ? 46 : 28, .18); s.p(blob(p[0], p[1] - 1, 17, 7, 9, .14, rng(300 + i * 7 + k.length)), C.petD, 2.2); s.p(blob(p[0] - 1, p[1] - 3, 13, 5, 8, .14, rng(301 + i)), C.petL, 0, { op: .7 }); s.e(p[0], p[1] - 2, 9, 3.4, C.mint, 0, { op: .55 }); });
}
// Gestuerzter Runenstein (2,8 / 3,8 / 3,7)
put(410, () => { const g = geom(0, .92, .98, 1.02); s.p(smooth([[126, 414], [160, 392], [196, 368], [216, 376], [190, 408], [146, 418]]), C.shade, 0, { op: .26 }); stein(s, g, 136, 402, { runes: 'matt', sw: 2.6, schein: false }); for (const [x, y, k] of [[142, 402, 1], [204, 400, .9], [196, 414, .6]]) O.fels(s, x, y, k); for (const [x, y] of [[134, 408], [160, 410], [184, 396]]) O.tuft(s, x, y, C.cypD, .9); });
// Kreisstein Ost: Begleiter
put(268, () => { O.zypresse(s, 772, 250, .62, 3); });
// Zypressenhain mit Mauerrest (10,8 / 9,9..10 / 10,10)
put(382, () => { O.schatten(s, 473, 424, 28, 70, .2); O.zypresse(s, 472, 422, 1.02, 11); });
put(436, () => { O.schatten(s, 447, 462, 30, 66, .2); O.zypresse(s, 446, 460, .9, 12); });
put(462, () => { O.schatten(s, 476, 486, 24, 52, .18); O.zypresse(s, 476, 482, .72, 17); });
put(466, () => { O.busch(s, 432, 480, .8, 13); });
put(490, () => { O.busch(s, 460, 494, .72, 14); O.tuft(s, 488, 494, C.cypD); });
// Ruine der Riesen auf der Ostterrasse (16,7..8 / 17,8): Sockel, Saeulenstumpf, liegende Trommeln
put(400, () => { const x = 713, y = 404; O.schatten(s, 746, 402, 66, 56, .2);
  s.p(`M${x - 15} ${y}H${x + 52}L${x + 52} ${y - 10}H${x - 15}Z`, C.crD, 2.4); s.p(`M${x - 15} ${y - 10}l8 -7H${x + 58}l-6 7Z`, C.crL, 2.2); });
put(402, () => { O.saeule(s, 718, 392, 58, 19, true); });
put(404, () => { for (const [x, y, k] of [[748, 390, 1], [764, 412, .85]]) { s.e(x + 4, y + 9 * k, 17 * k, 5 * k, C.shade, 0, { op: .24 }); s.p(`M${x - 12 * k} ${y - 10 * k}H${x + 8 * k}V${y + 9 * k}H${x - 12 * k}Z`, C.crD, 2.2); s.e(x + 8 * k, y - .5, 6.5 * k, 9.5 * k, C.cr, 2.4); s.e(x + 8 * k, y - .5, 2.4 * k, 3.6 * k, C.crS); s.l(`M${x - 11 * k} ${y - 5 * k}H${x + 4 * k}`, C.crL, 2.4); } O.busch(s, 711, 421, .55, 18); O.tuft(s, 746, 418, C.cypD); });
put(372, () => { O.zypresse(s, 760, 372, .66, 19); });
// Zypressen oben links (0,0)
put(92, () => { O.schatten(s, 68, 90, 20, 46, .2); O.zypresse(s, 66, 90, .62, 15); O.busch(s, 82, 92, .5, 16); });
// Orogas-Grat: niedrige Felsen an der Abbruchkante, der Riese bleibt frei
put(122, () => { O.fels(s, 752, 122, 1.2); O.tuft(s, 772, 128, C.cypD); O.fels(s, 792, 130, .8); });
put(128, () => { O.fels(s, 828, 116, 1.4); O.fels(s, 848, 124, .9); });
// Baeume und Ruinen an den Raendern (ausserhalb des Feldes)
put(120, () => { O.zypresse(s, 6, 112, .9, 31); }); put(132, () => { O.zypresse(s, -16, 130, 1.15, 32); }); put(140, () => { O.busch(s, 14, 140, .8, 33); });
put(330, () => { O.zypresse(s, 16, 318, .8, 34); }); put(352, () => { O.zypresse(s, -6, 348, 1.1, 35); }); put(360, () => { O.busch(s, 26, 360, .75, 36); });
put(182, () => { O.zypresse(s, 866, 180, .75, 37); }); put(212, () => { O.zypresse(s, 884, 210, 1.05, 38); }); put(222, () => { O.busch(s, 862, 220, .65, 39); });
put(360, () => { O.busch(s, 884, 356, .7, 40); });
put(548, () => { O.zypresse(s, 868, 544, .95, 41); O.busch(s, 892, 550, .7, 42); }); put(566, () => { O.busch(s, 848, 566, .62, 43); });
put(580, () => { O.zypresse(s, 10, 578, .72, 44); }); put(590, () => { O.busch(s, 34, 592, .6, 45); });
// Saeulen am Rand (roter Faden des Akts) und Rastplatz der Wanderer
put(250, () => { O.saeule(s, -12, 250, 92, 20); }); put(262, () => { O.saeule(s, 22, 262, 46, 18, true); O.block(s, -34, 270, 17, 11); });
put(584, () => { O.zelt(s, 70, 582, .95); }); put(590, () => { const x = 102, y = 586; s.e(x + 5, y + 1, 9, 2.5, C.shade, 0, { op: .3 }); s.l(`M${x + 6} ${y}L${x + 7} ${y - 17}`, C.ink, 1.6); s.p(`M${x - 4} ${y}Q${x - 6} ${y - 11} ${x} ${y - 13}Q${x + 5} ${y - 11} ${x + 4} ${y}Z`, C.cream, 1.6); s.c(x, y - 15, 3.4, '#e8b98c', 1.4); });
put(120, () => { O.block(s, 396, 74, 22, 14); O.block(s, 422, 76, 14, 9); O.block(s, 546, 80, 18, 12); });
szene.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());
// Ziel: am unteren Ende der Ostterrasse steigt der Weg ueber den Grat hinab
// Steinbock auf einem Felsband im Riss-Sockel: das kleine Versteck
{ const x = -96, y = 556; s.e(x, y + 2, 20, 4, F.felsDD, 2); s.p(`M${x - 10} ${y - 12}q10 -5 20 0l2 -7q5 -3 9 1l-3 4l-3 1l-2 7q-2 3 -5 3l1 5h-3l-2 -5h-9l-2 5h-3l2 -6q-3 -4 -2 -8Z`, '#cdb894', 1.8); s.l(`M${x + 14} ${y - 20}q-1 -9 -12 -8M${x + 17} ${y - 20}q2 -8 -6 -12`, C.ink, 2); }

// ---------- 9 Dunst: Wolken an den Sockeln, Schleier ueber den Rissen, Morgenlicht ----------
wolken(s, 120, 668, 190, 34, 201); wolken(s, 330, 650, 90, 30, 202); wolken(s, 490, 670, 150, 30, 203); wolken(s, 646, 652, 96, 34, 204); wolken(s, 900, 660, 170, 34, 205); wolken(s, -250, 578, 110, 26, 206, .9); wolken(s, -60, 586, 70, 18, 207, .85);
schwade(s, [[-340, 560], [-160, 590], [40, 640], [240, 646]], 40, F.wolke, .55, 210);
schwade(s, [[250, 612], [310, 590], [380, 640]], 34, F.wolke, .6, 211);
schwade(s, [[570, 640], [630, 596], [700, 650]], 34, F.wolke, .6, 212);
schwade(s, [[800, 620], [930, 600], [1060, 630], [1240, 600]], 46, F.wolke, .5, 213);
schwade(s, [[268, 92], [312, 78], [360, 96]], 24, F.wolke, .6, 214);
schwade(s, [[584, 120], [630, 104], [676, 122]], 22, F.wolke, .5, 215);
schwade(s, [[272, 468], [310, 482], [352, 466]], 20, F.wolke, .42, 216);
schwade(s, [[592, 330], [630, 314], [668, 332]], 20, F.wolke, .42, 217);
schwade(s, [[850, 300], [940, 330], [1040, 310]], 36, F.wolke, .45, 218);
schwade(s, [[-200, 180], [-80, 200], [20, 186]], 30, F.wolke, .35, 219);
// warmes Licht aus Nordwest
for (const [x, y, rx, ry, op] of [[-80, 40, 280, 180, .2], [60, 90, 160, 100, .14], [690, 26, 190, 60, .2]]) hauch(s, x, y, rx, ry, F.morgen, op, 8);

export const SCENE = s.toString();
export const ANZAHL = s.o.length;
export { F };
fs.writeFileSync(new URL('../runentore-scene.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${SCENE}\n</svg>\n`);
