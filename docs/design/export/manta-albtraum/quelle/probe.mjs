// Turm-Probe und Ansichten mit Türmen und Gegnern aus dem Spiel. Aufruf: node probe.mjs
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const require = createRequire('/Users/yuki/project-towerdefence/');
const { chromium } = require('playwright');
const WT = '/private/tmp/claude-501/s/220407900980/scratchpad/wt';
const OUT = new URL('../', import.meta.url).pathname;
const b = await chromium.launch();
const page = await b.newPage();
page.on('console', (m) => console.log('seite:', m.text()));
page.on('pageerror', (e) => console.log('Fehler:', e.message));
await page.route('http://probe/**', (r) => {
  const u = new URL(r.request().url()).pathname;
  if (u === '/') return r.fulfill({ contentType: 'text/html', body: '<style>body{margin:0}canvas{display:block}</style><canvas></canvas>' });
  if (u.startsWith('/src/')) return r.fulfill({ contentType: 'text/javascript', body: readFileSync(WT + u, 'utf8') });
  return r.fulfill({ contentType: 'image/svg+xml', body: readFileSync(OUT + u.slice(1), 'utf8') });
});
await page.goto('http://probe/');
const HOCH = [[1, 1], [2, 1], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3], [3, 3]];
const TOWERS = [[0, 4], [1, 4], [3, 4], [2, 5], [4, 5], [1, 6], [4, 2], [5, 3], [4, 4], [6, 4], [0, 2], [4, 1], [0, 1], [6, 2], [8, 3], [8, 6], [8, 9], [13, 6], [15, 2], [15, 6], [18, 3], [7, 10], [14, 10], [9, 0], [3, 12], [17, 9]];
async function shot(scene, file, W, H, { raster = false, crop = null, units = true } = {}) {
  await page.setViewportSize({ width: W, height: H });
  const res = await page.evaluate(async ({ scene, W, H, raster, crop, units, TOWERS, HOCH }) => {
    const { createGame, buildTower, spawnEnemy } = await import('/src/game.js');
    const { drawTower } = await import('/src/render.js');
    const { drawEnemy } = await import('/src/render-enemies.js');
    const K = 40 / 57, FM = 50;
    let x, y, w, h;
    if (crop) [x, y, w, h] = crop;
    else { const a = W / H; h = 798; w = h * a; if (w < 1140) { w = 1140; h = w / a; } x = 570 - w / 2; y = 399 - h / 2; }
    const txt = await (await fetch('/' + scene)).text();
    const svg = txt.replace(/^<svg([^>]*?) width="[^"]*" height="[^"]*" viewBox="[^"]*"/, `<svg$1 width="${W}" height="${H}" viewBox="${FM + x * K} ${FM + y * K} ${w * K} ${h * K}"`);
    const img = new Image(); img.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); await img.decode();
    const cv = document.querySelector('canvas'); cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    ctx.drawImage(img, 0, 0, W, H);
    const s = W / w;
    ctx.setTransform(s / K, 0, 0, s / K, -x * s, -y * s); // ab hier Spiel-px im Feld
    if (raster) {
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      for (let c = 0; c <= 20; c++) { ctx.beginPath(); ctx.moveTo(c * 40, 0); ctx.lineTo(c * 40, 560); ctx.stroke(); }
      for (let r = 0; r <= 14; r++) { ctx.beginPath(); ctx.moveTo(0, r * 40); ctx.lineTo(800, r * 40); ctx.stroke(); }
      ctx.strokeStyle = '#ff2222'; ctx.lineWidth = 2;
      for (const [c, r] of HOCH) ctx.strokeRect(c * 40 + 2, r * 40 + 2, 36, 36);
    }
    const st = createGame({ mapId: 'manta' });
    st.gold = 1e9;
    let free = 0;
    const { canBuild } = await import('/src/game.js');
    for (let c = 0; c < 20; c++) for (let r = 0; r < 14; r++) if (canBuild(st, c, r).ok) free++;
    const blockedNew = HOCH.filter(([c, r]) => canBuild(st, c, r).ok).length;
    const skipped = [];
    if (units) {
      const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
      TOWERS.forEach(([c, r], i) => { const res = buildTower(st, types[i % 5], c, r); if (!res.ok) skipped.push([c, r, res.reason]); });
      const foes = ['grunt', 'runner', 'tank', 'shielded', 'healer', 'mage', 'boss', 'grunt', 'runner', 'grunt'];
      const places = [[2.5, 8.5], [5.5, 8.5], [7.5, 6], [7.5, 3], [9.5, 3.5], [10.8, 8.5], [13, 7.5], [16.5, 6], [17.5, 2], [0.6, 8.5]];
      st.towers.sort((p, q) => p.row - q.row).forEach((t) => drawTower(ctx, t, false, 1, true));
      places.forEach(([px, py], i) => { spawnEnemy(st, foes[i], 3); const e = st.enemies.at(-1); e.x = px * 40; e.y = py * 40; e.hp = e.maxHp * (0.35 + (i % 3) * 0.3); drawEnemy(ctx, e, 1, st.paths ? st.paths[e.lane] : st.path, true); });
    }
    return { free, blockedNew, skipped };
  }, { scene, W, H, raster, crop, units, TOWERS, HOCH });
  await page.screenshot({ path: OUT + file });
  return res;
}
console.log(JSON.stringify(await shot('manta-albtraum-scene.svg', 'turm-probe-albtraum.png', 1280, 800, { raster: true })));
await shot('manta-normal-neu.svg', 'turm-probe-normal.png', 1280, 800, { raster: true });
await shot('manta-albtraum-scene.svg', 'turm-probe-lager-nacht.png', 900, 800, { raster: true, crop: [-30, 20, 450, 400] });
await shot('manta-normal-neu.svg', 'turm-probe-lager-tag.png', 900, 800, { raster: true, crop: [-30, 20, 450, 400] });
for (const [W, H] of [[1280, 800], [1920, 1080], [2560, 1440], [844, 390]]) await shot('manta-albtraum-scene.svg', `ansicht-${W}x${H}.png`, W, H);
// Kontaktbogen
const data = (f) => 'data:image/png;base64,' + readFileSync(OUT + f).toString('base64');
const cell = (f, t, w) => `<figure style="margin:0;width:${w}px"><img src="${data(f)}" width="${w}"><figcaption>${t}</figcaption></figure>`;
await page.setViewportSize({ width: 1620, height: 900 });
await page.setContent(`<body style="margin:0;background:#111;color:#eee;font:15px Arial;padding:10px;display:flex;flex-wrap:wrap;gap:12px;width:1600px;align-items:flex-start">`
  + cell('ansicht-1280x800.png', 'Albtraum 1280x800', 790) + cell('ansicht-1920x1080.png', 'Albtraum 1920x1080', 790)
  + cell('ansicht-2560x1440.png', 'Albtraum 2560x1440', 790) + cell('ansicht-844x390.png', 'Albtraum 844x390', 790)
  + cell('turm-probe-albtraum.png', 'Turm-Probe Albtraum, Raster, rot = vorgeschlagene Hindernisse', 790) + cell('turm-probe-normal.png', 'Turm-Probe Normal (neuer Stand)', 790)
  + cell('turm-probe-lager-nacht.png', 'Fahrerlager nachts, Türme auf Zelten/Transporter/Matte', 790) + cell('turm-probe-lager-tag.png', 'Fahrerlager Tag', 790) + '</body>');
await page.screenshot({ path: OUT + 'kontaktbogen.png', fullPage: true });
await b.close();
