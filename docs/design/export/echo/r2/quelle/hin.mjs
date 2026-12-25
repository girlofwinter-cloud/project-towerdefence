// Hindernisse: links gebaut, rechts exakt gespiegelt (s -> 19-s)
import fs from 'fs';
import { path, isPath, score } from './bau.mjs';
const r = (c0, r0, w, h) => { const a = []; for (let y = r0; y < r0 + h; y++) for (let x = c0; x < c0 + w; x++) a.push([x, y]); return a; };
const spiegel = (k) => k.map(([x, y]) => [19 - x, y]);
export const LINKS = [
  ['rand', 'Zuschauer am Rand', 1, 0, 2, 2], ['tor', 'Zuschauer am Eingang', 6, 0, 2, 2], ['pfeiler', 'Eingangssaeule', 8, 0, 1, 2], ['bank', 'Steinbank am Eingang', 7, 3, 2, 1],
  ['gefaess', 'Schallgefaess', 4, 3, 2, 2], ['gebaelk', 'Buehnenrest mit Saeulen', 5, 7, 2, 2], ['olive', 'Oelbaum mit Krug', 4, 10, 2, 2], ['trommeln', 'Saeulentrommeln', 4, 7, 1, 2], ['zypresse', 'Zypresse', 3, 10, 1, 2],
];
export const HIN = [];
for (const [typ, name, c, r0, w, h] of LINKS) { HIN.push({ typ, name: name + ' links', seite: 'L', kacheln: r(c, r0, w, h) }, { typ, name: name + ' rechts', seite: 'R', kacheln: spiegel(r(c, r0, w, h)) }); }
HIN.push({ typ: 'opfer', name: 'Opferstein am Eingang (Achse)', kacheln: r(9, 3, 2, 1) }, { typ: 'fuenfte', name: 'Fuenfter Zuschauer (Achse)', kacheln: r(9, 9, 2, 2) }, { typ: 'klangstein', name: 'Klangstein (Mechanik)', kacheln: r(9, 6, 2, 2) }, { typ: 'quelle', name: 'Quelle (Ziel)', kacheln: r(9, 11, 2, 3) });
export function stats() {
  const set = new Set(); for (const h of HIN) for (const k of h.kacheln) { const s = k.join(); if (set.has(s)) throw new Error('doppelt ' + s); if (isPath(...k)) throw new Error('auf Weg ' + s); set.add(s); }
  for (const s of set) { const [c, y] = s.split(',').map(Number); if (!set.has((19 - c) + ',' + y)) throw new Error('nicht gespiegelt ' + s); }
  const free = []; for (let y = 0; y < 14; y++) for (let x = 0; x < 20; x++) if (!isPath(x, y) && !set.has(x + ',' + y)) free.push([x, y]);
  const am = free.filter(([x, y]) => path.some(([a, b]) => Math.abs(a - x) + Math.abs(b - y) === 1));
  const top = free.map(([x, y]) => [x, y, score(x, y)]).sort((a, b) => b[2] - a[2]).slice(0, 10);
  return { gesperrt: set.size, frei: free.length, freiAmWeg: am.length, top, free, set };
}
if (process.argv[1].endsWith('hin.mjs')) { const { free, set, ...s } = stats(); console.log(JSON.stringify(s)); fs.writeFileSync(new URL('../hindernisse.json', import.meta.url).pathname, JSON.stringify({ kachel: '[Spalte, Zeile]', gesperrt: s.gesperrt, frei: s.frei, hindernisse: HIN.map(({ name, kacheln }) => ({ name, kacheln })) })); }
