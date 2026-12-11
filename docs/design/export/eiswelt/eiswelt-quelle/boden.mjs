// Boden, Meereis, Eisstraße der Eiswelt (Rahmen-px: Feld ab (50,50), Kachel 40)
import { C, INK, f, rng, tileX, tileY, centerline, edges, poly, at, WP, P, sparkle } from './lib.mjs';
export const X0 = -700, X1 = 1600, Y0 = -320, Y1 = 1000;
// Hindernisse (Kacheln [Spalte, Zeile]); Quelle der Wahrheit für Bauvorlage, Verdeckung und Prüfbild
export const OBST = {
  'Der Alte Berg (Gletscherzunge)': [[1, 0], [2, 0], [1, 1], [2, 1], [2, 2]],
  'Kristallgrotte': [[0, 4], [1, 4], [0, 5], [1, 5]],
  'Tannenhain': [[6, 3], [7, 3], [6, 4]],
  'Eisfischer-Hütte "Käptns Loch"': [[11, 3], [12, 3], [11, 4], [12, 4]],
  'Robbenfelsen': [[15, 5], [16, 5]],
  'Hundeschlitten-Station': [[11, 9], [12, 9]],
  'Eisschiff "Frostbrecher"': [[6, 11], [7, 11], [8, 11], [6, 12], [7, 12], [8, 12]],
  'Fasslager (Ladung der Frostbrecher)': [[9, 12]],
  'Eisernte-Stapel': [[16, 12]],
  'Hafenbucht (offenes Wasser)': [[18, 11], [19, 11], [17, 12], [18, 12], [19, 12], [17, 13], [18, 13], [19, 13]],
  'Leuchtfeuer "Frostfeuer"': [[19, 3]],
  'Wachhütte der Frostwacht': [[19, 5]],
};
export const WATER_TILES = OBST['Hafenbucht (offenes Wasser)'];
export const blockedSet = () => new Set(Object.values(OBST).flat().map(([c, r]) => c + ',' + r));
export const pathSet = () => {
  const P = new Set();
  for (let i = 1; i < WP.length; i++) { const [a, b] = WP[i - 1], [c, d] = WP[i]; for (let x = Math.min(a, c); x <= Math.max(a, c); x++) for (let y = Math.min(b, d); y <= Math.max(b, d); y++) if (x >= 0 && x < 20 && y >= 0 && y < 14) P.add(x + ',' + y); }
  return P;
};
// Meereis links unten (läuft links aus dem Bild); die Küste knickt in der Zeile 9..12 ins Feld, die Eisstraße führt aufs Ufer
export const SEA_D = 'M-700 318 C-560 294 -430 346 -300 338 C-190 330 -96 296 -10 330 C52 354 76 408 106 456 C136 504 166 540 180 592 C188 630 196 668 212 720 L-700 720 Z';
// offene Rinne im Meereis (unter dem Weg)
export const LEAD_D = 'M-700 640 C-560 622 -420 650 -290 636 C-190 626 -100 618 -20 626 C40 632 96 622 134 642 C150 654 150 676 120 690 L-700 720 Z';
// Hafenbucht rechts unten: Feldteil (Kacheln) plus Außenrand; Küstenlinie läuft aus dem Bild
export const BAY_D = 'M1300 470 C1220 468 1160 440 1110 456 C1060 472 1040 520 1000 536 C960 552 930 540 900 548 C872 556 856 506 836 500 C808 492 790 494 770 490 C744 500 746 524 732 532 C716 540 724 576 726 598 C730 626 706 640 700 700 L1300 720 Z';

const smooth = (pts) => { let d = `M${f(pts[0][0])} ${f(pts[0][1])}`; for (let i = 1; i < pts.length; i++) { const p0 = pts[Math.max(0, i - 2)], p1 = pts[i - 1], p2 = pts[i], p3 = pts[Math.min(pts.length - 1, i + 1)]; const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]; d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`; } return d; };
export { smooth };

export function ground(S, seed = 7) {
  const r = rng(seed);
  S.rect(X0, Y0, X1 - X0, Y1 - Y0, 0, C.s1);
  [[-100, 40, 520, 300, C.s0, 0.7], [250, 120, 460, 230, C.s0, 0.5], [620, 20, 300, 130, C.s0, 0.5], [-260, 240, 380, 200, C.s0, 0.5],
    [820, 640, 520, 260, C.s2, 0.5], [560, 700, 420, 190, C.s2, 0.45], [1050, 420, 330, 260, C.s2, 0.4], [300, 780, 450, 190, C.s2, 0.35]].forEach(([x, y, rx, ry, c, op]) => S.ell(x, y, rx, ry, c, { op }));
  // Schneewehen: Licht oben links, blauer Schatten unten rechts
  for (let i = 0; i < 120; i++) {
    const x = X0 + r() * (X1 - X0), y = Y0 + r() * (Y1 - Y0), rx = 30 + r() * 90, ry = 4 + r() * 9;
    S.ell(x + rx * 0.06, y + ry * 0.9, rx, ry * 0.8, C.s3, { op: 0.3 });
    S.ell(x, y, rx, ry, C.s0, { op: 0.75 });
  }
  // Windriefen (Sastrugi): kurze gebogene Linien
  for (let i = 0; i < 260; i++) {
    const x = X0 + r() * (X1 - X0), y = Y0 + r() * (Y1 - Y0), l = 10 + r() * 22;
    S.path(`M${f(x)} ${f(y)} q${f(l * 0.4)} ${f(-3 - r() * 3)} ${f(l)} ${f(r() * 2 - 1)}`, null, { stroke: C.s3, sw: 1.3, op: 0.55 });
  }
}

export function meereis(S) {
  // Meereis: glatte, bläuliche Fläche mit Schneelippe am Ufer, Rissen und Spiegelstreifen
  S.path(SEA_D, null, { stroke: INK, sw: 9 });
  S.path(SEA_D, null, { stroke: C.s0, sw: 6 });
  S.path(SEA_D, C.sea, { stroke: INK, sw: 3 });
  const r = rng(31);
  [[-380, 440, 260, 60, C.seaL, 0.5], [-110, 500, 200, 56, C.seaL, 0.5], [-520, 560, 200, 50, C.seaL, 0.4], [60, 520, 90, 60, C.seaL, 0.45], [-230, 620, 160, 40, C.seaD, 0.35], [-460, 380, 200, 40, C.seaD, 0.3], [100, 590, 60, 30, C.seaD, 0.3]].forEach(([x, y, rx, ry, c, op]) => S.ell(x, y, rx, ry, c, { op }));
  // Spiegelstreifen (schräg)
  for (let i = 0; i < 26; i++) { const x = -650 + r() * 760, y = 360 + r() * 300; const l = 22 + r() * 40; S.path(`M${f(x)} ${f(y)} l${f(l)} ${f(-l * 0.32)}`, null, { stroke: '#ffffff', sw: 2.2 + r() * 2, op: 0.6 }); }
  // Risse
  for (let i = 0; i < 12; i++) {
    let x = -660 + r() * 760, y = 360 + r() * 300, d = `M${f(x)} ${f(y)}`;
    for (let k = 0; k < 4; k++) { x += 14 + r() * 26; y += (r() - 0.5) * 36; d += ` L${f(x)} ${f(y)}`; }
    S.path(d, null, { stroke: C.i4, sw: 2, op: 0.7 }); S.path(d, null, { stroke: '#ffffff', sw: 0.9, op: 0.9 });
  }
  // Wehen auf dem Eis
  for (let i = 0; i < 14; i++) { const x = -660 + r() * 740, y = 350 + r() * 300; S.ell(x, y, 20 + r() * 40, 5 + r() * 6, C.s0, { op: 0.85 }); }
  // Rinne (offenes Wasser) mit Schneekante und Eisrand
  S.path(LEAD_D, null, { stroke: INK, sw: 8 }); S.path(LEAD_D, null, { stroke: C.i0, sw: 5.2 });
  S.path(LEAD_D, C.water, { stroke: INK, sw: 2.6 });
  [[-480, 668, 200, 16], [-200, 664, 180, 14], [20, 664, 80, 12]].forEach(([x, y, rx, ry]) => S.ell(x, y, rx, ry, C.waterD, { op: 0.55 }));
  for (let i = 0; i < 22; i++) { const x = -680 + r() * 800, y = 646 + r() * 26; S.path(`M${f(x)} ${f(y)} q8 -3 ${f(14 + r() * 10)} 0`, null, { stroke: C.waterL, sw: 1.8, op: 0.8 }); }
}

export function buildPath(S) {
  const cl = centerline(WP, { x0: -700, x1: 944 });
  const ink = edges(cl, 101, 3.6), rim = edges(cl, 101, 0.5), fill = edges(cl, 101, -2.6), core = edges(cl, 101, -9.5);
  const plaza = [952, 230, 46, 34];
  // Schneeufer beiderseits (weich, unter dem Weg)
  const bank = edges(cl, 101, 9);
  S.path(poly(bank.L, bank.R), C.s3, { stroke: null, op: 0.0 });
  S.ell(plaza[0], plaza[1], plaza[2] + 3.6, plaza[3] + 3.6, INK);
  S.path(poly(ink.L, ink.R), INK, { stroke: null });
  S.ell(plaza[0], plaza[1], plaza[2] + 0.5, plaza[3] + 0.5, C.pathDD);
  S.path(poly(rim.L, rim.R), C.pathDD, { stroke: null });
  S.ell(plaza[0], plaza[1], plaza[2] - 2.6, plaza[3] - 2.6, C.path);
  S.path(poly(fill.L, fill.R), C.path, { stroke: null });
  S.path(poly(core.L, core.R), C.pathL, { stroke: null, op: 0.45 });
  const r = rng(55);
  // Kufenspuren: zwei feine Linien entlang der Mitte (leicht schlängelnd), dazu Schliff-Glanz
  for (const off of [-6, 6.5]) {
    let d = ''; cl.forEach((p, i) => { if (p.x < -330 || p.x > 980) return; const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)]; const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1; const nx = -(b.y - a.y) / tl, ny = (b.x - a.x) / tl; const w = off + Math.sin(p.s * 0.03 + off) * 1.1; d += `${d ? 'L' : 'M'}${f(p.x + nx * w)} ${f(p.y + ny * w)}`; });
    S.path(d, null, { stroke: C.pathD, sw: 1.5, op: 0.8 });
  }
  for (let s = 12; s < cl[cl.length - 1].s - 10; s += 15 + r() * 24) {
    const p = at(cl, s); if (p.x < -330 || p.x > 980) continue;
    const nx = -Math.sin(p.ang), ny = Math.cos(p.ang), o = (r() - 0.5) * 22, q = r();
    if (q < 0.4) S.path(`M${f(p.x + nx * o - Math.cos(p.ang) * 7)} ${f(p.y + ny * o - Math.sin(p.ang) * 7)} l${f(Math.cos(p.ang) * 14)} ${f(Math.sin(p.ang) * 14)}`, null, { stroke: '#ffffff', sw: 2, op: 0.85 });
    else if (q < 0.6) S.ell(p.x + nx * o, p.y + ny * o, 2.4 + r() * 2.4, 1.3 + r(), '#ffffff', { op: 0.85 });
    else if (q < 0.78) S.ell(p.x + nx * o, p.y + ny * o, 6 + r() * 5, 2.2 + r() * 2, C.pathD, { op: 0.22 });
  }
  // Schneewall/Schneehäufchen am Rand
  const rr = rng(9);
  for (let s = 16; s < cl[cl.length - 1].s - 10; s += 20 + rr() * 26) {
    const p = at(cl, s); if (p.x < -330 || p.x > 980) continue;
    const side = rr() < 0.5 ? 1 : -1, nx = -Math.sin(p.ang) * side, ny = Math.cos(p.ang) * side, d = 25.2 + rr() * 3;
    const cx = p.x + nx * d, cy = p.y + ny * d + 1;
    S.ell(cx + 1, cy + 2, 7 + rr() * 5, 2.6, C.s3, { op: 0.55 }); S.ell(cx, cy, 6 + rr() * 5, 3, C.s0, { op: 0.95 });
  }
  return cl;
}
