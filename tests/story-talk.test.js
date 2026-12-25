import { test } from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { storyPages, beforeStory, dueStory, readStory, nextStoryPage, storyLine, speakerView } from '../src/story-talk.js';
import { emptyProgress, sanitizeProgress, markStoryDue, markStorySeen } from '../src/progress.js';
import { SPEAKERS, WORLD_STORY, WORLD_TURN, storyTiles } from '../src/world-story.js';
import { ALVA } from '../src/config.js';
import { cardView } from '../src/world-view.js';

test('B-311d: jeder Text passt satzweise auf Seiten, nichts geht verloren', () => {
  for (const id of Object.keys(WORLD_STORY)) {
    for (const { text } of ['before', 'after'].flatMap((m) => storyTiles(id, m))) {
      const pages = storyPages(text);
      assert.equal(pages.join(' '), text, id);
      for (const page of pages) assert.ok(page.length <= ALVA.story.pageMax, `${id}: ${page.length}`);
    }
  }
});

test('B-311d: Tafel vor dem Start und nach dem Sieg erscheint je Ort nur einmal', () => {
  const p = emptyProgress();
  const intro = beforeStory(p, 'meadow');
  while (nextStoryPage(intro));
  assert.equal(storyLine(intro).next, 'Spielen');
  markStorySeen(p, 'meadow', 'before');
  assert.equal(beforeStory(p, 'meadow'), null);

  assert.equal(dueStory(p), null);
  markStoryDue(p, 'meadow');
  assert.equal(dueStory(sanitizeProgress(p)).id, 'meadow'); // übersteht Neuladen
  markStorySeen(p, 'meadow', 'after');
  assert.equal(dueStory(p), null);
  assert.equal(markStoryDue(p, 'meadow'), false);
});

test('B-311d: alte Spielstände laden, gespielte Orte erzählen nichts automatisch, Lesen geht immer', () => {
  const old = sanitizeProgress({ maps: { meadow: { bestWave: 20, stars: 2 }, ice: { bestWave: 4, stars: 0 } }, seenStory: 'kaputt', storyDue: 'nirgends' });
  assert.equal(beforeStory(old, 'meadow'), null);
  assert.equal(beforeStory(old, 'ice'), null);
  assert.equal(dueStory(old), null);
  assert.equal(readStory(old, 'meadow').pages.join(' '), `${WORLD_STORY.meadow.before} ${WORLD_STORY.meadow.after}`);
  assert.equal(readStory(old, 'ice').pages.join(' '), WORLD_STORY.ice.before);
});

const ROOT = new URL('..', import.meta.url);
const speakersOf = (talk) => talk.pages.map((_, page) => storyLine({ ...talk, page }).speaker);

test('Story-Stimmen: jede Tafel hat genau einen Sprecher, die Verteilung stimmt, Bilddateien sind da', () => {
  const route = ['meadow', 'ice', 'volcano', 'graveyard', 'fork', 'mine', 'coast', 'pirates'];
  const told = route.map((id) => ['before', 'after'].map((m) => WORLD_STORY[id].voices?.[m]?.speaker ?? 'alva'));
  assert.deepEqual(told, [['alva', 'karawane'], ['oger', 'alva'], ['glimmer', 'glimmer'], ['nekromantin', 'alva'],
    ['alva', 'bauer'], ['zwergenmeister', 'oger'], ['alva', 'nekromantin'], ['nekromantin', 'alva']]);
  for (const id of Object.keys(WORLD_STORY)) {
    for (const moment of ['before', 'after']) {
      const p = emptyProgress();
      markStoryDue(p, id);
      const real = moment === 'before' ? beforeStory(emptyProgress(), id) : dueStory(p);
      const tiles = storyTiles(id, moment);
      assert.deepEqual(real.pages, tiles.flatMap((t) => storyPages(t.text)));
      assert.deepEqual(speakersOf(real), tiles.flatMap((t) => storyPages(t.text).map(() => t.speaker)), `${id} ${moment}`);
      const line = storyLine(real);
      const { name, src } = speakerView(line.speaker, line.mood);
      assert.equal(name, SPEAKERS[line.speaker].name);
      if (SPEAKERS[line.speaker].figures) assert.ok(fs.existsSync(new URL(src, ROOT)), `${src} fehlt`);
      else assert.equal(src, null, `${id} ${moment}: ohne Bild, nie Alva`);
    }
  }
  for (const s of Object.values(SPEAKERS)) for (const src of Object.values(s.figures ?? {})) assert.ok(fs.existsSync(new URL(src, ROOT)), src);
});

test('Story-Stimmen: Ausdruck je Anlass', () => {
  const after = (id) => { const p = emptyProgress(); markStoryDue(p, id); return storyLine(dueStory(p)); };
  const before = (id) => storyLine(beforeStory(emptyProgress(), id));
  assert.equal(before('ice').mood, 'gemuetlich');
  assert.equal(after('mine').mood, 'boese');
  for (const line of [before('graveyard'), after('coast'), before('pirates')]) assert.equal(line.mood, 'hoeflich');
  assert.equal(before('meadow').mood, ALVA.story.mood.before);
  assert.equal(after('pirates').mood, ALVA.story.mood.after);
  assert.equal(speakerView(WORLD_TURN.speaker, WORLD_TURN.mood).src, 'assets/sprecher/nekromantin-bedrohlich.svg');
});

test('Karawanenrast: Alva trägt Olivenhain und wechselt beim Nachlesen den Ausdruck', () => {
  const progress = sanitizeProgress({ maps: { caravan: { bestWave: 20, stars: 1 } } });
  const talk = readStory(progress, 'caravan');
  // Die erste Tafel spricht Hermion; Alva kommt nach dem Sieg nach den Göttern
  const pagesOf = (tiles) => tiles.flatMap((t) => storyPages(t.text)).length;
  const after = storyTiles('caravan', 'after');
  const firstAfter = pagesOf(storyTiles('caravan', 'before')) + pagesOf(after.slice(0, after.findIndex((t) => t.speaker === 'alva')));
  const hermion = storyLine({ ...talk, page: 0 });
  assert.equal(hermion.speaker, 'hermion');
  assert.deepEqual(speakerView(hermion.speaker, hermion.mood), { name: 'Hermion', src: 'assets/sprecher/hermion-froh.webp' });
  const plain = { ...talk, page: 0, voices: [{ speaker: 'alva' }] }; // Alva ohne eigenen Ausdruck: olivenhain-freundlich
  for (const [line, expression] of [[storyLine(plain), 'freundlich'], [storyLine({ ...talk, page: firstAfter }), 'nachdenklich']]) {
    assert.equal(line.speaker, 'alva');
    assert.deepEqual(speakerView(line.speaker, line.mood), { name: 'Alva', src: `assets/alva/alva-olivenhain-${expression}.webp` });
  }
});

test('Story-Stimmen: „Geschichte lesen“ wechselt die Sprecher wie die Tafeln, Alva bleibt freundlich', () => {
  const p = sanitizeProgress({ maps: { ice: { bestWave: 20, stars: 1 } } });
  const talk = readStory(p, 'ice');
  const first = storyPages(WORLD_STORY.ice.before).length;
  assert.deepEqual(speakersOf(talk), talk.pages.map((_, i) => (i < first ? 'oger' : 'alva')));
  assert.equal(storyLine(talk).mood, 'gemuetlich');
  assert.equal(storyLine({ ...talk, page: first }).mood, ALVA.story.mood.read);
});

test('Story-Stimmen: die Vorschau der Ort-Tafel nennt die Stimme', () => {
  const line = (id) => cardView(emptyProgress(), id, { allOpen: true }).line;
  assert.equal(line('ice'), 'Oger-König: Hallo, kleiner Mensch!');
  assert.ok(line('meadow').startsWith('Alva: '));
});

test('Story nach dem Sieg führt zum nächsten Ort, ohne Folgeort zur Weltkarte', () => {
  const won = (...ids) => {
    const p = emptyProgress();
    for (const id of ids) p.maps[id] = { bestWave: 20, stars: 3 };
    markStoryDue(p, ids.at(-1));
    return dueStory(p, false);
  };
  assert.deepEqual([won('meadow').nextMap, won('meadow').done], ['ice', 'Nächste Karte']);
  const last = won('meadow', 'ice', 'volcano', 'graveyard', 'fork', 'mine', 'coast', 'pirates');
  assert.deepEqual([last.nextMap, last.done], [undefined, 'Zur Karte']);
});

test('„Geschichte lesen“ bietet am Ende „Spielen“, auch nach dem Sieg', () => {
  const p = emptyProgress();
  p.maps.meadow = { bestWave: 12, stars: 3 };
  assert.equal(readStory(p, 'meadow').done, 'Spielen');
});
