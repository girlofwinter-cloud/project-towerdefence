import fs from 'fs';
import { chromium } from './render.mjs';
const src = fs.readFileSync('/private/tmp/claude-501/s/470520097575/scratchpad/wt/assets/welten/alte-welt/insel-grund.svg', 'utf8');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1360, height: 800 } });
await p.setContent(`<body style="margin:0">${src.replace(/<svg([^>]*)>/, (m, a) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="500 280 340 200" width="1360" height="800">`)}</body>`);
await p.screenshot({ path: '../shots/orig.png' });
// Elemente, deren Kasten im Bereich des Gesichts liegt
const els = await p.evaluate(() => { const svg = document.querySelector('svg'); return [...svg.querySelectorAll('path,ellipse,circle,rect,polygon,line,polyline')].map((e, i) => { const bb = e.getBBox(); const m = e.getCTM(), root = svg.getCTM(); const t = root.inverse().multiply(m); const P = (x, y) => [t.a * x + t.c * y + t.e, t.b * x + t.d * y + t.f]; const a = P(bb.x, bb.y), c = P(bb.x + bb.width, bb.y + bb.height); return { i, x0: Math.round(Math.min(a[0], c[0])), y0: Math.round(Math.min(a[1], c[1])), x1: Math.round(Math.max(a[0], c[0])), y1: Math.round(Math.max(a[1], c[1])), s: e.outerHTML.slice(0, 90) }; }).filter((e) => e.i >= 1080 && (e.i < 1100 || e.i > 1165)); });
console.log(els.map((e) => `${e.i} [${e.x0},${e.y0},${e.x1},${e.y1}] ${e.s}`).join('\n'));
console.log(src.slice(0, 600));
await b.close();
