import fs from 'node:fs';
import { parseFigure } from '../../../../../src/svg-figure.js';
for (const p of process.argv.slice(2)) {
  const s = fs.readFileSync(p, 'utf8');
  const fig = parseFigure(s);
  const tags = {}; (s.match(/<([a-z]+)[ >]/g) || []).forEach((t) => (tags[t] = (tags[t] || 0) + 1));
  console.log(p.split('/').pop(), 'elements', fig.all?.length ?? fig.length ?? Object.keys(fig), 'tags', JSON.stringify(tags), 'NaN', /NaN|undefined/.test(s), 'bytes', s.length);
}
