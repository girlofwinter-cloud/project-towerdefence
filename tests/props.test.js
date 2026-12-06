// B-294: Prop-Bibliothek (src/props.js, docs/design/system/props/, Tokens prop.<teil>.tag/.nacht)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createGame } from '../src/game.js';
import { MAPS, PAINTED_PALETTE, PROP_PALETTES, PROP_TOKEN_KEYS } from '../src/config.js';
import { PROPS, PROP_VARIANTS, PROP_MODES, propSvg, propStandalone, propFileName, propTokenValue, propPalette, moveElements, propsSceneSvg, bridgeSvg, PINE, ROUND, BARE, ROCK } from '../src/props.js';
import { parseFigure } from '../src/svg-figure.js';
import { buildPaintedSvg, paletteFor } from '../src/render-painted.js';

const SYSTEM = new URL('../docs/design/system/', import.meta.url);
const TEILE = ['tanne', 'laubbaum', 'kahlbaum', 'fels', 'palme', 'busch', 'farn', 'laterne', 'zaun', 'kristall', 'wellenkringel', 'bruecke', 'schneeinsel', 'eisscholle', 'eisschiff', 'eisloch', 'orca'];
const variantsOf = (name) => [null, ...(PROP_VARIANTS[name] || [])];

test('Bibliothek hat alle freigegebenen Teile samt Eis-Gruppe', () => {
  assert.deepEqual(Object.keys(PROPS).sort(), [...TEILE].sort());
});

test('jedes Teil: nur flache Elemente, keine leeren Farben, keine NaN, in beiden Farbsätzen', () => {
  for (const name of Object.keys(PROPS)) for (const mode of PROP_MODES) for (const variant of variantsOf(name)) {
    const svg = propSvg(name, { mode, variant });
    const label = `${name}@${variant} ${mode}`;
    assert.ok(svg.length > 50, label);
    assert.ok(!/undefined|null|NaN/.test(svg), `${label}: Platzhalter im SVG`);
    assert.ok(!/<(g|use|symbol|defs|image|text)\b/.test(svg), `${label}: nur path/ellipse/circle/rect`);
    assert.ok(parseFigure(svg).all.length >= 1, `${label}: von parseFigure lesbar`);
  }
});

test('Varianten: @schnee setzt Schneekappen, @augen Augen; unbekannte Variante und Teile werfen', () => {
  const pal = propPalette('tag', 'schnee');
  assert.equal(pal.snow, PROP_PALETTES.tag.snowCap);
  assert.notEqual(propSvg('tanne', { variant: 'schnee' }), propSvg('tanne'));
  assert.ok(propSvg('tanne', { variant: 'schnee' }).includes(`fill="${pal.snow}"`));
  assert.ok(!propSvg('tanne').includes(PROP_PALETTES.tag.snowCap), 'ohne Variante keine Schneekappe');
  assert.ok(propSvg('kahlbaum', { variant: 'augen' }).includes(`fill="${PROP_PALETTES.tag.eye}"`));
  assert.ok(!propSvg('kahlbaum').includes(PROP_PALETTES.tag.eye));
  assert.throws(() => propSvg('palme', { variant: 'schnee' }), /Variante/);
  assert.throws(() => propSvg('gibtsnicht'), /Unbekanntes Teil/);
  assert.throws(() => propPalette('mittag'), /Farbsatz/);
});

test('Laterne: Lichthof nur bei Nacht', () => {
  assert.ok(!propSvg('laterne', { mode: 'tag' }).includes('rgba(255,226,122'));
  assert.ok(propSvg('laterne', { mode: 'nacht' }).includes(PROP_PALETTES.nacht.lampGlow));
});

test('Farbsätze: Tag = Wiese (PAINTED_PALETTE), Nacht = Nachtfriedhof', () => {
  const night = MAPS.graveyard.theme.painted;
  for (const k of ['pine', 'trunk', 'round', 'rock', 'bridge']) assert.deepEqual(PROP_PALETTES.tag[k], PAINTED_PALETTE[k], `tag.${k}`);
  assert.equal(PROP_PALETTES.tag.fruit, PAINTED_PALETTE.fruit);
  for (const k of ['pine', 'trunk', 'round', 'rock', 'fruit']) assert.deepEqual(PROP_PALETTES.nacht[k], night[k], `nacht.${k}`);
});

test('Tokens prop.<teil>.tag/.nacht in tokens.json passen zu PROP_PALETTES, TOKENS.md und tokens.css bleiben gültig', () => {
  const t = JSON.parse(fs.readFileSync(new URL('tokens.json', SYSTEM), 'utf8'));
  const byName = Object.fromEntries(t.prop.tokens.map((x) => [x.name, x.value]));
  for (const teil of Object.keys(PROP_TOKEN_KEYS)) for (const mode of PROP_MODES) {
    assert.equal(byName[`prop.${teil}.${mode}`], propTokenValue(teil, mode), `prop.${teil}.${mode}`);
  }
  assert.equal(t.prop.tokens.length, Object.keys(PROP_TOKEN_KEYS).length * 2, 'keine verwaisten Tokens');
  // jedes Teil hat ein Token (farn teilt sich busch)
  for (const name of Object.keys(PROPS)) assert.ok(PROP_TOKEN_KEYS[name === 'farn' ? 'busch' : name], `Token für ${name}`);
  const md = fs.readFileSync(new URL('TOKENS.md', SYSTEM), 'utf8');
  assert.ok(md.includes('`prop.tanne.tag`'), 'TOKENS.md erzeugt (node scripts/design-tokens.mjs)');
  assert.ok(!fs.readFileSync(new URL('tokens.css', SYSTEM), 'utf8').includes('--prop.'), 'keine Punkte in CSS-Namen');
});

test('props/*.svg stimmen mit src/props.js überein (gleichzeitig ändern, node scripts/design-props.mjs)', () => {
  const dir = new URL('props/', SYSTEM);
  const want = [];
  for (const name of Object.keys(PROPS)) for (const variant of variantsOf(name)) {
    const file = `${propFileName(name, variant)}.svg`;
    want.push(file);
    assert.equal(fs.readFileSync(new URL(file, dir), 'utf8'), propStandalone(name, { variant }), file);
  }
  assert.deepEqual(fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort(), want.sort(), 'keine fremden SVG-Dateien');
  const readme = fs.readFileSync(new URL('README.md', dir), 'utf8');
  for (const name of Object.keys(PROPS)) assert.ok(readme.includes(`\`${name}\``), `README nennt ${name}`);
});

test('Sichtfeld und Fußpunkt: Fußpunkt liegt im Sichtfeld', () => {
  for (const [name, { box, foot }] of Object.entries(PROPS)) {
    assert.ok(foot[0] >= box[0] && foot[0] <= box[0] + box[2] && foot[1] >= box[1] && foot[1] <= box[1] + box[3], name);
  }
});

test('Szenen-Export: moveElements verschiebt und skaliert Pfade, Kreise, Rechtecke, Strichstärke', () => {
  const s = '<path d="M1 2 L3 4 Q5 6 7 8 H9 V10 Z" stroke-width="2"/><circle cx="1" cy="2" r="3"/><rect x="0" y="1" width="4" height="5" rx="1"/><ellipse cx="2" cy="3" rx="4" ry="5" stroke-dasharray="2 4"/>';
  const out = moveElements(s, 10, 20, 2);
  assert.ok(out.includes('d="M12 24L16 28Q20 32 24 36H28V40Z"'), out);
  assert.ok(out.includes('stroke-width="4"') && out.includes('<circle cx="12" cy="24" r="6"/>'));
  assert.ok(out.includes('x="10" y="22" width="8" height="10" rx="2"'));
  assert.ok(out.includes('stroke-dasharray="4 8"'));
  assert.equal(moveElements(s, 0, 0, 1).replace(/\s/g, ''), s.replace(/\s/g, '').replace('rx="1"', 'rx="1"'), 'Identität ohne Versatz');
  // relative Befehle werden nur skaliert, ein erstes m gilt als absolut
  assert.ok(moveElements('<path d="m1 1 l2 3 q1 1 2 2z"/>', 10, 20, 2).includes('d="m12 22l4 6q2 2 4 4z"'));
  assert.throws(() => moveElements('<g><path d="M0 0"/></g>', 1, 1), /nicht erlaubt/);
  assert.throws(() => moveElements('<use href="#a"/>', 1, 1), /nicht erlaubt/);
});

test('Szenen-Export: ganze Szene aus Teilen ohne <use>/<g>/transform, Fußpunkt steht auf der Zielstelle', () => {
  const items = [{ name: 'tanne', x: 100, y: 200, scale: 0.5 }, { name: 'palme', x: 300, y: 220 }, { name: 'fels', x: 50, y: 60, variant: 'schnee' }, { name: 'orca', x: 400, y: 100 }, { name: 'bruecke', x: 500, y: 500 }];
  const svg = propsSceneSvg(items, [0, 0, 600, 600], { mode: 'nacht' });
  assert.ok(svg.startsWith('<svg') && svg.includes('viewBox="0 0 600 600"'));
  assert.ok(!/<(use|g|symbol)\b|transform=/.test(svg));
  const n = items.reduce((a, i) => a + parseFigure(propSvg(i.name, { mode: 'nacht', variant: i.variant })).all.length, 0);
  assert.equal(parseFigure(svg).all.length, n, 'jedes Element einzeln erhalten');
  // Schatten-Ellipse der Tanne: Fußpunkt (36, 92) landet auf (100, 200), Radius halbiert
  assert.ok(svg.includes('<ellipse cx="100" cy="200" rx="11" ry="2.5"'), 'Fußpunkt der Tanne');
  assert.throws(() => propsSceneSvg([{ name: 'tanne', x: 0, y: 0, variant: 'augen' }], [0, 0, 1, 1]), /Variante/);
});

test('Wiese baut Tanne, Laubbaum, Fels und Brücke aus src/props.js (Zeichnung unverändert)', () => {
  const state = createGame({ mapId: 'meadow' });
  const svg = buildPaintedSvg(state, { look: 'normal' });
  const c = paletteFor('meadow');
  assert.ok(svg.includes(PINE.svg(c)) && svg.includes(ROUND.svg(c)) && svg.includes(ROCK.svg(c)), 'Formen aus props.js im Bild');
  assert.ok(svg.includes(bridgeSvg(c)), 'Brücke aus props.js im Bild');
  // Wiese und Prop-Tag-Satz zeichnen dieselbe Tanne
  assert.equal(propSvg('tanne'), PINE.svg({ ...PAINTED_PALETTE, snow: null }));
  assert.equal(propSvg('kahlbaum'), BARE.svg({ ...PAINTED_PALETTE, ...{ pine: PROP_PALETTES.tag.pine, trunk: PROP_PALETTES.tag.trunk }, eyes: false }));
});
