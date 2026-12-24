import { compose, shots, D, chromium } from './compose.mjs';
const b = await chromium.launch(); const svg = compose({ n: 2 });
await shots([{ svg, out: D + 'shots/zo1.png', clip: [620, -10, 180, 200], scale: 3.5 }, { svg, out: D + 'shots/zo2.png', clip: [660, 260, 420, 220], scale: 2.5 }, { svg, out: D + 'shots/zo3.png', clip: [-200, 300, 420, 320], scale: 2 }, { svg, out: D + 'shots/zo4.png', clip: [80, 30, 420, 200], scale: 2.5 }], b);
await b.close();
