import { shots } from './render.mjs';
import { compose, D } from './compose.mjs';
await shots([{ svg: compose({ state: 'dreht', charge: 0, wind: 'b' }), out: D + 'shots/z-anemor.png', clip: [-60, 20, 320, 280], scale: 2.6 }]);
