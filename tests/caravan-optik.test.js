// B-387: Karawanenrast, gemalte Karte (Szene, Figuren, Bewegung). Nur Optik: Daten, Lage, Zeichnen auf Mock-Canvas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS } from '../src/config.js';
import { createGame } from '../src/game.js';
import { parseFigure } from '../src/svg-figure.js';
import { CARAVAN_SCENE, CARAVAN_FIGURES, CARAVAN_POSITIONS } from '../src/scenes/caravan-scene.js';
import { caravanPose, drawCaravanMotion } from '../src/painted-caravan.js';
import { sceneElements, sceneFor } from '../src/painted-pirates.js';
import { buildPaintedScene, flagTilesOf } from '../src/render-painted.js';
import { mockCtx } from './helpers.js';

const withMap = async (fn) => fn(); // Karte ist seit B-387 in MAPS

test('B-387 Szene liest ohne NaN, mindestens 800 Elemente, Boden zuerst, als Szene angemeldet', () => {
  const els = parseFigure(CARAVAN_SCENE).all;
  assert.ok(els.length >= 800, `${els.length} Elemente`);
  assert.ok(els.every((e) => e.box.every(Number.isFinite)));
  assert.equal(els[0].fill, '#e8954d');
  assert.equal(sceneFor('caravan', 'normal'), 'caravan');
  assert.equal(sceneElements('caravan').length, els.length);
});

test('B-387 Figuren: alle Positionen kennen ihre Figur und liegen im Rahmen -340..1240 x -10..670', () => {
  assert.equal(Object.keys(CARAVAN_FIGURES).length, 10);
  for (const [name, x, y, klass] of CARAVAN_POSITIONS) {
    assert.ok(CARAVAN_FIGURES[name], name);
    assert.ok(x >= -340 && x <= 1240 && y >= -10 && y <= 670, `${name} ${x},${y}`);
    assert.ok(caravanPose(klass, 0.3), klass === 'funkeln' || klass === 'dunst' ? klass : `${name}: Klasse ${klass}`);
  }
  for (const k of ['palme-a', 'kamel-ruht', 'kamel-steht']) assert.ok(parseFigure(CARAVAN_FIGURES[k]).all.length > 0, k);
  assert.deepEqual(parseFigure(CARAVAN_FIGURES['kamel-ruht']).groups.map((g) => g.name).sort(), ['kopf', 'main', 'schwanz']);
});

test('B-387 Bewegung: Grundstellung bei reduced motion, Sterne und Dunst aus, Pendel im Bereich', () => {
  assert.equal(caravanPose('funkeln', 1, true), null);
  assert.equal(caravanPose('dunst', 1, true), null);
  assert.equal(caravanPose('wedel', 1, true).rot, 0);
  assert.equal(caravanPose('glanz', 1, true).alpha, 1);
  for (let t = 0; t < 9; t += 0.37) {
    assert.ok(Math.abs(caravanPose('wedel', t).rot) <= 1.6 + 1e-9);
    const f = caravanPose('flackern', t);
    assert.ok(f.sy >= 1 - 1e-9 && f.sy <= 1.14 + 1e-9 && f.sx >= 0.9 - 1e-9);
    const g = caravanPose('glanz', t).alpha;
    assert.ok(g >= 0.1 - 1e-9 && g <= 1 + 1e-9);
    const d = caravanPose('dunst', t);
    assert.ok(Math.abs(d.dx) <= 14 + 1e-9 && d.alpha >= 0.2 - 1e-9 && d.alpha <= 0.55 + 1e-9);
  }
});

test('B-387 Sandsturm: ruhig vor dem Start, Höhepunkt in der Mitte, kehrt jede Periode wieder, Werte 0..1', async () => {
  const { stormLevel } = await import('../src/painted-caravan.js');
  const S = { start: 10, length: 16, period: 50 };
  assert.equal(stormLevel(0), 0);
  assert.equal(stormLevel(S.start + S.length + 1), 0);
  assert.ok(Math.abs(stormLevel(S.start + S.length / 2) - 1) < 1e-9);
  assert.ok(Math.abs(stormLevel(S.start + S.length / 2 + S.period) - 1) < 1e-9);
  for (let t = 0; t < 120; t += 0.7) assert.ok(stormLevel(t) >= 0 && stormLevel(t) <= 1);
  const m = mockCtx();
  drawCaravanMotion(m.ctx, S.start + S.length / 2, false, false);
  assert.equal(m.depth, 0);
  assert.ok(m.counts.stroke > 0 && m.counts.fillRect > 0, 'Sturm zeichnet Schweife und Schleier');
});

test('B-387 Aufklaren: nach dem Sturm, Dunst dünn auf Höhepunkt, sonst unverändert', async () => {
  const { clearLevel, stormLevel } = await import('../src/painted-caravan.js');
  assert.equal(clearLevel(0), 0);
  assert.ok(Math.abs(clearLevel(36 + 6) - 1) < 1e-9);
  assert.equal(clearLevel(36 + 12 + 1), 0);
  assert.ok(Math.abs(clearLevel(42 + 50) - 1) < 1e-9);
  for (let t = 0; t < 200; t += 0.5) assert.ok(stormLevel(t) === 0 || clearLevel(t) === 0, `Sturm und Aufklaren nie zugleich (${t})`);
});

test('B-387 Zeichnen auf Mock-Canvas ohne Fehler (normal, reduced, Handy), save und restore im Gleichgewicht', () => {
  for (const [reduced, compact] of [[false, false], [true, false], [false, true]]) {
    const m = mockCtx();
    drawCaravanMotion(m.ctx, 2.5, reduced, compact);
    assert.equal(m.depth, 0);
    assert.ok(m.counts.fill > 0 || m.counts.stroke > 0);
  }
  const full = mockCtx(), none = mockCtx();
  drawCaravanMotion(full.ctx, 2.5, false, false);
  drawCaravanMotion(none.ctx, 2.5, false, true);
  assert.ok((full.counts.arc || 0) > (none.counts.arc || 0), 'Sandtreiben nur auf dem Desktop');
  assert.ok((full.counts.createRadialGradient || 0) >= 10 && !none.counts.createRadialGradient, 'Sandnebel nur auf dem Desktop');
});

test('B-387 Fahnen-Kachel passt zur gemalten Fahne, Fahne nicht auf einem Hindernis', async () => {
  await withMap(() => {
    const s = createGame({ mapId: 'caravan' });
    const sc = buildPaintedScene(s);
    assert.deepEqual(flagTilesOf(sc), MAPS.caravan.flagTiles);
    for (const [c, r] of flagTilesOf(sc)) assert.ok(!s.obstacles.has(`${c},${r}`) && !s.blocked.has(`${c},${r}`), `${c},${r}`);
    assert.equal(MAPS.caravan.theme.painted.scene, 'caravan');
  });
});
