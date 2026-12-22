import { writeFileSync } from 'node:fs';
import { dailyBadgeSvg, sealSvg } from './daily-badge-art.mjs';
const names = ['funke', 'flamme', 'leuchtfeuer', 'mondlicht'];
for (let t = 1; t <= 4; t++) for (const st of ['reached', 'next', 'locked']) for (const s of [120, 44])
  writeFileSync(`svg/badge-${t}-${names[t-1]}-${st}-${s}.svg`, dailyBadgeSvg(s, t, st, `${names[t-1]}, ${st}`));
writeFileSync('svg/siegel.svg', sealSvg(64, true)); writeFileSync('svg/siegel-leer.svg', sealSvg(64, false));
