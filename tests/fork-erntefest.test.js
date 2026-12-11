// Zangenangriff "Erntefest" (Variante B, Normal und Albtraum "Fest verwüstet"): Hindernisse, Szenen, Bewegung. Ausführen: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, canBuild } from '../src/game.js';
import { MAPS, COLS, ROWS, VIEW_WIDTH, VIEW_HEIGHT } from '../src/config.js';
import { pathTiles } from '../src/path.js';

const M = MAPS.fork;
const key = (c, r) => `${c},${r}`;

test('Erntefest: 56 Hindernisse in 13 Gruppen, keine doppelt, nicht auf Weg und Fahnen, 167 Bauplätze (mindestens 150)', () => {
  assert.equal(M.obstacles.length, 56);
  assert.equal(Object.keys(M.obstacleGroups).length, 13);
  assert.equal(new Set(M.obstacles.map(([c, r]) => key(c, r))).size, 56, 'keine doppelten Kacheln');
  const way = new Set([M.waypoints, ...M.extraPaths].flatMap((w) => [...pathTiles(w)]));
  for (const [c, r] of M.obstacles) {
    assert.ok(c >= 0 && c < COLS && r >= 0 && r < ROWS, `${c},${r} im Feld`);
    assert.ok(!way.has(key(c, r)), `${c},${r} auf dem Weg`);
    assert.ok(!M.flagTiles.some(([fc, fr]) => fc === c && fr === r), `${c},${r} auf einer Fahne`);
  }
  // Wegfreiheit: nur [2,8] und [11,4] berühren den Weg diagonal, keine Kachel liegt 4er-benachbart zum Weg
  for (const [c, r] of M.obstacles) for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) assert.ok(!way.has(key(c + dc, r + dr)), `${c},${r} neben dem Weg`);
  const free = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (canBuild(createGame({ mapId: 'fork' }), c, r).ok) free.push([c, r]);
  assert.equal(free.length, 167);
});

test('Erntefest: Albtraum hat dieselben Hindernisse wie Normal (Entscheidung Mensch)', () => {
  const n = createGame({ mapId: 'fork' }), a = createGame({ mapId: 'fork', mode: 'nightmare' });
  assert.deepEqual([...a.obstacles].sort(), [...n.obstacles].sort());
});

test('Erntefest: beide Szenen nur path/ellipse/circle/rect, keine NaN, lesbar, höchstens 500 KB; Figuren lesbar', async () => {
  const N = await import('../src/scenes/fork-scene.js'), A = await import('../src/scenes/fork-nightmare-scene.js');
  const { parseFigure } = await import('../src/svg-figure.js');
  for (const [name, svg, figs, pos] of [['normal', N.FORK_SCENE, N.FORK_FIGURES, N.FORK_POSITIONS], ['albtraum', A.FORK_NM_SCENE, A.FORK_NM_FIGURES, A.FORK_NM_POSITIONS]]) {
    assert.ok(svg.length <= 500 * 1024, `${name}: Größe ${svg.length}`);
    assert.ok(!/<g[\s>]|<use[\s>]|Gradient|<filter|transform=/.test(svg), `${name}: nur flache Formen`);
    assert.ok(!/NaN|undefined/.test(svg), `${name}: keine kaputten Zahlen`);
    assert.ok(svg.includes('viewBox="-340 -10 1580 680"'), `${name}: viewBox`);
    const els = parseFigure(svg).all;
    assert.ok(els.length > 3000, `${name}: ${els.length} Elemente`);
    for (const [fname, fsvg] of Object.entries(figs)) assert.ok(parseFigure(fsvg).all.length > 0, `${name}: Figur ${fname}`);
    for (const [fig, x, y, klass] of pos) {
      assert.ok(figs[fig], `${name}: Figur ${fig} vorhanden`);
      assert.ok(Number.isFinite(x) && Number.isFinite(y), `${name}: Lage ${fig}`);
      assert.ok(x > -450 && x < 1300 && y > -150 && y < 800, `${name}: ${fig} ${x},${y} im Rahmen`);
      assert.ok(['wave', 'spin', 'rise', 'flick', 'curl', 'gull', 'walk'].includes(klass), `${name}: Klasse ${klass}`);
    }
  }
  assert.ok(A.FORK_NM_POSITIONS.every(([, , , k]) => k !== 'walk'), 'Albtraum: keine Dörfler');
  assert.equal(A.FORK_NM_POSITIONS.find(([, , , k]) => k === 'spin')[6], 18, 'Mühle dreht langsam');
});

test('Erntefest: Szenen im Verzeichnis, Albtraum-Szene gehört zu fork, Rückfall-Palette bleibt', async () => {
  const { sceneFor, sceneElements } = await import('../src/painted-pirates.js');
  assert.equal(M.theme.painted.scene, 'fork');
  assert.equal(sceneFor('fork', 'normal'), 'fork');
  assert.equal(sceneFor('fork', 'nightmare'), 'fork-nm');
  assert.ok(sceneElements('fork').length > 3000 && sceneElements('fork-nm').length > 3000);
});

test('Erntefest: Bewegung zeichnet in beiden Looks ohne Fehler, Zustände ausgeglichen, reduced motion steht still', async () => {
  const { drawForkMotion } = await import('../src/painted-fork.js');
  for (const night of [false, true]) {
    const rec = (t, reduced) => {
      const calls = []; let depth = 0;
      const ctx = new Proxy({}, {
        get: (_, k) => (...a) => { if (k === 'save') depth++; if (k === 'restore') depth--; calls.push([k, ...a]); return { addColorStop() {} }; },
        set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; },
      });
      drawForkMotion(ctx, t, reduced, night);
      assert.equal(depth, 0, 'save/restore ausgeglichen');
      return calls;
    };
    const a = rec(0, true);
    assert.ok(a.length > 50, `${night}: zeichnet`);
    assert.deepEqual(rec(3, true), a, `${night}: reduced motion steht still`);
    assert.notDeepEqual(rec(1.1, false), rec(0, false), `${night}: bewegt sich`);
  }
});
