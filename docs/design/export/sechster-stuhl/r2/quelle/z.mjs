import { shots, D } from './snap.mjs'; import { compose } from './compose.mjs'; import fs from 'fs';
const png = 'data:image/png;base64,' + fs.readFileSync(D + 'quelle/tuerme.png').toString('base64');
const t = (i, x, y) => `<svg x="${x - 40}" y="${y - 68}" width="80" height="100" viewBox="${i * 80} 0 80 100" overflow="hidden"><image href="${png}" width="400" height="100"/></svg>`;
const T = [t(0, 350, 270), t(1, 470, 270), t(2, 590, 270), t(3, 350, 430), t(4, 470, 430)].join('');
const st = { anemor: 'ok', pyrrheus: 'ok', chionea: 'ok', selandra: 'ok', brontar: 'ok' };
await shots([{ svg: compose({ st, towers: T, finale: true }), clip: [240, 40, 540, 440], scale: 2, out: D + 'shots/z-ende.png' },
  { svg: compose({}), clip: [560, 420, 90, 90], scale: 6, out: D + 'shots/z-stern.png' },
  { svg: compose({}), clip: [290, 370, 120, 40], scale: 8, out: D + 'shots/z-rune.png' }]);
