// B-394: Albtraum mit Fluch (Wiese, Nebel): eigener Schalter, Werte, Medaillen, Knopf auf der Ort-Tafel
import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, towerStats, buildRange, buildTower, spawnEnemy, curseMedalFor, curseReachable, maxLives, useAbility, startWave } from '../src/game.js';
import { CURSES, CURSE_MEDALS, MAPS, TOWER_TYPES, START_LIVES, PROGRESS_KEY } from '../src/config.js';
import { emptyProgress, recordResult, curseMedal, curseOffered, sanitizeProgress, loadProgress, saveProgress, isMapWon } from '../src/progress.js';
import { worldCardHtml, curseSelectOptions, parseMapSelectValue } from '../src/screens.js';
import { curseGoalView, curseMissedText, curseNoteText } from '../src/hud.js';
import { freeTileNearPath } from './helpers.js';

const fog = CURSES.fog;
const cursed = (opts = {}) => createGame({ mapId: 'meadow', curse: true, ...opts });
const won = (p, mode = 'normal') => recordResult(p, { mapId: 'meadow', status: 'won', wave: 12, lives: START_LIVES, mode });

test('Startwerte: Reichweite 20 % kleiner, 20 % mehr Leben, 10 Leben, nur die Wiese', () => {
  assert.deepEqual([fog.towerRange, fog.enemyHp, fog.lives], [0.8, 1.2, 10]);
  assert.deepEqual(Object.keys(MAPS).filter((id) => MAPS[id].curse), ['meadow']);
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
  const s = createGame({ mapId: 'ice', curse: true });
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
  assert.equal(useAbility(s, 'meteor', 100, 100).ok, true);
  assert.equal(curseReachable(s), 2);
  s.status = 'won';
  assert.equal(curseMedalFor(s), 2);
});

test('Anzeige nennt die noch erreichbare Medaille und was dafür nötig ist', () => {
  assert.deepEqual([3, 2, 1].map((t) => curseGoalView(t).text), ['Gold: alle Leben, keine Fähigkeit', 'Silber: alle Leben behalten', 'Bronze: gewinnen']);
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
  for (const bad of [{ meadow: 4 }, { meadow: 'x' }, { ice: 1 }, []]) assert.equal(sanitizeProgress({ maps: {}, cursed: bad }).cursed, undefined);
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
    assert.equal(curseOffered(p, 'ice'), false);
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
  assert.deepEqual(opts.map((o) => o.value), ['meadow:curse', 'meadow:nightmare:curse']);
  for (const o of opts) assert.deepEqual(parseMapSelectValue(o.value), { mapId: o.mapId, mode: o.mode, curse: true });
});

test('Schild im Spiel erklärt den Fluch mit den Zahlen aus config.js', () => {
  assert.deepEqual(curseNoteText('fog'), { title: 'Fluch Nebel:', text: 'Reichweite −20 %, Gegner +20 % Leben' });
});
