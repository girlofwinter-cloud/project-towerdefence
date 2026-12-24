// Turm-Probe (echte Tuerme), Gegner-Probe (figures-akt3), Mechanik-Kontaktbogen. Ein Browserlauf.
import fs from 'fs'; import http from 'http'; import path from 'path';
import { createRequire } from 'module';
import { compose, shots, fg, P } from './render.mjs';
const D = new URL('../', import.meta.url).pathname, WT = path.resolve(D, '../../wt');
const { chromium } = createRequire('/Users/yuki/project-towerdefence/package.json')('playwright');
const H = JSON.parse(fs.readFileSync(D + 'hindernisse.json'));
const obs = new Set(H.hindernisse.flatMap((h) => h.kacheln.map((k) => k.join(','))));
const WP = [[[-1, 10], [4, 10], [4, 6], [1, 6], [1, 2], [5, 2]], [[8, 3], [12, 3], [12, 7], [8, 7], [8, 11], [12, 11]], [[15, 2], [18, 2], [18, 6], [15, 6], [15, 10], [18, 10], [18, 14]]];
const pathT = new Set(); const seg = [];
for (const wp of WP) for (let i = 1; i < wp.length; i++) { let [c, q] = wp[i - 1]; const [c1, q1] = wp[i]; const dc = Math.sign(c1 - c), dq = Math.sign(q1 - q); for (;;) { if (c >= 0 && c < 20 && q >= 0 && q < 14) pathT.add(c + ',' + q); if (c === c1 && q === q1) break; c += dc; q += dq; } }
const around = new Map();
for (const h of H.hindernisse.filter((h) => !h.name.startsWith('Abgrund') && !h.name.startsWith('Abbruch'))) for (const [c, q] of h.kacheln) for (let dc = -1; dc <= 1; dc++) for (let dq = -1; dq <= 1; dq++) { const k = (c + dc) + ',' + (q + dq); if (c + dc >= 0 && c + dc < 20 && q + dq >= 0 && q + dq < 14 && !pathT.has(k) && !obs.has(k)) around.set(k, [c + dc, q + dq]); }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].map(([c, q], i) => ({ type: types[(i * 7 + q) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + q * 40, angle: 0, branch: null }));
console.log({ bauplaetze: H.bauplaetze, tuerme: towers.length });
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html>'); } fs.readFile(path.join(WT, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/x.html`);
const res = await pg.evaluate(async ({ towers, scene }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js'); const sf = await import('/src/svg-figure.js');
  const cv = document.createElement('canvas'); cv.width = 3160; cv.height = 1360; const ctx = cv.getContext('2d'); ctx.scale(2, 2); ctx.translate(340, 10);
  towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true);
  const f = sf.parseFigure(scene);
  const n = (scene.match(/<(path|circle|ellipse|rect|line|polygon)\b/g) || []).length;
  return { png: cv.toDataURL('image/png'), figs: AKT3_SVG, parsed: f.all.length, roh: n, teile: f.groups.map((g) => g.name) };
}, { towers, scene: fs.readFileSync(D + 'runentore-scene.svg', 'utf8') });
srv.close();
console.log('parseFigure', res.parsed, 'von', res.roh, res.teile);
const towersImg = `<image href="${res.png}" x="-340" y="-10" width="1580" height="680"/>`;
fs.writeFileSync(D + 'quelle/tuerme.png', Buffer.from(res.png.split(',')[1], 'base64'));
const F = res.figs;
const at = (n, x, y, k = .68, extra = '') => { const f = F[n]; if (!f) throw new Error('Figur fehlt ' + n + ' ' + Object.keys(F)); const w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible" ${extra}>${f.svg}</svg>`; };
export const enemies = () => {
  const T = (c, q) => [70 + c * 40, 70 + q * 40];
  const E = [['hoplit', 0, 10], ['zentaur', 3, 10], ['golem', 4, 7], ['amazone', 2, 6], ['hoplit', 1, 4], ['golem', 3, 2], ['zentaur', 9, 3], ['hoplit', 12, 5], ['talos', 10, 7], ['minotaur', 8, 9], ['amazone', 10, 11], ['hoplit', 17, 2], ['zentaur', 18, 4], ['golem', 16, 6], ['hoplit', 15, 8], ['talos', 17, 10], ['amazone', 18, 12]];
  return E.map(([n, c, q]) => at(n, ...T(c, q))).join('');
};
const G = enemies();
await shots([
  { svg: compose({ over: towersImg, grid: true }), out: D + 'turm-probe.png', clip: [-10, -10, 920, 680], scale: 1.4 },
  { svg: compose({ over: G }), out: D + 'gegner-probe.png', clip: [-10, -10, 920, 680], scale: 1.4 },
], pg);
// Gegnerebene fuer die Flaeche
await pg.setViewportSize({ width: 1580, height: 680 });
// Mechanik-Kontaktbogen
const spark = (x, y, col, k = 1) => [0, 1, 2, 3, 4, 5, 6].map((i) => fg('funke-' + col, Math.round(x + Math.cos(i * .9) * (12 + i * 2.4) * k), Math.round(y + Math.sin(i * .9) * (10 + i * 2) * k), .9 - i * .07)).join('');
const half = (x, y, col, k, op) => `<g opacity="${op}">${at('hoplit', x, y, k)}</g>` + spark(x, y - 16, col);
const B = P.torB, gy = B.y + 20;
const panels = [
  ['1 Lädt: Runensteinchen füllen sich, nicht antippbar', compose({ tor: 'laedt', over: at('hoplit', 370, gy) + at('golem', 450, gy) })],
  ['2 Geladen: goldener Ring, antippen', compose({ tor: 'geladen', over: at('hoplit', 370, gy) + at('golem', 450, gy) })],
  ['3 Umgestellt: rosa, dreht rückwärts, Zeichen Sonne', compose({ tor: 'um', over: at('hoplit', 450, gy) + at('golem', 500, gy) })],
  ['4 Ehrenrunde: Gruppe kommt wieder bei [8,3] heraus', compose({ tor: 'runde', over: half(490, gy, 'um', .45, .5) + at('hoplit', 440, gy) + half(410, 190, 'um', .5, .75) + at('golem', 490, 190) + at('hoplit', 540, 190) })],
  ['Sprung A: auflösen im Tor [5,2], zusammensetzen bei [8,3]', compose({ tor: 'laedt', over: at('hoplit', 210, 150) + half(264, 150, 'a', .5, .65) + half(408, 190, 'a', .48, .7) + at('hoplit', 462, 190) })],
  ['Sprung B: auflösen bei [12,11], zusammensetzen bei [15,2]', compose({ tor: 'laedt', over: half(542, gy, 'b', .5, .65) + at('golem', 490, gy) + half(690, 150, 'b', .48, .7) + at('hoplit', 750, 150) })],
];
const urls = [];
for (const [, svg] of panels) { await shots([{ svg, out: D + 'quelle/panel.png', clip: [160, 0, 640, 610], scale: 1 }], pg); urls.push('data:image/png;base64,' + fs.readFileSync(D + 'quelle/panel.png').toString('base64')); }
await pg.setViewportSize({ width: 1950, height: 1310 });
await pg.setContent(`<body style="margin:0;background:#2b1a10;font:600 17px system-ui;color:#fff3d2"><div style="display:grid;grid-template-columns:repeat(3,640px);gap:8px;padding:8px">${panels.map(([t], i) => `<div><div style="height:32px;line-height:32px">${t}</div><img src="${urls[i]}" width="640" height="610"></div>`).join('')}</div></body>`);
await pg.screenshot({ path: D + 'mechanik.png' });
fs.unlinkSync(D + 'quelle/panel.png');
await b.close();
