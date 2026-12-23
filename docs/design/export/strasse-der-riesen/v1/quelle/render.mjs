import { compose, shots, D } from './compose.mjs';
import { sandSvg } from './sand.mjs';
const view = (W, H) => { const k = H / 660; const vw = W / k; return { clip: [450 - vw / 2, 0, vw, 660], scale: k }; };
const base = compose({});
const jobs = Object.entries({ 1280: [1280, 800], 1920: [1920, 1080], 2560: [2560, 1440], 844: [844, 390] }).map(([n, [W, H]]) => ({ svg: base, out: D + `vorschau/szene-${n}.png`, ...view(W, H) }));
jobs.push({ svg: base, out: D + 'vorschau/voll.png', scale: 1.6 });
jobs.push({ svg: compose({ grid: true }), out: D + 'vorschau/raster.png', clip: [-10, -10, 920, 680], scale: 1.4 });
jobs.push({ svg: compose({ sand: sandSvg(12) }), out: D + 'vorschau/szene-1280-sand.png', ...view(1280, 800) });
await shots(jobs);
