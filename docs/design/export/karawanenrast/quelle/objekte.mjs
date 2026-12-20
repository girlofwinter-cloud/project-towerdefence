import { C, S, smooth, blob, rng, rr, f1, tc, tl } from './lib.mjs';
const INK = C.ink;
// Schattenrichtung (Sonne links unten): nach rechts oben
export const SH = [0.78, -0.58];
export const shadowPoly = (s, pts, op = 0.2) => s.path('M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z', C.dune, { stroke: null, nostroke: true, op });

// ---------- Glyphen (erfundene Runenschrift) ----------
const GL = [
  (x, y, k) => `M${x} ${y - 5 * k}V${y + 5 * k}M${x} ${y - 1 * k}L${x + 4 * k} ${y - 4 * k}`,
  (x, y, k) => `M${x - 3 * k} ${y - 4 * k}L${x} ${y + 4 * k}L${x + 3 * k} ${y - 4 * k}M${x - 3 * k} ${y}H${x + 3 * k}`,
  (x, y, k) => `M${x - 3 * k} ${y - 4 * k}H${x + 3 * k}V${y + 4 * k}H${x - 3 * k}M${x - 3 * k} ${y}H${x}`,
  (x, y, k) => `M${x - 4 * k} ${y + 4 * k}L${x} ${y - 5 * k}L${x + 4 * k} ${y + 4 * k}M${x} ${y - 1 * k}V${y + 4 * k}`,
  (x, y, k) => `M${x - 3 * k} ${y - 3 * k}L${x + 3 * k} ${y + 3 * k}M${x + 3 * k} ${y - 3 * k}L${x - 3 * k} ${y + 3 * k}M${x} ${y - 5 * k}V${y + 5 * k}`,
];
export function glyphs(s, pts, k = 1, color = C.stoneLine, op = 0.8) {
  pts.forEach(([x, y], i) => s.line(GL[i % GL.length](x, y, k), color, 1.7 * k, { op }));
}

// ---------- Steinhand (Kacheln (13,6)(13,7)(13,8) (14,5)..(14,8) (15,5)..(15,8) (16,6)(16,7)(16,8)), Unterarm (14,9)(15,9)(14,10)(15,10)(15,11) ----------
export function steinhand(s) {
  const base = 388;
  const L = (x0, x1, top, ln) => `M${x0} ${base}Q${x0 - 2} ${(top + base) / 2} ${x0 + 1 + ln} ${top + 14}Q${x0 + ln} ${top} ${(x0 + x1) / 2 + ln} ${top - 1}Q${x1 + ln} ${top} ${x1 + 1 + ln} ${top + 14}Q${x1 + 2} ${(top + base) / 2} ${x1} ${base}Z`;
  const fing = [[600, 631, 258, -1], [572, 597, 308, -2], [635, 668, 248, 0], [672, 700, 264, 2]]; // Ring, kleiner, Mittel, Zeige
  for (const [x0, x1, top] of fing) { const H = 372 - top, k = 1.6; shadowPoly(s, [[x0 + 6, 372], [x1 + 4, 372], [x1 + 4 + H * SH[0] * k, 372 - H * 0.58 * k], [x0 + 12 + H * SH[0] * k, 372 - H * 0.58 * k - 8]], 0.22); }
  shadowPoly(s, [[572, 430], [706, 432], [800, 360], [700, 350]], 0.2);
  // Unterarm (steckt schräg im Sand), Armreif mit Runen
  shadowPoly(s, [[700, 440], [712, 530], [790, 470], [760, 420]], 0.18);
  s.path('M608 428L696 428Q700 480 708 524Q690 544 662 538L648 504Q626 474 610 440Z', C.stone, { sw: 3.2 });
  s.path('M610 430L622 430Q630 470 650 504L660 536Q650 534 646 506Q628 476 612 442Z', C.stoneL, { stroke: null, nostroke: true });
  s.path('M690 430Q694 480 702 524Q696 534 686 538Q688 490 682 436Z', C.stoneM, { stroke: null, nostroke: true });
  s.path('M610 446Q650 456 696 442', null, { stroke: C.ink, sw: 5, cap: 'round' }); s.path('M610 446Q650 456 696 442', null, { stroke: C.gold, sw: 2.4, cap: 'round' });
  s.path('M622 478Q660 490 700 474', null, { stroke: C.ink, sw: 5, cap: 'round' }); s.path('M622 478Q660 490 700 474', null, { stroke: C.gold, sw: 2.4, cap: 'round' });
  glyphs(s, [[640, 462], [662, 466], [684, 460]], 0.9, '#e0662a', 0.95);
  s.path('M640 512l-3 8l5 5l-3 8', null, { stroke: C.stoneLine, sw: 1.5, cap: 'round', op: 0.8 });
  s.path('M626 540Q650 524 676 538Q700 530 722 546L724 556L620 556Z', C.sand, { stroke: null, nostroke: true });
  s.path('M626 540Q650 524 676 538Q700 530 722 546', null, { stroke: C.sandD, sw: 2.2, cap: 'round' });
  // Handfläche
  s.path(smooth([[569, 370], [600, 362], [640, 360], [684, 362], [701, 372], [706, 398], [694, 428], [640, 434], [590, 430], [571, 410]]), C.stone, { sw: 3.2 });
  for (const i of [0, 2, 3, 1]) {
    const [x0, x1, top, ln] = fing[i];
    s.path(L(x0, x1, top, ln), C.stone, { sw: 3.2 });
    s.path(`M${x0 + 2} ${base - 2}Q${x0} ${(top + base) / 2} ${x0 + 3 + ln} ${top + 15}Q${x0 + 4 + ln} ${top + 5} ${x0 + 10 + ln} ${top + 3}Q${x0 + 9} ${(top + base) / 2} ${x0 + 10} ${base - 2}Z`, C.stoneL, { stroke: null, nostroke: true });
    s.path(`M${x1 - 9} ${base - 2}Q${x1 - 9 + ln} ${(top + base) / 2} ${x1 - 8 + ln} ${top + 8}Q${x1 + ln} ${top + 8} ${x1 + 1 + ln} ${top + 15}Q${x1 + 2} ${(top + base) / 2} ${x1 - 1} ${base - 2}Z`, C.stoneM, { stroke: null, nostroke: true });
    const mid = (x0 + x1) / 2 + ln / 2;
    for (const [dy, a] of [[40, 3], [44, 3], [70, 4], [75, 3], [102, 4]]) if (top + dy < base - 12) s.line(`M${x0 + 4} ${top + dy}Q${mid} ${top + dy + a} ${x1 - 3} ${top + dy - 1}`, C.stoneLine, 1.8, { op: 0.75 });
    if (i % 2 === 0) s.line(`M${mid + 3} ${top + 8}l-3 6l4 5l-3 6`, C.stoneLine, 1.4, { op: 0.8 });
    if (i !== 1) s.path(`M${x0 + 6} ${top + 20}Q${mid} ${top + 6} ${x1 - 5} ${top + 20}`, null, { stroke: C.stoneLine, sw: 1.6, cap: 'round', op: 0.7 });
  }
  s.path(smooth([[575, 380], [600, 372], [640, 371], [684, 373], [698, 382], [702, 400], [690, 424], [640, 428], [592, 425], [577, 410]]), C.stone, { stroke: INK, sw: 3 });
  s.path(smooth([[575, 388], [596, 380], [612, 384], [606, 398], [588, 410], [578, 404]]), C.stoneL, { stroke: null, nostroke: true });
  s.path(smooth([[662, 398], [690, 392], [700, 406], [688, 424], [662, 426]]), C.stoneM, { stroke: null, nostroke: true });
  glyphs(s, [[594, 404], [612, 408], [630, 404], [648, 409], [666, 405]], 1.1, '#e0662a', 0.95);
  s.path('M692 386Q708 372 720 356Q728 346 733 345Q739 349 736 359Q731 373 716 392Q708 404 702 420Q695 408 692 400Z', C.stone, { sw: 3.2 });
  s.path('M694 388Q708 374 719 360Q726 351 732 349Q725 360 714 375Q705 385 697 394Z', C.stoneL, { stroke: null, nostroke: true });
  s.line('M708 384Q716 380 724 384', C.stoneLine, 1.6, { op: 0.8 });
  s.path('M556 436Q572 420 596 426Q618 415 644 424Q668 414 690 423Q712 418 728 436L730 446L552 446Z', C.sand, { stroke: null, nostroke: true });
  s.path('M556 436Q572 420 596 426Q618 415 644 424Q668 414 690 423Q712 418 728 436', null, { stroke: C.sandD, sw: 2.2, cap: 'round', op: 0.9 });
  s.path('M727 428l9-8l9 4l-2 9l-12 2Z', C.stone, { sw: 2.2 }); s.path('M556 424l8-7l8 3l-1 8l-10 1Z', C.stone, { sw: 2.2 });
  for (const [x, y] of [[651, 286], [614, 312], [682, 300], [652, 346], [584, 352]]) s.circ(x, y, 1.6, '#e08a3c', { op: 0.9 });
}

// ---------- Umgestürzter Riesenkrug (Kacheln (5,7)(6,7)(5,8)(6,8)) ----------
export function riesenkrug(s) {
  const T1 = '#d98a58', T2 = '#f2b887', T3 = '#9c5a62';
  shadowPoly(s, [[256, 408], [326, 408], [400, 350], [350, 318], [320, 330]], 0.2);
  s.ell(288, 408, 40, 7, C.dune, { op: 0.22 });
  s.path('M256 380Q252 352 276 340Q300 332 314 350L324 340Q330 334 326 346L320 360Q330 378 316 396Q290 414 264 402Q254 394 256 380Z', T1, { sw: 3.2 });
  s.path('M258 378Q256 356 274 346Q262 358 264 380Q266 396 274 404Q260 398 258 378Z', T2, { stroke: null, nostroke: true });
  s.path('M300 402Q318 394 322 372Q324 392 310 404Z', T3, { stroke: null, nostroke: true, op: 0.8 });
  s.path('M290 340Q316 348 318 372', null, { stroke: C.ink, sw: 0 });
  for (const [d] of [['M266 372Q288 380 316 366'], ['M268 388Q290 396 314 384'], ['M276 354Q296 356 314 356']]) s.line(d, T3, 2.4, { op: 0.85 });
  s.path('M314 350Q326 344 332 336L336 342Q330 352 320 360Z', T1, { sw: 2.6 });
  s.ell(322, 345, 7, 10, '#4a2a2c', { sw: 2.4, stroke: C.ink });
  s.path('M258 366Q244 366 244 380Q244 392 258 392', null, { stroke: C.ink, sw: 6, cap: 'round' }); s.path('M258 366Q244 366 244 380Q244 392 258 392', null, { stroke: T1, sw: 3, cap: 'round' });
  for (const [x, y] of [[300, 412], [312, 416], [286, 418], [326, 410]]) s.circ(x, y, 3.2, C.gold, { stroke: C.ink, sw: 1.6 });
  glyphs(s, [[290, 366]], 0.9, C.sandLL, 0.9);
}
// ---------- Riesenkrebs-Panzer (Kacheln (18,1)(19,1)(18,2)(19,2)) ----------
export function riesenkrebs(s) {
  shadowPoly(s, [[776, 172], [848, 172], [900, 120], [860, 84]], 0.2);
  s.ell(812, 170, 42, 7, C.dune, { op: 0.22 });
  for (const dy of [-22, -6, 10, 24]) { s.path(`M790 ${132 + dy * 0.6}Q780 ${128 + dy} 772 ${146 + dy * 1.1}`, null, { stroke: C.ink, sw: 5.6, cap: 'round' }); s.path(`M790 ${132 + dy * 0.6}Q780 ${128 + dy} 772 ${146 + dy * 1.1}`, null, { stroke: C.cream, sw: 2.8, cap: 'round' }); }
  s.path('M808 104Q830 92 846 98Q852 106 840 112Q830 110 826 116', C.cream, { sw: 2.8 }); s.path('M808 160Q830 172 846 166Q852 158 840 154Q830 156 826 150', C.cream, { sw: 2.8 });
  s.path(smooth([[782, 132], [790, 108], [812, 98], [836, 108], [842, 134], [834, 158], [812, 166], [790, 158]]), C.cream, { sw: 3.2 });
  s.path(smooth([[786, 132], [792, 112], [806, 104], [800, 122], [802, 150], [790, 156]]), '#fff6e0', { stroke: null, nostroke: true });
  for (const [x, y] of [[800, 120], [816, 116], [830, 126], [828, 144], [812, 150], [798, 142]]) s.circ(x, y, 2.2, C.sandD, { stroke: C.ink, sw: 1.2 });
  s.line('M796 112Q812 132 800 156M826 110Q812 132 832 154', C.stoneLine, 1.6, { op: 0.7 });
}
// ---------- Gestürzte Riesensäule (Kacheln (18,12)(19,12)(18,13)(19,13)) ----------
export function saeule(s) {
  shadowPoly(s, [[774, 590], [846, 590], [900, 540], [860, 510]], 0.2);
  s.ell(812, 592, 44, 7, C.dune, { op: 0.22 });
  s.path('M772 556Q770 548 780 546L834 546Q842 548 842 560L842 582Q840 590 832 590L780 590Q770 588 772 578Z', C.stone, { sw: 3.2 });
  s.path('M774 556Q774 550 782 549L832 549L832 556L776 558Z', C.stoneL, { stroke: null, nostroke: true });
  s.path('M776 580L836 580L834 588L778 588Z', C.stoneM, { stroke: null, nostroke: true });
  for (const y of [558, 568, 578]) s.line(`M778 ${y}H836`, C.stoneLine, 1.6, { op: 0.65 });
  s.ell(842, 568, 9, 22, C.stoneL, { sw: 3 }); s.ell(842, 568, 4, 12, C.stoneM, { sw: 0, stroke: null });
  s.path('M772 552l6 8l-5 6l5 8l-4 10', null, { stroke: C.ink, sw: 2.2, cap: 'round' });
  s.path('M776 566a6 6 0 1 1 0 .1M790 560a8 8 0 1 0 -.1 0', null, { stroke: C.stoneLine, sw: 0 });
  glyphs(s, [[800, 568], [816, 570]], 1, C.stoneLine, 0.85);
  s.path('M846 546Q858 540 862 550Q860 560 850 558', C.stoneL, { sw: 2.4 });
  s.path('M770 596l8-7l9 3l-1 8l-12 1Z', C.stone, { sw: 2.2 });
}
// ---------- Riesentreppe (Kacheln (0,9)(1,9)(0,10)(1,10)) ----------
export function treppe(s) {
  shadowPoly(s, [[54, 410], [128, 410], [190, 370], [140, 340]], 0.18);
  for (let i = 0; i < 3; i++) {
    const x0 = 52 + i * 6, w = 76 - i * 8, y = 470 - i * 20;
    s.path(`M${x0} ${y}H${x0 + w}V${y + 20}H${x0}Z`, C.stone, { sw: 3 });
    s.path(`M${x0 + 2} ${y + 2}H${x0 + w - 2}V${y + 8}H${x0 + 2}Z`, C.stoneL, { stroke: null, nostroke: true });
    s.path(`M${x0 + w} ${y}L${x0 + w + 9} ${y - 8}V${y + 12}L${x0 + w} ${y + 20}Z`, C.stoneM, { sw: 2.6 });
    s.path(`M${x0} ${y}L${x0 + 9} ${y - 8}H${x0 + w + 9}L${x0 + w} ${y}Z`, C.stoneL, { sw: 2.6 });
    s.line(`M${x0 + 6} ${y + 14}H${x0 + w - 6}`, C.stoneLine, 1.5, { op: 0.6 });
  }
  glyphs(s, [[70, 478], [96, 480]], 0.9, '#e0662a', 0.9);
}
// ---------- Händlerzelt (Kacheln (9,1)(10,1)(9,2)(10,2)) ----------
export function haendlerzelt(s) {
  shadowPoly(s, [[414, 168], [490, 168], [556, 130], [506, 100]], 0.2);
  const g = (x, y, w, h, c1, c2) => {
    s.path(`M${x - w / 2} ${y}Q${x - w / 2 + 3} ${y - h * 0.5} ${x} ${y - h}Q${x + w / 2 - 3} ${y - h * 0.5} ${x + w / 2} ${y}Q${x} ${y + 6} ${x - w / 2} ${y}Z`, c1, { sw: 3 });
    for (let i = 0; i < 6; i += 2) { const a = x - w / 2 + w * i / 6, b = x - w / 2 + w * (i + 1) / 6; s.path(`M${x} ${y - h + 2}Q${(a + x) / 2} ${y - h * 0.5} ${a} ${y + 1}Q${(a + b) / 2} ${y + 6} ${b} ${y + 1}Q${(b + x) / 2} ${y - h * 0.5} ${x} ${y - h + 2}Z`, c2, { stroke: null, nostroke: true }); }
    s.path(`M${x - w / 2} ${y}Q${x - w / 2 + 3} ${y - h * 0.5} ${x} ${y - h}Q${x + w / 2 - 3} ${y - h * 0.5} ${x + w / 2} ${y}Q${x} ${y + 6} ${x - w / 2} ${y}Z`, null, { stroke: C.ink, sw: 3 });
    s.path(`M${x - 8} ${y + 2}Q${x - 9} ${y - 12} ${x} ${y - 16}Q${x + 9} ${y - 12} ${x + 8} ${y + 2}Z`, '#4a2a2c', { sw: 2.2 });
  };
  g(446, 134, 62, 44, C.cream, '#3f78a8');
  g(478, 152, 36, 28, C.cream, C.gold);
  ballen(s, 424, 162); amphore(s, 440, 166, 0.9); amphore(s, 456, 168, 0.75);
  s.path('M418 100L418 120', null, { stroke: C.ink, sw: 3.4, cap: 'round' });
}
// ---------- Riesenfinger im linken Rand: zwei Finger einer im Sand versunkenen Hand, Schatten fällt aufs Lager ----------
function fingerGross(s, bx, base, top, w, nail = true, lean = 0) {
  const x0 = bx - w / 2, x1 = bx + w / 2, mid = (top + base) / 2;
  s.path(`M${x0 - 2} ${base}Q${x0 - 4 + lean * 0.4} ${mid} ${x0 + 2 + lean} ${top + 26}Q${x0 + 2 + lean} ${top + 2} ${bx + lean} ${top}Q${x1 - 2 + lean} ${top + 2} ${x1 - 2 + lean} ${top + 26}Q${x1 + 5 + lean * 0.4} ${mid} ${x1 + 2} ${base}Z`, C.stone, { sw: 3.4 });
  s.path(`M${x0 - 1} ${base - 2}Q${x0 - 3 + lean * 0.4} ${mid} ${x0 + 3 + lean} ${top + 27}Q${x0 + 3 + lean} ${top + 6} ${x0 + 14 + lean} ${top + 3}Q${x0 + 11 + lean * 0.4} ${mid} ${x0 + 13} ${base - 2}Z`, C.stoneL, { stroke: null, nostroke: true });
  s.path(`M${x1 - 11} ${base - 2}Q${x1 - 11 + lean * 0.4} ${mid} ${x1 - 9 + lean} ${top + 8}Q${x1 + lean - 1} ${top + 10} ${x1 - 2 + lean} ${top + 26}Q${x1 + 5 + lean * 0.4} ${mid} ${x1 + 2} ${base - 2}Z`, C.stoneM, { stroke: null, nostroke: true });
  if (nail) {
    s.path(`M${bx - 13 + lean} ${top + 26}Q${bx - 15 + lean} ${top + 8} ${bx + lean} ${top + 6}Q${bx + 15 + lean} ${top + 8} ${bx + 13 + lean} ${top + 26}Q${bx + lean} ${top + 30} ${bx - 13 + lean} ${top + 26}Z`, C.stoneL, { sw: 2.2 });
    s.path(`M${bx - 8 + lean} ${top + 22}Q${bx - 9 + lean} ${top + 12} ${bx - 2 + lean} ${top + 11}`, null, { stroke: '#fff9ea', sw: 2, cap: 'round', op: 0.9 });
  }
  for (const [yy, a] of [[top + 52, 4], [top + 58, 3], [top + 100, 5], [top + 107, 3], [top + 146, 4]]) s.line(`M${x0 + 4} ${yy}Q${bx} ${yy + a} ${x1 - 3} ${yy - 1}`, C.stoneLine, 1.9, { op: 0.75 });
  s.line(`M${bx + 8} ${top + 66}l-4 8l5 6l-3 9`, C.stoneLine, 1.6, { op: 0.8 });
  return [x0, x1];
}
export function riesenfinger(s) {
  const base = 400;
  // Schatten beider Finger nach rechts oben (zuerst)
  for (const [bx, top, w] of [[-30, 212, 48], [-82, 252, 44]]) {
    const x0 = bx - w / 2, x1 = bx + w / 2, Hh = base - top, k = 1.6;
    shadowPoly(s, [[x0 + 6, base - 4], [x1 + 4, base - 6], [x1 + 4 + Hh * SH[0] * k, base - 6 - Hh * 0.58 * k + 8], [x0 + 16 + Hh * SH[0] * k, base - 8 - Hh * 0.58 * k + 22]], 0.2);
  }
  s.ell(-50, base - 2, 90, 13, C.dune, { op: 0.2 });
  fingerGross(s, -82, base, 252, 44, true, -2); // Nachbarfinger (links, kürzer, wird vom Bild angeschnitten)
  fingerGross(s, -30, base, 212, 48, true, 2);
  glyphs(s, [[-36, 316], [-24, 346]], 1.1, C.stoneLine, 0.8);
  // Sand drüber
  s.path(`M-130 ${base + 12}Q-100 ${base - 14} -70 ${base - 8}Q-40 ${base - 20} -6 ${base - 8}Q20 ${base - 12} 34 ${base + 12}Z`, C.sand, { stroke: null, nostroke: true });
  s.path(`M-130 ${base + 12}Q-100 ${base - 14} -70 ${base - 8}Q-40 ${base - 20} -6 ${base - 8}Q20 ${base - 12} 34 ${base + 12}`, null, { stroke: C.sandD, sw: 2.2, cap: 'round' });
  s.line(`M-90 ${base - 4}Q-70 ${base - 11} -52 ${base - 8}`, C.sandLL, 2.4, { op: 0.9 });
}

// ---------- Felsbogen (Kacheln (5,4) (5,5)): natürliche Steinbrücke aus Schichtgestein, Licht scheint hindurch ----------
export function felsbogen(s) {
  const R1 = '#d98a58', R2 = '#f2b887', R3 = '#9c5a62', R4 = '#b96e4e';
  shadowPoly(s, [[240, 300], [304, 300], [384, 236], [334, 192], [304, 194]], 0.22);
  s.path('M262 300Q262 270 270 262Q278 270 278 300Z', C.sandLL, { stroke: null, nostroke: true, op: 0.6 });
  s.path('M236 301L240 268L238 244L244 226L250 214L256 208L262 214L264 240L263 270L266 301Z', R1, { sw: 3.2 });
  s.path('M274 301L275 270L276 244L280 224L288 210L296 214L302 232L300 262L304 301Z', R1, { sw: 3.2 });
  s.path('M246 224Q250 196 266 190L274 188Q292 190 298 214L290 224Q286 204 272 202Q258 202 256 226Z', R1, { sw: 3.2 });
  for (const d of ['M239 284H265L266 292H238Z', 'M241 256L263 254L263 262L240 264Z', 'M275 282H303L304 292H274Z', 'M276 250L301 246L300 256L276 260Z', 'M252 200Q262 194 272 194L274 198Q262 200 254 206Z']) s.path(d, R4, { stroke: null, nostroke: true });
  s.path('M238 299L241 268L239 246L245 228L251 216L256 212Q250 230 249 250Q249 280 250 299Z', R2, { stroke: null, nostroke: true });
  s.path('M276 298L277 270L278 246L282 226L289 214Q286 232 286 252Q286 278 288 298Z', R2, { stroke: null, nostroke: true });
  s.path('M292 299L301 262L302 232L296 214Q300 238 296 264L294 299Z', R3, { stroke: null, nostroke: true, op: 0.8 });
  s.path('M247 224Q251 199 266 193Q258 204 257 224Z', R2, { stroke: null, nostroke: true });
  for (const [x, y, x1] of [[241, 240, 258], [243, 272, 262], [278, 238, 298], [277, 268, 300]]) s.line(`M${x} ${y}Q${(x + x1) / 2} ${y + 3} ${x1} ${y - 1}`, R3, 1.6, { op: 0.8 });
  s.line('M258 204l4 8l-3 6M284 200l3 8', C.stoneLine, 1.4, { op: 0.75 });
  s.path('M222 301l8-8l11 3l-1 9l-15 1Z', R1, { sw: 2.2 }); s.path('M304 301l8-8l9 5l-3 7l-11 0Z', R1, { sw: 2.2 });
  s.path('M230 304Q252 298 270 303Q300 298 316 305L224 307Z', C.sand, { stroke: null, nostroke: true });
}

// ---------- Obelisk, schief (Kacheln (19,8) (19,9), x 810..850, y 370..450) ----------
export function obelisk(s) {
  shadowPoly(s, [[816, 452], [846, 450], [940, 372], [950, 340], [850, 332]], 0.2);
  s.ell(834, 452, 26, 7, C.dune, { op: 0.22 });
  s.path('M813 452L826 356L836 330L848 354L850 449Q832 456 813 452Z', C.stone, { sw: 3.2 });
  s.path('M815 450L827 358L836 333L835 452Q825 454 815 450Z', C.stoneL, { stroke: null, nostroke: true });
  s.path('M836 333L848 354L850 449Q843 452 836 452Z', C.stoneM, { stroke: null, nostroke: true });
  s.path('M826 356L848 354', null, { stroke: INK, sw: 2.4, cap: 'round' });
  s.path('M836 333L832 343L840 343Z', C.gold, { sw: 1.8 });
  glyphs(s, [[828, 378], [827, 398], [826, 418], [825, 436]], 1, C.stoneLine, 0.9);
  s.line('M842 380l-3 8l4 6M841 410l3 7l-2 7', C.stoneLine, 1.4, { op: 0.7 });
  s.path('M850 452l10 -8l11 4l-2 8l-14 2Z', C.stone, { sw: 2.4 });
  s.path('M800 458Q820 448 840 456Q856 452 872 460L798 462Z', C.sand, { stroke: null, nostroke: true });
}

// ---------- Palme (Figur, Ursprung = Fuß) ----------
export function palmeSvg(seed = 1, h = 64, lean = 1) {
  const s = new S(); const r = rng(seed);
  const tx = 5 * lean, ty = -h * 0.72;
  s.ell(2, 0, 13, 3.6, C.dune, { op: 0.28 });
  const tr = `M-3.4 0Q${-2 + tx * 0.2} ${ty * 0.5} ${tx - 3} ${ty}L${tx + 3} ${ty}Q${3 + tx * 0.7} ${ty * 0.5} 3.8 0Z`;
  s.path(tr, C.trunk, { sw: 2.4 });
  s.path(`M-3 0Q${-1.6 + tx * 0.2} ${ty * 0.5} ${tx - 2.6} ${ty}L${tx - 0.6} ${ty}Q${tx * 0.5 - 0.4} ${ty * 0.5} 0 0Z`, '#c08a52', { stroke: null, nostroke: true });
  for (let i = 1; i < 7; i++) { const yy = ty * i / 7; const xx = tx * 0.2 * Math.sin(i / 7 * 3) * 0.7; s.line(`M${f1(-3 + xx)} ${f1(yy)}Q${f1(xx)} ${f1(yy + 1.8)} ${f1(3.4 + xx)} ${f1(yy)}`, C.trunkD, 1.2, { op: 0.8 }); }
  // Wedel
  const n = 7;
  for (let i = 0; i < n; i++) {
    const a = (-170 + i * (160 / (n - 1)) + (r() - 0.5) * 12) * Math.PI / 180; const len = h * 0.46 + r() * 6;
    const ex = tx + Math.cos(a) * len, ey = ty + Math.sin(a) * len * 0.62 + (Math.abs(Math.cos(a)) * len * 0.22);
    const mx = tx + Math.cos(a) * len * 0.55, my = ty + Math.sin(a) * len * 0.7 - 5;
    const nx = -Math.sin(a) * 5.4, ny = Math.cos(a) * 3.4;
    s.path(`M${tx} ${ty}Q${f1(mx + nx)} ${f1(my + ny - 3)} ${f1(ex)} ${f1(ey)}Q${f1(mx - nx)} ${f1(my - ny + 8)} ${tx} ${ty}Z`, i % 2 ? C.palm : C.palmD, { sw: 2 });
    s.line(`M${tx} ${ty}Q${f1(mx)} ${f1(my + 2)} ${f1(ex)} ${f1(ey)}`, C.palmL, 1.2, { op: 0.9 });
  }
  s.path(`M${tx - 5} ${ty + 2}Q${tx - 8} ${ty + 12} ${tx - 3} ${ty + 12}Q${tx} ${ty + 8} ${tx - 1} ${ty + 2}Z`, '#e08a3c', { sw: 1.6 });
  s.circ(tx + 4, ty + 6, 2.6, '#c9692c', { stroke: INK, sw: 1.4 });
  return s.toString();
}

// ---------- Kamel (Figur; ruhend oder stehend, Blick nach rechts; Teile kopf (Hals+Kopf), schwanz); Ursprung = Fuß Mitte ----------
export function kamelSvg(kind = 'ruht') {
  const sT = new S(), sK = new S(), sS = new S();
  const fur = C.fur, furD = C.furD, furL = C.furL;
  const head = (hx, hy, k = 1) => { // Kopf mit Schnauze, Auge, Ohr; (hx,hy) = Hinterkopf oben
    sK.path(`M${hx} ${hy}Q${hx + 4 * k} ${hy - 3 * k} ${hx + 11 * k} ${hy - 1 * k}Q${hx + 14 * k} ${hy + 1 * k} ${hx + 13 * k} ${hy + 4 * k}Q${hx + 12 * k} ${hy + 7 * k} ${hx + 7 * k} ${hy + 7 * k}Q${hx + 1 * k} ${hy + 8 * k} ${hx - 1 * k} ${hy + 3 * k}Z`, fur, { sw: 2.4 });
    sK.path(`M${hx + 1} ${hy - 2 * k}L${hx - 1} ${hy - 6 * k}L${hx + 3 * k} ${hy - 3 * k}Z`, furD, { sw: 1.8 });
    sK.circ(hx + 5 * k, hy + 1.2 * k, 1.1, C.ink, { stroke: null, nostroke: true });
    sK.line(`M${hx + 11 * k} ${hy + 3 * k}q1.5 .5 2 -.5`, C.ink, 1.3);
    sK.path(`M${hx + 1} ${hy + 2 * k}Q${hx + 4 * k} ${hy - 1 * k} ${hx + 9 * k} ${hy}`, null, { stroke: furL, sw: 1.6, cap: 'round' });
  };
  if (kind === 'ruht') {
    sT.ell(0, 1, 30, 5, C.dune, { op: 0.28 });
    // eingeklappte Beine und Körper
    sT.path('M-26 -6Q-28 -22 -14 -26Q-8 -38 -2 -26Q8 -34 16 -24Q26 -18 24 -7Q10 0 -6 -1Q-18 1 -26 -6Z', fur, { sw: 2.6 });
    sT.path('M-24 -8Q-25 -20 -14 -24Q-9 -33 -5 -26Q-12 -20 -14 -10Z', furL, { stroke: null, nostroke: true });
    sT.path('M-10 -3Q2 -2 20 -6L22 -2Q6 3 -12 1Z', furD, { sw: 2 });
    sT.path('M-12 -25Q-2 -36 8 -24L5 -14Q-4 -19 -12 -14Z', C.tent, { sw: 2 });
    sT.line('M-11 -19Q-2 -25 6 -18', C.cream, 1.6);
    sK.path('M14 -22Q24 -26 26 -38Q27 -45 30 -50L37 -50Q37 -44 34 -38Q32 -26 24 -16Z', fur, { sw: 2.4 });
    head(30, -52, 1);
    sS.path('M-26 -10Q-33 -10 -33 -3Q-30 -6 -25 -5Z', furD, { sw: 2 });
  } else {
    sT.ell(0, 1, 32, 5, C.dune, { op: 0.28 });
    // hintere Beine (dunkler), vordere heller; Gelenke
    sT.path('M-21 -26L-16 -13L-19 0L-13 0L-10 -13L-10 -26Z', furD, { sw: 2.2 });
    sT.path('M9 -26L12 -13L10 0L16 0L17 -13L17 -26Z', furD, { sw: 2.2 });
    sT.path('M-27 -31Q-29 -42 -17 -44Q-12 -56 -6 -44Q4 -44 12 -43Q24 -42 26 -32Q24 -23 12 -23L-14 -23Q-26 -23 -27 -31Z', fur, { sw: 2.6 });
    sT.path('M-25 -32Q-26 -41 -17 -43Q-12 -52 -9 -45Q-16 -42 -17 -33Z', furL, { stroke: null, nostroke: true });
    sT.path('M-16 -44Q-6 -57 4 -44L2 -33Q-6 -38 -16 -33Z', C.tent, { sw: 2 });
    sT.line('M-15 -38Q-6 -44 3 -38', C.cream, 1.6);
    sT.path('M-9 -33L-10 -26', null, { stroke: C.gold, sw: 1.6, cap: 'round' });
    sK.path('M16 -40Q26 -46 29 -58Q31 -68 35 -73L42 -73Q42 -66 39 -58Q36 -44 26 -32Z', fur, { sw: 2.4 });
    head(35, -75, 1);
    sS.path('M-27 -34Q-35 -34 -35 -25Q-32 -30 -27 -29Z', furD, { sw: 2 });
  }
  return { statik: sT.toString(), kopf: sK.toString(), schwanz: sS.toString() };
}

// ---------- Zelte ----------
export function grosszelt(s, cx, base, w, h) {
  const l = cx - w / 2, r = cx + w / 2, ap = [cx, base - h];
  shadowPoly(s, [[l + 6, base], [r, base - 2], [r + 56, base - 30], [cx + 28, base - h * 0.8]], 0.2);
  s.path(`M${l} ${base}Q${l + 3} ${base - h * 0.55} ${cx - 5} ${base - h + 4}Q${cx} ${base - h - 2} ${cx + 5} ${base - h + 4}Q${r - 3} ${base - h * 0.55} ${r} ${base}Q${cx} ${base + 7} ${l} ${base}Z`, C.cream, { sw: 3 });
  // Streifen
  const nS = 6;
  for (let i = 0; i < nS; i += 2) {
    const x0 = l + (w * i) / nS, x1 = l + (w * (i + 1)) / nS;
    const bx0 = cx + (x0 - cx) * 0.96, bx1 = cx + (x1 - cx) * 0.96;
    s.path(`M${cx - 2 + (x0 - cx) * 0.06} ${base - h + 3}Q${(x0 + cx) / 2 - 1} ${base - h * 0.5} ${f1(x0)} ${base + 1}Q${(x0 + x1) / 2} ${base + 6} ${f1(x1)} ${base + 1}Q${(x1 + cx) / 2 + 1} ${base - h * 0.5} ${cx + 2 + (x1 - cx) * 0.06} ${base - h + 3}Z`, C.tent, { stroke: null, nostroke: true });
    void bx0; void bx1;
  }
  s.path(`M${l} ${base}Q${l + 3} ${base - h * 0.55} ${cx - 5} ${base - h + 4}Q${cx} ${base - h - 2} ${cx + 5} ${base - h + 4}Q${r - 3} ${base - h * 0.55} ${r} ${base}Q${cx} ${base + 7} ${l} ${base}Z`, null, { stroke: INK, sw: 3 });
  // Schattenseite rechts
  s.path(`M${cx + 4} ${base - h + 4}Q${r - 3} ${base - h * 0.55} ${r} ${base}Q${cx + w * 0.22} ${base + 5} ${cx + w * 0.12} ${base + 3}Q${cx + w * 0.2} ${base - h * 0.5} ${cx + 4} ${base - h + 4}Z`, C.dune, { stroke: null, nostroke: true, op: 0.25 });
  // Tür
  s.path(`M${cx - 9} ${base + 3}Q${cx - 10} ${base - 14} ${cx} ${base - 19}Q${cx + 10} ${base - 14} ${cx + 9} ${base + 3}Z`, '#4a2a2c', { sw: 2.4 });
  s.path(`M${cx - 9} ${base + 3}Q${cx - 14} ${base - 8} ${cx - 3} ${base - 17}Q${cx - 8} ${base - 8} ${cx - 4} ${base + 3}Z`, C.tentL, { sw: 2 });
  s.path(`M${cx - 4} ${base - h + 4}L${cx} ${base - h - 8}L${cx + 4} ${base - h + 4}`, null, { stroke: INK, sw: 2.6, cap: 'round' });
  s.circ(cx, base - h - 9, 2.4, C.gold, { stroke: INK, sw: 1.8 });
}
export function kleineszelt(s, cx, base, w, h, col = C.cream, col2 = C.gold) {
  shadowPoly(s, [[cx - w / 2 + 4, base], [cx + w / 2, base - 1], [cx + w / 2 + 34, base - 20], [cx + 14, base - h * 0.8]], 0.2);
  s.path(`M${cx - w / 2} ${base}L${cx - 3} ${base - h}L${cx + 3} ${base - h}L${cx + w / 2} ${base}Q${cx} ${base + 5} ${cx - w / 2} ${base}Z`, col, { sw: 2.8 });
  s.path(`M${cx - w * 0.2} ${base + 2}L${cx - 2} ${base - h + 1}L${cx + 3} ${base - h + 1}L${cx - w * 0.04} ${base + 3}Z`, col2, { stroke: null, nostroke: true });
  s.path(`M${cx + 6} ${base - h + 4}L${cx + w / 2} ${base}Q${cx + w * 0.3} ${base + 3} ${cx + 4} ${base + 3}Z`, C.dune, { stroke: null, nostroke: true, op: 0.25 });
  s.path(`M${cx - 6} ${base + 3}L${cx} ${base - h * 0.55}L${cx + 7} ${base + 3}Z`, '#4a2a2c', { sw: 2 });
}
export function ballen(s, x, y) {
  s.ell(x + 2, y + 2, 15, 4, C.dune, { op: 0.25 });
  s.path(`M${x - 13} ${y}Q${x - 14} ${y - 12} ${x - 4} ${y - 13}Q${x + 6} ${y - 14} ${x + 2} ${y}Q${x - 5} ${y + 3} ${x - 13} ${y}Z`, C.furL, { sw: 2.4 });
  s.path(`M${x - 2} ${y}Q${x - 3} ${y - 10} ${x + 6} ${y - 11}Q${x + 16} ${y - 10} ${x + 14} ${y - 1}Q${x + 6} ${y + 3} ${x - 2} ${y}Z`, C.tentL, { sw: 2.4 });
  s.line(`M${x - 8} ${y - 12}Q${x - 6} ${y - 6} ${x - 7} ${y}M${x + 8} ${y - 10}Q${x + 7} ${y - 5} ${x + 8} ${y}`, INK, 1.4, { op: 0.8 });
}
export function amphore(s, x, y, k = 1, tilt = 0) {
  s.ell(x + 3, y, 10 * k, 3 * k, C.dune, { op: 0.26 });
  s.path(`M${x - 4 * k} ${y - 28 * k}Q${x - 14 * k} ${y - 18 * k} ${x - 11 * k} ${y - 7 * k}Q${x - 8 * k} ${y} ${x} ${y}Q${x + 8 * k} ${y} ${x + 11 * k} ${y - 7 * k}Q${x + 14 * k} ${y - 18 * k} ${x + 4 * k} ${y - 28 * k}Z`, '#d98a56', { sw: 2.4 });
  s.path(`M${x - 4 * k} ${y - 28 * k}Q${x - 14 * k} ${y - 18 * k} ${x - 11 * k} ${y - 9 * k}Q${x - 8 * k} ${y - 20 * k} ${x - 2 * k} ${y - 27 * k}Z`, '#ecae78', { stroke: null, nostroke: true });
  s.path(`M${x - 6 * k} ${y - 30 * k}H${x + 6 * k}L${x + 4 * k} ${y - 27 * k}H${x - 4 * k}Z`, '#b86a3a', { sw: 2 });
  s.path(`M${x - 11 * k} ${y - 15 * k}Q${x - 18 * k} ${y - 20 * k} ${x - 9 * k} ${y - 25 * k}M${x + 11 * k} ${y - 15 * k}Q${x + 18 * k} ${y - 20 * k} ${x + 9 * k} ${y - 25 * k}`, null, { stroke: INK, sw: 2.2, cap: 'round' });
  s.line(`M${x - 10 * k} ${y - 14 * k}Q${x} ${y - 11 * k} ${x + 10 * k} ${y - 14 * k}`, C.cream, 1.6, { op: 0.9 });
}
// ---------- Kaktus, Fels, Knochen ----------
export function kaktus(s, x, y, k = 1, v = 0) {
  s.ell(x + 4, y, 13 * k, 3.4 * k, C.dune, { op: 0.26 });
  const g = '#6f9a4a', gl = '#9fc06a';
  s.path(`M${x - 5 * k} ${y}V${y - 34 * k}Q${x - 5 * k} ${y - 44 * k} ${x} ${y - 44 * k}Q${x + 5 * k} ${y - 44 * k} ${x + 5 * k} ${y - 34 * k}V${y}Q${x} ${y + 3 * k} ${x - 5 * k} ${y}Z`, g, { sw: 2.4 });
  s.path(`M${x - 5 * k} ${y - 2 * k}V${y - 34 * k}Q${x - 5 * k} ${y - 42 * k} ${x - 2 * k} ${y - 43 * k}V${y - 2 * k}Z`, gl, { stroke: null, nostroke: true });
  s.path(`M${x - 5 * k} ${y - 14 * k}Q${x - 14 * k} ${y - 14 * k} ${x - 14 * k} ${y - 24 * k}V${y - 30 * k}Q${x - 14 * k} ${y - 35 * k} ${x - 10 * k} ${y - 35 * k}Q${x - 8 * k} ${y - 24 * k} ${x - 5 * k} ${y - 22 * k}Z`, g, { sw: 2.2 });
  if (v === 0) s.path(`M${x + 5 * k} ${y - 20 * k}Q${x + 14 * k} ${y - 20 * k} ${x + 14 * k} ${y - 29 * k}V${y - 33 * k}Q${x + 14 * k} ${y - 38 * k} ${x + 10 * k} ${y - 38 * k}Q${x + 8 * k} ${y - 28 * k} ${x + 5 * k} ${y - 27 * k}Z`, g, { sw: 2.2 });
  s.circ(x, y - 44 * k, 2.2 * k, '#f27a9a', { stroke: INK, sw: 1.4 });
}
export function fels(s, x, y, k = 1) {
  s.ell(x + 5 * k, y, 17 * k, 4 * k, C.dune, { op: 0.26 });
  s.path(`M${x - 15 * k} ${y}Q${x - 17 * k} ${y - 12 * k} ${x - 8 * k} ${y - 19 * k}Q${x} ${y - 25 * k} ${x + 9 * k} ${y - 18 * k}Q${x + 17 * k} ${y - 10 * k} ${x + 15 * k} ${y}Q${x} ${y + 3 * k} ${x - 15 * k} ${y}Z`, C.stoneM, { sw: 2.6 });
  s.path(`M${x - 13 * k} ${y - 2 * k}Q${x - 15 * k} ${y - 12 * k} ${x - 7 * k} ${y - 18 * k}Q${x - 2 * k} ${y - 21 * k} ${x + 2 * k} ${y - 21 * k}Q${x - 6 * k} ${y - 14 * k} ${x - 6 * k} ${y - 2 * k}Z`, C.stoneL, { stroke: null, nostroke: true });
  s.path(`M${x + 7 * k} ${y - 18 * k}Q${x + 16 * k} ${y - 10 * k} ${x + 14 * k} ${y - 1 * k}Q${x + 6 * k} ${y + 1 * k} ${x + 4 * k} ${y - 4 * k}Q${x + 10 * k} ${y - 10 * k} ${x + 7 * k} ${y - 18 * k}Z`, C.stoneD, { stroke: null, nostroke: true });
}
export function rippen(s, x, y) { // Skelett eines Riesenkrebses: Panzerrest mit Rippen und einer Schere
  s.ell(x + 16, y + 6, 62, 10, C.dune, { op: 0.22 });
  s.path(`M${x - 40} ${y + 4}Q${x - 34} ${y - 24} ${x - 6} ${y - 30}Q${x + 30} ${y - 34} ${x + 48} ${y - 8}Q${x + 52} ${y + 2} ${x + 44} ${y + 8}Q${x} ${y + 14} ${x - 40} ${y + 4}Z`, C.cream, { sw: 3 });
  s.path(`M${x - 38} ${y + 2}Q${x - 32} ${y - 22} ${x - 8} ${y - 28}Q${x - 24} ${y - 18} ${x - 26} ${y + 4}Z`, '#fff6e0', { stroke: null, nostroke: true });
  for (let i = 0; i < 5; i++) { const xx = x - 28 + i * 16; s.path(`M${xx} ${y + 8}Q${xx + 6} ${y - 12} ${xx + 18} ${y - 26}`, null, { stroke: INK, sw: 6.4, cap: 'round' }); s.path(`M${xx} ${y + 8}Q${xx + 6} ${y - 12} ${xx + 18} ${y - 26}`, null, { stroke: C.cream, sw: 3.4, cap: 'round' }); }
  s.path(`M${x + 44} ${y - 4}Q${x + 64} ${y - 14} ${x + 74} ${y - 6}Q${x + 80} ${y - 1} ${x + 70} ${y + 2}Q${x + 62} ${y - 4} ${x + 52} ${y + 4}Z`, C.cream, { sw: 2.8 });
  s.path(`M${x + 70} ${y + 2}Q${x + 82} ${y + 8} ${x + 72} ${y + 12}Q${x + 64} ${y + 10} ${x + 58} ${y + 8}`, C.cream, { sw: 2.6 });
}
// ---------- Laterne (Ampel an Stange): Pfosten in der Szene, Lampe als Figur ----------
export function laternePfosten(s, cx, cy) {
  const fx = cx, fy = cy + 12;
  s.ell(fx + 6, fy + 1, 13, 3.6, C.dune, { op: 0.3 });
  s.path(`M${fx - 8} ${fy + 1}Q${fx - 9} ${fy - 6} ${fx - 3} ${fy - 6}H${fx + 3}Q${fx + 9} ${fy - 6} ${fx + 8} ${fy + 1}Q${fx} ${fy + 4} ${fx - 8} ${fy + 1}Z`, C.stoneM, { sw: 2.4 });
  s.path(`M${fx - 2.2} ${fy - 5}V${fy - 46}Q${fx - 2.2} ${fy - 48} ${fx} ${fy - 48}Q${fx + 2.2} ${fy - 48} ${fx + 2.2} ${fy - 46}V${fy - 5}Z`, C.wood, { sw: 2.4 });
  s.path(`M${fx} ${fy - 46}Q${fx + 4} ${fy - 54} ${fx + 12} ${fy - 53}`, null, { stroke: INK, sw: 5, cap: 'round' });
  s.path(`M${fx} ${fy - 46}Q${fx + 4} ${fy - 54} ${fx + 12} ${fy - 53}`, null, { stroke: C.woodD, sw: 2.4, cap: 'round' });
  s.path(`M${fx - 8} ${fy - 30}L${fx} ${fy - 24}L${fx + 8} ${fy - 30}`, null, { stroke: INK, sw: 4.4, cap: 'round' });
  s.path(`M${fx - 8} ${fy - 30}L${fx} ${fy - 24}L${fx + 8} ${fy - 30}`, null, { stroke: C.woodD, sw: 1.8, cap: 'round' });
}
export const LAMP = (cx, cy) => [cx + 12, cy + 12 - 53 + 9]; // Lampenmitte (Aufhängepunkt unten)
export function lampeSvg() { // Ursprung = Aufhängung oben
  const s = new S();
  s.line('M0 0V4', INK, 2.4);
  s.path('M-6 4H6L9 8V19Q0 24 -9 19V8Z', C.lamp, { sw: 2.6 });
  s.path('M-6 5H0V21Q-6 20 -8 18V9Z', '#fff9d2', { stroke: null, nostroke: true });
  s.path('M-7 3Q0 -3 7 3Z', C.woodD, { sw: 2.2 });
  s.path('M-2 17Q-4 13 0 9Q4 13 2 17Q0 19 -2 17Z', C.flameM, { stroke: null, nostroke: true });
  s.path('M-0.6 16Q-1.6 13.6 0 11.4Q1.6 13.6 0.6 16Z', C.flameC, { stroke: null, nostroke: true });
  return s.toString();
}
