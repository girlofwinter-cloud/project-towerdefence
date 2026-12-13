import { writeFileSync, readFileSync } from 'node:fs';
import { flaeche } from './vorschau.mjs';
const OUT = new URL('../', import.meta.url).pathname;
const url = JSON.parse(readFileSync(OUT + '../urls.json', 'utf8'));
writeFileSync(OUT + '../canvas/project/Main.dc.html', flaeche(url));
writeFileSync(OUT + '../canvas/project/canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString() }, title: 'Manta Bay Albtraum', launch: { view: 'canvas' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1280, h: 856, title: 'Albtraum', is_interactive: true } }, order: ['Main.dc.html'], notes: {}, designSystems: [] }));
