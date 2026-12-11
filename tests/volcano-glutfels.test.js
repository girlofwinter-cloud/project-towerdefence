// Vulkan neu "Der Drachenhort von Glutfels" (Normal) und "Der Drache ist erwacht" (Albtraum), B-310: Hindernisse, Szenen, Lava-Fließen,
// Drache mit Feuer-Takt, Brücke über der Animation. Ausführen: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, canBuild } from '../src/game.js';
import { MAPS, COLS, ROWS, VOLCANO_MOTION } from '../src/config.js';
import { pathTiles } from '../src/path.js';

const M = MAPS.volcano;
const key = (c, r) => `${c},${r}`;
const KLASSEN = ['rise', 'glitzer', 'ringe', 'funke', 'blink', 'flacker', 'drift', 'fluegel', 'schwanz', 'atmen', 'kopf', 'feuerstoss', 'ball', 'funkenflug', 'puff2', 'fall', 'puff'];
const buildable = (s) => { let n = 0; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (canBuild(s, c, r).ok) n++; return n; };

test('Vulkan neu: 54 Hindernis-Kacheln in 12 Gruppen, keine doppelt, nicht auf Weg, Lava und Fahne, 160 Bauplätze, Glutsee ohne Lava-Logik', () => {
  assert.equal(M.obstacles.length, 54);
  assert.equal(Object.keys(M.obstacleGroups).length, 12);
  assert.equal(new Set(M.obstacles.map(([c, r]) => key(c, r))).size, 54, 'keine doppelten Kacheln');
  const way = pathTiles(M.waypoints), lava = new Set(M.lava.map(([c, r]) => key(c, r)));
  for (const [c, r] of M.obstacles) {
    assert.ok(c >= 0 && c < COLS && r >= 0 && r < ROWS, `${c},${r} im Feld`);
    assert.ok(!way.has(key(c, r)), `${c},${r} auf dem Weg`);
    assert.ok(!lava.has(key(c, r)), `${c},${r} auf Lava`);
    assert.ok(!M.flagTiles.some(([fc, fr]) => fc === c && fr === r), `${c},${r} auf der Fahne`);
  }
  const s = createGame({ mapId: 'volcano' });
  assert.equal(buildable(s), 160);
  assert.deepEqual(M.flagTiles, [[0, 9]]);
  assert.equal(M.obstacleGroups.lakeOfEmbers.length, 8);
  for (const [c, r] of M.obstacleGroups.lakeOfEmbers) assert.ok(!s.lava.has(key(c, r)), `Glutsee ${c},${r} ist keine Spiel-Lava`);
  assert.equal(s.lava.size, 19, 'Lava unverändert: 15 Fluss ohne Brücke und 4 Tümpel');
  // Weg, Lava und Brücke unverändert
  assert.deepEqual(M.waypoints, [[-1, 11], [3, 11], [3, 2], [10, 2], [10, 11], [16, 11], [16, 3], [20, 3]]);
  assert.deepEqual(M.bridges, [[13, 11]]);
  assert.equal(M.theme.painted.scene, 'volcano');
  assert.equal(M.theme.painted.noCastle, true);
});

test('Vulkan neu: Albtraum hat dazu das Drachenlager [19,6..9], 156 Bauplätze, kein Hindernis auf Weg und Lava', () => {
  const n = createGame({ mapId: 'volcano' }), a = createGame({ mapId: 'volcano', mode: 'nightmare' });
  assert.deepEqual(M.nightmareObstacles, [[19, 6], [19, 7], [19, 8], [19, 9]]);
  assert.equal(a.obstacles.size, n.obstacles.size + 4);
  for (const [c, r] of M.nightmareObstacles) {
    assert.ok(a.obstacles.has(key(c, r)) && !n.obstacles.has(key(c, r)), `${c},${r} nur im Albtraum`);
    assert.ok(!a.blocked.has(key(c, r)) && !a.lava.has(key(c, r)), `${c},${r} nicht auf Weg oder Lava`);
  }
  assert.equal(buildable(a), 156);
});

test('Vulkan neu: beide Szenen nur path/ellipse/circle/rect, keine NaN, lesbar; Figuren, Lagen und Brücke gültig', async () => {
  const N = await import('../src/scenes/volcano-scene.js'), A = await import('../src/scenes/volcano-nightmare-scene.js');
  const { parseFigure } = await import('../src/svg-figure.js');
  assert.notEqual(N.VOLCANO_SCENE, A.VOLCANO_NM_SCENE);
  for (const [name, svg, bridge, figs, pos, count, glint] of [
    ['normal', N.VOLCANO_SCENE, N.VOLCANO_BRIDGE, N.VOLCANO_FIGURES, N.VOLCANO_POSITIONS, 2059, N.VOLCANO_GLINT],
    ['albtraum', A.VOLCANO_NM_SCENE, A.VOLCANO_NM_BRIDGE, A.VOLCANO_NM_FIGURES, A.VOLCANO_NM_POSITIONS, 2553, A.VOLCANO_NM_GLINT]]) {
    assert.ok(svg.length <= 600 * 1024, `${name}: Größe ${svg.length}`);
    assert.ok(!/<g[\s>]|<use[\s>]|Gradient|<filter|transform=/.test(svg), `${name}: nur flache Formen`);
    assert.ok(!/NaN|undefined/.test(svg + bridge), `${name}: keine kaputten Zahlen`);
    assert.ok(svg.includes('viewBox="-340 -10 1580 680"') && bridge.includes('viewBox="-340 -10 1580 680"'), `${name}: viewBox`);
    assert.equal(parseFigure(svg).all.length, count, `${name}: alle Elemente gelesen, kein Verlust`);
    assert.ok(parseFigure(bridge).all.length > 5, `${name}: Brücke gelesen`);
    for (const [fname, fsvg] of Object.entries(figs)) {
      assert.ok(parseFigure(fsvg).all.length > 0, `${name}: Figur ${fname}`);
      assert.ok(!/NaN|undefined/.test(fsvg), `${name}: Figur ${fname} ohne NaN`);
    }
    for (const [fig, x, y, klass, phase, period, scale, rot] of pos) {
      assert.ok(figs[fig], `${name}: Figur ${fig} vorhanden`);
      assert.ok(x > -700 && x < 1600 && y > -320 && y < 1000, `${name}: ${fig} ${x},${y} im Boden der Szene`);
      assert.ok(KLASSEN.includes(klass), `${name}: Klasse ${klass}`);
      assert.ok([phase, period, scale, rot].every(Number.isFinite) && period > 0 && scale > 0, `${name}: Werte ${fig}`);
    }
    for (const g of [...glint.streaks, ...glint.bands]) {
      assert.ok(g.points.length > 10 && g.points.flat().every(Number.isFinite), `${name}: Lava-Pfad`);
      for (const [x, y] of g.points) assert.ok(x > -340 && x < 1240 && y > -10 && y < 670, `${name}: Lava-Punkt ${x},${y} in der Szene`);
    }
    assert.deepEqual(glint.inlet, [951, 558]);
  }
  assert.equal(N.VOLCANO_POSITIONS.length, 55);
  assert.equal(A.VOLCANO_NM_POSITIONS.length, 127);
  assert.equal(N.VOLCANO_POSITIONS.filter(([n]) => n === 'glut-ring').length, 3, 'Ringe am Stromeinlauf');
  assert.equal(N.VOLCANO_POSITIONS.filter(([n]) => n === 'feuer-stoss').length, 1);
  assert.equal(A.VOLCANO_NM_POSITIONS.filter(([n]) => n === 'feuer-stoss').length, 3, 'drei Zungen');
  // Feuer-Takt 10 s bei allen Feuer-Teilen
  for (const [n, , , k, , per] of [...N.VOLCANO_POSITIONS, ...A.VOLCANO_NM_POSITIONS]) if (['feuerstoss', 'kopf', 'puff', 'ball', 'funkenflug', 'puff2'].includes(k)) assert.equal(per, 10, `${n}: Takt 10 s`);
});

test('Vulkan neu: Szene gehört zu volcano, Albtraum-Szene volcano-nm, keine Burg, keine Teilchen der allgemeinen Schicht', async () => {
  const { sceneFor, sceneElements } = await import('../src/painted-pirates.js');
  const { buildPaintedScene } = await import('../src/render-painted.js');
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  assert.equal(sceneFor('volcano', 'normal'), 'volcano');
  assert.equal(sceneFor('volcano', 'nightmare'), 'volcano-nm');
  assert.equal(sceneElements('volcano').length, 2059);
  assert.equal(sceneElements('volcano-nm').length, 2553);
  const sc = buildPaintedScene(createGame({ mapId: 'volcano' }));
  assert.equal(sc.castles.length, 0, 'keine Burg zusätzlich zur Szene');
  assert.equal(sc.flags.length, 1);
  assert.deepEqual(NM_MAPS.volcano.motion, [], 'keine Teilchen der allgemeinen Albtraum-Schicht über der Szene');
  assert.equal(NM_MAPS.volcano.day, undefined, 'keine Tageseffekte der allgemeinen Schicht');
  assert.equal(NM_MAPS.volcano.svgUnder, undefined);
  // Fahne über dem Weg: Kachel [0,9], nicht auf dem Drachennest [0,12]
  const { flagTilesOf } = await import('../src/render-painted.js');
  assert.deepEqual(flagTilesOf(sc), [[0, 9]]);
});

test('Vulkan neu: Pose der Klassen, Feuer-Takt (Kopf hebt sich bei 8 %, Feuerstoss 6 bis 40 %), Schleifen schließen', async () => {
  const { volcanoPose: P } = await import('../src/painted-volcano.js');
  const V = VOLCANO_MOTION;
  // Feuerstoss: unsichtbar bis 6 %, voll bei 20 %, Flackern bei 25 %, aus ab 40 %
  assert.equal(P('feuerstoss', 0), null);
  assert.equal(P('feuerstoss', 0.05), null);
  const f20 = P('feuerstoss', 0.2);
  assert.ok(f20.alpha === 1 && Math.abs(f20.sx - 1) < 1e-9);
  assert.ok(Math.abs(P('feuerstoss', 0.25).sx - 1.06) < 1e-9);
  assert.ok(P('feuerstoss', 0.35).alpha < 1 && P('feuerstoss', 0.35).alpha > 0);
  assert.equal(P('feuerstoss', 0.4), null);
  assert.equal(P('feuerstoss', 0.99), null);
  // Kopf: 8 % -9 Grad, 28 % -9, Ende wieder 0
  assert.ok(Math.abs(P('kopf', 0.08).rot + 9) < 1e-9 && Math.abs(P('kopf', 0.28).rot + 9) < 1e-9);
  assert.ok(Math.abs(P('kopf', 1).rot) < 1e-9 && Math.abs(P('kopf', 0).rot) < 1e-9);
  // Rauch aus den Nüstern nur im Fenster 5 bis 45 %
  assert.equal(P('puff', 0.04), null);
  assert.equal(P('puff', 0.6), null);
  assert.ok(Math.abs(P('puff', 0.05).alpha - V.puff.alpha) < 1e-9);
  assert.ok(P('puff', 0.3).dy < 0 && P('puff', 0.3).dx > 0);
  // Rauchfaden: Albtraum steigt höher
  assert.ok(P('rise', 0.5, false, true).dy < P('rise', 0.5, false, false).dy);
  assert.equal(P('rise', 0), null);
  // Atmen, Schwanz, Flügel
  assert.equal(P('atmen', 0).sy, 1);
  assert.ok(Math.abs(P('atmen', 0.5).sy - V.atmen.sy) < 1e-9);
  assert.ok(Math.abs(P('schwanz', 0).rot + 7) < 1e-9 && Math.abs(P('schwanz', 0.5).rot - 7) < 1e-9);
  assert.ok(Math.abs(P('fluegel', 0.33).rot + 7) < 1e-9);
  // Ringe breiten sich aus und verblassen; Augen blinzeln nur selten; Ball fliegt in Feuerrichtung
  assert.ok(P('ringe', 0.9).sx > P('ringe', 0.1).sx && P('ringe', 0.9).alpha < P('ringe', 0.1).alpha);
  assert.equal(P('blink', 0.5).alpha, 1);
  assert.equal(P('blink', 0.9), null);
  assert.equal(P('ball', 0.05), null);
  assert.ok(P('ball', 0.3).lx > 0 && P('ball', 0.3).lx <= V.ball.travel);
  assert.equal(P('ball', 0.5), null);
  assert.ok(P('fall', 0.5).dy > P('fall', 0.2).dy);
  // reduced motion: Anfangslage
  assert.equal(P('kopf', 0.5, true).rot, 0);
  assert.equal(P('feuerstoss', 0.25, true), null);
  assert.equal(P('unbekannt', 0.3).alpha, 1, 'Klassen ohne Bewegung bleiben stehen');
});

test('Vulkan neu: Lava-Fließen: Strähnen wandern, Bänder laufen bis in den See, Teilpfade liegen auf dem Pfad, reduced steht still', async () => {
  const { drawLavaFlow, slicePath } = await import('../src/painted-volcano.js');
  const { VOLCANO_GLINT: G } = await import('../src/scenes/volcano-scene.js');
  const rec = (t, reduced) => {
    const calls = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); }, set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; } });
    drawLavaFlow(ctx, G, t, reduced);
    return calls;
  };
  assert.notDeepEqual(rec(0, false), rec(2, false), 'bewegt sich');
  assert.deepEqual(rec(0, true), rec(5, true), 'reduced: steht still');
  assert.ok(rec(1, true).length < rec(1, false).length, 'reduced: Bänder entfallen');
  const lineTo = (calls) => calls.filter(([k]) => k === 'lineTo' || k === 'moveTo').map(([, x, y]) => [x, y]);
  for (const [x, y] of lineTo(rec(3.3, false))) assert.ok(x > 540 && x < 1050 && y > 20 && y < 670, `Linie ${x},${y} innerhalb der Lavabreite der Karte`);
  // Teilpfad: Anfang und Ende genau auf dem Pfad
  const pts = [[0, 0], [10, 0], [10, 10]];
  assert.deepEqual(slicePath(pts, 5, 15), [[5, 0], [10, 0], [10, 5]]);
  // Strom endet am Einlauf des Glutsees
  const stream = G.bands[0].points.at(-1);
  assert.ok(Math.hypot(stream[0] - G.inlet[0], stream[1] - G.inlet[1]) < 20, 'Strom mündet im See');
});

test('Vulkan neu: Handy-Auswahl, Bewegung zeichnet in beiden Looks ohne Fehler, Brücke vor den Figuren, reduced steht still', async () => {
  const { compactPositions } = await import('../src/painted-meadow.js');
  const { VOLCANO_POSITIONS: N } = await import('../src/scenes/volcano-scene.js');
  const { VOLCANO_NM_POSITIONS: A } = await import('../src/scenes/volcano-nightmare-scene.js');
  const count = (list, ...names) => list.filter(([n]) => names.includes(n)).length;
  const nn = compactPositions(N, VOLCANO_MOTION.compact);
  assert.deepEqual([count(nn, 'glut-funke'), count(nn, 'gold-glanz')], [12, 8]);
  assert.equal(count(nn, 'drache-kopf', 'feuer-stoss', 'glut-ring'), 5, 'Drache und Ringe bleiben');
  const an = compactPositions(A, VOLCANO_MOTION.compactNm);
  assert.deepEqual([count(an, 'glut-funke'), count(an, 'gold-glanz'), count(an, 'asche-flocke')], [16, 8, 16]);
  const { drawVolcanoMotion } = await import('../src/painted-volcano.js');
  for (const night of [false, true]) {
    const rec = (t, reduced, compact = false) => {
      const calls = []; let depth = 0;
      const ctx = new Proxy({}, {
        get: (_, k) => (...a) => { if (k === 'save') depth++; if (k === 'restore') depth--; calls.push([k, ...a]); return { addColorStop() {} }; },
        set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; },
      });
      drawVolcanoMotion(ctx, t, reduced, night, compact);
      assert.equal(depth, 0, 'save/restore ausgeglichen');
      return calls;
    };
    const a = rec(0, true);
    assert.ok(a.length > 50, `${night}: zeichnet`);
    assert.deepEqual(rec(3, true), a, `${night}: reduced motion steht still`);
    assert.notDeepEqual(rec(1.1, false), rec(0, false), `${night}: bewegt sich`);
    assert.ok(rec(1.1, false, true).length < rec(1.1, false).length, `${night}: Handy weniger`);
    assert.ok(rec(0, true).length < rec(0, false).length || night, `${night}: im Ruhezustand entfallen Bänder`);
    // Feuer nur im Fenster des Takts: bei 5 % des Takts (0,5 s) kein Feuerstoss, bei 25 % (2,5 s) Feuer sichtbar
    assert.ok(rec(2.5, false).length > rec(0.5, false).length, `${night}: Feuerstoss kommt dazu`);
  }
});

test('Vulkan neu: Feuer, Drachenkörper, -kopf und Rauch liegen nie über freien Bauplätzen (Normal: x > 850 oder Hindernis; Albtraum: Hort und Drachenlager)', async () => {
  const { VOLCANO_POSITIONS: N } = await import('../src/scenes/volcano-scene.js');
  const { VOLCANO_NM_POSITIONS: A } = await import('../src/scenes/volcano-nightmare-scene.js');
  const n = createGame({ mapId: 'volcano' }), a = createGame({ mapId: 'volcano', mode: 'nightmare' });
  const tileOf = (x, y) => [Math.floor((x - 50) / 40), Math.floor((y - 50) / 40)];
  const over = (s, x, y) => { const [c, r] = tileOf(x, y); return c >= 0 && c < COLS && r >= 0 && r < ROWS && canBuild(s, c, r).ok; };
  for (const [s, list, label] of [[n, N, 'normal'], [a, A, 'albtraum']]) {
    for (const [fig, x, y] of list) if (/^(drache-(albtraum-)?(koerper|kopf)|feuer|maul|rauch-puff|glutwolke|funkenflug)/.test(fig)) assert.ok(!over(s, x, y), `${label}: ${fig} bei ${x},${y} über einem Bauplatz`);
  }
});
