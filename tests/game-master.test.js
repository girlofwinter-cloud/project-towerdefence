// B-175/B-176: Stufe-3-Fähigkeiten der Türme (TOWER_TYPES[typ].master). Eigene Datei neben game.test.js.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, update, buildTower, spawnEnemy, enemyPath, towerStats, masterOf, masterInfo, densestCluster, stormCenter, upgradeTower, useAbility, pickTarget, sellTower } from '../src/game.js';
import { buildPath, pointAt } from '../src/path.js';
import { TOWER_TYPES, ENEMY_TYPES, TILE, MAX_LEVEL, MASTER_FX, ELITE, waveFor, MAX_WAVES, hpScale } from '../src/config.js';
import { freeTileNearPath } from './helpers.js';
import { bossBarViews } from '../src/hud.js';

// Gerader Weg in Zeile 5; Turm eine Kachel unter dem Weg bei x = 5 Kacheln vom Weganfang.
function lineSetup(type, level = MAX_LEVEL) {
  const s = createGame({ gold: 1e9, path: buildPath([[0, 5], [19, 5]], TILE) });
  const [c, r] = freeTileNearPath(s);
  const tower = buildTower(s, type, c, r).tower;
  tower.level = level;
  const start = pointAt(s.path, 0);
  tower.x = start.x + 5 * TILE;
  tower.y = start.y + TILE;
  return { s, tower };
}
// Gegner bei dist Kacheln, steht still und hält viel aus
function put(s, type, distTiles, hp = 1e6, wave = 1, elite = null) {
  const e = spawnEnemy(s, type, wave, null, elite);
  e.dist = distTiles * TILE;
  Object.assign(e, pointAt(enemyPath(s, e), e.dist));
  e.speed = 0;
  e.hp = e.maxHp = hp;
  return e;
}

describe('B-175 Grundgerüst: Stufe-3-Fähigkeit', () => {
  test('masterOf nur auf Stufe 3; masterInfo mit Vorschau auf Stufe 2', () => {
    for (const type of Object.keys(TOWER_TYPES)) {
      const m = TOWER_TYPES[type].master;
      assert.ok(m.text.length > 20 && m.text.startsWith(m.name), type);
      assert.equal(masterOf({ type, level: 1 }), null);
      assert.equal(masterOf({ type, level: 2 }), null);
      assert.equal(masterOf({ type, level: 3 }), m);
      assert.equal(masterInfo({ type, level: 1 }), '');
      assert.equal(masterInfo({ type, level: 2 }), `Auf Stufe 3: ${m.text}`);
      assert.equal(masterInfo({ type, level: 3 }), `Stufe 3: ${m.text}`);
    }
  });
});

describe('B-175 Pfeil: Mehrfachschuss', () => {
  const M = TOWER_TYPES.arrow.master;

  test('Stufe 2: nur ein Geschoss', () => {
    const { s, tower } = lineSetup('arrow', 2);
    put(s, 'grunt', 4); put(s, 'grunt', 4.5); put(s, 'grunt', 5);
    tower.cooldown = 0;
    update(s, 0.001);
    assert.equal(s.projectiles.length, 1);
  });

  test('Stufe 3: bis zu multiTargets verschiedene Ziele, Nebenziele mit extraDamage', () => {
    const { s, tower } = lineSetup('arrow');
    const a = put(s, 'grunt', 4); const b = put(s, 'grunt', 4.5); const main = put(s, 'grunt', 5); put(s, 'grunt', 3.8);
    tower.cooldown = 0;
    update(s, 0.001);
    assert.equal(s.projectiles.length, M.multiTargets);
    const ids = s.projectiles.map((p) => p.targetId);
    assert.equal(new Set(ids).size, ids.length, 'kein Ziel doppelt');
    assert.equal(ids[0], main.id, 'Hauptziel nach Zielregel "Erster"');
    assert.deepEqual(ids.slice(1).sort(), [a.id, b.id].sort());
    const dmg = towerStats(tower, s.modifiers).damage;
    assert.ok(Math.abs(s.projectiles[0].damage - dmg) < 1e-9);
    for (const p of s.projectiles.slice(1)) assert.ok(Math.abs(p.damage - dmg * M.extraDamage) < 1e-9);
  });

  test('Stufe 3: weniger Gegner als Ziele, nie dasselbe Ziel doppelt', () => {
    for (const n of [1, 2]) {
      const { s, tower } = lineSetup('arrow');
      for (let i = 0; i < n; i++) put(s, 'grunt', 4 + i * 0.5);
      tower.cooldown = 0;
      update(s, 0.001);
      assert.equal(s.projectiles.length, n);
      assert.equal(new Set(s.projectiles.map((p) => p.targetId)).size, n);
    }
  });

  test('Mehrfachschuss vergiftet alle Ziele (B-257)', () => {
    const { s, tower } = lineSetup('arrow');
    const list = [put(s, 'grunt', 5), put(s, 'grunt', 4), put(s, 'grunt', 4.5)];
    tower.cooldown = 0;
    update(s, 0.001);
    assert.ok(s.projectiles.every((p) => p.poison && p.poison.dps === TOWER_TYPES.arrow.special.poison.dps[MAX_LEVEL - 1]));
    tower.cooldown = 99;
    for (let i = 0; i < 300 && s.projectiles.length; i++) update(s, 0.001);
    for (const e of list) assert.equal(e.poisonStacks, 1, `Ziel ${e.id}`);
  });
});

describe('B-257 Königsjäger: Fangnetz', () => {
  const N = TOWER_TYPES.arrow.master.net;
  // eine Salve; das Netz-Geschoss (falls eines fliegt) wird zurückgegeben, Pfeile werden verworfen
  function salvo(s, tower) {
    tower.cooldown = 0;
    update(s, 0.001);
    const net = s.projectiles.find((p) => p.net) || null;
    s.projectiles = net ? [net] : [];
    return net;
  }
  // zweiter Turm auf einer freien Kachel, an die Stelle des Pfeilturms gesetzt
  function besideTower(s, type, tower) {
    const t = buildTower(s, type, ...freeTileNearPath(s)).tower;
    t.x = tower.x; t.y = tower.y;
    return t;
  }
  // Netz ins Ziel fliegen lassen (Turm schießt währenddessen nicht)
  function land(s, tower) {
    tower.cooldown = 99;
    for (let i = 0; i < 300 && s.projectiles.length; i++) update(s, 0.001);
  }

  test('Name, Netz lädt nach every Salven, normale Gegner bekommen nie ein Netz', () => {
    assert.equal(TOWER_TYPES.arrow.master.name, 'Königsjäger');
    const { s, tower } = lineSetup('arrow');
    put(s, 'grunt', 5); put(s, 'tank', 4.5);
    for (let i = 0; i < N.every + 3; i++) assert.equal(salvo(s, tower), null);
    assert.equal(tower.netCharge, N.every, 'geladen und gedeckelt');
  });

  test('Stufe 2: kein Netz', () => {
    const { s, tower } = lineSetup('arrow', 2);
    put(s, 'bat', 5);
    for (let i = 0; i < N.every + 1; i++) assert.equal(salvo(s, tower), null);
  });

  test('geladenes Netz fliegt auf ein Netz-Ziel, auch wenn die Salve ein anderes Ziel hat; danach neu laden', () => {
    const { s, tower } = lineSetup('arrow');
    put(s, 'grunt', 5.5); // Hauptziel der Salve ("Erster")
    const bat = put(s, 'bat', 4);
    for (let i = 0; i < N.every - 1; i++) assert.equal(salvo(s, tower), null);
    const net = salvo(s, tower);
    assert.ok(net, 'Netz nach every Salven');
    assert.equal(net.targetId, bat.id);
    assert.equal(net.damage, 0);
    assert.equal(net.poison, undefined);
    assert.equal(net.speed, N.projectileSpeed * TILE);
    assert.equal(tower.netCharge, 0);
  });

  test('ohne Netz-Ziel bleibt das Netz geladen und fliegt, sobald eins in Reichweite kommt', () => {
    const { s, tower } = lineSetup('arrow');
    put(s, 'grunt', 5);
    for (let i = 0; i < N.every; i++) salvo(s, tower);
    assert.equal(tower.netCharge, N.every);
    const wisp = put(s, 'wisp', 4);
    const net = salvo(s, tower);
    assert.equal(net?.targetId, wisp.id);
  });

  test('Flieger im Netz: am Boden, Kanone wählt und trifft ihn, nach flyerGround s fliegt er wieder', () => {
    const { s, tower } = lineSetup('arrow');
    const bat = put(s, 'bat', 4);
    for (let i = 0; i < N.every; i++) salvo(s, tower);
    s.effects = [];
    land(s, tower);
    assert.ok(bat.netted);
    assert.ok(Math.abs(bat.netUntil - s.time - N.flyerGround) < 0.01);
    assert.equal(bat.netTotal, N.flyerGround);
    assert.ok(s.effects.some((f) => f.kind === 'netCatch' && f.enemyId === bat.id));
    // Kanone (trifft sonst keine Flieger) wählt ihn und trifft ihn mit dem Splash
    const cannon = { type: 'cannon', x: tower.x, y: tower.y };
    assert.equal(pickTarget(s.enemies, cannon, 3 * TILE), bat);
    const c = besideTower(s, 'cannon', tower);
    c.cooldown = 0;
    const hp = bat.hp;
    for (let i = 0; i < 400 && bat.hp === hp; i++) update(s, 0.005);
    assert.ok(bat.hp < hp, 'Kanone trifft den Flieger im Netz');
    c.cooldown = 1e9;
    for (let i = 0; i < 80; i++) update(s, 0.05);
    assert.equal(bat.netted, false);
    assert.equal(pickTarget(s.enemies, cannon, 3 * TILE), null, 'fliegt wieder');
  });

  test('Irrlicht im Netz weicht nicht aus', () => {
    const { s, tower } = lineSetup('arrow');
    const wisp = put(s, 'wisp', 4);
    for (let i = 0; i < N.every; i++) salvo(s, tower);
    land(s, tower);
    assert.ok(s.time < wisp.netUntil);
    const f = besideTower(s, 'frost', tower); // Frost: langsames Geschoss, dem es sonst ausweicht
    tower.cooldown = 1e9;
    for (let k = 0; k < 3; k++) {
      const hp = wisp.hp;
      f.cooldown = 0;
      update(s, 0.001);
      f.cooldown = 99;
      for (let i = 0; i < 300 && s.projectiles.length; i++) update(s, 0.001);
      assert.ok(wisp.hp < hp, `Treffer ${k + 1}`);
    }
  });

  test('Glutling steht emberHold s still, Boss wird nur gebremst (netTorn)', () => {
    const { s, tower } = lineSetup('arrow');
    const ember = put(s, 'ember', 4);
    ember.speed = 1;
    for (let i = 0; i < N.every; i++) { salvo(s, tower); ember.dist = 4 * TILE; }
    land(s, tower);
    const d = ember.dist;
    tower.cooldown = 1e9;
    for (let i = 0; i < 18; i++) update(s, 0.05); // 0,9 s
    assert.equal(ember.dist, d, 'steht im Netz');
    for (let i = 0; i < 4; i++) update(s, 0.05);
    assert.ok(ember.dist > d, 'läuft danach weiter');

    const b = lineSetup('arrow');
    const boss = put(b.s, 'boss', 4);
    for (let i = 0; i < N.every; i++) salvo(b.s, b.tower);
    b.s.effects = [];
    land(b.s, b.tower);
    assert.equal(boss.netted, undefined);
    assert.equal(boss.slowFactor, N.bossSlow);
    assert.ok(Math.abs(boss.slowUntil - b.s.time - N.bossSlowDuration) < 0.01);
    assert.ok(b.s.effects.some((f) => f.kind === 'netTorn'));
  });
});

describe('B-175 Blitz: Gewitter', () => {
  const M = TOWER_TYPES.lightning.master;
  // Pulk aus zwei Goblins und einer Fledermaus, dazu ein einzelner Goblin abseits (noch in Reichweite)
  function stormSetup(level = MAX_LEVEL) {
    const { s, tower } = lineSetup('lightning', level);
    const pack = [put(s, 'grunt', 4), put(s, 'bat', 4.3), put(s, 'grunt', 4.6)];
    const lone = put(s, 'grunt', 7.5);
    tower.cooldown = 99; // normaler Kettenblitz bleibt aus
    return { s, tower, pack, lone };
  }
  const lost = (e) => e.maxHp - e.hp;

  test('densestCluster ist rein und wählt den Gegner mit den meisten Nachbarn', () => {
    const enemies = [
      { x: 0, y: 0, hp: 1 }, { x: 100, y: 0, hp: 1 }, { x: 110, y: 0, hp: 1 }, { x: 120, y: 0, hp: 1 }, { x: 105, y: 0, hp: 0 },
    ];
    const snap = JSON.stringify(enemies);
    assert.deepEqual(densestCluster(enemies, { x: 0, y: 0 }, 500, 25), { x: 100, y: 0 });
    assert.deepEqual(densestCluster(enemies, { x: 0, y: 0 }, 50, 25), { x: 0, y: 0 }, 'nur Gegner in Reichweite');
    assert.equal(densestCluster([], { x: 0, y: 0 }, 500, 25), null);
    assert.equal(JSON.stringify(enemies), snap);
  });

  test('Stufe 2: kein Gewitter', () => {
    const { s, pack, lone } = stormSetup(2);
    update(s, 0.001);
    assert.ok([...pack, lone].every((e) => lost(e) === 0));
    assert.ok(!s.effects.some((f) => f.kind === 'storm'));
  });

  test('Stufe 3: trifft das Zentrum des dichtesten Pulks und alle im Radius, auch Flieger', () => {
    const { s, tower, pack, lone } = stormSetup();
    update(s, 0.001);
    const dmg = towerStats(tower, s.modifiers).damage * M.stormDamage;
    for (const e of pack) assert.ok(Math.abs(lost(e) - dmg) < 1e-6, e.type);
    assert.equal(lost(lone), 0, 'einzelner Gegner außerhalb des Radius');
    const fx = s.effects.find((f) => f.kind === 'storm');
    assert.deepEqual([fx.x, fx.y], [pack[0].x, pack[0].y]);
    assert.equal(fx.r, M.stormRadius * TILE);
  });

  test('Takt je Turm: höchstens ein Einschlag alle stormEvery Sekunden', () => {
    const { s, tower, pack } = stormSetup();
    const t2 = buildTower(s, 'lightning', ...freeTileNearPath(s)).tower;
    t2.level = 1; // zweiter Turm ohne Gewitter stört den Takt nicht
    update(s, 0.001);
    const one = lost(pack[0]);
    for (let i = 0; i < 10; i++) { tower.cooldown = 99; t2.cooldown = 99; update(s, (M.stormEvery - 0.05) / 10); }
    assert.equal(lost(pack[0]), one, 'vor Ablauf kein zweiter Einschlag');
    tower.cooldown = 99; t2.cooldown = 99;
    update(s, 0.1);
    assert.ok(Math.abs(lost(pack[0]) - 2 * one) < 1e-6, 'danach genau ein zweiter');
  });

  test('ohne Gegner in Reichweite wartet der Einschlag', () => {
    const { s, tower } = lineSetup('lightning');
    tower.cooldown = 99;
    update(s, 0.5);
    assert.equal(tower.stormAt, undefined);
    const e = put(s, 'grunt', 4.5);
    tower.cooldown = 99;
    update(s, 0.001);
    assert.ok(lost(e) > 0);
  });
});

// Ein Schuss des Turms, Geschoss fliegt ins Ziel; danach schießt der Turm nicht mehr (cooldown 99).
function shootOnce(s, tower) {
  tower.cooldown = 0;
  update(s, 0.001);
  const p = s.projectiles[0];
  for (let i = 0; i < 100 && s.projectiles.length; i++) { tower.cooldown = 99; update(s, 0.01); }
  return p;
}
// Zeit laufen lassen, ohne dass die Türme schießen
function wait(s, seconds, dt = 0.05) {
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    for (const tw of s.towers) tw.cooldown = 99;
    update(s, dt);
  }
}
const lost = (e) => e.maxHp - e.hp;

describe('B-176 Kanone: Brandfläche', () => {
  const M = TOWER_TYPES.cannon.master;

  test('Stufe 2: keine Brandfläche', () => {
    const { s, tower } = lineSetup('cannon', 2);
    put(s, 'grunt', 4.5);
    shootOnce(s, tower);
    assert.equal(s.grounds.length, 0);
  });

  test('Stufe 3: brennt burnDuration Sekunden mit burnShare des Treffers je Sekunde, Flieger nicht', () => {
    const { s, tower } = lineSetup('cannon');
    const e = put(s, 'grunt', 4.5);
    const bat = put(s, 'bat', 4.5);
    const p = shootOnce(s, tower);
    assert.equal(s.grounds.length, 1);
    const g = s.grounds[0];
    assert.equal(g.kind, 'fire');
    assert.ok(Math.abs(g.until - s.time - M.burnDuration) < 0.02);
    const dps = p.damage * M.burnShare;
    assert.ok(Math.abs(g.dps - dps) < 1e-9);
    const afterHit = lost(e);
    wait(s, M.burnDuration + 1);
    assert.ok(Math.abs(lost(e) - afterHit - dps * M.burnDuration) < dps * 0.1, 'Schaden über die ganze Dauer (Toleranz: ein Zeitschritt)');
    assert.equal(s.grounds.length, 0, 'Fläche erlischt');
    assert.equal(lost(bat), 0, 'Flieger brennen nicht');
  });

  test('Brandschaden zählt nicht als Treffer gegen die Schale', () => {
    const { s, tower } = lineSetup('cannon');
    const e = put(s, 'beetle', 4.5);
    e.shell = ENEMY_TYPES.beetle.shellHits;
    shootOnce(s, tower);
    const shell = e.shell;
    assert.equal(shell, ENEMY_TYPES.beetle.shellHits - 1, 'Explosion nimmt eine Schicht');
    wait(s, M.burnDuration);
    assert.equal(e.shell, shell, 'Brand nimmt keine Schicht');
  });
});

describe('B-176 Frost: Eisboden', () => {
  const M = TOWER_TYPES.frost.master;
  const slowF = () => 1 - TOWER_TYPES.frost.slow;
  const slowed = (s, e) => s.time < e.slowUntil && e.slowFactor < 1;

  test('Stufe 2: kein Eisboden', () => {
    const { s, tower } = lineSetup('frost', 2);
    put(s, 'grunt', 4.5);
    shootOnce(s, tower);
    assert.equal(s.grounds.length, 0);
  });

  test('Stufe 3: Eisfläche am Treffpunkt verlangsamt Nachzügler im Radius für iceDuration', () => {
    const { s, tower } = lineSetup('frost');
    const e = put(s, 'grunt', 4.5);
    shootOnce(s, tower);
    const g = s.grounds[0];
    assert.equal(g.kind, 'ice');
    assert.equal(g.r, M.iceRadius * TILE);
    assert.deepEqual([g.x, g.y], [e.x, e.y]);
    assert.ok(Math.abs(g.until - s.time - M.iceDuration) < 0.02);
    const late = put(s, 'grunt', 4.5 + M.iceRadius * 0.5);
    const far = put(s, 'grunt', 4.5 + M.iceRadius + 0.3);
    wait(s, 0.1);
    assert.ok(slowed(s, late), 'Nachzügler auf dem Eis');
    assert.ok(Math.abs(late.slowFactor - slowF()) < 1e-9);
    assert.ok(!slowed(s, far), 'außerhalb des Radius');
    wait(s, M.iceDuration);
    const after = put(s, 'grunt', 4.5);
    wait(s, 0.1);
    assert.ok(!slowed(s, after), 'nach Ablauf kein Eis mehr');
  });

  test('Glutling und Flieger sind nicht betroffen', () => {
    const { s, tower } = lineSetup('frost');
    put(s, 'grunt', 4.5);
    shootOnce(s, tower);
    const ember = put(s, 'ember', 4.5);
    const bat = put(s, 'bat', 4.5);
    wait(s, 0.1);
    assert.ok(!slowed(s, ember));
    assert.ok(!slowed(s, bat));
  });

  test('kein Stapeln: getroffenes Ziel bleibt bei 1 - slow, stärkere Verlangsamung bleibt erhalten', () => {
    const { s, tower } = lineSetup('frost');
    const e = put(s, 'grunt', 4.5);
    shootOnce(s, tower);
    wait(s, 0.2);
    assert.ok(Math.abs(e.slowFactor - slowF()) < 1e-9);
    const strong = put(s, 'grunt', 4.5);
    strong.slowFactor = 0.2; strong.slowUntil = s.time + 5;
    wait(s, 0.2);
    assert.equal(strong.slowFactor, 0.2);
  });
});

describe('B-176 Scharfschütze: Markieren', () => {
  const M = TOWER_TYPES.sniper.master;
  function markSetup(level = MAX_LEVEL) {
    const { s, tower } = lineSetup('sniper', level);
    const e = put(s, 'grunt', 4.5);
    const arrow = buildTower(s, 'arrow', ...freeTileNearPath(s)).tower;
    arrow.x = tower.x; arrow.y = tower.y;
    arrow.cooldown = 99;
    return { s, tower, arrow, e };
  }
  function arrowHit(s, arrow, e) {
    const before = lost(e);
    s.towers.find((t) => t.type === 'sniper').cooldown = 99;
    shootOnce(s, arrow);
    return lost(e) - before;
  }

  test('Stufe 2: kein Markieren', () => {
    const { s, tower, arrow, e } = markSetup(2);
    shootOnce(s, tower);
    assert.equal(e.markedUntil, undefined);
    assert.ok(Math.abs(arrowHit(s, arrow, e) - towerStats(arrow, s.modifiers).damage) < 1e-9);
  });

  test('Stufe 3: markBonus mehr Schaden von allen Türmen, nur solange markiert', () => {
    const { s, tower, arrow, e } = markSetup();
    shootOnce(s, tower);
    assert.ok(Math.abs(lost(e) - towerStats(tower, s.modifiers).damage) < 1e-9, 'markierender Schuss selbst ohne Aufschlag');
    assert.ok(Math.abs(e.markedUntil - s.time - M.markDuration) < 0.05);
    const base = towerStats(arrow, s.modifiers).damage;
    assert.ok(Math.abs(arrowHit(s, arrow, e) - base * (1 + M.markBonus)) < 1e-9, 'Aufschlag solange markiert');
    wait(s, M.markDuration);
    assert.ok(Math.abs(arrowHit(s, arrow, e) - base) < 1e-9, 'nach Ablauf normal');
  });
});

// B-173/B-174: reine Darstellungs-Ereignisse der Stufe 3 (ändern keine Spielwerte)
describe('B-173/B-174 Optik-Ereignisse', () => {
  test('Aufstieg: Effekt ascend nur beim Aufwerten auf Stufe 3', () => {
    const { s, tower } = lineSetup('arrow', 1);
    upgradeTower(s, tower.id);
    assert.ok(!s.effects.some((f) => f.kind === 'ascend'), 'nicht auf Stufe 2');
    upgradeTower(s, tower.id);
    const fx = s.effects.filter((f) => f.kind === 'ascend');
    assert.equal(fx.length, 1);
    assert.equal(fx[0].towerId, tower.id);
    assert.equal(fx[0].max, MASTER_FX.ascend.life);
  });

  test('Gewitter: Ankündigung stormWarn kurz vor dem Einschlag, einmal je Takt; Einschlag mit Turm-Bezug', () => {
    const { s, tower } = lineSetup('lightning');
    put(s, 'grunt', 4); put(s, 'grunt', 4.3);
    tower.cooldown = 99;
    update(s, 0.001); // erster Einschlag sofort
    const strike = s.effects.find((f) => f.kind === 'storm');
    assert.equal(strike.towerId, tower.id);
    assert.equal(strike.max, MASTER_FX.storm.life);
    const every = TOWER_TYPES.lightning.master.stormEvery;
    const seen = new Set([strike]);
    let warns = 0, warnAt = null, strikeAt = null;
    for (let i = 0; i < 100 && strikeAt === null; i++) {
      tower.cooldown = 99;
      update(s, 0.05);
      for (const f of s.effects) {
        if (seen.has(f)) continue;
        seen.add(f);
        if (f.kind === 'stormWarn') { warns++; warnAt = s.time; }
        if (f.kind === 'storm') strikeAt = s.time;
      }
    }
    assert.equal(warns, 1, 'eine Ankündigung je Takt');
    assert.ok(Math.abs(strikeAt - 0.001 - every) < 0.06, 'Takt unverändert');
    assert.ok(strikeAt - warnAt > 0 && strikeAt - warnAt <= MASTER_FX.storm.tele + 0.05 + 1e-9, 'kurz vor dem Einschlag');
  });

  test('Mehrfachschuss: Treffer-Sterne für Haupt- und Nebenziele; Markierung merkt sich das erste Markieren', () => {
    const { s, tower } = lineSetup('arrow');
    put(s, 'grunt', 4); put(s, 'grunt', 4.5); put(s, 'grunt', 5);
    shootOnce(s, tower);
    const hits = s.effects.filter((f) => f.kind === 'multiHit');
    assert.equal(hits.length, 3);
    assert.deepEqual(hits.map((h) => h.main).sort(), [false, false, true]);

    const m = lineSetup('sniper');
    const e = put(m.s, 'grunt', 4.5);
    shootOnce(m.s, m.tower);
    const first = e.markedAt;
    assert.ok(Number.isFinite(first));
    wait(m.s, 0.5);
    shootOnce(m.s, m.tower);
    assert.equal(e.markedAt, first, 'erneut getroffen: kein neues Aufploppen');
  });

  test('Bodenflächen tragen ihren Beginn (born), Eis den Turm', () => {
    const { s, tower } = lineSetup('frost');
    put(s, 'grunt', 4.5);
    shootOnce(s, tower);
    const g = s.grounds[0];
    assert.ok(Number.isFinite(g.born) && g.born <= s.time);
    assert.equal(g.towerId, tower.id);
  });
});

// Review-Befunde 27.11.
describe('Review: Gewitter, Aufstieg, Elite-Schild', () => {
  const M = TOWER_TYPES.lightning.master;

  test('Gewitter: Irrlichter weichen aus (wie bei Splash und Brandfläche)', () => {
    const { s, tower } = lineSetup('lightning');
    tower.cooldown = 99;
    const pack = [put(s, 'grunt', 4), put(s, 'wisp', 4.2), put(s, 'grunt', 4.4)];
    update(s, 0.001);
    assert.ok(s.effects.some((f) => f.kind === 'storm'), 'Einschlag');
    assert.ok(pack[0].hp < pack[0].maxHp, 'Goblin getroffen');
    assert.equal(pack[1].hp, pack[1].maxHp, 'Irrlicht nicht getroffen');
  });

  test('Aufstieg auf Stufe 3: erster Einschlag erst nach stormEvery, mit Ankündigung', () => {
    const { s, tower } = lineSetup('lightning', MAX_LEVEL - 1);
    tower.cooldown = 99;
    const e = put(s, 'grunt', 4);
    assert.ok(upgradeTower(s, tower.id).ok);
    assert.ok(Math.abs(tower.stormAt - (s.time + M.stormEvery)) < 1e-9);
    update(s, 0.001);
    assert.equal(e.hp, e.maxHp, 'nicht sofort');
    let warned = false;
    for (let i = 0; i < 40 && e.hp === e.maxHp; i++) {
      tower.cooldown = 99;
      update(s, M.stormEvery / 30);
      warned ||= s.effects.some((f) => f.kind === 'stormWarn');
    }
    assert.ok(e.hp < e.maxHp, 'Einschlag nach dem Takt');
    assert.ok(warned, 'Ankündigung vorher');
    // andere Türme bekommen kein stormAt
    const { s: s2, tower: t2 } = lineSetup('arrow', MAX_LEVEL - 1);
    upgradeTower(s2, t2.id);
    assert.equal(t2.stormAt, undefined);
  });

  test('Elite-Schild: Splitter nur einmal, auch wenn der Schild nachgefüllt wird', () => {
    const { s } = lineSetup('arrow', 1);
    const e = put(s, 'grunt', 4);
    e.elite = 'shield';
    const breaks = () => s.effects.filter((f) => f.kind === 'eliteBreak').length;
    const hit = (amount) => { e.ward = amount; s.towers[0].cooldown = 99; spawnHit(s, e); };
    function spawnHit(st, en) {
      // Meteor als neutraler Schadensweg über die öffentliche API
      st.abilities.meteor.readyAt = 0;
      assert.ok(useAbility(st, 'meteor', en.x, en.y).ok, 'Meteor trifft');
    }
    hit(5);
    assert.equal(breaks(), 1);
    hit(5); // Magier füllt nach, Schild bricht erneut
    assert.equal(breaks(), 1, 'kein zweiter Splitter-Effekt');
  });
});

// B-257 Randfälle (tester): Gift-Tod, Schild, Netz auf sterbende/leakende Ziele, Verkauf/Aufrüsten, große Zeitschritte
describe('B-257 Randfälle Gift und Fangnetz', () => {
  const N = TOWER_TYPES.arrow.master.net;
  const P = TOWER_TYPES.arrow.special.poison;
  function chargeNet(s, tower) {
    for (let i = 0; i < N.every; i++) {
      tower.cooldown = 0;
      update(s, 0.001);
      s.projectiles = s.projectiles.filter((p) => p.net);
    }
    return s.projectiles.find((p) => p.net) || null;
  }

  test('Gift tötet mehrere Gegner zugleich: Belohnung je Gegner genau einmal, auch bei weiteren Schritten', () => {
    const { s, tower } = lineSetup('arrow');
    tower.cooldown = 1e9;
    const list = [put(s, 'grunt', 9), put(s, 'grunt', 9.5)];
    for (const e of list) Object.assign(e, { hp: 1, maxHp: 100, poisonStacks: 3, poisonDps: 6, poisonUntil: s.time + 3 });
    const gold = s.gold, kills = s.kills;
    for (let i = 0; i < 40; i++) update(s, 0.05);
    assert.equal(s.kills, kills + 2);
    assert.equal(s.gold, gold + list.reduce((a, e) => a + e.reward, 0));
    assert.equal(s.enemies.length, 0);
  });

  test('Gift während des Boss-Schilds (shieldUntil) macht keinen Schaden, danach wieder', () => {
    const { s, tower } = lineSetup('arrow');
    tower.cooldown = 1e9;
    const e = put(s, 'grunt', 9);
    Object.assign(e, { poisonStacks: 1, poisonDps: 4, poisonUntil: s.time + 2, shieldUntil: s.time + 1 });
    const hp = e.hp;
    for (let i = 0; i < 18; i++) update(s, 0.05); // 0,9 s im Schild
    assert.equal(e.hp, hp, 'Schild schluckt das Gift');
    for (let i = 0; i < 30; i++) update(s, 0.05);
    assert.ok(hp - e.hp > 3 && hp - e.hp < 4.5, `Gift nach dem Schild ${hp - e.hp}`);
    assert.equal(e.poisonStacks, 0);
  });

  test('Netz-Geschoss, dessen Ziel vorher stirbt: kein Absturz, kein Netz, Ladung verbraucht', () => {
    const { s, tower } = lineSetup('arrow');
    const bat = put(s, 'bat', 4);
    const net = chargeNet(s, tower);
    assert.ok(net);
    bat.hp = 0;
    tower.cooldown = 1e9;
    for (let i = 0; i < 300 && s.projectiles.length; i++) update(s, 0.001);
    assert.equal(s.projectiles.length, 0);
    assert.equal(tower.netCharge, 0);
    assert.ok(!s.effects.some((f) => f.kind === 'netCatch'));
  });

  test('Flieger im Netz stirbt oder leakt: kein Absturz, Belohnung bzw. Lebensverlust normal', () => {
    const { s, tower } = lineSetup('arrow');
    const bat = put(s, 'bat', 4);
    chargeNet(s, tower);
    tower.cooldown = 1e9;
    for (let i = 0; i < 300 && s.projectiles.length; i++) update(s, 0.001);
    assert.ok(bat.netted);
    const gold = s.gold;
    bat.hp = 1;
    Object.assign(bat, { poisonStacks: 1, poisonDps: 6, poisonUntil: s.time + 3 });
    update(s, 0.5);
    assert.equal(s.enemies.includes(bat), false);
    assert.equal(s.gold, gold + bat.reward);
    // zweiter Flieger im Netz läuft ins Ziel
    const bat2 = put(s, 'bat', 4);
    bat2.netted = true; bat2.netUntil = s.time + 3;
    bat2.speed = 1000;
    const lives = s.lives;
    update(s, 0.05);
    assert.equal(s.enemies.includes(bat2), false);
    assert.equal(s.lives, lives - bat2.leak);
  });

  test('Aufrüsten behält das geladene Netz; Verkauf mit Netz im Flug: Netz landet trotzdem', () => {
    const { s, tower } = lineSetup('arrow', 2);
    tower.netCharge = 3; // Stufe 2 hat kein Netz, Wert bleibt aber
    tower.level = MAX_LEVEL;
    const bat = put(s, 'bat', 4);
    tower.cooldown = 0;
    update(s, 0.001);
    assert.ok(s.projectiles.some((p) => p.net), 'vierte Salve wirft das Netz');
    s.projectiles = s.projectiles.filter((p) => p.net);
    s.towers = s.towers.filter((t) => t !== tower); // verkauft
    for (let i = 0; i < 300 && s.projectiles.length; i++) update(s, 0.001);
    assert.ok(bat.netted);
  });

  test('Zeitraffer: Gift-Summe und Schusszahl unabhängig vom Zeitschritt (0,001 s gegen 0,05 s)', () => {
    function runWith(dt) {
      const { s, tower } = lineSetup('arrow', 1);
      const e = put(s, 'grunt', 5);
      const id0 = s.nextId;
      let shots = 0;
      const total = Math.round(6 / dt);
      for (let i = 0; i < total; i++) {
        const before = s.nextId;
        update(s, dt);
        shots += s.nextId - before;
      }
      return { shots, id0, poisonUntil: e.poisonUntil - s.time };
    }
    const a = runWith(0.001), b = runWith(0.05);
    assert.equal(b.shots, a.shots, `Schüsse ${a.shots} gegen ${b.shots}`);
    // reines Gift mit großem Schritt: genau dps * duration
    const { s, tower } = lineSetup('arrow');
    tower.cooldown = 1e9;
    const e = put(s, 'grunt', 9);
    Object.assign(e, { poisonStacks: 3, poisonDps: 6, poisonUntil: s.time + P.duration });
    const hp = e.hp;
    for (let i = 0; i < 100; i++) update(s, 0.05);
    assert.ok(Math.abs(hp - e.hp - 18 * P.duration) < 1e-6, `Gift ${hp - e.hp}`);
  });
});

// B-258: Blitz als Schutzbrecher, Gewitter zielt auf Geschützte und Zauberer
describe('B-258 Blitz: Schutzbrecher', () => {
  const M = TOWER_TYPES.lightning.master;
  const breaks = (s) => s.effects.filter((f) => f.kind === 'shieldBreak');
  function chainShot(s, tower) { tower.cooldown = 0; tower.stormAt = 1e9; update(s, 0.001); }

  test('Kette löscht den Magier-Schild bei allen Kettengliedern und macht Schaden', () => {
    const { s, tower } = lineSetup('lightning', 1);
    const es = [put(s, 'grunt', 4), put(s, 'grunt', 4.4), put(s, 'tank', 4.8)];
    for (const e of es) e.ward = 500;
    chainShot(s, tower);
    for (const e of es) {
      assert.equal(e.ward, 0, e.type);
      assert.ok(e.hp < e.maxHp, `${e.type}: Schaden geht durch`);
    }
    const fx = breaks(s);
    assert.equal(fx.length, 3);
    assert.ok(fx.every((f) => f.type === 'ward' && Number.isFinite(f.enemyId) && f.ttl > 0 && f.ttl <= f.max));
    assert.deepEqual(fx.map((f) => f.enemyId).sort(), es.map((e) => e.id).sort());
  });

  test('Kette knackt je Treffer genau eine Schalenschicht, Schaden trotzdem', () => {
    const { s, tower } = lineSetup('lightning', 1);
    const b = put(s, 'beetle', 4.5);
    const shell = b.shell;
    chainShot(s, tower);
    assert.equal(b.shell, shell - 1);
    assert.ok(Math.abs(b.maxHp - b.hp - towerStats(tower, s.modifiers).damage) < 1e-6);
    assert.deepEqual(breaks(s).map((f) => f.type), ['shell']);
    chainShot(s, tower);
    assert.equal(b.shell, shell - 2, 'zweiter Treffer: noch eine Schicht');
  });

  test('Rüstung brechen: Blitztreffer selbst mit Rüstung, danach armorBreak s lang treffen alle Türme voll', () => {
    const { s, tower } = lineSetup('lightning', 1);
    const sh = put(s, 'shielded', 4.5);
    const armor = ENEMY_TYPES.shielded.armor;
    const dmg = towerStats(tower, s.modifiers).damage;
    chainShot(s, tower);
    assert.ok(Math.abs(sh.maxHp - sh.hp - dmg * (1 - armor)) < 1e-6, 'erster Treffer noch mit Rüstung');
    const dur = TOWER_TYPES.lightning.special.armorBreak;
    assert.ok(Math.abs(sh.armorBrokenUntil - (s.time + dur)) < 0.01);
    assert.deepEqual(breaks(s).map((f) => f.type), ['armor']);
    // zweiter Blitz im Fenster: voller Schaden, Bruch verlängert, kein neues Zeichen
    const hp = sh.hp;
    chainShot(s, tower);
    assert.ok(Math.abs(hp - sh.hp - dmg) < 1e-6, 'gebrochen: voller Schaden');
    assert.equal(breaks(s).filter((f) => f.type === 'armor').length, 1);
  });

  test('Rüstung brechen hilft anderen Türmen, endet nach armorBreak Sekunden; Gegner ohne Rüstung unberührt', () => {
    const { s, tower } = lineSetup('lightning', 1);
    const sh = put(s, 'shielded', 4.5);
    const g = put(s, 'grunt', 4.8);
    chainShot(s, tower);
    assert.ok(sh.armorBrokenUntil > s.time);
    assert.equal(g.armorBrokenUntil, undefined);
    assert.equal(breaks(s).filter((f) => f.enemyId === g.id).length, 0);
    tower.cooldown = 1e9;
    const until = sh.armorBrokenUntil;
    while (s.time < until + 0.1) update(s, 0.05);
    assert.ok(!(sh.armorBrokenUntil > s.time), 'Bruch vorbei');
  });

  test('Gewitter bricht die Rüstung im Umkreis (nach dem Einschlag)', () => {
    const { s, tower } = lineSetup('lightning', MAX_LEVEL);
    const sh = put(s, 'shielded', 4.5);
    tower.cooldown = 1e9;
    tower.stormAt = s.time;
    update(s, 0.001);
    assert.ok(sh.armorBrokenUntil > s.time);
    assert.ok(breaks(s).some((f) => f.type === 'armor' && f.enemyId === sh.id));
  });

  test('Kette bricht den Elite-Schild (eliteBreak + shieldBreak elite)', () => {
    const { s, tower } = lineSetup('lightning', 1);
    const e = spawnEnemy(s, 'tank', 10, null, 'shield');
    e.dist = 4.5 * TILE; Object.assign(e, pointAt(enemyPath(s, e), e.dist)); e.speed = 0;
    assert.ok(e.ward > 0);
    chainShot(s, tower);
    assert.equal(e.ward, 0);
    assert.equal(e.eliteShieldBroken, true);
    assert.ok(e.hp < e.maxHp);
    assert.equal(s.effects.filter((f) => f.kind === 'eliteBreak').length, 1);
    assert.deepEqual(breaks(s).map((f) => f.type), ['elite']);
  });

  test('Boss-Phasenschild (shieldUntil) bleibt unberührt, ohne Schutz kein Ereignis', () => {
    const { s, tower } = lineSetup('lightning', 1);
    const boss = put(s, 'necro', 4.5);
    boss.shieldUntil = 1e9; boss.ward = 100;
    const g = put(s, 'grunt', 4.8);
    chainShot(s, tower);
    assert.equal(boss.ward, 100);
    assert.equal(boss.hp, boss.maxHp);
    assert.ok(g.hp < g.maxHp);
    assert.equal(breaks(s).length, 0);
  });

  test('höchstens maxActive Schutzbruch-Zeichen gleichzeitig', () => {
    const { s, tower } = lineSetup('lightning', 1);
    for (let i = 0; i < 3; i++) put(s, 'beetle', 4 + i * 0.3);
    for (let i = 0; i < 6; i++) chainShot(s, tower);
    assert.equal(breaks(s).length, MASTER_FX.shieldBreak.maxActive);
  });

  test('stormCenter bevorzugt Geschützte und Zauberer, ohne sie wie densestCluster', () => {
    const t = { x: 0, y: 0 };
    const pack = [{ x: 100, y: 0, hp: 1 }, { x: 110, y: 0, hp: 1 }, { x: 120, y: 0, hp: 1 }];
    const lone = { x: 300, y: 0, hp: 1 };
    const plain = [lone, ...pack];
    assert.deepEqual(stormCenter(plain, t, 500, 25, M.protectWeight), densestCluster(plain, t, 500, 25));
    for (const prot of [{ ward: 5 }, { shell: 2 }, { type: 'mage' }, { type: 'necro' }]) {
      const es = [{ ...lone, ...prot }, ...pack];
      const snap = JSON.stringify(es);
      assert.deepEqual(stormCenter(es, t, 500, 25, M.protectWeight), { x: 300, y: 0 }, JSON.stringify(prot));
      assert.equal(JSON.stringify(es), snap, 'rein');
    }
    assert.equal(stormCenter([], t, 500, 25, M.protectWeight), null);
    assert.deepEqual(stormCenter([{ ...lone, ward: 5 }, ...pack], t, 200, 25, M.protectWeight), { x: 100, y: 0 }, 'nur in Reichweite');
  });

  test('Gewitter schlägt beim geschützten Gegner ein und bricht Schutz im Umkreis', () => {
    const { s, tower } = lineSetup('lightning');
    const pack = [put(s, 'grunt', 3), put(s, 'grunt', 3.2), put(s, 'grunt', 3.4)];
    const mage = put(s, 'mage', 6.5);
    const beetle = put(s, 'beetle', 6.8);
    mage.ward = 50;
    const shell = beetle.shell;
    tower.cooldown = 99;
    update(s, 0.001);
    const fx = s.effects.find((f) => f.kind === 'storm');
    assert.deepEqual([fx.x, fx.y], [mage.x, mage.y], 'Einschlag beim Zauberer');
    assert.equal(mage.ward, 0);
    assert.equal(beetle.shell, shell - 1);
    const dmg = towerStats(tower, s.modifiers).damage * M.stormDamage;
    assert.ok(Math.abs(beetle.maxHp - beetle.hp - dmg) < 1e-6, 'Schaden geht durch die Schale');
    assert.ok(Math.abs(mage.maxHp - mage.hp - dmg) < 1e-6, 'Schaden ohne Schild-Abzug');
    assert.ok(pack.every((e) => e.hp === e.maxHp));
    const b = breaks(s);
    assert.equal(b.length, 2);
    assert.ok(b.every((f) => f.scale === MASTER_FX.storm.breakScale));
    assert.deepEqual(b.map((f) => f.delay), [0, MASTER_FX.storm.breakStagger], 'von innen nach außen versetzt');
  });

  test('Gewitter-Ankündigung nutzt dieselbe Wahl', () => {
    const { s, tower } = lineSetup('lightning');
    put(s, 'grunt', 3); put(s, 'grunt', 3.2); put(s, 'grunt', 3.4);
    const mage = put(s, 'mage', 6.5);
    tower.cooldown = 99;
    tower.stormAt = s.time + MASTER_FX.storm.tele / 2;
    update(s, 0.001);
    const w = s.effects.find((f) => f.kind === 'stormWarn');
    assert.deepEqual([w.x, w.y], [mage.x, mage.y]);
  });
});

// B-258 Randfälle (Tester)
describe('B-258 Schutzbrecher: Randfälle', () => {
  const M = TOWER_TYPES.lightning.master;
  const LT = TOWER_TYPES.lightning;
  const breaks = (s) => s.effects.filter((f) => f.kind === 'shieldBreak');
  function chainShot(s, tower) { tower.cooldown = 0; tower.stormAt = 1e9; update(s, 0.001); }
  function placeAt(s, e, distTiles) {
    e.dist = distTiles * TILE; Object.assign(e, pointAt(enemyPath(s, e), e.dist)); e.speed = 0;
    return e;
  }

  test('Gegner stirbt durch den Blitz: keine Rüstungs-Markierung, kein armor-Zeichen, Gold einmal', () => {
    const { s, tower } = lineSetup('lightning', 1);
    const sh = put(s, 'shielded', 4.5);
    sh.hp = 1;
    const gold = s.gold;
    chainShot(s, tower);
    assert.ok(!s.enemies.includes(sh), 'tot und entfernt');
    assert.equal(sh.armorBrokenUntil, undefined);
    assert.equal(breaks(s).filter((f) => f.type === 'armor').length, 0);
    assert.equal(s.gold, gold + sh.reward);
  });

  test('Elite-Schildträger (Schild + Rüstung): Schild weg, Treffer mit Rüstung, danach Rüstung gebrochen', () => {
    const { s, tower } = lineSetup('lightning', 1);
    const e = placeAt(s, spawnEnemy(s, 'shielded', 10, null, 'shield'), 4.5);
    assert.ok(e.ward > 0 && e.armor > 0);
    const hp = e.hp;
    const dmg = towerStats(tower, s.modifiers).damage;
    chainShot(s, tower);
    assert.equal(e.ward, 0);
    assert.equal(e.eliteShieldBroken, true);
    assert.ok(Math.abs(hp - e.hp - dmg * (1 - e.armor)) < 1e-6, 'Schaden voll durch (kein Schild-Abzug), mit Rüstung');
    assert.ok(e.armorBrokenUntil > s.time);
    assert.deepEqual(breaks(s).map((f) => f.type).sort(), ['armor', 'elite']);
    assert.equal(s.effects.filter((f) => f.kind === 'eliteBreak').length, 1);
  });

  test('Elite-Schild nachgefüllt (Magier): zweiter Blitz bricht als ward, kein zweites eliteBreak', () => {
    const { s, tower } = lineSetup('lightning', 1);
    const e = placeAt(s, spawnEnemy(s, 'tank', 10, null, 'shield'), 4.5);
    chainShot(s, tower);
    e.ward = 30;
    chainShot(s, tower);
    assert.equal(e.ward, 0);
    assert.equal(s.effects.filter((f) => f.kind === 'eliteBreak').length, 1);
    assert.deepEqual(breaks(s).map((f) => f.type), ['elite', 'ward']);
  });

  test('Käfer mit Magier-Schild: beides bricht in einem Treffer, Schaden geht ganz durch', () => {
    const { s, tower } = lineSetup('lightning', 1);
    const b = put(s, 'beetle', 4.5);
    const shell = b.shell;
    b.ward = 1e4;
    chainShot(s, tower);
    assert.equal(b.ward, 0);
    assert.equal(b.shell, shell - 1);
    assert.ok(Math.abs(b.maxHp - b.hp - towerStats(tower, s.modifiers).damage) < 1e-6);
    assert.deepEqual(breaks(s).map((f) => f.type).sort(), ['shell', 'ward']);
  });

  test('Gewitter trifft Flieger-Elite mit Schild: Schild bricht, Schaden geht durch', () => {
    const { s, tower } = lineSetup('lightning', MAX_LEVEL);
    const bat = placeAt(s, spawnEnemy(s, 'bat', 10, null, 'shield'), 4.5);
    bat.hp = bat.maxHp = 1e6;
    assert.ok(bat.ward > 0, 'Elite-Fledermaus hat Schild');
    bat.ward = 1e5;
    tower.cooldown = 1e9;
    tower.stormAt = s.time;
    update(s, 0.001);
    assert.ok(s.effects.some((f) => f.kind === 'storm'));
    assert.equal(bat.ward, 0);
    assert.ok(Math.abs(bat.maxHp - bat.hp - towerStats(tower, s.modifiers).damage * M.stormDamage) < 1e-6);
  });

  test('Gewitter bricht keinen Schutz beim Irrlicht (weicht Flächenschaden aus)', () => {
    const dodgerType = 'wisp';
    assert.ok(ENEMY_TYPES.wisp.dodgeBelow > 0);
    const { s, tower } = lineSetup('lightning', MAX_LEVEL);
    const w = put(s, dodgerType, 4.5);
    w.ward = 50;
    tower.cooldown = 1e9;
    tower.stormAt = s.time;
    update(s, 0.001);
    assert.ok(s.effects.some((f) => f.kind === 'storm'), 'Gewitter schlug ein');
    assert.equal(w.ward, 50);
    assert.equal(w.hp, w.maxHp);
  });

  test('Überladung: Hauptziel mit Schild/Schale bekommt Überladung, ohne NaN bei hp 0', () => {
    const { s, tower } = lineSetup('lightning', MAX_LEVEL);
    const b = put(s, 'beetle', 4.5);
    b.ward = 1e4;
    chainShot(s, tower);
    const base = towerStats(tower, s.modifiers).damage;
    const lost = b.maxHp - b.hp;
    assert.ok(Math.abs(lost - base - 1e6 * M.overload) < 1e-6, `verloren ${lost}`);
    assert.ok(Number.isFinite(b.hp));
  });

  test('Überladung auf Schildträger: zusätzlich overload der aktuellen HP (nicht durch Rüstung halbiert)', () => {
    const { s, tower } = lineSetup('lightning', MAX_LEVEL);
    const sh = put(s, 'shielded', 4.5);
    chainShot(s, tower);
    const base = towerStats(tower, s.modifiers).damage;
    const lost = sh.maxHp - sh.hp;
    // Spezifikation: Hauptziel verliert zusätzlich overload seiner aktuellen HP
    const expected = base * (1 - sh.armor) + 1e6 * M.overload;
    assert.ok(Math.abs(lost - expected) < 1e-6, `verloren ${lost}, erwartet ${expected}`);
  });

  test('Albtraum/Bonus towerDamage multipliziert den Stufe-3-Faktor levelDamage', () => {
    const t = { type: 'lightning', level: MAX_LEVEL };
    const st = towerStats(t, { towerDamage: { lightning: 1.2 } });
    assert.ok(Math.abs(st.damage - LT.damage * M.levelDamage * 1.2) < 1e-9);
    assert.equal(st.chainFalloff, M.chainFalloff);
    const st2 = towerStats({ type: 'lightning', level: 2 }, { towerDamage: { lightning: 1.2 } });
    assert.equal(st2.chainFalloff, LT.chainFalloff, 'Stufe 2 mit Grundabfall');
  });

  test('Rüstungsbruch unabhängig vom Zeitschritt (Tempo x3): endet nach armorBreak s', () => {
    for (const dt of [0.001, 0.05, 0.15]) {
      const { s, tower } = lineSetup('lightning', 1);
      const sh = put(s, 'shielded', 4.5);
      chainShot(s, tower);
      tower.cooldown = 1e9;
      const until = sh.armorBrokenUntil;
      assert.ok(Math.abs(until - s.time - LT.special.armorBreak) < 1e-9);
      while (s.time + dt < until) { update(s, dt); assert.ok(sh.armorBrokenUntil > s.time, `dt ${dt}: noch gebrochen`); }
      update(s, dt); update(s, dt);
      assert.ok(!(sh.armorBrokenUntil > s.time), `dt ${dt}`);
    }
  });
});

// ---------- Tester-Randfälle zu B-175/B-176 (Stufe 3), B-179 (Elite) und B-180 (Nekromantin Phase 2, Welle 20, Boss-Leiste). ----------
// Ergänzt game-master.test.js und game.test.js, schwächt dort nichts ab.
describe('Gewitter: Randfälle', () => {
  const M = TOWER_TYPES.lightning.master;

  test('Aufrüsten auf Stufe 3 mitten im Kampf: kein Sofort-Einschlag, erster Einschlag mit Ankündigung', () => {
    const { s, tower } = lineSetup('lightning', 2);
    const e = put(s, 'grunt', 4.5);
    tower.cooldown = 99;
    update(s, 0.1);
    assert.ok(upgradeTower(s, tower.id).ok);
    const kinds = [];
    for (let t = 0; t < M.stormEvery + 0.5; t += 0.05) {
      tower.cooldown = 99;
      update(s, 0.05);
      for (const fx of s.effects) if ((fx.kind === 'storm' || fx.kind === 'stormWarn') && !kinds.includes(fx)) kinds.push(fx);
    }
    const first = kinds[0];
    assert.ok(first, 'es gibt ein Gewitter');
    assert.equal(first.kind, 'stormWarn', `erstes Ereignis nach dem Aufrüsten ist die Ankündigung, nicht der Einschlag (war: ${first.kind})`);
    assert.ok(lost(e) > 0, 'nach einem Takt schlägt es ein');
  });

  test('Irrlicht weicht dem Gewitter aus wie dem Splash, die anderen im Radius nehmen Schaden', () => {
    const { s, tower } = lineSetup('lightning');
    const g = put(s, 'grunt', 4.5);
    const w = put(s, 'wisp', 4.6);
    tower.cooldown = 99;
    update(s, 0.001);
    assert.ok(lost(g) > 0, 'Goblin getroffen');
    assert.equal(lost(w), 0, 'Irrlicht nimmt keinen Flächenschaden');
  });

  test('Verkaufen während der Ankündigung: kein Einschlag mehr, nichts wirft', () => {
    const { s, tower } = lineSetup('lightning');
    const e = put(s, 'grunt', 4.5);
    tower.cooldown = 99;
    update(s, 0.001); // erster Einschlag
    const after = lost(e);
    wait(s, M.stormEvery - 0.1); // Ankündigung läuft
    assert.ok(s.effects.some((fx) => fx.kind === 'stormWarn'));
    assert.ok(sellTower(s, tower.id).ok);
    wait(s, M.stormEvery * 2);
    assert.equal(lost(e), after, 'verkaufter Turm schlägt nicht mehr ein');
  });

  test('Schild der Nekromantin hält auch gegen Gewitter und Brandfläche', () => {
    const { s, tower } = lineSetup('lightning');
    const n = put(s, 'necro', 4.5, 1000);
    n.hp = 400;
    n.phase = 2;
    n.shieldUntil = s.time + 10;
    s.grounds.push({ kind: 'fire', x: n.x, y: n.y, r: TILE, until: s.time + 5, dps: 100, born: s.time });
    tower.cooldown = 99;
    update(s, 0.001);
    wait(s, 1);
    assert.equal(n.hp, 400);
  });
});

describe('Brandfläche und Eisboden: Randfälle', () => {
  test('Verkaufen der Kanone, während der Boden brennt: Brand läuft ab, Gold für Kills zählt', () => {
    const { s, tower } = lineSetup('cannon');
    const e = put(s, 'grunt', 4.5, 1e6);
    shootOnce(s, tower);
    assert.equal(s.grounds.length, 1);
    assert.ok(sellTower(s, tower.id).ok);
    e.hp = 0.5; // stirbt am Brand
    const gold = s.gold;
    wait(s, 0.2);
    assert.equal(s.enemies.includes(e), false, 'am Brand gestorben');
    assert.equal(s.gold, gold + e.reward, 'Belohnung trotz verkauftem Turm');
    wait(s, TOWER_TYPES.cannon.master.burnDuration);
    assert.equal(s.grounds.length, 0);
  });

  test('Brand löst den Phasenwechsel der Nekromantin aus und trifft dann 2 s nicht', () => {
    const s = createGame({ gold: 1e9, path: buildPath([[0, 5], [19, 5]], TILE) });
    const n = put(s, 'necro', 4.5, 1000);
    n.summonAt = 1e9;
    n.hp = 501;
    s.grounds.push({ kind: 'fire', x: n.x, y: n.y, r: TILE, until: s.time + 10, dps: 10, born: s.time });
    wait(s, 0.5);
    assert.equal(n.phase, 2);
    const hp = n.hp;
    wait(s, ENEMY_TYPES.necro.phase2.shieldDuration - 0.6); // Phase begann nach etwa 0,1 s
    assert.equal(n.hp, hp, 'Schild hält gegen den Brand');
  });

  test('Eisboden verlangsamt auch den Boss, Rückkehr zu voller Geschwindigkeit nach iceLinger', () => {
    const s = createGame({ gold: 1e9, path: buildPath([[0, 5], [19, 5]], TILE) });
    const b = put(s, 'boss', 4.5);
    s.grounds.push({ kind: 'ice', x: b.x, y: b.y, r: TILE, until: s.time + 0.5, slow: 0.5, linger: 0.25, born: s.time });
    update(s, 0.05);
    assert.ok(s.time < b.slowUntil && b.slowFactor === 0.5);
    wait(s, 1);
    assert.ok(!(s.time < b.slowUntil), 'Verlangsamung endet');
  });
});

describe('Elite und Markierung: Randfälle', () => {
  test('Elite-Schild + Markierung + Rüstung: Rüstung, dann Aufschlag, dann Schild', () => {
    const { s, tower } = lineSetup('arrow', 1);
    const e = put(s, 'shielded', 4.5, 1000, 1, 'shield');
    assert.ok(e.ward > 0, 'Elite-Schild aus spawnEnemy');
    e.ward = 30;
    e.markedUntil = s.time + 5;
    e.markBonus = TOWER_TYPES.sniper.master.markBonus;
    const dmg = towerStats(tower, s.modifiers).damage;
    const expected = dmg * (1 - ENEMY_TYPES.shielded.armor) * (1 + e.markBonus);
    shootOnce(s, tower);
    const absorbed = Math.min(30, expected);
    assert.ok(Math.abs(30 - e.ward - absorbed) < 1e-9, 'Schild schluckt den markierten Schaden nach der Rüstung');
    assert.ok(Math.abs(lost(e) - (expected - absorbed)) < 1e-9);
  });

  test('Elite-Schild bricht nur einmal (Splitter), auch wenn ein Magier später nachfüllt', () => {
    const { s, tower } = lineSetup('arrow', 1);
    const e = put(s, 'grunt', 4.5, 1000, 1, 'shield'); // Magier-Schild = wardShare * 1000
    e.ward = 1;
    const m = put(s, 'mage', 4.6);
    m.hp = m.maxHp = 1e6;
    const seen = new Set();
    const collect = () => { for (const fx of s.effects) if (fx.kind === 'eliteBreak') seen.add(fx); };
    const shoot = () => { tower.cooldown = 0; update(s, 0.001); collect(); for (let i = 0; i < 100 && s.projectiles.length; i++) { tower.cooldown = 99; update(s, 0.01); collect(); } };
    tower.targetMode = 'last';
    shoot();
    assert.equal(seen.size, 1);
    s.wardAt = s.time; // Magier zaubert
    update(s, 0.001);
    assert.ok(e.ward > 0, 'Magier-Schild auf dem Elite-Gegner');
    for (let i = 0; i < 20 && e.ward > 0; i++) shoot();
    assert.ok(!(e.ward > 0), 'Magier-Schild ist weg');
    assert.equal(seen.size, 1, 'der Magier-Schild ist kein Elite-Schild, keine zweiten Splitter');
  });

  test('Selbstheilung: nie über maxHp, kein Wiederbeleben bei hp <= 0, große dt ohne Überlauf', () => {
    const s = createGame({ gold: 0, path: buildPath([[0, 5], [19, 5]], TILE) });
    const e = put(s, 'grunt', 4.5, 100, 1, 'regen');
    e.hp = 99.9;
    update(s, 1);
    assert.equal(e.hp, 100);
    const d = put(s, 'grunt', 6, 100, 1, 'regen');
    d.hp = 0;
    update(s, 0.5);
    assert.equal(s.enemies.includes(d), false, 'toter Elite-Gegner wird entfernt, nicht geheilt');
  });
});

describe('Nekromantin: Meteor und Schild', () => {
  test('Meteor löst Phase 2 aus; ein zweiter Meteor im Schild macht keinen Schaden', () => {
    const s = createGame({ gold: 0, path: buildPath([[0, 5], [19, 5]], TILE) });
    s.wave = 15;
    const n = put(s, 'necro', 4.5, 1000 * hpScale(15), 15);
    n.summonAt = 1e9;
    n.hp = n.maxHp * 0.5 + 1;
    assert.ok(useAbility(s, 'meteor', n.x, n.y).ok);
    assert.equal(n.phase, 2);
    assert.ok(n.shieldUntil > s.time);
    const hp = n.hp;
    s.abilities.meteor.readyAt = 0;
    assert.ok(useAbility(s, 'meteor', n.x, n.y).ok);
    assert.equal(n.hp, hp);
  });
});

describe('Welle 20 und Boss-Leiste', () => {
  test(`Welle ${MAX_WAVES}: zwei Oger-Könige und eine Nekromantin, Leiste: Nekromantin + "Oger-König ×2"`, () => {
    const list = waveFor(MAX_WAVES);
    assert.equal(list.filter((e) => e.type === 'boss').length, 2);
    assert.equal(list.filter((e) => e.type === 'necro').length, 1);
    assert.ok(list.every((e) => !e.elite || ELITE.types.includes(e.type)), 'Bosse nie Elite');
    const s = createGame();
    for (const e of list.filter((x) => x.type === 'boss' || x.type === 'necro')) spawnEnemy(s, e.type, MAX_WAVES);
    const v = bossBarViews(s);
    assert.deepEqual(v.map((x) => x.name), ['Nekromantin', `${ENEMY_TYPES.boss.name} ×2`]);
    assert.equal(v[1].phase, 0);
  });

  test('zwei Nekromantinnen: zwei Leisten mit eigener Phase; Tote zählen nicht', () => {
    const s = createGame();
    const a = spawnEnemy(s, 'necro', 20);
    const b = spawnEnemy(s, 'necro', 20);
    b.phase = 2;
    b.shieldUntil = s.time + 1;
    let v = bossBarViews(s);
    assert.deepEqual(v.map((x) => [x.name, x.phase, x.shielded]), [['Nekromantin', 1, false], ['Nekromantin', 2, true]]);
    a.hp = 0;
    v = bossBarViews(s);
    assert.equal(v.length, 1);
    assert.equal(v[0].phase, 2);
  });
});

describe('Giftmeister: Gift-Splash', () => {
  const B = TOWER_TYPES.arrow.branches.b.special.poison;
  function shoot(offsets) {
    const { s, tower } = lineSetup('arrow');
    tower.branch = 'b';
    const main = put(s, 'grunt', 6);
    const others = offsets.map((d) => put(s, 'grunt', 6 + d));
    tower.cooldown = 0;
    for (let i = 0; i < 200 && !main.poisonStacks; i++) update(s, 0.02);
    return { main, others };
  }
  test('Nebenziele im Radius bekommen eine Dosis, weiter entfernte nicht', () => {
    const { main, others } = shoot([-B.splash * 0.3, -B.splash * 0.6, -B.splash * 2]) // Ziel ist der vorderste Gegner;
    assert.ok(main.poisonStacks >= 1);
    assert.ok(others[0].poisonStacks >= 1 && others[1].poisonStacks >= 1, 'Nachbarn vergiftet');
    assert.ok(!(others[2].poisonStacks > 0), 'außerhalb des Radius kein Gift');
    assert.equal(others[0].poisonPct, main.poisonPct);
  });
  test('Pfad A hat keinen Gift-Splash', () => {
    assert.equal(TOWER_TYPES.arrow.special.poison.splash, undefined);
  });
});
