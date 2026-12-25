// Turm-Probe (echte Tuerme), Gegner-Probe (Akt-III-Figuren), Mechanik-Kontaktbogen
import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, view, D, zielPol, put, welle, laderinge, ringe } from './compose.mjs';
import { BILDNAMEN, M, POS } from './figs.mjs';
import { shots } from './render.mjs';
import { pathData } from './weg.mjs';
import { HIN, stats } from './hin.mjs';
import { E, f } from './lib.mjs';
const WT = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7';
const { free, set } = stats();
const big = HIN.filter((h) => !['schale', 'gaben'].includes(h.typ)).flatMap((h) => h.kacheln);
const near = free.filter(([c, r]) => big.some(([a, b]) => Math.abs(a - c) <= 1 && Math.abs(b - r) <= 1));
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = near.filter((_, i) => i % 3 !== 2).map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0, branch: null }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(WT, u), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': 'text/javascript' }); r.end(e ? '' : b); }); }).listen(8212);
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto('http://localhost:8212/x.html');
const res = await pg.evaluate(async ({ towers }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
  const cv = document.createElement('canvas'); cv.width = 1580 * 2; cv.height = 680 * 2; const ctx = cv.getContext('2d'); ctx.scale(2, 2); ctx.translate(340, 10);
  towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true);
  return { png: cv.toDataURL('image/png'), figs: AKT3_SVG };
}, { towers });
await b.close(); srv.close();
fs.writeFileSync(D + 'shots/tuerme.png', Buffer.from(res.png.split(',')[1], 'base64'));
export const F = res.figs;
const NAMEN = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'];
for (const n of NAMEN) fs.writeFileSync(D + `shots/g-${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${F[n].w} ${F[n].h}" width="${F[n].w}" height="${F[n].h}">${F[n].svg}</svg>`);
const gegner = (n, x, y, silber) => { const g = F[n], k = .68, w = f(g.w * k), h = f(g.h * k), R = M.gegnerImStrahl.ring; return (silber ? E(x, y + 12, R.rx, R.ry, 'none', 0, { stroke: R.farbe, 'stroke-width': R.breite }) : '') + `<svg x="${f(x - w / 2)}" y="${f(y + 14 - h)}" width="${w}" height="${h}" viewBox="0 0 ${g.w} ${g.h}" overflow="visible">${g.svg}</svg>`; };
const imStrahl = (x, y, i) => { const [a, l] = zielPol(i), [ox, oy] = POS.spiegel, dx = x - ox, dy = y - oy, d = dx * Math.cos(a) + dy * Math.sin(a), q = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); return d > 10 && d < l + 20 && q < M.strahl.start + (M.strahl.ende - M.strahl.start) * d / l + 8; };
const cl = pathData().cl; const pts = []; let acc = 0, next = 440; for (let i = 1; i < cl.length; i++) { acc += Math.hypot(cl[i][0] - cl[i - 1][0], cl[i][1] - cl[i - 1][1]); if (acc > next) { if (cl[i][0] > 20) pts.push(cl[i]); next += 66; } }
const names = ['hoplit', 'zentaur', 'hoplit', 'golem', 'amazone', 'hoplit', 'minotaur', 'talos'];
const units = (aktiv) => pts.map((p, i) => [p, i]).sort((a, c) => a[0][1] - c[0][1]).map(([[x, y], i]) => gegner(names[i % 8], x, y, aktiv !== null && imStrahl(x, y, aktiv))).join('');
console.log({ frei: free.length, tuerme: towers.length, imStrahl: [0, 1, 2, 3, 4].map((i) => { const c = []; for (let k = 0; k < cl.length; k += 8) if (cl[k][0] > 50 && imStrahl(cl[k][0], cl[k][1], i)) c.push(k); return c.length; }) });
const img = `<image href="data:image/png;base64,${res.png.split(',')[1]}" x="-340" y="-10" width="1580" height="680"/>`;
const clip = [-10, -10, 920, 680];
await shots([
  { svg: compose({ aktiv: 1, under: img, grid: true }), out: D + 'turm-probe.png', clip, scale: 1.5 },
  { svg: compose({ aktiv: 1, units: units(1) + img }), out: D + 'gegner-probe.png', clip, scale: 1.5 },
  { svg: compose({ aktiv: 3, units: units(3) + img }), out: D + 'shots/alles-844.png', ...view(844, 390) },
]);
const cell = (svg, label, i) => `<g transform="translate(${(i % 3) * 620} ${Math.floor(i / 3) * 470})">${svg.replace(/viewBox="-340 -10 1580 680" width="1580" height="680"/, 'x="0" y="0" width="616" height="436" viewBox="-10 -10 920 650"').replace(' xmlns="http://www.w3.org/2000/svg"', '')}<text x="12" y="458" fill="#fff" font-family="sans-serif" font-size="20">${label}</text></g>`;
const [a1, l1] = zielPol(1), [a2, l2] = zielPol(2);
const cells = [
  [compose({ aktiv: 1, units: units(1), over: ringe(1) }), '1 bereit: Strahl steht, andere Zuschauer antippbar'],
  [compose({ aktiv: 1, wach: -1, sweep: [(a1 + a2) / 2, (l1 + l2) / 2], units: units(null) }), '2 schwenkt (1,2 s): schmaler Strahl, keine Wirkung'],
  [compose({ aktiv: 2, wave: [3, 1], units: units(2) + laderinge(.1) }), '3 Ankunft: Welle über die Ränge, Stern flammt'],
  [compose({ aktiv: 2, vision: 1, units: units(2) + laderinge(.35) }), '4 wirkt: Bild im Mondspiegel, lädt'],
  [compose({ aktiv: 2, vision: .35, units: units(2) + laderinge(.8) }), '5 Nachklang: Bild verblasst, lädt weiter'],
  ...[0, 3, 4].map((i, k) => [compose({ aktiv: i, vision: 1, units: units(i) }), `${k + 6} Zuschauer ${i + 1}: ${BILDNAMEN[i]}`]),
  [compose({ aktiv: 4, units: units(4), over: ringe(4) }), '9 wieder bereit'],
];
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="1860" height="1410" viewBox="0 0 1860 1410"><path d="M0 0H1860V1410H0Z" fill="#0d1626"/>${cells.map((c, i) => cell(c[0], c[1], i)).join('')}</svg>`;
const g = await chromium.launch(); const p = await g.newPage({ viewport: { width: 1860, height: 1410 } });
await p.setContent(`<body style="margin:0">${sheet}</body>`); await p.screenshot({ path: D + 'mechanik.png' }); await g.close();
