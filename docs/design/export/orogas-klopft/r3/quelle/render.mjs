import { compose, shots, view, chromium, D } from './compose.mjs';
const b = await chromium.launch(); const n = +(process.argv[2] ?? 4);
await shots([{ svg: compose({ n }), out: D + 'shots/voll.png', ...view(1280, 800) }], b); await b.close();
