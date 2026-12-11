// Boden, Wasser, Weg der Wiese im Albtraum (Rahmen-px: Feld ab (50,50), Kachel 40); Lage unverändert aus wiese-v1-quelle/boden.mjs
import { C, INK, LIGHT, f, rng, tileX, tileY, centerline, edges, poly, at, WP, tuft, flower, P } from './lib.mjs';
import { augen } from './nacht.mjs';
export const X0 = -700, X1 = 1600, Y0 = -320, Y1 = 1000;
// Hindernisse (Kacheln [Spalte, Zeile]); Quelle der Wahrheit für Bauvorlage, Verdeckung und Prüfbild
export const OBST = {
  'Findling mit Wegweiser': [[8, 1]],
  'Lindenbach-Wassermühle': [[2, 0], [3, 0], [2, 1], [3, 1]],
  'Lindenmutter (große Linde mit Schaukel)': [[14, 0], [15, 0], [14, 1], [15, 1]],
  'Bienenstand': [[18, 6]],
  'Kirschbaum in Blüte': [[12, 12]],
  'Schafkoppel': [[7, 12], [8, 12], [7, 13], [8, 13]],
  'Torturm (Lindentor Nord)': [[19, 10]],
  'Wachhaus (Lindentor Süd)': [[19, 12]],
};
export const blockedSet = () => new Set(Object.values(OBST).flat().map(([c, r]) => c + ',' + r));
export const WATER_TILES = [[1, 0], [1, 1], [1, 3], [0, 3], [0, 4], [0, 11], [1, 11], [2, 11], [3, 11], [0, 12], [1, 12], [2, 12], [3, 12]];
// Flusslinie (Mitte), Brücke bei Kachel [1,2] (Mitte 110,150); Fluss läuft links aus dem Bild
export const RIVER = [[110, -330], [112, -150], [106, -20], [110, 60], [110, 150], [110, 186], [98, 208], [70, 224], [30, 238], [-40, 252], [-140, 262], [-250, 252], [-380, 244], [-520, 252], [-700, 246]];
export const LAKE = { cx: 130, cy: 530, rx: 88, ry: 44 };
const smooth = (pts) => { let d = `M${f(pts[0][0])} ${f(pts[0][1])}`; for (let i = 1; i < pts.length; i++) { const p0 = pts[Math.max(0, i - 2)], p1 = pts[i - 1], p2 = pts[i], p3 = pts[Math.min(pts.length - 1, i + 1)]; const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]; d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`; } return d; };
export const riverD = smooth(RIVER);
export function riverAt(y) { // x der Flussmitte bei y (links des Knicks)
  let best = RIVER[0]; for (const p of RIVER) if (Math.abs(p[1] - y) < Math.abs(best[1] - y)) best = p; return best[0];
}

export function ground(S, seed = 7) {
  const r = rng(seed);
  S.rect(X0, Y0, X1 - X0, Y1 - Y0, 0, C.g0);
  // weicher Verlauf von hell (oben links) nach tief (unten rechts), nur mit großen Ellipsen
  [[-100, 40, 520, 300, C.gL, 0.5], [150, 120, 420, 230, C.gLL, 0.3], [420, 40, 300, 150, C.gL, 0.28], [-260, 300, 380, 220, C.gL, 0.3],
    [820, 640, 520, 260, C.gD, 0.5], [560, 700, 420, 190, C.gD, 0.4], [1050, 420, 330, 260, C.gM, 0.5], [300, 760, 450, 190, C.gDD, 0.26], [1200, 700, 340, 220, C.gDD, 0.28]].forEach(([x, y, rx, ry, c, op]) => S.ell(x, y, rx, ry, c, { op }));
  for (let i = 0; i < 150; i++) {
    const x = X0 + r() * (X1 - X0), y = Y0 + r() * (Y1 - Y0), rx = 30 + r() * 100, ry = 14 + r() * 38, k = r();
    S.ell(x, y, rx, ry, k < 0.4 ? C.gD : k < 0.8 ? C.gL : C.gLL, { op: 0.16 + k * 0.1 });
  }
  // heller Moosgrund im Rand zwischen den Spukbäumen (kein Abdunkeln zum Rand, Messung siehe Bauvorlage)
  [[-200, 300, 260, 200, C.gLL, 0.3], [-180, 570, 240, 110, C.gLL, 0.28], [1100, 200, 220, 200, C.gLL, 0.3], [1130, 520, 200, 190, C.gLL, 0.28], [420, 700, 480, 70, C.gLL, 0.3], [480, -10, 520, 60, C.gLL, 0.3], [-300, 60, 120, 90, C.gLL, 0.28], [1180, 640, 100, 60, C.gLL, 0.28]].forEach(([x, y, rx, ry, c, op]) => S.ell(x, y, rx, ry, c, { op }));
  // Mondlicht: nur weiche Tupfer (kein Flächenlicht), dazu dunkle Moospolster und Moorlöcher im Rand
  [[110, 70, 130, 30], [420, 290, 120, 26], [700, 520, 120, 30], [-120, 520, 110, 34], [960, 190, 100, 26], [560, 90, 90, 22]].forEach(([x, y, rx, ry]) => { S.ell(x, y, rx, ry, C.moon, { op: 0.07 }); S.ell(x, y, rx * 0.55, ry * 0.55, C.moon, { op: 0.07 }); });
  [[-180, 120, 60, 16], [-260, 470, 70, 20], [1120, 330, 70, 18], [1180, 560, 60, 16], [320, 650, 60, 12], [-80, 640, 70, 14]].forEach(([x, y, rx, ry]) => { S.ell(x, y, rx, ry, C.mossD, { op: 0.4 }); S.ell(x - 3, y - 2, rx * 0.8, ry * 0.7, C.gD, { op: 0.6 }); });
}

// Fluss und See (zeichnen vor dem Weg)
export function wasser(S) {
  // Fluss: Kontur, Sand, Wasser, Glanzstreifen
  S.path(riverD, null, { stroke: INK, sw: 62 });
  S.path(riverD, null, { stroke: C.sand, sw: 56 });
  S.path(riverD, null, { stroke: C.sandD, sw: 50, op: 0.5 });
  S.path(riverD, null, { stroke: C.water, sw: 44 });
  S.path(riverD, null, { stroke: C.waterD, sw: 22, op: 0.45 });
  S.path(riverD, null, { stroke: C.waterL, sw: 6, op: 0.7, dash: '16 30' });
  // Nebel über dem Wasser (weiche Tupfer, kein Flächenlicht)
  [[-230, 252, 110, 9], [-60, 250, 80, 7], [40, 232, 50, 7], [90, 560, 60, 7], [175, 508, 36, 5]].forEach(([x, y, rx, ry]) => S.ell(x, y, rx, ry, C.fog, { op: 0.26 }));
  // See: Kontur, Sandufer, Wasser, Tiefe, Glanz
  const { cx, cy, rx, ry } = LAKE;
  S.ell(cx, cy, rx + 14, ry + 12, C.sand, { stroke: INK, sw: 3 });
  S.ell(cx, cy + 1, rx + 8, ry + 6, C.sandD, { op: 0.35 });
  S.ell(cx, cy, rx, ry, C.water, { stroke: INK, sw: 2.6 });
  S.ell(cx + 6, cy + 6, rx * 0.72, ry * 0.6, C.waterD, { op: 0.4 });
  S.ell(cx + 10, cy + 8, rx * 0.4, ry * 0.32, C.waterDD, { op: 0.25 });
  S.path(`M${f(cx - rx * 0.62)} ${f(cy - ry * 0.3)} Q${f(cx - rx * 0.3)} ${f(cy - ry * 0.62)} ${f(cx + rx * 0.05)} ${f(cy - ry * 0.45)}`, null, { stroke: C.waterLL, sw: 3, op: 0.85 });
  S.path(`M${f(cx - rx * 0.1)} ${f(cy + ry * 0.2)} Q${f(cx + rx * 0.3)} ${f(cy + ry * 0.4)} ${f(cx + rx * 0.62)} ${f(cy + ry * 0.12)}`, null, { stroke: C.waterL, sw: 2.2, op: 0.7 });
  // welke Seerosen mit fahlvioletten Blüten; unter dem Blattwerk blinzeln zwei Augen (Seeaugen, wie im alten Albtraum)
  [[cx + 40, cy - 14, 1], [cx + 58, cy - 6, 0.8], [cx - 36, cy + 20, 0.9], [cx - 52, cy + 12, 0.7]].forEach(([x, y, s], i) => {
    S.ell(x, y, 10 * s, 5 * s, C.leafD, { stroke: INK, sw: 1.4 }); S.path(`M${f(x)} ${f(y)} l${f(8 * s)} ${f(-2 * s)}`, null, { stroke: INK, sw: 1 });
    if (i % 2 === 0) { S.circ(x - 2, y - 2, 3.2, C.pinkL, { stroke: INK, sw: 1 }); S.circ(x - 2, y - 2, 1, C.eye); }
  });
  augen(S, cx + 12, cy + 4, 1.3, { glow: 0.9 });
  // Schilf am Ufer (nur Außenrand-Seite und Südufer; Ostufer liegt im Feld und bleibt frei)
  const reeds = [[cx - 96, cy - 18], [cx - 100, cy + 4], [cx - 90, cy + 28], [cx - 74, cy + 46], [cx - 40, cy + 54], [cx - 10, cy + 56], [cx - 70, cy - 40], [cx - 40, cy - 52]];
  reeds.forEach(([x, y], i) => {
    for (let k = 0; k < 3; k++) { const dx = (k - 1) * 3.6; S.path(`M${f(x + dx)} ${f(y + 4)} q${f(dx * 0.4)} -10 ${f(dx * 0.6 + (i % 2 ? 2 : -2))} -${16 + k * 3}`, null, { stroke: INK, sw: 3.4 }); S.path(`M${f(x + dx)} ${f(y + 4)} q${f(dx * 0.4)} -10 ${f(dx * 0.6 + (i % 2 ? 2 : -2))} -${16 + k * 3}`, null, { stroke: C.mossD, sw: 1.7 }); }
    S.ell(x + 1, y - 17, 1.8, 4.6, C.woodD, { stroke: INK, sw: 1 });
  });
}

export function buildPath(S) {
  const cl = centerline(WP, { x0: -700, x1: 950 });
  const ink = edges(cl, 101, 3.6), rim = edges(cl, 101, 0.5), fill = edges(cl, 101, -2.6);
  // Dorfplatz am Wegende (Weg läuft hinein)
  const plaza = [958, 510, 62, 40];
  S.ell(plaza[0], plaza[1], plaza[2] + 3.6, plaza[3] + 3.6, INK);
  S.path(poly(ink.L, ink.R), INK, { stroke: null });
  S.ell(plaza[0], plaza[1], plaza[2] + 0.5, plaza[3] + 0.5, C.pathDD);
  S.path(poly(rim.L, rim.R), C.pathDD, { stroke: null });
  S.ell(plaza[0], plaza[1], plaza[2] - 2.6, plaza[3] - 2.6, '#d0c39e');
  S.path(poly(fill.L, fill.R), '#d0c39e', { stroke: null });
  const r = rng(55);
  for (let s = 14; s < cl[cl.length - 1].s - 10; s += 17 + r() * 16) {
    const p = at(cl, s); if (p.x < -330 || p.x > 1230) continue;
    const nx = -Math.sin(p.ang), ny = Math.cos(p.ang), o = (r() - 0.5) * 22, q = r();
    if (q < 0.44) S.ell(p.x + nx * o, p.y + ny * o, 8 + r() * 9, 3 + r() * 3.4, C.pathL, { op: 0.6 });
    else if (q < 0.64) S.ell(p.x + nx * o, p.y + ny * o, 1.6 + r() * 1.5, 1.2 + r(), r() < 0.5 ? C.pathD : C.pathLL, { op: 0.9 });
    else if (q < 0.8) S.ell(p.x + nx * o, p.y + ny * o, 6 + r() * 5, 2.4 + r() * 2, C.pathD, { op: 0.22 });
  }
  // Grasfransen am Rand
  const rr = rng(9);
  for (let s = 20; s < cl[cl.length - 1].s - 10; s += 24 + rr() * 26) {
    const p = at(cl, s); if (p.x < -330 || p.x > 1230) continue;
    const side = rr() < 0.5 ? 1 : -1, nx = -Math.sin(p.ang) * side, ny = Math.cos(p.ang) * side, d = 25.5 + rr() * 3;
    tuft(S, p.x + nx * d, p.y + ny * d + 1, 0.9 + rr() * 0.5, C.gDD);
  }
  return cl;
}
