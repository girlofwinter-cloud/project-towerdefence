// Baut die Zeichenfläche (Board) Albtraum.dc.html für Claude Design aus Szene, Positionen und Asset-URLs.
// Aufruf: node build-dc.mjs <motion.json> <ausgabeordner/project> ; die Asset-IDs stehen unten (Upload in die Fläche, Normal-Szene aus der Fläche Wiese neu).
import fs from 'node:fs';
import { OBST, WATER_TILES } from './boden.mjs';
const [motionPath, outDir] = process.argv.slice(2);
const M = JSON.parse(fs.readFileSync(motionPath, 'utf8'));
const ids = { scene: 'cf489cdf8d942417d2087c93aa74189d', 'muehlrad-kaputt': '0c3f747e5ed596d9dc822108c03bae1d', 'schaukel-alt': 'ce9111653a109d423163337c2b3f6b2e', 'fahne-zerfetzt': 'e3aa1b267d778e8f2cc6cc29feedca4b', 'biene-geist': '70d06738f59ffe09f95dbcca848fcd38', 'blatt-geist': 'aa2f9790f396e3c3af6df65c83b8f0b4', augenpaar: 'bd4b7cc7a8c24f99b4cb0a20740fe464', gluehwuermchen: '589d5391b39f2b703ad46c178a47f21a', pilzschein: '2ae64cf4ec1969974b2406d73ea3d3ab', 'rauch-faden-nacht': '7e82a913e31e5ea4fce60efeaa410c17', kraehe: '5ff78a92d84d2f25027dfcc72228557e', irrlicht: '1559182d11f3758fc62b212a56985c47', fledermaus: '8d75ce5b358fcb09ad040887d66e9841', glitzer: '77db403314e09d6988d7f937890e8288', normal: '267b15e7b5703910afe4a29a94e6d60c' };
const url = Object.fromEntries(Object.entries(ids).map(([k, v]) => [k, '/_blob/' + v]));
const W = [[-1, 2], [5, 2], [5, 8], [11, 8], [11, 3], [16, 3], [16, 11], [20, 11]];
const P = new Set();
for (let i = 1; i < W.length; i++) { const [a, b] = W[i - 1], [c, d] = W[i]; for (let x = Math.min(a, c); x <= Math.max(a, c); x++) for (let y = Math.min(b, d); y <= Math.max(b, d); y++) if (x >= 0 && x < 20 && y >= 0 && y < 14) P.add(x + ',' + y); }
const free = 280 - P.size - WATER_TILES.length - Object.values(OBST).flat().length;
const D = { path: [...P], obst: OBST, water: WATER_TILES.map((p) => p.join(',')), flags: ['0,3'], pos: M.positionen.map((p) => ({ figur: p.figur, x: p.x, y: p.y, klasse: p.klasse, scale: p.scale, phase_s: p.phase_s, periode_s: p.periode_s, deckkraft: p.deckkraft })), url };
const tpl = fs.readFileSync(new URL('./dc-template.html', import.meta.url), 'utf8');
const story = 'Der Fluch von Lindenbach: Die Karawane ist nie aufgebrochen. Eine Mondnacht im Nebelmoor hat das Dorf verlassen zurückgelassen. Die Wassermühle verfällt und das Rad steht fast still, die Lindenmutter ist zum Spukbaum geworden und beobachtet den Weg, die Koppel ist leer, die Bienen sind Geister. Über den Handelsweg kommen die Kobolde, ihre Steine glimmen. Am Lindentor brennt als einziges Licht ein grünes Leuchtfeuer: Wer das Tor hält, hält die letzte Stelle, die noch zu retten ist.';
const html = tpl.replace('__DATA__', JSON.stringify(D)).replace('__NPATH__', String(P.size)).replace('__FREE__', String(free)).replace('__STORY__', story);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + '/Albtraum.dc.html', html);
console.log('Weg', P.size, 'Bauplätze', free, 'Pos', D.pos.length, 'html bytes', html.length);
