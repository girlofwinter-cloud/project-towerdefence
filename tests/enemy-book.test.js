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
