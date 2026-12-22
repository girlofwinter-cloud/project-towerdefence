// Karawanenrast (B-387): baut src/scenes/caravan-scene.js aus dem Export des designers (docs/design/export/karawanenrast/).
// Aufruf: node tools/gen-karawane-scene.mjs
import fs from 'fs';
const ROOT = new URL('..', import.meta.url).pathname;
const D = `${ROOT}docs/design/export/karawanenrast/`;
const clean = (s, what) => { if (/[`]|\$\{|\\/.test(s)) throw new Error('Sonderzeichen in ' + what); return s.trim(); };
const scene = clean(fs.readFileSync(`${D}karawanenrast-scene.svg`, 'utf8'), 'Szene');
const light = clean(fs.readFileSync(`${D}karawanenrast-lichtkreise.svg`, 'utf8'), 'Lichtkreise');
const pos = JSON.parse(fs.readFileSync(`${D}karawanenrast-positions.json`, 'utf8'));
const figs = {};
for (const f of fs.readdirSync(`${D}figures`).sort()) figs[f.replace('.svg', '')] = clean(fs.readFileSync(`${D}figures/${f}`, 'utf8'), f).replace(/<!--[^>]*-->/g, '');
const r = (n) => Math.round(n * 100) / 100;
let out = `// Karawanenrast (Akt III, B-387; Bauvorlage docs/design/elemente/Karte-Karawanenrast.md): gemalte Szene (SVG), Lichtkreise der Laternen
// und bewegte Figuren vom designer. Quelle docs/design/export/karawanenrast/. Reines Datenmodul, keine Logik.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
// Erzeugt mit tools/gen-karawane-scene.mjs, nicht von Hand ändern.
export const CARAVAN_SCENE = \`${scene}\`;

// 6 Lichtkreise der Laternen (eigene Ebene über dem Boden, unter den Figuren)
export const CARAVAN_LIGHT = \`${light}\`;

export const CARAVAN_FIGURES = {
`;
for (const [k, v] of Object.entries(figs)) out += `  '${k}': \`${v}\`,\n`;
out += `};\n\n// [Figur, x, y, Klasse, Phase in s, gespiegelt (1 = an Fuß gespiegelt)], Rahmen-px, in Malreihenfolge (Feuer, Wasserglanz, Palmen, Kamele, Laternen, Wimpel, Sterne, Dunst)\nexport const CARAVAN_POSITIONS = [\n`;
for (const k of ['feuer', 'wasserglanz', 'palmen', 'kamele', 'laternen', 'wimpel', 'sterne', 'dunst']) {
  for (const [name, x, y, klass, phase, flip] of pos[k]) out += `  ['${name}', ${r(x)}, ${r(y)}, '${klass}', ${r(phase)}, ${flip ? 1 : 0}],\n`;
}
out += `];\n`;
fs.writeFileSync(`${ROOT}src/scenes/caravan-scene.js`, out);
console.log('caravan-scene.js', out.length, Object.keys(figs).length, 'Figuren');
