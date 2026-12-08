// Tests für den Skin-Schalter (B-301): Zeitfenster, Auswahl, Speicher, Code
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SKIN_WINDOWS, SKIN_SWITCH } from '../src/config.js';
import { skinIds } from '../src/skins.js';
import { createKeyCode } from '../src/secret.js';
import { inSkinWindow, availableSkins, nextSkin, chosenSkin, saveChosenSkin, loadSkinCode, saveSkinCode } from '../src/skin-switch.js';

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

test('Verfügbar: nur vorhandene Sätze im Fenster, mit Code alle, unabhängig vom Datum', () => {
  assert.ok(skinIds().includes('test'));
  assert.deepEqual(availableSkins(day(2026, 7, 4), false), [], 'außerhalb: Schalter verborgen');
  assert.deepEqual(availableSkins(day(2026, 12, 24), false), ['weihnacht'], 'im Fenster: Satz „weihnacht“ verfügbar (Datei seit B-303b)');
  assert.deepEqual(availableSkins(day(2026, 7, 4), true), skinIds(), 'Code öffnet alle');
  assert.deepEqual(availableSkins(day(2026, 12, 24), false, ['weihnacht', 'test']), ['weihnacht']);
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
  assert.doesNotThrow(() => { saveChosenSkin(kaputt, 'test'); saveSkinCode(kaputt, true); });
  assert.equal(loadSkinCode(kaputt), false);
  assert.equal(chosenSkin(null, ['test']), null);
});

test('Code: Tastenfolge schaltet um, Speicher merkt es', () => {
  assert.equal(SKIN_SWITCH.keys.join(''), 'hohoho');
  const c = createKeyCode(SKIN_SWITCH.keys);
  const res = [...'hohoho'].map((k) => c.feed(k));
  assert.equal(res.pop(), true);
  assert.equal(res.some(Boolean), false);
  const st = memory();
  assert.equal(loadSkinCode(st), false);
  saveSkinCode(st, true);
  assert.equal(loadSkinCode(st), true);
  assert.deepEqual(availableSkins(day(2026, 7, 4), loadSkinCode(st)), skinIds());
  saveSkinCode(st, false);
  assert.deepEqual(availableSkins(day(2026, 7, 4), loadSkinCode(st)), []);
});
