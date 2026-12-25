// Ein Browserlauf: Vorschauen, Turm- und Gegner-Probe, Mechanik-Bogen, Figuren-Export.
import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, D, ALL, MIX, godAt, GRID, inner } from './compose.mjs';
import { god } from './gods.mjs';
import { FIG, STIMMUNG, STOERUNG, HILFE, FREUND, MOTION, fortschritt, faden } from './fx.mjs';
import { NAMES, GOTT, PATH, HINDERNISSE } from './layout.mjs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt';
const only = process.argv[2];
const svgFile = (body, vb) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">\n${body}\n</svg>\n`;
fs.mkdirSync(D + 'figures', { recursive: true });
for (const n of NAMES) for (const st of ['stein', 'prueft', 'freund']) fs.writeFileSync(D + `figures/${n}-${st}.svg`, svgFile(god(n, st), '-80 -140 160 150'));
for (const n of NAMES) fs.writeFileSync(D + `figures/fortschritt-${n}.svg`, svgFile(fortschritt(n), '-340 -10 1580 680'));
for (const [k, v] of Object.entries(FIG)) fs.writeFileSync(D + `figures/fx-${k}.svg`, svgFile(v, '-80 -90 160 130'));
fs.writeFileSync(D + 'pruefung-der-fuenf-motion.json', JSON.stringify(MOTION, null, 1));
fs.writeFileSync(D + 'pruefung-der-fuenf-positions.json', JSON.stringify({ _info: 'Rahmen-px; Ursprung der Figur, sc = Massstab, delay in s', goetter: GOTT, stimmung: STIMMUNG, stoerung: STOERUNG, hilfe: HILFE, freund: FREUND, faeden: Object.fromEntries(NAMES.map((n) => [n, faden(n)])) }, null, 1));

const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': u.endsWith('.json') ? 'application/json' : 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/x.html`);
// Tuerme rund um die Hindernisse (auch darunter), aus dem Spiel
const obs = new Set(HINDERNISSE.flatMap((h) => h.kacheln.map((k) => k.join(','))));
const around = new Map();
for (const k of obs) { const [c, r] = k.split(',').map(Number); for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const cc = c + dc, rr = r + dr, kk = cc + ',' + rr; if (cc < 0 || cc > 19 || rr < 0 || rr > 13 || PATH.has(kk) || obs.has(kk)) continue; around.set(kk, [cc, rr]); } }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0 }));
console.log({ tuermeInProbe: towers.length });
const res = await pg.evaluate(async ({ towers }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
  const cv = document.createElement('canvas'); const K = 2; cv.width = 1580 * K; cv.height = 680 * K; const ctx = cv.getContext('2d'); ctx.scale(K, K); ctx.translate(340, 10);
  towers.sort((a, b) => a.y - b.y); for (const t of towers) { t.branch = null; m.drawTowerFigure(ctx, t, 0, 0, true); }
  return { png: cv.toDataURL('image/png'), figs: AKT3_SVG };
}, { towers });
srv.close();
const F = res.figs;
const at = (n, x, y) => { const f = F[n], k = 0.68; const w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg>`; };
const kinds = ['hoplit', 'zentaur', 'golem', 'amazone', 'talos', 'minotaur', 'hoplit', 'zyklop'];
const WPx = [[150, 640], [150, 430], [350, 430], [350, 550], [550, 550], [550, 390], [750, 390], [750, 230], [270, 230], [270, 110], [430, 110]];
const E = []; let acc = 30, ki = 0;
for (let i = 1; i < WPx.length; i++) { const [x0, y0] = WPx[i - 1], [x1, y1] = WPx[i]; const L = Math.hypot(x1 - x0, y1 - y0); while (acc < L) { E.push([kinds[ki++ % kinds.length], x0 + (x1 - x0) * acc / L, y0 + (y1 - y0) * acc / L]); acc += 74; } acc -= L; }
const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => at(...e)).join('');
fs.writeFileSync(D + 'figures/probe-gegner.svg', svgFile(gegner, '-340 -10 1580 680'));
for (const k of new Set(kinds)) fs.writeFileSync(D + 'tmp/gegner-' + k + '.json', JSON.stringify(F[k]));
const towersImg = `<image href="${res.png}" x="-340" y="-10" width="1580" height="680"/>`;
fs.writeFileSync(D + 'tmp/tuerme.png', Buffer.from(res.png.split(',')[1], 'base64'));
const p = await b.newPage();
async function shot(svg, out, W, H, clip = [-340, -10, 1580, 680]) {
  const [x, y, w, h] = clip;
  await p.setViewportSize({ width: W, height: H });
  await p.setContent(`<body style="margin:0;overflow:hidden">${svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${W}" height="${H}"`)}</body>`);
  await p.screenshot({ path: out });
}
const view = (W, H) => { const k = H / 660; return [450 - W / k / 2, 0, W / k, 660]; };
const field = [-10, -10, 920, 680];
await shot(compose({}), D + 'vorschau-1280.png', 1280, 800, view(1280, 800));
await shot(compose({}), D + 'vorschau-844.png', 844, 390, view(844, 390));
await shot(compose({}), D + 'tmp/v2560.png', 2560, 1440, view(2560, 1440));
await shot(compose({}), D + 'tmp/v1920.png', 1920, 1080, view(1920, 1080));
await shot(compose({ state: ALL('stein') }), D + 'tmp/stein.png', 1580, 680);
await shot(compose({ over: towersImg, grid: true }), D + 'turm-probe.png', 1288, 952, field);
await shot(compose({ state: ALL('freund'), over: gegner }), D + 'gegner-probe.png', 1288, 952, field);
await shot(compose({ state: ALL('prueft'), over: towersImg + gegner }), D + 'tmp/prueft-alles.png', 1288, 952, field);
await shot(compose({ state: ALL('freund'), help: NAMES }), D + 'tmp/hilfe.png', 1288, 952, field);
// Kontaktbogen: Zeilen wartet, prueft, Freund, Hilfe wirkt
let cells = ''; const CW = 250, CH = 210;
const rows = [['wartet (Stein)', 'stein', false], ['prüft (Störung)', 'prueft', false], ['Freund', 'freund', false], ['Hilfe wirkt', 'freund', true]];
const crop = { anemor: [80, 410], pyrrheus: [325, 380], chionea: [545, 385], selandra: [505, 175], brontar: [45, 140] };
rows.forEach(([label, st, h], j) => NAMES.forEach((n, i) => {
  const [cx, cy] = crop[n];
  cells += `<svg x="${i * CW}" y="${j * CH + 26}" width="${CW - 6}" height="${CH - 30}" viewBox="${cx} ${cy} 260 ${(260 * (CH - 30) / (CW - 6)).toFixed(0)}">${compose({ state: { ...ALL('stein'), [n]: st }, help: h ? [n] : [] }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><text x="${i * CW + 4}" y="${j * CH + 18}" font-family="sans-serif" font-size="14" font-weight="700" fill="#2b1a10">${n[0].toUpperCase() + n.slice(1)}: ${label}</text>`;
}));
await p.setViewportSize({ width: CW * 5, height: CH * 4 });
await p.setContent(`<body style="margin:0;background:#f6efe0"><svg xmlns="http://www.w3.org/2000/svg" width="${CW * 5}" height="${CH * 4}">${cells}</svg></body>`);
await p.screenshot({ path: D + 'mechanik.png' });
await b.close();
