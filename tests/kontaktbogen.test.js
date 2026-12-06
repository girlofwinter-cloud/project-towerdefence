// B-296: Argumente, Dateinamen und Bogen des Kontaktbogen-Skripts (ohne Browser).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs, modesFor, shotName, sheetHtml, SIZES, DEFAULT_OUT } from '../tools/kontaktbogen.mjs';

const maps = { a: {}, b: { noNightmare: true } };

test('parseArgs: Karte, Standard-Ordner und --out', () => {
  assert.deepEqual(parseArgs(['a'], maps), { mapId: 'a', out: DEFAULT_OUT });
  assert.deepEqual(parseArgs(['--out', '/x', 'a'], maps), { mapId: 'a', out: '/x' });
});

test('parseArgs: Fehler bei fehlender, unbekannter Karte, fehlendem Ordner, Zusatzargument', () => {
  assert.throws(() => parseArgs([], maps), /fehlt/);
  assert.throws(() => parseArgs(['z'], maps), /Unbekannte/);
  assert.throws(() => parseArgs(['a', '--out'], maps), /Ordner/);
  assert.throws(() => parseArgs(['a', 'b'], maps), /Unerwartet/);
});

test('Modi, Dateinamen und Bogen', () => {
  assert.deepEqual(modesFor(maps.a), ['normal', 'nightmare']);
  assert.deepEqual(modesFor(maps.b), ['normal']);
  assert.equal(shotName('a', 'normal', [844, 390]), 'a-normal-844x390.png');
  assert.deepEqual(SIZES.map((s) => s[0]), [844, 1280, 1920, 2560]);
  const html = sheetHtml('a', ['normal', 'nightmare']);
  assert.equal(html.match(/<img /g).length, 8);
  assert.ok(html.includes('a-nightmare-2560x1440.png'));
});
