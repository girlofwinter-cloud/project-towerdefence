// Der sechste Stuhl (Akt III): Bauplätze, Stuhlbonus, Sieg und Optik-Daten.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COLS, ROWS, TOWER_TYPES, DRAFT_MAPS, MAPS, maxWavesFor } from '../src/config.js';
import { createGame, canBuild, buildTower, sellTower, startWave, update, towerStats, mapNotice } from '../src/game.js';
import mod, { SEATS, SEAT_BONUS, seatState, WIN_NOTE } from '../src/maps/sechster-stuhl.js';
import art, { stuhlBelowParts, stuhlAboveParts, stuhlFigures } from '../src/painted-sechster-stuhl.js';
import { SECHSTER_STUHL_POSITIONS as POS } from '../src/scenes/sechster-stuhl-scene.js';
import { parseFigure } from '../src/svg-figure.js';
import { pathTiles } from '../src/path.js';

MAPS['sechster-stuhl'] = mod.map; // wie auf der Testseite
const game = () => { const s = createGame({ mapId: 'sechster-stuhl', seed: 1 }); s.gold = 99999; return s; };
const range = (s, t) => towerStats(t, s.modifiers).range;
const names = (parts) => parts.map((p) => p[0]);

test('Karte: auf der Testseite, 142 Bauplätze, sechs bebaubare Stühle, Weg frei von Hindernissen', () => {
  assert.equal(DRAFT_MAPS['sechster-stuhl'], mod.map);
  const path = pathTiles(mod.map.waypoints);
  assert.ok(!mod.map.obstacles.some(([c, r]) => path.has(`${c},${r}`)));
  const s = game();
  let free = 0;
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) free++;
  assert.equal(free, 142);
  for (const seat of SEATS) assert.ok(canBuild(s, seat.col, seat.row).ok, seat.god);
  assert.deepEqual(SEATS.map((x) => [x.god, x.col, x.row]), POS.stuehle.map((x) => [x.gott, ...x.kachel]));
});

test('Stuhlbonus: nur der passende Turm, sechster Stuhl jeder; Verkauf gibt den Stuhl frei', () => {
  for (const seat of SEATS) {
    for (const type of Object.keys(TOWER_TYPES)) {
      const s = game();
      const { tower } = buildTower(s, type, seat.col, seat.row);
      const fits = !seat.type || seat.type === type;
      assert.equal(range(s, tower), TOWER_TYPES[type].range * (fits ? SEAT_BONUS.range : 1), `${seat.god} ${type}`);
      assert.equal(seatState(s, seat), fits ? 'ok' : 'matt');
      sellTower(s, tower.id);
      assert.equal(seatState(s, seat), 'frei');
    }
  }
  const s = game();
  const { tower } = buildTower(s, 'arrow', 7, 4);
  assert.equal(range(s, tower), TOWER_TYPES.arrow.range);
});

test('Sieg: der Turm räumt den sechsten Stuhl, Hinweis, Siegtafel wartet', () => {
  const s = game();
  buildTower(s, 'arrow', 13, 9);
  buildTower(s, 'arrow', 7, 5);
  s.wave = maxWavesFor('sechster-stuhl', s.mode) - 1;
  startWave(s);
  s.spawnQueue = [];
  s.enemies = [];
  update(s, 0.05);
  assert.equal(s.status, 'won');
  assert.deepEqual(s.towers.map((t) => t.col), [7]);
  assert.equal(mapNotice(s), WIN_NOTE);
  assert.ok(mod.map.winPause >= 2);
  const parts = names(stuhlBelowParts(s, 5, { age: 3 }));
  assert.ok(parts.includes('orogas') && parts.indexOf('tafel-vorn') > parts.indexOf('orogas'));
  assert.ok(!names(stuhlAboveParts(s, 5, { age: 3 })).includes('frei-zeiger'));
});

test('Optik: Szene und Figuren parsen, Wirkung und Lichtbahn nur beim passenden Turm, Sternbild bei allen fünf', () => {
  assert.ok(parseFigure(art.scene).all.length > 2000);
  for (const [name, f] of Object.entries(stuhlFigures())) assert.ok(f.els.length, name);
  const known = (parts) => names(parts).forEach((n) => assert.ok(stuhlFigures()[n], n));
  const s = game();
  buildTower(s, 'arrow', 7, 5);
  buildTower(s, 'arrow', 10, 5);
  let below = names(stuhlBelowParts(s, 1)), above = names(stuhlAboveParts(s, 1));
  assert.ok(below.includes('bahn-anemor') && !below.includes('bahn-pyrrheus') && !below.includes('sternbild') && !below.includes('orogas'));
  assert.ok(above.includes('fx-anemor') && above.includes('matt') && above.includes('frei-zeiger'));
  for (const seat of SEATS.slice(1, 5)) {
    s.towers = s.towers.filter((t) => t.col !== seat.col || t.row !== seat.row);
    buildTower(s, seat.type, seat.col, seat.row);
  }
  below = stuhlBelowParts(s, 1);
  assert.ok(names(below).includes('sternbild'));
  known(below);
  known(stuhlAboveParts(s, 1));
  assert.ok(!names(stuhlBelowParts(s, 1, { reduced: true })).some((n) => n === 'funke' || n === 'dampf' || n === 'sternschnuppe'));
});
