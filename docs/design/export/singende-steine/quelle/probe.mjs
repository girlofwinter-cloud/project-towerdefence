// Vorschauen, Turm-Probe (echte Tuerme), Gegner-Probe (Akt-III-Figuren), Mechanik-Kontaktbogen; ein Browserlauf
import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, shots, chromium, D, POS, fig, at, inner } from './render.mjs';
import { HIND } from './gen.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt';
const J = JSON.parse(fs.readFileSync(D + 'hindernisse.json'));
const obs = new Set(Object.values(HIND).flat().map((t) => t.join(',')));
const W = JSON.parse(fs.readFileSync(D + 'quelle/weg.json')).waypoints;
const pathT = new Set(); for (let i = 1; i < W.length; i++) { let [c, r] = W[i - 1]; const [c1, r1] = W[i]; for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14) pathT.add(c + ',' + r); if (c === c1 && r === r1) break; c += Math.sign(c1 - c); r += Math.sign(r1 - r); } }
const around = new Map();
for (const k of obs) { const [c, r] = k.split(',').map(Number); for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const a = c + dc, b = r + dr, q = a + ',' + b; if (a >= 0 && a < 20 && b >= 0 && b < 14 && !pathT.has(q) && !obs.has(q)) around.set(q, [a, b]); } }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].filter(([c, r]) => (c * 3 + r) % 5 !== 0).map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0, branch: null }));
console.log({ tuermeInProbe: towers.length, frei: J.freieBauplaetze });
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': u.endsWith('.json') ? 'application/json' : 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/x.html`);
const res = await pg.evaluate(async ({ towers, scene }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js'); const { parseFigure } = await import('/src/svg-figure.js');
  const cv = document.createElement('canvas'); const K = 2; cv.width = 1580 * K; cv.height = 680 * K; const ctx = cv.getContext('2d'); ctx.scale(K, K); ctx.translate(340, 10);
  towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true);
  const els = parseFigure(scene).all.length; const tags = (scene.match(/<(path|circle|ellipse|rect)\b/g) || []).length;
  return { png: cv.toDataURL('image/png'), figs: AKT3_SVG, els, tags };
}, { towers, scene: inner(D + 'singende-steine-scene.svg') });
await b.close(); srv.close();
console.log({ parseFigure: res.els, imSvg: res.tags });
fs.writeFileSync(D + 'quelle/tuerme.json', JSON.stringify(towers.map((t) => [t.x, t.y])));
fs.writeFileSync(D + 'quelle/tuerme.png', Buffer.from(res.png.split(',')[1], 'base64'));
const F = res.figs;
const en = (n, x, y) => { const g = F[n], k = 0.68, w = g.w * k, h = g.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${g.w} ${g.h}" overflow="visible">${g.svg}</svg>`; };
const E = [['hoplit', -10, 150], ['amazone', 80, 150], ['zentaur', 190, 150], ['golem', 310, 250], ['hoplit', 220, 310], ['talos', 130, 390], ['minotaur', 130, 500], ['amazone', 260, 510], ['zyklop', 390, 510], ['hoplit', 430, 400], ['zentaur', 430, 280], ['golem', 530, 230], ['amazone', 590, 320], ['minotaur', 590, 430], ['hoplit', 690, 470], ['zentaur', 750, 380], ['talos', 750, 250], ['hoplit', 750, 90]];
const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => en(...e)).join('');
const tw = `<image href="data:image/png;base64,${res.png.split(',')[1]}" x="-340" y="-10" width="1580" height="680"/>`;
const scene = compose({});
const view = (W2, H) => { const k = H / 660, vw = W2 / k; return { clip: [450 - vw / 2, 0, vw, 660], scale: k }; };
const all = ['singt', 'singt', 'fest', 'next', 'still', 'still', 'still'];
await shots([
  { svg: scene, out: D + 'vorschau-1280.png', ...view(1280, 800) },
  { svg: scene, out: D + 'vorschau-844.png', ...view(844, 390) },
  { svg: scene, out: D + 'tmp/v2560.png', ...view(2560, 1440) },
  { svg: scene, out: D + 'tmp/voll.png', scale: 1.2 },
  { svg: compose({ towers, top: tw, grid: true, states: all }), out: D + 'turm-probe.png', clip: [-60, -10, 1060, 680], scale: 1.4 },
  { svg: compose({ top: gegner }), out: D + 'gegner-probe.png', clip: [-60, -10, 1060, 680], scale: 1.4 },
]);
// Kontaktbogen
const cell = (title, states, cl, extra = '') => ({ title, cl, svg: compose({ states, extra, towers: [{ x: 190, y: 190 }, { x: 110, y: 270 }] , top: '' }) });
const tw2 = (xy) => xy.map(([x, y]) => `<image href="data:image/png;base64,${res.png.split(',')[1]}" x="-340" y="-10" width="1580" height="680" opacity="0"/>`).join('');
const clip = '40 90 260 200';
const S = (st) => ['still', 'still', 'still', 'still', 'still', 'still', 'still'].map((v, i) => (i === 0 ? st : v));
const lied = Array.from({ length: 9 }, (_, i) => { const t = .12 + i * .085, m = 1 - t; const a = [170, 170], c = [280, 40], d = [390, 90]; return at(m * m * a[0] + 2 * m * t * c[0] + t * t * d[0], m * m * a[1] + 2 * m * t * c[1] + t * t * d[1], fig('lied-funke'), .5 + i * .08); }).join('');
const cells = [
  ['1 still: schlaeft, Rune matt', S('still'), clip], ['2 als Naechstes: Rune glimmt', S('next'), clip], ['3 singt: Mund offen, Ringe, Noten, Kreis', S('singt'), clip], ['4 festgehalten: Band, Siegel, fester Goldring', S('fest'), clip],
  ['5 Lied wandert zum naechsten Stein', ['still', 'next', 'still', 'still', 'still', 'still', 'still'], '80 20 400 240', lied], ['6 Klopfen: Brunnendeckel springt, Staub', ['still', 'still', 'still', 'still', 'still', 'still', 'still'], '210 380 170 130', at(290, 450, fig('klopf-welle')) + at(290, 478, fig('klopf')) + at(290, 436, fig('klopf-welle'), .4)],
  ['7 Turm im Kreis: goldener Schein', S('singt'), '40 90 260 200', ''], ['8 alle sieben Gesichter (singend)', ['singt', 'singt', 'singt', 'singt', 'singt', 'singt', 'singt'], '50 30 700 570'],
];
const html = cells.map(([t, st, cl, ex], i) => { let s = compose({ states: st, extra: ex || '' }); if (i === 6) s = compose({ states: st, towers: [{ x: 110, y: 230 }, { x: 230, y: 190 }], top: tw }); return `<div style="display:inline-block;margin:6px;vertical-align:top"><div style="font:600 17px sans-serif;color:#2b1a10">${t}</div>${s.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${cl}" width="420" height="320" preserveAspectRatio="xMidYMid meet" style="background:#8fbe52"`)}</div>`; }).join('');
const g = await chromium.launch(); const p = await g.newPage({ viewport: { width: 1728, height: 700 } }); await p.setContent(`<body style="margin:0;background:#f3ecd8">${html}</body>`); await p.screenshot({ path: D + 'mechanik.png', fullPage: true }); await g.close();
