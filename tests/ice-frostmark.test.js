// Eiswelt neu "Eishafen Frostmark" (Normal) und "Die Ewige Nacht von Frostmark" (Albtraum): Hindernisse, Szenen, Bewegung. Ausführen: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, canBuild } from '../src/game.js';
import { MAPS, COLS, ROWS, ICE_MOTION, ICE_NM_MOTION } from '../src/config.js';
import { pathTiles } from '../src/path.js';

const M = MAPS.ice;
const key = (c, r) => `${c},${r}`;
const KLASSEN = ['wave', 'rise', 'drift', 'drift2', 'glitzer', 'gull', 'flacker', 'tauchen', 'bob', 'blink'];

test('Eiswelt neu: 38 Hindernis-Kacheln in 12 Gruppen, keine doppelt, nicht auf Weg und Fahne, 197 Bauplätze', () => {
  assert.equal(M.obstacles.length, 38);
  assert.equal(Object.keys(M.obstacleGroups).length, 12);
  assert.equal(new Set(M.obstacles.map(([c, r]) => key(c, r))).size, 38, 'keine doppelten Kacheln');
  const way = pathTiles(M.waypoints);
  for (const [c, r] of M.obstacles) {
    assert.ok(c >= 0 && c < COLS && r >= 0 && r < ROWS, `${c},${r} im Feld`);
    assert.ok(!way.has(key(c, r)), `${c},${r} auf dem Weg`);
    assert.ok(!M.flagTiles.some(([fc, fr]) => fc === c && fr === r), `${c},${r} auf der Fahne`);
  }
  const s = createGame({ mapId: 'ice' });
  let free = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (canBuild(s, c, r).ok) free++;
  assert.equal(free, 197);
  assert.deepEqual(M.flagTiles, [[0, 10]]);
  assert.equal(M.obstacleGroups.icebreaker.length, 6);
  assert.equal(M.obstacleGroups.bay.length, 8);
  assert.equal(M.obstacleReason, 'Hier steht ein Gebäude, ein Fels oder ein Eisberg');
  // Weg und Wellen unverändert
  assert.deepEqual(M.waypoints, [[-1, 12], [4, 12], [4, 7], [9, 7], [9, 1], [14, 1], [14, 9], [17, 9], [17, 4], [20, 4]]);
});

test('Eiswelt neu: Albtraum hat dieselben Hindernisse wie Normal', () => {
  const n = createGame({ mapId: 'ice' }), a = createGame({ mapId: 'ice', mode: 'nightmare' });
  assert.deepEqual([...a.obstacles].sort(), [...n.obstacles].sort());
});

test('Eiswelt neu: beide Szenen nur path/ellipse/circle/rect, keine NaN, lesbar; Figuren und Lagen gültig', async () => {
  const N = await import('../src/scenes/ice-scene.js'), A = await import('../src/scenes/ice-nightmare-scene.js');
  const { parseFigure } = await import('../src/svg-figure.js');
  assert.notEqual(N.ICE_SCENE, A.ICE_NM_SCENE);
  for (const [name, svg, figs, pos, count, windows, lamps] of [
    ['normal', N.ICE_SCENE, N.ICE_FIGURES, N.ICE_POSITIONS, 3906, N.ICE_WINDOWS, N.ICE_LAMPS],
    ['albtraum', A.ICE_NM_SCENE, A.ICE_NM_FIGURES, A.ICE_NM_POSITIONS, 4147, A.ICE_NM_WINDOWS, A.ICE_NM_LAMPS]]) {
    assert.ok(svg.length <= 600 * 1024, `${name}: Größe ${svg.length}`);
    assert.ok(!/<g[\s>]|<use[\s>]|Gradient|<filter|transform=/.test(svg), `${name}: nur flache Formen`);
    assert.ok(!/NaN|undefined/.test(svg), `${name}: keine kaputten Zahlen`);
    assert.ok(svg.includes('viewBox="-340 -10 1580 680"'), `${name}: viewBox`);
    assert.equal(parseFigure(svg).all.length, count, `${name}: alle Elemente gelesen, kein Verlust`);
    for (const [fname, fsvg] of Object.entries(figs)) {
      assert.ok(parseFigure(fsvg).all.length > 0, `${name}: Figur ${fname}`);
      assert.ok(!/NaN|undefined/.test(fsvg), `${name}: Figur ${fname} ohne NaN`);
    }
    for (const [fig, x, y, klass, phase, scale, opacity] of pos) {
      assert.ok(figs[fig], `${name}: Figur ${fig} vorhanden`);
      assert.ok(x > -700 && x < 1600 && y > -320 && y < 1000, `${name}: ${fig} ${x},${y} im Boden der Szene`);
      assert.ok(KLASSEN.includes(klass), `${name}: Klasse ${klass}`);
      assert.ok([phase, scale, opacity].every(Number.isFinite) && scale > 0 && opacity > 0 && opacity <= 1, `${name}: Werte ${fig}`);
    }
    for (const [x, y, r] of [...windows, ...lamps]) assert.ok(x > -340 && x < 1240 && y > -10 && y < 670 && r > 0 && r <= 9, `${name}: Licht ${x},${y}`);
  }
  assert.equal(N.ICE_POSITIONS.length, 123);
  assert.equal(A.ICE_NM_POSITIONS.length, 145);
  assert.equal(N.ICE_WINDOWS.length, 10);
  assert.equal(A.ICE_NM_WINDOWS.length, 5);
  assert.equal(N.ICE_LAMPS.length, 3);
  assert.equal(N.ICE_POSITIONS.filter(([n]) => n === 'flamme').length, 1, 'Frostfeuer');
  assert.equal(A.ICE_NM_POSITIONS.filter(([n]) => n === 'flamme-kalt').length, 1, 'Geisterfeuer');
  assert.equal(N.ICE_POSITIONS.filter(([n]) => n === 'orca').length, 3);
  assert.equal(A.ICE_NM_POSITIONS.filter(([n]) => n === 'augenpaar-eis').length, 4);
});

test('Eiswelt neu: Szene gehört zu ice, Albtraum-Szene ice-nm, Szene malt die Burg nicht zusätzlich', async () => {
  const { sceneFor, sceneElements } = await import('../src/painted-pirates.js');
  const { buildPaintedScene } = await import('../src/render-painted.js');
  assert.equal(sceneFor('ice', 'normal'), 'ice');
  assert.equal(sceneFor('ice', 'nightmare'), 'ice-nm');
  assert.equal(sceneElements('ice').length, 3906);
  assert.equal(sceneElements('ice-nm').length, 4147);
  assert.equal(buildPaintedScene(createGame({ mapId: 'ice' })).castles.length, 0, 'keine Burg zusätzlich zur Szene');
});

test('Eiswelt neu: Handy-Auswahl behält jeden zweiten Glitzer, Reihenfolge der übrigen Figuren bleibt', async () => {
  const { compactPositions } = await import('../src/painted-meadow.js');
  const { ICE_POSITIONS: N } = await import('../src/scenes/ice-scene.js');
  const { ICE_NM_POSITIONS: A } = await import('../src/scenes/ice-nightmare-scene.js');
  const count = (list, ...names) => list.filter(([n]) => names.includes(n)).length;
  const nn = compactPositions(N, ICE_MOTION.compact);
  assert.equal(count(nn, 'eisglitzer'), 52);
  assert.deepEqual(nn.filter(([n]) => n !== 'eisglitzer'), N.filter(([n]) => n !== 'eisglitzer'));
  const an = compactPositions(A, ICE_NM_MOTION.compact);
  assert.deepEqual([count(an, 'eisglitzer'), count(an, 'nebel-band-eis'), count(an, 'fledermaus-eis')], [52, 3, 2]);
  assert.equal(count(an, 'eisgeist'), 8, 'Rest unverändert');
});

test('Eiswelt neu: Bewegung zeichnet in beiden Looks ohne Fehler, Zustände ausgeglichen, bewegt sich, reduced motion steht still, Handy weniger', async () => {
  const { drawIceMotion, icePose, iceFlakes, iceFlakePos } = await import('../src/painted-ice.js');
  for (const night of [false, true]) {
    const rec = (t, reduced, compact = false) => {
      const calls = []; let depth = 0;
      const ctx = new Proxy({}, {
        get: (_, k) => (...a) => { if (k === 'save') depth++; if (k === 'restore') depth--; calls.push([k, ...a]); return { addColorStop() {} }; },
        set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; },
      });
      drawIceMotion(ctx, t, reduced, night, compact);
      assert.equal(depth, 0, 'save/restore ausgeglichen');
      return calls;
    };
    const a = rec(0, true);
    assert.ok(a.length > 50, `${night}: zeichnet`);
    assert.deepEqual(rec(3, true), a, `${night}: reduced motion steht still`);
    assert.notDeepEqual(rec(1.1, false), rec(0, false), `${night}: bewegt sich`);
    assert.ok(rec(1.1, false, true).length < rec(1.1, false).length, `${night}: Handy weniger`);
    assert.ok(rec(0, true).length < rec(0, false).length, `${night}: im Ruhezustand entfallen Glitzer und Schnee`);
  }
  // neue Klassen
  assert.equal(icePose('flacker', 0).sy, 1);
  assert.ok(Math.abs(icePose('flacker', ICE_MOTION.flacker.period / 2).sy - ICE_MOTION.flacker.sy) < 1e-9);
  assert.equal(icePose('tauchen', 0), null, 'unter Wasser unsichtbar');
  const up = icePose('tauchen', 0.1 * ICE_MOTION.tauchen.period);
  assert.ok(Math.abs(up.alpha - 1) < 1e-6 && Math.abs(up.dx + 24) < 1e-6 && Math.abs(up.dy) < 1e-6, 'bei 10 % ganz oben');
  assert.equal(icePose('tauchen', 0.82 * ICE_MOTION.tauchen.period), null);
  assert.equal(icePose('tauchen', ICE_MOTION.tauchen.period), null, 'Schleife schließt: wieder unter Wasser');
  assert.ok(icePose('gull', 1) !== undefined, 'übrige Klassen kommen aus der Küstenwache');
  // Schnee: Normal wenige Flocken, Albtraum Sturm; bleiben im Umlaufrahmen
  assert.equal(iceFlakes(false).length, 23);
  assert.equal(iceFlakes(true).length, 96);
  const [wx, wy, ww, wh] = ICE_MOTION.snow.wrap;
  for (const night of [false, true]) for (const f of iceFlakes(night)) {
    const [x, y] = iceFlakePos(f, 37.3, night);
    assert.ok(y >= wy && y <= wy + wh && x > wx - 20 && x < wx + ww + 20, 'Flocke im Rahmen');
  }
});

test('Eiswelt neu: Vorschaubild zeichnet die Szene samt Figuren, beide Looks', async () => {
  const { drawSceneThumb } = await import('../src/painted-pirates.js');
  for (const name of ['ice', 'ice-nm']) {
    const calls = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return k.startsWith('create') ? { addColorStop() {} } : undefined; }, set: () => true });
    assert.equal(drawSceneThumb(ctx, name), true, name);
    assert.ok(calls.filter(([k]) => k === 'fill' || k === 'stroke').length > 3000, `${name}: Szene gezeichnet`);
  }
});
