// B-381b: erzeugt src/scenes/insel-art.js aus dem Export des designers (docs/design/export/weltebenen/figures/).
// Aufruf: node scripts/design-insel.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dir = `${root}docs/design/export/weltebenen/figures/`;
const read = (f) => fs.readFileSync(dir + f, 'utf8');
const inner = (f) => read(f).replace(/<\/?svg[^>]*>/g, '').replace(/>\s+</g, '><').trim();
const box = (f) => read(f).match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);

const marker = {};
for (const k of ['unerreicht', 'ziel', 'sammeln', 'bonus', 'event']) marker[k] = inner(`marker-${k}.svg`);
const rahmen = { inhalt: inner('rahmen-insel.svg'), ecke: box('rahmen-insel-ecke.svg'), kanteH: box('rahmen-insel-kante-h.svg'), kanteV: box('rahmen-insel-kante-v.svg') };

fs.writeFileSync(`${root}src/scenes/insel-art.js`, `// Insel-Optik (B-381b): Ortsmarker, Fortschrittsschild, Pergamentrahmen. Erzeugt mit node scripts/design-insel.mjs,
// Quelle docs/design/export/weltebenen/figures/. Reines Datenmodul (SVG-Ausschnitte für parseFigure), nicht von Hand ändern.
export const INSEL_MARKER = ${JSON.stringify(marker, null, 1)};
export const INSEL_SCHILD = ${JSON.stringify(inner('schild-fortschritt.svg'))};
export const INSEL_SCHILD_BOX = ${JSON.stringify(box('schild-fortschritt.svg'))};
export const INSEL_RAHMEN = ${JSON.stringify(rahmen, null, 1)};
`);
