import { god } from './gods.mjs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const names = ['anemor', 'pyrrheus', 'chionea', 'selandra', 'brontar']; let o = '';
['stein', 'prueft', 'freund'].forEach((st, j) => names.forEach((n, i) => { o += `<g transform="translate(${75 + i * 150} ${142 + j * 148})">${god(n, st)}</g>`; }));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 750, height: 444 }, deviceScaleFactor: 2.6 });
await p.setContent(`<body style="margin:0;background:#cfe0ea"><svg xmlns="http://www.w3.org/2000/svg" width="750" height="444">${o}</svg></body>`);
await p.screenshot({ path: new URL('../tmp/gods.png', import.meta.url).pathname }); await b.close();
