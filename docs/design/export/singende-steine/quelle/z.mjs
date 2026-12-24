import { compose, shots, D } from './render.mjs';
const svg = compose({});
await shots([
 { svg, out: D + 'tmp/z1.png', clip: [-60, -10, 420, 260], scale: 2.6 },
 { svg, out: D + 'tmp/z2.png', clip: [240, 380, 400, 250], scale: 2.6 },
 { svg, out: D + 'tmp/z3.png', clip: [440, -10, 400, 200], scale: 2.6 },
]);
