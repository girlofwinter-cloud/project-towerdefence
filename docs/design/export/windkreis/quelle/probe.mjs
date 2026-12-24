// Turm-Probe (echte Türme aus src/render-towers.js), Gegner-Probe, Vorschauen, Mechanik-Bogen
import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, D } from './compose.mjs';
import { shots } from './render.mjs';
import { GRUPPEN, BLOCK, FREI } from './scene.mjs';
import { PATHSET, ROUTE_A, ROUTE_B } from './weg.mjs';
import { at } from './figs.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
const around = new Map();
for (const k of BLOCK) { const [c, r] = k.split(',').map(Number); for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const a = c + dc, b = r + dr, key = a + ',' + b; if (a < 0 || a > 19 || b < 0 || b > 13 || PATHSET.has(key) || BLOCK.has(key)) continue; around.set(key, [a, b]); } }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0, branch: null }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(b); } }); }).listen(0);
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const b = await chromium.launch(); let res;
try { const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
  await pg.goto(`http://localhost:${srv.address().port}/x.html`);
  res = await pg.evaluate(async (towers) => { const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js'); const { parseFigure } = await import('/src/svg-figure.js');
    const cv = document.createElement('canvas'); cv.width = 3160; cv.height = 1360; const ctx = cv.getContext('2d'); ctx.scale(2, 2); ctx.translate(340, 10);
    towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true); return { png: cv.toDataURL('image/png'), figs: AKT3_SVG }; }, towers);
} finally { await b.close(); srv.close(); }
fs.writeFileSync(D + 'quelle/tuerme.png', Buffer.from(res.png.split(',')[1], 'base64'));
const F = res.figs;
export const gegnerSvg = (n, x, y) => { const g = F[n], k = .68, w = g.w * k, h = g.h * k; return `<svg x="${f1(x - w / 2)}" y="${f1(y + 14 - h)}" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${g.w} ${g.h}" overflow="visible">${g.svg}</svg>`; };
const f1 = (n) => Math.round(n * 10) / 10;
fs.writeFileSync(D + 'quelle/gegner.json', JSON.stringify(Object.fromEntries(['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'].map((n) => [n, F[n]]))));
const names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'];
const E = []; let i = 0;
for (let d = 380; d < 2900; d += 100) { const [x, y] = at(ROUTE_A, d); if (x < -20) continue; E.push([names[i++ % 6], x, y]); }
for (let d = 700; d < 2900; d += 100) { const [x, y] = at(ROUTE_B, d); if (!E.some(([, a, c]) => Math.hypot(a - x, c - y) < 60)) E.push([names[i++ % 6], x, y]); }
const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => gegnerSvg(...e)).join('');
const timg = `<image href="${res.png}" x="-340" y="-10" width="1580" height="680"/>`;
let marks = ''; for (const k of BLOCK) { const [c, r] = k.split(',').map(Number); marks += `<rect x="${52 + c * 40}" y="${52 + r * 40}" width="36" height="36" fill="#ff2a6a" fill-opacity=".12" stroke="#ff2a6a" stroke-width="1.4"/>`; }
let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
marks += `<path d="${grid}" stroke="#000" stroke-opacity=".3" fill="none"/>`;
const view = (W, H) => { const k = Math.min(H / 660, W / 920); return { clip: [450 - W / k / 2, 330 - H / k / 2 < -10 ? -10 : 330 - H / k / 2, W / k, H / k], w: W, h: H }; };
const base = compose({});
const zust = [['1 Wind A, bereit', { wind: 'a', charge: 5 }], ['2 Wind B wirkt, lädt neu', { wind: 'b', charge: 0 }], ['3 Drehen: Windstoß um beide Ringe', { wind: 'b', charge: 0, state: 'drehen' }], ['4 Wind B, lädt 3 von 5', { wind: 'b', charge: 3 }], ['5 Wind B, bereit', { wind: 'b', charge: 5 }], ['6 Ansage: Anemor dreht gleich selbst', { wind: 'a', charge: 2, state: 'ansage' }]];
const panels = zust.map(([t, o], i) => { const x = (i % 2) * 1010, y = Math.floor(i / 2) * 720; const svg = compose(o).replace(/<svg [^>]*>/, `<svg x="${x}" y="${y + 40}" width="1000" height="672" viewBox="-20 -10 1030 692" overflow="hidden">`); return `<text x="${x + 12}" y="${y + 29}" font-family="sans-serif" font-size="26" font-weight="700" fill="#fff6a1">${t}</text>${svg}`; }).join('');
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2010 2160" width="2010" height="2160"><rect width="2010" height="2160" fill="#1f333a"/>${panels}</svg>`;
await shots([
  { svg: compose({ towers: timg, extra: marks }), out: D + 'turm-probe.png', clip: [-10, -10, 920, 680], scale: 1.5 },
  { svg: compose({ enemies: gegner }), out: D + 'gegner-probe.png', clip: [-10, -10, 920, 680], scale: 1.5 },
  { svg: base, out: D + 'vorschau-1280.png', ...view(1280, 800) },
  { svg: base, out: D + 'vorschau-844.png', ...view(844, 390) },
  { svg: base, out: D + 'quelle/v1920.png', ...view(1920, 1080) },
  { svg: base, out: D + 'quelle/v2560.png', ...view(2560, 1440) },
  { svg: sheet, out: D + 'mechanik.png', clip: [0, 0, 2010, 2160], scale: 1 },
]);
console.log('Türme in Probe', towers.length, 'Bauplätze', FREI, 'Gegner', E.length);
