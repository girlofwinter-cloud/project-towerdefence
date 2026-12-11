// Boden, Aschenweg, Lavafluss, Tümpel und Steinbrücke des Vulkans (Rahmen-px: Feld ab (50,50), Kachel 40)
import { C, INK, f, rng, tileX, tileY, edges, poly, at, WP, rpoly, blob, prop, sparkle } from './lib.mjs';
export const X0 = -700, X1 = 1600, Y0 = -320, Y1 = 1000;
// Hindernis-Kacheln [Spalte, Zeile]; Quelle der Wahrheit für Bauvorlage, Prüfbild und motion.json
export const OBST = {
  'Der Glutberg (Vulkankegel mit Krater)': [[5, 0], [6, 0], [7, 0], [8, 0], [5, 1], [6, 1], [7, 1], [8, 1]],
  'Ruine der Aschenwacht': [[0, 2], [1, 2], [0, 3], [1, 3]],
  'Drachenrippen (Skelett des Alten Drachen)': [[6, 4], [7, 4], [8, 4], [6, 5], [7, 5], [8, 5]],
  'Der Alte Brandbaum': [[1, 8]],
  'Basaltsäulen': [[14, 5], [15, 5], [14, 6], [15, 6]],
  'Glutkristalle': [[11, 9], [12, 9], [11, 10], [12, 10]],
  'Obsidianspitzen mit Schlot': [[17, 0], [18, 0], [17, 1], [18, 1]],
  'Der Hort (Schatzhügel)': [[18, 4], [19, 4], [18, 5], [19, 5]],
  'Wächterfels mit Kiste': [[18, 8]],
  'Drachennest': [[0, 12], [1, 12], [0, 13], [1, 13]],
  'Ruine der Aschenesse': [[5, 12], [6, 12], [7, 12], [5, 13], [6, 13], [7, 13]],
};
export const LAVA_RIVER = [[13, 0], [13, 1], [13, 2], [13, 3], [13, 4], [13, 5], [12, 5], [12, 6], [12, 7], [12, 8], [13, 8], [13, 9], [13, 10], [13, 11], [13, 12], [13, 13]];
export const LAVA_POOLS = [[4, 6], [4, 7], [9, 8], [17, 7]];
export const BRIDGES = [[13, 11]];
export const FLAGS = [[0, 9]];
export const lavaTiles = () => [...LAVA_RIVER.filter(([c, r]) => !BRIDGES.some(([a, b]) => a === c && b === r)), ...LAVA_POOLS];
export const blockedSet = () => new Set(Object.values(OBST).flat().map(([c, r]) => c + ',' + r));
export const pathSet = () => {
  const P = new Set();
  for (let i = 1; i < WP.length; i++) { const [a, b] = WP[i - 1], [c, d] = WP[i]; for (let x = Math.min(a, c); x <= Math.max(a, c); x++) for (let y = Math.min(b, d); y <= Math.max(b, d); y++) if (x >= 0 && x < 20 && y >= 0 && y < 14) P.add(x + ',' + y); }
  return P;
};
export const lavaSet = () => new Set(lavaTiles().map(([c, r]) => c + ',' + r));

// Rand mit kleinerer Wellenbreite als edges() (damit der Lavafluss in seiner Kachelspalte bleibt)
export function edgesN(cl, seed, extra, hw0, amp = 0.45) {
  const ph = [1.3 + seed, 3.1, 4.7 + seed * 0.3, 0.6];
  const L = [], R = [];
  for (let i = 0; i < cl.length; i++) {
    const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)];
    const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / tl, ny = (b.x - a.x) / tl, u = cl[i].s;
    const wl = hw0 + extra + amp * (2.2 * Math.sin(u * 0.05 + ph[0]) + 1.2 * Math.sin(u * 0.13 + ph[1]));
    const wr = hw0 + extra + amp * (2.2 * Math.sin(u * 0.047 + ph[2]) + 1.2 * Math.sin(u * 0.11 + ph[3]));
    L.push([cl[i].x + nx * wl, cl[i].y + ny * wl]); R.push([cl[i].x - nx * wr, cl[i].y - ny * wr]);
  }
  return { L, R };
}

export function ground(S) {
  S.rect(X0, Y0, X1 - X0, Y1 - Y0, 0, C.g0);
  const r = rng(4);
  // große, weiche Farbflecken (gemalt, kein Kachelmuster)
  for (let i = 0; i < 150; i++) {
    const x = X0 + 100 + r() * (X1 - X0 - 200), y = Y0 + 60 + r() * (Y1 - Y0 - 120), rx = 40 + r() * 110, ry = 20 + r() * 52, q = r();
    S.ell(x, y, rx, ry, q < 0.42 ? C.gL : q < 0.72 ? C.gD : q < 0.9 ? C.gW : C.gLL, { op: q < 0.42 ? 0.5 : q < 0.72 ? 0.5 : q < 0.9 ? 0.4 : 0.28 });
  }
  // dunkle Haarrisse in der Kruste (nur dunkel, nie leuchtend: Lava bleibt eindeutig)
  for (let i = 0; i < 110; i++) {
    const x = -420 + r() * 1700, y = -100 + r() * 800, a = r() * Math.PI, L = 14 + r() * 26;
    const x1 = x + Math.cos(a) * L, y1 = y + Math.sin(a) * L * 0.6, mx = (x + x1) / 2 + (r() - 0.5) * 8, my = (y + y1) / 2 + (r() - 0.5) * 6;
    S.path(`M${f(x)} ${f(y)} Q${f(mx)} ${f(my)} ${f(x1)} ${f(y1)}${r() < 0.4 ? ` l${f((r() - 0.5) * 10)} ${f(4 + r() * 6)}` : ''}`, null, { stroke: C.gDD, sw: 1.5, op: 0.65 });
  }
  // Aschetupfen, Steinchen, kleine Glutpünktchen (r <= 2,2, matt)
  for (let i = 0; i < 360; i++) {
    const x = -520 + r() * 1850, y = -150 + r() * 860, q = r();
    if (q < 0.42) S.ell(x, y, 2 + r() * 2.4, 1 + r() * 1.2, C.ash, { op: 0.5 });
    else if (q < 0.7) S.ell(x, y, 2.4 + r() * 2.2, 1.4 + r(), C.rockD, { stroke: C.gDD, sw: 0.8, op: 0.9 });
    else if (q < 0.8) S.circ(x, y, 1 + r() * 1.1, C.amber, { op: 0.8 });
    else if (q < 0.92) S.path(`M${f(x)} ${f(y)} q${f(1)} ${f(-5)} ${f(2.4)} ${f(-6)} M${f(x + 1)} ${f(y)} q${f(3)} ${f(-3)} ${f(5)} ${f(-3.4)}`, null, { stroke: C.gDD, sw: 1.5, cap: 'round', op: 0.9 });
    else S.ell(x, y, 7 + r() * 8, 2.6 + r() * 2, C.gDD, { op: 0.35 });
  }
}

export function buildPath(S) {
  const pts = WP.map(([c, r]) => [tileX(c) + 20, tileY(r) + 20]);
  pts[0] = [-700, pts[0][1]]; pts[pts.length - 1] = [930, pts[pts.length - 1][1]];
  const cl = rpoly(pts, 24);
  const ink = edges(cl, 71, 3.6), rim = edges(cl, 71, 0.5), fill = edges(cl, 71, -2.6), core = edges(cl, 71, -9.5);
  S.path(poly(ink.L, ink.R), INK, { stroke: null });
  S.path(poly(rim.L, rim.R), C.paD, { stroke: null });
  S.path(poly(fill.L, fill.R), C.pa, { stroke: null });
  S.path(poly(core.L, core.R), C.paL, { stroke: null, op: 0.45 });
  const r = rng(55);
  // ausgetretene Spuren (zwei feine Linien) und Aschestriche
  for (const off of [-6.5, 6]) {
    let d = ''; cl.forEach((p, i) => { if (p.x < -330 || p.x > 900) return; const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)]; const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1; const nx = -(b.y - a.y) / tl, ny = (b.x - a.x) / tl; const w = off + Math.sin(p.s * 0.03 + off) * 1.1; d += `${d ? 'L' : 'M'}${f(p.x + nx * w)} ${f(p.y + ny * w)}`; });
    S.path(d, null, { stroke: C.paD, sw: 1.5, op: 0.7 });
  }
  for (let s = 12; s < cl[cl.length - 1].s - 20; s += 14 + r() * 22) {
    const p = at(cl, s); if (p.x < -330 || p.x > 880) continue;
    const nx = -Math.sin(p.ang), ny = Math.cos(p.ang), o = (r() - 0.5) * 22, q = r();
    if (q < 0.34) S.path(`M${f(p.x + nx * o - Math.cos(p.ang) * 6)} ${f(p.y + ny * o - Math.sin(p.ang) * 6)} l${f(Math.cos(p.ang) * 12)} ${f(Math.sin(p.ang) * 12)}`, null, { stroke: C.paDD, sw: 1.6, op: 0.6 });
    else if (q < 0.55) S.ell(p.x + nx * o, p.y + ny * o, 2.2 + r() * 2.2, 1.3 + r(), C.rockL, { stroke: C.paDD, sw: 0.9, op: 0.95 });
    else if (q < 0.8) S.ell(p.x + nx * o, p.y + ny * o, 6 + r() * 6, 2.2 + r() * 2, C.paDD, { op: 0.2 });
    else S.ell(p.x + nx * o, p.y + ny * o, 3 + r() * 3, 1.2 + r(), C.paL, { op: 0.8 });
  }
  // Geröll am Wegrand (Steinchen außen, in der Kontur nicht verdeckend)
  const rr = rng(9);
  for (let s = 16; s < cl[cl.length - 1].s - 20; s += 22 + rr() * 30) {
    const p = at(cl, s); if (p.x < -330 || p.x > 860) continue;
    const side = rr() < 0.5 ? 1 : -1, nx = -Math.sin(p.ang) * side, ny = Math.cos(p.ang) * side, d = 25.5 + rr() * 2.5;
    S.ell(p.x + nx * d + 1, p.y + ny * d + 2, 5 + rr() * 4, 2.2, C.shadeS);
    S.ell(p.x + nx * d, p.y + ny * d, 3.4 + rr() * 3, 2.2 + rr(), C.rock, { stroke: INK, sw: 1.4 });
  }
  return cl;
}

// Lavafluss: Mittellinie über die Kachelmitten (Spalte 13, Sprung nach Spalte 12 in Zeile 5 bis 8)
export const RIVER_PTS = [[590, -40], [590, 270], [550, 270], [550, 390], [590, 390], [590, 1010]];
export function riverCl() {
  const cl = rpoly(RIVER_PTS, 18, 6);
  return cl.map((p) => ({ ...p, x: p.x + 2.2 * Math.sin(p.s * 0.045) }));
}
function lavaBand(S, cl, seed, halfLava = 14.5) {
  const lay = (ex, col, o = {}) => { const e = edgesN(cl, seed + (o.sd || 0), ex, halfLava, o.amp ?? 0.45); S.path(poly(e.L, e.R), col, { stroke: null, op: o.op }); };
  lay(15.5, C.glow, { op: 0.09, amp: 0.3 }); lay(10.5, C.glow, { op: 0.14, amp: 0.3 });
  lay(6.4, INK); lay(3.8, C.plate); lay(0.8, C.lvD); lay(-1.6, C.lv); lay(-6.6, C.lvC, { sd: 3, amp: 1.1, op: 0.95 }); lay(-11.4, C.lvH, { sd: 5, amp: 1.6, op: 0.9 });
}
export function lava(S, cl) {
  lavaBand(S, cl, 5);
  const r = rng(21);
  // schwimmende Krustenplatten (dunkel, wenige) und Blasen
  for (let s = 20; s < cl[cl.length - 1].s - 10; s += 34 + r() * 40) {
    const p = at(cl, s); if (p.y < 55 || p.y > 640) continue;
    if (Math.abs(p.y - 510) < 34) continue; // Brücke
    const o = (r() - 0.5) * 12, a = r() * Math.PI;
    S.path(blob(p.x + o, p.y, 5 + r() * 3, 2.8 + r() * 1.6, Math.round(p.s), 7, 0.22, a), C.plate, { sw: 1.5 });
    S.path(`M${f(p.x + o - 3)} ${f(p.y - 0.5)} q${f(3)} ${f(-1.8)} ${f(6)} ${f(0)}`, null, { stroke: C.plateL, sw: 1, op: 0.9 });
  }
  for (let s = 40; s < cl[cl.length - 1].s - 10; s += 60 + r() * 50) {
    const p = at(cl, s); if (p.y < 55 || p.y > 640 || Math.abs(p.y - 510) < 34) continue;
    S.circ(p.x + (r() - 0.5) * 10, p.y, 2 + r() * 1.4, C.lvH, { stroke: C.lvD, sw: 1.1, op: 0.95 });
  }
  // Randgeröll am Ufer: kleine dunkle Steine, die Lava bleibt frei
}
// Tümpel: [cx, cy, rx, ry, seed]
export const POOLS = [[231, 330, 15.5, 33, 3], [428, 390, 16, 16.5, 4], [751, 350, 16, 16.5, 5]];
export function pools(S) {
  for (const [x, y, rx, ry, sd] of POOLS) {
    S.path(blob(x, y, rx + 12, ry + 10, sd + 20, 10, 0.05), C.glow, { stroke: null, op: 0.1 });
    S.path(blob(x, y, rx + 8, ry + 6, sd + 20, 10, 0.05), C.glow, { stroke: null, op: 0.12 });
    S.path(blob(x, y, rx + 5.4, ry + 5.4, sd, 10, 0.05), C.plate, { sw: 2.6 });
    S.path(blob(x, y, rx + 1.4, ry + 1.4, sd, 10, 0.05), C.lvD, { stroke: null });
    S.path(blob(x, y, rx - 1, ry - 1, sd, 10, 0.05), C.lv, { stroke: null });
    S.path(blob(x + 1, y - 1, rx * 0.62, ry * 0.62, sd + 3, 9, 0.12), C.lvC, { stroke: null, op: 0.95 });
    S.path(blob(x + 2, y - 2, rx * 0.26, ry * 0.26, sd + 4, 8, 0.15), C.lvH, { stroke: null, op: 0.9 });
    // kleine Krustenplatte und Blasen
    S.path(blob(x - rx * 0.4, y + ry * 0.35, 4.4, 2.6, sd + 9, 7, 0.2), C.plate, { sw: 1.4 });
    S.circ(x + rx * 0.35, y + ry * 0.2, 1.8, C.lvH, { stroke: C.lvD, sw: 1 });
  }
}
// Steinbrücke auf [13,11]: Prop bruecke (Index 1) in Stein-Palette, quer über den Fluss
export function bridge(S) {
  const x = 590, y = 510;
  S.ell(x + 2, y + 24, 34, 5, C.shade);
  S.add(prop('bruecke', x, y, 0.6));
  // Fugen der Deckplatten (Quader) und Randsteine
  for (const dx of [-14, 0, 14]) S.path(`M${f(x + dx)} ${f(y - 15)} V${f(y + 15)}`, null, { stroke: C.stoneDD, sw: 1.2, op: 0.55 });
  S.path(`M${f(x - 28)} ${f(y - 10)} H${f(x + 28)} M${f(x - 28)} ${f(y + 8)} H${f(x + 28)}`, null, { stroke: C.stoneL, sw: 1, op: 0.45 });
  for (const sy of [-1, 1]) for (const dx of [-25, 25]) S.rect(x + dx - 3.2, y + sy * 20.6 - 3.4, 6.4, 6.8, 1.6, C.stoneL, { stroke: INK, sw: 1.8 });
}
