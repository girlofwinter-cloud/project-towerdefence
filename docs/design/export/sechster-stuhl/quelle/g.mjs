import fs from 'fs';
import { scene, wrap, D } from './gen.mjs';
import { shots } from './shot.mjs';
const svg = wrap(scene());
fs.writeFileSync(D + 'sechster-stuhl-scene.svg', svg);
await shots([{ svg, out: D + 'quelle/_g.png' }]);
