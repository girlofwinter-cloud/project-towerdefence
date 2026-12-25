// Turm-Sprites aus dem Spiel (normal + Echo), Turm-Probe, Gegner-Probe, Mechanik-Kontaktbogen, Vorschauen, Zeichenzeit
import fs from 'fs'; import http from 'http'; import path from 'path';
import { wrap } from './lib.mjs';
import { szene } from './scene.mjs';
import { figs, POS, M, D } from './figs.mjs';
import { shots, view } from './render.mjs';
import { HIN, stats } from './hin.mjs';
import { CL } from './weg.mjs';
import { leben } from './volk/gemein.mjs';
import { A, FIG } from './dorf.mjs';
const WT = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(WT, u), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': 'text/javascript' }); r.end(e ? '' : b); }); }).listen(8213);
const SC = szene();
let res, zeit;
const b = await chromium.launch();
try {
  const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message)); await pg.goto('http://localhost:8213/x.html');
  res = await pg.evaluate(async (T) => {
    const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
    const K = 4, W = 80, H = 112, out = {};
    const mk = () => { const c = document.createElement('canvas'); c.width = W * K; c.height = H * K; const x = c.getContext('2d'); x.scale(K, K); return [c, x]; };
    for (const type of ['arrow', 'cannon', 'frost', 'sniper', 'lightning']) {
      const [c, x] = mk(); m.drawTowerFigure(x, { type, level: 2, x: 40, y: 84, angle: 0, branch: null }, 0, 0, true); out[type] = c.toDataURL();
      const [g, gx] = mk(); gx.drawImage(c, 0, 0, W, H); gx.globalCompositeOperation = 'source-atop'; gx.globalAlpha = T.tonAnteil; gx.fillStyle = T.ton; gx.fillRect(0, 0, W, H); gx.globalAlpha = 1; gx.globalCompositeOperation = 'destination-out'; gx.fillStyle = '#000'; for (let y = 0; y < H; y += T.streifenAbstand) gx.fillRect(0, y, W, T.streifenLuecke);
      const [s, sx] = mk(); sx.drawImage(c, 0, 0, W, H); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = T.saum; sx.fillRect(0, 0, W, H);
      const [e, ex] = mk(); for (const [dx, dy] of [[-1.3, 0], [1.3, 0], [0, -1.3], [0, 1.3]]) ex.drawImage(s, dx, dy, W, H); ex.globalCompositeOperation = 'destination-out'; ex.drawImage(c, 0, 0, W, H); ex.globalCompositeOperation = 'source-over'; ex.drawImage(g, 0, 0, W, H); out['echo-' + type] = e.toDataURL();
    }
    return { out, figs: AKT3_SVG };
  }, M.mechanik.echoTurm);
  const dyn = POS.stern.map(([x, y]) => `<g transform="translate(${x} ${y})">${figs.stern}</g>`).join('') + POS.glanz.map(([x, y]) => `<g transform="translate(${x} ${y})">${figs.glanz}</g>`).join('') + POS.pollen.map(([x, y]) => `<g transform="translate(${x} ${y})">${figs.pollen}</g>`).join('') + `<g transform="translate(450 305) scale(3)">${figs['welle-ring']}</g>`;
  zeit = [];
  for (const [w, h] of [[1280, 800], [844, 390]]) zeit.push(await pg.evaluate(async ({ w, h, scene, dyn }) => {
    const sf = await import('/src/svg-figure.js'); const sc = h / 660, ox = w / sc / 2 - 450; let t0 = performance.now();
    const S = sf.parseFigure(scene).all, parse = performance.now() - t0, L = sf.parseFigure(dyn).all;
    const bg = new OffscreenCanvas(w, h), bx = bg.getContext('2d'); bx.setTransform(sc, 0, 0, sc, ox * sc, 0); t0 = performance.now(); sf.drawElements(bx, S); bx.getImageData(0, 0, 1, 1); const erst = performance.now() - t0;
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    const bild = () => { x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(bg, 0, 0); x.setTransform(sc, 0, 0, sc, ox * sc, 0); sf.drawElements(x, L); };
    bild(); x.getImageData(0, 0, 1, 1); t0 = performance.now(); for (let i = 0; i < 90; i++) { bild(); if (i % 10 === 9) x.getImageData(0, 0, 1, 1); } x.getImageData(0, 0, 1, 1);
    return { w, parse: +parse.toFixed(1), erst: +erst.toFixed(1), bild: +((performance.now() - t0) / 90).toFixed(2), szene: S.length, bewegt: L.length };
  }, { w, h, scene: wrap(SC), dyn }));
} finally { await b.close(); srv.close(); }
console.log(JSON.stringify(zeit));
fs.mkdirSync(D + 'sprites', { recursive: true });
for (const [n, u] of Object.entries(res.out)) fs.writeFileSync(D + `sprites/${n}.png`, Buffer.from(u.split(',')[1], 'base64'));
fs.writeFileSync(D + 'sprites/gegner.json', JSON.stringify(res.figs));
const TYPES = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const T = (c, r) => [70 + 40 * c, 70 + 40 * r];
const tower = (n, c, r, op = 1) => { const [x, y] = T(c, r); return `<image href="${res.out[n]}" x="${x - 40}" y="${y - 84}" width="80" height="112" opacity="${op}"/>`; };
const put = (n, x, y, tf = '', op = 1) => `<g transform="translate(${x} ${y})${tf}"${op < 1 ? ` opacity="${op}"` : ''}>${figs[n]}</g>`;
const still = () => POS.tuch.concat(POS.tuchRechts).map(([n, x, y]) => put(n, x, y)).join('') + POS.taube.map(([n, x, y]) => put(n, x, y) + put(n, 900 - x, y, ' scale(-1 1)', M.echoTaube.deckkraft)).join('') + POS.glanz.map(([x, y], i) => put('glanz', x, y, ` scale(${[1, .7, .85][i % 3]})`)).join('') + POS.pollen.map(([x, y]) => put('pollen', x, y)).join('') + put('klangglimmen', ...POS.klangstein);
const base = SC + still() + leben(A, 2.2, false, FIG, true) + leben(A, 2.2, true, FIG, true);
const { free, set } = stats();
const big = [...set].map((k) => k.split(',').map(Number));
const near = free.filter(([c, r]) => big.some(([a, b2]) => Math.abs(a - c) <= 1 && Math.abs(b2 - r) <= 1));
const probe = [...near].filter((_, i) => i % 4 !== 3).sort((a, b2) => a[1] - b2[1]).map(([c, r]) => tower(TYPES[(Math.min(c, 19 - c) * 2 + r) % 5], c, r)).join('');
const F = res.figs;
const enemy = (n, x, y, flip) => { const g = F[n], k = .62, w = g.w * k, h = g.h * k; return `<g${flip ? ` transform="translate(${2 * x} 0) scale(-1 1)"` : ''}><svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${g.w} ${g.h}" overflow="visible">${g.svg}</svg></g>`; };
const spots = [[9, 0], [9, 2], [6, 2], [3, 3], [3, 5], [5, 6], [7, 7], [7, 9], [4, 9], [2, 10], [3, 12], [6, 12], [8, 12]];
const names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos', 'zyklop', 'medusa', 'satyr', 'harpy', 'hydra', 'cerberus', 'heilpriesterin'];
const enemies = spots.flatMap(([c, r], i) => [[T(c, r), names[i], false], [T(19 - c, r), names[(i + 5) % names.length], true]]).sort((a, b2) => a[0][1] - b2[0][1]).map(([p, n, fl]) => enemy(n, p[0], p[1], fl)).join('');
const grid = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1"/>`; })();
const echoPaar = (c, r, t, op = .8) => tower(t, c, r) + put('echo-sockel', T(19 - c, r)[0], T(19 - c, r)[1] + 12) + tower('echo-' + t, 19 - c, r, op);
const beispiel = [[6, 4, 'arrow'], [8, 7, 'cannon'], [1, 10, 'frost'], [4, 1, 'sniper'], [8, 10, 'lightning']].map(([c, r, t]) => echoPaar(c, r, t)).join('');
const clip = [-10, -10, 920, 680];
await shots([
  { svg: wrap(base + grid + probe), out: D + 'turm-probe.png', clip, scale: 1.5 },
  { svg: wrap(base + probe + enemies), out: D + 'gegner-probe.png', clip, scale: 1.5 },
  { svg: wrap(base), out: D + 'vorschau-1280.png', ...view(1280, 800) },
  { svg: wrap(base), out: D + 'vorschau-1920.png', ...view(1920, 1080) },
  { svg: wrap(base), out: D + 'vorschau-2560.png', ...view(2560, 1440) },
  { svg: wrap(base + enemies + beispiel), out: D + 'vorschau-844.png', ...view(844, 390) },
]);
// Mechanik-Kontaktbogen: Turm links (4,7)... Echo rechts
const [tx, ty] = T(6, 4), ex = 900 - tx, [sx, sy] = POS.klangstein;
const waves = (x0, y0, x1, y1, u, n = 3) => Array.from({ length: n }, (_, i) => { const t = u - i * .16; if (t < 0 || t > 1) return ''; const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI; return put('ruf-ring', x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, ` rotate(${a.toFixed(1)}) scale(${(.7 + .5 * t - i * .1).toFixed(2)})`); }).join('');
const line = (x0, y0, x1, y1) => `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="#1f6f9a" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" fill="none" opacity=".8"/>`;
const echo = (op) => put('echo-sockel', ex, ty + 12) + tower('echo-arrow', 13, 4, op);
const real = tower('arrow', 6, 4);
const enL = enemy('hoplit', ...T(4, 2), false) + enemy('hoplit', ...T(7, 2), false), enR = enemy('golem', ...T(13, 2), true);
const ring = (s, op = 1) => put('welle-ring', sx, sy, ` scale(${s})`, op);
const siegel = (n) => POS.siegel.slice().reverse().slice(0, n).map(([x, y]) => put('siegel-glimmen', x, y)).join('');
const states = [
  ['1 Bereit: Klangstein glimmt, alle 8 s ein leiser Ring', put('klangglimmen', sx, sy) + ring(1.6, .5)],
  ['2 Gebaut: Echo erscheint gegenueber', real + echo(.45) + put('welle-ring', ex, ty + 8, ' scale(.7)')],
  ['3 Schuss: Schall laeuft zum Stein', enL + enR + real + echo(.75) + put('schuss', tx + 24, ty - 30, ' rotate(-50)') + waves(tx + 6, ty - 16, sx, sy, .8)],
  ['4 GROSSER MOMENT: Ringe nach beiden Seiten, Siegel leuchten', enL + enR + real + echo(.85) + put('klangglimmen', sx, sy, ' scale(1.7)') + ring(1.5) + ring(3.3, .85) + ring(5.4, .5) + siegel(5)],
  ['5 Welle kommt drueben an', enL + enR + real + echo(.86) + waves(sx, sy, ex, ty - 16, .85) + siegel(5)],
  ['6 Echo-Schuss und Nachklang', enL + enR + real + echo(.86) + put('echo-schuss', ex + 34, ty - 40, ' rotate(-40)') + put('welle-ring', ex, ty - 12, ' scale(.55)') + ring(6.5, .3)],
  ['7 Reduzierte Bewegung: alles steht', enL + enR + real + echo(.8) + line(tx, ty - 16, sx, sy) + line(sx, sy, ex, ty - 16)],
  ['8 Turm verkauft: Echo verweht', enR + tower('echo-arrow', 13, 4, .25) + put('welle-ring', ex, ty + 8, ' scale(1.1)', .5)],
];
const g = await chromium.launch();
try {
  const p = await g.newPage({ viewport: { width: 1520, height: 1500 } });
  const cell = ([t, o]) => `<div style="position:relative">${wrap(base + o).replace(/viewBox="[^"]*" width="\d+" height="\d+"/, 'viewBox="110 40 680 420" width="756" height="367"')}<div style="position:absolute;left:8px;bottom:6px;background:#2b1a10;color:#fff8e8;font:700 15px sans-serif;padding:3px 9px;border-radius:6px">${t}</div></div>`;
  await p.setContent(`<body style="margin:0;display:grid;grid-template-columns:756px 756px;gap:8px;background:#2b1a10">${states.map(cell).join('')}</body>`);
  await p.screenshot({ path: D + 'mechanik.png', fullPage: true });
} finally { await g.close(); }
console.log('near', near.length);
