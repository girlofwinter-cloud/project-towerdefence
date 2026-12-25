// Die Prüfung der Fünf: Kartendaten, Reihenfolge der Götter, Störungen, Hilfen und Zeichnen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, TILE } from '../src/config.js';
import { createGame, canBuild, buildTower, towerStats, startWave, update, tapMap, mapNotice, spawnEnemy } from '../src/game.js';
import { MODULES } from '../src/maps/index.js';
import { pathTiles, pointAt } from '../src/path.js';
import mod, { GODS, TRIAL_WAVES, friendCount, godState, inZone } from '../src/maps/pruefung-der-fuenf.js';
import art, { motionOf, fuenfFigures } from '../src/painted-pruefung-der-fuenf.js';
import { FUENF_POSITIONS as POS } from '../src/scenes/pruefung-der-fuenf-scene.js';
import { parseFigure } from '../src/svg-figure.js';
import { mockCtx } from './helpers.js';

const ID = 'pruefung-der-fuenf';
MAPS[ID] = mod.map; // wie auf der Testseite
const game = () => createGame({ mapId: ID, seed: 1 });
const tapGod = (s, i) => tapMap(s, (GODS[i].tiles[0] + 0.5) * TILE, (GODS[i].tiles[1] + 0.5) * TILE);
// laufende Welle ohne Nachschub
const inWave = (s, wave) => Object.assign(s, { wave, waveActive: true, spawnQueue: [], enemies: [] });
const still = (s, col, row) => {
  const e = spawnEnemy(s, 'grunt', 1);
  e.speed = 0;
  e.hp = e.maxHp = 1000;
  e.dist = distTo(s, col, row);
  update(s, 0.001);
  return e;
};
// Wegstrecke bis zur Mitte einer Wegkachel
function distTo(s, col, row) {
  for (let d = 0; d < s.path.length; d += 4) {
    const p = pointAt(s.path, d);
    if (Math.floor(p.x / TILE) === col && Math.floor(p.y / TILE) === row) return d + TILE / 2;
  }
  throw new Error(`Kachel ${col},${row} nicht auf dem Weg`);
}

test('Karte: registriert, Weg frei, 144 Bauplätze, Götter auf gesperrten Kacheln', () => {
  assert.equal(MODULES[ID], mod);
  const path = pathTiles(mod.map.waypoints);
  const blocked = new Set(mod.map.obstacles.map(([c, r]) => `${c},${r}`));
  assert.equal(blocked.size, mod.map.obstacles.length);
  for (const k of blocked) assert.ok(!path.has(k), k);
  const s = game();
  let free = 0;
  for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) if (canBuild(s, c, r).ok) free++;
  assert.equal(free, 144);
  GODS.forEach((g) => assert.ok(blocked.has(`${g.tiles[0]},${g.tiles[1]}`), g.name));
});

test('Reihenfolge: je TRIAL_WAVES Wellen prüft einer, dann ist er Freund', () => {
  const s = game();
  assert.deepEqual(GODS.map((_, i) => godState(s, i)), ['prueft', 'stein', 'stein', 'stein', 'stein']);
  inWave(s, TRIAL_WAVES);
  assert.equal(friendCount(s), 0);
  s.waveActive = false;
  assert.equal(godState(s, 0), 'freund');
  assert.equal(godState(s, 1), 'prueft');
  assert.match(mapNotice(s), /^Anemor ist Euer Freund/);
  s.wave = TRIAL_WAVES * GODS.length;
  assert.equal(friendCount(s), GODS.length);
});

test('Störung: Nebel kürzt die Reichweite nur im Kreis und nur während der Welle', () => {
  const s = game();
  s.gold = 9999;
  const near = buildTower(s, 'arrow', 6, 11).tower, far = buildTower(s, 'arrow', 19, 13).tower;
  assert.ok(inZone(GODS[0], near) && !inZone(GODS[0], far));
  const base = towerStats(far, s.modifiers).range;
  assert.equal(towerStats(near, s.modifiers).range, base);
  startWave(s);
  update(s, 0.01);
  assert.equal(towerStats(near, s.modifiers).range, base * GODS[0].buff.range);
  assert.equal(towerStats(far, s.modifiers).range, base);
});

test('Störung: Frost lähmt alle Türme im Kreis, Blitz einen reihum', () => {
  const s = game();
  s.gold = 9999;
  const a = buildTower(s, 'arrow', 17, 9).tower, b = buildTower(s, 'arrow', 17, 10).tower;
  inWave(s, TRIAL_WAVES * 2 + 1);
  s.spawnQueue = [{ type: 'grunt', at: 1e9, lane: 0 }];
  mod.update(s, GODS[2].every, {});
  assert.ok(a.stunned > 0 && b.stunned > 0 && a.frosted);
  const c = buildTower(s, 'arrow', 4, 6).tower, d = buildTower(s, 'arrow', 0, 4).tower;
  s.wave = TRIAL_WAVES * 4 + 1;
  s.ext.stunIn = null;
  mod.update(s, GODS[4].every, {});
  assert.deepEqual([c.stunned > 0, d.stunned > 0], [true, false]);
  mod.update(s, GODS[4].every, {});
  assert.ok(d.stunned > 0);
});

test('Antippen: erst Freunde helfen, nur während einer Welle und nur einmal je Welle', () => {
  const s = game();
  assert.match(tapGod(s, 0).reason, /prüft/);
  assert.match(tapGod(s, 1).reason, /wartet/);
  s.wave = TRIAL_WAVES * 2;
  assert.match(tapGod(s, 0).reason, /während einer Welle/);
  inWave(s, TRIAL_WAVES * 2 + 1);
  assert.deepEqual(tapGod(s, 0), { ok: true });
  assert.match(tapGod(s, 1).reason, /eine Hilfe/);
  s.wave++;
  assert.deepEqual(tapGod(s, 1), { ok: true });
  assert.equal(tapMap(s, 6.5 * TILE, 2.5 * TILE), null);
});

test('Hilfen wirken in ihrem Gebiet, jede einmal je Gegner', () => {
  const at = [[4, 9], [7, 11], [12, 10], [14, 4], [5, 2]];
  GODS.forEach((g, i) => {
    const s = game();
    inWave(s, TRIAL_WAVES * GODS.length + 1);
    s.spawnQueue = [{ type: 'grunt', at: 1e9, lane: 0 }];
    const e = still(s, ...at[i]), out = still(s, 17, 6);
    tapGod(s, i);
    const before = e.dist;
    e.speed = 1;
    update(s, 0.05);
    update(s, 0.05);
    if (g.help.push) assert.ok(e.dist < before && out.dist > 0, g.name);
    if (g.help.slow) assert.equal(e.slowFactor, g.help.slow);
    if (g.help.bonus) assert.ok(mod.damageFactor(s, e) > 1 && mod.damageFactor(s, out) === 1);
    if (g.help.damageShare) assert.equal(e.hp, 1000 - 1000 * g.help.damageShare, g.name);
    assert.equal(out.hp, 1000);
    assert.equal(out.helpMark, undefined);
  });
});

test('Zeichnen: alle Figuren vorhanden, alle Zustände zeichnen ohne Fehler', () => {
  for (const [name, f] of Object.entries(fuenfFigures())) assert.ok(f.els.length, name);
  const names = new Set(Object.keys(fuenfFigures()));
  const parts = [...POS.stimmung, ...[POS.stoerung, POS.hilfe, POS.freund].flatMap((o) => Object.values(o).flat())];
  for (const p of parts) {
    assert.ok(names.has(`fx-${p.fig}`), p.fig);
    motionOf(p, 1.3);
    motionOf(p, 0, true);
  }
  assert.ok(parseFigure(art.scene).all.length > 1000);
  const s = game();
  inWave(s, TRIAL_WAVES * 2 + 1);
  tapGod(s, 0);
  const m = mockCtx();
  for (const reduced of [false, true]) {
    for (const f of [art.below, art.above, art.side]) f(m.ctx, s, { t: 1, reduced, compact: false });
  }
  art.still(m.ctx);
  assert.equal(m.depth, 0);
  assert.ok(m.counts.fill > 0);
});
