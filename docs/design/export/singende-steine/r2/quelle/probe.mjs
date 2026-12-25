import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, D, P, view, START, at } from './compose.mjs';
import { shots, chromium } from './render.mjs';
import { BLOCK, PATHSET, stats } from './plan.mjs';
import { ROUTE } from './weg.mjs';
import { SIEBEN } from './stones.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
const around = new Map();
for (const k of BLOCK) { const [c, r] = k.split(',').map(Number); for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const a = c + dc, b = r + dr, key = a + ',' + b; if (a < 0 || a > 19 || b < 0 || b > 13 || PATHSET.has(key) || BLOCK.has(key)) continue; around.set(key, [a, b]); } }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].filter(([c, r]) => (c * 3 + r) % 7 !== 0).map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0, branch: null }));
fs.writeFileSync(D + 'quelle/tuerme.json', JSON.stringify(towers.map((t) => [t.x, t.y])));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch();
try {
  const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
  await pg.goto(`http://localhost:${srv.address().port}/x.html`);
  const res = await pg.evaluate(async (towers) => { const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
    const cv = document.createElement('canvas'); cv.width = 3160; cv.height = 1360; const ctx = cv.getContext('2d'); ctx.scale(2, 2); ctx.translate(340, 10);
    towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true); const png = cv.toDataURL('image/png'); ctx.clearRect(-340, -10, 1580, 680); for (const [x, y, type] of [[110, 190, 'arrow'], [270, 190, 'frost'], [430, 110, 'cannon'], [150, 350, 'sniper'], [230, 350, 'lightning']]) m.drawTowerFigure(ctx, { type, level: 2, x, y, angle: 0, branch: null }, 0, 0, true); return { png, png6: cv.toDataURL('image/png'), figs: AKT3_SVG }; }, towers);
  await pg.close();
  fs.writeFileSync(D + 'quelle/tuerme-ebene.png', Buffer.from(res.png.split(',')[1], 'base64'));
  const F = res.figs, names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'];
  fs.writeFileSync(D + 'quelle/gegner.json', JSON.stringify(Object.fromEntries(names.map((n) => [n, F[n]]))));
  const gsvg = (n, x, y) => { const g = F[n], k = .68, w = g.w * k, h = g.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${g.w} ${g.h}" overflow="visible">${g.svg}</svg>`; };
  const E = []; let d = 0, i = 0;
  for (let k = 1; k < ROUTE.length; k++) { d += Math.hypot(ROUTE[k][0] - ROUTE[k - 1][0], ROUTE[k][1] - ROUTE[k - 1][1]); if (d >= 72) { d = 0; const [x, y] = ROUTE[k]; if (x > -30 && y > 20) E.push([names[i++ % 6], x, y]); } }
  const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => gsvg(...e)).join('');
  const timg = `<image href="${res.png}" x="-340" y="-10" width="1580" height="680"/>`;
  let marks = ''; for (const k of BLOCK) { const [c, r] = k.split(',').map(Number); marks += `<rect x="${52 + c * 40}" y="${52 + r * 40}" width="36" height="36" fill="#ff2a6a" fill-opacity=".1" stroke="#ff2a6a" stroke-width="1.4"/>`; }
  let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
  marks += `<path d="${grid}" stroke="#000" stroke-opacity=".3" fill="none"/>`;
  const S = (a, b2, c2, d2, e, f2, g) => [a, b2, c2, d2, e, f2, g];
  const turmSchein = [[110, 190], [270, 190], [430, 110], [150, 350], [230, 350]].map(([x, y]) => at('turm-schein', x, y + 13)).join('');
  const tl = (cl, t) => ({ ...t, clip: cl });
  const zust = [['1 Welle n: drei Steine singen (1 bis 3), Stein 4 glimmt als nächster', {}], ['2 Antippen: Stein 1 festgehalten (Goldring, Schloss)', { states: S('fest', 'singt', 'singt', 'next', 'still', 'still', 'still') }], ['3 Wellenende: das Lied wandert, die Rillen leuchten nacheinander', { states: S('fest', 'still', 'singt', 'singt', 'next', 'still', 'still'), lied: [1, 3], welle: 2 }], ['4 Welle n+1: 1 bleibt fest, 3 und 4 singen', { states: S('fest', 'still', 'singt', 'singt', 'next', 'still', 'still') }], ['5 Das Klopfen: Ring vom Mutterstein, Staub an den Füßen, ein Finger hebt sich', { states: S('still', 'still', 'still', 'still', 'singt', 'singt', 'singt'), klopf: true }], ['6 Türme im Kreis: goldener Schein am Fuß', { extra: turmSchein, towers: `<image href="${res.png6}" x="-340" y="-10" width="1580" height="680"/>` }]];
  const panels = zust.map(([t, o], i2) => { const x = (i2 % 2) * 1010, y = Math.floor(i2 / 2) * 700; const svg = compose(o).replace(/<svg [^>]*>/, `<svg x="${x}" y="${y + 40}" width="1000" height="650" viewBox="-40 -10 1000 650" overflow="hidden">`); return `<text x="${x + 12}" y="${y + 29}" font-family="sans-serif" font-size="24" font-weight="700" fill="#fff6a1">${t}</text>${svg}`; }).join('');
  const sheet = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2010 2100" width="2010" height="2100"><rect width="2010" height="2100" fill="#2c3626"/>${panels}</svg>`;
  await shots([
    { svg: compose({ towers: timg, extra: marks }), out: D + 'turm-probe.png', clip: [-10, -10, 920, 680], scale: 1.5 },
    { svg: compose({ enemies: gegner }), out: D + 'gegner-probe.png', clip: [-10, -10, 920, 680], scale: 1.5 },
    { svg: compose(), out: D + 'vorschau-1280.png', ...view(1280, 800) },
    { svg: compose(), out: D + 'vorschau-844.png', ...view(844, 390) },
    { svg: compose(), out: D + 'vorschau-1920.png', ...view(1920, 1080) },
    { svg: compose(), out: D + 'vorschau-2560.png', ...view(2560, 1440) },
    { svg: compose({ enemies: gegner }), out: D + 'shots/g844.png', ...view(844, 390) },
    { svg: sheet, out: D + 'mechanik.png', clip: [0, 0, 2010, 2100] },
  ], b);
  console.log('Türme', towers.length, 'Gegner', E.length, JSON.stringify(stats()));
  // Vergleiche
  const W3 = REPO + 'docs/design/export/';
  const src = (f) => 'data:image/' + (f.endsWith('jpg') ? 'jpeg' : 'png') + ';base64,' + fs.readFileSync(f).toString('base64');
  let p = await b.newPage({ viewport: { width: 2344, height: 824 } });
  await p.setContent(`<body style="margin:12px;background:#f4ead8;font:700 16px system-ui;display:flex;gap:12px"><img src="${src(W3 + 'alte-welt/orte-ansicht/runenhain.jpg')}" width="1028" style="align-self:center"><img src="${src(D + 'vorschau-1280.png')}" width="1280" height="800"></body>`);
  await p.screenshot({ path: D + 'vergleich-ort.png' }); await p.close();
  const imgs = [['Karawanenrast', W3 + 'karawanenrast/figures/../../windkreis/r3/vorschau-1280.png'], ['Die singenden Steine (R2)', D + 'vorschau-1280.png'], ['Der Windkreis', W3 + 'windkreis/r3/vorschau-1280.png'], ['Orogas klopft', W3 + 'orogas-klopft/r3/vorschau-1280.png']];
  const kara = '/private/tmp/claude-501/s/470520097575/scratchpad/designs/windkreis-r3/v-karawanenrast.png';
  imgs[0][1] = kara;
  const row = (w) => `<div style="display:flex;gap:12px;margin-bottom:12px">${imgs.map(([t, f]) => `<figure style="margin:0"><img src="${src(f)}" width="${w}" style="display:block"><figcaption>${t}</figcaption></figure>`).join('')}</div>`;
  p = await b.newPage({ viewport: { width: 2620, height: 500 } });
  await p.setContent(`<body style="margin:12px;background:#f4ead8;font:700 16px system-ui">${row(640)}${row(320)}</body>`); await p.screenshot({ path: D + 'vergleich.png', fullPage: true }); await p.close();
} finally { await b.close(); srv.close(); }
