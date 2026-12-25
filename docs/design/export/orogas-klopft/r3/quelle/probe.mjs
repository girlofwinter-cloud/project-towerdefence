// Turm-Probe (echte Tuerme aus src/render-towers.js), Gegner-Probe (Figuren aus src/figures-akt3.js), parseFigure, hindernisse.json.
import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, shots, chromium, D } from './compose.mjs';
import { HIN, pruefe } from './hindernisse.mjs';
import { centerline, pathTiles } from './weg.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
const info = pruefe(); if (info.bad.length) throw new Error('Hindernis ' + info.bad);
const pathT = pathTiles(); const around = new Map();
for (const k of info.seen) { const [c, r] = k.split(',').map(Number); for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const cc = c + dc, rr = r + dr, q = cc + ',' + rr; if (cc < 0 || cc > 19 || rr < 0 || rr > 13 || pathT.has(q) || info.seen.has(q)) continue; around.set(q, [cc, rr]); } }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0 }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': u.endsWith('.json') ? 'application/json' : 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/x.html`);
const figs = fs.readdirSync(D + 'figures').map((f) => [f, fs.readFileSync(D + 'figures/' + f, 'utf8')]);
const res = await pg.evaluate(async ({ towers, scene, figs }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js'); const sf = await import('/src/svg-figure.js');
  const cv = document.createElement('canvas'); const K = 2; cv.width = 1580 * K; cv.height = 680 * K; const ctx = cv.getContext('2d'); ctx.scale(K, K); ctx.translate(340, 10);
  towers.sort((a, b) => a.y - b.y); for (const t of towers) { t.branch = null; m.drawTowerFigure(ctx, t, 0, 0, true); }
  const count = (s) => (s.match(/<(path|circle|ellipse|rect|line|polygon|polyline)\b/g) || []).length;
  const lost = [['scene', scene], ...figs].map(([n, s]) => [n, count(s) - sf.parseFigure(s).all.length]).filter(([, d]) => d);
  return { png: cv.toDataURL('image/png'), foes: AKT3_SVG, n: sf.parseFigure(scene).all.length, lost };
}, { towers, scene: fs.readFileSync(D + 'orogas-klopft-scene.svg', 'utf8'), figs });
await pg.close(); srv.close();
console.log({ hindernisse: info.hindernisse, weg: info.weg, frei: info.frei, tuerme: towers.length, parseFigure: res.n, verloren: res.lost });
const CL = centerline(); const names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'satyr', 'hoplit', 'talos', 'cerberus', 'medusa', 'zyklop', 'orakel'];
const foe = (n, x, y) => { const f = res.foes[n], k = 0.68, w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg>`; };
const E = []; for (let i = 16, k = 0; i < CL.length - 3; i += 13, k++) E.push([names[k % names.length], CL[i][0], CL[i][1]]);
const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => foe(...e)).join('');
const towersImg = `<image href="${res.png}" x="-340" y="-10" width="1580" height="680"/>`;
fs.writeFileSync(D + 'shots/tuerme.png', Buffer.from(res.png.split(',')[1], 'base64'));
fs.writeFileSync(D + 'shots/foes.json', JSON.stringify(Object.fromEntries(names.concat('hoplit').map((n) => [n, res.foes[n]]))));
const clip = [-20, -10, 1010, 660];
let marks = ''; for (const k of info.seen) { const [c, r] = k.split(',').map(Number); marks += `<rect x="${53 + c * 40}" y="${53 + r * 40}" width="34" height="34" fill="#ff2a6a" fill-opacity=".08" stroke="#c4164f" stroke-width="1.3"/>`; }
await shots([
  { svg: compose({ n: 3, over: '', towers: towersImg + marks, grid: true }), out: D + 'turm-probe.png', clip, scale: 1.4 },
  { svg: compose({ n: 3, over: gegner }), out: D + 'gegner-probe.png', clip, scale: 1.4 },
], b);
await b.close();
fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ karte: 'Orogas klopft (Runde 3)', freieBauplaetze: info.frei, gesperrt: info.hindernisse, wegkacheln: info.weg, hinweis: 'Alle Kacheln [Spalte, Zeile]; [17,6] ist Wegziel und bleibt frei.', gruppen: HIN }, null, 1));
