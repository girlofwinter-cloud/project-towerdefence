// Außenrand und erzählende Teile im Albtraum: Eingang (leuchtende Koboldsteine), verlassenes Lindenbach mit stehen gebliebener Karawane, morscher Steg, Rahmenwald aus Spukbäumen.
// Anordnung (rng-Folgen, Positionen) wie wiese-v1-quelle/rand.mjs; Formen verlassen/verflucht.
import { C, INK, LIGHT, f, rng, P, anim, shadow, flower, prop, tuft, wimpel, halo, tileX, tileY } from './lib.mjs';
import { dorfHaus, fensterLicht } from './objekte.mjs';
import { RIVER, LAKE, blockedSet } from './boden.mjs';
import { augen, pilz, pilzGruppe, spukBaum, busch, farn, fels, insel, netz, moosFaden, laterneGeist } from './nacht.mjs';

// ---------- Bausteine ----------
function claw2(S, x, y, ang, s = 1) {
  const ca = Math.cos(ang), sa = Math.sin(ang), p = (u, v) => `${f(x + u * ca - v * sa)} ${f(y + u * sa + v * ca)}`;
  S.path(`M${p(-6 * s, 0)} Q${p(0, -4 * s)} ${p(5 * s, -3 * s)} M${p(-6 * s, 0)} Q${p(0, 0)} ${p(7 * s, 0)} M${p(-6 * s, 0)} Q${p(0, 4 * s)} ${p(5 * s, 3 * s)}`, null, { stroke: C.pathD, sw: 1.8 * s, cap: 'round', op: 0.9 });
  S.ell(x - 7 * ca * s, y - 7 * sa * s, 3.2 * s, 2.4 * s, C.pathD, { op: 0.6 });
}
function menhir(S, x, y, s = 1, flip = 1) { // Koboldstein: Zeichen glimmt giftgrün, Moos
  S.ell(x + 5 * s, y + 1, 15 * s, 3.8 * s, C.shade);
  insel(S, x + 1 * s, y - 20 * s, 13 * s, LIGHT.glow, 0.5);
  P(`M${x - 12 * s} ${y} Q${x - 14 * s} ${y - 20 * s} ${x - 9 * s} ${y - 36 * s} Q${x - 4 * s} ${y - 46 * s} ${x + 3 * s * flip} ${y - 44 * s} Q${x + 11 * s} ${y - 38 * s} ${x + 12 * s} ${y - 20 * s} Q${x + 14 * s} ${y - 8 * s} ${x + 13 * s} ${y} Q${x} ${y + 3 * s} ${x - 12 * s} ${y} Z`, S, C.stone, { sw: 2.6 });
  P(`M${x - 9 * s} ${y - 3} Q${x - 11 * s} ${y - 20 * s} ${x - 7 * s} ${y - 34 * s} Q${x - 3 * s} ${y - 40 * s} ${x - 1 * s} ${y - 38 * s} Q${x - 6 * s} ${y - 22 * s} ${x - 4 * s} ${y - 3} Z`, S, C.stoneL, { stroke: null, op: 0.45 });
  P(`M${x + 4 * s} ${y - 12 * s} v-14 l4 5 l-4 5 M${x - 2 * s} ${y - 27 * s} h6`, S, null, { stroke: INK, sw: 3.2 }); P(`M${x + 4 * s} ${y - 12 * s} v-14 l4 5 l-4 5 M${x - 2 * s} ${y - 27 * s} h6`, S, null, { stroke: C.eye, sw: 1.6 });
  S.ell(x - 5 * s, y - 2, 7 * s, 3 * s, C.mossD, { op: 0.95 }); S.ell(x + 6 * s, y - 40 * s, 5 * s, 2.4 * s, C.moss, { op: 0.8 });
}
function rad(S, x, y, r, broken = false) { // Wagenrad
  S.circ(x, y, r, 'none', { stroke: INK, sw: 4.4 }); S.circ(x, y, r, 'none', { stroke: C.woodL, sw: 2.4 });
  for (let k = 0; k < 6; k++) { if (broken && (k === 1 || k === 4)) continue; const a = k * Math.PI / 3 + 0.3; S.path(`M${f(x)} ${f(y)} L${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}`, null, { stroke: C.woodD, sw: 1.5 }); }
  S.circ(x, y, 2.4, C.woodD, { stroke: INK, sw: 1.2 });
}
function planwagen(S, x, y, o = {}) { // Fuß (Mitte unten) bei (x,y); Breite ca. 70; Plane zerrissen
  const { cover = C.cream, band = C.red, dir = 1, tilt = false } = o;
  const X = (v) => f(x + v * dir);
  shadow(S, x + 4, y + 2, 42, 6);
  rad(S, x - 20 * dir, y - 9, 9, tilt);
  P(`M${X(-34)} ${f(y - 14)} L${X(-34)} ${f(y - 26)} L${X(34)} ${f(y - 26)} L${X(34)} ${f(y - 14)} Q${X(0)} ${f(y - 10)} ${X(-34)} ${f(y - 14)} Z`, S, C.plank, { sw: 2.4 });
  P(`M${X(-33)} ${f(y - 19)} H${X(33)}`, S, null, { stroke: C.woodD, sw: 1.3 });
  // Plane mit Rissen: oben ein dunkler Riss, rechts hängt ein Fetzen
  P(`M${X(-31)} ${f(y - 26)} Q${X(-34)} ${f(y - 50)} ${X(-8)} ${f(y - 54)} Q${X(22)} ${f(y - 58)} ${X(32)} ${f(y - 44)} Q${X(36)} ${f(y - 34)} ${X(31)} ${f(y - 26)} Z`, S, cover, { sw: 2.6 });
  P(`M${X(-28)} ${f(y - 30)} Q${X(-28)} ${f(y - 48)} ${X(-10)} ${f(y - 52)} Q${X(-14)} ${f(y - 40)} ${X(-12)} ${f(y - 28)} Z`, S, C.stoneL, { stroke: null, op: 0.3 });
  P(`M${X(2)} ${f(y - 55)} L${X(10)} ${f(y - 44)} L${X(4)} ${f(y - 40)} L${X(12)} ${f(y - 32)} L${X(6)} ${f(y - 30)} L${X(-2)} ${f(y - 42)} Z`, S, '#161222', { sw: 1.6 });
  P(`M${X(31)} ${f(y - 40)} L${X(38)} ${f(y - 30)} L${X(33)} ${f(y - 28)} L${X(36)} ${f(y - 20)}`, S, null, { stroke: INK, sw: 2.2 }); P(`M${X(31)} ${f(y - 40)} L${X(38)} ${f(y - 30)} L${X(33)} ${f(y - 28)} L${X(36)} ${f(y - 20)}`, S, null, { stroke: cover, sw: 1.2 });
  [-14, 2, 18].forEach((k) => P(`M${X(k)} ${f(y - 27)} Q${X(k - 3)} ${f(y - 44)} ${X(k + 2)} ${f(y - 56 + (k > 10 ? 6 : 0))}`, S, null, { stroke: C.stoneD, sw: 1.2, op: 0.7 }));
  P(`M${X(-33)} ${f(y - 38)} Q${X(0)} ${f(y - 44)} ${X(34)} ${f(y - 36)}`, S, null, { stroke: band, sw: 3.2, op: 0.85 });
  P(`M${X(31)} ${f(y - 28)} Q${X(38)} ${f(y - 38)} ${X(31)} ${f(y - 46)} Z`, S, '#161222', { sw: 1.6 });
  P(`M${X(-34)} ${f(y - 26)} h${f(-8 * dir)} v${f(-8)} h${f(8 * dir)} Z`, S, C.woodL, { sw: 1.8 });
  rad(S, x + 22 * dir, y - 10, 11);
  P(`M${X(34)} ${f(y - 12)} L${X(58)} ${f(y - 4)}`, S, null, { stroke: INK, sw: 4.4 }); P(`M${X(34)} ${f(y - 12)} L${X(58)} ${f(y - 4)}`, S, null, { stroke: C.woodD, sw: 2.4 }); // Deichsel liegt am Boden, die Ochsen sind fort
  netz(S, x - 33 * dir, y - 26, 9, dir > 0 ? -0.2 : 1.5 + 0.2, { op: 0.8 });
}
function ochsenschaedel(S, x, y) { // Schädel auf einem Pfahl (Warnung), Augen glimmen
  P(`M${x} ${y} V${y - 22}`, S, null, { stroke: INK, sw: 5 }); P(`M${x} ${y} V${y - 22}`, S, null, { stroke: C.woodL, sw: 2.4 });
  P(`M${x - 8} ${y - 26} Q${x - 14} ${y - 36} ${x - 10} ${y - 38} Q${x - 8} ${y - 34} ${x - 5} ${y - 32} M${x + 8} ${y - 26} Q${x + 14} ${y - 36} ${x + 10} ${y - 38} Q${x + 8} ${y - 34} ${x + 5} ${y - 32}`, S, null, { stroke: INK, sw: 3.4 });
  P(`M${x - 8} ${y - 26} Q${x - 14} ${y - 36} ${x - 10} ${y - 38} Q${x - 8} ${y - 34} ${x - 5} ${y - 32} M${x + 8} ${y - 26} Q${x + 14} ${y - 36} ${x + 10} ${y - 38} Q${x + 8} ${y - 34} ${x + 5} ${y - 32}`, S, null, { stroke: C.cream, sw: 1.6 });
  P(`M${x - 6} ${y - 34} Q${x} ${y - 38} ${x + 6} ${y - 34} Q${x + 7} ${y - 26} ${x + 3} ${y - 20} H${x - 3} Q${x - 7} ${y - 26} ${x - 6} ${y - 34} Z`, S, C.cream, { sw: 1.8 });
  augen(S, x, y - 29, 0.7, { glow: 1 });
}
function stand(S, x, y, w = 56) { // Bäckerstand: Markise zerfetzt, Brot verschimmelt
  shadow(S, x + 3, y + 2, w * 0.62, 5);
  P(`M${x - w / 2 + 2} ${y} V${y - 22} M${x + w / 2 - 2} ${y} V${y - 22}`, S, null, { stroke: INK, sw: 5 }); P(`M${x - w / 2 + 2} ${y} V${y - 22} M${x + w / 2 - 2} ${y} V${y - 22}`, S, null, { stroke: C.woodL, sw: 2.6 });
  P(`M${x - w / 2} ${y - 16} H${x + w / 2} V${y - 2} H${x - w / 2} Z`, S, C.plank, { sw: 2.2 });
  const n = 6;
  for (let k = 0; k < n; k++) { if (k === 3) continue; P(`M${f(x - w / 2 - 3 + k * (w + 6) / n)} ${y - 40} h${f((w + 6) / n)} l${f(k % 2 ? 4 : -2)} ${k === 4 ? 20 : 12} q${f(-(w + 6) / n / 2)} ${k % 2 ? 0 : 5} ${f(-(w + 6) / n - 2)} 0 Z`, S, k % 2 ? C.cream : C.blau, { sw: 1.8 }); }
  [[-14, C.leafD], [-2, '#5a6a3a'], [10, C.mossD]].forEach(([dx, c], i) => { S.ell(x + dx, y - 18, 5.6, 3.6, c, { stroke: INK, sw: 1.4 }); S.circ(x + dx - 1, y - 19, 1, C.shroom); });
  S.circ(x + 20, y - 19, 3, C.cream, { stroke: INK, sw: 1.2 });
}
function brunnen(S, x, y) { // Brunnen: das Wasser leuchtet, Dach schief
  shadow(S, x + 3, y + 2, 20, 4);
  insel(S, x, y - 14, 24, LIGHT.shroom, 1.1);
  P(`M${x - 17} ${y} Q${x - 19} ${y - 9} ${x - 16} ${y - 14} L${x + 16} ${y - 14} Q${x + 19} ${y - 9} ${x + 17} ${y} Q${x} ${y + 4} ${x - 17} ${y} Z`, S, C.stone, { sw: 2.4 });
  S.ell(x, y - 14, 16, 5, C.waterD, { stroke: INK, sw: 2 }); S.ell(x, y - 14, 11, 3, LIGHT.shroom, { op: 0.9 });
  P(`M${x - 16} ${y - 14} V${y - 38} M${x + 16} ${y - 14} L${x + 18} ${y - 36}`, S, null, { stroke: INK, sw: 5 }); P(`M${x - 16} ${y - 14} V${y - 38} M${x + 16} ${y - 14} L${x + 18} ${y - 36}`, S, null, { stroke: C.woodL, sw: 2.6 });
  P(`M${x - 22} ${y - 34} L${x + 2} ${y - 52} L${x + 24} ${y - 38} Q${x} ${y - 32} ${x - 22} ${y - 34} Z`, S, C.roof, { sw: 2.4 }); P(`M${x - 20} ${y - 35} L${x - 2} ${y - 49} L${x - 4} ${y - 36} Z`, S, C.roofL, { stroke: null, op: 0.5 });
  P(`M${x} ${y - 34} V${y - 22}`, S, null, { stroke: INK, sw: 1.4 }); P(`M${x - 4} ${y - 22} h8 l-1 7 h-6 Z`, S, C.woodL, { sw: 1.4 });
  S.ell(x - 10, y - 1, 7, 2.2, C.mossD, { op: 0.9 }); pilz(S, x + 22, y + 2, 0.7);
}
function kiste(S, x, y, w = 14, h = 11, tip = false) { if (tip) { P(`M${x} ${y} l${w} -2 l3 -${h - 2} l-${w} 2 Z`, S, C.plank, { sw: 1.8 }); return; } P(`M${x} ${y} h${w} v${-h} h${-w} Z`, S, C.plank, { sw: 1.8 }); P(`M${x} ${y - h / 2} h${w} M${x + w / 2} ${y} v${-h}`, S, null, { stroke: C.woodD, sw: 1 }); }
function faesschen(S, x, y, s = 1, tip = false) { if (tip) { S.ell(x, y - 6 * s, 8 * s, 6 * s, C.woodL, { stroke: INK, sw: 1.8 }); S.ell(x - 7 * s, y - 6 * s, 2.4 * s, 5.6 * s, C.woodD, { stroke: INK, sw: 1.2 }); S.ell(x + 10 * s, y - 2 * s, 5 * s, 1.8 * s, C.mossD, { op: 0.8 }); return; } P(`M${x - 6 * s} ${y} Q${x - 8 * s} ${y - 8 * s} ${x - 6 * s} ${y - 16 * s} H${x + 6 * s} Q${x + 8 * s} ${y - 8 * s} ${x + 6 * s} ${y} Q${x} ${y + 2 * s} ${x - 6 * s} ${y} Z`, S, C.woodL, { sw: 1.8 }); P(`M${x - 7 * s} ${y - 4 * s} Q${x} ${y - 2 * s} ${x + 7 * s} ${y - 4 * s} M${x - 7 * s} ${y - 12 * s} Q${x} ${y - 10 * s} ${x + 7 * s} ${y - 12 * s}`, S, null, { stroke: C.woodD, sw: 1.4 }); }
function hase(S, x, y, dir = 1) { // verhexter Hase: dunkles Fell, grüne Augen
  const X = (v) => f(x + v * dir), fur = '#3a3050';
  S.ell(x + 1, y + 1, 8, 2, C.shade);
  S.ell(x, y - 4, 6.4, 4.6, fur, { stroke: INK, sw: 1.6 }); S.circ(x + 6 * dir, y - 8, 3.4, fur, { stroke: INK, sw: 1.5 });
  P(`M${X(5)} ${f(y - 10)} q${f(-1 * dir)} -9 ${f(1 * dir)} -9 M${X(8)} ${f(y - 10)} q${f(1 * dir)} -9 ${f(3 * dir)} -8`, S, null, { stroke: INK, sw: 3 }); P(`M${X(5)} ${f(y - 10)} q${f(-1 * dir)} -9 ${f(1 * dir)} -9 M${X(8)} ${f(y - 10)} q${f(1 * dir)} -9 ${f(3 * dir)} -8`, S, null, { stroke: '#4e4060', sw: 1.3 });
  S.circ(x - 6 * dir, y - 3, 2.2, C.cream, { stroke: INK, sw: 1.2 }); S.circ(x + 7.4 * dir, y - 8.6, 1.1, C.eye); S.circ(x + 7.4 * dir, y - 8.6, 3, C.eye, { op: 0.2 });
}

// ---------- Boden im Rand (vor Bäumen) ----------
export function randGrund(S) {
  // zertretener Platz im Dorf, Beet hinter Haus A (verdorrt)
  S.ell(958, 440, 90, 30, C.pathL, { op: 0.35 }); S.ell(940, 585, 74, 24, C.pathL, { op: 0.3 });
  [[884, 158, 74, 28]].forEach(([x, y, w, h]) => { S.path(`M${x} ${y} Q${x + w / 2} ${y - 4} ${x + w} ${y + 2} L${x + w - 2} ${y + h} Q${x + w / 2} ${y + h + 4} ${x + 2} ${y + h - 2} Z`, '#4a3a42', { sw: 2.2 }); for (let k = 1; k < 4; k++) S.path(`M${x + 4} ${y + k * 7} Q${x + w / 2} ${y + k * 7 + 2} ${x + w - 4} ${y + k * 7 - 1}`, null, { stroke: '#2e2430', sw: 1.4 }); });
}

// ---------- Objekte im Rand ----------
export function dorf(S) {
  // Häuser (hinten zuerst): verlassen, Läden schief, keine Blumenkästen, kein Rauch
  dorfHaus(S, 926, 112, 80, { roof: C.roof, roofL: C.roofL, roofD: C.roofD, win: [0.22, 0.78], door: 0.5, chim: 0.8 });
  dorfHaus(S, 1010, 226, 86, { roof: C.blueRoof, roofL: C.blueRoofL, roofD: C.blueRoofD, win: [0.2, 0.8], door: 0.5, chim: 0.2, wh: 36 });
  dorfHaus(S, 936, 336, 76, { roof: C.roof, roofL: C.roofL, roofD: C.roofD, win: [0.22, 0.78], door: 0.5, chim: 0.82 });
  fensterLicht(S, 926, 112, 80, 0.78); fensterLicht(S, 1010, 226, 86, 0.2); fensterLicht(S, 936, 336, 76, 0.22);
  netz(S, 889, 90, 11, 0.2, { op: 0.8 }); netz(S, 1050, 192, 11, 1.5, { op: 0.8 }); moosFaden(S, 912, 128, 2, 7); moosFaden(S, 980, 166, 2, 7);
  // Gemüsebeet: nur Strünke; die Vogelscheuche lebt (Augen glimmen, Hut schief)
  for (let k = 0; k < 4; k++) for (let j = 0; j < 7; j++) { const x = 890 + j * 10, y = 164 + k * 7; if ((j + k * 3) % 4 === 0) continue; S.path(`M${x} ${y} q-2 -3 -3 -3 M${x} ${y} q2 -4 3 -3`, null, { stroke: INK, sw: 2.6 }); S.path(`M${x} ${y} q-2 -3 -3 -3 M${x} ${y} q2 -4 3 -3`, null, { stroke: '#6a5a3a', sw: 1.3 }); }
  P('M915 176 V146 M903 156 H927', S, null, { stroke: INK, sw: 4.4 }); P('M915 176 V146 M903 156 H927', S, null, { stroke: C.woodL, sw: 2.2 });
  S.circ(915, 142, 5, C.stroh, { stroke: INK, sw: 1.6 }); P('M906 139 L920 135 L914 129 Z', S, C.moos, { sw: 1.4 }); P('M908 157 L912 167 L916 160 L921 168 L922 157 Z', S, '#4a3a60', { sw: 1.4 });
  augen(S, 915, 143, 0.7, { glow: 1.2 });
  // Karawane steht verlassen am Tor: Wagen mit zerrissener Plane, die Ochsen sind fort; Pfahl mit Ochsenschädel
  stand(S, 900, 600, 54);
  planwagen(S, 928, 452, { cover: C.cream, band: C.red });
  planwagen(S, 1030, 410, { cover: '#a8b4a8', band: C.blau, tilt: true });
  ochsenschaedel(S, 976, 470);
  brunnen(S, 1012, 500);
  kiste(S, 903, 462, 15, 12); kiste(S, 909, 474, 13, 10, true); faesschen(S, 922, 476, 1, true);
  kiste(S, 1050, 436, 14, 11); faesschen(S, 1066, 442, 0.9);
  faesschen(S, 1034, 584, 1); faesschen(S, 1046, 588, 0.9, true); kiste(S, 1058, 590, 14, 11, true);
  // Wimpelketten: ausgeblichen, durchhängend
  const dull = ['#8a8ea0', '#6c5a8a', '#5e6e7a', '#7a6272', '#4e6a60'];
  wimpel(S, [[836, 376], [890, 396], [929, 394]], { sag: 9, gap: 11, colors: dull, size: 4.8 });
  wimpel(S, [[1010, 226 - 66], [1060, 160], [1100, 190]], { sag: 10, gap: 12, colors: dull, size: 4.8 });
  // Pilze und Laternen: der Dorfplatz liegt im Nebelschein
  pilzGruppe(S, 884, 118, 0.9, 3); pilzGruppe(S, 972, 342, 0.9, 3); pilz(S, 868, 480, 0.8); pilz(S, 1004, 566, 0.7); pilzGruppe(S, 1070, 520, 0.9, 2);
  laterneGeist(S, 868, 474, 1);
  // ein Hut und eine Heugabel liegen am Boden: hier stand jemand
  S.ell(1002, 552, 9, 2.8, C.stroh, { stroke: INK, sw: 1.6 }); P('M997 551 Q998 544 1002 544 Q1006 544 1007 551 Z', S, C.strohL, { sw: 1.6 });
  P('M880 500 L912 492', S, null, { stroke: INK, sw: 3.6 }); P('M880 500 L912 492', S, null, { stroke: C.woodL, sw: 1.6 }); P('M912 492 l8 -2 M912 492 l8 -6 M912 492 l7 2', S, null, { stroke: INK, sw: 2.2 });
}

export function eingang(S) {
  const r = rng(77);
  for (let x = -330; x < 44; x += 34 + r() * 18) claw2(S, x, 150 + (r() - 0.5) * 16, (r() - 0.5) * 0.35, 0.9 + r() * 0.25);
  // zertrampeltes Brot am Wegrand, schimmelig
  [[-100, 168], [-84, 171], [-72, 166], [-60, 172], [-92, 130], [-70, 128]].forEach(([x, y], i) => { S.ell(x, y, 4, 3, i % 2 ? C.mossD : C.leafD, { stroke: INK, sw: 1.3 }); S.circ(x + 1, y - 1, 1, C.shroom); });
  [[-115, 156], [-98, 144]].forEach(([x, y]) => { S.ell(x, y, 4.5, 3.4, '#5a6a3a', { stroke: INK, sw: 1.3 }); S.circ(x - 1, y - 1, 1.2, C.shroom); });
  // Koboldsteine beiderseits des Weges: die Zeichen glimmen
  menhir(S, -26, 126, 1.05, 1);
  menhir(S, -6, 201, 0.92, -1);
  // Warntafel: das Koboldgesicht hat jetzt Augen
  P('M-62 130 L-61 100 M-48 130 L-49 96', S, null, { stroke: INK, sw: 5.6 }); P('M-62 130 L-61 100 M-48 130 L-49 96', S, null, { stroke: C.woodL, sw: 3 });
  P('M-70 104 L-44 98 L-42 78 L-68 82 Z', S, C.plank, { sw: 2.2 });
  P('M-64 92 q4 -7 6 -2 q4 -5 6 2 q-2 6 -6 6 q-4 0 -6 -6 Z', S, C.leafD, { sw: 1.4 }); augen(S, -57, 91, 0.7, { glow: 1.2 }); P('M-60 95 q3 2 6 0', S, null, { stroke: C.eye, sw: 1.1 });
  P('M-68 86 l-3 -5 M-44 82 l3 -5', S, null, { stroke: INK, sw: 1.6 });
  moosFaden(S, -58, 78, 2, 7);
  // Koboldring: Ring aus Leuchtpilzen
  for (let k = 0; k < 9; k++) { const a = k * 0.698 + 0.3; pilz(S, -112 + Math.cos(a) * 26, 108 + Math.sin(a) * 8, 0.8 + (k % 3) * 0.12, { glow: 1 }); }
  // umgekippter Bäckerkarren am Flussufer
  const cx = -56, cy = 214;
  S.ell(cx + 4, cy + 2, 26, 4.5, C.shade);
  P(`M${cx - 22} ${cy} L${cx - 18} ${cy - 16} L${cx + 20} ${cy - 6} L${cx + 18} ${cy + 1} Q${cx} ${cy + 3} ${cx - 22} ${cy} Z`, S, C.plank, { sw: 2.4 });
  P(`M${cx - 20} ${cy - 7} L${cx + 19} ${cy - 2}`, S, null, { stroke: C.woodD, sw: 1.3 });
  rad(S, cx + 24, cy - 14, 9, true); P(`M${cx - 22} ${cy - 6} h-14`, S, null, { stroke: INK, sw: 4.4 }); P(`M${cx - 22} ${cy - 6} h-14`, S, null, { stroke: C.woodD, sw: 2.2 });
  [[cx - 14, cy + 4], [cx - 4, cy + 7], [cx + 8, cy + 5], [cx + 20, cy + 6], [cx - 28, cy + 3]].forEach(([x, y], i) => { S.ell(x, y, 4.6, 3.4, i % 2 ? '#5a6a3a' : C.mossD, { stroke: INK, sw: 1.3 }); S.circ(x - 1, y - 1, 0.9, C.shroom); });
  // Der Bäckerjunge ist fort: nur seine Mütze liegt am Weg
  S.ell(14, 118, 8, 2.8, C.cream, { stroke: INK, sw: 1.6 }); P('M9 117 Q10 108 14 108 Q19 108 19 117 Z', S, C.stoneL, { sw: 1.6 });
  hase(S, -150, 113, 1); hase(S, -170, 118, -1);
}

export function steg(S) {
  const { cx, cy } = LAKE;
  // morscher Steg: Planken fehlen, Pfosten schief, Ende abgebrochen
  P(`M-34 ${cy - 6} L88 ${cy - 6} L84 ${cy - 1} L92 ${cy + 6} L-34 ${cy + 6} Z`, S, C.plank, { sw: 2.6 });
  for (let x = -26; x < 84; x += 11) { if (x > 40 && x < 52) { S.rect(x - 1, cy - 5, 9, 10, 0, '#161222'); continue; } P(`M${x} ${cy - 5} V${cy + 5}`, S, null, { stroke: C.woodD, sw: 1.1, op: 0.85 }); }
  [[-28, 0], [20, 2], [66, -2]].forEach(([x, l]) => { P(`M${x} ${cy + 6} l${l} 10`, S, null, { stroke: INK, sw: 5 }); P(`M${x} ${cy + 6} l${l} 10`, S, null, { stroke: C.woodD, sw: 2.6 }); });
  P(`M92 ${cy + 4} L106 ${cy + 16} L100 ${cy + 20} L90 ${cy + 8} Z`, S, C.woodD, { sw: 1.6 }); // abgebrochenes Ende ragt aus dem Wasser
  // Ruderboot halb gesunken
  P(`M40 ${cy + 18} Q64 ${cy + 28} 90 ${cy + 18} Q86 ${cy + 24} 66 ${cy + 27} Q46 ${cy + 25} 40 ${cy + 18} Z`, S, C.woodL, { sw: 2.2 });
  S.ell(66, cy + 21, 26, 4, C.waterD, { op: 0.8 }); P(`M42 ${cy + 19} H88`, S, null, { stroke: C.woodD, sw: 1.6 });
  // Angelrute steckt am Stegende, der Angler fehlt; Schwimmer glimmt
  P(`M80 ${cy - 4} L134 ${cy - 40}`, S, null, { stroke: INK, sw: 2.6 }); P(`M80 ${cy - 4} L134 ${cy - 40}`, S, null, { stroke: C.woodL, sw: 1.2 });
  P(`M134 ${cy - 40} Q137 ${cy - 22} 135 ${cy - 4}`, S, null, { stroke: INK, sw: 0.9 });
  S.circ(135, cy - 3, 2.8, LIGHT.glow, { stroke: INK, sw: 1.1 }); S.ell(135, cy, 6, 1.6, C.waterLL, { op: 0.8 });
  P(`M-6 ${cy - 6} l9 1 l-2 -8 l-7 -1 Z`, S, C.woodL, { sw: 1.4 }); // Eimer umgekippt
  pilz(S, -30, cy - 8, 0.7);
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
  const place = (x, y, s, kind) => items.push({ x, y, s, kind });
  const lindeRaum = (x, y) => x > 560 && x < 740 && y < 74; // die Lindenmutter bekommt Luft (Silhouette)
  const ok = (x, y, d = 34) => x > -292 && x < 1196 && !lindeRaum(x, y) && !nearPath(x, y) && !nearRiver(x, y, 84) && !inLake(x, y) && !inField(x, y) && !village(x, y) && !eingangZone(x, y) && !items.some((t) => Math.hypot(t.x - x, (t.y - y) * 1.4) < d);
  // Reihen und Folge wie Wiese neu (gleiche Zufallsfolge): 'tanne' -> schmaler Spukbaum, 'laub' -> breiter Spukbaum; jeder dritte mit Augen
  for (let x = -330; x < 1240; x += 30 + rr() * 22) { const y = 22 + rr() * 26, kind = rr() < 0.38 ? 'tanne' : 'laub'; rr(); rr(); if (ok(x, y, 26)) place(x, y, 0.85 + rr() * 0.4, kind); }
  for (let x = -330; x < 1240; x += 32 + rr() * 24) { const y = 656 + rr() * 14, kind = rr() < 0.4 ? 'tanne' : 'laub'; rr(); rr(); if (ok(x, y, 26)) place(x, y, 0.66 + rr() * 0.22, kind); }
  for (let i = 0; i < 400; i++) { const x = -330 + rr() * 366, y = 62 + rr() * 578; if (x > -10 && rr() < 0.7) continue; const kind = rr() < 0.42 ? 'tanne' : 'laub'; rr(); rr(); if (ok(x, y, 36)) place(x, y, 0.8 + rr() * 0.45, kind); }
  for (let i = 0; i < 200; i++) { const x = 1070 + rr() * 170, y = 50 + rr() * 590; if (ok(x, y, 36)) place(x, y, 0.85 + rr() * 0.4, rr() < 0.4 ? 'tanne' : 'laub'); }
  items.sort((a, b) => a.y - b.y).forEach((t, i) => { S.ell(t.x + 5, t.y + 1, 18 * t.s * 0.62, 4.4 * t.s * 0.62, C.shade); spukBaum(S, t.x, t.y, 0.5 * t.s * (t.kind === 'tanne' ? 0.9 : 1.05), i % 3 === 0, true); });
  // Büsche (mit Augen), Farn, Pilze und Felsen locker im Rand
  const bushes = [];
  for (let i = 0; i < 260; i++) { const x = -330 + rr() * 1560, y = -10 + rr() * 680; if (inField(x, y) || village(x, y) || eingangZone(x, y) || nearPath(x, y) || nearRiver(x, y, 40) || inLake(x, y)) continue; if (x < 36 || x > 860 || y < 50 || y > 600) bushes.push([x, y, rr()]); }
  bushes.slice(0, 80).sort((a, b) => a[1] - b[1]).forEach(([x, y, k], i) => { if (k < 0.2) busch(S, x, y, 0.8 + k * 0.5, i % 2 === 0); else if (k < 0.5) farn(S, x, y, 0.8); else if (k < 0.74) pilzGruppe(S, x, y, 0.9, 3); else if (k < 0.8) busch(S, x, y, 0.8, false); else fels(S, x, y, 0.8 + k * 0.4); });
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
    else if (k < 0.82) { const c = [C.white, C.pinkL, C.pink, C.cream, '#9fb4e8'][(r() * 5) | 0]; S.circ(x, y, 1.9, c, { stroke: INK, sw: 0.9 }); S.circ(x, y, 0.6, k < 0.6 ? C.eye : C.cream); if (!inFeld && r() < 0.5) { S.path(`M${f(x)} ${f(y + 2)} v3`, null, { stroke: C.leafD, sw: 1.2 }); } }
    else if (k < 0.92) S.ell(x, y, 3 + r() * 2.2, 2 + r(), r() < 0.5 ? '#7a7488' : '#6a6478', { stroke: 'rgba(43,26,16,.45)', sw: 0.9 });
    else { S.circ(x, y, 1.5, C.shroom, { op: 0.75 }); }
  }
  // Pilz- und Augeninseln im Rand (dichter), nie im Feld
  [[-250, 380], [-180, 560], [-60, 440], [-300, 140], [1090, 590], [1150, 80], [440, 640], [250, 636], [700, 640], [560, 26], [300, 22], [760, 28]].forEach(([x, y], i) => {
    for (let k = 0; k < 6; k++) { const a = r() * 6.28, d = 6 + r() * 20; const c = [C.pink, C.white, C.pinkL, '#9fb4e8'][(i + k) % 4]; flower(S, x + Math.cos(a) * d * 1.4, y + Math.sin(a) * d * 0.7, c, 2.3); }
    if (i % 3 === 0) pilzGruppe(S, x + 4, y - 4, 0.9, 2);
  });
}
