const id = process.argv[2], D = `/private/tmp/claude-501/s/470520097575/scratchpad/designs/${id}-r3/`;
const { compose } = await import(D + 'quelle/compose.mjs'); const { shots, chromium } = await import(D + 'quelle/render.mjs'); const { A } = await import(D + 'quelle/leben.mjs'); const { boden, luft } = await import('./akteure.mjs');
const svg = compose({ enemies: boden(A, 1.3), extra: luft(A, 1.3) });
const Z = id === 'runentore' ? [[-30, 130], [380, 100], [680, 340], [-10, 520]] : [[-70, 280], [260, 240], [40, 520], [840, 380]];
const b = await chromium.launch(); await shots(Z.map(([x, y], i) => ({ svg, out: D + `shots/z${i}.png`, clip: [x, y, 200, 130], scale: 3 })), b);
const p = await b.newPage({ viewport: { width: 1200, height: 780 } }); const fs = await import('fs');
await p.setContent('<body style="margin:0;display:flex;flex-wrap:wrap">' + Z.map((_, i) => `<img width="600" height="390" src="data:image/png;base64,${fs.readFileSync(D + `shots/z${i}.png`).toString('base64')}">`).join('')); await p.screenshot({ path: D + 'shots/zoom.png' }); await b.close();
