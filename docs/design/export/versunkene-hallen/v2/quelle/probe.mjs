// Turm-Probe (echte Tuerme aus src/render-towers.js) und Gegner-Probe (src/figures-akt3.js)
import fs from 'fs'; import http from 'http'; import path from 'path';
import { shots, compose, view, put } from './render.mjs';
import { WPA, WPB, POS } from './gen.mjs';
const REPO = '/Users/yuki/project-towerdefence/', D = new URL('../', import.meta.url).pathname;
const { chromium } = await import(REPO + 'node_modules/playwright/index.mjs');
const { DRAFT_MAPS } = await import(REPO + 'src/config.js'); const M = DRAFT_MAPS.hallen;
const pathT = new Set();
for (const wp of [WPA, WPB]) for (let i = 1; i < wp.length; i++) { let [c, r] = wp[i - 1]; const [c1, r1] = wp[i]; for (;;) { if (c >= 0 && c < 20) pathT.add(c + ',' + r); if (c === c1 && r === r1) break; c += Math.sign(c1 - c); r += Math.sign(r1 - r); } }
const block = new Set([...M.obstacles, ...M.water].map(String));
const free = []; for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) if (!pathT.has(c + ',' + r) && !block.has(c + ',' + r)) free.push([c, r]);
// Tuerme rund um Waechter, Spiegel, Tempel und Buchten
const near = free.filter(([c, r]) => [...block].some((k) => { const [a, b] = k.split(',').map(Number); return Math.abs(a - c) <= 1 && Math.abs(b - r) <= 1; }));
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = near.map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0, branch: null }));
console.log({ weg: pathT.size, hindernisse: M.obstacles.length, wasser: M.water.length, bauplaetze: free.length, tuermeInProbe: towers.length });
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/x.html`);
const res = await pg.evaluate(async ({ towers }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
  const cv = document.createElement('canvas'); const K = 2; cv.width = 1580 * K; cv.height = 680 * K; const ctx = cv.getContext('2d'); ctx.scale(K, K); ctx.translate(340, 10);
  towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true);
  return { png: cv.toDataURL('image/png'), figs: AKT3_SVG };
}, { towers });
await b.close(); srv.close();
fs.writeFileSync(D + 'turm-probe.png', Buffer.from(res.png.split(',')[1], 'base64'));
const F = res.figs;
const at = (n, x, y) => { const f = F[n]; if (!f) return ''; const k = .68, w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg>`; };
const E = [['hoplit', 30, 310], ['hoplit', 110, 310], ['zentaur', 190, 230], ['golem', 250, 150], ['amazone', 350, 150], ['hoplit', 390, 210], ['minotaur', 470, 230], ['talos', 550, 190], ['zyklop', 610, 150], ['hoplit', 670, 220], ['zentaur', 190, 410], ['golem', 270, 510], ['hoplit', 390, 470], ['amazone', 470, 430], ['minotaur', 550, 470], ['hoplit', 670, 450], ['zentaur', 750, 310]];
const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => at(...e)).join('');
const img = `<image href="data:image/png;base64,${res.png.split(',')[1]}" x="-340" y="-10" width="1580" height="680"/>`;
const clip = [-10, -10, 920, 680];
const perlen = ['oben', 'unten'].map((k) => POS.perlen[k].map(([x, y]) => put('perle-' + k, x, y)).join('')).join('');
await shots([
  { svg: compose({ over: img + perlen, grid: true }), out: D + 'vorschau/probe-tuerme.png', clip, scale: 1.5 },
  { svg: compose({ over: gegner }), out: D + 'vorschau/probe-gegner.png', clip, scale: 1.5 },
  { svg: compose({ over: gegner + img + perlen, charge: [1, .6] }), out: D + 'vorschau/probe-alles-844.png', ...view(844, 390) },
]);
const g = await chromium.launch(); const p = await g.newPage({ viewport: { width: 1580, height: 680 }, deviceScaleFactor: 2 });
await p.setContent(`<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${gegner}</svg></body>`); await p.screenshot({ path: D + 'gegner-probe.png', omitBackground: true }); await g.close();
