// Zangenangriff B "Erntefest im Feld": Szene bauen. Aufruf: node scene.mjs <szene.svg> [anims.json]
import fs from 'node:fs';
import { Scene, rng } from './lib-b.mjs';
import { ground, buildPaths, spuren, dots, blockedSet } from './boden.mjs';
import { muehle, scheune, hainEichen, strohturm, dorfhaus, garbenfeld, buehne, tafeln, marktplatz, apfelbaeume, kuerbisfeld, hof, heuwagen } from './objekte.mjs';
import { randGrund, randObjekte } from './rand.mjs';
import { nachtFarben } from './grade.mjs';
const S = new Scene(); S.anims = [];
ground(S);
randGrund(S);
const P = buildPaths(S);
spuren(S, P);
const blk = blockedSet(); const dr = rng(5);
dots(S, (x, y, pad) => {
  const c = Math.floor((x - 50) / 40), r = Math.floor((y - 50) / 40);
  if (blk.has(c + ',' + r)) return true;
  if (x < 64 && y < 354 && y > -20) return true; // Weizenfeld hat eigene Halme
  if (x < 66 && y > 340) return true; // Wald
  if (x > 856 || y < 46 || y > 612) return dr() < 0.7; // Rand dünner
  for (const L of [P.A, P.B, P.Sh]) for (let i = 0; i < L.length; i += 2) if (Math.abs(L[i].x - x) < 28 + pad && Math.abs(L[i].y - y) < 28 + pad) return true;
  return false;
});
// Feld-Bauten (nach y geordnet, hinten zuerst)
randObjekte(S);
muehle(S); scheune(S); hainEichen(S); strohturm(S); dorfhaus(S);
garbenfeld(S); buehne(S); tafeln(S); marktplatz(S); apfelbaeume(S);
hof(S); kuerbisfeld(S); heuwagen(S);
const svg = nachtFarben(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${S.out.join('\n')}\n</svg>\n`);
fs.writeFileSync(process.argv[2], svg);
if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(S.anims, null, 1));
console.log('bytes', svg.length, 'anims', S.anims.length);
