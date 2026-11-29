// Tester: Randfälle Endlos-Modus (B-230 bis B-235): Speichern auf Karten mit zwei Eingängen und Friedhof,
// Frühstart, sehr hohe Wellen, Boss-Leben, Wiederholung. Ausführen: npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, ENEMY_TYPES, MAX_LEVEL, isBoss, endlessStage, endlessWaveFor, earlyStartBonus, waveBonus, hpScale, START_LIVES } from '../src/config.js';
import { createGame, update, buildTower, upgradeTower, startWave, canBuild, useAbility, spawnEnemy, stageOf, earlyStartRisk, setAutoWave } from '../src/game.js';
import { chooseBonus } from '../src/game.js'; // B-236
// B-236: offenes Bonus-Angebot (nach Welle 5) mit dem ersten Bonus schließen, damit der Lauf weitergeht
const pickBonus = (s) => { if (s.bonusOffer) chooseBonus(s, s.bonusOffer[0]); };
import { snapshotRun, restoreRun, saveRun, loadRun, markWaveStarted, hasRun } from '../src/endless-save.js';
import { pointAt } from '../src/path.js';

const DT = 1 / 30;
const GY = 'endlessGraveyardTest';
const roundtrip = (v) => JSON.parse(JSON.stringify(v));

function fakeStorage() {
  const data = {};
  return { data, getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); }, removeItem: (k) => { delete data[k]; } };
}

// Testkarte: zwei Eingänge (twin) plus ein Friedhof an einer freien senkrechten Strecke
before(() => {
  const s = createGame({ mapId: 'twin' });
  let spot = null;
  for (let c = 0; c < 20 && !spot; c++) for (let r = 1; r < 10 && !spot; r++) {
    if ([0, 1, 2, 3].every((d) => canBuild(s, c, r + d).ok)) spot = [c, r];
  }
  const [c, r] = spot;
  MAPS[GY] = { ...MAPS.twin, graveyards: [{ tiles: [[c, r]], waypoints: [[c, r + 1], [c, r + 3]] }] };
});
after(() => { delete MAPS[GY]; });

// Türme am Weg, die ersten auf Stufe 3 (Meisterfähigkeit)
function setup(mapId, seed = 11) {
  const s = createGame({ mapId, mode: 'endless', seed });
  s.gold = 40000;
  // Leben bleiben beim Standard (restoreRun kappt auf maxLives), darum dichter bauen, damit der Lauf weiterläuft
  const types = ['cannon', 'frost', 'arrow', 'lightning', 'sniper'];
  let n = 0, k = 0;
  for (let r = 0; r < 14 && n < 24; r++) for (let c = 0; c < 20 && n < 24; c++) {
    k++;
    const nearPath = s.blocked.has(`${c},${r + 1}`) || s.blocked.has(`${c},${r - 1}`);
    if (!nearPath || !canBuild(s, c, r).ok || k % 2) continue;
    const { tower } = buildTower(s, types[n % types.length], c, r);
    if (n < 16) for (let i = 1; i < MAX_LEVEL; i++) upgradeTower(s, tower.id);
    n++;
  }
  assert.ok(s.towers.some((t) => t.level === MAX_LEVEL));
  return s;
}

// Welle 1 normal, Welle 2 per Frühstart, Fähigkeiten im Kampf; danach bis Ende von Welle `wave`
function playWithEarlyStart(s, wave) {
  startWave(s);
  for (let i = 0; i < 20000 && s.spawnQueue.length; i++) update(s, DT);
  const p = pointAt(s.path, 6 * 40);
  assert.equal(useAbility(s, 'meteor', p.x, p.y).ok, true);
  useAbility(s, 'freeze');
  assert.equal(startWave(s).ok, true, 'Frühstart');
  for (let i = 0; i < 200000 && !(s.wave >= wave && !s.waveActive); i++) update(s, DT);
}

for (const mapId of ['twin', 'fork', 'volcano', 'graveyard', GY]) {
  test(`Determinismus nach Frühstart, Fähigkeiten, Stufe 3: ${mapId}`, () => {
    const a = setup(mapId);
    setAutoWave(a, true);
    playWithEarlyStart(a, 4);
    assert.equal(a.status, 'playing');
    if (mapId === GY) assert.ok(a.graveyards.length === 1 && stageOf(a) >= 3);
    if (mapId === 'graveyard') assert.ok(a.graveyards.length >= 1 && stageOf(a) >= 3, 'echte Friedhöfe aktiv');
    const b = restoreRun(roundtrip(snapshotRun(a)));
    assert.ok(b, 'Schnappschuss gültig');
    for (let i = 0; i < 200000 && !(a.wave >= 6 && !a.waveActive); i++) { pickBonus(a); pickBonus(b); update(a, DT); update(b, DT); }
    for (let i = 0; i < 30; i++) { update(a, DT); update(b, DT); }
    assert.ok(a.wave >= 6, `Welle ${a.wave}`);
    for (const key of ['gold', 'lives', 'wave', 'kills', 'time', 'nextId', 'status', 'nextLane']) assert.equal(b[key], a[key], key);
    assert.deepEqual(b.towers, a.towers);
    assert.deepEqual(b.abilities, a.abilities);
  });
}

test('Frühstart im Endlos-Modus: Bonus und HP nach Stufe, beide Wellen behalten ihre Stufe', () => {
  const s = createGame({ mapId: 'twin', mode: 'endless', seed: 5 });
  s.wave = 11; // Stufe 21 -> nächste Stufe 22
  s.lives = 10000; // ohne Türme: nicht verlieren
  startWave(s);
  for (let i = 0; i < 20000 && s.spawnQueue.length; i++) update(s, 1 / 60);
  assert.ok(s.enemies.length > 0, 'Gegner von Welle 12 noch da');
  const gold = s.gold;
  const risk = earlyStartRisk(s);
  assert.ok(risk > 0 && risk <= 1);
  const res = startWave(s);
  assert.equal(res.ok, true);
  assert.equal(res.bonus, earlyStartBonus(endlessStage(13), risk));
  assert.equal(s.gold - gold, waveBonus(endlessStage(12)) + res.bonus);
  assert.ok(s.enemies.every((e) => e.wave === 12));
  assert.ok(s.spawnQueue.length > 0 && s.spawnQueue.every((e) => e.wave === 13));
  for (let i = 0; i < 20000 && !s.enemies.some((e) => e.wave === 13); i++) update(s, 1 / 60);
  const newer = s.enemies.find((e) => e.wave === 13 && !e.elite);
  assert.equal(newer.maxHp, Math.round(ENEMY_TYPES[newer.type].hp * hpScale(endlessStage(13))));
});

test('Sehr hohe Wellen (100 bis 400): gültige Listen, begrenzte Anzahl, endliche HP und Kopfgeld', () => {
  for (const mapId of Object.keys(MAPS)) for (const seed of [1, 42, 2 ** 31 - 1]) for (const n of [100, 150, 250, 400]) {
    const list = endlessWaveFor(n, mapId, {}, seed);
    assert.ok(list.length > 0 && list.length <= 400, `${mapId} ${n}: ${list.length}`);
    for (const e of list) assert.ok(Object.hasOwn(ENEMY_TYPES, e.type) && Number.isFinite(e.at) && e.at >= 0, `${mapId} ${n}`);
    assert.ok(list.some((e) => isBoss(e)));
    assert.ok(Math.max(...list.map((e) => e.at)) < 600, 'Welle dauert nicht ewig');
  }
  const s = createGame({ mapId: 'twin', mode: 'endless', seed: 3 });
  s.wave = 399;
  assert.equal(startWave(s).ok, true);
  for (const type of Object.keys(ENEMY_TYPES)) {
    const e = spawnEnemy(s, type, 400);
    assert.ok(Number.isFinite(e.hp) && e.hp > 0 && Number.isFinite(e.reward) && e.reward >= 1, type);
  }
  for (let i = 0; i < 300; i++) update(s, 1 / 10);
  assert.ok(s.enemies.every((e) => Number.isFinite(e.hp) && Number.isFinite(e.x) && Number.isFinite(e.y)));
  assert.ok(Number.isFinite(s.gold));
});

test('Boss-Leben nur bei echten Bossen: Elite-Troll gibt keins, Albtraum-Boss keins', () => {
  const s = createGame({ mode: 'endless' });
  s.lives = START_LIVES - 3;
  s.waveActive = true;
  s.spawnQueue = [{ type: 'grunt', at: 1e9 }];
  const elite = spawnEnemy(s, 'tank', 30, null, 'armored');
  s.enemies = [elite];
  elite.hp = 0;
  update(s, 1 / 60);
  assert.equal(s.lives, START_LIVES - 3, 'Elite ohne Boss');
  const n = createGame({ mode: 'nightmare' });
  n.lives = 2;
  n.waveActive = true;
  n.spawnQueue = [{ type: 'grunt', at: 1e9 }];
  const b = spawnEnemy(n, 'boss', 10);
  n.enemies = [b];
  b.hp = 0;
  update(n, 1 / 60);
  assert.equal(n.lives, 2);
});

test('Wiederholung: Neuladen mitten in der Welle setzt zurück, retried bleibt über weitere Speicherungen', () => {
  const st = fakeStorage();
  const s = setup('twin');
  startWave(s);
  for (let i = 0; i < 200000 && s.waveActive; i++) update(s, DT);
  assert.equal(saveRun(st, s), true);
  const goldAfter1 = s.gold;
  startWave(s);
  markWaveStarted(st, 'twin');
  update(s, DT);
  assert.equal(hasRun(st, 'twin'), 1);
  const loaded = loadRun(st, 'twin');
  assert.equal(loaded.retried, true);
  assert.equal(loaded.state.wave, 1);
  assert.equal(loaded.state.gold, goldAfter1);
  const r = loaded.state;
  startWave(r);
  for (let i = 0; i < 200000 && r.waveActive; i++) update(r, DT);
  assert.equal(saveRun(st, r), true);
  const again = loadRun(st, 'twin');
  assert.equal(again.state.wave, 2);
  assert.equal(again.retried, true, 'bleibt dauerhaft markiert');
});

test('restoreRun: Turm auf Friedhofkachel oder unbekannter Karte wird abgelehnt', () => {
  const s = setup(GY);
  startWave(s);
  for (let i = 0; i < 200000 && s.waveActive; i++) update(s, DT);
  const snap = roundtrip(snapshotRun(s));
  const [c, r] = MAPS[GY].graveyards[0].tiles[0];
  const bad = roundtrip(snap);
  bad.towers[0].col = c;
  bad.towers[0].row = r;
  assert.equal(restoreRun(bad), null);
  assert.equal(restoreRun({ ...snap, mapId: 'gibtsnicht' }), null);
  assert.equal(restoreRun({ ...snap, mapId: '__proto__' }), null);
});

// ---------- Tester-Randfälle B-251: endlessWaveEndText ----------
import { endlessWaveEndText as waveEndText } from '../src/hud.js';

test('B-251 Randfall: fehlende oder negative Zinsen (alter Spielstand) erzeugen keine Meldung und kein „Zinsen“', () => {
  assert.equal(waveEndText({ interest: undefined }), null);
  assert.equal(waveEndText({ interest: -3 }), null);
  assert.equal(waveEndText(), null);
  assert.deepEqual(waveEndText({ milestone: 'M', interest: undefined }), { text: 'M', ttl: 3 });
  // Rekord ohne Meilenstein: kurze Anzeige
  assert.deepEqual(waveEndText({ record: true, interest: 4 }), { text: 'Neuer Rekord! · Zinsen +4', ttl: 2 });
});
