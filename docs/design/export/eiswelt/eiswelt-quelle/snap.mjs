// snap.mjs <svg> <png> [x y w h [scale]] : SVG-Ausschnitt rendern
import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire(new URL('../../../../../package.json', import.meta.url).pathname); const { chromium } = require('playwright');
const [svg, png, x = -340, y = -10, w = 1580, h = 680, sc = 1] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: Math.round(w * sc), height: Math.round(h * sc) } });
const src = fs.readFileSync(svg, 'utf8').replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`);
await p.setContent(`<body style="margin:0">${src}</body>`); await p.screenshot({ path: png }); await b.close();
