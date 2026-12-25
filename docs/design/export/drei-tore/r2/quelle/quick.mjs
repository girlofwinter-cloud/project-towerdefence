import { shots, view, D } from './compose.mjs';
import { compose } from './mech.mjs';
await shots([{ svg: compose(), out: D + 'tmp/v.png', ...view(1280, 800) },
 { svg: compose({ zu: { links: 1, oben: 1 }, seal: { links: 'wirkt', oben: 'leer', rechts: 'leer' } }), out: D + 'tmp/zu.png', ...view(1280, 800) },
 { svg: compose({ proph: ['links', 'oben', 'rechts'] }), out: D + 'tmp/pr.png', ...view(1280, 800) }]);
