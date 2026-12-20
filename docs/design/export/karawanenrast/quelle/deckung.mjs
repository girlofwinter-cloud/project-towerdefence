import fs from 'fs';
import { chromium } from '/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs';
const D = new URL('../', import.meta.url).pathname;
const b = await chromium.launch(); const p = await b.newPage();
const url = 'data:image/png;base64,' + fs.readFileSync(D + 'export/turm-probe.png').toString('base64');
const res = await p.evaluate(async (url) => { const im = new Image(); im.src = url; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
  const sh = (n, x0, y0, x1, y1) => { const X0 = (x0 + 340) * 2, Y0 = (y0 + 10) * 2, W = (x1 - x0) * 2, H = (y1 - y0) * 2; const d = x.getImageData(X0, Y0, W, H).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) k++; return [n, Math.round(100 * k / (W * H))]; };
  return [sh('Steinhand mit Fingern', 566, 244, 746, 430), sh('Grosszelt', 50, 250, 130, 330), sh('Oase', 396, 484, 542, 580), sh('Felsbogen', 236, 188, 304, 300), sh('Obelisk', 806, 326, 860, 456), sh('Krug', 244, 330, 330, 412), sh('Haendlerzelt', 410, 90, 490, 170), sh('Krebs', 770, 90, 850, 170), sh('Saeule', 770, 540, 850, 600), sh('Treppe', 50, 400, 140, 490)]; }, url);
console.log(JSON.stringify(res)); await b.close();
