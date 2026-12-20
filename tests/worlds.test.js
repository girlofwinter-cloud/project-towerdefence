import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { MAPS, SITE_STATES, STAR_LIVES_SHARE, WORLD_ROUTE, WORLDS_ATLAS, maxWavesFor } from '../src/config.js';
import { nightmareRoute, sanitizeProgress } from '../src/progress.js';
import { createWorldState } from '../src/screens.js';
import { parseFigure } from '../src/svg-figure.js';
import { campaignStart, campaignTarget, followWorldTarget, worldsView } from '../src/worlds-view.js';

const assets = new URL('../docs/design/export/weltebenen/', import.meta.url);
const [home, oldWorld] = WORLDS_ATLAS.worlds;
const maxStars = STAR_LIVES_SHARE.length;
const win = (id, stars = maxStars) => ({ bestWave: maxWavesFor(id), stars });
const main = WORLD_ROUTE.filter(({ type }) => type === 'route');
const fullDay = Object.fromEntries(main.map(({ map }) => [map, win(map)]));
const fullNight = Object.fromEntries(nightmareRoute().map(({ map }) => [map, { won: true }]));
// Bekannte Karte als Test-Route von Akt III. Der echte Atlas enthält bis B-379 noch keine Route dafür.
const testWorlds = [{ ...home, route: home.route.filter(({ map }) => map !== 'manta') },
  { ...oldWorld, route: [{ map: 'manta', type: 'route' }] }];

test('B-382: parseFigure liest Welt-SVGs, Rahmen, Siegel und Marker ohne NaN', () => {
  const files = [...readdirSync(assets).filter((file) => file.endsWith('.svg')),
    ...readdirSync(new URL('figures/', assets)).map((file) => `figures/${file}`)];
  for (const file of files) {
    const source = readFileSync(new URL(file, assets), 'utf8');
    assert.doesNotMatch(source, /\bNaN\b/);
    const { all } = parseFigure(source);
    assert.ok(all.length, file);
    for (const shape of all) {
      assert.ok(shape.box.every(Number.isFinite), file);
      assert.ok(shape.cmds?.every(([, ...values]) =>
        values.every((value) => typeof value === 'boolean' || Number.isFinite(value))) ?? true, file);
    }
  }
});

test('B-382: Nebel und Entdeckt nutzen das gleiche Sternkonto, der Testblick schaltet keine Karte frei', () => {
  const progress = sanitizeProgress({ maps: { meadow: win('meadow', 2), xmas: win('xmas') } });
  const fog = worldsView(progress);
  const discovered = worldsView(progress, { preview: true });
  assert.equal(fog.discovered, false);
  assert.equal(fog.seals[1].fog, true);
  assert.equal(discovered.discovered, true);
  assert.equal(discovered.seals[1].fog, false);
  assert.equal(discovered.seals[1].open, false);
  assert.deepEqual(fog.seals.map(({ stars }) => stars), [
    { sum: 2, max: main.length * maxStars }, { sum: 0, max: maxStars }, // Alte Welt: eine Karte (B-387)
  ]);
  assert.deepEqual(discovered.seals.map(({ stars }) => stars), fog.seals.map(({ stars }) => stars));
  assert.deepEqual(discovered.target, fog.target);
  assert.equal(fog.marker.id, 'ice');
  assert.equal(fog.marker.state, SITE_STATES.next);
  assert.deepEqual(fog.specials.map(({ id, status }) => [id, status]), [
    ['xmas', 'event'], ['race', 'locked'], ['manta', 'locked'],
  ]);
});

test('B-382: Akt II hat Nachtplaketten und nutzt für die Siegel weiterhin die Normalsterne', () => {
  const progress = { maps: fullDay, actTwoSeen: true, nightmare: {} };
  const night = worldsView(progress, { act: 2 });
  const firstNight = nightmareRoute()[0].map;
  assert.equal(night.night, true);
  assert.equal(night.target.map, firstNight);
  assert.equal(night.target.act, 2);
  assert.equal(night.marker.id, firstNight);
  assert.equal(night.seals[0].stars.sum, main.length * maxStars);
  assert.equal(night.specials.find(({ id }) => id === 'race').status, 'locked');
});

test('B-382: Weiterspielen öffnet das Kartenblatt der Zielwelt und alte Stände starten auf der Insel', () => {
  const legacy = sanitizeProgress({ maps: { meadow: win('meadow', 2) }, lastMap: 'meadow' });
  assert.deepEqual(campaignStart(legacy, { act: 1 }), { act: 1, world: home.id, map: 'meadow' });

  const progress = { maps: fullDay, nightmare: fullNight, actTwoSeen: true };
  const view = worldsView(progress, { worlds: testWorlds });
  assert.equal(view.seals[1].open, true);
  assert.equal(view.seals[1].fog, false);
  assert.deepEqual(view.seals[1].stars, { sum: 0, max: maxStars });
  assert.deepEqual(view.target, { map: 'manta', label: 'Weiterspielen', mode: 'next', world: oldWorld.id, act: 3 });

  const state = createWorldState();
  const calls = [];
  state.onChange(({ view }) => calls.push(view));
  state.setView('welten');
  state.setView('insel');
  state.setView('welten');
  followWorldTarget(state, view.target, ({ map, act }) => {
    assert.equal(state.getWorld(), oldWorld.id);
    assert.equal(state.getView(), 'insel');
    assert.equal(MAPS[map].name, 'Manta Bay');
    calls.push([map, act]);
  }, () => assert.fail('Ein Kartenblatt ist verfügbar'));
  assert.deepEqual(calls, ['welten', 'insel', 'welten', 'welten', 'insel', ['manta', 3]]);
  assert.deepEqual(campaignStart({ ...progress, lastMap: 'manta' }, { act: 1, worlds: testWorlds }),
    { world: oldWorld.id, act: 3, map: 'manta' });
});

test('B-382: globales Sammelziel und Kartenwahl bleiben erreichbar', () => {
  const progress = { maps: { ...fullDay, meadow: win('meadow', 2) } };
  assert.equal(campaignTarget(progress).mode, 'collect');
  assert.equal(campaignTarget(progress).map, 'meadow');
  assert.equal(campaignTarget({ maps: fullDay }).mode, 'pick');
  const state = createWorldState({ view: 'welten' });
  let choseMap = false;
  followWorldTarget(state, campaignTarget({ maps: fullDay }), () => assert.fail('Alles ist abgeschlossen'),
    () => { choseMap = true; });
  assert.equal(choseMap, true);
  assert.equal(state.getView(), 'insel');
});
