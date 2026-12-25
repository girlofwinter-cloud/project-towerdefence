const m = await import('./scene.mjs'); const { wrap } = await import('./lib.mjs'); const q = await import('./q.mjs');
const sc = 800 / 660, w = 1280 / sc;
await q.png(wrap(m.szene() + m.statuen(1)), '../shots/t2.png', [450 - w / 2, 0, w, 660], sc);
