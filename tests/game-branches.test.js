// B-362: Stufe 3 mit Pfadwahl (Pfad A = master, Pfad B = branches.b). Frostturm als erster Turm.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, buildTower, upgradeTower, sellTower, towerStats, masterOf, branchChoices } from '../src/game.js';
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
