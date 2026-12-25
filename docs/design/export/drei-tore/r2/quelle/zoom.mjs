import { shots, D } from './compose.mjs';
import { compose } from './mech.mjs';
await shots([{ svg: compose(), out: D + 'tmp/z-quelle.png', clip: [430, 360, 220, 160], scale: 4 }, { svg: compose(), out: D + 'tmp/z-oben.png', clip: [310, 0, 320, 210], scale: 3 }]);
