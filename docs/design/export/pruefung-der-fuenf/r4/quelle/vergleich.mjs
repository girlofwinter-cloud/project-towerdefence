import fs from 'fs';
import { D } from './compose.mjs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const W = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/docs/design/export/';
const u = (f) => 'data:image/' + (f.endsWith('jpg') ? 'jpeg' : 'png') + ';base64,' + fs.readFileSync(f).toString('base64');
const b = await chromium.launch(); const p = await b.newPage();
const label = 'font:700 18px system-ui;color:#2b1a10;padding:6px';
const reihe = async (list, w, out, extra = '') => { await p.setViewportSize({ width: list.length * (w + 9) + 6, height: 300 }); await p.setContent(`<body style="margin:0;background:#f6e8cd;padding:6px"><div style="display:flex;gap:9px">${list.map(([t, f]) => `<div style="width:${w}px"><img src="${u(f)}" style="width:${w}px;height:${Math.round(w * 0.625)}px;object-fit:cover;display:block"><div style="${label}">${t}</div></div>`).join('')}</div>${extra}</body>`); await p.screenshot({ path: D + out, fullPage: true }); };
await reihe([['Runde 1 (alte Karte)', W + 'pruefung-der-fuenf/vorschau-1280.png'], ['Runde 4', D + 'vorschau-1280.png']], 960, 'vergleich-runden.png');
await reihe([['Weltkarte: Goetterberg', W + 'alte-welt/orte-ansicht/goetterberg.jpg'], ['Die Pruefung der Fuenf (Runde 4)', D + 'vorschau-1280.png']], 800, 'vergleich-ort.png');
// Karawanenrast aus ihrer Szene, gleich gerendert
const svg = fs.readFileSync(W + 'karawanenrast/karawanenrast-scene.svg', 'utf8'); const k = 800 / 660;
await p.setViewportSize({ width: 1280, height: 800 }); await p.setContent('<body style="margin:0;overflow:hidden">' + svg.replace(/viewBox="[^"]*"( width="\d+" height="\d+")?/, `viewBox="${450 - 640 / k} 0 ${1280 / k} 660" width="1280" height="800"`)); await p.screenshot({ path: D + 'tmp/kara.png' });
const fern = [['Karawanenrast', D + 'tmp/kara.png'], ['Pruefung der Fuenf (R4)', D + 'vorschau-1280.png'], ['Der Windkreis (R3)', W + 'windkreis/r3/vorschau-1280.png'], ['Orogas klopft (R3)', W + 'orogas-klopft/r3/vorschau-1280.png']].filter(([, f]) => fs.existsSync(f));
await reihe(fern, 394, 'vergleich.png', `<div style="display:flex;gap:6px;margin-top:10px">${fern.map(([, f]) => `<img src="${u(f)}" width="200">`).join('')}</div>`);
console.log(fern.length); await b.close();
