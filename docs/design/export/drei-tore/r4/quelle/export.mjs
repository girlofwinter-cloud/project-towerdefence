// Szene, Figuren, motion, positions, hindernisse, parseFigure-Pruefung
import fs from 'fs';
import { parseFigure } from '/private/tmp/claude-501/s/470520097575/scratchpad/bau7/src/svg-figure.js';
import { SZENE, KOPF, wrap, D } from './compose.mjs';
import { FIG, POS } from './figs.mjs';
import { F as VF } from './volk.mjs';
import { A } from './leben.mjs';
Object.assign(FIG, VF);
import { HIN, pruefe } from './hindernisse.mjs';
const svg = (b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${b}\n</svg>\n`;
fs.writeFileSync(D + 'drei-tore-scene.svg', svg(SZENE));
fs.rmSync(D + 'figures', { recursive: true, force: true }); fs.mkdirSync(D + 'figures');
for (const [n, b] of Object.entries(FIG)) fs.writeFileSync(D + `figures/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 -100 320 200" overflow="visible">\n${b}\n</svg>\n`);
for (const [k, L] of Object.entries(KOPF)) for (const [e, v] of Object.entries(L)) fs.writeFileSync(D + `figures/kopf-${k}-${e}.svg`, svg(String(v)));
export const MOTION = {
  hinweis: 'Zeiten in Sekunden, Laengen in Rahmen-px. Kopf-Figuren (kopf-*) sind in Rahmen-px gezeichnet (Ursprung 0,0), alle anderen um ihren Ankerpunkt.',
  maul: { dauerZuS: 0.6, dauerAufS: 0.7, kurve: 'zu: cubic-bezier(.6,0,.9,.6) mit 3 px Nachfedern', seite: { oberDy: 20, unterDy: -22 }, oben: { oberDy: 30, unterVonDy: 14, unterBisDy: -14, unterDeckkraft: '0 offen, ab z=0.5 voll' }, augenZuAbZ: 0.5, ebenen: ['fels', 'hinten', 'unter', 'ober', 'auge|auge-zu'] },
  staub: { dauerS: 0.9, skala: [0.6, 1.5], stellen: 'maul(-26,+30) maul(+30,+24) maul(+4,-26)' },
  stoss: { dauerS: 1.1, skala: [0.3, 5.2], deckkraft: [1, 0], mitte: 'positions.quelle' },
  lichtfaden: { breiten: [9, 3.4], farben: ['#2f9c98', '#a9f0e4'], deckkraft: [0.3, 0.95], perlen: 9, perlenTempoS: 1.6, einzug: 'Faden waechst in 0.5 s von der Quelle zum Maul' },
  stillerWeg: { figur: 'still', stellen: 'positions.aeste.<tor>', atemS: 3.2, deckkraft: [0.65, 0.95], einlaufS: 0.8 },
  prophezeiung: { dauerS: 5, figur: 'wolke-bild', gegnerHoehePx: 54, gegnerDeckkraft: 0.85, abstandPx: 50, hinweis: 'echte Figuren der kommenden Welle' },
  nebel: { wegPx: 40, periodeS: 18, deckkraft: 0.85 },
  welle: { periodeS: 3.2, skala: [0.45, 1.35], deckkraft: [1, 0] },
  lichtbogen: { periodeS: 4, skalaY: [0.92, 1.08], deckkraft: [0.7, 1] },
  rauch: { periodeS: 7, steigPx: 90, deckkraft: [0.55, 0] },
  funke: { periodeS: 2.6, steigPx: 46, jeMaul: 9, ruhtBeiGeschlossen: true },
  flamme: { periodeS: 0.7, skalaY: [0.86, 1.12] },
  glanz: { periodeS: 3.6, versatzS: 0.23, deckkraft: [0.25, 1], skala: [0.6, 1.25], hinweis: 'Versatz laeuft entlang der Bahn: Glitzern wandert' },
  motten: { figur: 'punkt', periodeS: 8, wegPx: 14 },
  siegel: { pulsS: 1.6, skala: [0.94, 1.1], ladebogen: 'Radius 23, Strich 5, #a9f0e4' },
  leben: { hinweis: 'Belebte Teile: Liste in drei-tore-positions.json (leben), Bewegung = pose(a,t) aus quelle/leben.mjs. p = Periode s, ph = Phase, amp = Weite, v = px/s, rot in Grad.', akteure: A.length },
  reduzierteBewegung: 'alles steht; Maul wechselt ohne Uebergang, kein Stoss, kein Staub',
};
fs.writeFileSync(D + 'drei-tore-motion.json', JSON.stringify(MOTION, null, 1));
fs.writeFileSync(D + 'drei-tore-positions.json', JSON.stringify({ viewBox: [-340, -10, 1580, 680], feld: [50, 50, 40], ...POS, leben: A }));
const i = pruefe(); if (i.bad.length || i.doppelt) throw new Error('Hindernis ' + i.bad);
fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ karte: 'Drei Tore (Runde 3, mehr Leben)', freieBauplaetze: i.frei, freiAmWeg: i.amWeg, gesperrt: i.gesperrt, wegkacheln: i.weg, staerksteFreie: i.top, hinweis: '[Spalte, Zeile]; Quelle [11..12,9..10] ist in gesperrt mitgezaehlt', gruppen: { ...HIN, 'Quelle (Ziel)': [[11,9],[12,9],[11,10],[12,10]] } }, null, 1));
let err = 0;
for (const f of ['drei-tore-scene.svg', ...fs.readdirSync(D + 'figures').map((n) => 'figures/' + n)]) {
  const s = fs.readFileSync(D + f, 'utf8'), body = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const n = (body.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length, got = parseFigure(body).all.length;
  if (n !== got || /NaN|undefined|transform=|filter=|<use|url\(/.test(s)) { err++; console.log('FEHLER', f, n, got); }
  else if (f.endsWith('scene.svg')) console.log('Szene', n, 'Formen', Math.round(s.length / 1024), 'KB');
}
console.log('Figuren', fs.readdirSync(D + 'figures').length, 'Fehler', err, 'frei', i.frei, 'amWeg', i.amWeg, JSON.stringify(i.top));
