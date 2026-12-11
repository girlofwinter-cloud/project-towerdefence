// Albtraum: Figuren (Normal-Figuren nachtgegradet + neue) und Bewegung. node motion.mjs <ausgabeordner>
import fs from 'node:fs';
import { grade } from './albtraum.mjs';
import { rng } from '../../vulkan/vulkan-quelle/lib.mjs';
const out = process.argv[2], N = '../../vulkan';
const M = JSON.parse(fs.readFileSync(`${N}/vulkan-motion.json`, 'utf8'));
const FD = `${out}/vulkan-albtraum-figures`; fs.rmSync(FD, { recursive: true, force: true }); fs.mkdirSync(FD, { recursive: true });
const wrap = (name, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; ${name} -->\n${inner}\n</svg>\n`;
for (const k of Object.keys(M.figuren)) fs.writeFileSync(`${FD}/${k}.svg`, grade(fs.readFileSync(`${N}/vulkan-figures/${k}.svg`, 'utf8')).replace(/<\/svg>\s*$/, '</svg>\n'));
// feuer-stoss: heißer (weißer Kern), Rauch dunkler (Grade)
const NEU = {
  'augenpaar-glut': ['<ellipse cx="0" cy="0" rx="15" ry="7" fill="#ff5a1a" opacity="0.16"/><path d="M-12 0 Q-7.5 -4.4 -2.6 0 Q-7.5 3.2 -12 0 Z" fill="#ffb02a" stroke="#0f0709" stroke-width="1"/><path d="M2.6 0 Q7.5 -4.4 12 0 Q7.5 3.2 2.6 0 Z" fill="#ffb02a" stroke="#0f0709" stroke-width="1"/><rect x="-8.2" y="-2.6" width="1.6" height="5" rx="0.8" fill="#0f0709"/><rect x="6.6" y="-2.6" width="1.6" height="5" rx="0.8" fill="#0f0709"/>', 'neu (Glutaugen, wie augenpaar-eis 2i in Amber)', 'Mitte (0,0)', 'blink'],
  'asche-flocke': ['<ellipse cx="0" cy="0" rx="2.8" ry="1.9" fill="#a89a98" opacity="0.85" transform="rotate(-24)"/><ellipse cx="0.6" cy="-0.3" rx="1.2" ry="0.8" fill="#d8cac6" opacity="0.7" transform="rotate(-24)"/>', 'neu (Ascheflocke, fällt)', 'Mitte (0,0)', 'fall'],
  'flamme-glut': ['<path d="M0 8 C-8 4 -8 -4 -3 -12 C-2 -6 0 -5 1 -9 C6 -4 9 2 6 6 C4 9 -4 10 0 8 Z" fill="#ff7a1f" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/><path d="M0 7 C-4 4 -3 -2 0 -6 C2 -2 4 2 2 5 Z" fill="#ffc23a"/>', 'neu (brennende Ruine, wie flamme-kalt 2i in Glut)', 'Fußpunkt (0,0) = Mitte unten', 'flacker'],
};
for (const [k, [inner, herkunft, anker, klasse]] of Object.entries(NEU)) { fs.writeFileSync(`${FD}/${k}.svg`, wrap(k, inner)); M.figuren[k] = { datei: `vulkan-albtraum-figures/${k}.svg`, herkunft, anker, klasse }; }
for (const k of Object.keys(M.figuren)) if (M.figuren[k].datei && !NEU[k]) M.figuren[k].datei = M.figuren[k].datei.replace('vulkan-figures', 'vulkan-albtraum-figures');
M.klassen.blink = { periode: 5, bewegung: 'Deckkraft 1 (0 bis 86 %), 0 (89 bis 92 %), 1; Augen blinzeln selten, je Paar eigene phase_s', pivot: 'Mitte', quelle: 'wiederverwendet: augenpaar (Eiswelt-Albtraum 2i), Amber statt Eisblau' };
M.klassen.fall = { periode: 9, bewegung: 'linear: Deckkraft 0 -> 0.8 (bei 12 %) -> 0.8 (80 %) -> 0; Verschiebung (0,-34) -> (10,52) px; Drehung 0 -> 160 Grad', pivot: 'Mitte', quelle: 'NEU: Ascheregen im Außenrand (nur x<30 oder x>880, nie über dem Feld)' };
M.klassen.flacker = { periode: 0.9, bewegung: 'Maßstab y 0.9 -> 1.12 -> 0.95 -> 1.05, x 1 -> 0.94 -> 1.04, Deckkraft 0.85 -> 1, ease-in-out', pivot: 'Unterkante (0,10)', quelle: 'wiederverwendet: flamme-kalt (Eiswelt-Albtraum 2i), Glutfarben' };
M.klassen.funke.periode = 3; M.klassen.rise.bewegung = 'wie Normal, Rauch dunkler und höher: Verschiebung (0,0) -> (50,-90) px';
// Positionen: Normal, Drache größer, mehr Funken, neue Teile
const P = M.positionen.map((p) => ({ ...p }));
for (const p of P) { if (p.figur.startsWith('drache-')) p.scale = Math.round((p.scale || 1) * 1.12 * 100) / 100; if (p.figur === 'feuer-stoss') p.scale = 0.95; if (p.figur === 'rauch-faden') p.scale = Math.round((p.scale || 1) * 1.25 * 100) / 100; if (p.klasse === 'puff') p.scale = Math.round((p.scale || 1) * 1.2 * 100) / 100; }
const r = rng(99);
const add = (figur, x, y, klasse, o = {}) => P.push({ figur, x: Math.round(x), y: Math.round(y), klasse, phase_s: Math.round(r() * 40) / 10, ...o });
for (const [x, y] of [[-190, 300], [-100, 105], [-250, 480], [905, 425], [1120, 250], [215, 640], [470, -35], [1010, 620], [-60, 570], [1150, 560], [350, -70], [760, -20]]) add('augenpaar-glut', x, y, 'blink', { periode_s: 5, scale: 0.7 });
for (const [x, y] of [[330, 80], [660, 300]]) add('augenpaar-glut', x, y, 'blink', { periode_s: 5, scale: 0.6, hinweis: 'auf Hindernis (Glutberg, Basaltsäulen), kein Bauplatz' });
for (const [x, y] of [[80, 215], [118, 196], [300, 600], [340, 588]]) add('flamme-glut', x, y, 'flacker', { periode_s: 0.9, scale: 0.8, hinweis: 'brennende Ruine (Hindernis)' });
for (let i = 0; i < 16; i++) { const left = i % 2 === 0; add('asche-flocke', left ? -125 + r() * 150 : 885 + r() * 140, 40 + r() * 520, 'fall', { periode_s: 9, scale: 0.9 }); }
for (const [x, y] of [[950, 508], [960, 470], [990, 380], [1000, 260], [930, 600], [700, 560], [790, 620], [1040, 150]]) add('glut-funke', x, y, 'funke', { periode_s: 3, scale: 1 });
M.positionen = P;
M.hinweis = 'Vulkan Albtraum "Der Drache ist erwacht": Delta auf vulkan-motion.json (gleicher Rahmen, gleiche Positionen, Glutnacht-Grade). Alle Figuren liegen in vulkan-albtraum-figures/. ' + M.hinweis;
M.szene = 'vulkan-albtraum-scene.svg'; M.bruecke = 'vulkan-albtraum-bruecke.svg';
M.drache.hinweis = 'Glimmer ist erwacht: Teile 12 % größer, dunkles Glutrot, Glutbauch, gelbe Augen; Feuerstoss Maßstab 0.95 (Richtung -80 Grad, Mund unverändert, bei 1280 voll sichtbar), Rauch dunkler. ' + M.drache.hinweis;
M.effekte.asche = { hinweis: 'Aschenregen: Figur asche-flocke (Klasse fall), 16 Positionen nur im Außenrand links/rechts; Handy 844: jede zweite. entfällt bei reduced-motion', farbe: '#a89a98' };
M.effekte.lavaGlint.hinweis = 'Wie Normal (straehnen, lavaBaender, einlauf unverändert), Lava heißer: Bänderfarbe #fff4c0, Deckkraft zusätzlich +0.05; Brücke vulkan-albtraum-bruecke.svg liegt ÜBER der Fließanimation.';
M.hideReduced = [...new Set([...M.hideReduced, 'asche-flocke', 'flamme-glut'])];
M.lichter.hinweis = 'Nur kleine Stimmung; Albtraum: flache Glut-Höfe in der Szene (Deckkraft 0.1, unter Weg und Objekten, kein Flächenlicht über Bauplätzen).';
M.ebenen = M.ebenen.replace(/vulkan-scene\.svg/g, 'vulkan-albtraum-scene.svg').replace(/vulkan-bruecke\.svg/g, 'vulkan-albtraum-bruecke.svg');
fs.writeFileSync(`${out}/vulkan-albtraum-motion.json`, JSON.stringify(M, null, 1));
console.log('Figuren', Object.keys(M.figuren).length, 'Positionen', P.length);
