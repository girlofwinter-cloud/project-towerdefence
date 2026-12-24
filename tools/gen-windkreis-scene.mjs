// Der Windkreis (Akt III, B-399): baut src/scenes/windkreis-scene.js aus dem Export des designers
// (docs/design/export/windkreis/r3/). Aufruf: node tools/gen-windkreis-scene.mjs
import fs from 'fs';
const ROOT = new URL('..', import.meta.url).pathname;
const D = `${ROOT}docs/design/export/windkreis/r3/`;
const clean = (s, what) => { if (/[`]|\$\{|\\/.test(s)) throw new Error('Sonderzeichen in ' + what); return s.trim(); };
const json = (name) => JSON.parse(fs.readFileSync(D + name, 'utf8'));
const scene = clean(fs.readFileSync(`${D}windkreis-scene.svg`, 'utf8'), 'Szene');
// Hang hinter allem, damit bei sehr hohen oder breiten Fenstern kein leerer Streifen bleibt
const backed = scene.replace(/(<svg[^>]*>\n?)/, '$1<rect x="-700" y="-320" width="2300" height="1320" fill="#4a8080"/>\n');
let out = `// Der Windkreis (Akt III, B-399; Bauvorlage docs/design/export/windkreis/r3/vorlagen/):
// gemalte Szene (SVG), bewegte Figuren und ihre Plätze vom designer (Zeiten: WIND_MOTION in config.js). Reines Datenmodul, keine Logik.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
// Erzeugt mit tools/gen-windkreis-scene.mjs, nicht von Hand ändern.
export const WIND_SCENE = \`${backed}\`;

export const WIND_FIGURES = {
`;
for (const f of fs.readdirSync(`${D}figures`).sort()) out += `  '${f.replace('.svg', '')}': \`${clean(fs.readFileSync(`${D}figures/${f}`, 'utf8'), f)}\`,\n`;
out += `};\n\n// Plätze (Rahmen-px)\nexport const WIND_POSITIONS = ${JSON.stringify(json('windkreis-positions.json'))};\n`;
fs.writeFileSync(`${ROOT}src/scenes/windkreis-scene.js`, out);
console.log('windkreis-scene.js', out.length);
