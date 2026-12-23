import { compose, shots, D } from './compose.mjs';
const z = compose({}); const A = [['feet', [385, 80, 170, 380], 3], ['kopf', [30, 260, 180, 160], 4.5], ['junktion', [260, 250, 110, 120], 5], ['rumpf', [-300, 90, 400, 350], 2.2], ['hand', [30, 80, 130, 100], 5], ['rechts', [640, 320, 240, 220], 3]];
await shots(A.map(([n, clip, scale]) => ({ svg: z, out: D + `vorschau/zoom-${n}.png`, clip, scale })));
