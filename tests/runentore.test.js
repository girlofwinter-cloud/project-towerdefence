// Die Runentore: Sprünge durch die Tore, Ehrenrunde am umgestellten Tor, Zeichnen aller Zustände.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, TILE, COLS, ROWS, FRAME_MARGIN } from '../src/config.js';
import { createGame, canBuild, startWave, update, tapMap, mapNotice, spawnEnemy } from '../src/game.js';
import { MODULES } from '../src/maps/index.js';
import { GATE, JUMP_AT } from '../src/maps/runentore.js';
import { pathTiles } from '../src/path.js';
import art, { runentoreParts, runentoreView, warpParts, runentoreFigures, runentoreLife } from '../src/painted-runentore.js';

import { RUNENTORE_POSITIONS } from '../src/scenes/runentore-scene.js';
import { pose } from '../src/actors.js';

const map = MODULES.runentore.map;
MAPS.runentore = map;
const tip = [(GATE.area[0] + GATE.area[2]) / 2, (GATE.area[1] + GATE.area[3]) / 2];
const game = () => {
  const s = createGame({ mapId: 'runentore', seed: 1 });
  startWave(s);
  s.spawnQueue = [];
  s.lives = 1e6;
  return s;
};
const enemy = (s, dist, type = 'grunt') => {
  const e = spawnEnemy(s, type, 1);
  e.dist = dist;
  e.hp = e.maxHp = 1e9;
  return e;
};
const run = (s, seconds) => { for (let t = 0; t < seconds; t += 0.05) update(s, 0.05); };

test('Karte: kein Hindernis auf dem Weg, 132 Bauplätze, Risse und Torsteine gesperrt', () => {
  const s = createGame({ mapId: 'runentore', seed: 1 });
  const tiles = pathTiles(map.waypoints, map.jumps);
  assert.ok(map.obstacles.every(([c, r]) => !tiles.has(`${c},${r}`)));
  let free = 0;
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) free++;
  assert.equal(free, 132); // Mensch 25.12.: so wenige wie im ersten Entwurf
  assert.equal(canBuild(s, 6, 7).ok, false);
  assert.equal(canBuild(s, 12, 9).ok, true);
});

test('Sprung: am Ende der Terrasse geht es auf der nächsten weiter', () => {
  const s = game();
  const e = enemy(s, JUMP_AT[0] - 1);
  update(s, 0.05);
  assert.ok(e.x > 8 * TILE && e.y > 3 * TILE && e.y < 4 * TILE);
  e.dist = JUMP_AT[1] - 1;
  update(s, 0.05);
  assert.ok(e.x > 15 * TILE && e.y < 3 * TILE);
  assert.equal(s.ext.warps.length, 2);
});

test('Tor: lädt nur in der Welle, Antippen beim Laden wirkungslos', () => {
  const s = createGame({ mapId: 'runentore', seed: 1 });
  run(s, 2);
  assert.equal(s.ext.charge, 0);
  assert.equal(tapMap(s, ...tip).ok, false);
  assert.equal(s.ext.turned, false);
  const g = game();
  enemy(g, 0);
  run(g, GATE.recharge + 0.2);
  assert.equal(g.ext.charge, 1);
  assert.match(mapNotice(g), /geladen/);
  assert.equal(tapMap(g, ...tip).ok, true);
  assert.equal(tapMap(g, ...tip).ok, false);
  assert.equal(tapMap(g, 500, 380), null, 'Bauplatz über dem Tor bleibt ein Bauplatz');
});

test('Ehrenrunde: eine Gruppe zurück, jeder nur einmal, Bosse nicht, danach wieder geradeaus', () => {
  const s = game();
  s.ext.charge = 1;
  tapMap(s, ...tip);
  const first = enemy(s, JUMP_AT[1] - 1);
  const boss = enemy(s, JUMP_AT[1] - 1, 'boss');
  update(s, 0.05);
  assert.ok(first.dist < JUMP_AT[1] && first.dist > JUMP_AT[0]);
  assert.ok(boss.dist >= JUMP_AT[1]);
  run(s, GATE.groupWindow + 0.1);
  assert.equal(s.ext.turned, false);
  assert.ok(s.ext.charge < 0.1);
  const late = enemy(s, JUMP_AT[1] - 1);
  first.dist = JUMP_AT[1] - 1;
  update(s, 0.05);
  assert.ok(late.dist >= JUMP_AT[1]);
  assert.ok(first.dist >= JUMP_AT[1]);
});

test('Zeichnen: alle Zustände ohne NaN und nur vorhandene Figuren', () => {
  const s = game();
  const figures = runentoreFigures();
  const states = [{ charge: 0.4 }, { charge: 1 }, { charge: 1, turned: true }, { turned: true, groupUntil: 5, roundAt: 0 }];
  for (const patch of states) {
    Object.assign(s.ext, { turned: false, groupUntil: null, roundAt: null }, patch);
    for (const opts of [{}, { reduced: true }, { compact: true }]) {
      for (const [name, x, y, o] of runentoreParts(runentoreView(s), 3.7, opts)) {
        assert.ok(figures[name], name);
        assert.ok([x, y, o.s ?? 1, o.alpha ?? 1, o.rot ?? 0].every(Number.isFinite), name);
      }
    }
  }
  const parts = warpParts([{ at: 0, from: [1, 2], to: [3, 4], gold: true }], 0.2);
  assert.ok(parts.length && parts.every(([name]) => figures[name]));
  assert.ok(art.scene.startsWith('<svg'));
});

test('Runentore: Akteure mit endlicher Lage und vorhandener Figur, am Boden nur auf Gesperrtem oder im Rand', () => {
  const figures = runentoreLife(), def = map;
  const road = pathTiles(def.waypoints, def.jumps);
  const blocked = new Set(def.obstacles.map(String));
  const loose = /falter|rauch|wasser|gischt|seerose|fisch|klang/; // Tiere in der Luft, Wasser, Schall
  for (const a of RUNENTORE_POSITIONS.leben ?? []) { // Fassung Runde 2 (Mensch 25.12.) hat keine Bewohner
    assert.ok(figures[a.fig], a.fig);
    for (let t = 0; t < 40; t++) {
      const q = pose(a, t);
      assert.ok(Object.values(q).every(Number.isFinite), `${a.fig} ${t}`);
      if (a.luft || loose.test(a.fig) || q.al <= 0) continue;
      const c = Math.floor((q.x - FRAME_MARGIN) / TILE), r = Math.floor((q.y - 1 - FRAME_MARGIN) / TILE);
      if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
      assert.ok(!road.has(`${c},${r}`) && blocked.has(`${c},${r}`), `${a.fig} auf ${c},${r}`);
    }
  }
  for (const f of Object.values(figures)) assert.ok(f.els.length && f.box.every(Number.isFinite));
});
