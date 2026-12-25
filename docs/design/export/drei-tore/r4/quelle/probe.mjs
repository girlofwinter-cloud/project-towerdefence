// Echte Tuerme (src/render-towers.js) und Gegner (src/figures-akt3.js)
import fs from 'fs'; import http from 'http'; import path from 'path';
import { chromium, shots, D } from './compose.mjs';
import { compose } from './mech.mjs';
import { pruefe } from './hindernisse.mjs';
import { pathTiles, SPRING } from './geo.mjs';
import { CL } from './weg.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7/';
const info = pruefe(); const around = new Map();
for (const k of [...info.seen, ...SPRING]) { const [c, r] = k.split(',').map(Number); for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const cc = c + dc, rr = r + dr, q = cc + ',' + rr; if (cc < 0 || cc > 19 || rr < 0 || rr > 13 || pathTiles.has(q) || SPRING.includes(q) || info.seen.has(q)) continue; around.set(q, [cc, rr]); } }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0 }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': u.endsWith('.json') ? 'application/json' : 'text/javascript' }); r.end(b); } }); }).listen(8210);
const b = await chromium.launch();
try {
  const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
  await pg.goto('http://localhost:8210/x.html');
  const res = await pg.evaluate(async ({ towers }) => {
    const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
    const cv = document.createElement('canvas'); const K = 2; cv.width = 1580 * K; cv.height = 680 * K; const ctx = cv.getContext('2d'); ctx.scale(K, K); ctx.translate(340, 10);
    towers.sort((a, b) => a.y - b.y); for (const t of towers) { t.branch = null; m.drawTowerFigure(ctx, t, 0, 0, true); }
    return { png: cv.toDataURL('image/png'), foes: AKT3_SVG };
  }, { towers });
  await pg.close();
  fs.writeFileSync(D + 'tmp/tuerme.png', Buffer.from(res.png.split(',')[1], 'base64'));
  const names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'satyr', 'hoplit', 'talos', 'cerberus', 'medusa', 'zyklop', 'orakel'].filter((n) => res.foes[n]);
  fs.writeFileSync(D + 'tmp/foes.json', JSON.stringify(Object.fromEntries(names.map((n) => [n, res.foes[n]]))));
  const foe = (n, x, y) => { const f = res.foes[n], k = 0.68, w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg>`; };
  const E = []; let k = 0;
  const lauf = (l, from, to, step) => { let d = 0; for (let i = 1; i < l.length; i++) { d += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); if (d > step && i >= from && i <= to) { d = 0; const [x, y] = l[i]; if (x > 60 && x < 840 && y > 118) E.push([names[k++ % names.length], x, y]); } } };
  lauf(CL.links, 0, 999, 74);
  const n = CL.links.length; for (const key of ['oben', 'rechts']) { const l = CL[key]; const end = l.findIndex((p) => Math.hypot(p[0] - 470, p[1] - 310) < 14); lauf(l, 0, end, 70); }
  const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => foe(...e)).join('');
  fs.writeFileSync(D + 'tmp/gegner.svgfrag', gegner);
  const towersImg = `<image href="${res.png}" x="-340" y="-10" width="1580" height="680"/>`;
  let marks = ''; for (const q of info.seen) { const [c, r] = q.split(',').map(Number); marks += `<rect x="${53 + c * 40}" y="${53 + r * 40}" width="34" height="34" fill="#ff2a6a" fill-opacity=".07" stroke="#c4164f" stroke-width="1.3"/>`; }
  const clip = [-90, 0, 1080, 660];
  await shots([
    { svg: compose({ over: towersImg + marks, grid: true }), out: D + 'turm-probe.png', clip, scale: 1.4 },
    { svg: compose({ gegner: gegner + towersImg }), out: D + 'gegner-probe.png', clip, scale: 1.4 },
    { svg: compose({ gegner: gegner + towersImg }), out: D + 'tmp/beides.png', clip, scale: 1.2 },
  ], b);
  console.log('Tuerme', towers.length, 'Gegner', E.length);
} finally { await b.close(); srv.close(); }
