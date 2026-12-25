import { createRequire } from 'module';
export const { chromium } = createRequire('/Users/yuki/project-towerdefence/package.json')('playwright');
export async function shots(jobs, browser) {
  const b = browser || await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) { const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0;overflow:hidden">${j.svg.replace(/viewBox="[^"]*"( width="\d+" height="\d+")?/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out }); }
  await p.close(); if (!browser) await b.close();
}
export const view = (W, H) => { const k = Math.min(H / 640, W / 920); return { clip: [450 - W / k / 2, Math.max(-10, 330 - H / k / 2), W / k, H / k], scale: k }; };
