import { shots } from './render.mjs';
import { compose, D } from './compose.mjs';
const svg = compose({ state: 'ansage', charge: 3 });
await shots([{ svg, out: D + 'shots/z-anemor.png', clip: [-60, 40, 340, 260], scale: 2.5 }, { svg: compose({}), out: D + 'shots/z-links.png', clip: [-200, 470, 420, 200], scale: 2.2 }, { svg: compose({}), out: D + 'shots/z-berg.png', clip: [640, -10, 340, 240], scale: 2.5 }, { svg: compose({}), out: D + 'shots/z-mitte.png', clip: [300, 200, 320, 280], scale: 2.6 }]);
