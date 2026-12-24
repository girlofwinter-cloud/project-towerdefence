import { pathTiles } from './weg.mjs';
const box = (c0, c1, r0, r1) => { const o = []; for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) o.push([c, r]); return o; };
export const HIN = [
  { name: 'Orogas-Tor mit Berg und Treppe', kacheln: [...box(17, 19, 0, 9).filter(([c, r]) => !(c === 17 && r === 6))] },
  { name: 'Bergarme links vom Tor', kacheln: [[16, 0], [16, 1], [16, 7], [16, 8], [16, 9]] },
  { name: 'Tempelrest am Eingang', kacheln: box(3, 4, 0, 3) },
  { name: 'Alter Olivenhain am Eingang', kacheln: box(0, 1, 0, 2) },
  { name: 'Gestuerzte Riesensaeule oben', kacheln: box(6, 9, 0, 1) },
  { name: 'Versunkener Goetterkopf', kacheln: box(0, 1, 7, 9) },
  { name: 'Gestuerzte Riesensaeule unten', kacheln: box(6, 9, 10, 11) },
  { name: 'Der sechste Stuhl', kacheln: box(14, 16, 10, 12) },
  { name: 'Reiselager', kacheln: box(0, 1, 12, 13) },
];
export function pruefe() {
  const p = pathTiles(); const bad = [], seen = new Set(); let n = 0;
  for (const h of HIN) for (const k of h.kacheln) { const s = k.join(','); if (seen.has(s)) bad.push('doppelt ' + s); seen.add(s); n++; if (p.has(s)) bad.push(h.name + ' ' + s); }
  return { bad, hindernisse: n, weg: p.size, frei: 280 - n - p.size, seen };
}
