import { isPath, score, path } from './bau.mjs';
const r = (c0, r0, w, h) => { const a = []; for (let y = r0; y < r0 + h; y++) for (let x = c0; x < c0 + w; x++) a.push([x, y]); return a; };
const h = (name, typ, c, r0, w, hh) => ({ name, typ, tile: [c, r0], size: [w, hh], kacheln: r(c, r0, w, hh) });
export const HIN = [
  h('Mondquelle', 'quelle', 9, 10, 2, 3),
  h('Zuschauer 1 (mit Haupt)', 'statue', 0, 8, 2, 3), h('Zuschauer 2 (mit Haupt)', 'statue', 2, 0, 2, 3), h('Zuschauer 3 (mit Haupt)', 'statue', 9, 2, 2, 3), h('Zuschauer 4 (mit Haupt)', 'statue', 16, 0, 2, 3), h('Zuschauer 5 (mit Haupt)', 'statue', 18, 8, 2, 3),
  h('Torfels', 'torfels', 0, 3, 2, 3), h('Liegende Saeule am Eingang', 'liegt', 0, 7, 3, 1), h('Saeulenstumpf', 'stumpf', 3, 5, 1, 2), h('Truemmer am Eingang', 'truemmer', 2, 3, 2, 1),
  h('Dreifuss der Seherin', 'dreifuss', 15, 9, 2, 2), h('Nabelstein', 'nabel', 6, 9, 2, 2),
  h('Felsnadeln', 'nadeln', 6, 2, 2, 2), h('Geborstene Riesenstufen', 'stufen', 12, 2, 2, 2),
  h('Gestuerzte Sitzbank', 'bank', 9, 7, 2, 1), h('Gestuerzte Saeule', 'liegt2', 13, 7, 3, 1), h('Saeulentrommeln', 'trommeln', 4, 6, 2, 1),
  h('Runenstele', 'stele', 15, 2, 1, 2), h('Feuerschale', 'schale', 13, 9, 1, 1), h('Opfergaben', 'gaben', 6, 12, 2, 1), h('Zelt der Pilger', 'zelt', 12, 12, 2, 1),
];
export const OB = HIN.flatMap((x) => x.kacheln);
export const stats = () => {
  const set = new Set(); for (const k of OB) { const s = k.join(); if (set.has(s)) throw new Error('doppelt ' + s); if (isPath(...k)) throw new Error('auf Weg ' + s); set.add(s); }
  const free = []; for (let y = 0; y < 14; y++) for (let x = 0; x < 20; x++) if (!isPath(x, y) && !set.has(x + ',' + y)) free.push([x, y]);
  const am = free.filter(([x, y]) => path.some(([a, b]) => Math.abs(a - x) + Math.abs(b - y) === 1));
  const top = free.map(([x, y]) => [x, y, score(x, y, 3)]).sort((a, b) => b[2] - a[2]).slice(0, 8);
  return { gesperrt: set.size, frei: free.length, freiAmWeg: am.length, top, free, set };
};
if (process.argv[1].endsWith('hin.mjs')) { const { free, set, ...s } = stats(); console.log(JSON.stringify(s)); }
