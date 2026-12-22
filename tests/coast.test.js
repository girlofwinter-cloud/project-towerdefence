// B-298: Küstenwache (grauer Weg): Wasserregel, zwei Landungen und Tore, Zufall der Landungen. Ausführen: npm test
import { test } from 'node:test';
import { NIGHTMARE as SURCHARGE } from '../src/config.js';
SURCHARGE.active = true; // B-394: die Albtraum-Aufschläge sind im Spiel aus; diese Datei prüft sie weiterhin
import assert from 'node:assert/strict';
import { createGame, spawnEnemy, buildTower, upgradeTower, towerStats, useAbility, stepGame, update, startWave, planLanes, inBoatWater, canBuild } from '../src/game.js';
import { MAPS, TILE, COLS, ROWS, BOAT_CANNON_BONUS, TOWER_TYPES, LANE_ASYNC, waveFor } from '../src/config.js';
import { pointAt, pathTiles } from '../src/path.js';
import { run } from './helpers.js';

const M = MAPS.coast;
const fresh = (extra = {}) => { const s = createGame({ mapId: 'coast', ...extra }); s.gold = 1e6; return s; };
// Gegner auf Weg `lane` an Strecke `dist` (px) stellen
function placeEnemy(s, lane, dist, type = 'grunt') {
  const e = spawnEnemy(s, type, 1, lane);
  e.dist = dist;
  const p = pointAt(s.paths[lane], dist);
  e.x = p.x; e.y = p.y;
  return e;
}
// Länge des Wasserabschnitts je Weg (px): bis zur ersten Landkachel (Steg)
const dockDist = (lane) => {
  const [c, r] = M.docks[lane];
  return s0.paths[lane].points.findIndex((p) => Math.floor(p.x / TILE) === c && Math.floor(p.y / TILE) === r);
};
const s0 = createGame({ mapId: 'coast' });
const dockD = (lane) => s0.paths[lane].segments[dockDist(lane) - 1].start + s0.paths[lane].segments[dockDist(lane) - 1].len - TILE / 2; // Wasser endet an der Kante der Stegkachel

test('Küstenwache: Aufbau: 20x14, zwei Eingänge, Meer oben und links (~40 %), Wasser nicht bebaubar, Wasser nie auf dem Weg', () => {
  const s = createGame({ mapId: 'coast' });
  assert.equal(s.paths.length, 2);
  assert.equal(s.entranceCount, 2);
  const share = s.sea.size / (COLS * ROWS);
  assert.ok(share > 0.35 && share < 0.5, `Meer ${Math.round(share * 100)} %`);
  for (const k of s.sea) { const [c, r] = k.split(',').map(Number); assert.ok(r < 4 || c < 4, `${k} oben oder links`); }
  for (const k of s.water) assert.ok(!s.blocked.has(k) && s.sea.has(k));
  assert.equal(canBuild(s, 5, 2).reason, 'Hier ist Wasser');
  assert.equal(canBuild(s, 2, 8).reason, 'Hier ist Wasser');
  assert.equal(M.docks.length, 2);
  for (const [c, r] of M.docks) assert.ok(!s.sea.has(`${c},${r}`) && s.blocked.has(`${c},${r}`), `Steg ${c},${r} ist Wegkachel an Land`);
  // zwei getrennte Landwege und zwei Tore (verschiedene Ausgänge, kein gemeinsames Wegstück)
  const [a, b] = [M.waypoints, M.extraPaths[0]];
  assert.notDeepEqual(a.at(-1), b.at(-1));
  const ta = pathTiles(a), tb = pathTiles(b);
  assert.deepEqual([...ta].filter((k) => tb.has(k)), [], 'Wege teilen keine Kachel');
});

test('Küstenwache: Wasserabschnitt endet am Steg: davor im Wasser, danach an Land (beide Wege)', () => {
  const s = fresh();
  for (const lane of [0, 1]) {
    const d = dockD(lane);
    assert.ok(d > 5 * TILE, `Weg ${lane}: Wasserweg hat Länge`);
    assert.equal(inBoatWater(s, placeEnemy(s, lane, 2 * TILE)), true, `Weg ${lane}: vorn im Wasser`);
    assert.equal(inBoatWater(s, placeEnemy(s, lane, d - 4)), true, `Weg ${lane}: kurz vor dem Steg im Wasser`);
    assert.equal(inBoatWater(s, placeEnemy(s, lane, d + TILE)), false, `Weg ${lane}: nach der Landung an Land`);
  }
  const off = spawnEnemy(s, 'grunt', 1, 0); // Startpunkt außerhalb des Felds (Meer links)
  assert.equal(inBoatWater(s, off), true);
  assert.equal(inBoatWater(createGame({ mapId: 'meadow' }), { x: 10, y: 10 }), false, 'andere Karten ohne Boote');
});

// Turm an Land neben dem Wasserweg bauen, Gegner im Wasser in Reichweite; zählt Schaden nach einigen Sekunden
function waterShot(type, level = 1) {
  const s = fresh();
  const e = placeEnemy(s, 0, 8 * TILE); // Weg 0, Reihe 1, x ~ 8,5
  e.speed = 0;
  // Turm direkt unter dem Wasser (Zeile 4), nahe genug für jede Reichweite
  const res = buildTower(s, type, 8, 4);
  assert.ok(res.ok, res.reason);
  for (let i = 1; i < level; i++) upgradeTower(s, res.tower.id);
  s.waveActive = true; // Gegner existieren schon, Welle läuft (kein Spawn nötig)
  run(s, 3);
  return { hit: e.hp < e.maxHp, e, tower: res.tower, s };
}

test('Küstenwache: im Wasser trifft nur die Kanone (hitsWater), die anderen Türme ignorieren Boote', () => {
  for (const type of Object.keys(TOWER_TYPES)) {
    const { hit, e, s, tower } = waterShot(type);
    const expected = type === 'cannon';
    assert.equal(!!TOWER_TYPES[type].hitsWater, expected, `${type}: hitsWater`);
    assert.equal(hit, expected, `${type}: ${hit ? 'trifft' : 'ignoriert'} das Boot (hp ${e.hp}/${e.maxHp})`);
  }
});

test('Küstenwache: dieselben Türme treffen denselben Gegner an Land (Regel gilt nur im Wasser)', () => {
  for (const type of Object.keys(TOWER_TYPES)) {
    const s = fresh();
    const e = placeEnemy(s, 0, dockD(0) + TILE / 2); // auf der Stegkachel (12,4), an Land
    e.speed = 0;
    assert.equal(inBoatWater(s, e), false);
    const [c, r] = [Math.floor(e.x / TILE) + 1, Math.floor(e.y / TILE)];
    const res = buildTower(s, type, c, r);
    assert.ok(res.ok, `${type}: ${res.reason}`);
    s.waveActive = true;
    run(s, 3);
    assert.ok(e.hp < e.maxHp, `${type} trifft an Land`);
  }
});

test('Küstenwache: ein Gegner springt vom Wasser an Land: kurze Türme nehmen ihn erst nach der Landung als Ziel', () => {
  const s = fresh();
  const e = placeEnemy(s, 0, dockD(0) - 3); // knapp vor dem Steg
  const res = buildTower(s, 'arrow', 11, 5); // direkt neben dem Steg (12,4)
  assert.ok(res.ok);
  e.speed = 0;
  s.waveActive = true;
  run(s, 1);
  assert.equal(e.hp, e.maxHp, 'im Wasser ignoriert');
  const p = pointAt(s.paths[0], dockD(0) + 10);
  Object.assign(e, { dist: dockD(0) + 10, x: p.x, y: p.y });
  run(s, 2);
  assert.ok(e.hp < e.maxHp, 'an Land getroffen');
});

test('Küstenwache: Meteor und Kälteschock treffen Boote im Wasser nicht, an Land schon', () => {
  const s = fresh();
  const boat = placeEnemy(s, 0, 6 * TILE, 'tank');
  const land = placeEnemy(s, 0, dockD(0) + 2 * TILE, 'tank');
  assert.ok(inBoatWater(s, boat) && !inBoatWater(s, land));
  assert.ok(useAbility(s, 'meteor', boat.x, boat.y).ok);
  assert.equal(boat.hp, boat.maxHp, 'Meteor: Boot unversehrt');
  const s2 = fresh();
  const b2 = placeEnemy(s2, 0, 6 * TILE, 'tank');
  const l2 = placeEnemy(s2, 0, dockD(0) + 2 * TILE, 'tank');
  assert.ok(useAbility(s2, 'meteor', l2.x, l2.y).ok);
  assert.ok(l2.hp < l2.maxHp, 'Meteor trifft an Land');
  const s3 = fresh();
  const b3 = placeEnemy(s3, 0, 6 * TILE, 'tank');
  const l3 = placeEnemy(s3, 0, dockD(0) + 2 * TILE, 'tank');
  assert.ok(useAbility(s3, 'freeze').ok);
  assert.ok(!(s3.time < b3.slowUntil) && !(b3.slowUntil > 0), 'Kälteschock: Boot nicht verlangsamt');
  assert.ok(l3.slowUntil > s3.time, 'Kälteschock: Gegner an Land verlangsamt');
  assert.equal(b2.hp, b2.maxHp, 'Meteor an Land lässt Boot in der Nähe unberührt');
});

test('Küstenwache: Gegner beider Wege landen und kosten an beiden Toren Leben', () => {
  for (const lane of [0, 1]) {
    const s = fresh();
    const e = placeEnemy(s, lane, 0);
    const lives = s.lives;
    s.waveActive = true;
    s.autoWave = false;
    for (let i = 0; i < 60 * 120 && s.enemies.includes(e); i++) update(s, 1 / 60);
    assert.ok(!s.enemies.includes(e), `Weg ${lane}: Gegner durchgelaufen`);
    assert.equal(s.lives, lives - e.leak, `Weg ${lane}: Leben verloren`);
  }
});

test('Küstenwache: Landungen: beide Stege je Welle, zeitversetzt, mit Zufall aus dem Seed (reproduzierbar)', () => {
  const plan = (seed, wave) => {
    const s = createGame({ mapId: 'coast', seed });
    return planLanes(s, waveFor(wave).map((g, i) => ({ type: g.type ?? 'grunt', at: i * 0.5 })), wave);
  };
  const sample = (seed, wave) => JSON.stringify(plan(seed, wave));
  assert.equal(sample(7, 6), sample(7, 6), 'gleicher Seed, gleiche Welle: gleich');
  assert.equal(createGame({ mapId: 'coast' }).laneSeed, M.landings.seed, 'ohne Seed der Wert aus config');
  const diffs = [1, 2, 3, 4, 5, 6, 7, 8].filter((seed) => sample(seed, 8) !== sample(1, 8));
  assert.ok(diffs.length >= 5, 'andere Seeds geben andere Verteilungen');
  const lanesOf = (p) => [0, 1].map((l) => p.filter((e) => e.lane === l).length);
  for (let wave = 4; wave <= 20; wave++) {
    const p = plan(3, wave);
    const [a, b] = lanesOf(p);
    assert.equal(a + b, p.length, `Welle ${wave}: nichts verloren`);
    assert.ok(a > 0 && b > 0, `Welle ${wave}: beide Stege bekommen Gegner`);
    assert.ok(Math.abs(a - b) <= LANE_ASYNC.burst, `Welle ${wave}: Last ausgeglichen (${a}/${b})`);
    assert.deepEqual(p.map((e) => e.at), p.map((e) => e.at).sort((x, y) => x - y), `Welle ${wave}: nach Zeit sortiert`);
  }
  // Zeitversatz: Schübe starten gestaffelt, höchstens jitter Sekunden später als in der Liste
  const base = plan(3, 10);
  const maxAt = Math.max(...waveFor(10).map((_, i) => i * 0.5)) + M.landings.jitter;
  assert.ok(base.every((e) => e.at <= maxAt + 1e-9));
});

test('Küstenwache: Karten-Flags: nur Testserver-Stand (kein Albtraum)', () => {
  assert.ok(!M.noNightmare, 'Albtraum Geisterflotte (B-299)');
  assert.equal(M.boatWater, true);
});

test('Küstenwache: Vorstadt = Spalten 16 bis 19, bebaubar außer Weg und Hindernis; zwei Tore am Rand mindestens 6 Zeilen auseinander; Baufläche 45 bis 55 %', () => {
  const s = createGame({ mapId: 'coast' });
  assert.deepEqual(M.city, [16, 0, 19, 13]);
  const inCity = M.obstacles.filter(([c]) => c >= 16);
  assert.ok(inCity.length >= 8 && inCity.length <= 10, `${inCity.length} Hindernisse in der Vorstadt`);
  for (let r = 0; r < ROWS; r++) for (let c = 16; c < COLS; c++) {
    const free = !s.blocked.has(`${c},${r}`) && !s.obstacles.has(`${c},${r}`);
    assert.equal(canBuild(s, c, r).ok, free, `${c},${r} Vorstadt: bebaubar außer Weg und Hindernis`);
  }
  assert.equal(M.gates.length, 2);
  for (const [c] of M.gates) assert.equal(c, 16);
  assert.ok(Math.abs(M.gates[0][1] - M.gates[1][1]) >= 6, 'Tore weit auseinander');
  // Jeder Weg führt durch sein Tor, kein Hindernis liegt auf einem Weg oder direkt am Ausgang
  [M.waypoints, M.extraPaths[0]].forEach((w, i) => assert.ok(pathTiles(w).has(M.gates[i].join(',')), `Weg ${i} durch Tor ${i}`));
  for (const [c, r] of M.obstacles) assert.ok(!s.blocked.has(`${c},${r}`), `Hindernis ${c},${r} nicht auf dem Weg`);
  let free = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (canBuild(s, c, r).ok) free++;
  assert.ok(free / (COLS * ROWS) >= 0.45 && free / (COLS * ROWS) <= 0.55, `Baufläche ${free}`);
});

test('Küstenwache: Hinweis im Spiel nennt die Kanone als einzigen Turm gegen Boote', () => {
  assert.match(MAPS.coast.towerHint.cannon, /einziger Turm Boote/);
  assert.deepEqual(Object.keys(MAPS.coast.towerHint), ['cannon']);
  assert.match(MAPS.coast.startHint, /nur die Kanone/);
  assert.deepEqual(Object.keys(TOWER_TYPES).filter((t) => TOWER_TYPES[t].hitsWater), ['cannon']);
});

// Erster Kanonentreffer: Schadensabzug eines Gegners, einmal im Wasser (Weg 0, x ~ 8,5), einmal an Land nach der Landung
function firstCannonHit(inWater) {
  const s = fresh();
  const e = inWater ? placeEnemy(s, 0, 8 * TILE) : placeEnemy(s, 0, dockD(0) + 2 * TILE);
  e.speed = 0;
  const [col, row] = inWater ? [8, 4] : [Math.floor(e.x / TILE) - 2, Math.floor(e.y / TILE)];
  const res = buildTower(s, 'cannon', col, row);
  assert.ok(res.ok, `${res.reason} (${col},${row})`);
  s.waveActive = true;
  for (let i = 0; i < 600 && e.hp === e.maxHp; i++) stepGame(s, 1 / 60);
  assert.equal(inBoatWater(s, e), inWater);
  return e.maxHp - e.hp;
}

test('Küstenwache: Kanonentreffer auf Boote im Wasser machen 20 % mehr Schaden als an Land', () => {
  assert.equal(BOAT_CANNON_BONUS, 0.2);
  const land = firstCannonHit(false), water = firstCannonHit(true);
  assert.ok(land > 0 && water > 0);
  assert.ok(Math.abs(water / land - 1.2) < 0.01, `Wasser ${water} / Land ${land} = ${water / land}`);
});

// B-299: Albtraum Geisterflotte
test('B-299: Albtraum-Hindernisse nur im Albtraum, nie auf Weg, Wasser, Steg oder Tor; jede Kachel bleibt erreichbar', () => {
  assert.equal(M.nightmareObstacles.length, 4);
  const normal = createGame({ mapId: 'coast' });
  const nm = createGame({ mapId: 'coast', mode: 'nightmare' });
  const onPath = new Set([...pathTiles(M.waypoints), ...pathTiles(M.extraPaths[0])]);
  const water = new Set(M.sea.map(([c, r]) => `${c},${r}`));
  const taken = new Set([...M.docks, ...M.gates].map(([c, r]) => `${c},${r}`));
  for (const [c, r] of M.nightmareObstacles) {
    const k = `${c},${r}`;
    assert.ok(!normal.obstacles.has(k), `${k}: im Normal-Modus frei`);
    assert.ok(nm.obstacles.has(k), `${k}: im Albtraum Hindernis`);
    assert.ok(c >= 0 && c < COLS && r >= 0 && r < ROWS);
    assert.ok(!onPath.has(k) && !water.has(k) && !taken.has(k), `${k}: nicht auf Weg, Wasser, Steg, Tor`);
    assert.equal(canBuild(nm, c, r).ok, false);
  }
  assert.equal(nm.obstacles.size, normal.obstacles.size + 4);
  // alle Hindernisse (Normal + Albtraum) liegen nicht auf dem Weg: Weg bleibt befahrbar
  for (const k of nm.obstacles) assert.ok(!onPath.has(k), `${k}: Hindernis nicht auf dem Weg`);
});

test('B-299: Küstenwache hat einen Albtraum (kein noNightmare), Wasserregel und Weg gelten unverändert', () => {
  assert.ok(!M.noNightmare);
  const nm = createGame({ mapId: 'coast', mode: 'nightmare' });
  const n = createGame({ mapId: 'coast' });
  assert.deepEqual(nm.paths.map((p) => p.length), n.paths.map((p) => p.length));
  assert.equal(nm.boatWater ?? true, true);
});

// B-299: Albtraum der Küstenwache: Gegner etwas schneller (nightmareSpeed), Normal unverändert
test('Albtraum: Gegner auf der Küstenwache schneller als im Normal', () => {
  const n = createGame({ mapId: 'coast' });
  const a = createGame({ mapId: 'coast', mode: 'nightmare' });
  assert.equal(n.modifiers.enemySpeed, M.modifiers.enemySpeed);
  assert.ok(Math.abs(a.modifiers.enemySpeed - M.modifiers.enemySpeed * M.nightmareSpeed) < 1e-9);
  assert.ok(a.modifiers.enemySpeed > n.modifiers.enemySpeed);
});
