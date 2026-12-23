// Kachelplan aus DRAFT_MAPS.hallen (src/config.js), hier fest, damit die Quelle ohne Repo-Import baut.
const span = (WP) => { const out = []; for (let i = 1; i < WP.length; i++) { let [c, r] = WP[i - 1]; const [c1, r1] = WP[i], dc = Math.sign(c1 - c), dr = Math.sign(r1 - r); for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14) out.push([c, r]); if (c === c1 && r === r1) break; c += dc; r += dr; } } return out; };
import { WPA, WPB } from './weg.mjs';
const rect = (c, r, w, h) => Array.from({ length: w * h }, (_, i) => [c + (i % w), r + Math.floor(i / w)]);
export const KACHELN = {
  path: [...new Map([...span(WPA), ...span(WPB)].map((t) => [String(t), t])).values()],
  water: [...rect(0, 0, 3, 1), ...rect(0, 1, 2, 1), ...rect(0, 12, 2, 1), ...rect(0, 13, 3, 1), ...[17, 18, 19].flatMap((c) => [0, 1, 2, 11, 12, 13].map((r) => [c, r])), ...rect(6, 6, 6, 2)],
  obstacles: [...rect(9, 0, 3, 2), ...rect(9, 12, 3, 2), ...rect(18, 4, 2, 2), ...rect(18, 7, 2, 2)],
};
