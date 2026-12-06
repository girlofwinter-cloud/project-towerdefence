// Farbvorschau-Werkzeug: Farbrechnung, Umfärben, Overlay, Preset- und Argumentprüfung (ohne Browser).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { withGradientDefs, hexToHsl, hslToHex, gradeColor, recolor, previewName, validatePresets, parseArgs, DEFAULT_OUT } from '../tools/farbvorschau.mjs';

test('hexToHsl und hslToHex: Rundreise auf höchstens 1 Stufe genau', () => {
  for (const hex of ['#ff0000', '#5fae48', '#2b1a10', '#ffffff', '#808080', '#4f7fc8']) {
    const back = hslToHex(hexToHsl(hex));
    for (let i = 1; i < 7; i += 2) assert.ok(Math.abs(parseInt(hex.slice(i, i + 2), 16) - parseInt(back.slice(i, i + 2), 16)) <= 1, `${hex} -> ${back}`);
  }
});

test('gradeColor: Identität bleibt gleich, map gewinnt, Dunkeln macht dunkler', () => {
  assert.equal(gradeColor('#5fae48', {}), '#5fae48');
  assert.equal(gradeColor('#FFE08A', { map: { '#ffe08a': '#112233' }, light: 0.1 }), '#112233');
  assert.ok(hexToHsl(gradeColor('#5fae48', { light: 0.5 })).l < hexToHsl('#5fae48').l);
  assert.ok(Math.abs(hexToHsl(gradeColor('#ff0000', { hue: 120 })).h - 120) < 1);
});

test('recolor: nur Sechser-Hexfarben, Rest bleibt, Overlay vor </svg>', () => {
  const svg = '<svg viewBox="-10 0 100 50"><rect fill="#ff0000"/><rect fill="url(#g)" stroke="#fff"/></svg>';
  assert.equal(recolor(svg, {}), svg);
  const out = recolor(svg, { hue: 120, overlay: { color: '#000000', opacity: 0.5 } });
  assert.ok(!out.includes('#ff0000') && out.includes('url(#g)') && out.includes('stroke="#fff"'));
  assert.match(out, /<rect x="-10" y="0" width="100" height="50" fill="#000000" opacity="0.5"\/><\/svg>$/);
  assert.throws(() => recolor('<svg></svg>', { overlay: { color: '#000000' } }), /viewBox/);
});

test('Presets und Argumente werden geprüft', () => {
  assert.equal(previewName({ name: 'sturm nacht/1' }), 'sturm-nacht-1.png');
  assert.throws(() => validatePresets([]), /nicht-leere/);
  assert.throws(() => validatePresets([{}]), /name/);
  assert.throws(() => validatePresets([{ name: 'a' }, { name: 'a' }]), /doppelt/);
  assert.deepEqual(parseArgs(['a.svg', 'p.json']), { svgPath: 'a.svg', presetsPath: 'p.json', out: DEFAULT_OUT });
  assert.equal(parseArgs(['a.svg', 'p.json', '--out', 'x']).out, 'x');
  assert.throws(() => parseArgs(['a.svg']), /Aufruf/);
  assert.throws(() => parseArgs(['a.svg', 'p.json', '--out']), /Ordner/);
});

test('withGradientDefs: bekannte Verläufe werden als defs eingesetzt, unbekannte und vorhandene defs nicht', () => {
  const grads = { sea: { type: 'linear', x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, '#112233'], [1, '#445566']] } };
  const out = withGradientDefs('<svg viewBox="0 0 1 1"><rect fill="url(#sea)"/><rect fill="url(#nix)"/></svg>', grads);
  assert.match(out, /<svg viewBox="0 0 1 1"><defs><linearGradient id="sea"[^>]*><stop offset="0" stop-color="#112233"\/>/);
  assert.ok(!out.includes('id="nix"'));
  assert.equal(withGradientDefs('<svg><defs></defs><rect fill="url(#sea)"/></svg>', grads), '<svg><defs></defs><rect fill="url(#sea)"/></svg>');
  assert.ok(recolor('<svg viewBox="0 0 1 1"><rect fill="url(#coast-sea)"/></svg>', { hue: 120 }).includes('<linearGradient id="coast-sea"'));
});
