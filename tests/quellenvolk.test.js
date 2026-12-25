// Quellenvolk auf Drei Tore, Mondspiegel und Echo: Akteure stehen nicht auf Weg oder Bauplatz, Rückzug nur mit hide
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, COLS, ROWS, TILE, FRAME_MARGIN } from '../src/config.js';
import '../src/maps/index.js';
import { pathTiles } from '../src/path.js';
import { pose, createActors, marked, MARKED_FADE } from '../src/actors.js';
import { parseFigure } from '../src/svg-figure.js';
import * as drei from '../src/scenes/drei-tore-scene.js';
import * as mond from '../src/scenes/mondspiegel-scene.js';
import * as echo from '../src/scenes/echo-scene.js';

Object.assign(MAPS, DRAFT_MAPS);
const CASES = [
  ['drei-tore', drei.DREI_TORE_POSITIONS, drei.DREI_TORE_FIGURES],
  ['mondspiegel', mond.MONDSPIEGEL_POSITIONS, mond.MONDSPIEGEL_FIGURES],
  ['echo', echo.ECHO_POSITIONS, echo.ECHO_FIGURES],
];
const free = ['flattern', 'wehtfort', 'steigen']; // Falter, Blüten und Rauch ziehen übers Feld

for (const [id, positions, figures] of CASES) {
  test(`${id}: Akteure haben Figuren, endliche Lage, am Boden nie auf Weg oder Bauplatz`, () => {
    const def = MAPS[id], list = positions.leben;
    const road = new Set([def.waypoints, ...(def.extraPaths ?? [])].flatMap((w) => [...pathTiles(w)]));
    const blocked = new Set(def.obstacles.map(([c, r]) => `${c},${r}`));
    assert.ok(list.length >= 50);
    for (const name of new Set(list.map((a) => a.fig))) assert.ok(parseFigure(figures[name]).all.length > 0, name);
    for (const a of list) {
      for (let t = 0; t < 90; t += 0.5) {
        const q = pose(a, t);
        assert.ok(Object.values(q).every(Number.isFinite), `${a.fig} ${t}`);
        if (a.luft || free.includes(a.art) || q.al < 0.05) continue;
        const c = Math.floor((q.x - FRAME_MARGIN) / TILE), r = Math.floor((q.y - 1 - FRAME_MARGIN) / TILE);
        if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
        assert.ok(!road.has(`${c},${r}`) && blocked.has(`${c},${r}`), `${a.fig} auf ${c},${r}`);
      }
    }
  });
}

test('Markierte Listen: nur hide zieht sich zurück, über 1,2 s', () => {
  const seen = [];
  const set = { draw: (ctx, name, x, y, o) => seen.push([name, o.alpha]) };
  const folk = createActors(set, marked([{ fig: 'kind', x: 200, y: 200, hide: true }, { fig: 'ziege', x: 200, y: 201 }]), { fade: MARKED_FADE });
  const alpha = (t, busy) => { seen.length = 0; folk.draw(null, t, { busy }, null); return seen.map((s) => s[1]); };
  assert.deepEqual(alpha(0, false), [1, 1]);
  alpha(1, true);
  assert.ok(Math.abs(alpha(1 + MARKED_FADE / 2, true)[0] - 0.5) < 1e-9);
  assert.deepEqual(alpha(5, true), [0, 1]);
});
