// B-362: Stufe 3 mit Pfadwahl (Pfad A = master, Pfad B = branches.b). Frostturm als erster Turm.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, buildTower, upgradeTower, sellTower, towerStats, masterOf, branchChoices, pierceLine } from '../src/game.js';
import { TOWER_TYPES, SELL_RATIO } from '../src/config.js';
import { towerRingView } from '../src/ring-menu.js';

function frostAt(level) {
  const state = createGame({ mapId: 'meadow' });
  state.gold = 100000;
  let spot = null;
  for (let c = 0; c < 20 && !spot; c++) for (let r = 0; r < 14 && !spot; r++) if (state.blocked && !state.blocked.has(`${c},${r}`) && !(state.obstacles?.has(`${c},${r}`))) spot = [c, r];
  const { tower } = buildTower(state, 'frost', spot[0], spot[1]);
  for (let i = 1; i < level; i++) upgradeTower(state, tower.id, i === 2 ? 'b' : undefined);
  return { state, tower };
}

describe('Pfadwahl Frostturm', () => {
  test('Auswahl erst auf Stufe 2, zwei Pfade', () => {
    const { tower } = frostAt(1);
    assert.deepEqual(branchChoices(tower), []);
    const { tower: t2 } = frostAt(2);
    assert.deepEqual(branchChoices(t2).map((c) => c.id), ['a', 'b']);
    assert.equal(branchChoices(t2)[1].name, 'Gletscherherz');
  });
  test('Pfad B ändert Werte, Pfad A bleibt die heutige Fähigkeit', () => {
    const { state, tower } = frostAt(2);
    const base = towerStats(tower, state.modifiers).special.freezeEvery;
    upgradeTower(state, tower.id, 'b');
    assert.equal(tower.branch, 'b');
    assert.equal(masterOf(tower).name, 'Gletscherherz');
    const sp = towerStats(tower, state.modifiers).special;
    assert.equal(sp.freezeEvery, 3);
    assert.ok(sp.freezeEvery < base);
    assert.equal(masterOf(tower).iceDuration, undefined);
    const a = frostAt(2);
    upgradeTower(a.state, a.tower.id, 'a');
    assert.equal(masterOf(a.tower), TOWER_TYPES.frost.master);
    assert.equal(towerStats(a.tower, a.state.modifiers).special.freezeEvery, base);
  });
  test('ohne Angabe und bei altem Stand ohne branch gilt Pfad A', () => {
    const { state, tower } = frostAt(2);
    upgradeTower(state, tower.id);
    assert.equal(masterOf(tower), TOWER_TYPES.frost.master);
    assert.equal(masterOf({ type: 'frost', level: 3 }), TOWER_TYPES.frost.master);
  });
  test('unbekannter Pfad wird abgelehnt, nichts wird abgebucht', () => {
    const { state, tower } = frostAt(2);
    const gold = state.gold;
    assert.equal(upgradeTower(state, tower.id, 'c').ok, false);
    assert.equal(state.gold, gold);
    assert.equal(tower.level, 2);
  });
  test('Wahl ist endgültig, gleiche Kosten, Verkaufswert wie bisher', () => {
    const a = frostAt(2), b = frostAt(2);
    upgradeTower(a.state, a.tower.id, 'a');
    upgradeTower(b.state, b.tower.id, 'b');
    assert.equal(a.state.gold, b.state.gold);
    assert.equal(a.tower.invested, b.tower.invested);
    assert.equal(upgradeTower(b.state, b.tower.id, 'a').ok, false); // Stufe 3 ist Maximum
    assert.equal(b.tower.branch, 'b');
    const before = b.state.gold;
    sellTower(b.state, b.tower.id);
    assert.equal(b.state.gold - before, Math.floor(b.tower.invested * SELL_RATIO));
  });
  test('Turm-Ring: zwei Knöpfe nur auf Stufe 2', () => {
    const { state, tower } = frostAt(2);
    assert.equal(towerRingView(tower, state.gold, state.modifiers).branches.length, 2);
    upgradeTower(state, tower.id, 'b');
    const v = towerRingView(tower, state.gold, state.modifiers);
    assert.equal(v.branches.length, 0);
    assert.match(v.name, /Gletscherherz/);
  });
  test('Türme ohne Verzweigung ignorieren die Wahl', () => {
    const state = createGame({ mapId: 'meadow' });
    state.gold = 100000;
    const { tower } = buildTower(state, 'cannon', 0, 0);
    assert.equal(upgradeTower(state, tower.id, 'b').ok, true);
    assert.equal(tower.branch, undefined);
  });
});

// ---------- alle fünf Türme ----------
function towerAtLevel2(type) {
  const state = createGame({ mapId: 'meadow' });
  state.gold = 100000;
  let tower = null;
  for (let c = 0; c < 20 && !tower; c++) for (let r = 0; r < 14 && !tower; r++) {
    if (!state.blocked.has(`${c},${r}`) && !state.obstacles?.has(`${c},${r}`)) tower = buildTower(state, type, c, r).tower;
  }
  upgradeTower(state, tower.id);
  return { state, tower };
}

describe('Pfadwahl aller Türme', () => {
  for (const type of ['arrow', 'cannon', 'frost', 'sniper', 'lightning']) {
    test(`${type}: zwei Pfade, B hat Text, Wahl endgültig, gleiche Kosten, Verkaufswert`, () => {
      const a = towerAtLevel2(type), b = towerAtLevel2(type);
      const ids = branchChoices(a.tower);
      assert.deepEqual(ids.map((c) => c.id), ['a', 'b']);
      assert.ok(ids[1].text && ids[1].short, 'Pfad B braucht Text und Kurztext');
      upgradeTower(a.state, a.tower.id, 'a');
      upgradeTower(b.state, b.tower.id, 'b');
      assert.equal(a.state.gold, b.state.gold);
      assert.equal(a.tower.invested, b.tower.invested);
      assert.equal(masterOf(a.tower), TOWER_TYPES[type].master);
      assert.equal(masterOf(b.tower), TOWER_TYPES[type].branches.b);
      assert.equal(upgradeTower(b.state, b.tower.id, 'a').ok, false);
      const before = b.state.gold;
      sellTower(b.state, b.tower.id);
      assert.equal(b.state.gold - before, Math.floor(b.tower.invested * SELL_RATIO));
    });
  }
  test('Giftmeister: bis 5 Dosen, kein Mehrfachschuss und kein Netz', () => {
    const { state, tower } = towerAtLevel2('arrow');
    upgradeTower(state, tower.id, 'b');
    const sp = towerStats(tower, state.modifiers).special.poison;
    assert.equal(sp.maxStacks, 5);
    assert.equal(masterOf(tower).multiTargets, undefined);
    assert.equal(masterOf(tower).net, undefined);
  });
  test('Belagerungskanone: mehr Schaden, kleinerer Splash, stärkerer Rückstoß', () => {
    const a = towerAtLevel2('cannon'), b = towerAtLevel2('cannon');
    upgradeTower(a.state, a.tower.id, 'a');
    upgradeTower(b.state, b.tower.id, 'b');
    const sa = towerStats(a.tower, a.state.modifiers), sb = towerStats(b.tower, b.state.modifiers);
    assert.ok(sb.damage > sa.damage);
    assert.ok(sb.splash < sa.splash);
    assert.ok(sb.special.knockback > sa.special.knockback);
  });
  test('Kettenblitz: längere Kette, kein Gewitter', () => {
    const a = towerAtLevel2('lightning'), b = towerAtLevel2('lightning');
    upgradeTower(a.state, a.tower.id, 'a');
    upgradeTower(b.state, b.tower.id, 'b');
    assert.ok(towerStats(b.tower, b.state.modifiers).chainCount > towerStats(a.tower, a.state.modifiers).chainCount);
    assert.equal(b.tower.stormAt, undefined);
    assert.ok(a.tower.stormAt > 0);
  });
});

describe('Durchschlag (Scharfschütze Pfad B)', () => {
  const m = TOWER_TYPES.sniper.branches.b;
  const enemy = (id, x, y) => ({ id, type: 'grunt', x, y, hp: 1000, maxHp: 1000, armor: 0, shell: 0, ward: 0, slowUntil: 0, shieldUntil: 0 });
  const world = (...es) => ({ time: 0, towers: [{ id: 1, x: 0, y: 0 }], enemies: es, effects: [], kills: 0, gold: 0 });
  const shot = { towerId: 1, damage: 100, towerType: 'sniper' };

  test('trifft höchstens pierce - 1 weitere Gegner hinter dem Ziel, nächste zuerst', () => {
    const first = enemy(1, 100, 0), a = enemy(2, 120, 0), b = enemy(3, 140, 0), c = enemy(4, 160, 0);
    pierceLine(world(first, a, b, c), shot, first, m);
    assert.equal(first.hp, 1000, 'Ziel selbst trifft der normale Schuss');
    assert.equal(a.hp, 1000 - 100 * m.pierceShare);
    assert.equal(b.hp, 1000 - 100 * m.pierceShare);
    assert.equal(c.hp, 1000, 'nur 3 Gegner insgesamt');
  });
  test('Gegner daneben, davor oder zu weit hinten bleiben unberührt', () => {
    const first = enemy(1, 100, 0);
    const side = enemy(2, 120, 40), before = enemy(3, 60, 0), far = enemy(4, 100 + m.pierceLength * 40 + 50, 0);
    pierceLine(world(first, side, before, far), shot, first, m);
    assert.deepEqual([side.hp, before.hp, far.hp], [1000, 1000, 1000]);
  });
});
