// Zeichenzeit je Bild (Anhaltspunkt, headless Chromium): Szene als Bitmap, Figuren als Pfade mit parseFigure/drawElements
import fs from 'fs'; import http from 'http'; import path from 'path';
import { chromium, D, fig, P, torLagen, inner, motes } from './compose.mjs';
import { M } from './motion.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html>'); } fs.readFile(path.join(REPO, u), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': 'text/javascript' }); r.end(e ? '' : b); }); }).listen(0);
const figs = Object.fromEntries(fs.readdirSync(D + 'figures').map((f) => [f.slice(0, -4), inner(D + 'figures/' + f)]));
const b = await chromium.launch();
try {
  const pg = await b.newPage(); await pg.goto(`http://localhost:${srv.address().port}/x.html`);
  for (const [w, h] of [[1280, 800], [844, 390]]) for (const [zustand, namen] of [['ruhe n=4', ['strahlen-4', ...torLagen(4)]], ['klopfen n=0', ['strahlen-0', ...torLagen(0), 'welle-1', 'welle-2', 'welle-3', 'welle-4', 'welle-5', 'welle-6']]]) {
    const r = await pg.evaluate(async ({ w, h, namen, figs, scene, stimm, mo }) => {
      const sf = await import('/src/svg-figure.js'); const sc = h / 660, ox = w / sc / 2 - 450;
      const bg = new OffscreenCanvas(w, h), bx = bg.getContext('2d'); bx.setTransform(sc, 0, 0, sc, ox * sc, 0); sf.drawElements(bx, sf.parseFigure(scene).all);
      const L = namen.map((n) => sf.parseFigure(figs[n]).all); const S = stimm.map(([n, x, y, , , k]) => [sf.parseFigure(figs[n]).all, x, y, k]);
      const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
      const bild = (t) => { x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(bg, 0, 0); x.setTransform(sc, 0, 0, sc, ox * sc, 0); for (const l of L) sf.drawElements(x, l); for (const [l, px, py, k] of S) { x.save(); x.translate(px, py + Math.sin(t) * 4); x.scale(k, k); sf.drawElements(x, l); x.restore(); } x.fillStyle = '#fff0b0'; for (const [mx, my, mr] of mo) { x.beginPath(); x.arc(mx - (t * 6) % 40, my - (t * 4) % 30, mr, 0, 7); x.fill(); } };
      bild(0); x.getImageData(0, 0, 1, 1); const N = 90, t0 = performance.now(); for (let i = 0; i < N; i++) { bild(i / 30); if (i % 10 === 9) x.getImageData(0, 0, 1, 1); } x.getImageData(0, 0, 1, 1);
      return { ms: (performance.now() - t0) / N, formen: L.reduce((a, l) => a + l.length, 0) + S.reduce((a, s) => a + s[0].length, 0) };
    }, { w, h, namen, figs, scene: inner(D + 'orogas-klopft-scene.svg'), stimm: P.stimmung, mo: motes(M) });
    console.log(w, zustand, r.ms.toFixed(1) + ' ms', r.formen, 'Formen je Bild');
  }
} finally { await b.close(); srv.close(); }
