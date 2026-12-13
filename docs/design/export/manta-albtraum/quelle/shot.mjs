import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire('/Users/yuki/project-towerdefence/');
const { chromium } = require('playwright');
// Aufruf: node shot.mjs datei.svg ziel.png W H [x y w h]  (Ausschnitt in Entwurfs-px)
const [src, dst, W, H, ...crop] = process.argv.slice(2);
let svg = readFileSync(src, 'utf8');
const K = 40 / 57, FM = 50, a = Number(W) / Number(H);
let [x, y, w, h] = crop.length ? crop.map(Number) : [];
if (!crop.length) { h = 798; w = h * a; if (w < 1140) { w = 1140; h = w / a; } x = 570 - w / 2; y = 399 - h / 2; }
svg = svg.replace(/^<svg([^>]*?) width="[^"]*" height="[^"]*" viewBox="[^"]*"/, `<svg$1 width="${W}" height="${H}" viewBox="${FM + x * K} ${FM + y * K} ${w * K} ${h * K}"`);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +W, height: +H } });
await p.setContent('<style>body{margin:0}svg{display:block}</style>' + svg);
await p.screenshot({ path: dst }); await b.close();
