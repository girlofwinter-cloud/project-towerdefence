// Die Bauten und Naturformen im Feld: Klopfwellen, Domino-Saeulen, Halle, Tempel, Feuer, Gong, Stab, Gedeck, Stuhl, Throne.
import { C, S, smooth, blob, rr, f1, NO, flat, poly } from './lib.mjs';
import { GODS, symbol, tuft, moos, stein, busch, zypresse, oelbaum, saeule, schale, maeander } from './teile.mjs';
import { COLS, WELLE_INNEN, WELLE_AUSSEN, HIN } from './hindernisse.mjs';
import { G } from './geo.mjs';
import { distToPath } from './weg.mjs';
const I = C.ink;
const px = (c) => 70 + 40 * c, py = (r) => 70 + 40 * r;

// ---------- Ringe im Boden: der Riss folgt der Welle ----------
function ringe(s, r) {
  for (const [rad, op] of [[212, 0.75], [452, 0.75], [620, 0.45]]) {
    let d = '', pen = false;
    for (let a = 0; a <= 360; a += 3) {
      const t = a * Math.PI / 180, j = (r() - 0.5) * 7;
      const x = G.cx + Math.cos(t) * (rad + j), y = G.cy + Math.sin(t) * (rad * 0.98 + j);
      const ok = x > -90 && x < 846 && y > -5 && y < 636 && distToPath(x, y) > 25;
      if (ok) { d += `${pen ? 'L' : 'M'}${f1(x)} ${f1(y)}`; pen = true; } else pen = false;
    }
    s.line(d, C.groundDD, 6, { op }); s.line(d, I, 2, { op: op * 0.8 }); 
    s.line(d.replace(/([ML])([\d.-]+) /g, (m, c, x) => `${c}${f1(+x + 4)} `), C.groundLL, 2, { op: op * 0.8 });
  }
}
// Aufgeworfene Pflasterplatten: der Boden hat Wellen geschlagen. Sie lehnen vom Tor weg, die Torseite leuchtet.
function platte(s, r, x, y, w, h, lx) {
  const t1 = h + rr(r, -3, 3), t2 = h + rr(r, -4, 5), d = lx < 0 ? -7 : 7; // Bruchkante auf der torfernen Seite
  const F = [[x - w / 2, y], [x - w / 2 + lx, y - t1], [x - w * 0.08 + lx, y - t1 - 4], [x + w * 0.14 + lx, y - t2 + 3], [x + w / 2 + lx, y - t2], [x + w / 2, y + 1]];
  s.path(poly(F.map(([px2, py2]) => [px2 + d, py2 + 3])), C.rockDD, { sw: 2.4 });
  const ton = ['#dcae9f', '#e9c3a8', '#cf9da0'][Math.floor(r() * 3)];
  s.path(poly(F), ton, { sw: 2.6 });
  flat(s, poly([F[0], F[1], F[2], [x - w * 0.12, y - 1]]), '#b9838c', 0.75);
  s.line(`M${f1(F[1][0] + 2)} ${f1(F[1][1] + 3)}L${f1(F[2][0])} ${f1(F[2][1] + 3)}L${f1(F[3][0])} ${f1(F[3][1] + 3)}L${f1(F[4][0] - 2)} ${f1(F[4][1] + 3)}`, '#f6d5bf', 2.6);
  s.line(`M${f1(x - w / 2 + lx * 0.45 + 2)} ${f1(y - h * 0.45)}L${f1(x + w / 2 + lx * 0.45 - 2)} ${f1(y - h * 0.52)}M${f1(x + lx * 0.7)} ${f1(y - t1)}L${f1(x + lx * 0.45)} ${f1(y - h * 0.48)}M${f1(x - w * 0.14)} ${f1(y - h * 0.46)}L${f1(x - w * 0.2)} ${f1(y)}`, C.mS, 1.6);
  const g = lx < 0 ? [F[4], F[5]] : [F[1], F[0]];
  s.line(`M${f1(g[0][0])} ${f1(g[0][1] + 3)}L${f1(g[1][0])} ${f1(g[1][1] - 2)}`, C.glow, 3);
}
function welle(s, r, cells) {
  const has = (c, row) => cells.some(([a, b]) => a === c && b === row);
  const teil = [];
  for (const [c, row] of cells) {
    teil.push([px(c), py(row), 1]);
    if (has(c, row + 1)) teil.push([px(c) + (r() - 0.5) * 6, py(row) + 20, 0.82]);
    for (const dc of [-1, 1]) if (has(c + dc, row + 1)) teil.push([px(c) + dc * 20, py(row) + 20, 0.82]);
  }
  teil.sort((a, b) => a[1] - b[1]);
  for (const [x, y, k] of teil) {
    const a = Math.atan2(y - G.cy, x - G.cx), lx = (Math.cos(a) < 0 ? -1 : 1) * (7 + Math.abs(Math.cos(a)) * 5) * k;
    s.ell(x - 4, y + 16, 25 * k, 6, C.shade, { op: 0.34 });
    s.path(blob(x, y + 13, 21 * k, 7, 10, 0.25, r), C.groundDD, { sw: 2 });
    if (k === 1) platte(s, r, x + 3, y + 7, 29, rr(r, 20, 25), lx);
    platte(s, r, x - 2, y + 18, 34 * k, rr(r, 21, 28) * k, lx * 0.8);
    stein(s, x + 15 * k, y + 19, 0.6); stein(s, x - 17 * k, y + 16, 0.45);
    if (r() < 0.35) moos(s, x - 10, y + 17, 7, 3, r);
  }
}
// ---------- Umgestuerzte Saeule als Trommelreihe ----------
function domino(s, r, col) {
  const A = [px(col.a[0]), py(col.a[1]) + 2], B = [px(col.b[0]), py(col.b[1]) + 2];
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [-u[1], u[0]];
  if (n[1] > 0) { n[0] = -n[0]; n[1] = -n[1]; } // n zeigt nach oben
  const R = 13;
  const at = (t, k = 0) => [A[0] + u[0] * t + n[0] * k, A[1] + u[1] * t + n[1] * k];
  const q = (pts) => poly(pts);
  s.path(q([at(-4, -R), at(L + 4, -R), [at(L, -R)[0] - 14, at(L, -R)[1] + 10], [at(0, -R)[0] - 14, at(0, -R)[1] + 10]]), C.shade, { ...NO, op: 0.3 });
  // Stumpf am Fuss (torseitig): hier stand sie
  s.ell(A[0] + u[0] * -8, A[1] + 8, 17, 7, C.mD, { stroke: I, sw: 2.4 });
  s.path(`M${f1(A[0] - u[0] * 8 - 14)} ${f1(A[1] + 6)}V${f1(A[1] - 6)}L${f1(A[0] - u[0] * 8 - 6)} ${f1(A[1] - 12)}L${f1(A[0] - u[0] * 8)} ${f1(A[1] - 5)}L${f1(A[0] - u[0] * 8 + 7)} ${f1(A[1] - 11)}L${f1(A[0] - u[0] * 8 + 14)} ${f1(A[1] - 3)}V${f1(A[1] + 6)}Q${f1(A[0] - u[0] * 8)} ${f1(A[1] + 14)} ${f1(A[0] - u[0] * 8 - 14)} ${f1(A[1] + 6)}Z`, C.m, { sw: 2.4 });
  const nD = 4, gap = 3.5, len = (L - 14 - gap * (nD - 1)) / nD;
  const drum = (t0, t1, off) => {
    const p = [at(t0, R + off), at(t1, R + off), at(t1, -R + off), at(t0, -R + off)];
    s.path(q(p), C.m, { sw: 2.8 });
    flat(s, q([at(t0 + 1, R - 2 + off), at(t1 - 1, R - 2 + off), at(t1 - 1, R * 0.35 + off), at(t0 + 1, R * 0.35 + off)]), C.mL);
    flat(s, q([at(t0 + 1, -R * 0.4 + off), at(t1 - 1, -R * 0.4 + off), at(t1 - 1, -R + 2 + off), at(t0 + 1, -R + 2 + off)]), C.mD);
    for (const k of [R * 0.3, -R * 0.1, -R * 0.55]) s.line(`M${f1(at(t0 + 2, k + off)[0])} ${f1(at(t0 + 2, k + off)[1])}L${f1(at(t1 - 2, k + off)[0])} ${f1(at(t1 - 2, k + off)[1])}`, C.mLine, 1.4, { op: 0.75 });
    const e = at(u[0] > 0 ? t0 : t1, off); // sichtbare Stirnseite
    s.ell(e[0], e[1], 5.5, R - 1, C.mL, { sw: 2.4 }); s.ell(e[0], e[1], 2.2, R * 0.42, C.mD, NO);
  };
  for (let i = 0; i < nD; i++) { const t0 = 6 + i * (len + gap); drum(t0, t0 + len, i === 2 ? -2.5 : i === 1 ? 1.5 : 0); }
  // Kapitell mit Gold-Voluten
  s.path(q([at(L - 9, R + 4), at(L + 3, R + 5), at(L + 3, -R - 5), at(L - 9, -R - 4)]), C.mL, { sw: 2.8 });
  for (const k of [R, -R]) { const [x, y] = at(L - 1, k); s.circ(x, y, 7, C.gold, { stroke: I, sw: 2.2 }); s.circ(x, y, 2.4, C.goldD, NO); }
  moos(s, ...at(L * 0.55, -R * 0.5), 9, 4, r); tuft(s, ...at(L * 0.3, -R - 4)); stein(s, ...at(L * 0.78, -R - 3), 0.6);
}
// ---------- Saeulenhalle, vom Klopfen verschoben (x 50..130, y 50..170) ----------
function halle(s, r) {
  s.path('M40 170H134L128 182H46Z', C.shade, { ...NO, op: 0.3 });
  s.path('M46 156H132V168H46Z', C.mD, { sw: 3 }); s.path('M50 146H128V158H50Z', C.m, { sw: 3 }); flat(s, 'M52 148H126V152H52Z', C.mL);
  saeule(s, 62, 146, 82, 15); saeule(s, 90, 147, 82, 15);
  // die dritte lehnt
  s.path('M109 146L122 146L136 80L123 76Z', C.m, { sw: 2.6 }); flat(s, 'M111 143L115 143L129 82L125 80Z', C.mL); s.path('M118 76L142 82L145 73L121 67Z', C.mL, { sw: 2.4 });
  // schiefer Giebel
  s.path('M46 62L106 54L108 65L48 73Z', C.mL, { sw: 3 }); s.path('M46 62L72 42L106 54Z', C.teal, { sw: 3 }); s.line('M55 60L73 47L96 55', C.gold, 2.4);
  s.circ(76, 53, 4.5, C.gold, { stroke: I, sw: 1.8 });
  s.path('M66 76Q76 80 86 76L84 122L76 114L68 124Z', C.pyrrheus, { sw: 2.2 }); symbol(s, 'pyrrheus', 76, 95, 0.9, C.cream, 2);
  stein(s, 118, 168, 0.9); stein(s, 54, 172, 0.7);
}
// ---------- Goettertempel nach der Miniatur, schief (x 170..250, y -8..170) ----------
function tempel(s) {
  s.path('M164 168H258L246 180H162Z', C.shade, { ...NO, op: 0.3 });
  s.path('M170 154H252V168H170Z', C.mD, { sw: 3 }); s.path('M174 142H248V156H174Z', C.m, { sw: 3 }); flat(s, 'M176 144H246V148H176Z', C.mL);
  // Goldfluegel
  for (const k of [-1, 1]) { const X = (v) => 211 + k * v; s.path(`M${X(24)} 68Q${X(40)} 62 ${X(44)} 36Q${X(38)} 46 ${X(22)} 48Z`, C.gold, { sw: 2.6 }); s.line(`M${X(27)} 58Q${X(37)} 54 ${X(41)} 44`, C.cream, 2); }
  // Cella, Tor mit Licht
  s.path('M184 142V74H238V142Z', C.tealD, { sw: 3 });
  s.path('M200 142V108Q211 90 222 108V142Z', C.glowD, { sw: 2.6 }); flat(s, 'M205 142V111Q211 100 217 111V142Z', C.glowL);
  // Kuppel
  s.path('M189 44Q190 16 211 12Q233 16 233 44Z', C.teal, { sw: 3 }); flat(s, 'M194 42Q195 22 208 16Q201 28 201 42Z', C.tealL);
  s.line('M211 13Q203 24 201 43M211 13Q221 26 222 43', C.gold, 1.8); s.circ(211, 9, 4, C.gold, { stroke: I, sw: 2 }); s.path('M211 5Q208 -1 211 -6Q214 -1 211 5Z', C.glowL, { sw: 1.6 });
  for (const x of [180, 193, 229, 242]) saeule(s, x, 142, 68, 10);
  s.path('M170 74H252V64H170Z', C.mL, { sw: 3 }); s.path('M168 65L211 36L254 65Z', C.m, { sw: 3 }); s.path('M181 61L211 43L241 61Z', C.teal, { sw: 2 });
  s.circ(211, 55, 6, C.gold, { stroke: I, sw: 2 }); s.line('M172 70H250', C.goldD, 2);
  // Klopfriss
  s.line('M232 77l-5 11l6 8l-5 14l4 8', I, 2); s.line('M189 116l6 9l-3 8', I, 1.6);
  stein(s, 250, 170, 0.8);
}
// ---------- Goetterfeuer (x 170..250, y 170..250) ----------
function feuer(s) {
  s.ell(202, 240, 42, 11, C.shade, { op: 0.34 });
  s.path('M180 226L192 218H230L242 226L234 244H188Z', C.mD, { sw: 3 }); s.path('M180 226L192 218H230L242 226L230 232H192Z', C.mL, { sw: 2.4 });
  s.path('M198 226L202 204H220L224 226Z', C.m, { sw: 2.6 }); flat(s, 'M214 206H219L222 224H214Z', C.mD);
  s.path('M180 196H242Q240 214 211 214Q182 214 180 196Z', C.bronze, { sw: 3 });
  flat(s, 'M224 200H238Q232 211 216 212Q226 208 224 200Z', C.bronzeD);
  s.ell(211, 196, 31, 7, C.bronzeD, { stroke: I, sw: 2.6 }); s.ell(211, 196, 24, 4.5, C.flame, NO);
  s.line('M186 204Q211 214 236 204', C.bronzeL, 2.4); for (const [x, y] of [[192, 205], [211, 209], [230, 205]]) s.circ(x, y, 2.6, C.gold, { stroke: I, sw: 1.4 });
}
// ---------- Orogas-Gong (x 50..130, y 330..450) ----------
function gong(s, r) {
  s.ell(88, 446, 48, 9, C.shade, { op: 0.34 });
  for (const x of [56, 122]) { s.path(`M${x - 8} 446V346H${x + 8}V446Z`, C.wood, { sw: 3 }); flat(s, `M${x - 6} 444V348H${x - 2}V444Z`, C.woodL); s.path(`M${x - 12} 446H${x + 12}V434H${x - 12}Z`, C.m, { sw: 2.4 }); s.circ(x, 340, 7, C.gold, { stroke: I, sw: 2.2 }); }
  s.path('M46 350Q89 336 132 350L130 362Q89 350 48 362Z', C.woodD, { sw: 3 });
  s.line('M74 355L80 374M104 355L98 374', I, 3.4);
  s.circ(89, 399, 30, C.bronze, { stroke: I, sw: 3.4 }); s.circ(89, 399, 23, C.bronzeL, { stroke: C.bronzeD, sw: 2.2 }); s.circ(89, 399, 14, C.bronze, { stroke: C.bronzeD, sw: 2 }); s.circ(89, 399, 6.5, C.gold, { stroke: I, sw: 1.8 });
  s.line('M67 390Q71 376 84 372', C.goldL, 3);
  s.line('M108 426L126 409', I, 6); s.line('M108 426L126 409', C.woodL, 2.6); s.circ(107, 427, 6, C.cream, { stroke: I, sw: 2.2 });
  busch(s, 58, 448, 0.6, true);
}
// ---------- Orogas' Stab, vor der Tuer gelassen (Fuss 532,246) ----------
function stab(s, r) {
  s.ell(515, 244, 38, 11, C.shade, { op: 0.34 });
  s.path(blob(532, 232, 33, 16, 11, 0.14, r), C.rock, { sw: 3 }); s.path(blob(532, 226, 27, 11, 10, 0.12, r), C.rockL, { sw: 2.4 });
  s.path('M525 228Q521 196 529 176Q534 158 527 142Q524 131 530 124Q540 117 546 126Q549 134 542 138Q538 139 538 134Q542 132 540 129Q534 126 533 133Q531 141 539 144Q552 147 556 134Q560 118 544 112Q524 108 517 124Q512 138 519 148Q524 160 517 176Q510 198 513 228Q519 232 525 228Z', C.rockLL, { sw: 3 });
  s.line('M517 224Q515 196 522 178Q530 160 523 144', C.cream, 2.4);
  s.line('M521 130Q526 117 540 117', C.cream, 2.4);
  s.line('M512 214Q534 204 520 192Q506 182 527 170Q540 160 520 150', C.mossD, 3.4);
  for (const [x, y, a] of [[527, 207, 1], [512, 190, -1], [530, 168, 1], [513, 154, -1], [522, 119, 1]]) s.path(`M${x} ${y}Q${x + a * 9} ${y - 9} ${x + a * 15} ${y - 2}Q${x + a * 8} ${y + 5} ${x} ${y}Z`, C.mossL, { sw: 1.6 });
  for (const [x, y] of [[534, 200], [508, 184], [530, 158]]) { for (let k = 0; k < 5; k++) s.circ(x + Math.cos(k * 1.257) * 3.4, y + Math.sin(k * 1.257) * 3.4, 2.7, C.cream, { stroke: I, sw: 1 }); s.circ(x, y, 1.9, C.gold, NO); }
  moos(s, 547, 113, 9, 4.5, r); moos(s, 511, 226, 14, 6, r); moos(s, 548, 233, 11, 5, r);
  // ein Kranz am Fuss
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; s.ell(552 + Math.cos(a) * 9, 241 + Math.sin(a) * 5, 4.4, 2.6, i % 3 ? C.moss : C.mossL, { stroke: I, sw: 1.2 }); }
}
// ---------- Gedeck fuer einen Berg (x 210..370, y 450..530) ----------
function gedeck(s, r) {
  s.ell(284, 523, 84, 14, C.shade, { op: 0.3 });
  const tuch = [[214, 478], [262, 470], [330, 474], [366, 482], [362, 522], [300, 528], [232, 524], [212, 514]];
  s.path(smooth(tuch), C.cream, { sw: 3 });
  s.path(smooth(tuch.map(([x, y]) => [290 + (x - 290) * 0.86, 500 + (y - 500) * 0.74])), C.cream, { stroke: C.goldD, sw: 2 });
  maeander(s, 240, 512, 8, 0.9, C.goldD, 1.6);
  // Kanne
  s.path('M230 500Q214 484 224 468Q232 456 252 458Q272 456 278 470Q286 486 272 500Q262 508 246 507Z', C.teal, { sw: 3 });
  flat(s, 'M230 492Q222 476 232 466Q240 461 244 464Q232 476 236 494Z', C.tealL);
  s.path('M274 476Q290 472 292 458L300 458Q300 480 276 490Z', C.teal, { sw: 2.6 });
  s.line('M228 476Q208 478 214 492Q219 500 232 497', I, 7); s.line('M228 476Q208 478 214 492Q219 500 232 497', C.teal, 3);
  s.ell(251, 459, 20, 6, C.gold, { stroke: I, sw: 2.4 }); s.circ(251, 451, 5, C.gold, { stroke: I, sw: 2 });
  maeander(s, 231, 478, 3, 0.9, C.gold, 1.6);
  // die Tasse: groesser als ein Turm
  s.ell(326, 510, 36, 10, C.m, { stroke: I, sw: 2.8 }); s.ell(326, 508, 27, 6.5, C.mD, NO);
  s.line('M352 478Q372 474 368 489Q364 500 348 500', I, 9); s.line('M352 478Q372 474 368 489Q364 500 348 500', C.cream, 4.4);
  s.path('M296 468H356Q355 500 340 508Q326 512 312 508Q297 500 296 468Z', C.cream, { sw: 3 });
  flat(s, 'M342 470H353Q352 496 338 506Q346 490 342 470Z', C.m);
  s.ell(326, 468, 30, 9, C.mL, { stroke: I, sw: 2.8 }); s.ell(326, 469, 24, 6, C.bronzeD, NO); s.ell(322, 468, 12, 2.6, C.bronze, NO);
  s.line('M300 486Q326 496 352 486', C.tealD, 5); symbol(s, 'brontar', 326, 493, 0.001);
  for (let i = 0; i < 5; i++) s.circ(306 + i * 10, 489 + Math.sin(i / 4 * Math.PI) * 4, 2.2, C.gold, NO);
  // Brot und Honigtopf
  s.path('M364 514Q352 498 364 490Q380 484 386 500Q388 514 376 518Z', C.bronzeL, { sw: 2.6 }); s.line('M362 498l8 6M370 493l8 6', C.bronzeD, 2);
  for (const [x, y] of [[282, 514], [290, 519], [276, 520]]) s.path(`M${x - 4} ${y - 4}H${x + 3}V${y + 3}H${x - 4}Z`, C.mL, { sw: 1.6 });
  stein(s, 214, 528, 0.8); tuft(s, 372, 527);
}
// ---------- Der sechste Stuhl (x 610..690, y 440..570) ----------
function stuhl(s, r) {
  s.ell(644, 566, 52, 10, C.shade, { op: 0.34 });
  s.path('M612 512Q610 450 622 436Q650 422 678 436Q692 450 688 512Z', C.m, { sw: 3.4 });
  flat(s, 'M670 438Q684 452 682 508H672Q676 460 670 438Z', C.mD);
  s.path('M622 506Q620 456 628 448Q650 436 672 448Q680 458 678 506Z', C.teal, { sw: 2.4 });
  s.circ(650, 437, 9, C.gold, { stroke: I, sw: 2.4 });
  for (const k of [-1, 1]) s.path(`M650 450q${k * 8} 2 ${k * 14} -4q${k * -2} 10 ${k * -14} 8Z`, C.gold, { sw: 1.4 });
  s.line('M650 448V474', C.gold, 2.2); for (const y of [460, 470]) for (const k of [-1, 1]) s.path(`M650 ${y}q${k * 9} -1 ${k * 12} -8q${k * -11} -1 ${k * -12} 8Z`, C.gold, { sw: 1.4 });
  // Sitz und Kissen aus Moos
  s.path('M608 506H692V524H608Z', C.mL, { sw: 3.4 }); maeander(s, 618, 511, 5, 1.2, C.goldD, 1.8);
  s.path(smooth([[618, 506], [624, 494], [648, 490], [676, 495], [684, 506], [650, 510]]), C.moss, { sw: 2.6 });
  flat(s, smooth([[628, 500], [640, 495], [660, 496], [648, 502]]), C.mossL);
  for (const x of [610, 678]) { s.path(`M${x} 524H${x + 14}L${x + 12} 560H${x + 2}Z`, C.m, { sw: 3 }); s.path(`M${x - 3} 560H${x + 17}V568H${x - 3}Z`, C.mD, { sw: 2.4 }); }
  for (const x of [604, 696]) { s.path(`M${x - 8} 494Q${x} 486 ${x + 8} 494V508H${x - 8}Z`, C.mL, { sw: 3 }); s.circ(x, 494, 6, C.gold, { stroke: I, sw: 2 }); }
  // ein Schal, der auf ihn wartet
  s.path('M674 496Q696 498 694 528L696 548L680 544L682 520Q680 506 668 504Z', C.robe, { sw: 2.6 }); s.line('M682 538L694 541', C.gold, 2.6);
  // schlafender Igel unter einem Blatt auf dem Moos (zweiter Blick)
  s.path('M630 496Q631 485 641 485Q650 486 650 496Z', C.woodD, { sw: 1.8 }); s.path('M648 496Q656 494 655 490Q650 486 647 489Z', C.cream, { sw: 1.6 }); s.circ(655, 491, 1.4, I, NO);
  s.line('M634 488l-2 -4M639 486l0 -4M644 487l2 -4', I, 1.4);
}
// ---------- Fuenf kleine Throne (x 690..810, y 530..570) ----------
function throne(s) {
  const cols = [C.anemor, C.pyrrheus, C.chionea, C.selandra, C.brontar];
  GODS.forEach((g, i) => {
    const x = 702 + i * 24, y = 566 - (i % 2) * 2;
    s.ell(x - 3, y, 12, 4, C.shade, { op: 0.3 });
    s.path(`M${x - 9} ${y}V${y - 26}Q${x} ${y - 37} ${x + 9} ${y - 26}V${y}Z`, C.m, { sw: 2.2 });
    s.path(`M${x - 6} ${y - 13}V${y - 25}Q${x} ${y - 31} ${x + 6} ${y - 25}V${y - 13}Z`, cols[i], { sw: 1.6 });
    symbol(s, g, x, y - 21, 0.55, C.ink, 2.2);
    s.path(`M${x - 11} ${y - 12}H${x + 11}V${y - 7}H${x - 11}Z`, C.mL, { sw: 1.8 });
  });
}
export function bauten(s, r) {
  ringe(s, r);
  welle(s, r, WELLE_AUSSEN.filter(([, row]) => row <= 0)); // oberste zuerst
  domino(s, r, COLS[0]); domino(s, r, COLS[2]);
  halle(s, r); tempel(s); feuer(s);
  welle(s, r, [...WELLE_INNEN, ...WELLE_AUSSEN.filter(([, row]) => row > 0)].sort((a, b) => a[1] - b[1]).filter(([, row]) => row < 6));
  stab(s, r);
  domino(s, r, COLS[1]);
  welle(s, r, [...WELLE_INNEN, ...WELLE_AUSSEN].sort((a, b) => a[1] - b[1]).filter(([, row]) => row >= 6));
  gong(s, r); domino(s, r, COLS[3]); gedeck(s, r); stuhl(s, r); throne(s);
}
