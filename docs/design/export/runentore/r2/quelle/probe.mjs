// Turm-Probe (echte Tuerme), Gegner-Probe, Vorschauen, Mechanik-Bogen, Zeichenzeit, parseFigure. Ein Browserlauf, Port 8110.
import fs from 'fs'; import http from 'http'; import path from 'path';
import { compose, D, P, bahn, BAHNEN, at } from './compose.mjs';
import { shots, chromium, view } from './render.mjs';
import { BLOCK, FREE, PATHSET } from './hind.mjs';
import { ROUTES } from './weg.mjs';
import { tc } from './lib.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
const around = new Map();
for (const k of BLOCK) { const [c, r] = k.split(',').map(Number); if (c === 6 || c === 14) continue; for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const a = c + dc, b = r + dr, key = a + ',' + b; if (a < 0 || a > 19 || b < 0 || b > 13 || PATHSET.has(key) || BLOCK.has(key)) continue; around.set(key, [a, b]); } }
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const towers = [...around.values()].map(([c, r], i) => ({ type: types[(i * 7 + r) % 5], level: 1 + ((i + c) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0, branch: null }));
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(b); } }); }).listen(8110);
const b = await chromium.launch();
try {
  const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
  await pg.goto('http://localhost:8110/x.html');
  const inner = compose({}).replace(/<svg [^>]*>|<\/svg>$/g, '');
  const scene = fs.readFileSync(D + 'runentore-scene.svg', 'utf8');
  const res = await pg.evaluate(async ({ towers, scene, dyn }) => { const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js'); const sf = await import('/src/svg-figure.js');
    const cv = document.createElement('canvas'); cv.width = 3160; cv.height = 1360; const ctx = cv.getContext('2d'); ctx.scale(2, 2); ctx.translate(340, 10);
    towers.sort((a, b) => a.y - b.y); for (const t of towers) m.drawTowerFigure(ctx, t, 0, 0, true);
    const fig = sf.parseFigure(scene), roh = (scene.match(/<(path|circle|ellipse|rect|line|polygon)\b/g) || []).length;
    // Zeichenzeit: Szene einmal (fuer den Zwischenspeicher), bewegte Teile je Bild
    const big = document.createElement('canvas'); big.width = 1975; big.height = 850; const g = big.getContext('2d'); g.setTransform(1.25, 0, 0, 1.25, 425, 12.5);
    const zeit = (els, n) => { sf.drawElements(g, els); g.getImageData(0, 0, 1, 1); const t0 = performance.now(); for (let i = 0; i < n; i++) sf.drawElements(g, els); g.getImageData(0, 0, 1, 1); return (performance.now() - t0) / n; };
    const all = fig.all, dynF = sf.parseFigure(`<svg xmlns="http://www.w3.org/2000/svg">${dyn}</svg>`);
    const blit = document.createElement('canvas'); blit.width = 1975; blit.height = 850; blit.getContext('2d').drawImage(big, 0, 0); const t1 = performance.now(); for (let i = 0; i < 60; i++) g.drawImage(blit, 0, 0); g.getImageData(0, 0, 1, 1);
    return { png: cv.toDataURL('image/png'), figs: AKT3_SVG, parsed: all.length, roh, szeneMs: zeit(all, 10), dynMs: zeit(dynF.all.slice(all.length), 60), blitMs: (performance.now() - t1) / 60, dynN: dynF.all.length - all.length }; }, { towers, scene, dyn: inner });
  await pg.close();
  console.log('parseFigure', res.parsed, 'von', res.roh, '| Szene einmal', res.szeneMs.toFixed(1), 'ms | bewegte Teile', res.dynN, 'Formen', res.dynMs.toFixed(2), 'ms | Zwischenbild', res.blitMs.toFixed(3), 'ms', '| NaN', /NaN|undefined/.test(scene + inner));
  const F = res.figs, f1 = (n) => Math.round(n * 10) / 10;
  fs.writeFileSync(D + 'quelle/gegner.json', JSON.stringify(Object.fromEntries(['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'].map((n) => [n, F[n]]))));
  const gs = (n, x, y, extra = '') => { const g = F[n], k = .68, w = g.w * k, h = g.h * k; return `<svg x="${f1(x - w / 2)}" y="${f1(y + 14 - h)}" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${g.w} ${g.h}" overflow="visible" ${extra}>${g.svg}</svg>`; };
  const gk = (n, c, r, extra) => gs(n, ...tc(c, r), extra);
  const E = [['hoplit', 0, 10], ['zentaur', 2, 10], ['golem', 4, 8], ['amazone', 2, 6], ['hoplit', 1, 4], ['golem', 2, 2], ['talos', 4, 2], ['zentaur', 9, 3], ['minotaur', 11, 3], ['hoplit', 12, 5], ['talos', 10, 7], ['minotaur', 8, 9], ['golem', 8, 11], ['amazone', 10, 11], ['hoplit', 11, 11], ['hoplit', 16, 2], ['zentaur', 18, 4], ['golem', 16, 6], ['hoplit', 15, 8], ['talos', 17, 10], ['amazone', 18, 12]];
  const gegner = E.sort((a, b) => a[2] - b[2]).map((e) => gk(...e)).join('');
  const timg = `<image href="${res.png}" x="-340" y="-10" width="1580" height="680"/>`;
  fs.writeFileSync(D + 'quelle/tuerme-ebene.png', Buffer.from(res.png.split(',')[1], 'base64'));
  let marks = ''; for (const k of BLOCK) { const [c, r] = k.split(',').map(Number); marks += `<rect x="${52 + c * 40}" y="${52 + r * 40}" width="36" height="36" fill="#ff2a6a" fill-opacity=".1" stroke="#ff2a6a" stroke-width="1.4"/>`; }
  let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
  marks += `<path d="${grid}" stroke="#000" stroke-opacity=".3" fill="none"/>`;
  const base = compose({});
  // Mechanik: 4 Zustaende und 2 Spruenge
  const half = (n, c, r, op, col = 'funke') => { const [x, y] = tc(c, r); let o = `<g opacity="${op}">${gs(n, x, y)}</g>`; for (let i = 0; i < 7; i++) o += at(col, Math.round(x + Math.cos(i * .9) * (10 + i * 2.6)), Math.round(y - 14 + Math.sin(i * .9) * (9 + i * 2)), +(1 - i * .08).toFixed(2)); return o; };
  const grp = gk('golem', 9, 11) + gk('hoplit', 10, 11) + gk('talos', 8, 10);
  const zust = [
    ['1 Lädt: acht Runensteinchen füllen sich, Lichtbahn türkis nach drüben', { tor: 'laedt', ladung: 4, enemies: grp }],
    ['2 Geladen: goldener Ring pulsiert, antippen', { tor: 'geladen', enemies: grp }],
    ['3 Umgestellt: Tor und Zielort werden gold, die Bahn zeigt zurück', { tor: 'um', enemies: grp }],
    ['4 Ehrenrunde: die Gruppe löst sich auf und steht wieder bei [8,3]', { tor: 'runde', enemies: gk('golem', 10, 11) + half('hoplit', 12, 11, .45, 'funke-gold') + half('golem', 8, 3, .55, 'funke-gold') + gk('talos', 9, 3) }],
    ['5 Sprung West: Tor zu Tor über den ersten Riss', { tor: 'laedt', enemies: gk('hoplit', 3, 2) + half('golem', 5, 2, .45) + half('hoplit', 8, 3, .6) + gk('golem', 10, 3) }],
    ['6 Sprung Ost: normales Ziel auf der dritten Terrasse', { tor: 'geladen', enemies: gk('golem', 10, 11) + half('hoplit', 12, 11, .45) + half('talos', 15, 2, .6) + gk('hoplit', 17, 2) }],
  ];
  const panels = zust.map(([t, o], i) => { const x = (i % 2) * 1010, y = Math.floor(i / 2) * 700; const svg = compose(o).replace(/<svg [^>]*>/, `<svg x="${x}" y="${y + 40}" width="1000" height="650" viewBox="-40 -10 1000 650" overflow="hidden">`); return `<text x="${x + 12}" y="${y + 29}" font-family="sans-serif" font-size="26" font-weight="700" fill="#fff6a1">${t}</text>${svg}`; }).join('');
  const sheet = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2010 2100" width="2010" height="2100"><rect width="2010" height="2100" fill="#1f333a"/>${panels}</svg>`;
  await shots([
    { svg: compose({ towers: timg, extra: marks }), out: D + 'turm-probe.png', clip: [-10, -10, 920, 680], scale: 1.5 },
    { svg: compose({ enemies: gegner }), out: D + 'gegner-probe.png', clip: [-10, -10, 920, 680], scale: 1.5 },
    { svg: base, out: D + 'vorschau-1280.png', ...view(1280, 800) },
    { svg: base, out: D + 'vorschau-1920.png', ...view(1920, 1080) },
    { svg: base, out: D + 'vorschau-2560.png', ...view(2560, 1440) },
    { svg: base, out: D + 'vorschau-844.png', ...view(844, 390) },
    { svg: compose({ tor: 'um', enemies: gegner, towers: timg }), out: D + 'shots/voll-844.png', ...view(844, 390) },
    { svg: sheet, out: D + 'mechanik.png', clip: [0, 0, 2010, 2100] },
  ], b);
  // Vergleiche
  const src = (f) => `data:image/${f.endsWith('jpg') ? 'jpeg' : 'png'};base64,` + fs.readFileSync(f).toString('base64');
  const X = REPO + 'docs/design/export/';
  let p = await b.newPage({ viewport: { width: 2344, height: 824 } });
  await p.setContent(`<body style="margin:12px;background:#f4ead8;font:700 16px system-ui;display:flex;gap:12px"><img src="${src(X + 'alte-welt/orte-ansicht/runenhain.jpg')}" width="1028" style="align-self:center"><img src="${src(D + 'vorschau-1280.png')}" width="1280" height="800"></body>`);
  await p.screenshot({ path: D + 'vergleich-ort.png' }); await p.close();
  const kar = '/private/tmp/claude-501/s/470520097575/scratchpad/designs/windkreis-r3/v-karawanenrast.png';
  const imgs = [['Karawanenrast', fs.existsSync(kar) ? kar : null], ['Die Runentore (Runde 2)', D + 'vorschau-1280.png'], ['Der Windkreis', X + 'windkreis/r3/vorschau-1280.png'], ['Orogas klopft', X + 'orogas-klopft/r3/vorschau-1280.png']];
  if (!imgs[0][1]) { const c = X + 'karawanenrast/karawanenrast-scene.svg'; await shots([{ svg: fs.readFileSync(c, 'utf8'), out: D + 'shots/kara.png', ...view(1280, 800) }], b); imgs[0][1] = D + 'shots/kara.png'; }
  const row = (w) => `<div style="display:flex;gap:12px;margin-bottom:12px">${imgs.map(([t, f]) => `<figure style="margin:0"><img src="${src(f)}" width="${w}" height="${w * .625}" style="display:block"><figcaption>${t}</figcaption></figure>`).join('')}</div>`;
  p = await b.newPage({ viewport: { width: 2630, height: 700 } });
  await p.setContent(`<body style="margin:12px;background:#f4ead8;font:700 16px system-ui">${row(640)}${row(320)}</body>`); await p.screenshot({ path: D + 'vergleich.png', fullPage: true }); await p.close();
  console.log('Türme', towers.length, 'Bauplätze', FREE.length, 'Gegner', E.length);
} finally { await b.close(); srv.close(); }
