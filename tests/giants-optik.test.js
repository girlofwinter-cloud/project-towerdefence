// Straße der Riesen (Akt III, Karte 2): gemalte Karte. Nur Optik und die neuen Hindernis-Kacheln.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MAPS, DRAFT_MAPS, COLS, ROWS, CARAVAN_MOTION, GIANTS_MOTION, ENEMY_TYPES, FIGURE_STYLE, TILE } from '../src/config.js';
import { enemyFigure, drawScaleOf } from '../src/figures.js';
import { drawEnemy, drawEnemyIcon } from '../src/render-enemies.js';
import { createGame, canBuild } from '../src/game.js';
import { parseFigure } from '../src/svg-figure.js';
import { GIANTS_SCENE, GIANTS_FIGURES, GIANTS_POSITIONS } from '../src/scenes/giants-scene.js';
import { giantsPose, drawGiantsMotion, sandDensity } from '../src/painted-giants.js';
import { sceneElements, sceneFor } from '../src/painted-pirates.js';
import { buildPaintedScene } from '../src/render-painted.js';
import { mockCtx } from './helpers.js';

const design = JSON.parse(fs.readFileSync(new URL('../docs/design/export/strasse-der-riesen/v1/giants-v1.json', import.meta.url)));
const withDraft = (fn) => {
  MAPS.giants = DRAFT_MAPS.giants;
  try { fn(createGame({ mapId: 'giants' })); } finally { delete MAPS.giants; }
};

test('Riesen: Szene liest ohne NaN, mindestens 2000 Elemente, als Szene angemeldet, keine Wellenfahne', () => {
  const els = parseFigure(GIANTS_SCENE).all;
  assert.ok(els.length >= 2000, `${els.length} Elemente`);
  assert.ok(els.every((e) => e.box.every(Number.isFinite)));
  assert.equal(sceneFor('giants', 'normal'), 'giants');
  assert.equal(sceneElements('giants').length, els.length);
  withDraft((s) => assert.deepEqual(buildPaintedScene(s).flags, []));
});

test('Riesen: Hindernisse wie Entwurf (bestehende und neue Kacheln), 166 Bauplätze', () => {
  const want = [...design.bestehend, ...design.neu.flatMap((n) => n.kacheln)].map(String).sort();
  assert.deepEqual(DRAFT_MAPS.giants.obstacles.map(String).sort(), want);
  withDraft((s) => {
    let free = 0;
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) free++;
    assert.equal(free, 166);
  });
});

test('Riesen: Figuren bekannt und im Rahmen, reduced motion ohne Rauch und Funken, Glut konstant', () => {
  assert.equal(Object.keys(GIANTS_FIGURES).length, 7);
  for (const [name, x, y, klass] of GIANTS_POSITIONS) {
    assert.ok(GIANTS_FIGURES[name] && parseFigure(GIANTS_FIGURES[name]).all.length > 0, name);
    assert.ok(x >= -340 && x <= 1240 && y >= -10 && y <= 670, `${name} ${x},${y}`);
    assert.ok(giantsPose(klass, 0.1), klass);
  }
  assert.equal(giantsPose('rauch', 1, true), null);
  assert.equal(giantsPose('funke', 0.1, true), null);
  assert.equal(giantsPose('glut', 1, true).alpha, 1);
  assert.equal(giantsPose('wiegen', 1, true).rot, 0);
});

test('Riesen: Sand nur am Desktop ohne reduced motion, rechts von x 750 kein Korn', () => {
  const arcs = (reduced, compact, t = 3) => {
    const m = mockCtx(), xs = [];
    const arc = m.ctx.arc.bind(m.ctx);
    m.ctx.arc = (x, ...rest) => { xs.push(x + 50); return arc(x, ...rest); }; // Rahmen-px
    drawGiantsMotion(m.ctx, t, reduced, compact);
    assert.equal(m.depth, 0);
    return xs;
  };
  assert.equal(sandDensity(150), 1);
  assert.equal(sandDensity(450), 0.5);
  assert.equal(sandDensity(750), 0);
  // Figuren enthalten selbst keine arc-Aufrufe (Pfade): ohne Goldstaub sind alle Kreise Sandkörner
  const dust = GIANTS_MOTION.dust;
  GIANTS_MOTION.dust = { ...dust, n: 0 };
  try {
    for (const t of [0, 7, 31]) {
      const base = arcs(false, true, t).length;
      assert.equal(arcs(true, false, t).length, arcs(true, true, t).length); // reduced: kein Sand
      const all = arcs(false, false, t);
      assert.ok(all.length > base + 15, 'Sand am Desktop');
      assert.equal(all.filter((x) => x >= 750).length, arcs(false, true, t).filter((x) => x >= 750).length, `t=${t}`);
    }
  } finally {
    GIANTS_MOTION.dust = dust;
  }
});

test('Riesen: Werte der Karawanenrast unverändert', () => {
  assert.deepEqual(CARAVAN_MOTION.sand.layers.map((L) => [L.n, L.speed, L.alpha]), [[220, 40, 0.5], [110, 75, 0.6], [40, 120, 0.5]]);
  assert.equal(CARAVAN_MOTION.sand.gust, 7);
});

test('Riesen: Talos wird 1,5-fach gezeichnet, andere Gegner, Radius und Symbole nicht', () => {
  const scales = (fn) => {
    const m = mockCtx(), out = [];
    const sc = m.ctx.scale.bind(m.ctx);
    m.ctx.scale = (x, y) => { out.push(Math.abs(x)); return sc(x, y); };
    fn(m.ctx);
    return out;
  };
  const u = TILE / FIGURE_STYLE.unit;
  const has = (list, k) => list.some((v) => Math.abs(v - k) < 1e-9);
  const enemy = (type) => ({ id: 1, type, x: 100, y: 100, dist: 0, hp: 10, maxHp: 10, slowUntil: 0, radius: ENEMY_TYPES[type].radius });
  assert.ok(has(scales((c) => drawEnemy(c, enemy('talos'), 1)), u * 1.5));
  assert.ok(!has(scales((c) => drawEnemy(c, enemy('grunt'), 1)), u * 1.5));
  assert.equal(drawScaleOf('talos', enemyFigure('talos', false, 1)), 1.5); // auch mit geplatzter Ferse
  assert.equal(drawScaleOf('golem', enemyFigure('golem', false)), 1);
  assert.equal(ENEMY_TYPES.talos.radius, 15);
  const f = enemyFigure('talos', false);
  assert.ok(has(scales((c) => drawEnemyIcon(c, 'talos', 60)), 60 / Math.max(f.w, f.h)), 'Symbol bleibt ins Quadrat eingepasst');
});
