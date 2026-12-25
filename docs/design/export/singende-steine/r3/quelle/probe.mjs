// Pruefung je Karte: node ../../steinlauscher/probe.mjs <karte> <port>. Vorschau, Turm-/Gegner-Probe (volles Feld), Vergleich, Figuren.
import fs from 'fs'; import http from 'http'; import path from 'path';
import { F, BAUTEN } from './volk.mjs';
import { boden, luft } from './akteure.mjs';
import { pose } from './pose.mjs';
const [id, port] = [process.argv[2], +process.argv[3]];
const D = `/private/tmp/claude-501/s/470520097575/scratchpad/designs/${id}-r3/`, REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7/';
const Q = D + 'quelle/';
const { compose } = await import(Q + 'compose.mjs'); const { view, chromium, shots } = await (async () => { const r = await import(Q + 'render.mjs'); const view = (W, H) => { const k = Math.min(H / 640, W / 920); return { clip: [450 - W / k / 2, Math.max(-10, 330 - H / k / 2), W / k, H / k], scale: k }; }; return { view, chromium: r.chromium, shots: r.shots }; })();
const { A } = await import(Q + 'leben.mjs');
const tc = (c, r) => [70 + 40 * c, 70 + 40 * r];
let PATH, BLOCK;
if (id === 'runentore') { const h = await import(Q + 'hind.mjs'); PATH = h.PATHSET; BLOCK = h.BLOCK; } else { const h = await import(Q + 'plan.mjs'); PATH = h.PATHSET; BLOCK = h.BLOCK; }
const { distToWeg } = await import(Q + 'weg.mjs');
// Abstand und Kacheln der Akteure pruefen
const problem = [];
for (const a of A) { if (a.luft || /falter|rauch|wasser|gischt|seerose|fisch|schwarm|klang/.test(a.fig)) continue;
  for (const t of [0, 3, 7, 12, 19]) { const q = pose(a, t); if (q.al <= 0) continue; const c = Math.floor((q.x - 50) / 40), r = Math.floor((q.y - 1 - 50) / 40), drin = c >= 0 && c < 20 && r >= 0 && r < 14;
    if (distToWeg(q.x, q.y) < 24) { problem.push(`${a.fig} am Weg ${Math.round(q.x)},${Math.round(q.y)}`); break; }
    if (drin && !BLOCK.has(c + ',' + r)) { problem.push(`${a.fig} auf Bauplatz [${c},${r}] ${Math.round(q.x)},${Math.round(q.y)}`); break; } } }
for (const [n, body] of Object.entries(F)) fs.writeFileSync(D + `figures/leben-${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -60 80 80" overflow="visible">${body}</svg>\n`);
for (const [n, body] of Object.entries(BAUTEN)) fs.writeFileSync(D + `figures/bau-${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -70 120 90" overflow="visible">${body}</svg>\n`);
fs.copyFileSync(new URL('./pose.mjs', import.meta.url), Q + 'pose.mjs');
const acts = boden(A, 1.3), oben = luft(A, 1.3), still = boden(A.filter((a) => !a.hide), 1.3);
const towerSpots = [];
{ const free = []; for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) if (!PATH.has(c + ',' + r) && !BLOCK.has(c + ',' + r)) free.push([c, r]);
  const am = free.filter(([c, r]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => PATH.has((c + a) + ',' + (r + b))));
  const um = free.filter(([c, r]) => [-1, 0, 1].some((a) => [-1, 0, 1].some((b) => BLOCK.has((c + a) + ',' + (r + b)) && c + a !== 6 && c + a !== 14)));
  const set = new Map(); for (const [c, r] of [...am.filter((_, i) => i % 3 !== 2), ...um.filter((_, i) => i % 3 === 0)]) set.set(c + ',' + r, [c, r]); towerSpots.push(...set.values()); }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = towerSpots.map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0, branch: null }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); }
  const f = path.join(REPO, u); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(port);
const b = await chromium.launch();
try {
  const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
  await pg.goto(`http://localhost:${port}/x.html`);
  const res = await pg.evaluate(async ({ towers, scene, figs }) => { const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js'); const sf = await import('/src/svg-figure.js');
    const cv = document.createElement('canvas'); cv.width = 3160; cv.height = 1360; const ctx = cv.getContext('2d'); ctx.scale(2, 2); ctx.translate(340, 10);
    towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true);
    const fig = sf.parseFigure(scene); const bad = figs.filter(([, s]) => { const p = sf.parseFigure(`<svg xmlns="http://www.w3.org/2000/svg">${s}</svg>`); return p.all.length !== (s.match(/<(path|circle|ellipse|rect)\b/g) || []).length; }).map((f) => f[0]);
    return { png: cv.toDataURL('image/png'), figs: AKT3_SVG, parsed: fig.all.length, roh: (scene.match(/<(path|circle|ellipse|rect|line|polygon)\b/g) || []).length, bad };
  }, { towers, scene: fs.readFileSync(D + id + '-r3-scene.svg'.replace('-r3', ''), 'utf8'), figs: Object.entries(F) });
  await pg.close();
  const F3 = res.figs, f1 = (n) => Math.round(n * 10) / 10;
  fs.writeFileSync(Q + 'gegner.json', JSON.stringify(Object.fromEntries(['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'].map((n) => [n, F3[n]]))));
  const gs = (n, x, y) => { const g = F3[n], k = .68; return `<svg x="${f1(x - g.w * k / 2)}" y="${f1(y + 14 - g.h * k)}" width="${f1(g.w * k)}" height="${f1(g.h * k)}" viewBox="0 0 ${g.w} ${g.h}" overflow="visible">${g.svg.replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')}</svg>`; };
  // volles Feld: Gegner dicht auf allen Wegkacheln
  const namen = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'];
  const gegner = [...PATH].map((k) => k.split(',').map(Number)).filter(([c, r], i) => i % 2 === 0 && c >= 0 && c < 20 && r >= 0 && r < 14).sort((a, b) => a[1] - b[1]).map(([c, r], i) => gs(namen[(i * 5) % 6], ...tc(c, r))).join('');
  const timg = `<image href="${res.png}" x="-340" y="-10" width="1580" height="680"/>`;
  fs.writeFileSync(Q + 'tuerme.json', JSON.stringify(towers.map((t) => [t.x, t.y])));
  fs.writeFileSync(Q + 'tuerme-ebene.png', Buffer.from(res.png.split(',')[1], 'base64'));
  let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
  const raster = `<path d="${grid}" stroke="#000" stroke-opacity=".3" fill="none"/>`;
  const base = compose({ enemies: acts, extra: oben });
  await shots([
    { svg: compose({ enemies: acts, towers: timg, extra: raster + oben }), out: D + 'turm-probe.png', clip: [-10, -10, 920, 680], scale: 1.5 },
    { svg: compose({ enemies: still + gegner, towers: timg, extra: oben }), out: D + 'gegner-probe.png', clip: [-10, -10, 920, 680], scale: 1.5 },
    { svg: base, out: D + 'vorschau-1280.png', ...view(1280, 800) },
    { svg: base, out: D + 'vorschau-1920.png', ...view(1920, 1080) },
    { svg: base, out: D + 'vorschau-2560.png', ...view(2560, 1440) },
    { svg: base, out: D + 'vorschau-844.png', ...view(844, 390) },
  ], b);
  const src = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  const p = await b.newPage({ viewport: { width: 1940, height: 640 } });
  await p.setContent(`<body style="margin:10px;background:#2b1a10;color:#fbf1d8;font:700 18px system-ui;display:flex;gap:10px"><div>Bisher (Runde 2)<br><img width="955" src="${src(REPO + `docs/design/export/${id}/r2/vorschau-1280.png`)}"></div><div>Neu (Runde 3, Steinlauscher)<br><img width="955" src="${src(D + 'vorschau-1280.png')}"></div>`);
  await p.screenshot({ path: D + 'vergleich.png', fullPage: true }); await p.close();
  console.log('Akteure', A.length, 'hide', A.filter((a) => a.hide).length, '| Szene', res.parsed, '/', res.roh, '| Figuren mit Verlust', res.bad, '| Tuerme', towers.length, '| Probleme', problem);
} finally { await b.close(); srv.close(); }
