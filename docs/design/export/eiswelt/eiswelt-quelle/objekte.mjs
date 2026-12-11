// Hindernisse im Feld (Eiswelt neu "Eishafen Frostmark"). Aufbauten ragen nach oben, Fußpunkte liegen auf den Hindernis-Kacheln.
import { MODE, FIRE, C, INK, f, rng, P, shadow, haube, zapfen, sparkle, prop, tanne, fels, kristall, anim, halo } from './lib.mjs';
import { haus, fass, kiste, fisch, robbe, hund, schlitten, eisblock, person } from './teile.mjs';
import { BAY_D, smooth } from './boden.mjs';

// ---- Der Alte Berg: Gletscherzunge, Kacheln [1,0] [2,0] [1,1] [2,1] [2,2] ----
export function alterBerg(S) {
  const r = rng(12);
  S.ell(130, 176, 60, 8, C.shade);
  // Geröll am Fuß
  [[72, 172, 6], [172, 178, 6], [100, 180, 4]].forEach(([x, y, s]) => eisblock(S, x, y, s * 1.4, C.i1));
  // Gesamtkörper: zwei Gipfel auf breitem Sockel, Licht von links oben
  const body = 'M76 168 C68 150 72 126 82 108 L90 84 L98 64 L106 40 L116 16 L128 -4 L136 14 L142 30 L150 22 L158 32 L166 50 L172 70 C181 92 183 120 179 146 C177 160 172 171 164 175 Q120 182 76 168 Z';
  S.path(body, C.i2, { sw: 3 });
  S.path('M128 -4 L116 16 L106 40 L98 64 L90 84 L82 108 C72 126 68 150 76 168 Q100 176 124 177 L127 142 L131 100 L134 40 Z', C.i0, { stroke: null });
  S.path('M134 40 L131 100 L127 142 L124 177 Q150 178 164 175 C172 171 177 160 179 146 C183 120 181 92 172 70 L166 50 L158 32 L150 22 L142 30 L136 14 Z', C.i1, { stroke: null, op: 0.65 });
  S.path('M150 22 L158 32 L166 50 L172 70 C181 92 183 120 179 146 L160 128 L150 84 L146 50 Z', C.i3, { stroke: null, op: 0.6 });
  S.path('M98 64 L112 72 L108 100 L82 108 L90 84 Z', C.i1, { stroke: null, op: 0.55 });
  S.path(body, null, { sw: 3 });
  S.path('M128 -4 L134 40 L131 100 L127 142 L124 177', null, { stroke: C.i3, sw: 1.8 });
  S.path('M116 16 L120 52 L112 72 M142 30 L146 50 L160 128 M98 64 L112 72', null, { stroke: C.i3, sw: 1.4, op: 0.9 });
  S.path('M100 128 l8 -14 l-3 -10 M162 140 l-8 -16 l4 -14', null, { stroke: C.i4, sw: 2.2, op: 0.8 });
  S.path('M92 100 L104 52 M152 70 L168 104 M112 80 L116 120', null, { stroke: '#ffffff', sw: 3.4, op: 0.8 });
  S.path('M110 26 L128 -4 L138 18 Q133 11 129 17 Q125 9 120 19 Q114 12 110 26 Z', C.s0, { sw: 2 });
  S.path('M142 32 L150 22 L160 34 Q154 30 150 36 Q146 30 142 32 Z', C.s0, { sw: 1.8 });
  haube(S, 80, 126, 108, 5); haube(S, 150, 180, 92, 4); haube(S, 84, 124, 66, 3);
  zapfen(S, 78, 126, 171, 9, 8, 5); zapfen(S, 130, 176, 174, 8, 7, 6);
  [[112, 24], [150, 82], [96, 100]].forEach(([x, y]) => sparkle(S, x, y, 3.6));
}

// ---- Kristallgrotte [0,4] [1,4] [0,5] [1,5]: Eishügel mit leuchtender Höhle ----
export function grotte(S) {
  S.ell(92, 296, 56, 8, C.shade);
  const hill = 'M38 296 C34 252 46 214 80 204 C112 196 138 230 140 296 Z';
  S.path(hill, C.rockL, { sw: 3 });
  S.path('M80 204 C112 196 138 230 140 296 L112 296 C112 250 104 226 80 204 Z', C.rock, { stroke: null, op: 0.7 });
  S.path('M38 296 C34 252 46 214 80 204 C60 232 54 262 56 296 Z', '#e6f0f8', { stroke: null, op: 0.9 });
  S.path(hill, null, { sw: 3 });
  // Schneekappe
  S.path('M46 236 C50 218 62 208 80 204 C100 200 118 210 128 228 Q118 222 112 228 Q104 218 96 226 Q88 216 80 224 Q70 216 62 226 Q54 220 46 236 Z', C.s0, { sw: 2 });
  // Höhlenmund
  S.path('M62 296 C60 264 70 244 90 244 C110 244 118 266 116 296 Z', '#244a78', { sw: 3 });
  S.path('M70 296 C70 270 78 254 90 254 C102 254 108 270 108 296 Z', '#3b78b0', { stroke: null, op: 0.8 });
  // Leuchten (kleines Stimmungslicht, kein Flächenlicht)
  halo(S, 90, 276, 17, '#9fe8ff', 1.1);
  S.add(prop('kristall', 80, 296, 0.62)); S.add(prop('kristall', 100, 297, 0.5)); S.add(prop('kristall', 90, 286, 0.36));
  zapfen(S, 63, 116, 247, 8, 9, 8);
  // Eisbrocken, Schneefelsen davor
  kristall(S, 50, 300, 0.9); kristall(S, 136, 301, 0.8);
  fels(S, 40, 301, 1); fels(S, 128, 304, 0.9);
  [[60, 232], [126, 250]].forEach(([x, y]) => sparkle(S, x, y, 3.2));
}

// ---- Tannenhain [6,3] [7,3] [6,4] ----
export function hain(S) {
  const T = [[300, 206, 0.9], [322, 248, 1.05], [346, 196, 1.0], [366, 214, 0.8], [338, 232, 0.9]];
  T.sort((a, b) => a[1] - b[1]).forEach(([x, y, s]) => tanne(S, x, y, s));
  fels(S, 296, 250, 1); fels(S, 360, 240, 0.9);
  // Schneehasen-Spuren
  S.path('M302 254 l4 -2 M310 252 l4 -2 M318 253 l4 -2', null, { stroke: C.s3, sw: 1.2, op: 0.8 });
}

// ---- Eisfischer-Hütte "Käptns Loch" [11,3] [12,3] [11,4] [12,4] ----
export function fischerhuette(S) {
  // blanke Eisfläche mit Fischloch, zwei Meter Rundgang freigeschaufelt
  S.ell(532, 218, 56, 36, C.s3, { op: 0.45 });
  S.ell(530, 216, 52, 33, C.sea, { stroke: INK, sw: 2.2 });
  S.ell(520, 208, 36, 20, C.seaL, { op: 0.8 });
  P('M494 224 l14 -6 l10 5 M548 226 l10 -8 l6 6', S, null, { stroke: C.i4, sw: 1.3, op: 0.7 });
  P('M500 206 l22 -7 M538 232 l16 -4', S, null, { stroke: '#ffffff', sw: 2.4, op: 0.8 });
  // Fischloch: offenes Wasser im Eis
  S.ell(556, 236, 11, 5.4, C.i0, { stroke: INK, sw: 2 }); S.ell(556, 236.4, 8.4, 3.6, C.water, { stroke: INK, sw: 1.2 }); S.ell(554, 235.4, 3.4, 1.2, C.waterL);
  P('M560 232 q3 -10 6 -24', S, null, { stroke: INK, sw: 1.2 }); // Angelschnur
  // Eimer mit Fang und Sitzkiste
  kiste(S, 498, 244, 0.9, C.plank, true);
  // die Hütte
  haus(S, 522, 230, 62, 32, C.woodL, C.red, { roofH: 26, doorX: -12, winX: 16, winS: 9, chX: 16 });
  // Antenne/Banner: Fisch-Wimpel
  P('M498 186 V168 L512 173 L498 178', S, C.blueL, { sw: 1.4 });
  // Stapel Fisch am Gestell
  P('M486 232 V210 M504 232 V210 M484 214 H506', S, null, { stroke: INK, sw: 3.6 }); P('M486 232 V210 M504 232 V210 M484 214 H506', S, null, { stroke: C.woodL, sw: 1.8 });
  [[490, 220], [496, 222], [501, 220]].forEach(([x, y], i) => { P(`M${x} ${214} V${y + 4}`, S, null, { stroke: INK, sw: 0.7 }); fisch(S, x, y + 7, Math.PI / 2, 0.58, i % 2 ? C.fish : '#b9c8d4'); });
  // Rauch, kleine Laterne
  S.circ(547, 208, 6, C.light, { op: 0.14 });
  // Fußspuren Richtung Süd
  [[512, 248], [518, 254], [510, 258]].forEach(([x, y]) => S.ell(x, y, 2, 3, C.s3, { op: 0.8 }));
  if (MODE.nm) S.add(prop('eisloch', 570, 252, 0.5)); // Prop eisloch (Albtraum: das Loch schaut zurück)
}

// ---- Robbenfelsen [15,5] [16,5] ----
export function robbenfelsen(S) {
  S.ell(692, 296, 46, 7, C.shade);
  // Eisscholle als Sockel
  S.ell(690, 290, 44, 11, C.i0, { stroke: INK, sw: 2.2 }); S.ell(690, 293, 44, 11, C.i2, { op: 0.5 });
  // Felsen
  S.path('M654 288 C650 270 660 256 676 252 C690 248 704 256 710 270 C720 262 732 266 734 282 L730 292 Q690 298 654 288 Z', C.rock, { sw: 2.6 });
  S.path('M662 270 L676 254 L690 252 L684 268 L668 284 Z', C.rockL, { stroke: null, op: 0.9 });
  S.path('M706 270 C716 264 728 268 731 282 L714 288 Z', C.rockD, { stroke: null, op: 0.5 });
  haube(S, 664, 698, 256, 5); haube(S, 710, 732, 268, 3);
  robbe(S, 676, 246, 1.3, 1); robbe(S, 714, 262, 1.1, -1, '#a09a94', '#d8d3ce'); robbe(S, 690, 292, 1.25, 1, '#7f7c7c', '#bfbab6'); robbe(S, 728, 294, 0.9, -1);
  fisch(S, 664, 296, 0.4, 0.6);
  sparkle(S, 740, 276, 3);
}

// ---- Hundeschlitten-Station [11,9] [12,9] ----
export function hundestation(S) {
  S.ell(530, 446, 52, 9, C.s3, { op: 0.4 });
  // Verankerungspfosten
  P('M566 430 V404', S, null, { stroke: INK, sw: 5 }); P('M566 430 V404', S, null, { stroke: C.woodL, sw: 2.6 });
  // Schlitten mit Fracht
  schlitten(S, 522, 438, 1.15);
  // Gespann: ein Hund steht, zwei sitzen, Zugleine zum Pfosten
  P('M544 430 Q556 428 566 430', S, null, { stroke: INK, sw: 1.2 });
  hund(S, 558, 444, 1.15, 1, '#7d8794'); hund(S, 546, 450, 1.05, 1, '#a9a49a', 'sitzt'); hund(S, 494, 447, 1.1, -1, '#8b7f76', 'sitzt');
  // Futterkiste
  kiste(S, 504, 428, 0.8, C.plank, true);
  P('M516 442 q6 -2 12 0', S, null, { stroke: C.s3, sw: 1.6 });
}

// ---- Frostbrecher (festgefrorenes Eisschiff) [6,11] [7,11] [8,11] [6,12] [7,12] [8,12] ----
export function frostbrecher(S) {
  S.ell(352, 566, 66, 10, C.shade);
  // Packeis um den Rumpf
  S.ell(350, 560, 62, 13, C.i0, { stroke: INK, sw: 2.6 }); S.ell(350, 563, 62, 11, C.i2, { op: 0.45 });
  [[298, 554, 9], [404, 558, 8], [388, 568, 7], [312, 568, 6]].forEach(([x, y, b]) => eisblock(S, x, y, b * 1.3, C.i1));
  S.add(prop('eisschiff', 350, 566, 1.5));
  // zusätzliche Aufbauten: Reling-Schnee, Laterne am Bug, Wimpel
  haube(S, 318, 382, 530, 5);
  P('M386 534 V520', S, null, { stroke: INK, sw: 2 });
  S.circ(386, 519, 3, C.light, { stroke: INK, sw: 1.3 }); halo(S, 386, 519, 11, C.lightD, 0.9);
  zapfen(S, 318, 384, 548, 9, 6, 22);
  // Landungssteg aus Planken
  P('M300 560 L320 548 L324 554 L306 566 Z', S, C.plank, { sw: 1.6 });
  P('M304 561 l14 -8 M308 564 l12 -8', S, null, { stroke: C.woodD, sw: 0.9 });
  sparkle(S, 330, 520, 3); sparkle(S, 376, 556, 2.6);
}
export function fasslager(S) {
  S.ell(432, 566, 26, 5, C.s3, { op: 0.5 });
  fass(S, 420, 556, 1.05, C.woodL); fass(S, 438, 560, 0.95, '#b98048'); fass(S, 430, 546, 0.9, C.woodL);
  kiste(S, 444, 548, 0.8, C.plank, true);
  haube(S, 414, 448, 530, 3);
}
export function eisernte(S) {
  S.ell(712, 566, 26, 5, C.s3, { op: 0.5 });
  eisblock(S, 700, 562, 17, C.i1); eisblock(S, 721, 563, 15, C.i2); eisblock(S, 710, 548, 15, C.i1); eisblock(S, 702, 535, 12, C.i0);
  // Eissäge lehnt am Stapel
  P('M724 566 L732 538', S, null, { stroke: INK, sw: 3.6 }); P('M724 566 L732 538', S, null, { stroke: C.woodL, sw: 1.6 });
  P('M730 540 L742 556', S, null, { stroke: INK, sw: 3 }); P('M730 540 L742 556', S, null, { stroke: C.gray, sw: 1.4 });
}

// ---- Hafenbucht: offenes Wasser rechts unten (Kacheln [18,11] [19,11] [17,12] [18,12] [19,12] [17..19,13]) ----
export function bucht(S) {
  S.path(BAY_D, null, { stroke: INK, sw: 9 }); S.path(BAY_D, null, { stroke: C.i0, sw: 6 });
  S.path(BAY_D, C.water, { stroke: INK, sw: 3 });
  const r = rng(61);
  [[800, 560, 70, 40, C.waterD, 0.55], [960, 600, 180, 50, C.waterD, 0.5], [1100, 520, 120, 40, C.waterD, 0.45], [900, 520, 40, 16, C.waterL, 0.3], [780, 596, 36, 14, C.waterL, 0.28]].forEach(([x, y, rx, ry, c, op]) => S.ell(x, y, rx, ry, c, { op }));
  for (let i = 0; i < 34; i++) { const x = 740 + r() * 520, y = 504 + r() * 156; if (x < 770 && y < 540) continue; S.path(`M${f(x)} ${f(y)} q7 -3 ${f(12 + r() * 10)} 0`, null, { stroke: C.waterL, sw: 1.8, op: 0.75 }); }
  // Schollen (Prop eisscholle) und kleine Insel (Prop schneeinsel)
  [[790, 590, 0.62], [826, 574, 0.5], [770, 540, 0.45]].forEach(([x, y, s]) => S.add(prop('eisscholle', x, y, s)));
  [[1010, 612, 0.95], [1160, 560, 0.7]].forEach(([x, y, s]) => S.add(prop('eisscholle', x, y, s)));
  S.add(prop('schneeinsel', 1100, 640, 0.9));
}

// ---- Frostfeuer-Turm [19,3] und Wachhütte [19,5] flankieren das Tor ----
export function frostfeuer(S) {
  S.ell(834, 208, 24, 5, C.shade);
  // Steinsockel und Schaft (leicht konisch)
  P('M814 208 Q812 190 816 160 L822 106 L846 106 L852 160 Q856 190 854 208 Q834 212 814 208 Z', S, C.stoneL, { sw: 2.6 });
  P('M836 106 L846 106 L852 160 Q856 190 854 208 Q846 210 840 210 Q844 180 842 150 Z', S, C.stone, { stroke: null, op: 0.9 });
  // Steinfugen
  for (const y of [118, 134, 150, 166, 182, 196]) P(`M${y > 150 ? 816 : 820} ${y} Q834 ${y + 1.6} ${y > 150 ? 852 : 848} ${y}`, S, null, { stroke: C.stoneD, sw: 0.9, op: 0.7 });
  P('M826 124 V134 M840 140 V150 M830 156 V166 M844 172 V182 M824 186 V196', S, null, { stroke: C.stoneD, sw: 0.9, op: 0.7 });
  // Tür
  P('M828 208 V196 Q834 188 840 196 V208 Z', S, C.woodD, { sw: 1.6 });
  // Galerie mit Geländer
  P('M810 106 Q834 111 858 106 L856 100 Q834 104 812 100 Z', S, C.wood, { sw: 2 });
  P('M814 100 V88 M826 102 V88 M834 102 V88 M842 102 V88 M854 100 V88 M812 88 Q834 91 856 88', S, null, { stroke: INK, sw: 2.4 });
  // Feuerschale + Flamme
  P('M822 88 Q834 94 846 88 L842 82 H826 Z', S, C.stoneD, { sw: 1.8 });
  halo(S, 834, 72, 22, FIRE(), 1.3);
  // Dach (Kupfer-Spitze) darüber? offene Laterne: nur Pfosten und Schneehaube
  P('M818 88 L822 50 M850 88 L846 50 M820 62 H848', S, null, { stroke: INK, sw: 3.4 }); P('M818 88 L822 50 M850 88 L846 50 M820 62 H848', S, null, { stroke: C.woodL, sw: 1.6 });
  P('M814 50 Q834 36 854 50 Q834 46 814 50 Z', S, C.redL, { sw: 2.2 }); haube(S, 816, 852, 48, 5);
  // Fahne: Frostmark-Wimpel (animiert, Figur fahne-frost)
  P('M834 38 V22', S, null, { stroke: INK, sw: 2.4 });
  anim(S, 'fahne-frost', 834, 22, 'wave', { phase_s: -0.4 });
  anim(S, MODE.nm ? 'flamme-kalt' : 'flamme', 834, 86, 'flacker', {});
  haube(S, 812, 856, 108, 3);
  zapfen(S, 812, 856, 110, 8, 6, 14);
}
export function wachhuette(S) {
  S.ell(836, 292, 24, 5, C.shade);
  haus(S, 832, 288, 32, 22, C.woodL, C.blue, { roofH: 20, roofD: C.blueD, roofL: C.blueL, doorX: -6, winX: 9, chX: 8, shutter: C.red });
  // Wachtposten-Banner
  P('M814 288 V262', S, null, { stroke: INK, sw: 3.4 }); P('M814 288 V262', S, null, { stroke: C.woodL, sw: 1.6 });
  P('M814 264 L828 268 L814 274 Z', S, C.red, { sw: 1.3 });
  fass(S, 850, 286, 0.62); 
}
export function alle(S) {
  alterBerg(S); grotte(S); hain(S); fischerhuette(S); robbenfelsen(S); hundestation(S); bucht(S); frostbrecher(S); fasslager(S); eisernte(S); frostfeuer(S); wachhuette(S);
}
