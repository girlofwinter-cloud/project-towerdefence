// Zeichenzeit je Bild: Szene als vorgerendertes Bitmap, alle Figuren eines Zustands als Sprites
import { chromium } from './render.mjs'; import { compose } from './compose.mjs';
import { FIG } from './figs.mjs'; import { SCENE } from './scene.mjs';
function stellen(svg) { const out = []; const rest = svg.slice(svg.indexOf(SCENE) + SCENE.length); for (const [n, body] of Object.entries(FIG)) { let i = -1; while ((i = rest.indexOf('>' + body + '</g>', i + 1)) >= 0) { const a = rest.lastIndexOf('<g transform="', i), m = rest.slice(a, i + 1).match(/transform="([^"]*)"(?: opacity="([^"]*)")?>$/); if (m) out.push({ n, t: m[1], o: m[2] ? +m[2] : 1, i }); } } return out.sort((a, b) => a.i - b.i); }
const b = await chromium.launch();
try {
  const pg = await b.newPage(); await pg.setContent('<canvas id="c"></canvas>');
  for (const [name, o] of [['Ruhe', {}], ['Lied wandert', { lied: [0, 3], welle: 2, states: ['fest', 'singt', 'singt', 'singt', 'still', 'still', 'still'] }]]) {
    const inst = stellen(compose(o));
    for (const [w, h] of [[1280, 800], [844, 390]]) {
      const r = await pg.evaluate(async ({ scene, figs, inst, w, h }) => {
        const sc = w === 1280 ? 1.25 : h / 640, ox = (w / sc - 800) / 2 - 50, oy = -10;
        const img = async (inner, vb, pw, ph) => { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${pw}" height="${ph}">${inner}</svg>`); await i.decode(); const c = new OffscreenCanvas(pw, ph); c.getContext('2d').drawImage(i, 0, 0); return c; };
        const bg = await img(scene, `${-ox} ${-oy} ${w / sc} ${h / sc}`, w, h);
        const cache = {}; const probe = document.body.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'svg'));
        for (const n of new Set(inst.map((q) => q.n))) { probe.innerHTML = `<g>${figs[n]}</g>`; const bb = probe.firstChild.getBBox(), x = bb.x - 6, y = bb.y - 6, bw = bb.width + 12, bh = bb.height + 12; cache[n] = { c: await img(figs[n], `${x} ${y} ${bw} ${bh}`, Math.ceil(bw * sc), Math.ceil(bh * sc)), x, y, bw, bh }; }
        probe.remove();
        const c = document.getElementById('c'); c.width = w; c.height = h; const x = c.getContext('2d');
        const mat = inst.map((q) => new DOMMatrix((q.t.match(/\w+\([^)]*\)/g) || []).map((t) => t.replace(/translate\(([^ ,]+)[ ,]+([^)]+)\)/, 'translate($1px,$2px)').replace(/rotate\(([^)]+)\)/, 'rotate($1deg)')).join(' ')));
        const bild = () => { x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(bg, 0, 0); const base = new DOMMatrix().scale(sc).translate(ox, oy); inst.forEach((q, i) => { const e = cache[q.n]; x.setTransform(base.multiply(mat[i])); x.globalAlpha = q.o; x.drawImage(e.c, e.x, e.y, e.bw, e.bh); }); x.globalAlpha = 1; };
        bild(); x.getImageData(0, 0, 1, 1);
        const N = 120, t0 = performance.now(); for (let i = 0; i < N; i++) { bild(); if (i % 10 === 9) x.getImageData(0, 0, 1, 1); }
        x.getImageData(0, 0, 1, 1); return { ms: (performance.now() - t0) / N, sprites: inst.length };
      }, { scene: SCENE, figs: FIG, inst, w, h });
      console.log(name, w, r.ms.toFixed(2) + ' ms', 'Sprites', r.sprites);
    }
  }
} finally { await b.close(); }
