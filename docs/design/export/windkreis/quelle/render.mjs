// mehrere Bilder in einem Browserlauf
export async function shots(jobs) {
  const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
  const b = await chromium.launch();
  try { const p = await b.newPage();
    for (const j of jobs) { const [vx, vy, vw, vh] = j.clip; const W = j.w || Math.round(vw * (j.scale || 1)), H = j.h || Math.round(vh * (j.scale || 1));
      await p.setViewportSize({ width: W, height: H });
      await p.setContent(`<body style="margin:0;overflow:hidden">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${j.clip.join(' ')}" width="${W}" height="${H}"`)}</body>`);
      await p.screenshot({ path: j.out, omitBackground: !!j.alpha }); }
  } finally { await b.close(); }
}
