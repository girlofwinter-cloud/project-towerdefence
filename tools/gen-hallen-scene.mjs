// Versunkene Hallen (Akt III, Karte 3, "Die Mondwache"): baut src/scenes/hallen-scene.js aus dem Export des designers
// (docs/design/export/versunkene-hallen/v2/). Aufruf: node tools/gen-hallen-scene.mjs
import fs from 'fs';
const ROOT = new URL('..', import.meta.url).pathname;
const D = `${ROOT}docs/design/export/versunkene-hallen/v2/`;
const clean = (s, what) => { if (/[`]|\$\{|\\/.test(s)) throw new Error('Sonderzeichen in ' + what); return s.trim(); };
const scene = clean(fs.readFileSync(`${D}hallen-v2-scene.svg`, 'utf8'), 'Szene');
// Tiefes Wasser hinter allem, damit bei sehr hohen oder breiten Fenstern kein leerer Streifen bleibt
const backed = scene.replace(/(<svg[^>]*>\n?)/, '$1<rect x="-700" y="-320" width="2300" height="1320" fill="#0f3a57"/>\n');
const { _info, ...pos } = JSON.parse(fs.readFileSync(`${D}hallen-v2-positions.json`, 'utf8'));
let out = `// Versunkene Hallen (Akt III, Karte 3, "Die Mondwache"; Bauvorlage docs/design/export/versunkene-hallen/v2/vorlagen/):
// gemalte Szene (SVG), bewegte Figuren und ihre Plätze vom designer. Reines Datenmodul, keine Logik.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
// Erzeugt mit tools/gen-hallen-scene.mjs, nicht von Hand ändern.
export const HALLS_SCENE = \`${backed}\`;

export const HALLS_FIGURES = {
`;
for (const f of fs.readdirSync(`${D}figures`).sort()) out += `  '${f.replace('.svg', '')}': \`${clean(fs.readFileSync(`${D}figures/${f}`, 'utf8'), f)}\`,\n`;
out += `};\n\n// Plätze je Gruppe (Rahmen-px), in Malreihenfolge\nexport const HALLS_POSITIONS = ${JSON.stringify(pos)};\n`;
fs.writeFileSync(`${ROOT}src/scenes/hallen-scene.js`, out);
console.log('hallen-scene.js', out.length);
