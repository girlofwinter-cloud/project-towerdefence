import fs from 'fs'; import { shots } from './render.mjs';
const D = new URL('../', import.meta.url).pathname;
await import('./scene.mjs');
const svg = fs.readFileSync(D + 'windkreis-scene.svg', 'utf8');
await shots([{ svg, out: D + 'quelle/look.png', clip: [-340, -10, 1580, 680], scale: 1 }]);
