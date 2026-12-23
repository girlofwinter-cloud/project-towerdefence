import { compose, shots, D } from './compose.mjs';
const base = compose({ grid: false, top: 1, bottom: 0.5 });
await shots([
  { svg: base, out: D + 'vorschau/z-oben.png', clip: [330, 0, 280, 250], scale: 4 },
  { svg: base, out: D + 'vorschau/z-unten.png', clip: [330, 410, 280, 250], scale: 4 },
  { svg: base, out: D + 'vorschau/z-tempel.png', clip: [740, 90, 290, 420], scale: 3 },
  { svg: base, out: D + 'vorschau/z-links.png', clip: [-10, 40, 260, 300], scale: 3 },
]);
