// Turm-Probe (echte Tuerme), Gegner-Probe (Akt-III-Figuren), Mechanik-Kontaktbogen
import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, shots, view, chromium, beam, bild, statues, zielPol, put } from './render.mjs';
import { pathTiles, stats, ROUTE, BLOCKS, BILDER, MOTION, POS, T } from './gen.mjs';
import { wrap, E, f } from './lib.mjs';
const D = new URL('../', import.meta.url).pathname, WT = '/private/tmp/claude-501/s/470520097575/scratchpad/wt';
const { set } = stats();
const free = []; for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) if (!pathTiles.has(c + ',' + r) && !set.has(c + ',' + r)) free.push([c, r]);
// Tuerme auf jeder freien Kachel neben einem grossen Bau
const big = BLOCKS.filter((b) => b.name !== 'Oelbecken').flatMap((b) => b.tiles);
const near = free.filter(([c, r]) => big.some(([a, b]) => Math.abs(a - c) <= 1 && Math.abs(b - r) <= 1));
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = near.filter((_, i) => i % 4 !== 3).map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0, branch: null }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(WT, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/x.html`);
const res = await pg.evaluate(async ({ towers }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
  const cv = document.createElement('canvas'); cv.width = 1580 * 2; cv.height = 680 * 2; const ctx = cv.getContext('2d'); ctx.scale(2, 2); ctx.translate(340, 10);
  towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true);
  return { png: cv.toDataURL('image/png'), figs: AKT3_SVG };
}, { towers });
await b.close(); srv.close();
fs.writeFileSync(D + 'vorschau/tuerme.png', Buffer.from(res.png.split(',')[1], 'base64'));
const F = res.figs;
export const gegnerSvg = (n, x, y, silber = false) => {
  const g = F[n], k = .68, w = f(g.w * k), h = f(g.h * k);
  const body = (op = 1, filt = '') => `<svg x="${f(x - w / 2)}" y="${f(y + 14 - h)}" width="${w}" height="${h}" viewBox="0 0 ${g.w} ${g.h}" overflow="visible" opacity="${op}"${filt}>${g.svg}</svg>`;
  const R = MOTION.gegnerImStrahl.ring;
  return silber ? E(x, y + 12, R.rx, R.ry, 'none', 0, { stroke: R.farbe, 'stroke-width': R.breite }) + body() + body(MOTION.gegnerImStrahl.silber, ' style="filter:brightness(0) invert(0.95) sepia(0.2) hue-rotate(180deg)"') : body();
};
for (const n of ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos']) fs.writeFileSync(D + `vorschau/g-${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${F[n].w} ${F[n].h}" width="${F[n].w}" height="${F[n].h}">${F[n].svg}</svg>`);
// Gegner gleichmaessig auf allen Wegstuecken
export const imStrahl = (x, y, i) => { const [a, l] = zielPol(i), [ox, oy] = POS.spiegel, dx = x - ox, dy = y - oy, d = dx * Math.cos(a) + dy * Math.sin(a), q = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); return d > 10 && d < l + 20 && q < MOTION.strahl.halbBreiteStart + (MOTION.strahl.halbBreiteEnde - MOTION.strahl.halbBreiteStart) * d / l + 6; };
const pts = []; let acc = 30; for (let i = 1; i < ROUTE.length; i++) { const [ax, ay] = ROUTE[i - 1], [bx, by] = ROUTE[i], l = Math.hypot(bx - ax, by - ay); while (acc < l) { const x = ax + (bx - ax) * acc / l, y = ay + (by - ay) * acc / l; if (x > 20) pts.push([x, y]); acc += 72; } acc -= l; }
const names = ['hoplit', 'zentaur', 'hoplit', 'golem', 'amazone', 'hoplit', 'minotaur', 'talos'];
export const units = (aktiv) => pts.map((p, i) => [p, i]).sort((a, c) => a[0][1] - c[0][1]).map(([[x, y], i]) => gegnerSvg(names[i % 8], x, y, aktiv !== null && imStrahl(x, y, aktiv))).join('');
const img = `<image href="data:image/png;base64,${res.png.split(',')[1]}" x="-340" y="-10" width="1580" height="680"/>`;
console.log({ frei: free.length, tuermeInProbe: towers.length });
const clip = [-10, -10, 920, 680];
await shots([
  { svg: compose({ aktiv: 1, under: img, grid: true }), out: D + 'turm-probe.png', clip, scale: 1.5 },
  { svg: compose({ aktiv: 1, units: units(1) }), out: D + 'gegner-probe.png', clip, scale: 1.5 },
  { svg: compose({ aktiv: 3, schatten: .7, units: units(3) + img }), out: D + 'vorschau/alles-844.png', ...view(844, 390) },
]);
// Mechanik-Kontaktbogen
const cell = (svg, label, i) => `<g transform="translate(${(i % 3) * 620} ${Math.floor(i / 3) * 470})">${svg.replace(/viewBox="-340 -10 1580 680" width="1580" height="680"/, 'x="0" y="0" width="616" height="436" viewBox="-10 -10 920 650"').replace(' xmlns="http://www.w3.org/2000/svg"', '')}<text x="12" y="458" fill="#fff" font-family="sans-serif" font-size="20">${label}</text></g>`;
const [a1] = zielPol(1), [a2, l2] = zielPol(2), [, l1] = zielPol(1);
const mid = [(a1 + a2) / 2, (l1 + l2) / 2];
const ring = (x, y) => E(x, y - 10, 46, 15, 'none', 0, { stroke: '#ffe6a6', 'stroke-width': 3, 'stroke-dasharray': '9 7' });
const andere = (i) => POS.zuschauer.map(([x, y], j) => j === i ? '' : ring(x, y)).join('');
const lade = (p) => { const [x, y] = POS.spiegel; const a = -1.5708 + p * 6.283; return E(x, y, 39, 39, 'none', 0, { stroke: '#2c2f6e', 'stroke-width': 6 }) + `<path d="M${x} ${y - 39}A39 39 0 ${p > .5 ? 1 : 0} 1 ${f(x + Math.cos(a) * 39)} ${f(y + Math.sin(a) * 39)}" fill="none" stroke="#ffe6a6" stroke-width="5" stroke-linecap="round"/>`; };
const cells = [
  [compose({ aktiv: 1, units: units(1) + andere(1) }), '1 bereit: Strahl steht, andere Zuschauer antippbar'],
  [compose({ aktiv: 1, wach: -1, sweep: mid, units: units(null) }), '2 schwenkt (1,2 s): schmaler Strahl, keine Wirkung'],
  [compose({ aktiv: 2, units: units(2) + lade(.3), schatten: .55 }), '3 wirkt: Ziel wach, Silber, Schattenbild, lädt'],
  [compose({ aktiv: 2, units: units(2) + lade(.8), schatten: .25 }), '4 Nachklang: Bild verblasst, lädt weiter'],
  ...[0, 3, 4].map((i, k) => [compose({ aktiv: i, schatten: .65, units: units(i) }), `${k + 5} Zuschauer ${i + 1}: ${BILDER[i][0]}`]),
];
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="1860" height="1410" viewBox="0 0 1860 1410"><rect width="1860" height="1410" fill="#0d0d22"/>${cells.map((c, i) => cell(c[0], c[1], i)).join('')}</svg>`;
const g = await chromium.launch(); const p = await g.newPage({ viewport: { width: 1860, height: 1410 } });
await p.setContent(`<body style="margin:0">${sheet}</body>`); await p.screenshot({ path: D + 'mechanik.png' }); await g.close();
