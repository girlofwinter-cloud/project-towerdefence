import fs from 'fs';
import { shots, view, D, chromium } from './compose.mjs';
import { compose } from './mech.mjs';
const gegner = fs.readFileSync(D + 'tmp/gegner.svgfrag', 'utf8');
const tw = `<image href="data:image/png;base64,${fs.readFileSync(D + 'tmp/tuerme.png').toString('base64')}" x="-340" y="-10" width="1580" height="680"/>`;
const base = compose();
const b = await chromium.launch();
await shots([
  { svg: base, out: D + 'vorschau-1280.png', ...view(1280, 800) },
  { svg: base, out: D + 'tmp/vorschau-1920.png', ...view(1920, 1080) },
  { svg: base, out: D + 'tmp/vorschau-2560.png', ...view(2560, 1440) },
  { svg: compose({ gegner: gegner + tw }), out: D + 'vorschau-844.png', ...view(844, 390) },
  { svg: base, out: D + 'tmp/z-links.png', clip: [-100, 300, 250, 360], scale: 3 },
  { svg: base, out: D + 'tmp/z-rechts.png', clip: [800, 270, 200, 390], scale: 3 },
  { svg: base, out: D + 'tmp/z-oben.png', clip: [-10, -10, 470, 240], scale: 2.6 },
  { svg: base, out: D + 'tmp/z-mitte.png', clip: [200, 320, 450, 260], scale: 2.6 },
], b);
const img = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const p = await b.newPage({ viewport: { width: 1928, height: 640 } });
await p.setContent(`<body style="margin:0;background:#2b1a10;font:700 22px system-ui;color:#fff6e0;display:flex;gap:8px"><div>Bisher (Runde 2)<br><img width="960" src="${img('/private/tmp/claude-501/s/470520097575/scratchpad/bau7/docs/design/export/drei-tore/r2/vorschau-1280.png')}"></div><div>Neu (Runde 3, mehr Leben)<br><img width="960" src="${img(D + 'vorschau-1280.png')}"></div></body>`);
await p.screenshot({ path: D + 'vergleich.png' });
await b.close();
