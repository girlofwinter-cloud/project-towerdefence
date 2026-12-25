import { compose, shots, D } from './compose.mjs';
const [x, y, w, h, sc] = process.argv.slice(2).map(Number);
await shots([{ svg: compose({}), out: D + 'shots/zoom.png', clip: [x, y, w, h], scale: sc }]);
