// Raster-Daten: Weg (aus weg.json), Hindernisse, Plaetze der Goetter.
export const WP = [[2, 14], [2, 9], [7, 9], [7, 12], [12, 12], [12, 8], [17, 8], [17, 4], [5, 4], [5, 1], [9, 1]];
export const PATH = new Set();
for (let i = 1; i < WP.length; i++) { let [c, r] = WP[i - 1]; const [c1, r1] = WP[i]; const dc = Math.sign(c1 - c), dr = Math.sign(r1 - r); for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14) PATH.add(c + ',' + r); if (c === c1 && r === r1) break; c += dc; r += dr; } }
const box = (c0, c1, r0, r1) => { const a = []; for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) a.push([c, r]); return a; };
export const HINDERNISSE = [
  { name: 'Anemor (Windfels mit Koloss)', kacheln: box(3, 5, 10, 13) },
  { name: 'Pyrrheus (Ambossfels mit Koloss)', kacheln: box(8, 10, 9, 11) },
  { name: 'Chionea (Eissockel mit Koloss)', kacheln: box(14, 16, 10, 12) },
  { name: 'Selandra (Mondaltar mit Koloss)', kacheln: box(13, 15, 5, 7) },
  { name: 'Brontar (Gewitterfels mit Koloss)', kacheln: box(1, 3, 3, 6) },
  { name: 'Tempel der Pruefung (Ziel)', kacheln: box(10, 14, 0, 1) },
  { name: 'Windtor am Aufstieg', kacheln: box(0, 1, 9, 12) },
  { name: 'Himmelsriss Gewitterseite', kacheln: [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [0, 2]] },
  { name: 'Himmelsfenster (Hermions Lauschplatz)', kacheln: [[8, 6], [9, 6], [10, 6], [9, 7], [10, 7], [11, 7]] },
  { name: 'Turm der fuenf Schalen', kacheln: box(18, 19, 1, 3) },
  { name: 'Himmelsriss Morgenseite', kacheln: [[19, 8], [18, 9], [19, 9], [18, 10], [19, 10], [19, 11]] },
];
export const NAMES = ['anemor', 'pyrrheus', 'chionea', 'selandra', 'brontar'];
// Fusspunkt (Mitte der Sockel-Unterkante) und Massstab je Koloss, Rahmen-px
export const GOTT = { anemor: [228, 607, 1.1], pyrrheus: [430, 527, 1.02], chionea: [670, 568, 1.06], selandra: [630, 368, 0.93], brontar: [150, 328, 1.16] };
export const FARBE = { anemor: ['#7fbf8c', '#d6f2d0'], pyrrheus: ['#ef7b2c', '#ffd28a'], chionea: ['#69b4e8', '#e4f6ff'], selandra: ['#a993d8', '#efe8ff'], brontar: ['#f2c230', '#fff2a8'] };
