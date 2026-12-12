// B-311c: erzeugt src/scenes/world-scene.js aus dem Export des designers (docs/design/export/weltkarte/).
// Aufruf: node scripts/design-world.mjs   (nur Akt 1; Nacht-Teile kommen mit B-311e)
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dir = `${root}docs/design/export/weltkarte/`;
const inner = (file) => fs.readFileSync(dir + file, 'utf8').replace(/<\/?svg[^>]*>/g, '').replace(/>\s+</g, '><').trim();
const motion = JSON.parse(fs.readFileSync(`${dir}weltkarte-motion.json`, 'utf8'));
const data = JSON.parse(fs.readFileSync(`${dir}data.json`, 'utf8'));

const places = {};
for (const id of [...data.order, ...data.specials, 'frei-insel']) places[id] = inner(`orte/${id}.svg`);
const clouds = {};
for (const id of data.order.slice(1)) clouds[id] = inner(`nebel-${id}.svg`);
const haze = {};
for (const id of data.frei.land) haze[id] = inner(`nebel-${id}.svg`);

const r1 = (n) => Math.round(n * 100) / 100;
const anim = (a, x, y, s) => ({ kind: a.kind, x: r1(x), y: r1(y), s: r1(s), dur: a.dur, delay: a.delay ?? 0,
  parts: [...(a.shade ? [a.shade] : []), ...a.parts].map((p) => ({ d: p.d, f: p.f, s: p.s ?? 'none', w: p.w ?? 0, o: p.o ?? 1 })) });
const anims = motion.animationen.map((a) => anim(a, a.x, a.y, a.s));
for (const o of Object.values(motion.orte)) {
  for (const a of o.animationen ?? []) anims.push(anim(a, o.x + a.x * o.massstab, o.y + a.y * o.massstab, a.s * o.massstab));
}
const route = motion.route.map((r) => ({ from: r.von, to: r.nach, d: r.d, wagon: r.wagen, torches: r.fackeln }));
// Akt II: Nacht-Delta, Nacht-Aufsätze, Fluchwolken, Feuer und Leuchtfeuer
const night = { delta: inner('weltkarte-akt2-delta.svg'), places: {}, clouds: {}, haze: {}, mist: inner('dunst-insel-nacht.svg'), fire: inner('feuer-stoss.svg'), beacon: inner('figures/leuchtfeuer.svg') };
for (const id of [...data.order, ...data.specials]) night.places[id] = inner(`orte/${id}-nacht.svg`);
for (const id of data.order.slice(1)) night.clouds[id] = inner(`fluch-${id}.svg`);
for (const id of data.frei.land) night.haze[id] = inner(`fluch-${id}.svg`);

const str = (o) => JSON.stringify(o, null, 1).replace(/\n\s+(?=[\d\]-])/g, ' ');
fs.writeFileSync(`${root}src/scenes/world-scene.js`, `// Weltkarte „Das Lindenreich“ (B-311c, Akt 1): erzeugt mit node scripts/design-world.mjs, Quelle docs/design/export/weltkarte/.
// Reines Datenmodul (SVG-Ausschnitte für parseFigure), nicht von Hand ändern.
export const WORLD_SCENE = ${JSON.stringify(inner('weltkarte-scene.svg'))};
export const WORLD_PLACES = ${str(places)};
export const WORLD_CLOUDS = ${str(clouds)};
export const WORLD_HAZE = ${str(haze)};
export const WORLD_MIST_ISLE = ${JSON.stringify(inner('dunst-insel.svg'))};
export const WORLD_FIGURES = ${str(Object.fromEntries(['siegesfahne', 'wagen', 'drache'].map((n) => [n, inner(`figures/${n}.svg`)])))};
export const WORLD_NIGHT = ${JSON.stringify(night)};
export const WORLD_WAYS = ${JSON.stringify(route)};
export const WORLD_ANIMS = ${JSON.stringify(anims)};
`);
