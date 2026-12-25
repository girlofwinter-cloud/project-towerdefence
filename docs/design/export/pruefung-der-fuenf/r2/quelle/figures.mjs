import fs from 'fs';
import { gott, NAMES, GODC, siegel } from './gods.mjs';
import { S, C } from './lib.mjs';
import { N, INK, funke } from './teile.mjs';
import { STUHL, GOTT, TOR } from './layout.mjs';
const D = new URL('../figures/', import.meta.url).pathname;
const save = (n, body, vb = '-340 -10 1580 680') => fs.writeFileSync(D + n + '.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">\n${body}\n</svg>\n`);
for (const n of NAMES) for (const st of ['stein', 'prueft', 'freund']) save(`${n}-${st}`, gott(n, st), '-64 -152 128 166');
NAMES.forEach((n, i) => {
  const s = new S(), [x, y] = STUHL[i], [g, gl] = GODC[n];
  for (const [r, o] of [[24, .18], [17, .28]]) s.circ(x, y - 6, r, gl, { ...N, op: o });
  s.path(`M${x - 8} ${y + 20}V${y - 9}Q${x} ${y - 15} ${x + 8} ${y - 9}V${y + 20}Z`, g, { stroke: INK, sw: 1.6 });
  siegel(s, n, x, y - 5, 1.15, '#fffaf0');
  s.circ(x, y - 27, 4.2, gl, { stroke: INK, sw: 1.6 });
  const tx = 506 + i * 22; s.circ(tx, 138, 7.5, gl, { ...N, op: .6 }); s.circ(tx, 138, 4.6, g, { stroke: INK, sw: 1.4 }); funke(s, tx + 2, 135, .55, '#fffaf0');
  save('fortschritt-' + n, s.toString());
});
