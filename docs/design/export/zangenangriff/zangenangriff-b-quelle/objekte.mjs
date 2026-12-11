// Festplatz-Bauten im Feld (auf blockierten Kacheln) der Variante B
import { C, INK, f, rng, shadow, kuerbis, ballen, person, wimpel, erntekranz, garbe, prop, halo, tuft } from './lib-b.mjs';

const P = (d, S, fill, o) => S.path(d, fill, o);
// Anker für Bewegung: S.anims.push({ fig, x, y, klasse, phase_s, scale })
const anim = (S, fig, x, y, klasse, extra = {}) => { (S.anims ||= []).push({ figur: fig, x: f(x), y: f(y), klasse, ...extra }); };

// ---- Fachwerkhaus (Vorderansicht, Satteldach) ----
export function haus(S, cx, fy, w, o = {}) {
  const { wh = 34, rh = 26, wall = C.putz, wallD = C.putzD, roof = C.roof, roofL = C.roofL, roofD = C.roofD, door = 0.5, win = [0.2, 0.8], chim = 0.82, wreath = true, shutter = C.moos, flowers = true, smoke = true, doorCol = C.woodL } = o;
  const x0 = cx - w / 2, x1 = cx + w / 2, top = fy - wh;
  shadow(S, cx + 4, fy + 1, w * 0.58, 5);
  // Schornstein hinter dem Dach
  const chx = x0 + w * chim;
  P(`M${f(chx - 5)} ${f(top - rh * 0.55)} V${f(top - rh - 9)} H${f(chx + 5)} V${f(top - rh * 0.55)} Z`, S, C.stone, { sw: 2 });
  P(`M${f(chx - 6.4)} ${f(top - rh - 9)} H${f(chx + 6.4)} V${f(top - rh - 12)} H${f(chx - 6.4)} Z`, S, C.stoneD, { sw: 1.6 });
  if (smoke) anim(S, 'rauch-faden', chx, top - rh - 13, 'rise', { phase_s: -((cx * 7) % 6) });
  // Wand
  P(`M${f(x0)} ${f(fy)} L${f(x0 + 0.6)} ${f(top)} L${f(x1 - 0.6)} ${f(top)} L${f(x1)} ${f(fy)} Q${f(cx)} ${f(fy + 1.6)} ${f(x0)} ${f(fy)} Z`, S, wall, { sw: 2.6 });
  P(`M${f(x0 + 1.5)} ${f(fy - 1)} L${f(x0 + 2)} ${f(top + 2)} L${f(x0 + w * 0.34)} ${f(top + 2)} L${f(x0 + w * 0.3)} ${f(fy - 1)} Z`, S, '#fff3d2', { stroke: null, op: 0.45 });
  P(`M${f(x0)} ${f(fy - 5)} H${f(x1)} L${f(x1)} ${f(fy)} Q${f(cx)} ${f(fy + 1.6)} ${f(x0)} ${f(fy)} Z`, S, C.stoneD, { stroke: null, op: 0.7 });
  // Gebälk
  const tb = { stroke: C.woodD, sw: 2.6, cap: 'butt' };
  P(`M${f(x0 + 2)} ${f(top + 11)} H${f(x1 - 2)}`, S, null, tb);
  [0.0, 0.37, 0.63, 1.0].forEach((k) => P(`M${f(x0 + 2 + (w - 4) * k)} ${f(top + 1)} V${f(fy - 5)}`, S, null, tb));
  P(`M${f(x0 + 2)} ${f(top + 11)} L${f(x0 + w * 0.16)} ${f(top + 2)} M${f(x1 - 2)} ${f(top + 11)} L${f(x1 - w * 0.16)} ${f(top + 2)}`, S, null, { stroke: C.woodD, sw: 2.2 });
  // Fenster
  win.forEach((k) => {
    const wx = x0 + w * k; if (Math.abs(k - door) < 0.12) return;
    P(`M${f(wx - 7)} ${f(fy - 24)} H${f(wx + 7)} V${f(fy - 10)} H${f(wx - 7)} Z`, S, '#bfe3e6', { sw: 2 });
    P(`M${f(wx - 7)} ${f(fy - 24)} L${f(wx - 1)} ${f(fy - 24)} L${f(wx - 7)} ${f(fy - 17)} Z`, S, '#fff', { stroke: null, op: 0.6 });
    P(`M${f(wx)} ${f(fy - 24)} V${f(fy - 10)} M${f(wx - 7)} ${f(fy - 17)} H${f(wx + 7)}`, S, null, { stroke: INK, sw: 1.4 });
    P(`M${f(wx - 12)} ${f(fy - 24)} H${f(wx - 8)} V${f(fy - 10)} H${f(wx - 12)} Z M${f(wx + 8)} ${f(fy - 24)} H${f(wx + 12)} V${f(fy - 10)} H${f(wx + 8)} Z`, S, shutter, { sw: 1.5 });
    if (flowers) { P(`M${f(wx - 8)} ${f(fy - 9)} H${f(wx + 8)} V${f(fy - 5)} H${f(wx - 8)} Z`, S, C.wood, { sw: 1.5 }); [-5, -1.5, 2, 5.5].forEach((d, i) => S.circ(wx + d, fy - 11, 2.2, [C.red, C.gelb, C.laubO, C.red][i], { stroke: INK, sw: 1 })); }
  });
  // Tür
  const dx = x0 + w * door;
  P(`M${f(dx - 7)} ${f(fy)} V${f(fy - 17)} Q${f(dx - 7)} ${f(fy - 24)} ${f(dx)} ${f(fy - 24)} Q${f(dx + 7)} ${f(fy - 24)} ${f(dx + 7)} ${f(fy - 17)} V${f(fy)} Z`, S, doorCol, { sw: 2.2 });
  P(`M${f(dx)} ${f(fy - 24)} V${f(fy)} M${f(dx - 7)} ${f(fy - 12)} H${f(dx + 7)}`, S, null, { stroke: C.woodD, sw: 1.2 });
  S.circ(dx + 3.4, fy - 10, 1, C.gelb, { stroke: INK, sw: 0.8 });
  if (wreath) erntekranz(S, dx, fy - 31, 6.6);
  // Dach (Ziegel): Vorderkante leicht durchhängend, Reihen, Licht links
  P(`M${f(x0 - 9)} ${f(top + 4)} Q${f(x0 - 3)} ${f(top - rh * 0.5)} ${f(x0 + 9)} ${f(top - rh)} L${f(x1 - 9)} ${f(top - rh)} Q${f(x1 + 3)} ${f(top - rh * 0.5)} ${f(x1 + 9)} ${f(top + 4)} Q${f(cx)} ${f(top + 8)} ${f(x0 - 9)} ${f(top + 4)} Z`, S, roof, { sw: 2.8 });
  P(`M${f(x0 - 5)} ${f(top + 1)} Q${f(x0 - 1)} ${f(top - rh * 0.5)} ${f(x0 + 10)} ${f(top - rh + 2)} L${f(x0 + w * 0.3)} ${f(top - rh + 2)} Q${f(x0 + w * 0.2)} ${f(top - rh * 0.4)} ${f(x0 + w * 0.16)} ${f(top + 4)} Z`, S, roofL, { stroke: null, op: 0.7 });
  [0.34, 0.66].forEach((k) => P(`M${f(x0 - 7 + 6 * k)} ${f(top + 3 - (rh + 0) * k * 0.94)} Q${f(cx)} ${f(top + 6 - rh * k)} ${f(x1 + 7 - 6 * k)} ${f(top + 3 - rh * k * 0.94)}`, S, null, { stroke: roofD, sw: 1.7, op: 0.85 }));
  for (let k = 0; k < Math.floor(w / 9); k++) { const rx = x0 + 4 + k * 9 + (k % 2) * 3; P(`M${f(rx)} ${f(top + 2)} q${f(0)} ${f(-5)} ${f(1)} ${f(-8)}`, S, null, { stroke: roofD, sw: 1.3, op: 0.5 }); }
  return { chimney: [chx, top - rh - 13] };
}

// ---- Windmühle ([12,0],[13,0],[12,1],[13,1]; Nabe bei (570,76)) ----
export function muehle(S) {
  shadow(S, 584, 130, 38, 7);
  P('M541 129 Q543 118 545 112 L595 112 Q597 118 599 129 Q570 133 541 129 Z', S, C.stone, { sw: 2.4 });
  P('M545 112 Q548 96 553 82 L587 82 Q592 96 595 112 Z', S, C.putz, { sw: 2.4 });
  P('M545 112 Q548 96 553 82 L561 82 Q556 98 553 112 Z', S, '#fff3d2', { stroke: null, op: 0.55 });
  P('M575 82 L587 82 Q592 96 595 112 L577 112 Z', S, C.putzD, { stroke: null, op: 0.75 });
  P('M549 100 H592 M551 90 H590', S, null, { stroke: C.putzD, sw: 1.2, op: 0.7 });
  // Balkon
  P('M543 112 Q570 117 597 112', S, null, { stroke: INK, sw: 5.4 }); P('M543 112 Q570 117 597 112', S, null, { stroke: C.woodL, sw: 3 });
  // Tür und Fenster, Mehlsäcke
  P('M562 129 V122 Q562 116 570 116 Q578 116 578 122 V129 Z', S, C.woodL, { sw: 2 }); P('M570 116 V129', S, null, { stroke: C.woodD, sw: 1.2 });
  S.circ(570, 98, 4.2, '#bfe3e6', { stroke: INK, sw: 1.8 }); P('M570 94 V102 M566 98 H574', S, null, { stroke: INK, sw: 1 });
  [[545, 128], [553, 130]].forEach(([x, y], i) => { P(`M${x - 5} ${y} Q${x - 6} ${y - 8} ${x - 2} ${y - 9.5} L${x + 2} ${y - 9.5} Q${x + 6} ${y - 8} ${x + 5} ${y} Z`, S, i ? C.creme : '#f4e6c4', { sw: 1.6 }); P(`M${x - 3} ${y - 9.5} H${x + 3}`, S, null, { stroke: INK, sw: 1.2 }); });
  // Kappe (Holz-Haube) und Spitze
  P('M547 85 Q550 66 570 59 Q590 66 593 85 Q570 91 547 85 Z', S, C.roof, { sw: 2.6 });
  P('M549 83 Q551 68 565 62 Q556 72 557 86 Z', S, C.roofL, { stroke: null, op: 0.75 });
  P('M553 80 Q570 85 587 80', S, null, { stroke: C.roofD, sw: 1.5, op: 0.8 });
  S.circ(570, 58, 2.6, C.gelb, { stroke: INK, sw: 1.4 });
  S.circ(570, 76, 4.8, C.woodD, { stroke: INK, sw: 2 }); S.circ(570, 76, 1.7, C.gelb);
  anim(S, 'muehlenfluegel', 570, 76, 'spin', { phase_s: -1 });
}

// ---- Festscheune ([7..9,0..1] = x 330..450, y 50..130) ----
export function scheune(S) {
  shadow(S, 396, 131, 66, 7);
  const wallC = '#b5573a', wallL = '#cc7048', wallD = '#8c3f2a';
  P('M336 130 L336 94 L345 74 L390 57 L435 74 L444 94 L444 130 Z', S, wallC, { sw: 2.8 });
  // Bretter
  for (let x = 344; x < 440; x += 8) P(`M${x} 128 V${x < 360 || x > 420 ? 96 : 84}`, S, null, { stroke: wallD, sw: 1.1, op: 0.55 });
  P('M338 128 L338 95 L346 77 L360 71 L350 128 Z', S, wallL, { stroke: null, op: 0.45 });
  // Giebelkante (Gesims)
  P('M334 95 L343 72 L390 54 L437 72 L446 95', S, null, { stroke: INK, sw: 6.2 }); P('M334 95 L343 72 L390 54 L437 72 L446 95', S, null, { stroke: C.creme, sw: 3.4 });
  // Tor, offen mit Heu
  P('M372 130 V102 Q372 94 390 94 Q408 94 408 102 V130 Z', S, '#4a2a18', { sw: 2.4 });
  P('M374 129 Q380 112 390 114 Q400 111 406 129 Z', S, C.stroh, { sw: 1.8 });
  P('M378 126 l4 -7 M388 127 l-1 -9 M398 127 l3 -8', S, null, { stroke: C.strohD, sw: 1.3, cap: 'round' });
  P('M372 130 L359 130 L359 104 L372 100 Z', S, C.woodL, { sw: 2.2 }); P('M408 130 L421 130 L421 104 L408 100 Z', S, C.woodL, { sw: 2.2 });
  P('M359 104 L372 130 M372 100 L359 130 M408 100 L421 130 M421 104 L408 130', S, null, { stroke: C.creme, sw: 1.6, op: 0.95 });
  // Heuluke mit Erntekranz
  P('M381 82 H399 V92 H381 Z', S, '#4a2a18', { sw: 2 }); P('M382 91 q4 -9 9 -6 q5 -5 8 6 Z', S, C.stroh, { sw: 1.4 });
  erntekranz(S, 390, 71, 8);
  // Hahn auf dem First, Fahne
  P('M388 55 L388 47 Q386 44 388 42 L392 43 L391 47 L392 55 Z', S, C.gelb, { sw: 1.4 });
  anim(S, 'fahne-2', 390, 38, 'wave', { scale: 1.4 });
  // Leiter links, Heugabel
  P('M340 130 L346 92 M350 130 L356 92', S, null, { stroke: INK, sw: 3.8 }); P('M340 130 L346 92 M350 130 L356 92', S, null, { stroke: C.woodL, sw: 1.8 });
  [100, 108, 116, 124].forEach((y) => P(`M${341 + (130 - y) * 0.0 + 0.1 * (130 - y)} ${y} H${352 + 0.1 * (130 - y)}`, S, null, { stroke: INK, sw: 1.6 }));
  // Bauer mit Heugabel im Tor, Hund
  person(S, 391, 130, { shirt: C.red, pants: C.woodD, hat: 'strohhut', pose: 'gabel', tool: 'gabel', dir: 1 });
  person(S, 424, 131, { shirt: C.moos, pants: C.woodD, hat: null, hair: '#a05a2a', pose: 'run', dir: -1, s: 0.9 });
}

// ---- Eichen und Strohballen-Turm ([5,0],[6,0] / [2,0],[3,0]) ----
export function hainEichen(S) {
  S.ell(278, 90, 30, 6, C.shade);
  S.add(prop('laubbaum', 268, 88, 0.88)); S.add(prop('laubbaum', 308, 90, 0.8, { round: ['#a8492a', '#d9692f', '#f2b45e'] }));
  // Fallobst und Kranz an der Rinde
  [[285, 88], [296, 89], [261, 87]].forEach(([x, y], i) => S.circ(x, y, 2.4, i % 2 ? C.gelb : C.red, { stroke: INK, sw: 1 }));
}
export function strohturm(S) {
  shadow(S, 172, 91, 44, 6);
  ballen(S, 150, 76, 13); ballen(S, 192, 77, 13); ballen(S, 171, 55, 13);
  P('M188 62 L208 36 M184 62 L204 36', S, null, { stroke: INK, sw: 3.4 }); P('M188 62 L208 36 M184 62 L204 36', S, null, { stroke: C.woodL, sw: 1.6 });
  kuerbis(S, 215, 84, 7, {}); kuerbis(S, 130, 84, 6, {});
}

// ---- Fachwerkhaus oben rechts ([16..18,0] = x 690..810, y 50..90) ----
export function dorfhaus(S) {
  haus(S, 750, 90, 112, { wh: 26, rh: 28, wall: '#f1dcae', roof: '#c5603a', roofL: '#e48a58', door: 0.28, win: [0.6, 0.85], chim: 0.78 });
  kuerbis(S, 700, 88, 7); kuerbis(S, 712, 91, 5.5, { col: '#f0902f' });
}

// ---- Garbenfeld mit Vogelscheuche ([0..2,6..8] = x 50..170, y 290..410) ----
export function garbenfeld(S) {
  const r = rng(31);
  // gemähtes Stück: warme Fläche mit Stoppelreihen (weiche Kontur, keine Linealform)
  S.path('M52 300 Q60 288 100 291 Q140 287 168 296 Q176 330 169 360 Q174 392 166 408 Q120 414 80 410 Q56 408 52 404 Q46 360 52 300 Z', C.goldL, { stroke: C.goldDD, sw: 1.4, op: 0.95 });
  for (let y = 304; y < 404; y += 12) S.path(`M${56 + r() * 6} ${y} Q110 ${y - 4 + r() * 5} ${164 - r() * 6} ${y + 1}`, null, { stroke: C.goldD, sw: 1.3, op: 0.6 });
  for (let i = 0; i < 26; i++) { const x = 58 + r() * 108, y = 298 + r() * 108; S.path(`M${f(x)} ${f(y)} l${f(1.4)} ${f(-5)} M${f(x + 3)} ${f(y)} l${f(-1)} ${f(-4)}`, null, { stroke: C.strohD, sw: 1.2, cap: 'round', op: 0.8 }); }
  [[70, 318], [110, 318], [150, 318], [70, 358], [150, 358], [70, 398], [110, 398], [150, 398]].forEach(([x, y]) => garbe(S, x, y, 0.95));
  vogelscheuche(S, 110, 360);
  person(S, 50, 392, { shirt: C.burg, hat: 'haube', skirt: true, pose: 'korb', dir: -1, hair: '#a05a2a' });
}
function vogelscheuche(S, x, y) {
  shadow(S, x + 4, y + 2, 17, 4.5);
  P(`M${x} ${y + 1} V${y - 38}`, S, null, { stroke: INK, sw: 5 }); P(`M${x} ${y + 1} V${y - 38}`, S, null, { stroke: C.woodL, sw: 2.6 });
  P(`M${x - 22} ${y - 25} L${x + 22} ${y - 28}`, S, null, { stroke: INK, sw: 5 }); P(`M${x - 22} ${y - 25} L${x + 22} ${y - 28}`, S, null, { stroke: C.woodL, sw: 2.6 });
  // Strohhände
  [[-22, -25], [22, -28]].forEach(([dx, dy]) => P(`M${x + dx} ${y + dy} l${dx < 0 ? -5 : 5} -4 m${dx < 0 ? 5 : -5} 4 l${dx < 0 ? -6 : 6} 1 m${dx < 0 ? 6 : -6} -1 l${dx < 0 ? -4 : 4} 5`, S, null, { stroke: C.strohD, sw: 2, cap: 'round' }));
  // Hemd
  P(`M${x - 9} ${y - 28} Q${x - 12} ${y - 14} ${x - 7} ${y - 6} L${x + 7} ${y - 5} Q${x + 12} ${y - 14} ${x + 9} ${y - 29} Q${x} ${y - 24} ${x - 9} ${y - 28} Z`, S, C.blau, { sw: 2.2 });
  P(`M${x - 5} ${y - 19} h5 v5 h-5 z`, S, C.gelb, { sw: 1.2 }); P(`M${x - 7} ${y - 6} l-2 6 M${x} ${y - 6} l0 7 M${x + 7} ${y - 6} l2 6`, S, null, { stroke: C.strohD, sw: 1.8, cap: 'round' });
  // Kopf (Sack), Hut, Gesicht
  S.circ(x, y - 38, 8, '#e8d2a0', { stroke: INK, sw: 2.2 });
  S.circ(x - 3, y - 39.5, 1.5, INK); S.circ(x + 3, y - 39.5, 1.5, INK); P(`M${x - 4} ${y - 34} q2 2 4 0 t4 0`, S, null, { stroke: INK, sw: 1.2 }); P(`M${x - 5} ${y - 45} l2 -3 M${x + 5} ${y - 45} l-2 -3`, S, null, { stroke: C.woodD, sw: 1 });
  S.ell(x, y - 45, 13, 3.3, C.stroh, { stroke: INK, sw: 2 }); P(`M${x - 6.4} ${y - 46} Q${x} ${y - 57} ${x + 6.4} ${y - 46} Z`, S, C.strohL, { sw: 2 }); P(`M${x - 6} ${y - 48} H${x + 6}`, S, null, { stroke: C.red, sw: 1.8 });
}

// ---- Festbühne / Pavillon ([11..13,3..4] = x 490..610, y 170..250) ----
export function buehne(S) {
  shadow(S, 556, 251, 64, 7);
  // hintere Pfosten
  [504, 596].forEach((x) => { P(`M${x} 208 V160`, S, null, { stroke: INK, sw: 5.6 }); P(`M${x} 208 V160`, S, null, { stroke: C.woodD, sw: 3 }); });
  // Rückwand: Tuch mit Girlande
  P('M506 206 L506 166 Q550 174 594 166 L594 206 Z', S, '#f3d79a', { sw: 2 });
  P('M510 196 Q550 204 590 196 M510 184 Q550 192 590 184', S, null, { stroke: '#d9b46a', sw: 1.5, op: 0.8 });
  // Bühnenboden
  P('M497 207 H603 L610 228 H490 Z', S, C.woodL, { sw: 2.6 });
  for (let x = 505; x < 600; x += 13) P(`M${x} 208 L${x - 3} 227`, S, null, { stroke: C.woodD, sw: 1.1, op: 0.55 });
  P('M490 228 H610 V247 Q550 251 490 247 Z', S, C.wood, { sw: 2.6 });
  for (let x = 498; x < 606; x += 11) P(`M${x} 229 V247`, S, null, { stroke: C.woodD, sw: 1.2, op: 0.7 });
  P('M492 230 H520 V246 Q506 248 492 246 Z', S, C.woodL, { stroke: null, op: 0.35 });
  // Treppe vorne mittig
  P('M535 247 H565 V252 H535 Z', S, C.woodD, { sw: 2 }); P('M540 252 H560 V256 H540 Z', S, C.wood, { sw: 1.8 });
  // Musikanten (vor der Rückwand, auf dem Boden)
  const mx = 214;
  // Fiedler
  person(S, 523, 224, { shirt: C.moos, pants: C.woodD, hat: 'filz', pose: 'carry', dir: 1 });
  P('M529 207 Q534 205 534 210 Q534 215 529 214 Q525 213 526 209 Z', S, C.woodL, { sw: 1.5 }); P('M524 203 L536 217', S, null, { stroke: INK, sw: 1.3 });
  // Tänzerin mittig, jubelt
  person(S, 551, 226, { shirt: C.red, skirt: true, pose: 'cheer', hat: 'haube', hair: '#a05a2a' });
  // Trommler
  person(S, 582, 224, { shirt: C.blau, pants: C.woodD, hat: null, hair: '#3a2414', pose: 'carry', dir: -1 });
  P('M574 218 V227 Q580 231 586 227 V218 Z', S, C.creme, { sw: 1.7 }); S.ell(580, 218, 6, 2.2, '#f6e9c6', { stroke: INK, sw: 1.5 }); P('M570 208 L576 214 M590 208 L584 214', S, null, { stroke: INK, sw: 1.5, cap: 'round' });
  // vordere Pfosten
  [494, 606].forEach((x) => { P(`M${x} 230 V170`, S, null, { stroke: INK, sw: 6.2 }); P(`M${x} 230 V170`, S, null, { stroke: C.wood, sw: 3.4 }); });
  // Dach: gestreifte Haube mit Zackenkante
  P('M484 172 Q492 156 522 150 L578 150 Q608 156 616 172 Q604 168 594 174 Q583 168 572 174 Q561 168 550 174 Q539 168 528 174 Q517 168 506 174 Q496 168 484 172 Z', S, C.red, { sw: 2.8 });
  [[522, 150, 506, 174], [578, 150, 594, 174], [550, 148, 550, 174]].forEach(([ax, ay, bx, by], i) => P(`M${f(ax - 6)} ${ay} L${f(ax + 6)} ${ay} L${f(bx + 7)} ${by} L${f(bx - 7)} ${by} Z`, S, C.creme, { stroke: null, op: i === 2 ? 0.95 : 0.95 }));
  [[536, 150, 528, 174], [564, 150, 572, 174]].forEach(([ax, ay, bx, by]) => P(`M${f(ax - 5)} ${ay} L${f(ax + 5)} ${ay} L${f(bx + 6)} ${by} L${f(bx - 6)} ${by} Z`, S, C.creme, { stroke: null, op: 0.95 }));
  P('M484 172 Q492 156 522 150 L578 150 Q608 156 616 172', S, null, { stroke: INK, sw: 2.6 });
  P('M530 176 L534 182 L538 176 M562 176 L566 182 L570 176', S, null, { stroke: INK, sw: 1, op: 0 });
  // Spitze: Kranz-Knauf, Fahne
  S.circ(550, 146, 4, C.gelb, { stroke: INK, sw: 1.8 });
  anim(S, 'fahne-2', 550, 141, 'wave', { scale: 1.5 });
  // Girlanden zwischen den Pfosten vorn, Lampions
  wimpel(S, [[494, 177], [550, 182], [606, 177]], { sag: 4, gap: 11, size: 4.6 });
  erntekranz(S, 550, 186, 5.8);
  anim(S, 'lampion', 505, 184, 'curl', { phase_s: -0.4 }); anim(S, 'lampion', 595, 184, 'curl', { phase_s: -1.6 });
  // Laternen auf kleinen Pfählen links und rechts der Treppe
  lampe(S, 480, 247); lampe(S, 622, 247);
}
// kleine Laterne mit sichtbarer Quelle (Props: laterne, Tag-Farbsatz)
export function lampe(S, x, y, s = 0.62) {
  halo(S, x, y - 46 * s, 14 * s, '#ffcf70', 1.4);
  S.ell(x + 3, y + 1, 9 * s, 2.4, C.shade);
  S.add(prop('laterne', x, y, s));
}

// ---- Festtafeln ([12,5],[13,5] = x 530..610, y 250..290) ----
export function tafeln(S) {
  shadow(S, 572, 291, 40, 4.5);
  // Bank hinten, Tafel links (heil), umgestürzte Tafel rechts
  P('M532 270 H566 V276 H532 Z', S, C.woodD, { sw: 1.8 });
  P('M531 264 H570 L574 282 H527 Z', S, '#f6e9c6', { sw: 2.4 });
  for (let i = 0; i < 5; i++) P(`M${527 + i * 9} ${264 + i % 2 * 0} h4 v${18} h-4 z`, S, C.red, { stroke: null, op: 0.55 });
  P('M527 282 q3 4 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0', S, null, { stroke: INK, sw: 1.8 });
  P('M531 264 H570', S, null, { stroke: INK, sw: 2 });
  // Kessel mit Suppe, Brot, Äpfel, Krüge
  S.ell(543, 262, 7, 3, '#4a3a30', { stroke: INK, sw: 1.6 }); P('M536 262 Q537 270 543 271 Q549 270 550 262 Z', S, '#4a4a52', { sw: 1.8 }); S.ell(543, 262, 5.2, 1.8, '#f08a2a');
  S.ell(559, 261, 5.2, 2.6, '#d9a45a', { stroke: INK, sw: 1.6 }); P('M555 260 l3 -1.4 M559 259.6 l3 -1.4', S, null, { stroke: '#8a5a2b', sw: 1 });
  S.circ(565, 262, 2.6, C.red, { stroke: INK, sw: 1.2 }); S.circ(569, 263, 2.4, C.gelb, { stroke: INK, sw: 1.2 });
  P('M549 256 h5 v7 h-5 z', S, C.stoneL, { sw: 1.6 }); P('M554 258 q3 1 0 4', S, null, { stroke: INK, sw: 1.3 });
  // umgestürzter Tisch rechts: Platte schräg, Beine ragen hoch, Tuch hängt herab
  P('M580 276 L604 258 L609 263 L585 281 Z', S, C.woodL, { sw: 2.2 });
  P('M587 270 L590 256 M600 262 L605 250', S, null, { stroke: INK, sw: 4.6 }); P('M587 270 L590 256 M600 262 L605 250', S, null, { stroke: C.woodD, sw: 2.2 });
  P('M581 278 Q574 283 572 290 L581 289 L585 281 Z', S, C.red, { sw: 1.4 });
  S.ell(570, 287, 6, 2, '#f08a2a', { op: 0.95, stroke: INK, sw: 1 }); S.circ(566, 280, 2.4, C.red, { stroke: INK, sw: 1.2 }); S.circ(584, 286, 2.3, C.gelb, { stroke: INK, sw: 1.2 });
  hund(S, 603, 290);
}
function hund(S, x, y) {
  S.ell(x + 2, y + 0.5, 9, 2.4, C.shade);
  P(`M${x - 7} ${y - 6} Q${x - 8} ${y - 11} ${x - 2} ${y - 11} L${x + 6} ${y - 10} Q${x + 10} ${y - 8} ${x + 9} ${y - 5} L${x + 8} ${y} H${x + 5} L${x + 4} ${y - 3} L${x - 4} ${y - 3} L${x - 5} ${y} H${x - 8} Z`, S, '#b87a3a', { sw: 1.8 });
  S.circ(x + 9, y - 10, 3.6, '#b87a3a', { stroke: INK, sw: 1.6 }); P(`M${x + 8} ${y - 14} l-2 4 l4 -1 z`, S, '#8a5326', { sw: 1.2 }); S.circ(x + 10.4, y - 10.6, 0.8, INK);
  P(`M${x + 12} ${y - 9} h5`, S, null, { stroke: '#c4452f', sw: 2.6, cap: 'round' }); P(`M${x - 8} ${y - 7} q-4 -3 -3 -7`, S, null, { stroke: INK, sw: 3 }); P(`M${x - 8} ${y - 7} q-4 -3 -3 -7`, S, null, { stroke: '#b87a3a', sw: 1.4 });
}

// ---- Marktplatz ([6,7] Apfelstand, [7,7] Brunnen, [8,7] Bäckerstand; y 330..370) ----
export function marktplatz(S) {
  stand(S, 310, 370, { awn: [C.red, C.creme], goods: 'apfel', who: { shirt: C.moos, hat: 'haube', skirt: true } });
  brunnen(S, 350, 366);
  stand(S, 390, 370, { awn: [C.blau, C.creme], goods: 'brot', who: { shirt: C.burg, hat: null, hair: '#3a2414' } });
  wimpel(S, [[298, 326], [350, 318], [402, 326]], { sag: 8, gap: 10 });
}
function stand(S, cx, fy, o) {
  const x0 = cx - 19, x1 = cx + 19;
  shadow(S, cx + 4, fy + 1, 22, 3.6);
  // Pfosten hinten, Verkäufer
  P(`M${x0 + 1} ${fy - 6} V${fy - 36} M${x1 - 1} ${fy - 6} V${fy - 36}`, S, null, { stroke: INK, sw: 4.6 }); P(`M${x0 + 1} ${fy - 6} V${fy - 36} M${x1 - 1} ${fy - 6} V${fy - 36}`, S, null, { stroke: C.woodL, sw: 2.2 });
  person(S, cx + 1, fy - 3, { ...o.who, pants: C.woodD, pose: 'wave', s: 0.9 });
  // Theke
  P(`M${x0 - 1} ${fy - 11} H${x1 + 1} V${fy} H${x0 - 1} Z`, S, C.wood, { sw: 2.4 }); P(`M${x0 + 4} ${fy - 11} V${fy} M${cx + 2} ${fy - 11} V${fy} M${x1 - 4} ${fy - 11} V${fy}`, S, null, { stroke: C.woodD, sw: 1, op: 0.6 });
  P(`M${x0 - 3} ${fy - 13} H${x1 + 3} V${fy - 10} H${x0 - 3} Z`, S, C.woodL, { sw: 2 });
  if (o.goods === 'apfel') { [-12, -5, 2, 9, 15].forEach((d, i) => S.circ(cx + d, fy - 16.5 - (i % 2) * 0, 3.1, i % 2 ? C.gelb : C.red, { stroke: INK, sw: 1.3 })); kuerbis(S, cx - 14, fy - 4, 4.5); }
  else { [-11, -2, 8].forEach((d) => { S.ell(cx + d, fy - 16, 5, 2.8, '#d9a45a', { stroke: INK, sw: 1.4 }); P(`M${cx + d - 3} ${fy - 17} l2 -1.4 M${cx + d + 1} ${fy - 17} l2 -1.4`, S, null, { stroke: '#8a5a2b', sw: 0.9 }); }); }
  // Markise (Zackenkante), ragt etwas über die Kachel nach oben
  P(`M${x0 - 5} ${fy - 33} L${x0 + 1} ${fy - 46} H${x1 - 1} L${x1 + 5} ${fy - 33} Q${x1 + 3} ${fy - 30} ${x1 - 1} ${fy - 31} q-4 3 -8 0 q-4 3 -8 0 q-4 3 -8 0 q-4 3 -8 0 Q${x0 - 3} ${fy - 30} ${x0 - 5} ${fy - 33} Z`, S, o.awn[0], { sw: 2.4 });
  [0, 2, 4].forEach((k) => P(`M${x0 + 1 + k * 8} ${fy - 46} h${4.4} L${x0 - 4 + k * 8 + 4 + 6} ${fy - 33} h-8 z`, S, o.awn[1], { stroke: null, op: 0.95 }));
  P(`M${x0 - 5} ${fy - 33} L${x0 + 1} ${fy - 46} H${x1 - 1} L${x1 + 5} ${fy - 33}`, S, null, { stroke: INK, sw: 2.2 });
}
function brunnen(S, cx, fy) {
  shadow(S, cx + 3, fy + 1, 22, 4);
  // Rand (Steinring), Wasser, Holzdach auf zwei Pfosten, Eimer
  P(`M${cx - 15} ${fy - 14} Q${cx - 16} ${fy - 2} ${cx - 8} ${fy} L${cx + 8} ${fy} Q${cx + 16} ${fy - 2} ${cx + 15} ${fy - 14} Z`, S, C.stone, { sw: 2.5 });
  S.ell(cx, fy - 14, 15, 5.4, C.stoneL, { stroke: INK, sw: 2.4 }); S.ell(cx, fy - 13.6, 11.5, 3.5, '#3b8fb0'); S.ell(cx - 3, fy - 14.4, 4, 1.1, '#bfe9f2', { op: 0.9 });
  P(`M${cx - 8} ${fy - 6} h5 M${cx + 1} ${fy - 3} h6 M${cx - 13} ${fy - 9} v4`, S, null, { stroke: C.stoneD, sw: 1.2, op: 0.7 });
  P(`M${cx - 12} ${fy - 13} V${fy - 38} M${cx + 12} ${fy - 13} V${fy - 38}`, S, null, { stroke: INK, sw: 4.8 }); P(`M${cx - 12} ${fy - 13} V${fy - 38} M${cx + 12} ${fy - 13} V${fy - 38}`, S, null, { stroke: C.woodL, sw: 2.4 });
  P(`M${cx - 18} ${fy - 35} L${cx} ${fy - 48} L${cx + 18} ${fy - 35} Q${cx} ${fy - 31} ${cx - 18} ${fy - 35} Z`, S, C.roof, { sw: 2.4 }); P(`M${cx - 14} ${fy - 37} L${cx - 1} ${fy - 46} L${cx - 1} ${fy - 34} Z`, S, C.roofL, { stroke: null, op: 0.7 });
  P(`M${cx} ${fy - 34} V${fy - 20}`, S, null, { stroke: INK, sw: 1.5 }); P(`M${cx - 3} ${fy - 20} H${cx + 3} V${fy - 14.4} H${cx - 3} Z`, S, C.woodL, { sw: 1.6 });
}

// ---- Apfelbäume ([1,9], [1,11]) ----
export function apfelbaeume(S) {
  [[110, 446]].forEach(([x, y], i) => {
    S.ell(x + 6, y + 1, 20, 5, C.shade);
    S.add(prop('laubbaum', x, y, 0.72, { round: ['#a8492a', '#d9692f', '#f2b45e'] }));
    [[-10, -34], [8, -36], [-2, -48], [14, -26], [-16, -22]].forEach(([dx, dy], k) => S.circ(x + dx * 0.9, y + dy * 0.9, 2.5, C.red, { stroke: INK, sw: 1.2 }));
  });
  // Fallobst und ein Korb am Stamm
  S.circ(96, 447, 2.4, C.red, { stroke: INK, sw: 1.1 }); S.circ(124, 448, 2.4, C.gelb, { stroke: INK, sw: 1.1 });
  P('M118 444 Q122 452 130 444 Z', S, C.woodL, { sw: 1.5 });
}

// ---- Kürbisfeld ([5..9,12..13] = x 250..450, y 530..610) ----
export function kuerbisfeld(S) {
  const r = rng(45);
  // Erdbeet mit weichem Rand und Furchen
  S.path('M254 540 Q262 530 300 533 Q350 529 400 533 Q440 530 446 544 Q452 575 445 600 Q400 612 350 608 Q300 612 256 604 Q246 575 254 540 Z', C.goldDD, { stroke: INK, sw: 2.4 });
  S.path('M258 548 Q300 540 350 543 Q400 540 442 550', null, { stroke: '#a37445', sw: 1.6, op: 0.8 });
  for (const y of [558, 574, 590]) S.path(`M258 ${y} Q300 ${y - 5} 350 ${y - 1} Q400 ${y - 5} 442 ${y}`, null, { stroke: '#6e4524', sw: 1.7, op: 0.65 });
  // Ranken
  [[290, 560, 330, 575], [340, 585, 390, 568], [400, 560, 430, 580]].forEach(([a, b, c, d]) => S.path(`M${a} ${b} Q${(a + c) / 2} ${b + 12} ${c} ${d}`, null, { stroke: C.olive, sw: 2.2 }));
  // Blätter
  [[270, 560], [312, 596], [356, 556], [378, 596], [420, 556], [432, 596], [300, 548]].forEach(([x, y]) => { S.path(`M${x} ${y} q-6 -9 0 -13 q6 4 0 13 M${x} ${y} q-9 -2 -12 -9 q8 -2 12 9 M${x} ${y} q9 -2 12 -9 q-8 -2 -12 9`, C.moos, { sw: 1.6 }); });
  // Kürbisse (verschieden groß), hinten zuerst
  const ps = [[270, 548, 8], [298, 556, 9.5], [330, 550, 8], [366, 548, 10], [404, 549, 8.5], [434, 551, 7.5], [282, 574, 11], [318, 578, 9], [352, 572, 12.5], [392, 576, 9.5], [424, 577, 10.5], [266, 594, 8], [304, 598, 10], [340, 597, 8.5], [378, 598, 11], [414, 598, 9], [438, 594, 6.5]];
  ps.sort((a, b) => a[1] - b[1]).forEach(([x, y, rad], i) => {
    if (x < 292 && y > 590) kuerbis(S, x, y, rad, { smashed: true }); else kuerbis(S, x, y, rad, i % 4 === 0 ? { col: '#f0902f', lt: '#ffc26a' } : i % 7 === 3 ? { col: '#dd6a22', lt: '#f2924a' } : {});
  });
  kuerbis(S, 258, 604, 6, { smashed: true });
  // Kürbislaternen (Gesicht mit Licht)
  [[346, 600, 8, 1], [412, 556, 7, 0.9]].forEach(([x, y, rad, sc]) => {
    halo(S, x, y - 2, rad * 1.9, '#ffcf70', 1.2);
    S.ell(x, y, rad, rad * 0.82, C.kb, { stroke: INK, sw: 2 });
    S.path(`M${x - rad * 0.55} ${y - rad * 0.3} l${rad * 0.35} ${-rad * 0.35} l${rad * 0.2} ${rad * 0.38} z M${x + rad * 0.55} ${y - rad * 0.3} l${-rad * 0.35} ${-rad * 0.35} l${-rad * 0.2} ${rad * 0.38} z`, '#ffe27a', { stroke: INK, sw: 0.9 });
    S.path(`M${x - rad * 0.6} ${y + rad * 0.15} Q${x} ${y + rad * 0.75} ${x + rad * 0.6} ${y + rad * 0.15} l${-rad * 0.2} ${rad * 0.1} l${-rad * 0.2} ${-rad * 0.12} l${-rad * 0.2} ${rad * 0.14} l${-rad * 0.2} ${-rad * 0.12} z`, '#ffe27a', { stroke: INK, sw: 0.9 });
    anim(S, 'flamme', x, y - rad * 0.6, 'flick', { scale: 0.6, phase_s: -(x % 5) * 0.07 });
  });
  // Zaun an der Nordkante (Props: zaun)
  for (let x = 270; x < 450; x += 40) S.add(prop('zaun', x, 540, 0.72, { trunk: ['#8a5a2b', '#b07a44'] }));
  // Schubkarre mit Kürbis am rechten Rand
  S.ell(448, 606, 10, 2.4, C.shade); S.path('M436 596 L458 596 L452 606 L440 606 Z', C.woodL, { sw: 2 }); S.circ(447, 607, 3.6, C.woodD, { stroke: INK, sw: 1.8 }); kuerbis(S, 447, 594, 5.4);
}

// ---- Bauernhof ([12..14,10..11] = x 530..650, y 450..530) ----
export function hof(S) {
  const h = haus(S, 590, 530, 116, { wh: 38, rh: 30, wall: '#f1dcae', roof: '#b9553a', door: 0.5, win: [0.2, 0.8], chim: 0.82 });
  // Hühner und Hund vorm Haus, Strohhaufen, Trog
  huhn(S, 536, 531, 1); huhn(S, 546, 533, -1, 0.85); huhn(S, 634, 533, -1);
  // Trog mit Äpfeln links vom Eingang
  S.path('M610 524 H628 L626 531 H612 Z', C.woodL, { sw: 1.8 }); [614, 620, 625].forEach((x, i) => S.circ(x, 523.4, 2.6, i % 2 ? C.gelb : C.red, { stroke: INK, sw: 1.1 }));
  // Bauer eilt mit Heugabel zum Tor
  person(S, 636, 532, { shirt: C.burg, hat: 'strohhut', pose: 'run', tool: null, dir: -1, s: 0.9 });
}
function huhn(S, x, y, dir = 1, s = 1) {
  const X = (v) => f(x + v * dir * s), Y = (v) => f(y + v * s);
  S.ell(x, y + 0.6, 6 * s, 1.8, C.shade);
  P(`M${X(-5)} ${Y(-5)} Q${X(-4)} ${Y(-11)} ${X(2)} ${Y(-10)} Q${X(6)} ${Y(-9)} ${X(5)} ${Y(-5)} Q${X(2)} ${Y(-1)} ${X(-3)} ${Y(-2)} Z`, S, '#fff3d2', { sw: 1.5 });
  S.circ(x + 4.6 * dir * s, y - 11 * s, 2.6 * s, '#fff3d2', { stroke: INK, sw: 1.3 }); P(`M${X(4)} ${Y(-14.4)} q1 -2 2 0`, S, C.red, { sw: 1 }); P(`M${X(7)} ${Y(-11)} l2.4 1 l-2.4 0.6 z`, S, C.gelb, { sw: 0.9 }); S.circ(x + 5.4 * dir * s, y - 11.6 * s, 0.7, INK);
  P(`M${X(-5)} ${Y(-6)} l-3 -3 l1 5 z`, S, C.laubO, { sw: 1 }); P(`M${X(-1)} ${Y(-1.6)} v2 M${X(2)} ${Y(-1.6)} v2`, S, null, { stroke: INK, sw: 1.2 });
}

// ---- Heuwagen ([15,12],[16,12] = x 650..730, y 530..570) ----
export function heuwagen(S) {
  shadow(S, 692, 571, 44, 4.5);
  // Räder hinten, Wagenbett, Heu-Haufen, Räder vorne
  P('M652 556 L728 556 L726 563 L654 563 Z', S, C.woodD, { sw: 2.2 });
  P('M656 550 L724 550 L728 558 L652 558 Z', S, C.wood, { sw: 2.4 });
  // Heu
  P('M656 552 Q652 538 664 534 Q668 524 684 526 Q694 518 706 528 Q722 526 724 540 Q730 548 724 552 Z', S, C.stroh, { sw: 2.6 });
  P('M660 548 Q658 538 668 535 Q672 528 682 530 Q672 534 672 548 Z', S, C.strohL, { stroke: null, op: 0.7 });
  P('M668 544 l8 -4 M686 546 l9 -5 M700 543 l8 -4 M676 536 l7 -3 M696 534 l7 -4', S, null, { stroke: C.strohD, sw: 1.4, cap: 'round' });
  // Kinder im Heu
  [[678, 530], [702, 528]].forEach(([x, y], i) => { S.circ(x, y, 5.2, C.skin, { stroke: INK, sw: 1.8 }); S.circ(x - 1.8, y - 0.6, 0.8, INK); S.circ(x + 1.8, y - 0.6, 0.8, INK); P(`M${x - 2} ${y + 1.8} q2 1.8 4 0`, S, null, { stroke: INK, sw: 0.9 }); P(`M${x - 5.4} ${y - 2} Q${x} ${y - 9} ${x + 5.4} ${y - 2} Q${x} ${y - 4} ${x - 5.4} ${y - 2} Z`, S, i ? '#a05a2a' : '#3a2414', { sw: 1.4 }); });
  // Heugabel steckt im Heu
  P('M714 556 L718 520', S, null, { stroke: INK, sw: 3.4 }); P('M714 556 L718 520', S, null, { stroke: C.woodL, sw: 1.6 }); P('M714 524 q0 4 4 4 q4 0 4 -4 M718 528 v-7', S, null, { stroke: '#cfd3d8', sw: 1.3 });
  // Räder
  [[664, 560], [716, 560]].forEach(([x, y]) => { S.circ(x, y, 10.5, C.woodL, { stroke: INK, sw: 2.6 }); S.circ(x, y, 7.2, 'none', { stroke: C.woodD, sw: 1.5 }); P(`M${x - 10} ${y} H${x + 10} M${x} ${y - 10} V${y + 10} M${x - 7} ${y - 7} L${x + 7} ${y + 7} M${x + 7} ${y - 7} L${x - 7} ${y + 7}`, S, null, { stroke: C.woodD, sw: 1.4 }); S.circ(x, y, 2.4, C.gelb, { stroke: INK, sw: 1.4 }); });
  // Deichsel nach links
  P('M652 556 L632 566', S, null, { stroke: INK, sw: 4 }); P('M652 556 L632 566', S, null, { stroke: C.woodL, sw: 1.8 });
}
