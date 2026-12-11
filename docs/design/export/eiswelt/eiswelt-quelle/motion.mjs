// Bewegungsdaten Eiswelt (Normal und Albtraum): Klassen, Figuren, Positionen, Lichter, Effekte. node motion.mjs <ausgabeordner>
import fs from 'node:fs';
import { build } from './scene.mjs';
import { OBST, WATER_TILES, blockedSet, pathSet } from './boden.mjs';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const K = JSON.parse(fs.readFileSync(new URL('../../kuestenwacht/animationen.json', import.meta.url), 'utf8'));
const G = JSON.parse(fs.readFileSync(new URL('../../kuestenwacht-geisterflotte/animationen.json', import.meta.url), 'utf8'));
const re = (k, src = K, n = 'Küstenwacht animationen.json') => ({ ...src[k], quelle: `wiederverwendet: ${n}, Klasse ${k}` });
const NEU = {
  flacker: { periode: 0.55, bewegung: 'Maßstab (1,1) -> (0.94,1.16), hin und zurück, ease-in-out', pivot: 'Fuß der Figur (0,0)', quelle: 'NEU: Feuer des Frostfeuers' },
  tauchen: { periode: 12, bewegung: 'Schleife: 0 % (-30,12) Deckkraft 0 -> 10 % (-24,0) Deckkraft 1 -> 70 % (16,-1) Deckkraft 1 -> 82 % (22,12) Deckkraft 0 -> 100 % (30,12) Deckkraft 0; linear', pivot: 'keiner (Verschiebung)', quelle: 'NEU: Orca taucht auf, gleitet und taucht ab' },
  blink: { periode: 5.5, bewegung: 'Maßstab (1,1): bleibt offen, bei 92 % bis 96 % Maßstab y 1 -> 0.1 -> 1; je Position phase_s versetzt', pivot: 'Mitte der Figur', quelle: 'wiederverwendet: Wiese-Albtraum wiese-albtraum-motion.json, Klasse blink' },
};
const klassenN = { wave: re('wave'), rise: re('rise'), drift: re('drift'), glitzer: re('glitzer'), gull: re('gull'), flacker: NEU.flacker, tauchen: NEU.tauchen };
const klassenA = { ...klassenN, bob: re('bob'), drift2: re('drift2', G, 'Geisterflotte animationen.json'), atem: re('atem', G, 'Geisterflotte animationen.json'), blink: NEU.blink };
const herkunft = {
  flamme: ['neu', 'Fuß der Flamme (0,0), 28 px hoch', 'flacker'], 'fahne-frost': ['neu (Form wie Index 2 fahne-2, Tuch hellblau mit weißer Flocke)', 'Mastspitze (0,0)', 'wave'],
  orca: ['Prop orca (Index 1), Figur aus PROPS.orca', 'Wasserlinie Mitte (0,0)', 'tauchen'], eisglitzer: ['neu (weißer Stern mit blassblauem Hof, ersetzt den warmen Küstenwacht-Glitzer)', 'Mitte', 'glitzer'],
  'rauch-faden': ['Index 2 (Küstenwacht figures/rauch-faden.svg)', 'Schornsteinmündung', 'rise'], moewe: ['Index 2 (Küstenwacht figures/moewe.svg)', 'Mitte', 'gull'],
  'rauch-faden-nacht': ['Index 2g (wiese-albtraum-figures/rauch-faden-nacht.svg)', 'Schornsteinmündung', 'rise'],
  'flamme-kalt': ['neu, Albtraum (blaues Geisterfeuer)', 'Fuß (0,0)', 'flacker'], 'augenpaar-eis': ['neu, Albtraum (Form wie Index 2g augenpaar, Eisblau #bff0ff)', 'Mitte zwischen den Augen', 'blink'],
  eisgeist: ['neu, Albtraum (schwebender Eisgeist, Hof #8fe8ff)', 'Mitte', 'bob'], frostfunke: ['neu, Albtraum', 'Mitte', 'glitzer'], 'fledermaus-eis': ['neu, Albtraum', 'Mitte', 'gull'], 'nebel-band-eis': ['neu, Albtraum (Form wie Index 2c nebel-band, blaugrau; Gruppe class="atem")', 'Bandmitte', 'drift'],
};
function modus(nm) {
  const S = build(nm);
  const used = [...new Set(S.anims.map((a) => a.figur))];
  const dir = nm ? 'eiswelt-albtraum-figures' : 'eiswelt-figures';
  const figuren = Object.fromEntries(used.map((n) => [n, { datei: `${dir}/${n}.svg`, herkunft: herkunft[n][0], anker: herkunft[n][1], klasse: herkunft[n][2] }]));
  const klassen = Object.fromEntries(Object.entries(nm ? klassenA : klassenN).filter(([k]) => S.anims.some((a) => a.klasse === k)));
  const lichter = { fenster: S.lights.fenster, laternen: S.lights.laternen || [], hinweis: 'Fensterlichter und Laternen-Höfe (Fenster-Flackern und Lampen-Atmen wiederverwendet aus XMAS_MOTION window/lamp, src/config.js); Koordinaten Rahmen-px, r = Radius des Scheins' };
  const effekte = nm ? {
    schnee: { wiederverwendet: 'XMAS_MOTION.snow (drei Tiefen), Farbe #eef6f2, Schneesturm: Anzahl mal 1.4', schichten: [{ groesse: 2, anzahl: 48, tempo: 16, alpha: 0.7 }, { groesse: 3.5, anzahl: 36, tempo: 26, alpha: 0.6 }, { groesse: 6.5, anzahl: 12, tempo: 40, alpha: 0.4 }], wiegen: { amp: 8, periode: 5 }, umlauf: [-350, -150, 1600, 960] },
    eisfunkeln: { wiederverwendet: 'XMAS_MOTION.ice', farbe: '#bff0ff', hinweis: 'Funkeln sitzt in den Figuren eisglitzer/frostfunke; kein zusätzlicher Effekt nötig' },
    nebel: { hinweis: 'Nebelbänder als Figuren nebel-band-eis (Klassen drift/drift2, innere Gruppe atem), nur im Außenrand, nie über Bauplätzen' },
  } : {
    schnee: { wiederverwendet: 'XMAS_MOTION.snow (drei Tiefen) mit hellem Tag: Flocken blaugrau #a9c6dc statt weiß (weiß wäre auf Schnee unsichtbar), wenige und langsam', schichten: [{ groesse: 2, anzahl: 12, tempo: 8, alpha: 0.7 }, { groesse: 3.5, anzahl: 8, tempo: 14, alpha: 0.6 }, { groesse: 6.5, anzahl: 3, tempo: 22, alpha: 0.4 }], farbe: '#a9c6dc', wiegen: { amp: 7, periode: 5 }, umlauf: [-350, -150, 1600, 960], hinweis: 'optional; entfällt bei prefers-reduced-motion' },
    eisfunkeln: { wiederverwendet: 'XMAS_MOTION.ice (Funkeln wie glitzer)', hinweis: 'Funkeln sitzt in den Figuren eisglitzer (tau: true = auf Schnee, sonst Wasser/Meereis)' },
  };
  const bl = blockedSet();
  const json = {
    hinweis: `Eiswelt neu${nm ? ' Albtraum "Die Ewige Nacht von Frostmark" (Delta auf der Normal-Szene, gleiche Hindernisse)' : ', Variante 1 "Eishafen Frostmark" (kalter, klarer Tag)'}. Koordinaten in Rahmen-px des Spiels (Feldursprung 50,50; Kachel 40), Figur-Ursprung (0,0) = Anker, optional scale; Figur-Kantenlänge 140 px bei scale 1. Phase = negative Verzögerung (phase_s). Klassen aus der Küstenwacht/Geisterflotte unverändert, neue Klassen steht dabei. Zeichenreihenfolge: Szene, Figuren, dann Türme, Gegner, Lebensbalken, Bauvorschau. prefers-reduced-motion: alle Figuren stehen in der Anfangslage, Glitzer/Funken/Schnee/Nebel entfallen. Handy 844: Glitzer auf die Hälfte (jede zweite Position).`,
    szene: nm ? 'eiswelt-albtraum-scene.svg' : 'eiswelt-scene.svg', viewBox: '-340 -10 1580 680', basis: nm ? 'eiswelt/eiswelt-scene.svg (Normal)' : undefined,
    klassen, figuren, positionen: S.anims, lichter, effekte,
    hindernisse: OBST, wasserKacheln: WATER_TILES, fahnenKacheln: [[0, 10]], bauplaetze: 280 - pathSet().size - bl.size - 1,
    hideReduced: ['glitzer', 'eisglitzer', 'frostfunke', 'nebel-band-eis'],
  };
  fs.writeFileSync(`${out}/${nm ? 'eiswelt-albtraum' : 'eiswelt'}-motion.json`, JSON.stringify(json, null, 1));
  console.log(nm ? 'Albtraum' : 'Normal', 'Positionen', S.anims.length, 'Figuren', used.length, 'Bauplätze', json.bauplaetze, 'Fenster', lichter.fenster.length);
}
modus(false); modus(true);
