import fs from 'fs';
import { wrap } from './lib.mjs';
import { szene } from './scene.mjs';
import { shots, view, D } from './render.mjs';
const s = wrap(szene());
await shots([{ svg: s, out: D + 'quelle/z1.png', clip: [50, -10, 450, 320], scale: 2.4 }, { svg: s, out: D + 'quelle/z2.png', clip: [450, -10, 450, 320], scale: 2.4 }, { svg: s, out: D + 'quelle/z3.png', clip: [200, 240, 500, 400], scale: 2 }, { svg: s, out: D + 'quelle/z4.png', ...view(2560, 1440) }]);
