// B-282: Tunnel (Karte Bergwerk): Gegner im Stollen sind unsichtbar und von nichts treffbar, Effekte laufen weiter
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, spawnEnemy, buildTower, canBuild, update, useAbility, inTunnel, tunnelExitWarnings } from '../src/game.js';
import { MAPS, TILE, TUNNEL } from '../src/config.js';
import { visiblePathTiles, tunnelSpans, buildPath } from '../src/path.js';
import { visiblePieces } from '../src/render-painted.js';

const mine = () => {
  const s = createGame({ mapId: 'mine' });
  s.gold = 1e6;
  return s;
};
// Tunnel A: (9,4) -> (9,11), läuft unter dem sichtbaren Wegstück in Zeile 7 durch (Kreuzung 9,7)
const spanA = (s) => s.tunnels[0][0];
// Gegner an Wegstrecke d festhalten (Tempo 0, viele HP)
function place(s, type, d) {
  const e = spawnEnemy(s, type, 1, 0);
  e.speed = 0;
  e.hp = e.maxHp = 1e6;
  e.dist = d;
  update(s, 1e-6);
  return e;
}
const tileCenter = (c, r) => ({ x: (c + 0.5) * TILE, y: (r + 0.5) * TILE });

test('B-282 Tunnel: Strecken aus MAPS.mine.tunnels, Ein-/Ausgang an den Wegpunkten', () => {
  const s = mine();
  assert.equal(s.tunnels[0].length, 2);
  const a = spanA(s);
  assert.equal(a.from, 12 * TILE);
  assert.equal(a.to, 19 * TILE);
  assert.deepEqual(a.entry, tileCenter(9, 4));
  assert.deepEqual(a.exit, tileCenter(9, 11));
  // Karten ohne Tunnel: niemand ist je im Tunnel
  const m = createGame({ mapId: 'meadow' });
  const e = spawnEnemy(m, 'grunt', 1, 0);
  e.dist = 5 * TILE;
  assert.equal(inTunnel(m, e), false);
});

test('B-282 Tunnel: Ein- und Ausgang selbst sind sichtbar, dazwischen versteckt', () => {
  const s = mine();
  const a = spanA(s);
  assert.equal(place(s, 'grunt', a.from).hidden, false, 'Eingang');
  assert.equal(place(s, 'grunt', a.from + 1).hidden, true, 'im Stollen');
  assert.equal(place(s, 'grunt', a.to).hidden, false, 'Ausgang');
});

test('B-282 Tunnel: Bauen über Stollenkacheln erlaubt, Ein-/Ausgang und sichtbarer Weg (auch Kreuzung) gesperrt', () => {
  const s = mine();
  for (const [c, r] of [[9, 5], [9, 6], [9, 8], [9, 10], [14, 8], [14, 11]]) assert.equal(canBuild(s, c, r).ok, true, `${c},${r} Stollen`);
  for (const [c, r] of [[9, 4], [9, 11], [14, 7], [14, 12]]) assert.equal(canBuild(s, c, r).ok, false, `${c},${r} Öffnung`);
  assert.equal(canBuild(s, 9, 7).ok, false, 'Kreuzung: sichtbarer Weg über dem Stollen');
  assert.equal(canBuild(s, 5, 2).ok, false, 'sichtbarer Weg');
  // Hilfsfunktion: ohne Tunnel gleich pathTiles
  assert.equal(visiblePathTiles([[0, 0], [3, 0]]).size, 4);
});

test('B-282 Tunnel: Turm visiert Gegner im Stollen nicht an, an der Kreuzung nur den sichtbaren', () => {
  const s = mine();
  const a = spanA(s);
  const hidden = place(s, 'grunt', a.from + 3 * TILE); // unter der Kreuzung (9,7)
  assert.ok(hidden.hidden);
  assert.deepEqual({ x: hidden.x, y: hidden.y }, tileCenter(9, 7));
  buildTower(s, 'arrow', 10, 6);
  for (let i = 0; i < 40; i++) update(s, 0.05);
  assert.equal(hidden.hp, hidden.maxHp, 'nicht getroffen');
  assert.equal(s.projectiles.length, 0, 'kein Schuss');
  // sichtbarer Gegner auf derselben Kachel (Zeile 7): nur er wird beschossen
  const visible = place(s, 'grunt', 33 * TILE);
  assert.deepEqual({ x: visible.x, y: visible.y }, tileCenter(9, 7));
  assert.equal(visible.hidden, false);
  for (let i = 0; i < 40; i++) update(s, 0.05);
  assert.ok(visible.hp < visible.maxHp, 'sichtbarer getroffen');
  assert.equal(hidden.hp, hidden.maxHp, 'versteckter weiter unversehrt');
});

test('B-282 Tunnel: Splash der Kanone trifft den Gegner im Stollen nicht', () => {
  const s = mine();
  const hidden = place(s, 'grunt', spanA(s).from + 3 * TILE);
  const visible = place(s, 'grunt', 33 * TILE); // gleiche Stelle, sichtbar
  buildTower(s, 'cannon', 10, 6);
  for (let i = 0; i < 80; i++) update(s, 0.05);
  assert.ok(visible.hp < visible.maxHp, 'Kanone hat getroffen');
  assert.equal(hidden.hp, hidden.maxHp);
});

test('B-282 Tunnel: Meteor und Kälteschock treffen den Gegner im Stollen nicht', () => {
  const s = mine();
  const hidden = place(s, 'grunt', spanA(s).from + 3 * TILE);
  const visible = place(s, 'grunt', 33 * TILE);
  assert.equal(useAbility(s, 'meteor', hidden.x, hidden.y).ok, true);
  assert.equal(hidden.hp, hidden.maxHp, 'Meteor verfehlt den Stollen');
  assert.ok(visible.hp < visible.maxHp, 'Meteor trifft den sichtbaren');
  assert.equal(useAbility(s, 'freeze').ok, true);
  assert.ok(!(s.time < hidden.slowUntil), 'Kälteschock wirkt nicht im Stollen');
  assert.ok(s.time < visible.slowUntil);
});

test('B-282 Tunnel: Geschoss auf einen Gegner, der im Stollen verschwindet, verfällt', () => {
  const s = mine();
  const e = place(s, 'grunt', spanA(s).from + 2 * TILE);
  s.projectiles.push({ id: s.nextId++, towerType: 'arrow', x: e.x + 3 * TILE, y: e.y, targetId: e.id, tx: e.x, ty: e.y, speed: 100 * TILE, damage: 50 });
  update(s, 0.05);
  assert.equal(s.projectiles.length, 0);
  assert.equal(e.hp, e.maxHp);
});

test('B-282 Tunnel: Brandfläche trifft nicht im Stollen, Gift und Verlangsamung wirken weiter', () => {
  const s = mine();
  const a = spanA(s);
  const e = place(s, 'grunt', a.from + 2 * TILE);
  s.grounds.push({ kind: 'fire', x: e.x, y: e.y, r: TILE, until: s.time + 5, dps: 100 });
  update(s, 0.5);
  assert.equal(e.hp, e.maxHp, 'Brandfläche wirkt nicht im Stollen');
  s.grounds.length = 0;
  // Gift läuft weiter
  e.poisonStacks = 1;
  e.poisonDps = 10;
  e.poisonUntil = s.time + 2;
  update(s, 0.5);
  assert.ok(e.hp < e.maxHp, 'Gift wirkt im Stollen');
  // Verlangsamung läuft weiter: halbes Tempo im Stollen
  const g = spawnEnemy(s, 'grunt', 1, 0);
  g.dist = a.from + 0.5 * TILE;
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
  const bat = place(s, 'bat', spanA(s).from + 2 * TILE);
  assert.equal(bat.hidden, true);
  buildTower(s, 'arrow', 10, 6);
  for (let i = 0; i < 40; i++) update(s, 0.05);
  assert.equal(bat.hp, bat.maxHp);
});

test('B-282 Tunnel: Austritt am Ausgang nach Tunnellänge / Tempo, auf der anderen Seite des Wegs', () => {
  const s = mine();
  const a = spanA(s);
  const e = spawnEnemy(s, 'grunt', 1, 0);
  e.dist = a.from + 1;
  update(s, 1e-6);
  assert.ok(e.hidden);
  const dt = 0.01;
  let t = 0;
  while (e.hidden && t < 60) { update(s, dt); t += dt; }
  const expected = (a.to - a.from - 1) / (e.speed * TILE);
  assert.ok(Math.abs(t - expected) <= dt + 1e-9, `Dauer ${t} statt ${expected}`);
  assert.ok(Math.hypot(e.x - a.exit.x, e.y - a.exit.y) <= e.speed * TILE * dt + 1e-6, 'am Ausgang (9,11)');
  assert.ok(e.y > tileCenter(9, 7).y, 'unterhalb des Wegs in Zeile 7');
});

test('B-282 Tunnel: Ausgangs-Warnung kurz vor dem Austritt', () => {
  const s = mine();
  const a = spanA(s);
  const e = spawnEnemy(s, 'grunt', 1, 0);
  const v = e.speed * TILE;
  e.dist = a.to - v * (TUNNEL.warnTime + 0.3);
  update(s, 1e-6);
  assert.deepEqual(tunnelExitWarnings(s), [], 'noch zu früh');
  e.dist = a.to - v * (TUNNEL.warnTime - 0.1);
  assert.deepEqual(tunnelExitWarnings(s), [{ x: a.exit.x, y: a.exit.y }]);
  const e2 = spawnEnemy(s, 'grunt', 1, 0);
  e2.dist = a.to - v * 0.1;
  assert.equal(tunnelExitWarnings(s).length, 1, 'je Ausgang einmal');
  e.dist = e2.dist = a.to; // ausgetreten
  assert.deepEqual(tunnelExitWarnings(s), []);
});

test('B-282 Tunnel: gemalter Weg spart die Stollen aus (Teilstücke bis zu den Öffnungen)', () => {
  const w = MAPS.mine.waypoints;
  const pieces = visiblePieces(w, MAPS.mine.tunnels);
  assert.deepEqual(pieces, [w.slice(0, 3), w.slice(3, 7), w.slice(7)]);
  const spans = tunnelSpans(buildPath(w, TILE), MAPS.mine.tunnels);
  assert.equal(spans[1].points.length, 2);
});
