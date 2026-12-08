import { C, INK, f, tileX, tileY, tc, pl, rng, tuft, girlande } from './lib.mjs';

export const PATH_A = '-1,2 0,2 1,2 2,2 3,2 3,3 3,4 3,5 3,6 4,6 5,6 6,6 7,6 8,6 9,6 10,6 11,6 12,6 13,6 14,6 15,6 15,7 15,8 15,9 16,9 17,9 18,9 18,10 18,11 19,11 20,11';
export const PATH_B = '-1,11 0,11 1,11 2,11 3,11 4,11 5,11 6,11 7,11 8,11 9,11 9,10 9,9 9,8 9,7 9,6 9,5 9,4 9,3 9,2 10,2 11,2 12,2 13,2 14,2 15,2 16,2 16,3 17,3 18,3 19,3 20,3';
const parse = (s) => s.split(' ').map((p) => p.split(',').map(Number));
export const WAY_A = parse(PATH_A), WAY_B = parse(PATH_B);
// Eckpunkte (Kachelmitten) mit langem Auslauf links und rechts bis weit über den Bildrand
function corners(way, extL = 1400, extR = 1400) {
  const pts = way.map(tc);
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1]; if ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) !== 0) out.push(b); }
  out.push(pts[pts.length - 1]);
  out[0] = [out[0][0] - extL, out[0][1]];
  out[out.length - 1] = [out[out.length - 1][0] + extR, out[out.length - 1][1]];
  return out;
}
export const LINE_A = corners(WAY_A), LINE_B = corners(WAY_B);
export const pathBlocked = (x, y, pad = 0) => [LINE_A, LINE_B].some((L) => L.some((p, i) => { if (!i) return false; const q = L[i - 1]; const x0 = Math.min(p[0], q[0]) - 20 - pad, x1 = Math.max(p[0], q[0]) + 20 + pad, y0 = Math.min(p[1], q[1]) - 20 - pad, y1 = Math.max(p[1], q[1]) + 20 + pad; return x >= x0 && x <= x1 && y >= y0 && y <= y1; }));
export const inField = (x, y, pad = 0) => x > 50 - pad && x < 850 + pad && y > 50 - pad && y < 610 + pad;

// Boden: ruhige Grundfarbe, große weiche Flecken, Schneehäufchen und Funkeln (Feld sparsam)
export function ground(S, { X0 = -900, X1 = 1800, Y0 = -400, Y1 = 1000, seed = 7 } = {}) {
  const r = rng(seed);
  S.rect(X0, Y0, X1 - X0, Y1 - Y0, 0, C.snow);
  for (let i = 0; i < 110; i++) {
    const x = X0 + r() * (X1 - X0), y = Y0 + r() * (Y1 - Y0), rx = 40 + r() * 90, ry = 22 + r() * 46;
    const k = r();
    S.ell(x, y, rx, ry, k < 0.5 ? C.snow2 : k < 0.8 ? C.shade : C.white, { op: k < 0.5 ? 0.42 : k < 0.8 ? 0.22 : 0.7 });
  }
}
export function groundDots(S, seed = 11) {
  const r = rng(seed);
  for (let i = 0; i < 380; i++) {
    const x = -520 + r() * 1960, y = -150 + r() * 960;
    if (pathBlocked(x, y, 6)) continue;
    const inF = inField(x, y);
    const k = r();
    if (inF && k > 0.55) continue; // im Feld nur wenig
    if (k < 0.34) tuft(S, x, y, 0.75 + r() * 0.5);
    else if (k < 0.7) S.circ(x, y, 1.1 + r() * 0.9, '#ffffff');
    else if (k < 0.85) S.circ(x, y, 1.2, '#bff0ff');
    else S.path(`M${f(x - 3)} ${f(y)} H${f(x + 3)} M${f(x)} ${f(y - 3)} V${f(y + 3)}`, null, { stroke: '#ffffff', sw: 1.2, cap: 'round' });
  }
}

// Weg: Kontur auf beiden Kanten, gestampfter Schnee mit warmem Pflaster, gestrichelte Mittelspur; Marktplatz-Pflaster
export function roads(S, { seed = 5 } = {}) {
  const r = rng(seed);
  const dA = pl(LINE_A), dB = pl(LINE_B);
  S.path(dA, null, { stroke: INK, sw: 47 }); S.path(dB, null, { stroke: INK, sw: 47 });
  const plazaD = plaza(S, r);
  for (const d of [dA, dB]) S.path(d, null, { stroke: C.pathD, sw: 40 });
  for (const d of [dA, dB]) S.path(d, null, { stroke: C.path, sw: 33 });
  // Pflastersteine und Schneereste, ganz innerhalb der Kontur
  for (const L of [LINE_A, LINE_B]) {
    for (let i = 1; i < L.length; i++) {
      const [x0, y0] = L[i - 1], [x1, y1] = L[i];
      const len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len, nx = -uy, ny = ux;
      for (let t = 4; t < len; t += 9.5) {
        const off = (r() - 0.5) * 27;
        const px = x0 + ux * t + nx * off, py = y0 + uy * t + ny * off;
        const k = r();
        if (k < 0.42) S.ell(px, py, 2.6 + r() * 2, 1.7 + r() * 1.2, C.pathL, { op: 0.75 });
        else if (k < 0.74) S.ell(px, py, 2.2 + r() * 1.8, 1.5 + r(), C.pathD, { op: 0.55 });
        else if (k < 0.82) S.ell(px, py, 4 + r() * 3, 2 + r() * 1.5, C.white, { op: 0.8 });
      }
      // Mittelspur
    }
  }
  for (const d of [dA, dB]) S.path(d, null, { stroke: C.pathL, sw: 2, dash: '7 9', cap: 'butt', op: 0.9 });
  // Platzfläche über den Wegbändern (Kontur außen bleibt, Wege laufen durch die Öffnungen)
  S.path(plazaD, C.pathL, { stroke: null }); S.path(plazaD, null, { stroke: C.pathL, sw: 0 });
  cobbles(S, r);
}
const PZ = [430, 310];
export const PLAZA = { h: 53, k: 26 };
function plaza(S, r) {
  // Marktplatz: gerundetes Viereck (gut 2,5 Kacheln), leicht schief, mit Pflaster
  const [cx, cy] = PZ, h = PLAZA.h, k = PLAZA.k, j = () => (r() - 0.5) * 2.4;
  const d = `M${f(cx - h + k)} ${f(cy - h + j())} L${f(cx + h - k)} ${f(cy - h + j())} Q${f(cx + h + j())} ${f(cy - h)} ${f(cx + h)} ${f(cy - h + k)} L${f(cx + h + j())} ${f(cy + h - k)} Q${f(cx + h)} ${f(cy + h + j())} ${f(cx + h - k)} ${f(cy + h)} L${f(cx - h + k)} ${f(cy + h + j())} Q${f(cx - h + j())} ${f(cy + h)} ${f(cx - h)} ${f(cy + h - k)} L${f(cx - h + j())} ${f(cy - h + k)} Q${f(cx - h)} ${f(cy - h + j())} ${f(cx - h + k)} ${f(cy - h)} Z`;
  S.path(d, C.pathL, { sw: 3 });
  S.path(d, null, { stroke: C.pathD, sw: 3, op: 0.35 });
  return d;
}
function cobbles(S, r) {
  // Pflaster auf dem Platz: versetzte Reihen, leicht unregelmäßig
  let row = 0;
  const q = PLAZA.h - 9;
  for (let y = PZ[1] - q; y <= PZ[1] + q; y += 10.5, row++) {
    for (let x = PZ[0] - q - 2 + (row % 2) * 6.5; x <= PZ[0] + q + 2; x += 13) {
      const dx = x - PZ[0], dy = y - PZ[1];
      if (Math.abs(dx) > q || Math.abs(dy) > q || (Math.abs(dx) > q - 10 && Math.abs(dy) > q - 10)) continue;
      const k = r();
      S.ell(x + (r() - 0.5) * 2, y + (r() - 0.5) * 2, 5 + r() * 0.8, 3.5 + r() * 0.5, k < 0.45 ? C.path : k < 0.8 ? C.pathL : C.pathD, { op: 0.85, stroke: 'rgba(43,26,16,.38)', sw: 1 });
    }
  }
}

// ---- Weihnachtsbaum auf dem Marktplatz: Fuß an der Ecke von [10,5] (450|290), 2 Kacheln hoch ----
export function xmasTree(S, S2 = null) {
  const x = 452, y = 292;
  S.shadow(x + 3, y + 1, 26, 5);
  S.rect(x - 4.5, y - 11, 9, 11, 1.5, C.trunk, { stroke: INK, sw: 2.5 });
  const tiers = [[y - 8, 27, 29], [y - 27, 22, 26], [y - 44, 17, 22], [y - 59, 11, 19]]; // [Basis y, halbe Breite, Höhe]
  tiers.forEach(([by, hw, h], i) => {
    const ty = by - h;
    S.path(`M${f(x)} ${f(ty)} Q${f(x - hw * 0.45)} ${f(ty + h * 0.55)} ${f(x - hw)} ${f(by)} Q${f(x)} ${f(by + 4)} ${f(x + hw)} ${f(by)} Q${f(x + hw * 0.45)} ${f(ty + h * 0.55)} ${f(x)} ${f(ty)} Z`, C.pine, { sw: 2.8 });
    S.path(`M${f(x + 1)} ${f(ty + 2)} Q${f(x + hw * 0.45)} ${f(ty + h * 0.55)} ${f(x + hw - 1)} ${f(by - 0.5)} Q${f(x + hw * 0.4)} ${f(by + 2.5)} ${f(x + 1)} ${f(by + 2.5)} Z`, C.pineL, { stroke: null, op: 0.0 });
    S.path(`M${f(x + 1)} ${f(ty + 3)} Q${f(x + hw * 0.4)} ${f(ty + h * 0.55)} ${f(x + hw - 1.5)} ${f(by - 1)} Q${f(x + hw * 0.5)} ${f(by + 2)} ${f(x + 1)} ${f(by + 2.4)} Z`, '#1d4a40', { stroke: null });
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
  const [cx, cy0] = tc(tile), by = tileY(tile[1]) + 37;
  const cols = variant ? [[C.pine, C.light], [C.red, C.white], [C.dusk, C.white]] : [[C.red, C.white], [C.pine, C.light], [C.dusk, C.light]];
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
  const [cx] = tc(tile), by = tileY(tile[1]) + 37;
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
  S.path(`M${f(cx)} ${f(by - 41.5)} L${f(cx + 6.5)} ${f(by - 40)} L${f(cx)} ${f(by - 38.8)} Z`, C.red, { sw: 1.3 });
  S.circ(cx, by - 16, 1.4, INK); S.circ(cx, by - 9, 1.4, INK);
  S.path(`M${f(cx - 11)} ${f(by - 25)} L${f(cx - 22)} ${f(by - 33)} M${f(cx - 18)} ${f(by - 30)} L${f(cx - 20.5)} ${f(by - 36)} M${f(cx + 11)} ${f(by - 25)} L${f(cx + 21)} ${f(by - 29)} M${f(cx + 17)} ${f(by - 27.5)} L${f(cx + 20)} ${f(by - 33)}`, null, { stroke: INK, sw: 3.4 });
  S.path(`M${f(cx - 11)} ${f(by - 25)} L${f(cx - 22)} ${f(by - 33)} M${f(cx + 11)} ${f(by - 25)} L${f(cx + 21)} ${f(by - 29)}`, null, { stroke: C.trunk, sw: 1.6 });
}

// ---- Lebkuchenhaus (Kachel [2,9]) ----
export function gingerHouse(S, tile) {
  const [cx] = tc(tile), by = tileY(tile[1]) + 37;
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

// ---- Tiefe im Boden: Schneewehen mit scharfer Kante und blauem Schattensaum (wie die hellen Wiesenflecken der Referenzen) ----
export function drifts(S, seed = 41, n = 90) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = -640 + r() * 2300, y = -200 + r() * 940;
    const inF = inField(x, y, 10);
    if (inF && r() < 0.6) continue;
    if (pathBlocked(x, y, inF ? 46 : 30)) continue;
    const rx = (inF ? 22 : 30) + r() * (inF ? 22 : 50), ry = rx * (0.28 + r() * 0.14);
    S.ell(x + 2, y + ry * 0.35, rx, ry, C.shade, { op: 0.42 });
    S.ell(x, y, rx, ry, C.white, { op: 1 });
    S.path(`M${f(x - rx * 0.55)} ${f(y - ry * 0.3)} Q${f(x)} ${f(y - ry * 0.95)} ${f(x + rx * 0.5)} ${f(y - ry * 0.35)}`, null, { stroke: C.snow2, sw: 1.4, op: 0.9 });
  }
}
// Schneewülste an beiden Außenkanten der Wege (zeigt Tiefe, bleibt klein)
export function pathEdges(S, seed = 17) {
  const r = rng(seed);
  const segDist = (x, y, p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - (p[0] + t * dx), y - (p[1] + t * dy)); };
  const near = (x, y) => Math.min(...[LINE_A, LINE_B].flatMap((L) => L.slice(1).map((q, i) => segDist(x, y, L[i], q))));
  for (const L of [LINE_A, LINE_B]) for (let i = 1; i < L.length; i++) {
    const [x0, y0] = L[i - 1], [x1, y1] = L[i], len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len;
    for (let t = 6; t < len; t += 13 + r() * 12) for (const side of [-1, 1]) {
      if (r() < 0.45) continue;
      const off = 23 + r() * 2.2, px = x0 + ux * t - uy * off * side, py = y0 + uy * t + ux * off * side;
      if (near(px, py) < 23) continue;
      if (Math.abs(px - PZ[0]) < 60 && Math.abs(py - PZ[1]) < 60) continue;
      const rx = 4 + r() * 4;
      S.ell(px, py + 1.6, rx, 2.6, C.shade, { op: 0.6 });
      S.ell(px, py, rx, 2.7, C.white, { stroke: INK, sw: 1.1 });
    }
  }
}
// Kleinteile im Rand: Schneehaufen, Holzstapel, Schlitten, Fass, Kistenstapel
export function filler(S, kind, x, y, s = 1) {
  const e = (cx, cy, rx, ry, fill, o) => S.ell(x + cx * s, y + cy * s, rx * s, ry * s, fill, o);
  if (kind === 'mound') {
    S.shadow(x + 2, y + 1, 16 * s, 3.5);
    S.path(`M${f(x - 15 * s)} ${f(y)} Q${f(x - 12 * s)} ${f(y - 13 * s)} ${f(x)} ${f(y - 12 * s)} Q${f(x + 13 * s)} ${f(y - 12 * s)} ${f(x + 15 * s)} ${f(y)} Q${f(x)} ${f(y + 3 * s)} ${f(x - 15 * s)} ${f(y)} Z`, C.white, { sw: 2.2 });
    S.path(`M${f(x + 3 * s)} ${f(y - 11 * s)} Q${f(x + 13 * s)} ${f(y - 9 * s)} ${f(x + 14 * s)} ${f(y - 1)} Q${f(x + 6 * s)} ${f(y + 2)} ${f(x + 2 * s)} ${f(y + 1)} Q${f(x + 8 * s)} ${f(y - 6 * s)} ${f(x + 3 * s)} ${f(y - 11 * s)} Z`, C.shade, { stroke: null, op: 0.8 });
  } else if (kind === 'wood') {
    S.shadow(x + 2, y + 1, 17 * s, 3.4);
    const rows = [[-12, 0, 4], [-4, 0, 4], [4, 0, 4], [12, 0, 4], [-8, -7.5, 4], [0, -7.5, 4], [8, -7.5, 4], [-4, -15, 4], [4, -15, 4]];
    S.rect(x - 17 * s, y - 20 * s, 34 * s, 20 * s, 3, '#7a4d27', { stroke: INK, sw: 2.2 });
    rows.forEach(([cx, cy, r2]) => { S.circ(x + cx * s, y + (cy - 4) * s, r2 * s, '#c88a4c', { stroke: INK, sw: 1.5 }); S.circ(x + cx * s, y + (cy - 4) * s, r2 * 0.4 * s, '#8a5326'); });
    S.path(`M${f(x - 18 * s)} ${f(y - 20 * s)} Q${f(x - 6 * s)} ${f(y - 27 * s)} ${f(x + 4 * s)} ${f(y - 22 * s)} Q${f(x + 12 * s)} ${f(y - 27 * s)} ${f(x + 18 * s)} ${f(y - 20 * s)} Q${f(x)} ${f(y - 17 * s)} ${f(x - 18 * s)} ${f(y - 20 * s)} Z`, C.white, { sw: 1.8 });
  } else if (kind === 'sled') {
    S.shadow(x, y + 1, 18 * s, 3);
    S.path(`M${f(x - 16 * s)} ${f(y - 3)} H${f(x + 14 * s)} Q${f(x + 20 * s)} ${f(y - 3)} ${f(x + 19 * s)} ${f(y - 9 * s)}`, null, { stroke: INK, sw: 4 });
    S.path(`M${f(x - 16 * s)} ${f(y - 3)} H${f(x + 14 * s)} Q${f(x + 20 * s)} ${f(y - 3)} ${f(x + 19 * s)} ${f(y - 9 * s)}`, null, { stroke: C.pathL, sw: 1.4 });
    S.rect(x - 14 * s, y - 11 * s, 28 * s, 6 * s, 2, C.red, { stroke: INK, sw: 2.2 });
    S.path(`M${f(x - 9 * s)} ${f(y - 5 * s)} V${f(y - 3)} M${f(x + 9 * s)} ${f(y - 5 * s)} V${f(y - 3)}`, null, { stroke: INK, sw: 2 });
    S.rect(x - 8 * s, y - 17 * s, 9 * s, 7 * s, 1.5, C.pine, { stroke: INK, sw: 2 }); S.path(`M${f(x - 3.5 * s)} ${f(y - 17 * s)} V${f(y - 10 * s)}`, null, { stroke: C.light, sw: 1.8, cap: 'butt' });
    S.rect(x + 2 * s, y - 15 * s, 8 * s, 5 * s, 1.5, C.dusk, { stroke: INK, sw: 2 });
  } else if (kind === 'barrel') {
    S.shadow(x + 1, y + 1, 11 * s, 2.8);
    S.path(`M${f(x - 9 * s)} ${f(y)} Q${f(x - 12 * s)} ${f(y - 9 * s)} ${f(x - 9 * s)} ${f(y - 18 * s)} H${f(x + 9 * s)} Q${f(x + 12 * s)} ${f(y - 9 * s)} ${f(x + 9 * s)} ${f(y)} Z`, '#c88a4c', { sw: 2.4 });
    S.path(`M${f(x - 10.5 * s)} ${f(y - 5.5 * s)} Q${f(x)} ${f(y - 2)} ${f(x + 10.5 * s)} ${f(y - 5.5 * s)} M${f(x - 10.5 * s)} ${f(y - 13 * s)} Q${f(x)} ${f(y - 10 * s)} ${f(x + 10.5 * s)} ${f(y - 13 * s)}`, null, { stroke: INK, sw: 1.8 });
    S.path(`M${f(x - 10 * s)} ${f(y - 18 * s)} Q${f(x - 4 * s)} ${f(y - 23 * s)} ${f(x + 1)} ${f(y - 20 * s)} Q${f(x + 7 * s)} ${f(y - 23 * s)} ${f(x + 10 * s)} ${f(y - 18 * s)} Q${f(x)} ${f(y - 15.5 * s)} ${f(x - 10 * s)} ${f(y - 18 * s)} Z`, C.white, { sw: 1.7 });
  } else if (kind === 'crates') {
    S.shadow(x + 2, y + 1, 17 * s, 3.2);
    const cr = (cx, cy, w, h) => { S.rect(cx, cy, w, h, 1.5, '#c88a4c', { stroke: INK, sw: 2.2 }); S.path(`M${f(cx + 2)} ${f(cy + 2)} L${f(cx + w - 2)} ${f(cy + h - 2)} M${f(cx + w - 2)} ${f(cy + 2)} L${f(cx + 2)} ${f(cy + h - 2)}`, null, { stroke: '#8a5326', sw: 1.6 }); };
    cr(x - 17 * s, y - 13 * s, 16 * s, 13 * s); cr(x - 0 * s, y - 11 * s, 14 * s, 11 * s); cr(x - 12 * s, y - 25 * s, 14 * s, 12 * s);
    S.path(`M${f(x - 13 * s)} ${f(y - 25 * s)} Q${f(x - 8 * s)} ${f(y - 31 * s)} ${f(x - 3 * s)} ${f(y - 27 * s)} Q${f(x)} ${f(y - 30 * s)} ${f(x + 1 * s)} ${f(y - 25 * s)} Z`, C.white, { sw: 1.6 });
  }
}
