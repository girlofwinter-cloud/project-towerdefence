// B-217: Endlos-Wellen über MAX_WAVES (config.js). Ausführen: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { MAPS, MAX_WAVES, ENEMY_TYPES, ENDLESS, NIGHTMARE, waveFor, hpScale, eliteCount, endlessBossCount, isBoss, endlessStage, endlessWaveFor, START_GOLD } from '../src/config.js';
import { modeModifiers } from '../src/game.js';

const hash = (v) => createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0, 16);
const NM = modeModifiers('nightmare');

// Fingerabdrücke vor B-217: waveFor(1..20) je Karte, normal und Albtraum
const WAVES_BEFORE = {
  meadow: '033cee58dc893609',
  ice: '835bfa34bf123dc6',
  fork: 'a79cbb607f87a6b9',
  twin: '4ca73ea573cc5fe4',
  volcano: 'e52381fdec733100',
};
const HP_BEFORE = 'fd4871830ac879d6';

test('B-217: Wellen 1 bis 20 unverändert (alle Karten, normal und Albtraum)', () => {
  for (const [id, want] of Object.entries(WAVES_BEFORE)) {
    assert.ok(MAPS[id], `Karte ${id}`);
    const w = [];
    for (let i = 1; i <= MAX_WAVES; i++) w.push([waveFor(i, id), waveFor(i, id, NM)]);
    assert.equal(hash(w), want, `Karte ${id}`);
  }
});

test('B-217: hpScale 1 bis 20 unverändert (normal und Albtraum)', () => {
  const hp = [];
  for (let i = 1; i <= MAX_WAVES; i++) hp.push(hpScale(i), hpScale(i, NIGHTMARE.hpGrowthLate));
  assert.equal(hash(hp), HP_BEFORE);
});

test('B-217: Endlos-Wellen 21 bis 150 sind gültig, normale Gegner gedeckelt', () => {
  for (const id of Object.keys(MAPS)) {
    // Deckel: normale Gegner der Welle 20 dieser Karte plus ENDLESS.normal.max
    const cap = waveFor(MAX_WAVES, id).filter((e) => !isBoss(e)).length + ENDLESS.normal.max;
    for (let w = MAX_WAVES + 1; w <= 150; w++) {
      for (const mods of [{}, NM]) {
        const list = waveFor(w, id, mods);
        assert.ok(list.length > 0, `Welle ${w}`);
        for (let i = 0; i < list.length; i++) {
          assert.ok(Object.hasOwn(ENEMY_TYPES, list[i].type), `Typ ${list[i].type}`);
          assert.ok(Number.isFinite(list[i].at), `at Welle ${w}`);
          if (i) assert.ok(list[i].at >= list[i - 1].at, `sortiert Welle ${w}`);
        }
        assert.ok(list.filter((e) => !isBoss(e)).length <= cap, `Deckel Welle ${w} ${id}`);
        assert.equal(list.filter((e) => isBoss(e)).length, endlessBossCount(w), `Bosse Welle ${w}`);
        assert.equal(list.filter((e) => e.elite).length, eliteCount(w, mods), `Eliten Welle ${w}`);
      }
    }
  }
});

test('B-217: Bosszahl wächst monoton, Welle 99 mit mindestens 10 Bossen, beide Bosstypen', () => {
  for (let w = MAX_WAVES + 5; w <= 150; w += 5) assert.ok(endlessBossCount(w) >= endlessBossCount(w - 5), `Welle ${w}`);
  for (let w = ENDLESS.boss.everyFrom + 1; w <= 150; w++) {
    assert.ok(endlessBossCount(w) >= endlessBossCount(w - 1), `Welle ${w}`);
    assert.ok(endlessBossCount(w) > 0, `Welle ${w}`);
  }
  assert.ok(endlessBossCount(MAX_WAVES + 5) > 0);
  assert.ok(endlessBossCount(99) >= 10);
  const types = new Set(waveFor(99).filter((e) => isBoss(e)).map((e) => e.type));
  assert.deepEqual([...types].sort(), ['boss', 'necro']);
});

test('B-217: Eliten wachsen in Endlos-Wellen über das bisherige Maximum', () => {
  assert.ok(eliteCount(99) > eliteCount(MAX_WAVES));
  for (let w = MAX_WAVES + 1; w <= 150; w++) assert.ok(eliteCount(w) >= eliteCount(w - 1), `Welle ${w}`);
  assert.ok(eliteCount(150) <= ENDLESS.elite.max);
});

test('B-217: hpScale wächst streng und endlich bis Welle 150, flacher als vorher', () => {
  for (let w = 2; w <= 150; w++) {
    assert.ok(Number.isFinite(hpScale(w)) && hpScale(w) > hpScale(w - 1), `Welle ${w}`);
  }
  assert.ok(Math.abs(hpScale(MAX_WAVES + 1) / hpScale(MAX_WAVES) - ENDLESS.hpGrowth) < 1e-9);
});

test('B-222: Endlos-Stufe gerafft: 2n bis rampWaves, danach n + 10, streng steigend', () => {
  assert.equal(endlessStage(1), 2);
  assert.equal(endlessStage(10), 20);
  assert.equal(endlessStage(11), 21);
  assert.equal(endlessStage(0), endlessStage(1));
  for (let n = 2; n <= 150; n++) assert.ok(endlessStage(n) > endlessStage(n - 1), `Welle ${n}`);
});

test('B-222: endlessWaveFor(n) entspricht waveFor(Stufe) auf allen Karten', () => {
  for (const id of Object.keys(MAPS)) {
    assert.deepEqual(endlessWaveFor(5, id), waveFor(10, id), id);
    assert.deepEqual(endlessWaveFor(5, id, NM), waveFor(10, id, NM), `${id} Albtraum`);
  }
});

test('B-222: Endlos-Startgold liegt über START_GOLD', () => {
  assert.ok(ENDLESS.startGold > START_GOLD);
});
