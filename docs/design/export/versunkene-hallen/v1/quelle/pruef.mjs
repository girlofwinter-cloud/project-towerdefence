// parseFigure + NaN-Prüfung aller SVGs, Kontrast Weg gegen Boden
import fs from 'fs';
const R = process.env.REPO || process.cwd() + '/';
const { parseFigure } = await import(R + 'src/svg-figure.js');
const D = new URL('../', import.meta.url).pathname;
for (const f of ['versunkene-hallen-scene.svg', ...fs.readdirSync(D + 'figures').map((n) => 'figures/' + n)]) {
  const svg = fs.readFileSync(D + f, 'utf8'); const p = parseFigure(svg);
  const tags = (svg.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length;
  if (/NaN|undefined/.test(svg) || /<(g|use|defs)\b|transform=|url\(/.test(svg) || p.all.length !== tags) console.log('FEHLER', f, p.all.length, tags);
}
const L = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const K = (a, b) => ((Math.max(L(a), L(b)) + 0.05) / (Math.min(L(a), L(b)) + 0.05)).toFixed(2);
console.log('Weg/Boden', K('#f4e7c4', '#b6c776'), 'Weg-Mitte/Boden', K('#fff6dc', '#b6c776'), 'Wegrand/Boden', K('#8a6c4c', '#b6c776'), 'Kontur/Boden', K('#2b1a10', '#b6c776'), 'geprueft');
