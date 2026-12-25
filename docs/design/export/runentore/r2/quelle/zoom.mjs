import { shots } from './render.mjs';
import { compose, D } from './compose.mjs';
const [tor, ...c] = process.argv.slice(2); const [x, y, w, h, sc] = c.map(Number);
await shots([{ svg: compose({ tor }), out: D + 'shots/zoom.png', clip: [x, y, w, h], scale: sc }]);
