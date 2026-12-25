// Orogas klopft (Akt III, B-399): baut src/scenes/orogas-scene.js aus dem Export des designers
// (docs/design/export/orogas-klopft/r3/, Szene r4). Aufruf: node tools/gen-orogas-scene.mjs
// Die welle-*-Figuren bleiben außen vor: die Druckwelle zeichnet src/painted-orogas.js passend zur Spielzeit.
import fs from 'fs';
const ROOT = new URL('..', import.meta.url).pathname;
const D = `${ROOT}docs/design/export/orogas-klopft/r3/`;
const SCENE = `${ROOT}docs/design/export/orogas-klopft/r4/orogas-klopft-scene.svg`; // r4: Wolkenhirten, ruhiger Horizont
const clean = (s, what) => { if (/[`]|\$\{|\\/.test(s)) throw new Error('Sonderzeichen in ' + what); return s.trim(); };
const pos = JSON.parse(fs.readFileSync(`${D}orogas-klopft-positions.json`, 'utf8'));
let out = `// Orogas klopft (Akt III, B-399; Bauvorlage docs/design/export/orogas-klopft/r3/vorlagen/ und r4/):
// gemalte Szene (SVG), Figuren und ihre Plätze vom designer (Zeiten: OROGAS_MOTION in config.js). Reines Datenmodul, keine Logik.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
// Erzeugt mit tools/gen-orogas-scene.mjs, nicht von Hand ändern.
export const OROGAS_SCENE = \`${clean(fs.readFileSync(SCENE, 'utf8'), 'Szene')}\`;

export const OROGAS_FIGURES = {
`;
for (const f of fs.readdirSync(`${D}figures`).sort().filter((n) => !n.startsWith('welle-'))) out += `  '${f.replace('.svg', '')}': \`${clean(fs.readFileSync(`${D}figures/${f}`, 'utf8'), f)}\`,\n`;
out += `};\n\n// Plätze (Rahmen-px)\nexport const OROGAS_POSITIONS = ${JSON.stringify(pos)};\n`;
fs.writeFileSync(`${ROOT}src/scenes/orogas-scene.js`, out);
console.log('orogas-scene.js', out.length);
