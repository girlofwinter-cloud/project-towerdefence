// Außenrand und erzählende Teile: Eingang (Koboldsteine), Dorf Lindenbach mit Karawane, Steg, Rahmenwald
import { C, INK, f, rng, P, anim, shadow, flower, prop, tree, bush, rock, tuft, person, wimpel, BLOSSOM, WHITEBL, LIGHTG, halo, tileX, tileY } from './lib.mjs';
import { dorfHaus } from './objekte.mjs';
import { RIVER, LAKE, blockedSet } from './boden.mjs';

// ---------- Bausteine ----------
function claw2(S, x, y, ang, s = 1) {
  const ca = Math.cos(ang), sa = Math.sin(ang), p = (u, v) => `${f(x + u * ca - v * sa)} ${f(y + u * sa + v * ca)}`;
  S.path(`M${p(-6 * s, 0)} Q${p(0, -4 * s)} ${p(5 * s, -3 * s)} M${p(-6 * s, 0)} Q${p(0, 0)} ${p(7 * s, 0)} M${p(-6 * s, 0)} Q${p(0, 4 * s)} ${p(5 * s, 3 * s)}`, null, { stroke: C.pathD, sw: 1.8 * s, cap: 'round', op: 0.8 });
  S.ell(x - 7 * ca * s, y - 7 * sa * s, 3.2 * s, 2.4 * s, C.pathD, { op: 0.55 });
}
function menhir(S, x, y, s = 1, flip = 1) {
  S.ell(x + 5 * s, y + 1, 15 * s, 3.8 * s, C.shade);
  P(`M${x - 12 * s} ${y} Q${x - 14 * s} ${y - 20 * s} ${x - 9 * s} ${y - 36 * s} Q${x - 4 * s} ${y - 46 * s} ${x + 3 * s * flip} ${y - 44 * s} Q${x + 11 * s} ${y - 38 * s} ${x + 12 * s} ${y - 20 * s} Q${x + 14 * s} ${y - 8 * s} ${x + 13 * s} ${y} Q${x} ${y + 3 * s} ${x - 12 * s} ${y} Z`, S, C.stone, { sw: 2.6 });
  P(`M${x - 9 * s} ${y - 3} Q${x - 11 * s} ${y - 20 * s} ${x - 7 * s} ${y - 34 * s} Q${x - 3 * s} ${y - 40 * s} ${x - 1 * s} ${y - 38 * s} Q${x - 6 * s} ${y - 22 * s} ${x - 4 * s} ${y - 3} Z`, S, C.stoneL, { stroke: null, op: 0.7 });
  P(`M${x + 4 * s} ${y - 12 * s} v-14 l4 5 l-4 5 M${x - 2 * s} ${y - 27 * s} h6`, S, null, { stroke: C.stoneD, sw: 1.6 }); // eingeritztes Koboldzeichen
  S.ell(x - 5 * s, y - 2, 7 * s, 3 * s, C.leafL, { op: 0.9 }); S.ell(x + 6 * s, y - 40 * s, 5 * s, 2.4 * s, C.leafL, { op: 0.9 });
}
function pilz(S, x, y, s = 1, col = C.red) {
  S.ell(x, y + 1, 5 * s, 1.5 * s, C.shade);
  P(`M${x - 1.6 * s} ${y} Q${x - 1 * s} ${y - 4 * s} ${x - 1.2 * s} ${y - 6 * s} H${x + 1.2 * s} Q${x + 1 * s} ${y - 4 * s} ${x + 1.6 * s} ${y} Z`, S, C.cream, { sw: 1.2 });
  P(`M${x - 5.4 * s} ${y - 5 * s} Q${x - 5 * s} ${y - 11.4 * s} ${x} ${y - 11.4 * s} Q${x + 5 * s} ${y - 11.4 * s} ${x + 5.4 * s} ${y - 5 * s} Q${x} ${y - 3.4 * s} ${x - 5.4 * s} ${y - 5 * s} Z`, S, col, { sw: 1.6 });
  S.circ(x - 1.8 * s, y - 8 * s, 0.9 * s, '#fff'); S.circ(x + 2 * s, y - 7 * s, 0.8 * s, '#fff'); S.circ(x + 0.4 * s, y - 9.8 * s, 0.6 * s, '#fff');
}
function rad(S, x, y, r) { // Wagenrad
  S.circ(x, y, r, 'none', { stroke: INK, sw: 4.4 }); S.circ(x, y, r, 'none', { stroke: C.woodL, sw: 2.4 });
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.3; S.path(`M${f(x)} ${f(y)} L${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}`, null, { stroke: C.woodD, sw: 1.5 }); }
  S.circ(x, y, 2.4, C.woodD, { stroke: INK, sw: 1.2 });
}
function planwagen(S, x, y, o = {}) { // Fuß (Mitte unten) bei (x,y); Breite ca. 70
  const { cover = C.cream, band = C.red, dir = 1 } = o;
  const X = (v) => f(x + v * dir);
  shadow(S, x + 4, y + 2, 42, 6);
  rad(S, x - 20 * dir, y - 9, 9);
  // Wagenkasten
  P(`M${X(-34)} ${f(y - 14)} L${X(-34)} ${f(y - 26)} L${X(34)} ${f(y - 26)} L${X(34)} ${f(y - 14)} Q${X(0)} ${f(y - 10)} ${X(-34)} ${f(y - 14)} Z`, S, C.plank, { sw: 2.4 });
  P(`M${X(-33)} ${f(y - 19)} H${X(33)}`, S, null, { stroke: C.woodD, sw: 1.3 });
  // Plane mit Spriegeln
  P(`M${X(-31)} ${f(y - 26)} Q${X(-34)} ${f(y - 50)} ${X(-8)} ${f(y - 54)} Q${X(22)} ${f(y - 58)} ${X(32)} ${f(y - 44)} Q${X(36)} ${f(y - 34)} ${X(31)} ${f(y - 26)} Z`, S, cover, { sw: 2.6 });
  P(`M${X(-28)} ${f(y - 30)} Q${X(-28)} ${f(y - 48)} ${X(-10)} ${f(y - 52)} Q${X(-14)} ${f(y - 40)} ${X(-12)} ${f(y - 28)} Z`, S, '#ffffff', { stroke: null, op: 0.5 });
  [-14, 2, 18].forEach((k) => P(`M${X(k)} ${f(y - 27)} Q${X(k - 3)} ${f(y - 44)} ${X(k + 2)} ${f(y - 56 + (k > 10 ? 6 : 0))}`, S, null, { stroke: C.stoneD, sw: 1.2, op: 0.7 }));
  P(`M${X(-33)} ${f(y - 38)} Q${X(0)} ${f(y - 44)} ${X(34)} ${f(y - 36)}`, S, null, { stroke: band, sw: 3.2, op: 0.95 });
  // offene Rückseite (dunkel) und Lastkisten vorn
  P(`M${X(31)} ${f(y - 28)} Q${X(38)} ${f(y - 38)} ${X(31)} ${f(y - 46)} Z`, S, '#6b4a2e', { sw: 1.6 });
  // Kutschbock
  P(`M${X(-34)} ${f(y - 26)} h${f(-8 * dir)} v${f(-8)} h${f(8 * dir)} Z`, S, C.woodL, { sw: 1.8 });
  rad(S, x + 22 * dir, y - 10, 11);
  P(`M${X(34)} ${f(y - 12)} L${X(58)} ${f(y - 8)}`, S, null, { stroke: INK, sw: 4.4 }); P(`M${X(34)} ${f(y - 12)} L${X(58)} ${f(y - 8)}`, S, null, { stroke: C.woodD, sw: 2.4 }); // Deichsel
}
function ochse(S, x, y, dir = 1) {
  const X = (v) => f(x + v * dir);
  shadow(S, x + 2, y + 1, 22, 4);
  P(`M${X(-9)} ${f(y)} v-9 M${X(-2)} ${f(y)} v-9 M${X(8)} ${f(y)} v-9 M${X(14)} ${f(y)} v-9`, S, null, { stroke: INK, sw: 4.6 }); P(`M${X(-9)} ${f(y)} v-9 M${X(-2)} ${f(y)} v-9 M${X(8)} ${f(y)} v-9 M${X(14)} ${f(y)} v-9`, S, null, { stroke: '#7a4d27', sw: 2.4 });
  P(`M${X(-18)} ${f(y - 14)} Q${X(-19)} ${f(y - 30)} ${X(-6)} ${f(y - 30)} L${X(10)} ${f(y - 30)} Q${X(20)} ${f(y - 30)} ${X(21)} ${f(y - 20)} Q${X(20)} ${f(y - 10)} ${X(8)} ${f(y - 9)} L${X(-8)} ${f(y - 9)} Q${X(-17)} ${f(y - 8)} ${X(-18)} ${f(y - 14)} Z`, S, '#9a6a3c', { sw: 2.2 });
  S.ell(x + 2 * dir, y - 24, 10, 4, '#b98652', { op: 0.8 });
  P(`M${X(18)} ${f(y - 28)} Q${X(28)} ${f(y - 28)} ${X(30)} ${f(y - 20)} Q${X(29)} ${f(y - 12)} ${X(23)} ${f(y - 12)} Q${X(19)} ${f(y - 16)} ${X(18)} ${f(y - 28)} Z`, S, '#a8744a', { sw: 2 });
  P(`M${X(20)} ${f(y - 28)} q${f(-2 * dir)} -7 ${f(-6 * dir)} -7 M${X(25)} ${f(y - 29)} q${f(1 * dir)} -7 ${f(5 * dir)} -7`, S, null, { stroke: C.cream, sw: 2.6 });
  S.circ(x + 25 * dir, y - 21, 1.2, INK); S.ell(x + 28 * dir, y - 15, 2.2, 1.6, '#d6a98a', { stroke: INK, sw: 1 });
  P(`M${X(-18)} ${f(y - 24)} q${f(-6 * dir)} 6 ${f(-4 * dir)} 14`, S, null, { stroke: INK, sw: 2 }); // Schwanz
}
function stand(S, x, y, w = 56) { // Bäckerstand mit Markise
  shadow(S, x + 3, y + 2, w * 0.62, 5);
  P(`M${x - w / 2 + 2} ${y} V${y - 22} M${x + w / 2 - 2} ${y} V${y - 22}`, S, null, { stroke: INK, sw: 5 }); P(`M${x - w / 2 + 2} ${y} V${y - 22} M${x + w / 2 - 2} ${y} V${y - 22}`, S, null, { stroke: C.woodL, sw: 2.6 });
  P(`M${x - w / 2} ${y - 16} H${x + w / 2} V${y - 2} H${x - w / 2} Z`, S, C.plank, { sw: 2.2 });
  const n = 6, sw = w / n;
  for (let k = 0; k < n; k++) P(`M${f(x - w / 2 - 3 + k * (w + 6) / n)} ${y - 40} h${f((w + 6) / n)} l${f(2)} 14 q${f(-(w + 6) / n / 2)} 5 ${f(-(w + 6) / n - 2)} 0 Z`, S, k % 2 ? C.cream : C.blau, { sw: 1.8 });
  [[-14, C.gelb], [-2, '#d9a35a'], [10, '#e8b872']].forEach(([dx, c], i) => { S.ell(x + dx, y - 18, 5.6, 3.6, c, { stroke: INK, sw: 1.4 }); P(`M${x + dx - 2} ${y - 19} h4`, S, null, { stroke: '#a8743f', sw: 0.9 }); });
  S.circ(x + 20, y - 19, 3, C.cream, { stroke: INK, sw: 1.2 });
}
function brunnen(S, x, y) {
  shadow(S, x + 3, y + 2, 20, 4);
  P(`M${x - 17} ${y} Q${x - 19} ${y - 9} ${x - 16} ${y - 14} L${x + 16} ${y - 14} Q${x + 19} ${y - 9} ${x + 17} ${y} Q${x} ${y + 4} ${x - 17} ${y} Z`, S, C.stone, { sw: 2.4 });
  S.ell(x, y - 14, 16, 5, C.waterD, { stroke: INK, sw: 2 }); S.ell(x, y - 14, 11, 3, C.water, { op: 0.9 });
  P(`M${x - 16} ${y - 14} V${y - 38} M${x + 16} ${y - 14} V${y - 38}`, S, null, { stroke: INK, sw: 5 }); P(`M${x - 16} ${y - 14} V${y - 38} M${x + 16} ${y - 14} V${y - 38}`, S, null, { stroke: C.woodL, sw: 2.6 });
  P(`M${x - 22} ${y - 36} L${x} ${y - 52} L${x + 22} ${y - 36} Q${x} ${y - 32} ${x - 22} ${y - 36} Z`, S, C.roof, { sw: 2.4 }); P(`M${x - 20} ${y - 37} L${x - 4} ${y - 49} L${x - 4} ${y - 36} Z`, S, C.roofL, { stroke: null, op: 0.7 });
  P(`M${x} ${y - 34} V${y - 24}`, S, null, { stroke: INK, sw: 1.4 }); P(`M${x - 4} ${y - 24} h8 l-1 7 h-6 Z`, S, C.woodL, { sw: 1.4 });
}
function kiste(S, x, y, w = 14, h = 11) { P(`M${x} ${y} h${w} v${-h} h${-w} Z`, S, C.plank, { sw: 1.8 }); P(`M${x} ${y - h / 2} h${w} M${x + w / 2} ${y} v${-h}`, S, null, { stroke: C.woodD, sw: 1 }); }
function faesschen(S, x, y, s = 1) { P(`M${x - 6 * s} ${y} Q${x - 8 * s} ${y - 8 * s} ${x - 6 * s} ${y - 16 * s} H${x + 6 * s} Q${x + 8 * s} ${y - 8 * s} ${x + 6 * s} ${y} Q${x} ${y + 2 * s} ${x - 6 * s} ${y} Z`, S, C.woodL, { sw: 1.8 }); P(`M${x - 7 * s} ${y - 4 * s} Q${x} ${y - 2 * s} ${x + 7 * s} ${y - 4 * s} M${x - 7 * s} ${y - 12 * s} Q${x} ${y - 10 * s} ${x + 7 * s} ${y - 12 * s}`, S, null, { stroke: C.woodD, sw: 1.4 }); }
function hase(S, x, y, dir = 1) {
  const X = (v) => f(x + v * dir);
  S.ell(x + 1, y + 1, 8, 2, C.shade);
  S.ell(x, y - 4, 6.4, 4.6, '#d9c9b0', { stroke: INK, sw: 1.6 }); S.circ(x + 6 * dir, y - 8, 3.4, '#d9c9b0', { stroke: INK, sw: 1.5 });
  P(`M${X(5)} ${f(y - 10)} q${f(-1 * dir)} -9 ${f(1 * dir)} -9 M${X(8)} ${f(y - 10)} q${f(1 * dir)} -9 ${f(3 * dir)} -8`, S, null, { stroke: INK, sw: 3 }); P(`M${X(5)} ${f(y - 10)} q${f(-1 * dir)} -9 ${f(1 * dir)} -9 M${X(8)} ${f(y - 10)} q${f(1 * dir)} -9 ${f(3 * dir)} -8`, S, null, { stroke: '#e8dcc4', sw: 1.3 });
  S.circ(x - 6 * dir, y - 3, 2.2, C.cream, { stroke: INK, sw: 1.2 }); S.circ(x + 7.4 * dir, y - 8.6, 0.7, INK);
}

// ---------- Boden im Rand (vor Bäumen) ----------
export function randGrund(S) {
  const r = rng(21);
  // festgetretener Hof im Dorf, Blumen- und Gemüsebeet, Wiesenstreifen
  S.ell(958, 440, 90, 30, C.pathL, { op: 0.45 }); S.ell(940, 585, 74, 24, C.pathL, { op: 0.4 });
  // Gemüsebeet hinter Haus A
  [[884, 158, 74, 28]].forEach(([x, y, w, h]) => { S.path(`M${x} ${y} Q${x + w / 2} ${y - 4} ${x + w} ${y + 2} L${x + w - 2} ${y + h} Q${x + w / 2} ${y + h + 4} ${x + 2} ${y + h - 2} Z`, '#8a6a42', { sw: 2.2 }); for (let k = 1; k < 4; k++) S.path(`M${x + 4} ${y + k * 7} Q${x + w / 2} ${y + k * 7 + 2} ${x + w - 4} ${y + k * 7 - 1}`, null, { stroke: '#6b4a2e', sw: 1.4 }); });
}

// ---------- Objekte im Rand ----------
export function dorf(S) {
  // Häuser (hinten zuerst)
  dorfHaus(S, 926, 112, 80, { roof: C.roof, roofL: C.roofL, roofD: C.roofD, shutter: C.leaf, win: [0.22, 0.78], door: 0.5, chim: 0.8 });
  dorfHaus(S, 1010, 226, 86, { roof: C.blueRoof, roofL: C.blueRoofL, roofD: C.blueRoofD, shutter: C.red, win: [0.2, 0.8], door: 0.5, chim: 0.2, wh: 36 });
  dorfHaus(S, 936, 336, 76, { roof: C.roof, roofL: C.roofL, roofD: C.roofD, shutter: C.blau, win: [0.22, 0.78], door: 0.5, chim: 0.82 });
  // Gemüsebeet-Sprossen
  for (let k = 0; k < 4; k++) for (let j = 0; j < 7; j++) { const x = 890 + j * 10, y = 164 + k * 7; S.path(`M${x} ${y} q-2 -4 -4 -4 M${x} ${y} q2 -5 4 -4`, null, { stroke: INK, sw: 2.6 }); S.path(`M${x} ${y} q-2 -4 -4 -4 M${x} ${y} q2 -5 4 -4`, null, { stroke: C.leafL, sw: 1.3 }); }
  // Vogelscheuche im Beet
  P('M915 176 V146 M903 156 H927', S, null, { stroke: INK, sw: 4.4 }); P('M915 176 V146 M903 156 H927', S, null, { stroke: C.woodL, sw: 2.2 });
  S.circ(915, 142, 5, C.stroh, { stroke: INK, sw: 1.6 }); P('M908 139 H922 L915 131 Z', S, C.moos, { sw: 1.4 }); P('M908 157 Q915 168 922 157 Z', S, C.red, { sw: 1.4 });
  // Wagen und Ochse (Karawane wartet am Tor, Zugtiere angespannt)
  const dx = 0;
  stand(S, 900, 600, 54);
  planwagen(S, 928, 452, { cover: C.cream, band: C.red });
  ochse(S, 990, 450, -1); ochse(S, 1016, 452, -1);
  planwagen(S, 1030, 410, { cover: '#e8f0d0', band: C.blau });
    // Brunnen, Kisten, Fässer
  brunnen(S, 1012, 500);
  kiste(S, 903, 462, 15, 12); kiste(S, 909, 474, 13, 10); faesschen(S, 922, 476, 1);
  kiste(S, 1050, 436, 14, 11); faesschen(S, 1066, 442, 0.9);
  faesschen(S, 1034, 584, 1); faesschen(S, 1046, 588, 0.9); kiste(S, 1058, 590, 14, 11);
  // Brotkorb-Stapel am Stand
  // Personen: Händlerin am Stand, Kind winkt dem Tor, Händler lädt Kiste, Torwache mit Heugabel
  person(S, 928, 604, { shirt: C.red, hat: 'haube', skirt: true, pose: 'korb', hair: '#a05a2a' });
  person(S, 890, 456, { shirt: C.blau, hat: 'strohhut', pose: 'carry', dir: 1 });
  person(S, 972, 486, { shirt: C.teal, hat: 'filz', pose: 'stand', dir: -1 });
  person(S, 1004, 560, { shirt: C.gelb, hat: null, pose: 'wave', dir: -1, s: 0.78, hair: '#3a2414' });
  person(S, 868, 470, { shirt: C.moos, hat: 'filz', pose: 'gabel', tool: 'gabel', dir: -1 });
  // Wimpelkette (kleine Frühlingsfarben) vom Torturm zum Wagen und weiter zum Haus
  wimpel(S, [[836, 376], [890, 396], [929, 394]], { sag: 7, gap: 11, colors: [C.pink, C.gelb, C.leafL, C.waterL, C.redL], size: 4.8 });
  wimpel(S, [[1010, 226 - 66], [1060, 160], [1100, 190]], { sag: 8, gap: 12, colors: [C.pink, C.gelb, C.leafL, C.waterL, C.redL], size: 4.8 });
  // Blumenkübel am Haus A und am Tor
  [[884, 114, C.pink], [893, 117, C.gelb], [968, 116, C.white], [976, 114, C.pink], [972, 340, C.gelb], [900, 342, C.pink]].forEach(([x, y, c]) => { for (let k = 0; k < 2; k++) flower(S, x + k * 5, y + k, c, 2.2); });
}

export function eingang(S) {
  // Spuren der Monster auf dem Weg (kommen von links)
  const r = rng(77);
  for (let x = -330; x < 44; x += 34 + r() * 18) claw2(S, x, 150 + (r() - 0.5) * 16, (r() - 0.5) * 0.35, 0.9 + r() * 0.25);
  // zertrampelte Blumen und ausgestreute Brötchen am Wegrand
  [[-100, 168], [-84, 171], [-72, 166], [-60, 172], [-92, 130], [-70, 128]].forEach(([x, y], i) => { S.ell(x, y, 4, 3, i % 2 ? C.gelbL : C.cream, { stroke: INK, sw: 1.3 }); S.path(`M${x - 2} ${y - 1} q2 -1 4 0`, null, { stroke: '#a8743f', sw: 0.9 }); });
  [[-115, 156], [-98, 144]].forEach(([x, y]) => { S.ell(x, y, 4.5, 3.4, '#dba35a', { stroke: INK, sw: 1.3 }); S.path(`M${x - 3} ${y - 1} q3 -2 6 0`, null, { stroke: '#a8743f', sw: 1 }); });
  // Koboldsteine beiderseits des Weges, davor das Warnschild
  menhir(S, -26, 126, 1.05, 1);
  menhir(S, -6, 201, 0.92, -1);
  // Warntafel (Kobold-Gesicht)
  P('M-62 130 V100 M-48 130 V96', S, null, { stroke: INK, sw: 5.6 }); P('M-62 130 V100 M-48 130 V96', S, null, { stroke: C.woodL, sw: 3 });
  P('M-70 104 L-44 99 L-42 78 L-68 80 Z', S, C.plank, { sw: 2.2 });
  P('M-64 92 q4 -7 6 -2 q4 -5 6 2 q-2 6 -6 6 q-4 0 -6 -6 Z', S, C.leafL, { sw: 1.4 }); S.circ(-60, 91, 1, INK); S.circ(-54, 91, 1, INK); P('M-60 95 q3 2 6 0', S, null, { stroke: INK, sw: 1.1 });
  P('M-68 86 l-3 -5 M-44 82 l3 -5', S, null, { stroke: INK, sw: 1.6 });
  // Pilzring (Koboldring)
  for (let k = 0; k < 9; k++) { const a = k * 0.698 + 0.3; pilz(S, -112 + Math.cos(a) * 26, 108 + Math.sin(a) * 8, 0.8 + (k % 3) * 0.12, k % 4 === 0 ? C.pinkD : C.red); }
  // umgekippter Bäckerkarren am Flussufer
  const cx = -56, cy = 214;
  S.ell(cx + 4, cy + 2, 26, 4.5, C.shade);
  P(`M${cx - 22} ${cy} L${cx - 18} ${cy - 16} L${cx + 20} ${cy - 6} L${cx + 18} ${cy + 1} Q${cx} ${cy + 3} ${cx - 22} ${cy} Z`, S, C.plank, { sw: 2.4 });
  P(`M${cx - 20} ${cy - 7} L${cx + 19} ${cy - 2}`, S, null, { stroke: C.woodD, sw: 1.3 });
  rad(S, cx + 24, cy - 14, 9); P(`M${cx - 22} ${cy - 6} h-14`, S, null, { stroke: INK, sw: 4.4 }); P(`M${cx - 22} ${cy - 6} h-14`, S, null, { stroke: C.woodD, sw: 2.2 });
  [[cx - 14, cy + 4], [cx - 4, cy + 7], [cx + 8, cy + 5], [cx + 20, cy + 6], [cx - 28, cy + 3]].forEach(([x, y], i) => { S.ell(x, y, 4.6, 3.4, i % 2 ? '#dba35a' : '#e8bb78', { stroke: INK, sw: 1.3 }); P(`M${x - 3} ${y - 1} q3 -2 6 0`, S, null, { stroke: '#a8743f', sw: 1 }); });
  // Bäckerjunge flieht zum Dorf
  person(S, 18, 114, { shirt: C.cream, pants: C.woodD, hat: 'haube', pose: 'run', dir: 1, s: 0.86, hair: '#6e4d2a' });
  hase(S, -150, 113, 1); hase(S, -170, 118, -1);
}

export function steg(S) {
  const { cx, cy } = LAKE;
  // Steg vom Westufer in den See
  P(`M-34 ${cy - 6} L108 ${cy - 6} L108 ${cy + 6} L-34 ${cy + 6} Z`, S, C.plank, { sw: 2.6 });
  for (let x = -26; x < 106; x += 11) P(`M${x} ${cy - 5} V${cy + 5}`, S, null, { stroke: C.woodD, sw: 1.1, op: 0.85 });
  [[-28, 1], [20, 1], [66, 1], [102, 1]].forEach(([x]) => { P(`M${x} ${cy + 6} v10`, S, null, { stroke: INK, sw: 5 }); P(`M${x} ${cy + 6} v10`, S, null, { stroke: C.woodD, sw: 2.6 }); });
  // Ruderboot am Steg
  P(`M40 ${cy + 16} Q64 ${cy + 28} 90 ${cy + 16} Q86 ${cy + 24} 66 ${cy + 28} Q46 ${cy + 26} 40 ${cy + 16} Z`, S, C.woodL, { sw: 2.2 });
  P(`M42 ${cy + 17} H88`, S, null, { stroke: C.woodD, sw: 1.6 });
  // Angler am Stegende mit Rute und Schwimmer
  person(S, 98, cy - 4, { shirt: C.teal, hat: 'strohhut', pose: 'stand', dir: 1 });
  P(`M101 ${cy - 22} L134 ${cy - 40}`, S, null, { stroke: INK, sw: 2.6 }); P(`M101 ${cy - 22} L134 ${cy - 40}`, S, null, { stroke: C.woodL, sw: 1.2 });
  P(`M134 ${cy - 40} Q137 ${cy - 22} 135 ${cy - 4}`, S, null, { stroke: INK, sw: 0.9 });
  S.circ(135, cy - 3, 2.8, C.red, { stroke: INK, sw: 1.1 }); S.ell(135, cy, 6, 1.6, C.waterLL, { op: 0.8 });
  // Eimer mit Fisch
  P(`M-6 ${cy - 6} h9 l-1 -8 h-7 Z`, S, C.woodL, { sw: 1.4 }); P(`M-4 ${cy - 14} q2 -6 6 -2`, S, null, { stroke: C.leaf, sw: 1.4 });
}

// ---------- Rahmenwald, Büsche, Blumen ----------
const ptSeg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(px - (ax + t * dx), py - (ay + t * dy)); };
export function randBaeume(S, cl) {
  const rr = rng(63);
  const nearPath = (x, y) => { for (let i = 0; i < cl.length - 1; i += 2) { if (Math.abs(cl[i].x - x) > 90 || Math.abs(cl[i].y - y) > 90) continue; if (ptSeg(x, y, cl[i].x, cl[i].y, cl[i + 1].x, cl[i + 1].y) < 52) return true; } return false; };
  const nearRiver = (x, y, d) => { for (let i = 0; i < RIVER.length - 1; i++) if (ptSeg(x, y, RIVER[i][0], RIVER[i][1], RIVER[i + 1][0], RIVER[i + 1][1]) < d) return true; return false; };
  const inLake = (x, y) => (((x - LAKE.cx) / (LAKE.rx + 40)) ** 2 + ((y - LAKE.cy) / (LAKE.ry + 36)) ** 2) < 1 || (x < 150 && y > 470 && y < 640);
  const inField = (x, y) => x > 28 && x < 872 && y > 50 && y < 640;
  const village = (x, y) => x > 842 && y > 60 && y < 700 && x < 1100;
  const eingangZone = (x, y) => x > -200 && x < 50 && y > 70 && y < 236;
  const items = [];
  const place = (x, y, s, kind, over) => items.push({ x, y, s, kind, over });
  const ok = (x, y, d = 34) => !nearPath(x, y) && !nearRiver(x, y, 84) && !inLake(x, y) && !inField(x, y) && !village(x, y) && !eingangZone(x, y) && !items.some((t) => Math.hypot(t.x - x, (t.y - y) * 1.4) < d);
  // obere Reihe (Basis y 14..46), dicht
  for (let x = -330; x < 1240; x += 30 + rr() * 22) { const y = 22 + rr() * 26, kind = rr() < 0.38 ? 'tanne' : 'laub'; if (ok(x, y, 26)) place(x, y, 0.85 + rr() * 0.4, kind, kind === 'laub' ? (rr() < 0.14 ? BLOSSOM : rr() < 0.2 ? WHITEBL : undefined) : undefined); }
  // untere Reihe (Basis y 634..668)
  for (let x = -330; x < 1240; x += 32 + rr() * 24) { const y = 656 + rr() * 14, kind = rr() < 0.4 ? 'tanne' : 'laub'; if (ok(x, y, 26)) place(x, y, 0.66 + rr() * 0.22, kind, kind === 'laub' ? (rr() < 0.14 ? BLOSSOM : rr() < 0.2 ? WHITEBL : undefined) : undefined); }
  // links (Rand x < 36): Wald, zum Feld hin lichter
  for (let i = 0; i < 400; i++) { const x = -330 + rr() * 366, y = 62 + rr() * 578; if (x > -10 && rr() < 0.7) continue; const kind = rr() < 0.42 ? 'tanne' : 'laub'; if (ok(x, y, 36)) place(x, y, 0.8 + rr() * 0.45, kind, kind === 'laub' ? (rr() < 0.12 ? BLOSSOM : rr() < 0.18 ? WHITEBL : undefined) : undefined); }
  // rechts hinter dem Dorf (x > 1060), weit außen
  for (let i = 0; i < 200; i++) { const x = 1070 + rr() * 170, y = 50 + rr() * 590; if (ok(x, y, 36)) place(x, y, 0.85 + rr() * 0.4, rr() < 0.4 ? 'tanne' : 'laub', undefined); }
  // am Fluss: Weiden-ähnliche Büsche und Schilf links vom Feld (hinter dem Fluss)
  items.sort((a, b) => a.y - b.y).forEach((t) => tree(S, t.x, t.y, t.s, t.kind, t.over));
  // Büsche, Farn, Findlinge locker im Rand
  const bushes = [];
  for (let i = 0; i < 260; i++) { const x = -330 + rr() * 1560, y = -10 + rr() * 680; if (inField(x, y) || village(x, y) || eingangZone(x, y) || nearPath(x, y) || nearRiver(x, y, 40) || inLake(x, y)) continue; if (x < 36 || x > 860 || y < 50 || y > 600) bushes.push([x, y, rr()]); }
  bushes.slice(0, 70).sort((a, b) => a[1] - b[1]).forEach(([x, y, k]) => { if (k < 0.55) bush(S, x, y, 0.8 + k * 0.5, k < 0.2 ? BLOSSOM : undefined); else if (k < 0.8) S.add(prop('farn', x, y, 0.8)); else rock(S, x, y, 0.8 + k * 0.4); });
}

export function randBlumen(S, cl) {
  const r = rng(11), blk = blockedSet();
  const nearPath = (x, y) => { for (let i = 0; i < cl.length - 1; i += 3) { if (Math.abs(cl[i].x - x) > 60 || Math.abs(cl[i].y - y) > 60) continue; if (ptSeg(x, y, cl[i].x, cl[i].y, cl[i + 1].x, cl[i + 1].y) < 30) return true; } return false; };
  const inObst = (x, y) => blk.has(Math.floor((x - 50) / 40) + ',' + Math.floor((y - 50) / 40));
  for (let i = 0; i < 520; i++) {
    const x = -330 + r() * 1580, y = -5 + r() * 670, k = r();
    const inFeld = x > 50 && x < 850 && y > 50 && y < 610;
    if (inFeld && r() < 0.62) continue; // im Feld nur wenig und klein (Bauplätze bleiben ruhig)
    if (nearPath(x, y) || inObst(x, y)) continue;
    if (x > 842 && y > 100 && y < 620) continue;
    if (Math.hypot(x - LAKE.cx, (y - LAKE.cy) * 1.7) < 120 || (x < 150 && y > 480 && y < 580)) continue;
    if (x > 90 && x < 130 && y < 250 && y > -10 || (x < 90 && y > 195 && y < 285 && x > -340)) continue; // Fluss
    if (x > -200 && x < 50 && y > 70 && y < 235) continue;
    if (k < 0.34) tuft(S, x, y, 0.8 + r() * 0.5, C.gDD);
    else if (k < 0.82) { const c = [C.white, C.gelb, C.pink, '#fff3d2', '#b9a6e8'][(r() * 5) | 0]; S.circ(x, y, 1.9, c, { stroke: INK, sw: 0.9 }); S.circ(x, y, 0.6, k < 0.6 ? C.gelb : '#fff3d2'); if (!inFeld && r() < 0.5) { S.path(`M${f(x)} ${f(y + 2)} v3`, null, { stroke: C.leafD, sw: 1.2 }); } }
    else if (k < 0.92) S.ell(x, y, 3 + r() * 2.2, 2 + r(), r() < 0.5 ? '#b3ad98' : '#9ea28e', { stroke: 'rgba(43,26,16,.45)', sw: 0.9 });
    else { S.circ(x, y, 1.5, '#fff', { op: 0.8 }); }
  }
  // Wiesenblumen-Inseln im Rand (dichter), nie im Feld
  [[-250, 380], [-180, 560], [-60, 440], [-300, 140], [1090, 590], [1150, 80], [440, 640], [250, 636], [700, 640], [560, 26], [300, 22], [760, 28]].forEach(([x, y], i) => {
    for (let k = 0; k < 9; k++) { const a = r() * 6.28, d = 6 + r() * 20; const c = [C.pink, C.white, C.gelb, '#b9a6e8'][(i + k) % 4]; flower(S, x + Math.cos(a) * d * 1.4, y + Math.sin(a) * d * 0.7, c, 2.3); }
  });
}
