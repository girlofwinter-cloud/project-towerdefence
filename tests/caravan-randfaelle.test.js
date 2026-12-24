// Randfälle der neuen Besetzung der Karawanenrast (Akt III): ganzer Lauf, Frühstart, Verkauf, Fähigkeiten.
import { meteorHit } from './helpers.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, update, buildTower, sellTower, startWave, spawnEnemy, togglePause, stepGame, useAbility } from '../src/game.js';
import { TILE, MAX_WAVES, MAX_SUBSTEP, waveLooks } from '../src/config.js';

test('Karawanenrast: über alle Wellen mit Frühstart spawnt genau die angekündigte Besetzung', () => {
  const s = createGame({ mapId: 'caravan', seed: 3 });
  const spawned = {};
  s.onEnemySpawn = (key) => { spawned[key] = (spawned[key] || 0) + 1; };
  const expected = {};
  for (let w = 1; w <= MAX_WAVES; w++) {
    for (const [key, n] of Object.entries(waveLooks(w, 'caravan', s.modifiers, s.hordeSeed))) expected[key] = (expected[key] || 0) + n;
    assert.ok(startWave(s).ok, `Welle ${w}`);
    // Gegner sofort entfernen: nur die Spawn-Liste zählt; die nächste Welle startet dann vorzeitig
    for (let i = 0; i < 20000 && s.spawnQueue.length; i++) {
      update(s, MAX_SUBSTEP);
      s.enemies.length = 0;
    }
    assert.equal(s.spawnQueue.length, 0, `Welle ${w}`);
  }
  assert.deepEqual(spawned, expected);
});

// Medusa steht auf dem Weg, ein Turm direkt daneben
function medusaScene() {
  const s = createGame({ mapId: 'caravan' });
  s.gold = 1000;
  s.waveActive = true;
  s.waveTime = 0;
  s.spawnQueue = [{ type: 'grunt', at: 1e9 }];
  const e = spawnEnemy(s, 'medusa', 15);
  e.speed = 0;
  e.hp = e.maxHp = 1e9;
  const t = { id: 99, type: 'arrow', level: 1, col: 0, row: 0, x: e.x + TILE, y: e.y, cooldown: 0, angle: 0, targetMode: 'first', invested: 50 };
  s.towers.push(t);
  return { s, e, t };
}

test('Medusa: in der Pause läuft weder ihr Takt noch die Versteinerung', () => {
  const { s, t } = medusaScene();
  s.time = 7;
  update(s, MAX_SUBSTEP);
  assert.ok(t.petrified);
  const left = t.stunned;
  togglePause(s);
  for (let i = 0; i < 600; i++) stepGame(s, 0.05, 3);
  assert.equal(t.stunned, left);
  assert.ok(t.petrified);
});

test('Medusa: versteinerten Turm verkaufen bringt Gold, danach läuft alles weiter; Neustart ist sauber', () => {
  const { s, t } = medusaScene();
  s.time = 7;
  update(s, MAX_SUBSTEP);
  assert.ok(t.petrified);
  const gold = s.gold;
  assert.ok(sellTower(s, t.id).ok);
  assert.ok(s.gold > gold);
  for (let i = 0; i < 600; i++) stepGame(s, 0.05, 3);
  assert.equal(s.towers.length, 0);
  const fresh = createGame({ mapId: 'caravan' });
  fresh.gold = 1000;
  assert.equal(fresh.effects.length, 0);
  assert.equal(fresh.towers.length, 0);
});

test('Minotaurus: Meteor löst den Sturm aus, die Kälte allein nicht', () => {
  const s = createGame({ mapId: 'caravan' });
  s.waveActive = true;
  s.spawnQueue = [{ type: 'grunt', at: 1e9 }];
  const e = spawnEnemy(s, 'minotaur', 6);
  e.hp = e.maxHp = 1e9;
  for (let i = 0; i < 600; i++) update(s, MAX_SUBSTEP); // ins Feld laufen, sonst liegt das Meteor-Ziel außerhalb
  assert.ok(useAbility(s, 'freeze').ok);
  assert.ok(!e.charging);
  assert.equal(e.speed, 0.9);
  assert.ok(meteorHit(s, e.x, e.y).ok);
  assert.equal(e.charging, true);
  assert.equal(e.speed, 1.8);
});
