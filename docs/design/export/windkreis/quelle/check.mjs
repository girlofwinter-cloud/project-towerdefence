import fs from 'fs';
import { parseFigure } from '/private/tmp/claude-501/s/470520097575/scratchpad/wt/src/svg-figure.js';
const D = new URL('../', import.meta.url).pathname;
for (const f of ['windkreis-scene.svg', ...fs.readdirSync(D + 'figures').map((n) => 'figures/' + n)]) {
  const s = fs.readFileSync(D + f, 'utf8'); const body = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const n = (body.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length, got = parseFigure(body).all.length;
  const bad = /NaN|undefined|filter=|class=|<use/.test(s);
  if (n !== got || bad) console.log('FEHLER', f, n, got, bad);
  else if (f.endsWith('scene.svg')) console.log('Szene', n, 'Formen, parseFigure', got, Math.round(s.length / 1024), 'KB');
}
console.log('geprüft');
