import { compose, shots, D, chromium } from './compose.mjs';
const c = compose({ n: 5 });
await shots([[100, -10, 180, 110, 'za'], [680, 260, 110, 90, 'zb'], [700, 390, 130, 90, 'zc'], [830, 500, 260, 170, 'zd'], [-200, 500, 260, 170, 'ze'], [600, 440, 250, 150, 'zf']].map(([x, y, w, h, n]) => ({ svg: c, out: D + `shots/${n}.png`, clip: [x, y, w, h], scale: 4 })));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
const fs = await import('fs');
let h = '<body style="margin:0;display:flex;flex-wrap:wrap;gap:6px;background:#000">';
for (const n of ['za', 'zb', 'zc', 'zd', 'ze', 'zf']) h += `<img style="height:320px" src="data:image/png;base64,${fs.readFileSync(D + `shots/${n}.png`).toString('base64')}">`;
await p.setContent(h); await p.screenshot({ path: D + 'shots/zoom.png', fullPage: true }); await b.close();
