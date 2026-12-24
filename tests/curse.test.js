// B-394: Albtraum mit Fluch (Wiese, Nebel): eigener Schalter, Werte, Medaillen, Knopf auf der Ort-Tafel
import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, towerStats, buildRange, buildTower, sellTower, canBuild, update, spawnEnemy, curseMedalFor, curseReachable, maxLives, useAbility, startWave } from '../src/game.js';
import { CURSES, CURSE_MEDALS, MAPS, TOWER_TYPES, START_LIVES, PROGRESS_KEY } from '../src/config.js';
import { emptyProgress, recordResult, curseMedal, curseOffered, sanitizeProgress, loadProgress, saveProgress, isMapWon } from '../src/progress.js';
import { worldCardHtml, curseSelectOptions, parseMapSelectValue } from '../src/screens.js';
import { curseMissedText, curseNoteText } from '../src/hud.js';
import { freeTileNearPath, meteorHit } from './helpers.js';

const fog = CURSES.fog;
const cursed = (opts = {}) => createGame({ mapId: 'meadow', curse: true, ...opts });
const won = (p, mode = 'normal') => recordResult(p, { mapId: 'meadow', status: 'won', wave: 12, lives: START_LIVES, mode });

test('Startwerte Nebel: Reichweite 20 % kleiner, 20 % mehr Leben, 10 Leben', () => {
  assert.deepEqual([fog.towerRange, fog.enemyHp, fog.lives], [0.8, 1.2, 10]);
  const byCurse = {};
  for (const [id, m] of Object.entries(MAPS)) if (m.curse) (byCurse[m.curse] ??= []).push(id);
  assert.deepEqual(byCurse, { fog: ['meadow', 'coast'], frost: ['ice', 'mine'], limit: ['fork', 'race'], heat: ['volcano', 'manta', 'caravan'], revive: ['pirates', 'graveyard'] });
});

test('Fluch wirkt in beiden Akten und ändert den Modus nicht; ohne Schalter bleibt alles wie bisher', () => {
  for (const mode of ['normal', 'nightmare']) {
    const plain = createGame({ mapId: 'meadow', mode });
    const s = cursed({ mode });
    assert.equal(s.mode, plain.mode);
    assert.equal(s.curse, 'fog');
    assert.equal(plain.curse, null);
    assert.equal(s.lives, fog.lives);
    assert.equal(maxLives(s), fog.lives);
    assert.equal(plain.lives, START_LIVES);
    const a = spawnEnemy(plain, 'grunt', 3, null, null);
    const b = spawnEnemy(s, 'grunt', 3, null, null);
    assert.ok(Math.abs(b.maxHp - a.maxHp * fog.enemyHp) <= 1, `${b.maxHp} zu ${a.maxHp}`);
  }
});

test('Reichweite: gebauter Turm, Ausbaustufen und Bau-Vorschau 20 % kleiner', () => {
  const s = cursed();
  for (const type of Object.keys(TOWER_TYPES)) {
    assert.equal(buildRange(type, s.modifiers), TOWER_TYPES[type].range * fog.towerRange);
    for (const level of [1, 2, 3]) assert.equal(towerStats({ type, level }, s.modifiers).range, towerStats({ type, level }, {}).range * fog.towerRange);
  }
});

test('Karte ohne Fluch ignoriert den Schalter', () => {
  const s = createGame({ mapId: 'xmas', curse: true });
  assert.equal(s.curse, null);
  assert.equal(s.lives, START_LIVES);
});

test('Medaille: Bronze gewonnen, Silber ohne Lebensverlust, Gold zusätzlich ohne Fähigkeiten', () => {
  const s = cursed();
  assert.equal(curseMedalFor(s), 0);
  s.status = 'won';
  assert.equal(curseMedalFor(s), 3);
  s.track = { ...s.track, livesLost: 1 };
  assert.equal(curseMedalFor(s), 1);
  s.status = 'lost';
  assert.equal(curseMedalFor(s), 0);
  const plain = createGame({ mapId: 'meadow' });
  plain.status = 'won';
  assert.equal(curseMedalFor(plain), 0);
});

test('Medaille: eine eingesetzte Fähigkeit kostet Gold, Silber bleibt', () => {
  const s = cursed();
  buildTower(s, 'arrow', ...freeTileNearPath(s));
  startWave(s);
  assert.equal(meteorHit(s, 100, 100).ok, true);
  assert.equal(curseReachable(s), 2);
  s.status = 'won';
  assert.equal(curseMedalFor(s), 2);
});

test('Meldung, wenn eine Medaille außer Reichweite gerät', () => {
  assert.equal(curseMissedText(2), 'Gold verpasst – Silber ist noch möglich');
  assert.equal(curseMissedText(1), 'Silber verpasst – Bronze ist noch möglich');
});

test('Spielende im Fluch: nur die Medaille, sie wird nie schlechter, Akt-Stände bleiben', () => {
  const p = emptyProgress();
  won(p);
  const before = structuredClone({ maps: p.maps, nightmare: p.nightmare });
  const end = (status, medal, mode = 'normal') => recordResult(p, { mapId: 'meadow', status, wave: 99, mode, curse: 'fog', medal });
  assert.equal(end('lost', 0).newMedal, 0);
  assert.equal(curseMedal(p, 'meadow'), 0);
  assert.equal(end('won', 2, 'nightmare').newMedal, 2);
  assert.equal(end('won', 1).newMedal, 0);
  assert.equal(curseMedal(p, 'meadow'), 2);
  assert.equal(end('won', 3).newMedal, 3);
  assert.deepEqual({ maps: p.maps, nightmare: p.nightmare }, before);
});

test('Speichern und Laden: Medaille bleibt, Unsinn fällt weg, altes Albtraum-Gold zählt als Goldmedaille', () => {
  const store = new Map();
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  saveProgress(storage, { maps: {}, cursed: { meadow: 1 } });
  assert.ok(store.get(PROGRESS_KEY).includes('cursed'));
  assert.equal(curseMedal(loadProgress(storage), 'meadow'), 1);
  for (const bad of [{ meadow: 4 }, { meadow: 'x' }, { xmas: 1 }, []]) assert.equal(sanitizeProgress({ maps: {}, cursed: bad }).cursed, undefined);
  const old = sanitizeProgress({ maps: {}, nightmare: { meadow: { bestWave: 12, badge: 3 } } });
  assert.equal(curseMedal(old, 'meadow'), CURSE_MEDALS.length);
  assert.equal(curseMedal(sanitizeProgress({ maps: {}, nightmare: { meadow: { bestWave: 12, badge: 2 } } }), 'meadow'), 0);
});

test('Knopf erst nach dem ersten Sieg (Akt I oder II), nur auf Karten mit Fluch', () => {
  assert.equal(curseOffered(emptyProgress(), 'meadow'), false);
  for (const mode of ['normal', 'nightmare']) {
    const p = emptyProgress();
    won(p, mode);
    assert.ok(isMapWon(p, 'meadow', mode === 'nightmare' ? 2 : 1));
    assert.equal(curseOffered(p, 'meadow'), true);
    assert.equal(curseOffered(p, 'xmas'), false);
  }
  assert.equal(curseOffered(emptyProgress(), 'meadow', true), true, 'Testseite');
});

test('Ort-Tafel nennt den Fluch, zeigt Knopf und Medaille; ohne Angebot nichts davon', () => {
  const card = { id: 'meadow', act: 1, name: 'Wiese', sub: '', won: true, state: '', line: '', open: true, play: 'Spielen' };
  assert.doesNotMatch(worldCardHtml(card), /book-curse/);
  const html = worldCardHtml({ ...card, curse: { ...fog, medal: 0 } });
  assert.match(html, /Albtraum-Fluch Nebel/);
  assert.match(html, /book-curse/);
  assert.equal(html.match(/, offen/g).length, 3, 'drei leere Plätze');
  const silver = worldCardHtml({ ...card, curse: { ...fog, medal: 2 } });
  assert.match(silver, /Silber: alle Leben behalten"/);
  assert.match(silver, /Gold: alle Leben, keine Fähigkeit, offen/);
});

test('Testseite: Kartenauswahl bietet den Albtraum mit Fluch in beiden Looks an', () => {
  const opts = curseSelectOptions();
  assert.deepEqual(opts.slice(0, 2).map((o) => o.value), ['meadow:curse', 'meadow:nightmare:curse']);
  assert.equal(opts.length, 2 * Object.values(MAPS).filter((m) => m.curse).length);
  for (const o of opts) assert.deepEqual(parseMapSelectValue(o.value), { mapId: o.mapId, mode: o.mode, curse: true });
});

test('Schild im Spiel erklärt den Fluch mit den Zahlen aus config.js', () => {
  assert.deepEqual(curseNoteText('fog'), { title: 'Fluch Nebel:', text: 'Reichweite −20 %, Gegner +20 % Leben' });
});

const onMap = (mapId) => {
  const s = createGame({ mapId, curse: true });
  s.gold = 100000;
  return s;
};
const freeTiles = (s, n) => {
  const list = [];
  for (let r = 0; r < 14 && list.length < n; r++) for (let c = 0; c < 20 && list.length < n; c++) if (canBuild(s, c, r).ok) list.push([c, r]);
  return list;
};
const run = (s, seconds) => { for (let i = 0; i < seconds * 20; i++) update(s, 0.05); };

test('Wiedergänger: steht einmal mit wenig Leben wieder auf, Gold erst beim zweiten Tod, Bosse nie', () => {
  const s = onMap('graveyard');
  s.waveActive = true;
  s.wave = 3;
  const e = spawnEnemy(s, 'grunt', 3);
  e.dist = 200;
  const gold = s.gold;
  e.hp = 0;
  update(s, 0.001);
  update(s, 0.001);
  assert.equal(s.enemies.length, 0);
  assert.equal(s.risers.length, 1);
  assert.equal(s.gold, gold);
  assert.equal(s.waveActive, true, 'Welle wartet auf die Wiederkehr');
  run(s, CURSES.revive.delay + 0.1);
  const [back] = s.enemies;
  assert.equal(back.hp <= Math.round(e.maxHp * CURSES.revive.hpShare), true);
  assert.equal(back.dist >= 200, true, 'an der Todesstelle');
  back.hp = 0;
  run(s, CURSES.revive.delay + 0.1);
  assert.equal(s.risers.length, 0);
  assert.equal(s.enemies.length, 0);
  assert.equal(s.kills, 1);
  const boss = spawnEnemy(s, 'boss', 3);
  boss.hp = 0;
  s.waveActive = true;
  update(s, 0.05);
  assert.equal(s.risers.length, 0);
});

test('Frost: während der Welle friert reihum je ein Turm ein und taut wieder auf', () => {
  const s = onMap('ice');
  for (const [c, r] of freeTiles(s, 2)) assert.equal(buildTower(s, 'arrow', c, r).ok, true);
  const [a, b] = s.towers;
  const tick = () => { s.spawnQueue = [{ type: 'grunt', at: 1e9 }]; s.waveActive = true; };
  const wait = (sec) => { for (let i = 0; i < sec * 20; i++) { tick(); update(s, 0.05); } };
  wait(CURSES.frost.interval + 0.1);
  assert.deepEqual([a.frosted === true, b.frosted === true], [true, false]);
  assert.equal(a.stunned > 0, true);
  wait(CURSES.frost.interval);
  assert.deepEqual([a.frosted, b.frosted], [false, true]);
});

test('Gluthitze: Nachbartürme schießen langsamer, nach dem Verkauf wieder normal', () => {
  const s = onMap('manta');
  const tiles = freeTiles(s, 200);
  const [c, r] = tiles.find(([x, y]) => tiles.some(([u, v]) => u === x + 1 && v === y));
  const first = buildTower(s, 'arrow', c, r).tower;
  assert.equal(first.overheated, false);
  const second = buildTower(s, 'arrow', c + 1, r).tower;
  assert.deepEqual([first.overheated, second.overheated], [true, true]);
  assert.equal(towerStats(first, s.modifiers).rate, TOWER_TYPES.arrow.rate * CURSES.heat.overheat);
  sellTower(s, second.id);
  assert.equal(first.overheated, false);
});

test('Wenige Hände: nach dem Höchstmaß ist kein Bauplatz mehr erlaubt, ohne Fluch schon', () => {
  const s = onMap('fork');
  const tiles = freeTiles(s, CURSES.limit.maxTowers + 1);
  for (const [c, r] of tiles.slice(0, -1)) assert.equal(buildTower(s, 'arrow', c, r).ok, true);
  const [c, r] = tiles.at(-1);
  assert.match(buildTower(s, 'arrow', c, r).reason, /höchstens 14 Türme/);
  assert.equal(curseNoteText('limit', s.towers.length).text, 'Türme 14/14, Gegner +10 % Leben');
  sellTower(s, s.towers[0].id);
  assert.equal(buildTower(s, 'arrow', c, r).ok, true);
  const plain = createGame({ mapId: 'fork' });
  assert.equal(canBuild(plain, c, r).ok, true);
});
