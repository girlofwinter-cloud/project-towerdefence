import fs from 'fs';
import { D } from './compose.mjs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const E = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7/docs/design/export/';
const url = (p) => `data:image/${p.endsWith('jpg') ? 'jpeg' : 'png'};base64,${fs.readFileSync(p).toString('base64')}`;
const b = await chromium.launch(); const p = await b.newPage();
async function bild(html, w, h, out) { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<body style="margin:0;background:#f3ead6;font:bold 16px sans-serif;color:#2b1a10">${html}</body>`); await p.waitForLoadState('load'); await p.screenshot({ path: out }); }
const img = (src, x, y, w, t) => `<img src="${url(src)}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px">${t ? `<div style="position:absolute;left:${x}px;top:${y + Math.round(w * .625) + 6}px">${t}</div>` : ''}`;
await bild(`<img src="${url(E + 'alte-welt/orte-ansicht/orakel.jpg')}" style="position:absolute;left:10px;top:10px;width:750px;height:500px"><div style="position:absolute;left:10px;top:516px">Weltkarte: Orakel</div>` + img(D + 'vorschau-1280.png', 770, 10, 800, 'Der Mondspiegel (Runde 2)'), 1580, 545, D + 'vergleich-ort.png');
// Vergleichsbild: Karawanenrast, neu, Windkreis, Orogas (gleich gerendert 1280x800)
const svg = (file) => fs.readFileSync(file, 'utf8');
const inner = (f) => svg(f).replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
const list = [['Karawanenrast', E + 'karawanenrast'], ['Der Mondspiegel', null], ['Der Windkreis', E + 'windkreis/r3'], ['Orogas klopft', E + 'orogas-klopft/r3']];
const shot = [];
for (const [t, dir] of list) {
  let f = null;
  if (!dir) f = D + 'vorschau-1280.png';
  else { for (const n of ['vorschau-1280.png']) if (fs.existsSync(`${dir}/${n}`)) f = `${dir}/${n}`; if (!f) { const s = fs.readdirSync(dir).find((n) => n.endsWith('scene.svg')); if (s) { const q = await b.newPage({ viewport: { width: 1280, height: 800 } }); const k = 800 / 660, w = 1280 / k; await q.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="${450 - w / 2} 0 ${w} 660" width="1280" height="800">${inner(`${dir}/${s}`)}</svg></body>`); f = D + 'shots/kara.png'; await q.screenshot({ path: f }); await q.close(); } } }
  shot.push([t, f]);
}
await bild(shot.map(([t, f], i) => img(f, 10 + (i % 2) * 650, 10 + Math.floor(i / 2) * 430, 640, t)).join('') + shot.map(([t, f], i) => img(f, 10 + i * 325, 880, 315, '')).join(''), 1320, 1090, D + 'vergleich.png');
await b.close();
console.log(shot);
