// Albtraum-Segen je Karte (NIGHTMARE_BOONS, 30.11.): Turm-Bonus und Hilfe gegen schwere Gegner (Trolle und Bosse), nur im Albtraum.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, update, buildTower, spawnEnemy, enemyPath, baseModifiers, nightmareBoon, isHeavy } from '../src/game.js';
import { buildPath, pointAt } from '../src/path.js';
import { MAPS, NIGHTMARE_BOONS, HEAVY_TYPES, ENEMY_TYPES, TOWER_TYPES, TILE } from '../src/config.js';
import { freeTileNearPath } from './helpers.js';

test('jede Karte hat einen Segen mit Name, Text und mindestens einem Turm-Bonus', () => {
  for (const id of Object.keys(MAPS)) {
    const b = NIGHTMARE_BOONS[id];
    assert.ok(b, id);
    assert.ok(b.name.length > 0 && b.text.length > 0, id);
    const towers = Object.keys(b.towerDamage || {});
    assert.ok(towers.length > 0, id);
    for (const t of towers) assert.ok(TOWER_TYPES[t], `${id}: ${t}`);
  }
  assert.equal(nightmareBoon('gibtsnicht'), null);
  assert.equal(nightmareBoon('toString'), null);
});

test('Segen wirkt nur im Albtraum, multiplikativ auf die Karten-Modifikatoren', () => {
  const normal = baseModifiers('ice', 'normal');
  const nm = baseModifiers('ice', 'nightmare');
  const b = NIGHTMARE_BOONS.ice;
  const base = MAPS.ice.modifiers;
  assert.equal(normal.heavyDamage, undefined);
  assert.equal(normal.towerDamage.frost, base.towerDamage.frost);
  assert.ok(Math.abs(nm.towerDamage.frost - base.towerDamage.frost * b.towerDamage.frost) < 1e-12);
  assert.ok(Math.abs(nm.slowStrength - base.slowStrength * b.slowStrength) < 1e-12);
  assert.equal(nm.heavyDamage, b.heavyDamage);
  assert.equal(nm.heavySpeed, b.heavySpeed);
  // createGame nutzt dieselben Werte; Endlos ohne Segen
  assert.deepEqual(createGame({ mapId: 'ice', mode: 'nightmare' }).modifiers.towerDamage, nm.towerDamage);
  assert.equal(createGame({ mapId: 'ice', mode: 'endless' }).modifiers.heavyDamage, undefined);
});

test('schwere Gegner: Bosse und HEAVY_TYPES, sonst nicht', () => {
  assert.ok(HEAVY_TYPES.includes('tank'));
  assert.equal(isHeavy('tank'), true);
  assert.equal(isHeavy({ type: 'boss' }), true);
  assert.equal(isHeavy('necro'), true);
  assert.equal(isHeavy('grunt'), false);
  assert.equal(isHeavy('skeleton'), false);
  assert.equal(isHeavy(null), false);
});

test('heavySpeed: Trolle und Bosse im Albtraum langsamer, andere Gegner nicht', () => {
  const nm = createGame({ mapId: 'volcano', mode: 'nightmare' });
  const no = createGame({ mapId: 'volcano' });
  const f = NIGHTMARE_BOONS.volcano.heavySpeed;
  assert.ok(f < 1);
  for (const type of ['tank', 'boss']) {
    assert.ok(Math.abs(spawnEnemy(nm, type, 1).speed - spawnEnemy(no, type, 1).speed * f) < 1e-9, type);
  }
  assert.ok(Math.abs(spawnEnemy(nm, 'grunt', 1).speed - spawnEnemy(no, 'grunt', 1).speed) < 1e-9);
});

// Gerader Weg, Pfeilturm 5 Kacheln vom Anfang; Gegner steht still bei 5 Kacheln
function arrowHitOn(type, heavyDamage) {
  const s = createGame({ gold: 1e9, path: buildPath([[0, 5], [19, 5]], TILE) });
  if (heavyDamage) s.modifiers.heavyDamage = heavyDamage;
  const tower = buildTower(s, 'arrow', ...freeTileNearPath(s)).tower;
  const start = pointAt(s.path, 0);
  tower.x = start.x + 5 * TILE;
  tower.y = start.y + TILE;
  const e = spawnEnemy(s, type, 1);
  e.dist = 5 * TILE;
  Object.assign(e, pointAt(enemyPath(s, e), e.dist));
  e.speed = 0;
  e.hp = e.maxHp = 1e6;
  tower.cooldown = 0;
  update(s, 0.001);
  for (let i = 0; i < 100 && s.projectiles.length; i++) { tower.cooldown = 99; update(s, 0.01); }
  return e.maxHp - e.hp;
}

test('heavyDamage: Trolle nehmen mal Faktor Schaden, Goblins nicht', () => {
  const plainTank = arrowHitOn('tank');
  assert.ok(plainTank > 0);
  assert.ok(Math.abs(arrowHitOn('tank', 1.5) - plainTank * 1.5) < 1e-9);
  assert.ok(Math.abs(arrowHitOn('grunt', 1.5) - arrowHitOn('grunt')) < 1e-9);
  assert.ok(ENEMY_TYPES.tank);
});

test('boonView: Startmeldung und Tooltip nur im Albtraum mit Segen', async () => {
  const { boonView } = await import('../src/hud.js');
  const b = NIGHTMARE_BOONS.volcano;
  const v = boonView('nightmare', b);
  assert.equal(v.hidden, false);
  assert.ok(v.message.includes(b.name) && v.message.includes(b.text));
  assert.ok(v.title.includes(b.name));
  assert.equal(v.short, `Segen „${b.name}“: ${b.short}`);
  assert.equal(boonView('normal', b).hidden, true);
  assert.equal(boonView('endless', b).hidden, true);
  assert.equal(boonView('nightmare', null).hidden, true);
});
