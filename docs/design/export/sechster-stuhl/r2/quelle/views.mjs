import fs from 'fs'; import { shots, view, D, chromium } from './snap.mjs'; import { compose } from './compose.mjs';
const s = compose({});
const b = await chromium.launch();
await shots([[1280, 800], [1920, 1080], [2560, 1440], [844, 390]].map(([w, h]) => ({ svg: s, ...view(w, h), out: D + `vorschau-${w}.png` })), b);
await shots([{ svg: s, clip: [-60, -10, 420, 320], scale: 3, out: D + 'shots/z1.png' }, { svg: s, clip: [200, 200, 500, 320], scale: 3, out: D + 'shots/z2.png' }, { svg: s, clip: [540, 420, 420, 250], scale: 3, out: D + 'shots/z3.png' }], b);
const b64 = (p) => `data:image/${p.endsWith('jpg') ? 'jpeg' : 'png'};base64,` + fs.readFileSync(p).toString('base64');
const W = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/docs/design/export/';
const p = await b.newPage();
async function board(items, cols, cw, out) { await p.setViewportSize({ width: cols * cw, height: 300 }); await p.setContent(`<body style="margin:0;background:#2b1a10;display:grid;grid-template-columns:repeat(${cols},${cw}px);align-items:start;font:700 20px system-ui;color:#fff6e0">${items.map(([l, f]) => `<div style="padding:4px"><div style="padding:5px">${l}</div><img src="${b64(f)}" style="width:${cw - 8}px;display:block"></div>`).join('')}</body>`); await p.screenshot({ path: out, fullPage: true }); }
await board([['Weltkarte: Götterberg', W + 'alte-welt/orte-ansicht/goetterberg.jpg'], ['Der sechste Stuhl (Runde 2)', D + 'vorschau-1280.png']], 2, 800, D + 'vergleich-ort.png');
const wk = W + 'windkreis/r3/', kr = W + 'karawanenrast/';
await shots([{ svg: fs.readFileSync(kr + 'karawanenrast-scene.svg', 'utf8').replace(/^<svg[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1" width="1" height="1">'), ...view(1280, 800), out: D + 'shots/kr.png' }], b);
const pick = (d) => d + (fs.readdirSync(d).find((f) => /^vorschau.*1280.*png$/.test(f)) || fs.readdirSync(d).find((f) => /(vorschau|scene|preview).*png$/i.test(f)));

await board([['Karawanenrast', D + 'shots/kr.png'], ['Der sechste Stuhl', D + 'vorschau-1280.png'], ['Windkreis r3', pick(wk)], ['Orogas klopft r3', W + 'orogas-klopft/r3/vorschau-1280.png']], 2, 640, D + 'vergleich.png');
await b.close();
