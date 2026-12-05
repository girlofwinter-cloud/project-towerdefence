// B-199 Vulkan im Albtraum und B-194 Lichtinsel unter Türmen (nur Optik)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, buildTower } from '../src/game.js';
import { MAPS, TILE, COLS, ROWS, NM_WARM_LIGHT, PAINTED_STYLE } from '../src/config.js';
import { buildPaintedScene, buildPaintedSvg, toGame } from '../src/render-painted.js';
import { motionParticles, drawWarmLights } from '../src/render-nightmare.js';
import volcano, { crackEdges } from '../src/nm-maps/volcano.js';
import { pathTiles } from '../src/path.js';
import { mockCtx } from './helpers.js';

const nmGame = () => createGame({ mapId: 'volcano', mode: 'nightmare' });

test('B-199: Vulkan-Albtraum-SVG mit nm-char, Rand-Lava und Rissen, ohne Vignette, deterministisch', () => {
  const st = nmGame();
  const a = buildPaintedSvg(st, { look: 'nightmare' });
  assert.equal(a, buildPaintedSvg(nmGame(), { look: 'nightmare' }), 'deterministisch');
  for (const part of ['nm-char', 'nm-rand-lava', 'nm-cracks', 'class="charTree"']) assert.ok(a.includes(part), part);
  assert.ok(!a.includes('id="vignette'), 'keine Vignette');
  const normal = buildPaintedSvg(st);
  assert.ok(!normal.includes('nm-rand-lava') && !normal.includes('id="vignette'), 'Normalmodus ohne Lava und (seit 30.11.) ohne Vignette');
});

test('B-199: Risse nur auf Kanten zwischen zwei freien Bauplätzen, Hindernisse als verkohlter Baum', () => {
  const m = MAPS.volcano;
  const used = new Set([...pathTiles(m.waypoints), ...[...m.lavaRiver, ...m.lava, ...m.obstacles, ...m.flagTiles].map(([c, r]) => `${c},${r}`)]);
  const edges = crackEdges('volcano');
  assert.ok(edges.length > 10, 'genug Risse');
  for (const e of edges) {
    const [c2, r2] = e.vertical ? [e.c + 1, e.r] : [e.c, e.r + 1];
    assert.ok(c2 < COLS && r2 < ROWS && !used.has(`${e.c},${e.r}`) && !used.has(`${c2},${r2}`), `Kante ${e.c},${e.r}`);
  }
  const sc = buildPaintedScene(nmGame(), 'nightmare');
  assert.equal(sc.trees.filter((t) => t.kind === 'charTreeCold').length, m.obstacles.length);
});

test('B-199: keine Rand-Deko auf Rand-Lava, keine Deko-Box mehr als maxOverhang über einer bebaubaren Kachel', () => {
  const sc = buildPaintedScene(nmGame(), 'nightmare');
  const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  const obst = new Set(MAPS.volcano.obstacles.map(([c, r]) => `${c},${r}`));
  const over = PAINTED_STYLE.maxOverhang * TILE;
  for (const t of sc.trees) {
    if (t.kind === 'charTreeCold') continue;
    assert.ok(!volcano.reserve.some((r) => hit(r, t.box)), `${t.kind} auf Rand-Lava`);
    const [x0, y0, x1, y1] = toGame(t.box);
    const inner = [over, over, COLS * TILE - over, ROWS * TILE - over];
    if (hit([x0, y0, x1, y1], inner)) {
      const c = Math.floor((x0 + x1) / 2 / TILE), r = Math.floor(y1 / TILE);
      assert.ok(obst.has(`${c},${r}`), `${t.kind} ragt ins Feld`);
    }
  }
});

test('B-199: Bewegung Vulkan im Rahmen, Glanz auf dem Lavafluss', () => {
  const d = motionParticles('volcano'), h = motionParticles('volcano', true);
  // B-194 Nachtrag: Puls (Tümpel, Risse) und Rauch dazu; Schlot-Rauch nur mit Szenen-Marken.
  // Kein Puls mehr an den Rand-Seen (lagen außerhalb des Felds, hart abgeschnitten): 51 -> 49
  assert.equal(d.length, 49);
  assert.equal(h.length, 23);
  assert.ok(d.length <= 60 && h.length <= 28);
  assert.equal(d.filter((p) => p.kind === 'glint').length, 2);
});

test('B-194: Lichtinsel unter jedem Turm, nur im Albtraum', async () => {
  const st = nmGame();
  st.gold = 9999;
  buildTower(st, 'arrow', 0, 0);
  buildTower(st, 'arrow', 5, 5);
  assert.equal(st.towers.length, 2);
  const m = mockCtx();
  drawWarmLights(m.ctx, st.towers);
  assert.equal(m.counts.ellipse, 2, 'ohne Canvas: ein Fleck je Turm');
  assert.equal(m.props.fillStyle, NM_WARM_LIGHT.color);
  const { render } = await import('../src/render.js');
  const count = (game, ui) => { const k = mockCtx(); render(k.ctx, game, ui); return k.counts.ellipse || 0; };
  const normal = createGame({ mapId: 'volcano' });
  normal.gold = 9999;
  buildTower(normal, 'arrow', 0, 0);
  const without = count(normal, {});
  const withNight = count(normal, { night: true, reducedMotion: true });
  assert.ok(withNight >= without + 1, 'Nacht-Look zeichnet die Lichtinsel');
});

// B-203: Bodenrisse halbiert und gedämpft, Rand-Lava unverändert
const CRACKS_BEFORE_B203 = 68; // Rissstriche vor B-203 (Chance 0,2)
test('B-203: höchstens halb so viele Bodenrisse wie vorher, Glühen gedämpft, Rand-Lava unverändert', () => {
  assert.ok(crackEdges('volcano').length <= CRACKS_BEFORE_B203 / 2, `${crackEdges('volcano').length} Risse`);
  const a = buildPaintedSvg(nmGame(), { look: 'nightmare' });
  const cracks = a.match(/<g id="nm-cracks".*?<\/g>/)[0];
  assert.ok(!cracks.includes('opacity=".55"'), 'Riss-Glühen gedämpft');
  const lava = a.match(/<g id="nm-rand-lava">.*?<\/g>/)[0];
  // Stand vor B-203: 38 Pfade, 5 Ellipsen, 7 Glühflächen .38
  assert.equal((lava.match(/<path/g) || []).length, 38);
  assert.equal((lava.match(/<ellipse/g) || []).length, 5);
  assert.equal((lava.match(/opacity="\.38"/g) || []).length, 7);
});

// ---------- B-287a: Bergwerk-Albtraum, Nachtpalette ----------
test('B-287a: Bergwerk im Albtraum wählbar, Palette mine vollständig inkl. dwarf, Weg-Kontrast ≥ 1,5:1, ohne Vignette', async () => {
  const { paletteFor } = await import('../src/render-painted.js');
  const { contrastRatio } = await import('../src/hud.js');
  assert.ok(!MAPS.mine.noNightmare, 'Bergwerk hat Albtraum');
  const normal = paletteFor('mine').mine;
  const nm = paletteFor('mine', 'nightmare').mine;
  assert.deepEqual(Object.keys(nm).sort(), Object.keys(normal).sort(), '(a) alle Schlüssel der Normal-Palette');
  assert.deepEqual(Object.keys(nm.dwarf).sort(), Object.keys(normal.dwarf).sort(), '(a) dwarf vollständig');
  assert.notEqual(nm.base, normal.base, 'eigene Nachtfarben');
  // Kontrast Weg (Gleisbett path[3], Mitte path[4]) zu nm-mine-2 (ground[1])
  const pal = paletteFor('mine', 'nightmare');
  assert.deepEqual(pal.path.slice(3), ['#665a74', '#665a74'], 'Gleisbett und Mitte nm-mine-carved-b (Gegner-Kontur, Mensch 05.12.)');
  for (const k of [3, 4]) assert.ok(contrastRatio(pal.path[k], pal.ground[1]) >= 1.5, `path[${k}] ${contrastRatio(pal.path[k], pal.ground[1]).toFixed(2)}`);
  const svg = buildPaintedSvg(createGame({ mapId: 'mine', mode: 'nightmare' }), { look: 'nightmare' });
  assert.ok(!svg.includes('id="vignette'), 'keine Vignette');
  assert.ok(svg.includes(nm.base), 'Nachtboden gezeichnet');
});

// ---------- B-287b: Bergwerk-Albtraum, Licht und Grusel im Rand (Bauvorlage Tests b, f, g) ----------
test('B-287b (b): kein Glow und keine Deko-Mitte auf einer bebaubaren Kachel (nur Rand, Weg oder Berg)', async () => {
  const { canBuild } = await import('../src/game.js');
  const { NIGHT_DECO, nightRim } = await import('../src/nm-maps/mine.js');
  const { nightmareOf } = await import('../src/nm-maps/index.js');
  const s = createGame({ mapId: 'mine', mode: 'nightmare' });
  const M = 50;
  const free = (x, y) => canBuild(s, Math.floor(x / TILE), Math.floor(y / TILE)).ok; // Spiel-px
  const motion = nightmareOf('mine').motion.filter((m) => m.at).flatMap((m) => m.at.flatMap((p) => (Array.isArray(p[0]) ? p : [p])));
  assert.ok(motion.length >= 25, `Glow-Mitten ${motion.length}`);
  for (const [x, y] of motion) assert.ok(!free(x, y), `Glow ${x},${y} auf bebaubarer Kachel`);
  const deco = [...NIGHT_DECO, ...nightRim({ l: 600, r: 600 }).map((o) => [o.x, o.y, o.kind])];
  for (const [x, y, kind] of deco) assert.ok(!free(x - M, y - M), `${kind} ${x},${y} auf bebaubarer Kachel`);
});

test('B-287b (f)/(g): Außenrand-Zusätze nur außerhalb des Canvas, höchstens 3 Glows je Terrasse, deterministisch; ohne ext keine', async () => {
  const { nightRim, NIGHT_DECO } = await import('../src/nm-maps/mine.js');
  const { TERRACES } = await import('../src/painted-mine.js');
  const ext = { l: 600, r: 600 };
  const rim = nightRim(ext).filter((o) => o.show);
  assert.ok(rim.length > 0, 'Zusätze bei breitem Fenster');
  for (const o of rim) assert.ok(o.x < -TERRACES.first || o.x > 900 + TERRACES.first, `${o.kind} bei x ${o.x} im Canvas`);
  const glows = {};
  for (const o of nightRim({ l: 2000, r: 2000 })) if (o.glow) glows[o.side + o.k] = (glows[o.side + o.k] || 0) + 1;
  for (const [t, n] of Object.entries(glows)) assert.ok(n <= 3, `Terrasse ${t}: ${n} Glows`);
  // feste Teile am inneren Außenrand (Zone a 0–78)
  for (const [x, y, kind] of NIGHT_DECO.filter(([x]) => x < 0 || x > 900)) assert.ok(x >= -78 && x <= 978, `${kind} ${x},${y} in Zone a 0–78`);
  const st = createGame({ mapId: 'mine', mode: 'nightmare' });
  const wide = buildPaintedSvg(st, { look: 'nightmare', ext: { l: 600, t: 0, r: 600, b: 0 } });
  assert.equal(wide, buildPaintedSvg(st, { look: 'nightmare', ext: { l: 600, t: 0, r: 600, b: 0 } }), 'deterministisch');
  assert.ok(/class="m-rim-night"><g|class="m-rim-night">[^<]*<(path|g)/.test(wide), 'Zusätze im Bild');
  // (g) ohne ext keine Außenrand-Zusätze
  assert.ok(nightRim({}).every((o) => !o.show));
  assert.ok(buildPaintedSvg(st, { look: 'nightmare' }).includes('<g class="m-rim-night"></g>'), 'ohne ext leer');
  assert.ok(!buildPaintedSvg(createGame({ mapId: 'mine' })).includes('m-night'), 'Normal-Look unverändert');
});

test('B-287b (f) Nachtrag: Außenrand-Zusätze nie angeschnitten (Seitenzone >= a + fit), Eckbereich frei', async () => {
  const { nightRim } = await import('../src/nm-maps/mine.js');
  const { NM_MOTION } = await import('../src/config.js');
  const R = NM_MOTION.rim;
  for (const ext of [{ l: 332, r: 332 }, { l: 600, r: 600 }, { l: 150, r: 150, t: 40, b: 40 }, { l: 30, r: 30 }]) {
    for (const o of nightRim(ext).filter((x) => x.show)) {
      const reach = o.side === 'l' ? ext.l : ext.r, a = o.side === 'l' ? -o.x : o.x - 900;
      assert.ok(a + R.fit <= reach, `${o.kind} a ${a} ragt über die Seitenzone ${reach}`);
      if (o.kind === 'lamp') continue;
      const nearCorner = reach - a < R.corner && (o.y + (ext.t || 0) < R.corner || 660 + (ext.b || 0) - o.y < R.corner);
      assert.ok(!nearCorner, `${o.kind} ${o.x},${o.y} im Eckbereich`);
    }
  }
  // feste Teile im Außenrand nur bei genug breiter Seitenzone: bei 30 px kein Schädel und keine Lore links
  const st = createGame({ mapId: 'mine', mode: 'nightmare' });
  const narrow = buildPaintedSvg(st, { look: 'nightmare', ext: { l: 30, t: 0, r: 30, b: 0 } });
  const wide = buildPaintedSvg(st, { look: 'nightmare', ext: { l: 600, t: 0, r: 600, b: 0 } });
  const count = (svg, cls) => (svg.match(new RegExp(`class="${cls}"`, 'g')) || []).length;
  assert.ok(count(narrow, 'm-skull') < count(wide, 'm-skull') && count(narrow, 'm-cart-tipped') < count(wide, 'm-cart-tipped'));
});

test('B-287c: Geister-Palette, Geister-Zwerge mit Deckkraft und Hof, Stollen-Augen (c), Handy × 1,5 (d), reduced motion (e)', async () => {
  const { C_GHOST, GATE_EYES, GHOST_RIM } = await import('../src/nm-maps/mine.js');
  const { motionParticles, drawNightmareMotion } = await import('../src/render-nightmare.js');
  const { NM_MOTION } = await import('../src/config.js');
  // Palette: Kontur ghost-line, helle Teile ghost, dunkle ghost-shade, nur diese drei Farben
  assert.equal(C_GHOST.ink, '#5f93b0');
  assert.deepEqual([C_GHOST.dwarf.skin, C_GHOST.dwarf.helm, C_GHOST.gold, ...C_GHOST.dwarf.beard], Array(8).fill('#eefaff'));
  assert.deepEqual([C_GHOST.dwarf.boot, C_GHOST.dwarf.belt, ...C_GHOST.dwarf.smock, ...C_GHOST.wood, C_GHOST.rail], Array(11).fill('#b8def0'));
  const d = motionParticles('mine', false), h = motionParticles('mine', true);
  const ghosts = d.filter((p) => p.ghost);
  assert.equal(ghosts.filter((p) => !p.need).length, 5, 'vier Zwerge und die Lore in der Siedlung');
  assert.equal(ghosts.filter((p) => p.need).length, GHOST_RIM.length, 'vier Geister im Außenrand');
  assert.ok(ghosts.every((p) => p.ghost.alpha === (p.kind === 'slide' ? NM_MOTION.ghost.cartAlpha : NM_MOTION.ghost.alpha)));
  assert.ok(ghosts.every((p) => p.fig.some((f) => f.halo)), 'jeder Geist mit Hof');
  assert.ok(ghosts.filter((p) => p.need).every((p) => p.need.fit === 40), 'Außenrand-Geister ab Seitenzone a + 40');
  // (c) Stollen-Augen in der Mund-Öffnung ihres Tors: Ausgänge ±10 px um die Tor-Mitte, Eingang (Profil, Mund nach
  // Westen) ±15 px; unterhalb y + 7
  const gates = [[430, 350, 15], [710, 350, 10], [230, 470, 10]];
  const eyes = d.filter((p) => p.kind === 'blink' && !p.need);
  assert.equal(eyes.length, 3);
  GATE_EYES.forEach(([x, y], i) => {
    const [gx, gy, tol] = gates[i], e = eyes.find((p) => p.x === x - 50 && p.y === y - 50);
    assert.ok(e, `Augen am Tor ${i}`);
    assert.ok(Math.abs(x - gx) <= tol && y > gy + 7, `Tor ${i}: Augen ${x},${y}`);
  });
  // (d) Handy: Radius und Glow × 1,5, Lage gleich
  const he = h.filter((p) => p.kind === 'blink');
  assert.equal(he.length, 3);
  he.forEach((p, i) => {
    assert.ok(Math.abs(p.rx - 1.5 * eyes[i].rx) < 1e-9 && Math.abs(p.glow - 1.5 * eyes[i].glow) < 1e-9 && p.x === eyes[i].x && p.y === eyes[i].y);
  });
  assert.ok(h.length <= NM_MOTION.maxCompact && d.length <= NM_MOTION.maxDesktop);
  // (e) reduced motion: Augen offen (volle Höhe), Zeichnung zu jeder Zeit gleich
  const s = createGame({ mapId: 'mine', mode: 'nightmare' });
  const rec = (t, reduced) => {
    const calls = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return { addColorStop() {} }; }, set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; } });
    drawNightmareMotion(ctx, s, t, reduced, false, [], {}, 'nightmare', { l: 600, r: 600 });
    return calls;
  };
  const per = GATE_EYES[0][2], shutT = per * 0.9; // in der Schließzeit (Phase beliebig): reduced bleibt offen
  for (const t of [0, shutT, 3]) {
    const ell = rec(t, true).filter((c) => c[0] === 'ellipse' && Math.abs(c[4] - 1.3) < 1e-9);
    assert.ok(ell.length >= 6, `reduced t ${t}: alle Augen offen (${ell.length})`);
  }
  assert.deepEqual(rec(0, true), rec(7.3, true), 'reduced motion steht');
  // Geister im Außenrand nur bei breiter Seitenzone
  const recExt = (ext) => { const n = []; const ctx = new Proxy({}, { get: (_, k) => (...a) => { if (k === 'translate') n.push(a); return { addColorStop() {} }; }, set: () => true }); drawNightmareMotion(ctx, s, 0, true, false, [], {}, 'nightmare', ext); return n.length; };
  assert.ok(recExt({ l: 600, r: 600 }) > recExt({ l: 0, r: 0 }), 'Außenrand-Geister erscheinen nur mit Seitenzone');
});

// ---------- B-287 (Tester): Randfälle Handy, schmale/breite Fenster, Normal-Look ----------
// Zeichenaufrufe mit Lage (Spiel-px) einer Bewegungs-Zeichnung
function motionCalls(s, { t = 0, reduced = false, compact = false, look = 'nightmare', ext = null } = {}) {
  return import('../src/render-nightmare.js').then(({ drawNightmareMotion }) => {
    const calls = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return { addColorStop() {} }; }, set: () => true });
    drawNightmareMotion(ctx, s, t, reduced, compact, [], {}, look, ext);
    return calls;
  });
}
const POS = new Set(['translate', 'arc', 'ellipse', 'drawImage', 'moveTo', 'lineTo']);
const pointOf = (c) => (c[0] === 'drawImage' ? [c[2], c[3]] : [c[1], c[2]]);

test('B-287 (Tester): Handy 844x390 ohne Terrassen-Glows, Außenrand-Geister und Terrassen-Augen; nur die drei Tor-Augen blinzeln', () => {
  const h = motionParticles('mine', true);
  assert.deepEqual(h.filter((p) => p.kind === 'blink').map((p) => p.need ?? null), [null, null, null], 'nur Tor-Augen');
  assert.ok(!h.some((p) => p.ghost && p.need), 'keine Außenrand-Geister');
  // Terrassen-Glows (Laternen, Kristalle) haben auf dem Handy Anzahl 0; übrig sind nur feste Kristalle der Zone a
  assert.ok(h.filter((p) => p.need).every((p) => p.kind === 'pulse' && p.need.a <= 78), 'höchstens feste Teile der Zone a 0–78');
});

test('B-287 (Tester): ohne Seitenzone (ext 0/null) zeichnet die Albtraum-Bewegung nichts außerhalb des Canvas', async () => {
  const s = createGame({ mapId: 'mine', mode: 'nightmare' });
  const M = 50; // FRAME_MARGIN
  for (const ext of [null, { l: 0, t: 0, r: 0, b: 0 }]) for (const compact of [false, true]) for (const t of [0, 2.7]) {
    const calls = (await motionCalls(s, { t, compact, ext })).filter((c) => POS.has(c[0]));
    for (const c of calls) {
      const [x, y] = pointOf(c);
      // Glow-Sprites starten bis 40 px vor ihrer Mitte; Mitten außerhalb des Rahmens wären Außenrand-Zusätze
      assert.ok(x >= -M - 40 && x <= COLS * TILE + M + 40 && y >= -M - 40 && y <= ROWS * TILE + M + 40, `${c[0]} bei ${x},${y} (ext ${JSON.stringify(ext)}, compact ${compact})`);
    }
  }
});

test('B-287 (Tester): sehr breites Fenster: Außenrand deterministisch, nie angeschnitten, und nicht mehr Glows als 3 je Terrasse', async () => {
  const { nightRim } = await import('../src/nm-maps/mine.js');
  const { NM_MOTION } = await import('../src/config.js');
  const ext = { l: 5000, t: 300, r: 5000, b: 300 };
  const a = nightRim(ext), b = nightRim(ext);
  assert.deepEqual(a, b);
  const per = {};
  for (const o of a.filter((x) => x.show)) {
    const dist = o.side === 'l' ? -o.x : o.x - 900;
    assert.ok(dist + NM_MOTION.rim.fit <= ext[o.side], `${o.kind} angeschnitten`);
    if (o.glow) per[o.side + o.k] = (per[o.side + o.k] || 0) + 1;
  }
  for (const [k, n] of Object.entries(per)) assert.ok(n <= 3, `Terrasse ${k}: ${n} Glows`);
  const s = createGame({ mapId: 'mine', mode: 'nightmare' });
  const svg = buildPaintedSvg(s, { look: 'nightmare', ext });
  assert.ok(!/NaN|undefined/.test(svg), 'SVG ohne NaN/undefined');
  assert.equal(svg, buildPaintedSvg(s, { look: 'nightmare', ext }), 'deterministisch');
});

test('B-287 (Tester): Normal-Bergwerk unverändert: keine Geister, Augen, Spinnweben, Knochen oder Außenrand-Zusätze', async () => {
  const day = motionParticles('mine', false, [], {}, 'normal');
  const dayH = motionParticles('mine', true, [], {}, 'normal');
  for (const list of [day, dayH]) {
    assert.ok(!list.some((p) => p.ghost), 'keine Geister');
    assert.ok(!list.some((p) => p.kind === 'blink'), 'keine Stollen-Augen');
    assert.ok(!list.some((p) => p.need), 'keine Außenrand-Bewegung');
  }
  const s = createGame({ mapId: 'mine' });
  for (const ext of [undefined, { l: 600, t: 0, r: 600, b: 0 }]) {
    const svg = buildPaintedSvg(s, ext ? { ext } : {});
    for (const cls of ['m-night', 'm-web', 'm-bone', 'm-skull', 'm-cart-tipped', 'm-lamp-off', 'm-rim-night', 'm-vein-glow'])
      assert.ok(!svg.includes(`class="${cls}"`), `Normal-Look ohne ${cls}`);
  }
  // Normal-Bewegung zeichnet mit breiter Seitenzone dasselbe wie ohne (ext wirkt nur im Albtraum)
  const a = await motionCalls(s, { look: 'normal', ext: { l: 600, r: 600 }, reduced: true });
  const b = await motionCalls(s, { look: 'normal', ext: null, reduced: true });
  assert.deepEqual(a, b);
});

test('B-287 (Tester): reduced motion auf dem Handy: Albtraum-Bewegung steht (gleiche Zeichnung zu jeder Zeit)', async () => {
  const s = createGame({ mapId: 'mine', mode: 'nightmare' });
  const at = (t) => motionCalls(s, { t, reduced: true, compact: true, ext: { l: 120, r: 120 } });
  assert.deepEqual(await at(0), await at(4.1));
  assert.deepEqual(await at(0), await at(13.37));
});
