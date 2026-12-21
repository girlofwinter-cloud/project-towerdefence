// Tests für den gespeicherten Fortschritt (B-093): Sterne, Rekorde, Freischalten, Laden/Speichern.
import { markEnemiesSeen, markEnemyEncountered } from '../src/progress.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { START_LIVES, PROGRESS_KEY, STAR_LIVES_SHARE, MAX_WAVES, ALL_MAPS_OPEN, maxWavesFor } from '../src/config.js';
import {
  emptyProgress, loadProgress, saveProgress, recordResult, starsFor, isUnlocked, isMapOpen, mapProgress, starText, resultLines, MAP_ORDER, PLAY_ORDER, startMap, isBookUnlocked, bookIndexOf, missingForBook, sanitizeProgress, mapAfterResult,
} from '../src/progress.js';
import { endlessProgress, endlessUnlocked } from '../src/progress.js'; // B-233
import { isSiteOpen, nextSite, routeStars, newlyOpenedSites } from '../src/progress.js'; // B-311b
import { WORLD_ROUTE } from '../src/config.js'; // B-311b

// Einfacher Fake-Speicher mit getItem/setItem wie localStorage.
function fakeStorage(initial = {}) {
  const data = { ...initial };
  return { data, getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); } };
}
const throwingStorage = { getItem() { throw new Error('verboten'); }, setItem() { throw new Error('voll'); } };

test('Konfiguration: Schlüssel und Sterne-Grenzen', () => {
  assert.equal(PROGRESS_KEY, 'td-progress-v1');
  assert.deepEqual(STAR_LIVES_SHARE, [0, 0.5, 1]);
  assert.deepEqual(onlyKnown(MAP_ORDER, KNOWN_MAPS), KNOWN_MAPS); // B-292: neue Karten dürfen dazukommen, die Reihenfolge der alten bleibt;
});

test('starsFor: Niederlage 0, Sieg 1 bis 3 nach übrigen Leben', () => {
  assert.equal(starsFor('lost', START_LIVES), 0);
  assert.equal(starsFor('playing', START_LIVES), 0);
  assert.equal(starsFor('won', 1), 1);
  // Grenze für 2 Sterne aus der Konfiguration (gilt auch bei ungeradem START_LIVES)
  const twoStars = Math.ceil(STAR_LIVES_SHARE[1] * START_LIVES);
  assert.equal(starsFor('won', twoStars - 1), 1);
  assert.equal(starsFor('won', twoStars), 2);
  assert.equal(starsFor('won', START_LIVES - 1), 2);
  assert.equal(starsFor('won', START_LIVES), 3);
});

test('starText: volle und leere Sterne', () => {
  assert.equal(starText(0), '☆☆☆');
  assert.equal(starText(2), '★★☆');
  assert.equal(starText(3), '★★★');
});

test('recordResult: Rekord und Sterne werden nie schlechter', () => {
  const p = emptyProgress();
  let r = recordResult(p, { mapId: 'meadow', status: 'lost', wave: 7, lives: 0 });
  assert.equal(r.newRecord, true);
  assert.equal(r.newStars, false);
  assert.deepEqual(mapProgress(p, 'meadow'), { bestWave: 7, stars: 0 });
  r = recordResult(p, { mapId: 'meadow', status: 'lost', wave: 4, lives: 0 });
  assert.equal(r.newRecord, false);
  assert.equal(mapProgress(p, 'meadow').bestWave, 7);
  r = recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: START_LIVES });
  assert.equal(r.newRecord, true);
  assert.equal(r.newStars, true);
  r = recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: 1 });
  assert.equal(r.newRecord, false);
  assert.equal(r.newStars, false);
  assert.deepEqual(mapProgress(p, 'meadow'), { bestWave: MAX_WAVES, stars: 3 });
});

test('Freischalten nach Kapiteln (05.12.): Kapitel 1 offen, nächstes Kapitel mit 1 Stern auf jeder Karte davor', () => {
  const p = emptyProgress();
  for (const id of ['meadow', 'ice', 'volcano']) assert.equal(isUnlocked(p, id), true, id);
  for (const id of ['graveyard', 'fork', 'race', 'mine', 'pirates']) assert.equal(isUnlocked(p, id), false, id);
  assert.equal(isUnlocked(p, 'unbekannt'), false);
  assert.deepEqual([bookIndexOf('meadow'), bookIndexOf('fork'), bookIndexOf('pirates'), bookIndexOf('mond')], [0, 1, 2, -1]);
  assert.deepEqual(onlyKnown(PLAY_ORDER, KNOWN_PLAY), KNOWN_PLAY); // B-292: wie MAP_ORDER
  // Niederlage schaltet nichts frei, Siege im Kapitel auch nicht, bis jede Karte einen Stern hat
  assert.equal(recordResult(p, { mapId: 'meadow', status: 'lost', wave: 19, lives: 0 }).unlockedMap, null);
  assert.equal(recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: 3 }).unlockedMap, null);
  assert.equal(recordResult(p, { mapId: 'volcano', status: 'won', wave: MAX_WAVES, lives: 1 }).unlockedMap, null);
  assert.deepEqual(missingForBook(p, 1), ['ice']);
  assert.equal(isBookUnlocked(p, 1), false);
  // letzter fehlender Stern öffnet Kapitel 2, nur einmal gemeldet
  const r = recordResult(p, { mapId: 'ice', status: 'won', wave: MAX_WAVES, lives: 1 });
  assert.deepEqual([r.unlockedMap, r.unlockedBook], ['graveyard', 1]);
  assert.equal(recordResult(p, { mapId: 'ice', status: 'won', wave: MAX_WAVES, lives: 10 }).unlockedMap, null);
  for (const id of ['graveyard', 'fork']) assert.equal(isUnlocked(p, id), true, id);
  assert.equal(isUnlocked(p, 'race'), false);
  assert.deepEqual(missingForBook(p, 1), []);
  // Kapitel 3 genauso
  recordResult(p, { mapId: 'graveyard', status: 'won', wave: MAX_WAVES, lives: 1 });
  assert.equal(isUnlocked(p, 'mine'), false);
  assert.equal(recordResult(p, { mapId: 'fork', status: 'won', wave: MAX_WAVES, lives: 1 }).unlockedMap, 'race');
  for (const id of ['race', 'mine', 'pirates']) assert.equal(isUnlocked(p, id), true, id);
  // Letztes Kapitel schaltet nichts mehr frei
  for (const id of ['race', 'mine', 'pirates']) assert.equal(recordResult(p, { mapId: id, status: 'won', wave: MAX_WAVES, lives: 1 }).unlockedMap, null);
  // Unbekannte Karte wird ignoriert, auch der entfernte Wald (B-098)
  assert.deepEqual(recordResult(p, { mapId: 'mond', status: 'won', wave: 20, lives: 10 }), { newRecord: false, newStars: false, unlockedMap: null });
  assert.equal('mond' in p.maps, false);
  assert.equal(recordResult(p, { mapId: 'forest', status: 'won', wave: 20, lives: 10 }).unlockedMap, null);
  assert.equal('forest' in p.maps, false);
});

test('Freischalten: alter Spielstand mit Wald-Sieg bleibt gültig, Wald fällt weg (B-098)', () => {
  const s = fakeStorage({ [PROGRESS_KEY]: JSON.stringify({ maps: { meadow: { bestWave: 20, stars: 2 }, forest: { bestWave: 20, stars: 3 } } }) });
  const p = loadProgress(s);
  assert.equal('forest' in p.maps, false);
  assert.equal(isUnlocked(p, 'ice'), true);
  assert.equal(isUnlocked(p, 'fork'), false);
  assert.equal(isUnlocked(p, 'volcano'), true);
});

test('Laden/Speichern mit Fake-Speicher: Rundreise', () => {
  const s = fakeStorage();
  assert.deepEqual(loadProgress(s), emptyProgress());
  const p = emptyProgress();
  recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: 6 });
  assert.equal(saveProgress(s, p), true);
  assert.ok(typeof s.data[PROGRESS_KEY] === 'string');
  const back = loadProgress(s);
  assert.deepEqual(back, p);
  assert.equal(isUnlocked(back, 'ice'), true);
});

test('Robustheit: kaputte, fremde und falsch typisierte Daten ergeben leeren bzw. bereinigten Fortschritt', () => {
  for (const raw of ['{kaputt', 'null', '42', '"text"', '[]', '{"maps":[]}', '{"maps":"x"}']) {
    assert.deepEqual(loadProgress(fakeStorage({ [PROGRESS_KEY]: raw })), emptyProgress(), raw);
  }
  const mixed = JSON.stringify({ maps: {
    meadow: { bestWave: 'viel', stars: 99 },
    forest: null,
    mond: { bestWave: 5, stars: 3 },
    ice: { bestWave: -3, stars: NaN },
  } });
  const p = loadProgress(fakeStorage({ [PROGRESS_KEY]: mixed }));
  assert.deepEqual(p, { maps: { meadow: { bestWave: 0, stars: 3 }, ice: { bestWave: 0, stars: 0 } } });
  // Prototyp-Schlüssel werden nicht als Karte gelesen
  const proto = loadProgress(fakeStorage({ [PROGRESS_KEY]: '{"maps":{"__proto__":{"bestWave":5}}}' }));
  assert.deepEqual(proto, emptyProgress());
});

test('B-365: abgeschnittenes JSON fällt auf leeren Fortschritt zurück und bleibt im Speicher', () => {
  const id = MAP_ORDER[0];
  const text = JSON.stringify({ maps: { [id]: { bestWave: 3, stars: 1 } }, lastMap: id }).slice(0, -2);
  const storage = fakeStorage({ [PROGRESS_KEY]: text });
  assert.deepEqual(loadProgress(storage), emptyProgress());
  assert.equal(storage.getItem(PROGRESS_KEY), text);
});

test('B-365: zusätzliche Felder und beschädigte Teile lassen gültige Bereiche bestehen', () => {
  const [id, otherId] = MAP_ORDER;
  const text = JSON.stringify({
    maps: { [id]: { bestWave: 3, stars: 1, future: true }, [otherId]: 'kaputt' },
    lastMap: id,
    nightmare: { [id]: { bestWave: 2, future: true }, [otherId]: { bestWave: 'kaputt' } },
    cosmetics: { night: { [id]: true, [otherId]: 'kaputt' }, goldTowers: false, future: true },
    skins: { unlocked: ['winter', false], future: true },
    future: { enabled: true },
  });
  const storage = fakeStorage({ [PROGRESS_KEY]: text });

  assert.deepEqual(loadProgress(storage), {
    maps: { [id]: { bestWave: 3, stars: 1 } },
    lastMap: id,
    nightmare: { [id]: { bestWave: 2 } },
    cosmetics: { night: { [id]: true }, goldTowers: false },
    skins: { unlocked: ['winter'] },
  });
  assert.equal(storage.getItem(PROGRESS_KEY), text);
});

test('Robustheit: werfender oder fehlender Speicher stürzt nicht ab', () => {
  assert.deepEqual(loadProgress(throwingStorage), emptyProgress());
  assert.deepEqual(loadProgress(null), emptyProgress());
  assert.equal(saveProgress(throwingStorage, emptyProgress()), false);
  assert.equal(saveProgress(null, emptyProgress()), false);
});

// Tester B-093: gezielte Randfälle
test('Tester B-093: Leben über START_LIVES geben 3 Sterne, negative Leben bei Sieg 1 Stern', () => {
  assert.equal(starsFor('won', START_LIVES + 5), STAR_LIVES_SHARE.length);
  assert.equal(starsFor('won', -3), 1);
  assert.equal(starsFor('won', START_LIVES - 1), 2);
  assert.equal(starsFor('lost', START_LIVES), 0);
  assert.equal(starsFor('playing', START_LIVES), 0);
});

test('Tester B-093: Welle negativ/NaN/Infinity zählt als 0, Gleichstand ist kein neuer Rekord', () => {
  const p = emptyProgress();
  for (const wave of [-4, NaN, Infinity, undefined, '7']) {
    const r = recordResult(p, { mapId: MAP_ORDER[0], status: 'lost', wave, lives: 0 });
    assert.equal(r.newRecord, false);
    assert.equal(mapProgress(p, MAP_ORDER[0]).bestWave, 0);
  }
  recordResult(p, { mapId: MAP_ORDER[0], status: 'lost', wave: 5, lives: 0 });
  const tie = recordResult(p, { mapId: MAP_ORDER[0], status: 'lost', wave: 5, lives: 0 });
  assert.equal(tie.newRecord, false);
  assert.equal(recordResult(p, { mapId: MAP_ORDER[0], status: 'lost', wave: 6, lives: 0 }).newRecord, true);
});

test('Tester B-093: unbekannte mapId ändert nichts, Freischalten nur einmal gemeldet', () => {
  const p = emptyProgress();
  const r = recordResult(p, { mapId: 'gibtsnicht', status: 'won', wave: MAX_WAVES, lives: START_LIVES });
  assert.deepEqual(r, { newRecord: false, newStars: false, unlockedMap: null });
  assert.deepEqual(p, emptyProgress());
  assert.equal(isUnlocked(p, 'gibtsnicht'), false);
  recordResult(p, { mapId: PLAY_ORDER[1], status: 'won', wave: MAX_WAVES, lives: 1 });
  recordResult(p, { mapId: PLAY_ORDER[2], status: 'won', wave: MAX_WAVES, lives: 1 });
  const first = recordResult(p, { mapId: PLAY_ORDER[0], status: 'won', wave: MAX_WAVES, lives: 1 });
  assert.equal(first.unlockedMap, PLAY_ORDER[3]);
  const again = recordResult(p, { mapId: PLAY_ORDER[0], status: 'won', wave: MAX_WAVES, lives: START_LIVES });
  assert.equal(again.unlockedMap, null);
  assert.equal(again.newStars, true);
  // Niederlage auf gesperrter Karte schaltet nichts frei; letzte Karte hat keine Nachfolgerin
  const last = PLAY_ORDER.at(-1);
  assert.equal(recordResult(p, { mapId: last, status: 'won', wave: MAX_WAVES, lives: START_LIVES }).unlockedMap, null);
});

test('Tester B-093: Speicherinhalt null/Array/Zahl/String und Eintrag mit Unsinn stürzen nicht ab', () => {
  for (const text of ['null', '[]', '[1,2]', '42', '"x"', 'true', '{"maps":null}', '{"maps":[]}', '{"maps":5}']) {
    const s = { getItem: () => text, setItem() {} };
    assert.deepEqual(loadProgress(s), emptyProgress(), text);
  }
  const s = { getItem: () => null, setItem() {} };
  assert.deepEqual(loadProgress(s), emptyProgress());
  const id = MAP_ORDER[0];
  const weird = JSON.stringify({ maps: { [id]: { bestWave: 3.9, stars: 99 }, [MAP_ORDER[1]]: [1, 2], __proto__x: {} } });
  const p = loadProgress({ getItem: () => weird, setItem() {} });
  assert.deepEqual(mapProgress(p, id), { bestWave: 3, stars: STAR_LIVES_SHARE.length });
  assert.equal(starText(99), starText(STAR_LIVES_SHARE.length));
  assert.equal(starText(-1), starText(0));
  // saveProgress mit kaputtem Fortschritt wirft nicht
  assert.equal(saveProgress({ setItem() {} }, null), true);
});

// ---------- B-094: Meldungen am Spielende ----------
// Spielt ein Ergebnis wie main.js: Vorher-Stand merken, eintragen, Zeilen bauen.
function play(p, result) {
  const before = { ...mapProgress(p, result.mapId) };
  return resultLines(p, result.mapId, recordResult(p, result), before);
}

test('resultLines: erstes Spiel mit früher Niederlage meldet keinen neuen Rekord', () => {
  const p = emptyProgress();
  assert.deepEqual(play(p, { mapId: 'meadow', status: 'lost', wave: 2, lives: 0 }), ['Rekord: Welle 2 · ☆☆☆']);
});

test('resultLines: späteres besseres Ergebnis meldet „Neuer Rekord!“, gleiches nicht', () => {
  const p = emptyProgress();
  play(p, { mapId: 'meadow', status: 'lost', wave: 4, lives: 0 });
  assert.deepEqual(play(p, { mapId: 'meadow', status: 'lost', wave: 6, lives: 0 }), ['Rekord: Welle 6 · ☆☆☆', 'Neuer Rekord!']);
  assert.deepEqual(play(p, { mapId: 'meadow', status: 'lost', wave: 6, lives: 0 }), ['Rekord: Welle 6 · ☆☆☆']);
});

test('resultLines: erster Sieg meldet Sterne und Freischaltung, ohne „Neuer Rekord!“', () => {
  const p = emptyProgress();
  assert.deepEqual(play(p, { mapId: 'meadow', status: 'won', wave: maxWavesFor('meadow'), lives: 1 }), [
    `Rekord: Welle ${maxWavesFor('meadow')} · ★☆☆`, 'Neue Sterne!',
  ]);
  // letzte Karte ohne Stern im Kapitel: Meldung des neuen Kapitels
  play(p, { mapId: 'ice', status: 'won', wave: MAX_WAVES, lives: 1 });
  assert.deepEqual(play(p, { mapId: 'volcano', status: 'won', wave: MAX_WAVES, lives: 1 }), [
    `Rekord: Welle ${MAX_WAVES} · ★☆☆`, 'Neue Sterne!', 'Neues Kapitel freigeschaltet: Kapitel 2 „Umzingelt“',
  ]);
});

test('resultLines: mehr Sterne bei gleichem Rekord melden nur „Neue Sterne“', () => {
  const p = emptyProgress();
  play(p, { mapId: 'meadow', status: 'won', wave: maxWavesFor('meadow'), lives: 1 });
  assert.deepEqual(play(p, { mapId: 'meadow', status: 'won', wave: maxWavesFor('meadow'), lives: START_LIVES }), [
    `Rekord: Welle ${maxWavesFor('meadow')} · ★★★`, 'Neue Sterne!',
  ]);
  // Weniger Sterne als bisher: keine Meldung, Bestwert bleibt
  assert.deepEqual(play(p, { mapId: 'meadow', status: 'won', wave: maxWavesFor('meadow'), lives: 1 }), [`Rekord: Welle ${maxWavesFor('meadow')} · ★★★`]);
});

test('resultLines: Niederlage nach Rekord aus früherem Spiel meldet Rekord, ohne Vorher-Stand keine Rekordmeldung', () => {
  const p = emptyProgress();
  play(p, { mapId: 'ice', status: 'lost', wave: 3, lives: 0 });
  const res = recordResult(p, { mapId: 'ice', status: 'lost', wave: 9, lives: 0 });
  assert.deepEqual(resultLines(p, 'ice', res), ['Rekord: Welle 9 · ☆☆☆']);
});

// ---------- B-101: Startkarte merken ----------
// Karten über PLAY_ORDER-Indizes (M0 bis M2 = Kapitel 1, K2 = erste Karte von Kapitel 2).
const [M0, M1, M2, K2] = PLAY_ORDER;
const won = (...ids) => ({ maps: Object.fromEntries(ids.map((id) => [id, { bestWave: MAX_WAVES, stars: 1 }])) });

test('startMap: leer und erste Karte nur gespielt → erste Karte', () => {
  assert.equal(startMap(emptyProgress()), M0);
  assert.equal(startMap({ maps: { [M0]: { bestWave: 5, stars: 0 } } }), M0);
  assert.equal(startMap(null), M0);
});

test('startMap: erste und zweite Karte geschafft → neueste freigeschaltete Karte', () => {
  assert.equal(startMap(won(M0)), M1);
  assert.equal(startMap(won(M0, M1)), M2);
  assert.equal(startMap(won(M0, M2)), M1, 'erste offene Karte ohne Stern');
  assert.equal(startMap(won(M0, M1, M2)), K2, 'neues Kapitel');
  assert.equal(startMap(won(...MAP_ORDER)), PLAY_ORDER.at(-1));
});

test('startMap: freigeschaltete lastMap wird genommen', () => {
  assert.equal(startMap({ ...won(M0, M1), lastMap: M0 }), M0);
  assert.equal(startMap({ ...won(M0, M1), lastMap: M1 }), M1);
});

test('startMap: gesperrte, unbekannte oder kaputte lastMap → Rückfall', () => {
  assert.equal(startMap({ ...won(M0), lastMap: K2 }), M1);
  assert.equal(startMap({ ...emptyProgress(), lastMap: K2 }), M0);
  assert.equal(startMap({ ...emptyProgress(), lastMap: M2 }), M2, 'Karte im offenen Kapitel');
  for (const bad of ['mars', 'forest', '', 42, null, {}, [M1], '__proto__']) {
    assert.equal(startMap({ ...won(M0), lastMap: bad }), M1, String(bad));
  }
});

test('sanitizeProgress/Laden: lastMap bleibt nur bei bekannter Karte, alte Stände laden weiter', () => {
  assert.equal(sanitizeProgress({ maps: {}, lastMap: M1 }).lastMap, M1);
  for (const bad of ['mars', 7, null, [M1], 'toString']) {
    assert.equal('lastMap' in sanitizeProgress({ maps: {}, lastMap: bad }), false, String(bad));
  }
  // Alter Stand ohne lastMap (B-093): unverändert, Start auf der neuesten freigeschalteten Karte
  const old = fakeStorage({ [PROGRESS_KEY]: JSON.stringify({ maps: { [M0]: { bestWave: MAX_WAVES, stars: 2 } } }) });
  const p = loadProgress(old);
  assert.deepEqual(p, { maps: { [M0]: { bestWave: MAX_WAVES, stars: 2 } } });
  assert.equal(startMap(p), M1);
  // Rundreise mit lastMap
  const s = fakeStorage();
  assert.equal(saveProgress(s, { ...p, lastMap: M0 }), true);
  assert.equal(loadProgress(s).lastMap, M0);
  assert.equal(startMap(loadProgress(s)), M0);
});

test('recordResult (B-101): Freischalten löscht lastMap, nächster Start auf der neuen Karte', () => {
  const p = { ...won(M1, M2), lastMap: M0 };
  assert.equal(startMap(p), M0);
  // Niederlage schaltet nichts frei: lastMap bleibt
  recordResult(p, { mapId: M0, status: 'lost', wave: 3, lives: 0 });
  assert.equal(p.lastMap, M0);
  const r = recordResult(p, { mapId: M0, status: 'won', wave: MAX_WAVES, lives: START_LIVES });
  assert.equal(r.unlockedMap, K2);
  assert.equal('lastMap' in p, false);
  assert.equal(startMap(p), K2);
});

// ---------- Tester Block D: Randfälle B-101 ----------
test('sanitizeProgress (B-101 Randfall): __proto__, Objekt-lastMap und Arrays als raw', () => {
  const evil = JSON.parse(`{"maps":{},"lastMap":"__proto__","__proto__":{"lastMap":"${M1}"}}`);
  const p = sanitizeProgress(evil);
  assert.equal('lastMap' in p, false);
  assert.equal({}.lastMap, undefined, 'kein Prototyp verschmutzt');
  assert.equal('lastMap' in sanitizeProgress({ maps: {}, lastMap: { toString: () => M1 } }), false);
  assert.equal('lastMap' in sanitizeProgress([{ lastMap: M1 }]), false);
  assert.equal('lastMap' in sanitizeProgress(M1), false);
  // gesperrte Karte bleibt gespeichert, startMap fällt aber zurück
  const locked = sanitizeProgress({ maps: {}, lastMap: MAP_ORDER.at(-1) });
  assert.equal(locked.lastMap, MAP_ORDER.at(-1));
  assert.equal(startMap(locked), MAP_ORDER[0]);
});

test('startMap (B-101 Randfall): Ergebnis ist immer freigeschaltet, auch wenn Sterne Lücken haben', () => {
  // Kapitel 2 teils geschafft (alter Stand), Kapitel 1 nicht ganz: Lücke, gemerkte Karte in Kapitel 2
  const p = { maps: { [M0]: { bestWave: MAX_WAVES, stars: 1 }, [K2]: { bestWave: MAX_WAVES, stars: 3 } }, lastMap: K2 };
  const m = startMap(p);
  assert.ok(isUnlocked(p, m), m);
  assert.equal(isUnlocked(p, K2), false, 'gemerkte Karte ist gesperrt');
  assert.equal(m, M1);
});

test('B-030 Randfall (Tester): alter Spielstand ohne volcano lädt; Vulkan in Kapitel 1 immer offen, Kapitel 2 erst mit Vulkan-Stern', () => {
  const old = fakeStorage({ [PROGRESS_KEY]: JSON.stringify({ maps: { meadow: { stars: 3, bestWave: MAX_WAVES }, ice: { stars: 2, bestWave: MAX_WAVES }, fork: { stars: 1, bestWave: MAX_WAVES }, twin: { stars: 1, bestWave: MAX_WAVES } }, lastMap: 'twin' }) });
  const p = loadProgress(old);
  assert.equal(mapProgress(p, 'volcano').stars, 0);
  assert.equal(isUnlocked(p, 'volcano'), true);
  assert.equal(isUnlocked(p, 'twin'), false, 'alter Sieg auf twin öffnet Kapitel 2 nicht');
  assert.equal('twin' in p.maps, false, 'Zwei Fronten ist entfallen: alter Eintrag wird beim Laden verworfen');
  assert.equal(startMap(p), 'volcano', 'gesperrte lastMap fällt auf die offene Karte ohne Stern zurück');
  assert.equal(startMap(loadProgress(fakeStorage({ [PROGRESS_KEY]: JSON.stringify({ maps: {}, lastMap: 'graveyard' }) }))), 'meadow');
});

test('mapAfterResult: Sieg → nächste Karte, sonst gleiche Karte', () => {
  const p = emptyProgress();
  // Niederlage: Karte bleibt
  recordResult(p, { mapId: M0, status: 'lost', wave: 3, lives: 0 });
  assert.equal(mapAfterResult(p, M0, 'lost'), M0);
  // Sieg wählt die nächste Karte im Kapitel
  recordResult(p, { mapId: M0, status: 'won', wave: MAX_WAVES, lives: START_LIVES });
  assert.equal(mapAfterResult(p, M0, 'won'), M1);
  assert.equal(mapAfterResult(p, M0, 'won'), M1);
  // Nächstes Kapitel noch gesperrt: Karte bleibt; offen: weiter ins neue Kapitel
  assert.equal(mapAfterResult(won(M2), M2, 'won'), M2);
  assert.equal(mapAfterResult(won(M0, M1, M2), M2, 'won'), K2);
  // Letzte Karte und unbekannte Karte: bleibt
  const last = PLAY_ORDER.at(-1);
  assert.equal(mapAfterResult(won(...MAP_ORDER), last, 'won'), last);
  assert.equal(mapAfterResult(p, 'gibtsnicht', 'won'), 'gibtsnicht');
});

// ---------- B-182: Albtraum-Modus ----------
import { isNightmareUnlocked, nightmareProgress, nightmareResultLines } from '../src/progress.js';

test('B-311e: Normal-Sterne allein öffnen den Albtraum nicht', () => {
  const p = emptyProgress();
  assert.equal(isNightmareUnlocked(p, 'meadow'), false);
  recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: 1 });
  assert.equal(isNightmareUnlocked(p, 'meadow'), false);
  recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: START_LIVES });
  assert.equal(mapProgress(p, 'meadow').stars, STAR_LIVES_SHARE.length);
  assert.equal(isNightmareUnlocked(p, 'meadow'), false);
  assert.equal(isNightmareUnlocked(p, 'ice'), false);
  assert.equal(isNightmareUnlocked(p, 'mond'), false);
});

test('B-182: Albtraum-Ergebnisse überschreiben keine Normal-Rekorde oder -Sterne', () => {
  const p = emptyProgress();
  recordResult(p, { mapId: 'meadow', status: 'lost', wave: 4, lives: 0 });
  const normal = structuredClone(p.maps);
  const r = recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: 5, mode: 'nightmare' });
  assert.deepEqual(p.maps, normal);
  assert.deepEqual(r, { newRecord: true, newStars: false, unlockedMap: null });
  assert.equal(isUnlocked(p, 'graveyard'), false, 'kein Freischalten über den Albtraum');
  assert.deepEqual(nightmareProgress(p, 'meadow'), { bestWave: MAX_WAVES, won: true });
  // Rekord wird nie schlechter
  assert.equal(recordResult(p, { mapId: 'meadow', status: 'lost', wave: 3, lives: 0, mode: 'nightmare' }).newRecord, false);
  assert.equal(nightmareProgress(p, 'meadow').bestWave, MAX_WAVES);
  assert.deepEqual(nightmareProgress(p, 'ice'), { bestWave: 0 });
});

test('B-182: alte Spielstände ohne Albtraum laden weiter, Albtraum-Bereich übersteht Speichern', () => {
  const old = fakeStorage({ [PROGRESS_KEY]: JSON.stringify({ maps: { meadow: { bestWave: 20, stars: 3 } } }) });
  const p = loadProgress(old);
  assert.deepEqual(p, { maps: { meadow: { bestWave: 20, stars: 3 } } });
  assert.equal(isNightmareUnlocked(p, 'meadow'), false);
  recordResult(p, { mapId: 'meadow', status: 'lost', wave: 7, lives: 0, mode: 'nightmare' });
  const s = fakeStorage();
  saveProgress(s, p);
  assert.deepEqual(loadProgress(s), p);
  // kaputte Albtraum-Daten fallen weg
  const bad = sanitizeProgress({ maps: {}, nightmare: { meadow: { bestWave: -1 }, mond: { bestWave: 3 }, ice: 'x', volcano: { bestWave: 2.7 }, twin: { bestWave: 5 } } });
  assert.deepEqual(bad, { maps: {}, nightmare: { volcano: { bestWave: 2 } } });
  assert.deepEqual(sanitizeProgress({ maps: {}, nightmare: [] }), emptyProgress());
});

test('B-182: Overlay-Texte nach einem Albtraum-Spiel', () => {
  const p = emptyProgress();
  const r1 = recordResult(p, { mapId: 'meadow', status: 'lost', wave: 5, lives: 0, mode: 'nightmare' });
  assert.deepEqual(nightmareResultLines(p, 'meadow', r1), ['Albtraum-Rekord: Welle 5']);
  const before = { ...nightmareProgress(p, 'meadow') };
  const r2 = recordResult(p, { mapId: 'meadow', status: 'lost', wave: 8, lives: 0, mode: 'nightmare' });
  assert.deepEqual(nightmareResultLines(p, 'meadow', r2, before), ['Albtraum-Rekord: Welle 8', 'Neuer Rekord!']);
});

// ---------- B-183: Albtraum-Abzeichen ----------
import { nightmareBadgeFor, badgeCount, BADGE_MAX } from '../src/progress.js';
import { BADGE_TIERS, NIGHTMARE, MAPS } from '../src/config.js';

test('B-183: nightmareBadgeFor je Stufe erfüllt und verletzt', () => {
  const max = NIGHTMARE.lives;
  assert.equal(nightmareBadgeFor('lost', max, max, true), 0, 'verloren: kein Abzeichen');
  assert.equal(nightmareBadgeFor('playing', max, max, true), 0);
  assert.equal(nightmareBadgeFor('won', max - 1, max, true), 1, 'Leben verloren: nur Bronze, auch mit Gold-Bedingung');
  assert.equal(nightmareBadgeFor('won', 1, max, false), 1);
  assert.equal(nightmareBadgeFor('won', max, max, false), 2, 'ohne Lebensverlust, Bedingung verletzt: Silber');
  assert.equal(nightmareBadgeFor('won', max, max, true), 3, 'Silber plus Bedingung: Gold');
  assert.equal(nightmareBadgeFor('won', NaN, max, true), 1, 'ungültige Leben zählen nicht als voll');
  assert.equal(nightmareBadgeFor('won', max, max, true, false), 1, 'Leben verloren und repariert: nur Bronze');
  assert.equal(nightmareBadgeFor('won', max, max, true, true), 3, 'kein Verlust: Gold bleibt möglich');
  assert.equal(nightmareBadgeFor('won', max, max, false, true), 2);
  assert.equal(nightmareBadgeFor('won', max - 1, max, true, true), 1, 'weniger Leben am Ende: nie mehr als Bronze');
  assert.deepEqual(BADGE_TIERS, ['Bronze', 'Silber', 'Gold']);
});

test('B-183: Abzeichen wird gespeichert und nur verbessert', () => {
  const p = emptyProgress();
  const nm = (status, lives, goldOk) => recordResult(p, { mapId: 'meadow', status, wave: MAX_WAVES, lives, mode: 'nightmare', goldOk, maxLives: 5 });
  assert.equal(nm('lost', 0, true).newBadge, 0);
  assert.equal(nightmareProgress(p, 'meadow').badge, undefined);
  assert.equal(nm('won', 5, false).newBadge, 2);
  assert.equal(nightmareProgress(p, 'meadow').badge, 2);
  const q = emptyProgress();
  assert.equal(recordResult(q, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: 5, mode: 'nightmare', goldOk: true, noLoss: false, maxLives: 5 }).newBadge, 1, 'noLoss false: Bronze');
  assert.equal(nm('won', 2, true).newBadge, 0, 'Bronze verschlechtert Silber nicht');
  assert.equal(nightmareProgress(p, 'meadow').badge, 2);
  assert.equal(nm('won', 5, true).newBadge, 3);
  assert.equal(nightmareProgress(p, 'meadow').badge, 3);
  assert.equal(nm('lost', 0, false).newBadge, 0);
  assert.equal(nightmareProgress(p, 'meadow').badge, 3);
  // Normalmodus und Albtraum ohne goldOk bewerten keine Abzeichen
  assert.equal('newBadge' in recordResult(p, { mapId: 'ice', status: 'won', wave: MAX_WAVES, lives: START_LIVES }), false);
  assert.equal(p.maps.ice.badge, undefined);
  // Standard-Höchstleben im Albtraum: NIGHTMARE.lives
  assert.equal(recordResult(p, { mapId: 'ice', status: 'won', wave: MAX_WAVES, lives: NIGHTMARE.lives, mode: 'nightmare', goldOk: false }).newBadge, 2);
});

test('B-183: Abzeichen überstehen Speichern, alte Stände ohne badge laden, ungültige Werte begrenzt', () => {
  const old = fakeStorage({ [PROGRESS_KEY]: JSON.stringify({ maps: { meadow: { bestWave: 20, stars: 3 } }, nightmare: { meadow: { bestWave: 12 } } }) });
  const p = loadProgress(old);
  assert.deepEqual(p.nightmare, { meadow: { bestWave: 12 } });
  assert.equal(badgeCount(p), 0);
  recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: 5, mode: 'nightmare', goldOk: true, maxLives: 5 });
  const s = fakeStorage();
  saveProgress(s, p);
  assert.deepEqual(loadProgress(s).nightmare.meadow, { bestWave: MAX_WAVES, badge: 3 });
  const bad = sanitizeProgress({ maps: {}, nightmare: {
    meadow: { bestWave: 20, badge: 9 }, ice: { bestWave: 20, badge: -1 }, fork: { bestWave: 20, badge: 'x' }, volcano: { bestWave: 20, badge: 1.8 },
  } });
  assert.deepEqual(bad.nightmare, { meadow: { bestWave: 20, badge: 3 }, ice: { bestWave: 20 }, fork: { bestWave: 20 }, volcano: { bestWave: 20, badge: 1 } });
});

test('B-183: badgeCount zählt jede Stufe, Maximum Kartenzahl × 3', () => {
  assert.equal(BADGE_MAX, Object.keys(MAPS).filter((id) => !MAPS[id].noNightmare).length * 3); // B-266: Karten mit Albtraum
  assert.equal(BADGE_MAX, 30); // 10 Karten mit Albtraum (B-326 Manta Bay dazu)
  assert.equal(badgeCount(emptyProgress()), 0);
  const p = sanitizeProgress({ maps: {}, nightmare: { meadow: { bestWave: 20, badge: 3 }, ice: { bestWave: 20, badge: 1 }, fork: { bestWave: 9 } } });
  assert.equal(badgeCount(p), 4);
  const all = sanitizeProgress({ maps: {}, nightmare: Object.fromEntries(Object.keys(MAPS).map((id) => [id, { bestWave: 20, badge: 3 }])) });
  assert.equal(badgeCount(all), BADGE_MAX);
});

test('B-183: Ergebnistext nennt erreichtes und neues Abzeichen', () => {
  const p = emptyProgress();
  const r1 = recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: 5, mode: 'nightmare', goldOk: false, maxLives: 5 });
  assert.deepEqual(nightmareResultLines(p, 'meadow', r1), [`Albtraum-Rekord: Welle ${MAX_WAVES} · Abzeichen: Silber`, 'Neues Abzeichen: Silber!']);
  const before = { ...nightmareProgress(p, 'meadow') };
  const r2 = recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: 3, mode: 'nightmare', goldOk: true, maxLives: 5 });
  assert.deepEqual(nightmareResultLines(p, 'meadow', r2, before), [`Albtraum-Rekord: Welle ${MAX_WAVES} · Abzeichen: Silber`]);
});

// ---------- B-185: Kosmetik-Belohnungen ----------
import { COSMETICS } from '../src/config.js';
import { isNightUnlocked, isGoldTowersUnlocked, goldMapsProgress, setNightLook, setGoldTowers, activeCosmetics } from '../src/cosmetics.js';
import { createGame, buildTower, startWave, stepGame } from '../src/game.js';
import { freeTileNearPath, onlyKnown, LEGACY_MAPS } from './helpers.js';

const GOLD_BADGE = BADGE_TIERS.length;
function withBadges(badges) {
  const p = emptyProgress();
  p.nightmare = {};
  for (const [id, badge] of Object.entries(badges)) p.nightmare[id] = { bestWave: MAX_WAVES, badge };
  return p;
}
const allGold = () => withBadges(Object.fromEntries(MAP_ORDER.map((id) => [id, GOLD_BADGE])));

test('B-185: Kosmetik-Definitionen mit deutschen Namen', () => {
  assert.equal(COSMETICS.night.name, 'Albtraum-Look');
  assert.equal(COSMETICS.goldTowers.name, 'Goldene Türme');
});

test('B-185: ohne Gold keine Freischaltung', () => {
  for (const p of [emptyProgress(), withBadges({ meadow: 1, ice: 2 })]) {
    for (const id of MAP_ORDER) assert.equal(isNightUnlocked(p, id), false, id);
    assert.equal(isGoldTowersUnlocked(p), false);
  }
  assert.deepEqual(goldMapsProgress(emptyProgress()), { done: 0, total: 10 });
  assert.equal(isNightUnlocked(allGold(), 'forest'), false); // unbekannte Karte
});

test('B-185: Gold auf einer Karte schaltet nur deren Nacht-Look frei', () => {
  const p = withBadges({ ice: GOLD_BADGE, meadow: 2 });
  assert.deepEqual(MAP_ORDER.filter((id) => isNightUnlocked(p, id)), ['ice']);
  assert.equal(isGoldTowersUnlocked(p), false);
  assert.deepEqual(goldMapsProgress(p), { done: 1, total: 10 });
});

test('B-185: Gold auf allen Karten schaltet goldene Türme frei, fünf reichen nicht', () => {
  const four = withBadges(Object.fromEntries(MAP_ORDER.slice(0, 5).map((id) => [id, GOLD_BADGE])));
  assert.deepEqual(goldMapsProgress(four), { done: 5, total: 10 });
  assert.equal(isGoldTowersUnlocked(four), false);
  assert.deepEqual(goldMapsProgress(allGold()), { done: 10, total: 10 });
  assert.equal(isGoldTowersUnlocked(allGold()), true);
});

test('B-185: an- und abschalten nur wenn freigeschaltet; abgeschaltet bleibt frei', () => {
  const p = withBadges({ ice: GOLD_BADGE });
  assert.equal(setNightLook(p, 'meadow', true), false);
  assert.equal(setGoldTowers(p, true), false);
  assert.equal(p.cosmetics, undefined); // unverändert
  assert.deepEqual(activeCosmetics(p, 'ice'), { night: true, goldTowers: false }); // B-185 Entscheidung: frei und nie abgeschaltet = an
  assert.equal(setNightLook(p, 'ice', true), true);
  assert.deepEqual(activeCosmetics(p, 'ice'), { night: true, goldTowers: false });
  assert.deepEqual(activeCosmetics(p, 'meadow'), { night: false, goldTowers: false });
  assert.equal(setNightLook(p, 'ice', false), true);
  assert.deepEqual(activeCosmetics(p, 'ice'), { night: false, goldTowers: false });
  assert.equal(isNightUnlocked(p, 'ice'), true);
  const g = allGold();
  assert.equal(setGoldTowers(g, true), true);
  assert.deepEqual(activeCosmetics(g, 'volcano'), { night: true, goldTowers: true }); // Nacht-Look nie abgeschaltet = an (B-185 Entscheidung)
  assert.equal(setGoldTowers(g, false), true);
  assert.equal(isGoldTowersUnlocked(g), true);
  assert.deepEqual(activeCosmetics(undefined, 'ice'), { night: false, goldTowers: false });
});

test('B-185: gewählt, aber nicht freigeschaltet (z. B. manipulierter Speicher) ist nicht aktiv', () => {
  const p = sanitizeProgress({ maps: {}, cosmetics: { night: { meadow: true }, goldTowers: true } });
  assert.deepEqual(activeCosmetics(p, 'meadow'), { night: false, goldTowers: false });
});

test('B-185: sanitizeProgress säubert den Kosmetik-Bereich, alte Stände ohne Bereich laden', () => {
  const old = loadProgress(fakeStorage({ [PROGRESS_KEY]: JSON.stringify({ maps: { meadow: { bestWave: 3, stars: 1 } } }) }));
  assert.equal(old.cosmetics, undefined);
  assert.deepEqual(activeCosmetics(old, 'meadow'), { night: false, goldTowers: false });
  const dirty = sanitizeProgress({ maps: {}, cosmetics: { night: { meadow: true, ice: 'ja', forest: true, __proto__: { twin: true } }, goldTowers: 1, extra: 5 } });
  assert.deepEqual(dirty.cosmetics, { night: { meadow: true } }); // ungültiges goldTowers fällt weg (= Default an)
  assert.equal(sanitizeProgress({ maps: {}, cosmetics: [] }).cosmetics, undefined);
  assert.deepEqual(sanitizeProgress({ maps: {}, cosmetics: { night: [true] } }).cosmetics, { night: {} });
  assert.deepEqual(sanitizeProgress({ maps: {}, cosmetics: { goldTowers: false } }).cosmetics, { night: {}, goldTowers: false }, 'bewusstes Aus bleibt');
});

test('B-185: Auswahl bleibt nach Speichern und Laden erhalten', () => {
  const p = allGold();
  setGoldTowers(p, true);
  setNightLook(p, 'fork', true);
  setNightLook(p, 'ice', false);
  const s = fakeStorage();
  assert.equal(saveProgress(s, p), true);
  const loaded = loadProgress(s);
  assert.deepEqual(loaded.cosmetics, { night: { fork: true, ice: false }, goldTowers: true });
  assert.deepEqual(activeCosmetics(loaded, 'fork'), { night: true, goldTowers: true });
  assert.deepEqual(activeCosmetics(loaded, 'ice'), { night: false, goldTowers: true });
});

test('B-185: Kosmetik ändert keine Spielwerte (createGame kennt sie nicht)', () => {
  const sim = () => {
    const state = createGame({ mapId: 'meadow', mode: 'nightmare' });
    const [c, r] = freeTileNearPath(state);
    buildTower(state, 'arrow', c, r);
    startWave(state);
    for (let i = 0; i < 600; i++) stepGame(state, 1 / 60);
    return state;
  };
  const plain = sim();
  const p = allGold();
  setGoldTowers(p, true);
  setNightLook(p, 'meadow', true);
  assert.deepEqual(activeCosmetics(p, 'meadow'), { night: true, goldTowers: true });
  const cosmetic = sim();
  assert.equal('cosmetics' in cosmetic, false);
  const snap = (s) => ({ gold: s.gold, lives: s.lives, wave: s.wave, enemies: s.enemies.length, towers: s.towers.map((t) => ({ ...t })) });
  assert.deepEqual(snap(cosmetic), snap(plain));
});

test('B-185: frisch freigeschaltete Belohnung ist sofort an, bewusstes Aus bleibt nach Neuladen aus', () => {
  // Nacht-Look: Gold auf einer Karte, noch nie etwas gewählt
  const p = withBadges({ ice: GOLD_BADGE });
  assert.equal(p.cosmetics, undefined);
  assert.deepEqual(activeCosmetics(p, 'ice'), { night: true, goldTowers: false });
  // fünfte Gold-Karte: goldene Türme sofort an, auf allen Karten auch der Nacht-Look
  const g = allGold();
  for (const id of MAP_ORDER.filter((m) => !MAPS[m].noNightmare)) assert.deepEqual(activeCosmetics(g, id), { night: true, goldTowers: true }, id); // B-266: Karten mit Albtraum
  assert.deepEqual(activeCosmetics(g, 'race'), { night: true, goldTowers: true }, 'race: Nacht-Look seit B-277');
  // Freischaltung später als die (alte) Auswahl: nur gespeichertes false schaltet ab
  const s = fakeStorage();
  const q = withBadges({ meadow: GOLD_BADGE });
  setNightLook(q, 'meadow', false);
  saveProgress(s, q);
  const back = loadProgress(s);
  assert.deepEqual(activeCosmetics(back, 'meadow'), { night: false, goldTowers: false });
  back.nightmare.ice = { bestWave: MAX_WAVES, badge: GOLD_BADGE }; // neue Gold-Karte nach dem Laden
  assert.deepEqual(activeCosmetics(back, 'ice'), { night: true, goldTowers: false });
  // gespeichert wird nur die bewusste Wahl, kein goldTowers-Feld ohne Eingriff
  assert.equal('goldTowers' in back.cosmetics, false);
  setGoldTowers(g, false);
  saveProgress(s, g);
  assert.deepEqual(activeCosmetics(loadProgress(s), 'meadow'), { night: true, goldTowers: false });
});

// ---- B-233: Endlos-Rekord ----
test('B-233: Endlos-Rekord nur bei Verbesserung, keine Sterne und keine Freischaltung', () => {
  const p = emptyProgress();
  assert.deepEqual(endlessProgress(p, 'meadow'), { bestWave: 0 });
  let r = recordResult(p, { mapId: 'meadow', status: 'lost', wave: 25, lives: 0, mode: 'endless' });
  assert.deepEqual(r, { newRecord: true, newStars: false, unlockedMap: null });
  assert.deepEqual(endlessProgress(p, 'meadow'), { bestWave: 25 });
  r = recordResult(p, { mapId: 'meadow', status: 'lost', wave: 25, lives: 0, mode: 'endless', retried: true });
  assert.equal(r.newRecord, false, 'Gleichstand');
  assert.deepEqual(endlessProgress(p, 'meadow'), { bestWave: 25 }, 'retried nur mit Rekord');
  recordResult(p, { mapId: 'meadow', status: 'lost', wave: 12, lives: 0, mode: 'endless' });
  assert.equal(endlessProgress(p, 'meadow').bestWave, 25, 'nie schlechter');
  r = recordResult(p, { mapId: 'meadow', status: 'lost', wave: 30, lives: 0, mode: 'endless', retried: true });
  assert.equal(r.newRecord, true);
  assert.deepEqual(endlessProgress(p, 'meadow'), { bestWave: 30, retried: true });
  recordResult(p, { mapId: 'meadow', status: 'lost', wave: 31, lives: 0, mode: 'endless' });
  assert.deepEqual(endlessProgress(p, 'meadow'), { bestWave: 31 }, 'neuer Rekord ohne Wiederholung');
  assert.deepEqual(p.maps, {}, 'Normal-Stand unberührt');
  assert.equal(p.nightmare, undefined);
  assert.equal(isUnlocked(p, 'graveyard'), false);
  recordResult(p, { mapId: 'nirgendwo', status: 'lost', wave: 99, lives: 0, mode: 'endless' });
  assert.equal(p.endless.nirgendwo, undefined);
});

test('B-233: sanitize verwirft Endlos-Müll, Rundreise behält Rekord', () => {
  const p = sanitizeProgress({ maps: {}, endless: { meadow: { bestWave: 33.7, retried: true }, ice: { bestWave: -1 },
    fork: { bestWave: 'x' }, graveyard: { bestWave: 4, retried: 'ja' }, foo: { bestWave: 9 }, volcano: null } });
  assert.deepEqual(p.endless, { meadow: { bestWave: 33, retried: true }, graveyard: { bestWave: 4 } });
  assert.equal(sanitizeProgress({ maps: {}, endless: [1, 2] }).endless, undefined);
  assert.equal(sanitizeProgress({ maps: {}, endless: 'x' }).endless, undefined);
  const store = fakeStorage();
  saveProgress(store, p);
  assert.deepEqual(loadProgress(store).endless, p.endless);
});

test('B-233: endlessUnlocked erst nach Normal-Sieg der Karte', () => {
  const p = emptyProgress();
  assert.equal(endlessUnlocked(p, 'meadow'), false);
  recordResult(p, { mapId: 'meadow', status: 'lost', wave: 15, lives: 0 });
  assert.equal(endlessUnlocked(p, 'meadow'), false, 'Niederlage');
  recordResult(p, { mapId: 'meadow', status: 'won', wave: MAX_WAVES, lives: 1 });
  assert.equal(endlessUnlocked(p, 'meadow'), true);
  assert.equal(endlessUnlocked(p, 'ice'), false);
  assert.equal(endlessUnlocked(p, 'nirgendwo'), false);
});

// ---- B-237: Endlos-Meilensteine und Abzeichen ----
import { endlessBadgeFor, recordEndlessBadge, endlessBadgeCount, nextEndlessMilestone } from '../src/progress.js';
import { ENDLESS } from '../src/config.js';
test('B-237: endlessBadgeFor zählt geschaffte Meilensteine 25/50/75', () => {
  assert.deepEqual(ENDLESS.milestones, [25, 50, 75]);
  assert.deepEqual([0, 24, 25, 49, 50, 74, 75, 200].map(endlessBadgeFor), [0, 0, 1, 1, 2, 2, 3, 3]);
  assert.equal(endlessBadgeFor(-5), 0);
  assert.equal(endlessBadgeFor('x'), 0);
  assert.equal(endlessBadgeFor(NaN), 0);
});

test('B-237: recordEndlessBadge nur beim Erreichen, nie herabgestuft, Rekord und andere Modi unberührt', () => {
  const p = emptyProgress();
  p.maps.meadow = { bestWave: MAX_WAVES, stars: 3 };
  p.nightmare = { meadow: { bestWave: 7, badge: 1 } };
  assert.equal(recordEndlessBadge(p, 'meadow', 24), 0);
  assert.equal(p.endless, undefined, 'unter 25: nichts eingetragen');
  assert.equal(nextEndlessMilestone(p, 'meadow'), 25);
  assert.equal(recordEndlessBadge(p, 'meadow', 25), 1);
  assert.deepEqual(endlessProgress(p, 'meadow'), { bestWave: 0, badge: 1 }, 'bestWave (erreichte Welle) kommt vom Lauf-Ende');
  assert.equal(recordEndlessBadge(p, 'meadow', 26), 0, 'gleiche Stufe nicht nochmal');
  assert.equal(recordEndlessBadge(p, 'meadow', 50), 2);
  assert.equal(nextEndlessMilestone(p, 'meadow'), 75);
  assert.equal(recordEndlessBadge(p, 'meadow', 30), 0);
  assert.equal(endlessProgress(p, 'meadow').badge, 2, 'nie herabgestuft');
  // Rekord am Lauf-Ende behält das Abzeichen, auch mit Wiederholung; schwächerer Lauf ändert nichts
  recordResult(p, { mapId: 'meadow', status: 'lost', wave: 51, lives: 0, mode: 'endless', retried: true });
  assert.deepEqual(endlessProgress(p, 'meadow'), { bestWave: 51, retried: true, badge: 2 });
  recordResult(p, { mapId: 'meadow', status: 'lost', wave: 3, lives: 0, mode: 'endless' });
  assert.equal(endlessProgress(p, 'meadow').badge, 2);
  // Lauf mit Wiederholung bekommt das Abzeichen ebenso
  assert.equal(recordEndlessBadge(p, 'meadow', 80), 3);
  assert.equal(nextEndlessMilestone(p, 'meadow'), null);
  assert.equal(endlessBadgeCount(p), 3);
  assert.equal(badgeCount(p), 1, 'Albtraum-Zähler unberührt');
  assert.deepEqual(p.nightmare, { meadow: { bestWave: 7, badge: 1 } });
  assert.deepEqual(p.maps.meadow, { bestWave: MAX_WAVES, stars: 3 });
  assert.equal(recordEndlessBadge(p, 'nirgendwo', 99), 0);
  assert.equal(p.endless.nirgendwo, undefined);
});

test('B-237: sanitize bereinigt Endlos-Abzeichen (Müll fällt weg, zu hoch wird begrenzt), Rundreise behält es', () => {
  const p = sanitizeProgress({ maps: {}, endless: { meadow: { bestWave: 60, badge: 2.9 }, ice: { bestWave: 5, badge: 9 },
    fork: { bestWave: 5, badge: -1 }, graveyard: { bestWave: 5, badge: 'Gold' }, volcano: { bestWave: 5, badge: 0 } } });
  assert.deepEqual(p.endless, { meadow: { bestWave: 60, badge: 2 }, ice: { bestWave: 5, badge: 3 },
    fork: { bestWave: 5 }, graveyard: { bestWave: 5 }, volcano: { bestWave: 5 } });
  const store = fakeStorage();
  saveProgress(store, p);
  assert.deepEqual(loadProgress(store).endless, p.endless);
  assert.equal(badgeCount(p), 0, 'Endlos-Abzeichen zählen nicht zum Albtraum');
});

test('isMapOpen: Kapitel-Freischaltung, mit allOpen (ALL_MAPS_OPEN) alle Karten wählbar', () => {
  const p = emptyProgress();
  assert.equal(ALL_MAPS_OPEN, false);
  for (const id of MAP_ORDER) assert.equal(isMapOpen(p, id), bookIndexOf(id) === 0 || id === 'xmas', id); // B-306: Event-Buch (xmas) immer offen
  for (const id of MAP_ORDER) assert.equal(isMapOpen(p, id, true), true, id);
  assert.equal(isMapOpen(p, 'gibtsnicht'), false);
  assert.equal(isMapOpen(p, 'gibtsnicht', true), false);
  assert.equal(startMap(p), PLAY_ORDER[0]); // Neuling startet auf der ersten Karte
});

test('resultLines mapsOpen: keine Freischalt-Meldung, wenn alle Karten offen sind', () => {
  const p = emptyProgress();
  const res = recordResult(p, { mapId: 'meadow', status: 'won', wave: maxWavesFor('meadow'), lives: 1 });
  assert.deepEqual(resultLines(p, 'meadow', res, undefined, { mapsOpen: true }), [`Rekord: Welle ${maxWavesFor('meadow')} · ★☆☆`, 'Neue Sterne!']);
});

// B-292: festgehaltene Reihenfolge der bisherigen Karten (neue Karten werden mit onlyKnown ausgeblendet)
const KNOWN_MAPS = LEGACY_MAPS; // B-098: Wald entfernt, B-099: Zwei Fronten neu (später entfernt), B-030: Vulkan, B-211: Nachtfriedhof, B-266: Grand-Prix-Ring, B-282: Bergwerk, B-289: Pirateninseln nach dem Vulkan
const KNOWN_PLAY = ['meadow', 'ice', 'volcano', 'graveyard', 'fork', 'race', 'mine', 'pirates'];

test('B-305 sanitizeProgress: freigeschaltete Skin-Sätze nur als saubere Namen', () => {
  assert.deepEqual(sanitizeProgress({ maps: {}, skins: { unlocked: ['weihnacht', 'weihnacht', 5, '<b>', 'a-1'] } }).skins, { unlocked: ['weihnacht', 'a-1'] });
  assert.equal(sanitizeProgress({ maps: {}, skins: { unlocked: 'x' } }).skins, undefined);
  assert.equal(sanitizeProgress({ maps: {} }).skins, undefined);
});

// ---------- B-306: Event-Buch Weihnachten (MAP_BOOKS.ev, event: true) ----------
import { MAP_BOOKS as EV_BOOKS } from '../src/config.js';
import { chainNext, chainPrev, bookIndexOf as evBookIndex } from '../src/progress.js';

test('B-306 Event-Buch: xmas ist für Neulinge offen, Kapitel 2 und 3 hängen nicht an xmas', () => {
  const evIdx = EV_BOOKS.findIndex((b) => b.event);
  assert.ok(evIdx > 0 && EV_BOOKS[evIdx].maps.includes('xmas'));
  const p = emptyProgress();
  assert.equal(isMapOpen(p, 'xmas'), true, 'neuer Spieler');
  assert.equal(isBookUnlocked(p, evIdx), true);
  assert.deepEqual(missingForBook(p, evIdx), []);
  // Kapitel 2 und 3 öffnen allein durch die Karten der Kette, ohne Stern auf xmas
  const chain = (n) => Object.fromEntries(EV_BOOKS.slice(0, n).flatMap((b) => b.maps).map((id) => [id, { bestWave: MAX_WAVES, stars: 1 }]));
  assert.equal(isBookUnlocked({ maps: chain(1) }, 1), true);
  assert.equal(isBookUnlocked({ maps: chain(2) }, 2), true);
  assert.equal(isBookUnlocked({ maps: chain(1) }, 2), false);
  assert.equal(chainPrev(evIdx), evIdx - 1);
  assert.equal(chainNext(evIdx - 1), null, 'nach dem letzten Kapitel kommt kein Event-Buch');
  assert.equal(chainNext(evIdx), null);
  assert.equal(chainNext(0), 1);
});

test('B-306 Event-Buch: xmas steht nicht in PLAY_ORDER; startMap und mapAfterResult wählen sie nie als „nächste Karte“', () => {
  assert.ok(!PLAY_ORDER.includes('xmas'));
  const all = { maps: Object.fromEntries(PLAY_ORDER.map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])) };
  assert.equal(mapAfterResult(all, PLAY_ORDER.at(-1), 'won'), PLAY_ORDER.at(-1), 'nach Küstenwache bleibt Küstenwache');
  for (const id of PLAY_ORDER) assert.notEqual(mapAfterResult(all, id, 'won'), 'xmas', id);
  assert.notEqual(startMap(all), 'xmas');
  assert.notEqual(startMap(emptyProgress()), 'xmas');
  assert.equal(mapAfterResult(all, 'xmas', 'won'), 'xmas', 'Sieg auf xmas wechselt nicht weiter');
  // zuletzt gespielte Karte xmas darf beim Start wieder gewählt werden
  assert.equal(startMap({ ...all, lastMap: 'xmas' }), 'xmas');
});

test('B-306 Event-Buch: Sieg auf xmas öffnet kein Kapitel; Sieg auf der letzten Kettenkarte nennt xmas nicht als neues Kapitel', () => {
  const p = emptyProgress();
  const res = recordResult(p, { mapId: 'xmas', status: 'won', wave: MAX_WAVES, lives: START_LIVES, mode: 'normal' });
  assert.equal(res.unlockedMap, null);
  assert.equal(p.maps.xmas.stars > 0, true);
  const lines = resultLines(p, 'xmas', res, { bestWave: 0, stars: 0 });
  assert.ok(!lines.some((l) => /Kapitel/.test(l)));
  // Küstenwache (letzte Kettenkarte) als Sieg: kein „Neues Kapitel“
  const q = { maps: Object.fromEntries(PLAY_ORDER.filter((id) => id !== 'coast').map((id) => [id, { bestWave: MAX_WAVES, stars: 1 }])) };
  assert.equal(recordResult(q, { mapId: 'coast', status: 'won', wave: MAX_WAVES, lives: START_LIVES, mode: 'normal' }).unlockedMap, null);
});

test('B-306 alter Spielstand verliert nichts: Sterne auf xmas, lastMap und Kapitel bleiben beim Laden und Speichern', () => {
  const old = { maps: { meadow: { bestWave: 20, stars: 3 }, xmas: { bestWave: 20, stars: 2 } }, lastMap: 'xmas', skins: { unlocked: ['weihnacht'] } };
  const store = fakeStorage({ [PROGRESS_KEY]: JSON.stringify(old) });
  const p = loadProgress(store);
  assert.deepEqual(p.maps.xmas, { bestWave: 20, stars: 2 });
  assert.equal(p.lastMap, 'xmas');
  assert.deepEqual(p.skins.unlocked, ['weihnacht']);
  assert.equal(startMap(p), 'xmas');
  saveProgress(store, p);
  assert.deepEqual(loadProgress(store).maps, p.maps);
});

// B-311b: Freischaltung Ort für Ort (Weltkarte)
const MAIN_ROUTE = ['meadow', 'ice', 'volcano', 'graveyard', 'fork', 'mine', 'coast', 'pirates'];
const wonSites = (...ids) => ({ maps: Object.fromEntries(ids.map((id) => [id, { bestWave: MAX_WAVES, stars: 1 }])) });
const openSites = (p, route = WORLD_ROUTE) => route.map((s) => s.map).filter((id) => isSiteOpen(p, id, route, false));
const win = (p, mapId, status = 'won') => recordResult(p, { mapId, status, wave: MAX_WAVES, lives: START_LIVES });

test('B-311b WORLD_ROUTE: jede Karte aus MAPS genau einmal, Hauptweg in Reihenfolge', () => {
  assert.deepEqual(WORLD_ROUTE.map((s) => s.map).sort(), Object.keys(MAPS).filter((id) => !MAPS[id].world).sort()); // B-387: Karten anderer Welten (Alte Welt) haben eine eigene Route
  assert.deepEqual(WORLD_ROUTE.filter((s) => s.type === 'route').map((s) => s.map), MAIN_ROUTE);
});

test('B-311b frischer Stand: nur Wiese und Weihnachtsdorf offen', () => {
  const p = emptyProgress();
  assert.deepEqual(openSites(p), ['meadow', 'xmas']);
  assert.equal(nextSite(p, WORLD_ROUTE, false), 'meadow');
});

test('B-311b Sieg öffnet genau den nächsten Ort, Niederlage nichts', () => {
  const p = emptyProgress();
  let before = structuredClone(p);
  win(p, 'meadow', 'lost');
  assert.deepEqual(newlyOpenedSites(before, p, WORLD_ROUTE, false), []);
  before = structuredClone(p);
  win(p, 'meadow');
  assert.deepEqual(newlyOpenedSites(before, p, WORLD_ROUTE, false), ['ice']);
  assert.equal(nextSite(p, WORLD_ROUTE, false), 'ice');
  before = structuredClone(p);
  win(p, 'meadow');
  assert.deepEqual(newlyOpenedSites(before, p, WORLD_ROUTE, false), []);
});

test('B-311b alte Stände: gewonnene Orte offen, nach jedem gewonnenen der nächste', () => {
  const p = wonSites('meadow', 'ice', 'volcano');
  assert.equal(isSiteOpen(p, 'graveyard', WORLD_ROUTE, false), true);
  assert.equal(isSiteOpen(p, 'fork', WORLD_ROUTE, false), false);
  assert.equal(nextSite(p, WORLD_ROUTE, false), 'graveyard');
  // Lücken (Kapitel-Stände): gewonnen bleibt offen, dahinter geht der nächste auf
  const gaps = wonSites('volcano', 'coast');
  assert.deepEqual(openSites(gaps), ['meadow', 'volcano', 'graveyard', 'coast', 'pirates', 'xmas']);
  assert.equal(nextSite(gaps, WORLD_ROUTE, false), 'meadow');
  assert.equal(nextSite(wonSites(...MAIN_ROUTE), WORLD_ROUTE, false), null);
});

test('B-311b Grand-Prix: offen ab 3 Route-Siegen oder mit eigenem Stern', () => {
  assert.equal(isSiteOpen(wonSites('meadow', 'ice'), 'race', WORLD_ROUTE, false), false);
  assert.equal(isSiteOpen(wonSites('meadow', 'ice', 'xmas'), 'race', WORLD_ROUTE, false), false);
  const p = wonSites('meadow', 'ice');
  const before = structuredClone(p);
  win(p, 'volcano');
  assert.deepEqual(newlyOpenedSites(before, p, WORLD_ROUTE, false), ['graveyard', 'race']);
  assert.equal(isSiteOpen(wonSites('race'), 'race', WORLD_ROUTE, false), true);
  // der Grand-Prix zählt nicht selbst für die 3 (zweiter Spezial-Ort in eigener Route)
  const route = [...WORLD_ROUTE.filter((s) => s.map !== 'xmas'), { map: 'xmas', type: 'special', bonusAfter: 3 }];
  assert.equal(isSiteOpen(wonSites('meadow', 'ice', 'race'), 'xmas', route, false), false);
});

test('B-311b neuer Ort in der Route sperrt keinen gewonnenen Ort', () => {
  const p = wonSites(...MAIN_ROUTE.slice(0, 5));
  const extra = { map: 'neu', type: 'route' }; // nicht in MAPS: selbst zu
  const main = WORLD_ROUTE.filter((s) => s.type === 'route');
  for (const route of [[...main.slice(0, 2), extra, ...main.slice(2)], [...main, extra]]) {
    for (const id of MAIN_ROUTE.slice(0, 5)) assert.equal(isSiteOpen(p, id, route, false), true, id);
    assert.equal(isSiteOpen(p, 'neu', route, false), false);
    assert.equal(nextSite(p, route, false), 'mine');
  }
});

test('B-311b Sternzähler zählt nur den Hauptweg, allOpen öffnet alle Orte', () => {
  assert.deepEqual(routeStars(emptyProgress()), { sum: 0, max: 24 });
  assert.deepEqual(routeStars(wonSites('meadow', 'ice', 'xmas', 'race')), { sum: 2, max: 24 });
  assert.deepEqual(openSites(emptyProgress()).length, 2);
  for (const { map } of WORLD_ROUTE) assert.equal(isSiteOpen(emptyProgress(), map, WORLD_ROUTE, true), true, map);
  assert.equal(isSiteOpen(emptyProgress(), 'gibtsnicht', WORLD_ROUTE, true), false);
  assert.equal(isSiteOpen(wonSites('meadow'), 'ice', [], false), false);
});

// ---------- B-313: Erststart ----------
import { hasPlayed, hasPlayedAny, markPlayed, markTowerBuilt, needsTowerHint, towerHintVisible, sanitizeProgress as clean } from '../src/progress.js';

test('B-313 gespielt: Eintrag in maps, nightmare oder endless zählt, lastMap nicht', () => {
  assert.equal(hasPlayedAny({ maps: {}, lastMap: 'meadow' }), false);
  assert.equal(hasPlayed({ maps: {}, lastMap: 'meadow' }, 'meadow'), false);
  for (const p of [{ maps: { ice: {} } }, { maps: {}, nightmare: { ice: {} } }, { maps: {}, endless: { ice: {} } }]) {
    assert.ok(hasPlayed(p, 'ice') && hasPlayedAny(p) && !hasPlayed(p, 'meadow'));
  }
});

test('B-313 Wellenstart zählt als gespielt und übersteht das Bereinigen; der Turm-Hinweis bleibt bis zum ersten Turm', () => {
  const p = { maps: {} };
  assert.equal(needsTowerHint(p), true);
  assert.equal(markPlayed(p, 'meadow'), true);
  assert.equal(markPlayed(p, 'meadow'), false, 'kein zweites Speichern');
  const loaded = clean(JSON.parse(JSON.stringify(p)));
  assert.ok(hasPlayed(loaded, 'meadow'));
  assert.equal(needsTowerHint(loaded), true, 'noch nie gebaut: auch nach dem Neuladen');
  assert.equal(markTowerBuilt(loaded), true);
  assert.equal(needsTowerHint(clean(JSON.parse(JSON.stringify(loaded)))), false, 'dauerhaft weg');
});

test('B-313 towerBuilt bleibt auch ohne maps erhalten; alte Spielstände sehen keinen Hinweis', () => {
  assert.equal(clean({ towerBuilt: true }).towerBuilt, true);
  assert.equal(needsTowerHint(clean({ towerBuilt: true })), false);
  assert.equal(needsTowerHint(clean({ maps: { meadow: { bestWave: 3, stars: 0 } } })), false);
  const old = clean({ maps: { meadow: { bestWave: 3, stars: 0 } } });
  markPlayed(old, 'ice');
  assert.equal(needsTowerHint(old), false);
});

test('B-313 Sichtbarkeit: nicht bei offenem Ring, Spielende oder stehendem Turm', () => {
  const state = { status: 'playing', towers: [] };
  const ui = { ring: null, selectedTowerId: null };
  assert.equal(towerHintVisible({ maps: {} }, state, ui), true);
  assert.equal(towerHintVisible({ maps: {} }, state, { ...ui, ring: { col: 1, row: 1 } }), false);
  assert.equal(towerHintVisible({ maps: {} }, { ...state, status: 'lost' }, ui), false);
  assert.equal(towerHintVisible({ maps: {} }, { ...state, towers: [{}] }, ui), false);
  assert.equal(towerHintVisible({ maps: {}, towerBuilt: true }, state, ui), false);
});


test('B-336: Alte Alva-Erklärungen werden einmalig ins Gegnerbuch übernommen', () => {
  const storage = fakeStorage({ [PROGRESS_KEY]: JSON.stringify({ maps: {}, seenEnemies: ['runner', 'runner', 'fremd'] }) });
  const progress = loadProgress(storage);
  assert.deepEqual(progress.encounteredEnemies, ['runner']);
  assert.ok(markEnemiesSeen(progress, ['boss']));
  assert.ok(saveProgress(storage, progress));
  const loaded = loadProgress(storage);
  assert.deepEqual(loaded.encounteredEnemies, ['runner']);
  assert.deepEqual(loaded.seenEnemies, ['runner', 'boss']);
});

test('B-336: Neue Profile schalten nur tatsächliche Begegnungen frei', () => {
  const storage = fakeStorage();
  const progress = loadProgress(storage);
  assert.ok(markEnemiesSeen(progress, ['runner']));
  assert.ok(saveProgress(storage, progress));
  const loaded = loadProgress(storage);
  assert.deepEqual(loaded.encounteredEnemies, []);
  assert.ok(markEnemyEncountered(loaded, 'runner'));
  assert.equal(markEnemyEncountered(loaded, 'runner'), false);
  assert.equal(markEnemyEncountered(loaded, 'fremd'), false);
  assert.ok(saveProgress(storage, loaded));
  assert.deepEqual(loadProgress(storage).encounteredEnemies, ['runner']);
});

test('B-363/B-364: Tagesserie und Quests speichern, laden und bereinigen', async () => {
  const { emptyDaily, claimDaily, recordQuestEvent } = await import('../src/daily.js');
  const p = emptyProgress();
  p.daily = emptyDaily();
  claimDaily(p.daily, '2026-12-01');
  claimDaily(p.daily, '2026-12-02');
  recordQuestEvent(p.daily, '2026-12-02', 'meteor');
  const storage = fakeStorage();
  assert.equal(saveProgress(storage, p), true);
  const back = loadProgress(storage);
  assert.equal(back.daily.streak, 2);
  assert.equal(back.daily.last, '2026-12-02');
  assert.deepEqual(back.daily.quest, p.daily.quest);
  // fehlendes Feld = keine Serie; kaputte Werte fallen weg
  assert.equal(sanitizeProgress({ maps: {} }).daily, undefined);
  assert.equal(sanitizeProgress({ daily: { last: 'kaputt', streak: 'x', seals: -1 } }).daily, undefined);
});

// Tageskarte erst nach dem Tutorial (Mensch 19.12.)
import { tutorialPassed, emptyProgress as emptyProgressT, markTutorialDone as markTutT } from '../src/progress.js';
test('tutorialPassed: neu nein, nach Tutorial ja, alter Stand mit Sternen ja', () => {
  const p = emptyProgressT();
  assert.equal(tutorialPassed(p), false);
  markTutT(p);
  assert.equal(tutorialPassed(p), true);
  const old = emptyProgressT();
  old.maps[MAP_ORDER[0]] = { bestWave: 5, stars: 1 };
  assert.equal(tutorialPassed(old), true);
});

// ---------- B-366b Teil 2: Belohnungen der Tagesserie (nur Optik) ----------
test('B-366b: Belohnung frei erst mit dem Serien-Abzeichen, fehlender Eintrag = an', async () => {
  const { isDailyRewardUnlocked, dailyRewardChosen, activeDailyCosmetics } = await import('../src/cosmetics.js');
  const { DAILY_REWARDS } = await import('../src/config.js');
  assert.deepEqual(DAILY_REWARDS.map((r) => [r.at, r.key]), [[3, 'alva'], [7, 'fireflies'], [14, 'pennant'], [30, 'moonlight']]);
  const p = { maps: {}, daily: { streak: 7, badges: [3, 7], seals: 0 } };
  assert.deepEqual(['alva', 'fireflies', 'pennant', 'moonlight'].map((k) => isDailyRewardUnlocked(p, k)), [true, true, false, false]);
  assert.equal(dailyRewardChosen(p, 'alva'), true, 'kein Eintrag = an');
  assert.deepEqual(activeDailyCosmetics(p), { alva: true, fireflies: true, pennant: null, moonlight: false });
  assert.deepEqual(activeDailyCosmetics({ maps: {} }), { alva: false, fireflies: false, pennant: null, moonlight: false }, 'alter Stand ohne daily');
});

test('B-366b: Schalter nur wenn frei, Aus bleibt aus, Wimpelfarbe wählbar und geprüft', async () => {
  const { setDailyReward, setPennantColor, pennantColor, activeDailyCosmetics } = await import('../src/cosmetics.js');
  const p = { maps: {}, daily: { streak: 14, badges: [3, 7, 14], seals: 0 } };
  assert.equal(setDailyReward(p, 'moonlight', false), false, 'gesperrt');
  assert.equal(p.cosmetics, undefined);
  assert.equal(setDailyReward(p, 'fireflies', false), true);
  assert.equal(activeDailyCosmetics(p).fireflies, false);
  assert.equal(pennantColor(p), 'rot');
  assert.equal(activeDailyCosmetics(p).pennant, 'rot');
  assert.equal(setPennantColor(p, 'blau'), true);
  assert.equal(setPennantColor(p, 'lila'), false);
  assert.equal(activeDailyCosmetics(p).pennant, 'blau');
  assert.equal(setDailyReward(p, 'pennant', false), true);
  assert.equal(activeDailyCosmetics(p).pennant, null);
  assert.equal(setPennantColor({ maps: {}, daily: { streak: 3, badges: [3], seals: 0 } }, 'blau'), false, 'Wimpel noch gesperrt');
});

test('B-366b: Speichern und Laden behält Belohnungs-Auswahl, Müll fällt weg, alte Stände laden', async () => {
  const { sanitizeProgress } = await import('../src/progress.js');
  const ok = sanitizeProgress({ maps: {}, cosmetics: { night: {}, daily: { alva: false, fireflies: 'ja', pennantColor: 'blau', x: true } }, dailyLineSeen: '2026-12-19' });
  assert.deepEqual(ok.cosmetics.daily, { alva: false, pennantColor: 'blau' });
  assert.equal(ok.dailyLineSeen, '2026-12-19');
  const bad = sanitizeProgress({ maps: {}, cosmetics: { night: {}, daily: { pennantColor: 'lila' } }, dailyLineSeen: 'gestern' });
  assert.equal(bad.cosmetics.daily, undefined);
  assert.equal(bad.dailyLineSeen, undefined);
  assert.equal(sanitizeProgress({ maps: {} }).cosmetics, undefined, 'alter Stand ohne Bereich');
});

test('B-366b: Alvas Tageszeile: nur frei und an, einmal je Tag, Text nach Datum, kein Spielwert', async () => {
  const { dailyLine, markDailyLineSeen } = await import('../src/alva-talk.js');
  const { setDailyReward } = await import('../src/cosmetics.js');
  const { DAILY_ALVA_LINES } = await import('../src/config.js');
  const p = { maps: {}, daily: { streak: 2, badges: [], seals: 0 } };
  assert.equal(dailyLine(p, '2026-12-19'), null, 'noch gesperrt');
  p.daily.badges = [3];
  const a = dailyLine(p, '2026-12-19');
  assert.equal(a.moment, 'daily');
  assert.ok(DAILY_ALVA_LINES.includes(a.pages[0]));
  assert.notEqual(dailyLine(p, '2026-12-20').pages[0], a.pages[0], 'anderer Tag, andere Zeile');
  assert.equal(dailyLine(p, 'kaputt'), null);
  assert.equal(markDailyLineSeen(p, '2026-12-19'), true);
  assert.equal(markDailyLineSeen(p, '2026-12-19'), false);
  assert.equal(dailyLine(p, '2026-12-19'), null, 'heute schon gezeigt');
  assert.ok(dailyLine(p, '2026-12-20'));
  setDailyReward(p, 'alva', false);
  assert.equal(dailyLine(p, '2026-12-21'), null, 'abgeschaltet');
});

test('B-387 Karawanenrast: erst nach dem Albtraum-Sieg am letzten Ort von Akt II spielbar, im Testmodus offen, Linden-Orte wie bisher', async () => {
  const { isMapPlayable, nightmareRoute, oldWorldReached } = await import('../src/progress.js');
  const fresh = emptyProgress();
  assert.equal(isMapPlayable(fresh, 'caravan', false), false);
  assert.equal(isMapPlayable(fresh, 'meadow', false), true);
  assert.equal(isMapPlayable(fresh, 'caravan', true), true, 'allOpen');
  const finale = nightmareRoute().at(-1).map;
  const reached = sanitizeProgress({ maps: {}, nightmare: { [finale]: { bestWave: 10, won: true } } });
  assert.equal(oldWorldReached(reached, false), true);
  assert.equal(isMapPlayable(reached, 'caravan', false), true);
  assert.equal(isMapPlayable(reached, 'gibtsnicht', false), false);
});
