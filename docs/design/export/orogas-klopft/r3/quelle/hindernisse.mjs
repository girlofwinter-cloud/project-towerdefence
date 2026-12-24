import { pathTiles } from './weg.mjs';
const box = (c0, c1, r0, r1) => { const o = []; for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) o.push([c, r]); return o; };
export const HIN = [
  { name: 'Lichttor mit Berg und Treppe', kacheln: [...box(18, 19, 0, 9), ...box(17, 17, 0, 5), ...box(17, 17, 7, 9)] },
  { name: 'Fuss des Berges links vom Tor', kacheln: [[16, 0], [16, 1], [16, 2]] },
  { name: 'Tempelrest am Eingang', kacheln: box(3, 4, 0, 3) },
  { name: 'Zypressen und Olivenbaum am Eingang', kacheln: box(0, 1, 0, 2) },
  { name: 'Liegende Saeule oben', kacheln: box(6, 9, 0, 1) },
  { name: 'Herabgestuerzter Tempelfluegel', kacheln: box(0, 1, 7, 9) },
  { name: 'Zerfallene Saeule (Trommeln) unten', kacheln: box(6, 9, 10, 11) },
  { name: 'Der sechste Stuhl', kacheln: box(14, 16, 10, 12) },
  { name: 'Reiselager', kacheln: box(0, 1, 12, 13) },
];
export function pruefe() {
  const p = pathTiles(); const bad = [], seen = new Set(); let n = 0;
  for (const h of HIN) for (const k of h.kacheln) { const s = k.join(','); if (seen.has(s)) bad.push('doppelt ' + s); seen.add(s); n++; if (p.has(s)) bad.push(h.name + ' ' + s); }
  return { bad, hindernisse: n, weg: p.size, frei: 280 - n - p.size, seen };
}
