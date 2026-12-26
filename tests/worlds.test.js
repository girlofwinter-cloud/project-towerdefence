import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { MAPS, OLD_WORLD_ISLAND, SITE_STATES, WORLD_ROUTE, WORLDS_ATLAS, maxWavesFor } from '../src/config.js';
import { nightmareRoute, sanitizeProgress } from '../src/progress.js';
import { createWorldState } from '../src/screens.js';
import { parseFigure } from '../src/svg-figure.js';
import { campaignStart, campaignTarget, followWorldTarget, oldWorldLabels, worldsView } from '../src/worlds-view.js';

const assets = new URL('../assets/welten/weltebenen/', import.meta.url);
const [home, oldWorld] = WORLDS_ATLAS.worlds;
const win = (id, stars = 1) => ({ bestWave: maxWavesFor(id), stars });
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

test('B-382: Nebel und Entdeckt nutzen den gleichen Zähler, der Testblick schaltet keine Karte frei', () => {
  const progress = sanitizeProgress({ maps: { meadow: win('meadow', 2), xmas: win('xmas') } });
  const fog = worldsView(progress);
  const discovered = worldsView(progress, { preview: true });
  assert.equal(fog.discovered, false);
  assert.equal(fog.seals[1].fog, true);
  assert.equal(discovered.discovered, true);
  assert.equal(discovered.seals[1].fog, false);
  assert.equal(discovered.seals[1].open, false);
  assert.deepEqual(fog.seals.map(({ wins }) => wins), [
    { sum: 1, max: main.length }, { sum: 0, max: 10 }, // Alte Welt: vier Orte bis Windkreis, dazu Runentore, Mondspiegel, Drei Tore, Götterberg
  ]);
  assert.deepEqual(discovered.seals.map(({ wins }) => wins), fog.seals.map(({ wins }) => wins));
  assert.deepEqual(discovered.target, fog.target);
  assert.equal(fog.marker.id, 'ice');
  assert.equal(fog.marker.state, SITE_STATES.next);
  assert.deepEqual(fog.specials.map(({ id, status }) => [id, status]), [
    ['xmas', 'event'], ['race', 'locked'], ['manta', 'locked'],
  ]);
});

test('B-382: Akt II hat Nachtplaketten und nutzt für die Siegel weiterhin die Siege aus Akt I', () => {
  const progress = { maps: fullDay, actTwoSeen: true, nightmare: {} };
  const night = worldsView(progress, { act: 2 });
  const firstNight = nightmareRoute()[0].map;
  assert.equal(night.night, true);
  assert.equal(night.target.map, firstNight);
  assert.equal(night.target.act, 2);
  assert.equal(night.marker.id, firstNight);
  assert.equal(night.seals[0].wins.sum, main.length);
  assert.equal(night.specials.find(({ id }) => id === 'race').status, 'locked');
});

test('B-382: Weiterspielen öffnet das Kartenblatt der Zielwelt und alte Stände starten auf der Insel', () => {
  const legacy = sanitizeProgress({ maps: { meadow: win('meadow', 2) }, lastMap: 'meadow' });
  assert.deepEqual(campaignStart(legacy, { act: 1 }), { act: 1, world: home.id, map: 'meadow' });

  const progress = { maps: fullDay, nightmare: fullNight, actTwoSeen: true };
  const view = worldsView(progress, { worlds: testWorlds });
  assert.equal(view.seals[1].open, true);
  assert.equal(view.seals[1].fog, false);
  assert.deepEqual(view.seals[1].wins, { sum: 0, max: 1 });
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

test('B-382: Kartenwahl bleibt nach allen Siegen erreichbar', () => {
  const progress = { maps: { ...fullDay, meadow: win('meadow', 2) } };
  assert.equal(campaignTarget(progress).mode, 'pick', 'alte Sterne ändern nichts');
  assert.equal(campaignTarget({ maps: fullDay }).mode, 'pick');
  const state = createWorldState({ view: 'welten' });
  let choseMap = false;
  followWorldTarget(state, campaignTarget({ maps: fullDay }), () => assert.fail('Alles ist abgeschlossen'),
    () => { choseMap = true; });
  assert.equal(choseMap, true);
  assert.equal(state.getView(), 'insel');
});

test('Karte der Welten: nur aufgedeckte Orte der Alten Welt tragen ihren Namen', () => {
  const { akt3 } = JSON.parse(readFileSync(new URL('welt2-motion.json', assets), 'utf8'));
  assert.deepEqual(oldWorldLabels(akt3.labels).map(([name]) => name), ['Karawanenrast']);
});

test('Karte der Welten: freigeschaltete Orte der Alten Welt verlieren ihre Wolken wie auf der Insel', () => {
  const locked = worldsView(sanitizeProgress({}), { preview: true }).oldWorld;
  assert.deepEqual(locked, { open: ['karawanenrast'], clouds: [] });
  const open = worldsView(sanitizeProgress({}), { allOpen: true }).oldWorld;
  assert.deepEqual(open.open, ['karawanenrast', 'riesenstrasse', 'hallen', 'runenhain', 'runentore', 'orakel', 'dreitore', 'goetterberg', 'orogas', 'sechsterstuhl']);
  assert.deepEqual(open.clouds, [...OLD_WORLD_ISLAND.playable.riesenstrasse.clouds, ...OLD_WORLD_ISLAND.playable.hallen.clouds, ...OLD_WORLD_ISLAND.playable.runenhain.clouds, ...OLD_WORLD_ISLAND.playable.orakel.clouds, ...OLD_WORLD_ISLAND.playable.dreitore.clouds]);
  const names = oldWorldLabels([['Straße der Riesen'], ['Orakel']], open.open).map(([name]) => name);
  assert.deepEqual(names, ['Straße der Riesen']);
});
