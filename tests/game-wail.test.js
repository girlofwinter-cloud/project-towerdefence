// B-214: Klagegeist (wail) lähmt Türme im Umkreis; nur auf der Karte graveyard ab Welle 9
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, spawnEnemy, buildTower, canBuild, update } from '../src/game.js';
import { ENEMY_TYPES, NEW_ENEMY_WAVES, MAPS, TILE, MAX_WAVES, newEnemyCount, waveFor } from '../src/config.js';

const W = ENEMY_TYPES.wail;
const DT = 0.05;

// Klagegeist auf dem Weg festhalten (Tempo 0, viele HP) und Bauplätze innen (<= stunRadius) und außen (> stunRadius,
// aber in Pfeilturm-Reichweite) suchen
function setup() {
  const s = createGame({ mapId: 'graveyard' });
  s.gold = 1e6;
  const e = spawnEnemy(s, 'wail', 1, 0);
  e.speed = 0;
  e.hp = e.maxHp = 1e9;
  e.dist = 6 * TILE;
  update(s, 1e-6); // Position auf dem Weg setzen
  const tiles = [];
  for (let c = 0; c < 20; c++) for (let r = 0; r < 14; r++) {
    if (!canBuild(s, c, r).ok) continue;
    tiles.push({ c, r, d: Math.hypot((c + 0.5) * TILE - e.x, (r + 0.5) * TILE - e.y) });
  }
  const inside = tiles.find((t) => t.d <= W.stunRadius * TILE);
  const outside = tiles.find((t) => t.d > W.stunRadius * TILE + 1 && t.d <= 2.5 * TILE);
  assert.ok(inside && outside, 'Bauplätze gefunden');
  const tIn = buildTower(s, 'arrow', inside.c, inside.r).tower;
  const tOut = buildTower(s, 'arrow', outside.c, outside.r).tower;
  return { s, e, tIn, tOut };
}
// Simuliert secs Sekunden und zählt die neuen Geschosse je Turm (ids, die nach einem Schritt erstmals auftauchen)
function run(s, secs, seen = new Set()) {
  const shots = new Map();
  for (let t = 0; t < secs - 1e-9; t += DT) {
    update(s, DT);
    for (const p of s.projectiles) if (!seen.has(p.id)) { seen.add(p.id); shots.set(p.towerId, (shots.get(p.towerId) || 0) + 1); }
  }
  return (tower) => shots.get(tower.id) || 0;
}

test('B-214: Klagegeist-Werte stehen in config.js', () => {
  assert.equal(W.name, 'Klagegeist');
  assert.deepEqual([W.hp, W.speed, W.reward, W.leak], [70, 1.3, 8, 1]);
  assert.deepEqual([W.stunInterval, W.stunRadius, W.stunDuration], [6, 1.5, 1.5]);
  assert.notEqual(W.flying, true, 'schwebt, zählt aber nicht als Flieger');
});

test('B-214: gelähmter Turm schießt nicht, danach wieder; nur Türme im Radius', () => {
  const { s, e, tIn, tOut } = setup();
  e.wailAt = s.time + DT / 2;
  const seen = new Set(s.projectiles.map((p) => p.id));
  update(s, DT);
  for (const p of s.projectiles) seen.add(p.id);
  assert.ok(tIn.stunned > 0 && tIn.stunned <= W.stunDuration, 'Turm im Radius gelähmt');
  assert.equal(tIn.stunMax, W.stunDuration);
  assert.ok(!(tOut.stunned > 0), 'Turm außerhalb nicht gelähmt');
  assert.ok(s.effects.some((f) => f.kind === 'wailPulse'), 'Puls-Ereignis für die Darstellung');
  const during = run(s, W.stunDuration - 2 * DT, seen);
  assert.ok(tIn.stunned > 0, 'noch gelähmt');
  assert.equal(during(tIn), 0, 'gelähmter Turm schießt nicht');
  assert.ok(during(tOut) > 0, 'Turm außerhalb schießt weiter');
  const after = run(s, 1, seen);
  assert.equal(tIn.stunned, 0, 'Lähmung vorbei');
  assert.ok(after(tIn) > 0, 'schießt danach wieder');
});

test('B-214: Lähm-Takt alle 6 s, auch eingefroren', () => {
  const { s, e, tIn } = setup();
  const pulses = [];
  const t0 = s.time;
  e.frozenUntil = s.time + 100; // Lähm-Zähler läuft eingefroren weiter
  for (let i = 0; i < Math.round(19 / DT); i++) {
    const was = tIn.stunned || 0;
    update(s, DT);
    if (tIn.stunned > was) pulses.push(s.time - t0); // Lähmung neu gesetzt = Puls
  }
  assert.equal(pulses.length, 3, 'drei Pulse in 19 s');
  for (let i = 0; i < pulses.length; i++) assert.ok(Math.abs(pulses[i] - (i + 1) * W.stunInterval) < 2 * DT, `Puls ${i + 1} bei ${pulses[i]}`);
});

test('B-214: toter Klagegeist lähmt nicht', () => {
  const { s, e, tIn } = setup();
  e.hp = 0;
  e.wailAt = s.time + DT / 2;
  update(s, DT);
  assert.ok(!(tIn.stunned > 0));
});

test('B-214: Klagegeister auf allen Karten außer der Wiese, ab Welle 9', () => {
  // Karawanenrast: Klagegeist gestrichen (neue Besetzung, Mensch 23.12.)
  const WAIL_MAPS = Object.keys(MAPS).filter((id) => id !== 'meadow' && !MAPS[id].world);
  assert.deepEqual([...NEW_ENEMY_WAVES.wail.maps].sort(), [...WAIL_MAPS].sort());
  assert.equal(NEW_ENEMY_WAVES.wail.from, 9);
  const count = (w, id) => waveFor(w, id).filter((x) => x.type === 'wail').length;
  for (let w = 1; w <= MAX_WAVES; w++) {
    for (const id of WAIL_MAPS) assert.equal(count(w, id) > 0, w >= 9, `${id} Welle ${w}`);
    assert.equal(newEnemyCount('wail', w, 'graveyard') > 0, w >= 9);
    for (const id of Object.keys(MAPS)) if (!WAIL_MAPS.includes(id)) assert.equal(count(w, id), 0, `${id} Welle ${w}`);
  }
  for (let w = 1; w <= MAX_WAVES; w++) for (const id of ['caravan', 'giants']) assert.equal(count(w, id), 0, `${id} Welle ${w}`);
  assert.equal(count(9, 'graveyard'), 1);
  // auf den neuen Karten gedämpft: höchstens ein Klagegeist je Welle, Friedhof bleibt bei bis zu 3
  for (let w = 9; w <= MAX_WAVES; w++) for (const id of WAIL_MAPS.filter((m) => m !== 'graveyard')) assert.equal(count(w, id), 1, `${id} Welle ${w}`);
  assert.equal(count(MAX_WAVES, 'graveyard'), 3);
});
