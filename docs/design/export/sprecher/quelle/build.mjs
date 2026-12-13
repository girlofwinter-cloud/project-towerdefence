import fs from 'node:fs';
import { ogre } from './oger.mjs';
import { necro } from './nekro.mjs';
const out = new URL('..', import.meta.url).pathname;
fs.mkdirSync(out, { recursive: true });
for (const [name, s] of [['oger-gemuetlich', ogre('gemuetlich')], ['oger-boese', ogre('boese')], ['nekromantin-hoeflich', necro('hoeflich')], ['nekromantin-bedrohlich', necro('bedrohlich')]]) {
  if (/NaN|undefined/.test(s)) throw new Error('NaN ' + name);
  fs.writeFileSync(`${out}/${name}.svg`, s);
  console.log(name, s.length);
}
