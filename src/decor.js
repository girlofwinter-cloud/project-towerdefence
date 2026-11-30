// Deterministische Kachel-Zufallswerte für die Optik (kein DOM, kein Canvas -> in Node testbar). Kein Math.random.
import { OBSTACLE_TREE_SHARE } from './config.js';

// Deterministischer Kachel-Hash (ganzzahlig, 0..2^32-1).
export function tileHash(col, row, salt = 0) {
  let h = (Math.imul(col + 101, 374761393) + Math.imul(row + 53, 668265263) + Math.imul(salt + 7, 2147483647)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = h ^ (h >>> 16);
  return h >>> 0;
}

// Hash als Zahl in [0, 1)
export function tileRand(col, row, salt = 0) {
  return tileHash(col, row, salt) / 4294967296;
}

// Hindernis-Art je Kachel (deterministisch): überwiegend Bäume, manchmal Felsen.
export function obstacleKind(col, row) {
  return tileRand(col, row, 6) < OBSTACLE_TREE_SHARE ? 'tree' : 'rock';
}
