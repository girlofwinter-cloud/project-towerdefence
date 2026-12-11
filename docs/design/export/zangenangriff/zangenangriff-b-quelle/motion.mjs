// Bewegungsdaten der Variante B: Klassen aus Küstenwacht animationen.json (unverändert übernommen) plus Positionsliste
// Aufruf: node motion.mjs <anims.json> <ausgabe.json>
import fs from 'node:fs';
import { OBST } from './boden.mjs';
const [animsPath, outPath] = process.argv.slice(2);
const K = JSON.parse(fs.readFileSync('/Users/yuki/project-towerdefence/docs/design/export/kuestenwacht/animationen.json', 'utf8'));
const used = ['wave', 'spin', 'rise', 'flick', 'curl', 'gull', 'walk'];
const positionen = JSON.parse(fs.readFileSync(animsPath, 'utf8'));
const klassen = Object.fromEntries(used.map((k) => [k, { ...K[k], quelle: 'wiederverwendet: Küstenwacht animationen.json, Klasse ' + k }]));
const figuren = {
  muehlenfluegel: { datei: 'zangenangriff-b-figures/muehlenfluegel.svg', herkunft: 'neu', anker: 'Nabe (0,0)', klasse: 'spin' },
  lampion: { datei: 'zangenangriff-b-figures/lampion.svg', herkunft: 'neu', anker: 'Aufhängung (0,0)', klasse: 'curl' },
  'rauch-faden': { datei: 'zangenangriff-b-figures/rauch-faden.svg', herkunft: 'Index 2 (Küstenwacht figures/rauch-faden.svg)', anker: 'Schornsteinmündung', klasse: 'rise' },
  'fahne-2': { datei: 'zangenangriff-b-figures/fahne-2.svg', herkunft: 'Index 2 (Küstenwacht figures/fahne-2.svg)', anker: 'Mastspitze', klasse: 'wave' },
  flamme: { datei: 'zangenangriff-b-figures/flamme.svg', herkunft: 'Index 2 (Küstenwacht figures/flamme.svg)', anker: 'Fuß der Flamme', klasse: 'flick' },
  moewe: { datei: 'zangenangriff-b-figures/moewe.svg', herkunft: 'Index 2 (Küstenwacht figures/moewe.svg), hier als Krähe', anker: 'Mitte', klasse: 'gull' },
  'wanderer-1': { datei: 'zangenangriff-b-figures/wanderer-1.svg', herkunft: 'Index 2 (Küstenwacht figures/wanderer-1.svg)', anker: 'Fuß', klasse: 'walk' },
  'wanderer-2': { datei: 'zangenangriff-b-figures/wanderer-2.svg', herkunft: 'Index 2 (Küstenwacht figures/wanderer-2.svg)', anker: 'Fuß', klasse: 'walk' },
};
const json = {
  hinweis: 'Variante B (mutig). Koordinaten in Rahmen-px des Spiels (Feldursprung 50,50; Kachel 40), Figur-Ursprung (0,0) = Anker, optional scale. Werte der Klassen stammen unverändert aus der Küstenwacht (animationen.json); Phase = negative Verzögerung (phase_s). prefers-reduced-motion: alle stehen in der Anfangslage.',
  szene: 'zangenangriff-b-scene.svg', viewBox: '-340 -10 1580 680',
  klassen, figuren, positionen,
  hindernisse: OBST,
};
fs.writeFileSync(outPath, JSON.stringify(json, null, 1));
console.log('positionen', positionen.length);
