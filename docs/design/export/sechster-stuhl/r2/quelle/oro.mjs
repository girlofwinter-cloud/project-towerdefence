import fs from 'fs'; import { shots, D } from './snap.mjs';
const svg = fs.readFileSync('/private/tmp/claude-501/s/470520097575/scratchpad/wt/docs/design/export/orogas-klopft/r3/orogas-klopft-scene.svg','utf8');
await shots([{ svg, clip:[640,450,100,110], scale:5, out: D+'shots/oro.png' }]);
