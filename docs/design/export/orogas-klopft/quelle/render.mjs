import { compose, shots, view, D } from './compose.mjs';
const jobs = [[1280, 800], [1920, 1080], [2560, 1440], [844, 390]].map(([W, H]) => ({ svg: compose({ n: 5 }), out: D + `vorschau-${W}.png`, ...view(W, H) }));
jobs.push({ svg: compose({ n: 5 }), out: D + 'shots/voll.png', scale: 1.5 });
await shots(jobs);
