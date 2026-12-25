import { compose, shots, view, D } from './compose.mjs';
await shots([{ svg: compose({}), out: D + 'shots/voll.png', ...view(1280, 800) }]);
