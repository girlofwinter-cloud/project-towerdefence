// Turm-Sprites aus dem Spiel (normal + Echo), Turm-Probe, Gegner-Probe, Kontaktbogen der Mechanik, Vorschauen.
import fs from 'fs'; import http from 'http'; import path from 'path';
import { FIG, POS, wrap, free, blocked, WPL, WPR } from './gen.mjs';
import { inner, still, put, view, shots } from './render.mjs';
const REPO = '/Users/yuki/project-towerdefence/', D = new URL('../', import.meta.url).pathname;
const { chromium } = await import(REPO + 'node_modules/playwright/index.mjs');
const M = JSON.parse(fs.readFileSync(D + 'echo-motion.json')).mechanik.echoTurm;
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/x.html`);
const res = await pg.evaluate(async (M) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
  const K = 4, W = 80, H = 112, out = {};
  const mk = () => { const c = document.createElement('canvas'); c.width = W * K; c.height = H * K; const x = c.getContext('2d'); x.scale(K, K); return [c, x]; };
  for (const type of ['arrow', 'cannon', 'frost', 'sniper', 'lightning']) {
    const [c, x] = mk(); m.drawTowerFigure(x, { type, level: 2, x: 40, y: 84, angle: 0, branch: null }, 0, 0, true);
    out[type] = c.toDataURL();
    const [g, gx] = mk(); gx.drawImage(c, 0, 0, W, H);
    gx.globalCompositeOperation = 'source-atop'; gx.globalAlpha = M.tonAnteil; gx.fillStyle = M.ton; gx.fillRect(0, 0, W, H); gx.globalAlpha = 1;
    gx.globalCompositeOperation = 'destination-out'; gx.fillStyle = '#000'; for (let y = 0; y < H; y += M.streifenAbstand) gx.fillRect(0, y, W, M.streifenLuecke);
    const [s, sx] = mk(); sx.drawImage(c, 0, 0, W, H); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = M.saum; sx.fillRect(0, 0, W, H);
    const [e, ex] = mk(); for (const [dx, dy] of [[-1.3, 0], [1.3, 0], [0, -1.3], [0, 1.3]]) ex.drawImage(s, dx, dy, W, H);
    ex.globalCompositeOperation = 'destination-out'; ex.drawImage(c, 0, 0, W, H); ex.globalCompositeOperation = 'source-over'; ex.drawImage(g, 0, 0, W, H);
    out['echo-' + type] = e.toDataURL();
  }
  return { out, figs: AKT3_SVG };
}, M);
await b.close(); srv.close();
fs.mkdirSync(D + 'sprites', { recursive: true });
for (const [n, u] of Object.entries(res.out)) fs.writeFileSync(D + `sprites/${n}.png`, Buffer.from(u.split(',')[1], 'base64'));
fs.writeFileSync(D + 'sprites/gegner.json', JSON.stringify(res.figs));
const TYPES = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const T = (c, r) => [70 + 40 * c, 70 + 40 * r];
export const tower = (n, c, r, op = 1) => { const [x, y] = T(c, r); return `<image href="${res.out[n]}" x="${x - 40}" y="${y - 84}" width="80" height="112" opacity="${op}"/>`; };
const near = free.filter(([c, r]) => [...blocked].some((k) => { const [a, b2] = k.split(',').map(Number); return Math.abs(a - c) + Math.abs(b2 - r) === 1; }));
const probe = [...near].sort((a, b2) => a[1] - b2[1]).map(([c, r]) => tower(TYPES[(Math.min(c, 19 - c) * 2 + r) % 5], c, r)).join('');
const F = res.figs;
export const enemy = (n, x, y, flip) => { const g = F[n], k = .62, w = g.w * k, h = g.h * k; return `<g${flip ? ` transform="translate(${2 * x} 0) scale(-1 1)"` : ''}><svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${g.w} ${g.h}" overflow="visible">${g.svg}</svg></g>`; };
const spots = [[9, 0], [9, 2], [6, 2], [3, 3], [3, 5], [5, 6], [7, 7], [7, 9], [4, 9], [2, 10], [3, 12], [6, 12], [8, 12]];
const names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos', 'zyklop', 'medusa', 'satyr', 'harpy', 'hydra', 'cerberus', 'heilpriesterin'];
const enemies = spots.flatMap(([c, r], i) => [[T(c, r), names[i], false], [T(19 - c, r), names[(i + 5) % names.length], true]]).sort((a, b2) => a[0][1] - b2[0][1]).map(([p, n, fl]) => enemy(n, p[0], p[1], fl)).join('');
const grid = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1"/>`; })();
const base = inner() + still();
const clip = [-10, -10, 920, 680];
await shots([
  { svg: wrap(base + grid + probe), out: D + 'turm-probe.png', clip, scale: 1.5 },
  { svg: wrap(base + enemies), out: D + 'gegner-probe.png', clip, scale: 1.5 },
  { svg: wrap(base), out: D + 'vorschau-1280.png', ...view(1280, 800) },
  { svg: wrap(base + enemies + [[6, 4], [8, 7], [1, 10], [5, 8], [8, 10]].map(([c, r], i) => tower(TYPES[i], c, r) + put('echo-sockel', ...[T(19 - c, r)[0], T(19 - c, r)[1] + 12]) + tower('echo-' + TYPES[i], 19 - c, r, .8)).join('')), out: D + 'vorschau-844.png', ...view(844, 390) },
  { svg: wrap(base), out: D + 'tmp/b1920.png', ...view(1920, 1080) },
  { svg: wrap(base), out: D + 'tmp/b2560.png', ...view(2560, 1440) },
]);
// Mechanik-Kontaktbogen: Turm links (4,4), Echo rechts (15,4)
const [tx, ty] = T(4, 7), ex = 900 - tx, sx = 450, sy = 329;
const waves = (x0, y0, x1, y1, u, n = 3) => Array.from({ length: n }, (_, i) => { const t = u - i * .14; if (t < 0 || t > 1) return ''; const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI; return put('ruf-ring', x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, ` rotate(${a.toFixed(1)}) scale(${(.55 + .35 * t - i * .08).toFixed(2)})`); }).join('');
const line = (x0, y0, x1, y1) => `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="#1f6f9a" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" fill="none" opacity=".75"/>`;
const echo = (op) => put('echo-sockel', ex, ty + 12) + tower('echo-arrow', 15, 7, op);
const real = tower('arrow', 4, 7);
const enL = enemy('hoplit', ...T(3, 4), false) + enemy('hoplit', ...T(3, 3), false), enR = enemy('golem', ...T(16, 4), true);
const at = (n, x, y, s) => put(n, x, y, ` scale(${s})`);
const states = [
  ['1 Bereit: Klangstein still', ''],
  ['2 Gebaut: Echo erscheint gegenueber', real + echo(.45) + at('welle-ring', ex, ty, .7)],
  ['3 Schuss: Schall laeuft zum Stein', enL + enR + real + echo(.75) + put('schuss', tx - 30, ty - 30, ' rotate(-140)') + waves(tx, ty - 16, sx, sy, .65)],
  ['4 Klangstein wirkt', enL + enR + real + echo(.8) + at('welle-ring', sx, sy, 1.35) + at('welle-ring', sx, sy, .85) + at('glanz', sx, sy, 2.4)],
  ['5 Welle kommt drueben an', enL + enR + real + echo(.86) + waves(sx, sy, ex, ty - 16, .8)],
  ['6 Echo-Schuss und Nachklang', enL + enR + real + echo(.86) + put('echo-schuss', ex + 36, ty - 30, ' rotate(-40)') + at('welle-ring', ex, ty - 12, .55) + at('welle-ring', sx, sy, 1.7)],
  ['7 Reduzierte Bewegung: alles steht', enL + enR + real + echo(.8) + line(tx, ty - 16, sx, sy) + line(sx, sy, ex, ty - 16)],
  ['8 Turm verkauft: Echo verweht', enR + tower('echo-arrow', 15, 7, .25) + at('welle-ring', ex, ty, 1.1)],
];
const g = await chromium.launch(); const p = await g.newPage({ viewport: { width: 1520, height: 1240 } });
const cell = ([t, o]) => `<div style="position:relative">${wrap(base + o).replace(/viewBox="[^"]*" width="\d+" height="\d+"/, 'viewBox="90 140 720 300" width="756" height="315"')}<div style="position:absolute;left:8px;bottom:6px;background:#2b1a10;color:#fff8e8;font:700 15px sans-serif;padding:3px 9px;border-radius:6px">${t}</div></div>`;
await p.setContent(`<body style="margin:0;display:grid;grid-template-columns:756px 756px;gap:8px;background:#2b1a10">${states.map(cell).join('')}</body>`);
await p.screenshot({ path: D + 'mechanik.png', fullPage: true }); await g.close();
console.log('ok', near.length);
