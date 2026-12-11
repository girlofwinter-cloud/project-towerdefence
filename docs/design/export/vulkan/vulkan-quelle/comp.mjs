// Prüfbild: Szene + Figuren an ihren Positionen (Standbild), node comp.mjs <svg> <anims.json> <figdir> <png> x y w h scale
import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire(new URL('../../../../../package.json', import.meta.url).pathname); const { chromium } = require('playwright');
const [svg, anims, figdir, png, x, y, w, h, sc] = process.argv.slice(2);
const A = JSON.parse(fs.readFileSync(anims, 'utf8')).filter((a) => !['funke', 'feuerstoss', 'puff'].includes(a.klasse) || process.env.ALL);
let body = fs.readFileSync(svg, 'utf8').replace(/ width="\d+" height="\d+"/, '');
const figs = A.map((a) => { const s = (a.scale || 1) * 140; const src = fs.readFileSync(`${figdir}/${a.figur}.svg`, 'utf8').replace(/ width="\d+" height="\d+"/, ` width="${s}" height="${s}" x="${a.x - s / 2}" y="${a.y - s / 2}"`); return src.replace('<svg ', `<svg overflow="visible" ${a.rot ? `style="transform-origin:${a.x}px ${a.y}px;transform:rotate(${a.rot}deg)" ` : ''}`); }).join('\n');
body = body.replace('</svg>', figs + '</svg>').replace(/viewBox="[^"]*"/, `viewBox="${x} ${y} ${w} ${h}" width="${w * sc}" height="${h * sc}"`);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: Math.round(w * sc), height: Math.round(h * sc) } });
await p.setContent(`<body style="margin:0">${body}</body>`); await p.screenshot({ path: png }); await b.close();
