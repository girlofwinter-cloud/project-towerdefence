// Wolkenhirten auf den Götterberg-Karten: Figuren, Aufstellung, Rückzug, Schreck beim Klopfen (ohne DOM)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, COLS, ROWS, TILE, FRAME_MARGIN } from '../src/config.js';
import '../src/maps/index.js';
import { pathTiles } from '../src/path.js';
import { pose, hides, createActors, FADE, SCHRECK_S } from '../src/actors.js';
import { volkFigures } from '../src/wolkenhirten.js';
import { VOLK_LEBEN } from '../src/scenes/wolkenhirten.js';

const ALL = { ...DRAFT_MAPS, ...MAPS };

test('Alle Akteure haben Figuren und gültige Lagen; Bodenfiguren stehen nie auf Weg oder freiem Bauplatz', () => {
  const figures = volkFigures();
  for (const [id, list] of Object.entries(VOLK_LEBEN)) {
    const def = ALL[id];
    const road = new Set([def.waypoints, ...(def.extraPaths ?? [])].flatMap((w) => [...pathTiles(w)]));
    const blocked = new Set(def.obstacles.map(String));
    for (const a of list) {
      for (const fig of [a.fig, a.schreck].filter(Boolean)) assert.ok(figures[fig]?.els.length, `${id} ${fig}`);
      for (let t = 0; t < 90; t++) {
        const q = pose(a, t);
        assert.ok([q.x, q.y, q.sx, q.sy, q.s, q.rot, q.al].every(Number.isFinite), `${a.fig} ${t}`);
        if (a.luft || /^(rauch|flamme|fahne|laterne|schal)/.test(a.fig) || q.al < 0.05) continue;
        const c = Math.floor((q.x - FRAME_MARGIN) / TILE), r = Math.floor((q.y - 1.6 - FRAME_MARGIN) / TILE);
        if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
        assert.ok(!road.has(`${c},${r}`) && blocked.has(`${c},${r}`), `${id} ${a.fig} auf ${c},${r}`);
      }
    }
  }
});

test('Während der Welle gehen nur Bewohner mit hide; die Orogas-Wache bleibt und erschrickt beim Klopfen', () => {
  for (const list of Object.values(VOLK_LEBEN)) {
    assert.ok(list.some(hides));
    for (const a of list) assert.equal(hides(a), a.hide, a.fig);
  }
  const guard = VOLK_LEBEN.orogas.find((a) => a.fig === 'wache-gold');
  assert.ok(!hides(guard));
  assert.equal(pose(guard, 1).fig, undefined);
  assert.equal(pose(guard, 1, 0.2).fig, 'schreck-gold');
  assert.ok(pose(guard, 1, 0.2).y < guard.y);
  assert.equal(pose(guard, 1, 0.2, true).y, guard.y);
  assert.equal(pose(guard, 1, SCHRECK_S).fig, undefined);
  const mark = VOLK_LEBEN.orogas.find((a) => a.art === 'klopf');
  assert.equal(pose(mark, 0).al, 0);
  assert.ok(pose(mark, 0, 0.1).al > 0.9);
});

test('Rückkehr erst 1 s nach der Welle, dann weich', () => {
  const seen = [];
  const folk = createActors({ draw: (ctx, name, x, y, o) => seen.push(o.alpha) }, [{ fig: 'kind', x: 200, y: 200, hide: true }], { delay: 1, back: 1.2 });
  const alpha = (t, busy) => { folk.draw(null, t, { busy }, null); return seen.pop(); };
  alpha(0, true);
  assert.equal(alpha(FADE, true), 0);
  assert.equal(alpha(2, false), 0);
  assert.equal(alpha(2.9, false), 0);
  assert.ok(Math.abs(alpha(3.6, false) - 0.5) < 1e-9);
  assert.equal(alpha(4.3, false), 1);
});
