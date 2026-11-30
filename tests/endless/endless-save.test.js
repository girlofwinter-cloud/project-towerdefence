// Tests für B-234: Endlos-Lauf speichern und fortsetzen (src/endless-save.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENDLESS_SAVE_KEY, ENDLESS, START_LIVES, applyTheme } from '../../src/config.js';
import { createGame, update, buildTower, upgradeTower, startWave, canBuild, maxLives } from '../../src/game.js';
import { chooseBonus } from '../../src/game.js'; // B-236
// B-236: offenes Bonus-Angebot (nach Welle 5) mit dem ersten Bonus schließen, damit der Lauf weitergeht
const pickBonus = (s) => { if (s.bonusOffer) chooseBonus(s, s.bonusOffer[0]); };
import { snapshotRun, restoreRun, saveRun, loadRun, clearRun, hasRun, markWaveStarted, SNAPSHOT_VERSION } from '../../src/endless-save.js';

// Fake-Speicher mit getItem/setItem/removeItem wie localStorage
function fakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
    removeItem: (k) => { delete data[k]; },
  };
}
const throwingStorage = { getItem() { throw new Error('verboten'); }, setItem() { throw new Error('voll'); }, removeItem() { throw new Error('nein'); } };

const DT = 1 / 30;

// Endlos-Spiel mit fester Bau-Strategie: Türme gemischter Typen am Weg, einige auf Stufe 2 und 3
function setupGame(mapId = 'meadow') {
  const s = createGame({ mapId, mode: 'endless', seed: 7 });
  s.gold = 12000;
  const types = ['cannon', 'frost', 'arrow', 'lightning', 'sniper'];
  let n = 0, k = 0;
  for (let r = 0; r < 14 && n < 16; r++) for (let c = 0; c < 20 && n < 16; c++) {
    k++; // nur jede dritte Kachel, damit die Türme über die Karte verteilt stehen
    const nearPath = s.blocked.has(`${c},${r + 1}`) || s.blocked.has(`${c},${r - 1}`);
    if (!nearPath || !canBuild(s, c, r).ok || k % 3) continue;
    const { tower } = buildTower(s, types[n % types.length], c, r);
    if (n < 10) { upgradeTower(s, tower.id); upgradeTower(s, tower.id); }
    else if (n < 14) upgradeTower(s, tower.id);
    n++;
  }
  return s;
}

// Läuft, bis Welle `wave` beendet ist (Auto-Start bleibt an, Countdown läuft mit)
function playUntilEnd(s, wave) {
  if (s.wave === 0) startWave(s);
  for (let i = 0; i < 200000 && !(s.wave >= wave && !s.waveActive); i++) update(s, DT);
}

const roundtrip = (snap) => JSON.parse(JSON.stringify(snap));

test('Konfiguration: Schlüssel', () => {
  assert.equal(ENDLESS_SAVE_KEY, 'td-endless-v1');
});

test('Determinismus: Speichern nach Welle 3, Laden und Weiterspielen ergibt denselben Lauf', () => {
  const a = setupGame();
  playUntilEnd(a, 3);
  assert.equal(a.status, 'playing');
  const snap = snapshotRun(a);
  assert.ok(snap);
  assert.equal(snap.wave, 3);
  assert.equal(snap.version, SNAPSHOT_VERSION);
  assert.equal(snap.path, undefined); // keine Map-Daten
  const b = restoreRun(roundtrip(snap));
  assert.ok(b);
  // Beide gleich lange weiterlaufen lassen (a ohne Unterbrechung)
  for (let i = 0; i < 200000 && !(a.wave >= 6 && !a.waveActive); i++) { pickBonus(a); pickBonus(b); update(a, DT); update(b, DT); }
  for (let i = 0; i < 30; i++) { update(a, DT); update(b, DT); } // Nachzügler-Geschosse landen lassen
  assert.equal(a.wave, 6);
  assert.equal(a.status, 'playing');
  for (const k of ['gold', 'lives', 'wave', 'kills', 'time', 'nextId', 'retried']) assert.equal(b[k], a[k], k);
  assert.ok(a.kills > 0);
  assert.deepEqual(b.towers, a.towers);
  assert.deepEqual(snapshotRun(b), snapshotRun(a));
});

test('Determinismus auf der echten Karte Nachtfriedhof: Friedhof-Trupps laufen nach dem Laden gleich weiter', () => {
  const a = setupGame('graveyard');
  assert.ok(a.graveyards.length >= 1, 'Karte hat Friedhöfe');
  playUntilEnd(a, 3);
  assert.equal(a.status, 'playing');
  const snap = snapshotRun(a);
  assert.ok(snap, 'Schnappschuss zwischen den Wellen');
  const b = restoreRun(roundtrip(snap));
  assert.ok(b);
  assert.equal(b.graveyards.length, a.graveyards.length);
  let squads = 0; // Trupp-Gegner (Lane >= Zahl der Eingänge) während des Weiterspielens
  for (let i = 0; i < 200000 && !(a.wave >= 6 && !a.waveActive); i++) {
    pickBonus(a); pickBonus(b); update(a, DT); update(b, DT);
    squads = Math.max(squads, a.enemies.filter((e) => (e.lane ?? 0) >= a.entranceCount).length);
  }
  for (let i = 0; i < 30; i++) { update(a, DT); update(b, DT); }
  assert.equal(a.wave, 6);
  assert.ok(squads > 0, 'Friedhof-Trupps sind gelaufen');
  for (const k of ['gold', 'lives', 'wave', 'kills', 'time', 'nextId', 'retried', 'status', 'nextLane']) assert.equal(b[k], a[k], k);
  assert.deepEqual(b.towers, a.towers);
  assert.deepEqual(b.graveyards, a.graveyards);
  assert.deepEqual(snapshotRun(b), snapshotRun(a));
});

test('restoreRun: nur bekannte Felder von Türmen, Geschossen und Bodenflächen; Leben höchstens maxLives', () => {
  const s = setupGame();
  playUntilEnd(s, 1);
  const snap = roundtrip(snapshotRun(s));
  snap.towers[0].evil = 5;
  snap.towers[0].range = 99; // unbekannter Zahlwert am Turm
  snap.projectiles = [{ id: 1, towerType: 'arrow', x: 1, y: 2, targetId: null, tx: 3, ty: 4, speed: 100, damage: 5, extra: 7 }];
  snap.grounds = [{ kind: 'ice', x: 1, y: 2, r: 30, until: 9, slow: 0.3, linger: 0.5, towerId: 1, born: 0, junk: 3 }];
  snap.nextId = Math.max(snap.nextId, 2);
  snap.lives = 999;
  const b = restoreRun(snap);
  assert.ok(b);
  assert.equal('evil' in b.towers[0], false);
  assert.equal('range' in b.towers[0], false);
  assert.equal('extra' in b.projectiles[0], false);
  assert.equal(b.projectiles[0].damage, 5);
  assert.equal('junk' in b.grounds[0], false);
  assert.equal(b.grounds[0].slow, 0.3);
  assert.equal(b.lives, maxLives(b));
  assert.equal(maxLives(b), START_LIVES);
  // weniger Leben bleiben unverändert
  assert.equal(restoreRun({ ...snap, lives: 3 }).lives, 3);
});

test('applyTheme: Dauer aus dem spätesten Zeitpunkt, auch wenn die Liste nicht sortiert ist', () => {
  const base = [{ type: 'grunt', at: 20 }, { type: 'bat', at: 0 }];
  const list = applyTheme(base, 'swarm', 1, {});
  const normals = list.filter((e) => e.type !== 'boss' && e.type !== 'necro');
  assert.ok(normals.length > 1);
  assert.ok(Math.abs(Math.max(...normals.map((e) => e.at)) - Math.max(20, (normals.length - 1) * ENDLESS.themeMinGap)) < 1e-9);
});

test('Schnappschuss mitten in der Welle oder außerhalb des Endlos-Modus: null', () => {
  const s = setupGame();
  startWave(s);
  update(s, DT);
  assert.equal(snapshotRun(s), null);
  for (let i = 0; i < 150; i++) update(s, DT); // B-239: 600 -> 150 Schritte, Welle 1 (jetzt Stufe 3) ist sonst schon vorbei
  assert.equal(snapshotRun(s), null); // Gegner unterwegs
  const st = fakeStorage();
  assert.equal(saveRun(st, s), false);
  assert.equal(hasRun(st, 'meadow'), 0);
  assert.equal(snapshotRun(createGame({ mapId: 'meadow' })), null);
});

test('saveRun/loadRun/hasRun/clearRun', () => {
  const s = setupGame();
  playUntilEnd(s, 1);
  const st = fakeStorage();
  assert.equal(hasRun(st, 'meadow'), 0);
  assert.equal(loadRun(st, 'meadow'), null);
  assert.ok(saveRun(st, s));
  assert.equal(hasRun(st, 'meadow'), 1);
  assert.equal(hasRun(st, 'ice'), 0);
  const res = loadRun(st, 'meadow');
  assert.equal(res.retried, false);
  assert.equal(res.state.wave, 1);
  assert.equal(res.state.mode, 'endless');
  assert.equal(res.state.seed, 7);
  assert.equal(res.state.gold, s.gold);
  assert.equal(res.state.towers.length, s.towers.length);
  // Zweite Karte daneben, clearRun löscht nur die eine
  const t = setupGame('ice');
  playUntilEnd(t, 1);
  assert.ok(saveRun(st, t));
  assert.equal(hasRun(st, 'ice'), 1);
  assert.ok(clearRun(st, 'meadow'));
  assert.equal(hasRun(st, 'meadow'), 0);
  assert.equal(hasRun(st, 'ice'), 1);
  assert.ok(clearRun(st, 'ice'));
  assert.equal(st.data[ENDLESS_SAVE_KEY], undefined); // leerer Speicher wird entfernt
  assert.equal(clearRun(st, 'ice'), false);
});

test('markWaveStarted + loadRun: Lauf gilt dauerhaft als "mit Wiederholung"', () => {
  const s = setupGame();
  playUntilEnd(s, 2);
  const st = fakeStorage();
  assert.equal(markWaveStarted(st, 'meadow'), false); // nichts gespeichert
  saveRun(st, s);
  assert.equal(loadRun(st, 'meadow').retried, false);
  assert.ok(markWaveStarted(st, 'meadow'));
  const res = loadRun(st, 'meadow');
  assert.equal(res.retried, true);
  assert.equal(res.state.retried, true);
  assert.equal(res.state.wave, 2); // Stand vor der begonnenen Welle
  // bleibt beim nächsten Laden und nach erneutem Speichern erhalten
  assert.equal(loadRun(st, 'meadow').retried, true);
  playUntilEnd(res.state, 3);
  saveRun(st, res.state);
  assert.equal(loadRun(st, 'meadow').retried, true);
  // saveRun mit inWave wirkt wie markWaveStarted
  const st2 = fakeStorage();
  saveRun(st2, s, { inWave: true });
  assert.equal(loadRun(st2, 'meadow').retried, true);
});

test('Müll, fremde Version, unbekannter Turm, Turm auf dem Weg, kaputtes JSON: null ohne Absturz', () => {
  const s = setupGame();
  playUntilEnd(s, 1);
  const good = roundtrip(snapshotRun(s));
  assert.ok(restoreRun(good));
  const pathTile = [...s.blocked][0].split(',').map(Number);
  const variants = [
    null, 42, 'x', [], {},
    { ...good, version: 99 },
    { ...good, mapId: 'mond' },
    { ...good, mapId: '__proto__' },
    { ...good, seed: 1.5 },
    { ...good, gold: -1 },
    { ...good, gold: 'viel' },
    { ...good, lives: 0 },
    { ...good, wave: NaN },
    { ...good, abilities: {} },
    { ...good, track: null },
    { ...good, towers: 'keine' },
    { ...good, towers: [{ ...good.towers[0], type: 'laser' }] },
    { ...good, towers: [{ ...good.towers[0], col: pathTile[0], row: pathTile[1] }] },
    { ...good, towers: [{ ...good.towers[0], level: 4 }] },
    { ...good, towers: [{ ...good.towers[0], level: 0 }] },
    { ...good, towers: [good.towers[0], { ...good.towers[0], id: 999 }] }, // zwei Türme auf einer Kachel
    { ...good, towers: [{ ...good.towers[0], targetMode: 'zufall' }] },
    { ...good, towers: [{ ...good.towers[0], invested: Infinity }] },
    { ...good, grounds: [{ kind: 'gift', x: 1, y: 1 }] },
    { ...good, projectiles: [{ towerType: 'laser', x: 1 }] },
  ];
  for (const v of variants) assert.equal(restoreRun(v), null, JSON.stringify(v)?.slice(0, 80));

  const bad = fakeStorage({ [ENDLESS_SAVE_KEY]: '{kaputt' });
  assert.equal(loadRun(bad, 'meadow'), null);
  assert.equal(hasRun(bad, 'meadow'), 0);
  const wrong = fakeStorage({ [ENDLESS_SAVE_KEY]: JSON.stringify({ meadow: { ...good, version: 2 }, ice: good }) });
  assert.equal(loadRun(wrong, 'meadow'), null);
  assert.equal(loadRun(wrong, 'ice'), null); // Schnappschuss passt nicht zur Karte
  assert.equal(hasRun(fakeStorage({ [ENDLESS_SAVE_KEY]: '[1,2]' }), 'meadow'), 0);
  // Werfender Speicher (privater Modus): kein Absturz
  assert.equal(saveRun(throwingStorage, s), false);
  assert.equal(loadRun(throwingStorage, 'meadow'), null);
  assert.equal(hasRun(throwingStorage, 'meadow'), 0);
  assert.equal(clearRun(throwingStorage, 'meadow'), false);
  assert.equal(markWaveStarted(throwingStorage, 'meadow'), false);
  assert.equal(saveRun(null, s), false);
});

test('B-257: netCharge wird gespeichert, alte Spielstände mit focusId/focusStacks laden weiter, Gift-/Netz-Geschosse gültig', () => {
  const s = setupGame();
  playUntilEnd(s, 1);
  const arrow = s.towers.find((t) => t.type === 'arrow');
  arrow.netCharge = 3;
  const snap = roundtrip(snapshotRun(s));
  const a = snap.towers.find((t) => t.id === arrow.id);
  assert.equal(a.netCharge, 3);
  assert.equal(restoreRun(snap).towers.find((t) => t.id === arrow.id).netCharge, 3);
  // alter Stand: focusId/focusStacks statt netCharge
  delete a.netCharge; a.focusId = null; a.focusStacks = 2;
  const old = restoreRun(snap).towers.find((t) => t.id === arrow.id);
  assert.equal(old.netCharge, 0);
  assert.equal(old.focusStacks, undefined);
  a.netCharge = -1;
  assert.equal(restoreRun(snap), null, 'ungültiger netCharge');
  delete a.netCharge;
  snap.projectiles = [
    { id: 1, towerType: 'arrow', x: 1, y: 1, targetId: null, tx: 2, ty: 2, speed: 100, damage: 5, poison: { dps: 4, duration: 3, maxStacks: 3 } },
    { id: 2, towerType: 'arrow', x: 1, y: 1, targetId: null, tx: 2, ty: 2, speed: 100, damage: 0, net: true },
  ];
  const r = restoreRun(snap);
  assert.deepEqual(r.projectiles[0].poison, { dps: 4, duration: 3, maxStacks: 3 });
  assert.equal(r.projectiles[1].net, true);
  snap.projectiles[0].poison = { dps: 'x' };
  assert.equal(restoreRun(snap), null, 'kaputtes Gift');
});
