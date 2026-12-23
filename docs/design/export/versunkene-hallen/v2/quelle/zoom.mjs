import { shots, compose, view } from './render.mjs';
const V = new URL('../vorschau/', import.meta.url).pathname;
await shots([
  { svg: compose(), out: V + 'v1920.png', ...view(1920, 1080) },
  { svg: compose(), out: V + 'v1280.png', ...view(1280, 800) },
  { svg: compose(), out: V + 'v2560.png', ...view(2560, 1440) },
  { svg: compose(), out: V + 'v844.png', ...view(844, 390) },
  { svg: compose({ charge: [1, 1] }), out: V + 'z-oben.png', clip: [360, -10, 220, 230], scale: 4 },
  { svg: compose({ charge: [1, 1] }), out: V + 'z-unten.png', clip: [360, 440, 220, 220], scale: 4 },
  { svg: compose(), out: V + 'z-tempel.png', clip: [740, 100, 340, 440], scale: 2.6 },
  { svg: compose(), out: V + 'z-links.png', clip: [-340, 150, 440, 520], scale: 2 },
  { svg: compose({ pour: 0, charge: [0, 1] }), out: V + 'guss-oben.png', ...view(1280, 800) },
  { svg: compose({ pour: 1, charge: [1, 0] }), out: V + 'guss-unten.png', ...view(1280, 800) },
  { svg: compose({ pour: 0, charge: [0, 1], u: 0.25 }), out: V + 'guss-oben-frueh.png', ...view(844, 390) },
  { svg: compose({ pour: 1, charge: [1, 0], u: 1 }), out: V + 'guss-unten-voll.png', clip: [160, 260, 540, 400], scale: 2 },
]);
