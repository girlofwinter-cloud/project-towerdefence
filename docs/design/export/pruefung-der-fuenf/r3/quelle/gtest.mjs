import { chromium } from '/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs';
import { gott, NAMES } from './gods.mjs';
let o = '<rect width="760" height="540" fill="#cdbfe0"/>';
['stein', 'prueft', 'freund'].forEach((st, j) => NAMES.forEach((n, i) => { o += `<g transform="translate(${80 + i * 148} ${164 + j * 174})">${gott(n, st)}</g>`; }));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1520, height: 1080 } });
await p.setContent(`<body style="margin:0"><svg width="1520" height="1080" viewBox="0 0 760 540">${o}</svg></body>`); await p.screenshot({ path: '../shots/gods.png' }); await b.close();
