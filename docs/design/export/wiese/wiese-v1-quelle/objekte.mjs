// Hindernisse im Feld und erzählende Bauten der Wiese
import { C, INK, f, rng, P, anim, shadow, flower, prop, tree, bush, rock, tuft, person, wimpel, BLOSSOM, halo } from './lib.mjs';
import { haus } from '/Users/yuki/td-wiese/docs/design/export/zangenangriff/zangenangriff-b-quelle/objekte.mjs';
export { haus };
const HAUS = { wall: C.putz, wallD: C.putzD, roof: C.roof, roofL: C.roofL, roofD: C.roofD, shutter: C.leaf, wreath: false, flowers: true, smoke: true, doorCol: C.woodL };
export function dorfHaus(S, cx, fy, w, o = {}) { return haus(S, cx, fy, w, { ...HAUS, ...o }); }

// ---- Lindenbach-Wassermühle ([2,0] [3,0] [2,1] [3,1]; Fuß y=128, Mühlrad bei (120,102)) ----
export function muehle(S) {
  shadow(S, 176, 129, 44, 6);
  // Steinsockel
  P('M133 128 Q131 116 133 102 L209 102 Q211 116 209 128 Q171 132 133 128 Z', S, C.stone, { sw: 2.4 });
  [[140, 110], [158, 118], [176, 109], [194, 117], [150, 123], [186, 124]].forEach(([x, y]) => P(`M${x} ${y} h10`, S, null, { stroke: C.stoneD, sw: 1.3, op: 0.8 }));
  P('M135 126 L136 104 L150 104 L148 126 Z', S, '#fff3d2', { stroke: null, op: 0.35 });
  // Fachwerk-Obergeschoss
  P('M135 102 L137 70 L207 70 L209 102 Z', S, C.putz, { sw: 2.4 });
  P('M137 100 L138 73 L152 73 L150 100 Z', S, '#fff', { stroke: null, op: 0.4 });
  const tb = { stroke: C.woodD, sw: 2.4, cap: 'butt' };
  P('M137 86 H208 M150 71 V102 M172 71 V102 M194 71 V102', S, null, tb);
  P('M137 86 L150 74 M208 86 L194 74', S, null, { stroke: C.woodD, sw: 2 });
  // Fenster und Mehltür
  P('M158 78 H168 V92 H158 Z', S, '#bfe3e6', { sw: 1.8 }); P('M163 78 V92 M158 85 H168', S, null, { stroke: INK, sw: 1.2 });
  P('M153 78 H157 V92 H153 Z M169 78 H173 V92 H169 Z', S, C.leaf, { sw: 1.4 });
  P('M180 70 H192 V86 H180 Z', S, C.woodL, { sw: 1.8 }); P('M186 70 V86', S, null, { stroke: C.woodD, sw: 1.2 }); // Ladeluke
  P('M181 128 V112 Q181 104 190 104 Q199 104 199 112 V128 Z', S, C.woodL, { sw: 2.2 }); P('M190 104 V128 M181 116 H199', S, null, { stroke: C.woodD, sw: 1.2 }); S.circ(195, 118, 1, C.gelb, { stroke: INK, sw: 0.8 });
  // Dach
  P('M126 74 Q131 54 146 36 Q150 30 154 26 L190 26 Q194 30 198 36 Q213 54 218 74 Q172 82 126 74 Z', S, C.roof, { sw: 2.8 });
  P('M130 72 Q135 54 148 38 L160 30 L158 40 Q150 54 148 72 Z', S, C.roofL, { stroke: null, op: 0.7 });
  [0.35, 0.66].forEach((k) => P(`M${f(128 + 8 * k)} ${f(74 - 46 * k)} Q172 ${f(78 - 46 * k)} ${f(216 - 8 * k)} ${f(74 - 46 * k)}`, S, null, { stroke: C.roofD, sw: 1.6, op: 0.85 }));
  for (let k = 0; k < 9; k++) { const rx = 140 + k * 9 + (k % 2) * 3; P(`M${rx} 72 q0 -5 1 -9`, S, null, { stroke: C.roofD, sw: 1.2, op: 0.5 }); }
  // Schornstein
  P('M184 34 V14 H196 V34 Z', S, C.stone, { sw: 2 }); P('M182 14 H198 V10 H182 Z', S, C.stoneD, { sw: 1.5 });
  anim(S, 'rauch-faden', 190, 9, 'rise', { phase_s: -1.5 });
  // Mehlsäcke
  [[207, 126, 1], [214, 127, 0.85]].forEach(([x, y, s]) => { P(`M${x - 6 * s} ${y} Q${x - 8 * s} ${y - 9 * s} ${x - 3 * s} ${y - 12 * s} L${x + 3 * s} ${y - 12 * s} Q${x + 8 * s} ${y - 9 * s} ${x + 6 * s} ${y} Z`, S, C.cream, { sw: 1.8 }); P(`M${x - 3 * s} ${y - 12 * s} q3 -3 6 0`, S, null, { stroke: INK, sw: 1.4 }); });
  // Wassertrog und Mühlrad-Halterung (links, über dem Fluss)
  P('M96 76 H134 V82 H96 Z', S, C.woodL, { sw: 1.8 }); P('M100 82 V96 M126 82 V96', S, null, { stroke: C.woodD, sw: 2.2 });
  P('M98 119 H136 V124 H98 Z', S, C.woodD, { sw: 1.6 });
  S.ell(120, 118, 18, 4, '#ffffff', { op: 0.55 }); S.ell(112, 119, 8, 2.4, '#ffffff', { op: 0.7 }); // Schaum unter dem Rad
}
// Mühlrad: gleich wie Figur muehlrad.svg, Standbild damit die Szene auch ohne Bewegung vollständig ist wird NICHT in die Szene gemalt (Figur, animiert)

// ---- Findling mit Wegweiser ([8,1]; Fuß y=127) ----
export function findling(S) {
  shadow(S, 352, 128, 22, 4.5);
  S.add(prop('fels', 346, 127, 1.35));
  S.add(prop('fels', 366, 128, 0.8));
  // Wegweiser-Pfosten hinter dem Stein
  P('M352 112 L353 78', S, null, { stroke: INK, sw: 6.2 }); P('M352 112 L353 78', S, null, { stroke: C.woodL, sw: 3.4 });
  P('M353 86 L378 83 L385 89 L378 95 L353 98 Z', S, C.plank, { sw: 2 }); P('M358 88 H372 M358 92 H368', S, null, { stroke: C.woodD, sw: 1.3 });
  P('M353 74 L329 76 L322 81 L329 86 L353 85 Z', S, C.woodL, { sw: 2 }); P('M334 79 q4 -2 8 0 q4 2 8 0', S, null, { stroke: C.woodD, sw: 1.3 });
  // Moos und Blümchen am Fuß
  S.ell(338, 125, 7, 2.6, C.leafL, { op: 0.85 }); [[330, 128, C.white], [372, 127, C.gelb], [366, 130, C.pink]].forEach(([x, y, c]) => flower(S, x, y, c, 1.8));
}

// ---- Lindenmutter ([14,0] [15,0] [14,1] [15,1]; Fuß (650,126)): große Linde, Krone ragt in den oberen Rand ----
export function linde(S) {
  const cx = 650, fy = 126;
  shadow(S, cx + 2, fy + 2, 50, 7.5);
  // Wurzeln und Stamm (kräftig, leicht gedreht, mit Höhle)
  P(`M${cx - 20} ${fy + 1} Q${cx - 11} ${fy - 6} ${cx - 10} ${fy - 20} Q${cx - 13} ${fy - 42} ${cx - 8} ${fy - 60} L${cx + 9} ${fy - 60} Q${cx + 13} ${fy - 40} ${cx + 10} ${fy - 20} Q${cx + 11} ${fy - 6} ${cx + 22} ${fy + 1} Q${cx} ${fy + 5} ${cx - 20} ${fy + 1} Z`, S, '#7a4d27', { sw: 2.8 });
  P(`M${cx - 15} ${fy - 2} Q${cx - 8} ${fy - 10} ${cx - 7} ${fy - 24} Q${cx - 9} ${fy - 44} ${cx - 5} ${fy - 58} L${cx - 1} ${fy - 58} Q${cx - 4} ${fy - 40} ${cx - 3} ${fy - 22} Q${cx - 3} ${fy - 8} ${cx - 8} ${fy - 1} Z`, S, '#a06a38', { stroke: null, op: 0.8 });
  P(`M${cx + 1} ${fy - 6} Q${cx - 4} ${fy - 8} ${cx - 4} ${fy - 15} Q${cx} ${fy - 21} ${cx + 5} ${fy - 15} Q${cx + 5} ${fy - 8} ${cx + 1} ${fy - 6} Z`, S, '#3b2210', { sw: 1.6 });
  P(`M${cx + 5} ${fy - 38} q4 -3 6 -1 M${cx - 8} ${fy - 30} q-3 -4 -1 -8`, S, null, { stroke: '#5a371b', sw: 1.4, op: 0.8 });
  // Äste (Schaukel-Ast rechts nach links)
  P(`M${cx - 6} ${fy - 56} Q${cx - 26} ${fy - 66} ${cx - 34} ${fy - 76}`, S, null, { stroke: INK, sw: 8 }); P(`M${cx - 6} ${fy - 56} Q${cx - 26} ${fy - 66} ${cx - 34} ${fy - 76}`, S, null, { stroke: '#7a4d27', sw: 4.4 });
  P(`M${cx + 6} ${fy - 56} Q${cx + 24} ${fy - 68} ${cx + 32} ${fy - 80}`, S, null, { stroke: INK, sw: 8 }); P(`M${cx + 6} ${fy - 56} Q${cx + 24} ${fy - 68} ${cx + 32} ${fy - 80}`, S, null, { stroke: '#7a4d27', sw: 4.4 });
  // Krone: viele Büschel, hinten dunkel, vorne hell, Kontur nur außen
  const lobes = [[-46, -72, 26, 0], [46, -74, 26, 0], [0, -98, 32, 0], [-30, -96, 26, 0], [34, -98, 26, 0], [-58, -88, 20, 0],
    [-34, -64, 24, 1], [30, -68, 24, 1], [0, -78, 30, 1], [-52, -80, 20, 1], [52, -86, 20, 1], [-14, -104, 24, 1], [20, -108, 22, 1],
    [-24, -88, 20, 2], [18, -92, 20, 2], [-4, -112, 18, 2], [38, -84, 16, 2], [-44, -74, 15, 2]];
  const col = ['#3d9a45', '#56b552', '#8fd35a'];
  lobes.forEach(([dx, dy, r, k]) => S.circ(cx + dx, fy + dy, r + 2.6, INK));
  lobes.forEach(([dx, dy, r, k]) => S.circ(cx + dx, fy + dy, r, col[k]));
  lobes.filter((l) => l[3] === 2).forEach(([dx, dy, r]) => S.ell(cx + dx - r * 0.25, fy + dy - r * 0.35, r * 0.5, r * 0.28, '#d5f5a0', { op: 0.8 }));
  // Lindenblätter (herzförmig) und helle Blüten im Laub
  const heart = (x, y, s) => P(`M${f(x)} ${f(y + 4 * s)} Q${f(x - 6 * s)} ${f(y)} ${f(x - 3.4 * s)} ${f(y - 3 * s)} Q${f(x - 0.6 * s)} ${f(y - 4.4 * s)} ${f(x)} ${f(y - 1.6 * s)} Q${f(x + 0.6 * s)} ${f(y - 4.4 * s)} ${f(x + 3.4 * s)} ${f(y - 3 * s)} Q${f(x + 6 * s)} ${f(y)} ${f(x)} ${f(y + 4 * s)} Z`, S, '#7ac852', { stroke: 'rgba(43,26,16,.5)', sw: 0.9 });
  [[-40, -66], [-18, -78], [12, -70], [38, -72], [-8, -94], [26, -100], [-34, -98], [4, -112], [-52, -84], [50, -88]].forEach(([dx, dy], i) => heart(cx + dx, fy + dy, 1.2 + (i % 3) * 0.2));
  [[-30, -60], [-6, -70], [24, -62], [44, -78], [-22, -104], [10, -96]].forEach(([dx, dy], i) => flower(S, cx + dx, fy + dy, C.white, 1.7));
  // Baumhaus-Vogelhaus am Stamm
  P(`M${cx + 12} ${fy - 50} h12 v10 h-12 Z`, S, C.woodL, { sw: 1.6 }); S.circ(cx + 18, fy - 45, 2, INK); P(`M${cx + 10} ${fy - 50} l8 -7 l8 7 Z`, S, C.roof, { sw: 1.6 });
  // Bank unter der Linde
  P(`M${cx - 26} ${fy + 2} H${cx + 24} V${fy - 6} H${cx - 26} Z`, S, C.woodL, { sw: 1.8 }); P(`M${cx - 22} ${fy + 2} V${fy + 8} M${cx + 20} ${fy + 2} V${fy + 8}`, S, null, { stroke: INK, sw: 3 });
  P(`M${cx - 24} ${fy - 6} Q${cx} ${fy - 11} ${cx + 22} ${fy - 6}`, S, null, { stroke: C.woodD, sw: 2 });
  // Blumenring und Marienkäfer
  [[-36, 6, C.pink], [-28, 9, C.white], [30, 8, C.gelb], [38, 5, C.pink], [-2, 9, C.white], [12, 10, C.gelb]].forEach(([dx, dy, c]) => flower(S, cx + dx, fy + dy, c, 2));
}

// ---- Bienenstand ([18,6]; Fuß y=326) ----
export function bienenstand(S) {
  shadow(S, 792, 327, 22, 4.5);
  // Holzbock
  P('M772 312 H812 V318 H772 Z', S, C.woodL, { sw: 2 }); P('M776 318 V327 M808 318 V327', S, null, { stroke: INK, sw: 4 }); P('M776 318 V327 M808 318 V327', S, null, { stroke: C.woodD, sw: 2 });
  const skep = (x, y, s) => { P(`M${x - 8 * s} ${y} Q${x - 10 * s} ${y - 12 * s} ${x - 3 * s} ${y - 17 * s} Q${x} ${y - 21 * s} ${x + 3 * s} ${y - 17 * s} Q${x + 10 * s} ${y - 12 * s} ${x + 8 * s} ${y} Z`, S, C.stroh, { sw: 2 }); P(`M${x - 8 * s} ${y - 6 * s} Q${x} ${y - 4 * s} ${x + 8 * s} ${y - 6 * s} M${x - 6.5 * s} ${y - 12 * s} Q${x} ${y - 10 * s} ${x + 6.5 * s} ${y - 12 * s}`, S, null, { stroke: C.strohD, sw: 1.3 }); S.ell(x, y - 4 * s, 2.6 * s, 3 * s, INK); P(`M${x - 6 * s} ${y - 15 * s} q2 -3 5 -4`, S, null, { stroke: '#fff3d2', sw: 1.6, op: 0.7 }); };
  skep(783, 312, 1); skep(802, 312, 0.9); skep(793, 302, 0.62);
  // Blumen um den Stand
  [[772, 330, C.pink], [780, 332, C.gelb], [803, 332, C.white], [813, 329, C.pink], [790, 333, C.gelb]].forEach(([x, y, c]) => { P(`M${x} ${y} v-6`, S, null, { stroke: INK, sw: 2.4 }); P(`M${x} ${y} v-6`, S, null, { stroke: C.leaf, sw: 1.2 }); flower(S, x, y - 7, c, 2.4); });
}

// ---- Kirschbaum in Blüte ([12,12]; Fuß (550,566)) ----
export function kirsche(S) {
  S.ell(558, 567, 24, 5.5, C.shade);
  S.add(prop('laubbaum', 550, 566, 1.0, BLOSSOM));
  [[534, 568, 5], [566, 569, 4], [552, 572, 6], [544, 574, 3], [572, 574, 3]].forEach(([x, y, r], i) => S.ell(x, y, r * 1.5, r * 0.55, i % 2 ? C.pinkL : C.pink, { op: 0.9 }));
}

// ---- Schafkoppel ([7,12] [8,12] [7,13] [8,13]; Fläche x 330..410, y 530..610) ----
export function koppel(S) {
  const x0 = 332, x1 = 408, y0 = 536, y1 = 604;
  S.ell((x0 + x1) / 2, (y0 + y1) / 2 + 2, 42, 36, C.gL, { op: 0.55 });
  const sheep = (x, y, s, dir = 1, lamb = false) => {
    S.ell(x + 2, y + 2, 11 * s, 3 * s, C.shade);
    P(`M${x - 4 * s * dir} ${y - 1} v${4 * s} M${x + 4 * s * dir} ${y - 1} v${4 * s}`, S, null, { stroke: INK, sw: 2.6 });
    [[0, -8, 9], [-6, -6, 6.6], [6, -7, 6.8], [-2, -13, 6], [4, -12, 5.6]].forEach(([dx, dy, r]) => S.circ(x + dx * s, y + dy * s, r * s, C.wool, { stroke: INK, sw: 1.5 }));
    S.circ(x + 1 * s, y - 9 * s, 6 * s, C.wool); S.path(`M${x - 5 * s} ${y - 7 * s} q4 3 9 0`, null, { stroke: C.woolD, sw: 1.4 });
    // Kopf
    S.ell(x + 10 * s * dir, y - 8 * s, 4.4 * s, 3.6 * s, '#5b4a3a', { stroke: INK, sw: 1.4 }); S.circ(x + 11.5 * s * dir, y - 9 * s, 0.8 * s, '#fff'); S.ell(x + 7 * s * dir, y - 12 * s, 2 * s, 1.2 * s, '#5b4a3a', { stroke: INK, sw: 1 });
  };
  sheep(352, 566, 1, 1); sheep(386, 556, 0.92, -1); sheep(372, 592, 0.95, 1); sheep(398, 590, 0.62, -1, true);
  tuft(S, 344, 598, 1, C.gDD); tuft(S, 392, 574, 1, C.gDD);
  // Zaun: Pfosten und zwei Latten, leicht schief
  const post = (x, y, h = 20) => { P(`M${f(x)} ${f(y)} v${-h}`, S, null, { stroke: INK, sw: 6 }); P(`M${f(x)} ${f(y)} v${-h}`, S, null, { stroke: C.woodL, sw: 3.2 }); S.circ(x, y - h, 2.6, C.woodL, { stroke: INK, sw: 1.4 }); };
  const rail = (xa, ya, xb, yb, h) => [h, h * 0.5].forEach((hh) => { const d = `M${f(xa)} ${f(ya - hh)} Q${f((xa + xb) / 2)} ${f((ya + yb) / 2 - hh + 1.6)} ${f(xb)} ${f(yb - hh)}`; P(d, S, null, { stroke: INK, sw: 5.2 }); P(d, S, null, { stroke: C.plank, sw: 2.6 }); });
  // hintere Seite
  rail(x0, y0, x1, y0 - 1, 15); [x0, 357, 382, x1].forEach((x, i) => post(x, y0 - (i % 2)));
  // linke und rechte Seite (senkrecht)
  const side = (x) => { for (let y = y0; y < y1; y += 17) { const d = `M${x} ${y} L${x + 0.6} ${Math.min(y + 17, y1)}`; } P(`M${x} ${y0 - 14} Q${x - 2} ${(y0 + y1) / 2 - 14} ${x} ${y1 - 14}`, S, null, { stroke: INK, sw: 5.2 }); P(`M${x} ${y0 - 14} Q${x - 2} ${(y0 + y1) / 2 - 14} ${x} ${y1 - 14}`, S, null, { stroke: C.plank, sw: 2.6 }); };
  side(x0); side(x1);
  post(x0, 570); post(x1, 570);
  // Tor vorn offen: zwei Pfosten und halbe Latten
  rail(x0, y1, 356, y1, 15); rail(384, y1, x1, y1, 15);
  [x0, 356, 384, x1].forEach((x, i) => post(x, y1 + (i % 2) * 0.6));
  // Futtertrog
  P('M340 600 H358 L356 606 H342 Z', S, C.woodL, { sw: 1.6 }); P('M342 600 q8 -4 14 0', S, null, { stroke: C.stroh, sw: 2.4 });
}

// ---- Torturm Nord ([19,10]; Fuß (830,488)) und Wachhaus Süd ([19,12]; Fuß (830,568)) = Lindentor ----
export function lindentor(S) {
  // Wachhaus Süd (niedrig, damit der Weg frei bleibt)
  shadow(S, 836, 570, 28, 5);
  P('M812 568 L813 546 L849 546 L850 568 Q830 572 812 568 Z', S, C.putz, { sw: 2.4 });
  P('M813 566 L814 548 L822 548 L821 566 Z', S, '#fff', { stroke: null, op: 0.45 });
  P('M812 556 H850 M826 546 V568 M838 546 V568', S, null, { stroke: C.woodD, sw: 2.2, cap: 'butt' });
  P('M820 568 V558 Q820 553 825 553 Q830 553 830 558 V568 Z', S, C.woodL, { sw: 1.8 });
  P('M836 551 H846 V560 H836 Z', S, '#bfe3e6', { sw: 1.6 }); P('M841 551 V560 M836 555.5 H846', S, null, { stroke: INK, sw: 1 });
  P('M806 548 Q812 540 822 532 L840 532 Q850 540 856 548 Q831 553 806 548 Z', S, C.blueRoof, { sw: 2.6 });
  P('M809 546 Q814 540 823 534 L828 534 Q822 542 820 548 Z', S, C.blueRoofL, { stroke: null, op: 0.7 });
  P('M814 543 Q831 546 849 543', S, null, { stroke: C.blueRoofD, sw: 1.5, op: 0.8 });
  // Laterne am Wachhaus und Kiste
  P('M818 546 v-4', S, null, { stroke: INK, sw: 1.4 });
  P('M811 573 H824 V565 H811 Z', S, C.woodL, { sw: 1.6 }); P('M811 569 H824', S, null, { stroke: C.woodD, sw: 1 });
  // Torturm Nord
  shadow(S, 836, 490, 28, 5);
  P('M811 488 Q809 440 812 402 L850 402 Q853 440 851 488 Q831 493 811 488 Z', S, C.stone, { sw: 2.6 });
  P('M813 486 Q811 440 814 404 L824 404 Q821 440 823 486 Z', S, '#fff', { stroke: null, op: 0.35 });
  [[814, 420, 22], [820, 436, 26], [814, 452, 22], [822, 468, 24], [816, 480, 20], [832, 416, 14]].forEach(([x, y, w]) => P(`M${x} ${y} h${w}`, S, null, { stroke: C.stoneD, sw: 1.3, op: 0.75 }));
  P('M812 488 H850 V482 H812 Z', S, C.stoneD, { stroke: null, op: 0.45 });
  // Zinnen
  P('M806 404 H856 V396 H850 V388 H842 V396 H834 V388 H826 V396 H818 V388 H810 V396 H806 Z', S, C.stoneL, { sw: 2.4 });
  P('M810 388 H818 M826 388 H834 M842 388 H850', S, null, { stroke: INK, sw: 0.1, op: 0 });
  // Tür, Schießscharte, Banner
  P('M822 488 V472 Q822 465 831 465 Q840 465 840 472 V488 Z', S, C.woodL, { sw: 2.2 }); P('M831 465 V488 M822 478 H840', S, null, { stroke: C.woodD, sw: 1.2 }); S.circ(836, 480, 1, C.gelb, { stroke: INK, sw: 0.8 });
  P('M829 424 q2 -7 4 0 v10 q-2 3 -4 0 Z', S, INK);
  // Torbanner mit Lindenblatt
  P('M818 436 H846 V462 L832 456 L818 462 Z', S, C.cream, { sw: 2 });
  P('M832 442 Q841 446 840 452 Q836 458 832 458 Q828 458 824 452 Q823 446 832 442 Z', S, C.leaf, { sw: 1.4 }); P('M832 444 V457', S, null, { stroke: C.leafD, sw: 1 });
  P('M818 436 q14 -5 28 0', S, null, { stroke: INK, sw: 2.4 });
  // Spitzdach
  P('M802 400 L831 352 L860 400 Q831 408 802 400 Z', S, C.roof, { sw: 2.8 });
  P('M806 398 L828 358 L830 360 L818 402 Z', S, C.roofL, { stroke: null, op: 0.7 });
  P('M812 390 Q831 394 850 390 M820 376 Q831 379 842 376', S, null, { stroke: C.roofD, sw: 1.5, op: 0.85 });
  P('M831 352 V332', S, null, { stroke: INK, sw: 3 }); S.circ(831, 351, 2.6, C.gelb, { stroke: INK, sw: 1.2 });
}
