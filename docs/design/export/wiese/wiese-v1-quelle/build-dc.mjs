// Baut canvas/project/Main.dc.html + canvas.json aus Szene, Positionen und Asset-URLs
import fs from 'node:fs';
import { OBST, WATER_TILES } from './boden.mjs';
const M = JSON.parse(fs.readFileSync('../out/wiese-v1-motion.json', 'utf8'));
const ids = { scene: 'f0a0059a722126510b08ece757aa42b0', muehlrad: 'c9d2c705345b82bf1e85e4a3c3f203e8', schaukel: '1374c59b86a31e010b38da576cba9226', 'fahne-linde': '81329429df63d267ddfe4cd3d4c9c895', ente: '5c9a2811f1e14390d2176f571b71e9a4', 'schmetterling-rosa': '67dd3d22fa22ad460acee746b19badca', 'schmetterling-gelb': '730c9a0ec257785244855742f200ab4b', biene: '9a2ee7dc661b8900db27dec35cf72e68', blatt: '2d2c425b9db5ff7b1f0f2210a58b6f17', libelle: 'f2c149eb5c9a3f7e65344888be3ee59f', 'rauch-faden': 'f058724d45f3ba89b9a4a179079487be', moewe: 'b6e7c48579e084174af75649939bc82a', glitzer: '77db403314e09d6988d7f937890e8288' };
const url = Object.fromEntries(Object.entries(ids).map(([k, v]) => [k, '/_blob/' + v]));
const W = [[-1, 2], [5, 2], [5, 8], [11, 8], [11, 3], [16, 3], [16, 11], [20, 11]];
const P = new Set();
for (let i = 1; i < W.length; i++) { const [a, b] = W[i - 1], [c, d] = W[i]; for (let x = Math.min(a, c); x <= Math.max(a, c); x++) for (let y = Math.min(b, d); y <= Math.max(b, d); y++) if (x >= 0 && x < 20 && y >= 0 && y < 14) P.add(x + ',' + y); }
const free = 280 - P.size - WATER_TILES.length - Object.values(OBST).flat().length;
const D = { path: [...P], obst: OBST, water: WATER_TILES.map((p) => p.join(',')), flags: ['0,3'], pos: M.positionen.map((p) => ({ figur: p.figur, x: p.x, y: p.y, klasse: p.klasse, scale: p.scale, phase_s: p.phase_s, periode_s: p.periode_s })), url };
const tpl = fs.readFileSync('dc-template.html', 'utf8');
const story = 'Frühlingsmorgen in Lindenbach: Heute bricht die erste Karawane des Jahres zur Messe auf, die Planwagen stehen schon am Lindentor. Aus dem Nebelmoor im Westen kommen Kobolde über die Brücke an der Wassermühle; Koboldsteine, ein umgekippter Bäckerkarren und der fliehende Bäckerjunge zeigen den Eingang. Wer das Tor hält, sorgt dafür, dass die Karawane sicher aufbrechen kann.';
const html = tpl.replace('__DATA__', JSON.stringify(D)).replace('__NPATH__', String(P.size)).replace('__FREE__', String(free)).replace('__STORY__', story);
fs.writeFileSync('../canvas/project/Main.dc.html', html);
fs.writeFileSync('../canvas/project/canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString() }, title: 'Wiese neu – Variante 1', launch: { view: 'canvas' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1280, h: 1010, title: 'Wiese neu, Variante 1: Aufbruch in Lindenbach', is_interactive: true } }, order: ['Main.dc.html'], notes: {}, designSystems: [] }, null, 1));
console.log('Weg', P.size, 'Bauplätze', free, 'Pos', D.pos.length, 'html bytes', html.length);
