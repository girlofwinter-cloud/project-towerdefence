import { compose, shots, D } from './compose.mjs';
const view = (W, H) => { const k = H / 660, vw = W / k; return { clip: [450 - vw / 2, 0, vw, 660], scale: k }; };
const base = compose({});
const jobs = Object.entries({ 1280: [1280, 800], 1920: [1920, 1080], 2560: [2560, 1440], 844: [844, 390] }).map(([n, [W, H]]) => ({ svg: base, out: D + `vorschau/szene-${n}.png`, ...view(W, H) }));
jobs.push({ svg: base, out: D + 'vorschau/voll.png', scale: 1.4 });
jobs.push({ svg: compose({ pour: 'oben', bottom: 1 }), out: D + 'vorschau/guss-oben.png', clip: [-10, -10, 920, 680], scale: 1.4 });
jobs.push({ svg: compose({ top: 0.34, pour: 'unten' }), out: D + 'vorschau/guss-unten.png', clip: [-10, -10, 920, 680], scale: 1.4 });
await shots(jobs);
