// Turm-Probe (echte Türme aus src/render-towers.js), Gegner-Probe und Ansichten 1280/1920/2560/844
import fs from 'fs'; import http from 'http'; import path from 'path';
import { chromium } from '../../../../../../node_modules/playwright/index.mjs';
import { compose, shots, D, inner } from './compose.mjs';
const REPO = process.env.REPO || '/private/tmp/claude-501/s/968776909802/scratchpad/wt-riesen/';
const { DRAFT_MAPS } = await import(REPO + 'src/config.js');
const g = DRAFT_MAPS.giants;
export const NEU = [[1, 1, 'Olivenhain'], [2, 1, 'Olivenhain'], [1, 2, 'Olivenhain'], [2, 2, 'Olivenhain'], [15, 0, 'Zypressen'], [16, 0, 'Zypressen'], [19, 0, 'Zypressen'], [19, 1, 'Zypressen'], [12, 12, 'Riesenhand'], [13, 12, 'Riesenhand'], [14, 12, 'Riesenhand'], [12, 13, 'Riesenhand'], [13, 13, 'Riesenhand'], [14, 13, 'Riesenhand'], [5, 12, 'Oliven'], [6, 12, 'Oliven']];
const pathT = new Set(); for (const wp of [g.waypoints, ...g.extraPaths]) for (let i = 1; i < wp.length; i++) { let [c, r] = wp[i - 1]; const [c1, r1] = wp[i]; for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14) pathT.add(c + ',' + r); if (c === c1 && r === r1) break; c += Math.sign(c1 - c); r += Math.sign(r1 - r); } }
const alt = new Set(g.obstacles.map((k) => k.join(','))); const neu = new Set(NEU.map(([c, r]) => c + ',' + r));
for (const k of neu) if (pathT.has(k) || alt.has(k)) throw new Error('Konflikt ' + k);
const obs = new Set([...alt, ...neu]); const spots = 280 - pathT.size - obs.size;
console.log('Weg', pathT.size, 'alt', alt.size, 'neu', neu.size, 'Bauplätze', spots);
const around = new Map();
for (const k of obs) { const [c, r] = k.split(',').map(Number); for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const cc = c + dc, rr = r + dr, key = cc + ',' + rr; if (cc < 0 || cc > 19 || rr < 0 || rr > 13 || pathT.has(key) || obs.has(key)) continue; around.set(key, [cc, rr]); } }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].map(([c, r], i) => ({ type: types[i % 5], level: 1 + (i % 3), x: 50 + c * 40 + 20, y: 50 + r * 40 + 20, angle: 0, branch: null }));
fs.writeFileSync(D + 'giants-v2.json', JSON.stringify({ obstaclesNeu: NEU.map(([c, r, n]) => [c, r, n]), bauplaetze: spots, tuerme: towers.length }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); r.end('<meta charset="utf-8">'); return; } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': u.endsWith('.js') ? 'text/javascript' : 'text/plain' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/x.html`);
const png = await pg.evaluate(async (towers) => { const m = await import('/src/render-towers.js'); const cv = document.createElement('canvas'); cv.width = 3160; cv.height = 1360; const ctx = cv.getContext('2d'); ctx.scale(2, 2); ctx.translate(340, 10); towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true); return cv.toDataURL('image/png'); }, towers);
fs.writeFileSync(D + 'turm-probe.png', Buffer.from(png.split(',')[1], 'base64')); await b.close(); srv.close();
const G = REPO + 'docs/design/export/gegner-akt3-pruefung/';
const en = (n, x, y, sc = 0.7) => { const s = fs.readFileSync(G + n + '.svg', 'utf8'); const [, vx, vy, vw, vh] = s.match(/viewBox="(-?\d+) (-?\d+) (\d+) (\d+)"/).map(Number); const w = vw * sc, h = vh * sc; return s.replace(/<svg [^>]*>/, `<svg x="${x + vx * sc}" y="${y + vy * sc}" width="${w}" height="${h}" viewBox="${vx} ${vy} ${vw} ${vh}" overflow="visible">`); };
const E = [['hoplit', 170, 80], ['zentaur', 170, 150], ['talos', 260, 190], ['golem', 350, 260], ['minotaurus', 370, 310], ['hoplit', 420, 310], ['zentaur', 470, 310], ['talos', 530, 310], ['amazone', 570, 250], ['golem', 660, 150], ['hoplit', 750, 230], ['zyklop', 820, 270], ['medusa', 570, 430], ['talos', 620, 510], ['hoplit', 750, 570], ['zentaur', 90, 510], ['golem', 170, 460], ['minotaurus', 300, 430], ['talos', 330, 380]];
const probeEn = E.map(([n, x, y]) => en(n, x, y)).join('');
fs.writeFileSync(D + 'render/probe-en.frag', probeEn);
const tw = `<image href="data:image/png;base64,${fs.readFileSync(D + 'turm-probe.png').toString('base64')}" x="-340" y="-10" width="1580" height="680"/>`;
const base = compose({});
const view = (W, H) => { const k = H / 660; return { clip: [450 - W / k / 2, 0, W / k, 660], scale: k }; };
const jobs = Object.entries({ 1280: [1280, 800], 1920: [1920, 1080], 2560: [2560, 1440], 844: [844, 390] }).map(([n, [W, H]]) => ({ svg: base, out: D + `render/szene-${n}.png`, ...view(W, H) }));
const marks = NEU.map(([c, r]) => `<rect x="${50 + c * 40 + 2}" y="${50 + r * 40 + 2}" width="36" height="36" fill="#ff2a6a" fill-opacity=".16" stroke="#ff2a6a" stroke-width="2"/>`).join('') + g.obstacles.map(([c, r]) => `<rect x="${50 + c * 40 + 2}" y="${50 + r * 40 + 2}" width="36" height="36" fill="none" stroke="#fff" stroke-width="1.2" stroke-opacity=".8"/>`).join('');
jobs.push({ svg: compose({ probe: marks, grid: true }), out: D + 'render/kacheln.png', clip: [-10, -10, 920, 680], scale: 1.4 });
jobs.push({ svg: compose({ probe: marks + tw, grid: true }), out: D + 'render/probe-tuerme.png', clip: [-10, -10, 920, 680], scale: 1.4 });
jobs.push({ svg: compose({ probe: probeEn }), out: D + 'render/probe-gegner.png', clip: [-10, -10, 920, 680], scale: 1.4 });
await shots(jobs);
const b2 = await chromium.launch(); const p2 = await b2.newPage({ viewport: { width: 1580, height: 680 }, deviceScaleFactor: 2 });
await p2.setContent(`<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${probeEn}</svg></body>`); await p2.screenshot({ path: D + 'gegner-probe.png', omitBackground: true }); await b2.close();
