// Turm-Probe (echte Tuerme), Gegner-Probe, parseFigure, Zeichenzeit, hindernisse.json.
import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, shots, chromium, D } from './compose.mjs';
import { HIN, pruefe, staerke } from './hindernisse.mjs';
import { centerline, pathTiles } from './weg.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
const info = pruefe(); if (info.bad.length) throw new Error('Hindernis ' + info.bad);
const pathT = pathTiles(); const around = new Map();
for (const k of info.seen) { const [c, r] = k.split(',').map(Number); for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const cc = c + dc, rr = r + dr, q = cc + ',' + rr; if (cc < 0 || cc > 19 || rr < 0 || rr > 13 || pathT.has(q) || info.seen.has(q)) continue; around.set(q, [cc, rr]); } }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0 }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': u.endsWith('.json') ? 'application/json' : 'text/javascript' }); r.end(b); } }); }).listen(8141);
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1280, height: 800 } }); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto('http://localhost:8141/x.html');
const figs = fs.readdirSync(D + 'figures').filter((f) => f.endsWith('.svg')).map((f) => [f, fs.readFileSync(D + 'figures/' + f, 'utf8')]);
const res = await pg.evaluate(async ({ towers, scene, figs }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js'); const sf = await import('/src/svg-figure.js');
  const cv = document.createElement('canvas'); const K = 2; cv.width = 1580 * K; cv.height = 680 * K; const ctx = cv.getContext('2d'); ctx.scale(K, K); ctx.translate(340, 10);
  towers.sort((a, b) => a.y - b.y); for (const t of towers) { t.branch = null; m.drawTowerFigure(ctx, t, 0, 0, true); }
  const count = (s) => (s.match(/<(path|circle|ellipse|rect|line|polygon|polyline)\b/g) || []).length;
  const lost = [['scene', scene], ...figs].map(([n, s]) => [n, count(s) - sf.parseFigure(s).all.length]).filter(([, d]) => d);
  // Zeichenzeit: Szene einmal in den Cache, je Bild Cache + 5 Goetter + alle Teilchen
  const k = 800 / 660; const zc = document.createElement('canvas'); zc.width = 1280; zc.height = 800; const z = zc.getContext('2d'); document.body.appendChild(zc);
  const P = sf.parseFigure(scene); const cache = document.createElement('canvas'); cache.width = 1280; cache.height = 800; const c = cache.getContext('2d'); c.scale(k, k); c.translate(78, 0);
  let t0 = performance.now(); sf.drawElements(c, P.all); c.getImageData(0, 0, 1, 1); const szene = performance.now() - t0;
  const F = Object.fromEntries(figs.map(([n, s]) => [n.replace('.svg', ''), sf.parseFigure(s)]));
  const gods = ['anemor', 'pyrrheus', 'chionea', 'selandra', 'brontar']; const teile = Object.keys(F).filter((n) => n.startsWith('fx-'));
  t0 = performance.now();
  for (let i = 0; i < 200; i++) { z.drawImage(cache, 0, 0); z.save(); z.scale(k, k); z.translate(78, 0); for (const g of gods) { z.save(); z.translate(300, 300); sf.drawElements(z, F[g + '-prueft'].all); z.restore(); } for (let j = 0; j < 90; j++) { z.save(); z.translate(50 + (j * 37) % 800, 60 + (j * 53) % 540); const n = teile[j % teile.length]; if (!n.includes('schleier') && !n.includes('torlicht')) sf.drawElements(z, F[n].all); z.restore(); } for (const g of gods) { z.save(); z.translate(400, 400); sf.drawElements(z, F['fx-schleier-' + g].all); z.restore(); } z.restore(); }
  z.getImageData(0, 0, 1, 1); const bild = (performance.now() - t0) / 200; zc.remove();
  return { png: cv.toDataURL('image/png'), foes: AKT3_SVG, n: P.all.length, lost, szene, bild };
}, { towers, scene: fs.readFileSync(D + 'pruefung-der-fuenf-scene.svg', 'utf8'), figs });
await pg.close(); srv.close();
console.log({ hindernisse: info.hindernisse, weg: info.weg, frei: info.frei, tuerme: towers.length, parseFigure: res.n, verloren: res.lost, szeneMs: res.szene.toFixed(1), bildMs: res.bild.toFixed(2) });
const CL = centerline(); const names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'satyr', 'hoplit', 'talos', 'cerberus', 'medusa', 'zyklop', 'orakel'];
const foe = (n, x, y) => { const f = res.foes[n], k = 0.68, w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg>`; };
const E = []; for (let i = 16, k = 0; i < CL.length - 8; i += 13, k++) E.push([names[k % names.length], CL[i][0], CL[i][1]]);
const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => foe(...e)).join('');
const towersImg = `<image href="${res.png}" x="-340" y="-10" width="1580" height="680"/>`;
fs.writeFileSync(D + 'shots/tuerme.png', Buffer.from(res.png.split(',')[1], 'base64'));
fs.writeFileSync(D + 'shots/foes.json', JSON.stringify(Object.fromEntries(names.map((n) => [n, res.foes[n]]))));
const clip = [-20, -10, 940, 660];
let marks = ''; for (const k of info.seen) { const [c, r] = k.split(',').map(Number); marks += `<rect x="${53 + c * 40}" y="${53 + r * 40}" width="34" height="34" fill="#ff2a6a" fill-opacity=".08" stroke="#c4164f" stroke-width="1.3"/>`; }
const mix = { anemor: 'freund', pyrrheus: 'freund', chionea: 'prueft', selandra: 'prueft', brontar: 'stein' };
await shots([
  { svg: compose({ states: mix, towers: towersImg + marks, grid: true }), out: D + 'turm-probe.png', clip, scale: 1.4 },
  { svg: compose({ states: mix, over: gegner }), out: D + 'gegner-probe.png', clip, scale: 1.4 },
], b);
await b.close();
const top = staerke().filter((x) => !x.zu).slice(0, 5).map((x) => `[${x.c},${x.r}] ${x.v} Wegkacheln`);
const amWeg = staerke().filter((x) => !x.zu && x.am).length;
console.log({ amWeg, top });
fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ karte: 'Die Pruefung der Fuenf (Runde 2)', freieBauplaetze: info.frei, freiAmWeg: amWeg, gesperrt: info.hindernisse, wegkacheln: info.weg, staerksteFreie: top, hinweis: 'Alle Kacheln [Spalte, Zeile]. weg.json bleibt; obstacles durch alle ersetzen.', gruppen: HIN, alle: HIN.flatMap((h) => h.kacheln) }, null, 1));
