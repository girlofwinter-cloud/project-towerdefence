// Hindernisse (Lage) und Zaehlung. node hind.mjs schreibt hindernisse.json
import fs from 'fs';
export const WEG = JSON.parse(fs.readFileSync(new URL('./weg.json', import.meta.url)));
export const WP = [WEG.waypoints, ...WEG.extraPaths];
export const PATHS = WP.map((wp) => { const out = []; for (let i = 1; i < wp.length; i++) { let [c, r] = wp[i - 1]; const [c1, r1] = wp[i]; for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14 && !out.includes(c + ',' + r)) out.push(c + ',' + r); if (c === c1 && r === r1) break; c += Math.sign(c1 - c); r += Math.sign(r1 - r); } } return out; });
export const PATHSET = new Set(PATHS.flat());
const col = (c) => Array.from({ length: 14 }, (_, r) => [c, r]);
export const GRUPPEN = {
  'Abgrund Spalte 6': col(6), 'Abgrund Spalte 14': col(14),
  'Abbruch am Eingangsgrat': [[0, 9], [1, 9], [2, 9], [3, 9], [0, 11], [1, 11], [2, 11], [3, 11], [5, 10]],
  // Westterrasse verkleinert (Mensch 25.12.)
  // Westterrasse (Mensch 25.12.): gewachsene Kueste mit Buchten
  'Buchten und Gestruepp im Westen': [[0, 0], [0, 3], [0, 4], [0, 7], [0, 8], [0, 12], [0, 13]],
  'Bewuchs am Riss': [[5, 7], [5, 8], [5, 9], [5, 12], [5, 13]],
  'Hainstein (Kreisstein West)': [[2, 3], [3, 3], [2, 4], [3, 4]],
  'Quellbecken mit Saeule und Zypresse': [[4, 4], [2, 5], [3, 5], [4, 5]],
  'Gestuerzter Runenstein': [[2, 8], [3, 8], [3, 7]],
  'Alter Hainbaum und Zypresse': [[2, 7], [1, 8]],
  'Tor A hinein': [[5, 1], [5, 3]], 'Tor A heraus': [[8, 2], [8, 4]], 'Tor B hinein': [[12, 10], [12, 12]], 'Tor B heraus': [[15, 1], [15, 3]],
  'Grosser Stein (Sockel)': [[9, 2], [10, 2]],
  'Kreisstein Ost': [[16, 4], [17, 4], [16, 5]],
  'Olivenbaum der Ostterrasse': [[16, 7], [16, 8], [17, 8]],
  'Einzelfelsen Ost': [[15, 4], [16, 9], [17, 3], [17, 7]],
  'Orogas-Grat': [[17, 0], [18, 0], [19, 0], [19, 1]],
};
export const BLOCK = new Set(Object.values(GRUPPEN).flat().map((t) => t.join(',')));
for (const k of BLOCK) if (PATHSET.has(k)) throw new Error('Hindernis auf Weg ' + k);
export const FREE = []; for (let c = 0; c < 20; c++) for (let r = 0; r < 14; r++) if (!PATHSET.has(c + ',' + r) && !BLOCK.has(c + ',' + r)) FREE.push([c, r]);
export const amWeg = FREE.filter(([c, r]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => PATHSET.has((c + a) + ',' + (r + b))));
// Staerke: Wegkacheln in Reichweite 3 (Pfeilturm)
export const staerke = ([c, r]) => [...PATHSET].filter((k) => { const [a, b] = k.split(',').map(Number); return Math.hypot(a - c, b - r) <= 3; }).length;
export const top = FREE.map((t) => [t, staerke(t)]).sort((a, b) => b[1] - a[1]);
const alle = []; for (let c = 0; c < 20; c++) for (let r = 0; r < 14; r++) if (!PATHSET.has(c + ',' + r) && (c !== 6 && c !== 14)) alle.push([[c, r], staerke([c, r])]);
alle.sort((a, b) => b[1] - a[1]);
export const starkGesperrt = alle.slice(0, 30).filter(([t]) => BLOCK.has(t.join(','))).length;
if (process.argv[1].endsWith('hind.mjs')) {
  const erste = PATHS[0].slice(0, 6);
  console.log('Weg', PATHSET.size, 'Hind', BLOCK.size, 'frei', FREE.length, 'amWeg', amWeg.length, 'top30 gesperrt', starkGesperrt, 'max', JSON.stringify(top.slice(0, 8)));
  fs.writeFileSync(new URL('../hindernisse.json', import.meta.url), JSON.stringify({ bauplaetze: FREE.length, freiAmWeg: amWeg.length, wegkacheln: PATHSET.size, staerksteFreie: top.slice(0, 5).map(([t, n]) => ({ kachel: t, wegkachelnInReichweite3: n })), hindernisse: Object.entries(GRUPPEN).map(([name, kacheln]) => ({ name, kacheln })) }, null, 1));
}
