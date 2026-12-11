import fs from 'node:fs';
import path from 'node:path';
import { build, svgOf } from './scene-a.mjs';
import { makeFigures } from './figs.mjs';
import { moveElements } from '/Users/yuki/project-towerdefence/src/props.js';
const OUT = '/Users/yuki/project-towerdefence/docs/design/export/zangenangriff';
const KW = '/Users/yuki/project-towerdefence/docs/design/export/kuestenwacht/figures';
fs.mkdirSync(OUT + '/figures-a', { recursive: true });
const S = build();
const svg = svgOf(S);
fs.writeFileSync(OUT + '/zangenangriff-a-scene.svg', svg);
fs.writeFileSync('a.svg', svg);
// Figuren: neue erzeugen, Küstenwacht-Teile kopieren
const figs = makeFigures();
for (const [n, t] of Object.entries(figs)) fs.writeFileSync(`${OUT}/figures-a/${n}.svg`, t);
const used = [...new Set(S.anim.map((a) => a.figur))];
const copied = [];
for (const n of used) if (!figs[n]) { fs.copyFileSync(`${KW}/${n}.svg`, `${OUT}/figures-a/${n}.svg`); copied.push(n); }
const inner = (t) => t.split('\n').slice(1, -2).join('');
// Bewegungswerte (Quelle: kuestenwacht/animationen.json, Ergänzungen mit "neu")
const motion = {
  hinweis: 'Eine Quelle für Szene und Bewegung: zangenangriff-a-scene.svg (statisch) + diese Datei. Figuren in figures-a/ haben ihren Anker bei (0,0); positionen: Koordinaten in Rahmen-px (wie die Szene, Feld ab 50,50, Kachel 40). Nur Klassen, die painted-coast.js / painted-pirates.js schon animieren; Werte wörtlich aus kuestenwacht/animationen.json, außer "spin" (andere Periode) und "walk" (Länge). Nichts davon liegt auf Bauplätzen: Alle Figuren stehen im Außenrand (x < 50 oder x > 850 oder y < 50) bzw. auf Hindernis-Kacheln.',
  szene: 'zangenangriff-a-scene.svg', viewBox: '-340 -10 1580 680', feldUrsprung: [50, 50], kachel: 40,
  klassen: {
    wave: { periode: 1.2, bewegung: 'Maßstab (1,1) -> (0.9,1.08), hin und zurück', pivot: 'linke Kante, Mitte der Tuchhöhe', quelle: 'kuestenwacht/animationen.json wave', figuren: ['fahne-1', 'fahne-2', 'fahne-3', 'fahne-4'] },
    rise: { periode: 6, bewegung: 'linear: Deckkraft 0 -> 0.9 (bei 15 %) -> 0; Verschiebung (0,0) -> (40,-60) px; Maßstab 0.6 -> 1.5', quelle: 'kuestenwacht/animationen.json rise', figuren: ['rauch-faden', 'rauch-faden-2'], hinweis: 'Rauch aus Schornsteinen und dem Kessel; Verschiebung auf (14,-40) px verkürzen, damit er nicht auf Bauplätze reicht (nur Außenrand)' },
    flick: { periode: 0.5, bewegung: 'Maßstab (1,1) <-> (0.88,1.14), hin und zurück', pivot: 'Fuß Mitte', quelle: 'kuestenwacht/animationen.json flick', figuren: ['flamme-2', 'flamme-3'] },
    glitzer: { periode: 3, bewegung: 'Deckkraft 0.1 -> 1 -> 0.1', quelle: 'kuestenwacht/animationen.json glitzer', figuren: ['licht-lampion', 'glitzer'], hinweis: 'licht-lampion (neu): kleiner warmer Hof über jedem Lampion, pulsiert statt Flächenlicht; Radius 10 px' },
    drift: { periode: 9, bewegung: 'hin und zurück (0,0) -> (18,-6) px, ease-in-out', quelle: 'kuestenwacht/animationen.json drift', figuren: ['laub-1', 'laub-2', 'laub-3'], hinweis: 'Laub treibt nur im Waldrand links (x < 0)' },
    spin: { periode: 24, bewegung: '360 Grad linear', pivot: 'Nabe (0,0)', quelle: 'PIRATE_MOTION.whirl (6 s) mit Periode 24 s', figuren: ['muehle-fluegel'], neu: 'nur die Periode' },
    walk: { periode: 12, bewegung: 'hin und zurück: y 0 -> 46 px, ease-in-out', quelle: 'kuestenwacht/animationen.json walk', figuren: ['dorfbewohner-1', 'dorfbewohner-2'] },
  },
  reduziertBewegung: 'prefers-reduced-motion: alle stehen in der Anfangslage; rise Deckkraft 0.6 stehend; glitzer 0.7 stehend',
  positionen: S.anim,
};
fs.writeFileSync(OUT + '/zangenangriff-a-motion.json', JSON.stringify(motion, null, 1));
// Vorschau (Scratchpad): Szene plus Figuren in Ruhepose
let prev = svg.replace('</svg>', '');
for (const a of S.anim) { const t = figs[a.figur] || fs.readFileSync(`${KW}/${a.figur}.svg`, 'utf8'); if (a.figur === 'licht-lampion') continue; prev += moveElements(inner(t), a.x, a.y, 1) + '\n'; }
fs.writeFileSync('a-preview.svg', prev + '</svg>\n');
console.log('Elemente', S.out.length, 'Anim', S.anim.length, 'kopiert', copied.join(','), 'Bytes', svg.length);
