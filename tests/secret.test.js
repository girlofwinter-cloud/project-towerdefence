import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SECRET } from '../src/config.js';
import { createKeyCode, createTapCode, loadSecretOpen, saveSecretOpen } from '../src/secret.js';
import { isMapOpen, emptyProgress, MAP_ORDER } from '../src/progress.js';

const mem = () => { const d = {}; return { getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } }; };

test('Tastenfolge: vollständige Eingabe löst aus, danach wieder von vorn', () => {
  const c = createKeyCode();
  const res = SECRET.keys.map((k) => c.feed(k));
  assert.deepEqual(res, SECRET.keys.map((_, i) => i === SECRET.keys.length - 1));
  assert.equal(SECRET.keys.map((k) => c.feed(k)).pop(), true);
});

test('Tastenfolge: falsche Taste setzt zurück, erste Taste zählt als Neuanfang', () => {
  const c = createKeyCode();
  for (const k of SECRET.keys.slice(0, 5)) c.feed(k);
  c.feed('x');
  assert.equal(SECRET.keys.slice(1).map((k) => c.feed(k)).some(Boolean), false);
  const d = createKeyCode();
  d.feed('x'); d.feed(SECRET.keys[0]); // Neuanfang mit erster Taste
  assert.equal(SECRET.keys.slice(1).map((k) => d.feed(k)).pop(), true);
});

test('Titel-Tipps: nur schnelle Folge zählt', () => {
  const t = createTapCode();
  let r = false;
  for (let i = 0; i < SECRET.titleTaps; i++) r = t.tap(i * 100);
  assert.equal(r, true);
  const u = createTapCode();
  for (let i = 0; i < SECRET.titleTaps; i++) assert.equal(u.tap(i * (SECRET.tapGapMs + 50)), false);
});

test('Schalter: speichern, laden, kaputter Speicher ist aus', () => {
  const s = mem();
  assert.equal(loadSecretOpen(s), false);
  saveSecretOpen(s, true);
  assert.equal(loadSecretOpen(s), true);
  saveSecretOpen(s, false);
  assert.equal(loadSecretOpen(s), false);
  const bad = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  assert.equal(loadSecretOpen(bad), false);
  assert.doesNotThrow(() => saveSecretOpen(bad, true));
  assert.equal(loadSecretOpen(null), false);
});

test('Mit Schalter sind alle Karten offen, ohne nur Kapitel 1', () => {
  const p = emptyProgress();
  assert.equal(MAP_ORDER.every((id) => isMapOpen(p, id, true)), true);
  assert.equal(MAP_ORDER.every((id) => isMapOpen(p, id, false)), false);
});

test('Albtraum: mit Code auf jeder Albtraum-Karte offen, Fortschritt bleibt leer', async () => {
  const { isNightmareUnlocked, setNightmareOpenAll, NIGHTMARE_MAP_ORDER } = await import('../src/progress.js');
  const p = emptyProgress();
  try {
    assert.equal(NIGHTMARE_MAP_ORDER.some((id) => isNightmareUnlocked(p, id)), false);
    setNightmareOpenAll(true);
    assert.equal(NIGHTMARE_MAP_ORDER.every((id) => isNightmareUnlocked(p, id)), true);
    assert.equal(isNightmareUnlocked(p, 'gibtsnicht'), false);
    assert.deepEqual(p, emptyProgress());
  } finally { setNightmareOpenAll(false); }
});

test('Code ist „makeitso“, Großschreibung egal', () => {
  assert.equal(SECRET.keys.join(''), 'makeitso');
  const c = createKeyCode();
  assert.equal([...'MaKeItSo'].map((k) => c.feed(k)).pop(), true);
});
