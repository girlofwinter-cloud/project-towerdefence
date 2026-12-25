import fs from 'fs'; import { compose, D } from './compose.mjs'; import { shots } from './render.mjs';
const jobs = [['z1', [150, 270, 320, 160]], ['z2', [420, 270, 320, 160]], ['z3', [-60, 340, 260, 230]], ['z4', [180, 380, 560, 240]], ['z5', [700, 180, 340, 320]]];
await shots(jobs.map(([n, clip]) => ({ svg: compose({}), out: D + `quelle/${n}.png`, clip, scale: 3 })));
