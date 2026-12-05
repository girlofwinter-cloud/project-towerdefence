// Unit-Tests der Kachel-Zufallswerte (decor.js) und der Karten-Regeln, die früher hier mitgeprüft wurden
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, canBuild } from '../src/game.js';
import { tileHash, tileRand, obstacleKind } from '../src/decor.js';
import { pathTiles } from '../src/path.js';
import { COLS, ROWS, MAPS } from '../src/config.js';

test('tileHash/tileRand: stabil über viele Aufrufe, im Bereich, ohne Math.random', () => {
  const orig = Math.random;
  Math.random = () => { throw new Error('Math.random verboten'); };
  try {
    const first = [];
    for (let i = 0; i < 2000; i++) first.push(tileHash(i % 37, i % 23, i % 5));
    for (let i = 0; i < 2000; i++) {
      assert.equal(tileHash(i % 37, i % 23, i % 5), first[i]);
      assert.ok(first[i] >= 0 && first[i] < 4294967296 && Number.isInteger(first[i]));
      const v = tileRand(i % 37, i % 23, i % 5);
      assert.ok(v >= 0 && v < 1);
    }
    assert.ok(new Set(first).size > 100);
  } finally { Math.random = orig; }
});

test('Hindernis-Art: deterministisch, nur tree/rock, beide kommen vor', () => {
  const kinds = new Set();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const k = obstacleKind(c, r);
    assert.equal(k, obstacleKind(c, r));
    assert.ok(k === 'tree' || k === 'rock');
    kinds.add(k);
  }
  assert.equal(kinds.size, 2);
});

test('Zangenangriff/Zwei Fronten: Modifikatoren wie gemessen (B-099)', () => {
  assert.deepEqual(MAPS.fork.modifiers, { towerDamage: { cannon: 0.92 } });
  assert.deepEqual(MAPS.twin.modifiers, { enemySpeed: 0.9 });
});

test('Eis: Balancing und Logik unveraendert (Modifikatoren, Hindernisse aus B-103, alles bebaubar ausser Weg, Hindernis und Fahnen-Kachel)', () => {
  assert.deepEqual(MAPS.ice.modifiers, { enemySpeed: 1.14, towerDamage: { cannon: 0.95, frost: 0.7 }, slowStrength: 0.85 });
  assert.deepEqual(MAPS.ice.obstacles, [[2, 2], [9, 12], [16, 12]]); // B-103
  const g = createGame({ mapId: 'ice' });
  assert.equal(g.obstacles.size, 3);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) assert.equal(canBuild(g, c, r).ok, !g.blocked.has(`${c},${r}`) && !g.obstacles.has(`${c},${r}`) && !g.flagTiles.has(`${c},${r}`), `${c},${r}`);
});

test('B-212 Nachtfriedhof: keine Hindernisse auf Friedhöfen und Nebenwegen', () => {
  const s = createGame({ mapId: 'graveyard' });
  const yard = MAPS.graveyard.graveyards.flatMap((g) => [...g.tiles, ...[...pathTiles(g.waypoints)].map((k) => k.split(',').map(Number))]);
  assert.ok(yard.length > 15);
  for (const [c, r] of yard) assert.ok(!s.obstacles.has(`${c},${r}`), `Hindernis auf ${c},${r}`);
});

// ---------- B-268: Grand-Prix-Ring, Rand-Deko (nur Optik) ----------
test('B-268 Rennstrecke: Rand-Deko nicht auf Wegkacheln, höchstens maxOverhang im Feld, Hindernisse neben dem Weg', async () => {
  const { raceDecoParts } = await import('../src/painted-race.js');
  const { PAINTED_STYLE, PAINTED_PALETTE } = await import('../src/config.js');
  const U = PAINTED_STYLE.unit, FW = COLS * U, FH = ROWS * U;
  const over = (MAPS.race.theme.painted.maxOverhang ?? PAINTED_PALETTE.maxOverhang ?? 0.3) * U;
  const path = pathTiles(MAPS.race.waypoints);
  const parts = raceDecoParts();
  assert.ok(parts.length >= 15, 'alle Teile der Vorlage');
  for (const { kind, box: [x0, y0, x1, y1] } of parts) {
    // Eindringtiefe ins Feld (0 = ganz im Rand)
    const depth = x1 <= 0 || x0 >= FW || y1 <= 0 || y0 >= FH ? 0 : Math.min(x1, FW - x0, y1, FH - y0);
    assert.ok(depth <= over, `${kind}: ${depth.toFixed(1)} px im Feld (höchstens ${over.toFixed(1)})`);
    for (const key of path) {
      const [c, r] = key.split(',').map(Number);
      const hit = Math.min(x1, (c + 1) * U) - Math.max(x0, c * U) > 0 && Math.min(y1, (r + 1) * U) - Math.max(y0, r * U) > 0;
      // Zielbogen überspannt die Ausfahrt (Vorlage: 6 px Überhang), sonst keine Deko auf dem Weg
      if (kind === 'arch') assert.ok(!hit || x1 <= 7, 'Zielbogen höchstens 7 px im Feld');
      else assert.ok(!hit, `${kind} auf Wegkachel ${key}`);
    }
  }
  const s = createGame({ mapId: 'race' });
  for (const k of s.obstacles) assert.ok(!path.has(k), `Hindernis ${k} auf dem Weg`);
});

test('B-268 Rennstrecke: dayReserve deckt alle Deko-Boxen, keine Randbäume darin, keine Burg, Zielbogen über der Ziellinie', async () => {
  const { raceDecoParts } = await import('../src/painted-race.js');
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  const { buildPaintedScene } = await import('../src/render-painted.js');
  const { RACE_DECO, RACE_TRACK } = await import('../src/config.js');
  const reserve = NM_MAPS.race.dayReserve;
  const inside = (a, b) => a[0] >= b[0] && a[1] >= b[1] && a[2] <= b[2] && a[3] <= b[3];
  const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  for (const p of raceDecoParts()) assert.ok(reserve.some((r) => inside(p.box, r)), `${p.kind} nicht in dayReserve`);
  const sc = buildPaintedScene(createGame({ mapId: 'race' }));
  for (const t of sc.trees) assert.ok(!reserve.some((r) => hit(t.box, r)), `Randbaum in der Deko (${t.x}, ${t.y})`);
  assert.equal(sc.castles.length, 0, 'keine Burg auf der Rennstrecke');
  // Ziel: Banner endet über der Wegmitte, Pfosten stehen ober- und unterhalb der Ziellinie
  const [, fy0, , fy1] = RACE_TRACK.finishLine, mid = (fy0 + fy1) / 2;
  assert.ok(RACE_DECO.arch.banner[3] < mid && RACE_DECO.arch.feet[0] < fy0 && RACE_DECO.arch.feet[1] > fy1);
});

test('B-268 Rennstrecke: Marken crowd (24 springende Köpfe) fehlen im Rasterbild, Wellenfahne kariert', async () => {
  const { raceCrowd } = await import('../src/painted-race.js');
  const { buildPaintedScene, buildPaintedSvg } = await import('../src/render-painted.js');
  const { RACE_DECO, TILE, PAINTED_STYLE } = await import('../src/config.js');
  const K = TILE / PAINTED_STYLE.unit;
  const s = createGame({ mapId: 'race' });
  const sc = buildPaintedScene(s);
  const { heads, cheer } = raceCrowd();
  assert.equal(sc.marks.crowd.length, RACE_DECO.cheer);
  assert.equal(new Set(cheer).size, cheer.length, 'keine Doppelten');
  const svg = buildPaintedSvg(s);
  const headAt = (h) => `<circle cx="${h.x}" cy="${h.y}" r="${RACE_DECO.head.r}"`;
  cheer.forEach((i, n) => {
    assert.ok(!svg.includes(headAt(heads[i])), `springender Kopf ${i} im Rasterbild`);
    assert.deepEqual(sc.marks.crowd[n], [Math.round(heads[i].x * K * 10) / 10, Math.round(heads[i].y * K * 10) / 10]);
  });
  const still = heads.filter((_, i) => !cheer.includes(i));
  assert.ok(still.every((h) => svg.includes(headAt(h))), 'ruhige Köpfe im Rasterbild');
  assert.match(svg, /<g class="flag"[^>]*>.*?fill="url\(#p-karo\)"/, 'Fahnentuch kariert');
  assert.ok(!buildPaintedSvg(createGame({ mapId: 'meadow' })).includes('race-deco'), 'Wiese ohne Renn-Deko');
});

// Grand-Prix-Ring nach dem Entwurf (30.11.): Tribüne und Ampel links, Rennleitung und Landeplatz rechts (ohne Boxengasse/Garagen, 04.12.), Mähmuster
test('Rennstrecke Entwurf: Tribüne/Ampel im linken Rand, Landeplatz rechts, Ampel nicht unter der Wellenfahne, keine Boxengasse, Startkästen, Mähmuster', async () => {
  const { raceDecoParts, raceScene } = await import('../src/painted-race.js');
  const { buildPaintedScene, buildPaintedSvg } = await import('../src/render-painted.js');
  const { RACE_DECO, RACE_TRACK, PAINTED_STYLE, TILE } = await import('../src/config.js');
  const U = PAINTED_STYLE.unit, FW = COLS * U;
  const parts = Object.fromEntries(raceDecoParts().map((p) => [p.kind, p.box]));
  for (const k of ['stand', 'lights']) assert.ok(parts[k][2] <= 0, `${k} im linken Rand`);
  // Landeplatz rechts im Canvas-Rand (Feld x >= FW, Canvas bis FW + FRAME_MARGIN), Rotor dreht ganz im Canvas
  const { FRAME_MARGIN } = await import('../src/config.js');
  const CW = FW + FRAME_MARGIN * U / TILE;
  assert.ok(parts.pad[0] >= FW - 2 && parts.pad[2] <= CW, `Landeplatz im rechten Canvas-Rand ${parts.pad}`);
  const { motionParticles } = await import('../src/render-nightmare.js');
  const rotor = motionParticles('race', false, [], buildPaintedScene(createGame({ mapId: 'race' })).marks, 'normal').find((p) => p.kind === 'spin');
  // Rotlicht und Mastfahne der Rennleitung bewegen sich nur im Canvas: beide im rechten Rand
  const mp = motionParticles('race', false, [], buildPaintedScene(createGame({ mapId: 'race' })).marks, 'normal');
  const beacon = mp.find((p) => p.kind === 'beacon'), flag = mp.find((p) => p.kind === 'flutter' && p.shape === 'karo');
  for (const [n, x] of [['Rotlicht', beacon.x + beacon.r], ['Mastfahne', flag.x]]) assert.ok(x >= COLS * TILE && x <= COLS * TILE + FRAME_MARGIN, `${n} im Canvas: ${x}`);
  assert.ok(rotor.x - rotor.blade >= COLS * TILE && rotor.x + rotor.blade <= COLS * TILE + FRAME_MARGIN, `Rotor ganz im Canvas-Rand: ${rotor.x} ± ${rotor.blade}`);
  assert.ok(parts.control[0] >= FW, 'Rennleitung im rechten Rand');
  for (const k of ['garages', 'pit']) assert.ok(!(k in parts), `${k} entfernt`);
  assert.ok(RACE_DECO.stand.cols.length >= 4 && RACE_DECO.stand.cols.length <= 5, '4–5 Spalten Köpfe');
  assert.ok(RACE_DECO.ads.x[0] > RACE_DECO.stand.box[2], 'Banden zwischen Tribüne und Feld');
  const [lx0, ly0, lx1, ly1] = RACE_DECO.lights.box;
  assert.ok(lx1 - lx0 >= 30 && ly1 - ly0 >= 70 && RACE_DECO.lights.r === 7 && RACE_DECO.lights.lamps.length === 5, 'Ampel ≥ 30 x 70, Lampen r 7');
  const s = createGame({ mapId: 'race' });
  const sc = buildPaintedScene(s);
  const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  assert.ok(sc.flags.length && sc.flags.every((fl) => !hit(fl.box, parts.lights)), 'Ampel nicht unter der Wellenfahne');
  assert.ok(!buildPaintedSvg(s).includes('race-garages') && !buildPaintedSvg(s).includes('BOXENGASSE'), 'keine Garagen, keine Boxengasse');
  assert.equal(sc.trees.length, 0, 'keine Randbäume');
  // Startplätze: geschlossene Kästen links der Startlinie, 1 und 3 oben, 2 unten
  const slots = raceScene(MAPS.race).marks.filter((m) => m.kind === 'slot');
  const line = RACE_TRACK.startLine[0] * TILE / U;
  assert.ok(slots.every((m) => m.rect[2] <= line), 'vor der Startlinie');
  assert.ok(slots[0].rect[1] < slots[1].rect[1] && slots[2].rect[1] < slots[1].rect[1], 'versetzt');
  const svg = buildPaintedSvg(s);
  assert.ok(svg.includes('id="p-mow"') && !buildPaintedSvg(createGame({ mapId: 'meadow' })).includes('p-mow'), 'Mähmuster nur auf race');
  assert.ok(svg.includes('RENNLEITUNG'));
});

// Rennleitung neu (Bauvorlage Karte-Rennstrecke-Rennleitung, Variante A): ganz im freien Streifen x 1140..1211 rechts
test('Rennleitung liegt ganz im rechten Rand', async () => {
  const { raceDecoParts } = await import('../src/painted-race.js');
  const { RACE_DECO, PAINTED_STYLE } = await import('../src/config.js');
  const FW = COLS * PAINTED_STYLE.unit, T = RACE_DECO.control;
  const [x0, , x1] = raceDecoParts().find((p) => p.kind === 'control').box;
  assert.ok(x0 >= FW && x1 <= 1212, `Rennleitung ${x0}..${x1} im Streifen ${FW}..1212`);
  assert.ok(T.x - 28.5 >= FW, `Mastfahne bis ${T.x - 28.5}`);
  assert.ok(T.beacon[0] <= 1211, `Rotlicht x ${T.beacon[0]}`);
});

test('Rennstrecke: keine Leitplanke rechts und unten', async () => {
  const { RACE_DECO } = await import('../src/config.js');
  for (const r of RACE_DECO.rails) {
    assert.ok(Math.max(r[0], r[2]) <= 1100 && Math.max(r[1], r[3]) <= 700, `Leitplanke ${r}`);
  }
});

// Grand-Prix-Ring (30.11.): Haupttribüne oben wieder da (zusätzlich zur linken), über die ganze Breite samt Seitenzonen
test('Rennstrecke: Tribüne mit Werbebanden im oberen Rand über die ganze Breite, springende Köpfe auch oben', async () => {
  const { raceDecoParts, raceCrowd } = await import('../src/painted-race.js');
  const { buildPaintedSvg } = await import('../src/render-painted.js');
  const { RACE_DECO, PAINTED_STYLE } = await import('../src/config.js');
  const FW = COLS * PAINTED_STYLE.unit;
  const top = raceDecoParts().find((p) => p.kind === 'topStand');
  assert.ok(top, 'Tribüne oben');
  assert.ok(top.box[1] < 0 && RACE_DECO.top.box[3] < 0, 'im oberen Rand');
  assert.ok(top.box[0] < -500 && top.box[2] > FW + 500, 'über die ganze Breite und in die Seitenzonen');
  const { heads, cheer } = raceCrowd();
  const up = cheer.filter((i) => heads[i].y < 0).length;
  assert.ok(up > 0 && up < RACE_DECO.cheer, 'springende Köpfe oben und links');
  const svg = buildPaintedSvg(createGame({ mapId: 'race' }));
  assert.ok(svg.includes('class="race-stand-top"') && svg.includes('class="race-stand"'), 'beide Tribünen');
  for (const t of RACE_DECO.ads.texts) assert.ok(svg.split(`>${t}<`).length - 1 >= 2, `Bande ${t} oben und links`);
});

// B-204: Albtraum Zangenangriff, Glut-Deko (glimmende Risse, Glutflecken, Pulse, Halme mit Glutpunkt) nur neben dem Weg
test('B-204 Zangenangriff Albtraum: kein Glut-Deko-Element überlappt eine Wegkachel', async () => {
  const { TILE, PAINTED_STYLE } = await import('../src/config.js');
  const { buildPaintedScene, toGame } = await import('../src/render-painted.js');
  const fork = (await import('../src/nm-maps/fork.js')).default;
  const m = MAPS.fork;
  const path = [...new Set([m.waypoints, ...(m.extraPaths || [])].flatMap((w) => [...pathTiles(w)]))].map((k) => k.split(',').map(Number));
  const onPath = ([x0, y0, x1, y1]) => path.some(([c, r]) => x0 < (c + 1) * TILE && x1 > c * TILE && y0 < (r + 1) * TILE && y1 > r * TILE);
  const sc = buildPaintedScene(createGame({ mapId: 'fork', mode: 'nightmare' }), 'nightmare');
  const GLOW = ['#ff7a1f', '#ffc23a', '#ffe58a', '#ff5a2a'];
  // Wegrisse über dem Weg: nur dunkel, ohne Glühfarbe und Weichzeichner
  const over = fork.svgOver(sc);
  for (const g of [...GLOW, 'nm-crack-soft']) assert.ok(!over.includes(g), `Wegrisse ohne ${g}`);
  // Pulse an den Glutrissen (Spiel-px, Radius aus motion)
  const r = fork.motion.find((p) => p.on === 'crack').r;
  for (const [x, y] of fork.marks(sc).crack) assert.ok(!onPath([x - r, y - r, x + r, y + r]), `Glutpuls ${x},${y} auf dem Weg`);
  // Glutflecken und glimmende Risse im Rand (Entwurfs-px -> Spiel-px)
  const K = TILE / PAINTED_STYLE.unit, under = fork.svgUnder(sc);
  for (const [, cx, cy, rx, ry] of under.matchAll(/<ellipse cx="([\d.-]+)" cy="([\d.-]+)" rx="([\d.]+)" ry="([\d.]+)"/g).map((a) => a.map(Number))) {
    assert.ok(!onPath([(cx - rx) * K, (cy - ry) * K, (cx + rx) * K, (cy + ry) * K]), `Glutfleck ${cx},${cy} auf dem Weg`);
  }
  for (const [, d] of under.matchAll(/<path d="([^"]+)"/g)) {
    const n = d.match(/[\d.-]+/g).map(Number), xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2 === 1);
    assert.ok(!onPath([Math.min(...xs) * K, Math.min(...ys) * K, Math.max(...xs) * K, Math.max(...ys) * K]), `Randriss ${d} auf dem Weg`);
  }
  // Halme mit Glutpunkt: Glühfarbe nur auf Kacheln neben dem Weg (Boxen wie dot-tuft in render-painted.js)
  let tufts = 0;
  for (const f of sc.flowers) {
    const [a, b, c] = f.colors, boxes = [];
    if (GLOW.includes(a)) boxes.push([f.x - 6, f.y - 12, f.x + 7, f.y + 1]);
    if (GLOW.includes(b)) boxes.push([f.x + 3, f.y - 4, f.x + 14, f.y + 5]);
    if (GLOW.includes(c)) boxes.push([f.x - 9, f.y + 3, f.x - 5, f.y + 7]);
    tufts += boxes.length;
    for (const bx of boxes) assert.ok(!onPath(toGame(bx)), `Glut-Halm ${f.c},${f.r} auf dem Weg`);
  }
  assert.ok(tufts > 0, 'Glut-Halme vorhanden');
});
