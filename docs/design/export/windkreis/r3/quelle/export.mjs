// figures/*.svg, motion.json, positions.json, hindernisse.json, Pruefungen
import fs from 'fs';
import { parseFigure } from '/private/tmp/claude-501/s/470520097575/scratchpad/wt/src/svg-figure.js';
import { FIG, WIND, ABSTAND, SCHLEIER } from './figs.mjs';
import { FARBEN } from './schleier.mjs';
import { P, D } from './compose.mjs';
import { GRUPPEN, BLOCK, FREI } from './scene.mjs';
import { PATHSET, HALF } from './weg.mjs';
fs.rmSync(D + 'figures', { recursive: true, force: true }); fs.mkdirSync(D + 'figures');
for (const [n, body] of Object.entries(FIG)) fs.writeFileSync(D + `figures/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-400 -300 1600 1000" overflow="visible">\n${body}\n</svg>\n`);
export const MOTION = {
  hinweis: 'Zeiten in Sekunden, Laengen in Rahmen-px. Platzhalter der Mechanik entscheidet der Mensch.',
  steine: { periodeS: 4.6, hubPx: 4, hubPxGross: 6, phase: 'positions.steine[].phase (rad)' },
  schleier: { tempoPxS: 58, abstandPx: ABSTAND, lenPx: SCHLEIER.len, breitePx: SCHLEIER.breite, wellePhaseJeS: 2.2, farben: FARBEN, form: 'quelle/schleier.mjs' },
  randhalme: { periodeS: 1.4, neigungGrad: 9, versatzJeStueckS: 0.11 },
  ruht: { bewegung: 'keine' },
  pfeile: { pulsPeriodeS: 1.6, deckkraft: [0.75, 1], drehungS: 0.5 },
  bereit: { periodeS: 1.6, skala: [0.985, 1.02], deckkraft: [0.55, 1], sternSkala: [0.65, 0.95] },
  laden: { dauerS: 12, stufen: 6, reihenfolge: P.runde },
  drehen: { dauerS: 1.8, grosserSteinDrehungen: 1, achse: 'senkrecht (scaleX = cos)', runenNacheinanderS: 0.16, schleier: { lenPx: 180, breitePx: 16, abstandPx: 190, tempoPxS: 520 }, sternSkala: [0.8, 2.2], nebelHebtPx: 26, runenbild: 'ein 0 bis 0,3, halten bis 0,7, aus', spirale: { drehGrad: 90, skala: [0.35, 1.12] } },
  ansage: { dauerS: 3, anemorEinS: 0.5, anemorWogenPx: 6, geistBlinkS: 0.8, geistDeckkraft: [0.25, 0.9] },
  blaetter: { anzahl: 22, umlaufS: [16, 30], mitte: [450, 376], radiusX: [180, 520], radiusY: [130, 310], richtung: 'A Uhrzeigersinn, B gegen' },
  nebel: { wegPx: 46, periodeS: 17, fussPeriodeS: 5.5 },
  glitzer: { periodeS: 3.4, versatzS: 0.61, deckkraft: [0.3, 1], skala: [0.6, 1.35], anzahl: 'positions.glitzer' },
  leuchtpunkte: { periodeS: 7, wegPx: 7 },
  kranz: { teilchen: 26, radien: [[76, 24], [62, 19]], umlaufS: [11, 8], richtung: 'wie Wind' },
  runenAtem: { periodeS: 6, versatzS: 0.9 },
  lichtstaub: { periodeS: 5.5, steigPx: 34, deckkraft: [0, 1, 0] },
  funkel: { periodeS: 3.2, skala: [0.3, 1.1] },
  rauch: { periodeS: 4.2, steigPx: 18, deckkraft: [0, 0.8, 0] },
  fuchs: { atemPeriodeS: 3.8, skalaY: [1, 1.05], wachBei: ['ansage', 'dreht'] },
  reduzierteBewegung: 'alles steht: Schleier an ihren Ruheplaetzen (positions.windfahnen), kein Stoss, Zustand wechselt sofort',
};
fs.writeFileSync(D + 'windkreis-motion.json', JSON.stringify(MOTION, null, 1));
fs.writeFileSync(D + 'windkreis-positions.json', JSON.stringify({ ...P, windfahnen: { a: WIND.a.fahnen, b: WIND.b.fahnen, format: '[Stueck in haelften, Bogenlaenge des Schleierkopfs]' }, rand: { a: WIND.a.rand, b: WIND.b.rand, format: '[x, y, Winkel, Figur]' }, haelften: Object.fromEntries(['a', 'b'].map((k) => [k, HALF[k].map((l) => l.filter((_, i) => i % 3 === 0 || i === l.length - 1).map((p) => [Math.round(p[0]), Math.round(p[1])]))])) }));
const bad = [...BLOCK].filter((k) => PATHSET.has(k));
fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ frei: FREI, gesperrt: BLOCK.size, wegkacheln: PATHSET.size, gruppen: GRUPPEN }, null, 1));
console.log('Hindernis auf Weg:', bad.length, 'frei', FREI);
let err = 0;
for (const f of ['windkreis-scene.svg', ...fs.readdirSync(D + 'figures').map((n) => 'figures/' + n)]) {
  const s = fs.readFileSync(D + f, 'utf8'), body = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const n = (body.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length, got = parseFigure(body).all.length;
  if (n !== got || /NaN|undefined|filter=|class=|<use|url\(/.test(s)) { err++; console.log('FEHLER', f, n, got); }
  else if (f.endsWith('scene.svg')) console.log('Szene', n, 'Formen', Math.round(s.length / 1024), 'KB');
}
console.log('Figuren', Object.keys(FIG).length, 'Fehler', err);
