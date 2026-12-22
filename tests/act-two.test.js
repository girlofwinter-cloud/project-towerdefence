import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ALVA, MAPS, WORLD_ROUTE, maxWavesFor } from '../src/config.js';
import {
  actTwoTurnPending, canEnterActTwo, isNightmareUnlocked, markActTwoSeen, nextNightmareSite,
  markStoryDue, markStorySeen, nightmareRoute, NIGHTMARE_MAP_ORDER, recordResult, sanitizeProgress,
} from '../src/progress.js';
import { alvaAway, openTalk } from '../src/alva-talk.js';
import { createGame } from '../src/game.js';
import { beforeStory, dueStory, nextStoryPage, readStory, speakerView, storyLine, turnStory } from '../src/story-talk.js';
import { NO_FIGURE, SPEAKERS, WORLD_STORY_ACT2, WORLD_TURN } from '../src/world-story.js';
import { cardView, worldBadges, worldView } from '../src/world-view.js';

const route = WORLD_ROUTE.filter((site) => site.type === 'route');
const first = route[0].map;
const second = route[1].map;
const [nightFirst, nightSecond] = nightmareRoute().map((s) => s.map);
const last = route.at(-1).map;
const actOneWins = () => ({ maps: Object.fromEntries(route.map(({ map }) => [map, { stars: 1 }])) });

test('Akt II öffnet nach einem Sieg je Hauptort und der einmaligen Wende', () => {
  const progress = actOneWins();
  delete progress.maps[second];
  assert.equal(actTwoTurnPending(progress), false);
  assert.equal(markActTwoSeen(progress), false);
  assert.equal(turnStory(progress), null);

  progress.maps[second] = { stars: 1 };
  markStoryDue(progress, last);
  assert.equal(dueStory(progress)?.id, last);
  markStorySeen(progress, last, 'after');
  const turn = turnStory(progress);
  assert.equal(turn.title, WORLD_TURN.title);
  assert.equal(storyLine(turn).speaker, WORLD_TURN.speaker);
  assert.equal(turn.pages.join(' '), WORLD_TURN.text);
  while (nextStoryPage(turn)) {
    assert.equal(storyLine(turn).speaker, WORLD_TURN.speaker);
  }
  assert.equal(storyLine(turn).next, 'Zu Akt II');
  assert.equal(canEnterActTwo(progress), false);
  assert.equal(markActTwoSeen(progress), true);
  assert.equal(markActTwoSeen(progress), false);
  const loaded = sanitizeProgress(progress);
  assert.equal(turnStory(loaded), null);
  assert.equal(canEnterActTwo(loaded), true);
  assert.equal(nextNightmareSite(loaded), nightFirst);
});

test('Nur ein Albtraum-Sieg öffnet den folgenden Hauptort', () => {
  const progress = actOneWins();
  markActTwoSeen(progress);
  const result = { mode: 'nightmare', mapId: nightFirst, wave: maxWavesFor(first) };
  recordResult(progress, { ...result, status: 'lost' });
  assert.equal(isNightmareUnlocked(progress, nightSecond), false);
  const blocked = cardView(progress, nightSecond, { act: 2 });
  assert.match(blocked.state, new RegExp(MAPS[nightFirst].name));

  recordResult(progress, { ...result, status: 'won' });
  const loaded = sanitizeProgress(progress);
  assert.equal(isNightmareUnlocked(loaded, nightSecond), true);
  const world = worldView(loaded, { act: 2 });
  assert.equal(world.next, nightSecond);
  assert.equal(world.places.find(({ id }) => id === nightFirst).status, 'done');
  assert.equal(cardView(loaded, nightSecond, { act: 2 }).line, '');
  assert.equal(cardView(loaded, nightFirst).nightmare, null);
});

test('Alte Abzeichen bleiben erhalten und öffnen nach der Wende den gewonnenen Ort und seinen Nachfolger', () => {
  const target = route.at(-2).map;
  const progress = sanitizeProgress({
    ...actOneWins(),
    nightmare: { [target]: { bestWave: maxWavesFor(target), badge: 1 } },
  });
  assert.equal(progress.nightmare[target].badge, 1);
  assert.equal(worldBadges(progress), null);
  assert.equal(isNightmareUnlocked(progress, target), false);
  assert.equal(isNightmareUnlocked(progress, last), false);
  assert.equal(isNightmareUnlocked(progress, target, WORLD_ROUTE, true), true);

  markActTwoSeen(progress);
  assert.equal(isNightmareUnlocked(progress, target), true);
  assert.equal(isNightmareUnlocked(progress, last), true);
  const won = cardView(progress, target, { act: 2 });
  assert.equal(worldBadges(progress).have, 1);
  assert.equal(won.nightmare.badge, 1);
  assert.equal(won.status, 'done');

  // Bonus-Orte öffnen erst nach bonusAfter gewonnenen Albträumen (eigener Test unten), nicht durch Akt-I-Sterne
  for (const { map, type } of WORLD_ROUTE) {
    if (type !== 'route') assert.equal(isNightmareUnlocked(progress, map), false);
  }
});

// ---------- B-331: Reihenfolge in Akt II (Daten: night an WORLD_ROUTE) ----------
const NIGHT = nightmareRoute().map((s) => s.map);
const nightWins = (...ids) => ({
  ...actOneWins(), actTwoSeen: true,
  nightmare: Object.fromEntries(ids.map((id) => [id, { bestWave: maxWavesFor(id), badge: 1, won: true }])),
});
const openNight = (progress, sites = WORLD_ROUTE) => nightmareRoute(sites).map((s) => s.map)
  .filter((id) => isNightmareUnlocked(progress, id, sites, false));
// feste Testfolge: order[i] ist der i-te Ort von Akt II, unabhängig von der Folge in config.js
const withNight = (order) => WORLD_ROUTE.map((s) => (s.type === 'route' ? { ...s, night: order.indexOf(s.map) } : s));
const ROADS = route.map((s) => s.map);

test('B-331 Akt II: Albträume öffnen in der Folge der Daten, Akt I bleibt', () => {
  assert.deepEqual([...NIGHT].sort(), [...ROADS].sort());
  assert.equal(new Set(route.map((s) => s.night)).size, route.length, 'jeder Platz genau einmal');
  assert.deepEqual(ROADS, ['meadow', 'ice', 'volcano', 'graveyard', 'fork', 'mine', 'coast', 'pirates']);
  NIGHT.forEach((id, i) => {
    const progress = nightWins(...NIGHT.slice(0, i));
    assert.equal(nextNightmareSite(progress, WORLD_ROUTE, false), id);
    assert.deepEqual(openNight(progress), NIGHT.slice(0, i + 1));
    if (i + 1 < NIGHT.length) {
      assert.equal(cardView(progress, NIGHT[i + 1], { act: 2 }).state, `Gewinne den Albtraum auf ${MAPS[id].name}.`);
    }
  });
});

test('B-331 Akt II ist der Rückweg (Mensch 14.12.)', () => {
  assert.deepEqual(NIGHT, ['pirates', 'coast', 'mine', 'fork', 'graveyard', 'meadow', 'ice', 'volcano']);
});

test('B-332 Bauern und Zwerge sind unterwegs gefangen und kehren erst beim Fest zurück', () => {
  const captive = (t) => ['bauer', 'zwergenmeister'].includes(t.speaker);
  for (const [id, { before, after }] of Object.entries(WORLD_STORY_ACT2)) {
    assert.equal(before.some(captive), false, `${id} vorher`);
    if (id !== NIGHT.at(-1)) assert.equal(after.some(captive), false, `${id} nachher`);
  }
  assert.ok(WORLD_STORY_ACT2[NIGHT.at(-1)].after.some(captive), 'beim Fest sind sie wieder da');
});

test('B-331 alter Spielstand: gewonnene Albträume bleiben offen', () => {
  const won = [ROADS[0], ROADS[2], ROADS[5]];
  const open = openNight(sanitizeProgress(nightWins(...won)));
  assert.ok(won.every((id) => open.includes(id)));
});

test('B-331 Fackelweg nutzt nur die vorhandenen Wegstücke', () => {
  // Stück i verbindet ROADS[i] und ROADS[i + 1]; die Testfolge geht vor, weit zurück, vor und zum Nachbarn zurück
  const order = [0, 3, 4, 1, 2, 7, 6, 5].map((i) => ROADS[i]);
  const sites = withNight(order);
  const view = (count) => worldView(nightWins(...order.slice(0, count)), { act: 2, route: sites });
  const at = (count) => view(count).segments;
  const L = 'locked', D = 'done', O = 'open';
  assert.deepEqual(at(0), [L, L, L, L, L, L, L]);
  assert.deepEqual(at(1), [O, O, O, L, L, L, L], 'vorwärts über alle Stücke dazwischen');
  assert.equal(view(1).back, false);
  assert.deepEqual(at(3), [D, O, O, O, L, L, L], 'zurück über alle Stücke dazwischen');
  assert.equal(view(3).back, true, 'Striche laufen rückwärts');
  assert.deepEqual(at(8), [D, D, D, D, D, D, D]);
});

// ---------- B-332: Story-Tafeln in Akt II ----------
const talkPages = (talk) => talk.pages.map((text, page) => {
  const line = storyLine({ ...talk, page });
  return { ...line, text };
});
const figureOf = (line) => speakerView(line.speaker, line.mood).src;

const allTiles = () => Object.values(WORLD_STORY_ACT2).flatMap((e) => [...e.before, ...e.after]);

test('B-332 Daten: jeder Ort von Akt II hat Tafeln vorher und nachher mit passendem Sprecher und Bild', () => {
  for (const id of NIGHT) for (const moment of ['before', 'after']) assert.ok(WORLD_STORY_ACT2[id]?.[moment]?.length, `${id} ${moment}`);
  // Ausdruck je Sprecher in Akt II (Bauvorgabe)
  const moods = { karawane: ['ernst', 'reumuetig'], glimmer: ['verflucht', 'schlaefrig'], oger: ['gemuetlich', 'traurig'], nekromantin: ['hoeflich'], kastellanin: ['bedrohlich'] };
  for (const { speaker, mood, text } of allTiles()) {
    assert.ok(SPEAKERS[speaker], speaker);
    if (moods[speaker]) assert.ok(moods[speaker].includes(mood), `${speaker} ${mood}`);
    assert.ok(text.match(/[.!?](?=\s|$)/g).length <= 3, `höchstens 3 Sätze: ${text}`);
    const { src } = speakerView(speaker, mood);
    if (mood === NO_FIGURE || !SPEAKERS[speaker].figures) assert.equal(src, null);
    else assert.ok(fs.existsSync(new URL(`../${src}`, import.meta.url)), src);
  }
});

test('B-332 Tafeln: je Ort einmal, getrennt von Akt I, auch nach dem Laden', () => {
  const progress = { ...actOneWins(), actTwoSeen: true };
  for (const id of NIGHT) {
    markStorySeen(progress, id, 'before');
    const intro = beforeStory(progress, id, 2);
    assert.equal(intro.done, 'Spielen');
    assert.equal(markStorySeen(progress, id, 'before', intro.act), true);
    assert.equal(beforeStory(progress, id, 2), null);
    assert.equal(markStoryDue(progress, id, 2), true);
    const due = dueStory(progress, false, 2);
    assert.equal(due.done, 'Zur Karte');
    assert.equal(due.nextMap, undefined);
    assert.equal(dueStory(progress), null);
    markStorySeen(progress, id, 'after', 2);
    assert.equal(dueStory(progress, false, 2), null);
    assert.equal(markStoryDue(progress, id, 2), false);
  }
  const loaded = sanitizeProgress(progress);
  assert.deepEqual([...loaded.seenNightStory].sort(), [...progress.seenNightStory].sort());
  assert.equal(markStoryDue(loaded, first), true, 'Akt I bleibt unabhängig');
  assert.equal(sanitizeProgress({ nightStoryDue: first }).nightStoryDue, first);
  assert.equal(sanitizeProgress({ nightStoryDue: 'mars' }).nightStoryDue, undefined);
});

test('B-332 alter Stand: gespielte Albträume ohne Vorher-Tafel, Lesen geht immer', () => {
  const played = sanitizeProgress({ ...actOneWins(), actTwoSeen: true, nightmare: { [first]: { bestWave: 3 }, [nightSecond]: { bestWave: 0, badge: 1 } } });
  assert.equal(beforeStory(played, first, 2), null);
  assert.equal(beforeStory(played, nightSecond, 2), null);
  assert.equal(dueStory(played, false, 2), null);
  assert.equal(readStory(played, first, 2).pages.join(' '), WORLD_STORY_ACT2[first].before[0].text);
  assert.ok(readStory(played, nightSecond, 2).pages.join(' ').endsWith(WORLD_STORY_ACT2[nightSecond].after[0].text));
});

test('B-332 mehrere Tafeln eines Zeitpunkts laufen nacheinander mit eigener Stimme', () => {
  const multi = NIGHT.filter((id) => WORLD_STORY_ACT2[id].after.length > 1);
  assert.ok(multi.length);
  for (const id of multi) {
    const progress = {};
    markStoryDue(progress, id, 2);
    const lines = talkPages(dueStory(progress, false, 2));
    assert.deepEqual(lines.map((l) => l.speaker).filter((s, i, all) => s !== all[i - 1]),
      WORLD_STORY_ACT2[id].after.map((t) => t.speaker).filter((s, i, all) => s !== all[i - 1]));
    assert.equal(lines.map((l) => l.text).join(' '), WORLD_STORY_ACT2[id].after.map((t) => t.text).join(' '));
  }
});

test('B-332 Alva fehlt in Albtraum-Spielen von Anfang an bis zur Rettung', () => {
  const { until } = ALVA.away;
  assert.equal(alvaAway(nightWins(), 'nightmare'), true);
  assert.equal(alvaAway(nightWins(...NIGHT.filter((id) => id !== until)), 'nightmare'), true);
  assert.equal(alvaAway(nightWins(until), 'nightmare'), false);
  assert.equal(alvaAway(nightWins(), 'normal'), false);
});

test('B-332 in Akt II (Albtraum) werden keine neuen Gegner erklärt', () => {
  const state = createGame({ mapId: 'meadow', seed: 1, mode: 'nightmare' });
  state.wave = 2;
  assert.equal(openTalk(state, nightWins()), null);
  assert.equal(openTalk(state, nightWins(ALVA.away.until)), null, 'auch nach der Rettung');
  assert.ok(!state.talking);
});

test('B-332 bis zur Rettung spricht keine Tafel Alva, sondern ihre Laterne', () => {
  const rescue = ALVA.away.until;
  const before = Object.entries(WORLD_STORY_ACT2).flatMap(([id, e]) => [...e.before, ...(id === rescue ? [] : e.after)]);
  assert.equal(before.some((t) => t.speaker === 'alva'), false);
  assert.ok(before.some((t) => t.speaker === 'laterne'));
  assert.ok(WORLD_STORY_ACT2[rescue].after.some((t) => t.speaker === 'alva'), 'nach der Rettung spricht sie wieder');
  assert.deepEqual(speakerView('laterne'), { name: 'Alvas Laterne', src: 'assets/sprecher/alva-laterne.svg' });
});

test('B-332 Figuren in Akt II: je Ort die vorgesehene Zeichnung, Akt I unverändert', () => {
  const file = (t) => speakerView(t.speaker, t.mood).src.replace('assets/sprecher/', '').replace('.svg', '');
  const of = (id, moment) => WORLD_STORY_ACT2[id][moment].map(file);
  assert.equal(of('volcano', 'before').at(-1), 'nachtkastellanin');
  assert.equal(speakerView('kastellanin').name, 'Nachtkastellanin');
  assert.deepEqual(of('coast', 'before'), ['oger-traurig']);
  assert.deepEqual(of('ice', 'before'), ['oger-traurig']);
  assert.deepEqual(of('meadow', 'after'), ['oger-gemuetlich']);
  assert.deepEqual(of('ice', 'after'), ['glimmer-verflucht']);
  assert.ok(of('volcano', 'after').includes('glimmer-schlaefrig'));
  for (const [id, moment, mood] of [
    ['pirates', 'after', 'ernst'], ['mine', 'after', 'ernst'], ['fork', 'after', 'reumuetig'],
    ['meadow', 'before', 'reumuetig'], ['volcano', 'before', 'ernst'],
  ]) {
    const tile = WORLD_STORY_ACT2[id][moment].find(({ speaker }) => speaker === 'karawane');
    assert.equal(speakerView(tile.speaker, tile.mood).src, `assets/sprecher/karawanenfuehrerin-${mood}.webp`);
  }
  assert.equal(speakerView('karawane').src, 'assets/sprecher/karawanenfuehrerin-froh.svg');
  assert.equal(speakerView('glimmer').src, 'assets/sprecher/glimmer-schlaefrig.svg');
});

test('Bonus-Orte: Albtraum öffnet in Akt II erst nach bonusAfter gewonnenen Albträumen, nicht durch Akt-I-Sterne', () => {
  const progress = actOneWins();
  markActTwoSeen(progress);
  const bonus = WORLD_ROUTE.filter((s) => s.type === 'special' && NIGHTMARE_MAP_ORDER.includes(s.map));
  assert.ok(bonus.length > 0);
  const main = nightmareRoute();
  for (const site of bonus) {
    assert.equal(isNightmareUnlocked(progress, site.map), false);
    const p = sanitizeProgress(progress);
    for (const s of main.slice(0, site.bonusAfter)) p.nightmare = { ...p.nightmare, [s.map]: { bestWave: maxWavesFor(s.map), won: true } };
    assert.equal(isNightmareUnlocked(p, site.map), true);
  }
});
