// Turm-Probe (echte Tuerme aus src/render-towers.js) und Gegner-Probe (Figuren aus src/figures-akt3.js)
import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, shots, chromium, REPO, D } from './compose.mjs';
import { lines } from './weg.mjs';
const J = JSON.parse(fs.readFileSync(D + 'giants-v1.json'));
const OBST = [...J.bestehend, ...J.neu.flatMap((n) => n.kacheln)];
const { WPA, WPB } = await import('./weg.mjs');
const pathT = new Set(); for (const WP of [WPA, WPB]) for (let i = 1; i < WP.length; i++) { let [c, r] = WP[i - 1]; const [c1, r1] = WP[i]; const dc = Math.sign(c1 - c), dr = Math.sign(r1 - r); for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14) pathT.add(c + ',' + r); if (c === c1 && r === r1) break; c += dc; r += dr; } }
const obs = new Set(OBST.map(([c, r]) => c + ',' + r));
if (obs.size !== OBST.length || [...obs].some((k) => pathT.has(k))) throw new Error('Hindernis doppelt oder auf dem Weg');
const free = []; for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) if (!pathT.has(c + ',' + r) && !obs.has(c + ',' + r)) free.push([c, r]);
const around = new Map();
for (const [c, r] of OBST) for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const cc = c + dc, rr = r + dr, k = cc + ',' + rr; if (cc < 0 || cc > 19 || rr < 0 || rr > 13 || pathT.has(k) || obs.has(k)) continue; around.set(k, [cc, rr]); }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0 }));
const info = { wegkacheln: pathT.size, hindernisse: obs.size, bauplaetze: free.length, tuermeInProbe: towers.length, frei_nicht_am_bau: free.length - around.size };
console.log(info);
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
// Gegner: Spielgroesse ~ Faktor 0.7 der logischen Box, Fuss auf der Wegmitte
const F = res.figs;
const at = (n, x, y) => { const f = F[n], k = 0.68; const w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg>`; };
const E = [['hoplit', 190, 110], ['hoplit', 190, 160], ['zentaur', 290, 190], ['golem', 350, 260], ['hoplit', 420, 310], ['talos', 470, 310], ['amazone', 530, 310], ['zentaur', 590, 270], ['minotaur', 640, 150], ['hoplit', 730, 190], ['golem', 90, 510], ['amazone', 190, 470], ['zyklop', 590, 420], ['zentaur', 690, 510], ['hoplit', 750, 560], ['minotaur', 250, 430], ['hoplit', 800, 270]];
const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => at(...e)).join('');
const towersImg = `<image href="data:image/png;base64,${res.png.split(',')[1]}" x="-340" y="-10" width="1580" height="680"/>`;
await shots([
  { svg: compose({ over: towersImg, grid: true }), out: D + 'vorschau/probe-tuerme.png', clip: [-10, -10, 920, 680], scale: 1.4 },
  { svg: compose({ over: gegner }), out: D + 'vorschau/probe-gegner.png', clip: [-10, -10, 920, 680], scale: 1.4 },
  { svg: compose({ over: gegner + towersImg, grid: true }), out: D + 'vorschau/probe-alles.png', clip: [-10, -10, 920, 680], scale: 1.4 },
]);
const g = await chromium.launch(); const p = await g.newPage({ viewport: { width: 1580, height: 680 }, deviceScaleFactor: 2 });
await p.setContent(`<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${gegner}</svg></body>`); await p.screenshot({ path: D + 'gegner-probe.png', omitBackground: true }); await g.close();
