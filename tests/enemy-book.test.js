import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENEMY_BOOK, ENEMY_TYPES } from '../src/config.js';
import { enemyBookPages } from '../src/enemy-book.js';

test('B-336: Gegnerbuch zeigt alle Typen in Konfigurationsreihenfolge und füllt Seiten zu je neun Plätzen', () => {
  const types = Object.keys(ENEMY_TYPES);
  const pages = enemyBookPages(types);
  const pageSize = ENEMY_BOOK.columns * ENEMY_BOOK.rows;
  assert.equal(pages.length, Math.ceil(types.length / pageSize));
  assert.equal(pages[0].length, pageSize);
  assert.deepEqual(pages.flat().map(({ type }) => type), types);
  assert.ok(pages.flat().every(({ name, weakness, tip }) => name && weakness && tip));
});

test('B-336: Neue Typen haben einen Ersatztext und unbekannte Gegner verraten keine Details', () => {
  const types = { ...ENEMY_TYPES, neu: { name: 'Neuer Typ' } };
  const unknown = enemyBookPages([], types).flat();
  assert.ok(unknown.every((entry) => Object.keys(entry).length === 1));
  assert.deepEqual(unknown.at(-1), { type: 'neu' });
  assert.match(enemyBookPages(['neu'], types).at(-1).at(-1).tip, /Türme/);
});

// ---------- Akt III: Alva erklärt die neuen Figuren der Karawanenrast ----------
test('Akt III: Alva erklärt jede neue Figur mit eigenem Merker, auch wenn Akt I bekannt ist', async () => {
  const { createGame } = await import('../src/game.js');
  const { openTalk, closeTalk, talkLine } = await import('../src/alva-talk.js');
  const { markEnemyEncountered, sanitizeProgress } = await import('../src/progress.js');
  const { MAPS, enemyCatalog, enemyName } = await import('../src/config.js');
  const { ENEMY_TEXTS, ENEMY_BOOK_WEAKNESSES } = await import('../src/texts.js');
  const neu = ['hoplit', 'satyr', 'zentaur', 'golem', 'amazone', 'minotaur', 'zyklop', 'medusa'];
  for (const key of neu) assert.ok(ENEMY_TEXTS[key] && ENEMY_BOOK_WEAKNESSES[key] && enemyName(key), key);

  // Akt I vollständig bekannt
  const progress = { maps: {}, seenEnemies: Object.keys(ENEMY_TYPES).filter((t) => !neu.includes(t)) };
  const seen = [];
  for (const mode of ['normal', 'nightmare']) {
    const state = createGame({ mapId: 'caravan', mode, seed: 1 });
    const talk = openTalk(state, mode === 'normal' ? progress : { maps: {} });
    assert.deepEqual(talk.pages.slice(0, 2), ['hoplit', 'satyr'], mode);
    assert.equal(talkLine(talk, 'caravan').text, ENEMY_TEXTS.hoplit);
  }
  const state = createGame({ mapId: 'caravan', seed: 1 });
  for (let wave = 0; wave < 20; wave++) {
    state.wave = wave;
    const talk = openTalk(state, progress);
    if (!talk) continue;
    seen.push(...talk.pages);
    assert.ok(talk.pages.every((k) => neu.includes(k)), `Welle ${wave + 1}: ${talk.pages}`);
    closeTalk(talk, state, progress);
  }
  assert.deepEqual(seen.filter((k) => neu.includes(k)).sort(), [...neu].sort(), 'jede Figur genau einmal');
  assert.deepEqual(sanitizeProgress(JSON.parse(JSON.stringify(progress))).seenEnemies.filter((k) => neu.includes(k)).sort(), [...neu].sort(), 'gespeichert');

  // Gegnerbuch: Begegnung über den Spawn, alle Figuren mit Name, Schwäche und Rat
  const met = { maps: {} };
  for (const key of neu) assert.equal(markEnemyEncountered(met, key), true, key);
  const entries = enemyBookPages(met.encounteredEnemies, enemyCatalog()).flat().filter((e) => e.name);
  assert.deepEqual(entries.map((e) => e.type).sort(), [...neu].sort());
  assert.ok(entries.every((e) => e.weakness && e.tip));
  assert.equal(MAPS.meadow.looks, undefined);

  // alter oder leerer Spielstand: Fledermaus, Panzerkäfer und Glutling werden auf der Karawanenrast nie erklärt
  for (const mode of ['normal', 'nightmare']) {
    const late = createGame({ mapId: 'caravan', mode, seed: 1 });
    late.wave = 19;
    assert.deepEqual(openTalk(late, { maps: {} }).pages.sort(), [...neu].sort(), mode);
  }
});
