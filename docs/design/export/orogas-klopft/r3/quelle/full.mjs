import { compose, shots, view, chromium, D } from './compose.mjs';
const b = await chromium.launch();
await shots([{ svg: compose({ n: 4 }), out: D + 'shots/full.png' }, { svg: compose({ n: 4 }), out: D + 'vorschau-844.png', ...view(844, 390) }], b); await b.close();
