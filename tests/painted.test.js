// Unit-Tests für den gemalten Hintergrund (Stil 1, src/render-painted.js) und den Rand um das Feld
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, canBuild } from '../src/game.js';
import { TILE, COLS, ROWS, WIDTH, HEIGHT, MAPS, FRAME_MARGIN, VIEW_WIDTH, VIEW_HEIGHT, PAINTED_STYLE, PAINTED_PALETTE } from '../src/config.js';
import { buildPaintedScene, buildPaintedSvg, paintedWaterAt, toGame, paletteFor, flagTilesOf } from '../src/render-painted.js';
import { mockCtx } from './helpers.js';

// Wiese neu: MAPS.meadow malt seit der Szene (theme.painted.scene, noCastle) keinen Burg-/Fahnen-Pfad mehr in render-painted.js. Dieser
// Pfad (Fluss, See, Brücke, Burg, Klippen) bleibt für Karten ohne Szene und wird hier an der alten Wiese ohne Szene weitergeprüft.
const MAP_IDS = Object.keys(MAPS); // ohne die Hilfskarte unten
const PLAIN_MEADOW = '__meadowPlain';
MAPS[PLAIN_MEADOW] = { ...MAPS.meadow, obstacleGroups: undefined, obstacles: [[8, 1], [12, 12]], obstacleReason: undefined, theme: { painted: true } };
const meadow = () => createGame({ mapId: PLAIN_MEADOW });
const OVER = PAINTED_STYLE.maxOverhang * TILE;
// Eindringtiefe eines Rahmens (Spiel-px) in eine Kachel: kleinere der beiden Überlappungen, 0 ohne Überlappung
function depth([x0, y0, x1, y1], c, r) {
  const ox = Math.min(x1, (c + 1) * TILE) - Math.max(x0, c * TILE);
  const oy = Math.min(y1, (r + 1) * TILE) - Math.max(y0, r * TILE);
  return ox > 0 && oy > 0 ? Math.min(ox, oy) : 0;
}
const inField = (x, y) => x >= 0 && y >= 0 && x < WIDTH && y < HEIGHT;
// B-246: äußerste Wegschicht (Moorweg des Nachtfriedhofs: Schatten 69, sonst Grasfuge 86)
// B-282: Gleisweg des Bergwerks: Schatten 45 Rahmen-px = 64,1 Entwurfs-px
const outerPathWidth = (id) => ({ mud: 69, rail: 64.1 })[paletteFor(id).pathKind] ?? 86;
const buildableOf = (s) => {
  const out = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (canBuild(s, c, r).ok) out.push([c, r]);
  return out;
};

test('Stil 1: SVG deterministisch, Canvas-Größe mit Rand, enthält Boden-Filter, Weg-Schichten, Wasser, Brücke, Burg, Fahne', () => {
  const a = buildPaintedSvg(meadow());
  assert.equal(a, buildPaintedSvg(meadow()), 'deterministisch');
  assert.equal(VIEW_WIDTH, WIDTH + 2 * FRAME_MARGIN);
  assert.equal(VIEW_HEIGHT, HEIGHT + 2 * FRAME_MARGIN);
  assert.match(a, new RegExp(`^<svg [^>]*width="${VIEW_WIDTH}" height="${VIEW_HEIGHT}"`));
  for (const id of ['p-mot', 'p-lit', 'p-grain', 'p-wob', 'p-gr']) assert.ok(a.includes(`id="${id}"`), `Filter/Verlauf ${id}`);
  assert.ok(a.includes('filter="url(#p-mot)"') && a.includes('filter="url(#p-lit)"'), 'Boden gemalt');
  const path = a.match(/<g class="path">(.*?)<\/g><path/)[1];
  for (const w of [86, 72, 64, 54, 30]) assert.ok(path.includes(`stroke-width="${w}"`), `Weg-Schicht ${w}`);
  for (const part of ['id="river"', 'id="lake"', 'class="bridge"', 'class="castle"', 'class="flag"', 'class="cliff"', 'class="flower"']) assert.ok(a.includes(part), part);
  assert.ok(!/<text/.test(a), 'Fahne ohne Zahl (kommt als HUD)');
  // Feld um den Rand verschoben und mit TILE / 57 skaliert
  assert.ok(a.includes(`translate(${FRAME_MARGIN} ${FRAME_MARGIN}) scale(${Math.round((TILE / PAINTED_STYLE.unit) * 1e5) / 1e5}`));
});

test('Stil 1 (alle Karten): kein Baum, Fels oder Klippenstück auf einer bebaubaren Kachel (Krone höchstens maxOverhang)', () => {
  for (const id of MAP_IDS) checkNothingOnBuildable(id);
});

function checkNothingOnBuildable(id) {
  const s = createGame({ mapId: id });
  const sc = buildPaintedScene(s);
  const buildable = buildableOf(s);
  for (const t of [...sc.trees, ...sc.rocks]) {
    const box = toGame(t.box);
    const [fx, fy] = [t.x * (TILE / PAINTED_STYLE.unit), t.y * (TILE / PAINTED_STYLE.unit)];
    // Fußpunkt: im Rand oder auf einer Hindernis-Kachel (Fuß sitzt am unteren Kachelrand, darum knapp darüber prüfen)
    if (inField(fx, fy - 1)) assert.ok(s.obstacles.has(`${Math.floor(fx / TILE)},${Math.floor((fy - 1) / TILE)}`), `${id}: ${t.kind} steht im Feld bei ${fx},${fy}`);
    for (const [c, r] of buildable) assert.ok(depth(box, c, r) <= OVER + 1e-9, `${id}: ${t.kind} ragt ${depth(box, c, r).toFixed(1)} px in ${c},${r}`);
  }
  for (const cl of sc.cliffs) for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) assert.equal(depth(toGame(cl.box), c, r), 0, `${id}: Klippe in ${c},${r}`);
  // Hindernisse bekommen genau ihre Figur; B-282: die Bergkacheln trägt der gemalte Berg (keine Figur je Kachel)
  const figs = paletteFor(id).mountain ? 0 : s.obstacles.size;
  assert.equal(sc.rocks.length + sc.trees.filter((t) => inField(t.x * TILE / PAINTED_STYLE.unit, t.y * TILE / PAINTED_STYLE.unit - 1)).length, figs, id);
}

// Entscheidung 2026-11-27: Fahne 1,25x größer, darf ins Feld ragen, aber nur über die gesperrten Fahnen-Kacheln
// Liefert die erste Feldkachel unter Tuch oder Mast, die keine Fahnen-Kachel ist (null = alles gut)
const flagOk = (s, el) => {
  const bad = flagTilesOf({ flags: [el] }).find(([c, r]) => !s.flagTiles.has(`${c},${r}`));
  return bad ? bad.join(',') : null;
};
test('Stil 1 (alle Karten): Burgen an Ausgängen, Fahnen an Eingängen (beides freiwillig); Burg und Klippen ganz im Rand, Fahne ragt höchstens über die Fahnen-Kacheln ins Feld', () => {
  for (const id of MAP_IDS) {
    const s = createGame({ mapId: id });
    const sc = buildPaintedScene(s);
    // B-211: Friedhof-Wege sind keine Eingänge; B-282: Wege mit gemeinsamem Eingang (Bergwerk) zählen als ein Eingang
    const sameStart = (p, q) => p.points[0].x === q.points[0].x && p.points[0].y === q.points[0].y;
    const paths = (s.paths || [s.path]).slice(0, s.entranceCount).filter((p, i, all) => all.findIndex((q) => sameStart(p, q)) === i);
    assert.ok(sc.flags.length <= paths.length, `${id}: höchstens eine Fahne je Eingang`);
    // Ausgänge (für die Lage der Burgen unten); keine Pflicht-Burg mehr, Karten dürfen ohne Burg sein (Mensch, 05.12.)
    const allPaths = (s.paths || [s.path]).slice(0, s.entranceCount);
    const exits = id === 'mine' ? new Set(allPaths.map((p) => `${p.points.at(-1).x},${p.points.at(-1).y}`)).size : 1;
    if (id === 'mine') assert.equal(exits, 2);
    for (const el of [...sc.castles, ...sc.cliffs]) {
      const [x0, y0, x1, y1] = toGame(el.box);
      assert.ok(x1 <= 0 || x0 >= WIDTH || y1 <= 0 || y0 >= HEIGHT, `${id}: ${el.kind} ragt ins Feld (${x0},${y0},${x1},${y1})`);
      assert.ok(x0 >= -FRAME_MARGIN - 1 && x1 <= WIDTH + FRAME_MARGIN + 1, `${id}: ${el.kind} im Canvas`);
    }
    // Fahnen-Kacheln der Karte = genau die Feldkacheln unter Tuch und Mast; höchstens eine Kachel je Eingang
    assert.deepEqual(flagTilesOf(sc), MAPS[id].flagTiles, `${id}: MAPS.flagTiles passt zur Fahne`);
    // B-282: Eingang oben (Bergwerk): der Rand oben ist niedriger als die Fahne, sie steht neben dem Weg im Feld (höchstens 3 Kacheln)
    const isTop = (p) => p.points[0].y < 0;
    const maxTiles = paths.reduce((n, p) => n + (isTop(p) ? 3 : 1), 0);
    assert.ok(MAPS[id].flagTiles.length <= maxTiles, `${id}: höchstens eine Fahnen-Kachel je Eingang (oben: 3)`);
    // Fahnen sind freiwillig (Mensch, 05.12.): jede vorhandene Fahne steht an einem eigenen Eingang
    const fitsEntrance = (fl, p) => {
      const [x0, y0, x1, y1] = toGame(fl.box);
      const x = p.points[0].x, y = p.points[0].y;
      // B-282: Bergwerk: Bronzegong ganz im oberen Rand, höchstens zwei Spalten neben dem Eingang (keine Fahnen-Kachel)
      if (fl.kind === 'gong') return y0 >= -FRAME_MARGIN && y1 <= 0 && (id === 'coast' || Math.abs((x0 + x1) / 2 - x) <= 2 * TILE); // B-298: Küstenwache-Glocke steht mitten im oberen Rand
      // Eingang oben: Fahne direkt rechts neben dem Weg, in den obersten zwei Zeilen, höchstens zwei Spalten breit
      if (isTop(p)) return x0 >= x && x0 <= x + TILE && x1 <= x0 + 2 * TILE && y0 >= -FRAME_MARGIN - 1 && y1 <= 2 * TILE;
      // Fahne im Canvas, höchstens eine Spalte im Feld, neben ihrem Eingang (Eingänge links, Mast im Rand)
      return x0 >= -FRAME_MARGIN - 1 && x1 <= TILE && x0 < 0 && y0 < y + 2 * TILE && y1 > y - 2 * TILE;
    };
    const usedEntrances = new Set();
    sc.flags.forEach((fl, i) => {
      assert.equal(flagOk(s, fl), null, `${id}: Fahne ragt über eine bebaubare Kachel`);
      const at = paths.findIndex((p) => !usedEntrances.has(p) && fitsEntrance(fl, p));
      assert.ok(at >= 0, `${id}: Fahne ${i} (${fl.kind || 'flag'}) an einem eigenen Eingang`);
      usedEntrances.add(paths[at]);
    });
    // Burg auf der Seite, auf der der Weg das Feld verlässt (race: links), ganz im Rand; B-282 mine: jede Burg an ihrem Ausgang.
    // Burgen sind freiwillig: jede vorhandene Burg steht an einem Ausgang, höchstens eine Burg je Ausgang
    const ends = allPaths.map((p) => p.points.at(-1)).filter((e, i, all) => all.findIndex((q) => q.x === e.x && q.y === e.y) === i);
    assert.ok(sc.castles.length <= ends.length, `${id}: höchstens eine Burg je Ausgang`);
    const used = new Set();
    sc.castles.forEach((el, i) => {
      const castle = toGame(el.box);
      const at = ends.findIndex((end) => !used.has(end) && (end.x <= 0 ? castle[2] <= 0 : castle[0] >= WIDTH) && castle[1] < end.y && castle[3] > end.y);
      assert.ok(at >= 0, `${id}: Burg ${i} an einem eigenen Ausgang`);
      used.add(ends[at]);
    });
  }
});

test('Stil 1: Burg und Klippen der Wiese liegen ganz im Rand, Fahne ragt nur über ihre Kachel ins Feld', () => {
  const sc = buildPaintedScene(meadow());
  assert.equal(sc.castles.length, 1);
  assert.equal(sc.flags.length, 1);
  assert.equal(flagOk(meadow(), sc.flags[0]), null, 'Fahne nur über der Fahnen-Kachel');
  for (const el of [...sc.castles, ...sc.cliffs]) {
    const [x0, y0, x1, y1] = toGame(el.box);
    assert.ok(x1 <= 0 || x0 >= WIDTH || y1 <= 0 || y0 >= HEIGHT, `${el.kind} ragt ins Feld (${x0},${y0},${x1},${y1})`);
  }
  // Fahne am Eingang (links), Burg am Ausgang (rechts), beide auf Höhe ihres Wegendes
  const s = meadow();
  const [first, last] = [s.path.points[0], s.path.points.at(-1)];
  const flag = toGame(sc.flags[0].box), castle = toGame(sc.castles[0].box);
  // Unter dem Weg: dort verdeckt das Tuch nur Wasser (0,3), über dem Weg wäre es der Bauplatz (0,0)
  assert.ok(flag[0] < 0 && flag[1] > first.y && flag[1] < first.y + TILE, 'Fahne links am Eingang, unter dem Weg');
  assert.ok(castle[0] >= WIDTH && castle[1] < last.y && castle[3] > last.y, 'Burg rechts am Ausgang');
  assert.ok(castle[2] <= WIDTH + FRAME_MARGIN && flag[0] >= -FRAME_MARGIN, 'im Canvas');
});

// Entscheidung des Menschen (30.11.): Vignette komplett weg, auf keiner Karte ein dunkler Rand (ersetzt die Prüfung "Vignette im Feld höchstens 0,15, starke nur im Rand")
test('Alle Karten: keine Vignette, kein abgedunkelter Rand', () => {
  for (const id of MAP_IDS) checkNoVignette(buildPaintedSvg(createGame({ mapId: id })), id);
});

function checkNoVignette(a, id) {
  assert.ok(!/vignette|p-vig|p-ring/.test(a), `${id}: ohne Vignette`);
}

test('Stil 1: Wasserkacheln der Wiese folgen der gemalten Form (Kachelmitte im Wasser), Malerei ragt höchstens wenig in Bauplätze', () => {
  const s = meadow();
  const bridges = new Set(MAPS.meadow.bridges.map(([c, r]) => `${c},${r}`));
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const k = `${c},${r}`;
    const wet = paintedWaterAt('meadow', (c + 0.5) * TILE, (r + 0.5) * TILE);
    assert.equal(wet, s.water.has(k) || bridges.has(k), `Kachel ${k}: gemalt ${wet}, Logik ${s.water.has(k)}`);
    if (!canBuild(s, c, r).ok) continue;
    let n = 0;
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (paintedWaterAt('meadow', (c + (i + 0.5) / 10) * TILE, (r + (j + 0.5) / 10) * TILE)) n++;
    assert.ok(n <= 15, `Bauplatz ${k} zu ${n} % unter Wasser`);
  }
  // Brücke liegt im Fluss auf dem Weg (Flussmitte kreuzt innerhalb der Brückenkachel)
  const [b] = buildPaintedScene(s).bridges;
  assert.ok(b.horizontal && Math.floor((b.x * TILE) / PAINTED_STYLE.unit / TILE) === 1);
  assert.equal(paintedWaterAt('ice', 60, 60), false, 'andere Karten ohne gemalte Form');
});

test('Stil 1 (alle Karten): Tupfen nur auf freien Feldkacheln, Szene ohne Sets wirft nicht', () => {
  for (const id of MAP_IDS) {
    const s = createGame({ mapId: id });
    const sc = buildPaintedScene(s);
    for (const f of sc.flowers) assert.ok(canBuild(s, f.c, f.r).ok, `${id}: Tupfen auf ${f.c},${f.r}`);
    assert.ok(sc.flowers.every((f) => f.kind === paletteFor(id).dotKind), id);
  }
  for (const id of Object.keys(MAPS)) {
    const st = createGame({ mapId: id });
    assert.ok(buildPaintedSvg(st).startsWith('<svg'), id);
    assert.ok(buildPaintedSvg({ mapId: id, path: st.path }).endsWith('</svg>'), `${id} ohne Sets`);
  }
});

test('Stil 1: renderView zeichnet Rand und verschiebt das Feld; in Node bleibt das alte Zeichnen als Rückfall', async () => {
  const { renderView, paintedStatus } = await import('../src/render.js?stil1');
  const calls = [];
  const m = mockCtx();
  const ctx = new Proxy({}, {
    get(_, k) { const v = m.ctx[k]; return typeof v === 'function' ? (...a) => { calls.push([k, ...a]); return v(...a); } : v; },
    set(_, k, v) { m.ctx[k] = v; return true; },
  });
  for (const id of ['meadow', 'ice']) {
    calls.length = 0;
    renderView(ctx, createGame({ mapId: id }), {});
    assert.deepEqual(calls.find((c) => c[0] === 'fillRect'), ['fillRect', 0, 0, VIEW_WIDTH, VIEW_HEIGHT], `${id}: einfacher Rahmen`);
    assert.deepEqual(calls.find((c) => c[0] === 'translate'), ['translate', FRAME_MARGIN, FRAME_MARGIN], `${id}: Feld verschoben`);
    assert.equal(m.depth, 0);
  }
  // Plan G9: alle Karten gemalt; ohne Image (Node) wird nicht gerastert
  for (const id of MAP_IDS) {
    assert.ok(MAPS[id].theme?.painted, `${id} gemalt`);
    assert.equal(paintedStatus(id), 'none', `${id}: ohne Image kein Rastern`);
  }
});

// Plan G9: Palette und Elemente je Karte aus der Konfiguration (theme.painted über themed())
test('Stil 1 (G9): Bodenfarben, Bäume und Tupfen je Karte, Wiese behält die Basis-Palette', () => {
  const G9 = { ice: ['#eef6fb', '#a9c6dc'], fork: ['#d9a94e', '#8a5a2b'], volcano: ['#6b5a55', '#2d1f20'] };
  assert.deepEqual(paletteFor('meadow'), { ...PAINTED_PALETTE, scene: 'meadow', noCastle: true }, 'Wiese: Basis-Palette plus Szene als Rückfall');
  assert.deepEqual(paletteFor(PLAIN_MEADOW), PAINTED_PALETTE);
  for (const [id, [top, bottom]] of Object.entries(G9)) {
    const a = buildPaintedSvg(createGame({ mapId: id }));
    const gr = a.match(/<linearGradient id="p-gr".*?<\/linearGradient>/)[0];
    assert.ok(gr.includes(`stop-color="${top}"`) && gr.includes(`stop-color="${bottom}"`), `${id}: Boden ${top} -> ${bottom}`);
    assert.equal(a, buildPaintedSvg(createGame({ mapId: id })), `${id}: deterministisch`);
    assert.ok(!/<text/.test(a), id);
  }
  const ice = buildPaintedScene(createGame({ mapId: 'ice' }));
  assert.ok(ice.trees.every((t) => t.kind === 'pine'), 'Eiswelt: nur Tannen');
  const iceSvg = buildPaintedSvg(createGame({ mapId: 'ice' }));
  assert.ok(iceSvg.includes('#5d7e9c') || iceSvg.includes('0.36'), 'Eiswelt: Flecken #5d7e9c');
  assert.ok(iceSvg.includes('class="dot-crystal"') && (iceSvg.match(/fill="#ffffff" stroke="#2b1a10" stroke-width="2"/g) || []).length > 40, 'Eiswelt: Kristalle, Schneekappen');
  const fork = buildPaintedSvg(createGame({ mapId: 'fork' }));
  assert.ok(fork.includes('class="dot-leaf"') && fork.includes('fill="#e0803a"') && fork.includes('fill="#c9562f"'), 'Herbst: Laub');
  const vol = buildPaintedScene(createGame({ mapId: 'volcano' }));
  assert.ok(vol.trees.some((t) => t.kind === 'bare') && !vol.trees.some((t) => t.kind === 'round'), 'Vulkan: kahle Bäume');
  const volSvg = buildPaintedSvg(createGame({ mapId: 'volcano' }));
  assert.ok(volSvg.includes('class="dot-ember"') && volSvg.includes('#ffb04a'), 'Vulkan: Glutflecken');
  assert.ok(volSvg.includes('id="lava"') && !volSvg.includes('id="river"') && volSvg.includes('class="bridge"'), 'Vulkan: Lava statt Wasser, Brücke');
  for (const id of ['ice', 'fork']) assert.ok(!buildPaintedSvg(createGame({ mapId: id })).includes('id="lava"'), `${id} ohne Lava`);
});

// Mittellinie wie smoothOpen in render-painted.js (Q-Kurven über die Mittelpunkte), dicht abgetastet
function smoothSamples(pts) {
  const out = [pts[0]];
  let prev = pts[0];
  for (let i = 1; i < pts.length - 1; i++) {
    const end = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
    for (let k = 1; k <= 20; k++) {
      const t = k / 20, u = 1 - t;
      out.push([0, 1].map((j) => u * u * prev[j] + 2 * u * t * pts[i][j] + t * t * end[j]));
    }
    prev = end;
  }
  const last = pts.at(-1);
  for (let k = 1; k <= 20; k++) out.push([prev[0] + ((last[0] - prev[0]) * k) / 20, prev[1] + ((last[1] - prev[1]) * k) / 20]);
  return out;
}
const inPoly = (poly, x, y) => {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

test('Stil 1 (G9): Lava des Vulkans folgt den Lavakacheln, Kruste ragt höchstens wenig in Bauplätze, Brücke auf der Brückenkachel', () => {
  const s = createGame({ mapId: 'volcano' });
  const sc = buildPaintedScene(s);
  const U = PAINTED_STYLE.unit;
  const line = smoothSamples(sc.lava.river);
  const half = PAINTED_STYLE.lava[1] / 2; // Kruste
  const lavaAt = (gx, gy) => {
    const x = gx / (TILE / U), y = gy / (TILE / U);
    return line.some(([px, py]) => Math.hypot(px - x, py - y) <= half) || sc.lava.pools.some((ring) => inPoly(ring[1], x, y));
  };
  // Jede Lavakachel (Mitte) liegt in der gemalten Lava
  for (const k of s.lava) {
    const [c, r] = k.split(',').map(Number);
    assert.ok(lavaAt((c + 0.5) * TILE, (r + 0.5) * TILE), `Lavakachel ${k} nicht gemalt`);
  }
  // Bauplätze höchstens 15 % unter der Kruste (wie beim Wasser der Wiese)
  for (const [c, r] of buildableOf(s)) {
    let n = 0;
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (lavaAt((c + (i + 0.5) / 10) * TILE, (r + (j + 0.5) / 10) * TILE)) n++;
    assert.ok(n <= 15, `Bauplatz ${c},${r} zu ${n} % unter Lava`);
  }
  // Lavafluss reicht oben und unten bis über den Canvas-Rand, Brücke liegt auf der Brückenkachel
  assert.ok(sc.lava.river[0][1] * (TILE / U) < -FRAME_MARGIN && sc.lava.river.at(-1)[1] * (TILE / U) > HEIGHT + FRAME_MARGIN);
  assert.equal(sc.bridges.length, MAPS.volcano.bridges.length);
  const [bc, br] = MAPS.volcano.bridges[0];
  const b = sc.bridges[0];
  assert.deepEqual([Math.floor((b.x * TILE) / U / TILE), Math.floor((b.y * TILE) / U / TILE)], [bc, br]);
  assert.ok(b.horizontal, 'Weg läuft waagerecht über die Brücke');
  // Randbäume nicht in der Lava
  for (const t of sc.trees) for (const [px, py] of line) assert.ok(!(t.x > px - 30 && t.x < px + 30 && Math.abs(t.y - py) < 30), `Baum in der Lava bei ${t.x},${t.y}`);
});

// Seit der großen Fahne (2026-11-27) je Eingang eine Fahnen-Kachel weniger, außer Wiese (Fahne über Wasser); vorher 226/233/221/196/212
test('Stil 1 (G9): Bauplatzzahl je Karte (gemalter Hintergrund ändert keine Kacheln, nur die Fahnen-Kacheln fallen weg)', () => {
  // B-266: race 280 - 54 Weg - 2 Hindernisse - 1 Fahne - 17 Kiesbett;
  // B-282: mine 280 - 33 sichtbarer Weg - 57 Bergkacheln (darin die 13 Stollenkacheln und die zwei alten Felsen) - 0 Fahne (Gong im Rand)
  // = 190 (vorher 242: 13 Stollenkacheln bebaubar, 2 Felsen, 3 Fahnen-Kacheln)
  // B-298: coast (grauer Weg): Meer und Landwege abgezogen, dazu 12 Hindernisse (3 Felsen, 9 Häuser-Platzhalter in der Vorstadt) = 130 (46 % des Felds)
  // B-302: xmas (grauer Weg Zwei Bögen) 222 Bauplätze; B-303b: 280 - 52 Weg - 34 Hindernisse (große Bauten) - 2 Fahnen = 192
  // Wiese neu (Brief wiese-neu): meadow 280 - 39 Weg - 13 Wasser - 17 Hindernisse (Findling, Mühle, Linde, Bienenstand, Kirsche, Koppel, Tor) - 0 Fahnen-Kacheln im Wasser = 211
  // Eiswelt neu (Brief eiswelt-neu): ice 280 - 44 Weg - 38 Hindernisse (Berg, Grotte, Hain, Hütte, Robben, Schlitten, Schiff, Fässer, Eisernte, Bucht, Frostfeuer, Wachhütte) - 1 Fahne = 197 (vorher 232)
  // Erntefest (Zangenangriff, Mensch 11.12.): fork 280 - 55 Weg - 56 Hindernisse (große Bauten) - 2 Fahnen = 167 (vorher 219 mit 4 Hindernissen)
  // B-289: pirates 280 - 48 Weg - 106 Wasser (Fahne steht im Wasser) - 5 Hindernisse = 121 (Mensch 05.12.: 3 Palmengruppen mehr)
  // Vulkan neu (Brief vulkan-neu): volcano 280 - 46 Weg - 54 Hindernisse (inkl. Glutsee) - 19 Lava - 1 Fahne = 160 (vorher 211)
  const expected = { meadow: 211, ice: 197, fork: 167, volcano: 160, graveyard: 205, race: 206, mine: 190, pirates: 121, coast: 130, xmas: 192 };
  // B-292: Karten ohne Eintrag (neue Karten) brauchen nur mindestens einen Bauplatz; ihre Zahl kommt mit der Karte in die Liste
  for (const id of MAP_IDS) {
    const n = buildableOf(createGame({ mapId: id })).length;
    if (expected[id] !== undefined) assert.equal(n, expected[id], id); else assert.ok(n > 0, `${id}: Bauplätze`);
  }
});

test('Stil 1 (alle Karten): Fahne mit Abstand zur Canvas-Oberkante (Testkarte mit Eingang in Zeile 1)', () => {
  const MU = FRAME_MARGIN / (TILE / PAINTED_STYLE.unit);
  for (const id of MAP_IDS) {
    for (const fl of buildPaintedScene(createGame({ mapId: id })).flags) {
      if (fl.kind === 'gong') { assert.ok(fl.box[1] >= -MU, `${id}: Gong im Canvas`); continue; } // B-282: Gong statt Fahne, Lage siehe unten
      assert.ok(fl.box[1] >= -MU + PAINTED_STYLE.flagTopGap - 1e-9, `${id}: Fahne oben bei ${fl.box[1].toFixed(1)}`);
      assert.equal(fl.s, PAINTED_STYLE.flagScale, `${id}: Fahne in voller Größe (${fl.s})`);
    }
  }
  // Zwei Eingänge, der obere in Zeile 1 (wie die entfallene Karte Zwei Fronten): oben ist über dem Weg kein Platz,
  // die obere Fahne steht unter dem Weg (volle Größe statt verkleinert)
  MAPS.__oben = { ...MAPS.fork, waypoints: [[-1, 1], [3, 1], [3, 5], [20, 5]], extraPaths: [[[-1, 12], [3, 12], [3, 8], [20, 8]]],
    flagTiles: [[0, 2], [0, 10]], obstacles: [] };
  try {
    const oben = createGame({ mapId: '__oben' });
    const [top, low] = buildPaintedScene(oben).flags.map((fl) => toGame(fl.box));
    assert.ok(top[1] > oben.paths[0].points[0].y, 'obere Fahne unter dem Weg');
    assert.ok(low[3] < oben.paths[1].points[0].y, 'untere Fahne über dem Weg');
  } finally { delete MAPS.__oben; }
});

test('Stil 1: mehrere Wege werden als ein Weg gemalt (jede Schicht genau einmal, alle Wege als Teilstücke)', () => {
  for (const id of Object.keys(MAPS)) {
    const s = createGame({ mapId: id });
    const n = buildPaintedScene(s).paths.length;
    const svg = buildPaintedSvg(s);
    assert.equal((svg.match(/<g class="path">/g) || []).length, 1, `${id}: eine Weg-Gruppe`);
    const group = svg.slice(svg.indexOf('<g class="path">'));
    const fuge = group.match(new RegExp(`<path d="([^"]*)"[^>]*stroke-width="${outerPathWidth(id)}"`));
    assert.ok(fuge, `${id}: Fuge vorhanden`);
    assert.equal((fuge[1].match(/M /g) || []).length, n, `${id}: ${n} Wege als Teilstücke derselben Schicht`);
  }
});

// HiDPI im Vollbild: das SVG wird direkt im Anzeigemaßstab gerastert (Vektor, scharf), für alle gemalten Karten gleich
test('HiDPI: rasterizePainted rastert im Maßstab scale (Standard 1)', async () => {
  const { rasterizePainted } = await import('../src/render-painted.js');
  const drawn = [];
  const saved = { Image: globalThis.Image, document: globalThis.document, create: URL.createObjectURL, revoke: URL.revokeObjectURL };
  globalThis.Image = class { decode() { return Promise.resolve(); } };
  globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ({ drawImage: (...a) => drawn.push(a) }) }) };
  URL.createObjectURL = () => 'blob:x';
  URL.revokeObjectURL = () => {};
  try {
    const one = await rasterizePainted('<svg/>');
    assert.deepEqual([one.width, one.height], [VIEW_WIDTH, VIEW_HEIGHT]);
    const two = await rasterizePainted('<svg/>', 2.42);
    assert.deepEqual([two.width, two.height], [Math.round(VIEW_WIDTH * 2.42), Math.round(VIEW_HEIGHT * 2.42)]);
    assert.deepEqual(drawn.at(-1).slice(1), [0, 0, two.width, two.height], 'Bild füllt den ganzen Puffer');
  } finally {
    if (saved.Image === undefined) delete globalThis.Image; else globalThis.Image = saved.Image;
    if (saved.document === undefined) delete globalThis.document; else globalThis.document = saved.document;
    URL.createObjectURL = saved.create;
    URL.revokeObjectURL = saved.revoke;
  }
});

// C-Abnahme 1: Seitenzonen als gemalte Fortsetzung (gleiches Bild, größerer Ausschnitt)
test('C-Abnahme 1: buildPaintedSvg mit ext malt die Seitenzonen weiter (Wald, Wege bis zum Rand), ohne ext unverändert', async () => {
  const { extentOf } = await import('../src/render-painted.js');
  assert.deepEqual(extentOf({ l: 10, t: -3, r: NaN }), { l: 10, t: 0, r: 0, b: 0 });
  for (const id of MAP_IDS) {
    const s = createGame({ mapId: id });
    const plain = buildPaintedSvg(s);
    assert.equal(buildPaintedSvg(s, { ext: { l: 0, t: 0, r: 0, b: 0 } }), plain, `${id}: ext 0 = ohne ext`);
    const ext = { l: 130, t: 20, r: 130, b: 20 };
    const a = buildPaintedSvg(s, { ext });
    assert.equal(a, buildPaintedSvg(s, { ext }), `${id}: deterministisch`);
    assert.match(a, new RegExp(`viewBox="-130 -20 ${VIEW_WIDTH + 260} ${VIEW_HEIGHT + 40}" preserveAspectRatio="none"`));
    // Bäume in den Zonen: ganz außerhalb des Canvas, Rasterabstand <= 60 CSS-px bei 1280x800 (keine Mindestzahl)
    const k = TILE / PAINTED_STYLE.unit, MU = FRAME_MARGIN / k;
    const treesOf = (svg) => [...svg.matchAll(/<g class="(?:pine|round|bare|gnarl)"><g transform="translate\(([-\d.]+) ([-\d.]+)\)/g)].map((m) => m.slice(1).join(' '));
    const old = new Set(treesOf(plain));
    const added = treesOf(a).filter((t) => !old.has(t)).map((t) => t.split(' ').map(Number));
    const FWU = COLS * PAINTED_STYLE.unit, FHU = ROWS * PAINTED_STYLE.unit;
    for (const [x, y] of added) assert.ok(x <= -MU - 40 || x >= FWU + MU || y >= FHU + MU || y <= -MU - 60, `${id}: Zonenbaum ${x},${y} außerhalb des Canvas`);
    assert.equal(treesOf(a).length, old.size + added.length, `${id}: Bäume im Canvas bleiben`);
    assert.ok(PAINTED_STYLE.sideZone.step[0] * k * 1.25 <= 60, 'Baumabstand höchstens 60 px');
    // Wege laufen bis über den Bildrand: ein Wegpunkt liegt weiter draußen als die Zone breit ist
    const path = a.match(new RegExp(`<g class="path">.*?stroke-width="${outerPathWidth(id)}"`))[0];
    const xs = [...path.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => Number(m[1]));
    assert.ok(Math.min(...xs) < -MU - 130 / k || Math.max(...xs) > COLS * PAINTED_STYLE.unit + MU + 130 / k, `${id}: Weg reicht über die Zone hinaus`);
    // Verläufe im Nutzerraum auf dem Canvas-Rechteck: das Bild im Canvas bleibt gleich
    assert.match(a, /<radialGradient id="p-sun" gradientUnits="userSpaceOnUse"/);
    checkNoVignette(a, id);
  }
});

// Browser-Attrappe für die Rasterung: decode() löst auf oder scheitert (fail()), Canvas-Größen bleiben prüfbar
async function withRasterMock(fn) {
  const saved = { Image: globalThis.Image, document: globalThis.document, create: URL.createObjectURL, revoke: URL.revokeObjectURL };
  const mock = { fail: false, decodes: 0, canvases: [] };
  const Img = class { decode() { mock.decodes++; return mock.fail ? Promise.reject(new Error('kaputt')) : Promise.resolve(); } };
  globalThis.Image = Img;
  // Nur Raster-Canvas (bekommen ein Image) zählen; andere Offscreen-Canvas (Rückfall-Zeichnen) bekommen den Mock-Kontext
  globalThis.document = { createElement: () => {
    const cv = { width: 0, height: 0 };
    const c = mockCtx().ctx;
    c.drawImage = (img) => { if (img instanceof Img && !mock.canvases.includes(cv)) mock.canvases.push(cv); };
    cv.getContext = () => c;
    return cv;
  } };
  URL.createObjectURL = () => 'blob:x';
  URL.revokeObjectURL = () => {};
  try {
    await fn(mock);
  } finally {
    if (saved.Image === undefined) delete globalThis.Image; else globalThis.Image = saved.Image;
    if (saved.document === undefined) delete globalThis.document; else globalThis.document = saved.document;
    URL.createObjectURL = saved.create;
    URL.revokeObjectURL = saved.revoke;
  }
}
const settle = () => new Promise((r) => setTimeout(r, 0));

test('Reviewer A1: Cache hält nach Kartenwechsel Friedhof -> Rennstrecke -> Bergwerk nur die aktuelle Karte, alte Raster freigegeben', async () => {
  const { renderView, paintedCacheIds, paintedStatus } = await import('../src/render.js?cache-release');
  await withRasterMock(async (mock) => {
    for (const id of ['graveyard', 'race', 'mine']) { // Eiswelt neu und Vulkan neu: Karten mit Szene sind kein Fall für den Raster-Cache dieses Tests
      renderView(mockCtx().ctx, createGame({ mapId: id }), {});
      await settle();
      assert.equal(paintedStatus(id), 'ready', `${id} gerastert`);
      assert.deepEqual(paintedCacheIds(), [id], `${id}: nur die aktuelle Karte im Cache`);
    }
    assert.equal(mock.canvases.length, 3);
    for (const cv of mock.canvases.slice(0, 2)) assert.deepEqual([cv.width, cv.height], [0, 0], 'Raster der alten Karte freigegeben');
    assert.ok(mock.canvases[2].width > 0, 'aktuelles Raster bleibt');
  });
});

test('Reviewer A2: gescheitertes Neu-Rastern bei vorhandenem Bild wird nicht jedes Frame wiederholt', async () => {
  const { renderView, paintedStatus, setPaintedExtent } = await import('../src/render.js?cache-fail');
  await withRasterMock(async (mock) => {
    const s = createGame({ mapId: 'mine' }); // Eiswelt neu, Vulkan neu: vorher ice bzw. volcano (jetzt Szenen)
    setPaintedExtent(null);
    renderView(mockCtx().ctx, s, {});
    await settle();
    assert.equal(paintedStatus('mine'), 'ready');
    // Andere Größe (Seitenzonen) und erzwungener Fehler; Entprellzeit abwarten
    mock.fail = true;
    setPaintedExtent({ l: 10, t: 0, r: 10, b: 0 });
    renderView(mockCtx().ctx, s, {});
    await new Promise((r) => setTimeout(r, PAINTED_STYLE.rasterDelay + 20));
    renderView(mockCtx().ctx, s, {});
    await settle();
    const after = mock.decodes;
    for (let i = 0; i < 5; i++) { renderView(mockCtx().ctx, s, {}); await settle(); }
    assert.equal(mock.decodes, after, 'kein neuer Versuch für denselben Schlüssel');
    assert.equal(paintedStatus('mine'), 'ready', 'altes Bild bleibt');
    // Neue Größe: wieder ein Versuch
    mock.fail = false;
    setPaintedExtent({ l: 20, t: 0, r: 20, b: 0 });
    renderView(mockCtx().ctx, s, {});
    await new Promise((r) => setTimeout(r, PAINTED_STYLE.rasterDelay + 20));
    renderView(mockCtx().ctx, s, {});
    await settle();
    assert.equal(mock.decodes, after + 1, 'neue Größe wird wieder gerastert');
  });
});

// ---------- B-194: Albtraum-Karten (Palette und Rand-Deko je Karte aus src/nm-maps/<id>.js) ----------
test('B-194 (alle Karten): Albtraum-SVG deterministisch, ohne Vignette, mit Albtraum-Palette; normal ebenfalls ohne Vignette', async () => {
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  for (const id of MAP_IDS.filter((m) => !MAPS[m].noNightmare)) { // B-266: jede Karte mit Albtraum
    const s = createGame({ mapId: id, mode: 'nightmare' });
    const a = buildPaintedSvg(s, { look: 'nightmare' });
    assert.equal(a, buildPaintedSvg(s, { look: 'nightmare' }), `${id}: deterministisch`);
    assert.ok(!a.includes('vignette-field') && !a.includes('vignette-frame'), `${id}: keine Vignette`);
    // B-287a (Mensch 05.12.): das Bergwerk hat statt p-sun seinen eigenen diagonalen Farbstich m-light (B-282, mineOverSvg)
    // B-326: eigene gemalte Szene (builder, Manta Bay) hat nachts kein Sonnenlicht, sondern Neon und Scheinwerfer
    if (MAPS[id].theme.painted.builder) assert.ok(!a.includes('url(#p-sun)') && a.includes('neon-manta') && a.includes('url(#p-grain)'), `${id}: Nachtlicht und Korn`);
    else assert.ok(a.includes(id === 'mine' ? 'url(#m-light)' : 'url(#p-sun)') && a.includes('url(#p-grain)'), `${id}: Licht und Korn bleiben`);
    assert.ok(a.includes(NM_MAPS[id].painted.ground[0]), `${id}: Albtraum-Boden`);
    assert.equal(paletteFor(id, 'nightmare').ground[0], NM_MAPS[id].painted.ground[0]);
    const n = buildPaintedSvg(createGame({ mapId: id }));
    checkNoVignette(n, id); // normal seit 30.11. ebenfalls ohne Vignette
    assert.deepEqual(paletteFor(id), paletteFor(id, 'normal'));
  }
});

test('B-194 (alle Karten): keine Albtraum-Rand-Deko auf einer bebaubaren Kachel (Reihe 1 klein und niedrig, Augen in der Szene)', async () => {
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  const bush = { w: 80, h: 50, svg: () => '<path d="M2 48 H78"/>', eyes: [[34, 30]] };
  const tall = { w: 120, h: 180, svg: () => '<path d="M60 180 V0"/>', eyes: [[59, 136]] };
  // B-287a (Mensch 05.12.): Bergwerk ausgenommen (kein Rahmenwald, Berg statt Hindernis-Figuren); Ersatz ist der
  // eigene Test „B-287b (b)“ in tests/nm-maps-k3.test.js: kein Glow und keine Deko-Mitte auf bebaubaren Kacheln
  // B-326: Karten mit eigener gemalter Szene (builder, Manta Bay) kennen weder Rand-Deko noch Figuren der Albtraum-Datei
  // (die Lage ihrer Teile prüft die Karte selbst: Hindernisse und Fahrerlager wie im Normal-Look)
  for (const id of MAP_IDS.filter((m) => !MAPS[m].noNightmare && !MAPS[m].theme.painted.builder && m !== 'mine')) { // B-266: jede Karte mit Albtraum
    const nm = NM_MAPS[id];
    const saved = { shapes: nm.shapes, frame: nm.frame, obstacle: nm.obstacle };
    // Probe-Formen wie in den Kartenvorlagen (Busch, Spukbaum), damit Reihe 1, Rahmen und Hindernisse geprüft werden
    Object.assign(nm, { shapes: { nmBush: bush, nmTree: tall }, frame: { big: ['nmTree'], mid: [], small: ['nmBush'], edge: [] }, obstacle: { tree: 'nmTree', rock: 'nmBush' } });
    try {
      const s = createGame({ mapId: id, mode: 'nightmare' });
      const sc = buildPaintedScene(s, 'nightmare');
      assert.equal(sc.look, 'nightmare');
      const small = sc.trees.filter((t) => t.kind === 'nmBush');
      assert.ok(small.length > 10, `${id}: Reihe 1 vorhanden (${small.length})`);
      for (const t of small) {
        const [, y0, , y1] = toGame(t.box);
        assert.ok(y1 - y0 <= PAINTED_STYLE.nmSmall.maxH + 2 * t.s + 1e-6, `${id}: Reihe 1 niedrig`);
      }
      const buildable = buildableOf(s);
      for (const t of [...sc.trees, ...sc.rocks]) {
        const [fx, fy] = [t.x * (TILE / PAINTED_STYLE.unit), t.y * (TILE / PAINTED_STYLE.unit)];
        if (inField(fx, fy - 1)) { assert.ok(s.obstacles.has(`${Math.floor(fx / TILE)},${Math.floor((fy - 1) / TILE)}`), `${id}: ${t.kind} im Feld`); continue; }
        for (const [c, r] of buildable) assert.ok(depth(toGame(t.box), c, r) <= OVER + 1e-9, `${id}: ${t.kind} ragt ${depth(toGame(t.box), c, r).toFixed(1)} px in ${c},${r}`);
      }
      assert.equal(sc.eyes.length, sc.trees.length + sc.rocks.length, `${id}: je Probe-Form ein Augenpaar`);
      const svg = buildPaintedSvg(s, { scene: sc, ext: { l: 200, t: 0, r: 200, b: 0 } });
      assert.ok(svg.includes('class="nmTree"') && svg.includes('class="nmBush"'), `${id}: Albtraum-Formen im Bild`);
    } finally { Object.assign(nm, saved); }
  }
});

// ---------- Tester: Cache des Looks (normal <-> Albtraum <-> Nacht-Look) ----------
const lookOf = (img) => img?.key.split('+').pop();
test('Tester: Look-Wechsel normal -> Albtraum -> Nacht-Look -> normal liefert jeweils das passende Bild', async () => {
  const { renderView, paintedImage, setPaintedExtent } = await import('../src/render.js?tester-look');
  await withRasterMock(async () => {
    setPaintedExtent(null);
    const normal = createGame({ mapId: 'volcano' });
    const nm = createGame({ mapId: 'volcano', mode: 'nightmare' });
    const steps = [[normal, {}, 'normal'], [nm, {}, 'nightmare'], [normal, { night: true }, 'nightmare'], [normal, {}, 'normal']];
    for (const [s, ui, want] of steps) {
      renderView(mockCtx().ctx, s, ui);
      await settle();
      const img = paintedImage('volcano');
      assert.equal(lookOf(img), want, `Raster-Schlüssel ${want}`);
      assert.equal(img.look, want, `paintedImage.look ${want}`);
    }
  });
});

test('Tester: schnelles Hin- und Zurückschalten (Albtraum-Raster noch unterwegs) lässt kein Albtraum-Bild im Normalmodus stehen', async () => {
  const { renderView, paintedImage, setPaintedExtent } = await import('../src/render.js?tester-look-race');
  await withRasterMock(async () => {
    setPaintedExtent(null);
    const s = createGame({ mapId: 'ice' });
    renderView(mockCtx().ctx, s, {});
    await settle();
    assert.equal(lookOf(paintedImage('ice')), 'normal');
    // Nacht-Look an (Albtraum-Raster startet) und im selben Frame-Takt wieder aus, bevor es fertig ist
    renderView(mockCtx().ctx, s, { night: true });
    renderView(mockCtx().ctx, s, {});
    await settle();
    renderView(mockCtx().ctx, s, {});
    const img = paintedImage('ice');
    // Bild und gemeldeter Look müssen zusammenpassen und zum aktuellen Modus (normal) gehören
    assert.equal(lookOf(img), img.look, 'paintedImage.look passt nicht zum gezeigten Raster');
    assert.equal(lookOf(img), 'normal', 'Albtraum-Raster überschreibt das normale Bild');
  });
});

// ---------- B-246: Nachtfriedhof B "Gräberallee, Moorpfad" (Bauvorlage Karte-Nachtfriedhof-B), beide Looks ----------
// Ersetzt den B-212-Zähltest (4 Grabsteine je Fläche, 2 Gruften, gestrichelter Rand), Optik absichtlich geändert.
const GY_LOOKS = [['normal', {}], ['nightmare', { mode: 'nightmare' }]];
const gyGame = (opts) => createGame({ mapId: 'graveyard', ...opts });
const KU = TILE / PAINTED_STYLE.unit; // Entwurfs-px -> Spiel-px

test('B-246 Nachtfriedhof B: keine Friedhof-Figur, kein Zaun und kein Pfosten ragt mehr als 0,5 px in eine bebaubare Kachel', () => {
  for (const [look, opts] of GY_LOOKS) {
    const s = gyGame(opts);
    const sc = buildPaintedScene(s, look);
    const buildable = buildableOf(s);
    const check = (box, what) => {
      for (const [c, r] of buildable) assert.ok(depth(toGame(box), c, r) <= 0.5, `${look}: ${what} ragt ${depth(toGame(box), c, r).toFixed(2)} px in ${c},${r}`);
    };
    assert.ok(sc.gy.figs.length >= 20, `${look}: Figuren auf den Friedhöfen`);
    for (const t of sc.gy.figs) check(t.box, `${t.kind} bei ${t.x},${t.y}`);
    const U = PAINTED_STYLE.unit;
    for (const y of sc.yards) {
      for (const run of y.fences) {
        for (let i = 0; i < run.length; i++) {
          const [x, yy] = run[i].map((v) => v * U);
          check([x - 7.45, yy - 7.45, x + 7.45, yy + 7.45], `Zaunpfosten ${run[i]}`);
          if (i === 0) continue;
          const [px, py] = run[i - 1].map((v) => v * U);
          check([Math.min(x, px) - 7.1, Math.min(yy, py) - 7.1, Math.max(x, px) + 7.1, Math.max(yy, py) + 7.1], `Zaunzug ${run[i - 1]} -> ${run[i]}`);
        }
      }
    }
  }
});

test('B-246 Nachtfriedhof B: Randbäume ganz im Rand (Stamm und Krone, Überhang 0), Hindernisse Kapelle und kahler Baum', () => {
  for (const [look, opts] of GY_LOOKS) {
    const s = gyGame(opts);
    const sc = buildPaintedScene(s, look);
    const rim = sc.trees.filter((t) => !inField(t.x * KU, t.y * KU - 1));
    assert.ok(rim.length > 30, `${look}: Rahmenwald (${rim.length})`);
    for (const t of rim) for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) assert.equal(depth(toGame(t.box), c, r), 0, `${look}: ${t.kind} ragt in ${c},${r}`);
    const at = (list, c, r) => list.find((t) => Math.floor(t.x * KU / TILE) === c && Math.floor((t.y * KU - 1) / TILE) === r)?.kind;
    assert.equal(at(sc.rocks, 18, 4), 'chapel', `${look}: Kapellenruine auf 18,4`);
    assert.equal(at(sc.trees, 6, 7), 'gnarl', `${look}: kahler Baum auf 6,7`);
    assert.equal(at(sc.rocks, 13, 11), 'rock', `${look}: Fels auf 13,11`);
  }
});

test('B-246 Nachtfriedhof B: Moorweg mit 9 Pfützen und 26 Wurzeln auf Hauptweg-Kacheln, frei an den Grabhügeln', async () => {
  const { pathTiles } = await import('../src/path.js');
  const { moundPlace } = await import('../src/render-digger.js');
  const main = pathTiles(MAPS.graveyard.waypoints);
  const U = PAINTED_STYLE.unit;
  const s = gyGame({});
  const mounds = s.graveMounds.map((m) => moundPlace(m)).map((p) => [p.x / KU, p.y / KU]);
  assert.equal(mounds.length, 3);
  for (const [look, opts] of GY_LOOKS) {
    const sc = buildPaintedScene(gyGame(opts), look);
    assert.equal(sc.mud.puddles.length, 9, look);
    assert.equal(sc.mud.roots.length, 26, look);
    assert.equal(sc.mud.tufts.length, 170, look);
    const pts = [...sc.mud.puddles.map((p) => [p.x, p.y]), ...sc.mud.roots.flatMap((r) => [[r.x, r.y], r.end])];
    for (const [x, y] of pts) {
      const c = Math.floor(x / U), r = Math.floor(y / U);
      assert.ok(main.has(`${c},${r}`) && c >= 0 && c < COLS && r >= 0 && r < ROWS, `${look}: Punkt ${x},${y} nicht auf dem Hauptweg`);
    }
    for (const [x, y] of [...pts, ...sc.mud.tufts.map((t) => [t.x, t.y])]) {
      for (const [mx, my] of mounds) assert.ok(Math.hypot(mx - x, my - y) >= 0.55 * U - 0.1, `${look}: ${x},${y} zu nah am Grabhügel`);
    }
  }
});

test('B-246 Nachtfriedhof B: SVG mit einem Moorweg, Friedhöfen, Allee, Zaun, Toren, Laternen, Gruft; ohne Vignette und alten Rand', () => {
  for (const [look, opts] of GY_LOOKS) {
    const s = gyGame(opts);
    const sc = buildPaintedScene(s, look);
    assert.equal(sc.paths.length, 1, `${look}: nur der Hauptweg wird als Weg gemalt`);
    const svg = buildPaintedSvg(s, { look });
    assert.equal(svg, buildPaintedSvg(s, { look }), `${look}: deterministisch`);
    const count = (cls) => (svg.match(new RegExp(`class="${cls}"`, 'g')) || []).length;
    assert.deepEqual(['path', 'yard', 'aisle', 'fence', 'gate', 'lantern', 'crypt', 'chapel'].map(count), [1, 2, 1, 3, 2, 4, 1, 1], look);
    const group = svg.slice(svg.indexOf('<g class="path">'));
    const outer = group.match(/<path d="([^"]*)"[^>]*stroke-width="69"/);
    assert.equal((outer[1].match(/M /g) || []).length, 1, `${look}: Moorweg ein Teilstück`);
    assert.ok(!svg.includes('vignette-field') && !svg.includes('vignette-frame'), `${look}: keine Vignette`);
    assert.ok(!svg.includes('stroke-dasharray="18 15"') && !svg.includes('stroke-width="86"'), `${look}: kein alter Rand, keine alte Wegschicht`);
    for (const id of ['p-gy-grave', 'p-gy-crypt', 'p-gy-bark', 'p-gy-lamp', 'p-gy-blur', 'p-gy-clip']) assert.ok(svg.includes(`id="${id}"`), `${look}: ${id}`);
    assert.ok(!/NaN|undefined/.test(svg), `${look}: kein NaN`);
    assert.ok(svg.length <= (look === 'normal' ? 160 : 280) * 1024, `${look}: SVG ${(svg.length / 1024).toFixed(0)} KB`);
  }
  // Albtraum: glühende Gruft-Tür, Blutpfützen mit rotem Glanz, rostrote Zaunspitzen
  const nm = buildPaintedSvg(gyGame({ mode: 'nightmare' }), { look: 'nightmare' });
  for (const part of ['fill="#ff3a3a" opacity=".5"', 'fill="#2a0f14" stroke="#2b1a10"', 'stroke="#ff6a5a"', 'stroke="#5a2030"']) assert.ok(nm.includes(part), `Albtraum: ${part}`);
});

// Friedhof-Teile hängen am Moorweg (pathKind 'mud'), nicht an der Karte: Karten ohne Moorweg bekommen keine (Mensch, 05.12.)
test('B-246 Nachtfriedhof B: Karten ohne Moorweg ohne Friedhof-Teile, Wege wie bisher', () => {
  for (const id of MAP_IDS) {
    for (const [look, opts] of GY_LOOKS) {
      if (paletteFor(id, look).pathKind === 'mud') continue;
      const s = createGame({ mapId: id, ...opts });
      const svg = buildPaintedSvg(s, { look });
      assert.ok(!svg.includes('p-gy-') && !svg.includes('class="fence"') && !svg.includes('class="mud"'), `${id} ${look}`);
      assert.ok(svg.includes(`stroke-width="${outerPathWidth(id)}"`), `${id} ${look}: Weg-Schichten wie bisher (mine: Gleisweg)`);
      assert.equal(buildPaintedScene(s, look).gy, undefined);
    }
  }
  assert.equal(buildPaintedScene(createGame({ mapId: 'meadow' })).yards.length, 0);
});

test('B-246 Nachtfriedhof B: Kontrast Moorweg und Allee, Albtraum-Bewegung höchstens 55/27, Leuchtpunkte nicht auf Bauplätzen', async () => {
  const { contrastRatio } = await import('../src/hud.js');
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  const { motionParticles } = await import('../src/render-nightmare.js');
  for (const look of ['normal', 'nightmare']) {
    const c = paletteFor('graveyard', look);
    assert.ok(contrastRatio(c.mud.core, c.ground[1]) >= 1.5, `${look}: Moorweg ${contrastRatio(c.mud.core, c.ground[1]).toFixed(2)}`);
  }
  // Allee gegen Friedhof-Boden (Bauvorlage: 1,85 normal; Albtraum-Werte der Vorlage ergeben 1,40, nicht gefordert)
  assert.ok(contrastRatio(paletteFor('graveyard').yard.aisle, paletteFor('graveyard').yard.ground) >= 1.5, 'Allee');
  const motion = NM_MAPS.graveyard.motion;
  // Effekte der anderen Albtraum-Karten wiederverwendet (vorher 10/8), Grenze knapp unter NM_MOTION.maxDesktop/maxCompact
  assert.ok(motion.reduce((n, m) => n + m.count[0], 0) <= 55 && motion.reduce((n, m) => n + m.count[1], 0) <= 27);
  const s = gyGame({ mode: 'nightmare' });
  const sc = buildPaintedScene(s, 'nightmare');
  assert.ok(sc.eyes.length >= 3, 'Augen in hohlen Randbäumen');
  for (const compact of [false, true]) {
    const parts = motionParticles('graveyard', compact, sc.eyes, sc.marks);
    assert.ok(parts.length <= (compact ? 27 : 55), `Bewegung ${parts.length}`);
    for (const p of parts.filter((q) => q.kind === 'pulse')) {
      for (const [x, y] of p.pts) assert.equal(canBuild(s, Math.floor(x / TILE), Math.floor(y / TILE)).ok, false, `Leuchtpunkt ${x},${y} auf Bauplatz`);
    }
    for (const p of parts.filter((q) => q.kind === 'blink')) assert.ok(!inField(p.x, p.y), `Auge ${p.x},${p.y} im Feld`);
  }
});


// ---------- B-278: Grand-Prix-Ring im Albtraum, Nacht-Boden mit Lichtinseln (nur Optik, im Rasterbild) ----------
test('B-278 Ring-Albtraum: 6 Insel-Löcher, 5 Masten, 116 Reflektoren (104 im Feld), Dunkelheit 0,55; Hindernisse und Zielbogen darüber', async () => {
  const { raceReflectors, raceMastAngle, raceDecoSvg } = await import('../src/painted-race.js');
  const { RACE_NIGHT } = await import('../src/config.js');
  const s = createGame({ mapId: 'race', mode: 'nightmare' });
  const svg = buildPaintedSvg(s, { look: 'nightmare' });
  const count = (re) => (svg.match(re) || []).length;
  assert.equal(count(/class="race-hole"/g), 6, 'Insel-Löcher');
  assert.equal(count(/class="race-tint"/g), 6, 'Tönung je Insel');
  assert.equal(count(/class="race-mast"/g), 5, 'Masten');
  assert.equal(count(/class="race-cone"/g), 4, 'Kegel nur Masten 0-3 (Mast 4 flackert, B-280)');
  assert.equal(count(/class="race-reflector"/g), 116, 'Reflektoren');
  const refl = raceReflectors(MAPS.race.waypoints);
  assert.equal(refl.length, 116);
  assert.equal(refl.filter(([x, y]) => x >= 0 && x <= COLS * PAINTED_STYLE.unit && y >= 0 && y <= ROWS * PAINTED_STYLE.unit).length, 104, 'Reflektoren im Feld');
  assert.equal(count(/class="race-bulb"/g), 18, 'Lichterkette am Zielbogen');
  assert.match(svg, /class="race-night-shade"[^>]*fill="#0c1330" opacity="0.55" mask="url\(#p-rn-holes\)"/, 'Dunkelheit race-night-shade, Deckkraft 0,55');
  assert.ok(!svg.includes('night-tint'), 'keine vorläufige Nachtfärbung mehr');
  // Lampenbänke zur Inselmitte gedreht (Winkel der Vorlage)
  RACE_NIGHT.masts.forEach((m, i) => assert.ok(Math.abs(raceMastAngle(m) - [-62.9, 12.3, 81.6, 109.8, 144.2][i]) < 0.1, `Mast ${i}`));
  // Reihenfolge: Tag-Deko (Tribüne) unter der Dunkelheit; Reflektoren, Masten, Zielbogen und Hindernisse darüber
  const shade = svg.indexOf('class="race-night-shade"');
  assert.ok(svg.indexOf('class="race-stand"') < shade, 'Tribüne unter der Dunkelheit');
  assert.ok(svg.indexOf('class="race-runoff"') < shade, 'Kiesbett unter der Dunkelheit');
  assert.equal(count(/class="race-arch"/g), 1, 'Zielbogen genau einmal');
  for (const cls of ['race-reflector', 'race-mast', 'race-arch', 'race-bulb']) assert.ok(svg.indexOf(`class="${cls}"`) > shade, `${cls} über der Dunkelheit`);
  assert.equal(count(/<g class="tires"/g), 2, 'Hindernis-Reifenstapel');
  assert.ok(svg.indexOf('<g class="tires"') > shade, 'Hindernisse über der Dunkelheit');
  // Bauplätze wie im Normal-Look; Normal-Look ohne Nacht-Teile, Tag-Deko mit Zielbogen unverändert
  assert.deepEqual(buildableOf(s), buildableOf(createGame({ mapId: 'race' })));
  const day = buildPaintedSvg(createGame({ mapId: 'race' }));
  assert.ok(!/race-night|race-mast|race-reflector/.test(day), 'Normal-Look ohne Nacht');
  assert.equal((day.match(/class="race-arch"/g) || []).length, 1);
  assert.ok(raceDecoSvg(paletteFor('race')).includes('race-arch') && !raceDecoSvg(paletteFor('race'), { arch: false }).includes('race-arch'));
});

test('B-278 Ring-Albtraum: Boden nm-meadow mit Mähmuster, kein Palettenlicht, Grasbüschel nicht auf Weg- und Kieskacheln', () => {
  const s = createGame({ mapId: 'race', mode: 'nightmare' });
  const svg = buildPaintedSvg(s, { look: 'nightmare' });
  assert.ok(svg.includes('#6e927c') && svg.includes('class="mow"'), 'Boden und Mähmuster');
  assert.match(svg, /filter="url\(#p-lit\)" opacity="0"/, 'lit aus');
  assert.match(svg, /id="p-sun"[^]*?stop-opacity="0"[^]*?stop-opacity="0"/, 'sun aus');
  const sc = buildPaintedScene(s, 'nightmare');
  const free = new Set(buildableOf(s).map(([c, r]) => `${c},${r}`));
  assert.ok(sc.flowers.length > 10 && sc.flowers.every((t) => t.kind === 'tuft' && free.has(`${t.c},${t.r}`)), 'Büschel nur auf Bauplätzen');
  // andere Albtraum-Karten weiter ohne Mähmuster
  assert.ok(!buildPaintedSvg(createGame({ mapId: 'meadow', mode: 'nightmare' }), { look: 'nightmare' }).includes('class="mow"'));
});

// ---------- B-279: Grand-Prix-Ring im Albtraum, Rand mit Nacht-Tribüne (nur Optik, im Rasterbild) ----------
test('B-279 Ring-Albtraum: Rand-Deko nachts überdeckt das Feld nicht mehr als der Tag-Zielbogen; Marken phone > 50', async () => {
  const { raceNightParts, raceDecoParts } = await import('../src/painted-race.js');
  const FW = COLS * PAINTED_STYLE.unit, FH = ROWS * PAINTED_STYLE.unit;
  const boxArea = ([x0, y0, x1, y1]) => Math.max(0, Math.min(x1, FW) - Math.max(x0, 0)) * Math.max(0, Math.min(y1, FH) - Math.max(y0, 0));
  // Gedrehte Lampenbank: Fläche im Feld durch Abtasten (Raster 0,5 px)
  const polyArea = (pts) => {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const inside = (x, y) => pts.every((p, i) => { const q = pts[(i + 1) % pts.length]; return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) >= 0; })
      || pts.every((p, i) => { const q = pts[(i + 1) % pts.length]; return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) <= 0; });
    let n = 0;
    for (let x = Math.max(0, Math.min(...xs)); x <= Math.min(FW, Math.max(...xs)); x += 0.5) for (let y = Math.max(0, Math.min(...ys)); y <= Math.min(FH, Math.max(...ys)); y += 0.5) if (inside(x, y)) n++;
    return n / 4;
  };
  const arch = boxArea(raceDecoParts().find((p) => p.kind === 'arch').box);
  assert.ok(arch > 0);
  const parts = raceNightParts();
  assert.deepEqual([...new Set(parts.map((p) => p.kind))], ['nightStand', 'screen', 'topStand', 'lights', 'control', 'pad', 'mast']);
  for (const p of parts) {
    const a = p.pts ? polyArea(p.pts) : boxArea(p.box);
    assert.ok(a <= arch, `${p.kind}: ${a} > Zielbogen ${arch}`);
  }
  const s = createGame({ mapId: 'race', mode: 'nightmare' });
  const sc = buildPaintedScene(s, 'nightmare');
  assert.ok(sc.marks.phone.length > 50, `Handys ${sc.marks.phone.length}`);
  assert.equal(sc.marks.masts.length, 5);
  assert.equal(sc.marks.lamp.length, 5);
});

test('B-279 Ring-Albtraum: Nacht-Tribünen, Videowand, LED-Banden, Rennleitung hell, Ampel und Landeplatz über der Dunkelheit; Tag-Teile weg', () => {
  const s = createGame({ mapId: 'race', mode: 'nightmare' });
  const svg = buildPaintedSvg(s, { look: 'nightmare', ext: { l: 140, r: 140, t: 40, b: 40 } });
  const count = (re) => (svg.match(re) || []).length;
  const shade = svg.indexOf('class="race-night-shade"');
  for (const cls of ['race-night-stand', 'race-leds', 'race-screen', 'race-night-top', 'race-control-lit', 'race-lights', 'race-pad-lights']) {
    assert.equal(count(new RegExp(`class="${cls}"`, 'g')), 1, cls);
    assert.ok(svg.indexOf(`class="${cls}"`) > shade, `${cls} über der Dunkelheit`);
  }
  assert.equal(count(/class="race-pad-light"/g), 10, 'Randlichter Landeplatz');
  assert.ok(count(/class="race-phone"/g) > 50, 'Handys im Rasterbild');
  for (const cls of ['race-stand', 'race-stand-top', 'race-marshal', 'race-grill', 'race-heli']) assert.ok(!svg.includes(`class="${cls}"`), `${cls} entfällt nachts`);
  assert.ok(svg.indexOf('class="race-control"') < shade && svg.indexOf('class="race-pad"') < shade, 'Tag-Form Rennleitung und Landeplatz unter der Dunkelheit');
  assert.ok(!/<g class="(pine|round|bare)"/.test(svg), 'keine Randbäume in den Seitenzonen (wie Tag)');
});

// ---------- B-201/B-202: Weg-Kontrast im Albtraum (WCAG relative luminance, Abstand in Prozentpunkten) ----------
test('B-201/B-202: Albtraum-Weg-Mitte mindestens 25 Prozentpunkte heller als der mittlere Boden', async () => {
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  const { relativeLuminance } = await import('../src/hud.js');
  for (const id of ['fork']) {
    const { ground, path } = NM_MAPS[id].painted;
    const g = ground.reduce((s, c) => s + relativeLuminance(c), 0) / ground.length;
    const p = relativeLuminance(path[3]);
    assert.ok(p - g >= 0.25, `${id}: Weg ${p.toFixed(3)} - Boden ${g.toFixed(3)} = ${(p - g).toFixed(3)}`);
  }
});

// ---------- B-282: Bergwerk (Bauvorlage Karte-Bergwerk, src/painted-mine.js) ----------
test('B-282 Bergwerk: Berg mit 17 Gipfeln deckt jede Bergkachel zu mindestens 50 %, Weg und Tore frei', async () => {
  const { inMountain, PEAK_POLYS, MINE_PEAKS } = await import('../src/painted-mine.js');
  const s = createGame({ mapId: 'mine' });
  assert.equal(PEAK_POLYS.length, 17);
  assert.equal(MINE_PEAKS.length, 17);
  // Deckung je Kachel (8 x 8 Proben, Rahmen-px)
  const cover = (c, r) => {
    let n = 0;
    for (let i = 0; i < 8; i++) for (let k = 0; k < 8; k++) if (inMountain(FRAME_MARGIN + c * TILE + 2.5 + i * 5, FRAME_MARGIN + r * TILE + 2.5 + k * 5)) n++;
    return n / 64;
  };
  for (const k of s.obstacles) assert.ok(cover(...k.split(',').map(Number)) >= 0.5, `Bergkachel ${k} gedeckt`);
  // Freihalten (Bauvorlage): Weg A1 unten, B2 links, A2 rechts liegen nicht unter dem Berg (Wegmitte)
  for (const [x, y] of [[300, 350], [400, 350], [210, 480], [150, 530], [710, 380], [710, 470]]) assert.equal(inMountain(x, y), false, `Weg bei ${x},${y}`);
  const svg = buildPaintedSvg(s);
  assert.ok(svg.includes('class="m-mountain"'), 'Berg im Bild');
  assert.equal((svg.match(/class="m-peak"/g) || []).length, 17, '17 Gipfel');
  assert.ok(!/class="(rock|pine|round)"/.test(svg), 'keine Fels- oder Baumfigur auf den Bergkacheln');
});

test('B-282 Bergwerk: drei Stollentore (Profilkopf am Eingang, zwei Zwergengesichter an den Ausgängen), zwei Festungen', () => {
  const s = createGame({ mapId: 'mine' });
  const sc = buildPaintedScene(s);
  assert.deepEqual(sc.mine.gates.map((g) => [g.c, g.r, g.kind]), [[9, 7, 'profile'], [16, 7, 'face'], [4, 10, 'face']]);
  // Tore liegen auf den Öffnungs- und Ausgangskacheln der Stollen (Weg, nicht Berg)
  for (const g of sc.mine.gates) assert.ok(s.blocked.has(`${g.c},${g.r}`) && !s.obstacles.has(`${g.c},${g.r}`), `Tor ${g.c},${g.r}`);
  const svg = buildPaintedSvg(s);
  assert.equal((svg.match(/class="m-gate"/g) || []).length, 3, 'drei Tore');
  assert.equal((svg.match(/class="m-eyes"/g) || []).length, 2, 'Augen an beiden Ausgängen');
  assert.equal((svg.match(/class="m-fortress"/g) || []).length, 2, 'Festung je Ausgang');
  assert.ok(!svg.includes('class="castle"') && !svg.includes('class="flag"'), 'keine Burg und keine Fahne');
  assert.ok(svg.includes('class="m-sleepers"') && svg.includes('class="m-rails"'), 'Gleisweg mit Schwellen und Schienen');
});

test('B-282 Bergwerk: Gong im oberen Rand, nicht im Feld; Klickbox wie die Fahne, keine Fahnen-Kachel', async () => {
  const { flagBoxes, setFlagCompact } = await import('../src/render.js?mine-gong');
  const s = createGame({ mapId: 'mine' });
  const sc = buildPaintedScene(s);
  assert.equal(sc.flags.length, 1);
  const [gong] = sc.flags;
  assert.equal(gong.kind, 'gong');
  const [x0, y0, x1, y1] = toGame(gong.box);
  assert.ok(y1 <= 0 && y0 >= -FRAME_MARGIN, `Gong im oberen Rand (${y0}..${y1})`);
  assert.ok(x0 >= 0 && x1 <= WIDTH, 'Gong über dem Feld');
  // Rahmen-px (Bauvorlage): Box x 362–414, y 2–48, ganz über der Feldkante (y + h <= 50)
  assert.deepEqual(MAPS.mine.theme.painted.gong.box, [362, 2, 414, 48]);
  assert.ok(MAPS.mine.theme.painted.gong.box[3] <= FRAME_MARGIN);
  assert.deepEqual(flagTilesOf(sc), [], 'keine Fahnen-Kachel');
  assert.deepEqual(flagBoxes(s), sc.flags, 'Gong ist die klickbare Wellenanzeige');
  assert.ok(buildPaintedSvg(s).includes('class="m-gong"'), 'Gong im Bild');
  // Handy-Layout: oberer Rand außerhalb des Bildschirms, Gong im linken Rand neben (0,0) (Box x 2–48, y 52–98 Rahmen-px)
  setFlagCompact(true);
  try {
    const [alt] = flagBoxes(s);
    const [ax0, ay0, ax1, ay1] = toGame(alt.box).map((v) => Math.round(v * 10) / 10);
    assert.deepEqual([ax0, ay0, ax1, ay1], [-48, 2, -2, 48], 'Gong im linken Rand');
    assert.ok(ax1 <= 0, 'nicht im Feld');
    assert.ok(flagBoxes(createGame({ mapId: 'meadow' })).every((fl) => fl.kind !== 'gong' && !fl.compact), 'andere Karten unverändert');
  } finally { setFlagCompact(false); }
  assert.deepEqual(flagBoxes(s), sc.flags);
});

test('B-282 Bergwerk: alle Farben des Bilds stammen aus den Tokens, keine Kristalle mit Glow, höchstens 3 im Feld', async () => {
  const fs = await import('node:fs');
  const tokens = JSON.parse(fs.readFileSync(new URL('../docs/design/system/tokens.json', import.meta.url), 'utf8'));
  const values = new Set(tokens.color.tokens.map((t) => String(typeof t.value === 'string' ? t.value : Object.values(t.value)[0]).toLowerCase()));
  const s = createGame({ mapId: 'mine' });
  const svg = buildPaintedSvg(s);
  const { mineDefs, mineGroundSvg, mineOverSvg, railPathSvg } = await import('../src/painted-mine.js');
  const sc = buildPaintedScene(s), c = paletteFor('mine');
  const own = mineDefs(c.mine) + mineGroundSvg(sc, s.obstacles, c.mine) + railPathSvg(sc.paths, c) + mineOverSvg(sc, c);
  for (const part of [mineGroundSvg(sc, s.obstacles, c.mine), railPathSvg(sc.paths, c), mineOverSvg(sc, c)]) assert.ok(svg.includes(part), 'Teil im Bild');
  const hex = new Set((own.match(/#[0-9a-fA-F]{6}\b/g) || []).map((h) => h.toLowerCase()));
  assert.ok(hex.size > 30, `viele Farben (${hex.size})`);
  for (const h of hex) assert.ok(values.has(h), `Farbe ${h} ist kein Token`);
  // Kein Glow im Feld: Kleindeko-Kristalle ohne Verlauf, höchstens 3 (Spieltest Mensch 04.12., war 8)
  const ground = mineGroundSvg(sc, s.obstacles, c.mine);
  assert.ok((ground.match(/class="m-crystal"/g) || []).length <= 3, 'höchstens 3 Kristalle im Feld');
  assert.ok(!/url\(#m-glow/.test(ground), 'kein Glow im Feld');
});

test('B-282 Bergwerk: Felsterrassen im Seitenrand bis zum Bildrand, ganz außerhalb des Spielfelds', async () => {
  const { rimTerraces, TERRACES } = await import('../src/painted-mine.js');
  const H = 2 * FRAME_MARGIN + HEIGHT;
  // Breites Fenster (z. B. 2560x1440 und breiter): Seitenzonen in Spiel-px = Rahmen-px
  const ext = { l: 420, t: 30, r: 420, b: 30 };
  const t = rimTerraces(ext);
  for (const side of ['l', 'r']) {
    assert.ok(t[side].length >= 2 && t[side].length <= TERRACES.max, `${side}: wenige gestaffelte Terrassen (${t[side].length})`);
    // Kanten und Deko: Abstand a nach außen ab der Bildkante (Rahmen-px), Spielfeld beginnt FRAME_MARGIN innen
    for (const { edge, deco } of t[side]) {
      for (const [a] of edge) assert.ok(a >= TERRACES.first && a > 0, `${side}: Kante außerhalb des Canvas (${a})`);
      for (const d of deco) assert.ok(d.a - 16 > 0, `${side}: ${d.kind} außerhalb des Canvas`);
      assert.ok(edge[0][1] <= -ext.t && edge.at(-1)[1] >= H + ext.b, `${side}: Ecken oben und unten gedeckt`);
    }
  }
  // Sparsame Deko (beide Seiten zusammen): Felswohnungen, Stollen und Laternen kommen vor
  const kinds = new Set(['l', 'r'].flatMap((side) => t[side].flatMap((x) => x.deco.map((d) => d.kind))));
  for (const k of ['home', 'adit', 'lamp']) assert.ok(kinds.has(k), k);
  // Ohne Seitenzonen (Canvas allein, Handy) keine Terrassen; mit Seitenzonen im Bild, Festungen und Gong weiter da
  const s = createGame({ mapId: 'mine' });
  assert.ok(!buildPaintedSvg(s).includes('class="m-terrace"'));
  const svg = buildPaintedSvg(s, { ext });
  assert.ok(svg.includes('class="m-terraces"') && svg.includes('class="m-terrace"'));
  // Äußerste Terrasse: Felsfläche läuft weit über den Bildrand hinaus (Rahmen-px -10000 links, +10000 rechts)
  assert.ok(svg.includes('class="m-terrace" d="M-10000 ') && svg.includes(`class="m-terrace" d="M${10000 + 2 * FRAME_MARGIN + WIDTH} `), 'bis zum Bildrand');
  assert.equal((svg.match(/class="m-fortress"/g) || []).length, 2);
  assert.ok(svg.includes('class="m-gong"'));
});

// ---------- B-283: Bergwerk-Randfiguren bewegen sich (nm-maps/mine.js, Liste day) ----------
// Punkte einer Figur (Pfadpunkte bzw. Ecken, um die halbe Strichbreite erweitert), Figur-px
const figPoints = (els) => els.flatMap((e) => {
  const w = e.stroke ? e.width / 2 : 0;
  const pts = e.cmds ? e.cmds.flatMap((c) => { const o = []; for (let i = 1; i + 1 < c.length; i += 2) o.push([c[i], c[i + 1]]); return o; })
    : [[e.box[0], e.box[1]], [e.box[2], e.box[1]], [e.box[0], e.box[3]], [e.box[2], e.box[3]]];
  return pts.flatMap(([x, y]) => [[x - w, y - w], [x + w, y + w], [x - w, y + w], [x + w, y - w]]);
});

test('B-283 Bergwerk: Zwerge wippen, Werkzeuge schwingen, Lore und Kübel fahren, Wächter-Augen flackern, alles im Rand', async () => {
  const { motionParticles } = await import('../src/render-nightmare.js');
  for (const compact of [false, true]) {
    const mp = motionParticles('mine', compact, [], {}, 'normal');
    const dwarves = mp.filter((p) => p.kind === 'bob' && p.shape === 'figure');
    assert.deepEqual(dwarves.map((p) => p.fig[0].id), ['mine-smith', 'mine-miner', 'mine-guard', 'mine-horn']);
    assert.deepEqual(dwarves.filter((p) => p.fig[0].tool).map((p) => p.fig[0].id), ['mine-smith', 'mine-miner'], 'Hammer und Hacke schwingen');
    assert.ok(dwarves.every((p) => p.amp === 2 && p.period === 2.4 && p.swing.period === 0.9), 'Bauvorlage: 2 px, 2,4 s, 0,9 s');
    assert.deepEqual(dwarves[0].swing.range, [-35, 25]);
    const slides = mp.filter((p) => p.kind === 'slide');
    assert.deepEqual(slides.map((p) => [p.fig[0].id, p.range, p.period]), [['mine-cart', [-60, 120], 7],
      ...[0, 1, 2, 3].map(() => ['mine-bucket', [-40, 40], 6])], 'Lore 7 s, vier Kübel ±40 px in 6 s');
    assert.ok(slides[0].fig.some((f) => f.id === 'mine-pusher' && f.bob), 'Schieber-Zwerg fährt mit und wippt');
    assert.ok(slides.slice(1).every((p) => p.rope), 'Kübel folgen dem Seil');
    const eyes = mp.find((p) => p.kind === 'pulse' && p.color === '#5fd0c0');
    assert.equal(eyes?.pts.length, 2, 'zwei Wächter-Augen (map-mine-crystal)');
    assert.ok(eyes.pts.every(([x, y]) => !inField(x, y)));
    // Ausdehnung über die ganze Bewegung (Wippen 0 … -amp, Schwung, Fahrweg) liegt ganz außerhalb des Feldes
    for (const p of mp.filter((q) => q.fig)) {
      let box = [Infinity, Infinity, -Infinity, -Infinity];
      const add = (x, y) => { box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)]; };
      for (const f of p.fig) {
        const k = f.k ?? 1;
        for (const dx of p.kind === 'slide' ? p.range : [0]) for (const dy of [0, -2]) {
          const ox = p.x + dx + (f.dx ?? 0), oy = p.y + dy + (f.dy ?? 0) + (p.rope ? 6 : 0); // Seil hängt höchstens 6 px durch
          for (const [u, v] of figPoints(f.els)) add(ox + u * k, oy + v * k);
          if (f.tool) for (let a = -35; a <= 25; a++) {
            const r = (a * f.dir * Math.PI) / 180, [px, py] = f.pivot;
            for (const [u, v] of figPoints(f.tool)) add(ox + (px + (u - px) * Math.cos(r) - (v - py) * Math.sin(r)) * k, oy + (py + (u - px) * Math.sin(r) + (v - py) * Math.cos(r)) * k);
          }
        }
      }
      const hit = box[0] < WIDTH && box[2] > 0 && box[1] < HEIGHT && box[3] > 0;
      assert.ok(!hit, `${p.fig[0].id} bleibt im Rand: ${box.map((v) => v.toFixed(1))}`);
    }
  }
});

test('B-283 Bergwerk: bewegte Teile nicht mehr im festen Bild, Farben aus Tokens, reduced motion steht am Grundplatz', async () => {
  const fs = await import('node:fs');
  const { mineOverSvg, mineFigures, MINE_LAYOUT } = await import('../src/painted-mine.js');
  const { drawNightmareMotion } = await import('../src/render-nightmare.js');
  const s = createGame({ mapId: 'mine' });
  const sc = buildPaintedScene(s), c = paletteFor('mine');
  const over = mineOverSvg(sc, c);
  assert.ok(!over.includes('m-dwarf') && !over.includes('m-cart'), 'keine Zwerge und keine Lore im festen Bild');
  assert.ok(!over.includes('y1="621"'), 'keine Kübel im festen Bild');
  assert.ok(over.includes('class="m-ropeway"') && over.includes('class="m-statue"'), 'Seil, Masten und Wächter bleiben');
  const F = mineFigures(c.mine);
  const svg = [...F.dwarves.flatMap((d) => [d.body, d.tool]), F.cart.cart, F.cart.pusher.body, ...F.buckets.map((b) => b.svg)].join('');
  assert.ok(!svg.includes('transform') && !svg.includes('url('), 'ohne transform und Verlauf (svg-figure.js)');
  const tokens = JSON.parse(fs.readFileSync(new URL('../docs/design/system/tokens.json', import.meta.url), 'utf8'));
  const values = new Set(tokens.color.tokens.map((t) => String(typeof t.value === 'string' ? t.value : Object.values(t.value)[0]).toLowerCase()));
  for (const h of new Set(svg.match(/#[0-9a-fA-F]{6}\b/g))) assert.ok(values.has(h.toLowerCase()), `Farbe ${h} ist kein Token`);
  // reduced motion: t = 0 und t = 3 gleich, Zwerge am Fußpunkt (erste Verschiebung je Figur), Kübel und Lore ohne Versatz
  const rec = (t, reduced) => {
    const calls = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return { addColorStop() {} }; }, set: () => true });
    drawNightmareMotion(ctx, s, t, reduced, false, [], {}, 'normal');
    return calls;
  };
  assert.deepEqual(rec(0, true), rec(3, true), 'reduced motion: alles steht');
  assert.notDeepEqual(rec(0.3, false), rec(1.1, false), 'ohne reduced motion bewegt sich etwas');
  const moves = rec(3, true).filter(([k]) => k === 'translate').map(([, x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
  const at = ([x, y]) => [x - FRAME_MARGIN, y - FRAME_MARGIN];
  for (const p of [MINE_LAYOUT.smith, MINE_LAYOUT.miner, MINE_LAYOUT.guard, MINE_LAYOUT.horn, MINE_LAYOUT.cart, ...MINE_LAYOUT.ropeway.buckets.map((x) => [x, 621])]) {
    assert.ok(moves.some((m) => m[0] === at(p)[0] && m[1] === at(p)[1]), `Grundplatz ${p}`);
  }
});

// ---------- B-289: Pirateninseln, Szene als fertige SVG (Bauvorlage Karte-Pirateninseln.md) ----------
test('B-289 Pirateninseln: Szene-SVG liest 642 Elemente, nur bekannte Verläufe, keine NaN-Box; Figuren lesbar', async () => {
  const { parseFigure, GRADIENTS } = await import('../src/svg-figure.js');
  const { PIRATES_SCENE, PIRATES_SHARK, PIRATES_WHIRL, PIRATES_CURL } = await import('../src/scenes/pirates-scene.js');
  const els = parseFigure(PIRATES_SCENE).all;
  assert.equal(els.length, 642); // Export 05.12.: Seeungeheuer im Feld-Wasser, Palmeninselchen unter dem Schiff, Totenkopf neu, 3 Palmengruppen
  assert.equal(els[0].grad, 'pirate-sea', 'Meer als erstes rect mit Verlauf');
  for (const el of els) {
    if (el.grad) assert.ok(GRADIENTS[el.grad], `Verlauf ${el.grad} bekannt`);
    assert.ok(el.box.every(Number.isFinite), 'Box endlich');
  }
  assert.deepEqual(GRADIENTS['pirate-sea'].stops, [[0, '#6fdbe0'], [1, '#2aa5b8']]); // map-pirate-sea-1 -> -2
  assert.equal(parseFigure(PIRATES_SHARK).all.length, 9);
  assert.deepEqual(parseFigure(PIRATES_WHIRL).groups.map((g) => g.name), ['main', 'eye0', 'eye1']);
  assert.ok(parseFigure(PIRATES_CURL).all.length >= 1);
  assert.equal(MAPS.pirates.theme.painted.scene, 'pirates');
});

test('B-289 Pirateninseln: Hai und Strudel liegen in ihrer Wasserkachel, jeder Kringel im Wasser oder im Rand', async () => {
  const { PIRATE_MOTION } = await import('../src/config.js');
  const { PIRATES_CURLS } = await import('../src/scenes/pirates-scene.js');
  const s = createGame({ mapId: 'pirates' });
  const tileOf = ([x, y]) => [Math.floor((x - FRAME_MARGIN) / TILE), Math.floor((y - FRAME_MARGIN) / TILE)];
  const hz = Object.fromEntries(MAPS.pirates.hazards.map((h) => [h.kind, h.tile]));
  assert.deepEqual(tileOf(PIRATE_MOTION.shark.anchor), hz.shark);
  assert.deepEqual(tileOf(PIRATE_MOTION.whirl.anchor), hz.whirl);
  assert.ok(s.water.has(hz.shark.join(',')) && s.water.has(hz.whirl.join(',')));
  assert.equal(PIRATES_CURLS.length, 33); // ohne Kringel unter Seeungeheuer und Palmeninselchen (Export 05.12.)
  for (const [x, y, ph] of PIRATES_CURLS) {
    assert.ok(ph >= 0 && ph < PIRATE_MOTION.curl.phases.length, 'Phase bekannt');
    const [c, r] = tileOf([x, y]);
    const inField = c >= 0 && r >= 0 && c < COLS && r < ROWS;
    assert.ok(!inField || s.water.has(`${c},${r}`), `Kringel ${x},${y} im Wasser`);
  }
});

test('B-289 Pirateninseln: drawSceneOn füllt erst das Meer über die ganze Fläche, dann alle Elemente; andere Namen nichts', async () => {
  const { drawSceneOn } = await import('../src/painted-pirates.js');
  const m = mockCtx();
  assert.equal(drawSceneOn(m.ctx, 'pirates', [-300, -100, 1200, 800]), true);
  assert.ok(m.counts.createLinearGradient >= 2, 'Meer vorab und rect der Szene');
  assert.ok(m.counts.fillRect >= 1);
  assert.ok(m.counts.fill > 100 && m.counts.stroke > 100, 'Szene gezeichnet');
  // Wellenfahne (Tuch und Mast) über der Szene, an der Lage der gebauten Szene
  const { FLAG } = await import('../src/render-painted.js');
  const { parseFigure } = await import('../src/svg-figure.js');
  const flags = buildPaintedScene(createGame({ mapId: 'pirates' })).flags;
  assert.equal(flags.length, 1);
  const f = mockCtx();
  drawSceneOn(f.ctx, 'pirates', [0, 0, 1, 1], flags);
  const extra = parseFigure(FLAG.svg).all.length;
  assert.equal((f.counts.fill ?? 0) + (f.counts.stroke ?? 0) - (m.counts.fill + m.counts.stroke) > 0, true, 'Fahne gezeichnet');
  assert.ok(extra >= 4);
  const n = mockCtx();
  assert.equal(drawSceneOn(n.ctx, 'graveyard', [0, 0, 1, 1]), false); // Eiswelt neu, Vulkan neu: ice und volcano haben Szenen
  assert.equal(Object.keys(n.counts).length, 0);
});

// ---------- B-291: Pirateninseln im Albtraum „Eisige Nordsee“ (Bauvorlage Karte-Pirateninseln-Albtraum.md) ----------
test('B-291 (a) Nordsee-SVGs lesen verlustfrei: Szene 917 (944 minus Palmeninselchen, Mensch 05.12.), Meer 1, Polarlicht 60/36, Orca 10 mit spout, Eisloch 15 mit Augen, Flocke 1, Fahne 9', async () => {
  const { parseFigure, GRADIENTS } = await import('../src/svg-figure.js');
  const S = await import('../src/scenes/pirates-nightmare-scene.js');
  const want = { PIRATES_NM_SCENE: 917, PIRATES_NM_SEA: 1, PIRATES_NM_AURORA: 60, PIRATES_NM_AURORA_SKY: 36, PIRATES_NM_ORCA: 10, PIRATES_NM_ORCA_BITE: 10,
    PIRATES_NM_WHIRL: 15, PIRATES_NM_CURL: 1, PIRATES_NM_FLAKE: 1, PIRATES_NM_FLAG: 9 };
  for (const [k, n] of Object.entries(want)) {
    const els = parseFigure(S[k]).all;
    assert.equal(els.length, n, k);
    for (const el of els) {
      if (el.grad) assert.ok(GRADIENTS[el.grad], `${k}: Verlauf ${el.grad} bekannt`);
      assert.ok(el.box.every(Number.isFinite), `${k}: Box endlich`);
    }
  }
  assert.equal(parseFigure(S.PIRATES_NM_SEA).all[0].grad, 'pirate-sea-nm');
  assert.deepEqual(GRADIENTS['pirate-sea-nm'].stops, [[0, '#4a90b8'], [1, '#235a86']]); // map-pirate-nm-sea-1 -> -2
  assert.ok(parseFigure(S.PIRATES_NM_SCENE).all.every((e) => !e.grad), 'Szene ohne Meerfläche (Wasser durchsichtig)');
  assert.deepEqual(parseFigure(S.PIRATES_NM_ORCA).groups.map((g) => [g.name, g.els.length]), [['main', 7], ['spout', 3]]);
  assert.deepEqual([...new Set(parseFigure(S.PIRATES_NM_WHIRL).groups.map((g) => g.name))], ['main', 'eye0', 'eye1']);
  assert.ok(parseFigure(S.PIRATES_NM_AURORA_SKY).all.some((e) => e.grad === 'pirate-aurora-sky') && parseFigure(S.PIRATES_NM_AURORA_SKY).all.some((e) => e.grad === 'pirate-aurora-veil'));
});

test('B-291 (b) keine Scholle sieht wie Insel aus: kein flächiges Element in Schnee-Weiß nur über Wasserkacheln des Felds', async () => {
  const { parseFigure } = await import('../src/svg-figure.js');
  const { PIRATES_NM_SCENE } = await import('../src/scenes/pirates-nightmare-scene.js');
  const s = createGame({ mapId: 'pirates' });
  const SNOW = '#f5f8fc'; // map-pirate-nm-snow
  // Kleinste Scholle: Radius 13 (Bauvorlage), also 26 px; kleiner sind Schneemützen auf Palmen, Felsen und Tieren im Wasser
  const MIN = 26;
  let snow = 0;
  for (const e of parseFigure(PIRATES_NM_SCENE).all.filter((el) => el.fill === SNOW)) {
    snow++;
    const [x0, y0, x1, y1] = e.box;
    let field = false, land = false;
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
      const tx = FRAME_MARGIN + TILE * c, ty = FRAME_MARGIN + TILE * r;
      if (x1 <= tx || x0 >= tx + TILE || y1 <= ty || y0 >= ty + TILE) continue;
      field = true;
      if (!s.water.has(`${c},${r}`)) land = true;
    }
    if (field && !land) assert.ok(x1 - x0 < MIN || y1 - y0 < MIN, `Schneefläche ${e.box.map(Math.round)} nur über Wasser`);
  }
  assert.ok(snow > 50, 'Inseln in Schnee-Weiß');
});

test('B-291 (c) Schnee: 40 Flocken im Rahmen -190…1090 × -10…670, bleiben beim Fallen darin; reduced motion = Startlage', async () => {
  const { PIRATES_NM_FLAKES } = await import('../src/scenes/pirates-nightmare-scene.js');
  const { flakePos } = await import('../src/painted-pirates.js');
  const inside = ([x, y]) => x >= -190 && x <= 1090 && y >= -10 && y <= 670;
  assert.equal(PIRATES_NM_FLAKES.length, 40);
  for (const f of PIRATES_NM_FLAKES) {
    assert.ok(inside(f), `Flocke ${f}`);
    assert.ok([0, 1].includes(f[3]) && f[2] >= 0.7 && f[2] <= 1.4);
    assert.deepEqual(flakePos(f, 0), [f[0], f[1]]);
    assert.deepEqual(flakePos(f, 5, true), [f[0], f[1]], 'reduced motion: Startlage');
    for (const t of [1, 7.3, 13.9, 19.5, 100]) assert.ok(inside(flakePos(f, t)), `Flocke ${f} bei ${t} s`);
  }
  // Ebene 0 fällt in 14 s einmal um 680 px (y wieder am Start) und 30 px nach rechts
  const f0 = PIRATES_NM_FLAKES.find((f) => f[3] === 0);
  const [x7, y7] = flakePos(f0, 7);
  assert.ok(Math.abs(x7 - f0[0]) > 1 || Math.abs(y7 - f0[1]) > 1, 'bewegt sich');
  const [x14, y14] = flakePos(f0, 14);
  assert.ok(Math.abs(y14 - f0[1]) < 1e-6 && Math.abs(x14 - (f0[0] + 30)) < 1e-6, 'nach 14 s eine Höhe tiefer, 30 px rechts');
});

test('B-291 Bewegung: Fontäne, Polarlicht und Schnee nach figures.json; reduced motion zeichnet t = 0 und t = 3 gleich', async () => {
  const { spoutPose, auroraPose, drawPirateMotion, drawShark } = await import('../src/painted-pirates.js');
  const { PIRATE_MOTION } = await import('../src/config.js');
  const N = PIRATE_MOTION.nm;
  // Fontäne: 0 % unsichtbar und klein, 10 % voll, ab 35 % weg; reduced unsichtbar
  assert.deepEqual(spoutPose(0), { alpha: 0, sx: 0.3, sy: 0.3 });
  const peak = spoutPose(0.1 * N.spout.period);
  assert.ok(Math.abs(peak.alpha - 1) < 1e-9 && Math.abs(peak.sx - 1) < 1e-9);
  assert.equal(spoutPose(0.5 * N.spout.period).alpha, 0);
  assert.equal(spoutPose(1.1 * N.spout.period).alpha, spoutPose(0.1 * N.spout.period).alpha, 'periodisch');
  assert.equal(spoutPose(1, true).alpha, 0);
  // Polarlicht: Start alpha[0] ohne Versatz, nach period s (eine Richtung) alpha[1] mit vollem Versatz; reduced still
  for (const def of [N.aurora, N.sky]) {
    assert.deepEqual(auroraPose(def, 0), { alpha: def.alpha[0], dx: 0, dy: 0 });
    const end = auroraPose(def, def.period);
    assert.ok(Math.abs(end.alpha - def.alpha[1]) < 1e-9 && Math.abs(end.dx - def.shift[0]) < 1e-9 && Math.abs(end.dy - def.shift[1]) < 1e-9);
    assert.deepEqual(auroraPose(def, 2.5, true), { alpha: N.stillAlpha, dx: 0, dy: 0 });
  }
  assert.deepEqual([N.aurora.shift, N.sky.shift, N.snow.periods], [[-26, 4], [30, 0], [14, 20]]);
  // reduced motion: alles steht
  const grad = { addColorStop() {} }; // ein Verlauf für alle Aufrufe (vergleichbar)
  const rec = (t, look) => {
    const calls = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return grad; }, set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; } });
    drawPirateMotion(ctx, t, true, null, look);
    return calls;
  };
  assert.deepEqual(rec(0, 'nightmare'), rec(3, 'nightmare'));
  assert.notDeepEqual(rec(0, 'nightmare'), rec(0, 'normal'), 'Albtraum zeichnet andere Figuren');
  // ohne reduced: Flocken (40 Kreise) und Polarlicht-Saum kommen dazu, Normal-Look unverändert ohne
  const m = mockCtx(), n = mockCtx();
  drawPirateMotion(m.ctx, 1.3, false, null, 'nightmare');
  drawPirateMotion(n.ctx, 1.3, false, null, 'normal');
  assert.ok((m.counts.fill ?? 0) >= (n.counts.fill ?? 0) + 40, 'Schnee gezeichnet (40 Flocken)');
  // Orca mit Fontäne (bei 10 %) zeichnet mehr als ohne (bei 50 %)
  const a = mockCtx(), b = mockCtx();
  drawShark(a.ctx, 0.1 * N.spout.period, false, null, 'nightmare');
  drawShark(b.ctx, 0.5 * N.spout.period, false, null, 'nightmare');
  assert.ok(a.counts.fill > b.counts.fill, 'Fontäne sichtbar');
  assert.equal(m.depth, 0);
});

test('B-291 Szene mit eigenem Meer: sceneFor/hasUnderlay, Raster ohne Meer (durchsichtig), Vorschau mit Meer; Normal-Look unverändert', async () => {
  const { sceneFor, hasUnderlay, drawSceneOn, drawUnderlay, sceneGround } = await import('../src/painted-pirates.js');
  assert.equal(sceneFor('pirates', 'nightmare'), 'pirates-nm');
  assert.equal(sceneFor('pirates', 'normal'), 'pirates');
  assert.equal(sceneFor('pirates'), 'pirates');
  assert.ok(hasUnderlay('pirates-nm') && !hasUnderlay('pirates'));
  assert.equal(sceneGround('pirates-nm'), '#4a90b8');
  assert.equal(sceneGround('pirates'), '#6fdbe0');
  // Raster (water false): kein Meer-Verlauf, kein fillRect; Vorschau (water true): Meer und Polarlicht darunter
  const r = mockCtx();
  assert.equal(drawSceneOn(r.ctx, 'pirates-nm', [-300, -100, 1200, 800], [], { water: false }), true);
  assert.equal(r.counts.createLinearGradient, undefined, 'kein Meer im Raster');
  assert.equal(r.counts.fillRect, undefined);
  const v = mockCtx();
  drawSceneOn(v.ctx, 'pirates-nm', [0, 0, VIEW_WIDTH, VIEW_HEIGHT]);
  assert.ok(v.counts.fillRect >= 1 && v.counts.fill > r.counts.fill, 'Meer und Polarlicht in der Vorschau');
  // Normal-Look: water false ändert nichts (Meer bleibt im Bild)
  const p1 = mockCtx(), p2 = mockCtx();
  drawSceneOn(p1.ctx, 'pirates', [0, 0, 1, 1]);
  drawSceneOn(p2.ctx, 'pirates', [0, 0, 1, 1], [], { water: false });
  assert.deepEqual(p1.counts, p2.counts);
  // Unterlage pro Frame: Meer über den ganzen Canvas, dann Polarlicht; ohne sea nur das Polarlicht
  const u = mockCtx(), w = mockCtx();
  assert.equal(drawUnderlay(u.ctx, 'pirates-nm', 2), true);
  drawUnderlay(w.ctx, 'pirates-nm', 2, false, { sea: false });
  assert.equal(u.counts.fillRect, 1);
  assert.equal(w.counts.fillRect, undefined);
  assert.equal(drawUnderlay(mockCtx().ctx, 'pirates', 2), false);
});

test('B-291 Nordsee-Fahne: im Albtraum statt Standard-Fahne, Tuch weht um pivot (1,2 s je Richtung), reduced steht; Normal unverändert', async () => {
  const { drawSceneOn, drawPirateMotion, flagClothScale } = await import('../src/painted-pirates.js');
  const { PIRATE_MOTION } = await import('../src/config.js');
  const F = PIRATE_MOTION.nm.flag;
  assert.deepEqual([F.foot, F.pivot, F.period, F.scale], [[70, 128], [2, -32], 1.2, [0.9, 1.08]]); // figures.json
  assert.deepEqual(flagClothScale(0), [1, 1]);
  flagClothScale(F.period).forEach((v, i) => assert.ok(Math.abs(v - F.scale[i]) < 1e-9));
  // Raster der Albtraum-Szene ohne Standard-Fahne; normale Szene mit
  const flags = buildPaintedScene(createGame({ mapId: 'pirates' })).flags;
  const a = mockCtx(), b = mockCtx();
  drawSceneOn(a.ctx, 'pirates-nm', [0, 0, 1, 1], [], { water: false });
  drawSceneOn(b.ctx, 'pirates-nm', [0, 0, 1, 1], flags, { water: false });
  assert.deepEqual(a.counts, b.counts, 'keine Standard-Fahne im Albtraum-Raster');
  // Bewegung: Albtraum zeichnet die Fahne (Tuch skaliert), reduced zu jeder Zeit gleich
  const scales = [];
  const m = mockCtx();
  const spy = new Proxy(m.ctx, { get: (t, k) => (k === 'scale' ? (x, y) => scales.push([x, y]) : t[k]), set: (t, k, v) => { t[k] = v; return true; } });
  drawPirateMotion(spy, F.period, false, null, 'nightmare');
  assert.ok(scales.some(([x, y]) => Math.abs(x - 0.9) < 1e-9 && Math.abs(y - 1.08) < 1e-9), 'Tuch weht');
  const n = mockCtx();
  drawPirateMotion(n.ctx, F.period, false, null, 'normal');
  assert.ok(m.counts.fill > n.counts.fill);
});

// ---------- B-298: Küstenwache, Szene als fertige SVG (Bauvorlage Karte-Kuestenwacht.md) ----------
test('B-298 Küstenwache: Szene-SVG liest 1540 Elemente, nur Verlauf coast-sea, keine NaN-Box; alle Figuren lesbar', async () => {
  const { parseFigure, GRADIENTS } = await import('../src/svg-figure.js');
  const { COAST_SCENE, COAST_FIGURES } = await import('../src/scenes/coast-scene.js');
  const els = parseFigure(COAST_SCENE).all;
  assert.equal(els.length, 1540); // Export 06.12.: mit Wellenanzeige (Galgen, Steg, leere Scheibe, Laterne), ohne Wellenfahne
  assert.equal(els[0].grad, 'coast-sea', 'Meer als erstes rect mit Verlauf');
  for (const el of els) {
    if (el.grad) assert.equal(el.grad, 'coast-sea');
    assert.ok(el.box.every(Number.isFinite), 'Box endlich');
  }
  assert.deepEqual(GRADIENTS['coast-sea'].stops, [[0, '#f9a64e'], [0.55, '#e0683e'], [1, '#b3353c']]); // map-dusk-sea-1 -> -2 -> -3
  assert.equal(Object.keys(COAST_FIGURES).length, 74); // mit glocke und glut-5
  for (const [name, svg] of Object.entries(COAST_FIGURES)) {
    const f = parseFigure(svg).all;
    assert.ok(f.length >= 1, `${name}: Elemente`);
    for (const el of f) assert.ok(el.box.every(Number.isFinite), `${name}: Box endlich`);
  }
  assert.equal(MAPS.coast.theme.painted.scene, 'coast');
});

test('B-298 Küstenwache: Kachel-Test mit der Küstenlinie (8x8 je Kachel): Land mindestens 68 %, Wasser höchstens 31 % Land', async () => {
  const { COAST_LINE } = await import('../src/scenes/coast-scene.js');
  const inside = (x, y) => { // Punkt im Polygon (gerade-ungerade)
    let in_ = false;
    for (let i = 0, j = COAST_LINE.length - 1; i < COAST_LINE.length; j = i++) {
      const [xi, yi] = COAST_LINE[i], [xj, yj] = COAST_LINE[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) in_ = !in_;
    }
    return in_;
  };
  const sea = new Set(MAPS.coast.sea.map(([c, r]) => `${c},${r}`));
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    let n = 0;
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) if (inside(FRAME_MARGIN + c * TILE + (i + 0.5) * 5, FRAME_MARGIN + r * TILE + (j + 0.5) * 5)) n++;
    const land = n / 64;
    if (sea.has(`${c},${r}`)) assert.ok(land <= 0.31, `Wasserkachel (${c},${r}): ${Math.round(land * 100)} % Land`);
    else assert.ok(land >= 0.68, `Landkachel (${c},${r}): ${Math.round(land * 100)} % Land`);
  }
});

test('B-298 Küstenwache: jede Platzierung verweist auf eine Figur und liegt in der viewBox; Wippendes und Treibendes frei von der Bootsroute', async () => {
  const { COAST_POSITIONS, COAST_FIGURES } = await import('../src/scenes/coast-scene.js');
  for (const [name, x, y, klass] of COAST_POSITIONS) {
    assert.ok(COAST_FIGURES[name], `${name}: Figur vorhanden`);
    assert.ok(x >= -190 && x <= 1090 && y >= -10 && y <= 670, `${name} (${x},${y}) in der viewBox`);
    assert.ok(typeof klass === 'string' && klass.length);
  }
  // Mittellinie der Wasserwege (Kachelmitten in Rahmen-px), nur die Stücke im Meer
  const sea = new Set(MAPS.coast.sea.map(([c, r]) => `${c},${r}`));
  const inSea = (x, y) => { const c = Math.floor((x - FRAME_MARGIN) / TILE), r = Math.floor((y - FRAME_MARGIN) / TILE); return c < 0 || r < 0 || sea.has(`${c},${r}`); };
  const pts = [];
  for (const wp of [MAPS.coast.waypoints, ...MAPS.coast.extraPaths]) {
    const P = wp.map(([c, r]) => [FRAME_MARGIN + (c + 0.5) * TILE, FRAME_MARGIN + (r + 0.5) * TILE]);
    for (let i = 0; i + 1 < P.length; i++) {
      const [a, b] = [P[i], P[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4);
      for (let k = 0; k <= n; k++) { const x = a[0] + ((b[0] - a[0]) * k) / n, y = a[1] + ((b[1] - a[1]) * k) / n; if (inSea(x, y)) pts.push([x, y]); }
    }
  }
  assert.ok(pts.length > 100);
  for (const [name, x, y, klass] of COAST_POSITIONS) {
    if (!['bob', 'drift', 'leap'].includes(klass)) continue; // Möwen (gull), Stegfahnen und Küstenschaum am Routenende sind ausgenommen
    const d = Math.min(...pts.map(([px, py]) => Math.hypot(px - x, py - y)));
    assert.ok(d >= 42, `${name} (${klass}) bei (${x},${y}): ${d.toFixed(1)} px zur Bootsroute`);
  }
});

test('B-298 Küstenwache: Bewegung: Anfangslage bei reduced motion, Phase, unsichtbare Klassen', async () => {
  const { coastPose } = await import('../src/painted-coast.js');
  const { COAST_MOTION: M } = await import('../src/config.js');
  assert.equal(coastPose('bob', 0).dy + 0, 0);
  assert.ok(Math.abs(coastPose('bob', M.bob.period / 2).dy + M.bob.amp) < 1e-9, 'Wippen bis -3,2 px');
  assert.equal(coastPose('bob', 1.3, true).dy + 0, 0, 'reduced: Anfangslage');
  assert.equal(coastPose('rise', 1.3, true).alpha, M.rise.still, 'Rauch steht mit Deckkraft 0,6');
  for (const k of ['ember', 'leap', 'flash', 'puffa', 'ball', 'splash']) assert.equal(coastPose(k, 0.3, true), null, `${k}: reduced unsichtbar`);
  assert.equal(coastPose('flash', M.flash.period * 0.5), null, 'Mündungsfeuer nur in den ersten 12 %');
  assert.ok(coastPose('flash', 0.1 * M.flash.period).sx > 1);
  assert.equal(coastPose('leap', 0.2 * M.leap.period), null, 'Delfin 0-55 % unter Wasser');
  assert.equal(coastPose('ball', 0.5 * M.ball.period), null);
  assert.equal(coastPose('ball', 0).dy, -M.ball.height, 'Kugel startet 80 px über dem Einschlag');
  const w = coastPose('wave', M.wave.period / 2);
  assert.deepEqual([w.sx, w.sy], [0.9, 1.08]);
  const s = coastPose('schaum', M.schaum.period / 2, false, 90); // Schaum zieht in Richtung der Figur
  assert.ok(Math.abs(s.dx) < 1e-9 && Math.abs(s.dy - M.schaum.shift) < 1e-9);
  assert.deepEqual([coastPose('gull', 0).dx, coastPose('gull', 0).dy], [-40, 6]);
  const g = coastPose('gull', M.gull.period / 2);
  assert.deepEqual([Math.round(g.dx), Math.round(g.dy)], [0, -8]);
});

test('B-298 Küstenwache: Gegnerboote: acht Figuren, Ursprung am Fußpunkt, Boot nur im Wasser, Größe und Richtung nach Gegner', async () => {
  const { COAST_FIGURES } = await import('../src/scenes/coast-scene.js');
  const { parseFigure, boxOf } = await import('../src/svg-figure.js');
  const { boatPoseOf, boatFigure, wakeFigure, trackBoats, drawLandedBoats, drawBoatUnder } = await import('../src/painted-coast.js');
  const { spawnEnemy, inBoatWater } = await import('../src/game.js');
  const { pointAt } = await import('../src/path.js');
  for (const n of ['boot-h', 'boot-v', 'boot-gross-h', 'boot-gross-v', 'kielwasser-h', 'kielwasser-v', 'kielwasser-gross-h', 'kielwasser-gross-v']) {
    const b = boxOf(parseFigure(COAST_FIGURES[n]).all);
    assert.ok(b.every(Number.isFinite), n);
    if (n.startsWith('boot')) assert.ok(b[0] <= 0 && b[2] >= 0 && b[1] <= 0 && b[3] >= 0, `${n}: Boot-Box enthält den Fußpunkt (0,0)`);
  }
  const s = createGame({ mapId: 'coast' });
  const at = (lane, dist, type = 'grunt') => { const e = spawnEnemy(s, type, 1, lane); e.dist = dist; const p = pointAt(s.paths[lane], dist); e.x = p.x; e.y = p.y; return e; };
  const h = at(0, 100), v = at(0, 600), big = at(0, 100, 'boss');
  assert.ok(inBoatWater(s, h) && inBoatWater(s, v));
  assert.deepEqual([boatPoseOf(h, s.paths[0]).dir, boatPoseOf(h, s.paths[0]).flip], ['h', false], 'Fahrt nach rechts');
  assert.equal(boatPoseOf(v, s.paths[0]).dir, 'v', 'Spalte 12 nach unten: senkrecht');
  assert.equal(boatFigure(boatPoseOf(big, s.paths[0])), 'boot-gross-h', 'Boss: großes Boot');
  assert.equal(wakeFigure(boatPoseOf(h, s.paths[0])), 'kielwasser-h');
  const west = at(1, 100);
  assert.equal(boatPoseOf(west, s.paths[1]).dir, 'v', 'zweiter Weg beginnt senkrecht (Spalte 1)');
  // Zeichnen: im Wasser Boot und Kielwasser, an Land nichts; Landung: Boot blendet nach fade s aus
  const m = mockCtx();
  drawBoatUnder(m.ctx, h, s.paths[0], 1);
  assert.ok(m.counts.fill > 0 || m.counts.stroke > 0, 'Boot gezeichnet');
  s.enemies.length = 0; s.time = 5;
  const e = at(0, 100);
  trackBoats(s, () => s.paths[0]);
  const land = pointAt(s.paths[0], 1000); e.x = land.x; e.y = land.y; s.time = 5.5;
  trackBoats(s, () => s.paths[0]);
  const m2 = mockCtx();
  drawLandedBoats(m2.ctx, s);
  assert.ok((m2.counts.save || 0) > 0, 'gelandetes Boot noch sichtbar');
  s.time = 6.6;
  trackBoats(s, () => s.paths[0]);
  const m3 = mockCtx();
  drawLandedBoats(m3.ctx, s);
  assert.equal(m3.counts.save || 0, 0, 'nach 1 s ausgeblendet');
});

test('B-298 Küstenwache: Kanonentreffer im Wasser: Fontäne und Ring, an Land nichts', async () => {
  const { trackSplashes, drawSplashes } = await import('../src/painted-coast.js');
  const s = createGame({ mapId: 'coast' });
  s.time = 1;
  s.effects.push({ kind: 'explosion', x: 5 * TILE, y: 1.5 * TILE, r: 20, ttl: 0.3, max: 0.3 }, { kind: 'explosion', x: 17 * TILE, y: 3 * TILE, r: 20, ttl: 0.3, max: 0.3 }, { kind: 'explosion', meteor: true, x: 5 * TILE, y: 1.5 * TILE, r: 20, ttl: 0.3, max: 0.3 });
  trackSplashes(s);
  s.time = 1.5;
  const m = mockCtx();
  drawSplashes(m.ctx, s);
  assert.equal(m.counts.save, 2, 'ein Treffer im Wasser: Fontäne und Ring (Meteor und Land zählen nicht)');
  s.time = 6;
  trackSplashes(s);
  const m2 = mockCtx();
  drawSplashes(m2.ctx, s);
  assert.equal(m2.counts.save || 0, 0, 'nach 3,6 s weg');
});

test('B-298 Küstenwache: gezeichnet wird die Szene (Figuren pro Frame), der graue Platzhalter nur als Rückfall beim Laden', async () => {
  const { drawCoastMotion } = await import('../src/painted-coast.js');
  const m = mockCtx();
  drawCoastMotion(m.ctx, 1.7, false);
  assert.ok(m.counts.save > 100, 'rund 170 Figuren');
  const r = mockCtx();
  drawCoastMotion(r.ctx, 1.7, true);
  assert.ok(r.counts.save < m.counts.save, 'reduced motion: Funken, Mündungsfeuer, Delfin unsichtbar');
});

test('B-298 Küstenwache: Wellenanzeige (Schiffsglocke): Box ganz im Rand, Scheibe in der Box, Handy-Box im linken Rand, keine Fahne', async () => {
  const { COAST_POSITIONS, COAST_FIGURES } = await import('../src/scenes/coast-scene.js');
  const { parseFigure } = await import('../src/svg-figure.js');
  const { flagBoxes, setFlagCompact } = await import('../src/render.js?coast-gong');
  const G = MAPS.coast.theme.painted.gong;
  assert.deepEqual(MAPS.coast.flagTiles, []);
  assert.ok(G.box[1] >= 0 && G.box[3] <= FRAME_MARGIN, 'Box ganz im oberen Rand (y 1 bis 49)');
  const [cx, cy, r] = G.disc;
  assert.ok(cx - r >= G.box[0] && cx + r <= G.box[2] && cy - r >= G.box[1] && cy + r <= G.box[3] && r >= 14, 'Scheibe in der Box, Radius >= 14');
  assert.ok(G.compact.box[2] <= FRAME_MARGIN && G.compact.box[0] >= 0, 'Handy-Box ganz im linken Rand');
  const s = createGame({ mapId: 'coast' });
  assert.deepEqual(flagTilesOf(buildPaintedScene(s)), [], 'keine Fahnen-Kachel');
  assert.equal(s.flagTiles.size, 0);
  const [gong] = flagBoxes(s);
  assert.equal(gong.kind, 'gong');
  setFlagCompact(true);
  assert.equal(flagBoxes(s)[0].compact, true);
  setFlagCompact(false);
  assert.equal(COAST_POSITIONS.length, 159);
  const gl = COAST_POSITIONS.find((p) => p[0] === 'glocke');
  assert.deepEqual([gl[1], gl[2], gl[3]], [573, 10, 'swing']);
  assert.ok(parseFigure(COAST_FIGURES.glocke).all.every((el) => el.box.every(Number.isFinite)));
});

test('B-298 Küstenwache: Glocke schwingt -7 bis 7 Grad in 2,4 s, bei reduced motion steht sie', async () => {
  const { coastPose } = await import('../src/painted-coast.js');
  assert.equal(coastPose('swing', 0).rot, -7);
  assert.ok(Math.abs(coastPose('swing', 1.2).rot - 7) < 1e-9);
  assert.equal(coastPose('swing', 0.7, true).rot, 0);
});

// B-299: Küstenwache-Albtraum "Geisterflotte" (Szene, Figuren, Positionen, Bewegung)
test('B-299 Geisterflotte: Szene und Figuren ohne NaN, Verlauf coast-sea-ghost, jede Position hat eine Figur und liegt in der viewBox', async () => {
  const { parseFigure, GRADIENTS } = await import('../src/svg-figure.js');
  const { COAST_GHOST_SCENE, COAST_GHOST_FIGURES, COAST_GHOST_POSITIONS } = await import('../src/scenes/coast-ghost-scene.js');
  assert.deepEqual(GRADIENTS['coast-sea-ghost'].stops, [[0, '#0d3440'], [0.55, '#082436'], [1, '#040f22']]);
  const els = parseFigure(COAST_GHOST_SCENE).all;
  assert.ok(els.length > 1000);
  assert.equal(els[0].grad, 'coast-sea-ghost');
  for (const el of els) assert.ok(el.box.every(Number.isFinite), 'Box endlich');
  for (const [name, svg] of Object.entries(COAST_GHOST_FIGURES)) assert.ok(parseFigure(svg).all.every((e) => e.box.every(Number.isFinite)), name);
  assert.equal(COAST_GHOST_POSITIONS.length, 150);
  for (const [name, x, y, klass] of COAST_GHOST_POSITIONS) {
    assert.ok(COAST_GHOST_FIGURES[name], `${name}: Figur vorhanden`);
    assert.ok(x >= -190 && x <= 1090 && y >= -10 && y <= 670, `${name} in der viewBox`);
    assert.ok(typeof klass === 'string' && klass.length);
  }
  for (const n of ['boot-h', 'boot-v', 'boot-gross-h', 'boot-gross-v', 'kielwasser-h', 'kielwasser-v', 'kielwasser-gross-h', 'kielwasser-gross-v', 'fontaene', 'ring', 'kugel']) {
    assert.notEqual(COAST_GHOST_FIGURES[n], (await import('../src/scenes/coast-scene.js')).COAST_FIGURES[n], `${n}: Geister-Fassung`);
  }
});

test('B-299 Geisterflotte: Hindernis-Figuren stehen auf den Albtraum-Kacheln, Szene nur im Albtraum-Look', async () => {
  const { COAST_GHOST_POSITIONS } = await import('../src/scenes/coast-ghost-scene.js');
  const { sceneFor } = await import('../src/painted-pirates.js');
  assert.equal(sceneFor('coast', 'nightmare'), 'coast-nm');
  assert.equal(sceneFor('coast', 'normal'), 'coast');
  const spots = COAST_GHOST_POSITIONS.filter(([n]) => n.startsWith('hindernis-')).map(([, x, y]) => `${(x - 50 - 20) / 40},${(y - 50 - 20) / 40}`).sort();
  assert.deepEqual(spots, MAPS.coast.nightmareObstacles.map(([c, r]) => `${c},${r}`).sort());
});

test('B-299 Geisterflotte: Nebel drift2 und atem, reduced stehend; Normal-Look zeichnet keine Geisterfiguren', async () => {
  const { coastPose, drawCoastMotion } = await import('../src/painted-coast.js');
  const a = coastPose('drift2', 8), b = coastPose('drift2', 0);
  assert.equal(b.dx + 0, 0);
  assert.ok(a.dx < -20 && a.dy > 3, 'Gegenrichtung zu drift');
  assert.equal(coastPose('drift2', 8, true).dx + 0, 0, 'reduced: stehend');
  const geist = {}, normal = {};
  drawCoastMotion(mockCtx(geist).ctx, 1, false, true);
  drawCoastMotion(mockCtx(normal).ctx, 1, false, false);
  assert.ok(geist.drawImage || geist.fill || geist.stroke || Object.keys(geist).length, 'Geister zeichnen');
  assert.notDeepEqual(geist, normal, 'andere Figuren als im Normal-Look');
});
