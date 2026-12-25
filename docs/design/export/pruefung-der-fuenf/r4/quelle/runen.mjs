// Eckige Runen wie im Runenhain der Weltkarte (keine Buchstabenformen).
import { f1 } from './lib.mjs';
const F = [
  [[[-6, -2], [-2, -5], [5, -1], [2, 3], [-3, 2], [-4, 5]]],
  [[[-5, 4], [0, -5], [5, 2], [1, 4]], [[-2, 1], [2, -1]]],
  [[[-6, -3], [0, -1], [5, -5]], [[-4, 4], [1, 2], [6, 5]]],
  [[[-5, -4], [3, -4], [-2, 1], [5, 4]]],
];
export function rune(s, x, y, k, i, col, sw) {
  for (const l of F[i % F.length]) s.l('M' + l.map(([a, b]) => `${f1(x + a * k)} ${f1(y + b * k)}`).join('L'), col, sw);
}
