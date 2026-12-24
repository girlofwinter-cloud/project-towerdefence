import fs from 'fs';
import { P, D, torLagen } from './compose.mjs';
import { GAP, BOLTS } from './geo.mjs';
const M = {
  _info: 'Sekunden, Rahmen-px, Deckkraft 0..1. Bei prefers-reduced-motion steht alles; Wellen, Staub, Partikel aus.',
  wimpel: { periodeS: 1.7, stauchung: 0.82, neigungGrad: 5 }, flackern: { periodeS: 0.55, skalaY: 1.18 }, funkel: { periodeS: 4.6 },
  treiben: { periodeS: 18, wegPx: 90, deckkraft: [0, 0.9] },
  strahlen: { periodeS: 5.5, deckkraft: [0.72, 1] }, ritzen: { periodeS: 2.6, deckkraft: [0.55, 1] },
  goldstaub: { anzahl: 46, lebenS: 11, radiusPx: [1.6, 3], farbe: '#fff0b0', feld: [520, 40, 360, 360], driftPx: [-150, -40] },
  lidschlag: { periodeS: 5.2, dauerS: 0.18 }, winken: { periodeS: 1.4, grad: 12, drehpunkt: [940, 262] },
  leisesKlopfen: { alleS: 3.6, ausschlagPxJeZustand: [0, 3.6, 3, 2.4, 1.8, 1.2], staubStueck: 3 },
  grossesKlopfen: { beuleS: 0.7, beulePx: 7, wellenVerzugS: 0.14, welleSichtbarS: 0.6, stolpernS: 1.1, stolpernGrad: 22, stolpernHuepfPx: 10, nachklangS: 2.2, ladezeitS: 25, hinweis: 'Zahlen Platzhalter, der Mensch entscheidet' },
};
fs.writeFileSync(D + 'orogas-klopft-motion.json', JSON.stringify(M, null, 1));
fs.writeFileSync(D + 'orogas-klopft-positions.json', JSON.stringify({ _info: 'Zustandsfiguren (figures/*.svg) liegen in Rahmen-px, also bei (0,0) zeichnen. Stimmung: [Figur, x, y, Bewegung, Verzug s, Massstab], Ursprung = Fuß.', reihenfolge: Object.fromEntries([5, 4, 3, 2, 1, 0].map((n) => [n, [`strahlen-${n}`, ...torLagen(n)]])), stimmung: P.stimmung, staubfall: P.staubfall, schlussstein: P.schlussstein, spaltBreiteJeRiegel: GAP, riegel: BOLTS }, null, 1));
