// B-381b: Insel-Optik (Marker, Sprechblase, Schild, Rahmen, Gebietsnamen, Leiste-Maße). Reine Logik und Zeichnen auf Mock-Canvas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { WORLD_INSEL, WORLD_VIEW, SITE_STATES } from '../src/config.js';
import { worldView, worldLayout, placeBox } from '../src/world-view.js';
import { worldPlaceHtml, schildHtml } from '../src/screens.js';
import { drawWorldBase, drawWorldFrame, markerKind, worldArt } from '../src/render-world.js';
import { INSEL_MARKER, INSEL_RAHMEN, INSEL_SCHILD } from '../src/scenes/insel-art.js';
import { parseFigure } from '../src/svg-figure.js';
import { mockCtx } from './helpers.js';

const DIR = new URL('../docs/design/export/weltebenen/figures/', import.meta.url);
const WINDOWS = [[1280, 800], [1920, 1080], [2560, 1440], [844, 390], [667, 375]];
const won = (...ids) => ({ maps: Object.fromEntries(ids.map((id) => [id, { bestWave: 20, stars: 3 }])) });

test('B-381b alle neuen SVGs lesen ohne NaN, Datenmodul entspricht dem Export', () => {
  const files = fs.readdirSync(DIR).filter((f) => f.startsWith('marker-') || f.startsWith('rahmen-insel') || f.startsWith('schild-') || f.startsWith('siegel-'));
  assert.ok(files.length >= 12);
  for (const f of files) {
    const els = parseFigure(fs.readFileSync(new URL(f, DIR), 'utf8')).all;
    assert.ok(els.length > 0 && els.every((e) => e.box.every(Number.isFinite)), f);
  }
  const count = (f) => parseFigure(fs.readFileSync(new URL(f, DIR), 'utf8')).all.length;
  for (const k of ['unerreicht', 'ziel', 'sammeln', 'bonus', 'event']) assert.equal(parseFigure(INSEL_MARKER[k]).all.length, count(`marker-${k}.svg`), k);
  assert.equal(parseFigure(INSEL_SCHILD).all.length, count('schild-fortschritt.svg'));
  assert.equal(parseFigure(INSEL_RAHMEN.inhalt).all.length, count('rahmen-insel.svg'));
});

test('B-381b Karten-Mitte liegt in der Mitte der Region, Karte über der Leiste (alle fünf Geräte)', () => {
  for (const [w, h] of WINDOWS) {
    const L = worldLayout(w, h);
    const F = WORLD_INSEL.devices[L.size];
    assert.deepEqual(L.frame, F, `${w}x${h}`);
    const cx = F.rahmen + (w - 2 * F.rahmen) / 2;
    const cy = F.rahmen + (h - 2 * F.rahmen - F.leiste - F.luecke) / 2;
    assert.ok(Math.abs(L.x(WORLD_VIEW.center[0]) - cx) <= 2, `Mitte x ${w}x${h}`);
    assert.ok(Math.abs(L.y(WORLD_VIEW.center[1]) - cy) <= 2, `Mitte y ${w}x${h}`);
    assert.ok(L.y(1000) <= h - F.rahmen - F.leiste - F.luecke + 0.5, `sichere Zone endet über der Leiste ${w}x${h}`);
  }
  assert.deepEqual(WORLD_INSEL.devices.quer, { rahmen: 4, leiste: 44, luecke: 4 });
});

test('B-381b worldView: jeder Ort hat einen Ortszustand, genau ein Ziel', () => {
  const v = worldView(won('meadow', 'ice'));
  assert.ok(v.places.every((p) => Object.values(SITE_STATES).includes(p.state)));
  assert.deepEqual(v.places.filter((p) => p.state === SITE_STATES.next).map((p) => p.id), [v.next]);
  assert.equal(v.places.find((p) => p.id === 'meadow').state, SITE_STATES.done);
  assert.equal(worldView({ maps: {} }, { act: 2 }).places.filter((p) => p.state === SITE_STATES.next).length <= 1, true);
});

test('B-381b Markerart: Specials bonus/event nie Ziel, geschafft ohne Marker, Ziel/Sammeln/Unerreicht nach Zustand', () => {
  const v = worldView(won('meadow'));
  const kind = (id) => markerKind(v.places.find((p) => p.id === id));
  assert.equal(kind('meadow'), null);
  assert.equal(kind(v.next), 'ziel');
  assert.equal(kind('race'), 'bonus');
  assert.equal(kind('manta'), 'bonus');
  assert.equal(kind('xmas'), 'event');
  assert.equal(kind('volcano'), 'unerreicht');
  const all = worldView(won(...v.places.filter((p) => p.type === 'route').map((p) => p.id)));
  assert.equal(all.places.filter((p) => markerKind(p) === 'sammeln').length, 0, 'alles volle Sterne: nichts zu sammeln');
  const part = { maps: Object.fromEntries(all.places.filter((p) => p.type === 'route').map((p) => [p.id, { bestWave: 20, stars: p.id === 'ice' ? 1 : 3 }])) };
  const w = worldView(part);
  assert.deepEqual(w.places.filter((p) => markerKind(p) === 'sammeln').map((p) => p.id), ['ice']);
  assert.equal(w.collect, 'ice');
});

test('B-381b Marker sitzen am Ort: genau ein Ziel-Marker wird gezeichnet', () => {
  const view = worldView(won('meadow'));
  const L = worldLayout(1280, 800);
  const art = worldArt();
  const log = [];
  const m = mockCtx();
  const ctx = new Proxy(m.ctx, { get: (t, k) => (k === 'translate' ? (...a) => { log.push(a); } : t[k]) });
  drawWorldBase(ctx, L, view, 1, null);
  const next = view.places.find((p) => p.next);
  const off = WORLD_INSEL.marker[next.id];
  assert.ok(log.some(([x, y]) => x === next.at[0] + off[0] && y === next.at[1] + off[1]), 'Ziel-Marker am Fuß der Stange');
  assert.equal(m.depth, 0);
  assert.ok(art.marker.ziel.length > 0);
});

test('B-381b Gebietsnamen: Lilita One, Cremefüllung mit Tintenrand, Mindestgröße nach Gerät, 7 Namen', () => {
  const N = WORLD_INSEL.names;
  assert.equal(N.list.length, 7);
  assert.equal(N.font, 'Lilita One');
  const fonts = new Set();
  const m = mockCtx();
  const ctx = new Proxy(m.ctx, { set: (t, k, v) => { if (k === 'font') fonts.add(v); t[k] = v; return true; } });
  drawWorldBase(ctx, worldLayout(844, 390), worldView({ maps: {} }), 1, null);
  assert.ok(m.counts.strokeText > 0 && m.counts.fillText === m.counts.strokeText);
  assert.ok([...fonts].every((f) => f.includes("'Lilita One'")));
  const sizes = [...fonts].map((f) => parseFloat(f));
  assert.ok(sizes.every((s) => s * worldLayout(844, 390).s >= N.minPxPhone - 0.01), 'auf dem Schirm mindestens 14 px');
  assert.equal(m.props.fillStyle, N.fill);
  assert.equal(m.props.strokeStyle, N.stroke);
});

test('B-381b Rahmen: Desktop zeichnet Kacheln ausgeglichen, Handy nichts (CSS-Rand), Akt II dunkelt ein', () => {
  const day = mockCtx();
  drawWorldFrame(day.ctx, worldLayout(1280, 800), 1, false);
  assert.equal(day.depth, 0);
  assert.ok(day.counts.clip > 0 && !('fillRect' in day.counts));
  const phone = mockCtx();
  drawWorldFrame(phone.ctx, worldLayout(844, 390), 1, false);
  assert.ok(!phone.counts.clip, 'Handy ohne Canvas-Rahmen');
  const night = mockCtx();
  drawWorldFrame(night.ctx, worldLayout(1280, 800), 1, true);
  assert.equal(night.counts.fillRect, 1);
  assert.equal(night.props.fillStyle, WORLD_INSEL.nightTint);
});

test('B-381b Sprechblase: nur am Ziel, "Hier geht\'s los!" ohne Sieg, sonst "Weiter hier!"', () => {
  const L = worldLayout(1280, 800);
  const html = (v, id) => { const p = v.places.find((x) => x.id === id); return worldPlaceHtml(p, placeBox(L, p)); };
  const fresh = worldView({ maps: {} });
  assert.match(html(fresh, 'meadow'), /class="wp-bubble"[^>]*>Hier geht's los!</);
  assert.doesNotMatch(html(fresh, 'ice'), /wp-bubble/);
  const played = worldView({ maps: { meadow: { bestWave: 20, stars: 2 } } });
  assert.match(html(played, 'ice'), /class="wp-bubble"[^>]*>Weiter hier!</);
  assert.equal((html(played, 'meadow').match(/wp-bubble/g) ?? []).length, 0);
  assert.match(html(played, 'ice'), /site-naechstes-ziel/);
});

test('B-381b Fortschrittsschild: gemalte Tafel mit Text', () => {
  const svg = schildHtml('12 / 24');
  assert.match(svg, /^<svg class="bc-schild"/);
  assert.match(svg, />12 \/ 24<\/text>/);
});

test('B-381b Pflicht-Selektoren bleiben im Markup', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const sel of ['id="world"', 'id="world-card"', 'class="world-bar"', 'class="wbtn wbtn-gold world-continue"', 'class="world-frame"']) assert.ok(html.includes(sel), sel);
});
