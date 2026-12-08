import { C, INK, f, tileX, tileY, tc, pl, rng, tuft, girlande, pool, halo } from './lib.mjs';

// Weg laut MAPS.xmas (src/config.js): Eckpunkte als [Spalte, Zeile]
const WP_A = [[-1, 2], [7, 2], [7, 5], [12, 5], [12, 2], [20, 2]];
const WP_B = [[-1, 11], [7, 11], [7, 8], [12, 8], [12, 11], [20, 11]];
function line(wp, ext = 1400) {
  const pts = wp.map(tc);
  pts[0] = [pts[0][0] - ext, pts[0][1]];
  pts[pts.length - 1] = [pts[pts.length - 1][0] + ext, pts[pts.length - 1][1]];
  return pts;
}
export const LINE_A = line(WP_A), LINE_B = line(WP_B);
// Trifft das Rechteck ein Wegband (Halbbreite 24 plus Abstand pad)?
export const hitsPath = (x0, y0, x1, y1, pad = 0) => [LINE_A, LINE_B].some((L) => L.some((p, i) => {
  if (!i) return false; const q = L[i - 1];
  const bx0 = Math.min(p[0], q[0]) - 24 - pad, bx1 = Math.max(p[0], q[0]) + 24 + pad, by0 = Math.min(p[1], q[1]) - 24 - pad, by1 = Math.max(p[1], q[1]) + 24 + pad;
  return x1 >= bx0 && x0 <= bx1 && y1 >= by0 && y0 <= by1;
}));
export const pathBlocked = (x, y, pad = 0) => hitsPath(x, y, x, y, pad);
export const inField = (x, y, pad = 0) => x > 50 - pad && x < 850 + pad && y > 50 - pad && y < 610 + pad;
export const PLAZA = { x0: 372, x1: 528, y0: 287, y1: 373 }; // etwas größer als die Lücke, die Wegkonturen liegen darüber

// ---- Boden: ruhige dunkelblaue Grundfarbe, große weiche Flecken (Blau, Violett), kein Kachelmuster ----
export function ground(S, { X0 = -700, X1 = 1600, Y0 = -320, Y1 = 1000, seed = 7 } = {}) {
  const r = rng(seed);
  S.rect(X0, Y0, X1 - X0, Y1 - Y0, 0, C.g0);
  for (let i = 0; i < 70; i++) {
    const x = X0 + r() * (X1 - X0), y = Y0 + r() * (Y1 - Y0), rx = 50 + r() * 100, ry = 26 + r() * 50, k = r();
    S.ell(x, y, rx, ry, k < 0.35 ? C.g1 : k < 0.7 ? C.g2 : C.g3, { op: k < 0.35 ? 0.5 : 0.42 });
  }
  // Mondlicht: große, kalte Flecken im Boden (liegen unter Weg, Häusern und Figuren)
  [[120, 220, 150, 60], [560, 420, 170, 70], [780, 180, 140, 55], [300, 610, 150, 50], [-120, 400, 130, 90], [980, 520, 140, 80]].forEach(([x, y, rx, ry]) => { S.ell(x, y, rx, ry, '#9fc2b8', { op: 0.07 }); S.ell(x, y, rx * 0.6, ry * 0.6, '#b8d6cc', { op: 0.07 }); });
}
export function groundDots(S, seed = 11) {
  const r = rng(seed);
  // Schneewellen und Funken im Feld (klein, auf Bauplätzen erlaubt: nur Bodenzeichnung)
  for (let i = 0; i < 90; i++) {
    const x = 56 + r() * 790, y = 56 + r() * 548, k = r();
    if (pathBlocked(x, y, 8)) continue;
    if (k < 0.55) S.path(`M${f(x)} ${f(y)} q${f(4.5)} -4 ${f(9)} 0 q${f(4.5)} -4 ${f(9)} 0`, null, { stroke: C.ripple, sw: 2.1, op: 0.9 });
    else if (k < 0.8) S.circ(x, y, 1 + r() * 0.8, '#ffffff', { op: 0.85 });
    else S.path(`M${f(x - 3)} ${f(y)} H${f(x + 3)} M${f(x)} ${f(y - 3)} V${f(y + 3)}`, null, { stroke: C.light, sw: 1.2, cap: 'round', op: 0.9 });
  }
  for (let i = 0; i < 70; i++) {
    const x = -450 + r() * 1800, y = -150 + r() * 880;
    if (pathBlocked(x, y, 6)) continue;
    const inF = inField(x, y), k = r();
    if (inF) continue;
    if (k < 0.3) tuft(S, x, y, 0.75 + r() * 0.5, C.snowD);
    else if (k < 0.6) S.circ(x, y, 1.1 + r() * 0.9, '#ffffff', { op: 0.9 });
    else if (k < 0.8) S.path(`M${f(x - 3.2)} ${f(y)} H${f(x + 3.2)} M${f(x)} ${f(y - 3.2)} V${f(y + 3.2)}`, null, { stroke: C.light, sw: 1.3, cap: 'round', op: 0.9 });
    else S.path(`M${f(x - 3)} ${f(y)} H${f(x + 3)} M${f(x)} ${f(y - 3)} V${f(y + 3)}`, null, { stroke: '#ffffff', sw: 1.2, cap: 'round' });
  }
}
// Schneewehen (hell, mit blauem Schattensaum), im Feld nur klein und selten
export function drifts(S, seed = 41, n = 90) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = -540 + r() * 2150, y = -240 + r() * 900, inF = inField(x, y, 10);
    if (inF && r() < 0.7) continue;
    if (pathBlocked(x, y, inF ? 46 : 30)) continue;
    const rx = (inF ? 11 : 16) + r() * (inF ? 10 : 22), ry = rx * (0.3 + r() * 0.12);
    S.ell(x + 2, y + ry * 0.4, rx, ry, C.snowD, { op: 0.6 });
    S.ell(x, y, rx, ry, C.snow, { stroke: 'rgba(43,26,16,.55)', sw: 1.4 });
    S.path(`M${f(x - rx * 0.55)} ${f(y - ry * 0.3)} Q${f(x)} ${f(y - ry * 0.95)} ${f(x + rx * 0.5)} ${f(y - ry * 0.35)}`, null, { stroke: C.white, sw: 1.3, op: 0.9 });
  }
}

// ---- Wege: ausgetretener Pfad aus gestampftem Schnee (wie der Pfad der Wiese): unregelmäßige, weich wellende Ränder,
// wechselnde Breite (Halbbreite ca. 17 bis 23 px), Fußspuren und Steinchen; kein Mittelstreifen, kein Pflasterraster.
// Die Kachelwege bleiben unverändert (Mittellinie = Kachelmitten), nur die Zeichnung.
function centerline(wp, ext) {
  const P = wp.map(tc); P[0] = [ext[0], P[0][1]]; P[P.length - 1] = [ext[1], P[P.length - 1][1]];
  const R = 26, out = [];
  const step = (x) => (x > -420 && x < 1320 ? 12 : 60);
  const push = (x, y) => out.push([x, y]);
  let cur = P[0];
  for (let i = 1; i < P.length; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1];
    const d0 = [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])];
    const endPt = c ? [b[0] - d0[0] * R, b[1] - d0[1] * R] : b;
    const len = Math.hypot(endPt[0] - cur[0], endPt[1] - cur[1]), dirx = (endPt[0] - cur[0]) / (len || 1), diry = (endPt[1] - cur[1]) / (len || 1);
    for (let t = 0; t < len; ) { push(cur[0] + dirx * t, cur[1] + diry * t); t += step(cur[0] + dirx * t); }
    if (!c) { push(b[0], b[1]); break; }
    const d1 = [Math.sign(c[0] - b[0]), Math.sign(c[1] - b[1])];
    const A = endPt, B = [b[0] + d1[0] * R, b[1] + d1[1] * R], C = [A[0] + d1[0] * R, A[1] + d1[1] * R];
    for (let k = 0; k <= 5; k++) { const th = (k / 5) * Math.PI / 2, u = Math.cos(th), v = Math.sin(th); push(C[0] - d1[0] * R * u + d0[0] * R * v, C[1] - d1[1] * R * u + d0[1] * R * v); }
    cur = B;
  }
  return out;
}
function edges(pts, seed, extra = 0) {
  const r = rng(seed), ph = Array.from({ length: 6 }, () => r() * 6.28);
  const n = pts.length, s = [0];
  for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const hw = (si, k) => 20 + 1.9 * Math.sin(si / 43 + ph[k]) + 1.2 * Math.sin(si / 17 + ph[k + 1]) + 0.7 * Math.sin(si / 7.3 + ph[k + 2]);
  const L = [], Rr = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], tl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / tl, ty = (b[1] - a[1]) / tl;
    L.push([pts[i][0] - ty * (hw(s[i], 0) + extra), pts[i][1] + tx * (hw(s[i], 0) + extra)]);
    Rr.push([pts[i][0] + ty * (hw(s[i], 3) + extra), pts[i][1] - tx * (hw(s[i], 3) + extra)]);
  }
  return { L, R: Rr };
}
const poly = (L, R) => `M${L.map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join('L')}L${R.slice().reverse().map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join('L')}Z`;
const EXT = [-700, 1600];
export function roads(S, { seed = 5, pools = [] } = {}) {
  const r = rng(seed);
  plaza(S, r);
  const lines = [centerline(WP_A, EXT), centerline(WP_B, EXT)];
  lines.forEach((cl, i) => {
    const ink = edges(cl, 100 + i, 3.4), rim = edges(cl, 100 + i, 0.4);
    S.path(poly(ink.L, ink.R), INK, { stroke: null });
    S.path(poly(rim.L, rim.R), C.pathD, { stroke: null });
    const fill = edges(cl.filter((_, k) => k % 2 === 0 || k === cl.length - 1), 300 + i, -4.2);
    S.path(poly(fill.L, fill.R), C.path, { stroke: null });
    // hellere, festgetretene Flecken (unregelmäßig verteilt, keine durchgehende Linie)
    for (let k = 3; k < cl.length - 3; k += 5) { const [x, y] = cl[k]; if (x < -330 || x > 1230) continue; S.ell(x + (r() - 0.5) * 8, y + (r() - 0.5) * 10, 9 + r() * 9, 4 + r() * 4, C.pathL, { op: 0.4 }); }
  });
  // Fußspuren (abwechselnd links/rechts), Steinchen und Schneereste auf dem Pfad
  lines.forEach((cl) => {
    for (let k = 2; k < cl.length - 2; k += 2) {
      const [x, y] = cl[k]; if (x < -330 || x > 1230) continue;
      const [x2, y2] = cl[k + 1], tl = Math.hypot(x2 - x, y2 - y) || 1, tx = (x2 - x) / tl, ty = (y2 - y) / tl, side = (k / 2) % 2 ? 1 : -1;
      const q = r();
      if (q < 0.38) { const ox = x - ty * 5 * side, oy = y + tx * 5 * side, ang = Math.atan2(ty, tx) * 180 / Math.PI; S.add(`<ellipse cx="${f(ox)}" cy="${f(oy)}" rx="3.2" ry="1.8" fill="${C.pathD}" opacity="0.55" transform="rotate(${f(ang)} ${f(ox)} ${f(oy)})"/>`); }
      else if (q < 0.55) S.ell(x + (r() - 0.5) * 22, y + (r() - 0.5) * 22, 1.8 + r() * 1.6, 1.3 + r() * 1, r() < 0.5 ? C.pathL : '#756450', { op: 0.9 });
      else if (q < 0.63) S.ell(x + (r() - 0.5) * 24, y + (r() - 0.5) * 24, 4 + r() * 3, 2 + r() * 1.5, C.snow, { op: 0.9 });
    }
  });
  for (const [x, y, rx] of pools) { S.ell(x, y, rx, 15, C.pathLit, { op: 0.28 }); S.ell(x, y, rx * 0.62, 10, C.pathLit, { op: 0.32 }); }
}
// Marktplatz: festgetretener Schnee mit unregelmäßigen Steinplatten, links und rechts mit weich welliger Kontur
function plaza(S, r) {
  const { x0, x1, y0, y1 } = PLAZA, wob = (k) => Math.sin(k / 9) * 1.6 + Math.sin(k / 4.1) * 0.9;
  let d = `M${x0} ${y0}`; for (let y = y0; y <= y1; y += 6) d += `L${f(x0 + wob(y))} ${y}`;
  for (let y = y1; y >= y0; y -= 6) d += `L${f(x1 + wob(y + 40))} ${y}`;
  S.path(d + 'Z', INK, { stroke: null });
  d = `M${x0 + 3.4} ${y0}`; for (let y = y0; y <= y1; y += 6) d += `L${f(x0 + 3.4 + wob(y))} ${y}`;
  for (let y = y1; y >= y0; y -= 6) d += `L${f(x1 - 3.4 + wob(y + 40))} ${y}`;
  S.path(d + 'Z', '#5b5a52', { stroke: null });
  // Steinplatten: wenige, verschieden große Platten mit leicht schiefen Kanten (kein Raster)
  for (let i = 0; i < 26; i++) {
    const x = x0 + 12 + r() * (x1 - x0 - 24), y = y0 + 12 + r() * (y1 - y0 - 24), w = 9 + r() * 9, h = 5 + r() * 4, k = r();
    S.path(`M${f(x - w)} ${f(y - h * 0.8)} L${f(x + w * 0.8)} ${f(y - h)} L${f(x + w)} ${f(y + h * 0.7)} L${f(x - w * 0.7)} ${f(y + h)} Z`, k < 0.4 ? '#6c6a5c' : k < 0.75 ? '#7f7b68' : '#4a4a44', { sw: 1.2, stroke: 'rgba(43,26,16,.55)', op: 0.9 });
  }
  
}

// ---- Weihnachtsbaum auf dem Marktplatz: Fuß an der Ecke von [10,5] (450|290), 2 Kacheln hoch ----
export function xmasTree(S, S2 = null) {
  const x = 450, y = 354;
  S.shadow(x + 3, y + 1, 26, 5);
  S.rect(x - 4.5, y - 11, 9, 11, 1.5, C.trunk, { stroke: INK, sw: 2.5 });
  const tiers = [[y - 8, 27, 29], [y - 27, 22, 26], [y - 44, 17, 22], [y - 59, 11, 19]]; // [Basis y, halbe Breite, Höhe]
  tiers.forEach(([by, hw, h], i) => {
    const ty = by - h;
    S.path(`M${f(x)} ${f(ty)} Q${f(x - hw * 0.45)} ${f(ty + h * 0.55)} ${f(x - hw)} ${f(by)} Q${f(x)} ${f(by + 4)} ${f(x + hw)} ${f(by)} Q${f(x + hw * 0.45)} ${f(ty + h * 0.55)} ${f(x)} ${f(ty)} Z`, '#2a8a58', { sw: 2.8 });
    S.path(`M${f(x + 1)} ${f(ty + 2)} Q${f(x + hw * 0.45)} ${f(ty + h * 0.55)} ${f(x + hw - 1)} ${f(by - 0.5)} Q${f(x + hw * 0.4)} ${f(by + 2.5)} ${f(x + 1)} ${f(by + 2.5)} Z`, C.pineL, { stroke: null, op: 0.0 });
    S.path(`M${f(x + 1)} ${f(ty + 3)} Q${f(x + hw * 0.4)} ${f(ty + h * 0.55)} ${f(x + hw - 1.5)} ${f(by - 1)} Q${f(x + hw * 0.5)} ${f(by + 2)} ${f(x + 1)} ${f(by + 2.4)} Z`, '#1a5c3c', { stroke: null });
    // Schneesaum an der Spitze
    if (i > 0) S.path(`M${f(x)} ${f(ty - 0.5)} L${f(x - hw * 0.34)} ${f(ty + h * 0.34)} Q${f(x - hw * 0.1)} ${f(ty + h * 0.44)} ${f(x)} ${f(ty + h * 0.3)} Q${f(x + hw * 0.1)} ${f(ty + h * 0.46)} ${f(x + hw * 0.34)} ${f(ty + h * 0.34)} Z`, C.white, { sw: 1.8 });
  });
  // Lichterkette in Bögen über die Stufen und Kugeln
  const ball = (bx, by, c, r = 2.7) => { S.circ(bx, by, r, c, { stroke: INK, sw: 1.4 }); S.circ(bx - r * 0.3, by - r * 0.3, r * 0.28, '#ffffff', { op: 0.8 }); };
  const lt = [];
  const sw = [[y - 12, 24], [y - 30, 19], [y - 47, 14], [y - 61, 8]];
  sw.forEach(([sy, hw], i) => { girlande(S, [[x - hw, sy + 4], [x + hw, sy + 4]], { sag: 5, gap: 9, r: 2.1, colors: [C.light, C.red, C.white] }); });
  [[-17, y - 18, C.red], [14, y - 20, C.light], [-5, y - 25, C.red], [-11, y - 38, C.light], [9, y - 36, C.red], [0, y - 53, C.red], [-6, y - 56, C.light], [6, y - 50, C.white]].forEach(([dx, by, c]) => ball(x + dx, by, c));
  // Stern
  const sx = x, sy = y - 79, p = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 4.4 : 9.5; p.push(`${i ? 'L' : 'M'}${f(sx + Math.cos(a) * rr)} ${f(sy + Math.sin(a) * rr + 2)}`); }
  S.path(p.join('') + 'Z', C.gold, { sw: 2.4 });
  S.lights.baum = [{ x: sx, y: sy + 2 }];
}

// ---- Geschenkestapel (eine Kachel, Fuß unten Mitte) ----
export function gifts(S, tile, variant = 0) {
  const [cx, by] = tile.px ?? [tc(tile)[0], tileY(tile[1]) + 37];
  const cols = variant ? [[C.pine, C.light], [C.red, C.white], [C.blue, C.white]] : [[C.red, C.white], [C.pine, C.light], [C.blue, C.light]];
  S.shadow(cx + 1, by + 2, 17, 3.6);
  const box = (x, y, w, h, [c, rb], dark) => {
    S.rect(x, y, w, h, 2, c, { stroke: INK, sw: 2.4 });
    S.rect(x + w * 0.62, y + 1.2, w * 0.36 - 1, h - 2.4, 1, dark, { op: 0.28 });
    S.rect(x + w / 2 - 2.3, y + 0.8, 4.6, h - 1.6, 0, rb);
    S.path(`M${f(x + 1)} ${f(y + h * 0.32)} H${f(x + w - 1)}`, null, { stroke: INK, sw: 0 });
  };
  box(cx - 16, by - 15, 32, 15, cols[0], '#000');
  box(cx - 11 + (variant ? 3 : -3), by - 15 - 12, 22, 12.5, cols[1], '#000');
  const tx = cx + (variant ? -2 : 2);
  box(tx - 7, by - 15 - 12 - 10, 14, 10.5, cols[2], '#000');
  // Schneehaube auf der mittleren Kiste, Schleife auf der obersten
  const mx = cx + (variant ? 3 : -3) - 11, my = by - 15 - 12;
  S.path(`M${f(mx + 1)} ${f(my + 1)} Q${f(mx + 5)} ${f(my - 4)} ${f(mx + 10)} ${f(my - 1)} Q${f(mx + 15)} ${f(my - 4)} ${f(mx + 21)} ${f(my + 1)} Q${f(mx + 16)} ${f(my + 3.6)} ${f(mx + 11)} ${f(my + 2)} Q${f(mx + 6)} ${f(my + 4)} ${f(mx + 1)} ${f(my + 1)} Z`, '#ffffff', { sw: 1.6 });
  const bx = tx, bwy = by - 15 - 12 - 10;
  S.path(`M${f(bx)} ${f(bwy)} C${f(bx - 9)} ${f(bwy - 9)} ${f(bx - 10)} ${f(bwy + 0.5)} ${f(bx)} ${f(bwy)} C${f(bx + 9)} ${f(bwy - 9)} ${f(bx + 10)} ${f(bwy + 0.5)} ${f(bx)} ${f(bwy)} Z`, cols[2][1], { sw: 1.8 });
  S.circ(bx, bwy - 0.5, 1.9, cols[2][1], { stroke: INK, sw: 1.4 });
}

// ---- Schneemann (Kachel [12,8]) ----
export function snowman(S, tile) {
  const [cx, by] = tile.px ?? [tc(tile)[0], tileY(tile[1]) + 37];
  S.shadow(cx + 2, by + 1.5, 17, 3.6);
  S.circ(cx, by - 12, 13, C.white, { stroke: INK, sw: 2.6 });
  S.path(`M${f(cx + 3)} ${f(by - 24)} Q${f(cx + 14)} ${f(by - 14)} ${f(cx + 7)} ${f(by - 1.5)} Q${f(cx + 11)} ${f(by - 8)} ${f(cx + 3)} ${f(by - 24)} Z`, C.whiteD, { stroke: null });
  S.circ(cx, by - 29, 9.4, C.white, { stroke: INK, sw: 2.6 });
  S.path(`M${f(cx + 3)} ${f(by - 38)} Q${f(cx + 10)} ${f(by - 31)} ${f(cx + 5)} ${f(by - 21)} Q${f(cx + 7.5)} ${f(by - 29)} ${f(cx + 3)} ${f(by - 38)} Z`, C.whiteD, { stroke: null });
  S.circ(cx, by - 41.5, 6.6, C.white, { stroke: INK, sw: 2.5 });
  // Strickmütze und Schal
  S.path(`M${f(cx - 7)} ${f(by - 44)} Q${f(cx - 6)} ${f(by - 54)} ${f(cx)} ${f(by - 54)} Q${f(cx + 6)} ${f(by - 54)} ${f(cx + 7)} ${f(by - 44)} Z`, C.pine, { sw: 2.4 });
  S.rect(cx - 8.4, by - 46, 16.8, 4.6, 2.2, C.red, { stroke: INK, sw: 2 });
  S.circ(cx, by - 55.5, 2.8, C.white, { stroke: INK, sw: 1.8 });
  S.path(`M${f(cx - 8.5)} ${f(by - 33)} Q${f(cx)} ${f(by - 28)} ${f(cx + 8.5)} ${f(by - 33)} L${f(cx + 8)} ${f(by - 28.6)} Q${f(cx)} ${f(by - 23.5)} ${f(cx - 8)} ${f(by - 28.6)} Z`, C.red, { sw: 2.2 });
  S.path(`M${f(cx + 3)} ${f(by - 28)} L${f(cx + 7)} ${f(by - 17)} L${f(cx + 2)} ${f(by - 18.5)} Z`, C.red, { sw: 2 });
  // Gesicht, Knöpfe, Arme
  S.circ(cx - 2.6, by - 43, 1.1, INK); S.circ(cx + 2.6, by - 43, 1.1, INK);
  [[-3.6, -38], [-1.8, -36.6], [0, -36.2], [1.8, -36.6], [3.6, -38]].forEach(([dx, dy]) => S.circ(cx + dx, by + dy, 0.9, INK));
  S.path(`M${f(cx)} ${f(by - 41.5)} L${f(cx + 6.5)} ${f(by - 40)} L${f(cx)} ${f(by - 38.8)} Z`, C.red, { sw: 1.3 });
  S.circ(cx, by - 16, 1.4, INK); S.circ(cx, by - 9, 1.4, INK);
  S.path(`M${f(cx - 11)} ${f(by - 25)} L${f(cx - 22)} ${f(by - 33)} M${f(cx - 18)} ${f(by - 30)} L${f(cx - 20.5)} ${f(by - 36)} M${f(cx + 11)} ${f(by - 25)} L${f(cx + 21)} ${f(by - 29)} M${f(cx + 17)} ${f(by - 27.5)} L${f(cx + 20)} ${f(by - 33)}`, null, { stroke: INK, sw: 3.4 });
  S.path(`M${f(cx - 11)} ${f(by - 25)} L${f(cx - 22)} ${f(by - 33)} M${f(cx + 11)} ${f(by - 25)} L${f(cx + 21)} ${f(by - 29)}`, null, { stroke: C.trunk, sw: 1.6 });
}

// ---- Lebkuchenhaus (Kachel [2,9]) ----
export function gingerHouse(S, tile) {
  const [cx, by] = tile.px ?? [tc(tile)[0], tileY(tile[1]) + 37];
  S.shadow(cx + 2, by + 1.5, 19, 4);
  S.path(`M${f(cx - 15)} ${f(by)} L${f(cx - 15.5)} ${f(by - 17)} L${f(cx + 15.5)} ${f(by - 17)} L${f(cx + 15)} ${f(by)} Z`, C.ginger, { sw: 2.6 });
  S.path(`M${f(cx + 5)} ${f(by - 1.5)} L${f(cx + 13.6)} ${f(by - 1.5)} L${f(cx + 14)} ${f(by - 16)} L${f(cx + 5)} ${f(by - 16)} Z`, C.gingerD, { stroke: null, op: 0.7 });
  // Tür (Zuckerguss-Bogen) und Fenster
  S.path(`M${f(cx - 4.5)} ${f(by)} V${f(by - 8)} Q${f(cx - 4.5)} ${f(by - 12.5)} ${f(cx)} ${f(by - 12.5)} Q${f(cx + 4.5)} ${f(by - 12.5)} ${f(cx + 4.5)} ${f(by - 8)} V${f(by)} Z`, C.red, { sw: 2.2 });
  S.rect(cx - 12.5, by - 14, 6, 6, 1, C.light, { stroke: INK, sw: 1.8 });
  S.rect(cx + 7, by - 14, 6, 6, 1, C.light, { stroke: INK, sw: 1.8 });
  // Dach mit Zuckerguss-Zipfeln
  S.path(`M${f(cx - 20)} ${f(by - 15)} L${f(cx)} ${f(by - 36)} L${f(cx + 20)} ${f(by - 15)} Z`, C.gingerD, { sw: 2.8 });
  S.path(`M${f(cx)} ${f(by - 35)} L${f(cx + 19)} ${f(by - 15.6)} L${f(cx + 6)} ${f(by - 15.6)} Z`, '#6f4120', { stroke: null, op: 0.7 });
  S.path(`M${f(cx - 17.5)} ${f(by - 16)} Q${f(cx - 14)} ${f(by - 11)} ${f(cx - 11)} ${f(by - 16)} Q${f(cx - 8)} ${f(by - 11)} ${f(cx - 4)} ${f(by - 16)} Q${f(cx)} ${f(by - 11)} ${f(cx + 4)} ${f(by - 16)} Q${f(cx + 8)} ${f(by - 11)} ${f(cx + 11)} ${f(by - 16)} Q${f(cx + 14)} ${f(by - 11)} ${f(cx + 17.5)} ${f(by - 16)} L${f(cx + 16)} ${f(by - 19)} L${f(cx - 16)} ${f(by - 19)} Z`, C.white, { sw: 1.7 });
  S.path(`M${f(cx - 8)} ${f(by - 26)} L${f(cx)} ${f(by - 34)} L${f(cx + 8)} ${f(by - 26)}`, null, { stroke: C.white, sw: 2.6 });
  S.circ(cx - 5, by - 22.5, 1.8, C.red, { stroke: INK, sw: 1.1 }); S.circ(cx + 4, by - 24, 1.8, C.pine, { stroke: INK, sw: 1.1 }); S.circ(cx, by - 29.5, 1.7, C.light, { stroke: INK, sw: 1.1 });
  // Zuckerstange vor dem Haus
  S.path(`M${f(cx + 18)} ${f(by + 0.5)} V${f(by - 10)} Q${f(cx + 18)} ${f(by - 15)} ${f(cx + 13.5)} ${f(by - 15)}`, null, { stroke: INK, sw: 5 });
  S.path(`M${f(cx + 18)} ${f(by + 0.5)} V${f(by - 10)} Q${f(cx + 18)} ${f(by - 15)} ${f(cx + 13.5)} ${f(by - 15)}`, null, { stroke: C.white, sw: 2.4 });
  S.path(`M${f(cx + 16)} ${f(by - 2)} l4 -2.4 M${f(cx + 16)} ${f(by - 7)} l4 -2.4 M${f(cx + 16)} ${f(by - 12)} l4 -2.4`, null, { stroke: C.red, sw: 1.7, cap: 'butt' });
}


// ---- Marktstand (neu): Holzstand mit Zuckerdach (Streifen, Schneehaube, Lämpchen), Waren auf dem Tresen ----
// kind: 'plain' (Kugeln), 'wine' (Glühwein, dampfende Tassen), 'ginger' (Lebkuchenherzen), 'toys' (Geschenke)
export function stall(S, x, y, { w = 46, stripes = [C.red, C.white], body = '#8a5a34', kind = 'plain', lod = false } = {}) {
  const hw = w / 2, aT = y - 46, aB = y - 31;
  S.shadow(x + 4, y + 1, w * 0.66, 4);
  pool(S, x, y + 4, w * 0.9, 8, C.sun, 1.0);
  S.rect(x - hw + 2, aB - 2, 4.5, y - aB + 2, 1, C.wood, { stroke: INK, sw: 2 });
  S.rect(x + hw - 6.5, aB - 2, 4.5, y - aB + 2, 1, C.wood, { stroke: INK, sw: 2 });
  S.rect(x - hw + 5, y - 28, w - 10, 17, 1, '#3a2a4a', { stroke: null }); // dunkler Innenraum
  // Tresen
  S.rect(x - hw, y - 14, w, 14, 2, body, { stroke: INK, sw: 2.6 });
  if (!lod) S.path(`M${f(x - hw + 2)} ${f(y - 7)} H${f(x + hw - 2)} M${f(x - hw / 3)} ${f(y - 14)} V${f(y)} M${f(x + hw / 3)} ${f(y - 14)} V${f(y)}`, null, { stroke: 'rgba(43,26,16,.45)', sw: 1.4, cap: 'butt' });
  // Waren
  const gx = [-0.62, -0.25, 0.12, 0.5].map((k) => x + k * hw);
  if (kind === 'wine') {
    gx.forEach((px, i) => { S.rect(px - 3.6, y - 24, 7.2, 9.6, 1.8, i % 2 ? C.light : '#ffd9c0', { stroke: INK, sw: 1.5 }); S.path(`M${f(px + 3.4)} ${f(y - 21)} q4 0 4 3 t-4 3`, null, { stroke: INK, sw: 1.4 }); S.rect(px - 2.4, y - 24, 4.8, 3, 1, C.redD, { stroke: null }); });
    S.rect(x - hw + 3, y - 38 - 4, 0, 0, 0, 'none');
  } else if (kind === 'ginger') {
    gx.forEach((px, i) => { const cy = y - 20; S.path(`M${f(px)} ${f(cy + 5)} C${f(px - 8)} ${f(cy - 1)} ${f(px - 4)} ${f(cy - 7)} ${f(px)} ${f(cy - 3)} C${f(px + 4)} ${f(cy - 7)} ${f(px + 8)} ${f(cy - 1)} ${f(px)} ${f(cy + 5)} Z`, i % 2 ? C.ginger : C.gingerD, { sw: 1.6 }); S.path(`M${f(px - 3)} ${f(cy - 1)} Q${f(px)} ${f(cy + 1.5)} ${f(px + 3)} ${f(cy - 1)}`, null, { stroke: C.white, sw: 1.3 }); });
  } else if (kind === 'toys') {
    const cs = [C.red, C.blue, C.green, C.mustard];
    gx.forEach((px, i) => { S.rect(px - 4, y - 23, 8, 8.5, 1, cs[i], { stroke: INK, sw: 1.5 }); S.path(`M${f(px)} ${f(y - 23)} V${f(y - 14.5)}`, null, { stroke: C.white, sw: 1.3, cap: 'butt' }); });
  } else {
    const cs = [C.bulbR, C.light, C.bulbB, C.bulbG];
    gx.forEach((px, i) => { S.circ(px, y - 19.5, 4.6, cs[i], { stroke: INK, sw: 1.6 }); S.circ(px - 1.4, y - 21, 1.2, C.white, { op: 0.8 }); });
  }
  // Zuckerdach: Streifen mit Wellensaum, Schneehaube, Lämpchen
  const n = 6, sw = (w + 8) / n, ax0 = x - hw - 4;
  for (let i = 0; i < n; i++) {
    const xa = ax0 + sw * i, xb = xa + sw;
    const ta = (k) => aT + (aB - aT) * 0 + (k) ; void ta;
    // Trapez: oben schmaler (Dachneigung), unten Bogen
    const tx0 = x - (hw - 2) + ((xa - ax0) / (w + 8)) * (w - 4), tx1 = x - (hw - 2) + ((xb - ax0) / (w + 8)) * (w - 4);
    S.path(`M${f(tx0)} ${f(aT)} L${f(tx1)} ${f(aT)} L${f(xb)} ${f(aB)} Q${f((xa + xb) / 2)} ${f(aB + 7)} ${f(xa)} ${f(aB)} Z`, stripes[i % 2], { sw: 2 });
  }
  S.path(`M${f(x - hw - 4)} ${f(aB)} L${f(x - hw + 2)} ${f(aT)} H${f(x + hw - 2)} L${f(x + hw + 4)} ${f(aB)}`, null, { stroke: INK, sw: 2.6 });
  S.path(`M${f(x - hw + 1)} ${f(aT + 1)} Q${f(x - hw * 0.6)} ${f(aT - 8)} ${f(x - hw * 0.2)} ${f(aT - 3)} Q${f(x + hw * 0.2)} ${f(aT - 9)} ${f(x + hw * 0.6)} ${f(aT - 3)} Q${f(x + hw * 0.85)} ${f(aT - 6)} ${f(x + hw - 1)} ${f(aT + 1)} Q${f(x)} ${f(aT + 6)} ${f(x - hw + 1)} ${f(aT + 1)} Z`, C.snow, { sw: 2 });
  if (kind === 'wine' && !lod) { // dampfende Tassen: Dampfwölkchen über dem Dach (Rauch-Quelle)
    S.lights.kamine.push({ x: f(x + hw * 0.5), y: f(aT - 8) });
    S.circ(x + hw * 0.5 + 1, aT - 11, 3.4, C.white, { op: 0.9 }); S.circ(x + hw * 0.5 + 5, aT - 18, 4.4, C.white, { op: 0.75 }); S.circ(x + hw * 0.5 + 2, aT - 26, 5.2, C.whiteD, { op: 0.6 });
  }
  if (!lod) { const cs = [C.bulbR, C.light, C.bulbG, C.bulbB, C.pink];
    for (let i = 0; i < n; i++) { const bx = ax0 + sw * (i + 0.5), by = aB + 3.4; S.circ(bx, by, 2.1, cs[i % cs.length], { stroke: INK, sw: 1.1 }); S.lights.ketten.push({ x: f(bx), y: f(by), c: cs[i % cs.length] }); } }
}
// Glühweinstand (neu): größere Hütte mit Holzwänden, großer Tasse als Schild, Dach mit Zipfel, dampfende Tassen
export function gluehwein(S, x, y) {
  const w = 52, hw = w / 2;
  S.shadow(x + 4, y + 1, 36, 4.2);
  S.path(`M${f(x - hw)} ${f(y)} L${f(x - hw + 0.5)} ${f(y - 30)} L${f(x + hw - 0.5)} ${f(y - 30)} L${f(x + hw)} ${f(y)} Z`, '#8a3a3a', { sw: 2.6 });
  S.path(`M${f(x + 6)} ${f(y - 1)} L${f(x + hw - 1)} ${f(y - 1)} L${f(x + hw - 0.5)} ${f(y - 29)} L${f(x + 6)} ${f(y - 29)} Z`, '#6a2c34', { stroke: null, op: 0.7 });
  S.path(`M${f(x - hw + 5)} ${f(y - 3)} V${f(y - 26)} M${f(x - 9)} ${f(y - 3)} V${f(y - 26)} M${f(x + 7)} ${f(y - 3)} V${f(y - 26)}`, null, { stroke: 'rgba(43,26,16,.5)', sw: 1.4, cap: 'butt' });
  // Ausschank: warmes Fenster mit Tresen und Tassen
  S.rect(x - 15, y - 25, 30, 14, 2, C.light, { stroke: INK, sw: 2.3 });
  S.rect(x - 15, y - 15, 30, 4, 0, C.lightD, { op: 0.85 });
  S.rect(x - 18, y - 12, 36, 6, 2, C.wood, { stroke: INK, sw: 2 });
  [-9, 0, 9].forEach((px, i) => { S.rect(px + x - 3.4, y - 20 + i % 2 * 1, 6.8, 8, 1.6, i === 1 ? '#ffd9c0' : C.pink, { stroke: INK, sw: 1.4 }); S.path(`M${f(x + px + 3.2)} ${f(y - 17)} q3.6 0 3.6 2.6 t-3.6 2.6`, null, { stroke: INK, sw: 1.3 }); });
  S.lights.fenster.push({ x: f(x), y: f(y - 18), w: 30, h: 14 });
  // Dach: schiefer Zipfel, Schnee, Zuckerstreifen
  const rl = x - hw - 6, rr = x + hw + 6, ey = y - 29;
  S.path(`M${f(rl)} ${f(ey)} Q${f(x - 12)} ${f(ey - 8)} ${f(x + 6)} ${f(ey - 24)} Q${f(x + 16)} ${f(ey - 10)} ${f(rr)} ${f(ey)} Q${f(x)} ${f(ey + 4)} ${f(rl)} ${f(ey)} Z`, C.green, { sw: 2.8 });
  S.path(`M${f(x + 6)} ${f(ey - 24)} Q${f(x + 16)} ${f(ey - 10)} ${f(rr)} ${f(ey)} Q${f(x + 8)} ${f(ey + 2)} ${f(x + 4)} ${f(ey - 1)} Q${f(x + 10)} ${f(ey - 10)} ${f(x + 6)} ${f(ey - 24)} Z`, C.greenD, { stroke: null });
  S.path(`M${f(x - 12)} ${f(ey - 6)} Q${f(x - 4)} ${f(ey - 12)} ${f(x + 1)} ${f(ey - 5)} M${f(x - 2)} ${f(ey - 13)} Q${f(x + 3)} ${f(ey - 16)} ${f(x + 6)} ${f(ey - 11)}`, null, { stroke: C.light, sw: 2 });
  S.path(`M${f(x + 1)} ${f(ey - 19)} Q${f(x + 6)} ${f(ey - 29)} ${f(x + 11)} ${f(ey - 19)} Q${f(x + 8)} ${f(ey - 15)} ${f(x + 5)} ${f(ey - 17)} Q${f(x + 2)} ${f(ey - 15)} ${f(x + 1)} ${f(ey - 19)} Z`, C.snow, { sw: 1.8 });
  S.ell(rl + 6, ey - 0.5, 6, 3, C.snow, { stroke: INK, sw: 1.5 }); S.ell(rr - 6, ey - 0.5, 6, 3, C.snow, { stroke: INK, sw: 1.5 });
  // Tassen-Schild und Dampf
  S.circ(x - hw + 3, y - 38, 7, '#ffd9c0', { stroke: INK, sw: 2 }); S.circ(x - hw + 3, y - 38, 3.5, C.redD, { stroke: null });
  S.lights.kamine.push({ x: f(x + 6), y: f(ey - 28) });
  S.circ(x + 8, ey - 30, 3, C.white, { op: 0.9 }); S.circ(x + 12, ey - 38, 4, C.white, { op: 0.75 });
  const bx = [x - hw + 4, x - 6, x + 6, x + hw - 4], cs = [C.bulbR, C.light, C.bulbG, C.bulbB];
  bx.forEach((px, i) => { const by = ey + 6; S.circ(px, by, 2, cs[i], { stroke: INK, sw: 1.1 }); S.lights.ketten.push({ x: f(px), y: f(by), c: cs[i] }); });
}

// ---- Haus (neu): bunte Wand, schiefes Dach mit Schnee und Eiszapfen, leuchtende Fenster, Kranz an der Tür ----
export const WALLS_OLD = { plum: [C.plum, C.plumD], teal: [C.teal, C.tealD], mustard: [C.mustard, C.mustD], rose: [C.rose, C.roseD], blue: [C.blueL, '#6f9fc6'], green: [C.pist, C.pistD] }; // Sahne, Minze, Honig, Himbeere, Himmel, Pistazie
export const ROOFS_OLD = { red: ['#d4506e', '#9e334f', '#ea7d94'], blue: ['#7b4a32', '#54301f', '#9c6446'], green: ['#4fb59b', '#2f8a77', '#7fd3bb'], plum: ['#d8903c', '#a8681e', '#f0b868'] }; // Himbeere, Schokolade, Minze, Karamell
export function house2(S, o, rnd) {
  const { x, y, w, H, R, wall = WALLS.plum, roof = ROOFS.red, floors = 1, door = true, chimney = true, wreath = false, lit = 0.9, smoke = false, lean = 0, lod = false } = o;
  const xl = x - w / 2, xr = x + w / 2, yt = y - H, ex = 7, j = (a) => (rnd() - 0.5) * a;
  const ax = x + lean, ay = yt - R, lx = xl - ex, rx = xr + ex, ey = yt + 3;
  if (!lod) S.shadow(x + 6, y + 1, w * 0.62, 4);
  if (!lod && lit > 0.5) pool(S, x, y + 5, w * 0.8, 9, C.sun, 1.1);
  if (chimney && !lod) {
    const cx = x + w * 0.26, cw = 10, ctop = yt - R * 0.72 - 9;
    S.rect(cx - cw / 2, ctop, cw, R * 0.72 * 0.62 + 9, 1.5, C.redD, { stroke: INK, sw: 2.3 });
    S.ell(cx, ctop, cw / 2 + 2.2, 3, C.snow, { stroke: INK, sw: 1.8 });
    if (smoke) S.lights.kamine.push({ x: f(cx), y: f(ctop - 4) });
  }
  S.path(`M${f(xl)} ${f(y)} Q${f(xl - 1.5 + j(1))} ${f(y - H / 2)} ${f(xl + 0.6)} ${f(yt)} L${f(xr - 0.6)} ${f(yt)} Q${f(xr + 1.5 + j(1))} ${f(y - H / 2)} ${f(xr)} ${f(y)} Z`, wall[0], { sw: 3 });
  S.path(`M${f(x + w * 0.2)} ${f(y - 1.5)} L${f(xr - 1.8)} ${f(y - 1.5)} Q${f(xr + 0.2)} ${f(y - H / 2)} ${f(xr - 1.2)} ${f(yt + 1)} L${f(x + w * 0.2)} ${f(yt + 1)} Z`, wall[1], { stroke: null, op: 0.75 });
  if (!lod) S.rect(xl + 1, y - 4.5, w - 2, 3.5, 0, 'rgba(43,26,16,.28)', { stroke: null });
  const fh = H / floors;
  if (!lod) {
    const beams = [];
    for (let k = 1; k < floors; k++) beams.push(`M${f(xl + 1)} ${f(y - fh * k)} H${f(xr - 1)}`);
    const posts = Math.max(2, Math.round(w / 34));
    for (let k = 0; k <= posts; k++) { const px = xl + 3 + (w - 6) * k / posts; beams.push(`M${f(px)} ${f(y - 2)} V${f(yt + 1)}`); }
    S.path(beams.join(''), null, { stroke: 'rgba(43,26,16,.55)', sw: 2.4, cap: 'butt' });
  }
  const winW = 13, winH = Math.min(17, fh * 0.42), cols = Math.max(1, Math.round(w / 30));
  for (let fl = 0; fl < floors; fl++) {
    const fy = y - fh * fl;
    for (let c = 0; c < cols; c++) {
      const cx = xl + w * (c + 0.5) / cols;
      if (fl === 0 && door && c === Math.floor(cols / 2) && cols % 2 === 1) {
        const dw = 14, dh = Math.min(26, fh * 0.62);
        S.path(`M${f(cx - dw / 2)} ${f(y)} V${f(y - dh + 6)} Q${f(cx - dw / 2)} ${f(y - dh)} ${f(cx)} ${f(y - dh)} Q${f(cx + dw / 2)} ${f(y - dh)} ${f(cx + dw / 2)} ${f(y - dh + 6)} V${f(y)} Z`, roof[0], { sw: 2.5 });
        S.circ(cx + 3.6, y - dh * 0.42, 1.4, C.light);
        if (wreath && !lod) { S.ell(cx, y - dh * 0.62, 4.6, 4.2, 'none', { stroke: INK, sw: 5.6 }); S.ell(cx, y - dh * 0.62, 4.6, 4.2, 'none', { stroke: C.pine, sw: 3.2 }); S.circ(cx, y - dh * 0.62 + 4.2, 1.8, C.red, { stroke: INK, sw: 1 }); }
        continue;
      }
      const isLit = rnd() < lit, wy = fy - fh * 0.5 - winH / 2, wx = cx - winW / 2;
      if (!lod && w > 100) { S.rect(wx - 5.5, wy, 4.4, winH, 1, roof[1], { stroke: INK, sw: 1.5 }); S.rect(wx + winW + 1.1, wy, 4.4, winH, 1, roof[1], { stroke: INK, sw: 1.5 }); }
      if (isLit && !lod) { halo(S, cx, wy + winH / 2, 20, C.sun, 1.7); }
      S.rect(wx, wy, winW, winH, 2.2, isLit ? C.light : C.winOff, { stroke: INK, sw: 2.3 });
      if (isLit && !lod) S.rect(wx + 1.2, wy + winH * 0.55, winW - 2.4, winH * 0.45 - 1.2, 1.2, C.lightD, { op: 0.8, stroke: null });
      if (!lod) S.path(`M${f(cx)} ${f(wy + 1)} V${f(wy + winH - 1)} M${f(wx + 1)} ${f(wy + winH * 0.45)} H${f(wx + winW - 1)}`, null, { stroke: INK, sw: 1.4, cap: 'butt' });
      if (!lod) S.ell(cx, wy - 0.5, winW * 0.62, 2.2, C.snow, { stroke: INK, sw: 1.3 });
      if (isLit && x > -330 && x < 1230) S.lights.fenster.push({ x: f(cx), y: f(wy + winH / 2), w: winW, h: f(winH) });
    }
  }
  // Dach: schiefer Kegel mit geschwungenen Kanten
  S.path(`M${f(lx)} ${f(ey)} Q${f((lx + ax) / 2 - 3)} ${f((ey + ay) / 2 - 2)} ${f(ax)} ${f(ay)} Q${f((rx + ax) / 2 + 3)} ${f((ey + ay) / 2 - 2)} ${f(rx)} ${f(ey)} Q${f(x)} ${f(ey + 5)} ${f(lx)} ${f(ey)} Z`, roof[0], { sw: 3 });
  S.path(`M${f(ax)} ${f(ay + 1)} Q${f((rx + ax) / 2 + 2)} ${f((ey + ay) / 2 - 1)} ${f(rx - 1.5)} ${f(ey - 0.5)} Q${f(x + 4)} ${f(ey + 3)} ${f(ax)} ${f(ey + 2)} Z`, roof[1], { stroke: null });
  if (false) {
    const rows = Math.max(1, Math.floor(R / 12)); let tiles = '';
    for (let k = 1; k <= rows; k++) { const t = k / (rows + 1), y0 = ay + (ey - ay) * t, hw = (w / 2 + ex) * t; tiles += `M${f(ax - hw + 3)} ${f(y0 + 1)} Q${f(ax)} ${f(y0 + 5)} ${f(ax + hw - 3)} ${f(y0 + 1)}`; }
    S.path(tiles, null, { stroke: 'rgba(43,26,16,.32)', sw: 1.3 });
  }
  const t0 = 0.58, pL = [ax + (lx - ax) * t0, ay + (ey - ay) * t0], pR = [ax + (rx - ax) * t0, ay + (ey - ay) * t0];
  S.path(`M${f(ax)} ${f(ay - 1.5)} L${f(pL[0])} ${f(pL[1])} Q${f(pL[0] + (ax - pL[0]) * 0.3)} ${f(pL[1] + 7)} ${f(ax - (ax - pL[0]) * 0.45)} ${f(pL[1] + 2.5)} Q${f(ax - 4)} ${f(pL[1] + 9)} ${f(ax + 4)} ${f(pR[1] + 3)} Q${f(ax + (pR[0] - ax) * 0.6)} ${f(pR[1] + 9)} ${f(ax + (pR[0] - ax) * 0.8)} ${f(pR[1] + 2.5)} Q${f(pR[0] + 1)} ${f(pR[1] + 6)} ${f(pR[0])} ${f(pR[1])} Z`, C.snow, { sw: 2.3 });
  if (!lod) { S.ell(lx + 5, ey - 0.5, 6, 3, C.snow, { stroke: INK, sw: 1.6 }); S.ell(rx - 5, ey - 0.5, 6, 3, C.snow, { stroke: INK, sw: 1.6 }); }
  if (!lod) for (const ix of [lx + 14, x - w * 0.1, rx - 16]) S.path(`M${f(ix - 2)} ${f(ey + 1.5)} L${f(ix)} ${f(ey + 7 + rnd() * 3)} L${f(ix + 2)} ${f(ey + 1.5)} Z`, C.whiteD, { sw: 1.1 });
  return { lx, rx, ey, ax, ay, xl, xr, y, yt };
}
// Kleine Bodenakzente
export function shadowTuft(S, x, y, s = 1) { tuft(S, x, y, s, C.snowD); }

// ---- Turmhaus mit Uhr (neu, Haus-Variante): Rathaus-Turm als Wahrzeichen im Rand ----
export function turmhaus(S, x, y, { wall = [C.mustard, C.mustD], roof = ROOFS.red } = {}) {
  const w = 40, H = 78, R = 52, xl = x - w / 2, xr = x + w / 2, yt = y - H;
  S.shadow(x + 6, y + 1, 34, 4.5);
  S.path(`M${f(xl - 2)} ${f(y)} Q${f(xl - 3)} ${f(y - H / 2)} ${f(xl + 1)} ${f(yt)} L${f(xr - 1)} ${f(yt)} Q${f(xr + 3)} ${f(y - H / 2)} ${f(xr + 2)} ${f(y)} Z`, wall[0], { sw: 3 });
  S.path(`M${f(x + 6)} ${f(y - 1.5)} L${f(xr + 0.5)} ${f(y - 1.5)} Q${f(xr + 1.5)} ${f(y - H / 2)} ${f(xr - 1)} ${f(yt + 1)} L${f(x + 6)} ${f(yt + 1)} Z`, wall[1], { stroke: null, op: 0.75 });
  S.path(`M${f(xl)} ${f(y - 26)} H${f(xr)} M${f(xl)} ${f(y - 52)} H${f(xr)}`, null, { stroke: 'rgba(43,26,16,.5)', sw: 2 });
  S.path(`M${f(x - 7)} ${f(y)} V${f(y - 12)} Q${f(x - 7)} ${f(y - 21)} ${f(x)} ${f(y - 21)} Q${f(x + 7)} ${f(y - 21)} ${f(x + 7)} ${f(y - 12)} V${f(y)} Z`, roof[0], { sw: 2.5 });
  S.circ(x, y - 46, 12, C.snow, { stroke: INK, sw: 3 }); S.circ(x, y - 46, 8.6, C.light, { stroke: INK, sw: 1.6 });
  S.path(`M${f(x)} ${f(y - 46)} V${f(y - 52)} M${f(x)} ${f(y - 46)} L${f(x + 4.4)} ${f(y - 43.5)}`, null, { stroke: INK, sw: 2 });
  S.lights.fenster.push({ x: f(x), y: f(y - 46), w: 17, h: 17 });
  S.path(`M${f(x - 7)} ${f(yt + 12)} V${f(yt + 5)} Q${f(x - 7)} ${f(yt - 1)} ${f(x)} ${f(yt - 1)} Q${f(x + 7)} ${f(yt - 1)} ${f(x + 7)} ${f(yt + 5)} V${f(yt + 12)} Z`, C.light, { sw: 2.3 });
  S.lights.fenster.push({ x: f(x), y: f(yt + 6), w: 14, h: 13 });
  S.path(`M${f(x)} ${f(yt)} V${f(yt + 10)}`, null, { stroke: INK, sw: 1.5 });
  const lx = xl - 7, rx = xr + 7, ey = yt + 3, ax = x + 3, ay = yt - R;
  S.path(`M${f(lx)} ${f(ey)} Q${f(x - 12)} ${f(ey - R * 0.55)} ${f(ax)} ${f(ay)} Q${f(x + 12)} ${f(ey - R * 0.55)} ${f(rx)} ${f(ey)} Q${f(x)} ${f(ey + 5)} ${f(lx)} ${f(ey)} Z`, roof[0], { sw: 3 });
  S.path(`M${f(ax)} ${f(ay + 1)} Q${f(x + 12)} ${f(ey - R * 0.55)} ${f(rx - 1.5)} ${f(ey - 0.5)} Q${f(x + 4)} ${f(ey + 3)} ${f(ax)} ${f(ey + 2)} Z`, roof[1], { stroke: null });
  S.path(`M${f(ax)} ${f(ay - 1)} L${f(ax - 8)} ${f(ay + 20)} Q${f(ax - 3)} ${f(ay + 27)} ${f(ax + 1)} ${f(ay + 21)} Q${f(ax + 5)} ${f(ay + 27)} ${f(ax + 8)} ${f(ay + 20)} Z`, C.snow, { sw: 2 });
  S.ell(lx + 5, ey - 0.5, 6, 3, C.snow, { stroke: INK, sw: 1.6 }); S.ell(rx - 5, ey - 0.5, 6, 3, C.snow, { stroke: INK, sw: 1.6 });
  S.path(`M${f(ax)} ${f(ay)} V${f(ay - 11)}`, null, { stroke: INK, sw: 3 });
  S.circ(ax, ay - 12, 3.6, C.light, { stroke: INK, sw: 2 });
}

export const WALLS = { plum: [C.plum, C.plumD], teal: [C.teal, C.tealD], mustard: [C.mustard, C.mustD], rose: [C.rose, C.roseD], blue: ['#5f6f7c', '#445260'], green: [C.pist, C.pistD] }; // Wein, Moos, Eiche, Pflaume, Schiefer, Kiefer
export const ROOFS = { red: ['#9a4a32', '#6a2e20', '#c06a48'], blue: ['#4a4458', '#322e40', '#6a647a'], green: ['#2e5a46', '#1e3e30', '#4a7a62'], plum: ['#6a4a34', '#4a3322', '#8a6a50'] }; // Rost, Schiefer, Kiefer, Rinde
