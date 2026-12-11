// Bewegungsdaten Wiese V1: Klassen (aus Küstenwacht animationen.json wiederverwendet, plus neue) und Positionsliste. node motion.mjs <anims.json> <out.json>
import fs from 'node:fs';
import { OBST, WATER_TILES } from './boden.mjs';
const [animsPath, outPath] = process.argv.slice(2);
const K = JSON.parse(fs.readFileSync('/Users/yuki/td-wiese/docs/design/export/kuestenwacht/animationen.json', 'utf8'));
const re = (k) => ({ ...K[k], quelle: 'wiederverwendet: Küstenwacht animationen.json, Klasse ' + k });
const klassen = {
  wave: re('wave'), spin: { ...re('spin'), pivot: 'Mitte der Figur (Nabe); periode_s je Position überschreibt die Periode (Mühlrad 14 s)' }, rise: re('rise'), drift: re('drift'), glitzer: re('glitzer'), gull: re('gull'),
  swing: { periode: 3.2, bewegung: 'Drehung -9 Grad -> +9 Grad, hin und zurück, ease-in-out', pivot: 'Aufhängung (0,0) oben in der Figur', quelle: 'NEU: Schaukel der Lindenmutter' },
  summ: { periode: 1.6, bewegung: 'kleiner Kreis, Radius 5 px (x = 5 sin t, y = 4 cos 2t); Libellen und Bienen schwirren', pivot: 'keiner (Verschiebung)', quelle: 'NEU: Bienen am Stand, Libellen am Fluss' },
  blatt: { periode: 7, bewegung: 'linear: Deckkraft 0 -> 0.9 (bei 15 %) -> 0; Verschiebung (0,0) -> (-18,46) px; Drehung 0 -> 160 Grad', pivot: 'Mitte', quelle: 'NEU: Kirschblütenblätter (ähnlich ember, fallen statt zu steigen)' },
};
const figuren = {
  muehlrad: { datei: 'wiese-v1-figures/muehlrad.svg', herkunft: 'neu', anker: 'Nabe (0,0), Radius 22 (Standbild-Größe 44 px)', klasse: 'spin' },
  schaukel: { datei: 'wiese-v1-figures/schaukel.svg', herkunft: 'neu', anker: 'Aufhängung am Ast (0,0), hängt 33 px nach unten', klasse: 'swing' },
  'fahne-linde': { datei: 'wiese-v1-figures/fahne-linde.svg', herkunft: 'neu (Form wie Index 2 fahne-2, Tuch creme mit Lindenblatt)', anker: 'Mastspitze (0,0)', klasse: 'wave' },
  ente: { datei: 'wiese-v1-figures/ente.svg', herkunft: 'neu', anker: 'Wasserlinie Mitte (0,0)', klasse: 'drift' },
  'schmetterling-rosa': { datei: 'wiese-v1-figures/schmetterling-rosa.svg', herkunft: 'neu', anker: 'Mitte', klasse: 'gull' },
  'schmetterling-gelb': { datei: 'wiese-v1-figures/schmetterling-gelb.svg', herkunft: 'neu', anker: 'Mitte', klasse: 'gull' },
  biene: { datei: 'wiese-v1-figures/biene.svg', herkunft: 'neu', anker: 'Mitte', klasse: 'summ' },
  blatt: { datei: 'wiese-v1-figures/blatt.svg', herkunft: 'neu', anker: 'Mitte', klasse: 'blatt' },
  libelle: { datei: 'wiese-v1-figures/libelle.svg', herkunft: 'neu', anker: 'Mitte', klasse: 'summ' },
  'rauch-faden': { datei: 'wiese-v1-figures/rauch-faden.svg', herkunft: 'Index 2 (Küstenwacht figures/rauch-faden.svg)', anker: 'Schornsteinmündung', klasse: 'rise' },
  moewe: { datei: 'wiese-v1-figures/moewe.svg', herkunft: 'Index 2 (Küstenwacht figures/moewe.svg), hier als Schwalbe', anker: 'Mitte', klasse: 'gull' },
  glitzer: { datei: 'wiese-v1-figures/glitzer.svg', herkunft: 'Index 2 (Küstenwacht figures/glitzer.svg)', anker: 'Mitte; Wasserglanz auf Fluss und See, Tau auf Wiese und Rand (tau: true)', klasse: 'glitzer' },
};
const positionen = JSON.parse(fs.readFileSync(animsPath, 'utf8'));
const json = {
  hinweis: 'Wiese neu, Variante 1 "Aufbruch in Lindenbach". Koordinaten in Rahmen-px des Spiels (Feldursprung 50,50; Kachel 40), Figur-Ursprung (0,0) = Anker, optional scale; Figur-Kantenlänge 140 px bei scale 1. Phase = negative Verzögerung (phase_s). Klassen aus der Küstenwacht unverändert, neue Klassen steht dabei. prefers-reduced-motion: alle stehen in der Anfangslage, Glitzer und Blätter entfallen.',
  szene: 'wiese-v1-scene.svg', viewBox: '-340 -10 1580 680',
  klassen, figuren, positionen,
  hindernisse: OBST, wasserKacheln: WATER_TILES,
};
fs.writeFileSync(outPath, JSON.stringify(json, null, 1));
console.log('positionen', positionen.length);
