// Tests B-306: Weihnachts-Start-Promo (Variante A): Zeitfenster, Freischaltzustand, Regal-HTML, Zeile und Band. Nur Optik/UI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SKIN_WINDOWS, XMAS_PROMO } from '../src/config.js';
import { shelfView, shelfLayout, shelfHtml, rowHtml, mapCards } from '../src/screens.js';
import { xmasPromoState, xmasRibbonHtml, xmasPillHtml } from '../src/xmas-promo.js';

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

test('shelfHtml im Event: Deko, Schild, Siegel, Medaille am Lesezeichen Weihnachtsdorf; Pflanze und Sanduhr weichen', () => {
  const h = html(state(fresh, day(2026, 12, 8)));
  assert.match(h, /class="xmas-lamp"/);
  assert.equal((h.match(/class="xmas-cap"/g) ?? []).length, 4, 'Haube je Buch (drei Kapitel und das Event-Buch)');
  assert.match(h, /xmas-candle/); assert.match(h, /xmas-globe/); assert.match(h, /xmas-hat/); assert.match(h, /xmas-gift/);
  assert.match(h, /class="xmas-sign"/); assert.match(h, /class="xmas-seal"/);
  assert.match(h, /shelf-bm-wrap xmas/); assert.match(h, /bm-xmas-medal/, 'Medaille am Lesezeichen im Event-Buch');
  assert.ok(!/shelf-plant|shelf-hourglass/.test(h));
  assert.match(h, /Gewinne die Karte, hol den Skin!/);
  assert.match(h, />Ansehen</);
  assert.match(h, /bis 6\. Jan\./);
  assert.ok(!/NaN/.test(h));
});

test('shelfHtml im Event, Handy: kein Geschenkstapel, Lesezeichen Weihnachtsdorf im Fächer', () => {
  const h = html(state(fresh, day(2026, 12, 8)), 844, 390);
  assert.ok(!/xmas-gift/.test(h));
  assert.match(h, /data-map="xmas"/);
  assert.match(h, /bm-xmas-medal/);
  assert.match(h, /class="xmas-seal"/);
});

test('shelfHtml freigeschaltet: Haken, „freigeschaltet“, Knopf „Spielen“', () => {
  const h = html(state(won, day(2026, 12, 8)), 1280, 800, won);
  assert.match(h, /Weihnachts-Skin freigeschaltet/);
  assert.match(h, />Spielen</);
  assert.match(h, /xmas-seal done/);
  assert.ok(!/Gewinne die Karte/.test(h));
});

test('shelfHtml ohne Aktion (Fenster vorbei, Albtraum): normales Regal mit Pflanze und Sanduhr, keine Spur der Deko', () => {
  for (const h of [html(state(fresh, day(2027, 1, 7))), shelfHtml(shelfView(fresh, 'nightmare', { mapsOpen: true }), shelfLayout(1280, 800), xmasPromoState(fresh, 'normal', day(2026, 12, 8)))]) {
    assert.ok(!/xmas-/.test(h), 'kein xmas-Teil');
  }
  const plain = html(state(fresh, day(2027, 1, 7)));
  assert.match(plain, /shelf-plant/); assert.match(plain, /shelf-hourglass/);
  assert.match(plain, /data-map="xmas"/, 'Event-Buch und Karte bleiben im Regal');
  assert.ok(!/bm-xmas-medal|shelf-bm-wrap xmas/.test(plain), 'Medaille nur im Event');
});

test('rowHtml und Band: Pille nur an der Zeile Weihnachtsdorf im Event; Zustand vor und nach dem Sieg', () => {
  const cards = mapCards(fresh, { mapsOpen: true });
  const xmas = cards.find((c) => c.id === 'xmas'), race = cards.find((c) => c.id === 'race');
  const pre = state(fresh, day(2026, 12, 8)), post = state(won, day(2026, 12, 8));
  assert.match(rowHtml(xmas, 'normal', fresh, 24, pre), /class="xmas-pill"/);
  assert.match(rowHtml(xmas, 'normal', fresh, 24, pre), /aria-label="[^"]*Event: Sieg schaltet den Weihnachts-Skin frei"/);
  assert.match(rowHtml(xmas, 'normal', won, 24, post), /xmas-pill done/);
  assert.match(rowHtml(xmas, 'normal', won, 24, post), /Weihnachts-Skin freigeschaltet"/);
  assert.ok(!/xmas-pill/.test(rowHtml(race, 'normal', fresh, 24, pre)), 'andere Karten ohne Hinweis');
  assert.ok(!/xmas-pill/.test(rowHtml(xmas, 'normal', fresh, 24, null)), 'außerhalb des Fensters');
  assert.equal(xmasPillHtml(null), ''); assert.equal(xmasRibbonHtml(null), '');
  assert.match(xmasRibbonHtml(pre), /Sieg schaltet den Weihnachts-Skin frei/);
  assert.match(xmasRibbonHtml(post), /xmas-ribbon done/);
  assert.match(xmasRibbonHtml(post), /Weihnachts-Skin freigeschaltet/);
});

test('style.css: reduced motion stoppt Lichterkette, Flamme, Schein, Stern und Wippen des Lesezeichens', () => {
  const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  const block = css.match(/@media \(prefers-reduced-motion: reduce\) \{ \.gl, [^}]*\}/)?.[0] ?? '';
  for (const sel of ['.gl', '.cgl', '.flame', '.starpulse', '.shelf-bm-wrap.xmas .shelf-bm']) assert.ok(block.includes(sel), sel);
  assert.match(block, /animation: none/);
});
