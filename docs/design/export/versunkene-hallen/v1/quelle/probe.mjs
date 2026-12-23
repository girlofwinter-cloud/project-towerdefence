// Turm-Probe: echte Türme aus src/render-towers.js um Schalen, Becken, Treppe (und Reihe darunter); Gegner-Probe aus figures-akt3.js
import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, shots, chromium, REPO, D, bowlSvg } from './compose.mjs';
import { KACHELN } from './kacheln.mjs';
const path_ = new Set(KACHELN.path.map(String)), obs = new Set(KACHELN.obstacles.map(String)), water = new Set(KACHELN.water.map(String));
const free = []; for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) if (![path_, obs, water].some((s) => s.has(`${c},${r}`))) free.push([c, r]);
const around = new Map();
for (const [c, r] of [...KACHELN.obstacles, ...[6, 7, 8, 9, 10, 11].flatMap((x) => [[x, 6], [x, 7]])]) for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const k = `${c + dc},${r + dr}`; if (free.some(([a, b]) => a === c + dc && b === r + dr)) around.set(k, [c + dc, r + dr]); }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0 }));
console.log({ weg: path_.size, wasser: water.size, hindernisse: obs.size, bauplaetze: free.length, tuermeInProbe: towers.length });
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': u.endsWith('.json') ? 'application/json' : 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/x.html`);
const res = await pg.evaluate(async ({ towers }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
  const cv = document.createElement('canvas'); const K = 2; cv.width = 1580 * K; cv.height = 680 * K; const ctx = cv.getContext('2d'); ctx.scale(K, K); ctx.translate(340, 10);
  towers.sort((a, b) => a.y - b.y); for (const t of towers) { t.branch = null; m.drawTowerFigure(ctx, t, 0, 0, true); }
  return { png: cv.toDataURL('image/png'), figs: AKT3_SVG };
}, { towers });
await b.close(); srv.close();
fs.writeFileSync(D + 'turm-probe.png', Buffer.from(res.png.split(',')[1], 'base64'));
const towersImg = `<image href="${res.png}" x="-340" y="-10" width="1580" height="680"/>`;
const F = res.figs;
const at = (n, x, y) => { const f = F[n], k = 0.68, w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg>`; };
const E = [['hoplit', 90, 310], ['zentaur', 190, 230], ['golem', 310, 150], ['hoplit', 390, 190], ['hydra', 470, 230], ['amazone', 550, 150], ['minotaur', 650, 190], ['talos', 390, 470], ['hydra', 510, 470], ['hoplit', 190, 430], ['zentaur', 310, 510], ['zyklop', 750, 310], ['minotaur', 670, 390]].filter(([n]) => F[n]);
const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => at(...e)).join('');
await shots([
  { svg: compose({ over: towersImg, grid: true, top: 0.7, bottom: 1 }), out: D + 'vorschau/probe-tuerme.png', clip: [-10, -10, 920, 680], scale: 1.4 },
  { svg: compose({ over: gegner + towersImg, grid: false, top: 1, bottom: 0.5 }), out: D + 'vorschau/probe-alles.png', clip: [-10, -10, 920, 680], scale: 1.4 },
  { svg: compose({ over: gegner, grid: false }), out: D + 'vorschau/probe-gegner.png', clip: [-10, -10, 920, 680], scale: 1.4 },
]);
