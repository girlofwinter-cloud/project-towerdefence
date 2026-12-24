import fs from 'fs';
import { D, P, torLagen, motes } from './compose.mjs';
export const M = {
  _info: 'Sekunden, Rahmen-px, Deckkraft 0..1. Bei prefers-reduced-motion steht alles; Wellen, Staub, Partikel aus.',
  wimpel: { periodeS: 1.7, stauchung: 0.82, neigungGrad: 5 },
  funkel: { periodeS: 4.6 },
  ziehen: { periodeS: 26, wegPx: 56 },
  schweben: { periodeS: 4.2, hubPx: 9, klopfHubPx: 14 },
  lampen: { periodeS: 0.7, deckkraft: [0.55, 1] },
  strahlen: { periodeS: 6.5, deckkraft: [0.78, 1] },
  ritzen: { periodeS: 3.6, deckkraft: [0.6, 1] },
  goldstaub: { anzahl: 90, lebenS: 11, radiusPx: [0.9, 2.6], farbe: '#fff0b0', felder: [[760, 110, 200, 220], [580, 260, 260, 130], [420, 300, 300, 200], [660, 340, 240, 200]], driftPx: [-70, -46] },
  lidschlag: { periodeS: 6.4, dauerS: 0.3 },
  leisesKlopfen: { alleS: 3.6, ausschlagPxJeZustand: [0, 3.2, 2.6, 2, 1.5, 1], staubStueck: 3 },
  grossesKlopfen: { beuleS: 0.7, beulePx: 6, wellenVerzugS: 0.16, welleSichtbarS: 0.9, stolpernS: 1.1, stolpernGrad: 22, stolpernHuepfPx: 10, nachklangS: 2.2, ladezeitS: 25, hinweis: 'Zahlen Platzhalter, der Mensch entscheidet' },
};
fs.writeFileSync(D + 'orogas-klopft-motion.json', JSON.stringify(M, null, 1));
fs.writeFileSync(D + 'orogas-klopft-positions.json', JSON.stringify({ stimmungFormat: '[Figur, x, y, Bewegung, VerzugS, Massstab]', ...P, reihenfolge: Object.fromEntries([5, 4, 3, 2, 1, 0].map((n) => [n, ['strahlen-' + n, ...torLagen(n)]])), goldstaubFormat: '[x, y, Radius, VerzugS]', goldstaub: motes(M), wellenMitte: [858, 312] }));
