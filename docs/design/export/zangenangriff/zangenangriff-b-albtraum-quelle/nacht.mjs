// Neue Teile des Albtraums "Fest verwüstet" (Mondnacht). Nur path, ellipse, circle, rect über Scene S aus lib-b.mjs.
import { C, INK, LIGHT, f, rng, shadow, halo, pool } from './lib-b.mjs';
const P = (d, S, fill, o) => S.path(d, fill, o);
export const anim = (S, fig, x, y, klasse, extra = {}) => { (S.anims ||= []).push({ figur: fig, x: f(x), y: f(y), klasse, ...extra }); };

// ---- Kürbislaterne (leuchtend, grinsend): Hauptlichtquelle. face 0 = Dreiecksaugen + Zackengrinsen, 1 = runde Augen + breites Grinsen, 2 = ein Auge zwinkert, 3 = Zähne ----
export function laterneKuerbis(S, x, y, rad = 7, face = 0, o = {}) {
  const { flame = true, glow = 1 } = o;
  pool(S, x, y + rad * 0.7, rad * 3.4, rad * 1.0, LIGHT.glow, 1.4 * glow);
  halo(S, x, y - 1, rad * 2.5, LIGHT.glow, 2 * glow);
  S.ell(x, y + rad * 0.78, rad * 1.02, rad * 0.3, C.shade);
  S.ell(x, y, rad, rad * 0.82, LIGHT.kb, { stroke: INK, sw: 2 });
  S.ell(x - rad * 0.2, y - rad * 0.1, rad * 0.62, rad * 0.5, LIGHT.kbL, { op: 0.85 });
  P(`M${f(x - rad * 0.5)} ${f(y - rad * 0.76)} Q${f(x - rad * 0.76)} ${f(y)} ${f(x - rad * 0.5)} ${f(y + rad * 0.74)} M${f(x + rad * 0.5)} ${f(y - rad * 0.76)} Q${f(x + rad * 0.76)} ${f(y)} ${f(x + rad * 0.5)} ${f(y + rad * 0.74)}`, S, null, { stroke: '#c0601f', sw: 1.2, op: 0.9 });
  const fc = LIGHT.core, ol = { stroke: INK, sw: 1 };
  const eye = (ex, ey, k = 1) => P(`M${f(ex - rad * 0.22 * k)} ${f(ey + rad * 0.2)} L${f(ex)} ${f(ey - rad * 0.3)} L${f(ex + rad * 0.22 * k)} ${f(ey + rad * 0.2)} Z`, S, fc, ol);
  if (face === 0) { eye(x - rad * 0.4, y - rad * 0.2); eye(x + rad * 0.4, y - rad * 0.2); }
  else if (face === 1) { S.circ(x - rad * 0.38, y - rad * 0.18, rad * 0.2, fc, { stroke: INK, sw: 1 }); S.circ(x + rad * 0.38, y - rad * 0.18, rad * 0.2, fc, { stroke: INK, sw: 1 }); }
  else if (face === 2) { eye(x - rad * 0.4, y - rad * 0.2); P(`M${f(x + rad * 0.2)} ${f(y - rad * 0.12)} Q${f(x + rad * 0.4)} ${f(y - rad * 0.38)} ${f(x + rad * 0.62)} ${f(y - rad * 0.12)}`, S, null, { stroke: fc, sw: 1.6 }); }
  else { eye(x - rad * 0.42, y - rad * 0.22, 1.2); eye(x + rad * 0.42, y - rad * 0.22, 1.2); }
  if (face === 1) P(`M${f(x - rad * 0.62)} ${f(y + rad * 0.12)} Q${f(x)} ${f(y + rad * 0.85)} ${f(x + rad * 0.62)} ${f(y + rad * 0.12)} Q${f(x)} ${f(y + rad * 0.3)} ${f(x - rad * 0.62)} ${f(y + rad * 0.12)} Z`, S, fc, ol);
  else if (face === 3) P(`M${f(x - rad * 0.6)} ${f(y + rad * 0.14)} L${f(x - rad * 0.4)} ${f(y + rad * 0.5)} L${f(x - rad * 0.2)} ${f(y + rad * 0.24)} L${f(x)} ${f(y + rad * 0.56)} L${f(x + rad * 0.2)} ${f(y + rad * 0.24)} L${f(x + rad * 0.4)} ${f(y + rad * 0.5)} L${f(x + rad * 0.6)} ${f(y + rad * 0.14)} Z`, S, fc, ol);
  else P(`M${f(x - rad * 0.6)} ${f(y + rad * 0.15)} Q${f(x)} ${f(y + rad * 0.75)} ${f(x + rad * 0.6)} ${f(y + rad * 0.15)} l${f(-rad * 0.2)} ${f(rad * 0.1)} l${f(-rad * 0.2)} ${f(-rad * 0.12)} l${f(-rad * 0.2)} ${f(rad * 0.14)} l${f(-rad * 0.2)} ${f(-rad * 0.12)} Z`, S, fc, ol);
  P(`M${f(x - 1.2)} ${f(y - rad * 0.78)} q${f(0.6)} ${f(-rad * 0.4)} ${f(2.6)} ${f(-rad * 0.5)} l${f(0.6)} ${f(rad * 0.3)} Z`, S, C.stiel, { sw: 1.2 });
  if (flame) anim(S, 'flamme', x, y - rad * 0.3, 'flick', { scale: 0.45, phase_s: -(((x * 3 + y) | 0) % 7) * 0.07 });
}

// ---- Hut und Heugabel am Boden (statt Dorfbewohner) ----
export function hut(S, x, y, k = 1, flip = 1) {
  S.ell(x + 1, y + 1.5, 9 * k, 2.2 * k, C.shade);
  S.ell(x, y - 1, 9 * k, 2.8 * k, C.stroh, { stroke: INK, sw: 1.6 });
  P(`M${f(x - 4.6 * k)} ${f(y - 2)} Q${f(x - 4 * k)} ${f(y - 8 * k)} ${f(x)} ${f(y - 8 * k)} Q${f(x + 4 * k)} ${f(y - 8 * k)} ${f(x + 4.6 * k)} ${f(y - 2)} Z`, S, C.strohL, { sw: 1.6 });
  P(`M${f(x - 4.4 * k)} ${f(y - 3.4)} H${f(x + 4.4 * k)}`, S, null, { stroke: C.red, sw: 1.6 });
}
export function gabel(S, x, y, ang = -0.2, len = 34) {
  const ca = Math.cos(ang), sa = Math.sin(ang), p = (u, v) => `${f(x + u * ca - v * sa)} ${f(y + u * sa + v * ca)}`;
  S.ell(x + len * 0.4, y + 3, len * 0.55, 2.2, C.shade);
  P(`M${p(0, 0)} L${p(len, 0)}`, S, null, { stroke: INK, sw: 3.6 }); P(`M${p(0, 0)} L${p(len, 0)}`, S, null, { stroke: C.woodL, sw: 1.6 });
  P(`M${p(len - 1, -4)} Q${p(len + 3, -4)} ${p(len + 4, 0)} Q${p(len + 3, 4)} ${p(len - 1, 4)} M${p(len + 4, 0)} L${p(len + 10, 0)} M${p(len + 3, -4)} L${p(len + 10, -4)} M${p(len + 3, 4)} L${p(len + 10, 4)}`, S, null, { stroke: INK, sw: 3 });
  P(`M${p(len - 1, -4)} Q${p(len + 3, -4)} ${p(len + 4, 0)} Q${p(len + 3, 4)} ${p(len - 1, 4)} M${p(len + 4, 0)} L${p(len + 10, 0)} M${p(len + 3, -4)} L${p(len + 10, -4)} M${p(len + 3, 4)} L${p(len + 10, 4)}`, S, null, { stroke: '#9aa2c4', sw: 1.2 });
}

// ---- Buchstaben als Pfade (Strichschrift, Raster 4 x 6) ----
const GL = {
  E: [[[3.4, 0], [0, 0], [0, 6], [3.4, 6]], [[0, 3], [2.6, 3]]],
  R: [[[0, 6], [0, 0], [2.4, 0], [3.4, 0.8], [3.4, 2.2], [2.4, 3.1], [0, 3.1]], [[2, 3.1], [3.5, 6]]],
  N: [[[0, 6], [0, 0], [3.4, 6], [3.4, 0]]],
  T: [[[0, 0], [3.8, 0]], [[1.9, 0], [1.9, 6]]],
  F: [[[3.4, 0], [0, 0], [0, 6]], [[0, 3], [2.6, 3]]],
  S: [[[3.2, 0.9], [2.4, 0], [1, 0], [0, 0.9], [0, 2.2], [1, 3], [2.4, 3], [3.4, 3.9], [3.4, 5.1], [2.4, 6], [1, 6], [0, 5.1]]],
};
function glyph(S, ch, x, y, sc, ang, col, sw = 2.2) {
  const ca = Math.cos(ang), sa = Math.sin(ang), T = ([u, v]) => `${f(x + (u * ca - v * sa) * sc)} ${f(y + (u * sa + v * ca) * sc)}`;
  GL[ch].forEach((pl) => P('M' + pl.map(T).join('L'), S, null, { stroke: col, sw, cap: 'round' }));
}
// Schild "ERNTEFEST" an zwei Pfosten: linke Hälfte hängt schief an einem Seil, rechte Hälfte liegt am Boden
export function schild(S, x, y) {
  // Pfosten
  const post = (px, py, h, lean) => { P(`M${px} ${py} L${px + lean} ${py - h}`, S, null, { stroke: INK, sw: 6 }); P(`M${px} ${py} L${px + lean} ${py - h}`, S, null, { stroke: C.woodL, sw: 3 }); };
  S.ell(x + 56, y + 2, 66, 4, C.shade);
  post(x, y, 46, 1); post(x + 112, y, 46, -2);
  // linke Hälfte (ERNTE): hängt schief am Seil
  const ang = 0.13;
  const cx = x + 3, cy = y - 38;
  const T = (u, v) => `${f(cx + u * Math.cos(ang) - v * Math.sin(ang))} ${f(cy + u * Math.sin(ang) + v * Math.cos(ang))}`;
  P(`M${T(0, 0)} L${T(66, -2)} L${T(63, 12)} L${T(70, 20)} L${T(60, 27)} L${T(0, 26)} Z`, S, C.plank, { sw: 2.6 });
  P(`M${T(2, 3)} L${T(60, 2)} M${T(2, 23)} L${T(58, 24)}`, S, null, { stroke: C.woodD, sw: 1.2, op: 0.8 });
  [...'ERNTE'].forEach((ch, i) => glyph(S, ch, cx + (6 + i * 12.2) * Math.cos(ang) - 4 * Math.sin(ang), cy + (6 + i * 12.2) * Math.sin(ang) + 4 * Math.cos(ang), 2.05, ang, C.creme));
  P(`M${T(66, -1)} L${T(78, -8)}`, S, null, { stroke: INK, sw: 2.2 }); // Seil zum rechten Pfosten, durchgerissen
  P(`M${T(0, 0)} L${f(x + 1)} ${f(y - 44)}`, S, null, { stroke: INK, sw: 2.2 });
  // rechte Hälfte (FEST): liegt gekippt im Gras
  const a2 = -0.22, bx = x + 74, by = y + 4;
  const U = (u, v) => `${f(bx + u * Math.cos(a2) - v * Math.sin(a2))} ${f(by + u * Math.sin(a2) + v * Math.cos(a2))}`;
  S.ell(bx + 24, by + 14, 34, 4, C.shade);
  P(`M${U(0, 0)} L${U(50, 0)} L${U(52, 26)} L${U(0, 26)} L${U(-6, 18)} L${U(2, 12)} Z`, S, C.plank, { sw: 2.6 });
  P(`M${U(4, 3)} L${U(48, 3)} M${U(4, 23)} L${U(48, 23)}`, S, null, { stroke: C.woodD, sw: 1.2, op: 0.8 });
  [...'FEST'].forEach((ch, i) => glyph(S, ch, bx + (6 + i * 11.5) * Math.cos(a2) - 4 * Math.sin(a2), by + (6 + i * 11.5) * Math.sin(a2) + 4 * Math.cos(a2), 2.0, a2, C.creme));
}

// ---- Schutzbalken am Dorftor: gekreuzte Balken, Querbalken, Nägel ----
export function schutzbalken(S, cx, fy) {
  const beam = (x0, y0, x1, y1, w = 5) => { P(`M${f(x0)} ${f(y0)} L${f(x1)} ${f(y1)}`, S, null, { stroke: INK, sw: w + 3, cap: 'butt' }); P(`M${f(x0)} ${f(y0)} L${f(x1)} ${f(y1)}`, S, null, { stroke: C.woodL, sw: w, cap: 'butt' }); P(`M${f(x0)} ${f(y0 - 1.2)} L${f(x1)} ${f(y1 - 1.2)}`, S, null, { stroke: C.plank, sw: 1.2, op: 0.8 }); };
  beam(cx - 21, fy - 3, cx + 21, fy - 41); beam(cx + 21, fy - 5, cx - 21, fy - 40);
  beam(cx - 24, fy - 22, cx + 24, fy - 24, 6);
  [[cx - 14, fy - 22.6], [cx + 14, fy - 23.4], [cx, fy - 23]].forEach(([x, y]) => S.circ(x, y, 1.5, '#9aa2c4', { stroke: INK, sw: 0.9 }));
  // abgespreizte Holzpfähle davor
  [[cx - 30, fy + 2, -8], [cx + 31, fy + 2, 8]].forEach(([x, y, l]) => { P(`M${x} ${y} L${x + l} ${y - 26}`, S, null, { stroke: INK, sw: 5.6 }); P(`M${x} ${y} L${x + l} ${y - 26}`, S, null, { stroke: C.wood, sw: 2.8 }); P(`M${x + l - 2} ${f(y - 26)} l2 -4 l2 4 Z`, S, C.woodL, { sw: 1.2 }); });
}

// ---- Lagerfeuer-Rest: Steinring, Asche, schwach glimmende Glut mit kleiner Flamme ----
export function lagerfeuer(S, x, y) {
  pool(S, x, y + 2, 34, 11, LIGHT.ember, 1.2);
  halo(S, x, y - 5, 17, LIGHT.ember, 1.4);
  S.ell(x + 3, y + 5, 20, 5, C.shade);
  for (let k = 0; k < 9; k++) { const a = k * 0.7, px = x + Math.cos(a) * 15, py = y + 2 + Math.sin(a) * 6; S.ell(px, py, 4.4, 3.2, C.stoneD, { stroke: INK, sw: 1.4 }); S.ell(px - 0.8, py - 1, 2, 1.2, C.stoneL, { op: 0.6 }); }
  S.ell(x, y + 2, 12, 4.6, '#241c2e', { stroke: INK, sw: 1.2 });
  P(`M${x - 8} ${y + 3} L${x + 7} ${y - 1} M${x - 6} ${y - 1} L${x + 8} ${y + 3} M${x - 3} ${y - 2} L${x + 4} ${y + 4}`, S, null, { stroke: INK, sw: 3.2 });
  P(`M${x - 8} ${y + 3} L${x + 7} ${y - 1} M${x - 6} ${y - 1} L${x + 8} ${y + 3}`, S, null, { stroke: '#4a3a52', sw: 1.4 });
  [[-4, 1], [3, 2], [-1, 3], [6, 0]].forEach(([dx, dy], i) => S.circ(x + dx, y + dy, 1.6, i % 2 ? LIGHT.ember : '#ff6a2a', { op: 0.95 }));
  anim(S, 'flamme', x, y - 1, 'flick', { scale: 0.62, phase_s: -0.3 });
}

// ---- Geschirr verstreut: Teller, Krug, Löffel, Brotkanten ----
export function geschirr(S, pts, seed = 3) {
  const r = rng(seed);
  pts.forEach(([x, y], i) => {
    const k = i % 4;
    if (k === 0) { S.ell(x, y, 4.2, 1.8, '#aab0d4', { stroke: INK, sw: 1.2 }); S.ell(x, y - 0.3, 2.4, 0.9, '#7f87b0'); }
    else if (k === 1) { P(`M${f(x - 2.6)} ${f(y - 4)} h5.2 v4.6 q0 2 -2.6 2 q-2.6 0 -2.6 -2 Z`, S, '#8c93b8', { sw: 1.3 }); }
    else if (k === 2) { P(`M${f(x - 5)} ${f(y)} l${f(9)} ${f(-1.6)}`, S, null, { stroke: INK, sw: 2.6 }); P(`M${f(x - 5)} ${f(y)} l${f(9)} ${f(-1.6)}`, S, null, { stroke: '#b4bad8', sw: 1.1 }); S.ell(x + 4.6, y - 1.8, 2, 1.4, '#b4bad8', { stroke: INK, sw: 0.9 }); }
    else { S.ell(x, y, 4.2, 2.4, '#8a6a5a', { stroke: INK, sw: 1.2 }); P(`M${f(x - 2)} ${f(y - 1)} l1.6 -0.8 M${f(x + 0.4)} ${f(y - 0.6)} l1.6 -0.8`, S, null, { stroke: '#5a4048', sw: 0.8 }); }
  });
}
// umgefallene Bank
export function bank(S, x, y, flip = 1) {
  S.ell(x + 3, y + 3, 20, 3, C.shade);
  P(`M${f(x - 18 * flip)} ${f(y)} L${f(x + 16 * flip)} ${f(y - 7)} L${f(x + 18 * flip)} ${f(y - 2)} L${f(x - 16 * flip)} ${f(y + 5)} Z`, S, C.wood, { sw: 2 });
  P(`M${f(x - 14 * flip)} ${f(y + 4)} L${f(x - 17 * flip)} ${f(y + 10)} M${f(x + 12 * flip)} ${f(y - 2)} L${f(x + 16 * flip)} ${f(y + 5)}`, S, null, { stroke: INK, sw: 4 });
  P(`M${f(x - 14 * flip)} ${f(y + 4)} L${f(x - 17 * flip)} ${f(y + 10)} M${f(x + 12 * flip)} ${f(y - 2)} L${f(x + 16 * flip)} ${f(y + 5)}`, S, null, { stroke: C.woodD, sw: 2 });
}
// zertretene Kürbisse: Matschfleck mit Schalen
export function matsch(S, x, y, k = 1) {
  S.ell(x, y + 1, 9 * k, 3.4 * k, '#5a3a3a', { op: 0.55 });
  [[-5, 0], [0, -2], [5, 1]].forEach(([dx, dy], i) => P(`M${f(x + dx * k - 3)} ${f(y + dy)} Q${f(x + dx * k)} ${f(y + dy - 4 * k)} ${f(x + dx * k + 3)} ${f(y + dy)} Z`, S, i % 2 ? C.kbD : C.kb, { sw: 1.2 }));
}
// umgestürzter Festtisch (Platte schräg, Beine ragen hoch, Tuch hängt herab), Ursprung = Mitte der Tischplatte
export function tischUmgestuerzt(S, x, y) {
  S.ell(x + 4, y + 18, 36, 5, C.shade);
  P(`M${x - 30} ${y + 6} L${x + 10} ${y - 16} L${x + 18} ${y - 8} L${x - 24} ${y + 16} Z`, S, C.woodL, { sw: 2.2 });
  P(`M${x - 20} ${y + 2} L${x - 16} ${y - 14} M${x + 2} ${y - 10} L${x + 8} ${y - 26}`, S, null, { stroke: INK, sw: 4.8 }); P(`M${x - 20} ${y + 2} L${x - 16} ${y - 14} M${x + 2} ${y - 10} L${x + 8} ${y - 26}`, S, null, { stroke: C.woodD, sw: 2.4 });
  P(`M${x - 28} ${y + 10} Q${x - 40} ${y + 16} ${x - 40} ${y + 24} L${x - 22} ${y + 22} L${x - 20} ${y + 14} Z`, S, '#c9cfec', { sw: 1.6 });
  P(`M${x - 38} ${y + 22} h5 M${x - 31} ${y + 22} h5`, S, null, { stroke: C.red, sw: 1.6 });
  S.circ(x - 12, y + 22, 2.6, C.red, { stroke: INK, sw: 1.2 });
}
