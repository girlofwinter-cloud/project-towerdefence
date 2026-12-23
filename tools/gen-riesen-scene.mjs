// Straße der Riesen (Akt III, Karte 2): baut src/scenes/giants-scene.js aus dem Export des designers
// (docs/design/export/strasse-der-riesen/v1/). Aufruf: node tools/gen-riesen-scene.mjs
import fs from 'fs';
const ROOT = new URL('..', import.meta.url).pathname;
const D = `${ROOT}docs/design/export/strasse-der-riesen/v1/`;
const clean = (s, what) => { if (/[`]|\$\{|\\/.test(s)) throw new Error('Sonderzeichen in ' + what); return s.trim(); };
const scene = clean(fs.readFileSync(`${D}strasse-der-riesen-scene.svg`, 'utf8'), 'Szene');
const pos = JSON.parse(fs.readFileSync(`${D}strasse-der-riesen-positions.json`, 'utf8'));
const figs = {};
for (const f of fs.readdirSync(`${D}figures`).sort()) figs[f.replace('.svg', '')] = clean(fs.readFileSync(`${D}figures/${f}`, 'utf8'), f).replace(/<!--[^>]*-->/g, '');
let out = `// Straße der Riesen (Akt III, Karte 2, Fassung 1; Bauvorlage docs/design/export/strasse-der-riesen/v1/vorlagen/):
// gemalte Szene (SVG) und bewegte Figuren vom designer. Reines Datenmodul, keine Logik.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
// Erzeugt mit tools/gen-riesen-scene.mjs, nicht von Hand ändern.
export const GIANTS_SCENE = \`${scene}\`;

export const GIANTS_FIGURES = {
`;
for (const [k, v] of Object.entries(figs)) out += `  '${k}': \`${v}\`,\n`;
out += `};\n\n// [Figur, x, y, Klasse, Phase in s, Maßstab], Rahmen-px, in Malreihenfolge\nexport const GIANTS_POSITIONS = [\n`;
for (const [group, list] of Object.entries(pos)) {
  if (group === '_info') continue;
  for (const [name, x, y, klass, phase, scale = 1] of list) out += `  ['${name}', ${x}, ${y}, '${klass}', ${phase}, ${scale}],\n`;
}
out += `];\n`;
fs.writeFileSync(`${ROOT}src/scenes/giants-scene.js`, out);
console.log('giants-scene.js', out.length, Object.keys(figs).length, 'Figuren');
