// B-294: schreibt docs/design/system/props/<teil>[@variante].svg (Tag-Farbsatz) und die Prop-Tokens in tokens.json.
// Aufruf: node scripts/design-props.mjs, danach node scripts/design-tokens.mjs. Quelle der Wahrheit: src/props.js und PROP_PALETTES (src/config.js).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROPS, PROP_VARIANTS, propStandalone, propFileName, propTokenValue } from '../src/props.js';
import { PROP_TOKEN_KEYS } from '../src/config.js';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'design', 'system');
fs.mkdirSync(path.join(dir, 'props'), { recursive: true });
for (const name of Object.keys(PROPS)) {
  for (const variant of [null, ...(PROP_VARIANTS[name] || [])]) {
    fs.writeFileSync(path.join(dir, 'props', `${propFileName(name, variant)}.svg`), propStandalone(name, { variant }));
  }
}
const file = path.join(dir, 'tokens.json');
const t = JSON.parse(fs.readFileSync(file, 'utf8'));
t.prop = {
  note: 'Farbsätze der Prop-Bibliothek (src/props.js, PROP_PALETTES in src/config.js). Wert: <Palettenschlüssel>=<Farben>; ... in Reihenfolge, "-" = keine. Tag = Wiese, Nacht = Nachtfriedhof (Brücke: Moos der Albtraum-Wiese), Eis-Teile haben nur eine Palette.',
  tokens: Object.keys(PROP_TOKEN_KEYS).flatMap((teil) => ['tag', 'nacht'].map((mode) => ({
    name: `prop.${teil}.${mode}`, value: propTokenValue(teil, mode), usage: `Farbsatz ${mode === 'tag' ? 'Tag' : 'Nacht'} für ${teil} (props/${teil}.svg).`,
  }))),
};
fs.writeFileSync(file, JSON.stringify(t, null, 1) + '\n');
console.log('props/*.svg und prop-Tokens geschrieben');
