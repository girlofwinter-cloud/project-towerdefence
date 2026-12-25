import { compose, shots, view, D, at, fig } from './compose.mjs';
import fs from 'fs';
const all = (st) => Object.fromEntries(['anemor', 'pyrrheus', 'chionea', 'selandra', 'brontar'].map((n) => [n, st]));
await shots([{ svg: compose({ states: all('prueft') }), out: D + 'shots/prueft.png', ...view(1280, 800) }]);
