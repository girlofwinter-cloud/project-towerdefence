// Eiswelt neu: Szene bauen. Aufruf: node scene.mjs <szene.svg> <anims.json> [nm]   (nm = Albtraum-Fassung)
import fs from 'node:fs';
import { Scene, MODE } from './lib.mjs';
import { ground, meereis, buildPath } from './boden.mjs';
import * as O from './objekte.mjs';
import * as R from './rand.mjs';
import { nachtFarben } from './grade.mjs';
import { bodenDelta, objektDelta, nmBewegung } from './nm.mjs';
class Sc extends Scene { add(s) { this.out.push(this.nm ? '\u0001' + s : s); return this; } }
export function build(nm = false) {
  MODE.nm = nm;
  const S = new Sc(); S.anims = [];
  ground(S); meereis(S);
  const cl = buildPath(S);
  R.rand(S, cl);
  if (nm) { S.nm = true; bodenDelta(S, cl); S.nm = false; }
  O.alle(S);
  R.bewegung(S);
  if (nm) { S.nm = true; objektDelta(S); nmBewegung(S); S.nm = false; S.out = S.out.map((e) => (e[0] === '\u0001' ? e.slice(1) : nachtFarben(e))); }
  return S;
}
import { pathToFileURL } from 'node:url';
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href && process.argv[2]) {
  const nm = process.argv[4] === 'nm';
  const S = build(nm);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${S.out.join('\n')}\n</svg>\n`;
  fs.writeFileSync(process.argv[2], svg);
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(S.anims, null, 1));
  console.log('bytes', svg.length, 'anims', S.anims.length);
}
