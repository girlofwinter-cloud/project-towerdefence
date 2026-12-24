import { compose, shots, vergleich, chromium, D } from './compose.mjs';
const b = await chromium.launch();
await vergleich(b);
await shots([{ svg: compose({ n: 4 }), out: D + 'shots/voll.png' }], b);
await b.close();
