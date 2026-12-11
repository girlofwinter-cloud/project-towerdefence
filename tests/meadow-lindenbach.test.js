// Wiese neu "Aufbruch in Lindenbach" (Normal) und "Der Fluch von Lindenbach" (Albtraum): Hindernisse, Szenen, Bewegung. Ausführen: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, canBuild } from '../src/game.js';
import { MAPS, COLS, ROWS, TILE, FRAME_MARGIN, MEADOW_MOTION, MEADOW_NM_MOTION } from '../src/config.js';
import { pathTiles } from '../src/path.js';

const M = MAPS.meadow;
const key = (c, r) => `${c},${r}`;
const KLASSEN = ['wave', 'spin', 'rise', 'drift', 'drift2', 'glitzer', 'gull', 'swing', 'summ', 'blatt', 'blink', 'bob', 'atem', 'ember'];

test('Wiese neu: 17 Hindernis-Kacheln in 8 Gruppen, keine doppelt, nicht auf Weg, Wasser und Fahne, 211 Bauplätze', () => {
  assert.equal(M.obstacles.length, 17);
  assert.equal(Object.keys(M.obstacleGroups).length, 8);
  assert.equal(new Set(M.obstacles.map(([c, r]) => key(c, r))).size, 17, 'keine doppelten Kacheln');
  const way = pathTiles(M.waypoints);
  const water = new Set(M.water.map(([c, r]) => key(c, r)));
  for (const [c, r] of M.obstacles) {
    assert.ok(c >= 0 && c < COLS && r >= 0 && r < ROWS, `${c},${r} im Feld`);
    assert.ok(!way.has(key(c, r)), `${c},${r} auf dem Weg`);
    assert.ok(!water.has(key(c, r)), `${c},${r} im Wasser`);
    assert.ok(!M.flagTiles.some(([fc, fr]) => fc === c && fr === r), `${c},${r} auf der Fahne`);
  }
  const s = createGame({ mapId: 'meadow' });
  let free = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (canBuild(s, c, r).ok) free++;
  assert.equal(free, 211);
  assert.equal(M.obstacleGroups.mill.length, 4);
  assert.equal(M.obstacleGroups.sheepPen.length, 4);
  assert.deepEqual(M.flagTiles, [[0, 3]]);
});

test('Wiese neu: Albtraum hat dieselben Hindernisse wie Normal', () => {
  const n = createGame({ mapId: 'meadow' }), a = createGame({ mapId: 'meadow', mode: 'nightmare' });
  assert.deepEqual([...a.obstacles].sort(), [...n.obstacles].sort());
});

test('Wiese neu: beide Szenen nur path/ellipse/circle/rect, keine NaN, lesbar, Albtraum höchstens 600 KB; Figuren und Lagen gültig', async () => {
  const N = await import('../src/scenes/meadow-scene.js'), A = await import('../src/scenes/meadow-nightmare-scene.js');
  const { parseFigure } = await import('../src/svg-figure.js');
  assert.notEqual(N.MEADOW_SCENE, A.MEADOW_NM_SCENE);
  for (const [name, svg, figs, pos, minEls] of [['normal', N.MEADOW_SCENE, N.MEADOW_FIGURES, N.MEADOW_POSITIONS, 3000], ['albtraum', A.MEADOW_NM_SCENE, A.MEADOW_NM_FIGURES, A.MEADOW_NM_POSITIONS, 4000]]) {
    assert.ok(svg.length <= 600 * 1024, `${name}: Größe ${svg.length}`);
    assert.ok(!/<g[\s>]|<use[\s>]|Gradient|<filter|transform=/.test(svg), `${name}: nur flache Formen`);
    assert.ok(!/NaN|undefined/.test(svg), `${name}: keine kaputten Zahlen`);
    assert.ok(svg.includes('viewBox="-340 -10 1580 680"'), `${name}: viewBox`);
    const els = parseFigure(svg).all;
    assert.ok(els.length >= minEls, `${name}: ${els.length} Elemente`);
    for (const [fname, fsvg] of Object.entries(figs)) assert.ok(parseFigure(fsvg).all.length > 0, `${name}: Figur ${fname}`);
    for (const [fig, x, y, klass, phase, scale, period, opacity] of pos) {
      assert.ok(figs[fig], `${name}: Figur ${fig} vorhanden`);
      assert.ok(x > -450 && x < 1300 && y > -150 && y < 800, `${name}: ${fig} ${x},${y} im Rahmen`);
      assert.ok(KLASSEN.includes(klass), `${name}: Klasse ${klass}`);
      assert.ok([phase, scale, period, opacity].every(Number.isFinite) && scale > 0 && opacity > 0 && opacity <= 1, `${name}: Werte ${fig}`);
    }
  }
  assert.equal(N.MEADOW_POSITIONS.length, 92);
  assert.equal(A.MEADOW_NM_POSITIONS.length, 95);
  assert.equal(N.MEADOW_POSITIONS.find(([, , , k]) => k === 'spin')[6], 14, 'Mühlrad 14 s');
  assert.equal(A.MEADOW_NM_POSITIONS.find(([, , , k]) => k === 'spin')[6], 40, 'Mühlrad kaputt 40 s');
});

test('Wiese Albtraum: Nebelbänder liegen nie über Weg, Bauplätzen oder Hindernissen (nur Rand und Wasser)', async () => {
  const { MEADOW_NM_POSITIONS: pos, MEADOW_NM_FIGURES: figs } = await import('../src/scenes/meadow-nightmare-scene.js');
  const s = createGame({ mapId: 'meadow', mode: 'nightmare' });
  const bands = pos.filter(([n]) => n.startsWith('nebel-band'));
  assert.equal(bands.length, 9);
  const ellipses = (name) => [...figs[name].matchAll(/<ellipse cx="([-\d.]+)" cy="([-\d.]+)" rx="([\d.]+)" ry="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
  // Ellipse (auf 90 % geschrumpft: die äußerste Spitze mit Deckkraft unter 0,03 zählt nicht) schneidet die Kachel?
  const hits = (cx, cy, rx, ry, tx, ty) => {
    const nx = Math.max(tx, Math.min(cx, tx + TILE)), ny = Math.max(ty, Math.min(cy, ty + TILE));
    return ((nx - cx) / (0.9 * rx)) ** 2 + ((ny - cy) / (0.9 * ry)) ** 2 < 1;
  };
  for (const [name, x, y, klass, , scale] of bands) {
    // Weg der Drift: drift 0..18 / -6..0, drift2 -26..0 / 0..4 (Rahmen-px), geprüft an beiden Enden
    for (const [dx, dy] of klass === 'drift2' ? [[0, 0], [-26, 4]] : [[0, 0], [18, -6]]) {
      for (const [ex, ey, rx, ry] of ellipses(name)) {
        for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
          if (hits(x + dx + ex * scale, y + dy + ey * scale, rx * scale, ry * scale, FRAME_MARGIN + c * TILE, FRAME_MARGIN + r * TILE)) {
            assert.ok(s.water.has(key(c, r)), `Nebelband ${name} ${x},${y} über Kachel ${c},${r}`);
          }
        }
      }
    }
  }
  const ops = bands.map(([, , , , , , , o]) => o);
  assert.ok(ops.every((o) => o <= 1) && ops.some((o) => o < 1), 'Deckkraft-Faktor gesetzt');
});

test('Wiese neu: Szenen im Verzeichnis, Albtraum-Szene gehört zu meadow, Rückfall-Palette bleibt, Szene malt Burg und Wasser selbst', async () => {
  const { sceneFor, sceneElements } = await import('../src/painted-pirates.js');
  const { buildPaintedScene } = await import('../src/render-painted.js');
  assert.equal(M.theme.painted.scene, 'meadow');
  assert.equal(M.theme.painted.noCastle, true);
  assert.equal(sceneFor('meadow', 'normal'), 'meadow');
  assert.equal(sceneFor('meadow', 'nightmare'), 'meadow-nm');
  assert.ok(sceneElements('meadow').length > 3000 && sceneElements('meadow-nm').length > 4000);
  assert.equal(buildPaintedScene(createGame({ mapId: 'meadow' })).castles.length, 0, 'keine Burg zusätzlich zur Szene');
});

test('Wiese neu: Handy-Auswahl behält je Gruppe die Sollzahl, gleichmäßig verteilt; Reihenfolge bleibt', async () => {
  const { compactPositions } = await import('../src/painted-meadow.js');
  const { MEADOW_POSITIONS: N } = await import('../src/scenes/meadow-scene.js');
  const { MEADOW_NM_POSITIONS: A } = await import('../src/scenes/meadow-nightmare-scene.js');
  const count = (list, ...names) => list.filter(([n]) => names.includes(n)).length;
  const an = compactPositions(A, MEADOW_NM_MOTION.compact);
  assert.deepEqual([count(an, 'gluehwuermchen'), count(an, 'glitzer'), count(an, 'nebel-band', 'nebel-band-duenn'), count(an, 'pilzschein'), count(an, 'blatt-geist')], [14, 8, 4, 3, 5]);
  assert.equal(count(an, 'augenpaar'), 8, 'Rest unverändert');
  const nn = compactPositions(N, MEADOW_MOTION.compact);
  assert.equal(count(nn, 'glitzer'), 28);
  assert.equal(nn.length, N.length - (count(N, 'glitzer') - 28));
  assert.deepEqual(nn.filter(([n]) => n !== 'glitzer'), N.filter(([n]) => n !== 'glitzer'), 'Reihenfolge der übrigen Figuren bleibt');
});

test('Wiese neu: Bewegung zeichnet in beiden Looks ohne Fehler, Zustände ausgeglichen, bewegt sich, reduced motion steht still, Handy zeichnet weniger', async () => {
  const { drawMeadowMotion, meadowPose } = await import('../src/painted-meadow.js');
  for (const night of [false, true]) {
    const rec = (t, reduced, compact = false) => {
      const calls = []; let depth = 0;
      const ctx = new Proxy({}, {
        get: (_, k) => (...a) => { if (k === 'save') depth++; if (k === 'restore') depth--; calls.push([k, ...a]); return { addColorStop() {} }; },
        set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; },
      });
      drawMeadowMotion(ctx, t, reduced, night, compact);
      assert.equal(depth, 0, 'save/restore ausgeglichen');
      return calls;
    };
    const a = rec(0, true);
    assert.ok(a.length > 50, `${night}: zeichnet`);
    assert.deepEqual(rec(3, true), a, `${night}: reduced motion steht still`);
    assert.notDeepEqual(rec(1.1, false), rec(0, false), `${night}: bewegt sich`);
    assert.ok(rec(1.1, false, true).length < rec(1.1, false).length, `${night}: Handy weniger Figuren`);
    assert.ok(rec(0, true).length < rec(0, false).length, `${night}: im Ruhezustand entfallen Glitzer, Blätter, Falter bzw. Glühwürmchen`);
  }
  // neue Klassen
  assert.equal(meadowPose('swing', 0).rot, -MEADOW_MOTION.swing.deg);
  assert.ok(Math.abs(meadowPose('swing', MEADOW_MOTION.swing.period / 2).rot - MEADOW_MOTION.swing.deg) < 1e-9);
  assert.equal(meadowPose('swing', 1.3, true).rot, 0);
  assert.equal(meadowPose('blatt', 0).alpha, 0); // Anfang: unsichtbar
  assert.equal(meadowPose('blatt', 1, true), null);
  assert.ok(meadowPose('blatt', MEADOW_MOTION.blatt.period * MEADOW_MOTION.blatt.peak).alpha > 0.89);
  assert.equal(meadowPose('blink', 0).sy, 1, 'Augen offen');
  assert.ok(meadowPose('blink', MEADOW_MOTION.blink.period * 0.94).sy < 0.2, 'Blinzeln');
  assert.equal(meadowPose('blink', MEADOW_MOTION.blink.period * 0.94, true).sy, 1, 'reduced: offen');
  const sm = meadowPose('summ', 0.4);
  assert.ok(Math.abs(sm.dx) <= MEADOW_MOTION.summ.rx && Math.abs(sm.dy) <= MEADOW_MOTION.summ.ry);
  assert.equal(meadowPose('atem', 0, true).alpha, 0.85);
});

test('Wiese neu: Vorschaubild zeichnet die Szene samt Figuren, beide Looks', async () => {
  const { drawSceneThumb } = await import('../src/painted-pirates.js');
  for (const name of ['meadow', 'meadow-nm']) {
    const calls = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return k.startsWith('create') ? { addColorStop() {} } : undefined; }, set: () => true });
    assert.equal(drawSceneThumb(ctx, name), true, name);
    assert.ok(calls.filter(([k]) => k === 'fill' || k === 'stroke').length > 3000, `${name}: Szene gezeichnet`);
  }
});
