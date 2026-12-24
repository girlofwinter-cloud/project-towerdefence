// Alle gesperrten Kacheln. Saeulen aus Strecken (Kachelkoordinaten, Kachelmitte = ganze Zahl).
import { pathTiles } from './weg.mjs';
const box = (c0, c1, r0, r1) => { const o = []; for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) o.push([c, r]); return o; };
// Domino-Saeulen: vom Tor weg umgeklopft. a = Fuss (torseitig), b = Kapitell (torfern)
export const COLS = [
  { name: 'Domino-Saeule Nordwest', a: [7.2, 1.15], b: [4.9, 0.05] },
  { name: 'Domino-Saeule West', a: [6.35, 7.25], b: [3.9, 6.9] },
  { name: 'Domino-Saeule Nordost', a: [18.5, 2.05], b: [16.6, 0.2] },
  { name: 'Domino-Saeule Suedost', a: [17.0, 10.05], b: [19.1, 11.4] },
];
export function segCells([ax, ay], [bx, by]) {
  const out = new Set();
  for (let t = 0; t <= 1.0001; t += 0.02) out.add(Math.round(ax + (bx - ax) * t) + ',' + Math.round(ay + (by - ay) * t));
  return [...out].map((k) => k.split(',').map(Number)).filter(([c, r]) => c >= 0 && c < 20 && r >= 0 && r < 14);
}
// Steinwellen: zwei Ringe um das Tor, an jedem Weg unterbrochen
export const WELLE_INNEN = [[15, 0], [14, 1], [14, 2], [14, 3], [13, 5], [13, 6], [13, 7], [14, 9]];
export const WELLE_AUSSEN = [[9, 0], [8, 4], [8, 5], [8, 7], [8, 8], [9, 10], [9, 11]];
export const HIN = [
  { name: 'Orogas-Tor', kacheln: box(17, 19, 3, 9).filter(([c, r]) => !(c === 17 && r === 6)) },
  { name: 'Saeulenhalle (schief geklopft)', kacheln: box(0, 1, 0, 2) },
  { name: 'Goettertempel', kacheln: box(3, 4, 0, 2) },
  { name: 'Goetterfeuer', kacheln: box(3, 4, 3, 4) },
  { name: 'Orogas-Gong', kacheln: box(0, 1, 7, 9) },
  { name: 'Orogas-Stab', kacheln: box(11, 12, 2, 4).filter(([c]) => c !== 10) },
  { name: 'Gedeck fuer einen Berg', kacheln: box(4, 7, 10, 11) },
  { name: 'Der sechste Stuhl', kacheln: box(14, 15, 10, 12) },
  { name: 'Fuenf kleine Throne', kacheln: box(16, 18, 12, 12) },
  { name: 'Steinwelle innen', kacheln: WELLE_INNEN },
  { name: 'Steinwelle aussen', kacheln: WELLE_AUSSEN },
  ...COLS.map((c) => ({ name: c.name, kacheln: segCells(c.a, c.b) })),
];
// Doppelungen entfernen (erster Eintrag gewinnt)
{ const seen = new Set(); for (const h of HIN) h.kacheln = h.kacheln.filter((k) => { const s = k.join(','); if (seen.has(s)) return false; seen.add(s); return true; }); }
export function pruefe() {
  const p = pathTiles(); const bad = []; let n = 0;
  for (const h of HIN) for (const k of h.kacheln) { n++; if (p.has(k.join(','))) bad.push(h.name + ' ' + k); }
  return { bad, hindernisse: n, weg: p.size, frei: 280 - n - p.size };
}
