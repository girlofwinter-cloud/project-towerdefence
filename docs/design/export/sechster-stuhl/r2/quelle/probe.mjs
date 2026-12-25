import fs from 'fs'; import http from 'http'; import path from 'path';
import { shots, chromium, D, inner, wrap } from './snap.mjs';
import { compose, seat } from './compose.mjs';
import { pruefe, pathTiles, SEATS } from './geo.mjs';
import { centerline } from './weg.mjs';
import { F } from './fig.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
const info = pruefe(); if (info.bad.length) throw new Error(info.bad);
const PT = new Set(pathTiles());
const TYP = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const around = new Map();
for (const k of info.hin) { const [c, r] = k.split(',').map(Number); for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const cc = c + dc, rr = r + dr, q = cc + ',' + rr; if (cc < 0 || cc > 19 || rr < 0 || rr > 13 || PT.has(q) || info.hin.has(q)) continue; around.set(q, [cc, rr]); } }
const tw = (c, r, type, level = 1) => ({ type, level, x: 70 + c * 40, y: 70 + r * 40, angle: 0 });
const probeT = [...around.values()].map(([c, r], i) => { const s = SEATS.find((e) => e[1] === c && e[2] === r); return tw(c, r, s ? TYP[['anemor', 'pyrrheus', 'chionea', 'selandra', 'brontar'].indexOf(s[0])] || 'arrow' : TYP[(i * 7 + r) % 5], 1 + ((i + c) % 3)); });
const seatT = (list) => list.map(([g, type, lv]) => { const s = SEATS.find((e) => e[0] === g); return tw(s[1], s[2], type, lv || 1); });
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': u.endsWith('.json') ? 'application/json' : 'text/javascript' }); r.end(b); } }); }).listen(8170);
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto('http://localhost:8170/x.html');
compose({});
const figs = Object.entries(F).map(([n]) => [n, fs.readFileSync(D + `figures/${n}.svg`, 'utf8')]);
const scene = fs.readFileSync(D + 'sechster-stuhl-scene.svg', 'utf8');
const sets = {
  probe: probeT,
  ok3: seatT([['anemor', 'arrow'], ['chionea', 'frost'], ['brontar', 'lightning'], ['selandra', 'cannon']]),
  ok5: seatT([['anemor', 'arrow', 2], ['pyrrheus', 'cannon', 2], ['chionea', 'frost', 2], ['selandra', 'sniper', 2], ['brontar', 'lightning', 2], ['orogas', 'sniper', 3]]),
  ende: seatT([['anemor', 'arrow', 3], ['pyrrheus', 'cannon', 3], ['chionea', 'frost', 3], ['selandra', 'sniper', 3], ['brontar', 'lightning', 3]]),
};
const res = await pg.evaluate(async ({ sets, scene, figs }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js'); const sf = await import('/src/svg-figure.js');
  const png = {};
  for (const [n, towers] of Object.entries(sets)) { const cv = document.createElement('canvas'); cv.width = 1580 * 2; cv.height = 680 * 2; const ctx = cv.getContext('2d'); ctx.scale(2, 2); ctx.translate(340, 10); towers.sort((a, b) => a.y - b.y); for (const t of towers) { t.branch = null; m.drawTowerFigure(ctx, t, 0, 0, true); } png[n] = cv.toDataURL('image/png'); }
  // Turmblatt fuer die Flaeche: 5 Typen je 80x100
  const cv = document.createElement('canvas'); cv.width = 800; cv.height = 200; const ctx = cv.getContext('2d'); ctx.scale(2, 2);
  ['arrow', 'cannon', 'frost', 'sniper', 'lightning'].forEach((type, i) => m.drawTowerFigure(ctx, { type, level: 2, x: 40 + i * 80, y: 68, angle: 0, branch: null }, 0, 0, true));
  png.sheet = cv.toDataURL('image/png');
  const count = (s) => (s.match(/<(path|circle|ellipse|rect|line|polygon|polyline)\b/g) || []).length;
  const lost = [['scene', scene], ...figs].map(([n, s]) => [n, count(s) - sf.parseFigure(s).all.length]).filter(([, d]) => d);
  // Zeichenzeit: statische Szene je Aufruf auf 1580x680 (einmal gecacht im Spiel)
  const fig = sf.parseFigure(scene); const c2 = document.createElement('canvas'); c2.width = 2560; c2.height = 1440; const x2 = c2.getContext('2d');
  let t = performance.now(); for (let i = 0; i < 20; i++) { x2.setTransform(2.18, 0, 0, 2.18, 300, 0); sf.drawElements(x2, fig.all); } x2.getImageData(0, 0, 1, 1); const full = (performance.now() - t) / 20;
  const off = document.createElement('canvas'); off.width = 2560; off.height = 1440; off.getContext('2d').drawImage(c2, 0, 0); t = performance.now(); for (let i = 0; i < 200; i++) x2.drawImage(off, 0, 0); x2.getImageData(0, 0, 1, 1); const blit = (performance.now() - t) / 200;
  const parsed = Object.fromEntries(figs.map(([n, s]) => [n, sf.parseFigure(s).all]));
  t = performance.now(); for (let i = 0; i < 100; i++) { x2.setTransform(2.18, 0, 0, 2.18, 300, 0); for (let k = 0; k < 16; k++) sf.drawElements(x2, parsed.flamme); for (let k = 0; k < 26; k++) sf.drawElements(x2, parsed.glitzer); for (let k = 0; k < 13; k++) sf.drawElements(x2, parsed.stern); for (let k = 0; k < 6; k++) sf.drawElements(x2, parsed.nebel); for (let k = 0; k < 6; k++) sf.drawElements(x2, parsed.wolke); } x2.getImageData(0, 0, 1, 1); const anim = (performance.now() - t) / 100;
  return { png, foes: AKT3_SVG, n: fig.all.length, lost, zeit: { full, blit, anim } };
}, { sets, scene, figs });
await pg.close(); srv.close();
console.log({ hindernisse: info.n, weg: info.weg, frei: info.frei, tuerme: probeT.length, parse: res.n, verloren: res.lost, zeit: res.zeit });
const img = (n) => `<image href="${res.png[n]}" x="-340" y="-10" width="1580" height="680"/>`;
fs.writeFileSync(D + 'quelle/tuerme.png', Buffer.from(res.png.sheet.split(',')[1], 'base64'));
const names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'satyr', 'harpy', 'hoplit', 'medusa', 'talos', 'zyklop', 'orakel', 'hydra', 'heilpriesterin'].filter((n) => res.foes[n]?.svg);
fs.writeFileSync(D + 'quelle/_gegner.json', JSON.stringify(Object.fromEntries(names.map((n) => [n, res.foes[n]]))));
const CL = centerline();
const foe = (n, x, y) => { const f = res.foes[n], k = 0.68, w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg>`; };
const E = []; for (let i = 80, k = 0; i < CL.length - 4; i += 11, k++) E.push([names[k % names.length], CL[i][0], CL[i][1]]);
const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => foe(...e)).join('');
let marks = ''; for (const k of info.hin) { const [c, r] = k.split(',').map(Number); marks += `<rect x="${53 + c * 40}" y="${53 + r * 40}" width="34" height="34" fill="#ff2a6a" fill-opacity=".1" stroke="#ff5a90" stroke-width="1.3"/>`; }
const st3 = { anemor: 'ok', chionea: 'ok', brontar: 'ok', selandra: 'matt' };
const st5 = { anemor: 'ok', pyrrheus: 'ok', chionea: 'ok', selandra: 'ok', brontar: 'ok', orogas: 'ok' };
const clip = [-20, -10, 940, 660];
await shots([
  { svg: compose({ towers: img('probe') + marks, grid: true }), out: D + 'turm-probe.png', clip, scale: 1.4 },
  { svg: compose({ foes: gegner }), out: D + 'gegner-probe.png', clip, scale: 1.4 },
], b);
const teil = [['1 Alle Stühle frei', compose({})], ['2 Passend leuchtet, falscher Turm bleibt matt', compose({ st: st3, towers: img('ok3'), foes: '' })], ['3 Fünf Götter sitzen: Lichtbahnen zum sechsten Stuhl', compose({ st: st5, towers: img('ok5') })], ['4 Sieg: Euer Turm geht, Orogas setzt sich', compose({ st: { anemor: 'ok', pyrrheus: 'ok', chionea: 'ok', selandra: 'ok', brontar: 'ok' }, towers: img('ende'), finale: true })]];
const pc = await b.newPage(); const tiles = [];
for (const [label, svg] of teil) { await shots([{ svg, out: D + 'shots/m.png', clip: [180, 90, 540, 420], scale: 1.5 }], b); tiles.push([label, fs.readFileSync(D + 'shots/m.png').toString('base64')]); }
await pc.setViewportSize({ width: 1620, height: 1340 });
await pc.setContent(`<body style="margin:0;background:#2b1a10;display:grid;grid-template-columns:810px 810px;font:700 22px system-ui;color:#fff6e0">${tiles.map(([l, d]) => `<div style="padding:4px"><div style="padding:6px 8px">${l}</div><img src="data:image/png;base64,${d}" width="802"></div>`).join('')}</body>`);
await pc.screenshot({ path: D + 'mechanik.png', fullPage: true }); await pc.close();
await b.close();
const gr = [];
const { HIN } = await import('./geo.mjs');
fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ karte: 'Der sechste Stuhl (Runde 2)', freieBauplaetze: info.frei, davonStuehle: 6, gesperrt: info.n, wegkacheln: info.weg, hinweis: 'Kacheln [Spalte, Zeile]; Wegziel [5,7].', gruppen: HIN }, null, 1));
