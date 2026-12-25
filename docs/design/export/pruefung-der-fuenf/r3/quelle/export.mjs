import fs from 'fs';
import { D } from './compose.mjs';
import { GOTT, STUHL, STUHL6 } from './layout.mjs';
const F = JSON.parse(fs.readFileSync(D + 'figures/fx-positions.json'));
export const M = {
  _einheit: 'Sekunden und Rahmen-px; jede Figur bewegt sich um ihren Ursprung; reduced motion: alles steht, fallende/steigende Teile ausgeblendet',
  atmen: { periodeS: 3.4, deckkraft: [0.6, 1] }, nebeln: { periodeS: 9, dx: 14, deckkraft: [0.55, 1] }, wehen: { periodeS: 3.2, dx: 26 }, treiben: { periodeS: 5, dx: 58, dy: 14, drehenDeg: 180 },
  steigen: { periodeS: 2.6, dy: -40 }, fallen: { periodeS: 4.6, dx: -10, dy: 56 }, funkeln: { periodeS: 2.8, skala: [0.3, 1.15] }, flimmern: { periodeS: 2, dy: -12, deckkraft: [0.3, 1] },
  wiegen: { periodeS: 7, dx: 7, dy: -4 }, zucken: { periodeS: 2.6, anteilSichtbar: 0.22 }, ziehen: { periodeS: 34, dx: 60 }, schieben: { periodeS: 1.1, dx: -46 }, ring: { periodeS: 1.4, skala: [0.4, 2] },
  schlag: { periodeS: 1.4, winkelDeg: [-50, 20] }, spriessen: { periodeS: 1.8, skala: [0.1, 1.1] }, aufscheinen: { periodeS: 1.8 }, bahn: { dauerS: 1.1, verzugJePunktS: 0.075, punkte: 22 }, torlicht: { dauerS: 4 },
  mechanik: { hilfeWirktS: 3, ladenS: 20, stoerWellen: 4, hinweis: 'Zahlen sind Platzhalter, Balancing entscheidet der Mensch' },
};
fs.writeFileSync(D + 'pruefung-der-fuenf-motion.json', JSON.stringify(M, null, 1));
fs.writeFileSync(D + 'pruefung-der-fuenf-positions.json', JSON.stringify({ _info: 'Rahmen-px (Kachel 40, Feld ab 50,50); Goetter [x,y,Massstab] = Mitte Sockelunterkante; Effekte [figur,x,y,massstab,bewegung,verzugS]; stimmung [figur,x,y,bewegung,verzugS,massstab]', goetter: GOTT, stuehle: STUHL, sechsterStuhl: STUHL6, tor: [550, 108], ...F }));
