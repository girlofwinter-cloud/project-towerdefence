// Hindernis-Gruppen des Vulkans (Rahmen-px). Jede Gruppe füllt ihre Kacheln (OBST in boden.mjs).
import { C, INK, f, rng, P, anim, shadow, blob, brocken, baum, kristall, muenzen, gem, kiste, tuft, prop, sparkle } from './lib.mjs';

// 1. Der Glutberg: Kegel über [5..8, 0..1] (x 250..410, y 50..130), Krater oben, Rauch
function glutberg(S) {
  const cx = 330, by = 126, ty = 14;
  S.ell(cx + 8, by + 2, 96, 9, C.shade);
  // Körper: linke Flanke hell, rechte dunkel, Grat dazwischen
  const body = `M240 ${by} C250 ${by - 6} 262 ${by - 26} 272 ${by - 50} C282 ${by - 72} 292 ${ty + 14} 304 ${ty + 4} L356 ${ty + 4} C368 ${ty + 14} 380 ${by - 72} 392 ${by - 50} C402 ${by - 26} 412 ${by - 8} 422 ${by} Q330 ${by + 8} 240 ${by} Z`;
  S.path(body, C.basalt, { sw: 3 });
  S.path(`M240 ${by} C250 ${by - 6} 262 ${by - 26} 272 ${by - 50} C282 ${by - 72} 292 ${ty + 14} 304 ${ty + 4} L326 ${ty + 6} C320 ${by - 60} 308 ${by - 24} 290 ${by + 4} Z`, C.basaltL, { stroke: null });
  S.path(`M356 ${ty + 4} C368 ${ty + 14} 380 ${by - 72} 392 ${by - 50} C402 ${by - 26} 412 ${by - 8} 422 ${by} L376 ${by + 4} C370 ${by - 40} 364 ${by - 70} 346 ${ty + 8} Z`, C.rockDD, { stroke: null, op: 0.75 });
  // Gesteinsschichten und Rippen
  for (const [a, b, c2, d] of [[282, 78, 314, 88], [272, 96, 318, 104], [350, 84, 392, 76], [360, 104, 402, 98], [296, 60, 322, 66]]) S.path(`M${a} ${b} Q${(a + c2) / 2} ${b - 5} ${c2} ${d}`, null, { stroke: C.rockDD, sw: 1.8, op: 0.7 });
  for (const [a, b, c2, d] of [[300, 50, 292, 90], [338, 40, 336, 80], [372, 52, 380, 92]]) S.path(`M${a} ${b} Q${(a + c2) / 2 + 3} ${(b + d) / 2} ${c2} ${d}`, null, { stroke: C.rockL, sw: 1.6, op: 0.4 });
  // Krater: Lippe, dunkles Innere, Lava
  S.ell(cx, ty + 3, 36, 10.5, C.rock, { stroke: INK, sw: 2.8 });
  S.ell(cx, ty + 4.4, 31, 8, C.crust, { stroke: INK, sw: 2 });
  S.ell(cx, ty + 5.4, 26, 6, C.lvD, { stroke: null }); S.ell(cx - 1, ty + 5.6, 21, 4.6, C.lv, { stroke: null }); S.ell(cx - 2, ty + 5.6, 12, 2.8, C.lvC, { stroke: null }); S.ell(cx - 3, ty + 5.6, 5, 1.4, C.lvH, { stroke: null });
  S.path(`M${cx - 36} ${ty + 2} Q${cx - 30} ${ty - 5} ${cx - 18} ${ty - 6}`, null, { stroke: C.rockL, sw: 2.4, op: 0.8 });
  // kurze Lavaüberläufe an der rechten Flanke
  S.path(`M${cx + 22} ${ty + 12} Q${cx + 28} ${ty + 24} ${cx + 24} ${ty + 36} Q${cx + 30} ${ty + 46} ${cx + 28} ${ty + 54}`, null, { stroke: INK, sw: 6.6 });
  S.path(`M${cx + 22} ${ty + 12} Q${cx + 28} ${ty + 24} ${cx + 24} ${ty + 36} Q${cx + 30} ${ty + 46} ${cx + 28} ${ty + 54}`, null, { stroke: C.lv, sw: 3.8 });
  S.path(`M${cx + 22} ${ty + 12} Q${cx + 28} ${ty + 24} ${cx + 24} ${ty + 36}`, null, { stroke: C.lvC, sw: 1.4 });
  S.ell(cx + 28, ty + 56, 3.6, 2.4, C.lvC, { stroke: INK, sw: 1.4 });
  // Geröll am Fuß
  brocken(S, 252, by + 3, 11, 9, 41); brocken(S, 408, by + 3, 12, 10, 42); brocken(S, 372, by + 6, 7, 6, 43); brocken(S, 292, by + 7, 8, 6, 44);
  anim(S, 'rauch-faden', cx - 8, ty - 2, 'rise', { phase_s: 0, periode_s: 6 });
  anim(S, 'rauch-faden', cx + 6, ty - 2, 'rise', { phase_s: 3, periode_s: 6, scale: 1.2 });
  S.lights.lava.push({ x: cx - 2, y: ty + 5, r: 28, was: 'Krater Glutberg' });
}

// 2. Ruine der Aschenwacht: [0..1, 2..3] (x 50..130, y 130..210)
function ruine(S) {
  S.ell(96, 206, 50, 6.5, C.shade);
  // Turmstumpf (runder Wachturm, oben abgebrochen)
  S.path(`M60 206 L62 152 Q64 142 72 140 L76 134 L84 142 L90 132 L98 140 L104 134 L112 142 L120 140 Q126 146 128 154 L130 206 Q96 214 60 206 Z`, C.stone, { sw: 3 });
  S.path(`M60 206 L62 152 Q64 142 72 140 L76 134 L84 142 L88 146 L88 208 Q72 208 60 206 Z`, C.stoneL, { stroke: null, op: 0.85 });
  S.path(`M104 140 L112 142 L120 140 Q126 146 128 154 L130 206 Q118 209 106 209 Z`, C.stoneD, { stroke: null, op: 0.7 });
  // Quaderfugen
  for (const y of [152, 164, 176, 188, 199]) S.path(`M${61 + (y % 3)} ${y} Q96 ${y + 3} ${129 - (y % 4)} ${y}`, null, { stroke: C.stoneDD, sw: 1.3, op: 0.6 });
  for (const [x, y] of [[74, 158], [96, 158], [112, 170], [82, 182], [104, 182], [70, 194], [92, 194], [118, 194]]) S.path(`M${x} ${y} v${10}`, null, { stroke: C.stoneDD, sw: 1.2, op: 0.55 });
  // Fensterschlitz und Torbogen
  S.path(`M92 160 L92 176 M100 160 L100 176`, null, { stroke: INK, sw: 1.2, op: 0 });
  S.path(`M91 156 Q96 150 101 156 L101 174 L91 174 Z`, C.rockDD, { sw: 2 });
  S.path(`M88 207 L88 190 Q96 180 104 190 L104 207 Z`, '#1d120f', { sw: 2.4 });
  // abgebrochene Zinnen: Lücken
  S.path(`M62 150 Q68 146 74 150`, null, { stroke: C.stoneL, sw: 2, op: 0.8 });
  // Trümmer
  brocken(S, 124, 209, 9, 8, 51, C.stone, C.stoneL, C.stoneD); brocken(S, 62, 211, 7, 6, 52, C.stone, C.stoneL, C.stoneD); brocken(S, 108, 214, 6, 5, 53, C.stone, C.stoneL, C.stoneD);
  // umgestürzte Säule
  S.path(`M64 214 L88 211 L90 218 L66 221 Z`, C.stoneL, { sw: 2 }); S.ell(66, 217.5, 3.6, 4, C.stone, { stroke: INK, sw: 1.8 });
  // verkohlter Fahnenmast ohne Fahne
  S.path(`M72 134 L74 114`, null, { stroke: INK, sw: 3.6 }); S.path(`M72 134 L74 114`, null, { stroke: C.trunk1, sw: 1.8 });
  S.path(`M74 118 L84 122`, null, { stroke: C.trunk1, sw: 1.6 });
}

// 3. Drachenrippen: [6..8, 4..5] (x 290..410, y 210..290)
function rippen(S) {
  const gy = 276;
  S.ell(352, gy + 4, 62, 8, C.shade);
  // Sandmulde um die Knochen
  S.path(blob(352, gy + 1, 60, 9, 7, 10, 0.1), C.gW, { stroke: null, op: 0.8 });
  const bone = (d, w = 4.6) => { S.path(d, null, { stroke: INK, sw: w + 3.2 }); S.path(d, null, { stroke: C.bone, sw: w }); };
  // Schwanz und Wirbelsäule (rechts), Wirbel als Scheiben
  const spine = `M338 ${gy - 8} Q360 ${gy - 12} 382 ${gy - 6} Q398 ${gy - 2} 408 ${gy + 3}`;
  bone(spine, 5.2);
  for (const [x, y, s] of [[346, gy - 10, 3.2], [358, gy - 11.4, 3.2], [370, gy - 10.6, 3.2], [382, gy - 7, 3], [393, gy - 3.4, 2.6], [402, gy, 2.2]]) { S.ell(x, y, s * 1.2, s * 1.5, C.boneD, { stroke: INK, sw: 1.3 }); }
  // Rippenbögen (5), mittlere am höchsten
  const arcs = [[343, 24], [354, 33], [365, 38], [376, 30], [386, 20]];
  for (const [x, h] of arcs) {
    const d = `M${x} ${gy - 8} Q${x + 3} ${gy - 8 - h} ${x + 11} ${gy - 12 - h * 0.7} Q${x + 17} ${gy - 11 - h * 0.45} ${x + 15} ${gy - 2}`;
    bone(d, 4.2);
  }
  // Schädel links (Seitenansicht, schaut nach links)
  const sk = (dx, dy) => `${f(300 + dx)} ${f(gy - 8 + dy)}`;
  S.path(`M${sk(34, 4)} Q${sk(36, -16)} ${sk(20, -20)} Q${sk(8, -24)} ${sk(-2, -12)} L${sk(-8, -6)} Q${sk(-12, -2)} ${sk(-6, 4)} L${sk(2, 6)} Q${sk(16, 8)} ${sk(34, 4)} Z`, C.bone, { sw: 2.6 });
  S.path(`M${sk(-8, -6)} Q${sk(-12, -2)} ${sk(-6, 4)} L${sk(2, 6)} L${sk(-2, 0)} Z`, C.boneD, { stroke: null, op: 0.7 });
  S.path(`M${sk(2, 6)} L${sk(4, 2)} L${sk(7, 6)} L${sk(10, 2)} L${sk(13, 6)} L${sk(16, 2)} L${sk(19, 6.4)} L${sk(22, 3)}`, null, { stroke: INK, sw: 1.6 });
  S.path(`M${sk(14, -24)} L${sk(22, -34)} L${sk(24, -22)} Z`, C.boneD, { sw: 2 }); S.path(`M${sk(26, -22)} L${sk(36, -28)} L${sk(32, -14)} Z`, C.boneD, { sw: 2 });
  S.ell(300 + 15, gy - 8 - 9, 4.4, 3.4, C.rockDD, { stroke: INK, sw: 1.6 });
  S.circ(300 - 6, gy - 8 - 4, 1.3, INK);
  S.path(`M${sk(10, -18)} Q${sk(18, -22)} ${sk(26, -16)}`, null, { stroke: C.paL, sw: 1.6, op: 0.7 });
  // Splitter
  brocken(S, 330, gy + 6, 6, 4.4, 61, C.stone, C.stoneL, C.stoneD); S.path(`M395 ${gy + 9} l8 -3`, null, { stroke: INK, sw: 4.6 }); S.path(`M395 ${gy + 9} l8 -3`, null, { stroke: C.bone, sw: 2.4 });
  // Münze und Staub als Erzählung: der Drache liegt auf seinem Hort
  S.ell(318, gy + 6, 2.6, 1.6, C.goldL, { stroke: C.goldDD, sw: 0.9 }); S.ell(414, gy - 4, 2.4, 1.5, C.gold, { stroke: C.goldDD, sw: 0.9 });
}

// 4. Der Alte Brandbaum: [1,8] (x 90..130, y 370..410)
function brandbaum(S) {
  S.ell(112, 405, 18, 4.4, C.shade);
  S.add(prop('kahlbaum', 110, 404, 0.58));
  brocken(S, 126, 407, 8, 6, 71); brocken(S, 94, 408, 6, 5, 72);
  tuft(S, 100, 408, 0.8, C.gDD);
}

// 5. Basaltsäulen: [14..15, 5..6] (x 610..690, y 250..330)
function saeulen(S) {
  S.ell(654, 328, 46, 6.5, C.shade);
  const cols = [[622, 318, 12, 30], [638, 322, 12, 46], [654, 326, 13, 58], [671, 320, 12, 40], [684, 316, 9, 26], [630, 296, 9, 24], [662, 300, 9, 30], [648, 300, 8, 20]];
  // hinten zuerst (kleinere y)
  cols.sort((a, b) => a[1] - b[1]);
  for (const [x, y, w, h] of cols) {
    const top = y - h, ry = w * 0.34;
    S.path(`M${f(x - w)} ${f(y)} L${f(x - w)} ${f(top)} Q${f(x)} ${f(top + ry * 2)} ${f(x + w)} ${f(top)} L${f(x + w)} ${f(y)} Q${f(x)} ${f(y + ry * 1.2)} ${f(x - w)} ${f(y)} Z`, C.basalt, { sw: 2.4 });
    S.path(`M${f(x + w * 0.2)} ${f(top + ry * 1.8)} L${f(x + w)} ${f(top)} L${f(x + w)} ${f(y)} Q${f(x + w * 0.5)} ${f(y + ry)} ${f(x + w * 0.2)} ${f(y + ry * 1.1)} Z`, C.rockDD, { stroke: null, op: 0.8 });
    S.path(`M${f(x - w * 0.5)} ${f(top + ry * 1.2)} L${f(x - w * 0.5)} ${f(y - 2)}`, null, { stroke: C.basaltL, sw: 1.6, op: 0.8 });
    S.ell(x, top, w, ry * 1.1, C.rock, { stroke: INK, sw: 2.2 });
    S.ell(x - w * 0.2, top - 0.6, w * 0.5, ry * 0.5, C.rockL, { op: 0.85 });
  }
  brocken(S, 612, 332, 6, 4.6, 81); brocken(S, 694, 326, 8, 6, 82);
}

// 6. Glutkristalle: [11..12, 9..10] (x 490..570, y 410..490)
function kristalle(S) {
  S.path(blob(530, 480, 40, 7, 91, 9, 0.1), C.shade, { stroke: null });
  S.ell(530, 466, 40, 24, C.glow, { op: 0.1 }); S.ell(530, 466, 28, 16, C.glow, { op: 0.12 });
  brocken(S, 508, 484, 17, 12, 92); brocken(S, 552, 482, 14, 10, 93);
  for (const [x, y, s] of [[508, 478, 1.0], [546, 480, 0.95], [528, 484, 1.25], [566, 480, 0.72], [494, 482, 0.7], [520, 460, 0.8]]) S.add(prop('kristall', x, y, 0.7 * s));
  for (const [x, y, r] of [[522, 436, 5], [538, 442, 3.4], [506, 452, 3], [552, 454, 3.4]]) S.path(`M${x - r} ${y} L${x} ${y - r * 0.38} L${x + r} ${y} L${x} ${y + r * 0.38} Z M${x} ${y - r} L${x + r * 0.3} ${y} L${x} ${y + r} L${x - r * 0.3} ${y} Z`, '#fff0e0', { stroke: null, op: 0 });
}

// 7. Obsidianspitzen mit Schlot: [17..18, 0..1] (x 730..810, y 50..130)
function obsidian(S) {
  S.ell(772, 128, 48, 6.5, C.shade);
  S.path(blob(772, 124, 42, 9, 95, 9, 0.1), C.gD, { sw: 2.2 });
  const sp = [[748, 122, 11, 52], [764, 126, 12, 74], [782, 126, 12, 60], [798, 120, 9, 36], [756, 106, 8, 30], [790, 104, 7, 24]];
  sp.sort((a, b) => a[1] - b[1]);
  for (const [x, y, w, h] of sp) {
    const top = y - h;
    S.path(`M${x - w} ${y} L${x - w * 0.5} ${top + h * 0.3} L${x + 1} ${top} L${x + w * 0.55} ${top + h * 0.28} L${x + w} ${y} Q${x} ${y + 3} ${x - w} ${y} Z`, '#3a2d2e', { sw: 2.4 });
    S.path(`M${x - w * 0.55} ${y - 2} L${x - w * 0.3} ${top + h * 0.34} L${x + 1} ${top + 2} L${x - 2} ${y - 4} Z`, '#7a6468', { stroke: null, op: 0.85 });
    S.path(`M${x + 1} ${top + 2} L${x + w * 0.55} ${top + h * 0.28} L${x + w} ${y} L${x + 3} ${y} Z`, '#241a1a', { stroke: null, op: 0.75 });
    S.path(`M${x - w * 0.3} ${top + h * 0.5} L${x - w * 0.1} ${top + h * 0.8}`, null, { stroke: '#d6bcc0', sw: 1.4, op: 0.7 });
  }
  // kleiner Schlot (Fumarole) vorn
  S.ell(797, 124, 9, 4, C.rock, { stroke: INK, sw: 2 }); S.ell(797, 124.4, 5.6, 2.4, C.crust, { stroke: null }); S.ell(797, 124.8, 3, 1.2, C.lvD, { stroke: null });
  anim(S, 'rauch-faden', 797, 121, 'rise', { phase_s: 1.2, periode_s: 6, scale: 0.9 });
  brocken(S, 746, 129, 6, 5, 96); brocken(S, 806, 128, 5, 4.4, 97);
}

// 8. Der Hort: [18..19, 4..5] (x 770..850, y 210..290), Schatzhügel am Tor
function hort(S) {
  S.ell(814, 290, 48, 6, C.shade);
  muenzen(S, 812, 288, 44, 62);
  // Dinge im Haufen
  S.path(`M792 246 L792 226 M788 232 H796`, null, { stroke: INK, sw: 4.6 }); S.path(`M792 246 L792 226 M788 232 H796`, null, { stroke: C.ironL, sw: 2.2 });
  S.path(`M822 232 L834 214`, null, { stroke: INK, sw: 4 }); S.path(`M822 232 L834 214`, null, { stroke: C.ironL, sw: 2 });
  // Krone auf der Spitze
  S.path(`M800 236 L800 224 L806 230 L812 220 L818 230 L824 224 L824 236 Q812 240 800 236 Z`, C.gold, { sw: 2 });
  gem(S, 812, 232, 2.2, C.ruby, C.rubyL); gem(S, 803, 233, 1.6, '#3fa0d8', '#9ee0ff'); gem(S, 821, 233, 1.6, '#4ac86a', '#b8ffc8');
  // Becher und Perlen, Kiste links
  kiste(S, 780, 288, 0.9, true);
  S.path(`M836 262 Q838 254 846 254 Q842 262 842 270 Q839 272 836 270 Z`, C.gold, { sw: 1.8 }); S.ell(841, 255, 4.4, 1.6, C.goldL, { stroke: C.goldDD, sw: 1 });
  gem(S, 826, 272, 3, '#3fa0d8', '#9ee0ff'); gem(S, 798, 274, 2.6); gem(S, 835, 283, 2.4, '#4ac86a', '#b8ffc8');
  for (const [x, y] of [[774, 292], [790, 294], [840, 292], [850, 288]]) S.ell(x, y, 2.6, 1.6, C.goldL, { stroke: C.goldDD, sw: 0.9 });
  for (const [x, y, ph] of [[800, 250, 0], [822, 244, 1.1], [814, 270, 2.0], [790, 278, 0.6], [834, 262, 1.7]]) anim(S, 'gold-glanz', x, y, 'glitzer', { phase_s: ph, periode_s: 2.6 + (ph % 1) });
  S.lights.glanz.push({ x: 812, y: 250, r: 36, was: 'Der Hort' });
}

// 9. Wächterfels mit Kiste: [18,8] (x 770..810, y 370..410)
function waechter(S) {
  S.ell(792, 406, 20, 4.4, C.shade);
  brocken(S, 788, 407, 17, 30, 101);
  S.path(`M774 384 Q782 376 790 380`, null, { stroke: C.rockL, sw: 2.4, op: 0.7 });
  kiste(S, 800, 409, 0.62, true);
  S.ell(780, 410, 2.4, 1.5, C.goldL, { stroke: C.goldDD, sw: 0.9 });
  anim(S, 'gold-glanz', 802, 396, 'glitzer', { phase_s: 0.9, periode_s: 3.1 });
}

// 10. Drachennest: [0..1, 12..13] (x 50..130, y 530..610)
function nest(S) {
  const cx = 90, cy = 584;
  S.ell(cx + 3, cy + 20, 40, 6, C.shade);
  S.path(blob(cx, cy + 4, 41, 24, 111, 12, 0.07), C.woodD, { sw: 3 });
  // Reisig (außen)
  const r = rng(113);
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2 + r() * 0.2; const x0 = cx + Math.cos(a) * 36, y0 = cy + 4 + Math.sin(a) * 20, x1 = cx + Math.cos(a + 0.4) * 44, y1 = cy + 4 + Math.sin(a + 0.4) * 26; S.path(`M${f(x0)} ${f(y0)} L${f(x1)} ${f(y1)}`, null, { stroke: i % 2 ? C.wood : C.woodL, sw: 2.6 }); }
  S.path(blob(cx, cy + 4, 35, 19, 112, 12, 0.06), '#c9ae82', { sw: 2.2 });
  S.path(blob(cx + 1, cy + 6, 29, 14, 114, 10, 0.08), C.gW, { stroke: null, op: 0.9 });
  // Eier (3): Drachenei mit Schuppen
  const egg = (x, y, s, col, lt, dk, crack = false) => {
    S.ell(x + 1, y + 9 * s, 11 * s, 3.4 * s, C.shade);
    S.path(`M${f(x)} ${f(y - 16 * s)} C${f(x + 11 * s)} ${f(y - 16 * s)} ${f(x + 13 * s)} ${f(y + 2 * s)} ${f(x + 9 * s)} ${f(y + 8 * s)} Q${f(x)} ${f(y + 12 * s)} ${f(x - 9 * s)} ${f(y + 8 * s)} C${f(x - 13 * s)} ${f(y + 2 * s)} ${f(x - 11 * s)} ${f(y - 16 * s)} ${f(x)} ${f(y - 16 * s)} Z`, col, { sw: 2.2 });
    S.path(`M${f(x - 8 * s)} ${f(y - 4 * s)} Q${f(x - 7 * s)} ${f(y - 12 * s)} ${f(x - 2 * s)} ${f(y - 14 * s)}`, null, { stroke: lt, sw: 2.2 * s, op: 0.9 });
    for (const [dx, dy] of [[-3, -3], [4, -6], [3, 2], [-5, 4], [0, 6]]) S.path(`M${f(x + (dx - 2.4) * s)} ${f(y + dy * s)} q${f(2.4 * s)} ${f(-2.4 * s)} ${f(4.8 * s)} 0`, null, { stroke: dk, sw: 1.3, op: 0.85 });
    if (crack) S.path(`M${f(x - 2 * s)} ${f(y - 15 * s)} l${f(3 * s)} ${f(5 * s)} l${f(-4 * s)} ${f(4 * s)} l${f(4 * s)} ${f(4 * s)}`, null, { stroke: INK, sw: 1.5 });
  };
  egg(76, 580, 0.95, C.skin, C.skinL, C.skinD);
  egg(100, 578, 1.0, '#e8993a', '#ffc86a', '#b0661e', true);
  egg(88, 592, 0.9, '#d86a8a', '#ff9ab0', '#9a3a5a');
  // Münzen im Nest
  for (const [x, y] of [[112, 590], [64, 592], [108, 600]]) S.ell(x, y, 2.6, 1.6, C.goldL, { stroke: C.goldDD, sw: 0.9 });
  anim(S, 'gold-glanz', 100, 566, 'glitzer', { phase_s: 0.4, periode_s: 3.3 }); anim(S, 'gold-glanz', 74, 566, 'glitzer', { phase_s: 1.8, periode_s: 2.9 });
}

// 11. Ruine der Aschenesse: [5..7, 12..13] (x 250..370, y 530..610), zerfallene Schmiede ohne Dach, kalt
function esse(S) {
  S.ell(312, 608, 62, 7, C.shade);
  // linke Mauer (hoch, zackig), rechte Mauer (niedrig), Rückwand mit Essenbogen
  S.path(`M256 608 L258 566 L264 552 L272 560 L278 546 L286 556 L290 608 Q272 612 256 608 Z`, C.stone, { sw: 3 });
  S.path(`M256 608 L258 566 L264 552 L272 560 L270 608 Z`, C.stoneL, { stroke: null, op: 0.8 });
  S.path(`M330 608 L332 580 L340 572 L346 580 L356 566 L366 576 L366 608 Q348 612 330 608 Z`, C.stone, { sw: 3 });
  S.path(`M350 608 L352 580 L356 566 L366 576 L366 608 Z`, C.stoneD, { stroke: null, op: 0.65 });
  S.path(`M290 608 L290 586 L296 584 L298 574 L322 574 L324 584 L330 586 L330 608 Z`, C.stoneD, { sw: 2.6 });
  S.path(`M296 608 L296 590 Q310 578 324 590 L324 608 Z`, '#1d120f', { sw: 2.4 });
  for (const y of [560, 572, 584, 596]) S.path(`M258 ${y} Q272 ${y + 2} 288 ${y}`, null, { stroke: C.stoneDD, sw: 1.2, op: 0.55 });
  for (const y of [586, 598]) S.path(`M332 ${y} Q348 ${y + 2} 365 ${y}`, null, { stroke: C.stoneDD, sw: 1.2, op: 0.55 });
  // eingestürzter Schornstein-Stumpf und verkohlte Dachbalken
  S.path(`M300 574 L302 560 L310 556 L318 562 L320 574 Z`, C.stone, { sw: 2.4 });
  for (const [x0, y0, x1, y1] of [[262, 552, 326, 598], [280, 548, 346, 584], [330, 574, 296, 604]]) { S.path(`M${x0} ${y0} L${x1} ${y1}`, null, { stroke: INK, sw: 6.4 }); S.path(`M${x0} ${y0} L${x1} ${y1}`, null, { stroke: C.trunk1, sw: 3.2 }); }
  // kalter Amboss, Kohle, Schutt
  S.ell(335, 607, 12, 3, C.shade);
  S.path(`M310 598 L330 598 Q334 598 333 602 L327 604 L326 610 L330 612 L310 612 L313 610 L313 604 L308 602 Z`, C.iron, { sw: 2 });
  S.path(blob(272, 606, 11, 5.4, 121, 8, 0.15), '#2f2322', { sw: 2 }); for (const [x, y] of [[268, 603], [275, 605], [271, 608]]) S.ell(x, y, 2.4, 1.6, '#4a3a38', { stroke: null });
  brocken(S, 372, 611, 8, 6, 122); brocken(S, 250, 611, 8, 6, 123); brocken(S, 300, 614, 7, 5, 124); brocken(S, 344, 613, 6, 5, 125, C.stone, C.stoneL, C.stoneD);
  S.path(`M306 569 L308 566`, null, { stroke: INK, sw: 0 });
}

export function alle(S) {
  glutberg(S); ruine(S); rippen(S); brandbaum(S); saeulen(S); kristalle(S); obsidian(S); hort(S); waechter(S); nest(S); esse(S);
}
