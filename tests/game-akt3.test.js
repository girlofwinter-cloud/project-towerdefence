import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENEMY_TYPES, ENEMY_LOOKS, enemyCatalog, AKT3_STYLE } from '../src/config.js';
import { createGame, spawnEnemy, update } from '../src/game.js';
import { callEnemy } from '../src/test-tools.js';
import { enemyFigure } from '../src/figures.js';
import { enemyBookPages } from '../src/enemy-book.js';
import { ENEMY_TEXTS, ENEMY_BOOK_WEAKNESSES } from '../src/texts.js';

const NEU = ['hydra', 'harpy', 'talos', 'cerberus', 'heilpriesterin', 'orakel'];
const game = () => createGame({ mapId: 'caravan', seed: 1 });

test('Akt III: neue Gegner haben Figur, Gang, Texte und stehen im Buch erst nach der Begegnung mit Namen', () => {
  for (const key of NEU) {
    assert.ok(enemyCatalog()[key] && ENEMY_TEXTS[key] && ENEMY_BOOK_WEAKNESSES[key] && AKT3_STYLE.gait[key], key);
    assert.ok(enemyFigure(key, false).els.length && enemyFigure(key, true).els.length, key);
  }
  const entries = (seen) => enemyBookPages(seen, enemyCatalog()).flat();
  assert.ok(entries([]).every((e) => !e.name));
  assert.deepEqual(entries(NEU).filter((e) => e.name).map((e) => e.type).sort(), [...NEU].sort());
  assert.equal(ENEMY_LOOKS.heilpriesterin.type, 'healer');
  assert.equal(ENEMY_LOOKS.orakel.type, 'mage');
});

test('Akt III: Hydra heilt sich, vergiftet nicht', () => {
  const s = game();
  const h = spawnEnemy(s, 'hydra', 1);
  h.hp = h.maxHp / 2;
  update(s, 0.05);
  assert.ok(h.hp > h.maxHp / 2 && h.mending);
  h.poisonUntil = s.time + 9;
  const hp = h.hp;
  update(s, 0.05);
  assert.ok(h.hp <= hp && !h.mending);
});

test('Akt III: Talos verliert bei halbem Leben die Rüstung und wird schneller, genau einmal', () => {
  const s = game();
  const t = spawnEnemy(s, 'talos', 1);
  const speed = t.speed;
  update(s, 0.05);
  assert.equal(t.armor, ENEMY_TYPES.talos.armor);
  t.hp = t.maxHp / 2;
  update(s, 0.05);
  update(s, 0.05);
  assert.equal(t.armor, 0);
  assert.ok(Math.abs(t.speed - speed * ENEMY_TYPES.talos.heel.speedFactor) < 1e-9);
});

test('Akt III: Zerberus wird mit jedem verlorenen Kopf schneller, Köpfe wachsen nicht nach', () => {
  const s = game();
  const c = spawnEnemy(s, 'cerberus', 1);
  const speed = c.speed, { headSpeed } = ENEMY_TYPES.cerberus;
  c.hp = c.maxHp * 0.6;
  update(s, 0.05);
  assert.equal(c.heads, 2);
  assert.ok(Math.abs(c.speed - speed * headSpeed[2]) < 1e-9);
  c.hp = c.maxHp;
  update(s, 0.05);
  assert.equal(c.heads, 2);
  c.hp = c.maxHp * 0.2;
  update(s, 0.05);
  assert.equal(c.heads, 1);
  assert.ok(Math.abs(c.speed - speed * headSpeed[1]) < 1e-9);
});

test('Akt III: Harpyie fliegt; die Testseite ruft Typen und Aussehen', () => {
  assert.equal(ENEMY_TYPES.harpy.flying, true);
  const s = game();
  assert.equal(callEnemy(s, 'orakel').type, 'mage');
  assert.equal(callEnemy(s, 'harpy').look, undefined);
});

test('Zerberus speit in Abständen Feuer', async () => {
  const { cerberusBreath } = await import('../src/render-akt3.js');
  assert.ok(cerberusBreath({ id: 0 }, 0.45) > 0.9);
  assert.equal(cerberusBreath({ id: 0 }, 1.5), 0);
});
