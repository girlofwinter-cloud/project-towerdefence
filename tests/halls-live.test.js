// Versunkene Hallen live: dritter Ort der Alten Welt, freigeschaltet durch den Sieg auf der Straße der Riesen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MAPS, DRAFT_MAPS, MAX_WAVES, START_GOLD, OLD_WORLD_ISLAND, OLD_WORLD_ROUTE, SOUND } from '../src/config.js';
import { isMapPlayable, sanitizeProgress, routeOfMap, siteAfterResult, nightmareRoute, MAP_ORDER } from '../src/progress.js';
import { oldWorldSites } from '../src/worlds-view.js';
import { worldView } from '../src/world-view.js';
import { MAP_INFO } from '../src/screens.js';
import { createGame, mapModifiers } from '../src/game.js';
import { beforeStory } from '../src/story-talk.js';

const motion = JSON.parse(readFileSync(new URL('../assets/welten/alte-welt/insel-motion.json', import.meta.url), 'utf8'));
const finale = nightmareRoute().at(-1).map;
const reached = (maps = {}) => sanitizeProgress({ maps, nightmare: { [finale]: { bestWave: 10, won: true } } });
const site = (progress, allOpen = false) => oldWorldSites(motion.orte, worldView(progress, { allOpen, route: OLD_WORLD_ROUTE }).places)
  .find((s) => s.id === 'hallen');
const won = { bestWave: MAX_WAVES, stars: 1 };

test('Versunkene Hallen: öffnen erst nach dem Sieg auf der Straße der Riesen', () => {
  const before = reached({ caravan: won });
  assert.equal(isMapPlayable(before, 'hallen', false), false);
  assert.equal(site(before).clouded, true);
  const after = reached({ caravan: won, giants: won });
  assert.equal(isMapPlayable(after, 'hallen', false), true);
  assert.deepEqual([site(after).clouded, site(after).map], [false, 'hallen']);
  assert.equal(siteAfterResult(after, 'giants', 'won', false), 'hallen');
  assert.equal(site(reached(), true).clouded, false, 'alles offen');
});

test('Versunkene Hallen: Route, Orts-Knopf, Karte, Musik und Story', () => {
  assert.equal(DRAFT_MAPS.hallen, undefined);
  assert.ok(MAP_ORDER.includes('hallen'));
  assert.equal(routeOfMap('hallen'), routeOfMap('giants'));
  assert.equal(OLD_WORLD_ISLAND.maps.hallen, 'hallen');
  assert.equal(MAPS.hallen.name, motion.orte.find((o) => o.id === 'hallen').name);
  assert.equal(MAP_INFO.hallen.facts.length, 2);
  assert.deepEqual(SOUND.music.byMap.hallen, SOUND.music.byMap.caravan);
  assert.equal(beforeStory(reached(), 'hallen').voices[0].speaker, 'chionea');
  assert.equal(createGame({ mapId: 'hallen' }).gold, START_GOLD);
  assert.equal(mapModifiers('hallen').rewardFactor, MAPS.hallen.modifiers.rewardFactor);
});
