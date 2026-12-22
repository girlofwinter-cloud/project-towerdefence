// Randfälle zum Albtraum-Paket (B-182 bis B-187), ergänzt vom Tester: alte/kaputte Spielstände,
// Abzeichen nie schlechter, Gold-Bedingungen über Verkauf hinweg, Kosmetik nur wenn frei, Musik-Rückfall.
import { test } from 'node:test';
import { NIGHTMARE as SURCHARGE } from '../src/config.js';
SURCHARGE.active = true; // B-394: die Albtraum-Aufschläge sind im Spiel aus; diese Datei prüft sie weiterhin
import assert from 'node:assert/strict';
import { createGame, buildTower, sellTower, useAbility, checkGoldCondition, maxLives } from '../src/game.js';
import { NIGHTMARE, GOLD_CONDITIONS, PROGRESS_KEY, MAX_WAVES, SOUND, WORLD_ROUTE } from '../src/config.js';
import {
  loadProgress, sanitizeProgress, recordResult, isNightmareUnlocked, nightmareRoute, nightmareProgress, mapProgress, MAP_ORDER,
} from '../src/progress.js';
import { activeCosmetics, isGoldTowersUnlocked, setNightLook } from '../src/cosmetics.js';
import { pickMusicUrl, musicUrl, nightmareMusicUrl } from '../src/sound-events.js';
import { freeTileNearPath } from './helpers.js';

const storage = (raw) => ({ getItem: (k) => (k === PROGRESS_KEY ? raw : null), setItem() {} });
const allStars = () => ({ maps: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])) });

test('Randfall: alte und kaputte Spielstände laden ohne Fehler', () => {
  const raws = [
    JSON.stringify({ maps: { meadow: { bestWave: 20, stars: 3 } } }), // alt, ohne nightmare/cosmetics
    JSON.stringify({ maps: {}, nightmare: 'x', cosmetics: [1, 2] }),
    JSON.stringify({ maps: {}, nightmare: [1], cosmetics: { night: 'ja', goldTowers: 'ja' } }),
    JSON.stringify({ maps: {}, nightmare: { meadow: null, ice: 5, fork: { badge: 3 }, mars: { bestWave: 20, badge: 3 } } }),
    JSON.stringify({ maps: {}, nightmare: { meadow: { bestWave: 20, badge: 99 }, ice: { bestWave: 20, badge: -2 }, fork: { bestWave: 'x', badge: 3 } } }),
    '{"maps":{},"nightmare":{"__proto__":{"bestWave":20,"badge":3}},"cosmetics":{"night":{"__proto__":true,"mars":true}}}',
    JSON.stringify({ maps: {}, nightmare: { meadow: { bestWave: Infinity, badge: NaN } } }),
    'null', '42', '{kaputt',
  ];
  for (const raw of raws) {
    const p = loadProgress(storage(raw));
    assert.equal(typeof p, 'object', raw);
    assert.doesNotThrow(() => { for (const id of MAP_ORDER) activeCosmetics(p, id); }, raw);
    for (const id of MAP_ORDER) assert.ok([undefined, 1, 2, 3].includes(nightmareProgress(p, id).badge), raw);
  }
  const clamped = sanitizeProgress({ maps: {}, nightmare: { meadow: { bestWave: 20, badge: 99 }, ice: { bestWave: 20, badge: -2 }, fork: { badge: 3 } } });
  assert.equal(nightmareProgress(clamped, 'meadow').badge, 3, 'Abzeichen auf Gold begrenzt');
  assert.equal(nightmareProgress(clamped, 'ice').badge, undefined, 'negatives Abzeichen zählt als keins');
  assert.equal(nightmareProgress(clamped, 'fork').bestWave, 0, 'ohne gültigen Rekord kein Eintrag');
  assert.equal(Object.prototype.bestWave, undefined, 'kein Prototyp-Verschmutzen');
});

test('Randfall: selbst nach dem Aktwechsel bleibt eine unbekannte Karte gesperrt', () => {
  const main = WORLD_ROUTE.filter(({ type }) => type === 'route');
  const start = nightmareRoute()[0].map;
  const p = {
    maps: Object.fromEntries(main.map(({ map }) => [map, { bestWave: MAX_WAVES, stars: 1 }])),
  };
  assert.equal(isNightmareUnlocked(p, start), false);
  p.actTwoSeen = true;
  assert.equal(isNightmareUnlocked(p, start), true);
  assert.equal(isNightmareUnlocked(p, 'mars'), false);
  assert.equal(isNightmareUnlocked(p, '__proto__'), false);
});

test('Randfall: Albtraum-Ergebnis lässt Normal-Stand unberührt, Abzeichen wird nie schlechter', () => {
  const p = allStars();
  const before = JSON.stringify(p.maps);
  recordResult(p, { mapId: 'ice', status: 'won', wave: MAX_WAVES, lives: NIGHTMARE.lives, mode: 'nightmare', goldOk: true, maxLives: NIGHTMARE.lives });
  assert.equal(nightmareProgress(p, 'ice').badge, 3);
  // Danach schlechter: verloren und Bronze-Sieg -> bleibt Gold, kein neues Abzeichen
  const lost = recordResult(p, { mapId: 'ice', status: 'lost', wave: 7, lives: 0, mode: 'nightmare', goldOk: true, maxLives: NIGHTMARE.lives });
  assert.equal(lost.newBadge, 0);
  const bronze = recordResult(p, { mapId: 'ice', status: 'won', wave: MAX_WAVES, lives: 1, mode: 'nightmare', goldOk: false, maxLives: NIGHTMARE.lives });
  assert.equal(bronze.newBadge, 0);
  assert.equal(nightmareProgress(p, 'ice').badge, 3);
  assert.equal(nightmareProgress(p, 'ice').bestWave, MAX_WAVES);
  assert.equal(JSON.stringify(p.maps), before, 'Normal-Rekorde und Sterne unverändert');
  assert.equal(mapProgress(p, 'ice').stars, 3);
  // Silber ohne Gold-Bedingung, danach Gold = Verbesserung
  const q = allStars();
  assert.equal(recordResult(q, { mapId: 'fork', status: 'won', wave: MAX_WAVES, lives: NIGHTMARE.lives, mode: 'nightmare', goldOk: false }).newBadge, 2);
  assert.equal(recordResult(q, { mapId: 'fork', status: 'won', wave: MAX_WAVES, lives: NIGHTMARE.lives, mode: 'nightmare', goldOk: true }).newBadge, 3);
  assert.equal(nightmareProgress(q, 'fork').badge, 3);
});

test('Randfall: Gold-Bedingung bleibt verletzt, auch wenn der Turm wieder verkauft wird', () => {
  // 30.11.: alle Karten „ohne Fähigkeiten“; die Art noTower wird mit vorübergehend gesetzten Bedingungen geprüft
  const old = { ice: GOLD_CONDITIONS.ice, fork: GOLD_CONDITIONS.fork };
  GOLD_CONDITIONS.ice = { kind: 'noTower', tower: 'frost', label: 'ohne Frostturm' };
  GOLD_CONDITIONS.fork = { kind: 'noTower', tower: 'cannon', label: 'ohne Kanone' };
  try {
  const s = createGame({ mapId: 'ice', mode: 'nightmare' });
  s.gold = 100000;
  const [c, r] = freeTileNearPath(s);
  const t = buildTower(s, 'frost', c, r);
  assert.equal(t.ok, true);
  assert.equal(checkGoldCondition(s, 'ice').ok, false);
  sellTower(s, t.tower.id);
  assert.equal(checkGoldCondition(s, 'ice').ok, false, 'Frostturm gebaut zählt auch nach dem Verkauf');
  // Gold-Bedingung "ohne Kanone": Kanone neben anderen Typen bauen und verkaufen -> verletzt
  const f = createGame({ mapId: 'fork', mode: 'nightmare' });
  f.gold = 100000;
  for (const type of ['arrow', 'cannon', 'frost']) {
    const [cc, rr] = freeTileNearPath(f);
    const b = buildTower(f, type, cc, rr);
    assert.equal(b.ok, true, type);
    if (type === 'cannon') sellTower(f, b.tower.id);
  }
  assert.equal(checkGoldCondition(f, 'fork').ok, false);
  } finally { Object.assign(GOLD_CONDITIONS, old); }
});

test('Randfall: abgelehnte Fähigkeit (Leben voll) verletzt "ohne Fähigkeiten" nicht', () => {
  const s = createGame({ mapId: 'meadow', mode: 'nightmare' });
  assert.equal(useAbility(s, 'repair').ok, false);
  assert.equal(checkGoldCondition(s, 'meadow').ok, true);
});

// Silber heißt laut B-183 „ohne Lebensverlust“. Mit der Reparatur kann man verlorene Leben zurückholen und
// endet trotzdem mit vollen Leben: dann darf es kein Silber geben (main.js bewertet nur state.lives am Ende).
test('Randfall: Silber nach Lebensverlust plus Reparatur darf nicht vergeben werden', () => {
  const s = createGame({ mapId: 'fork', mode: 'nightmare' });
  s.lives -= 1; // ein Gegner ist durchgekommen
  assert.equal(useAbility(s, 'repair').ok, true);
  assert.equal(s.lives, maxLives(s));
  s.status = 'won';
  s.wave = MAX_WAVES;
  // wie saveResult in main.js
  const p = allStars();
  const res = recordResult(p, { mapId: s.mapId, status: s.status, wave: s.wave, lives: s.lives, mode: s.mode, goldOk: checkGoldCondition(s, s.mapId).ok, maxLives: maxLives(s), noLoss: !(s.track?.livesLost > 0) });
  assert.equal(res.newBadge, 1, 'Leben verloren -> nur Bronze');
});

test('Randfall: Kosmetik nur wenn frei, auch bei manipuliertem Speicher', () => {
  const p = sanitizeProgress({ ...allStars(), cosmetics: { night: { meadow: true }, goldTowers: true } });
  assert.deepEqual(activeCosmetics(p, 'meadow'), { night: false, goldTowers: false });
  assert.equal(setNightLook(p, 'meadow', true), false);
  // Gold auf allen außer einer Karte: goldene Türme noch gesperrt
  p.nightmare = Object.fromEntries(MAP_ORDER.slice(1).map((id) => [id, { bestWave: MAX_WAVES, badge: 3 }]));
  assert.equal(isGoldTowersUnlocked(p), false);
  assert.equal(activeCosmetics(p, MAP_ORDER[1]).night, true, 'frisch frei = sofort an');
  assert.equal(activeCosmetics(p, MAP_ORDER[0]).night, false);
  assert.equal(activeCosmetics(undefined, 'meadow').night, false);
});

test('Randfall: Albtraum-Musik, Eiswelt nutzt Kartentitel, Ladefehler fällt zurück', () => {
  assert.equal(nightmareMusicUrl(SOUND.music, 'ice'), null);
  assert.equal(pickMusicUrl('ice', [], SOUND.music, 'nightmare'), musicUrl(SOUND.music, 'ice'));
  for (const id of MAP_ORDER) {
    const nm = nightmareMusicUrl(SOUND.music, id);
    if (!nm) continue;
    assert.equal(pickMusicUrl(id, [], SOUND.music, 'nightmare'), nm, id);
    assert.equal(pickMusicUrl(id, [nm], SOUND.music, 'nightmare'), musicUrl(SOUND.music, id), `${id}: Rückfall`);
    assert.equal(pickMusicUrl(id, [], SOUND.music, 'normal'), musicUrl(SOUND.music, id), `${id}: normal unverändert`);
  }
  assert.equal(pickMusicUrl('mars', [], SOUND.music, 'nightmare'), musicUrl(SOUND.music, 'mars'));
});

// Spieltest 30.11.: NIGHTMARE.normalHp gilt für normale Gegner, nicht für Bosse und HEAVY_TYPES (Trolle)
test('nightmareHpFactor: normalHp nur für normale Gegner', async () => {
  const { nightmareHpFactor, HEAVY_TYPES } = await import('../src/config.js');
  const mods = { normalHp: 1.5, typeHp: { grunt: 1.2 } };
  assert.ok(Math.abs(nightmareHpFactor(1, mods, false, 'grunt') - 1.2 * 1.5) < 1e-12);
  assert.ok(Math.abs(nightmareHpFactor(1, mods, false, 'mage') - 1.5) < 1e-12);
  for (const type of [...HEAVY_TYPES, 'boss', 'necro']) assert.equal(nightmareHpFactor(1, mods, false, type), 1, type);
  assert.equal(nightmareHpFactor(1, {}, false, 'grunt'), 1, 'Normalmodus unverändert');
  assert.equal(nightmareHpFactor(1, mods, false, null), 1, 'ohne Typ kein Faktor');
});

// Spieltest 30.11.: NIGHTMARE.weakCount vervielfacht Goblins und Flitzer je Welle (gerundet), nur im Albtraum
test('weakCount: mehr Goblins und Flitzer im Albtraum, andere Gegner unverändert', async () => {
  const { waveFor } = await import('../src/config.js');
  const count = (list, type) => list.filter((e) => e.type === type).length;
  for (const wave of [1, 3, 10, 20]) {
    const plain = waveFor(wave, 'meadow');
    const more = waveFor(wave, 'meadow', { weakCount: 1.5 });
    for (const type of ['grunt', 'runner']) assert.equal(count(more, type), Math.round(count(plain, type) * 1.5), `${type} Welle ${wave}`);
    for (const type of ['tank', 'boss', 'healer', 'shielded', 'mage']) assert.equal(count(more, type), count(plain, type), `${type} Welle ${wave}`);
  }
  // Albtraum-Spiel: die Welle hat mehr Gegner als im Normalmodus
  const nm = createGame({ mapId: 'meadow', mode: 'nightmare' });
  assert.equal(nm.modifiers.weakCount, NIGHTMARE.weakCount);
  assert.equal(createGame({ mapId: 'meadow' }).modifiers.weakCount, undefined);
});

// Spieltest 30.11.: NIGHTMARE.heavyHpCap deckelt den Stufen-Faktor der Trolle; Bosse und normale Gegner behalten ihn
test('heavyHpCap: Troll-Leben im Albtraum gedeckelt, Bosse und Goblins nicht', async () => {
  const { nightmareHpFactor, HEAVY_TYPES } = await import('../src/config.js');
  const mods = { hpSteps: [{ from: 8, factor: 1.2 }, { from: 12, factor: 1.3 }], heavyHpCap: 1.15 };
  for (const type of HEAVY_TYPES) {
    assert.equal(nightmareHpFactor(5, mods, false, type), 1, `${type} vor den Stufen`);
    assert.equal(nightmareHpFactor(9, mods, false, type), 1.15, `${type} Welle 9`);
    assert.equal(nightmareHpFactor(20, mods, false, type), 1.15, `${type} Welle 20`);
  }
  assert.equal(nightmareHpFactor(20, mods, false, 'boss'), 1.3);
  assert.equal(nightmareHpFactor(20, mods, false, 'grunt'), 1.3);
  assert.equal(nightmareHpFactor(20, { hpSteps: mods.hpSteps }, false, 'tank'), 1.3, 'ohne Deckel voller Faktor');
  // Albtraum-Spiel: Troll in Welle 20 mit gedeckeltem Faktor
  assert.equal(createGame({ mapId: 'meadow', mode: 'nightmare' }).modifiers.heavyHpCap, NIGHTMARE.heavyHpCap);
});
