import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, BOWL, COLS, ROWS, TILE, waveFor } from '../src/config.js';
import { createGame, canBuild, spawnEnemy, update, bowlAt, pourBowl } from '../src/game.js';
import { drawBowls } from '../src/render.js';

// Entwurfskarte nur für die Dauer des Tests anhängen (wie die Testseite)
function withHalls(fn) {
  return () => {
    MAPS.hallen = DRAFT_MAPS.hallen;
    try { fn(createGame({ mapId: 'hallen', seed: 1 })); } finally { delete MAPS.hallen; }
  };
}
// stehender Gegner auf Weg lane an Strecke at (Anteil des Stegs)
function put(s, type, lane, at = 0.6) {
  const b = s.bowls[lane];
  const e = spawnEnemy(s, type, 1, lane);
  e.speed = 0;
  e.dist = b.from + (b.to - b.from) * at;
  return e;
}
const run = (s, seconds) => { for (let t = 0; t < seconds; t += 0.02) update(s, 0.02); };

test('Versunkene Hallen: nur Entwurf, ein Eingang, ein Ausgang, genug Bauplätze, Hydra dabei', () => {
  assert.equal(MAPS.hallen, undefined);
  withHalls((s) => {
    const def = DRAFT_MAPS.hallen;
    const ways = [def.waypoints, ...def.extraPaths];
    for (const way of ways) assert.ok(way.every((p, i, a) => i === 0 || p[0] === a[i - 1][0] || p[1] === a[i - 1][1]));
    assert.equal(new Set(ways.map((w) => String(w[0]))).size, 1);
    assert.equal(new Set(ways.map((w) => String(w.at(-1)))).size, 1);
    for (const k of [...def.obstacles, ...def.water].map(String)) assert.ok(!s.blocked.has(k), `${k} nicht auf dem Weg`);
    let free = 0;
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) free++;
    assert.ok(free >= 150, `Bauplätze ${free}`);
    const seen = new Set();
    for (let wave = 1; wave <= 20; wave++) for (const e of waveFor(wave, 'hallen', {}, 1)) seen.add(e.type);
    assert.ok(seen.has('hydra'));
  })();
});

test('Schalen: Kacheln treffen ihre Schale, zu Beginn voll', withHalls((s) => {
  assert.equal(bowlAt(s, 10, 0), 0);
  assert.equal(bowlAt(s, 9, 13), 1);
  assert.equal(bowlAt(s, 10, 5), -1);
  assert.deepEqual(s.bowls.map((b) => b.charge), [1, 1]);
}));

test('Guss spült nur den eigenen Steg zurück, tötet nicht', withHalls((s) => {
  const own = put(s, 'grunt', 0), other = put(s, 'grunt', 1);
  const shared = put(s, 'grunt', 0, 1.1); // hinter dem Zusammentreffen
  const flyer = put(s, 'bat', 0);
  const before = [own, other, shared, flyer].map((e) => e.dist);
  const hp = own.hp;
  assert.equal(pourBowl(s, 0).ok, true);
  run(s, 2);
  assert.ok(Math.abs(before[0] - own.dist - BOWL.push * TILE) < 1e-6);
  assert.deepEqual([other.dist, shared.dist, flyer.dist], before.slice(1));
  assert.ok(Math.abs(hp - own.hp - own.maxHp * BOWL.damageShare) < 1e-6);
  assert.equal(other.hp, other.maxHp);
}));

test('Guss: kleiner Schaden, tötet nie', withHalls((s) => {
  const weak = put(s, 'grunt', 0);
  weak.hp = 2;
  pourBowl(s, 0);
  run(s, 2);
  assert.equal(weak.hp, 1);
  assert.ok(s.enemies.includes(weak));
}));

test('Guss: Boss nur anteilig, nie hinter die Gabelung', withHalls((s) => {
  const boss = put(s, 'boss', 1);
  const early = put(s, 'grunt', 1, 0.01);
  const at = boss.dist;
  pourBowl(s, 1);
  run(s, 2);
  assert.ok(Math.abs(at - boss.dist - BOWL.push * BOWL.bossFactor * TILE) < 1e-6);
  assert.equal(early.dist, s.bowls[1].from);
}));

test('Schalen laden einzeln und nur während der Welle nach', withHalls((s) => {
  pourBowl(s, 0);
  assert.equal(pourBowl(s, 0).ok, false);
  run(s, BOWL.duration + 1);
  assert.equal(s.bowls[0].charge, 0, 'zwischen den Wellen nicht');
  assert.equal(s.bowls[1].charge, 1);
  s.waveActive = true;
  s.spawnQueue = [{ type: 'grunt', at: 1e9 }];
  run(s, BOWL.recharge / 2);
  assert.ok(Math.abs(s.bowls[0].charge - 0.5) < 0.01);
  assert.equal(pourBowl(s, 0).ok, false);
  run(s, BOWL.recharge / 2 + 0.1);
  assert.equal(pourBowl(s, 0).ok, true);
}));

test('Schalen werden mit Name und Füllstand gezeichnet, andere Karten nicht', withHalls((s) => {
  const texts = [];
  const ctx = new Proxy({}, { get: (t, k) => (k === 'fillText' ? (x) => texts.push(x) : t[k] ?? (() => {})), set: (t, k, v) => { t[k] = v; return true; } });
  s.bowls[1].charge = 0.5;
  drawBowls(ctx, s);
  assert.deepEqual(texts, ['Obere Schale', 'Antippen!', 'Untere Schale', '50 %']);
  texts.length = 0;
  drawBowls(ctx, createGame({ mapId: 'meadow' }));
  assert.equal(texts.length, 0);
}));
