import fs from 'fs';
import { chromium } from './render.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 800 } });
const src = 'data:image/jpeg;base64,' + fs.readFileSync('/private/tmp/claude-501/s/470520097575/scratchpad/wt/docs/design/export/alte-welt/orte-ansicht/goetterberg.jpg').toString('base64');
await p.setContent(`<body style="margin:0;overflow:hidden"><div style="width:1200px;height:800px;background:url(${src}) 0 -1200px/4000px auto"></div></body>`);
await p.screenshot({ path: '../shots/ref.png' }); await b.close();
