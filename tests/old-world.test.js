import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { OLD_WORLD_ISLAND, WORLDS_ATLAS, WORLD_ROUTE, MAPS } from '../src/config.js';
import { routeOfMap } from '../src/progress.js';
import { nightmareRoute, sanitizeProgress } from '../src/progress.js';
import { parseFigure } from '../src/svg-figure.js';
import { campaignTarget, oldWorldSites, oldWorldWays, worldsView } from '../src/worlds-view.js';

const assets = new URL('../assets/welten/alte-welt/', import.meta.url);
const read = (file) => readFileSync(new URL(file, assets), 'utf8');
const motion = JSON.parse(read('insel-motion.json'));
const oldSeal = (progress, options) => worldsView(progress, options).seals.find(({ id }) => id === OLD_WORLD_ISLAND.id);

test('Die Alte Welt ist im Nebel gesperrt und bei Entdeckung besuchbar', () => {
  const progress = sanitizeProgress({});
  assert.equal(oldSeal(progress).visitable, false);
  assert.equal(oldSeal(progress, { allOpen: true }).visitable, true); // B-387: der Testmodus öffnet auch die Karawanenrast
  assert.equal(oldSeal(progress, { preview: true }).visitable, true);
  const finale = nightmareRoute().at(-1).map;
  const discovered = sanitizeProgress({ maps: {}, nightmare: { [finale]: { bestWave: 10, won: true } } });
  assert.equal(oldSeal(discovered).visitable, true);
  assert.equal(oldSeal(discovered).open, false);
  assert.notEqual(campaignTarget(discovered).world, OLD_WORLD_ISLAND.id);
});

test('Ohne Sieg sind sieben Orte gesperrt, nur die Karawanenrast liegt frei und ist spielbar (B-387)', () => {
  const sites = oldWorldSites(motion.orte);
  assert.equal(sites.length, 10);
  assert.deepEqual(sites.filter(({ status }) => status === 'locked').length, 9);
  assert.deepEqual(sites.filter(({ clouded }) => !clouded).map(({ id, hint, status, map }) => [id, hint, status, map]),
    [['karawanenrast', 'Spielbar', 'ready', 'caravan']]);
  assert.deepEqual(WORLDS_ATLAS.worlds.find(({ id }) => id === OLD_WORLD_ISLAND.id).route.map(({ map }) => map), ['caravan', 'giants', 'hallen', 'windkreis', 'runentore', 'mondspiegel', 'drei-tore', 'pruefung-der-fuenf', 'orogas', 'sechster-stuhl']);
});

test('Der Insel-Export hat für jeden Ort eine Ebene, eine Plakette und gültige SVG-Kunst', () => {
  const ids = motion.orte.map(({ id }) => id);
  assert.deepEqual([...motion.ebenen].sort(), [...ids].sort());
  assert.deepEqual(Object.keys(OLD_WORLD_ISLAND.plaque.widths).sort(), [...ids].sort());
  const files = ['insel-grund.svg', 'insel-nebel.svg', ...motion.orte.map(({ datei }) => datei)];
  const effects = new Set(['fahne']);
  for (const file of files) {
    const source = read(file);
    assert.doesNotMatch(source, /\bNaN\b/);
    const { all } = parseFigure(source);
    assert.ok(all.length, file);
    assert.ok(all.every((shape) => shape.box.every(Number.isFinite)), file);
    for (const [, effect] of source.matchAll(/data-fx="([^"]+)"/g)) effects.add(effect);
  }
  assert.equal(motion.animationen.length, 27);
  assert.deepEqual(effects, new Set(motion.animationen.map(({ id }) => id)));
});

test('Jeder spielbare Ort hat Lage für Schild, Ring und Fahne, der Ring liegt um die Hand (über dem Schild)', () => {
  assert.deepEqual(Object.keys(OLD_WORLD_ISLAND.playable), Object.keys(OLD_WORLD_ISLAND.maps));
  for (const { at, ring, flag } of Object.values(OLD_WORLD_ISLAND.playable)) {
    for (const point of [at, ring, flag]) assert.equal(point.length, 2);
    assert.ok(ring[1] < at[1]);
  }
});

test('Reiseweg: sieben Stücke zwischen acht Orten, offen nur zum nächsten Ziel, gesperrt zu verdeckten Orten', () => {
  const places = [{ id: 'caravan', status: 'open' }];
  const ways = oldWorldWays(motion.route, motion.orte, places, 'caravan');
  assert.equal(ways.length, 7); // zu Orogas und zum sechsten Stuhl führt kein eigenes Wegstück
  assert.deepEqual(ways.map((way) => way.state), Array(7).fill('locked'));
  motion.orte.slice(1, 8).forEach((site, i) => assert.ok(ways[i].d.endsWith(`${site.x} ${site.y}`)));
});

test('Die Alte Welt hat eigene Route und den Fluch Gluthitze', () => {
  assert.equal(routeOfMap('caravan'), WORLDS_ATLAS.worlds.find(({ id }) => id === OLD_WORLD_ISLAND.id).route);
  assert.equal(routeOfMap('meadow'), WORLD_ROUTE);
  assert.equal(MAPS.caravan.curse, 'heat');
});
