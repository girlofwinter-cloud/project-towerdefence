// Albtraum: Figuren (Normal-Figuren nachtgegradet + neue) und Bewegung. node motion.mjs <ausgabeordner>
import fs from 'node:fs';
import { grade } from './albtraum.mjs';
import * as DR from './drache.mjs';
import { rng } from '../../vulkan/vulkan-quelle/lib.mjs';
const out = process.argv[2], N = '../../vulkan';
const M = JSON.parse(fs.readFileSync(`${N}/vulkan-motion.json`, 'utf8'));
const FD = `${out}/vulkan-albtraum-figures`; fs.rmSync(FD, { recursive: true, force: true }); fs.mkdirSync(FD, { recursive: true });
const wrap = (name, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; ${name} -->\n${inner}\n</svg>\n`;
for (const k of ['drache-koerper', 'drache-kopf', 'drache-schwanz', 'drache-fluegel', 'feuer-stoss', 'rauch-puff', 'flamme-glut']) delete M.figuren[k];
for (const k of Object.keys(M.figuren)) fs.writeFileSync(`${FD}/${k}.svg`, grade(fs.readFileSync(`${N}/vulkan-figures/${k}.svg`, 'utf8')).replace(/<\/svg>\s*$/, '</svg>\n'));
// feuer-stoss: heißer (weißer Kern), Rauch dunkler (Grade)
const NEU = {
  'augenpaar-glut': ['<ellipse cx="0" cy="0" rx="15" ry="7" fill="#ff5a1a" opacity="0.16"/><path d="M-12 0 Q-7.5 -4.4 -2.6 0 Q-7.5 3.2 -12 0 Z" fill="#ffb02a" stroke="#0f0709" stroke-width="1"/><path d="M2.6 0 Q7.5 -4.4 12 0 Q7.5 3.2 2.6 0 Z" fill="#ffb02a" stroke="#0f0709" stroke-width="1"/><rect x="-8.2" y="-2.6" width="1.6" height="5" rx="0.8" fill="#0f0709"/><rect x="6.6" y="-2.6" width="1.6" height="5" rx="0.8" fill="#0f0709"/>', 'neu (Glutaugen, wie augenpaar-eis 2i in Amber)', 'Mitte (0,0)', 'blink'],
  'asche-flocke': ['<ellipse cx="0" cy="0" rx="2.8" ry="1.9" fill="#a89a98" opacity="0.85" transform="rotate(-24)"/><ellipse cx="0.6" cy="-0.3" rx="1.2" ry="0.8" fill="#d8cac6" opacity="0.7" transform="rotate(-24)"/>', 'neu (Ascheflocke, fällt)', 'Mitte (0,0)', 'fall'],
  'flamme-glut': ['<path d="M0 8 C-8 4 -8 -4 -3 -12 C-2 -6 0 -5 1 -9 C6 -4 9 2 6 6 C4 9 -4 10 0 8 Z" fill="#ff7a1f" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/><path d="M0 7 C-4 4 -3 -2 0 -6 C2 -2 4 2 2 5 Z" fill="#ffc23a"/>', 'neu (brennende Ruine, wie flamme-kalt 2i in Glut)', 'Fußpunkt (0,0) = Mitte unten', 'flacker'],
};
const FL = (n, inner, herkunft, anker, klasse) => (NEU[n] = [inner, herkunft, anker, klasse]);
FL('drache-albtraum-koerper', DR.koerper(), 'neu (aufgerichteter Rumpf, Glutrot #e8582e, Glutbauch, Rim-Light)', 'Bauchmitte (0,0); Hals oben bei (14,-56)', 'atmen');
FL('drache-albtraum-kopf', DR.kopf(), 'neu (brüllend, Maul offen, Zähne, Glutrachen, gelbe Augen)', 'Halsansatz (0,0); Maulpunkt (64,9)', 'kopf');
FL('drache-albtraum-fluegel', DR.fluegel(1, 1), 'neu (Flügel weit gespreizt, Nahseite)', 'Schulter (0,0)', 'fluegel');
FL('drache-albtraum-fluegel-fern', DR.fluegelFern(), 'neu (Fernseite, dunkler, nach rechts oben)', 'Schulter (0,0)', 'fluegel');
FL('drache-albtraum-schwanz', DR.schwanz(), 'neu (Schwanz mit Spitze, liegt unter dem Rumpf)', 'Schwanzwurzel (0,0)', 'schwanz');
FL('feuer-stoss', DR.feuerStoss(), 'neu (Feuerzunge Länge 66, vier Schichten, Flammenzungen)', 'Maulpunkt (0,0), zeigt nach +x', 'feuerstoss');
FL('maul-flamme', DR.maulFlamme(), 'neu (Flammenzungen am Maul, immer an)', 'Maulpunkt (0,0)', 'flacker');
FL('feuerball', DR.feuerball(), 'neu (Feuerball mit Schweif)', 'Ball (6,0), fliegt nach +x', 'ball');
FL('funkenflug', DR.funkenflug(), 'neu (16 Funken entlang der Zunge)', 'Maulpunkt (0,0)', 'funkenflug');
FL('glutwolke', DR.glutwolke(), 'neu (dunkle Rauchwolke mit Glutunterseite)', 'Mitte (0,0)', 'puff2');
FL('flamme-glut', DR.flammeGlut(), 'neu (große Flamme, drei Zungen, für brennende Ruinen)', 'Mitte (0,0), Fuß bei y=12', 'flacker');
FL('asche-band', '<ellipse cx="-30" cy="0" rx="36" ry="7" fill="#6a6264" opacity="0.4"/><ellipse cx="14" cy="-4" rx="42" ry="9" fill="#7c7476" opacity="0.32"/><ellipse cx="6" cy="6" rx="52" ry="6" fill="#5a5254" opacity="0.3"/>', 'neu (Aschewolken-Band, nur Außenrand)', 'Mitte (0,0)', 'drift');
for (const [k, [inner, herkunft, anker, klasse]] of Object.entries(NEU)) { fs.writeFileSync(`${FD}/${k}.svg`, wrap(k, inner)); M.figuren[k] = { datei: `vulkan-albtraum-figures/${k}.svg`, herkunft, anker, klasse }; }
for (const k of Object.keys(M.figuren)) if (M.figuren[k].datei && !NEU[k]) M.figuren[k].datei = M.figuren[k].datei.replace('vulkan-figures', 'vulkan-albtraum-figures');
M.klassen.blink = { periode: 5, bewegung: 'Deckkraft 1 (0 bis 86 %), 0 (89 bis 92 %), 1; Augen blinzeln selten, je Paar eigene phase_s', pivot: 'Mitte', quelle: 'wiederverwendet: augenpaar (Eiswelt-Albtraum 2i), Amber statt Eisblau' };
M.klassen.fall = { periode: 9, bewegung: 'linear: Deckkraft 0 -> 0.8 (bei 12 %) -> 0.8 (80 %) -> 0; Verschiebung (0,-34) -> (10,52) px; Drehung 0 -> 160 Grad', pivot: 'Mitte', quelle: 'NEU: Ascheregen im Außenrand (nur x<30 oder x>880, nie über dem Feld)' };
M.klassen.flacker = { periode: 0.9, bewegung: 'Maßstab y 0.9 -> 1.12 -> 0.95 -> 1.05, x 1 -> 0.94 -> 1.04, Deckkraft 0.85 -> 1, ease-in-out', pivot: 'Unterkante (0,10)', quelle: 'wiederverwendet: flamme-kalt (Eiswelt-Albtraum 2i), Glutfarben' };
M.klassen.ball = { periode: 10, bewegung: 'Takt wie Feuerstoss: 0-12 % unsichtbar; 12 %: Deckkraft 1 am Maul; 12-40 %: Verschiebung (0,0) -> (+85 % der Figurbreite, 0) in Feuerrichtung, Maßstab 1 -> 1.4; 40 %: Deckkraft 0', pivot: 'Mitte', quelle: 'NEU: Feuerball' };
M.klassen.funkenflug = { periode: 10, bewegung: 'Takt wie Feuerstoss: 0-10 % unsichtbar; 14-30 % Deckkraft 1; 55 % 0; Verschiebung (0,0) -> (+14 %, -10 %) der Figurbreite', pivot: 'Mitte', quelle: 'NEU: Funkenflug' };
M.klassen.puff2 = { periode: 10, bewegung: 'Takt wie Feuerstoss: 0-18 % unsichtbar; 34 %: Deckkraft 0.85, Maßstab 1; 80 %: Deckkraft 0, Maßstab 1.6, Verschiebung (0,-24) px', pivot: 'Mitte', quelle: 'NEU: Glut-Rauchwolke an der Flammenspitze' };
M.klassen.drift = { periode: 26, bewegung: 'Verschiebung x -14 -> +14 px hin und zurück, Deckkraft 0.55 -> 1 -> 0.55, ease-in-out', pivot: 'Mitte', quelle: 'wiederverwendet: nebel-band (Eiswelt-Albtraum 2i) als Aschewolke' };
M.klassen.feuerstoss.bewegung = 'Takt 10 s: 0-6 % unsichtbar, Maßstab 0.2; 20 %: Deckkraft 1, Maßstab 1; 25 %: 1.06; 30 %: 1; 40 %: Deckkraft 0, Maßstab 0.8; drei Zungen mit phase_s 0 / 0.15 / 0.3';
M.klassen.funke.periode = 3; M.klassen.rise.bewegung = 'wie Normal, Rauch dunkler und höher: Verschiebung (0,0) -> (50,-90) px';
// Positionen: Normal, Drache größer, mehr Funken, neue Teile
const P = M.positionen.filter((p) => !p.figur.startsWith('drache-') && !['feuer-stoss', 'rauch-puff'].includes(p.figur)).map((p) => ({ ...p }));
for (const p of P) { if (p.figur === 'rauch-faden') p.scale = Math.round((p.scale || 1) * 1.25 * 100) / 100; }
const r = rng(99);
const add = (figur, x, y, klasse, o = {}) => P.push({ figur, x: Math.round(x), y: Math.round(y), klasse, phase_s: Math.round(r() * 40) / 10, ...o });
for (const [x, y] of [[-190, 300], [-100, 105], [-250, 480], [905, 425], [1120, 250], [215, 640], [470, -35], [1010, 620], [-60, 570], [1150, 560], [350, -70], [760, -20]]) add('augenpaar-glut', x, y, 'blink', { periode_s: 5, scale: 0.7 });
for (const [x, y] of [[330, 80], [660, 300]]) add('augenpaar-glut', x, y, 'blink', { periode_s: 5, scale: 0.6, hinweis: 'auf Hindernis (Glutberg, Basaltsäulen), kein Bauplatz' });
for (const [x, y, s] of [[70, 194, 0.75], [100, 190, 0.85], [124, 196, 0.7], [290, 586, 0.75], [320, 582, 0.85], [348, 588, 0.7]]) add('flamme-glut', x, y, 'flacker', { periode_s: 0.9, scale: s, hinweis: 'brennende Ruine (Hindernis), Flammenhöhe <= 48 px, nur auf der Ruine' });
for (const [x, y, ph] of [[-150, 110, 0], [-170, 430, 6], [-90, 600, 12], [1030, 470, 3], [-40, 20, 9], [1050, 40, 16]]) add('asche-band', x, y, 'drift', { periode_s: 26, scale: 1.3, phase_s: ph, hinweis: 'Aschewolke, nur Außenrand' });
// Drache A3: kompakt, steht im freien Rand rechts unter dem Tor (x 850..978, y 240..430), Feuer senkrecht rechts neben dem Tor, Scale 1.1
const B = [867, 382];
P.push({ figur: 'drache-albtraum-fluegel-fern', x: 869, y: 345, klasse: 'fluegel', phase_s: 1.2, periode_s: 5, scale: 1.0 });
P.push({ figur: 'drache-albtraum-schwanz', x: 834, y: 408, klasse: 'schwanz', phase_s: 0, periode_s: 3.4, scale: 1.1 });
P.push({ figur: 'drache-albtraum-koerper', x: B[0], y: B[1], klasse: 'atmen', phase_s: 0, periode_s: 3.6, scale: 1.1 });
P.push({ figur: 'drache-albtraum-fluegel', x: 854, y: 345, klasse: 'fluegel', phase_s: 0.5, periode_s: 5, rot: 30, scale: 0.88 });
P.push({ figur: 'drache-albtraum-kopf', x: 882, y: 320, klasse: 'kopf', phase_s: 0, periode_s: 10, rot: -50, scale: 1.3 });
for (const [ph, rot, sc] of [[0, -90, 2.9], [0.15, -86, 2.4], [0.3, -93, 2.0]]) P.push({ figur: 'feuer-stoss', x: 946, y: 264, klasse: 'feuerstoss', phase_s: ph, periode_s: 10, rot, scale: sc });
P.push({ figur: 'maul-flamme', x: 946, y: 264, klasse: 'flacker', phase_s: 0, periode_s: 0.9, rot: -90, scale: 0.9 });
P.push({ figur: 'feuerball', x: 946, y: 264, klasse: 'ball', phase_s: 0, periode_s: 10, rot: -90, scale: 1.2 });
P.push({ figur: 'funkenflug', x: 946, y: 264, klasse: 'funkenflug', phase_s: 0, periode_s: 10, rot: -90, scale: 2.5 });
P.push({ figur: 'funkenflug', x: 946, y: 264, klasse: 'funkenflug', phase_s: 0.4, periode_s: 10, rot: -87, scale: 2.2 });
P.push({ figur: 'glutwolke', x: 945, y: 40, klasse: 'puff2', phase_s: 0, periode_s: 10, scale: 0.6 });
for (let i = 0; i < 32; i++) { const left = i % 2 === 0; add('asche-flocke', left ? -125 + r() * 150 : 885 + r() * 140, 40 + r() * 520, 'fall', { periode_s: 9, scale: 0.9 }); }
for (const [x, y] of [[950, 508], [960, 470], [990, 380], [1000, 260], [930, 600], [700, 560], [790, 620], [1040, 150]]) add('glut-funke', x, y, 'funke', { periode_s: 3, scale: 1 });
M.positionen = P;
M.hinweis = 'Vulkan Albtraum "Der Drache ist erwacht": Delta auf vulkan-motion.json (gleicher Rahmen, gleiche Positionen, Glutnacht-Grade). Alle Figuren liegen in vulkan-albtraum-figures/. ' + M.hinweis;
M.szene = 'vulkan-albtraum-scene.svg'; M.bruecke = 'vulkan-albtraum-bruecke.svg';
M.drache = { name: 'Glimmer, erwacht', hinweis: 'Zeichenreihenfolge: fluegel-fern, schwanz, koerper, fluegel (rot 30), kopf (rot -70), dann feuer-stoss (3 Zungen), maul-flamme, feuerball, funkenflug, glutwolke. Körper 10 % größer als Normal (Scale 1.1), Kopf Scale 1.3 und rot -50, 40 px weiter links als A3 (A4), steht vor dem Hort und dem Drachenlager [19,6..9] (Vorschlag: 4 neue Hindernis-Kacheln, Mensch entscheidet Logik), Glutrot #e8582e, Rim-Light, Glutbauch, Augen #fff060. Er steht im freien Rand rechts unter dem Drachenmaul-Tor; das Tor (x 857..940, y 128..230) bleibt frei. Feuer-Takt 10 s: Kopf hebt sich (kopf), Feuerstoss 0.6 bis 4 s, Ball und Funken im selben Takt, Wolke zum Ende.', mundPunkt: [946, 264], feuerRichtungGrad: -90, feuerLaengePx: 200, feuerZone: { x: [935, 978], y: [30, 258], hinweis: 'senkrechte schmale Feuersäule rechts neben dem Tor (x 935..978), kein Bauplatz, kein Weg, Tor frei; bei 1280 (sichtbar x -78..978, y 0..660) voll im Bild, Wolke ab y 28' }, flaechenlicht: 'keins, Bauplätze nicht abgedunkelt', koerperZone: { x: [812, 940], y: [290, 430], hinweis: 'liegt über den Kacheln [19,6..9] (Vorschlag Drachenlager, 4 zusätzliche Hindernisse, Bauplätze 156); x >= 810, also nicht über Spalte 18' } };
M.effekte.asche = { hinweis: 'Aschenregen: Figur asche-flocke (Klasse fall), 32 Positionen nur im Außenrand links/rechts; Handy 844: jede zweite. entfällt bei reduced-motion', farbe: '#a89a98' };
M.effekte.lavaGlint.hinweis = 'Wie Normal (straehnen, lavaBaender, einlauf unverändert), Lava heißer: Bänderfarbe #fff4c0, Deckkraft zusätzlich +0.05; Brücke vulkan-albtraum-bruecke.svg liegt ÜBER der Fließanimation.';
M.hideReduced = [...new Set([...M.hideReduced, 'asche-flocke', 'flamme-glut'])];
M.effekte.ruinen = { hinweis: 'Brennende Ruinen: flamme-glut je 3 Stück auf Aschenwacht (x 50..130, y 130..210) und Aschenesse (x 250..370, y 530..610), Flammenhöhe <= 48 px, nur auf den Hindernis-Kacheln' };
M.lichter.hinweis = 'Nur kleine Stimmung; Albtraum: flache Glut-Höfe in der Szene (Deckkraft 0.1, unter Weg und Objekten, kein Flächenlicht über Bauplätzen).';
M.ebenen = M.ebenen.replace(/vulkan-scene\.svg/g, 'vulkan-albtraum-scene.svg').replace(/vulkan-bruecke\.svg/g, 'vulkan-albtraum-bruecke.svg');
fs.writeFileSync(`${out}/vulkan-albtraum-motion.json`, JSON.stringify(M, null, 1));
console.log('Figuren', Object.keys(M.figuren).length, 'Positionen', P.length);
