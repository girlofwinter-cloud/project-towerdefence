// Tests für den Skin-Schalter (B-301): Zeitfenster, Auswahl, Speicher, Code
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SKIN_WINDOWS, SKIN_UNLOCKS, SKIN_SWITCH } from '../src/config.js';
import { skinIds } from '../src/skins.js';
import { inSkinWindow, availableSkins, unlockedSkins, skinsUnlockedBy, unlockSkinsForWin, nextSkin, chosenSkin, saveChosenSkin } from '../src/skin-switch.js';

const day = (y, m, d) => new Date(y, m - 1, d);
const memory = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; };

test('Fenster: vor, in und nach dem Fenster (über den Jahreswechsel)', () => {
  assert.equal(inSkinWindow('weihnacht', day(2026, 11, 30)), false, 'vor');
  assert.equal(inSkinWindow('weihnacht', day(2026, 12, 1)), true, 'erster Tag');
  assert.equal(inSkinWindow('weihnacht', day(2026, 12, 24)), true, 'in');
  assert.equal(inSkinWindow('weihnacht', day(2027, 1, 6)), true, 'letzter Tag');
  assert.equal(inSkinWindow('weihnacht', day(2027, 1, 7)), false, 'nach');
  assert.equal(inSkinWindow('weihnacht', day(2026, 7, 4)), false, 'Sommer');
});

test('Fenster: ohne Eintrag oder mit null nie, Fenster im selben Jahr', () => {
  assert.equal(inSkinWindow('test', day(2026, 12, 24)), false);
  assert.equal(inSkinWindow('gibt-es-nicht', day(2026, 12, 24)), false);
  assert.equal(inSkinWindow('__proto__', day(2026, 12, 24)), false);
  SKIN_WINDOWS.sommer = { from: '06-01', to: '08-31' };
  try {
    assert.equal(inSkinWindow('sommer', day(2026, 5, 31)), false);
    assert.equal(inSkinWindow('sommer', day(2026, 7, 1)), true);
    assert.equal(inSkinWindow('sommer', day(2026, 9, 1)), false);
  } finally { delete SKIN_WINDOWS.sommer; }
});

test('Verfügbar: nur freigeschaltete vorhandene Sätze, Datum egal', () => {
  assert.ok(skinIds().includes('test'));
  assert.deepEqual(availableSkins({ maps: {} }), [], 'nichts freigeschaltet: keine Zeile');
  assert.deepEqual(availableSkins({ maps: {}, skins: { unlocked: ['test'] } }), ['test']);
  assert.deepEqual(availableSkins({ maps: {}, skins: { unlocked: ['weihnacht'] } }), ['weihnacht'], 'freigeschalteter Satz mit Datei (B-303b) zählt');
  assert.deepEqual(availableSkins({ maps: {}, skins: { unlocked: ['gibtsnicht'] } }), [], 'Satz ohne Datei zählt nicht');
  assert.deepEqual(availableSkins(null, ['a', 'b']), []);
  assert.deepEqual(unlockedSkins({ skins: { unlocked: ['a', 5] } }), ['a']);
});

test('Freischalten: Sieg auf der Karte nur im Fenster, danach für immer (Fake-Satz und Testsatz)', () => {
  SKIN_WINDOWS.fake = { from: '12-01', to: '01-06' };
  SKIN_UNLOCKS.fake = { map: 'm1' };
  SKIN_UNLOCKS.test = { map: 'm2' };
  try {
    const ids = ['fake', 'test'];
    assert.deepEqual(skinsUnlockedBy('m1', day(2026, 12, 24), ids), ['fake']);
    assert.deepEqual(skinsUnlockedBy('m1', day(2026, 7, 4), ids), [], 'außerhalb des Fensters nichts');
    assert.deepEqual(skinsUnlockedBy('andere', day(2026, 12, 24), ids), [], 'falsche Karte');
    assert.deepEqual(skinsUnlockedBy('m2', day(2026, 12, 24), ids), [], 'Satz ohne Fenster (test: null) nie');
    assert.deepEqual(skinsUnlockedBy('m1', day(2026, 12, 24), ['unbekannt']), []);
    const p = { maps: {} };
    assert.deepEqual(unlockSkinsForWin(p, 'm1', day(2026, 7, 4), ids), []);
    assert.equal(p.skins, undefined, 'außerhalb: nichts gespeichert');
    assert.deepEqual(unlockSkinsForWin(p, 'm1', day(2026, 12, 24), ids), ['fake']);
    assert.deepEqual(unlockSkinsForWin(p, 'm1', day(2026, 12, 25), ids), [], 'nicht doppelt neu');
    assert.deepEqual(p.skins.unlocked, ['fake']);
    assert.deepEqual(availableSkins(p, ids), ['fake'], 'bleibt nach dem Fenster verfügbar');
  } finally { delete SKIN_WINDOWS.fake; delete SKIN_UNLOCKS.fake; delete SKIN_UNLOCKS.test; }
});

test('Schalter: aus -> Satz 1 -> Satz 2 -> aus, ohne Sätze nichts', () => {
  assert.equal(nextSkin(null, ['a', 'b']), 'a');
  assert.equal(nextSkin('a', ['a', 'b']), 'b');
  assert.equal(nextSkin('b', ['a', 'b']), null);
  assert.equal(nextSkin('weg', ['a']), 'a', 'unbekannte Wahl = von vorn');
  assert.equal(nextSkin(null, []), null);
});

test('Speicher: Wahl bleibt, gilt nur solange wählbar; kaputter Speicher wirft nicht', () => {
  const st = memory();
  assert.equal(chosenSkin(st, ['test']), null);
  saveChosenSkin(st, 'test');
  assert.equal(chosenSkin(st, ['test']), 'test');
  assert.equal(chosenSkin(st, []), null, 'Fenster vorbei: Skin aus');
  saveChosenSkin(st, null);
  assert.equal(chosenSkin(st, ['test']), null);
  const kaputt = { getItem() { throw new Error('gesperrt'); }, setItem() { throw new Error('gesperrt'); } };
  assert.equal(chosenSkin(kaputt, ['test']), null);
  assert.doesNotThrow(() => { saveChosenSkin(kaputt, 'test') });
  assert.equal(chosenSkin(null, ['test']), null);
});
