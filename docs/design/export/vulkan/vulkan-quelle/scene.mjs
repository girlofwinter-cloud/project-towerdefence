// Vulkan neu: Szene bauen. Aufruf: node scene.mjs <szene.svg> <anims.json>
import fs from 'node:fs';
import { Scene } from './lib.mjs';
import { ground, buildPath, riverCl, lava, pools, bridge } from './boden.mjs';
import * as O from './objekte.mjs';
import * as R from './rand.mjs';
export function build() {
  const S = new Scene(); S.anims = []; S.lights = { fackeln: [], glanz: [], lava: [] };
  ground(S);
  const cl = buildPath(S);
  R.hinten(S, cl);
  const rc = riverCl(); lava(S, rc); pools(S);
  R.wasserfall(S);
  bridge(S);
  O.alle(S);
  R.vorn(S, cl);
  S.river = rc;
  return S;
}
import { pathToFileURL } from 'node:url';
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href && process.argv[2]) {
  const S = build();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${S.out.join('\n')}\n</svg>\n`;
  fs.writeFileSync(process.argv[2], svg);
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(S.anims, null, 1));
  if (process.argv[4]) { const B = new Scene(); B.anims = []; B.lights = { fackeln: [], glanz: [], lava: [] }; bridge(B); fs.writeFileSync(process.argv[4], `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${B.out.join('\n')}\n</svg>\n`); }
  console.log('bytes', svg.length, 'anims', S.anims.length);
}
