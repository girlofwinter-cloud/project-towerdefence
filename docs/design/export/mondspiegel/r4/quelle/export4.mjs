import fs from 'fs';
import { parseFigure } from '/Users/yuki/project-towerdefence/src/svg-figure.js';
import { SCENE, compose, view, D, put } from './compose.mjs';
import { figs, POS } from './figs.mjs';
import { A, FIG } from './dorf.mjs';
import { pose } from './volk/gemein.mjs';
import { wrap } from './lib.mjs';
import { shots } from './render.mjs';
fs.writeFileSync(D + 'mondspiegel-scene.svg', wrap(SCENE));
const alt = '/Users/yuki/project-towerdefence/docs/design/export/mondspiegel/r3/';
const pos = JSON.parse(fs.readFileSync(alt + 'mondspiegel-positions.json')); pos.leben = A;
fs.writeFileSync(D + 'mondspiegel-positions.json', JSON.stringify(pos));
const mo = JSON.parse(fs.readFileSync(alt + 'mondspiegel-motion.json')); mo.leben = { akteure: A.length, rueckzug: 'hide: true blendet in 1,2 s aus, solange eine Welle laeuft', pose: 'src/actors.js pose()' };
fs.writeFileSync(D + 'mondspiegel-motion.json', JSON.stringify(mo, null, 1));
for (const n of fs.readdirSync(D + 'figures')) if (n.startsWith('n-') || /^(wasser|seerosen)/.test(n)) fs.rmSync(D + 'figures/' + n);
let err = 0;
for (const n of new Set(A.map((a) => a.fig))) { const b = FIG[n]; const k = (b.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length; if (parseFigure(b).all.length !== k || /NaN|undefined/.test(b)) err++; fs.writeFileSync(D + `figures/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 -100 320 200" overflow="visible">\n${b}\n</svg>\n`); }
for (const a of A) for (const t of [0, 1, 30]) if (!Object.values(pose(a, t)).every(Number.isFinite)) err++;
const body = SCENE, n = (body.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length;
if (parseFigure(body).all.length !== n || /NaN|undefined|transform=|filter=|<use|url\(/.test(body)) err++;
console.log('Akteure', A.length, 'hide', A.filter((a) => a.hide).length, 'Formen', n, 'Fehler', err);
fs.mkdirSync(D + 'tmp', { recursive: true });
const base = compose({ aktiv: 1 });
await shots([
  { svg: base, out: D + 'vorschau-1280.png', ...view(1280, 800) },
  { svg: base, out: D + 'tmp/vorschau-1920.png', ...view(1920, 1080) },
  { svg: base, out: D + 'tmp/vorschau-2560.png', ...view(2560, 1440) },
  { svg: compose({ aktiv: 2, vision: .95 }), out: D + 'vorschau-844.png', ...view(844, 390) },
]);
