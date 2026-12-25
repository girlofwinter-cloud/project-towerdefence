import { WP } from './weg.mjs';
export const PATH = []; for (let i = 1; i < WP.length; i++) { let [c, r] = WP[i - 1]; const [c1, r1] = WP[i]; for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14 && !PATH.some((p) => p[0] === c && p[1] === r)) PATH.push([c, r]); if (c === c1 && r === r1) break; c += Math.sign(c1 - c); r += Math.sign(r1 - r); } }
export const PATHSET = new Set(PATH.map(String));
const R = (c0, r0, c1 = c0, r1 = r0) => { const o = []; for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) o.push([c, r]); return o; };
export const GRUPPEN = {
  'Mutterstein auf der Klangscheibe': R(10, 0, 13, 3),
  'Zypressenhain am Eingang': R(0, 1, 5, 1),
  'Buschreihe am Eingang': R(0, 3, 2, 3),
  'Zypressentrio in der ersten Kehre': R(4, 3, 5, 4),
  'Gefallene Saeule': R(7, 4, 8, 5),
  'Bluetenbuesche unter der Kehre': R(10, 5, 12, 5),
  'Zypressen ueber der Traeumerin': R(15, 4, 15, 5),
  'Olivenhain mit Trockenmauer': R(14, 8, 15, 9),
  'Zypressen in der linken Schleife': R(3, 7, 3, 8),
  'Zypresse und Busch in der Mitte': R(10, 8, 10, 9),
  'Hain am linken Rand': R(0, 8, 1, 9),
  'Lager der Lauschenden': R(0, 12, 1, 13),
  'Gefallener Riesenstein': R(6, 12, 7, 13),
  'Hain oben rechts': R(18, 0, 19, 1),
  'Die klopfenden Steinfinger': R(18, 11, 19, 12),
  'Sieben singende Steine': [[3, 3], [3, 4], [8, 1], [8, 2], [4, 8], [4, 9], [7, 7], [7, 8], [11, 6], [11, 7], [15, 6], [15, 7], [15, 11], [15, 12]],
};
export const BLOCK = new Set(Object.values(GRUPPEN).flat().map(String));
export const FREI = 280 - PATHSET.size - BLOCK.size;
export const score = (c, r) => PATH.filter(([a, b]) => Math.hypot(a - c, b - r) <= 3).length;
export function stats() {
  const free = []; for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) { const k = c + ',' + r; if (!PATHSET.has(k) && !BLOCK.has(k)) free.push([c, r, score(c, r)]); }
  const am = free.filter(([c, r]) => PATH.some(([a, b]) => Math.abs(a - c) + Math.abs(b - r) === 1));
  return { frei: free.length, direktAmWeg: am.length, staerkste: [...free].sort((a, b) => b[2] - a[2]).slice(0, 6), blockOnPath: [...BLOCK].filter((k) => PATHSET.has(k)).length, doppelt: Object.values(GRUPPEN).flat().length - BLOCK.size, weg: PATHSET.size };
}
