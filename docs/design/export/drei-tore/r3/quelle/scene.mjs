import { S, C, INK, sm, poly, flat, ink, ln, hauch, taper, stern4, f1, rng, rr, blob, tc } from './lib.mjs';
import { CL, KEYS, band, distWeg } from './weg.mjs';
import { C as SC } from './sdr/lib.mjs';
import { haus, segel, stand, krugreihe, leine, herd, ofen } from './volk.mjs';
import { BACH_L, BACH_R } from './leben.mjs';
import { glyphs, zypresse, olive, zelt, amphore, reisender, stein, busch, tuft } from './sdr/objekte.mjs';
Object.assign(SC, { cyp: '#2f6e3a', cypD: '#1c4a2c', cypL: '#5ea444', olive: '#86a63e', oliveD: '#56792c', oliveL: '#bed264', meadowD: '#5a7c34' });
export const QUELLE = { x: 530, y: 450 };
export const SITZE = [156, 228, 300, 660, 744];
export const BAUTEN_LICHT = [[190, 106], [710, 106], [550, 72]];  // Feuerschalen
export function szene() {
  const s = new S(); const R = rng(51);
  const shadow = (x, y, rx, ry, op = .32) => s.ell(x + rx * .55, y + ry * .25, rx, ry, C.shade, { op });
  const wurf = (pts, op = .2) => flat(s, poly(pts), C.shade, op);
  // ---------- 1 Boden: graubeiger Fels, warmes Abendlicht von links unten ----------
  flat(s, 'M-340 -10H1240V670H-340Z', C.g);
  const weich = (x, y, rx, ry, col, op, seed, n = 4) => { const q = rng(seed); for (let i = 0; i < n; i++) flat(s, blob(x, y, rx * (1 - i * .17), ry * (1 - i * .17), 12, .09, q), col, op); };
  weich(-120, 620, 640, 470, C.warm, .3, 3, 6);
  weich(1100, 0, 820, 580, '#4a52a0', .25, 25, 6); weich(-340, 40, 420, 300, '#d9828a', .07, 26, 5); weich(470, 120, 600, 200, '#8a6e9c', .07, 27, 5);
  weich(120, 520, 330, 260, C.sun, .11, 4);
  weich(1000, 60, 560, 420, C.cool, .15, 5, 5);
  weich(1120, 300, 300, 260, C.cool, .13, 6);
  weich(620, 250, 300, 180, C.gLL, .2, 7);
  weich(330, 420, 280, 170, C.gL, .2, 8);
  weich(700, 560, 300, 130, C.gDD, .09, 9);
  // Felsschichten: grosse facettierte Platten mit Lichtkante
  const platte = (pts, col, op = .5) => { flat(s, poly(pts), col, op); ln(s, poly(pts.slice(0, Math.ceil(pts.length / 2) + 1), false), C.gLL, 2, .75); ln(s, poly(pts.slice(Math.floor(pts.length / 2)).concat([pts[0]]), false), C.gX, 1.6, .28); };
  platte([[60, 560], [120, 536], [196, 548], [230, 596], [150, 640], [66, 618]], C.gL);
  platte([[610, 580], [690, 556], [744, 570], [720, 622], [640, 632]], C.gD, .4);
  platte([[-190, 420], [-100, 392], [-30, 416], [-50, 486], [-150, 500]], C.gD, .45);
  platte([[900, 470], [990, 430], [1070, 452], [1040, 530], [930, 540]], C.gL, .4);
  platte([[360, 440], [420, 428], [446, 446], [420, 470], [366, 466]], C.gL, .55);
  platte([[700, 410], [770, 398], [800, 430], [762, 456], [712, 446]], C.gD, .4);
  // ---------- 2 Das Halbrund: die Sitzstufen laufen als flache Terrassen durchs ganze Bild (bebaubar) ----------
  const MITTE = [470, 500], KY = .76;
  const bogen = (r, a0 = 168, a1 = 372, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [MITTE[0] + Math.cos(a) * r, MITTE[1] + Math.sin(a) * r * KY]; });
  [560, 486, 412, 338, 264, 190].forEach((r, i) => {
    const p = bogen(r);
    flat(s, taper(p, 0, 46, .28), i % 2 ? '#fbe3ba' : '#b98272', .66);          // Sitzflaeche
    flat(s, taper(p.map(([x, y]) => [x, y + 1]), 0, 13, .28), C.gX, .31);      // Stirnschatten
    flat(s, taper(p, 6, 1, .28), C.gLL, .85); flat(s, taper(p.map(([x, y]) => [x, y - 2]), 1.4, 0, .3), C.hLL, .6); ln(s, poly(p.slice(3, -3).map(([x, y]) => [x, y + 2]), false), C.gX, 1.4, .22);
    const stufe = 9 + i * .4;
    for (let a = 184 + (i % 2) * 5; a < 358; a += stufe * 190 / r * 2.2) { const [x, y] = bogen(r, a, a, 1)[0]; if (distWeg(x, y + 6) > 26) ln(s, `M${f1(x)} ${f1(y + 4)}v${f1(11)}`, C.brown, 2.2, .46); }
  });
  // Gruen in Gruppen: ueberwachsene Stufen, Wiesenflecken, Hangwiesen im Rand
  const wiese = (x, y, rx, ry, seed, op = .92) => { const q = rng(seed); const pts = 16;
    flat(s, blob(x, y + 3, rx * 1.12, ry * 1.18, pts + 6, .34, rng(seed + 1)), C.grassD, .32 * op);
    flat(s, blob(x, y, rx, ry, pts + 6, .34, rng(seed + 1)), C.grass, op * .9);
    flat(s, blob(x - rx * .14, y - ry * .16, rx * .62, ry * .55, 14, .34, q), C.grassL, .65 * op);
    for (let i = 0; i < Math.round(rx / 7); i++) { const px = x + rr(q, -rx * .85, rx * .85), py = y + rr(q, -ry * .7, ry * .7); if (distWeg(px, py) > 24) tuft(s, px, py, q() < .6 ? C.grassD : '#cbd85c', rr(q, .6, .95)); } };
  wiese(330, 478, 112, 44, 101); wiese(440, 505, 74, 34, 103); wiese(622, 462, 46, 62, 105, .8);
  wiese(130, 560, 74, 62, 107); wiese(150, 400, 56, 74, 109); wiese(120, 290, 52, 34, 111, .85);
  wiese(762, 500, 74, 82, 113); wiese(790, 330, 48, 60, 115, .85); wiese(548, 330, 62, 30, 117, .75); wiese(330, 265, 66, 44, 119, .8);
  wiese(230, 640, 130, 24, 121); wiese(640, 642, 150, 24, 123); wiese(300, 352, 30, 18, 125, .7); wiese(720, 130, 40, 20, 127, .6);
  wiese(-30, 500, 100, 190, 131); wiese(930, 560, 90, 130, 133); wiese(945, 320, 74, 74, 135); wiese(-30, 330, 80, 46, 137);
  wiese(-230, 340, 150, 90, 139); wiese(-220, 600, 140, 80, 141); wiese(1120, 340, 150, 90, 143); wiese(1130, 610, 140, 80, 145);
  // die Sitzstufen laufen durch das Gruen hindurch (ueberwachsenes Halbrund, kein Aufkleber)
  [560, 486, 412, 338, 264, 190].forEach((r) => { const p = bogen(r); flat(s, taper(p.map(([x, y]) => [x, y + 1]), 0, 7, .28), C.grassD, .5); flat(s, taper(p, 4, 1, .28), C.gLL, .62); });
  // Orchestra-Ring um die Quelle
  s.ell(QUELLE.x, QUELLE.y + 4, 104, 80, C.gLL, { op: .55 }); s.ell(QUELLE.x, QUELLE.y + 4, 82, 63, C.cr, { op: .5 });
  // Mosaikreste (Faden des Akts)
  const mosaik = (x0, y0, nx, ny, seed) => { const q = rng(seed); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { if (q() < .3 || ((i === 0 || i === nx - 1) && q() < .4)) continue; const x = x0 + i * 10 + j * 1.6, y = y0 + j * 9 + i * .8; flat(s, poly([[x, y], [x + 8, y + .8], [x + 9, y + 7.6], [x + 1, y + 6.8]]), [C.cr, C.cr, C.crD, C.qD, C.gold, C.crS][Math.floor(q() * 6)], .6); } };
  mosaik(384, 262, 6, 4, 3); mosaik(600, 408, 5, 4, 5); mosaik(132, 396, 4, 3, 8); mosaik(712, 560, 6, 3, 12); mosaik(-90, 540, 5, 4, 14); mosaik(906, 318, 4, 5, 17);
  // Risse im Fels
  for (const d of [[[104, 352], [122, 366], [118, 384], [136, 396]], [[770, 300], [790, 320], [812, 318], [820, 338]], [[370, 590], [392, 600], [398, 622]], [[-60, 300], [-42, 322], [-52, 346]], [[956, 570], [980, 582], [1004, 574]]]) ln(s, poly(d, false), C.gX, 1.8, .5);
  // ---------- 3 Abendhimmel hinter den Gipfeln, ferner Kamm ----------
  const himmel = (yk, col, op = 1) => flat(s, `M-340 -10H1240V${yk}H-340Z`, col, op);
  himmel(20, C.sky4); himmel(11, C.sky3); himmel(3, C.sky2); himmel(-3, C.sky1);
  for (const [x, y, w, col] of [[-250, 2, 70, '#ffd08a'], [-40, 7, 96, '#ff9a8a'], [290, 0, 70, '#ffc4a0'], [520, 8, 80, '#ffd08a'], [760, 1, 90, '#ff9a8a'], [1100, 6, 80, '#ffc4a0']]) flat(s, `M${x - w / 2} ${y + 4}q${w * .1} -9 ${w * .3} -5q${w * .16} -10 ${w * .34} -2q${w * .26} -4 ${w * .36} 7Z`, col, .9);
  // Meer (wie auf der Weltkarte): tuerkis, mit Inseln und Sonnenglitzer
  flat(s, 'M-340 17H1240V64H-340Z', C.sea); flat(s, 'M-340 17H1240V22H-340Z', '#ffd9a0', .75); flat(s, 'M-340 30H1240V64H-340Z', C.seaL, .55);
  for (const [x, y, w] of [[-270, 18, 70], [6, 18, 36], [430, 17, 30], [846, 18, 64], [1150, 18, 80]]) ink(s, `M${x - w / 2} ${y + 2}q${w * .2} -12 ${w * .45} -10q${w * .2} -4 ${w * .55} 10Z`, '#6a5a96', 1.8);
  for (let i = 0; i < 90; i++) { const x = rr(R, -340, 1240), y = rr(R, 22, 42); ln(s, `M${f1(x)} ${f1(y)}h${f1(rr(R, 5, 16))}`, R() < .6 ? '#bff0e4' : '#fff0c8', 1.5, .8); }
  for (const [x, y, r] of [[-300, -2, 2.4], [70, -3, 2], [396, 2, 1.8], [642, -2, 2], [1012, -3, 2.2]]) flat(s, stern4(x, y, r * 1.6), C.hLL, .9);
  // Galerie des Quellenvolks: Mauer, Masten, Sonnensegel, dahinter das Meer
  const galerie = (x0, x1) => { ink(s, `M${x0} 44H${x1}V64H${x0}Z`, C.crD, 2.4); flat(s, `M${x0 + 2} 46H${x1 - 2}V50H${x0 + 2}Z`, C.cr); for (let x = x0 + 12; x < x1; x += 26) ln(s, `M${x} 51V63`, C.brown, 1.6, .8); ink(s, `M${x0 - 3} 40H${x1 + 3}V45H${x0 - 3}Z`, C.terra, 1.8); };
  galerie(-340, -96); galerie(84, 398); galerie(542, 818); galerie(996, 1240);
  for (const [x, y] of [[140, 8], [246, 6], [318, 10], [588, 10], [682, 6], [762, 8]]) { ln(s, `M${x} ${y - 2}V44`, INK, 3.6); ln(s, `M${x} ${y - 2}V44`, C.wood, 1.6); s.circ(x, y - 3, 2.4, C.gold, { stroke: INK, sw: 1.4 }); }
  for (const [x0, x1, c] of [[186, 242, C.wine], [330, 386, C.terra], [556, 622, C.terra], [690, 744, C.wine]]) { ln(s, `M${x0 + 3} 24V44M${x1 - 3} 24V44`, C.woodD, 2); segel(s, x0, x1, 16, 8, c); }
  // ---------- 4 Raenge im Rand (volle Stufen, ausserhalb des Feldes) ----------
  const rang = (xa, ya, xb, yb, bauch, h) => { // eine Sitzstufe: leicht gebogen, mit Stirnseite
    const top = [[xa, ya], [(xa + xb) / 2, (ya + yb) / 2 + bauch], [xb, yb]];
    const vorn = top.map(([x, y]) => [x, y + h]).reverse();
    ink(s, sm(top, false) + 'L' + vorn[0].join(' ') + sm(vorn, false).replace(/^M[^C]+/, '') + 'Z', C.crD, 2.4);
    flat(s, taper(top.map(([x, y]) => [x, y + 3]), 3, 5, .25), C.cr); flat(s, taper(top.map(([x, y]) => [x, y + 2]), 1.5, 1.5, .3), C.crL);
    for (let t = .14; t < .95; t += .19) { const x = xa + (xb - xa) * t, y = ya + (yb - ya) * t + bauch * 4 * t * (1 - t); ln(s, `M${f1(x)} ${f1(y + 8)}v${f1(h - 11)}`, C.brown, 1.8, .7); }
  };
  // obere Zuschauer-Stufe (zwischen den Koepfen)
  rang(96, 70, 392, 58, 7, 24); rang(548, 58, 806, 70, 7, 24);
  // Seitenraenge: Viertelbogen nach unten, drei Stufen je Seite
  for (const seite of [1, -1]) {
    const X = (x) => (seite > 0 ? x : 900 - x);
    for (let k = 3; k >= 0; k--) {
      const dx = -88 - k * 52, pts = [[X(dx + 8), 270 - k * 8], [X(dx - 12), 352 + k * 6], [X(dx + 4), 432 + k * 16], [X(dx + 40), 500 + k * 24]];
      const vorn = pts.map(([x, y]) => [x - seite * 30, y + 8]);
      ink(s, sm(pts, false) + 'L' + vorn[3].map(f1).join(' ') + sm([...vorn].reverse(), false).replace(/^M[^C]+/, '') + 'Z', k % 2 ? C.crS : C.crD, 2.4);
      flat(s, taper(pts.map(([x, y]) => [x - seite * 7, y + 2]), 5, 5, .2), k % 2 ? C.crD : C.h); flat(s, taper(pts.map(([x, y]) => [x - seite * 3, y]), 1.2, 1.2, .3), C.cr);
      for (const i of [3, 7, 12, 16, 21, 25]) { const t = i / 10, a = Math.min(2, Math.floor(t)), u = t - a, p = pts[a], q = pts[a + 1]; const x = p[0] + (q[0] - p[0]) * u - seite * 17, y = p[1] + (q[1] - p[1]) * u; ln(s, `M${f1(x)} ${f1(y + 2)}l${seite * -24} 4`, C.brown, 1.8, .7); }
    }
  }
  // Lichtinseln: Glut aus den Maeulern, Feuerschalen, Tuerkis aus der Quelle
  hauch(s, 100, 160, 100, 62, C.warm, .5, 6); hauch(s, 800, 160, 100, 62, C.warm, .5, 6); hauch(s, 470, 124, 76, 40, C.warm, .45, 6);
  for (const [x, y] of BAUTEN_LICHT) hauch(s, x, y, 56, 34, C.sun, .5, 6);
  hauch(s, QUELLE.x, QUELLE.y + 8, 156, 110, C.q, .3, 7);
  for (const [x, y, rx, ry] of [[-120, 290, 170, 30], [-20, 300, 100, 20], [1020, 290, 170, 30], [930, 302, 100, 20], [380, 96, 70, 14], [590, 92, 80, 14], [-210, 520, 150, 30], [1080, 540, 180, 34], [460, 650, 230, 22]]) hauch(s, x, y, rx, ry, '#f4e4ea', .5, 6);
  // ---------- 5 Weg: eingetretene Erde, drei Arme ----------
  for (const [halb, col, rau, seed, op] of [[24, C.shade, 3, 4, .18], [21.6, C.p0, 2.4, 11, 1], [18.6, C.p1, 2.2, 11, 1], [15, C.p2, 2.4, 29, 1], [9.6, C.p3, 2.8, 7, 1]]) for (const k of KEYS) flat(s, band(CL[k], halb, rau, seed), col, op);
  for (const k of KEYS) CL[k].forEach((p, i) => { if (i % 3) return; const q = rng(Math.round(p[0] * 7 + p[1] * 13)); if (q() < .6) s.ell(p[0] + rr(q, -13, 13), p[1] + rr(q, -13, 13), rr(q, 1.4, 3), rr(q, 1, 1.9), q() < .5 ? C.p4 : C.p1, {}); });
  for (const k of KEYS) CL[k].forEach((p, i) => { if (i % 9 !== 4) return; const q = rng(Math.round(p[0] * 3 + p[1] * 17)); const nx = q() < .5 ? -1 : 1, a = CL[k][Math.max(0, i - 1)], b = CL[k][Math.min(CL[k].length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const x = p[0] - (b[1] - a[1]) / l * nx * rr(q, 22, 26), y = p[1] + (b[0] - a[0]) / l * nx * rr(q, 22, 26); if (distWeg(x, y) > 20 && x > 110 && x < 800 && y > 120) stein(s, x, y, rr(q, .34, .55)); });
  // Bach mit Teich links, Rinne und Becken rechts (nur im Rand)
  const bach = (pts, w) => { const d = sm(pts, false); ln(s, d, INK, w + 9); ln(s, d, C.crD, w + 6); ln(s, d, C.watD, w); ln(s, d, C.wat, w * .7); ln(s, d, C.watL, w * .18, .8); };
  const becken = (x, y, rx, ry) => { s.ell(x, y + 3, rx + 7, ry + 6, C.shade, { op: .3 }); s.ell(x, y, rx + 5, ry + 4, C.crD, { stroke: INK, sw: 2.6 }); s.ell(x, y + 1, rx, ry, C.watD, { stroke: INK, sw: 2 }); s.ell(x, y + 2.5, rx - 4, ry - 3, C.wat, {}); s.ell(x - rx * .25, y, rx * .4, ry * .35, C.watL, { op: .8 }); };
  bach(BACH_L, 15); bach(BACH_R, 11); becken(-16, 612, 38, 20); becken(882, 502, 26, 15);
  for (const [x, y] of [[-34, 606], [2, 618], [890, 508]]) { s.ell(x, y, 7, 4, C.leafL, { stroke: INK, sw: 1.4 }); s.circ(x + 1, y - 2, 2.6, C.pink, { stroke: INK, sw: 1 }); }
  for (const [x, y] of [[0, 470], [-10, 396]]) { ink(s, `M${x - 26} ${y - 5}Q${x} ${y - 19} ${x + 30} ${y - 5}V${y + 5}Q${x} ${y - 8} ${x - 26} ${y + 5}Z`, C.cr, 2.4); ln(s, `M${x - 12} ${y - 10}v8M${x + 2} ${y - 12}v8M${x + 16} ${y - 10}v8`, C.brown, 1.4); }
  // ---------- 6 Die fuenf Zuschauer (wie auf der Weltkarte) ----------
  const zuschauer = (x, y, k = 1) => {
    const q = (a, b) => [x + a * k, y + b * k], g = (a) => poly(a.map(([a0, b0]) => q(a0, b0)));
    wurf([q(16, 2), q(46, 8), q(44, 15), q(-6, 7)], .24);
    ink(s, g([[-23, -38], [23, -40], [25, 2], [-25, 2]]), C.crD, 2.8);
    flat(s, g([[-22, -36], [-14, -36], [-16, 0], [-23, 0]]), C.cr);
    ink(s, sm([q(-7, -52), q(6, -53), q(11, -34), q(17, -4), q(0, -1), q(-17, -4), q(-11, -30)]), C.cr, 2.8);
    flat(s, g([[3, -48], [10, -32], [15, -6], [5, -4]]), C.crD);
    ln(s, `M${f1(x - 11 * k)} ${f1(y - 27 * k)}L${f1(x + 10 * k)} ${f1(y - 17 * k)}`, C.crS, 3);
    s.ell(x, y - 61 * k, 10.5 * k, 12 * k, C.crL, { stroke: INK, sw: 2.8 });
    s.ell(x + 3 * k, y - 59 * k, 5.5 * k, 8 * k, C.cr, { op: .9 });
    ink(s, g([[-28, 0], [28, -1], [29, 8], [-29, 8]]), C.crD, 2.4);
  };
  SITZE.forEach((x, i) => zuschauer(x, [84, 78, 74, 76, 84][i], .92));
  // Sternbild ueber den Zuschauern
  const sterne = [[156, 10], [194, 32], [228, 4], [268, 30], [300, 2], [640, 4], [662, 2], [704, 32], [744, 8]];
  ln(s, poly(sterne.slice(0, 5), false), C.goldL, 1.5, .75); ln(s, poly(sterne.slice(5), false), C.goldL, 1.5, .75);
  sterne.forEach(([x, y], i) => { flat(s, stern4(x, y + 3, i % 3 ? 6.5 : 9), C.goldL); flat(s, stern4(x, y + 3, i % 3 ? 3 : 4), C.hLL); });
  // ---------- 7 Bauten auf den gesperrten Kacheln ----------
  const sockel = (x, y, rx, ry, h = 9) => { shadow(x, y + h, rx + 6, ry * .9, .24); ink(s, `M${x - rx} ${y}V${y + h}C${x - rx} ${y + h + ry * 1.3} ${x + rx} ${y + h + ry * 1.3} ${x + rx} ${y + h}V${y}Z`, C.crS, 2.6); s.ell(x, y, rx, ry, C.crD, { stroke: INK, sw: 2.6 }); s.ell(x - 3, y - 1.5, rx - 7, ry - 4, C.cr, {}); };
  const flamme = (x, y, k = 1) => { for (const [w, h, col] of [[11, 26, C.ember], [7, 18, C.emberL], [3.5, 10, C.emberC]]) flat(s, `M${x} ${y - h * k}Q${x + w * .2 * k} ${y - h * .6 * k} ${x + w * k} ${y - 6 * k}Q${x + w * .8 * k} ${y + 2} ${x} ${y + 2}Q${x - w * .8 * k} ${y + 2} ${x - w * k} ${y - 6 * k}Q${x - w * .6 * k} ${y - h * .4 * k} ${x} ${y - h * k}Z`, col); };
  const schale = (x, y, k = 1) => { shadow(x, y, 16 * k, 5); ln(s, `M${x} ${y - 20 * k}L${x - 12 * k} ${y}M${x} ${y - 20 * k}L${x + 12 * k} ${y}M${x} ${y - 20 * k}V${y - 2}`, INK, 6); ln(s, `M${x} ${y - 20 * k}L${x - 12 * k} ${y}M${x} ${y - 20 * k}L${x + 12 * k} ${y}M${x} ${y - 20 * k}V${y - 2}`, C.goldD, 2.6); ink(s, `M${x - 15 * k} ${y - 24 * k}Q${x} ${y - 10 * k} ${x + 15 * k} ${y - 24 * k}Z`, C.gold, 2.4); ink(s, `M${x - 16 * k} ${y - 26 * k}H${x + 16 * k}V${y - 22 * k}H${x - 16 * k}Z`, C.goldL, 2); flamme(x, y - 26 * k, .85 * k); };
  const stele = (x, base, w, h, seed, neig = 0) => { const q = rng(seed); wurf([[x + w / 2 - 4, base], [x + w / 2 + h * .5, base + h * .12], [x + w / 2 + h * .48, base + h * .2], [x - w / 2 + 8, base + 5]]);
    ink(s, poly([[x - w / 2, base], [x - w / 2 + 2 + neig, base - h + 9], [x - 3 + neig, base - h], [x + w / 2 - 3 + neig, base - h + 6], [x + w / 2, base]]), C.crS, 2.8);
    flat(s, poly([[x - w / 2 + 2, base - 1], [x - w / 2 + 4 + neig, base - h + 10], [x - 3 + neig, base - h + 2], [x + w / 2 - 9 + neig, base - h + 8], [x + w / 2 - 9, base - 1]]), C.crD);
    const n = Math.max(2, Math.floor((h - 16) / 13)); for (let i = 0; i < n; i++) glyphs(s, [[x - w * .17 + neig * (1 - i / n), base - h + 16 + i * 13], [x + w * .14 + neig * (1 - i / n), base - h + 17 + i * 13]].slice(0, q() < .25 ? 1 : 2), .85, i % 3 ? '#7a3c34' : C.ink, .8);
    ln(s, `M${x + w / 2 - 8} ${base - h * .5}l-6 7l3 6`, C.line, 1.5);
    stein(s, x - w / 2 - 2, base + 3, .42); tuft(s, x + w / 2 + 3, base + 2, '#8a8a5a', .7); };
  const truemmer = (x, y, k, seed) => { const q = rng(seed); shadow(x, y + 2, 12 * k, 4 * k, .22); ink(s, poly([[x - 11 * k, y], [x - 8 * k, y - 10 * k - q() * 4], [x + 3 * k, y - 12 * k], [x + 11 * k, y - 5 * k], [x + 9 * k, y + 1]]), C.crD, 2.2); flat(s, poly([[x - 9 * k, y - 2], [x - 7 * k, y - 9 * k], [x + 2 * k, y - 10 * k], [x - 1, y - 4 * k]]), C.cr); };
  const trommel = (x, y, rx, ry, len, ang) => { // liegende Saeulentrommel
    const ca = Math.cos(ang), sa = Math.sin(ang), P = (a, b) => [x + a * ca - b * sa, y + a * sa + b * ca];
    wurf([P(-len / 2, ry), P(len / 2 + 14, ry), P(len / 2 + 12, ry + 9), P(-len / 2 + 8, ry + 8)], .24);
    const body = [P(-len / 2, -ry), P(len / 2, -ry), P(len / 2 + rx, 0), P(len / 2, ry), P(-len / 2, ry), P(-len / 2 - rx, 0)];
    ink(s, sm(body.flatMap((p, i) => { const q = body[(i + 1) % 6]; return [p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]]; })), C.crD, 2.8);
    flat(s, poly([P(-len / 2, -ry + 2), P(len / 2, -ry + 2), P(len / 2, -ry * .25), P(-len / 2, -ry * .25)]), C.cr);
    for (const b of [-ry * .5, ry * .1, ry * .6]) ln(s, poly([P(-len / 2 + 3, b), P(len / 2 - 3, b)], false), C.crS, 2, .9);
    s.path(sm(Array.from({ length: 10 }, (_, i) => P(-len / 2 + Math.cos(i * .628) * rx, Math.sin(i * .628) * ry * .96))), C.cr, { stroke: INK, sw: 2.4 });
    const [ix, iy] = P(-len / 2, 0); s.ell(ix, iy, rx * .45, ry * .45, C.crD, { stroke: C.line, sw: 1.6 }); s.ell(ix, iy, rx * .14, ry * .14, C.line, {});
  };
  const saeule = (x, base, h, w, seed) => { shadow(x, base, w * .8, 5); wurf([[x + 4, base], [x + h * .55, base + h * .13], [x + h * .53, base + h * .2], [x - 2, base + 4]], .18);
    ink(s, `M${x - w / 2 - 5} ${base - 7}H${x + w / 2 + 5}V${base}H${x - w / 2 - 5}Z`, C.crD, 2.4);
    ink(s, poly([[x - w / 2, base - 7], [x - w / 2 + 1, base - h + 6], [x - w / 4, base - h - 2], [x, base - h + 7], [x + w / 4, base - h + 1], [x + w / 2 - 1, base - h + 9], [x + w / 2, base - 7]]), C.cr, 2.8);
    flat(s, poly([[x + w * .12, base - 8], [x + w * .14, base - h + 10], [x + w / 2 - 2, base - h + 12], [x + w / 2 - 1, base - 8]]), C.crD);
    for (const d of [-w * .24, w * .02]) ln(s, `M${x + d} ${base - 10}V${base - h + 12}`, C.crS, 1.8);
    ln(s, `M${x - w / 2 + 3} ${base - h * .45}l6 4l-2 6`, C.line, 1.4); };
  // Feuerschalen an den Toren
  schale(190, 124, .95); schale(710, 124, .95);
  // Stele am oberen Tor (Kacheln 6,1..2)
  stele(309, 164, 30, 66, 4, 2); truemmer(318, 100, .7, 2);
  // Runenstele am rechten Tor (15,2..3)
  stele(668, 204, 32, 74, 9, -3); amphore(s, 681, 140, .62);
  // Honigkuchen-Opfer am linken Tor (2,3..4): Opfertisch, ein Pilger legt den Kuchen hin
  { shadow(150, 238, 22, 7); ink(s, 'M134 218H168V222L162 224V240H156V226H146V240H140V224L134 222Z', C.crD, 2.4); ink(s, 'M132 212H170V219H132Z', C.cr, 2.4);
    s.ell(146, 210, 9, 5, '#cf8a3a', { stroke: INK, sw: 2 }); ln(s, 'M141 209l10 1M146 206v7', '#8a5220', 1.4); s.ell(161, 210, 5, 3.4, '#a0483a', { stroke: INK, sw: 1.6 });
    amphore(s, 160, 190, .7); truemmer(140, 186, .6, 8); }
  // Zypresse am rechten Tor (17,3..4)
  zypresse(s, 750, 244, 1.02); truemmer(734, 246, .55, 3);
  // Dreifuss der Seherin (8..9,2..3): das groesste Ding im Feld
  { const x = 410, y = 188; sockel(x, y, 36, 15, 8);
    const beine = `M${x - 26} ${y - 2}L${x - 15} ${y - 36}M${x + 26} ${y - 2}L${x + 15} ${y - 36}M${x} ${y + 6}V${y - 34}`;
    ln(s, beine, INK, 10); ln(s, beine, C.goldD, 5); ln(s, `M${x - 25} ${y - 5}L${x - 15} ${y - 35}M${x - 2} ${y + 2}V${y - 32}`, C.gold, 2);
    ln(s, `M${x - 19} ${y - 18}Q${x} ${y - 9} ${x + 19} ${y - 18}`, INK, 6); ln(s, `M${x - 19} ${y - 18}Q${x} ${y - 9} ${x + 19} ${y - 18}`, C.gold, 2.6);
    ink(s, `M${x - 30} ${y - 46}C${x - 26} ${y - 22} ${x + 26} ${y - 22} ${x + 30} ${y - 46}Z`, C.gold, 3);
    flat(s, `M${x + 6} ${y - 44}C${x + 22} ${y - 40} ${x + 22} ${y - 30} ${x + 10} ${y - 27}C${x + 16} ${y - 34} ${x + 14} ${y - 40} ${x + 6} ${y - 44}Z`, C.goldD);
    s.ell(x, y - 47, 31, 9, C.goldL, { stroke: INK, sw: 2.8 }); s.ell(x, y - 47, 24, 6, C.qD, {}); s.ell(x - 3, y - 48, 16, 4, C.q, {}); s.ell(x - 6, y - 49, 7, 2, C.qLL, {});
    for (const d of [-30, 30]) { s.ell(x + d, y - 53, 4.5, 8, 'none', { stroke: INK, sw: 4.5 }); s.ell(x + d, y - 53, 4.5, 8, 'none', { stroke: C.gold, sw: 2 }); }
    glyphs(s, [[x - 16, y - 36], [x - 4, y - 33], [x + 8, y - 34]], .8, '#8a4a3a', .9);
    truemmer(x - 30, y + 18, .5, 5); }
  // Schrifttafeln (4..5,2..3): drei Tafeln, die alle lesen wollten
  { shadow(250, 196, 40, 9, .2); stele(227, 188, 27, 52, 14, -3); stele(270, 178, 29, 62, 15, 2); stele(252, 208, 26, 40, 16, 3); truemmer(285, 204, .7, 7); amphore(s, 217, 208, .62); }
  // Alter Olivenbaum (5..6,4..5) mit Trockenmauer
  { for (const [x, y, k] of [[262, 282, .7], [278, 287, .8], [320, 286, .75], [333, 277, .62]]) stein(s, x, y, k); olive(s, 298, 278, .86); }
  // Gestuerzte Saeule (5..6,7): zwei Trommeln und das Kapitell
  { trommel(272, 350, 8, 14, 30, .06); trommel(313, 352, 8, 13.5, 26, -.14); truemmer(337, 362, .7, 11); tuft(s, 292, 366, '#8a8a5a', .8); }
  // Saeulenstumpf (9,7)
  { saeule(430, 362, 34, 22, 3); truemmer(446, 364, .5, 13); }
  // Runenstein in der Schleife (9,5)
  stele(430, 284, 26, 40, 21, 1);
  // Schatzhaus der Pilger (12..13,3..4)
  { const x0 = 534, x1 = 604, base = 244;
    wurf([[x1, base - 40], [x1 + 30, base - 8], [x1 + 30, base + 8], [x0 + 16, base + 8], [x0, base]], .22);
    ink(s, `M${x0 - 6} ${base - 8}H${x1 + 6}V${base}H${x0 - 6}Z`, C.crS, 2.4); ink(s, `M${x0 - 2} ${base - 15}H${x1 + 2}V${base - 8}H${x0 - 2}Z`, C.crD, 2.4);
    ink(s, `M${x0 + 4} ${base - 56}H${x1 - 4}V${base - 15}H${x0 + 4}Z`, C.crD, 2.6); flat(s, `M${x0 + 8} ${base - 52}H${x1 - 26}V${base - 17}H${x0 + 8}Z`, C.cr);
    ink(s, `M${x0 + 22} ${base - 15}V${base - 38}Q${x0 + 35} ${base - 52} ${x0 + 48} ${base - 38}V${base - 15}Z`, C.qX, 2.4); hauch(s, x0 + 35, base - 26, 10, 12, C.q, .8); flat(s, stern4(x0 + 35, base - 28, 6), C.qLL);
    for (const cx of [x0 + 11, x1 - 11]) { ink(s, `M${cx - 5} ${base - 15}V${base - 56}H${cx + 5}V${base - 15}Z`, C.cr, 2.4); ln(s, `M${cx + 1} ${base - 20}V${base - 50}`, C.crS, 1.8); ink(s, `M${cx - 8} ${base - 61}H${cx + 8}V${base - 55}H${cx - 8}Z`, C.crL, 2); }
    ink(s, `M${x0 - 4} ${base - 61}H${x1 + 4}V${base - 56}H${x0 - 4}Z`, C.crD, 2.4);
    ink(s, `M${x0 - 6} ${base - 61}L${x0 + 35} ${base - 86}L${x0 + 50} ${base - 77}L${x0 + 54} ${base - 81}L${x1 + 6} ${base - 61}Z`, C.terra, 2.8);
    flat(s, `M${x0 + 6} ${base - 63}L${x0 + 35} ${base - 80}L${x1 - 8} ${base - 63}Z`, C.terraL); s.circ(x0 + 35, base - 69, 5.5, C.gold, { stroke: INK, sw: 2 }); ln(s, `M${x0 + 33} ${base - 67}q-2 -5 3 -5q4 1 2 4q-2 2 -3 0`, C.cr, 1.4);
    amphore(s, x0 - 2, base + 4, .55); truemmer(x1 + 2, base + 4, .6, 15); }
  segel(s, 524, 549, 222, 8, C.wine); segel(s, 590, 615, 222, 8, C.wine);
  // Gebrochene Saeule (11,5)
  saeule(510, 284, 36, 20, 7); truemmer(496, 286, .45, 19);
  // Opferaltar (14..15,5)
  { shadow(650, 282, 34, 8); ink(s, 'M618 262H682V282H618Z', C.crD, 2.8); flat(s, 'M622 265H650V280H622Z', C.cr); ink(s, 'M613 254H687V263H613Z', C.cr, 2.8); ink(s, 'M614 281H686V288H614Z', C.crS, 2.4);
    ink(s, 'M636 262H664V277Q650 271 636 277Z', C.wine, 2); ln(s, 'M638 272q12 -5 24 0', C.saff, 2);
    s.ell(634, 252, 10, 4, C.goldD, { stroke: INK, sw: 2 }); flamme(634, 251, .6); s.ell(662, 251, 8, 4, '#cf8a3a', { stroke: INK, sw: 2 }); amphore(s, 678, 254, .5); }
  // Opfergaben an der Kreuzung (11..12,7)
  { shadow(532, 362, 40, 9, .22); amphore(s, 505, 362, 1.0); amphore(s, 524, 366, .74);
    ink(s, 'M536 352Q552 368 568 352Z', C.goldD, 2.4); s.ell(552, 352, 17, 5, C.gold, { stroke: INK, sw: 2.2 }); for (const [x, y, c] of [[545, 350, '#a0483a'], [553, 348, '#7f9a3a'], [560, 351, '#c9733a']]) s.circ(x, y, 4, c, { stroke: INK, sw: 1.5 });
    truemmer(565, 368, .45, 23); }
  // Haus der Toepfer (5..6,10..11): Flachdach, Sonnensegel, Ofen, Kruege, Leine
  { haus(s, 278, 512, 54, 44); leine(s, 305, 334, 482); ofen(s, 317, 511); krugreihe(s, 276, 529, 2); herd(s, 306, 529); }
  // Zypressenpaar an der Quelle (14,10..11)
  { zypresse(s, 624, 500, .9); zypresse(s, 638, 524, .72); stein(s, 614, 524, .6); tuft(s, 646, 526, '#8a8a5a', .7); }
  // ---------- 8 Die Quelle (Ziel), wie auf der Weltkarte: Cremerand, dunkles Petrol, Tuerkis, heller Kern ----------
  { const { x, y } = QUELLE;
    hauch(s, x, y, 86, 66, C.q, .34, 6);
    shadow(x - 14, y + 12, 52, 36, .24);
    ink(s, `M${x - 48} ${y}V${y + 9}C${x - 48} ${y + 58} ${x + 48} ${y + 58} ${x + 48} ${y + 9}V${y}Z`, C.crS, 3);
    s.ell(x, y, 48, 38, C.cr, { stroke: INK, sw: 3.2 });
    for (let a = 0; a < 6.28; a += .62) ln(s, `M${f1(x + Math.cos(a) * 39)} ${f1(y + Math.sin(a) * 30)}L${f1(x + Math.cos(a) * 46)} ${f1(y + Math.sin(a) * 36)}`, C.crS, 1.8);
    ln(s, `M${x - 42} ${y - 9}C${x - 34} ${y - 40} ${x + 34} ${y - 40} ${x + 42} ${y - 9}`, C.crL, 3);
    s.ell(x, y + 1, 37, 28, C.qDD, { stroke: INK, sw: 2.6 }); s.ell(x, y + 3, 31, 22, C.qD, {}); s.ell(x, y + 4, 26, 18, C.q, {}); s.ell(x - 2, y + 5, 15, 9, C.qL, {}); s.ell(x - 4, y + 5, 7, 4, '#fff3d2', {});
    ln(s, `M${x - 20} ${y}q8 -7 18 -6M${x + 6} ${y + 14}q10 -1 15 -7`, C.qLL, 2);
    // Zeichen des Orakels am Beckenrand (Weltkarte)
    s.circ(x, y + 46, 13, C.gold, { stroke: INK, sw: 2.6 }); s.circ(x, y + 46, 9, C.qD, { stroke: INK, sw: 1.6 }); ln(s, `M${x - 5} ${y + 44}c3 -5 11 -6 11 -1M${x + 6} ${y + 43}c-2 2 -4 4 -7 6l-4 -2l4 -2l2 2`, '#fff3d2', 2);
  }
  // ---------- 9 Ferner Rand: Zypressen, Buesche, Felsen, Lager (nicht gleichmaessig) ----------
  for (const [x, y, k] of [[-300, 244, 1.1], [-276, 262, .85], [-320, 282, .9], [-244, 612, 1.25], [-214, 630, .95], [-270, 640, 1], [-100, 662, .8], [96, 662, .9], [1150, 232, 1.2], [1178, 252, .9], [1122, 262, .8], [1096, 620, 1.2], [1130, 640, .9], [858, 640, .85], [-10, 320, .72], [908, 330, .78], [926, 344, .6], [430, 660, .72], [690, 668, .8]]) zypresse(s, x, y, k);
  for (const [x, y, k] of [[-282, 300, 1], [-190, 640, 1.1], [1100, 270, .9], [1062, 636, 1], [-22, 332, .6], [926, 356, .55], [128, 656, .75], [880, 650, .7]]) busch(s, x, y, k);
  olive(s, -232, 368, .9); olive(s, 1150, 388, .82);
  // Doerfer des Quellenvolks: links am Bach, rechts der Markt, weit aussen Terrassenhaeuser
  haus(s, -46, 386, 46, 36, { segelCol: C.wine });
  haus(s, -196, 404, 56, 46, { segelCol: '#23899a', tuer: C.wine }); haus(s, -256, 444, 46, 36, { segelCol: C.saff }); haus(s, -190, 564, 52, 40, { segelCol: C.terra });
  haus(s, 950, 384, 46, 36, { segelCol: '#23899a', tuer: C.wine }); haus(s, 1092, 392, 54, 46, { segelCol: C.wine }); haus(s, 1152, 438, 44, 36, { segelCol: C.saff }); haus(s, 1106, 566, 56, 42, { segelCol: C.terra });
  stand(s, 912, 452, C.wine, 'obst'); stand(s, 916, 564, '#23899a', 'krug'); krugreihe(s, 950, 470, 2); krugreihe(s, 868, 598, 4); krugreihe(s, -98, 488, 3); krugreihe(s, -108, 612, 4);
  leine(s, -58, -2, 529); ofen(s, -142, 640); herd(s, 1000, 640); stand(s, -122, 584, C.terra, 'krug');
  olive(s, 952, 634, .7); olive(s, -100, 336, .7);
  saeule(968, 612, 52, 26, 31); trommel(1010, 628, 9, 14, 34, .1); truemmer(940, 628, .9, 33);
  saeule(-4, 530, 42, 22, 37); truemmer(16, 534, .7, 38);
  truemmer(882, 244, .9, 41); stele(1012, 512, 28, 50, 43, 2);
  for (const [x, y, k] of [[-150, 300, 1], [-134, 310, .6], [72, 600, .7], [200, 640, .9], [560, 636, .8], [780, 620, 1], [800, 628, .6], [1040, 330, 1.1], [-300, 470, 1.2], [1200, 520, 1], [30, 364, .55], [868, 380, .6], [480, 596, .55]]) stein(s, x, y, k);
  // Grasbueschel in Gruppen
  for (const [cx, cy, n] of [[-240, 560, 6], [-60, 344, 4], [70, 470, 5], [110, 626, 4], [520, 628, 4], [820, 512, 5], [856, 306, 3], [1110, 480, 6], [-200, 280, 4], [660, 640, 3], [396, 540, 3], [760, 190, 2]]) for (let i = 0; i < n; i++) { const x = cx + rr(R, -30, 30), y = cy + rr(R, -15, 15); if (distWeg(x, y) > 30) tuft(s, x, y, R() < .5 ? '#8a8a5a' : '#9a8a6a', rr(R, .65, 1)); }
  // Kiesel in Gruppen
  for (const [cx, cy] of [[96, 290], [180, 560], [380, 600], [700, 320], [860, 420], [590, 200], [330, 420]]) for (let i = 0; i < 6; i++) { const x = cx + rr(R, -26, 26), y = cy + rr(R, -14, 14); if (distWeg(x, y) > 26) s.ell(x, y, rr(R, 1.6, 3.6), rr(R, 1, 2.2), R() < .5 ? C.gDD : C.gLL, {}); }
  // Bluehende Buesche und Blumen in Gruppen, flach und bebaubar
  const bluehbusch = (x, y, k, col, seed) => { const q = rng(seed); shadow(x, y + 3, 17 * k, 5 * k, .28); for (const [dx, dy, r] of [[-11, -5, 10], [10, -5, 10], [0, -12, 12], [0, -3, 11]]) s.circ(x + dx * k, y + dy * k, r * k, C.leaf, { stroke: INK, sw: 2 }); for (let i = 0; i < 16; i++) { const a = q() * 6.28, d = q(); s.circ(x + Math.cos(a) * d * 17 * k, y - 8 * k + Math.sin(a) * d * 11 * k, rr(q, 2, 3.4) * k, q() < .7 ? col : '#ffb4d0', {}); } };
  [[-6, 298, 1, C.pink], [26, 318, .7, C.pink], [-70, 562, .9, C.wine], [-108, 424, .8, C.pink], [906, 300, .9, C.pink], [978, 416, .9, C.wine], [972, 512, .8, C.pink], [846, 650, .8, C.pink], [52, 646, .85, C.wine], [-150, 330, 1, C.pink], [1180, 500, 1, C.pink], [1040, 300, 1, C.wine], [-280, 520, 1.1, C.pink], [46, 506, .55, C.pink], [872, 350, .6, C.wine]].forEach(([x, y, k, c], i) => bluehbusch(x, y, k, c, 200 + i));
  const bluete = (x, y, col, mitte) => { for (let i = 0; i < 5; i++) s.circ(x + Math.cos(i * 1.256) * 2.6, y + Math.sin(i * 1.256) * 2, 2, col, {}); s.circ(x, y, 1.3, mitte, {}); };
  const beet = (cx, cy, n, col, seed, rx = 26, ry = 12) => { const q = rng(seed); for (let i = 0; i < n; i++) { const x = cx + rr(q, -rx, rx), y = cy + rr(q, -ry, ry); if (distWeg(x, y) < 27) continue; ln(s, `M${f1(x)} ${f1(y + 5)}v-4`, C.grassD, 1.4); bluete(x, y, col, col === C.saff ? C.terra : C.saff); } };
  [[120, 560, 12, C.red], [164, 584, 7, C.white], [140, 392, 8, C.viol], [168, 430, 6, C.white], [118, 282, 6, C.red], [366, 468, 9, C.red], [372, 494, 7, C.white], [452, 516, 8, C.viol], [350, 455, 5, C.saff], [632, 446, 7, C.red], [612, 488, 5, C.white], [768, 470, 12, C.red], [742, 540, 8, C.saff], [786, 560, 7, C.white], [792, 318, 9, C.viol], [552, 326, 8, C.saff], [344, 262, 7, C.red], [236, 642, 14, C.red], [330, 646, 8, C.white], [600, 644, 12, C.viol], [700, 646, 10, C.saff], [-34, 450, 9, C.saff], [36, 588, 8, C.red], [938, 620, 10, C.red], [890, 330, 6, C.white], [-200, 300, 12, C.red], [-220, 640, 10, C.saff], [1100, 320, 12, C.viol], [1140, 640, 10, C.red]].forEach(([x, y, n, c], i) => beet(x, y, n, c, 300 + i));
  return s;
}
