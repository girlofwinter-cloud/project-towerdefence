import { compose, shots, D } from './render.mjs';
const svg = compose({});
await shots([{ svg, out: D + 'tmp/voll.png', scale: 1.2 }]);
