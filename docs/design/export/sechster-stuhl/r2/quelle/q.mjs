import { shots, view, D } from './snap.mjs'; import { compose } from './compose.mjs';
await shots([{ svg: compose({}), ...view(1280, 800), out: D + 'vorschau-1280.png' }]);
