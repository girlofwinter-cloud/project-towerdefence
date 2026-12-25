import { pathTiles } from './weg.mjs';
const box = (c0, c1, r0, r1) => { const a = []; for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) a.push([c, r]); return a; };
export const HIN = [
  { id: 'tempel', name: 'Tempel der Prüfung (Ziel)', kacheln: box(10, 14, 0, 1) },
  { id: 'abgrund', name: 'Wolkenabgrund am Aufstieg', kacheln: [...box(0, 1, 10, 13), [1, 9], [0, 9]] },
  { id: 'anemor', name: 'Anemor (Koloss)', kacheln: [...box(3, 5, 10, 12), [3, 13], [4, 13]] },
  { id: 'pyrrheus', name: 'Pyrrheus (Koloss)', kacheln: box(8, 11, 9, 11).filter(([c, r]) => !(c === 8 && r === 9) && !(c === 11 && r === 11)) },
  { id: 'chionea', name: 'Chionea (Koloss)', kacheln: [...box(13, 15, 9, 11)] },
  { id: 'selandra', name: 'Selandra (Koloss)', kacheln: box(13, 15, 5, 7) },
  { id: 'brontar', name: 'Brontar (Koloss)', kacheln: box(2, 4, 3, 5) },
  { id: 'tafel', name: 'Riesentafel mit sechs Stuehlen', kacheln: box(9, 12, 6, 7) },
  { id: 'saeulenrest', name: 'Saeulenrest der alten Pruefung', kacheln: box(7, 8, 2, 3) },
  { id: 'stele', name: 'Siegelstele in der Oststreife', kacheln: box(16, 16, 5, 7) },
  { id: 'schale', name: 'Opferschale auf Dreifuss', kacheln: box(6, 6, 10, 11) },
];
export function pruefe() {
  const path = pathTiles(), seen = new Set(), bad = [];
  for (const h of HIN) for (const [c, r] of h.kacheln) { const k = c + ',' + r; if (path.has(k) || seen.has(k) || c < 0 || c > 19 || r < 0 || r > 13) bad.push(h.id + ' ' + k); seen.add(k); }
  return { bad, seen, hindernisse: seen.size, weg: path.size, frei: 280 - path.size - seen.size };
}
export function staerke(n = 12, range = 3) {
  const path = [...pathTiles()].map((s) => s.split(',').map(Number)), { seen } = pruefe(), ps = pathTiles(), out = [];
  for (let c = 0; c < 20; c++) for (let r = 0; r < 14; r++) { const k = c + ',' + r; if (ps.has(k)) continue; const v = path.filter(([a, b]) => Math.hypot(a - c, b - r) <= range).length; out.push({ c, r, v, zu: seen.has(k), am: path.some(([a, b]) => Math.abs(a - c) + Math.abs(b - r) === 1) }); }
  return out.sort((a, b) => b.v - a.v);
}
