// Drei Tore, eine Prophezeiung: Karte, Torplan, Schließen und Zeichnen (ohne DOM)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, COLS, ROWS, TILE, ENEMY_TYPES, FRAME_MARGIN } from '../src/config.js';
import { createGame, canBuild, startWave, update, tapMap, mapHit, mapNotice } from '../src/game.js';
import '../src/maps/index.js';
import { pathTiles } from '../src/path.js';
import { prepareWave } from '../src/test-tools.js';
import { GATE, SIEGEL, planGates, shownGates } from '../src/maps/drei-tore.js';
import art, { jawState, sealState, dreiToreFigures, cloudRows, insideMouth } from '../src/painted-drei-tore.js';
import { DREI_TORE_SCENE } from '../src/scenes/drei-tore-scene.js';
import { parseFigure } from '../src/svg-figure.js';
import { pose, actorsFor, hides, createActors, FADE } from '../src/actors.js';
import { DREI_TORE_POSITIONS } from '../src/scenes/drei-tore-scene.js';

Object.assign(MAPS, DRAFT_MAPS); // wie die Testseite
const game = () => createGame({ mapId: 'drei-tore', seed: 1 });
const run = (s, seconds) => { for (let t = 0; t < seconds - 1e-9; t += 0.02) update(s, 0.02); };
const tapGate = (s, g) => tapMap(s, ...SIEGEL[g]);
const flying = (e) => !!ENEMY_TYPES[e.type].flying;

test('Karte: drei Eingänge, 71 gesperrt, 141 Bauplätze, Weg frei', () => {
  const s = game(), def = MAPS['drei-tore'];
  assert.equal(s.paths.length, 3);
  assert.equal(def.obstacles.length, 71);
  const road = new Set([def.waypoints, ...def.extraPaths].flatMap((w) => [...pathTiles(w)]));
  for (const [c, r] of def.obstacles) assert.ok(!road.has(`${c},${r}`), `${c},${r}`);
  let free = 0;
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) free++;
  assert.equal(free, 141);
});

test('Torplan: Flieger nur aus einem, wandernden Tor; alle Tore bringen etwas, nichts geht verloren', () => {
  const list = [...Array(10).fill({ type: 'grunt' }), ...Array(6).fill({ type: 'harpy' }), ...Array(3).fill({ type: 'bat' })];
  const gatesWithFlyers = new Set();
  for (let wave = 1; wave <= 3; wave++) {
    const plan = planGates(list, wave, 0, flying);
    const flyers = plan.gates.map((g, i) => (g.harpy || g.bat ? i : null)).filter((i) => i !== null);
    assert.equal(flyers.length, 1);
    gatesWithFlyers.add(flyers[0]);
    assert.ok(plan.gates.every((g) => Object.keys(g).length));
    assert.equal(plan.gates.flatMap(Object.values).reduce((a, b) => a + b), 19);
    const shut = shownGates(plan, flyers[0]);
    assert.deepEqual(shut[flyers[0]], {});
    assert.equal(shut.flatMap(Object.values).reduce((a, b) => a + b), 19);
  }
  assert.equal(gatesWithFlyers.size, 3);
});

test('Welle kommt wie prophezeit; das geschlossene Tor verteilt seine Gegner auf die offenen', () => {
  const s = game();
  prepareWave(s, 8);
  run(s, 0.1);
  const { plan } = s.ext;
  assert.equal(plan.wave, 8);
  assert.deepEqual(tapGate(s, 1), { ok: true });
  assert.match(mapNotice(s), /obere Tor ist zu/);
  startWave(s);
  const counts = [{}, {}, {}];
  for (const e of s.spawnQueue) counts[e.lane][e.type] = (counts[e.lane][e.type] || 0) + 1;
  assert.deepEqual(counts[1], {});
  const shown = shownGates(plan, 1);
  assert.equal(Object.values(counts[0]).concat(Object.values(counts[2])).reduce((a, b) => a + b), shown.flatMap(Object.values).reduce((a, b) => a + b));
  // ohne Schließen genau wie angekündigt
  const open = game();
  prepareWave(open, 8);
  run(open, 0.1);
  startWave(open);
  const got = [{}, {}, {}];
  for (const e of open.spawnQueue) got[e.lane][e.type] = (got[e.lane][e.type] || 0) + 1;
  assert.deepEqual(got, open.ext.plan.gates);
});

test('Je Welle ein Tor; Schließen mitten in der Welle leitet um; danach laden die Siegel', () => {
  const s = game();
  startWave(s);
  assert.ok(s.spawnQueue.some((e) => e.lane === 0));
  assert.equal(tapGate(s, 0).ok, true);
  assert.ok(s.spawnQueue.every((e) => e.lane !== 0));
  assert.equal(tapGate(s, 0).ok, false);
  assert.equal(tapGate(s, 2).ok, false);
  assert.equal(sealState(s.ext, 2, s.time), 'off');
  s.spawnQueue = [];
  s.enemies = [];
  run(s, 0.04);
  assert.equal(s.ext.closed, null);
  assert.equal(s.ext.opened, 0);
  assert.equal(s.ext.plan.wave, 2);
  assert.equal(sealState(s.ext, 1, s.time), 'load');
  assert.equal(tapGate(s, 1).ok, false);
  run(s, GATE.load);
  assert.equal(tapGate(s, 1).ok, true);
});

test('Antippen: Siegel, Kopf im Rand, Enter-Kachel und Quelle; Bauplätze bleiben frei', () => {
  const s = game();
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) assert.ok(!mapHit(s, (c + 0.5) * TILE, (r + 0.5) * TILE), `${c},${r}`);
  }
  for (const [x, y] of SIEGEL) assert.ok(mapHit(s, x, y) && !canBuild(s, Math.floor(x / TILE), Math.floor(y / TILE)).ok);
  assert.ok(mapHit(s, -60, 90) && mapHit(s, 420, -30) && mapHit(s, 860, 90));
  run(s, GATE.prophecy + 1);
  assert.ok(s.time > s.ext.prophecyUntil);
  assert.equal(tapMap(s, 11.5 * TILE, 9.5 * TILE).ok, true);
  assert.ok(s.ext.prophecyUntil > s.time);
});

test('Wellen: Akt-III-Besetzung mit eigener Horde', () => {
  const def = MAPS['drei-tore'];
  assert.equal(def.horde.focus, 'cerberus');
  assert.deepEqual(def.looks, { ...MAPS.caravan.looks, healer: 'heilpriesterin', mage: 'orakel' }); // Mensch 25.12.: neue Gegner
});

test('Zeichnen: Figuren ohne Verlust, Kiefer mahlen, alle Zustände ohne Fehler', () => {
  for (const [name, f] of Object.entries(dreiToreFigures())) assert.ok(f.els.length && f.box.every(Number.isFinite), name);
  assert.ok(parseFigure(DREI_TORE_SCENE).all.length > 500);
  assert.equal(jawState({ closed: 0, closedAt: 0 }, 0, 0.3).z > 0, true);
  assert.equal(jawState({ closed: 0, closedAt: 0 }, 0, 5).z, 1);
  assert.equal(jawState({ closed: 0, closedAt: 0 }, 1, 5).z, 0);
  assert.equal(cloudRows({ a: 1, b: 5 })[0][0], 'b');
  assert.ok(insideMouth('links', { x: 0, y: 90 }) && !insideMouth('links', { x: 60, y: 90 }));
  assert.ok(insideMouth('oben', { x: 420, y: -20 }) && !insideMouth('oben', { x: 420, y: 80 }));
  const ctx = new Proxy({}, { get: (o, k) => (k in o ? o[k] : k === 'getTransform' ? undefined : k.startsWith('create') ? () => ({ addColorStop() {} }) : () => {}), set: (o, k, v) => { o[k] = v; return true; } });
  const s = game();
  startWave(s);
  const view = { t: 1, reduced: false, compact: false };
  const all = () => { for (const fn of [art.below, art.above, art.side]) for (const reduced of [false, true]) fn(ctx, s, { ...view, reduced }); art.still(ctx); };
  all();
  tapGate(s, 1);
  run(s, 0.3);
  all();
});

test('Akteure: endliche Lage, Figuren vorhanden, am Boden nie auf Weg oder Bauplatz; still und Handy', () => {
  const list = DREI_TORE_POSITIONS.leben, figures = dreiToreFigures(), def = MAPS['drei-tore'];
  const road = new Set([def.waypoints, ...def.extraPaths].flatMap((w) => [...pathTiles(w)]));
  const blocked = new Set(def.obstacles.map(([c, r]) => `${c},${r}`));
  const free = ['flattern', 'wehtfort', 'steigen']; // Falter, Blüten und Rauch ziehen übers Feld
  for (const a of list) {
    assert.ok(figures[a.fig], a.fig);
    for (let t = 0; t < 90; t++) {
      const q = pose(a, t);
      assert.ok(Object.values(q).every(Number.isFinite), `${a.fig} ${t}`);
      if (a.luft || free.includes(a.art) || q.al < 0.05) continue;
      const c = Math.floor((q.x - FRAME_MARGIN) / TILE), r = Math.floor((q.y - 1 - FRAME_MARGIN) / TILE);
      if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
      assert.ok(!road.has(`${c},${r}`) && blocked.has(`${c},${r}`), `${a.fig} auf ${c},${r}`);
    }
  }
  const count = (opts, art) => actorsFor(list, opts).filter((a) => a.art === art).length;
  assert.equal(count({ compact: true }, 'fliessen'), Math.ceil(count({}, 'fliessen') / 2));
  assert.equal(count({ compact: true }, 'atmen'), count({}, 'atmen'));
  assert.equal(count({ air: true, reduced: true }, 'schwarm'), 0);
  assert.ok(count({ air: true }, 'schwarm') > 0);
});

test('Akteure: während der Welle zieht sich das Lebende im Feld weich zurück und kommt wieder', () => {
  assert.ok(hides({ fig: 'pilger', x: 200, y: 200 }) && !hides({ fig: 'pilger', x: -60, y: 200 }));
  assert.ok(!hides({ fig: 'rauch-warm', x: 200, y: 200 }) && !hides({ fig: 'wimpel-wein', x: 200, y: 200 }));
  assert.ok(hides({ fig: 'rauch-warm', x: 200, y: 200, hide: true }) && !hides({ fig: 'ziege', x: 200, y: 200, hide: false }));
  const seen = [];
  const folk = createActors({ draw: (ctx, name, x, y, o) => seen.push(o.alpha) }, [{ fig: 'katze', x: 200, y: 200 }]);
  const alpha = (t, busy) => { folk.draw(null, t, { busy }, null); return seen.pop(); };
  assert.equal(alpha(0, false), 1);
  assert.equal(alpha(1, true), 1);
  assert.ok(Math.abs(alpha(1 + FADE / 2, true) - 0.5) < 1e-9);
  assert.equal(alpha(5, true), 0);
  assert.equal(alpha(6, false), 0);
  assert.equal(alpha(6 + FADE + 0.01, false), 1);
});

test('Akteure: Schlag holt aus und ruht, al deckelt, Schwarm fliegt ab eigenem Start', () => {
  const hit = { art: 'schlagen', x: 0, y: 0, p: 1, ph: 0, amp: 55 };
  assert.ok(pose(hit, 0.71).rot < -54);
  assert.equal(pose(hit, 0.9).rot, 0);
  assert.equal(pose({ art: 'still', x: 0, y: 0, al: 0.5 }, 3).al, 0.5);
  const bird = pose({ art: 'schwarm', x: -80, y: 260, p: 10, i: 0, dx: 700, dy: -230 }, 0);
  assert.deepEqual([bird.x, bird.y], [-80, 260]);
});
