// Montage: Szene + Lichtkreise + Figuren (+ Probe) als eine SVG und PNG je Ansicht
import fs from 'fs';
import { chromium } from '/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs';
const D = new URL('../', import.meta.url).pathname;
const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
const P = JSON.parse(fs.readFileSync(D + 'export/karawanenrast-positions.json'));
const fg = (n, x, y, sc = 1, flip = false) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}">${inner(D + `export/figures/${n}.svg`)}</g>`;
export function compose({ lichtkreise = true, probe = null, grid = false, towers = null } = {}) {
  let o = inner(D + 'export/karawanenrast-scene.svg');
  if (lichtkreise) o += inner(D + 'export/karawanenrast-lichtkreise.svg');
  for (const k of ['feuer', 'wasserglanz', 'palmen', 'kamele', 'laternen', 'wimpel', 'sterne']) for (const [n, x, y, , , fl] of P[k]) o += fg(n, x, y, 1, fl === 'flip');
  if (probe) o += probe;
  if (grid) { for (let c = 0; c <= 20; c++) o += `<path d="M${50 + c * 40} 50V610" stroke="#000" stroke-opacity=".35" stroke-width="1"/>`; for (let r = 0; r <= 14; r++) o += `<path d="M50 ${50 + r * 40}H850" stroke="#000" stroke-opacity=".35" stroke-width="1"/>`; }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
export async function shots(jobs) { // jobs: [{svg, out, clip:[x,y,w,h] in SVG-Einheiten, scale}]
  const b = await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await b.close();
}
if (process.argv[1].endsWith('compose.mjs')) {
  fs.mkdirSync(D + 'render', { recursive: true });
  const svg = compose({}); fs.writeFileSync(D + 'render/montage.svg', svg);
  await shots([{ svg, out: D + 'render/voll.png', scale: 1 }, { svg: compose({ grid: true }), out: D + 'render/voll-grid.png', scale: 1 }]);
}
