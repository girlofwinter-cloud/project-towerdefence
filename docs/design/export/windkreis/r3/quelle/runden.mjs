import fs from 'fs'; import { chromium } from './render.mjs'; import { D } from './compose.mjs';
const src = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const b = await chromium.launch();
try {
  const p = await b.newPage({ viewport: { width: 2596, height: 850 } });
  await p.setContent(`<body style="margin:12px;background:#f4ead8;font:700 18px system-ui;display:flex;gap:12px">` + [['Runde 2', D + '../windkreis-r2/shots/neu-1280.png'], ['Runde 3', D + 'shots/neu-1280.png']].map(([t, f]) => `<figure style="margin:0"><img src="${src(f)}" width="1280" height="800" style="display:block"><figcaption>${t}</figcaption></figure>`).join('') + '</body>');
  await p.screenshot({ path: D + 'vergleich-runden.png' });
} finally { await b.close(); }
