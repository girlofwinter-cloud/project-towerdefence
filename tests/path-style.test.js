import test from 'node:test';
import assert from 'node:assert/strict';
import { PATH_STYLE, restylePaths } from '../src/path-style.js';

test('jede Wegfarbe wird in ihrer Szene gefunden und ersetzt', async () => {
  for (const [name, style] of Object.entries(PATH_STYLE)) {
    const mod = await import(`../src/scenes/${name}-scene.js`);
    const svg = Object.entries(mod).find(([k, v]) => k.endsWith('SCENE') && typeof v === 'string')[1];
    const out = restylePaths(name, svg);
    assert.notEqual(out, svg, name);
    assert.equal(style.von.length, style.nach.length, name);
    assert.ok(out.includes(`fill="${style.nach[1]}"`), name);
  }
});

test('kurze Teile gleicher Farbe und andere Szenen bleiben', () => {
  const small = '<path d="M0 0H2Z" fill="#46261a"/>';
  assert.equal(restylePaths('echo', small), small);
  assert.equal(restylePaths('meadow', small), small);
});
