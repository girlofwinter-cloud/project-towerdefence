import { shots, view } from './render.mjs';
import { compose, D } from './compose.mjs';
await shots([{ svg: compose({ tor: process.argv[2] || 'laedt' }), out: D + 'shots/q1280.png', ...view(1280, 800) }]);
