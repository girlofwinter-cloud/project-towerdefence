import fs from 'fs'; import http from 'http'; import path from 'path';
import { chromium, D } from './compose.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7';
const MT = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } const f = u.startsWith('/d/') ? path.join(D, u.slice(3)) : path.join(REPO, u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': MT[path.extname(f)] || 'text/plain' }); r.end(b); } }); }).listen(8211);
const b = await chromium.launch();
try {
  const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
  await pg.goto('http://localhost:8211/x.html');
  console.log(await pg.evaluate(async () => {
    const { figureSet } = await import('/src/figure-sprites.js'); const L = await import('/d/quelle/leben.mjs');
    const src = {}; for (const n of new Set(L.A.map((a) => a.fig))) src[n] = (await (await fetch(`/d/figures/${n}.svg`)).text()).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    const set = figureSet(src, { step: .5, max: 3 }); const out = {};
    for (const [w, h] of [[1280, 800], [844, 390], [1920, 1080]]) {
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const ctx = cv.getContext('2d'); const k = h / 660; ctx.setTransform(k, 0, 0, k, (w / k / 2 - 450) * k, 0); set.setResolution(ctx);
      const frame = (t) => { for (const a of L.A) { const q = L.pose(a, t); if (q.al < .02) continue; set.draw(ctx, a.fig, q.x, q.y, { sx: q.s * q.sx, sy: q.s * q.sy, rot: q.rot * Math.PI / 180, alpha: q.al }, () => true); } };
      frame(0); ctx.getImageData(0, 0, 1, 1);
      const t0 = performance.now(); for (let i = 0; i < 300; i++) frame(i / 60); ctx.getImageData(0, 0, 1, 1);
      out[w] = +((performance.now() - t0) / 300).toFixed(2);
    }
    return { akteure: L.A.length, msJeBild: out };
  }));
} finally { await b.close(); srv.close(); }
