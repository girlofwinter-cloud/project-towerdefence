// Turm-Probe (echte Türme aus src/render-towers.js) und Gegner-Probe (SVGs aus export/gegner-akt3) auf der Szene
import fs from 'fs'; import http from 'http'; import path from 'path';
import { chromium } from '/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs';
import { compose, shots } from './compose.mjs';
import { WP, centerline } from './weg.mjs';
const D = new URL('../', import.meta.url).pathname; const REPO = '/Users/yuki/project-towerdefence/';
const J = JSON.parse(fs.readFileSync(D + 'caravan.json')); const OBST = J.obstacles;
// Wegkacheln
const pathT = new Set(); for (let i = 1; i < WP.length; i++) { let [c, r] = WP[i - 1]; const [c1, r1] = WP[i]; const dc = Math.sign(c1 - c), dr = Math.sign(r1 - r); for (;;) { pathT.add(c + ',' + r); if (c === c1 && r === r1) break; c += dc; r += dr; } }
const obs = new Set(OBST.map(([c, r]) => c + ',' + r)); const lan = new Set(J.lanterns.map(([c, r]) => c + ',' + r));
const free = []; for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) { const k = c + ',' + r; if (c >= 0 && !pathT.has(k) && !obs.has(k) && c < 20) free.push([c, r]); }
console.log('Wegkacheln im Feld', [...pathT].filter((k) => { const [c, r] = k.split(',').map(Number); return c >= 0 && c < 20 && r >= 0 && r < 14; }).length, 'Hindernisse', obs.size, 'frei (inkl. Laternenkacheln)', free.length, 'Laternenkacheln', lan.size);
// Türme um jeden großen Bau (8er-Nachbarschaft) plus Reihe darunter
const clusters = { zelt: [[0, 5], [1, 5], [0, 6], [1, 6]], hand: [[13, 7], [14, 6], [14, 7], [15, 6], [15, 7], [13, 8], [14, 8], [15, 8], [16, 8], [13, 6], [16, 6], [16, 7], [14, 5], [15, 5], [14, 9], [15, 9], [14, 10], [15, 10], [15, 11]], krug: [[5, 7], [6, 7], [5, 8], [6, 8]], krebs: [[18, 1], [19, 1], [18, 2], [19, 2]], saeule: [[18, 12], [19, 12], [18, 13], [19, 13]], markt: [[9, 1], [10, 1], [9, 2], [10, 2]], treppe: [[0, 9], [1, 9], [0, 10], [1, 10]], oase: [[9, 11], [10, 11], [11, 11], [9, 12], [10, 12]], bogen: [[5, 4], [5, 5]], obelisk: [[19, 8], [19, 9]] };
const around = new Map();
for (const [name, cells] of Object.entries(clusters)) for (const [c, r] of cells) for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const k = (c + dc) + ',' + (r + dr); const cc = c + dc, rr = r + dr; if (cc < 0 || cc > 19 || rr < 0 || rr > 13) continue; if (pathT.has(k) || obs.has(k) || lan.has(k)) continue; around.set(k, [cc, rr]); }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning']; const towers = [...around.values()].map(([c, r], i) => ({ type: types[i % 5], level: 1 + (i % 3), x: 50 + c * 40 + 20, y: 50 + r * 40 + 20, angle: 0, c, r }));
fs.writeFileSync(D + 'render/turm-positionen.json', JSON.stringify({ gesamtFrei: free.length, ohneLaternen: free.length - [...lan].filter((k) => free.some(([c, r]) => c + ',' + r === k)).length, towers }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/p/') ? path.join(D, u.slice(3)) : path.join(REPO, u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': f.endsWith('.js') || f.endsWith('.mjs') ? 'text/javascript' : f.endsWith('.json') ? 'application/json' : 'text/html' }); r.end(b); } }); }).listen(0);
const port = srv.address().port;
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message)); pg.on('console', (m) => m.type() === 'error' && console.log('CERR', m.text()));
await pg.goto(`http://localhost:${port}/p/quelle/probe.html`);
const png = await pg.evaluate(async (towers) => {
  const m = await import('/src/render-towers.js'); const cv = document.createElement('canvas'); const K = 2; cv.width = 1580 * K; cv.height = 680 * K; const ctx = cv.getContext('2d'); ctx.scale(K, K); ctx.translate(340, 10);
  towers.sort((a, b) => a.y - b.y); for (const t of towers) { t.branch = null; m.drawTowerFigure(ctx, t, 0, 0, true); }
  return cv.toDataURL('image/png');
}, towers);
fs.writeFileSync(D + 'export/turm-probe.png', Buffer.from(png.split(',')[1], 'base64')); await b.close(); srv.close();
console.log('Türme', towers.length);
