// Wolkenhirten (Akt III, die drei Götterberg-Karten): schreibt src/scenes/wolkenhirten.js (Figuren und Akteure aus den
// Exporten), setzt die neuen Szenen in die Szenenmodule von Prüfung der Fünf und Sechstem Stuhl ein (Orogas:
// tools/gen-orogas-scene.mjs). Aufruf: node tools/gen-wolkenhirten.mjs
import fs from 'fs';
const ROOT = new URL('..', import.meta.url).pathname;
const E = `${ROOT}docs/design/export/`;
const clean = (s, what) => { if (/[`]|\$\{|\\/.test(s)) throw new Error('Sonderzeichen in ' + what); return s.trim(); };
// [Karten-id, Export-Ordner, Dateiname, Szenen-Konstante im Szenenmodul (null = eigener Generator)]
const MAPS = [
  ['pruefung-der-fuenf', 'pruefung-der-fuenf/r5', 'pruefung-der-fuenf', 'FUENF_SCENE'],
  ['sechster-stuhl', 'sechster-stuhl/r3', 'sechster-stuhl', 'SECHSTER_STUHL_SCENE'],
  ['orogas', 'orogas-klopft/r4', 'orogas-klopft', null],
];
const figures = {}, actors = {};
for (const [id, dir, name, constant] of MAPS) {
  const { leben } = JSON.parse(fs.readFileSync(`${E}${dir}/${name}-positions.json`, 'utf8'));
  // hide ausdrücklich (nur was der Entwurf markiert, zieht sich zurück); der Vogelzug heißt im Modul 'zug'
  actors[id] = leben.map((a) => ({ ...a, art: a.art === 'schwarm' ? 'zug' : a.art, hide: a.hide ?? false }));
  for (const f of fs.readdirSync(`${E}${dir}/figures`).sort()) figures[f.replace(/^volk-|\.svg$/g, '')] = clean(fs.readFileSync(`${E}${dir}/figures/${f}`, 'utf8'), f);
  if (!constant) continue;
  const file = `${ROOT}src/scenes/${id}-scene.js`;
  const svg = clean(fs.readFileSync(`${E}${dir}/${name}-scene.svg`, 'utf8'), 'Szene');
  const js = fs.readFileSync(file, 'utf8');
  const next = js.replace(new RegExp(`(export const ${constant} = \`)[^\`]*\``), (m, head) => `${head}${svg}\``)
    .replaceAll(`export/${dir.slice(0, -1)}${dir.at(-1) - 1}/`, `export/${dir}/`);
  fs.writeFileSync(file, next);
}
let out = `// Wolkenhirten: Figuren und Akteure der drei Götterberg-Karten (Rahmen-px). Reines Datenmodul.
// Erzeugt mit tools/gen-wolkenhirten.mjs, nicht von Hand ändern.
export const VOLK_FIGURES = {
`;
for (const [n, s] of Object.entries(figures)) out += `  '${n}': \`${s}\`,\n`;
out += `};\n\nexport const VOLK_LEBEN = ${JSON.stringify(actors)};\n`;
fs.writeFileSync(`${ROOT}src/scenes/wolkenhirten.js`, out);
console.log('wolkenhirten.js', out.length);
