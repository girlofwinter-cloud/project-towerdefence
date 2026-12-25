// Turm-Probe (echte Tuerme), Gegner-Probe, Mechanik-Bogen, Vorschauen
import fs from 'fs'; import http from 'http'; import path from 'path';
import { shots, compose, view, put } from './render.mjs';
import { ROUTES, GROUPS, pathTiles, POS, T } from './gen.mjs';
const REPO = '/Users/yuki/project-towerdefence/', D = new URL('../', import.meta.url).pathname;
const { chromium } = await import(REPO + 'node_modules/playwright/index.mjs');
const block = new Set(GROUPS.flatMap((g) => g[1].map(String)));
const free = []; for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) if (!pathTiles.has(c + ',' + r) && !block.has(c + ',' + r)) free.push([c, r]);
const near = free.filter(([c, r]) => [...block].some((k) => { const [a, b] = k.split(',').map(Number); return Math.abs(a - c) <= 1 && Math.abs(b - r) <= 1; }));
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = near.map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0, branch: null }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch(); let res;
try {
  const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
  await pg.goto(`http://localhost:${srv.address().port}/x.html`);
  res = await pg.evaluate(async ({ towers }) => {
    const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
    const cv = document.createElement('canvas'); const K = 2; cv.width = 1580 * K; cv.height = 680 * K; const ctx = cv.getContext('2d'); ctx.scale(K, K); ctx.translate(340, 10);
    towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true);
    return { png: cv.toDataURL('image/png'), figs: AKT3_SVG };
  }, { towers });
} finally { await b.close(); srv.close(); }
fs.writeFileSync(D + 'tmp/tuerme.png', Buffer.from(res.png.split(',')[1], 'base64'));
const F = res.figs;
console.log(Object.keys(F).join(' '));
const at = (n, x, y) => { const f = F[n]; if (!f) return ''; const k = .68, w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg>`; };
const kinds = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos', 'zyklop', 'harpy', 'satyr', 'shade'].filter((n) => F[n]);
// auf jedem Wegstueck ein Gegner
const E = [], seen = new Set(); let n = 0;
for (const wp of Object.values(ROUTES)) for (let i = 1; i < wp.length; i++) {
  const key = wp[i - 1] + '>' + wp[i]; if (seen.has(key)) continue; seen.add(key);
  const [a, c] = [T(...wp[i - 1]), T(...wp[i])]; const l = Math.hypot(c[0] - a[0], c[1] - a[1]);
  for (let d = Math.min(50, l / 2); d < l; d += 105) { const x = a[0] + (c[0] - a[0]) * d / l, y = a[1] + (c[1] - a[1]) * d / l; if (x > 50 && x < 850 && y > 110) E.push([kinds[n++ % kinds.length], x, y]); }
}
E.push(['hoplit', 70, 150], ['hoplit', 470, 116], ['hoplit', 828, 150]);
const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => at(...e)).join('');
const img = `<image href="data:image/png;base64,${res.png.split(',')[1]}" x="-340" y="-10" width="1580" height="680"/>`;
const clip = [-90, 0, 1080, 660];
const Z = (o) => compose(o);
await shots([
  { svg: Z({ over: img, grid: true }), out: D + 'turm-probe.png', clip, scale: 1.4 },
  { svg: Z({ over: gegner }), out: D + 'gegner-probe.png', clip, scale: 1.4 },
  { svg: Z(), out: D + 'vorschau-1280.png', ...view(1280, 800) },
  { svg: Z({ over: gegner + img }), out: D + 'vorschau-844.png', ...view(844, 390) },
  { svg: Z(), out: D + 'tmp/v2560.png', ...view(2560, 1440) },
  { svg: Z({ over: gegner }), out: D + 'tmp/zoom-oben.png', clip: [330, 0, 340, 230], scale: 3 },
  { svg: Z({ over: gegner }), out: D + 'tmp/zoom-links.png', clip: [-80, 0, 340, 440], scale: 2.4 },
  { svg: Z({ proph: ['links', 'oben', 'rechts'], zu: { rechts: 1 } }), out: D + 'tmp/proph.png', clip: [-90, 0, 1080, 660] },
]);
// Mechanik-Bogen
const states = [
  ['1 bereit: alle Maeuler offen, Siegel leuchten', {}],
  ['2 Prophezeiung: Gegnerbilder im Rauch, Faeden zu den offenen Toren', { proph: ['links', 'rechts'] }],
  ['3 Antippen: Kette zieht, Maul schliesst', { zu: { oben: .5 }, seal: { oben: 'wirkt', links: 'leer', rechts: 'leer' } }],
  ['4 wirkt: Maul zu, Augen aus, Weg still (hier links)', { zu: { links: 1 }, seal: { links: 'wirkt', oben: 'leer', rechts: 'leer' } }],
  ['5 Nachklang: Maul oeffnet, Staub', { zu: { oben: .25 }, seal: { oben: 'leer', links: 'leer', rechts: 'leer' }, over: put('staub', 440, 128) + put('staub', 504, 130) + put('staub', 470, 160) }],
  ['6 laedt: Siegel fuellen sich bis zur naechsten Welle', { seal: { oben: 'laedt', links: 'laedt', rechts: 'laedt' } }],
];
const cells = states.map(([t, o], i) => { const inner = compose(o).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); const x = (i % 2) * 1090, y = Math.floor(i / 2) * 560; return `<svg x="${x}" y="${y + 30}" width="1080" height="520" viewBox="-90 0 1080 520">${inner}</svg><text x="${x + 10}" y="${y + 22}" font-family="sans-serif" font-size="22" font-weight="bold" fill="#fff">${t}</text>`; }).join('');
const b2 = await chromium.launch();
try { const p = await b2.newPage({ viewport: { width: 1320, height: 1020 } }); await p.setContent(`<body style="margin:0;background:#1d1018"><svg xmlns="http://www.w3.org/2000/svg" width="1320" height="1020" viewBox="0 0 2170 1680">${cells}</svg></body>`); await p.screenshot({ path: D + 'mechanik.png' }); } finally { await b2.close(); }
