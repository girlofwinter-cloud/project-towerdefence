// Außenrand der Variante B: Weizenfeld und Spuren links oben, Fichtenwald links unten, Obstreihe unten, Dorf und Dorftor rechts
import { C, INK, f, rng, shadow, kuerbis, ballen, person, wimpel, erntekranz, prop, halo, tuft, leaf, claw } from './lib-b.mjs';
import { haus, lampe } from './objekte.mjs';
const P = (d, S, fill, o) => S.path(d, fill, o);
const anim = (S, fig, x, y, klasse, extra = {}) => { (S.anims ||= []).push({ figur: fig, x: f(x), y: f(y), klasse, ...extra }); };
const PINE_H = { pine: ['#3f5a2c', '#52703a', '#68894a', '#b5c97a'], trunk: ['#5a3a1e', '#6e4d2a'] };
const ROUND_H = [{ round: ['#c9562f', '#e0803a', '#f6c27a'] }, { round: ['#a8492a', '#d9692f', '#f2b45e'] }, { round: ['#d9a02f', '#e8b94a', '#f8dc8a'] }, { round: ['#8a5a2b', '#b9803a', '#e0b070'] }];

// ---- Boden im Rand (vor dem Weg zeichnen) ----
export function randGrund(S) {
  const r = rng(21);
  // Weizenfeld links oben: x -420..70, y -20..352, Weg bleibt frei (wird danach darüber gemalt)
  S.path('M-420 -20 L66 -20 Q52 20 62 52 Q48 100 60 150 Q44 196 62 240 Q50 290 64 322 Q58 346 30 356 Q-60 346 -200 358 L-420 350 Z', C.goldL, { stroke: C.goldDD, sw: 2 });
  for (let y = -8; y < 350; y += 15) S.path(`M-420 ${y} Q-200 ${y + 6 + r() * 4} 62 ${y + r() * 3}`, null, { stroke: C.goldD, sw: 1.5, op: 0.5 });
  for (let y = -2; y < 348; y += 18) {
    for (let x = -410 + r() * 10; x < 54; x += 22 + r() * 5) {
      const yy = y + (r() - 0.5) * 4;
      if (Math.abs(yy - 130) < 33) continue;
      const lean = (r() - 0.5) * 3;
      S.path(`M${f(x)} ${f(yy + 6)} q${f(lean * 0.5)} -7 ${f(lean)} -12`, null, { stroke: C.goldDD, sw: 1.3, op: 0.7 });
      S.ell(x + lean, yy - 7, 1.9, 4.2, C.goldLL, { stroke: 'rgba(43,26,16,.55)', sw: 0.8 });
    }
  }
  // Fichtenwald-Boden links unten: dunkles Moos und Nadeln
  S.path('M-420 352 Q-200 344 -60 356 Q20 350 52 336 Q40 380 58 420 Q40 470 56 520 Q44 570 60 620 Q50 650 58 680 L-420 680 Z', '#7e8a3a', { stroke: null, op: 0.55 });
  S.path('M-420 352 Q-200 344 -60 356 Q20 350 40 340 Q28 390 44 430 Q26 480 42 530 Q30 580 46 630 L40 680 L-420 680 Z', '#76843a', { stroke: null, op: 0.8 });
  for (let i = 0; i < 26; i++) S.ell(-420 + r() * 480, 360 + r() * 320, 30 + r() * 60, 14 + r() * 20, r() < 0.5 ? C.olive : C.grasD, { op: 0.4 });
  for (let i = 0; i < 40; i++) { const x = -420 + r() * 480, y = 366 + r() * 300; if (Math.abs(y - 530) < 36) continue; tuft(S, x, y, 0.8 + r() * 0.5, C.olive); }
}

// ---- Objekte im Rand (nach Weg und Feld) ----
export function randObjekte(S) {
  const r = rng(63);
  // Getreide knickt am Weg ein (hohe Halme am Wegrand, links oben)
  for (let x = -405; x < 52; x += 13 + r() * 6) for (const side of [-1, 1]) {
    const y = 130 + side * (31 + r() * 3);
    S.path(`M${f(x)} ${f(y + 4)} q${f(side * -0.4)} -9 ${f(-side * 2)} -13`, null, { stroke: C.goldDD, sw: 1.5 }); S.ell(x - side * 2, y - 11, 2, 4.4, C.goldLL, { stroke: 'rgba(43,26,16,.6)', sw: 0.9 });
  }
  // Schneise: zertrampelte Halme liegen quer
  for (let x = -250; x < 50; x += 26 + r() * 14) for (const side of [-1, 1]) {
    const y = 130 + side * (40 + r() * 8); S.path(`M${f(x)} ${f(y)} l${f(10 + r() * 4)} ${f(side * (-3 - r() * 3))}`, null, { stroke: C.goldDD, sw: 1.6, cap: 'round', op: 0.8 });
  }
  // umgestürzter Karren im Weizen
  cart(S, -120, 238);
  // Bauer stellt sich dem Schwarm entgegen, Erntehelfer fliehen nach rechts, Kind mit Korb
  person(S, -10, 216, { shirt: C.red, hat: 'strohhut', pose: 'gabel', tool: 'gabel', dir: -1 });
  person(S, -150, 190, { shirt: C.moos, hat: 'haube', skirt: true, pose: 'run', dir: 1, hair: '#a05a2a' });
  person(S, -118, 196, { shirt: C.blau, hat: null, pose: 'run', dir: 1, s: 0.78, hair: '#3a2414' });
  person(S, -178, 184, { shirt: C.burg, hat: 'strohhut', pose: 'run', dir: 1 });
  [-90, -60, -22].forEach((x, i) => kuerbis(S, x, 214 + (i % 2) * 6, 4.4, { smashed: i === 1 }));
  anim(S, 'moewe', -150, 60, 'gull', { phase_s: -1.2, scale: 1.2 }); anim(S, 'moewe', -40, 38, 'gull', { phase_s: -4 }); anim(S, 'moewe', 30, 255, 'gull', { phase_s: -6.5, scale: 1.1 });
  // Strohballen und Garben im Weizen
  ballen(S, -300, 280, 13); ballen(S, -270, 292, 11); ballen(S, -330, 300, 12);

  // ---- Fichtenwald links unten (hinten nach vorn); nördlich des Wegs hohe Bäume, südlich nur so hoch, dass der Weg frei bleibt ----
  const trees = [];
  for (let i = 0; i < 20; i++) trees.push([-410 + r() * 410 + (i % 2) * 6, 392 + r() * 108, 0.95 + r() * 0.5]);
  for (let i = 0; i < 16; i++) { const y = 606 + r() * 84; trees.push([-410 + r() * 412, y, Math.min(1.25, (y - 566) / 86)]); }
  [[-14, 478, 1.15], [-30, 420, 1.2], [2, 664, 1.0]].forEach((t) => trees.push(t));
  trees.sort((a, b) => a[1] - b[1]).forEach(([x, y, s]) => { S.ell(x + 8, y + 1, 18 * s, 4.5 * s, C.shade); S.add(prop('tanne', x, y, 0.92 * s, PINE_H)); });
  // Felsen und Pilze neben dem Weg (nicht darauf)
  [[-44, 500, 1.0], [-186, 502, 0.9], [-120, 590, 0.8], [-8, 592, 0.8]].forEach(([x, y, s]) => { S.ell(x + 3, y + 1, 14 * s, 3.5 * s, C.shade); S.add(prop('fels', x, y, s * 1.1, { rock: ['#8b8c94', '#b8b9c0'] })); });
  [[-24, 504], [-96, 596], [-214, 506]].forEach(([x, y]) => { S.path(`M${x - 4} ${y} Q${x} ${y - 7} ${x + 4} ${y} Z`, '#d8483a', { sw: 1.3 }); S.circ(x - 1, y - 3, 0.8, '#fff'); P(`M${x} ${y} v3`, S, null, { stroke: INK, sw: 1.6 }); });
  // zerbrochene Zäune an beiden Eingängen, verbrannte Halme am Schwarm-Eingang
  zaunBruch(S, 14, 90, 1); zaunBruch(S, 22, 178, -1); zaunBruch(S, 20, 496, 1); zaunBruch(S, 14, 594, -1);
  for (const [x, y, k] of [[-60, 92, 1], [-30, 164, 0.8], [-120, 100, 0.7]]) { S.ell(x, y, 18 * k, 5.5 * k, '#4a3322', { op: 0.55 }); S.ell(x, y, 10 * k, 3 * k, '#2b1a10', { op: 0.5 }); S.circ(x + 6 * k, y - 3, 1.6, C.ember, { op: 0.9 }); S.circ(x - 7 * k, y - 1, 1.2, C.glow, { op: 0.9 }); }
  // Fliehende Holzfäller am Waldweg
  person(S, -118, 566, { shirt: C.burg, hat: 'filz', pose: 'run', dir: 1 });
  person(S, -84, 574, { shirt: C.moos, hat: 'haube', skirt: true, pose: 'run', dir: 1, hair: '#a05a2a', s: 0.9 });

  // ---- Obere Randreihe: Laubbäume ----
  [[-310, 46, 1.1, 0], [-250, 40, 0.95, 2], [-195, 47, 1.15, 1], [-140, 41, 1, 3], [490, 44, 0.95, 1], [630, 46, 1.0, 0], [668, 45, 0.85, 2], [836, 47, 1.05, 1], [880, 40, 1.15, 0], [940, 46, 1.0, 2], [1010, 42, 1.1, 1], [1090, 46, 0.95, 3], [1170, 42, 1.15, 0]].forEach(([x, y, s, k]) => { S.ell(x + 8, y + 1, 22 * s, 5, C.shade); S.add(prop('laubbaum', x, y, 0.95 * s, ROUND_H[k])); });
  // Wimpel von Scheune zu Eichen und Mühle (nur über Rand/Randkacheln)
  wimpel(S, [[446, 95], [480, 70], [548, 82]], { sag: 8, gap: 11 });
  wimpel(S, [[334, 96], [312, 70]], { sag: 4, gap: 11, size: 5 });
  wimpel(S, [[598, 86], [650, 62], [700, 66]], { sag: 7, gap: 11 });

  // ---- Untere Randreihe: Obst und Büsche ----
  for (let x = -20; x < 850; x += 52 + r() * 18) {
    if (x > 250 && x < 470) continue; // Kürbisfeld-Ecke
    const k = (x / 52) | 0;
    S.ell(x + 6, 667, 20, 5, C.shade);
    if (k % 2) S.add(prop('busch', x, 668, 0.95)); else { S.add(prop('laubbaum', x, 672, 0.62, ROUND_H[k % 4])); S.circ(x - 8, 646, 2, C.red, { stroke: INK, sw: 1 }); }
  }
  ballen(S, 470, 632, 11); ballen(S, 494, 640, 10); ballen(S, 520, 634, 10);
  [[330, 628], [352, 634], [374, 630]].forEach(([x, y], i) => kuerbis(S, x, y, 8 + (i % 2) * 2));
  // Korb mit Äpfeln, verlassener Festtisch unten rechts
  [[560, 640], [590, 638]].forEach(([x, y]) => { P(`M${x - 8} ${y} Q${x} ${y + 9} ${x + 8} ${y} Z`, S, C.woodL, { sw: 1.8 }); [-4, 0, 4].forEach((d, i) => S.circ(x + d, y - 1.5, 2.6, i % 2 ? C.gelb : C.red, { stroke: INK, sw: 1 })); });
  dorfRand(S, r);
}

function zaunBruch(S, x, y, side = 1) {
  S.ell(x + 4, y + 1, 18, 3.4, C.shade);
  S.path(`M${x} ${y} L${x + side * 2} ${y - 24}`, null, { stroke: INK, sw: 5.2 }); S.path(`M${x} ${y} L${x + side * 2} ${y - 24}`, null, { stroke: C.woodL, sw: 2.6 });
  S.path(`M${x + side * 24} ${y + 2} L${x + side * 26} ${y - 10}`, null, { stroke: INK, sw: 5.2 }); S.path(`M${x + side * 24} ${y + 2} L${x + side * 26} ${y - 10}`, null, { stroke: C.woodL, sw: 2.6 });
  S.path(`M${x + side * 2} ${y - 20} L${x + side * 20} ${y - 6} L${x + side * 18} ${y - 1} L${x + side * 1} ${y - 14} Z`, C.wood, { sw: 1.8 });
  S.path(`M${x + side * 8} ${y + 4} l${side * 18} ${-2} l${side * 1} 4 l${side * -18} 2 z`, C.woodL, { sw: 1.6 });
}
function cart(S, x, y) {
  shadow(S, x + 6, y + 8, 42, 6);
  S.path(`M${x - 38} ${y + 8} L${x + 6} ${y - 14} L${x + 16} ${y - 4} L${x - 28} ${y + 18} Z`, C.wood, { sw: 2.6 });
  S.path(`M${x - 34} ${y + 8} L${x - 28} ${y + 16} M${x - 20} ${y + 2} L${x - 14} ${y + 10} M${x - 6} ${y - 5} L${x} ${y + 3}`, null, { stroke: C.woodD, sw: 1.3 });
  S.circ(x + 20, y - 20, 10, 'none', { stroke: INK, sw: 4.6 }); S.circ(x + 20, y - 20, 10, 'none', { stroke: C.woodL, sw: 2 });
  S.path(`M${x + 10} ${y - 20} H${x + 30} M${x + 20} ${y - 30} V${y - 10} M${x + 13} ${y - 27} L${x + 27} ${y - 13} M${x + 27} ${y - 27} L${x + 13} ${y - 13}`, null, { stroke: C.woodD, sw: 1.4 });
  S.circ(x + 20, y - 20, 2.4, C.gelb, { stroke: INK, sw: 1.3 });
  S.circ(x - 44, y + 24, 8, 'none', { stroke: INK, sw: 4.2 }); S.circ(x - 44, y + 24, 8, 'none', { stroke: C.woodL, sw: 1.8 });
  kuerbis(S, x - 48, y + 4, 6); kuerbis(S, x - 56, y + 14, 5, { smashed: true }); S.circ(x - 30, y + 28, 3, C.red, { stroke: INK, sw: 1.2 }); S.circ(x - 22, y + 30, 3, C.gelb, { stroke: INK, sw: 1.2 });
}

// ---- Dorf rechts: Tor am Wegende (Ziel), Häuser, Erntebaum ----
function dorfRand(S, r) {
  // Häuser nord (hinten zuerst)
  haus(S, 1070, 92, 104, { wh: 36, rh: 30, wall: '#f1dcae', roof: '#b9553a', door: 0.5, win: [0.2, 0.8] });
  haus(S, 945, 140, 96, { wh: 34, rh: 28, wall: '#f4e2b4', roof: '#c5603a', roofL: '#e48a58', door: 0.3, win: [0.62, 0.86], chim: 0.18 });
  // Erntebaum (hoher Pfosten mit Kranz, Bändern) auf dem Dorfplatz
  erntebaum(S, 1010, 262);
  haus(S, 925, 322, 84, { wh: 32, rh: 26, wall: '#f1dcae', roof: '#b9553a', door: 0.7, win: [0.2, 0.45] });
  haus(S, 1110, 352, 104, { wh: 36, rh: 30, wall: '#f4e2b4', roof: '#c5603a', roofL: '#e48a58', door: 0.5, win: [0.2, 0.8] });
  // Tafelrunde auf dem Dorfplatz: Dorfbewohner halten zusammen
  festTisch(S, 1080, 262);
  person(S, 1040, 288, { shirt: C.burg, hat: 'strohhut', pose: 'gabel', tool: 'gabel', dir: -1 });
  person(S, 1122, 292, { shirt: C.blau, hat: 'haube', skirt: true, pose: 'cheer', hair: '#a05a2a' });
  person(S, 1060, 314, { shirt: C.moos, pose: 'run', dir: 1, s: 0.8 });
  anim(S, 'wanderer-1', 980, 190, 'walk'); anim(S, 'wanderer-2', 1150, 270, 'walk', { phase_s: -5 });
  // Dorftor (Ziel) am Wegende: Pfade enden in der Torhalle
  torhaus(S, 912, 576);
  // Häuser süd und Obstwiese
  haus(S, 1050, 470, 108, { wh: 36, rh: 30, wall: '#f1dcae', roof: '#b9553a', door: 0.5, win: [0.2, 0.8] });
  haus(S, 1020, 640, 100, { wh: 34, rh: 28, wall: '#f4e2b4', roof: '#c5603a', roofL: '#e48a58', door: 0.5, win: [0.2, 0.8] });
  [[960, 468, 0], [1110, 560, 2], [1140, 640, 1], [942, 650, 3]].forEach(([x, y, k]) => { S.ell(x + 8, y + 1, 22, 5, C.shade); S.add(prop('laubbaum', x, y, 0.9, ROUND_H[k])); });
  ballen(S, 1120, 516, 10); ballen(S, 1100, 524, 9);
  kuerbis(S, 972, 612, 8); kuerbis(S, 990, 618, 6.5);
}
function erntebaum(S, x, y) {
  shadow(S, x + 6, y + 1, 18, 4);
  S.path(`M${x} ${y} V${y - 92}`, null, { stroke: INK, sw: 6.4 }); S.path(`M${x} ${y} V${y - 92}`, null, { stroke: C.woodL, sw: 3.4 });
  S.path(`M${x - 24} ${y - 62} Q${x} ${y - 70} ${x + 24} ${y - 62}`, null, { stroke: INK, sw: 4.6 }); S.path(`M${x - 24} ${y - 62} Q${x} ${y - 70} ${x + 24} ${y - 62}`, null, { stroke: C.woodL, sw: 2.2 });
  erntekranz(S, x, y - 80, 13);
  // Bänder
  [[-22, C.red], [-11, C.gelb], [11, C.moos], [22, C.laubO]].forEach(([d, c], i) => { S.path(`M${x + d * 0.5} ${y - 66} Q${x + d * 1.3} ${y - 44} ${x + d * 1.5 + (i % 2 ? 3 : -3)} ${y - 30}`, null, { stroke: INK, sw: 4 }); S.path(`M${x + d * 0.5} ${y - 66} Q${x + d * 1.3} ${y - 44} ${x + d * 1.5 + (i % 2 ? 3 : -3)} ${y - 30}`, null, { stroke: c, sw: 2.2 }); });
  anim(S, 'fahne-2', x, y - 94, 'wave', { scale: 1.3 });
  kuerbis(S, x - 14, y - 2, 6); kuerbis(S, x + 12, y - 1, 7); ballen(S, x + 28, y - 4, 7);
}
function festTisch(S, x, y) {
  shadow(S, x + 4, y + 30, 40, 5);
  S.path(`M${x - 38} ${y + 6} H${x + 38} L${x + 44} ${y + 20} H${x - 44} Z`, '#f6e9c6', { sw: 2.4 });
  for (let i = 0; i < 7; i++) S.path(`M${x - 42 + i * 12} ${y + 6.6} h6 l1.4 13.4 h-6 z`, C.red, { stroke: null, op: 0.55 });
  S.path(`M${x - 44} ${y + 20} q4 5 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0`, null, { stroke: INK, sw: 1.8 });
  S.path(`M${x - 34} ${y + 22} V${y + 32} M${x + 34} ${y + 22} V${y + 32}`, null, { stroke: INK, sw: 5 }); S.path(`M${x - 34} ${y + 22} V${y + 32} M${x + 34} ${y + 22} V${y + 32}`, null, { stroke: C.woodD, sw: 2.4 });
  kuerbis(S, x - 24, y + 3, 6); S.ell(x - 4, y + 4, 8, 3.2, '#d9a45a', { stroke: INK, sw: 1.5 }); [10, 16, 22].forEach((d, i) => S.circ(x + d, y + 3, 2.8, i % 2 ? C.gelb : C.red, { stroke: INK, sw: 1.2 })); P(`M${x + 28} ${y + 0} h5 v7 h-5 z`, S, C.stoneL, { sw: 1.6 });
}
function torhaus(S, cx, fy) {
  const x0 = cx - 42, x1 = cx + 42;
  shadow(S, cx + 6, fy + 2, 50, 6);
  const stone = '#c8b898', stoneD = '#a39373', stoneL = '#e3d6b8';
  // Mittelbau (Tor) mit Rundbogen
  P(`M${cx - 20} ${fy} V${fy - 56} H${cx + 20} V${fy} Z`, S, stone, { sw: 2.8 });
  P(`M${cx - 20} ${fy - 56} H${cx - 6} V${fy} H${cx - 20} Z`, S, stoneL, { stroke: null, op: 0.5 });
  for (const yy of [fy - 44, fy - 32, fy - 20, fy - 8]) P(`M${cx - 20} ${yy} H${cx + 20}`, S, null, { stroke: stoneD, sw: 1.1, op: 0.7 });
  P(`M${cx - 14} ${fy} V${fy - 30} Q${cx - 14} ${fy - 42} ${cx} ${fy - 42} Q${cx + 14} ${fy - 42} ${cx + 14} ${fy - 30} V${fy} Z`, S, '#3a2414', { sw: 2.6 });
  P(`M${cx - 10} ${fy} V${fy - 28} Q${cx - 10} ${fy - 37} ${cx - 4} ${fy - 39}`, S, null, { stroke: '#6e4d2a', sw: 1.6, op: 0.7 });
  // Flügel offen
  P(`M${cx - 14} ${fy} L${cx - 22} ${fy - 3} V${fy - 30} L${cx - 14} ${fy - 30} Z`, S, C.woodL, { sw: 2 });
  P(`M${cx + 14} ${fy} L${cx + 22} ${fy - 3} V${fy - 30} L${cx + 14} ${fy - 30} Z`, S, C.woodL, { sw: 2 });
  // Zinnen oben
  P(`M${cx - 22} ${fy - 56} V${fy - 64} H${cx - 14} V${fy - 58} H${cx - 7} V${fy - 64} H${cx + 1} V${fy - 58} H${cx + 8} V${fy - 64} H${cx + 14} V${fy - 58} H${cx + 22} V${fy - 56} Z`, S, stone, { sw: 2.2 });
  erntekranz(S, cx, fy - 50, 8.5);
  // Seitentürme mit Spitzdach
  [x0 + 6, x1 - 6].forEach((tx, i) => {
    P(`M${tx - 14} ${fy + 1} Q${tx - 15} ${fy - 38} ${tx - 12} ${fy - 62} H${tx + 12} Q${tx + 15} ${fy - 38} ${tx + 14} ${fy + 1} Q${tx} ${fy + 4} ${tx - 14} ${fy + 1} Z`, S, stone, { sw: 2.8 });
    P(`M${tx - 14} ${fy + 1} Q${tx - 15} ${fy - 38} ${tx - 12} ${fy - 62} H${tx - 3} Q${tx - 8} ${fy - 38} ${tx - 6} ${fy + 2} Z`, S, stoneL, { stroke: null, op: 0.5 });
    P(`M${tx + 14} ${fy + 1} Q${tx + 15} ${fy - 38} ${tx + 12} ${fy - 62} H${tx + 5} Q${tx + 8} ${fy - 38} ${tx + 6} ${fy + 2} Z`, S, stoneD, { stroke: null, op: 0.45 });
    for (const yy of [fy - 50, fy - 38, fy - 26, fy - 14]) P(`M${tx - 14} ${yy} H${tx + 14}`, S, null, { stroke: stoneD, sw: 1, op: 0.65 });
    P(`M${tx - 3} ${fy - 44} h6 v9 h-6 z`, S, '#3a2414', { sw: 1.6 });
    P(`M${tx - 19} ${fy - 58} L${tx} ${fy - 98} L${tx + 19} ${fy - 58} Q${tx} ${fy - 52} ${tx - 19} ${fy - 58} Z`, S, C.roof, { sw: 2.8 });
    P(`M${tx - 15} ${fy - 60} L${tx} ${fy - 94} L${tx - 3} ${fy - 56} Z`, S, C.roofL, { stroke: null, op: 0.7 });
    S.circ(tx, fy - 99, 2.4, C.gelb, { stroke: INK, sw: 1.4 });
    anim(S, 'fahne-2', tx, fy - 101, 'wave', { scale: 1.6 });
  });
  wimpel(S, [[x0 + 6, fy - 62], [cx, fy - 66], [x1 - 6, fy - 62]], { sag: 8, gap: 10 });
  // Wachen mit Heugabeln, Laternen am Eingang
  person(S, x0 - 14, fy + 18, { shirt: C.red, hat: 'strohhut', pose: 'gabel', tool: 'gabel', dir: -1 });
  person(S, x0 - 10, fy - 56, { shirt: C.moos, hat: 'filz', pose: 'gabel', tool: 'gabel', dir: -1 });
  lampe(S, cx - 30, fy + 2, 0.5); lampe(S, cx + 31, fy + 2, 0.5);
  halo(S, cx, fy - 20, 18, '#ffcf70', 0.9);
}
