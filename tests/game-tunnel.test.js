// B-282: Tunnel (Karte Bergwerk, "Zwei Burgen"): Eingang oben, ein Stollen ab (9,7) teilt sich; Weg 0 kommt bei (16,7)
// heraus (Burg rechts unten), Weg 1 bei (4,10) (Burg links unten). Gegner im Stollen sind unsichtbar und von nichts
// treffbar, Effekte laufen weiter.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, spawnEnemy, mapModifiers, buildTower, canBuild, update, useAbility, inTunnel, tunnelExitWarnings, tunnelEntryWarnings, startWave } from '../src/game.js';
import { MAPS, TILE, TUNNEL, waveFor } from '../src/config.js';
import { visiblePathTiles, tunnelSpans, buildPath } from '../src/path.js';
import { visiblePieces } from '../src/render-painted.js';

const mine = () => {
  const s = createGame({ mapId: 'mine' });
  s.gold = 1e6;
  return s;
};
const OPEN = 18 * TILE; // Stollen-Öffnung (9,7) auf beiden Wegen
// Gegner auf Weg lane an Wegstrecke d festhalten (Tempo 0, viele HP)
function place(s, type, d, lane = 0) {
  const e = spawnEnemy(s, type, 1, lane);
  e.speed = 0;
  e.hp = e.maxHp = 1e6;
  e.dist = d;
  update(s, 1e-6);
  return e;
}
const tileCenter = (c, r) => ({ x: (c + 0.5) * TILE, y: (r + 0.5) * TILE });

test('B-282 Tunnel: Strecken je Weg aus tunnels/extraTunnels, gemeinsame Öffnung, zwei Ausgänge', () => {
  const s = mine();
  assert.equal(s.paths.length, 2);
  const [up, down] = [s.tunnels[0][0], s.tunnels[1][0]];
  assert.deepEqual([up.from, up.to], [OPEN, 25 * TILE]);
  assert.deepEqual([down.from, down.to], [OPEN, 26 * TILE]);
  assert.deepEqual(up.entry, tileCenter(9, 7));
  assert.deepEqual(down.entry, tileCenter(9, 7));
  assert.deepEqual(up.exit, tileCenter(16, 7));
  assert.deepEqual(down.exit, tileCenter(4, 10));
  // Karten ohne Tunnel: niemand ist je im Tunnel
  const m = createGame({ mapId: 'meadow' });
  const e = spawnEnemy(m, 'grunt', 1, 0);
  e.dist = 5 * TILE;
  assert.equal(inTunnel(m, e), false);
});

test('B-282 Tunnel: Öffnung und Ausgang sichtbar, beide Äste dazwischen versteckt', () => {
  const s = mine();
  for (const lane of [0, 1]) {
    const t = s.tunnels[lane][0];
    assert.equal(place(s, 'grunt', t.from, lane).hidden, false, `${lane}: Öffnung`);
    assert.equal(place(s, 'grunt', t.from + 1, lane).hidden, true, `${lane}: im Stollen`);
    assert.equal(place(s, 'grunt', (t.from + t.to) / 2, lane).hidden, true, `${lane}: Mitte des Asts`);
    assert.equal(place(s, 'grunt', t.to, lane).hidden, false, `${lane}: Ausgang`);
  }
});

// Mensch 04.12. (B-282 Bauvorlage): die Stollen laufen im Berg, ihre Kacheln sind Bergkacheln und damit gesperrt
test('B-282 Tunnel: Stollenkacheln im Berg gesperrt, Öffnung, Ausgänge und sichtbarer Weg gesperrt', () => {
  const s = mine();
  for (const [c, r] of [[10, 7], [15, 7], [9, 8], [9, 10], [6, 10], [5, 10]]) {
    assert.deepEqual(canBuild(s, c, r), { ok: false, reason: 'Hier steht der Berg' }, `${c},${r} Stollen im Berg`);
  }
  for (const [c, r] of [[9, 7], [16, 7], [4, 10]]) assert.equal(canBuild(s, c, r).ok, false, `${c},${r} Öffnung/Ausgang`);
  for (const [c, r] of [[9, 0], [6, 3], [16, 9], [18, 11], [4, 11], [2, 12]]) assert.equal(canBuild(s, c, r).ok, false, `${c},${r} sichtbarer Weg`);
  // Hilfsfunktion: ohne Tunnel gleich pathTiles
  assert.equal(visiblePathTiles([[0, 0], [3, 0]]).size, 4);
});

test('B-282 Berg: 57 Bergkacheln gesperrt, keine auf Weg oder Tor, Nachbarn und alte Fahnen-Kacheln frei', () => {
  const s = mine();
  assert.equal(s.obstacles.size, 57);
  for (const k of s.obstacles) {
    const [c, r] = k.split(',').map(Number);
    assert.ok(!s.blocked.has(k), `${k} liegt auf dem sichtbaren Weg oder einem Tor`);
    assert.deepEqual(canBuild(s, c, r), { ok: false, reason: 'Hier steht der Berg' }, k);
  }
  // Kacheln direkt neben dem Berg (nicht Weg) bleiben Bauplätze
  for (const [c, r] of [[11, 5], [14, 5], [8, 6], [17, 6], [17, 8], [15, 10], [15, 9], [11, 10], [3, 9], [11, 12], [6, 13]]) {
    assert.equal(canBuild(s, c, r).ok, true, `${c},${r} neben dem Berg`);
  }
  // Wellenanzeige als Gong im Rand: die alten Fahnen-Kacheln rechts neben dem Eingang sind wieder bebaubar
  for (const [c, r] of [[10, 0], [11, 0], [10, 1]]) assert.equal(canBuild(s, c, r).ok, true, `${c},${r} alte Fahne`);
});

test('B-282 Tunnel: Wege strikt abwechselnd, Spawnzeiten wie bei einem Weg', () => {
  const s = mine();
  startWave(s);
  const list = waveFor(1, 'mine');
  assert.deepEqual(s.spawnQueue.map((e) => e.lane), list.map((_, i) => i % 2));
  assert.deepEqual(s.spawnQueue.map((e) => e.at), list.map((e) => e.at), 'kein Versatz');
  for (let i = 0; i < 400 && s.spawnQueue.length; i++) update(s, 0.05);
  const lanes = s.enemies.map((e) => e.lane);
  assert.ok(lanes.includes(0) && lanes.includes(1), 'beide Wege bekommen Gegner');
});

test('B-282 Tunnel: Turm visiert Gegner im Stollen nicht an, sichtbaren daneben schon', () => {
  const s = mine();
  const hidden = place(s, 'grunt', OPEN + 1 * TILE, 0); // (10,7) im rechten Ast
  assert.ok(hidden.hidden);
  buildTower(s, 'arrow', 9, 5);
  for (let i = 0; i < 40; i++) update(s, 0.05);
  assert.equal(hidden.hp, hidden.maxHp, 'nicht getroffen');
  assert.equal(s.projectiles.length, 0, 'kein Schuss');
  const visible = place(s, 'grunt', 16 * TILE, 0); // (7,7), sichtbar
  assert.equal(visible.hidden, false);
  for (let i = 0; i < 40; i++) update(s, 0.05);
  assert.ok(visible.hp < visible.maxHp, 'sichtbarer getroffen');
  assert.equal(hidden.hp, hidden.maxHp, 'versteckter weiter unversehrt');
});

test('B-282 Tunnel: Splash der Kanone trifft den Gegner im Stollen nicht', () => {
  const s = mine();
  const visible = place(s, 'grunt', OPEN, 0); // an der Öffnung, sichtbar
  const hidden = place(s, 'grunt', OPEN + 0.3 * TILE, 1); // knapp im linken Ast
  assert.ok(hidden.hidden && !visible.hidden);
  buildTower(s, 'cannon', 9, 5);
  for (let i = 0; i < 80; i++) update(s, 0.05);
  assert.ok(visible.hp < visible.maxHp, 'Kanone hat getroffen');
  assert.equal(hidden.hp, hidden.maxHp);
});

test('B-282 Tunnel: Meteor und Kälteschock treffen den Gegner im Stollen nicht', () => {
  const s = mine();
  const visible = place(s, 'grunt', OPEN, 0);
  const hidden = place(s, 'grunt', OPEN + 0.3 * TILE, 1);
  assert.equal(useAbility(s, 'meteor', hidden.x, hidden.y).ok, true);
  assert.equal(hidden.hp, hidden.maxHp, 'Meteor verfehlt den Stollen');
  assert.ok(visible.hp < visible.maxHp, 'Meteor trifft den sichtbaren');
  assert.equal(useAbility(s, 'freeze').ok, true);
  assert.ok(!(s.time < hidden.slowUntil), 'Kälteschock wirkt nicht im Stollen');
  assert.ok(s.time < visible.slowUntil);
});

test('B-282 Tunnel: Geschoss auf einen Gegner, der im Stollen verschwindet, verfällt', () => {
  const s = mine();
  const e = place(s, 'grunt', OPEN + 2 * TILE);
  s.projectiles.push({ id: s.nextId++, towerType: 'arrow', x: e.x + 3 * TILE, y: e.y, targetId: e.id, tx: e.x, ty: e.y, speed: 100 * TILE, damage: 50 });
  update(s, 0.05);
  assert.equal(s.projectiles.length, 0);
  assert.equal(e.hp, e.maxHp);
});

test('B-282 Tunnel: Brandfläche trifft nicht im Stollen, Gift und Verlangsamung wirken weiter', () => {
  const s = mine();
  const e = place(s, 'grunt', OPEN + 2 * TILE);
  s.grounds.push({ kind: 'fire', x: e.x, y: e.y, r: TILE, until: s.time + 5, dps: 100 });
  update(s, 0.5);
  assert.equal(e.hp, e.maxHp, 'Brandfläche wirkt nicht im Stollen');
  s.grounds.length = 0;
  e.poisonStacks = 1;
  e.poisonDps = 10;
  e.poisonUntil = s.time + 2;
  update(s, 0.5);
  assert.ok(e.hp < e.maxHp, 'Gift wirkt im Stollen');
  // Verlangsamung läuft weiter: halbes Tempo im Stollen
  const g = spawnEnemy(s, 'grunt', 1, 1);
  g.dist = OPEN + 0.5 * TILE;
  g.slowFactor = 0.5;
  g.slowUntil = s.time + 10;
  update(s, 1e-6);
  assert.ok(g.hidden);
  const d0 = g.dist;
  update(s, 1);
  assert.ok(Math.abs(g.dist - d0 - g.speed * TILE * 0.5) < 1e-6, 'halbes Tempo');
  assert.ok(g.hidden);
});

test('B-282 Tunnel: Flieger nehmen den Stollen auch und sind dort nicht treffbar', () => {
  const s = mine();
  const bat = place(s, 'bat', OPEN + 1 * TILE);
  assert.equal(bat.hidden, true);
  buildTower(s, 'arrow', 9, 5);
  for (let i = 0; i < 40; i++) update(s, 0.05);
  assert.equal(bat.hp, bat.maxHp);
});

test('B-282 Tunnel: Austritt je Weg am eigenen Ausgang nach Astlänge / Tempo', () => {
  for (const [lane, exit] of [[0, tileCenter(16, 7)], [1, tileCenter(4, 10)]]) {
    const s = mine();
    const t = s.tunnels[lane][0];
    const e = spawnEnemy(s, 'grunt', 1, lane);
    e.dist = t.from + 1;
    update(s, 1e-6);
    assert.ok(e.hidden);
    const dt = 0.01;
    let time = 0;
    while (e.hidden && time < 60) { update(s, dt); time += dt; }
    const expected = (t.to - t.from - 1) / (e.speed * TILE);
    assert.ok(Math.abs(time - expected) <= dt + 1e-9, `${lane}: Dauer ${time} statt ${expected}`);
    assert.ok(Math.hypot(e.x - exit.x, e.y - exit.y) <= e.speed * TILE * dt + 1e-6, `${lane}: am Ausgang`);
  }
});

test('B-282 Tunnel: Ausgangs-Warnung kurz vor dem Austritt, am Ausgang des jeweiligen Wegs', () => {
  const s = mine();
  const [up, down] = [s.tunnels[0][0], s.tunnels[1][0]];
  const e = spawnEnemy(s, 'grunt', 1, 0);
  const v = e.speed * TILE;
  e.dist = up.to - v * (TUNNEL.warnTime + 0.3);
  update(s, 1e-6);
  assert.deepEqual(tunnelExitWarnings(s), [], 'noch zu früh');
  e.dist = up.to - v * (TUNNEL.warnTime - 0.1);
  assert.deepEqual(tunnelExitWarnings(s), [{ x: up.exit.x, y: up.exit.y }], 'rechts');
  const e2 = spawnEnemy(s, 'grunt', 1, 0);
  e2.dist = up.to - v * 0.1;
  assert.equal(tunnelExitWarnings(s).length, 1, 'je Ausgang einmal');
  const f = spawnEnemy(s, 'grunt', 1, 1);
  f.dist = down.to - v * 0.2;
  assert.deepEqual(tunnelExitWarnings(s), [{ x: up.exit.x, y: up.exit.y }, { x: down.exit.x, y: down.exit.y }], 'rechts und links');
  e.dist = e2.dist = up.to; // rechts ausgetreten
  assert.deepEqual(tunnelExitWarnings(s), [{ x: down.exit.x, y: down.exit.y }], 'nur noch links');
});

// B-283: Eingang zeigt den Eintritt an (Tor glüht und staubt): ab warnTime s davor bis warnTime s danach, je Eingang einmal
test('B-283 Tunnel: Eingangs-Anzeige rund um den Eintritt, je Eingang einmal, eingefroren keine', () => {
  const s = mine();
  const up = s.tunnels[0][0], down = s.tunnels[1][0];
  const e = spawnEnemy(s, 'grunt', 1, 0);
  const v = e.speed * TILE;
  e.dist = up.from - v * (TUNNEL.warnTime + 0.3);
  update(s, 1e-6);
  assert.deepEqual(tunnelEntryWarnings(s), [], 'noch zu früh');
  e.dist = up.from - v * (TUNNEL.warnTime - 0.1);
  assert.deepEqual(tunnelEntryWarnings(s), [{ x: up.entry.x, y: up.entry.y }], 'kurz vor dem Eintritt');
  e.dist = up.from + v * (TUNNEL.warnTime - 0.1);
  assert.deepEqual(tunnelEntryWarnings(s), [{ x: up.entry.x, y: up.entry.y }], 'kurz danach');
  const f = spawnEnemy(s, 'grunt', 1, 1);
  f.dist = down.from;
  assert.equal(tunnelEntryWarnings(s).length, up.entry.x === down.entry.x && up.entry.y === down.entry.y ? 1 : 2, 'je Eingang einmal');
  f.hp = 0;
  e.dist = up.from + v * (TUNNEL.warnTime + 0.3);
  assert.deepEqual(tunnelEntryWarnings(s), [], 'längst drin');
  e.dist = up.from;
  e.frozenUntil = s.time + 1;
  assert.deepEqual(tunnelEntryWarnings(s), [], 'eingefroren');
});

test('B-282 Tunnel: gemalter Weg spart die Stollen aus (Teilstücke bis zur Öffnung bzw. ab dem Ausgang)', () => {
  const w = MAPS.mine.waypoints;
  assert.deepEqual(visiblePieces(w, MAPS.mine.tunnels), [w.slice(0, 5), w.slice(5)]);
  const w1 = MAPS.mine.extraPaths[0];
  assert.deepEqual(visiblePieces(w1, MAPS.mine.extraTunnels[0]), [w1.slice(0, 5), w1.slice(6)]);
  assert.equal(tunnelSpans(buildPath(w, TILE), MAPS.mine.tunnels)[0].points.length, 2, 'rechter Ast gerade (9,7) -> (16,7)');
  assert.equal(tunnelSpans(buildPath(w1, TILE), MAPS.mine.extraTunnels[0])[0].points.length, 3, 'linker Ast mit Knick (9,7) -> (9,10) -> (4,10)');
});

test('B-282 Zwei Burgen: Durchbruch an beiden Ausgängen kostet dieselben Leben', () => {
  const s = mine();
  const lives = s.lives;
  const ends = s.paths.map((p) => p.points.at(-1));
  assert.ok(ends[0].x > 0 && ends[1].x < 0, 'Ausgang rechts und links');
  const a = spawnEnemy(s, 'grunt', 1, 0);
  a.dist = s.paths[0].length - 1;
  update(s, 0.05);
  assert.equal(s.lives, lives - a.leak, 'Burg rechts');
  const b = spawnEnemy(s, 'grunt', 1, 1);
  b.dist = s.paths[1].length - 1;
  update(s, 0.05);
  assert.equal(s.lives, lives - a.leak - b.leak, 'Burg links');
  assert.equal(s.enemies.length, 0);
});

// B-282 Nachtrag (Spieltest): Bergwerk hat langsamere Gegner mit weniger Leben; andere Karten unverändert
test('Bergwerk: Gegner mit 0.8x Leben und 0.8x Tempo gegenüber der Wiese', () => {
  for (const type of ['grunt', 'tank', 'runner']) {
    const a = spawnEnemy(createGame({ mapId: 'meadow' }), type, 10, 0);
    const b = spawnEnemy(createGame({ mapId: 'mine' }), type, 10, 0);
    assert.ok(Math.abs(b.maxHp - a.maxHp * 0.8) <= 1, type); // Rundung
    assert.ok(Math.abs(b.speed - a.speed * 0.8) < 1e-9, type);
  }
  assert.equal(mapModifiers('mine').enemyHp, 0.8);
  for (const id of Object.keys(MAPS)) {
    if (id !== 'mine') assert.equal(mapModifiers(id).enemyHp, 1, id);
  }
});
