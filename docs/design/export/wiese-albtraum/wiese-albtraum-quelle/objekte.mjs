// Hindernisse im Feld und Bauten der Wiese im Albtraum: jede Form der Wiese neu steht an derselben Stelle, verfallen/verflucht.
// Geometrie (Fußpunkte, Kacheln) = wiese-v1-quelle/objekte.mjs; Farben kommen über C (Albtraum-Palette).
import { C, INK, LIGHT, f, rng, P, anim, shadow, flower, prop, tuft, halo } from './lib.mjs';
import { haus } from '../../zangenangriff/zangenangriff-b-quelle/objekte.mjs';
import { nm, augen, pilz, pilzGruppe, netz, insel, moosFaden, laterneGeist, fels } from './nacht.mjs';
export { haus };
const HAUS = { wall: C.putz, wallD: C.putzD, roof: C.roof, roofL: C.roofL, roofD: C.roofD, shutter: C.woodD, wreath: false, flowers: false, smoke: false, doorCol: C.woodD };
export function dorfHaus(S, cx, fy, w, o = {}) { return haus(S, cx, fy, w, { ...HAUS, ...o }); }
// Ein Fenster des Hauses leuchtet giftgrün (Position wie in haus(): x0 + w*k)
export function fensterLicht(S, cx, fy, w, k, o = {}) {
  const wx = cx - w / 2 + w * k, { s = 1 } = o;
  insel(S, wx, fy - 17, 13 * s, LIGHT.glow, 1.1);
  P(`M${f(wx - 7)} ${f(fy - 24)} H${f(wx + 7)} V${f(fy - 10)} H${f(wx - 7)} Z`, S, LIGHT.win, { sw: 2 });
  P(`M${f(wx - 7)} ${f(fy - 24)} L${f(wx - 1)} ${f(fy - 24)} L${f(wx - 7)} ${f(fy - 17)} Z`, S, LIGHT.core, { stroke: null, op: 0.7 });
  P(`M${f(wx)} ${f(fy - 24)} V${f(fy - 10)} M${f(wx - 7)} ${f(fy - 17)} H${f(wx + 7)}`, S, null, { stroke: INK, sw: 1.4 });
  P(`M${f(wx + 8)} ${f(fy - 24)} H${f(wx + 12)} L${f(wx + 11)} ${f(fy - 11)} H${f(wx + 8)} Z`, S, C.woodD, { sw: 1.4 });
}
const leuchte = (S, x, y, w, h, k = 1) => { // einzelnes leuchtendes Fenster (x,y = linke obere Ecke)
  insel(S, x + w / 2, y + h / 2, Math.max(w, h) * 0.9, LIGHT.glow, k * 0.6);
  P(`M${x} ${y} H${x + w} V${y + h} H${x} Z`, S, LIGHT.win, { sw: 1.8 }); P(`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`, S, null, { stroke: INK, sw: 1.2 });
};
const kraehe = (S, x, y, s = 1, dir = 1) => { // sitzende Krähe (Silhouette)
  S.ell(x, y - 4 * s, 5.6 * s, 3.8 * s, '#241c34', { stroke: INK, sw: 1.2 }); S.circ(x + 4.4 * s * dir, y - 8 * s, 2.6 * s, '#241c34', { stroke: INK, sw: 1.1 });
  P(`M${f(x + 6.6 * s * dir)} ${f(y - 8.4 * s)} l${f(3.6 * s * dir)} ${f(1 * s)} l${f(-3.4 * s * dir)} ${f(1 * s)} Z`, S, '#8a7aa0', { sw: 0.8 });
  P(`M${f(x - 5 * s * dir)} ${f(y - 4 * s)} l${f(-5 * s * dir)} ${f(2 * s)}`, S, null, { stroke: '#241c34', sw: 2.2 }); S.circ(x + 5.2 * s * dir, y - 8.4 * s, 0.7 * s, LIGHT.glow);
};

// ---- Lindenbach-Wassermühle, verfallen ([2,0] [3,0] [2,1] [3,1]; Fuß y=128, Mühlrad bei (118,97)) ----
export function muehle(S) {
  shadow(S, 176, 129, 44, 6);
  // Steinsockel mit Moos und Rissen
  P('M133 128 Q131 116 133 102 L209 102 Q211 116 209 128 Q171 132 133 128 Z', S, C.stone, { sw: 2.4 });
  [[140, 110], [158, 118], [176, 109], [194, 117], [150, 123], [186, 124]].forEach(([x, y]) => P(`M${x} ${y} h10`, S, null, { stroke: C.stoneD, sw: 1.3, op: 0.8 }));
  P('M135 126 L136 104 L150 104 L148 126 Z', S, C.stoneL, { stroke: null, op: 0.3 });
  P('M168 104 L172 112 L167 118 L171 126', S, null, { stroke: INK, sw: 1.5 }); // Riss
  S.ell(150, 126, 14, 3.2, C.mossD, { op: 0.85 }); S.ell(196, 104, 12, 2.6, C.moss, { op: 0.7 });
  // Fachwerk-Obergeschoss, rechts eingebrochen (Loch mit Lattenwerk)
  P('M135 102 L137 70 L207 70 L209 102 Z', S, C.putz, { sw: 2.4 });
  P('M137 100 L138 73 L152 73 L150 100 Z', S, C.stoneL, { stroke: null, op: 0.28 });
  const tb = { stroke: C.woodD, sw: 2.4, cap: 'butt' };
  P('M137 86 H208 M150 71 V102 M172 71 V102', S, null, tb);
  P('M137 86 L150 74', S, null, { stroke: C.woodD, sw: 2 });
  P('M185 72 L206 74 L208 100 L193 98 L196 90 L186 86 Z', S, '#161222', { sw: 1.8 });
  P('M188 76 L204 82 M190 90 L206 92 M194 73 L193 96', S, null, { stroke: C.wood, sw: 1.5, op: 0.9 });
  P('M194 71 V80', S, null, { stroke: C.woodD, sw: 2.4 }); // abgebrochener Pfosten
  // Fenster (grün erleuchtet) mit hängendem Laden, Ladeluke offen und schief
  leuchte(S, 158, 78, 10, 14, 1.2);
  P('M153 78 L156 78 L155 93 L152 90 Z', S, C.woodD, { sw: 1.4 }); P('M169 78 H173 L174 96 L170 92 Z', S, C.woodD, { sw: 1.4 });
  P('M180 70 H192 V86 H180 Z', S, '#161222', { sw: 1.8 }); P('M180 70 L172 78 L174 90 L180 86', S, C.woodL, { sw: 1.6 });
  // Tür: schief, einen Spalt offen, dahinter dunkel
  P('M181 128 V112 Q181 104 190 104 Q199 104 199 112 V128 Z', S, '#161222', { sw: 2.2 });
  P('M181 128 V112 Q181 105 188 104 L186 128 Z', S, C.woodL, { sw: 1.8 }); augen(S, 193, 116, 0.6, { glow: 0.7 });
  // Dach: eingesackt, Loch mit Sparren, Moos, Schindeln fehlen
  P('M126 74 Q131 54 146 36 Q150 30 154 26 L190 26 Q194 30 198 36 Q213 54 218 74 Q172 82 126 74 Z', S, C.roof, { sw: 2.8 });
  P('M130 72 Q135 54 148 38 L160 30 L158 40 Q150 54 148 72 Z', S, C.roofL, { stroke: null, op: 0.5 });
  [0.35, 0.66].forEach((k) => P(`M${f(128 + 8 * k)} ${f(74 - 46 * k)} Q172 ${f(78 - 46 * k)} ${f(216 - 8 * k)} ${f(74 - 46 * k)}`, S, null, { stroke: C.roofD, sw: 1.6, op: 0.85 }));
  P('M176 38 L194 34 L200 52 L190 62 L184 54 L178 58 Z', S, '#161222', { sw: 2 });
  P('M178 38 L186 58 M186 36 L186 56 M194 36 L190 60', S, null, { stroke: C.wood, sw: 1.6 });
  S.ell(150, 42, 10, 3, C.mossD, { op: 0.9 }); S.ell(144, 56, 8, 2.6, C.moss, { op: 0.6 }); S.ell(206, 62, 8, 2.4, C.mossD, { op: 0.9 });
  moosFaden(S, 140, 74, 3, 12); moosFaden(S, 200, 76, 3, 10); netz(S, 212, 70, 12, Math.PI * 0.55, { op: 0.8 });
  // Schornstein: abgebrochen
  P('M184 34 V20 L186 17 L189 21 L192 15 L196 20 V34 Z', S, C.stone, { sw: 2 });
  anim(S, 'rauch-faden-nacht', 190, 17, 'rise', { phase_s: -1.5 });
  // Mehlsäcke: einer geplatzt, Mehl am Boden
  S.ell(212, 129, 11, 2.4, C.pathLL, { op: 0.55 });
  P('M201 126 Q199 117 204 114 L210 114 Q215 117 213 126 Z', S, C.cream, { sw: 1.8 }); P('M203 114 l3 4 l3 -4', S, null, { stroke: INK, sw: 1.3 });
  P('M214 127 L222 124 Q224 120 220 118 L212 121 Z', S, C.cream, { sw: 1.6 });
  // Wassertrog und Halterung: Trog gebrochen
  P('M96 76 H118 L121 80 L115 82 L112 83 H96 Z', S, C.woodL, { sw: 1.8 }); P('M100 82 V96', S, null, { stroke: C.woodD, sw: 2.2 });
  P('M126 80 L134 76 V82 L128 84 Z', S, C.woodL, { sw: 1.6 });
  P('M98 119 H136 V124 H98 Z', S, C.woodD, { sw: 1.6 });
  S.ell(120, 118, 18, 4, C.fog, { op: 0.4 }); // Nebel unter dem Rad
}

// ---- Findling mit Wegweiser, verwittert ([8,1]; Fuß y=127) ----
export function findling(S) {
  shadow(S, 352, 128, 22, 4.5);
  S.add(prop('fels', 346, 127, 1.35));
  S.add(prop('fels', 366, 128, 0.8));
  S.ell(338, 125, 8, 2.6, C.mossD, { op: 0.9 }); S.ell(352, 112, 7, 2, C.moss, { op: 0.8 });
  // glimmendes Koboldzeichen im Stein
  P('M346 120 v-12 l4 4 l-4 4 M342 108 h8', S, null, { stroke: C.eye, sw: 1.6 }); insel(S, 347, 114, 10, LIGHT.glow, 0.7);
  // Wegweiser: Pfosten schief, ein Schild gebrochen am Boden, das andere hängt schräg mit einem Auge
  P('M352 112 L356 78', S, null, { stroke: INK, sw: 6.2 }); P('M352 112 L356 78', S, null, { stroke: C.woodL, sw: 3.4 });
  P('M355 84 L379 87 L385 93 L379 99 L355 96 Z', S, C.plank, { sw: 2 }); augen(S, 368, 91.5, 0.8, { glow: 0.8 });
  P('M356 74 L338 79 L333 83 L336 90 L350 86 Z', S, C.woodL, { sw: 2 });
  P('M376 126 L394 130 L392 136 L374 132 Z', S, C.woodL, { sw: 1.6 }); P('M378 129 l6 1', S, null, { stroke: C.woodD, sw: 1.2 });
  pilzGruppe(S, 328, 128, 0.9, 3); pilz(S, 372, 131, 0.7);
}

// ---- Lindenmutter, die Spuklinde ([14,0] [15,0] [14,1] [15,1]; Fuß (650,126)); Krone ragt in den oberen Rand ----
export function linde(S) {
  const cx = 650, fy = 126;
  shadow(S, cx + 2, fy + 2, 50, 7.5);
  // der Spukbaum selbst (alte Wiese-Albtraum-Form 1:1, Maßstab 1: Stamm und Wurzeln füllen die Kachelbreite)
  nm(S, 'twistedTreeEyes', cx, fy + 1, 1.0, false);
  augen(S, cx - 1, fy - 42, 1.9, { glow: 0.9 }); // Augen in der Stammhöhle
  // Bank (vor dem Stamm): morsch, ein Bein gebrochen, kippt
  P(`M${cx - 30} ${fy + 6} L${cx + 22} ${fy - 2} L${cx + 21} ${fy - 9} L${cx - 31} ${fy - 3} Z`, S, C.woodL, { sw: 1.8 });
  P(`M${cx - 26} ${fy + 6} V${fy + 11}`, S, null, { stroke: INK, sw: 3 }); P(`M${cx + 18} ${fy - 1} L${cx + 26} ${fy + 4}`, S, null, { stroke: INK, sw: 3 });
  P(`M${cx - 28} ${fy - 3} Q${cx - 4} ${fy - 11} ${cx + 21} ${fy - 8}`, S, null, { stroke: C.woodD, sw: 2 });

  // Schaukel-Ast: zusätzlicher Ast von der linken Astgabel
  P(`M${cx - 6} ${fy - 62} Q${cx - 26} ${fy - 68} ${cx - 36} ${fy - 74}`, S, null, { stroke: INK, sw: 9 }); P(`M${cx - 6} ${fy - 62} Q${cx - 26} ${fy - 68} ${cx - 36} ${fy - 74}`, S, null, { stroke: C.bark, sw: 5 });
  P(`M${cx - 34} ${fy - 73} l-4 -7 M${cx - 28} ${fy - 70} l-5 -8`, S, null, { stroke: C.bark, sw: 2.6 });
  moosFaden(S, cx - 22, fy - 66, 3, 14); moosFaden(S, cx + 30, fy - 78, 3, 12); moosFaden(S, cx + 52, fy - 70, 2, 10);
  // Vogelhaus am Stamm: schief, im Loch glimmen Augen
  P(`M${cx + 14} ${fy - 52} l11 3 l-2 10 l-11 -3 Z`, S, C.woodL, { sw: 1.6 }); S.circ(cx + 19, fy - 46, 2.3, '#161222', { stroke: INK, sw: 1 }); augen(S, cx + 19, fy - 46, 0.45, { glow: 0.5 });
  P(`M${cx + 12} ${fy - 51} l8 -8 l9 6 Z`, S, C.roof, { sw: 1.6 });
  // ein paar welke Lindenblätter (herzförmig) hängen noch, fahlviolett
  const heart = (x, y, s) => P(`M${f(x)} ${f(y + 4 * s)} Q${f(x - 6 * s)} ${f(y)} ${f(x - 3.4 * s)} ${f(y - 3 * s)} Q${f(x - 0.6 * s)} ${f(y - 4.4 * s)} ${f(x)} ${f(y - 1.6 * s)} Q${f(x + 0.6 * s)} ${f(y - 4.4 * s)} ${f(x + 3.4 * s)} ${f(y - 3 * s)} Q${f(x + 6 * s)} ${f(y)} ${f(x)} ${f(y + 4 * s)} Z`, S, '#6c5a8a', { stroke: 'rgba(43,26,16,.5)', sw: 0.9 });
  [[-40, -88], [-30, -70], [26, -96], [44, -76], [10, -114], [-14, -108], [52, -92]].forEach(([dx, dy], i) => heart(cx + dx, fy + dy, 1 + (i % 3) * 0.18));
  // Krähen auf den Ästen
  kraehe(S, cx + 38, fy - 100, 1.1, -1); kraehe(S, cx - 33, fy - 80, 1, 1);
  // Pilzring und Pilzgruppen am Fuß
  pilzGruppe(S, cx - 38, fy + 4, 1, 3); pilzGruppe(S, cx + 34, fy + 6, 0.9, 3); pilz(S, cx + 8, fy + 9, 0.7);
  [[-44, 12], [-20, 12], [20, 12], [46, 11]].forEach(([dx, dy], i) => flower(S, cx + dx, fy + dy, i % 2 ? C.pinkL : C.pink, 1.6));
}

// ---- Bienenstand, aufgebrochen ([18,6]; Fuß y=326) ----
export function bienenstand(S) {
  shadow(S, 792, 327, 22, 4.5);
  // Holzbock: schief, rechtes Bein gebrochen, die Platte hängt
  P('M772 311 L811 317 L810 323 L773 317 Z', S, C.woodL, { sw: 2 }); P('M776 317 V327', S, null, { stroke: INK, sw: 4 }); P('M776 317 V327', S, null, { stroke: C.woodD, sw: 2 });
  P('M806 322 L812 328', S, null, { stroke: INK, sw: 4 }); P('M806 322 L812 328', S, null, { stroke: C.woodD, sw: 2 });
  const skep = (x, y, s, o = {}) => { P(`M${x - 8 * s} ${y} Q${x - 10 * s} ${y - 12 * s} ${x - 3 * s} ${y - 17 * s} Q${x} ${y - 21 * s} ${x + 3 * s} ${y - 17 * s} Q${x + 10 * s} ${y - 12 * s} ${x + 8 * s} ${y} Z`, S, C.stroh, { sw: 2 }); P(`M${x - 8 * s} ${y - 6 * s} Q${x} ${y - 4 * s} ${x + 8 * s} ${y - 6 * s} M${x - 6.5 * s} ${y - 12 * s} Q${x} ${y - 10 * s} ${x + 6.5 * s} ${y - 12 * s}`, S, null, { stroke: C.strohD, sw: 1.3 }); S.ell(x, y - 4 * s, 2.6 * s, 3 * s, '#161222'); if (o.eye) augen(S, x, y - 4.2 * s, 0.34 * s + 0.2, { glow: 0.6 }); };
  skep(783, 312, 1); // ganz, aber im Flugloch glimmt es
  augen(S, 783, 308, 0.5, { glow: 0.7 });
  // zweiter Korb liegt umgekippt, aufgeschlagen, auf dem Boden (Öffnung dunkel, Waben quellen)
  P('M800 326 Q797 318 803 313 Q812 311 818 316 Q820 322 816 327 Z', S, C.stroh, { sw: 2 }); S.ell(803, 319, 3, 5, '#161222', { stroke: INK, sw: 1.2 }); P('M806 316 q4 2 8 0', S, null, { stroke: C.strohD, sw: 1.3 });
  [[798, 331, 3], [792, 333, 2.4], [806, 332, 2.6]].forEach(([x, y, r], i) => S.ell(x, y, r, r * 0.7, i % 2 ? C.strohL : C.stroh, { stroke: INK, sw: 1 }));
  // dritter Korb zerschlagen: nur Reste auf dem Bock
  P('M790 309 Q788 300 793 297 L797 308 Z', S, C.stroh, { sw: 1.6 });
  insel(S, 792, 310, 18, LIGHT.glow, 0.7);
  pilz(S, 773, 331, 0.8); pilz(S, 812, 330, 0.7);
  [[781, 330, C.pinkD], [787, 332, C.pinkL]].forEach(([x, y, c]) => { P(`M${x} ${y} v-5`, S, null, { stroke: INK, sw: 2.4 }); P(`M${x} ${y} v-5`, S, null, { stroke: C.leafD, sw: 1.2 }); flower(S, x, y - 6, c, 2); });
}

// ---- toter Kirschbaum mit Geisterblüten ([12,12]; Fuß (550,566)) ----
export function kirsche(S) {
  S.ell(558, 567, 24, 5.5, C.shade);
  nm(S, 'twistedTree', 550, 568, 0.58);
  // letzte Blüten: fahle lila Büschel in den Astspitzen, schwach leuchtend
  [[524, 509], [536, 497], [572, 508], [563, 494], [556, 480], [546, 520], [520, 521], [580, 520]].forEach(([x, y], i) => {
    S.circ(x, y, 7, C.pinkL, { op: 0.14 });
    for (let k = 0; k < 3; k++) S.circ(x + (k - 1) * 3.4, y + (k % 2) * 2.2, 2.6, k % 2 ? C.pinkL : C.pink, { stroke: INK, sw: 0.9 });
  });
  moosFaden(S, 527, 524, 2, 10); moosFaden(S, 574, 520, 2, 9);
  [[534, 568, 5], [566, 569, 4], [552, 572, 6], [544, 574, 3], [572, 574, 3]].forEach(([x, y, r], i) => S.ell(x, y, r * 1.5, r * 0.55, i % 2 ? C.pinkL : C.pinkD, { op: 0.8 }));
  kraehe(S, 574, 507, 0.9, -1);
}

// ---- verlassene Schafkoppel ([7,12] [8,12] [7,13] [8,13]; Fläche x 330..410, y 530..610) ----
export function koppel(S) {
  const x0 = 332, x1 = 408, y0 = 536, y1 = 604;
  S.ell((x0 + x1) / 2, (y0 + y1) / 2 + 2, 42, 36, C.bush, { op: 0.34 }); S.ell((x0 + x1) / 2 + 2, (y0 + y1) / 2 + 4, 34, 28, C.mossD, { op: 0.5 }); // zertrampelte, dunkle Erde
  // Wolle in Fetzen, Schafsglocke, Hufspuren zum offenen Tor
  [[352, 566, 1], [386, 556, 0.8], [372, 592, 0.9], [398, 584, 0.6], [360, 580, 0.5]].forEach(([x, y, s], i) => { [[0, 0, 5], [5, 2, 4], [-4, 3, 3.6]].forEach(([dx, dy, r]) => S.circ(x + dx * s, y + dy * s, r * s, C.wool, { stroke: INK, sw: 1.2, op: 0.95 })); });
  [[356, 596], [366, 600], [374, 603], [384, 600]].forEach(([x, y], i) => P(`M${x - 2} ${y} l2 -4 l2 4 M${x + 1} ${y + 1} l2 -4 l2 4`, S, null, { stroke: C.bush, sw: 1.4, op: 0.9 }));
  P('M390 568 q-2 -7 4 -8 q6 1 4 8 Z', S, C.stroh, { sw: 1.4 }); S.circ(394, 569, 1.2, INK);
  tuft(S, 344, 598, 1, C.gDD); tuft(S, 392, 574, 1, C.gDD);
  // etwas schaut aus dem Gras (zwei blinzelnde Augenpaare, Figuren)
  // Zaun: Pfosten schief, Latten gebrochen oder gerissen
  const post = (x, y, h = 20, lean = 0) => { P(`M${f(x)} ${f(y)} l${lean} ${-h}`, S, null, { stroke: INK, sw: 6 }); P(`M${f(x)} ${f(y)} l${lean} ${-h}`, S, null, { stroke: C.woodL, sw: 3.2 }); S.circ(x + lean, y - h, 2.6, C.woodL, { stroke: INK, sw: 1.4 }); };
  const rail = (xa, ya, xb, yb, h, gap = null) => [h, h * 0.5].forEach((hh, j) => { const mid = (xa + xb) / 2;
    const seg = (a, b, ya2, yb2) => { const d = `M${f(a)} ${f(ya2 - hh)} Q${f((a + b) / 2)} ${f((ya2 + yb2) / 2 - hh + 1.6)} ${f(b)} ${f(yb2 - hh)}`; P(d, S, null, { stroke: INK, sw: 5.2 }); P(d, S, null, { stroke: C.plank, sw: 2.6 }); };
    if (gap === j) { seg(xa, mid - 6, ya, (ya + yb) / 2); seg(mid + 14, xb, (ya + yb) / 2 + 1, yb); P(`M${f(mid - 6)} ${f((ya + yb) / 2 - hh)} l5 9`, S, null, { stroke: INK, sw: 5 }); P(`M${f(mid - 6)} ${f((ya + yb) / 2 - hh)} l5 9`, S, null, { stroke: C.plank, sw: 2.4 }); } else seg(xa, xb, ya, yb); });
  rail(x0, y0, x1, y0 - 1, 15, 0); [x0, 357, 382, x1].forEach((x, i) => post(x, y0 - (i % 2), i === 2 ? 14 : 20, i === 1 ? -3 : i === 3 ? 2 : 0));
  const side = (x, broken) => { const d = `M${x} ${y0 - 14} Q${x - 2} ${(y0 + y1) / 2 - 14} ${x} ${y1 - 14}`; if (broken) { P(`M${x} ${y0 - 14} Q${x - 1} ${y0 + 20} ${x - 1} ${y0 + 32}`, S, null, { stroke: INK, sw: 5.2 }); P(`M${x} ${y0 - 14} Q${x - 1} ${y0 + 20} ${x - 1} ${y0 + 32}`, S, null, { stroke: C.plank, sw: 2.6 }); P(`M${x - 1} ${y0 + 40} L${x + 5} ${y1 - 20}`, S, null, { stroke: INK, sw: 5.2 }); P(`M${x - 1} ${y0 + 40} L${x + 5} ${y1 - 20}`, S, null, { stroke: C.plank, sw: 2.6 }); } else { P(d, S, null, { stroke: INK, sw: 5.2 }); P(d, S, null, { stroke: C.plank, sw: 2.6 }); } };
  side(x0, true); side(x1, false);
  post(x0, 570, 20, -2); post(x1, 570, 18, 3);
  // Tor vorn: ein Flügel aufgerissen und hängt schief an einem Pfosten
  rail(x0, y1, 356, y1, 15); P(`M384 ${y1 - 15} L${x1 - 4} ${y1 - 30} M384 ${y1 - 7} L${x1 - 2} ${y1 - 20}`, S, null, { stroke: INK, sw: 5.2 }); P(`M384 ${y1 - 15} L${x1 - 4} ${y1 - 30} M384 ${y1 - 7} L${x1 - 2} ${y1 - 20}`, S, null, { stroke: C.plank, sw: 2.6 });
  [x0, 356, 384, x1].forEach((x, i) => post(x, y1 + (i % 2) * 0.6, 20, i === 2 ? -4 : 0));
  // Trog umgekippt
  P('M340 604 L358 602 L357 596 L343 594 Z', S, C.woodL, { sw: 1.6 }); P('M343 596 q6 -3 12 0', S, null, { stroke: C.strohD, sw: 2 });
  pilz(S, 340, 590, 0.8); pilz(S, 402, 598, 0.7);
}

// ---- Torturm Nord ([19,10]; Fuß (830,488)) und Wachhaus Süd ([19,12]; Fuß (830,568)) = Lindentor, düster ----
export function lindentor(S) {
  // Wachhaus Süd: Dach eingesackt, Tür schief, Laterne mit Grünlicht
  shadow(S, 836, 570, 28, 5);
  P('M812 568 L813 546 L849 546 L850 568 Q830 572 812 568 Z', S, C.putz, { sw: 2.4 });
  P('M813 566 L814 548 L822 548 L821 566 Z', S, C.stoneL, { stroke: null, op: 0.3 });
  P('M812 556 H850 M826 546 V568 M838 546 V568', S, null, { stroke: C.woodD, sw: 2.2, cap: 'butt' });
  P('M820 568 V558 Q820 553 825 553 L830 556 L829 568 Z', S, '#161222', { sw: 1.8 }); P('M820 568 V558 Q820 553 824 553 L822 568 Z', S, C.woodD, { sw: 1.4 });
  leuchte(S, 836, 551, 10, 9, 0.9);
  P('M806 548 Q812 540 822 532 L830 538 L840 532 Q850 540 856 548 Q831 553 806 548 Z', S, C.blueRoof, { sw: 2.6 });
  P('M809 546 Q814 540 823 534 L828 534 Q822 542 820 548 Z', S, C.blueRoofL, { stroke: null, op: 0.5 });
  P('M824 539 L834 541 L830 547 L822 546 Z', S, '#161222', { sw: 1.6 });
  S.ell(846, 543, 7, 2.2, C.mossD, { op: 0.9 }); moosFaden(S, 808, 549, 2, 8);
  laterneGeist(S, 818, 546, 0.9);
  P('M811 573 H824 L826 566 H813 Z', S, C.woodL, { sw: 1.6 }); // Kiste umgekippt
  pilz(S, 850, 572, 0.7);
  // Torturm Nord: Stein dunkel, Zinnen angeschlagen, Tür vernagelt, Dach schief mit Loch, Leuchtfeuer an der Spitze
  shadow(S, 836, 490, 28, 5);
  P('M811 488 Q809 440 812 402 L850 402 Q853 440 851 488 Q831 493 811 488 Z', S, C.stone, { sw: 2.6 });
  P('M813 486 Q811 440 814 404 L824 404 Q821 440 823 486 Z', S, C.stoneL, { stroke: null, op: 0.3 });
  [[814, 420, 22], [820, 436, 26], [814, 452, 22], [822, 468, 24], [816, 480, 20], [832, 416, 14]].forEach(([x, y, w]) => P(`M${x} ${y} h${w}`, S, null, { stroke: C.stoneD, sw: 1.3, op: 0.75 }));
  P('M840 404 L836 418 L842 428 L837 440', S, null, { stroke: INK, sw: 1.6 }); // Riss im Turm
  P('M812 488 H850 V482 H812 Z', S, C.stoneD, { stroke: null, op: 0.5 });
  S.ell(818, 486, 9, 2.6, C.mossD, { op: 0.9 }); S.ell(846, 412, 6, 2, C.moss, { op: 0.7 });
  // Zinnen mit Lücken
  P('M806 404 H856 V396 H850 V388 H842 V394 L838 398 H834 V388 H826 V396 H818 V390 L814 393 L810 396 V388 H806 Z', S, C.stoneL, { sw: 2.4 });
  P('M806 404 H856 V396 H850 V388 H842 V394 L838 398 H834 V388 H826 V396 H818 V390 L814 393 L810 396 V388 H806 Z', S, C.stoneD, { stroke: null, op: 0.45 });
  // Tür: zugenagelt, gekreuzte Balken
  P('M822 488 V472 Q822 465 831 465 Q840 465 840 472 V488 Z', S, C.woodD, { sw: 2.2 });
  P('M819 484 L843 470 M819 470 L843 484', S, null, { stroke: INK, sw: 5.6 }); P('M819 484 L843 470 M819 470 L843 484', S, null, { stroke: C.woodL, sw: 3 });
  // Schießscharte glüht
  P('M829 424 q2 -7 4 0 v10 q-2 3 -4 0 Z', S, LIGHT.win, { sw: 1.4 }); insel(S, 831, 429, 12, LIGHT.glow, 1.1);
  // Torbanner verblasst, unten zerrissen, mit welkem Lindenblatt
  P('M818 436 H846 V456 L841 452 L837 462 L832 454 L827 460 L823 452 L818 458 Z', S, '#8a8ea0', { sw: 2 });
  P('M832 442 Q841 446 840 452 Q836 458 832 458 Q828 458 824 452 Q823 446 832 442 Z', S, '#6c5a8a', { sw: 1.4 }); P('M832 444 V457', S, null, { stroke: '#3a2c50', sw: 1 });
  P('M818 436 q14 -5 28 0', S, null, { stroke: INK, sw: 2.4 });
  netz(S, 808, 404, 12, 0.1, { op: 0.8 });
  // Spitzdach: schief, ein Stück fehlt, darauf das Leuchtfeuer (Giftgrün) am Mast und die zerfetzte Fahne
  P('M802 400 L828 356 L836 352 L860 400 Q831 408 802 400 Z', S, C.roof, { sw: 2.8 });
  P('M806 398 L828 358 L830 360 L818 402 Z', S, C.roofL, { stroke: null, op: 0.5 });
  P('M812 390 Q831 394 850 390 M820 376 Q831 379 842 376', S, null, { stroke: C.roofD, sw: 1.5, op: 0.85 });
  P('M836 376 L846 372 L850 384 L840 388 Z', S, '#161222', { sw: 1.8 }); P('M838 378 L848 380', S, null, { stroke: C.wood, sw: 1.4 });
  S.ell(814, 394, 8, 2.2, C.mossD, { op: 0.9 });
  P('M833 352 V332', S, null, { stroke: INK, sw: 3 });
  insel(S, 833, 336, 16, LIGHT.glow, 1.4);
  S.circ(833, 351, 2.6, LIGHT.glow, { stroke: INK, sw: 1.2 });
  kraehe(S, 856, 399, 1, -1);
}
