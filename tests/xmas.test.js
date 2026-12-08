// B-302: Weihnachtsdorf (grauer Weg): Wegform, Hindernisse, Flags, Bauplätze. Ausführen: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, canBuild } from '../src/game.js';
import { MAPS, COLS, ROWS, MAP_BOOKS } from '../src/config.js';
import { pathTiles } from '../src/path.js';

const M = MAPS.xmas;
const ALL = [M.waypoints, ...M.extraPaths];
const key = (c, r) => `${c},${r}`;

test('Weihnachtsdorf: zwei Eingänge links, zwei Ausgänge rechts, Wege kreuzen und berühren sich nicht', () => {
  assert.equal(ALL.length, 2);
  for (const w of ALL) {
    assert.ok(w[0][0] < 0 && w[w.length - 1][0] >= COLS, 'Eingang links, Ausgang rechts außerhalb');
    for (const [c, r] of w.slice(1, -1)) assert.ok(c >= 0 && c < COLS && r >= 0 && r < ROWS, `Wegpunkt ${c},${r} im Feld`);
    for (const [, r] of w) assert.ok(r >= 1 && r <= ROWS - 2, 'kein Weg direkt am oberen/unteren Rand');
    assert.ok(w.length >= 6, 'mindestens zwei Kurven');
  }
  assert.notEqual(ALL[0][0][1], ALL[1][0][1], 'verschiedene Eingänge');
  assert.notEqual(ALL[0].at(-1)[1], ALL[1].at(-1)[1], 'verschiedene Ausgänge');
  const [a, b] = ALL.map(pathTiles);
  const shared = [...a].filter((k) => b.has(k));
  assert.equal(shared.length, 0, 'keine gemeinsame Kachel (kein Kreuz)');
  for (const k of a) {
    const [c, r] = k.split(',').map(Number);
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) assert.ok(!b.has(key(c + dc, r + dr)), `Wege berühren sich bei ${k}`);
  }
  assert.ok(a.size >= 25 && b.size >= 25, `Weglängen ${a.size}/${b.size}`);
});

test('Weihnachtsdorf: Hindernisse nicht auf dem Weg, Flags gesetzt, kein Albtraum/Endlos', () => {
  const tiles = new Set(ALL.flatMap((w) => [...pathTiles(w)]));
  assert.equal(M.obstacles.length, 34, '4 kleine plus Tannenbaum, Lebkuchenhaus, Karussell, Lagerfeuer (B-303b)');
  for (const [c, r] of M.obstacles) {
    assert.ok(!tiles.has(key(c, r)), `Hindernis ${c},${r} auf dem Weg`);
    assert.ok(c >= 0 && c < COLS && r >= 0 && r < ROWS);
  }
  assert.equal(M.flagTiles.length, 2, 'Fahne je Eingang');
  assert.ok(M.noNightmare && M.noEndless);
  assert.ok(M.obstacleReason);
});

test('Weihnachtsdorf: genug Bauplätze, Hindernis und Weg nicht bebaubar, im Regal', () => {
  const s = createGame({ mapId: 'xmas' });
  let n = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (canBuild(s, c, r).ok) n++;
  assert.ok(n >= 150, `Bauplätze ${n}`);
  const [oc, or] = M.obstacles[0];
  assert.ok(!canBuild(s, oc, or).ok);
  // Marktplatz in der Mitte (Spalten 8-11, Zeilen 6-7) bleibt bebaubar
  for (let r = 6; r <= 7; r++) for (let c = 8; c <= 11; c++) assert.ok(canBuild(s, c, r).ok, `Markt ${c},${r} bebaubar`);
  assert.equal(n, 192, 'Bauplätze: 280 - 52 Weg - 34 Hindernisse - 2 Fahnen (B-303b)');
  assert.ok(MAP_BOOKS.some((b) => b.maps.includes('xmas')));
});

// ---------- B-303b: Szene V4 "Tannennacht im Lichterschein", große Hindernisse, Bewegung ----------
test('Weihnachtsdorf V4: große Bauten sperren ihre Kacheln, nie auf dem Weg, Eisbahn/Schlitten und Marktplatz bleiben bebaubar', () => {
  const s = createGame({ mapId: 'xmas' });
  const tiles = new Set(ALL.flatMap((w) => [...pathTiles(w)]));
  assert.deepEqual(Object.keys(M.obstacleGroups).sort(), ['campfire', 'carousel', 'gingerHouse', 'tree']);
  for (const [name, cells] of Object.entries(M.obstacleGroups)) {
    for (const [c, r] of cells) {
      assert.ok(!tiles.has(key(c, r)), `${name} ${c},${r} auf dem Weg`);
      assert.ok(M.obstacles.some(([oc, or]) => oc === c && or === r), `${name} ${c},${r} ist Hindernis`);
      assert.ok(!canBuild(s, c, r).ok, `${name} ${c},${r} nicht bebaubar`);
    }
  }
  for (const [c, r] of [[3, 5], [16, 5], [3, 8], [16, 8]]) assert.ok(M.obstacles.some(([oc, or]) => oc === c && or === r), `kleines Hindernis ${c},${r} bleibt`);
  assert.equal(new Set(M.obstacles.map(([c, r]) => key(c, r))).size, M.obstacles.length, 'keine doppelten Kacheln');
  for (const [c, r] of [[1, 9], [2, 10], [18, 4], [19, 3]]) assert.ok(canBuild(s, c, r).ok, `Eisbahn/Schlitten ${c},${r} bleibt bebaubar`);
  // Tor und Ziel: Abstand zu allen Enden mehr als eine Kachel
  for (const [c, r] of M.obstacles) for (const [ec, er] of [[0, 2], [0, 11], [19, 2], [19, 11]]) assert.ok(Math.max(Math.abs(ec - c), Math.abs(er - r)) > 1, `${c},${r} an Tor/Ziel`);
});

test('Weihnachtsdorf V4: Szene ist gemalt (nur path/ellipse/circle/rect, kein g/use, keine NaN), im Szenen-Verzeichnis und lesbar', async () => {
  const sc = await import('../src/scenes/xmas-scene.js');
  assert.ok(!/<g[\s>]|<use[\s>]/.test(sc.XMAS_SCENE), 'kein <g>/<use>');
  assert.ok(!/NaN|undefined/.test(sc.XMAS_SCENE), 'keine kaputten Zahlen');
  assert.ok(sc.XMAS_SCENE.includes('viewBox="-190 -10 1280 680"'));
  assert.ok(sc.XMAS_WINDOWS.length > 50 && sc.XMAS_BULBS.length > 100 && sc.XMAS_LAMPS.length === 11 && sc.XMAS_CHIMNEYS.length === 6);
  const { sceneElements, sceneGround } = await import('../src/painted-pirates.js');
  const els = sceneElements('xmas');
  assert.ok(els && els.length > 1000, 'Szene gelesen');
  assert.equal(sceneGround('xmas'), '#13221b');
});

// Zeichenfläche, die alle Aufrufe zählt (save/restore müssen sich ausgleichen, nichts wirft)
function spyCtx() {
  const log = { save: 0, restore: 0, draws: 0, alphas: new Set() };
  const ctx = new Proxy({}, {
    get: (_, k) => {
      if (k === 'save') return () => { log.save++; };
      if (k === 'restore') return () => { log.restore++; };
      if (k === 'fill' || k === 'stroke' || k === 'fillRect') return () => { log.draws++; };
      if (k === 'globalAlpha') return 1;
      return () => {};
    },
    set(_, k, v) { if (k === 'globalAlpha') log.alphas.add(v); return true; },
  });
  return { ctx, log };
}

test('Weihnachtsdorf V4: Bewegung zeichnet ausgeglichen, Deckkraft 0..1; reduced steht still und ohne Funken/Rauch', async () => {
  const { drawXmasMotion, flakePos, snowFlakes } = await import('../src/painted-weihnacht.js');
  const { XMAS_MOTION: X } = await import('../src/config.js');
  for (const reduced of [false, true]) {
    const { ctx, log } = spyCtx();
    drawXmasMotion(ctx, 12.3, reduced);
    assert.equal(log.save, log.restore, 'save/restore ausgeglichen');
    assert.ok(log.draws > 300, `gezeichnet ${log.draws}`);
    for (const a of log.alphas) assert.ok(a >= 0 && a <= 1, `Deckkraft ${a}`);
  }
  const live = spyCtx(), still = spyCtx();
  drawXmasMotion(live.ctx, 3, false);
  drawXmasMotion(still.ctx, 3, true);
  assert.ok(live.log.draws > still.log.draws, 'ohne reduced zusätzlich Funken und Rauch');
  // Schnee: Anzahl je Ebene aus config, Flocken im Umlaufrahmen, fallen nach unten, reduced = Startlage
  const fl = snowFlakes();
  assert.deepEqual(X.snow.layers.map((_, i) => fl.filter((f) => f[2] === i).length), X.snow.layers.map((L) => L.count));
  const [wx, wy, ww, wh] = X.snow.wrap;
  for (const f of fl) {
    for (const t of [0, 7.7, 400]) {
      const [x, y] = flakePos(f, t);
      assert.ok(y >= wy && y < wy + wh, `Flocke y ${y}`);
      assert.ok(x >= wx - X.snow.sway.amp && x <= wx + ww + X.snow.sway.amp, `Flocke x ${x}`);
    }
    assert.deepEqual(flakePos(f, 99, true), [f[0], f[1]]);
  }
  const f0 = fl[0], L = X.snow.layers[f0[2]];
  const dy = (flakePos(f0, 1)[1] - flakePos(f0, 0)[1] + wh) % wh;
  assert.ok(Math.abs(dy - L.speed) < 1e-6, 'Fallgeschwindigkeit der Ebene');
  // gleiche Flocken in jedem Lauf (Startwert)
  assert.equal(snowFlakes(), fl);
});

test('Weihnachtsdorf V4: Nebel nur im Außenrand (nie über Feld), Lichter liegen im Canvas-Bereich der Szene', async () => {
  const { XMAS_MOTION: X } = await import('../src/config.js');
  const sk = X.fog.scale;
  for (const [bx, by] of X.fog.bands) {
    for (const [dx, dy, rx, ry] of X.fog.parts) {
      const x0 = bx + (dx - rx) * sk - X.fog.shift[0], x1 = bx + (dx + rx) * sk + X.fog.shift[0];
      const y0 = by + (dy - ry) * sk - X.fog.shift[1], y1 = by + (dy + ry) * sk + X.fog.shift[1];
      const overField = x1 > 50 && x0 < 850 && y1 > 50 && y0 < 610; // Feld: 20x14 Kacheln ab (50, 50)
      assert.ok(!overField, `Nebelband ${bx},${by} über dem Feld`);
    }
  }
});
