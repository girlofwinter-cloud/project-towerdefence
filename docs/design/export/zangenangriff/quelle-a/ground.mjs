import { C, INK, f, rng, tc, tuft, leafDot, pool, halo } from './lib.mjs';

export const WP_U = [[-1, 2], [5, 2], [5, 5], [10, 5], [10, 7]];
export const WP_L = [[-1, 12], [3, 12], [3, 9], [10, 9], [10, 7]];
export const WP_T = [[10, 7], [15, 7], [15, 2], [18, 2], [18, 12], [20, 12]];
export const GATE_X = 906; // Ende des Wegs an der Tür des Torhauses
function centerline(wp, x0, x1) {
  const P = wp.map(tc); if (x0 !== null) P[0] = [x0, P[0][1]]; if (x1 !== null) P[P.length - 1] = [x1, P[P.length - 1][1]];
  const R = 24, out = [];
  const step = (x) => (x > -420 && x < 1320 ? 12 : 60);
  let cur = P[0];
  for (let i = 1; i < P.length; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1];
    const d0 = [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])];
    const endPt = c ? [b[0] - d0[0] * R, b[1] - d0[1] * R] : b;
    const len = Math.hypot(endPt[0] - cur[0], endPt[1] - cur[1]), dx = (endPt[0] - cur[0]) / (len || 1), dy = (endPt[1] - cur[1]) / (len || 1);
    for (let t = 0; t < len;) { out.push([cur[0] + dx * t, cur[1] + dy * t]); t += step(cur[0] + dx * t); }
    if (!c) { out.push([b[0], b[1]]); break; }
    const d1 = [Math.sign(c[0] - b[0]), Math.sign(c[1] - b[1])];
    const A = endPt, B = [b[0] + d1[0] * R, b[1] + d1[1] * R], Cc = [A[0] + d1[0] * R, A[1] + d1[1] * R];
    for (let k = 0; k <= 5; k++) { const th = (k / 5) * Math.PI / 2, u = Math.cos(th), v = Math.sin(th); out.push([Cc[0] - d1[0] * R * u + d0[0] * R * v, Cc[1] - d1[1] * R * u + d0[1] * R * v]); }
    cur = B;
  }
  return out;
}
export const LINES = () => [centerline(WP_U, -700, null), centerline(WP_L, -700, null), centerline(WP_T, null, GATE_X)];
function edges(pts, seed, extra = 0, taper = null, hwBase = 20) {
  const r = rng(seed), ph = Array.from({ length: 6 }, () => r() * 6.28);
  const n = pts.length, s = [0];
  for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = s[n - 1];
  const am = (si) => (taper === 'end' ? Math.min(1, (tot - si) / 55) : taper === 'start' ? Math.min(1, si / 55) : 1);
  const hw = (si, k) => hwBase + am(si) * (1.9 * Math.sin(si / 43 + ph[k]) + 1.2 * Math.sin(si / 17 + ph[k + 1]) + 0.7 * Math.sin(si / 7.3 + ph[k + 2]));
  const L = [], Rr = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], tl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / tl, ty = (b[1] - a[1]) / tl;
    L.push([pts[i][0] - ty * (hw(s[i], 0) + extra), pts[i][1] + tx * (hw(s[i], 0) + extra)]);
    Rr.push([pts[i][0] + ty * (hw(s[i], 3) + extra), pts[i][1] - tx * (hw(s[i], 3) + extra)]);
  }
  return { L, R: Rr };
}
const poly = (L, R) => `M${L.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}L${R.slice().reverse().map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;

// Boden: Herbstwiese, goldener Nachmittag. Geländearten: oben links Waldboden (Laub), unten links Geröll, rechts festgetretener Dorfanger.
export function ground(S, seed = 7) {
  const r = rng(seed), X0 = -700, X1 = 1600, Y0 = -320, Y1 = 1000;
  S.rect(X0, Y0, X1 - X0, Y1 - Y0, 0, C.g0);
  for (let i = 0; i < 90; i++) {
    const x = X0 + r() * (X1 - X0), y = Y0 + r() * (Y1 - Y0), rx = 50 + r() * 110, ry = 26 + r() * 52, k = r();
    S.ell(x, y, rx, ry, k < 0.25 ? C.gD : k < 0.55 ? C.gL : C.ochre, { op: k < 0.25 ? 0.26 : k < 0.55 ? 0.40 : 0.34 });
  }
  // Geländearten (große weiche Flächen unter allem)
  const zone = (x, y, rx, ry, c, o) => { S.ell(x, y, rx, ry, c, { op: o }); S.ell(x + 10, y - 6, rx * 0.74, ry * 0.74, c, { op: o * 0.8 }); };
  zone(-170, 80, 260, 150, '#7f8a3e', 0.46); zone(-30, 190, 140, 70, '#7f8a3e', 0.38); zone(-300, 220, 130, 80, '#6f7c34', 0.34); // Waldboden oben links
  zone(-190, 590, 270, 150, '#b8a478', 0.55); zone(-20, 690, 220, 110, '#b3a070', 0.5); zone(-330, 440, 120, 70, '#b8a478', 0.4);   // Geröll und Kies unten links
  zone(1010, 350, 270, 230, '#d4a850', 0.34); zone(1030, 560, 190, 90, '#d4a850', 0.34);                                              // Dorfanger rechts
  // goldenes Nachmittagslicht: große helle Flecken von links oben
  [[120, 60, 190, 60], [520, 110, 220, 70], [320, 330, 200, 60], [760, 300, 180, 60], [140, 470, 190, 60], [600, 540, 230, 70], [940, 200, 200, 60], [-120, 330, 160, 70]].forEach(([x, y, rx, ry]) => { S.ell(x, y, rx, ry, C.sun, { op: 0.15 }); S.ell(x + 10, y - 4, rx * 0.55, ry * 0.55, C.sun, { op: 0.15 }); });
}

// Wege: ausgetretene Pfade (unregelmäßig, weiche Ränder, wechselnde Breite), Gabelung bei [10,7]; Ränder erst, dann Füllung, damit die Vereinigung sauber ist
export function paths(S, seed = 5) {
  const r = rng(seed), lines = LINES();
  const T = ['end', 'end', 'start'];
  const inks = lines.map((cl, i) => edges(cl, 100 + i, 3.4, T[i])), rims = lines.map((cl, i) => edges(cl, 100 + i, 0.4, T[i]));
  const fills = lines.map((cl, i) => edges(cl.filter((_, k) => k % 2 === 0 || k === cl.length - 1), 300 + i, -4.2, T[i]));
  inks.forEach((e) => S.path(poly(e.L, e.R), INK, { stroke: null }));
  rims.forEach((e) => S.path(poly(e.L, e.R), C.pathRim, { stroke: null }));
  // zweiter Rand-Ton: dunkelgrüner Saum innen am Rand (Gras, das hineinragt)
  fills.forEach((e) => S.path(poly(e.L, e.R), C.pathD, { stroke: null }));
  // hellere Mitte (festgetreten) schmaler als die Füllung
  lines.forEach((cl, i) => { const e = edges(cl.filter((_, k) => k % 2 === 0 || k === cl.length - 1), 500 + i, -9, T[i]); S.path(poly(e.L, e.R), C.path, { stroke: null }); });
  // Flecken, Steinchen, Wurzeln; Fußspuren und Wagenspuren
  lines.forEach((cl, li) => {
    for (let k = 3; k < cl.length - 3; k += 4) { const [x, y] = cl[k]; if (x < -330 || x > 960) continue; S.ell(x + (r() - 0.5) * 8, y + (r() - 0.5) * 10, 8 + r() * 9, 3.5 + r() * 4, r() < 0.5 ? C.path : C.pathD, { op: 0.55 }); }
    for (let k = 2; k < cl.length - 2; k += 2) {
      const [x, y] = cl[k]; if (x < -330 || x > 940) continue;
      const [x2, y2] = cl[k + 1], tl = Math.hypot(x2 - x, y2 - y) || 1, tx = (x2 - x) / tl, ty = (y2 - y) / tl, side = (k / 2) % 2 ? 1 : -1, q = r();
      if (q < 0.30) { const ox = x - ty * 6 * side, oy = y + tx * 6 * side; S.path(`M${f(ox - tx * 3)} ${f(oy - ty * 3)} L${f(ox + tx * 3)} ${f(oy + ty * 3)}`, null, { stroke: C.pathRim, sw: 2.6, op: 0.55 }); }
      else if (q < 0.5) S.ell(x + (r() - 0.5) * 22, y + (r() - 0.5) * 22, 1.7 + r() * 1.6, 1.2 + r() * 1, r() < 0.5 ? '#f6e3b8' : '#a37e4c', { op: 0.95 });
      else if (q < 0.58) tuft(S, x + (r() - 0.5) * 20, y + (r() - 0.5) * 20, 0.7, '#8a7a3a');
    }
  });
}

// Spuren der Monster auf dem Weg und daneben: Krallenabdrücke (drei Zehen), Schleifrinnen
export function claw(S, x, y, ang = 0, s = 1, c = C.pathRim, op = 0.75) {
  const rot = (px, py) => [x + (px * Math.cos(ang) - py * Math.sin(ang)) * s, y + (px * Math.sin(ang) + py * Math.cos(ang)) * s];
  const toes = [[-5, -6], [0, -8], [5, -6]];
  toes.forEach(([tx, ty]) => { const [a, b] = rot(tx, ty), [p, q] = rot(tx * 0.4, 1); S.path(`M${f(p)} ${f(q)} L${f(a)} ${f(b)}`, null, { stroke: c, sw: 2.6 * s, op }); });
  const [px, py] = rot(0, 2); S.ell(px, py, 5 * s, 3.6 * s, c, { op: op * 0.85 });
}
export function furrow(S, x0, y0, x1, y1, o = 0.55) { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + 3; S.path(`M${f(x0)} ${f(y0)} Q${f(mx)} ${f(my)} ${f(x1)} ${f(y1)}`, null, { stroke: C.pathRim, sw: 2.2, op: o }); }

export function groundDetail(S, seed = 11, inField, blocked) {
  const r = rng(seed);
  for (let i = 0; i < 260; i++) {
    const x = -450 + r() * 1800, y = -150 + r() * 900, k = r();
    if (blocked(x, y, 8)) continue;
    const inF = inField(x, y);
    if (inF && k > 0.55) continue; // im Feld nur sparsam
    if (k < 0.34) tuft(S, x, y, 0.8 + r() * 0.5, r() < 0.5 ? C.gD : '#8a8a3a');
    else if (k < 0.55) leafDot(S, x, y, Math.floor(r() * 3));
    else if (k < 0.7) S.circ(x, y, 1.1 + r() * 0.9, '#fff2c8', { op: 0.85 });
    else if (k < 0.85) S.ell(x, y, 2.4 + r() * 2, 1.4 + r(), '#9a9aa2', { stroke: 'rgba(43,26,16,.5)', sw: 1 });
    else S.path(`M${f(x - 3)} ${f(y)} H${f(x + 3)} M${f(x)} ${f(y - 3)} V${f(y + 3)}`, null, { stroke: '#fff2c8', sw: 1.2, op: 0.9 });
  }
}
