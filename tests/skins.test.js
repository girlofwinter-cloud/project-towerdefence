// Tests für den Skin-Baukasten (B-300): Aufsätze nur Optik, nie Spielwerte
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { ENEMY_TYPES, ENEMY_ANCHORS } from '../src/config.js';
import { enemyFigure, ENEMY_KINDS } from '../src/figures.js';
import { setEnemySkin, getEnemySkin, skinSet, skinIds, skinSvg, skinKey } from '../src/skins.js';
import { mockCtx } from './helpers.js';
import { parseFigure, boxOf, drawElements } from '../src/svg-figure.js';

afterEach(() => setEnemySkin(null));

test('Skins: Spielwerte bleiben mit Skin unverändert', () => {
  const before = JSON.stringify(ENEMY_TYPES);
  assert.ok(setEnemySkin('test'));
  assert.equal(getEnemySkin(), 'test');
  for (const t of ENEMY_KINDS) enemyFigure(t, false);
  assert.equal(JSON.stringify(ENEMY_TYPES), before);
  assert.equal(setEnemySkin('gibt-es-nicht'), false);
  assert.equal(getEnemySkin(), null);
  assert.ok(skinIds().includes('test'));
});

test('Skins: Figur mit Skin hat mehr Elemente, gleiche Maße; ohne Skin wie vorher; Schlüssel getrennt', () => {
  const plain = enemyFigure('grunt', false);
  setEnemySkin('test');
  const skinned = enemyFigure('grunt', false);
  assert.notEqual(skinned, plain, 'eigener Cache-Eintrag');
  assert.ok(skinned.els.length > plain.els.length);
  assert.ok(skinned.box[1] <= plain.box[1], 'Box wächst mit dem Aufsatz nach oben');
  assert.ok(skinned.box[1] < plain.box[1], 'Mütze ragt über den alten Rand');
  assert.deepEqual([skinned.w, skinned.h, skinned.big], [plain.w, plain.h, plain.big]);
  assert.equal(skinKey('grunt'), ':stest');
  setEnemySkin(null);
  assert.equal(enemyFigure('grunt', false), plain, 'ohne Skin dieselbe Figur wie heute');
  assert.equal(skinKey('grunt'), '');
});

test('Skins: Typ ohne Eintrag im Satz bleibt unverändert', () => {
  const plain = enemyFigure('mage', false);
  setEnemySkin('test');
  assert.equal(skinSvg('mage'), '');
  assert.equal(skinKey('mage'), '');
  assert.equal(enemyFigure('mage', false), plain);
});

test('Skins: fehlender Anker oder unbekannter Typ wird übersprungen, wirft nicht', () => {
  const set = skinSet('test');
  const saved = set.parts;
  try {
    set.parts = { ...saved, ember: [{ svg: '<circle r="3" fill="#fff"/>', anchor: 'hand', dx: 0, dy: 0, scale: 1 }], gibtsnicht: [{ svg: '<circle r="3"/>', anchor: 'head' }] };
    setEnemySkin('test');
    assert.ok(!Object.hasOwn(ENEMY_ANCHORS.ember, 'hand'));
    assert.equal(skinSvg('ember'), '');
    assert.equal(skinSvg('gibtsnicht'), '');
    setEnemySkin(null);
    const plain = enemyFigure('ember', false);
    setEnemySkin('test');
    assert.equal(enemyFigure('ember', false), plain, 'übersprungen: dieselbe Figur wie ohne Skin');
  } finally { set.parts = saved; }
});

test('Skins: eingefroren, Albtraum, Variante und Boss liefern gültige Figuren mit Aufsatz', () => {
  const cases = [['grunt', true, 0, null], ['grunt', true, 0, 'A'], ['grunt', false, 0, 'B'], ['tank', true, 0, null], ['tank', false, 0, 'C'], ['runner', false, 0, null]];
  for (const [t, ice, v, nm] of cases) {
    setEnemySkin(null);
    const plain = enemyFigure(t, ice, v, nm);
    setEnemySkin('test');
    const f = enemyFigure(t, ice, v, nm);
    assert.ok(f.els.length > plain.els.length, `${t} ice=${ice} nm=${nm}: Aufsatz da`);
    assert.ok(f.box.every(Number.isFinite) && f.box[2] > f.box[0] && f.box[3] > f.box[1]);
    assert.ok(f.box[0] <= plain.box[0] && f.box[1] <= plain.box[1] && f.box[2] >= plain.box[2] && f.box[3] >= plain.box[3], `${t}: Box enthält die alte`);
    if (nm) assert.ok(f.body && f.nm, 'Albtraum-Aufbau (Randlicht, body) bleibt');
  }
  // Fledermaus-Flügel, Schaufel, Umhang: alle Typen und Varianten mit Skin ohne Fehler
  for (const t of ENEMY_KINDS) for (const v of [0, 1, 2]) for (const ice of [false, true]) {
    const f = enemyFigure(t, ice, v);
    assert.ok(f && f.box.every(Number.isFinite) && f.els.length > 0, `${t} v${v} ice=${ice}`);
  }
});

test('Skins: drawEnemy zeichnet mit Skin ohne Fehler, Sprite getrennt je Skin', async () => {
  const { drawEnemy } = await import('../src/render-enemies.js');
  const draw = (type, slowUntil = 0, nm = null) => {
    const m = mockCtx();
    drawEnemy(m.ctx, { id: 3, type, x: 100, y: 100, dist: 10, hp: 5, maxHp: 10, slowUntil, radius: 10, speed: 1 }, 1, undefined, false, false, nm);
    assert.equal(m.depth, 0, 'save/restore ausgewogen');
    return m.counts;
  };
  const withoutSkin = draw('grunt').fill || 0;
  setEnemySkin('test');
  assert.equal(skinKey('grunt', 'x'), '', 'unbekannter Anker: kein Skin im Schlüssel');
  assert.notEqual(skinKey('grunt'), skinKey('mage'), 'Sprite-Schlüssel mit Skin unterscheidet sich');
  for (const t of ['grunt', 'runner', 'tank', 'boss', 'necro', 'digger', 'bat']) draw(t);
  draw('grunt', 999); // eingefroren
  draw('tank', 0, 'A'); // Albtraum
  assert.ok(draw('grunt').fill > withoutSkin, 'mehr Füllungen mit Mütze (Mütze und Bommel)');
});

test('Skins: svg-figure liest translate/scale, Box und Zeichnen folgen der Verschiebung', async () => {
  const { parseFigure, boxOf, drawElements } = await import('../src/svg-figure.js');
  const p = parseFigure('<g transform="translate(10 20) scale(2)"><circle cx="0" cy="0" r="3" fill="#fff"/></g><circle cx="0" cy="0" r="3" fill="#fff"/>');
  assert.deepEqual(boxOf([p.all[0]]), [4, 14, 16, 26]);
  assert.deepEqual(boxOf([p.all[1]]), [-3, -3, 3, 3]);
  const m = mockCtx();
  drawElements(m.ctx, p.all);
  assert.equal(m.counts.translate, 1);
  assert.equal(m.counts.scale, 1);
  assert.equal(m.depth, 0);
  assert.equal(p.all[0].xf.s, 2, 'Verschiebung bleibt am Element');
});

// Elementzahl der Aufsätze eines Typs (aus dem SVG-Text des Satzes)
const partEls = (t, ak = t) => parseFigure(skinSvg(t, ak)).all.length;
const fig = (skin, ...a) => { setEnemySkin(skin); return enemyFigure(...a); };

test('Skins: Elementzahl = ohne Skin + Aufsatz-Elemente, Box oben größer, Aufsatz am Ende von els', () => {
  for (const t of ['grunt', 'runner', 'tank']) {
    const plain = fig(null, t, false);
    const f = fig('test', t, false);
    const n = partEls(t);
    assert.ok(n > 0);
    assert.equal(f.els.length, plain.els.length + n, t);
    assert.deepEqual(f.els.slice(0, plain.els.length).map((e) => e.d || e.shape), plain.els.map((e) => e.d || e.shape));
    assert.ok(f.els.slice(-n).every((e) => e.xf), 'Aufsatz-Elemente tragen die Platzierung');
    if (t !== 'runner') assert.ok(f.box[1] < plain.box[1], `${t}: f.box[1] kleiner (Balken rutscht höher)`);
  }
});

test('Skins: Necro (front, nicht cloak), Digger (still, nicht shovel)', () => {
  const set = skinSet('test');
  const saved = set.parts;
  try {
    set.parts = { ...saved, necro: [{ svg: '<circle r="3" fill="#fff"/>', anchor: 'head' }], digger: [{ svg: '<circle r="3" fill="#fff"/>', anchor: 'head' }] };
    const nPlain = fig(null, 'necro', false), dPlain = fig(null, 'digger', false);
    const n = fig('test', 'necro', false), d = fig('test', 'digger', false);
    assert.equal(n.front.length, nPlain.front.length + 1);
    assert.equal(n.cloak.length, nPlain.cloak.length);
    assert.ok(n.front.at(-1).xf);
    assert.equal(d.still.length, dPlain.still.length + 1);
    assert.equal(d.shovel.length, dPlain.shovel.length);
    assert.ok(d.still.at(-1).xf);
  } finally { set.parts = saved; setEnemySkin(null); }
});

test('Skins: Albtraum A/B/C: Aufsatz in nm.els, Aufbau unverändert', () => {
  for (const nm of ['A', 'B', 'C']) {
    for (const t of ['grunt', 'tank']) {
      const plain = fig(null, t, false, 0, nm);
      const f = fig('test', t, false, 0, nm);
      const k = partEls(t);
      assert.equal(f.nm.els.length, plain.nm.els.length + k, `${t} ${nm}`);
      assert.ok(f.nm.els.at(-1).xf);
      assert.equal(f.nm.under.length, plain.nm.under.length);
      assert.equal(f.nm.rim, f.els[1]);
      assert.equal(f.els.length, plain.els.length + k);
      assert.ok(f.body[1] <= plain.body[1], 'Körper-Box wächst nach oben');
      assert.deepEqual(f.body.map(Number.isFinite), [true, true, true, true]);
    }
  }
});

test('Skins: Anker liegen innerhalb der Figur des Typs', () => {
  for (const [key, anchors] of Object.entries(ENEMY_ANCHORS)) {
    const type = key === 'gruntIced' ? 'grunt' : key.split('@')[0];
    const f = fig(null, type, key === 'gruntIced');
    const [w, h] = key === 'gruntIced' ? [54, 56] : [f.w, f.h];
    for (const [name, [x, y]] of Object.entries(anchors)) {
      assert.ok(Number.isFinite(x) && Number.isFinite(y), `${key}.${name}`);
      assert.ok(x >= 0 && x <= w && y >= -10 && y <= h, `${key}.${name} (${x},${y}) in ${w}x${h}`);
    }
  }
});

test('Skins: drawElements lässt xf bei Ausnahme unverändert; ohne xf kein save/translate/scale', () => {
  const p = parseFigure('<g transform="translate(1 2) scale(3)"><circle cx="0" cy="0" r="3" fill="#fff"/></g>');
  const xf = { ...p.all[0].xf };
  const calls = [];
  const bad = new Proxy({}, { get: (_, k) => (...a) => { calls.push(k); if (k === 'fill') throw new Error('boom'); } });
  assert.throws(() => drawElements(bad, p.all), /boom/);
  assert.deepEqual(p.all[0].xf, xf);
  assert.equal(calls.at(-1), 'restore', 'restore trotz Ausnahme');
  const q = parseFigure('<circle cx="0" cy="0" r="3" fill="#fff" stroke="#000"/>');
  const c2 = [];
  const spy = new Proxy({}, { get: (_, k) => (...a) => { c2.push(k); } });
  drawElements(spy, q.all);
  assert.ok(!c2.some((k) => ['save', 'restore', 'translate', 'scale'].includes(k)), c2.join());
  assert.ok(c2.includes('fill') && c2.includes('stroke'));
});

test('Skins: Varianten-Anker (typ@variante) mit Rückfall auf den Typ, alle in der Figur', () => {
  setEnemySkin('test');
  assert.notDeepEqual(ENEMY_ANCHORS['beetle@0'].head, ENEMY_ANCHORS.beetle.head);
  assert.notEqual(skinSvg('beetle', 'beetle', 0), skinSvg('beetle', 'beetle', 5), 'Stufe 0 sitzt anders');
  assert.equal(skinSvg('beetle', 'beetle', 3), skinSvg('beetle', 'beetle', 5), 'Stufe 3 ohne Eintrag: Typ-Anker');
  assert.equal(skinSvg('beetle', 'beetle', 1), skinSvg('beetle'), 'Stufe 1: Typ-Anker');
  assert.equal(skinSvg('grunt', 'grunt', 0), skinSvg('grunt'), 'Typ ohne Variantenschlüssel fällt zurück');
  assert.notEqual(fig('test', 'beetle', false, 0), fig('test', 'beetle', false, 5));
  for (const [key, anchors] of Object.entries(ENEMY_ANCHORS)) {
    if (!key.includes('@')) continue;
    const [type, v] = key.split('@');
    const f = fig(null, type, false, Number(v));
    for (const [name, [x, y]] of Object.entries(anchors)) assert.ok(x >= 0 && x <= f.w && y >= 0 && y <= f.h, `${key}.${name}`);
  }
});
