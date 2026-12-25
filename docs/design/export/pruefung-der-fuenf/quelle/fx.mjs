// Effekt-Figuren (eigener Ursprung), Positionen und motion-Werte.
import fs from 'fs';
import { S, INK, f1, rng, rr, star, spiral, flame, bolt, cloud, smooth, blob } from './lib.mjs';
import { NAMES, FARBE, GOTT } from './layout.mjs';
import { FAEDEN, REIF, THRONE, cl } from './scene.mjs';
const OUT = new URL('../', import.meta.url).pathname;
const GOLD = '#f2c14e', GOLDL = '#ffe59a';
const make = (fn) => { const s = new S(); fn(s); return s.toString(); };
const R = rng(99);

export const FIG = {
  boee: make((s) => { s.l('M-34 2Q-6 -8 18 0Q34 4 32 -7Q29 -14 22 -9', '#3f7f66', 4.2, 0.55); s.l('M-34 2Q-6 -8 18 0Q34 4 32 -7Q29 -14 22 -9', '#ffffff', 2.2, 0.95); s.l('M-24 11Q-4 5 16 10', '#ffffff', 1.8, 0.8); }),
  blatt: make((s) => { s.p('M-7 0Q-1 -7 7 -2Q1 6 -7 0Z', '#8fbf5a', 1.1); s.l('M-6 0l11 -2', '#4f7f34', 0.8); }),
  bluete: make((s) => { s.p('M-4 0Q0 -6 5 -1Q1 4 -4 0Z', '#f7b4cc', 0.9); }),
  nebel: make((s) => { s.f(blob(0, 0, 42, 17, 10, 0.22, rng(3)), '#ffffff', 0.34); s.f(blob(10, -5, 24, 11, 9, 0.2, rng(4)), '#e2f3ea', 0.34); s.l('M-30 4q16 -8 30 0t28 -2', '#8fbfa8', 1.6, 0.6); }),
  funke: make((s) => { s.c(0, 0, 3, '#ff8a26', 0.9); s.c(-0.6, -0.8, 1.2, '#fff0a0'); }),
  hitze: make((s) => { s.l('M0 14q-7 -7 0 -14t0 -14', '#d9481c', 3, 0.6); s.l('M0 14q-7 -7 0 -14t0 -14', '#ffd28a', 1.2, 0.95); }),
  flocke: make((s) => { s.l('M-4 0h8M-2 -3.5l4 7M2 -3.5l-4 7', '#4a8fc8', 2.4, 0.85); s.l('M-4 0h8M-2 -3.5l4 7M2 -3.5l-4 7', '#ffffff', 1.1); }),
  reif: make((s) => { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x = Math.cos(a), y = Math.sin(a) * 0.6; s.p(`M${f1(x * 3 - y * 4)} ${f1(y * 3 + x * 2)}L${f1(x * 15)} ${f1(y * 15)}L${f1(x * 3 + y * 4)} ${f1(y * 3 - x * 2)}Z`, '#cdeeff', 1); } }),
  silber: make((s) => { s.p(star(0, 0, 7), '#f4f0ff', 1.1, 0.95); s.c(0, 0, 2, '#ffffff'); }),
  strahl: make((s) => { s.f('M-9 -84L9 -84L30 0Q0 8 -30 0Z', '#eae4ff', 0.3); s.f('M-4 -84L4 -84L14 0Q0 4 -14 0Z', '#ffffff', 0.34); s.e(0, 1, 28, 7, '#f4f0ff', 1.4, 0.55, '#8c7cb4'); }),
  blitz: make((s) => { const d = 'M4 -62L-6 -34L3 -36L-9 -10L2 -13L-3 4L14 -22L5 -20L15 -44L6 -42L12 -62Z'; s.p(d, '#fff6a0', 1.6); s.l('M1 -30l-10 4l-3 9M9 -38l10 3l2 9', '#9adcff', 2); s.e(1, 4, 12, 4, '#fff2a8', 0, 0.7); }),
  glanz: make((s) => { s.p(star(0, 0, 6), '#fffbe0', 0.8); }),
  goldfunke: make((s) => { s.p(star(0, 0, 4.5), GOLDL, 0.8); }),
  wolke: make((s) => cloud(s, 0, 0, 56, 20, 0.92, 1.3)),
  woelkchen: make((s) => cloud(s, 0, 0, 16, 9, 0.95, 1)),
  gewitterwolke: make((s) => { cloud(s, 0, 0, 62, 26, 1, 2, '#7a7896', '#565472'); cloud(s, 30, 10, 36, 16, 1, 1.6, '#8a88a8', '#6a6886'); s.p(bolt(-14, 16, 0.8), '#ffd23f', 1.4); }),
  adler: make((s) => { s.p('M-26 -4Q-14 -14 -3 -2Q0 -7 3 -2Q14 -14 26 -4Q15 -6 5 4L2 3L0 9L-3 3L-5 4Q-15 -6 -26 -4Z', '#8a5a34', 1.6); s.p('M-2 -5q2 -4 5 -1l2 2l-4 1Z', '#fff6e6', 1); }),
  wasser: make((s) => { s.l('M-6 0v16M4 7v13M10 -2v10', '#ffffff', 2.6, 0.95); }),
  schale: null,
  stoss: make((s) => { s.l('M22 -10L4 0L22 10M36 -8L22 0L36 8', '#3f7f66', 5.4, 0.7); s.l('M22 -10L4 0L22 10M36 -8L22 0L36 8', '#ffffff', 2.8); s.l('M28 -15h24M40 0h22M28 15h24', '#ffffff', 2, 0.85); }),
  ambossring: make((s) => { s.e(0, 0, 46, 28, null, 7, 0.6, '#ff7a1f'); s.e(0, 0, 46, 28, null, 2.4, 1, '#ffe08a'); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; s.p(star(Math.cos(a) * 52, Math.sin(a) * 32, 5), '#ffd23f', 0.8); } }),
  eisbluete: make((s) => { for (const [a, l] of [[-1.57, 17], [-0.7, 12], [-2.45, 13], [0.2, 9], [2.9, 10]]) { const x = Math.cos(a) * l, y = Math.sin(a) * l; s.p(`M${f1(-y * 0.22)} ${f1(x * 0.22)}L${f1(x)} ${f1(y)}L${f1(y * 0.22)} ${f1(-x * 0.22)}Z`, '#d8f4ff', 1.3); } s.c(0, 0, 3.4, '#ffffff', 1); }),
  kette: make((s) => { const d = 'M-20 0l8 -9l5 11l9 -13l4 10l7 -5l7 6'; s.l(d, '#2f6fa8', 5.5, 0.75); s.l(d, '#fff6a0', 2.8); s.l(d, '#ffffff', 1.1); }),
  hammer: make((s) => { s.p('M-3 2L-3 -26L3 -26L3 2Z', '#6b3c22', 1.6); s.p('M-15 -40Q0 -45 15 -40V-27Q0 -23 -15 -27Z', '#e6ab50', 2); s.l('M-10 -38v9M10 -38v9', '#8a5a1e', 1.6); }),
  flamme: make((s) => flame(s, 0, 0, 16, 8)),
  wimpel: make((s) => { s.p('M0 0q14 -3 24 3q-9 2 -13 6q-5 -3 -11 -1Z', '#e2705a', 1.6); }),
  freundring: make((s) => { s.e(0, 0, 66, 17, null, 6, 0.55, '#f2a516'); s.e(0, 0, 66, 17, null, 2.4, 1, GOLDL); for (const x of [-66, -34, 34, 66]) s.p(star(x, Math.abs(x) > 50 ? 0 : 14.6, 6), GOLDL, 1); }),
};
for (const n of NAMES) FIG['flamme-' + n] = make((s) => { const [a, b] = FARBE[n]; s.p('M0 -18C3 -11 9 -9 7 -3Q5 1 0 1Q-7 1 -7 -5C-7 -10 -2 -9 0 -18Z', a, 1.4); s.f('M0 -11Q5 -5 0 -1Q-5 -4 0 -11Z', b); });
delete FIG.schale;

// Fortschritts-Teile je Gott (nur im Zustand Freund sichtbar)
const SCHALE = { anemor: [786, 169], pyrrheus: [834, 151], chionea: [786, 133], selandra: [834, 115], brontar: [810, 95] };
export function fortschritt(n) {
  const [a, b] = FARBE[n]; const s = new S();
  const d = faden(n); s.l(d, '#e08a1a', 5.6); s.l(d, '#ffe27a', 2.8);
  const r = REIF.find((q) => q.n === n); s.p(r.d, a, 2);
  const t = THRONE.find((q) => q.n === n); s.c(t.x, t.y - 17, 5.4, a, 1.6); s.c(t.x, t.y - 17, 2.4, b); s.p(star(t.x, t.y - 33, 6), GOLDL, 1);
  return s.toString();
}
// Faden nur dort, wo er nicht ueber den Weg liefe (er ist in den Boden eingelassen)
export function faden(n) {
  const P = FAEDEN[n], L = P.length, at2 = (i) => P[Math.max(0, Math.min(L - 1, i))]; const pts = [];
  for (let i = 0; i < L - 1; i++) { const p0 = at2(i - 1), p1 = at2(i), p2 = at2(i + 1), p3 = at2(i + 2); for (let t = 0; t < 1; t += 1 / 24) pts.push([0, 1].map((k) => { const c1 = p1[k] + (p2[k] - p0[k]) / 6, c2 = p2[k] - (p3[k] - p1[k]) / 6, u = 1 - t; return u * u * u * p1[k] + 3 * u * u * t * c1 + 3 * u * t * t * c2 + t * t * t * p2[k]; })); }
  pts.push(P[L - 1]);
  let d = '', pen = false;
  for (const [x, y] of pts) { const hit = cl.some(([u, v]) => Math.hypot(u - x, v - y) < 23); if (hit) { pen = false; continue; } d += `${pen ? 'L' : 'M'}${f1(x)} ${f1(y)}`; pen = true; }
  return d;
}

const at = (fig, x, y, anim, delay = 0, sc = 1) => ({ fig, x: Math.round(x), y: Math.round(y), anim, delay: Math.round(delay * 100) / 100, sc });
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));

export const STIMMUNG = [
  at('wolke', -200, 330, 'ziehen', 0), at('wolke', 1090, 330, 'ziehen', 9), at('wolke', -140, 610, 'ziehen', 15, 1.2), at('wolke', 1140, 600, 'ziehen', 4, 1.1), at('wolke', 560, 668, 'ziehen', 7, 0.9),
  at('adler', -110, 230, 'kreisen', 0), at('adler', 1010, 120, 'kreisen', 6, 0.8),
  ...many(9, (i) => at(i % 3 ? 'blatt' : 'bluete', 100 + rr(R, 0, 250), 450 + rr(R, 0, 110), 'treiben', i * 0.7)),
  ...many(7, (i) => at('funke', 350 + rr(R, 0, 165), 470 + rr(R, 0, 100), 'steigen', i * 0.45)),
  ...many(12, (i) => at('flocke', 606 + rr(R, 0, 240), 430 + rr(R, 0, 130), 'fallen', i * 0.5)),
  ...many(6, (i) => at('silber', 500 + rr(R, 0, 250), 265 + rr(R, 0, 90), 'funkeln', i * 0.6, 0.6)),
  ...many(3, (i) => at('glanz', [560, 469, 560][i], [80, 96, 8][i], 'funkeln', i * 0.9, [2, 1.6, 1.2][i])),
  at('glanz', 92, 470, 'funkeln', 1.4, 1.2),
  ...many(3, (i) => at('wasser', 904 + (i - 1) * 6, 356 + i * 30, 'stuerzen', i * 0.35)), ...many(3, (i) => at('wasser', -36 + (i - 1) * 6, 384 + i * 28, 'stuerzen', i * 0.3 + 0.1)),
  at('woelkchen', 74, 100, 'wiegen', 0), at('woelkchen', 448, 317, 'wiegen', 2), at('woelkchen', 828, 436, 'wiegen', 1),
  at('wimpel', 52, 428, 'wehen', 0), at('wimpel', 132, 424, 'wehen', 0.6),
];

// Stoerung (Zustand prueft): Zone und Teile
export const ZONE = { anemor: [228, 540, 150], pyrrheus: [430, 490, 130], chionea: [690, 510, 140], selandra: [630, 300, 140], brontar: [160, 250, 150] };
const ring = (n, count, fig, anim, spread = 0.95, sc = 1) => { const [x, y, r] = ZONE[n]; const q = rng(n.length * 31 + r); return many(count, (i) => { const a = i / count * 6.283 + q(); const k = (0.45 + q() * 0.55) * spread; return at(fig, x + Math.cos(a) * r * k, y + Math.sin(a) * r * k * 0.62, anim, i * 0.37, sc); }); };
export const STOERUNG = {
  anemor: [...ring('anemor', 7, 'nebel', 'nebeln', 0.95), ...ring('anemor', 4, 'boee', 'wehen2', 0.9, 0.8)],
  pyrrheus: [...ring('pyrrheus', 9, 'hitze', 'flimmern', 0.95), ...ring('pyrrheus', 10, 'funke', 'steigen', 0.8, 1.2)],
  chionea: [...ring('chionea', 8, 'reif', 'funkeln', 0.95), ...ring('chionea', 18, 'flocke', 'fallen', 1, 1.3)],
  selandra: [at('strahl', 540, 292, 'atmen', 0), at('strahl', 724, 292, 'atmen', 1.1), at('strahl', 500, 366, 'atmen', 2, 0.8), at('strahl', 742, 372, 'atmen', 0.5, 0.8), ...ring('selandra', 8, 'silber', 'funkeln', 1)],
  brontar: [at('gewitterwolke', 76, 92, 'wiegen', 0), at('gewitterwolke', -30, 190, 'wiegen', 1.5, 0.85), at('blitz', 70, 236, 'blitzen', 0), at('blitz', 236, 196, 'blitzen', 1.3), at('blitz', 226, 334, 'blitzen', 2.2, 0.8), ...ring('brontar', 5, 'glanz', 'funkeln', 0.9)],
};
// Hilfe (Zustand Freund, nach Antippen "wirkt")
export const HILFE = {
  anemor: [...many(4, (i) => at('stoss', 140 + i * 56, 430, 'schieben', i * 0.18)), at('boee', 250, 400, 'schieben', 0.3)],
  pyrrheus: [at('hammer', 508, 486, 'schlag', 0, 1.3), at('ambossring', 430, 505, 'ring', 0.35), at('ambossring', 430, 505, 'ring', 0.75), ...many(10, (i) => at('funke', 390 + i * 9, 470 + (i % 3) * 18, 'steigen', i * 0.1, 1.5))],
  chionea: [...many(5, (i) => at('eisbluete', 550 + (i % 2 ? 9 : -9), 548 - i * 36, 'spriessen', i * 0.14, 1.4)), ...many(5, (i) => at('eisbluete', 590 + i * 34, 390 + (i % 2 ? 10 : -8), 'spriessen', 0.7 + i * 0.14, 1.4))],
  selandra: [...many(5, (i) => at('strahl', 520 + i * 52, 236, 'aufscheinen', i * 0.16, 0.9)), ...many(8, (i) => at('silber', 500 + i * 33, 214 + (i % 3) * 16, 'funkeln', i * 0.2))],
  brontar: [...many(4, (i) => at('kette', 270, 108 + i * 36, 'zucken', i * 0.14, 1)), ...many(4, (i) => at('kette', 294 + i * 38, 230, 'zucken', 0.56 + i * 0.14)), at('blitz', 270, 90, 'blitzen', 0), at('blitz', 420, 232, 'blitzen', 0.7)],
};
export const FREUND = Object.fromEntries(NAMES.map((n) => { const [x, y, sc] = GOTT[n]; return [n, [at('freundring', x, y - 4, 'atmen', 0, sc), ...many(7, (i) => at('goldfunke', x - 62 * sc + i * 21 * sc, y - 24 - (i * 37 % 70), 'steigen', i * 0.33)), at('flamme-' + n, ...SCHALE[n], 'flackern', 0.1 * NAMES.indexOf(n), 1)]]; }));

// Rueckenwind: Pfeile zeigen zurueck (gegen die Laufrichtung, die hier nach rechts geht)
export const MOTION = {
  _einheit: 'Sekunden und Rahmen-px; reduced motion: alles steht, fallende/steigende Teile ausgeblendet',
  ziehen: { periodeS: 24, dx: 46 }, kreisen: { periodeS: 14, rx: 40, ry: 14 }, treiben: { periodeS: 5, dx: 70, dy: 18, drehenDeg: 200 },
  steigen: { periodeS: 2.6, dy: -46 }, fallen: { periodeS: 4.5, dx: -12, dy: 52 }, funkeln: { periodeS: 2.4, skala: [0.4, 1.15] },
  flackern: { periodeS: 0.7, skalaY: [0.92, 1.12] }, stuerzen: { periodeS: 1.3, dy: 62 }, wiegen: { periodeS: 7, dx: 6 }, wehen: { periodeS: 1.4, skalaX: 0.84 },
  nebeln: { periodeS: 9, dx: 26, deckkraft: [0.4, 1] }, wehen2: { periodeS: 3.2, dx: 40 }, flimmern: { periodeS: 1.6, dy: -16 }, atmen: { periodeS: 3.4, deckkraft: [0.55, 1] },
  blitzen: { periodeS: 3.2, anteilSichtbar: 0.14 }, schieben: { periodeS: 1.1, dx: -48 }, schlag: { periodeS: 1.4, winkelDeg: [-55, 25] }, ring: { periodeS: 1.4, skala: [0.3, 2.4] },
  spriessen: { periodeS: 1.8, skala: [0.1, 1.15] }, aufscheinen: { periodeS: 1.8 }, zucken: { periodeS: 0.9, anteilSichtbar: 0.55 },
  faden: { dash: [10, 14], periodeS: 1.2 },
  mechanik: { hilfeWirktS: 3, ladenS: 20, stoerWellen: 4, zonenRadiusPx: Object.fromEntries(Object.entries(ZONE).map(([k, v]) => [k, v[2]])), hinweis: 'Zahlen sind Platzhalter, Balancing entscheidet der Mensch' },
};
export function unused() {
  fs.mkdirSync(OUT + 'figures', { recursive: true });
  const wrap = (body, vb) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">\n${body}\n</svg>\n`;
  return { wrap };
}
