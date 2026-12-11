// Bewegungsdaten Albtraum "Fest verwüstet": Klassen aus Küstenwacht animationen.json (unverändert, ohne walk) plus Positionsliste
// Aufruf: node motion.mjs <anims.json> <ausgabe.json>
import fs from 'node:fs';
import { OBST } from './boden.mjs';
const [animsPath, outPath] = process.argv.slice(2);
const K = JSON.parse(fs.readFileSync(new URL('../../kuestenwacht/animationen.json', import.meta.url), 'utf8'));
const used = ['wave', 'spin', 'rise', 'flick', 'curl', 'gull'];
const positionen = JSON.parse(fs.readFileSync(animsPath, 'utf8'));
const klassen = Object.fromEntries(used.map((k) => [k, { ...K[k], quelle: 'wiederverwendet: Küstenwacht animationen.json, Klasse ' + k }]));
const B = 'zangenangriff-b-figures/', A = 'zangenangriff-b-albtraum-figures/';
const figuren = {
  'muehlenfluegel-nacht': { datei: A + 'muehlenfluegel-nacht.svg', herkunft: 'abgeleitet aus -b-figures/muehlenfluegel.svg (Nachtfarben, ein Segel abgerissen)', anker: 'Nabe (0,0)', klasse: 'spin' },
  'lampion-nacht': { datei: A + 'lampion-nacht.svg', herkunft: 'abgeleitet aus -b-figures/lampion.svg (leuchtend, kleine Höfe)', anker: 'Aufhängung (0,0)', klasse: 'curl' },
  'rauch-faden-nacht': { datei: A + 'rauch-faden-nacht.svg', herkunft: 'abgeleitet aus Index 2 rauch-faden (kühles Grau, dünner)', anker: 'Schornsteinmündung', klasse: 'rise' },
  'fahne-zerfetzt': { datei: A + 'fahne-zerfetzt.svg', herkunft: 'abgeleitet aus Index 2 fahne-2 (Zackenkante, Fetzen fehlt)', anker: 'Mastspitze', klasse: 'wave' },
  flamme: { datei: B + 'flamme.svg', herkunft: 'Index 2 flamme, unverändert (-b-figures)', anker: 'Fuß der Flamme', klasse: 'flick' },
  kraehe: { datei: A + 'kraehe.svg', herkunft: 'abgeleitet aus Index 2 moewe (dunkle Krähe mit heller Kante)', anker: 'Mitte', klasse: 'gull' },
};
const json = {
  hinweis: 'Albtraum "Fest verwüstet" (Mondnacht) zu Zangenangriff Variante B. Koordinaten in Rahmen-px des Spiels (Feldursprung 50,50; Kachel 40), Figur-Ursprung (0,0) = Anker, optional scale. Phase = negative Verzögerung (phase_s). Eintrag "periode" überschreibt die Klassenperiode (nur Mühlenflügel: 18 s statt 6 s, "dreht langsam"). Klasse walk entfällt (Dorfbewohner geflohen). prefers-reduced-motion: alle stehen in der Anfangslage.',
  szene: 'zangenangriff-b-albtraum-scene.svg', viewBox: '-340 -10 1580 680', basis: 'zangenangriff-b-scene.svg (Normal-B)',
  klassen, figuren, positionen,
  hindernisse: OBST,
};
fs.writeFileSync(outPath, JSON.stringify(json, null, 1));
const cnt = {}; positionen.forEach((p) => (cnt[p.figur] = (cnt[p.figur] || 0) + 1));
console.log('positionen', positionen.length, JSON.stringify(cnt));
