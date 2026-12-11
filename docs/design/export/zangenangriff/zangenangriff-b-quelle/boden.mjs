// Boden, Wege und Bodenakzente der Variante B
import { C, INK, f, rng, centerline, edges, poly, at, WP_A, WP_B, WP_S, tileX, tileY, tuft, leaf, claw } from './lib-b.mjs';

export const X0 = -700, X1 = 1600, Y0 = -320, Y1 = 1000;
// Blockierte Kacheln (Variante B), je Element; Quelle der Wahrheit für Bauvorlage und Verdeckung
export const OBST = {
  'Windmühle': [[12, 0], [13, 0], [12, 1], [13, 1]],
  'Festscheune': [[7, 0], [8, 0], [9, 0], [7, 1], [8, 1], [9, 1]],
  'Eichen (Hain)': [[5, 0], [6, 0]],
  'Strohballen-Turm': [[2, 0], [3, 0]],
  'Fachwerkhaus': [[16, 0], [17, 0], [18, 0]],
  'Garbenfeld mit Vogelscheuche': [[0, 6], [1, 6], [2, 6], [0, 7], [1, 7], [2, 7], [0, 8], [1, 8], [2, 8]],
  'Festbühne (Pavillon)': [[11, 3], [12, 3], [13, 3], [11, 4], [12, 4], [13, 4]],
  'Festtafeln': [[12, 5], [13, 5]],
  'Marktplatz (Stand, Brunnen, Stand)': [[6, 7], [7, 7], [8, 7]],
  'Apfelbaum': [[1, 9]],
  'Kürbisfeld': [[5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13]],
  'Bauernhof': [[12, 10], [13, 10], [14, 10], [12, 11], [13, 11], [14, 11]],
  'Heuwagen': [[15, 12], [16, 12]],
};
export const blockedSet = () => new Set(Object.values(OBST).flat().map(([c, r]) => c + ',' + r));

const boundary = (x) => 392 + 38 * Math.sin(x / 150 + 0.6) + 22 * Math.sin(x / 57 + 2);
export function ground(S, seed = 7) {
  const r = rng(seed);
  S.rect(X0, Y0, X1 - X0, Y1 - Y0, 0, C.gold);
  // unteres Gelände: Herbstgras, weich auslaufend (drei Schichten)
  const top = [];
  for (let x = X0; x <= X1; x += 25) top.push([x, boundary(x)]);
  [[-14, 0.35], [0, 0.55], [14, 1]].forEach(([dy, op], i) => S.path(`M${X0} ${Y1}L${top.map(([x, y]) => `${f(x)} ${f(y + dy)}`).join('L')}L${X1} ${Y1}Z`, i === 2 ? C.gras2 : C.gras, { stroke: null, op }));
  // große weiche Flecken, nach Gelände gefärbt
  for (let i = 0; i < 120; i++) {
    const x = X0 + r() * (X1 - X0), y = Y0 + r() * (Y1 - Y0), rx = 40 + r() * 110, ry = 20 + r() * 50, k = r();
    const gold = y < boundary(x);
    const col = gold ? (k < 0.3 ? C.goldD : k < 0.7 ? C.goldL : C.gras) : (k < 0.3 ? C.grasD : k < 0.7 ? C.grasL : C.gold);
    S.ell(x, y, rx, ry, col, { op: gold ? 0.3 + k * 0.1 : 0.3 });
  }
  // Rostflecken (Laub) sehr sparsam
  for (let i = 0; i < 14; i++) { const x = X0 + r() * (X1 - X0), y = Y0 + r() * (Y1 - Y0); S.ell(x, y, 30 + r() * 40, 12 + r() * 14, C.rust, { op: 0.13 }); }
  // helle Sonnenflecken (kein Flächenlicht: nur weiche Tupfer)
  [[130, 210, 130, 38], [430, 600, 120, 30], [790, 110, 100, 28], [640, 330, 120, 34], [-120, 520, 110, 40], [1000, 420, 120, 36]].forEach(([x, y, rx, ry]) => { S.ell(x, y, rx, ry, '#fff0b8', { op: 0.16 }); S.ell(x, y, rx * 0.55, ry * 0.55, '#fff0b8', { op: 0.16 }); });
  // festgetretene Plätze (Festplatz an der Bühne, Marktplatz in der Mitte, Hofplatz)
  [[550, 245, 118, 62], [378, 342, 72, 34], [590, 480, 92, 46], [838, 520, 70, 54]].forEach(([x, y, rx, ry]) => { S.ell(x, y, rx, ry, C.pathL, { op: 0.34 }); S.ell(x, y, rx * 0.7, ry * 0.7, C.pathLL, { op: 0.26 }); });
}

export function buildPaths(S) {
  const A = centerline(WP_A, { x0: -700 }), B = centerline(WP_B, { x0: -700 }), Sh = centerline(WP_S, { x1: 930 });
  // Anschluss: A und B enden mitten im senkrechten Band bei (470,350), S beginnt dort; je 5 px Überlappung statt Naht
  A.push({ x: 470, y: 355, s: A[A.length - 1].s + 5 }); B.push({ x: 470, y: 345, s: B[B.length - 1].s + 5 });
  Sh.unshift({ x: 465, y: 350, s: -5 });
  const PF = '#e0b87f';
  const lines = [[A, 101, PF, 'A'], [B, 102, PF, 'B'], [Sh, 103, PF, 'S']];
  const E = lines.map(([cl, seed]) => ({ cl, ink: edges(cl, seed, 3.6), rim: edges(cl, seed, 0.5), fill: edges(cl, seed, -2.6) }));
  E.forEach((e) => S.path(poly(e.ink.L, e.ink.R), INK, { stroke: null }));
  E.forEach((e) => S.path(poly(e.rim.L, e.rim.R), C.pathD, { stroke: null }));
  E.forEach((e, i) => S.path(poly(e.fill.L, e.fill.R), lines[i][2], { stroke: null }));
  // Kreuzung (470,350): dicke Kontur der Querkante der Einmündungen übermalen
  const r = rng(55);
  lines.forEach(([cl], li) => {
    for (let s = 14; s < cl[cl.length - 1].s - 10; s += 17 + r() * 16) {
      const p = at(cl, s); if (p.x < -330 || p.x > 1230) continue;
      const nx = -Math.sin(p.ang), ny = Math.cos(p.ang), o = (r() - 0.5) * 22;
      const q = r();
      if (q < 0.44) S.ell(p.x + nx * o, p.y + ny * o, 8 + r() * 9, 3 + r() * 3.4, C.pathL, { op: 0.6 });
      else if (q < 0.64) S.ell(p.x + nx * o, p.y + ny * o, 1.6 + r() * 1.5, 1.2 + r(), r() < 0.5 ? C.pathD : C.pathLL, { op: 0.9 });
      else if (q < 0.8) S.ell(p.x + nx * o, p.y + ny * o, 6 + r() * 5, 2.4 + r() * 2, C.pathD, { op: 0.22 });
    }
    // gestrichelte Mittelspur ist bewusst weggelassen (Pfad, keine Straße): stattdessen Radspur-Andeutung nur am Hof (siehe objekte)
  });
  // Grasfransen am Rand (kleine Büschel knapp außerhalb der Kontur, im Feld und im Rand)
  const rr = rng(9);
  lines.forEach(([cl], li) => {
    for (let s = 20; s < cl[cl.length - 1].s - 10; s += 26 + rr() * 30) {
      const p = at(cl, s); if (p.x < -330 || p.x > 1230) continue;
      const side = rr() < 0.5 ? 1 : -1, nx = -Math.sin(p.ang) * side, ny = Math.cos(p.ang) * side, d = 25.5 + rr() * 3;
      const gx = p.x + nx * d, gy = p.y + ny * d;
      const gold = gy < boundary(gx);
      tuft(S, gx, gy + 1, 0.9 + rr() * 0.5, gold ? C.goldDD : C.grasD);
    }
  });
  return { A, B, Sh };
}

// Spuren der Monster auf und neben dem Weg
export function spuren(S, { A, B, Sh }) {
  const r = rng(77);
  // Schwarm oben: Klauenabdrücke und aufgewirbeltes Stroh am Eingang und bis zur ersten Ecke
  for (let s = 120; s < 440; s += 34 + r() * 14) {
    const p = at(A, s + 640); const nx = -Math.sin(p.ang), ny = Math.cos(p.ang), o = (r() - 0.5) * 20;
    claw(S, p.x + nx * o, p.y + ny * o, p.ang + (r() - 0.5) * 0.4, 0.9 + r() * 0.25);
  }
  // Kolonne unten: tiefe Stampfer (große Fußabdrücke), Bruchstücke
  for (let s = 20; s < 340; s += 62 + r() * 18) {
    const p = at(B, s + 660); const o = (s / 60 % 2 ? 1 : -1) * 8;
    const nx = -Math.sin(p.ang), ny = Math.cos(p.ang);
    S.ell(p.x + nx * o, p.y + ny * o, 11, 7.5, C.pathD, { op: 0.45 }); S.ell(p.x + nx * o, p.y + ny * o - 1, 7.5, 4.6, '#a47a4a', { op: 0.6 });
    [-1, 0, 1].forEach((k) => S.circ(p.x + nx * o + k * 5 + 3 * Math.cos(p.ang) * 2.4, p.y + ny * o + k * 0 - 7, 1.8, C.pathD, { op: 0.6 }));
  }
}
// kleine Bodenakzente im Feld und im Rand (nur Zeichnung, keine Bauplatz-Verdeckung)
export function dots(S, hit) {
  const r = rng(11);
  for (let i = 0; i < 380; i++) {
    const x = -420 + r() * 1700, y = -150 + r() * 880, k = r();
    if (hit(x, y, 4)) continue;
    const gold = y < boundary(x);
    if (k < 0.3) tuft(S, x, y, 0.8 + r() * 0.5, gold ? C.goldDD : C.grasD);
    else if (k < 0.55) leaf(S, x, y, r() * 6.28, 0.8 + r() * 0.5, [C.laubO, C.laubR, C.laubG][(r() * 3) | 0]);
    else if (k < 0.7 && gold) S.path(`M${f(x)} ${f(y)} l${f(2)} ${f(-6)} M${f(x + 4)} ${f(y + 1)} l${f(-1)} ${f(-5)} M${f(x + 8)} ${f(y)} l${f(2)} ${f(-5)}`, null, { stroke: C.goldDD, sw: 1.5, cap: 'round', op: 0.7 });
    else if (k < 0.8) S.circ(x, y, 1.6 + r() * 1.2, '#fff2c8', { op: 0.9 });
    else if (k < 0.88) { const c = r() < 0.5 ? '#9a63b8' : C.gelb; S.circ(x, y, 1.9, c, { stroke: INK, sw: 0.9 }); S.circ(x, y, 0.6, '#fff3d2'); }
    else S.ell(x, y, 2.8 + r() * 2, 1.8 + r(), r() < 0.5 ? '#a8997f' : '#8b8c94', { stroke: 'rgba(43,26,16,.5)', sw: 0.9 });
  }
}
export const isGold = (x, y) => y < boundary(x);
