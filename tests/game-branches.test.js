// B-362: Stufe 3 mit Pfadwahl (Pfad A = master, Pfad B = branches.b). Frostturm als erster Turm.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, buildTower, upgradeTower, sellTower, towerStats, masterOf, branchChoices, pierceLine } from '../src/game.js';
import { TOWER_TYPES, SELL_RATIO, TILE } from '../src/config.js';
import { update, spawnEnemy, enemyPath, poisonStep as stepPoison } from '../src/game.js';
import { pointAt } from '../src/path.js';
import { freeTileNearPath } from './helpers.js';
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
    assert.equal(sp.freezeEvery, 4);
    assert.equal(sp.freezeDuration, 1.2);
    const aa = frostAt(2);
    upgradeTower(aa.state, aa.tower.id, 'a');
    assert.ok(sp.freezeRadius > 0);
    assert.ok(Math.abs(towerStats(tower, state.modifiers).damage / towerStats(aa.tower, aa.state.modifiers).damage - TOWER_TYPES.frost.branches.b.damageFactor) < 1e-9);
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
  test('Giftmeister: bis 6 Dosen, mehr Schaden, kein Mehrfachschuss und kein Netz', () => {
    const { state, tower } = towerAtLevel2('arrow');
    upgradeTower(state, tower.id, 'b');
    const st = towerStats(tower, state.modifiers), sp = st.special.poison;
    assert.equal(sp.maxStacks, 6);
    assert.ok(sp.pctPerSec[2] > 0 && sp.duration > TOWER_TYPES.arrow.special.poison.duration && !sp.dps);
    const aa = towerAtLevel2('arrow'); upgradeTower(aa.state, aa.tower.id, 'a');
    assert.ok(Math.abs(st.damage / towerStats(aa.tower, aa.state.modifiers).damage - TOWER_TYPES.arrow.branches.b.damageFactor) < 1e-9);
    assert.ok(TOWER_TYPES.arrow.branches.b.damageFactor > 1 && sp.splash > 0);
    assert.equal(masterOf(tower).multiTargets, undefined);
    assert.equal(masterOf(tower).net, undefined);
  });
  test('Belagerungskanone: mehr Schaden, kleinerer Splash, stärkerer Rückstoß', () => {
    const a = towerAtLevel2('cannon'), b = towerAtLevel2('cannon');
    upgradeTower(a.state, a.tower.id, 'a');
    upgradeTower(b.state, b.tower.id, 'b');
    const sa = towerStats(a.tower, a.state.modifiers), sb = towerStats(b.tower, b.state.modifiers);
    assert.ok(sb.damage > sa.damage * 1.9, 'mindestens doppelter Schaden');
    assert.ok(sb.splash < sa.splash);
    assert.ok(sb.special.knockback > sa.special.knockback);
  });
  test('Kettenblitz: längere Kette, kein Gewitter', () => {
    const a = towerAtLevel2('lightning'), b = towerAtLevel2('lightning');
    upgradeTower(a.state, a.tower.id, 'a');
    upgradeTower(b.state, b.tower.id, 'b');
    assert.ok(towerStats(b.tower, b.state.modifiers).chainCount > towerStats(a.tower, a.state.modifiers).chainCount);
    const sa = towerStats(a.tower, a.state.modifiers).damage, sb = towerStats(b.tower, b.state.modifiers).damage;
    assert.ok(sb / sa > 0.75 && sb / sa < 1, 'B-Kette schlägt schwächer zu als A, dafür längere Kette');
    assert.ok(masterOf(b.tower).overload > 0 && masterOf(b.tower).overload <= TOWER_TYPES.lightning.master.overload, 'B hat Überladung, nicht stärker als A');
    assert.equal(b.tower.stormAt, undefined);
    assert.ok(a.tower.stormAt > 0);
  });
});

describe('Prozent-Gift (Giftmeister)', () => {
  const P = TOWER_TYPES.arrow.branches.b.special.poison;
  const mk = (type, maxHp) => ({ id: 1, type, x: 0, y: 0, hp: maxHp, maxHp, armor: 0, shell: 0, ward: 0, slowUntil: 0, shieldUntil: 0, dist: 0 });
  const run = (type, stacks, seconds) => {
    const s = createGame({ mapId: 'meadow' });
    const e = mk(type, 100000); s.enemies = [e];
    e.poisonStacks = stacks; e.poisonPct = P.pctPerSec[2]; e.poisonBossFactor = P.bossPctFactor; e.poisonMaxShare = P.maxTickShare; e.poisonBossMaxShare = P.bossMaxTickShare;
    e.poisonUntil = s.time + P.duration;
    for (let i = 0; i < seconds * 10; i++) { s.time += 0.1; stepPoison(s, 0.1); }
    return 1 - e.hp / e.maxHp;
  };
  test('Schaden = Anteil der max. HP je Sekunde und Dosis, endet nach duration', () => {
    assert.ok(Math.abs(run('grunt', 1, 1) - P.pctPerSec[2]) < 1e-6);
    assert.ok(Math.abs(run('grunt', 1, P.duration + 3) - P.pctPerSec[2] * P.duration) < 1e-6);
  });
  test('Bossdeckel und Höchstanteil je Sekunde', () => {
    assert.ok(Math.abs(run('boss', 2, 1) - 2 * P.pctPerSec[2] * P.bossPctFactor) < 1e-6);
    assert.ok(Math.abs(run('grunt', 8, 1) - Math.min(8 * P.pctPerSec[2], P.maxTickShare)) < 1e-6);
    assert.ok(Math.abs(run('boss', 80, 1) - P.bossMaxTickShare) < 1e-6);
    assert.deepEqual([P.maxTickShare, P.bossMaxTickShare], [0.015, 0.005]);
  });
  test('Weitergabe beim Tod nimmt beide Deckel mit', () => {
    const s = createGame({ mapId: 'meadow' });
    const dying = mk('grunt', 100), boss = { ...mk('boss', 100000), id: 2 };
    s.enemies = [dying, boss];
    Object.assign(dying, { hp: 0.001, poisonStacks: 6, poisonPct: 0.5, poisonBossFactor: 1, poisonMaxShare: P.maxTickShare, poisonBossMaxShare: P.bossMaxTickShare,
      poisonUntil: s.time + 6, poisonSpread: 50, poisonSpreadShare: 1, poisonCap: 6 });
    s.time += 0.1;
    stepPoison(s, 0.1);
    assert.equal(boss.poisonBossMaxShare, P.bossMaxTickShare);
    assert.equal(boss.poisonMaxShare, P.maxTickShare);
  });
});

describe('Giftmeister: Gift ist die Hauptwirkung (Sockel und Weitergabe beim Tod)', () => {
  const P = TOWER_TYPES.arrow.branches.b.special.poison;
  test('Pfeilschaden niedrig, fester Sockel je Dosis, Weitergabe konfiguriert', () => {
    assert.ok(TOWER_TYPES.arrow.branches.b.damageFactor <= 1.2);
    assert.ok(P.flatPerSec[2] > 0 && P.pctPerSec[2] >= 0.015 && P.spreadOnDeath > 0 && P.spreadOnDeath <= 1);
  });
  test('Wer am Gift stirbt, gibt die Hälfte der Dosen an Nachbarn im Umkreis weiter, nicht an ferne', () => {
    const s = createGame({ mapId: 'meadow' });
    const mk = (id, x, hp) => ({ id, type: 'grunt', x, y: 0, hp, maxHp: 100, armor: 0, shell: 0, ward: 0, slowUntil: 0, shieldUntil: 0, dist: 0 });
    const dying = mk(1, 0, 1), near = mk(2, 20, 100), far = mk(3, 400, 100);
    s.enemies = [dying, near, far];
    Object.assign(dying, { poisonStacks: 6, poisonDps: 10, poisonPct: 0, poisonBossFactor: 1, poisonMaxShare: 1, poisonUntil: s.time + 5, poisonSpread: P.splash * 40, poisonSpreadShare: 0.5, poisonCap: 8 });
    s.time += 0.1; stepPoison(s, 0.1);
    assert.equal(near.poisonStacks, 3);
    assert.ok(near.poisonUntil > s.time);
    assert.ok(!(far.poisonStacks > 0));
  });
  test('Sockel: feste HP je Sekunde und Dosis, unabhängig von max. HP', () => {
    const s = createGame({ mapId: 'meadow' });
    const e = { id: 1, type: 'grunt', x: 0, y: 0, hp: 1000, maxHp: 1000, armor: 0, shell: 0, ward: 0, slowUntil: 0, shieldUntil: 0, dist: 0, poisonStacks: 3, poisonDps: 5, poisonUntil: s.time + 5 };
    s.enemies = [e];
    for (let i = 0; i < 10; i++) { s.time += 0.1; stepPoison(s, 0.1); }
    assert.ok(Math.abs(1000 - e.hp - 15) < 1e-6);
  });
});

describe('Laser (Scharfschütze Pfad B)', () => {
  const m = TOWER_TYPES.sniper.branches.b, T = 40;
  const enemy = (id, x, y) => ({ id, type: 'grunt', x, y, hp: 1000, maxHp: 1000, armor: 0, shell: 0, ward: 0, slowUntil: 0, shieldUntil: 0 });
  const world = (...es) => ({ time: 0, towers: [{ id: 1, x: 0, y: 0 }], enemies: es, effects: [], kills: 0, gold: 0 });
  const shot = { towerId: 1, damage: 100, towerType: 'sniper' };

  test('trifft alle Gegner in der Linie, vor und hinter dem Ziel, jeder weitere 20 % schwächer', () => {
    const first = enemy(1, 100, 0), before = enemy(2, 60, 0), a = enemy(3, 140, 0), b = enemy(4, 180, 0), c = enemy(5, 220, 0), d = enemy(6, 260, 0);
    const w = world(first, before, a, b, c, d);
    pierceLine(w, shot, first, m);
    assert.equal(first.hp, 1000, 'Ziel selbst trifft der normale Schuss');
    // Reihenfolge ab Turm, das Ziel zählt nicht mit: 0,8 / 0,64 / 0,512 ...
    [before, a, b, c, d].forEach((e, i) => assert.ok(Math.abs(1000 - e.hp - 100 * 0.8 ** (i + 1)) < 1e-6, `${i}`));
    assert.deepEqual([m.pierceShare, m.pierceFalloff], [1, 0.8]);
    const fx = w.effects[0];
    assert.equal(fx.hits.length, 6);
    assert.ok(Math.abs(Math.hypot(fx.endX, fx.endY) - m.pierceLength * T) < 1e-6, 'Strahl läuft bis ans Linienende');
  });
  test('Gegner daneben oder jenseits der Länge bleiben unberührt', () => {
    const first = enemy(1, 100, 0);
    const side = enemy(2, 120, m.pierceWidth * T + 5), far = enemy(3, m.pierceLength * T + 10, 0), behind = enemy(4, -50, 0), edge = enemy(5, 150, m.pierceWidth * T - 2);
    pierceLine(world(first, side, far, behind, edge), shot, first, m);
    assert.deepEqual([side.hp, far.hp, behind.hp], [1000, 1000, 1000]);
    assert.equal(edge.hp, 920, 'innerhalb der Breite getroffen');
  });
});

describe('Gletscherherz: Flächen-Einfrieren (Frost Pfad B)', () => {
  const setup = () => {
    const s = createGame({ mapId: 'meadow', gold: 1e9 });
    const [c, r] = freeTileNearPath(s);
    const tower = buildTower(s, 'frost', c, r).tower;
    upgradeTower(s, tower.id); upgradeTower(s, tower.id, 'b');
    const mk = (type, d) => {
      const e = spawnEnemy(s, type, 1);
      e.dist = d; e.speed = 0; e.hp = e.maxHp = 1e9;
      const p = pointAt(enemyPath(s, e), d); e.x = p.x; e.y = p.y;
      return e;
    };
    return { s, tower, mk };
  };
  const fire = (s, tower) => { tower.cooldown = 0; update(s, 0.001); for (let i = 0; i < 300 && s.projectiles.length; i++) update(s, 0.01); };
  test('jeder 4. Treffer friert Ziel und Bodengegner im Radius, nicht Boss, Flieger, Glutling oder Ferne', () => {
    const { s, tower, mk } = setup();
    const sp = towerStats(tower, s.modifiers).special;
    assert.equal(sp.freezeEvery, 4);
    const target = mk('grunt', 200), near = mk('grunt', 185), far = mk('grunt', 200 - sp.freezeRadius * TILE - 30);
    const boss = mk('boss', 190), ember = mk('ember', 195), bat = mk('bat', 192);
    tower.x = target.x + 20; tower.y = target.y;
    s.enemies = [target, near, far, boss, ember, bat];
    for (let hit = 1; hit < sp.freezeEvery; hit++) {
      fire(s, tower);
      assert.ok(!(target.frozenUntil > s.time), `Treffer ${hit} friert nicht`);
    }
    fire(s, tower);
    assert.ok(target.frozenUntil > s.time, 'vierter Treffer friert das Ziel');
    assert.ok(near.frozenUntil > s.time, 'Nachbar im Radius mit eingefroren');
    for (const e of [far, boss, ember, bat]) assert.ok(!(e.frozenUntil > s.time), `${e.type} bleibt frei`);
  });
});

describe('Prozent-Gift (Königsjäger)', () => {
  const A = TOWER_TYPES.arrow.master.poisonBonus, B = TOWER_TYPES.arrow.branches.b.special.poison;
  test('hat Prozent-Gift, bleibt unter dem Giftmeister', () => {
    assert.ok(A.pctPerSec[2] > 0 && A.pctPerSec[2] < B.pctPerSec[2]);
    assert.ok(A.maxTickShare < B.maxTickShare && A.bossMaxTickShare < B.bossMaxTickShare);
    const { state, tower } = towerAtLevel2('arrow');
    upgradeTower(state, tower.id, 'a');
    const e = spawnEnemy(state, 'grunt', 1);
    e.speed = 0; e.hp = e.maxHp = 1e9;
    tower.x = e.x; tower.y = e.y; tower.cooldown = 0;
    for (let i = 0; i < 100 && !e.poisonStacks; i++) update(state, 0.02);
    assert.equal(e.poisonPct, A.pctPerSec[2]);
    assert.equal(e.poisonDps, TOWER_TYPES.arrow.special.poison.dps[2]);
  });
  test('normaler Pfeiltreffer danach schwächt das stärkere Gift nicht', () => {
    const { state, tower } = towerAtLevel2('arrow');
    const boss = { id: 1, type: 'boss', x: tower.x, y: tower.y, hp: 1e6, maxHp: 1e6, armor: 0, shell: 0, ward: 0, slowUntil: 0, shieldUntil: 0, dist: 0,
      poisonStacks: 6, poisonCap: 6, poisonSpread: 40, poisonSpreadShare: 0.35, poisonPct: B.pctPerSec[2], poisonBossFactor: B.bossPctFactor, poisonMaxShare: B.maxTickShare, poisonBossMaxShare: B.bossMaxTickShare, poisonUntil: 100 };
    state.enemies = [boss];
    state.projectiles.push({ id: 99, towerType: 'arrow', towerId: tower.id, x: boss.x, y: boss.y, tx: boss.x, ty: boss.y, targetId: 1, speed: 500, damage: 1, splash: 0, slow: 0,
      poison: { dps: 4, pct: 0, duration: 3, maxStacks: 3 } });
    tower.cooldown = 1e9;
    for (let i = 0; i < 300 && state.projectiles.length; i++) update(state, 0.01);
    assert.equal(boss.poisonDps, 4, 'Treffer angekommen');
    assert.deepEqual([boss.poisonStacks, boss.poisonCap, boss.poisonSpread, boss.poisonSpreadShare], [6, 6, 40, 0.35], 'Dosen und Weitergabe bleiben');
    assert.ok(boss.poisonUntil >= 100, 'Restdauer wird nicht kürzer');
    assert.deepEqual([boss.poisonBossFactor, boss.poisonMaxShare, boss.poisonBossMaxShare], [B.bossPctFactor, B.maxTickShare, B.bossMaxTickShare]);
  });
});
