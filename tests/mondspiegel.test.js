import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, COLS, ROWS, TILE, FRAME_MARGIN } from '../src/config.js';
import { createGame, canBuild, spawnEnemy, update, tapMap, mapNotice, enemyPath } from '../src/game.js';
import mondspiegel, { MIRROR, WATCHERS, AIM_HEIGHT, inCone, inBeam, beamActs, watcherAt } from '../src/maps/mondspiegel.js';
import art, { mirrorView, mirrorBelow, mirrorAbove, sceneState, zoneOf, litPath, RULE, HINT, mondspiegelFigures } from '../src/painted-mondspiegel.js';
import { MONDSPIEGEL_FIGURES } from '../src/scenes/mondspiegel-scene.js';
import { pointAt, pathTiles } from '../src/path.js';

Object.assign(MAPS, DRAFT_MAPS); // wie die Testseite
const game = () => createGame({ mapId: 'mondspiegel', seed: 1 });
const run = (s, seconds) => { for (let t = 0; t < seconds - 1e-9; t += 0.02) update(s, 0.02); };
// Mitte der Tippfläche (Spiel-px) von Zuschauer i
const spot = (i) => { const [c, r, w, h] = WATCHERS[i].tiles; return [(c + w / 2) * TILE, (r + h / 2) * TILE]; };
// alle Wegpunkte (Strecke) im Kegel auf Zuschauer i
const lit = (s, i) => { const out = []; for (let d = 0; d < s.path.length; d += 4) { const p = pointAt(s.path, d); if (inCone(i, p.x, p.y)) out.push(d); } return out; };

test('Mondspiegel: Karte, gesperrte Kacheln, 143 Bauplätze, Weg frei', () => {
  const s = game(), def = MAPS.mondspiegel;
  assert.equal(def.name, 'Der Mondspiegel');
  assert.equal(def.world, 'alte-welt');
  assert.equal(def.obstacles.length, 79);
  const path = pathTiles(def.waypoints);
  for (const k of def.obstacles.map(String)) assert.ok(!path.has(k), `${k} liegt auf dem Weg`);
  let free = 0;
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) free++;
  assert.equal(free, 143);
  WATCHERS.forEach(({ tiles: [c, r, w, h] }) => {
    for (let x = c; x < c + w; x++) for (let y = r; y < r + h; y++) assert.ok(!canBuild(s, x, y).ok, `${x},${y}`);
  });
});

test('Mondspiegel: jeder Strahl trifft den Weg, Strahl 1 und 3 sind aufgewertet', () => {
  const s = game();
  WATCHERS.forEach((w, i) => assert.ok(lit(s, i).length > 10, w.name));
  for (const i of [0, 2]) assert.ok(WATCHERS[i].end > WATCHERS[1].end);
  assert.ok(MIRROR.origin[1] > WATCHERS[2].foot[1] - AIM_HEIGHT);
});

test('Mondspiegel: Antippen schwenkt, lädt neu und meldet die Geschichte', () => {
  const s = game();
  assert.equal(watcherAt(5, 5), -1);
  assert.equal(tapMap(s, 5.5 * TILE, 5.5 * TILE), null);
  assert.equal(tapMap(s, ...spot(MIRROR.first)).ok, false);
  assert.match(mapNotice(s), /Mondlicht/);
  assert.deepEqual(tapMap(s, ...spot(2)), { ok: true });
  assert.equal(s.ext.ziel, 2);
  assert.match(mapNotice(s), /schwenkt/);
  assert.equal(beamActs(s), false);
  run(s, MIRROR.swing + 0.05);
  assert.equal(mapNotice(s), `Selandra zeigt: ${WATCHERS[2].name}`);
  assert.match(tapMap(s, ...spot(0)).reason, /sammelt noch Licht/);
  run(s, MIRROR.charge);
  assert.deepEqual(tapMap(s, ...spot(0)), { ok: true });
});

test('Mondspiegel: verschleiert nur 55 % Schaden, im Strahl voll und etwas langsamer, erst ab 75 % des Schwenks', () => {
  const s = game();
  Object.assign(s, { wave: 1, waveActive: true, spawnQueue: [{ type: 'grunt', delay: 1e9, wave: 1 }], spawnTimer: 1e9, lives: 1000 });
  const dist = lit(s, 2)[0];
  const e = spawnEnemy(s, 'grunt', 1);
  e.dist = dist;
  Object.assign(e, pointAt(enemyPath(s, e), dist));
  assert.equal(mondspiegel.speed(s, e), 1);
  assert.equal(mondspiegel.damageFactor(s, e), MIRROR.veil);
  assert.ok(MIRROR.veil < 1 && MIRROR.slow >= 0.85);
  assert.ok(art.veil(s, e));
  tapMap(s, ...spot(2));
  assert.equal(inBeam(s, e), false);
  s.time += MIRROR.swing * MIRROR.actsFrom + 0.01;
  assert.equal(mondspiegel.speed(s, e), MIRROR.slow);
  assert.equal(mondspiegel.damageFactor(s, e), 1);
  assert.equal(art.veil(s, e), null);
  update(s, 0.05);
  assert.ok(e.unveiledAt > 0);
  assert.equal(sceneState(s).flashes.length, 1);
  assert.ok(Math.abs(e.dist - dist - e.speed * TILE * MIRROR.slow * 0.05) < 1e-6);
  const far = { x: 19.5 * TILE, y: 0.5 * TILE };
  assert.equal(mondspiegel.speed(s, far), 1);
  assert.equal(mondspiegel.damageFactor(s, far), MIRROR.veil);
});

test('Mondspiegel: Lichtfleck, Vorschau, Aufforderung und Erklärschild', () => {
  const s = game();
  const of = (parts, kind) => parts.filter((p) => p[0] === kind);
  const below = () => mirrorBelow(mirrorView(s), 0, sceneState(s, { hover: { col: 17, row: 1 } }));
  assert.equal(of(below(), 'zone').length, 2); // Strahl und Vorschau
  assert.equal(of(below(), 'sign')[0][1], RULE);
  assert.equal(of(mirrorAbove(mirrorView(s), 0), 'pill').length, 4);
  s.wave = 1;
  assert.equal(of(below(), 'sign')[0][1], HINT);
  tapMap(s, ...spot(2));
  assert.equal(of(mirrorAbove(mirrorView(s), 0), 'pill').length, 0);
  WATCHERS.forEach((_, i) => {
    assert.ok(litPath(i).length > 0);
    // Kante = Wirkfläche: knapp innerhalb der Mitte jeder Längsseite liegt im Licht
    const z = zoneOf(i), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    for (const [a, b, c, d] of [[z[0], z[1], z[3], z[2]], [z[3], z[2], z[0], z[1]]]) {
      const edge = mid(a, b), other = mid(c, d);
      const [x, y] = [0, 1].map((n) => edge[n] + 0.02 * (other[n] - edge[n]) - FRAME_MARGIN);
      assert.ok(inCone(i, x, y), WATCHERS[i].name);
    }
  });
});

test('Mondspiegel: Zeichnung zeigt Zuschauer, Welle, Bild im Spiegel und Ladering', () => {
  const s = game();
  assert.deepEqual(Object.keys(mondspiegelFigures()).sort(), Object.keys(MONDSPIEGEL_FIGURES).sort());
  const names = (p) => p.filter((x) => x[0] === 'fig').map((x) => x[1]);
  const at = (reduced = false) => mirrorView(s, reduced);
  assert.ok(names(mirrorBelow(at(), 0)).includes(`zuschauer-${MIRROR.first + 1}-wach`));
  tapMap(s, ...spot(3));
  assert.ok(!names(mirrorBelow(at(), 0)).some((n) => n.endsWith('-wach')));
  s.time += MIRROR.swing + 0.3;
  assert.ok(names(mirrorBelow(at(), 0)).includes('welle-0'));
  assert.ok(names(mirrorBelow(at(), 0)).includes('zuschauer-4-wach'));
  assert.ok(names(mirrorAbove(at(), 0)).includes('bild-4'));
  assert.ok(mirrorAbove(at(), 0).some((p) => p[0] === 'load'));
  assert.ok(!names(mirrorBelow(at(true), 0, { reduced: true })).includes('welle-0'));
  assert.equal(at().end, WATCHERS[3].end);
  assert.match(art.scene, /^<svg/);
  for (const name of names([...mirrorBelow(at(), 1), ...mirrorAbove(at(), 1)])) assert.ok(MONDSPIEGEL_FIGURES[name], name);
});
