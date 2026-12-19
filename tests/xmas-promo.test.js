// Tests B-306: Weihnachts-Start-Promo (Variante A): Zeitfenster, Freischaltzustand, Regal-HTML, Zeile und Band. Nur Optik/UI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SKIN_WINDOWS, XMAS_PROMO } from '../src/config.js';
import { shelfView, shelfLayout, shelfHtml } from '../src/screens.js';
import { xmasPromoState } from '../src/xmas-promo.js';

const day = (y, m, d) => new Date(y, m - 1, d);
const fresh = { maps: {} };
const won = { maps: {}, skins: { unlocked: ['weihnacht'] } };

test('xmasPromoState: nur im Fenster und im Modus Normal; Datum bis aus SKIN_WINDOWS.to', () => {
  assert.equal(xmasPromoState(fresh, 'normal', day(2026, 11, 30)), null, 'vor dem Fenster');
  assert.equal(xmasPromoState(fresh, 'normal', day(2027, 1, 7)), null, 'nach dem Fenster');
  assert.equal(xmasPromoState(fresh, 'nightmare', day(2026, 12, 8)), null, 'Albtraum');
  assert.equal(xmasPromoState(fresh, 'endless', day(2026, 12, 8)), null, 'Endlos');
  assert.deepEqual(xmasPromoState(fresh, 'normal', day(2026, 12, 1)), { unlocked: false, until: '6. Jan.' });
  assert.equal(xmasPromoState(fresh, 'normal', day(2027, 1, 6)).until, '6. Jan.', 'letzter Tag');
  const [m, d] = SKIN_WINDOWS.weihnacht.to.split('-').map(Number);
  assert.equal(xmasPromoState(fresh, 'normal', day(2026, 12, 8)).until, `${d}. ${XMAS_PROMO.months[m - 1]}`);
});

test('xmasPromoState: freigeschaltet aus progress.skins.unlocked; nach dem Fensterende weg, auch der Haken', () => {
  assert.equal(xmasPromoState(won, 'normal', day(2026, 12, 8)).unlocked, true);
  assert.equal(xmasPromoState(null, 'normal', day(2026, 12, 8)).unlocked, false, 'ohne Fortschritt');
  assert.equal(xmasPromoState(won, 'normal', day(2027, 2, 1)), null);
});

const html = (promo, w = 1280, h = 800, p = fresh) => shelfHtml(shelfView(p, 'normal', { mapsOpen: true }), shelfLayout(w, h), promo);
const state = (p, now) => xmasPromoState(p, 'normal', now);

test('style.css: reduced motion stoppt Lichterkette, Flamme, Schein, Stern und Wippen des Lesezeichens', () => {
  const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  const block = css.match(/@media \(prefers-reduced-motion: reduce\) \{ \.gl, [^}]*\}/)?.[0] ?? '';
  for (const sel of ['.gl', '.cgl', '.flame', '.starpulse', '.shelf-bm-wrap.xmas .shelf-bm']) assert.ok(block.includes(sel), sel);
  assert.match(block, /animation: none/);
});
