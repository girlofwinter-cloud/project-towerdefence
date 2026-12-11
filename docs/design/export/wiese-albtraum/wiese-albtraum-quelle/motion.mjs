// Bewegungsdaten Wiese Albtraum "Der Fluch von Lindenbach": Klassen (Küstenwacht, Geisterflotte, Wiese neu unverändert wiederverwendet, plus neu: blink) und Positionsliste.
// Aufruf: node motion.mjs <anims.json> <ausgabe.json>
import fs from 'node:fs';
import { OBST, WATER_TILES } from './boden.mjs';
const [animsPath, outPath] = process.argv.slice(2);
const rd = (rel) => JSON.parse(fs.readFileSync(new URL(rel, import.meta.url), 'utf8'));
const K = rd('../../kuestenwacht/animationen.json'), G = rd('../../kuestenwacht-geisterflotte/animationen.json'), W = rd('../../wiese/wiese-v1-motion.json').klassen;
const from = (src, k, name) => ({ ...src[k], quelle: 'wiederverwendet: ' + name + ', Klasse ' + k });
const klassen = {
  wave: from(K, 'wave', 'Küstenwacht animationen.json'), spin: { ...from(K, 'spin', 'Küstenwacht animationen.json'), pivot: 'Mitte der Figur (Nabe); periode_s je Position überschreibt die Periode (Mühlrad 40 s)' },
  rise: from(K, 'rise', 'Küstenwacht animationen.json'), drift: from(K, 'drift', 'Küstenwacht animationen.json'), drift2: from(G, 'drift2', 'Geisterflotte animationen.json'), glitzer: from(K, 'glitzer', 'Küstenwacht animationen.json'),
  gull: from(K, 'gull', 'Küstenwacht animationen.json'), bob: from(K, 'bob', 'Küstenwacht animationen.json'),
  ember: { ...from(K, 'ember', 'Küstenwacht animationen.json'), pivot: 'Mitte; periode_s je Position überschreibt die Periode (Glühwürmchen 4,5 s)' },
  atem: { ...from(G, 'atem', 'Geisterflotte animationen.json'), pivot: 'Mitte; periode_s je Position überschreibt die Periode (Pilzschein 2,6 s); Nebelbänder tragen die Gruppe class="atem" in der Figur' },
  swing: from(W, 'swing', 'Wiese neu wiese-v1-motion.json'), summ: from(W, 'summ', 'Wiese neu wiese-v1-motion.json'), blatt: from(W, 'blatt', 'Wiese neu wiese-v1-motion.json'),
  blink: { periode: 5.5, bewegung: 'Maßstab (1,1): bleibt offen, bei 92 % bis 96 % Maßstab y 1 -> 0.1 -> 1 (kurzes Blinzeln); je Position phase_s versetzt', pivot: 'Mitte der Figur (Anker)', quelle: 'NEU (Vorbild alter Wiese-Albtraum: Augen blinken 5,5 s, Bauvorlage Karte-Wiese-Albtraum.md)' },
};
const A = 'wiese-albtraum-figures/';
const figuren = {
  'muehlrad-kaputt': { datei: A + 'muehlrad-kaputt.svg', herkunft: 'neu, abgeleitet aus wiese-v1-figures/muehlrad.svg (drei Schaufeln fehlen, Moos am Kranz)', anker: 'Nabe (0,0), Radius 22 (Standbild-Größe 44 px)', klasse: 'spin' },
  'schaukel-alt': { datei: A + 'schaukel-alt.svg', herkunft: 'neu, abgeleitet aus wiese-v1-figures/schaukel.svg (Brett schief, ein Seil länger)', anker: 'Aufhängung am Ast (0,0), hängt ca. 36 px nach unten', klasse: 'swing' },
  'fahne-zerfetzt': { datei: A + 'fahne-zerfetzt.svg', herkunft: 'neu, abgeleitet aus wiese-v1-figures/fahne-linde.svg (Zackenkante, verblasst, welkes Blatt)', anker: 'Mastspitze (0,0)', klasse: 'wave' },
  'biene-geist': { datei: A + 'biene-geist.svg', herkunft: 'neu, abgeleitet aus wiese-v1-figures/biene.svg (leuchtet giftgrün)', anker: 'Mitte', klasse: 'summ' },
  'blatt-geist': { datei: A + 'blatt-geist.svg', herkunft: 'neu, abgeleitet aus wiese-v1-figures/blatt.svg (fahlviolett, schwacher Schein)', anker: 'Mitte', klasse: 'blatt' },
  augenpaar: { datei: A + 'augenpaar.svg', herkunft: 'neu (Augen-Marken des alten Wiese-Albtraums, nm-eye-moss #d8ff5a)', anker: 'Mitte zwischen den Augen', klasse: 'blink' },
  gluehwuermchen: { datei: A + 'gluehwuermchen.svg', herkunft: 'neu (alter Wiese-Albtraum: Glühwürmchen Kern #efffc8, Hof #d8ff9a)', anker: 'Mitte', klasse: 'ember' },
  pilzschein: { datei: A + 'pilzschein.svg', herkunft: 'neu (alter Wiese-Albtraum: Pilzschein nm-shroom, pulse)', anker: 'Mitte des Pilzhofs', klasse: 'atem' },
  'rauch-faden-nacht': { datei: A + 'rauch-faden-nacht.svg', herkunft: 'Index 2e (zangenangriff-b-albtraum-figures/rauch-faden-nacht.svg)', anker: 'Schornsteinmündung', klasse: 'rise' },
  kraehe: { datei: A + 'kraehe.svg', herkunft: 'Index 2e (zangenangriff-b-albtraum-figures/kraehe.svg)', anker: 'Mitte', klasse: 'gull' },
  irrlicht: { datei: A + 'irrlicht.svg', herkunft: 'Index 2c (kuestenwacht-geisterflotte/figures/irrlicht.svg)', anker: 'Mitte', klasse: 'bob' },
  fledermaus: { datei: A + 'fledermaus.svg', herkunft: 'Index 2c (kuestenwacht-geisterflotte/figures/fledermaus.svg)', anker: 'Mitte', klasse: 'gull' },
  'nebel-band': { datei: A + 'nebel-band.svg', herkunft: 'Index 2c (kuestenwacht-geisterflotte/figures/nebel-band.svg), ca. 300 x 34 px bei scale 1', anker: 'Bandmitte', klasse: 'drift / drift2' },
  'nebel-band-duenn': { datei: A + 'nebel-band-duenn.svg', herkunft: 'Index 2c (kuestenwacht-geisterflotte/figures/nebel-band-duenn.svg)', anker: 'Bandmitte', klasse: 'drift / drift2' },
  glitzer: { datei: A + 'glitzer.svg', herkunft: 'Index 2 (Küstenwacht figures/glitzer.svg)', anker: 'Mitte; Wasserglanz auf Fluss und See', klasse: 'glitzer' },
};
const positionen = JSON.parse(fs.readFileSync(animsPath, 'utf8'));
const json = {
  hinweis: 'Wiese Albtraum "Der Fluch von Lindenbach" (Mondnacht im Nebelmoor), Delta auf Wiese neu V1. Koordinaten in Rahmen-px des Spiels (Feldursprung 50,50; Kachel 40), Figur-Ursprung (0,0) = Anker, optional scale; Figur-Kantenlänge 140 px bei scale 1. Phase = negative Verzögerung (phase_s). Eintrag periode_s überschreibt die Klassenperiode. Nebelbänder nur als dünner Hauch im Außenrand und über Wasser, nie über Weg, Bauplätzen, Hindernissen oder Gegnern; Feld deckkraft = Faktor auf die Figur-Deckkraft (je Schicht höchstens 0.074, Summe über alle Schichten höchstens 0.1); atem wächst nie über die Figur-Deckkraft (nur 0.6 -> 1 davon). Zeichenreihenfolge: Szene, Nebelbänder, Figuren, dann Türme, Gegner, Lebensbalken, Bauvorschau. prefers-reduced-motion: alle stehen in der Anfangslage (Augen offen), Glühwürmchen, Blätter, Glitzer und Fledermäuse entfallen.',
  szene: 'wiese-albtraum-scene.svg', viewBox: '-340 -10 1580 680', basis: 'wiese/wiese-v1-scene.svg (Wiese neu V1, Normal)',
  klassen, figuren, positionen,
  hindernisse: OBST, wasserKacheln: WATER_TILES,
};
fs.writeFileSync(outPath, JSON.stringify(json, null, 1));
const cnt = {}; positionen.forEach((p) => (cnt[p.figur] = (cnt[p.figur] || 0) + 1));
console.log('positionen', positionen.length, JSON.stringify(cnt));
