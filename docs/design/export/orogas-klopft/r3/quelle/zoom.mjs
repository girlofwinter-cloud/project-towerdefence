import { compose, shots, chromium, D } from './compose.mjs';
const b = await chromium.launch();
await shots([5, 3, 1, 0].map((n) => ({ svg: compose({ n }), out: D + `shots/z${n}.png`, clip: [690, -10, 290, 390], scale: 2 })), b);
const p = await b.newPage({ viewport: { width: 2360, height: 790 } });
const fs = await import('fs'); await p.setContent('<body style="margin:0;display:flex;gap:8px">' + [5, 3, 1, 0].map((n) => `<img src="data:image/png;base64,${fs.readFileSync(D + `shots/z${n}.png`).toString('base64')}">`).join('')); await p.screenshot({ path: D + 'shots/zsheet.png' }); await b.close();
