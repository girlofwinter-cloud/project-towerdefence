import fs from 'fs';
import { shots, chromium } from './render.mjs';
import { compose, D } from './compose.mjs';
const b = await chromium.launch();
const svg = compose({});
await shots([{ svg, out: D + 'shots/neu-1280.png', clip: [-62, -10, 1024, 640], scale: 1.25 },
  { svg: compose({ state: 'ansage', charge: 2 }), out: D + 'shots/ansage.png', clip: [-62, -10, 1024, 640], scale: 1.25 }], b);
const src = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const p = await b.newPage({ viewport: { width: 2344, height: 824 } });
await p.setContent(`<body style="margin:12px;background:#f4ead8;font:700 16px system-ui;display:flex;gap:12px"><img src="${src(D + 'ort-runenhain.png')}" width="1028" style="align-self:center"><img src="${src(D + 'shots/neu-1280.png')}" width="1280" height="800"></body>`);
await p.screenshot({ path: D + 'vergleich-ort.png' });
await b.close();
