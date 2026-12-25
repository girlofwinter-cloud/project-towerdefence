// Zeichenzeit je Bild (headless Chromium): Szene als Bitmap, Figuren als Pfade (parseFigure/drawElements)
import fs from 'fs'; import http from 'http'; import path from 'path';
import { chromium, D } from './compose.mjs';
import { compose } from './mech.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html>'); } fs.readFile(path.join(REPO, u), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': 'text/javascript' }); r.end(e ? '' : b); }); }).listen(8132);
const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const figs = Object.fromEntries(fs.readdirSync(D + 'figures').map((f) => [f.slice(0, -4), inner(D + 'figures/' + f)]));
const b = await chromium.launch();
try {
  const pg = await b.newPage(); await pg.goto('http://localhost:8132/x.html');
  for (const [w, h] of [[1280, 800], [844, 390]]) for (const [zustand, zu, extra] of [['bereit', 0, []], ['schliesst', .55, ['staub', 'staub', 'staub', 'stoss']]]) {
    const r = await pg.evaluate(async ({ w, h, figs, scene, zu, extra }) => {
      const sf = await import('/src/svg-figure.js'); const sc = h / 660, ox = w / sc / 2 - 450;
      const P = Object.fromEntries(Object.entries(figs).map(([n, s]) => [n, sf.parseFigure(s).all]));
      const bg = new OffscreenCanvas(w, h), bx = bg.getContext('2d'); bx.setTransform(sc, 0, 0, sc, ox * sc, 0); sf.drawElements(bx, sf.parseFigure(scene).all);
      for (const k of ['links', 'oben', 'rechts']) sf.drawElements(bx, [...P[`kopf-${k}-fels`], ...P[`kopf-${k}-hinten`]]);
      const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); let formen = 0;
      const put = (n, px, py, s = 1) => { x.save(); x.translate(px, py); x.scale(s, s); sf.drawElements(x, P[n]); x.restore(); formen += P[n].length; };
      const bild = (t) => { formen = 0; x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(bg, 0, 0); x.setTransform(sc, 0, 0, sc, ox * sc, 0);
        for (const k of ['links', 'oben', 'rechts']) { const z = k === 'links' ? zu : 0; if (k !== 'oben' || z) put(`kopf-${k}-unter`, 0, -22 * z); put(`kopf-${k}-ober`, 0, 20 * z); put(`kopf-${k}-${z > .5 ? 'auge-zu' : 'auge'}`, 0, 20 * z); }
        for (let i = 0; i < 11; i++) put(['nebel-a', 'nebel-b', 'nebel-c'][i % 3], -100 + i * 120 + Math.sin(t + i) * 20, 120 + (i * 97) % 480);
        for (let i = 0; i < 2; i++) put('welle', 530, 454, .5 + ((i / 2 + t * .4) % 1)); put('lichtbogen', 530, 450);
        for (let i = 0; i < 5; i++) put('rauch', 530, 400 - i * 20, .5); put('flamme', 190, 100); put('flamme', 710, 100);
        for (let i = 0; i < 27; i++) put('funke', 80 + i * 29, 150 - (i * 7 + t * 20) % 46);
        for (let i = 0; i < 33; i++) put('glanz', 40 + i * 25, 100 + (i * 131) % 480, .4 + .5 * Math.abs(Math.sin(t + i)));
        for (let i = 0; i < 32; i++) put('punkt', 60 + i * 27, 80 + (i * 83) % 500);
        for (const [sx, sy] of [[116, 194], [406, 68], [784, 194]]) { put('siegel', sx, sy); put('siegel-ring', sx, sy); }
        for (const n of extra) put(n, 470, 300, n === 'stoss' ? 2 : 1); };
      bild(0); x.getImageData(0, 0, 1, 1); const N = 90, t0 = performance.now(); for (let i = 0; i < N; i++) { bild(i / 30); if (i % 10 === 9) x.getImageData(0, 0, 1, 1); } x.getImageData(0, 0, 1, 1);
      return { ms: (performance.now() - t0) / N, formen };
    }, { w, h, figs, scene: inner(D + 'drei-tore-scene.svg'), zu, extra });
    console.log(w, zustand, r.ms.toFixed(1) + ' ms', r.formen, 'Formen je Bild');
  }
} finally { await b.close(); srv.close(); }
