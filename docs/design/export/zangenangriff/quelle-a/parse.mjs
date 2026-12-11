import fs from 'node:fs';
import { parseFigure } from '/Users/yuki/project-towerdefence/src/svg-figure.js';
const svg = fs.readFileSync(process.argv[2], 'utf8');
const tags = [...svg.matchAll(/<(\w+)/g)].map((m) => m[1]); const c = {}; tags.forEach((t) => (c[t] = (c[t] || 0) + 1));
const els = parseFigure(svg).all;
console.log(c, 'geparst', els.length, 'NaN', (svg.match(/NaN|undefined/g) || []).length);
const bad = svg.match(/<(?!svg|path|ellipse|circle|rect|\/svg)[^>]*>/g); console.log('fremde Tags', bad ? bad.length : 0);
const attrs = new Set([...svg.matchAll(/ ([\w-]+)="/g)].map((m) => m[1])); console.log([...attrs].join(' '));
