export const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
export async function shots(jobs, browser) {
  const b = browser || await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) { const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0;overflow:hidden">${j.svg.replace(/viewBox="[^"]*"( width="\d+" height="\d+")?/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out }); }
  await p.close(); if (!browser) await b.close();
}
