import fs from 'fs'; import http from 'http'; import path from 'path';
import { D, SCENE, zielPol, beam, statuen, effekte, welle, put } from './compose.mjs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7';
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html>'); } fs.readFile(path.join(REPO, u), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': 'text/javascript' }); r.end(e ? '' : b); }); }).listen(8122);
const b = await chromium.launch();
try {
  const pg = await b.newPage(); await pg.goto('http://localhost:8122/x.html');
  const [a, l] = zielPol(2);
  for (const [w, h] of [[1280, 800], [844, 390]]) for (const [name, dyn] of [['ruhe', statuen(2) + effekte()], ['ankunft', welle(3) + statuen(2) + put('aufgang', 450, 184) + put('bild-3', 450, 458) + effekte()]]) {
    const r = await pg.evaluate(async ({ w, h, scene, dyn, strahl }) => {
      const sf = await import('/src/svg-figure.js'); const sc = h / 660, ox = w / sc / 2 - 450;
      const S = sf.parseFigure(scene).all; const L = sf.parseFigure(dyn + strahl).all;
      const bg = new OffscreenCanvas(w, h), bx = bg.getContext('2d'); bx.setTransform(sc, 0, 0, sc, ox * sc, 0); sf.drawElements(bx, S);
      const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
      const bild = () => { x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(bg, 0, 0); x.setTransform(sc, 0, 0, sc, ox * sc, 0); sf.drawElements(x, L); };
      bild(); x.getImageData(0, 0, 1, 1); const N = 90, t0 = performance.now(); for (let i = 0; i < N; i++) { bild(); if (i % 10 === 9) x.getImageData(0, 0, 1, 1); } x.getImageData(0, 0, 1, 1);
      return { ms: (performance.now() - t0) / N, szene: S.length, bewegt: L.length };
    }, { w, h, scene: SCENE, dyn, strahl: beam(a, l) });
    console.log(w, name, r.ms.toFixed(1) + ' ms', 'Szene', r.szene, 'bewegt', r.bewegt);
  }
} finally { await b.close(); srv.close(); }
