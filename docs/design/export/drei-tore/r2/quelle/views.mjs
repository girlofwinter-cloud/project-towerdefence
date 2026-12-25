import { shots, view, D } from './compose.mjs';
import { compose } from './mech.mjs';
import fs from 'fs';
const gegner = fs.readFileSync(D + 'tmp/gegner.svgfrag', 'utf8');
const tw = `<image href="data:image/png;base64,${fs.readFileSync(D + 'tmp/tuerme.png').toString('base64')}" x="-340" y="-10" width="1580" height="680"/>`;
const base = compose();
await shots([
  { svg: base, out: D + 'vorschau-1280.png', ...view(1280, 800) },
  { svg: base, out: D + 'vorschau-1920.png', ...view(1920, 1080) },
  { svg: base, out: D + 'vorschau-2560.png', ...view(2560, 1440) },
  { svg: compose({ gegner: gegner + tw }), out: D + 'vorschau-844.png', ...view(844, 390) },
  { svg: compose({ gegner }), out: D + 'tmp/z-links.png', clip: [-90, 0, 330, 300], scale: 3 },
  { svg: compose({ gegner }), out: D + 'tmp/z-oben.png', clip: [310, 0, 320, 200], scale: 3 },
  { svg: compose({ zu: { links: 1, oben: 1, rechts: 1 }, seal: { links: 'wirkt', oben: 'leer', rechts: 'leer' } }), out: D + 'tmp/z-zu.png', clip: [-90, 0, 1080, 320], scale: 1.4 },
  { svg: base, out: D + 'tmp/z-unten.png', clip: [-200, 440, 500, 220], scale: 2.4 },
]);
