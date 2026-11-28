// Tester-Randfälle Endlos-Modus Teil 2 (B-236 Bonus-Wahl, B-237 Meilensteine, B-238 Zinsen, B-239 Deckel).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENDLESS, MAX_WAVES, ENEMY_TYPES, endlessStage, endlessRewardFactor, endlessBossCount } from '../src/config.js';
import { createGame, startWave, update, chooseBonus, setAutoWave, spawnEnemy, maxLives } from '../src/game.js';
import { snapshotRun, restoreRun } from '../src/endless-save.js';
import { recordEndlessBadge, endlessProgress, nextEndlessMilestone, loadProgress, saveProgress, recordResult } from '../src/progress.js';
import { endlessCards, endlessResultLines } from '../src/screens.js';

const POOL = ENDLESS.bonusPool;
const EVERY = ENDLESS.bonus.every;
const roundtrip = (x) => JSON.parse(JSON.stringify(x));
function clearWave(s) {
  s.spawnQueue = [];
  s.enemies = [];
  for (const g of s.graveyards || []) g.queue.length = 0;
  update(s, 1 / 60);
}
function memStore() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
}

test('Bonus-Wahl: Auto-Welle aus und wieder an während offenem Angebot startet keinen Countdown', () => {
  const s = createGame({ mode: 'endless', seed: 3, autoWave: true });
  while (s.wave < EVERY) { assert.equal(startWave(s).ok, true); clearWave(s); if (s.wave < EVERY) s.autoWaveIn = null; }
  assert.ok(s.bonusOffer, 'Angebot offen');
  assert.equal(s.autoWaveIn, null);
  setAutoWave(s, false);
  setAutoWave(s, true);
  assert.equal(s.autoWaveIn, null, 'kein Countdown trotz Umschalten');
  for (let i = 0; i < 600; i++) update(s, 1 / 60);
  assert.equal(s.wave, EVERY, 'Welle startet nicht von selbst');
  chooseBonus(s, s.bonusOffer[0]);
  assert.ok(s.autoWaveIn > 0, 'nach der Wahl läuft der Countdown');
});

test('Bonus-Wahl: alle Boni voll gestapelt -> kein Angebot, Spiel läuft weiter', () => {
  const s = createGame({ mode: 'endless', seed: 3 });
  s.bonuses = Object.fromEntries(Object.entries(POOL).map(([id, b]) => [id, b.maxStacks]));
  s.wave = EVERY * 40 - 1;
  assert.equal(startWave(s).ok, true);
  clearWave(s);
  assert.equal(s.bonusOffer, null);
  assert.equal(startWave(s).ok, true, 'nächste Welle startbar');
});

test('Bonus-Wahl: Neuladen mit offenem Angebot zeigt dasselbe Angebot (kein Neu-Würfeln) und kein Countdown', () => {
  const s = createGame({ mode: 'endless', seed: 11, autoWave: true });
  while (s.wave < EVERY) { if (s.bonusOffer) chooseBonus(s, s.bonusOffer[0]); startWave(s); clearWave(s); }
  const offer = [...s.bonusOffer];
  const r = restoreRun(roundtrip(snapshotRun(s)));
  assert.ok(r);
  assert.deepEqual(r.bonusOffer, offer);
  assert.equal(r.autoWaveIn, null);
  assert.equal(startWave(r).ok, false, 'startWave verweigert nach dem Laden');
  // Wahl nach dem Laden wirkt; danach erneut speichern/laden: kein neues Angebot
  assert.equal(chooseBonus(r, offer[2]).ok, true);
  const r2 = restoreRun(roundtrip(snapshotRun(r)));
  assert.equal(r2.bonusOffer, null);
  assert.deepEqual(r2.bonuses, { [offer[2]]: 1 });
});

test('Bonus „Zähe Mauern“: Leben über START_LIVES überstehen Speichern/Laden', () => {
  const s = createGame({ mode: 'endless', seed: 1 });
  s.wave = EVERY - 1;
  startWave(s); clearWave(s);
  s.bonusOffer = ['lives'];
  const before = s.lives;
  chooseBonus(s, 'lives');
  assert.equal(s.lives, before + POOL.lives.amount);
  const r = restoreRun(roundtrip(snapshotRun(s)));
  assert.equal(r.lives, s.lives);
  assert.equal(maxLives(r), maxLives(s));
});

test('Zinsen: genau am Deckel und knapp darunter, 19 Gold ergibt 0', () => {
  const capGold = ENDLESS.interest.cap / ENDLESS.interest.rate; // 1000
  for (const [gold, want] of [[0, 0], [19, 0], [20, 1], [capGold - 1, ENDLESS.interest.cap - 1], [capGold, ENDLESS.interest.cap], [capGold * 10, ENDLESS.interest.cap]]) {
    const s = createGame({ mode: 'endless', seed: 1 });
    startWave(s);
    s.gold = gold;
    clearWave(s);
    assert.equal(s.lastInterest, want, `Gold ${gold}`);
  }
});

test('Zinsen: kein Zins bei verlorenem Lauf (Wellenende erreicht nie)', () => {
  const s = createGame({ mode: 'endless', seed: 1 });
  startWave(s);
  s.gold = 500;
  s.spawnQueue = [];
  s.enemies = [];
  s.lives = 1;
  spawnEnemy(s, 'grunt');
  s.enemies[0].dist = 1e9;
  update(s, 1 / 60);
  assert.equal(s.status, 'lost');
  assert.equal(s.gold, 500, 'kein Zins, kein Wellenbonus');
});

test('B-239: Kopfgeld-Deckel greift ab Stufe 62 und bleibt danach konstant', () => {
  const max = ENDLESS.reward.maxFactor;
  assert.ok(endlessRewardFactor(61) < max);
  assert.equal(endlessRewardFactor(62), max);
  assert.equal(endlessRewardFactor(10000), max);
  // erste Endlos-Welle mit Deckel
  let n = 1;
  while (endlessRewardFactor(endlessStage(n)) < max) n++;
  assert.equal(endlessStage(n), 62);
  // Belohnung eines Bosses bei Welle 300 bleibt klein
  const s = createGame({ mode: 'endless', seed: 1 });
  s.wave = 300;
  const e = spawnEnemy(s, 'boss');
  const boss = e ?? s.enemies.at(-1);
  assert.ok(boss.reward <= Math.round(ENEMY_TYPES.boss.reward * max), `Boss-Kopfgeld ${boss.reward}`);
});

test('B-239: Bossdeckel: Welle genau an der Grenze und weit darüber', () => {
  const b = ENDLESS.boss;
  const first = MAX_WAVES + Math.ceil((b.max - b.base) / b.perWave);
  assert.equal(endlessBossCount(first), b.max);
  assert.ok(endlessBossCount(first - 1) < b.max);
  assert.equal(endlessBossCount(100000), b.max);
});

test('B-237: Meilenstein im Wiederholungs-Lauf zählt, Rekord bleibt beim Abzeichen, kein Doppel-Eintrag', () => {
  const p = loadProgress(memStore());
  assert.equal(recordEndlessBadge(p, 'meadow', 25), 1);
  assert.equal(recordEndlessBadge(p, 'meadow', 26), 0, 'nicht doppelt');
  // Rekord des Wiederholungs-Laufs (retried) behält das Abzeichen
  recordResult(p, { mapId: 'meadow', status: 'lost', wave: 27, lives: 0, mode: 'endless', retried: true });
  assert.deepEqual(endlessProgress(p, 'meadow'), { bestWave: 27, retried: true, badge: 1 });
  assert.equal(nextEndlessMilestone(p, 'meadow'), 50);
  // Rundreise über den Speicher
  const st = memStore();
  saveProgress(st, p);
  assert.deepEqual(endlessProgress(loadProgress(st), 'meadow'), { bestWave: 27, retried: true, badge: 1 });
  // Endzeilen: Abzeichen schon vor dem Lauf -> keine neue Zeile
  assert.equal(endlessResultLines({ bestWave: 27, badge: 1 }, endlessProgress(p, 'meadow')).some((l) => l.startsWith('Neues Abzeichen')), false);
});

test('B-237: Abzeichen ohne Rekord (Lauf noch offen/abgebrochen) überlebt Laden und erscheint auf der Karte', () => {
  const p = loadProgress(memStore());
  p.maps.meadow = { bestWave: MAX_WAVES, stars: 1 };
  recordEndlessBadge(p, 'meadow', 30);
  const st = memStore();
  saveProgress(st, p);
  const q = loadProgress(st);
  assert.equal(endlessProgress(q, 'meadow').badge, 1);
  const card = endlessCards(q).find((c) => c.id === 'meadow');
  assert.equal(card.badge, 1);
  assert.equal(card.goal, 'Nächstes Ziel: Welle 50');
});
