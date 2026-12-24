import { C, S, smooth, blob, rng, rr, f1 } from './lib.mjs';
const INK = C.ink;
const NO = { stroke: null, nostroke: true };
export const flat = (s, d, col, op = 1) => s.path(d, col, { ...NO, op });
const poly = (pts) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
export const shadowPoly = (s, pts, op = 0.24) => flat(s, poly(pts), C.shade, op);
const stroke2 = (s, d, col, w) => { s.line(d, INK, w + 3.2); s.line(d, col, w); };

// Runenzeichen (erfunden, Familie der Karawanenrast)
const GL = [
  (x, y, k) => `M${x} ${y - 5 * k}V${y + 5 * k}M${x} ${y - 1 * k}L${x + 4 * k} ${y - 4 * k}`,
  (x, y, k) => `M${x - 3 * k} ${y - 4 * k}L${x} ${y + 4 * k}L${x + 3 * k} ${y - 4 * k}M${x - 3 * k} ${y}H${x + 3 * k}`,
  (x, y, k) => `M${x - 3 * k} ${y - 4 * k}H${x + 3 * k}V${y + 4 * k}H${x - 3 * k}M${x - 3 * k} ${y}H${x}`,
  (x, y, k) => `M${x - 4 * k} ${y + 4 * k}L${x} ${y - 5 * k}L${x + 4 * k} ${y + 4 * k}M${x} ${y - 1 * k}V${y + 4 * k}`,
];
export function glyphs(s, pts, k = 1, color = C.mLine, op = 0.85) { pts.forEach(([x, y], i) => s.line(GL[i % GL.length](x, y, k), color, 1.6 * k, { op })); }
export const bolt = (x, y, k = 1) => `M${x + 3 * k} ${y - 11 * k}L${x - 7 * k} ${y + 2 * k}L${x - 1 * k} ${y + 2 * k}L${x - 4 * k} ${y + 12 * k}L${x + 8 * k} ${y - 3 * k}L${x + 1 * k} ${y - 3 * k}Z`;

export function tuft(s, x, y, col = C.meadowD, k = 1) { s.line(`M${f1(x - 4 * k)} ${f1(y)}Q${f1(x - 3 * k)} ${f1(y - 5 * k)} ${f1(x - 6 * k)} ${f1(y - 8 * k)}M${f1(x)} ${f1(y)}Q${f1(x)} ${f1(y - 7 * k)} ${f1(x + 1)} ${f1(y - 10 * k)}M${f1(x + 4 * k)} ${f1(y)}Q${f1(x + 3 * k)} ${f1(y - 5 * k)} ${f1(x + 7 * k)} ${f1(y - 8 * k)}`, col, 1.8); }
export function stein(s, x, y, k = 1) {
  s.ell(x - 3 * k, y + 1, 11 * k, 3 * k, C.shade, { op: 0.24 });
  s.path(`M${x - 9 * k} ${y}Q${x - 10 * k} ${y - 9 * k} ${x - 2 * k} ${y - 11 * k}Q${x + 9 * k} ${y - 10 * k} ${x + 10 * k} ${y}Q${x} ${y + 3 * k} ${x - 9 * k} ${y}Z`, C.mD, { sw: 2 });
  flat(s, `M${x - 6 * k} ${y - 3 * k}Q${x - 6 * k} ${y - 9 * k} ${x + 2 * k} ${y - 9 * k}Q${x - 2 * k} ${y - 6 * k} ${x - 6 * k} ${y - 3 * k}Z`, C.mL);
}
export function busch(s, x, y, k = 1) {
  s.ell(x - 5 * k, y + 2, 20 * k, 5 * k, C.shade, { op: 0.24 });
  s.path(smooth([[x - 17 * k, y], [x - 16 * k, y - 11 * k], [x - 5 * k, y - 17 * k], [x + 8 * k, y - 15 * k], [x + 17 * k, y - 7 * k], [x + 13 * k, y + 1], [x, y + 3]]), C.oliveD, { sw: 2.4 });
  flat(s, smooth([[x - 7 * k, y - 8 * k], [x - 2 * k, y - 14 * k], [x + 10 * k, y - 13 * k], [x + 12 * k, y - 6 * k], [x + 2 * k, y - 4 * k]]), C.olive);
  for (const [dx, dy] of [[-2, -12], [6, -10], [-9, -7]]) s.circ(x + dx * k, y + dy * k, 1.8 * k, C.oliveL, NO);
}
// Zypresse: als Figur (Ursprung Fuss) und statisch
export function zypresse(s, x, y, k = 1) {
  s.ell(x - 16 * k, y + 2, 24 * k, 4.5 * k, C.shade, { op: 0.24 });
  s.path(`M${x - 3 * k} ${y}V${y - 10 * k}H${x + 3 * k}V${y}Z`, C.trunk, { sw: 2 });
  s.path(`M${x} ${y - 70 * k}Q${x + 14 * k} ${y - 48 * k} ${x + 13 * k} ${y - 26 * k}Q${x + 11 * k} ${y - 7 * k} ${x} ${y - 6 * k}Q${x - 11 * k} ${y - 7 * k} ${x - 13 * k} ${y - 26 * k}Q${x - 14 * k} ${y - 48 * k} ${x} ${y - 70 * k}Z`, C.cyp, { sw: 2.6 });
  flat(s, `M${x + 1} ${y - 66 * k}Q${x + 12 * k} ${y - 46 * k} ${x + 11 * k} ${y - 26 * k}Q${x + 10 * k} ${y - 12 * k} ${x + 3 * k} ${y - 9 * k}Q${x + 7 * k} ${y - 30 * k} ${x + 1} ${y - 66 * k}Z`, C.cypL);
  for (const [dx, dy] of [[-6, -24], [-3, -40], [3, -20], [-7, -36]]) s.line(`M${x + dx * k} ${y + dy * k}q${2 * k} ${5 * k} ${5 * k} ${6 * k}`, C.cypD, 1.6);
}

// ---------- Saeulenstumpf / stehende Saeule (Riesenmass) ----------
export function saeuleSteht(s, x, y, h, w = 26, broken = true) {
  const x0 = x - w / 2, x1 = x + w / 2, t = y - h;
  shadowPoly(s, [[x0, y], [x1, y - 2], [x1 - h * 0.55, y + h * 0.14], [x0 - h * 0.55, y + h * 0.18]], 0.18);
  s.path(`M${x0 - 5} ${y}H${x1 + 5}V${y - 9}H${x0 - 5}Z`, C.mD, { sw: 2.6 });
  const top = broken ? `L${x0 + 1} ${t + 6}L${x0 + w * 0.3} ${t - 3}L${x0 + w * 0.5} ${t + 8}L${x0 + w * 0.72} ${t}L${x1 - 1} ${t + 12}` : `L${x0 + 1} ${t}L${x1 - 1} ${t}`;
  s.path(`M${x0} ${y - 9}${top}L${x1} ${y - 9}Z`, C.m, { sw: 3 });
  flat(s, `M${x0 + 2} ${y - 10}L${x0 + 3} ${t + 10}L${x0 + w * 0.3} ${t + 3}L${x0 + w * 0.3} ${y - 10}Z`, C.mL);
  flat(s, `M${x1 - w * 0.25} ${y - 10}L${x1 - w * 0.25} ${t + 8}L${x1 - 2} ${t + 14}L${x1 - 2} ${y - 10}Z`, C.mD);
  for (const f of [0.34, 0.54, 0.72]) s.line(`M${f1(x0 + w * f)} ${y - 12}L${f1(x0 + w * f)} ${t + 14}`, C.mLine, 1.5, { op: 0.7 });
  if (!broken) { s.path(`M${x0 - 6} ${t}H${x1 + 6}L${x1 + 9} ${t - 10}H${x0 - 9}Z`, C.mL, { sw: 2.6 }); for (const sx of [x0 - 3, x1 + 3]) { s.circ(sx, t - 2, 6, C.m, { stroke: INK, sw: 2.2 }); s.circ(sx, t - 2, 2, C.mS, NO); } }
}

// ---------- Umgestuerzte Saeule (Kacheln (8..11, 0..1): x 370..530, y 50..130) ----------
export function saeuleLiegt(s) {
  shadowPoly(s, [[372, 120], [520, 118], [500, 138], [360, 138]], 0.26);
  // Kapitell links (Voluten)
  s.path('M374 66L396 62L400 122L378 126Z', C.mL, { sw: 3 });
  for (const [cx, cy] of [[386, 66], [388, 120]]) { s.circ(cx, cy, 11, C.m, { stroke: INK, sw: 2.8 }); s.path(`M${cx + 6} ${cy}a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4`, null, { stroke: C.mLine, sw: 1.8, cap: 'round' }); }
  flat(s, 'M378 80L394 78L396 108L380 110Z', C.mD);
  // zwei Trommeln
  const drum = (x, w, y, h, tilt) => {
    s.path(`M${x} ${y}L${x + w} ${y + tilt}Q${x + w + 14} ${y + h / 2 + tilt} ${x + w} ${y + h + tilt}L${x} ${y + h}Q${x - 6} ${y + h / 2} ${x} ${y}Z`, C.m, { sw: 3.2 });
    flat(s, `M${x + 2} ${y + 3}L${x + w - 2} ${y + 3 + tilt}L${x + w - 2} ${y + 14 + tilt}L${x + 2} ${y + 14}Z`, C.mL);
    flat(s, `M${x} ${y + h - 13}L${x + w} ${y + h - 13 + tilt}L${x + w} ${y + h - 2 + tilt}L${x} ${y + h - 2}Z`, C.mD);
    for (const f of [0.28, 0.45, 0.62, 0.79]) s.line(`M${x + 2} ${f1(y + h * f)}L${x + w - 1} ${f1(y + h * f + tilt)}`, C.mLine, 1.6, { op: 0.75 });
    s.ell(x + w + 3, y + h / 2 + tilt, 9, h / 2 - 1, C.mL, { sw: 2.8 }); s.ell(x + w + 3, y + h / 2 + tilt, 4, h / 4, C.mD, NO);
  };
  drum(404, 50, 68, 50, 2);
  drum(472, 44, 76, 48, -3);
  s.line('M430 70l-5 12l6 8l-4 12', INK, 1.8); s.line('M500 76l3 10l-5 8', INK, 1.6);
  glyphs(s, [[416, 92], [432, 94]], 1.1);
  // Bruchstuecke
  stein(s, 466, 128, 0.9); stein(s, 522, 126, 0.7); stein(s, 372, 58, 0.6);
  tuft(s, 410, 128); tuft(s, 450, 124); tuft(s, 514, 130);
}

// ---------- Riesentreppe mit zwei Stuempfen (Kacheln (18..19, 0..1): x 770..850, y 50..130) ----------
export function treppe(s) {
  shadowPoly(s, [[774, 128], [840, 126], [800, 142], [742, 142]], 0.24);
  saeuleSteht(s, 826, 74, 46, 15, true); saeuleSteht(s, 796, 72, 62, 15, false);
  for (let i = 0; i < 3; i++) {
    const x0 = 772 + i * 5, w = 68 - i * 9, y = 112 - i * 19;
    s.path(`M${x0} ${y}H${x0 + w}V${y + 18}H${x0}Z`, C.m, { sw: 3 });
    flat(s, `M${x0 + 2} ${y + 2}H${x0 + w - 2}V${y + 7}H${x0 + 2}Z`, C.mL);
    s.path(`M${x0 + w} ${y}L${x0 + w + 8} ${y - 8}V${y + 10}L${x0 + w} ${y + 18}Z`, C.mD, { sw: 2.6 });
    s.path(`M${x0} ${y}L${x0 + 8} ${y - 8}H${x0 + w + 8}L${x0 + w} ${y}Z`, C.mL, { sw: 2.6 });
    s.line(`M${x0 + 6} ${y + 12}H${x0 + w - 6}`, C.mLine, 1.5, { op: 0.6 });
  }
  glyphs(s, [[790, 121], [806, 121], [822, 121]], 0.8, C.red);
}

// ---------- Riesenhand mit Donnerkeil (Kacheln (0..1, 1..2): x 50..130, y 90..170); der Arm kommt aus dem linken Rand ----------
export function handKeil(s) {
  shadowPoly(s, [[40, 160], [128, 156], [104, 172], [20, 174]], 0.26);
  // Handgelenk (Bruchkante) und Handflaeche
  s.path('M34 114Q56 108 76 118Q96 122 98 140Q100 156 84 164Q64 172 40 166L32 158L40 148L30 140L40 132L32 124Z', C.m, { sw: 3.2 });
  flat(s, 'M40 117Q60 112 78 121Q62 124 44 132L38 122Z', C.mL);
  // Donnerkeil (Bronze) in der Faust, von links unten nach rechts oben
  s.path('M58 196L74 164L66 163L90 138L83 137L132 82L116 116L125 116L100 145L109 146Z', C.bronze, { sw: 3.4 });
  flat(s, 'M66 188L80 160L75 159L97 134L92 133L121 100L103 128L110 128L90 151L96 153Z', C.bronzeL);
  flat(s, 'M74 176L88 154L85 153L108 124L94 148L98 149Z', C.goldL);
  s.path('M132 82L135 70L120 86Z', C.gold, { sw: 2 }); s.path('M58 196L47 200L59 184Z', C.gold, { sw: 2 });
  // Finger greifen um den Keil
  for (const [x, y, w] of [[70, 120, 34], [68, 134, 36], [64, 148, 34]]) {
    s.path(`M${x} ${y}Q${x + w * 0.55} ${y - 5} ${x + w} ${y + 3}Q${x + w + 7} ${y + 10} ${x + w - 3} ${y + 13}Q${x + w * 0.5} ${y + 15} ${x} ${y + 13}Q${x - 4} ${y + 6} ${x} ${y}Z`, C.m, { sw: 2.8 });
    flat(s, `M${x + 3} ${y + 2}Q${x + w * 0.55} ${y - 3} ${x + w - 2} ${y + 3}Q${x + w * 0.5} ${y + 3} ${x + 3} ${y + 7}Z`, C.mL);
    s.line(`M${x + w - 10} ${y + 2}q3 5 1 10`, C.mLine, 1.6);
  }
  s.path('M42 150Q44 168 66 170Q86 172 92 164Q94 156 82 156Q64 160 56 148Q50 142 42 150Z', C.m, { sw: 2.8 });
  flat(s, 'M46 153Q52 164 68 165Q56 158 52 150Z', C.mL);
  glyphs(s, [[52, 134], [52, 148]], 0.9);
  stein(s, 122, 162, 0.8); tuft(s, 104, 170);
}

// ---------- Olivenbaum (Kacheln (14..15, 3..4): x 610..690, y 170..250) ----------
export function olive(s, x, y, k = 1) {
  s.ell(x - 14 * k, y, 36 * k, 7 * k, C.shade, { op: 0.26 });
  const T = (a, b) => `${f1(x + a * k)} ${f1(y + b * k)}`;
  s.path(`M${T(-12, 0)}Q${T(-6, -6)} ${T(-7, -16)}Q${T(-14, -24)} ${T(-22, -32)}L${T(-15, -36)}Q${T(-6, -28)} ${T(-2, -26)}Q${T(0, -36)} ${T(6, -42)}L${T(13, -38)}Q${T(6, -30)} ${T(7, -20)}Q${T(6, -8)} ${T(13, 0)}Q${T(5, -3)} ${T(1, 2)}Q${T(-4, -3)} ${T(-12, 0)}Z`, C.trunk, { sw: 2.8 });
  s.line(`M${T(-4, -4)}Q${T(3, -12)} ${T(-1, -22)}`, C.trunkD, 2.2);
  const crown = (cx, cy, rx, ry, seed) => {
    const r = rng(seed);
    s.path(blob(x + cx * k, y + cy * k, rx * k, ry * k, 11, 0.12, r), C.oliveD, { sw: 2.8 });
    flat(s, blob(x + (cx + 2) * k, y + (cy - 3) * k, rx * 0.74 * k, ry * 0.7 * k, 9, 0.14, r), C.olive);
    for (let i = 0; i < 14; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 0.78; s.ell(x + (cx + Math.cos(a) * rx * q) * k, y + (cy + Math.sin(a) * ry * q) * k, 3 * k, 1.5 * k, i % 3 ? C.oliveL : C.cypD, NO); }
  };
  crown(-20, -42, 22, 17, 3); crown(18, -46, 22, 18, 5); crown(-2, -58, 24, 18, 9);
}

// ---------- Riesenfuss mit Sandale. b = Bodenlinie, top = Bruchkante des Beins. Zehen zeigen nach Westen. ----------
export function fuss(s, b, top, seed) {
  const Y = (d) => f1(b - d);
  const r = rng(seed);
  shadowPoly(s, [[420, b - 6], [524, b - 12], [488, b + 4], [392, b + 4]], 0.3);
  flat(s, smooth([[398, b - 4], [430, b - 22], [500, b - 20], [510, b - 2], [448, b + 3]]), C.shade, 0.18);
  // Sohle (Bronze-Leder): Deckflaeche + Seitenwand
  s.path(`M412 ${Y(30)}Q412 ${Y(48)} 436 ${Y(48)}Q470 ${Y(52)} 500 ${Y(58)}Q528 ${Y(58)} 529 ${Y(36)}L529 ${Y(22)}Q526 ${Y(8)} 504 ${Y(9)}Q478 ${Y(8)} 458 ${Y(3)}Q430 ${Y(0)} 419 ${Y(8)}Q411 ${Y(14)} 412 ${Y(30)}Z`, C.bronzeD, { sw: 3.4 });
  s.path(`M412 ${Y(30)}Q412 ${Y(48)} 436 ${Y(48)}Q470 ${Y(52)} 500 ${Y(58)}Q528 ${Y(58)} 529 ${Y(36)}Q526 ${Y(22)} 504 ${Y(22)}Q478 ${Y(20)} 458 ${Y(15)}Q430 ${Y(12)} 419 ${Y(18)}Q412 ${Y(22)} 412 ${Y(30)}Z`, C.bronze, { sw: 2.6 });
  s.line(`M420 ${Y(10)}Q440 ${Y(6)} 458 ${Y(9)}Q478 ${Y(14)} 504 ${Y(15)}Q520 ${Y(16)} 525 ${Y(24)}`, C.gold, 2, { dash: '5 6' });
  // Fusskoerper: Ferse -> Spann -> Zehenansatz
  s.path(`M522 ${Y(36)}Q530 ${Y(64)} 516 ${Y(86)}L476 ${Y(84)}Q470 ${Y(62)} 448 ${Y(54)}Q432 ${Y(50)} 428 ${Y(46)}Q424 ${Y(30)} 436 ${Y(22)}Q456 ${Y(20)} 478 ${Y(24)}Q500 ${Y(28)} 512 ${Y(26)}Q522 ${Y(28)} 522 ${Y(36)}Z`, C.m, { sw: 3.4 });
  flat(s, `M478 ${Y(82)}Q474 ${Y(62)} 450 ${Y(52)}Q438 ${Y(48)} 432 ${Y(44)}Q452 ${Y(46)} 470 ${Y(50)}Q490 ${Y(56)} 494 ${Y(82)}Z`, C.mL);
  flat(s, `M518 ${Y(34)}Q524 ${Y(62)} 514 ${Y(82)}L504 ${Y(82)}Q514 ${Y(58)} 504 ${Y(34)}Q480 ${Y(28)} 448 ${Y(26)}Q480 ${Y(24)} 512 ${Y(28)}Z`, C.mD);
  // Zehen (hinten klein, vorn gross)
  const toe = (cx, cy, rx, ry) => {
    s.path(`M${cx + rx + 6} ${f1(cy - ry)}Q${cx - rx} ${f1(cy - ry - 2)} ${cx - rx} ${cy}Q${cx - rx} ${f1(cy + ry + 1)} ${cx + rx + 4} ${f1(cy + ry)}Q${cx + rx + 10} ${cy} ${cx + rx + 6} ${f1(cy - ry)}Z`, C.m, { sw: 2.6 });
    flat(s, `M${cx + rx + 3} ${f1(cy - ry + 2)}Q${cx} ${f1(cy - ry)} ${cx - rx + 2} ${f1(cy - 1)}Q${cx} ${f1(cy - 3)} ${cx + rx + 3} ${f1(cy - ry + 2)}Z`, C.mL);
    s.ell(cx - rx + 4, cy - 1, rx * 0.34, ry * 0.52, C.mL, { sw: 1.6 });
  };
  toe(424, b - 45, 6, 4.5); toe(422, b - 37, 7, 5); toe(422, b - 29, 8, 6); toe(427, b - 19, 11, 8);
  // Riemen (rot mit Goldschnalle)
  const riemen = (d) => { s.line(d, INK, 11); s.line(d, C.red, 6.4); s.line(d, C.redL, 1.8); };
  riemen(`M446 ${Y(52)}Q452 ${Y(36)} 446 ${Y(22)}`);
  riemen(`M470 ${Y(62)}Q486 ${Y(46)} 488 ${Y(26)}`);
  riemen(`M446 ${Y(38)}Q472 ${Y(52)} 500 ${Y(66)}`);
  s.circ(473, b - 52, 6.5, C.gold, { stroke: INK, sw: 2.2 }); s.path(bolt(473, b - 52, 0.42), C.bronzeD, NO);
  // Bein: unten bis zum Knoechel; oben (tall) bis zum gebrochenen Knie mit Beinschiene
  const tall = b - 80 - top > 110;
  const W = tall ? 8 : 0;
  const h = b - 80 - top;
  s.path(`M${474 - W * 0.3} ${Y(80)}Q${476 - W * 0.2} ${f1(b - 80 - h * 0.3)} ${472 - W} ${f1(b - 80 - h * 0.66)}Q${466 - W} ${f1(top + 26)} ${472 - W} ${top + 12}L${482 - W} ${top + 2}L489 ${top + 14}L498 ${top - 6}L${506 + W * 0.5} ${top + 8}L${514 + W} ${top + 1}L${522 + W} ${top + 16}Q${527 + W} ${f1(b - 80 - h * 0.6)} ${517 + W * 0.3} ${f1(b - 80 - h * 0.28)}Q515 ${Y(96)} 518 ${Y(82)}Q496 ${Y(74)} ${474 - W * 0.3} ${Y(80)}Z`, C.m, { sw: 3.6 });
  flat(s, `M${476 - W * 0.3} ${Y(82)}Q${478 - W * 0.2} ${f1(b - 80 - h * 0.3)} ${475 - W} ${f1(b - 80 - h * 0.66)}Q${469 - W} ${top + 28} ${475 - W} ${top + 14}L${484 - W} ${top + 8}Q${481 - W * 0.6} ${f1(b - 80 - h * 0.5)} 488 ${Y(80)}Z`, C.mL);
  flat(s, `M508 ${Y(80)}Q${506 + W * 0.3} ${f1(b - 80 - h * 0.5)} ${512 + W} ${top + 12}L${520 + W} ${top + 18}Q${525 + W} ${f1(b - 80 - h * 0.55)} ${515 + W * 0.3} ${f1(b - 80 - h * 0.28)}Q514 ${Y(96)} 516 ${Y(82)}Z`, C.mD);
  if (tall) {
    // Beinschiene aus Bronze mit Donner, zwei Baender
    const y0 = top + 30, y1 = b - 112;
    s.path(`M480 ${y0}Q498 ${y0 - 10} 516 ${y0}Q522 ${(y0 + y1) / 2} 510 ${y1}Q498 ${y1 + 8} 486 ${y1}Q474 ${(y0 + y1) / 2} 480 ${y0}Z`, C.bronze, { sw: 3 });
    flat(s, `M483 ${y0 + 1}Q492 ${y0 - 4} 498 ${y0 - 4}Q488 ${(y0 + y1) / 2} 490 ${y1 - 1}Q479 ${(y0 + y1) / 2} 483 ${y0 + 1}Z`, C.bronzeL);
    s.line(`M482 ${y0 + 10}Q498 ${y0 + 2} 515 ${y0 + 10}M484 ${y1 - 10}Q498 ${y1 - 3} 512 ${y1 - 10}`, C.gold, 3);
    s.circ(498, (y0 + y1) / 2, 9, C.gold, { stroke: INK, sw: 2.2 }); s.path(bolt(498, (y0 + y1) / 2, 0.6), C.bronzeD, NO);
  }
  // Bruchflaeche
  s.path(`M${473 - W} ${top + 12}L${482 - W} ${top + 2}L489 ${top + 14}L498 ${top - 6}L${506 + W * 0.5} ${top + 8}L${514 + W} ${top + 1}L${521 + W} ${top + 16}Q506 ${top + 26} 496 ${top + 20}Q${484 - W} ${top + 24} ${473 - W} ${top + 12}Z`, C.mS, { sw: 2.6 });
  flat(s, `M${482 - W * 0.6} ${top + 12}L490 ${top + 17}L498 ${top + 2}L${504 + W * 0.5} ${top + 14}L494 ${top + 18}Z`, C.mD);
  // Knoechelband mit Runen
  s.path(`M473 ${Y(84)}Q496 ${Y(74)} 519 ${Y(86)}L519 ${Y(100)}Q496 ${Y(89)} 474 ${Y(98)}Z`, C.gold, { sw: 2.8 });
  flat(s, `M475 ${Y(96)}Q490 ${Y(90)} 500 ${Y(92)}L500 ${Y(88)}Q488 ${Y(88)} 475 ${Y(92)}Z`, C.goldL);
  glyphs(s, [[484, b - 88], [496, b - 86], [508, b - 89]], 0.65, C.bronzeD, 1);
  s.line(`M${500 + W} ${top + 20}l-5 10l6 7l-4 12`, INK, 1.8);
  s.line(`M506 ${Y(48)}l6 -8l-2 -9`, C.mLine, 1.6);
  for (let i = 0; i < 6; i++) s.circ(rr(r, 476, 484), rr(r, top + 28, b - 104), 1.4, C.mS, NO);
  if (tall) { // Efeu rankt am Bein
    let px = 474 - W * 0.4, py = b - 92;
    for (let i = 0; i < 9; i++) { const nx = px + (i % 2 ? 6 : -6), ny = py - 8; s.line(`M${f1(px)} ${f1(py)}Q${f1(px + 5)} ${f1(py - 6)} ${f1(nx)} ${f1(ny)}`, C.cypD, 2); s.ell(nx, ny, 4.6, 3.2, i % 3 ? C.oliveD : C.cypL, { stroke: INK, sw: 1.2 }); px = nx; py = ny; }
  }
}
// Kleines der Reisenden am Fuss
export function leiter(s, x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L * 5, ny = dx / L * 5;
  for (const sg of [-1, 1]) stroke2(s, `M${f1(x0 + nx * sg)} ${f1(y0 + ny * sg)}L${f1(x1 + nx * sg)} ${f1(y1 + ny * sg)}`, C.wood, 2);
  for (let i = 1; i * 8 < L; i++) { const t = i * 8 / L; s.line(`M${f1(x0 + dx * t - nx)} ${f1(y0 + dy * t - ny)}L${f1(x0 + dx * t + nx)} ${f1(y0 + dy * t + ny)}`, C.woodD, 2); }
}
export function reisender(s, x, y, col = C.tent) {
  s.ell(x - 2, y + 1, 6, 2, C.shade, { op: 0.3 });
  s.path(`M${x - 4} ${y}Q${x - 5} ${y - 9} ${x} ${y - 10}Q${x + 5} ${y - 9} ${x + 4} ${y}Z`, col, { sw: 1.6 });
  s.circ(x, y - 13, 3.2, '#e8b988', { stroke: INK, sw: 1.4 });
}

// ---------- Gestuerzter Steinkopf (Kacheln (0..2, 6..8): x 50..170, y 290..410), um -14 Grad geneigt, Licht im Mund und im Auge ----------
const HC = [110, 350], HA = -14 * Math.PI / 180;
export const H = (x, y) => [HC[0] + x * Math.cos(HA) - y * Math.sin(HA), HC[1] + x * Math.sin(HA) + y * Math.cos(HA)];
const P = (x, y) => H(x, y).map(f1).join(' ');
const hs = (pts) => smooth(pts.map(([x, y]) => H(x, y)));
export function kopf(s) {
  s.ell(100, 401, 68, 11, C.shade, { op: 0.3 });
  // Haarmasse
  s.path(hs([[-52, 6], [-56, -24], [-40, -50], [-12, -62], [20, -61], [46, -46], [56, -20], [52, 10], [40, 44], [0, 54], [-40, 40]]), C.mD, { sw: 3.4 });
  for (const [x, y] of [[-48, -18], [-46, -34], [-32, -48], [-14, -54], [6, -55], [26, -51], [41, -39], [49, -23], [50, -4], [-50, -1], [-44, 16]]) {
    const [cx, cy] = H(x, y);
    s.circ(cx, cy, 9, C.m, { stroke: INK, sw: 2.2 });
    s.path(`M${f1(cx + 4)} ${f1(cy)}a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3`, null, { stroke: C.mLine, sw: 1.6, cap: 'round' });
  }
  // Gesicht
  s.path(hs([[-38, -26], [-20, -40], [8, -42], [32, -34], [40, -10], [36, 16], [20, 34], [-6, 38], [-28, 28], [-40, 4]]), C.m, { sw: 3.2 });
  flat(s, hs([[-34, -24], [-18, -36], [4, -38], [-14, -26], [-26, -8], [-30, 14], [-36, 2]]), C.mL);
  flat(s, hs([[30, -30], [38, -8], [34, 16], [22, 30], [24, 8], [28, -10]]), C.mD);
  // Stirnband mit Donner-Medaillon
  s.path(`M${P(-42, -24)}Q${P(-2, -46)} ${P(38, -30)}L${P(36, -20)}Q${P(-2, -35)} ${P(-41, -13)}Z`, C.gold, { sw: 2.6 });
  { const [x, y] = H(-3, -35); s.circ(x, y, 8, C.goldL, { stroke: INK, sw: 2.4 }); s.path(bolt(x, y, 0.55), C.bronzeD, NO); }
  // Brauen
  for (const d of [`M${P(-30, -12)}Q${P(-18, -22)} ${P(-5, -13)}`, `M${P(6, -14)}Q${P(18, -24)} ${P(30, -14)}`]) { s.line(d, INK, 7); s.line(d, C.mL, 3); }
  // Linkes Auge: geschlossen
  s.line(`M${P(-27, -4)}Q${P(-18, 2)} ${P(-8, -4)}`, INK, 2.6);
  s.line(`M${P(-25, -7)}Q${P(-18, -11)} ${P(-10, -7)}`, C.mLine, 1.6);
  // Rechtes Auge: hohl, Licht darin
  s.path(`M${P(8, -5)}Q${P(18, -15)} ${P(30, -6)}Q${P(19, 4)} ${P(8, -5)}Z`, C.door, { sw: 2.8 });
  { const [x, y] = H(19, -5); s.ell(x, y, 7, 4.5, C.glow, NO); s.ell(x, y, 3.2, 2.4, C.glowL, NO); }
  // Nase
  s.path(`M${P(-2, -13)}Q${P(-1, 0)} ${P(-9, 9)}Q${P(-6, 15)} ${P(2, 13)}Q${P(10, 14)} ${P(11, 8)}Q${P(4, 0)} ${P(5, -13)}`, C.m, { sw: 2.4 });
  flat(s, `M${P(0, -11)}Q${P(1, 0)} ${P(-6, 9)}Q${P(-1, 6)} ${P(3, -10)}Z`, C.mL);
  // Bart
  s.path(hs([[-34, 14], [-20, 20], [-2, 17], [18, 19], [32, 10], [36, 28], [26, 46], [6, 56], [-16, 52], [-32, 36]]), C.mD, { sw: 3 });
  for (const [x, y] of [[-27, 29], [-20, 43], [-4, 50], [14, 47], [27, 33], [29, 20], [-30, 19]]) { const [cx, cy] = H(x, y); s.path(`M${f1(cx + 6)} ${f1(cy)}a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4.5`, null, { stroke: C.mLine, sw: 2, cap: 'round' }); }
  // Schnurrbart
  s.path(`M${P(1, 17)}Q${P(-14, 14)} ${P(-27, 27)}Q${P(-12, 24)} ${P(1, 22)}Q${P(15, 23)} ${P(29, 22)}Q${P(16, 12)} ${P(1, 17)}Z`, C.mL, { sw: 2.4 });
  // Mund = Tuer der Reisenden mit Licht
  const mx = H(2, 36)[0], my = H(2, 36)[1];
  s.path(`M${f1(mx - 13)} ${f1(my + 16)}V${f1(my)}Q${f1(mx - 12)} ${f1(my - 14)} ${f1(mx)} ${f1(my - 14)}Q${f1(mx + 12)} ${f1(my - 14)} ${f1(mx + 13)} ${f1(my)}V${f1(my + 16)}Z`, C.door, { sw: 3 });
  s.path(`M${f1(mx - 9)} ${f1(my + 15)}V${f1(my + 1)}Q${f1(mx - 8)} ${f1(my - 9)} ${f1(mx)} ${f1(my - 9)}Q${f1(mx + 8)} ${f1(my - 9)} ${f1(mx + 9)} ${f1(my + 1)}V${f1(my + 15)}Z`, C.glow, NO);
  flat(s, `M${f1(mx - 5)} ${f1(my + 15)}V${f1(my + 2)}Q${f1(mx)} ${f1(my - 5)} ${f1(mx + 5)} ${f1(my + 2)}V${f1(my + 15)}Z`, C.glowL);
  // Figur im Licht
  s.circ(mx + 1, my + 3, 3, C.door, NO); flat(s, `M${f1(mx - 3)} ${f1(my + 15)}Q${f1(mx - 2)} ${f1(my + 5)} ${f1(mx + 1)} ${f1(my + 5)}Q${f1(mx + 5)} ${f1(my + 6)} ${f1(mx + 5)} ${f1(my + 15)}Z`, C.door);
  // Lichtschein auf dem Boden (nur aus der Tuer) und Stufen
  flat(s, `M${f1(mx - 9)} ${f1(my + 17)}L${f1(mx + 9)} ${f1(my + 17)}L${f1(mx + 24)} 410L${f1(mx - 24)} 410Z`, C.glowL, 0.5);
  s.path(`M${f1(mx - 14)} ${f1(my + 16)}H${f1(mx + 14)}V${f1(my + 21)}H${f1(mx - 14)}Z`, C.wood, { sw: 2 });
  // Riss, Moos, Gras
  s.line(`M${P(14, -41)}L${P(10, -30)}L${P(18, -24)}L${P(14, -17)}`, INK, 2);
  for (const [x, y, rx] of [[-30, -52, 14], [34, -52, 9]]) { const [cx, cy] = H(x, y); flat(s, blob(cx, cy, rx, 6, 8, 0.25, rng(x + 99)), C.meadowD, 0.95); flat(s, blob(cx + 2, cy - 2, rx * 0.6, 3.5, 7, 0.25, rng(x + 7)), C.meadowL); }
  for (const [x, y] of [[52, 402], [66, 406], [150, 388], [162, 384], [40, 396]]) tuft(s, x, y, C.meadowD, 1.1);
  stein(s, 160, 402, 0.9); stein(s, 54, 408, 0.7);
  reisender(s, mx - 26, 408, C.cream === undefined ? C.tent : '#3f78a8'); reisender(s, mx + 30, 404, C.tent);
}

// ---------- Riesenschild (Kacheln (15..16, 7..8): x 650..730, y 330..410) ----------
export function schild(s) {
  shadowPoly(s, [[652, 392], [724, 388], [704, 412], [640, 414]], 0.26);
  s.ell(690, 376, 39, 35, C.bronzeD, { sw: 3.4 });
  s.ell(690, 369, 39, 35, C.bronze, { sw: 3.2 });
  s.ell(690, 369, 30, 27, C.patina, { sw: 2.6 });
  flat(s, 'M662 362Q666 344 688 343Q674 350 668 366Z', C.patinaL);
  s.path('M654 360Q662 338 690 336', null, { stroke: C.bronzeL, sw: 3.4, cap: 'round' });
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + 0.2; s.circ(690 + Math.cos(a) * 34.5, 369 + Math.sin(a) * 31, 2.4, C.goldL, { stroke: INK, sw: 1.3 }); }
  s.path(bolt(690, 369, 1.9), C.gold, { sw: 2.8 });
  flat(s, 'M693 352L679 370L688 370L694 362Z', C.goldL);
  s.line('M714 342l-7 12l5 6l-8 9', INK, 2);
  // zerbrochener Speer
  stroke2(s, 'M652 404L676 410', C.wood, 3); stroke2(s, 'M690 411L724 402', C.wood, 3);
  s.path('M724 402L731 396L729 406Z', C.m, { sw: 2 });
  tuft(s, 660, 402); tuft(s, 722, 390);
}

// ---------- Zerbrochenes Schwert (Kacheln (19, 8..11): x 810..850, y 370..530), steckt in der Erde ----------
export function schwert(s) {
  shadowPoly(s, [[824, 512], [842, 512], [800, 532], [770, 532]], 0.28);
  s.ell(830, 514, 20, 7, C.groundD, { sw: 2.4 });
  s.path('M819 412L841 412L840 476L838 508Q832 514 824 510L820 478Z', C.m, { sw: 3 });
  flat(s, 'M821 414L829 414L828 508L824 508L822 478Z', C.mL);
  flat(s, 'M834 414L839 414L837 506L833 510Z', C.mS);
  s.line('M831 418V500', C.mLine, 1.6);
  glyphs(s, [[830, 434], [830, 450], [830, 466]], 0.8, C.bronzeD, 1);
  s.line('M820 486l8 5l-4 6', INK, 1.8);
  // Parierstange
  s.path('M810 401Q830 411 850 401L851 412Q842 420 830 419Q818 420 809 412Z', C.bronze, { sw: 3 });
  flat(s, 'M812 405Q830 414 848 405L848 408Q830 418 812 408Z', C.bronzeL);
  s.path('M824 386H836V408H824Z', C.red, { sw: 2.6 });
  for (const y of [392, 398, 404]) s.line(`M825 ${y}L835 ${y - 4}`, C.redL, 1.8);
  s.circ(830, 379, 9, C.gold, { stroke: INK, sw: 2.8 }); s.path(bolt(830, 379, 0.5), C.bronzeD, NO);
  // Erde und abgebrochenes Stueck
  s.path('M812 516Q820 506 826 511Q832 504 838 511Q845 507 849 517Q830 524 812 516Z', C.groundD, { sw: 2 });
  s.path('M812 524L836 518L846 526L820 530L815 527Z', C.m, { sw: 2.4 }); flat(s, 'M815 524L836 520L842 524Z', C.mL);
  tuft(s, 812, 514, C.meadowD, 0.8); tuft(s, 847, 520, C.meadowD, 0.8);
}

// ---------- Lager der Reisenden (Kacheln (8..9, 12): x 370..450, y 530..570) ----------
export function zelt(s, cx, base, w, h, col = C.cream, col2 = C.red) {
  shadowPoly(s, [[cx - w / 2, base], [cx + w / 2 - 6, base], [cx - 4, base + 6], [cx - w / 2 - 14, base + 5]], 0.24);
  s.path(`M${cx - w / 2} ${base}L${cx - 3} ${base - h}L${cx + 3} ${base - h}L${cx + w / 2} ${base}Q${cx} ${base + 4} ${cx - w / 2} ${base}Z`, col, { sw: 2.8 });
  flat(s, `M${cx - w * 0.2} ${base + 1}L${cx - 2} ${base - h + 1}L${cx + 3} ${base - h + 1}L${cx - w * 0.02} ${base + 2}Z`, col2);
  flat(s, `M${cx + 6} ${base - h + 4}L${cx + w / 2 - 1} ${base}Q${cx + w * 0.3} ${base + 2} ${cx + 5} ${base + 2}Z`, C.shade, 0.25);
  s.path(`M${cx - 4} ${base + 2}L${cx + 3} ${base - h * 0.55}L${cx + 9} ${base + 2}Z`, C.door, { sw: 2 });
}
export function amphore(s, x, y, k = 1) {
  s.ell(x - 3, y, 10 * k, 3 * k, C.shade, { op: 0.26 });
  s.path(`M${x - 4 * k} ${y - 28 * k}Q${x - 14 * k} ${y - 18 * k} ${x - 11 * k} ${y - 7 * k}Q${x - 8 * k} ${y} ${x} ${y}Q${x + 8 * k} ${y} ${x + 11 * k} ${y - 7 * k}Q${x + 14 * k} ${y - 18 * k} ${x + 4 * k} ${y - 28 * k}Z`, '#cf7a4a', { sw: 2.4 });
  flat(s, `M${x - 4 * k} ${y - 27 * k}Q${x - 12 * k} ${y - 18 * k} ${x - 10 * k} ${y - 9 * k}Q${x - 8 * k} ${y - 20 * k} ${x - 2 * k} ${y - 27 * k}Z`, '#ecae78');
  s.path(`M${x - 6 * k} ${y - 31 * k}H${x + 6 * k}L${x + 4 * k} ${y - 27 * k}H${x - 4 * k}Z`, '#a65a32', { sw: 2 });
  s.path(`M${x - 11 * k} ${y - 15 * k}Q${x - 18 * k} ${y - 20 * k} ${x - 9 * k} ${y - 25 * k}M${x + 11 * k} ${y - 15 * k}Q${x + 18 * k} ${y - 20 * k} ${x + 9 * k} ${y - 25 * k}`, null, { stroke: INK, sw: 2.2, cap: 'round' });
  s.line(`M${x - 10 * k} ${y - 14 * k}Q${x} ${y - 11 * k} ${x + 10 * k} ${y - 14 * k}`, C.cream, 1.6);
}
export function lager(s) {
  zelt(s, 392, 560, 40, 30, C.cream, C.red);
  // Handkarren
  shadowPoly(s, [[414, 562], [446, 560], [430, 570], [400, 570]], 0.22);
  s.path('M418 544L446 540L448 552L420 556Z', C.wood, { sw: 2.8 }); flat(s, 'M420 545L444 542L445 545L421 548Z', '#c88a4c');
  stroke2(s, 'M418 552L404 562', C.woodD, 2.4);
  s.circ(436, 558, 9, C.woodD, { stroke: INK, sw: 2.8 }); s.circ(436, 558, 3, C.gold, { stroke: INK, sw: 1.6 }); s.line('M436 549V567M427 558H445', INK, 1.4);
  s.path('M422 543Q421 534 429 534Q436 535 435 542Z', C.furL, { sw: 2.2 }); s.path('M434 541Q434 532 441 533Q446 535 445 540Z', C.tentL, { sw: 2.2 });
  amphore(s, 375, 569, 0.55);
  // Feuerstelle (Flamme = Figur)
  for (const [rx, o] of [[20, 0.22], [13, 0.34]]) s.ell(414, 566, rx, rx * 0.36, '#ff9f2e', { op: o });
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; s.ell(414 + Math.cos(a) * 9, 566 + Math.sin(a) * 3.6, 3.2, 2.2, '#8a8f8a', { stroke: INK, sw: 1.4 }); }
  reisender(s, 402, 569, '#3f78a8');
}

// ---------- Umgestuerzter Riesenkelch als Becken (Kacheln (4..5, 12..13): x 210..290, y 530..610) ----------
export function kelch(s) {
  shadowPoly(s, [[232, 598], [288, 590], [266, 612], [208, 612]], 0.28);
  // ausgelaufenes Wasser
  s.path(smooth([[212, 592], [228, 580], [250, 588], [262, 602], [240, 609], [218, 606]]), C.water, { sw: 2.4 });
  flat(s, smooth([[220, 592], [234, 586], [246, 594], [232, 598]]), C.waterL);
  // Fuss des Kelchs rechts, Bauch, Muendung links
  s.path('M266 558L278 556L282 546Q290 544 290 566Q290 588 282 586L278 576L266 574Z', C.bronze, { sw: 3 });
  s.path('M224 538Q252 540 266 556Q272 566 266 576Q252 592 224 596Q214 566 224 538Z', C.bronze, { sw: 3.4 });
  flat(s, 'M228 542Q250 545 262 557Q246 552 228 553Z', C.bronzeL);
  flat(s, 'M228 592Q250 588 264 576Q252 590 228 594Z', C.bronzeD);
  s.path('M243 543Q250 567 243 591', null, { stroke: INK, sw: 8 }); s.path('M243 543Q250 567 243 591', null, { stroke: C.patina, sw: 4.4 });
  s.ell(224, 567, 11, 30, C.bronzeL, { sw: 3.2 }); s.ell(224, 567, 6.5, 23, C.door, { sw: 2 });
  flat(s, 'M220 572Q224 590 229 582Q232 570 228 560Z', C.water);
  glyphs(s, [[255, 562], [255, 576]], 0.7, C.goldL, 1);
  stein(s, 280, 604, 0.8); tuft(s, 272, 600); tuft(s, 214, 550);
}

// ---------- Wegpfosten an den Ein- und Ausgaengen ----------
export function pfosten(s, x, y, banner) {
  s.ell(x - 6, y + 1, 11, 3, C.shade, { op: 0.3 });
  s.path(`M${x - 6} ${y}L${x - 5} ${y - 24}L${x + 5} ${y - 24}L${x + 6} ${y}Z`, C.m, { sw: 2.6 });
  flat(s, `M${x - 4} ${y - 1}L${x - 3.4} ${y - 22}L${x - 0.5} ${y - 22}L${x - 0.5} ${y - 1}Z`, C.mL);
  s.path(`M${x - 8} ${y - 24}H${x + 8}V${y - 29}H${x - 8}Z`, C.mL, { sw: 2.2 });
  s.path(`M${x - 5} ${y - 19}H${x + 5}V${y - 6}L${x} ${y - 10}L${x - 5} ${y - 6}Z`, banner, { sw: 1.6 });
  s.circ(x, y - 33, 4, C.gold, { stroke: INK, sw: 1.8 });
}
