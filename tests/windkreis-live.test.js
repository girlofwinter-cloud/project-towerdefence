// Der Windkreis live: vierter Ort der Alten Welt (Runenhain), freigeschaltet durch den Sieg in den Versunkenen Hallen.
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
  .find((s) => s.id === 'runenhain');
const won = { bestWave: MAX_WAVES, stars: 1 };

test('Windkreis: öffnet erst nach dem Sieg in den Versunkenen Hallen', () => {
  const before = reached({ caravan: won, giants: won });
  assert.equal(isMapPlayable(before, 'windkreis', false), false);
  assert.equal(site(before).clouded, true);
  const after = reached({ caravan: won, giants: won, hallen: won });
  assert.equal(isMapPlayable(after, 'windkreis', false), true);
  assert.deepEqual([site(after).clouded, site(after).map], [false, 'windkreis']);
  assert.equal(siteAfterResult(after, 'hallen', 'won', false), 'windkreis');
  assert.equal(site(reached(), true).clouded, false, 'alles offen');
});

test('Windkreis: Route, Orts-Knopf, Karte, Musik und Story', () => {
  assert.equal(DRAFT_MAPS.windkreis, undefined);
  assert.ok(MAP_ORDER.includes('windkreis'));
  assert.equal(routeOfMap('windkreis'), routeOfMap('giants'));
  assert.equal(OLD_WORLD_ISLAND.maps.runenhain, 'windkreis');
  assert.equal(MAPS.windkreis.name, 'Der Windkreis');
  assert.equal(MAP_INFO.windkreis.facts.length, 2);
  assert.deepEqual(SOUND.music.byMap.windkreis, SOUND.music.byMap.giants);
  assert.equal(beforeStory(reached(), 'windkreis').voices[0].speaker, 'volk'); // Mensch 25.12.: Ione stellt zuerst das Volk vor
  assert.equal(createGame({ mapId: 'windkreis' }).gold, START_GOLD);
  assert.equal(mapModifiers('windkreis').rewardFactor, MAPS.windkreis.modifiers.rewardFactor);
});
