// Bergwand mit Torrahmen (rechts) und Aussenrand.
import { C, S, smooth, blob, rr, f1, NO, flat, poly } from './lib.mjs';
import { GODS, symbol, tuft, moos, stein, busch, zypresse, oelbaum, saeule, schale, maeander } from './teile.mjs';
import { G, yArch, BOLTS } from './geo.mjs';
const I = C.ink;
const arch = (x0, x1, yb, yspring, ry) => { const cx = (x0 + x1) / 2, rx = (x1 - x0) / 2, k = 0.5523; return `M${x0} ${yb}V${yspring}C${x0} ${f1(yspring - ry * k)} ${f1(cx - rx * k)} ${f1(yspring - ry)} ${cx} ${f1(yspring - ry)}C${f1(cx + rx * k)} ${f1(yspring - ry)} ${x1} ${f1(yspring - ry * k)} ${x1} ${yspring}V${yb}Z`; };
export function fels(s, r, x, y, rx, ry, col = C.rock, lit = C.rockL) {
  s.path(blob(x, y, rx, ry, 9, 0.16, r), col, { sw: 3 });
  flat(s, blob(x - rx * 0.26, y - ry * 0.34, rx * 0.56, ry * 0.42, 8, 0.2, r), lit);
  s.line(`M${f1(x + rx * 0.2)} ${f1(y - ry * 0.3)}l${f1(rx * 0.14)} ${f1(ry * 0.3)}l${f1(-rx * 0.08)} ${f1(ry * 0.28)}`, C.rockDD, 2);
}
export function berg(s, r) {
  // Massiv: Grundform, waechst oben, unten, rechts weit hinaus. Im Feld nur Zeilen 3..9 ab Spalte 17.
  const M = [[862, -40], [902, 22], [866, 70], [880, 128], [856, 168], [800, 172], [756, 180], [734, 212], [740, 250], [732, 286], [760, 292], [776, 300], [776, 336], [738, 344], [732, 388], [742, 430], [736, 448], [800, 450], [868, 452], [896, 486], [868, 540], [902, 590], [878, 672], [1270, 690], [1270, -40]];
  s.path(poly(M.map(([x, y]) => [x - 16, y + 8])), C.shade, { ...NO, op: 0.25 });
  s.path(smooth(M), C.rockD, { sw: 3.6 });
  for (const [x, y, rx, ry, c, l] of [
    [920, 30, 52, 44, C.rock, C.rockL], [1010, 10, 70, 56, C.rockL, C.rockLL], [1110, 40, 80, 62, C.rock, C.rockL], [1205, 20, 60, 70, C.rockL, C.rockLL],
    [916, 110, 46, 46, C.rockL, C.rockLL], [1000, 100, 58, 66, C.rock, C.rockL], [1085, 140, 66, 70, C.rockL, C.rockLL], [1180, 130, 80, 66, C.rock, C.rockL],
    [1000, 220, 44, 66, C.rockL, C.rockLL], [1070, 260, 60, 76, C.rock, C.rockL], [1170, 250, 70, 80, C.rockL, C.rockLL],
    [1005, 340, 48, 70, C.rock, C.rockL], [1090, 370, 66, 68, C.rockL, C.rockLL], [1200, 360, 58, 80, C.rock, C.rockL],
    [995, 450, 56, 58, C.rockL, C.rockLL], [1100, 470, 70, 66, C.rock, C.rockL], [1190, 480, 66, 70, C.rockL, C.rockLL],
    [930, 520, 52, 48, C.rock, C.rockL], [1020, 560, 72, 60, C.rockL, C.rockLL], [1150, 580, 86, 66, C.rock, C.rockL],
    [932, 618, 48, 44, C.rockL, C.rockLL], [1060, 650, 80, 46, C.rock, C.rockL], [1220, 640, 60, 60, C.rockL, C.rockLL], [900, 660, 34, 28, C.rock, C.rockL],
  ]) fels(s, r, x, y, rx, ry, c, l);
  // Moospolster wie auf seinen Schultern, Baeumchen
  const haube = (x, y, rx) => {
    s.path(`M${x - rx} ${y + 10}Q${x - rx * 0.8} ${y - 6} ${x} ${y - 8}Q${x + rx * 0.8} ${y - 6} ${x + rx} ${y + 10}Q${x + rx * 0.7} ${y + 5} ${x + rx * 0.55} ${y + 16}Q${x + rx * 0.4} ${y + 24} ${x + rx * 0.3} ${y + 10}Q${x} ${y + 4} ${x - rx * 0.25} ${y + 12}Q${x - rx * 0.4} ${y + 30} ${x - rx * 0.55} ${y + 13}Q${x - rx * 0.75} ${y + 4} ${x - rx} ${y + 10}Z`, C.moss, { sw: 2.2 });
    flat(s, `M${x - rx * 0.66} ${y + 2}Q${x - rx * 0.4} ${y - 5} ${x} ${y - 5}Q${x + rx * 0.3} ${y - 4} ${x + rx * 0.4} ${y}Q${x} ${y - 1} ${x - rx * 0.66} ${y + 2}Z`, C.mossL);
  };
  for (const [x, y, rx] of [[920, -6, 30], [1085, 78, 40], [1000, 40, 30], [1180, 72, 44], [1070, 192, 34], [1170, 188, 40], [1005, 278, 26], [1090, 310, 38], [1200, 292, 30], [995, 398, 30], [1100, 412, 40], [930, 478, 26], [1020, 508, 42], [1150, 522, 48], [1060, 608, 44], [932, 578, 24]]) haube(x, y, rx);
  for (const [x, y, k] of [[1018, -2, .7], [1140, 88, .95], [1175, 92, .7], [1058, 196, .75], [1188, 300, .9], [1150, 416, .8], [1090, 530, .9], [1120, 532, .65], [1200, 590, .8], [975, 612, .6]]) zypresse(s, x, y, k);
  oelbaum(s, 1050, 312, 0.9); oelbaum(s, 960, 505, 0.8); oelbaum(s, 1010, 66, 0.7);
  // Riesiges Relief seines Zeichens im Fels ueber dem Tor
  { const X = 914, Y = 98;
    s.path(poly([[X - 58, Y + 62], [X - 62, Y - 14], [X - 34, Y - 56], [X + 30, Y - 60], [X + 62, Y - 20], [X + 60, Y + 62]]), C.m, { sw: 3.4 });
    s.path(poly([[X - 50, Y + 56], [X - 52, Y - 10], [X - 28, Y - 47], [X + 26, Y - 50], [X + 52, Y - 16], [X + 50, Y + 56]]), C.mD, { sw: 2 });
    s.circ(X, Y + 2, 38, C.gold, { stroke: I, sw: 3.4 }); s.circ(X, Y + 2, 29, C.bronze, { stroke: I, sw: 2.4 });
    s.line(`M${X - 13} ${Y + 24}Q${X + 2} ${Y + 4} ${X + 11} ${Y - 21}`, C.goldL, 3.4);
    for (const [dx, dy, k] of [[-10, 17, -1], [-5, 11, 1], [-2, 3, -1], [3, -1, 1], [5, -9, -1], [9, -12, 1], [11, -21, -1]]) s.path(`M${X + dx} ${Y + dy}q${k * 14} -1 ${k * 14} -13q${-k * 14} 1 ${-k * 14} 13z`, C.goldL, { sw: 1.6 });
    maeander(s, X - 47, Y + 46, 8, 0.98, C.goldD, 2);
  }
  // ---------- Torrahmen ----------
  const O = { x0: G.outL, x1: G.outR };
  s.path(arch(O.x0, O.x1, G.outBottom, G.spring, G.spring - G.outTop), C.m, { sw: 3.6 });
  s.path(arch(O.x0 + 7, O.x1 - 7, G.outBottom, G.spring, G.spring - G.outTop - 7), C.mL, { stroke: C.mLine, sw: 1.6 });
  // Maeander im Bogen (Keilsteine)
  for (let a = 188; a <= 352; a += 13.6) {
    const t = a * Math.PI / 180, c = Math.cos(t), sn = Math.sin(t);
    const p = (rx, ry, d = 0) => [G.cx + Math.cos(t + d) * rx, G.spring + Math.sin(t + d) * ry];
    const [mx, my] = p(101, 79);
    s.path(poly([p(111, 88, -0.085), p(111, 88, 0.085), p(92, 70, 0.1), p(92, 70, -0.1)]), C.m, { sw: 2.2 });
    s.line(`M${f1(mx - 4)} ${f1(my + 3)}v-7h8v5h-4v-2.5`, C.goldD, 1.8);
  }
  // Pfeiler mit ionischem Kopf
  for (const [x0, x1] of [[G.outL, G.xL - 2], [G.xR + 2, G.outR]]) {
    for (let y = 270; y < 440; y += 34) { if (x0 < 800 && y > 276 && y < 348) continue; s.line(`M${x0 + 2} ${y}H${x1 - 2}`, C.mLine, 2); flat(s, `M${x0 + 3} ${y + 3}h5v26h-5z`, C.cream, 0.9); }
    s.path(`M${x0 - 6} 254H${x1 + 6}V266H${x0 - 6}Z`, C.gold, { sw: 2.6 });
    for (const x of [x0 - 3, x1 + 3]) { s.circ(x, 264, 6.5, C.gold, { stroke: I, sw: 2.2 }); s.circ(x, 264, 2.2, C.goldD, NO); }
    s.path(`M${x0 - 5} 434H${x1 + 5}V450H${x0 - 5}Z`, C.mD, { sw: 3 });
  }
  // Oeffnung: sein Zuhause, warmes Licht
  s.path(arch(G.xL, G.xR, G.bottom, G.spring, G.ry), C.glowD, { sw: 3.4 });
  flat(s, arch(G.xL + 9, G.xR - 9, G.bottom, G.spring + 2, G.ry - 9), C.glow);
  flat(s, arch(G.xL + 24, G.xR - 24, G.bottom, G.spring + 12, G.ry - 24), C.glowL);
  s.path('M786 330H930V337H786Z', C.woodL, { stroke: C.woodD, sw: 1.6, op: 0.8 });
  for (const [x, c] of [[800, C.teal], [820, C.bronze], [902, C.moss]]) s.path(`M${x - 7} 330q-2 -16 7 -16q9 0 7 16z`, c, { sw: 1.8, op: 0.85 });
  // Schwelle
  s.path('M772 440H964L970 452H766Z', C.mL, { sw: 3 }); flat(s, 'M778 443H958V446H778Z', C.cream);
  // Riegellager am Pfeiler: Fassung je Riegel, mit Goetterfarbe (bleibt nach dem Fall leer sichtbar)
  for (const b of BOLTS) for (const x of [767, 969]) {
    s.path(`M${x - 7} ${b.y - 11}H${x + 7}V${b.y + 11}H${x - 7}Z`, C.mD, { sw: 2.4 });
    s.circ(x, b.y, 5, C[b.god], { stroke: I, sw: 1.8 });
  }
  // Schlussstein mit Orogas' Lorbeer (Antipp-Zeichen)
  { const X = G.cx;
  s.path(`M${X - 20} 160H${X + 20}L${X + 16} 196Q${X} 204 ${X - 16} 196Z`, C.mL, { sw: 3 });
  s.circ(X, 180, 15, C.gold, { stroke: I, sw: 2.8 }); s.circ(X, 180, 10.5, C.bronze, { stroke: I, sw: 1.6 });
  s.line(`M${X - 5} 188Q${X} 180 ${X + 5} 172`, C.goldL, 2); for (const [x, y, k] of [[-3, 184, -1], [-1, 180, 1], [1, 177, -1], [3, 175, 1]]) s.path(`M${X + x} ${y}q${k * 6} -1 ${k * 6} -6q${k * -6} 1 ${k * -6} 6z`, C.goldL, NO); }
  // Ranken und Moos am Rahmen
  s.line('M760 214Q746 236 756 252Q742 268 750 284', C.mossD, 3.4); for (const [x, y] of [[752, 226], [755, 248], [746, 270], [958, 200], [980, 232], [988, 270]]) s.path(`M${x} ${y}q-9 -8 -13 1q7 7 13 -1z`, C.mossL, { sw: 1.5 });
  s.line('M950 186Q978 204 982 232Q994 252 986 280', C.mossD, 3.4);
  for (const [x, y, rx, ry] of [[776, 196, 16, 7], [950, 190, 18, 8], [760, 448, 20, 7], [970, 448, 22, 8]]) moos(s, x, y, rx, ry, r);
  // Die winzige Tuer im Fels: die Maus klopft zurueck (zweiter Blick)
  s.path('M737 446V430Q744 420 751 430V446Z', C.woodL, { sw: 2 }); s.line('M744 424V446', C.woodD, 1.2); s.circ(748, 437, 1.3, C.gold, NO);
  s.path('M734 446H755V450H734Z', C.mL, { sw: 1.4 });
  // Geroell am Torfuss
  for (const [x, y, k] of [[748, 182, 1], [736, 206, .8], [988, 446, 1.3], [1002, 460, .9], [770, 466, 1], [866, 462, .7], [906, 466, 1.1]]) stein(s, x, y, k);
}
export function rand(s, r) {
  // Balustrade links an der Klippe
  const posts = [[-78, 18], [-86, 82], [-100, 148], [-108, 216], [-120, 290], [-112, 356], [-122, 428], [-96, 496]];
  for (let i = 0; i < posts.length - 1; i++) { const [x0, y0] = posts[i], [x1, y1] = posts[i + 1]; if (i === 4) continue; s.line(`M${x0} ${y0 - 18}L${x1} ${y1 - 18}`, I, 9); s.line(`M${x0} ${y0 - 18}L${x1} ${y1 - 18}`, C.mL, 4.4); }
  posts.forEach(([x, y]) => saeule(s, x, y, 18, 10));
  // ferner Saeulengang der Goetter
  s.path('M-78 96H28V106H-78Z', C.mD, { sw: 3 });
  for (const [x, h] of [[-66, 70], [-40, 70], [-14, 42], [14, 70]]) saeule(s, x, 96, h, 13, h < 60);
  s.path('M-78 26L-28 22V14L-78 18Z', C.m, { sw: 2.6 });
  oelbaum(s, -52, 190, 1); zypresse(s, 14, 200, 1.1); zypresse(s, -6, 214, 0.85);
  busch(s, -70, 232, 1, true); busch(s, 26, 250, 0.7);
  // Gaben der Pilger: Amphoren und ein Korb Feigen, eine Amphore ist beim Klopfen umgefallen
  s.ell(-44, 342, 52, 11, C.shade, { op: 0.3 });
  const krug = (x, y, k, col) => {
    s.path(`M${x - 8 * k} ${y}Q${x - 24 * k} ${y - 18 * k} ${x - 14 * k} ${y - 36 * k}Q${x - 6 * k} ${y - 42 * k} ${x - 7 * k} ${y - 52 * k}H${x + 7 * k}Q${x + 6 * k} ${y - 42 * k} ${x + 14 * k} ${y - 36 * k}Q${x + 24 * k} ${y - 18 * k} ${x + 8 * k} ${y}Z`, col, { sw: 2.8 });
    s.line(`M${x - 7 * k} ${y - 49 * k}Q${x - 22 * k} ${y - 46 * k} ${x - 14 * k} ${y - 34 * k}M${x + 7 * k} ${y - 49 * k}Q${x + 22 * k} ${y - 46 * k} ${x + 14 * k} ${y - 34 * k}`, I, 3.4);
    s.path(`M${x - 10 * k} ${y - 55 * k}H${x + 10 * k}V${y - 49 * k}H${x - 10 * k}Z`, C.bronzeL, { sw: 2.2 });
    s.line(`M${x - 17 * k} ${y - 24 * k}Q${x} ${y - 19 * k} ${x + 17 * k} ${y - 24 * k}`, C.ink, 7 * k); maeander(s, x - 14 * k, y - 25 * k, 3, 0.75 * k, C.gold, 1.4);
    flat(s, `M${x - 11 * k} ${y - 12 * k}Q${x - 17 * k} ${y - 20 * k} ${x - 11 * k} ${y - 32 * k}Q${x - 12 * k} ${y - 20 * k} ${x - 8 * k} ${y - 8 * k}Z`, C.cream, 0.6);
  };
  krug(-62, 334, 1.05, C.pyrrheus); krug(-22, 340, 0.82, C.teal);
  s.path('M-44 352Q-30 334 -8 348L4 352L2 360L-10 358Q-30 368 -44 352Z', C.bronzeL, { sw: 2.6 }); for (const [x, y] of [[8, 358], [15, 354], [13, 362]]) s.circ(x, y, 3.4, C.gold, { stroke: I, sw: 1.4 });
  s.path('M-92 330H-64Q-66 350 -78 350Q-90 350 -92 330Z', C.woodL, { sw: 2.4 }); for (const [x, y] of [[-86, 328], [-78, 325], [-70, 328]]) s.circ(x, y, 5.5, C.selandra, { stroke: I, sw: 1.8 });
  tuft(s, -90, 356); tuft(s, -2, 372);
  oelbaum(s, -60, 420, 0.85); zypresse(s, 8, 432, 0.9);
  // Fahnenplatz links unten: Masten (Tuch als Figur)
  for (const [x, y] of [[-64, 560], [-28, 588], [12, 540]]) { s.ell(x - 14, y + 2, 20, 5, C.shade, { op: 0.3 }); s.path(`M${x - 8} ${y}H${x + 8}L${x + 5} ${y - 9}H${x - 5}Z`, C.mD, { sw: 2.2 }); s.line(`M${x} ${y - 6}V${y - 84}`, I, 6); s.line(`M${x} ${y - 6}V${y - 84}`, C.woodL, 2.4); s.circ(x, y - 87, 4.5, C.gold, { stroke: I, sw: 2 }); }
  busch(s, -86, 590, 1.1); busch(s, 34, 570, 0.8, true); schale(s, 46, 648, 1.05);
  // Unterrand
  for (const [x, y, k] of [[96, 640, .9], [268, 636, 1.1], [300, 646, .7], [468, 642, .9], [590, 646, 1.2], [760, 640, .8]]) busch(s, x, y, k, k > 1);
  for (const x of [130, 160, 190]) saeule(s, x, 642, 22, 11, x === 160);
  zypresse(s, 410, 656, 0.55); zypresse(s, 428, 660, 0.45); zypresse(s, 690, 654, 0.6); oelbaum(s, 850, 652, 0.75);
  s.path('M500 628L548 620L552 634L504 642Z', C.m, { sw: 2.6 }); s.ell(552, 627, 6, 9, C.mL, { sw: 2.2 });
  // Oberrand
  for (const [x, y, k] of [[40, 34, .7], [96, 30, .9], [300, 36, .7], [690, 30, .8], [806, 40, .6]]) busch(s, x, y, k);
  oelbaum(s, 330, 30, 0.62); oelbaum(s, 640, 30, 0.62); zypresse(s, 58, 42, 0.62); zypresse(s, 110, 40, 0.5); zypresse(s, 736, 44, 0.66); zypresse(s, 760, 40, 0.5);
  s.path('M420 34H520V42H420Z', C.mD, { sw: 2.4 }); for (const [x, h] of [[432, 30], [456, 30], [484, 18], [508, 30]]) saeule(s, x, 34, h, 10, h < 25);
}
