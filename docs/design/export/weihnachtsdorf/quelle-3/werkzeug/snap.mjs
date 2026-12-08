// Ausschnitt der Szene-SVG rendern: node snap.mjs scene.svg out.png x y w h scale
import fs from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire('/Users/yuki/project-towerdefence/package.json')('playwright');
const [svgPath, out, x, y, w, h, sc = 2] = process.argv.slice(2);
const svg = fs.readFileSync(svgPath, 'utf8').replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${w * sc}" height="${h * sc}"`);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: Math.round(w * sc), height: Math.round(h * sc) } });
await p.setContent(`<body style="margin:0">${svg}</body>`); await p.screenshot({ path: out }); await b.close();
