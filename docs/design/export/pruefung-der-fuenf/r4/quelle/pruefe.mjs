// parseFigure-Verlust und Zeichenzeit je Bild.
import fs from 'fs'; import http from 'http'; import path from 'path';
import { D } from './compose.mjs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt';
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(b); } }); }).listen(8144);
const b = await chromium.launch(); const pg = await b.newPage(); await pg.goto('http://localhost:8144/x.html');
const figs = fs.readdirSync(D + 'figures').filter((f) => f.endsWith('.svg') && f !== 'probe-gegner.svg').map((f) => [f, fs.readFileSync(D + 'figures/' + f, 'utf8')]);
const res = await pg.evaluate(async ({ scene, figs }) => {
  const sf = await import('/src/svg-figure.js');
  const count = (s) => (s.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length;
  const lost = [['scene', scene], ...figs].map(([n, s]) => [n, count(s) - sf.parseFigure(s).all.length]).filter(([, d]) => d);
  const P = sf.parseFigure(scene); const k = 800 / 660;
  const cache = document.createElement('canvas'); cache.width = 1280; cache.height = 800; const c = cache.getContext('2d'); c.scale(k, k); c.translate(78, 0);
  let t0 = performance.now(); sf.drawElements(c, P.all); c.getImageData(0, 0, 1, 1); const szene = performance.now() - t0;
  const F = figs.map(([n, s]) => [n, sf.parseFigure(s)]); const gods = F.filter(([n]) => n.endsWith('-prueft.svg')); const fx = F.filter(([n]) => n.startsWith('fx-'));
  const z = document.createElement('canvas').getContext('2d'); z.canvas.width = 1280; z.canvas.height = 800; document.body.appendChild(z.canvas);
  t0 = performance.now();
  for (let i = 0; i < 100; i++) { z.drawImage(cache, 0, 0); z.save(); z.scale(k, k); for (const [, g] of gods) { z.save(); z.translate(300, 300); sf.drawElements(z, g.all); z.restore(); } for (let j = 0; j < 90; j++) { z.save(); z.translate(50 + (j * 37) % 800, 60 + (j * 53) % 540); sf.drawElements(z, fx[j % fx.length][1].all); z.restore(); } z.restore(); }
  z.getImageData(0, 0, 1, 1); return { elemente: P.all.length, lost, szeneMs: szene.toFixed(1), bildMs: ((performance.now() - t0) / 100).toFixed(2) };
}, { scene: fs.readFileSync(D + 'pruefung-der-fuenf-scene.svg', 'utf8'), figs });
console.log(res); await b.close(); srv.close();
