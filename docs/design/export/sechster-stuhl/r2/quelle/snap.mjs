import fs from 'fs';
const { chromium } = (await import('module')).createRequire('/Users/yuki/project-towerdefence/package.json')('playwright');
export { chromium };
export const D = new URL('../', import.meta.url).pathname;
export const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const wrap = (body, vb = '-340 -10 1580 680') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="1580" height="680">${body}</svg>`;
export const view = (W, H) => { const k = H / 660; return { clip: [450 - W / k / 2, 0, W / k, 660], scale: k }; };
export async function shots(jobs, browser) {
  const b = browser || await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) { const [x, y, w, h] = j.clip || [-340, -10, 1580, 680], sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0;overflow:hidden;background:#b7a0cf">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out }); }
  await p.close(); if (!browser) await b.close();
}
if (process.argv[2] === 'q') { const s = wrap(inner(D + 'sechster-stuhl-scene.svg')); await shots([{ svg: s, ...view(1280, 800), out: D + 'shots/q.png' }]); }
