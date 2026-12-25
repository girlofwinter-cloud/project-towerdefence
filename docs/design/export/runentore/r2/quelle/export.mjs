import fs from 'fs';
import { FIG, STEINE } from './figs.mjs';
import { P, D, BAHNEN } from './compose.mjs';
import { ROUTES } from './weg.mjs';
for (const [n, body] of Object.entries(FIG)) fs.writeFileSync(D + `figures/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -170 220 220" overflow="visible">${body}</svg>\n`);
export const M = {
  _info: 'Zeiten in s, Wege in Rahmen-px (Kachel 40, Feld ab 50,50)',
  steine: { periodeS: 6, hubPx: 6, hubPxGross: 8, versatz: 'positions.steine[].phase' },
  film: { pulsPeriodeS: 2.4, skala: [.96, 1.05] },
  wirbel: { periodeS: 3.2, periodeUmgestelltS: 2.2, art: 'translate(x y) scale(1 1.8) rotate(a) scale(1 0.55); umgestellt rueckwaerts' },
  bahnen: { art: 'quadratische Bezier positions.bahnen.a|b|um; Funken wandern von Start nach Ziel', anzahl: { a: 9, b: 13, um: 13, ehrenrunde: 22 }, laufS: 3.4, laufUmS: 2.2, deckkraftBandUm: 1.1, deckkraftBandRunde: 1.8 },
  tor: { laedtS: 18, ladestufen: 8, geladenPulsS: 1.2, geladenSkala: [1, 1.07], aufloesenS: .35, zusammensetzenS: .45, funkenJeGegner: 7 },
  steinGross: { rundeAufleuchtenS: 2.5 },
  wolken: { periodeS: 46, wegPx: 90 }, schleier: { periodeS: 17, wegPx: 26, deckkraft: [.5, 1] },
  glitzer: { periodeS: 3.4, deckkraft: [.25, 1], skala: [.7, 1.15], versatzS: 'index*0.61 mod 3.4' },
  voegel: { periodeS: 22, wegPx: 160, hubPx: 12 },
  riese: { art: 'Kopf steht (Teil der Szene); Atem: figures/atem.svg an positions.atem hebt und senkt sich', periodeS: 6.5, wegPx: [10, -8], skala: [.55, 1.15], deckkraft: [.15, 1] },
  reducedMotion: 'alles steht; Torzustand bleibt durch Farbe, Ring, Ladesteinchen und Bahn lesbar',
};
fs.writeFileSync(D + 'runentore-motion.json', JSON.stringify(M, null, 1));
const thin = (l) => l.filter((_, i) => i % 2 === 0 || i === l.length - 1).map((p) => [Math.round(p[0]), Math.round(p[1])]);
export const ROUTEN = ROUTES.map(thin);
fs.writeFileSync(D + 'runentore-positions.json', JSON.stringify({ _info: 'Rahmen-px; Figur = figures/<name>.svg, Ursprung = Anker', steine: P.steine.map((s) => ({ ...s, figur: 'stein-' + s.id })), tore: P.tore.map((t) => ({ ...t, figuren: [`tor-${t.id}-hinten`, 'film', 'wirbel', `tor-${t.id}-vorn`], wirbelDy: -6 })), tippTor: P.tippTor, tippflaeche: P.tippflaeche, atem: P.atem, bahnen: BAHNEN, wolken: P.wolken, schleier: P.schleier, voegel: P.voegel, glitzer: P.glitzer, wege: ROUTEN }));
