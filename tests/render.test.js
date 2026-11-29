// Unit-Tests für Rendering mit Mock-Kontext (Gelände, Türme, Effekte)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, buildTower, towerStats, spawnEnemy } from '../src/game.js';
import { decorFor } from '../src/decor.js';

import { recoilOffset } from '../src/tower-fx.js';

import { TOWER_TYPES, TILE, COLS, ROWS, MAPS } from '../src/config.js';

import { liveParticles, SHAKE_MAX } from '../src/fx-system.js';
import { mockCtx, withoutRandom, minBuildMs } from './helpers.js';

test('Render: laeuft in Node ohne document/OffscreenCanvas, Zustaende ohne Fehler', async () => {
  assert.equal(typeof document, 'undefined');
  const { render } = await import('../src/render.js');
  const s = createGame();
  const m = mockCtx();
  render(m.ctx, s, {});
  render(m.ctx, s, {});
  buildTower(s, 'arrow', 8, 5);
  s.enemies.push({ id: 1, type: 'grunt', x: 100, y: 100, radius: 10, hp: 5, maxHp: 10, slowUntil: 99 });
  s.projectiles.push({ x: 1, y: 1, towerType: 'cannon' });
  s.effects.push({ kind: 'explosion', x: 5, y: 5, r: 30, ttl: 1, max: 2 }, { kind: 'coin', x: 5, y: 5, ttl: 1, max: 2, text: '+5' });
  render(m.ctx, s, { hover: { col: 3, row: 3, ok: false }, buildType: 'arrow', selectedTowerId: s.towers[0].id });
  assert.equal(m.depth, 0, 'save/restore ausgewogen');
});

test('Render: Hintergrund-Cache wird genutzt und bei neuem Weg neu gebaut', async () => {
  const { render } = await import('../src/render.js');
  const offscreen = [];
  globalThis.document = {
    createElement() {
      const m = mockCtx();
      const c = { width: 0, height: 0, getContext: () => m.ctx, m };
      offscreen.push(c);
      return c;
    },
  };
  try {
    const s = createGame();
    const main = mockCtx();
    render(main.ctx, s, {});
    const off = offscreen[offscreen.length - 1];
    assert.equal(off.width, COLS * TILE);
    assert.equal(off.height, ROWS * TILE);
    assert.equal(main.counts.drawImage, 1);
    const drawn = off.m.counts.fillRect;
    assert.ok(drawn > 0);
    render(main.ctx, s, {});
    assert.equal(main.counts.drawImage, 2, 'Cache kopiert');
    assert.equal(off.m.counts.fillRect, drawn, 'nicht neu gezeichnet');
    render(main.ctx, createGame(), {});
    assert.ok(off.m.counts.fillRect > drawn, 'neuer Weg -> neu gebaut');
    assert.equal(off.m.depth, 0, 'save/restore im Hintergrund ausgewogen');
    assert.equal(off.m.props.globalAlpha, undefined);
    assert.equal(main.props.globalAlpha, undefined);
  } finally { delete globalThis.document; }
});

// ---------- Dekoration: tatsaechlich gezeichnete Formen (Tester, Runde 2) ----------
test('Render: gezeichnete Dekoration verlaesst ihre Kachel nicht und ragt nie auf Weg-Kacheln', async () => {
  const prims = [];
  const props = {};
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop() {} });
      return (...a) => {
        if (k === 'arc') prims.push({ k, x: a[0], y: a[1], rx: a[2], ry: a[2] });
        if (k === 'ellipse') prims.push({ k, x: a[0], y: a[1], rx: a[2], ry: a[3] });
        if (k === 'moveTo' || k === 'lineTo') prims.push({ k, x: a[0], y: a[1], rx: 0, ry: 0, stroke: props.strokeStyle });
      };
    },
    set(_, k, v) { props[k] = v; return true; },
  });
  globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) };
  try {
    // frische Modulinstanz, damit kein Cache aus anderen Tests verwendet wird
    const { render } = await import('../src/render.js?geometrie');
    // Karte ohne Baumrahmen: hier gilt die alte Einzel-Deko (auf der Wiese ersetzt der Rahmen die Randbaeume)
    // (seit B-072 hat fork selbst einen Rahmen: dessen theme wird fuer diesen Test kurz entfernt)
    const forkTheme = MAPS.fork.theme;
    delete MAPS.fork.theme;
    const s = createGame({ mapId: 'fork', obstacles: new Set() }); // B-103: ohne Karten-Hindernisse (eigener Test)
    try { render({ drawImage() {} }, s, {}); } finally { MAPS.fork.theme = forkTheme; }
    const eps = 1e-9;
    const kinds = {};
    let checked = 0;
    for (const p of prims) {
      const c = Math.floor(p.x / TILE), r = Math.floor(p.y / TILE);
      if (c < 0 || r < 0 || c >= COLS || r >= ROWS) continue;
      if (s.blocked.has(`${c},${r}`)) continue; // Kiesel des Wegs selbst
      if (p.k === 'moveTo' || p.k === 'lineTo') { if (p.stroke !== '#5da654') continue; } // nur Grasbuschel-Dekoration, keine Halme
      const d = decorFor(c, r, s.blocked);
      assert.ok(d, `Form ohne Dekoration auf ${c},${r}`);
      checked++;
      kinds[d.kind] = (kinds[d.kind] || 0) + 1;
      const x0 = p.x - p.rx, x1 = p.x + p.rx, y0 = p.y - p.ry, y1 = p.y + p.ry;
      assert.ok(x0 >= c * TILE - eps && x1 <= (c + 1) * TILE + eps && y0 >= r * TILE - eps && y1 <= (r + 1) * TILE + eps,
        `${d.kind} auf ${c},${r} verlaesst die Kachel: x ${x0}..${x1}, y ${y0}..${y1}`);
    }
    assert.ok(checked > 100);
    for (const k of ['tree', 'bush', 'rock', 'flower', 'tuft', 'pebble']) assert.ok(kinds[k] > 0, `Art ${k} nie gezeichnet`);
  } finally { delete globalThis.document; }
});

test('Render (Wiese mit Baumrahmen): uebrige Einzel-Deko verlaesst ihre Kachel nicht und liegt nie auf dem Weg', async () => {
  const prims = [];
  const props = {};
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop() {} });
      return (...a) => {
        if (k === 'arc') prims.push({ k, x: a[0], y: a[1], rx: a[2], ry: a[2] });
        if (k === 'ellipse') prims.push({ k, x: a[0], y: a[1], rx: a[2], ry: a[3] });
        if (k === 'moveTo' || k === 'lineTo') prims.push({ k, x: a[0], y: a[1], rx: 0, ry: 0, stroke: props.strokeStyle });
      };
    },
    set(_, k, v) { props[k] = v; return true; },
  });
  globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) };
  try {
    // frische Modulinstanz, damit kein Cache aus anderen Tests verwendet wird
    const { render } = await import('../src/render.js?geometrie-wiese');
    // Wiese: Kronen nutzen roundRect (keine arc/ellipse), also pruefen arc/ellipse nur die Einzel-Deko
    const s = createGame({ mapId: 'meadow' });
    render({ drawImage() {} }, s, {});
    const eps = 1e-9;
    const kinds = {};
    let checked = 0;
    for (const p of prims) {
      const c = Math.floor(p.x / TILE), r = Math.floor(p.y / TILE);
      if (c < 0 || r < 0 || c >= COLS || r >= ROWS) continue;
      if (s.blocked.has(`${c},${r}`)) continue; // Kiesel des Wegs selbst
      if (p.k === 'moveTo' || p.k === 'lineTo') { if (p.stroke !== '#5da654') continue; } // nur Grasbuschel-Dekoration, keine Halme
      const d = decorFor(c, r, s.blocked);
      assert.ok(d, `Form ohne Dekoration auf ${c},${r}`);
      checked++;
      kinds[d.kind] = (kinds[d.kind] || 0) + 1;
      const x0 = p.x - p.rx, x1 = p.x + p.rx, y0 = p.y - p.ry, y1 = p.y + p.ry;
      assert.ok(x0 >= c * TILE - eps && x1 <= (c + 1) * TILE + eps && y0 >= r * TILE - eps && y1 <= (r + 1) * TILE + eps,
        `${d.kind} auf ${c},${r} verlaesst die Kachel: x ${x0}..${x1}, y ${y0}..${y1}`);
    }
    assert.ok(checked > 100);
    for (const k of ['bush', 'rock', 'flower', 'tuft', 'pebble']) assert.ok(kinds[k] > 0, `Art ${k} nie gezeichnet`);
  } finally { delete globalThis.document; }
});

test('Render: Baumrahmen mit unbekannter/fehlender mapId wirft nicht, treeFrame liefert fuer alle Karten Daten', async () => {
  const { treeFrame } = await import('../src/decor.js');
  const { MAPS } = await import('../src/config.js');
  const { render } = await import('../src/render.js?unbekannt');
  globalThis.document = { createElement() { const m = mockCtx(); return { width: 0, height: 0, getContext: () => m.ctx }; } };
  try {
    for (const id of Object.keys(MAPS)) assert.ok(Array.isArray(treeFrame(id)));
    const s = createGame();
    for (const id of [undefined, 'gibtsnicht']) { s.mapId = id; render(mockCtx().ctx, s, {}); }
    assert.ok(treeFrame(undefined).length > 0, 'Default ist die Wiese');
  } finally { delete globalThis.document; }
});

test('Render: Kartenwechsel baut den Hintergrund-Cache neu (Kronen nur auf der Wiese)', async () => {
  const { render } = await import('../src/render.js?kartenwechsel');
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const main = mockCtx();
    render(main.ctx, createGame({ mapId: 'fork' }), {});
    const forkCalls = offscreen[offscreen.length - 1].m.counts.roundRect || 0;
    render(main.ctx, createGame({ mapId: 'meadow' }), {});
    const meadowCalls = offscreen[offscreen.length - 1].m.counts.roundRect || 0;
    assert.ok(meadowCalls > forkCalls + 1000, `Wiese ${meadowCalls} vs Fork ${forkCalls}`);
  } finally { delete globalThis.document; }
});

// ---------- Tuerme: Zeichnung (B-010) ----------
test('recoilOffset: 0 ohne Schuss, Maximum direkt nach dem Schuss, monoton abklingend, nie negativ', () => {
  assert.equal(recoilOffset(0), 0);
  assert.equal(recoilOffset(-0.5), 0);
  assert.equal(recoilOffset(NaN), 0);
  assert.equal(recoilOffset(1), 1);
  assert.equal(recoilOffset(5), 1, 'ueber 1 wird begrenzt');
  let prev = Infinity;
  for (let f = 1; f >= -0.2; f -= 0.05) {
    const r = recoilOffset(f);
    assert.ok(r >= 0 && r <= 1);
    assert.ok(r <= prev + 1e-12, 'monoton fallend');
    prev = r;
  }
});

// Zeichnet einen Turm auf einen aufzeichnenden Mock-Kontext und liefert Fingerabdruck und Grenzen.
async function recordTower(type, level, cooldown = 0, angle = 0, selected = false) {
  const { drawTower } = await import('../src/render.js');
  const s = createGame();
  s.gold = 10000;
  const r = buildTower(s, type, 8, 5);
  assert.ok(r.ok);
  const t = r.tower;
  t.level = level;
  t.cooldown = cooldown;
  t.angle = angle;
  const props = {};
  const calls = [];
  let depth = 0;
  const stack = [];
  let ox = 0, oy = 0, rotated = false, slack = 0, sc = 1;
  const bounds = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
  const pt = (x0, y0, rad0 = 0, radY0 = rad0) => {
    const x = x0 * sc, y = y0 * sc, rad = rad0 * sc, radY = radY0 * sc;
    if (rotated) {
      // beweglicher Teil: Radius um den Drehpunkt (Drehwinkel egal)
      const d = Math.hypot(x, y) + rad + slack;
      bounds.minX = Math.min(bounds.minX, ox - d); bounds.maxX = Math.max(bounds.maxX, ox + d);
      bounds.minY = Math.min(bounds.minY, oy - d); bounds.maxY = Math.max(bounds.maxY, oy + d);
    } else {
      bounds.minX = Math.min(bounds.minX, ox + x - rad); bounds.maxX = Math.max(bounds.maxX, ox + x + rad);
      bounds.minY = Math.min(bounds.minY, oy + y - radY); bounds.maxY = Math.max(bounds.maxY, oy + y + radY);
    }
  };
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop() {} });
      return (...a) => {
        calls.push(k + ':' + a.map((v) => (typeof v === 'number' ? v.toFixed(2) : v)).join(',') + '|' + props.fillStyle + '|' + props.strokeStyle);
        if (k === 'save') { depth++; stack.push([ox, oy, rotated, slack, sc]); }
        else if (k === 'restore') { depth--; assert.ok(depth >= 0); [ox, oy, rotated, slack, sc] = stack.pop(); }
        else if (k === 'translate') { if (rotated) { /* Rueckstoss zieht nur zurueck: Reichweite nach vorn wird kleiner */ } else { ox += a[0] * sc; oy += a[1] * sc; } }
        else if (k === 'scale') sc *= a[0];
        else if (k === 'rotate') rotated = true;
        else if (k === 'fillRect' || k === 'strokeRect') { pt(a[0], a[1]); pt(a[0] + a[2], a[1] + a[3]); }
        else if (k === 'arc') pt(a[0], a[1], a[2]);
        else if (k === 'ellipse') pt(a[0], a[1], a[2], a[3]);
        else if (k === 'moveTo' || k === 'lineTo') pt(a[0], a[1]);
      };
    },
    set(_, k, v) { props[k] = v; return true; },
  });
  drawTower(ctx, t, selected);
  return { t, calls, depth, props, bounds, print: calls.join('\n') };
}

test('Turm-Zeichnung: Typen und Stufen unterscheiden sich, Auswahlrahmen bleibt', async () => {
  const seen = new Map();
  for (const type of Object.keys(TOWER_TYPES)) {
    for (let level = 1; level <= 3; level++) {
      const { print } = await recordTower(type, level);
      assert.ok(!seen.has(print), `${type} L${level} gleicht ${seen.get(print)}`);
      seen.set(print, `${type} L${level}`);
    }
  }
  assert.equal(seen.size, Object.keys(TOWER_TYPES).length * 3);
  const plain = await recordTower('arrow', 1, 0, 0, false);
  const sel = await recordTower('arrow', 1, 0, 0, true);
  // C-Abnahme 8: Auswahl als gelbe Bodenellipse mit dunkler Kontur unter dem Turm (vorher weißes Quadrat)
  const { SELECT_RING: R } = await import('../src/config.js');
  const { towerFootY } = await import('../src/render-towers.js');
  const ring = `ellipse:${sel.t.x.toFixed(2)},${towerFootY(sel.t).toFixed(2)},${(R.width * TILE / 2).toFixed(2)},${(R.height * TILE / 2).toFixed(2)}`;
  assert.ok(!plain.calls.some((c) => c.startsWith(ring)), 'ohne Auswahl keine Ellipse');
  const at = sel.calls.findIndex((c) => c.startsWith(ring));
  assert.ok(at >= 0, 'Auswahl-Ellipse am Fußpunkt, 0,9 x 0,35 Kachel');
  assert.ok(sel.calls.some((c, i) => i > at && c.startsWith('stroke:') && c.endsWith('|' + R.outlineColor)), 'Außenkontur');
  assert.ok(sel.calls.some((c, i) => i > at && c.startsWith('stroke:') && c.endsWith('|' + R.color)), 'gelber Strich');
  assert.ok(at === 1 && sel.calls[0].startsWith('beginPath') && sel.calls.length === plain.calls.length + 4, 'Ellipse zuerst, also unter dem Turm');
  assert.ok(!sel.calls.some((c) => c.startsWith('strokeRect')), 'kein Quadrat mehr');
  assert.ok(R.width === 0.9 && R.height === 0.35 && R.line === 3 && R.outline === 2 && R.color === '#ffe266');
});

test('Turm-Zeichnung: Rueckstoss zieht den beweglichen Teil direkt nach dem Schuss zurueck', async () => {
  for (const type of Object.keys(TOWER_TYPES)) {
    const rate = TOWER_TYPES[type].rate;
    const ready = await recordTower(type, 1, 0).then((r) => r.print);
    const shot = await recordTower(type, 1, rate).then((r) => r.print);
    const later = await recordTower(type, 1, rate * 0.3).then((r) => r.print);
    assert.notEqual(ready, shot, `${type}: Rueckstoss sichtbar`);
    assert.notEqual(shot, later, `${type}: klingt ab`);
    assert.equal(await recordTower(type, 1, -0.2).then((r) => r.print), ready, `${type}: negativer Cooldown = bereit`);
  }
});

// ---------- Tuerme: unabhaengige Pruefung (Tester, B-010) ----------
test('recoilOffset: Randfaelle (Infinity, -0, undefined, null, winzige Werte)', () => {
  assert.equal(recoilOffset(Infinity), 1);
  assert.equal(recoilOffset(-Infinity), 0);
  assert.ok(Object.is(recoilOffset(-0), 0), 'kein -0');
  assert.equal(recoilOffset(undefined), 0);
  assert.equal(recoilOffset(null), 0);
  assert.equal(recoilOffset(0.5), 0.25);
  assert.ok(recoilOffset(1e-9) >= 0 && recoilOffset(1e-9) < 1e-6);
});

test('Turm: cooldown/def.rate ist auf allen Stufen <= 1 (Rueckstoss nie ueber Maximum)', () => {
  for (const type of Object.keys(TOWER_TYPES)) {
    for (let level = 1; level <= 3; level++) {
      const stats = towerStats({ type, level });
      assert.ok(stats.rate / TOWER_TYPES[type].rate <= 1 + 1e-12, `${type} L${level}`);
    }
  }
});

// Stil 1: Zeichnet drawTower mit echter Transformationsmatrix und liefert die Weltkoordinaten-Ausdehnung
// aller dunkel umrandeten Formen (Kontur #2b1a10; Schatten und Lichthöfe zählen nicht).
async function outlineExtent(type, level, cooldown, angle) {
  const { drawTower } = await import('../src/render.js');
  const s = createGame();
  s.gold = 1e5;
  const t = buildTower(s, type, 8, 5).tower;
  t.level = level; t.cooldown = cooldown; t.angle = angle;
  let M = [1, 0, 0, 1, 0, 0];
  const stack = [];
  let pts = [];
  const B = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const P = (x, y) => pts.push([M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]);
  const props = {};
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop() {} });
      return (...a) => {
        if (k === 'save') stack.push(M);
        else if (k === 'restore') M = stack.pop();
        else if (k === 'translate') M = mul(M, [1, 0, 0, 1, a[0], a[1]]);
        else if (k === 'scale') M = mul(M, [a[0], 0, 0, a[1], 0, 0]);
        else if (k === 'rotate') { const c = Math.cos(a[0]), sn = Math.sin(a[0]); M = mul(M, [c, sn, -sn, c, 0, 0]); }
        else if (k === 'beginPath') pts = [];
        else if (k === 'arc') { for (let i = 0; i <= 32; i++) { const q = a[3] + (a[4] - a[3]) * i / 32; P(a[0] + a[2] * Math.cos(q), a[1] + a[2] * Math.sin(q)); } }
        else if (k === 'ellipse') { for (let i = 0; i < 32; i++) { const q = i / 32 * 2 * Math.PI; P(a[0] + a[2] * Math.cos(q), a[1] + a[3] * Math.sin(q)); } }
        else if (k === 'moveTo' || k === 'lineTo') P(a[0], a[1]);
        else if (k === 'quadraticCurveTo' || k === 'arcTo') { P(a[0], a[1]); P(a[2], a[3]); }
        else if (k === 'stroke' && props.strokeStyle === '#2b1a10') {
          for (const [X, Y] of pts) { B.minX = Math.min(B.minX, X); B.maxX = Math.max(B.maxX, X); B.minY = Math.min(B.minY, Y); B.maxY = Math.max(B.maxY, Y); }
        }
      };
    },
    set(_, k, v) { props[k] = v; return true; },
  });
  drawTower(ctx, t, false);
  assert.equal(stack.length, 0, 'save/restore ausgewogen');
  assert.equal(props.globalAlpha, undefined, 'kein globalAlpha');
  return { B, t, x0: t.col * TILE, y0: t.row * TILE };
}

// Plan (docs/design/stil1-plan.md, Maßstab): Breite x Höhe in Kacheln, gemessen in der Pose des Entwurfs
// (Kanonenrohr 32 Grad geneigt, Gewehr waagrecht); Scharfschütze auf 0,9 skaliert.
const TOWER_PLAN = { arrow: [1.05, 1.75], cannon: [1.26, 1.45], frost: [1.05, 1.6], sniper: [1.17, 1.9], lightning: [1.05, 1.8] };
const POSE = { cannon: -Math.PI / 2 + 0.56, sniper: 0 };
const SIDE = { arrow: 0.15, cannon: 0.5, frost: 0.15, sniper: 0.5, lightning: 0.15 }; // Überhang je Seite (drehende Teile samt Mündungsfeuer mehr)
// B-173/B-174: Stufe 3 ist ein eigenes Gebäude (Box 80 x 140 Entwurfs-px, docs/design/elemente/Tuerme-*.md);
// Schatten, Flügelspitzen und Lichthof reichen bis 80 Entwurfs-px (0,2 Kachel je Seite); der Mörser neigt sich nur bis cannonTilt3
// B-257: Königsjäger belegt nur y 35–135 der Box (Bauvorlage Tuerme-Koenigsjaeger.md), daher niedriger als der Adlerhorst
const TOWER_PLAN3 = { arrow: [1.4, 2.3], cannon: [1.4, 2.1], frost: [1.15, 2.3], sniper: [1.4, 2.5], lightning: [1.4, 2.5] };
const SIDE3 = { arrow: 0.35, cannon: 0.35, frost: 0.25, sniper: 0.5, lightning: 0.25 };

test('Stil 1 Türme: Größe wie im Plan, Fußpunkt 0,39 Kachel unter der Mitte, seitlich begrenzt, alle Stufen/Winkel/Rückstoß', async () => {
  const { FIGURE_STYLE } = await import('../src/config.js');
  const foot = (FIGURE_STYLE.towerFoot / FIGURE_STYLE.unit) * TILE;
  assert.ok(Math.abs(foot / TILE - 0.39) < 0.01, 'Fußpunkt 0,39 Kachel');
  for (const type of Object.keys(TOWER_TYPES)) {
    for (let level = 1; level <= 3; level++) {
      const { B, t } = await outlineExtent(type, level, 0, POSE[type] ?? 0);
      const w = (B.maxX - B.minX) / TILE, h = (B.maxY - B.minY) / TILE;
      const [pw, ph] = (level >= 3 ? TOWER_PLAN3 : TOWER_PLAN)[type];
      const side = (level >= 3 ? SIDE3 : SIDE)[type];
      assert.ok(Math.abs(w - pw) <= 0.2, `${type} L${level}: Breite ${w.toFixed(2)} statt ${pw}`);
      assert.ok(Math.abs(h - ph) <= 0.2, `${type} L${level}: Höhe ${h.toFixed(2)} statt ${ph}`);
      for (const angle of [0, Math.PI / 4, Math.PI / 2, Math.PI, -Math.PI / 2, 5.5]) {
        for (const frac of [0, 0.5, 1]) {
          const r = await outlineExtent(type, level, frac * TOWER_TYPES[type].rate, angle);
          const tag = `${type} L${level} a=${angle.toFixed(2)} f=${frac}`;
          assert.ok(r.B.maxY <= t.y + foot + 0.02 * TILE && r.B.maxY >= t.y + foot - 0.2 * TILE, `${tag}: Fuß ${(r.B.maxY - t.y).toFixed(1)}`);
          assert.ok(r.B.minX >= r.x0 - side * TILE && r.B.maxX <= r.x0 + TILE + side * TILE, `${tag}: x ${(r.B.minX - r.x0).toFixed(1)}..${(r.B.maxX - r.x0).toFixed(1)}`);
        }
      }
    }
  }
});

test('Stil 1 Türme: ungültiger cooldown/angle/Stufe crasht nicht und bleibt in den Grenzen', async () => {
  for (const type of Object.keys(TOWER_TYPES)) {
    for (const cd of [undefined, NaN, -5, 1e9, Infinity, null]) {
      const { B, x0 } = await outlineExtent(type, 2, cd, 0.3);
      assert.ok(Number.isFinite(B.minX) && B.minX >= x0 - SIDE[type] * TILE && B.maxX <= x0 + TILE + SIDE[type] * TILE, `${type} cd=${cd}`);
    }
    for (const level of [NaN, undefined, 0, 7, 1.5, Infinity]) assert.ok(Number.isFinite((await outlineExtent(type, level, 0, NaN)).B.minY), `${type} Stufe ${level}`);
  }
});

test('Render: Tuerme aller Typen zeichnen, Cache ungestoert, Alpha und save/restore unveraendert', async () => {
  const { render } = await import('../src/render.js');
  const s = createGame();
  s.gold = 1e5;
  const types = Object.keys(TOWER_TYPES);
  let placed = 0;
  for (let c = 0; c < COLS && placed < types.length; c++) for (let rw = 0; rw < ROWS && placed < types.length; rw += 3) {
    const r = buildTower(s, types[placed], c, rw);
    if (r.ok) { r.tower.level = 1 + (placed % 3); r.tower.cooldown = 0.2; placed++; }
  }
  assert.equal(s.towers.length, types.length);
  const m = mockCtx();
  render(m.ctx, s, {});
  const base = m.counts.drawImage;
  render(m.ctx, s, { selectedTowerId: s.towers[0].id });
  assert.equal(m.counts.drawImage - base, 1, 'Hintergrund pro Frame genau einmal');
  assert.equal(m.depth, 0);
});

// ---------- Render mit Effekten ----------
function fxRenderState() {
  const s = createGame();
  s.time = 5;
  for (const t of ['arrow', 'cannon', 'frost', 'sniper', 'lightning', 'zzz', '__proto__', undefined]) {
    s.projectiles.push({ x: 100, y: 100, tx: 300, ty: 100, towerType: t });
  }
  s.projectiles.push({ x: 1, y: 1, towerType: 'cannon' }, { x: NaN, y: 5, tx: Infinity, towerType: 'arrow' });
  s.effects.push(
    { kind: 'explosion', x: 200, y: 200, r: 44, ttl: 0.2, max: 0.3 },
    { kind: 'coin', x: 220, y: 200, text: '+5', ttl: 0.5, max: 0.8 },
    { kind: 'bolt', points: [{ x: 10, y: 10 }, { x: 60, y: 40 }, { x: 90, y: 80 }], ttl: 0.1, max: 0.25 },
    { kind: 'bolt', points: [], ttl: 0.1, max: 0.25 },
    { kind: 'bolt', ttl: 0.1, max: 0.25 },
    { kind: 'unbekannt', x: 1, y: 1, ttl: 1, max: 1 },
  );
  return s;
}

test('Effekt-Render: alle Projektil-/Effektarten ohne Fehler, ausgewogen, globalAlpha unveraendert', async () => {
  const { render } = await import('../src/render.js');
  const s = fxRenderState();
  const m = mockCtx();
  m.props.globalAlpha = 1;
  for (let i = 0; i < 40; i++) {
    s.time += 1 / 30;
    render(m.ctx, s, {});
    for (const p of s.projectiles) p.x += 4;
    if (i === 20) s.projectiles = [];
  }
  assert.equal(m.depth, 0);
  assert.equal(m.props.globalAlpha, 1);
});

test('Effekt-Render: deterministisch, aendert sich ueber die Zeit, Pause friert ein', async () => {
  const { render } = await import('../src/render.js');
  const { getFx } = await import('../src/render-fx.js');
  const record = (steps, dtStep) => {
    const s = fxRenderState();
    const log = [];
    const props = {};
    const ctx = new Proxy({}, {
      get(_, k) { if (k in props) return props[k];
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop() {} }); return (...a) => { log.push(k + a.map((v) => (typeof v === 'number' ? v.toFixed(3) : '')).join(',')); }; },
      set(_, k, v) { props[k] = v; return true; },
    });
    for (let i = 0; i < steps; i++) { s.time += dtStep; render(ctx, s, {}); }
    return log.join('|');
  };
  const a = await withoutRandom(() => record(10, 1 / 30));
  const b = await withoutRandom(() => record(10, 1 / 30));
  assert.equal(a, b, 'deterministisch (auch nach Neustart des Zustands)');
  assert.notEqual(record(5, 1 / 30), record(10, 1 / 30), 'Bild aendert sich ueber die Zeit');
  // Pause: Partikel altern nicht
  const s = fxRenderState();
  const m = mockCtx();
  render(m.ctx, s, {});
  const fx = getFx();
  const ages = Array.from(fx.page).join();
  render(m.ctx, s, {});
  render(m.ctx, s, {});
  assert.equal(Array.from(fx.page).join(), ages);
});

test('Effekt-Render: Neustart leert den Pool, kein Zustand-Leak zwischen Spielen', async () => {
  const { render } = await import('../src/render.js');
  const { getFx } = await import('../src/render-fx.js');
  const m = mockCtx();
  const s1 = fxRenderState();
  render(m.ctx, s1, {});
  assert.ok(liveParticles(getFx()) > 0);
  assert.ok(getFx().shakeStrength > 0);
  const s2 = createGame(); // neue path.points-Referenz
  s2.time = 9;
  render(m.ctx, s2, {});
  assert.equal(liveParticles(getFx()), 0);
  assert.equal(getFx().shakeStrength, 0);
  // gleiche Referenz, aber Zeit springt zurueck
  const s3 = fxRenderState();
  render(m.ctx, s3, {});
  s3.projectiles = []; s3.effects = [];
  s3.time = 1;
  render(m.ctx, s3, {});
  assert.equal(liveParticles(getFx()), 0);
  assert.equal(m.depth, 0);
});

test('Effekt-Render: Shake verschiebt nur die Zeichnung (translate <= 3 px), Hover/Eingabe unveraendert', async () => {
  // Frisches Modul: unabhaengig davon, ob ein frueherer Test den Hintergrund-Cache gefuellt hat.
  const { render } = await import('../src/render.js?b012-shake');
  const s = createGame();
  s.time = 3;
  const ui = { hover: { col: 3, row: 3, ok: true }, buildType: 'arrow', selectedTowerId: null };
  const uiCopy = JSON.stringify(ui);
  const calls = [];
  const props = {};
  const ctx = new Proxy({}, {
    get(_, k) { if (k in props) return props[k]; if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop() {} }); return (...a) => { if (k === 'translate') calls.push(a); }; },
    set(_, k, v) { props[k] = v; return true; },
  });
  render(ctx, s, ui); // fuellt ggf. den Cache
  calls.length = 0;
  render(ctx, s, ui);
  const base = calls.length; // translate des Hintergrunds je Frame (0 mit Cache, 2 ohne), ohne Explosion kein Shake
  s.effects.push({ kind: 'explosion', x: 200, y: 200, r: 44, ttl: 0.3, max: 0.3 });
  s.time = 3.016;
  render(ctx, s, ui); // Explosion wird erkannt, Shake startet (Versatz im ersten Moment noch 0)
  s.time = 3.05;
  calls.length = 0;
  render(ctx, s, ui);
  assert.equal(calls.length, 2 * base + 1, 'genau ein Shake-translate zwischen zwei Hintergrund-Zeichnungen');
  const [x, y] = calls[base];
  assert.ok(Math.abs(x) <= SHAKE_MAX && Math.abs(y) <= SHAKE_MAX, 'Shake <= SHAKE_MAX');
  assert.ok(x !== 0 && y !== 0, 'Shake aktiv');
  assert.equal(JSON.stringify(ui), uiCopy, 'ui unveraendert');
  s.time = 10; // Shake abgeklungen
  calls.length = 0;
  render(ctx, s, ui);
  assert.equal(calls.length, base, 'Shake endet');
});


// B-098: Wald entfernt; Hindernisse per Override auf einer Karte mit Flat-Pop-Bäumen
const OBST_FORK = new Set(['0,0', '7,1', '13,4', '1,7']);
test('Render: Karte mit Hindernissen zeichnet ohne Fehler, auch nach Kartenwechsel', async () => {
  const { render } = await import('../src/render.js');
  const m = mockCtx();
  render(m.ctx, createGame({ mapId: 'fork', obstacles: OBST_FORK }), {});
  render(m.ctx, createGame(), {});
  render(m.ctx, createGame({ mapId: 'twin' }), {});
  render(m.ctx, createGame({ mapId: 'fork', obstacles: OBST_FORK }), {});
  assert.equal(m.depth, 0);
});

test('Render: Kartenwechsel ice -> meadow ohne Theme-Reste', async () => {
  const { render } = await import('../src/render.js?eis') // frische Instanz, kein Cache aus anderen Tests;
  const styles = () => {
    const seen = new Set();
    const ctx = new Proxy({}, { get: (_, k) => (k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : () => {}), set(_, k, v) { if (k === 'fillStyle' || k === 'strokeStyle') seen.add(v); return true; } });
    return { ctx, seen };
  };
  const a = styles();
  render(a.ctx, createGame({ mapId: 'ice' }), {});
  assert.ok(a.seen.has('#e3f1fa'), 'Eis-Theme sichtbar (Boden aus theme.ground seit B-073)');
  const b = styles();
  render(b.ctx, createGame(), {});
  assert.ok(!b.seen.has('#cfe6f2') && !b.seen.has('#9cc3d8') && !b.seen.has('#d9edf6') && !b.seen.has('#e3f1fa') && !b.seen.has('#9db3c9'));
});

test('Render: Karte Zangenangriff zeichnet beide Wege ohne Fehler', async () => {
  const { render } = await import('../src/render.js');
  const m = mockCtx();
  const s = createGame({ mapId: 'fork' });
  const { spawnEnemy } = await import('../src/game.js');
  spawnEnemy(s, 'grunt');
  spawnEnemy(s, 'grunt');
  render(m.ctx, s, {});
  assert.equal(m.depth, 0);
});

test('Stil-Helfer: lit/shd mischen Farben, Kontur dunkel', async () => {
  const { lit, shd, outlineOf, brightness } = await import('../src/draw-utils.js');
  const { STYLE } = await import('../src/config.js');
  assert.equal(lit('#336699', 0), '#336699');
  assert.equal(lit('#336699', 1), STYLE.lightTone);
  assert.equal(shd('#336699', 0), '#336699');
  assert.equal(shd('#336699', 1), STYLE.shadowTone);
  assert.equal(shd('#000000', 0.5), '#160e1f');
  assert.ok(brightness(lit('#336699', 0.5)) > brightness('#336699'));
  for (const c of ['#ffffff', '#f4c542', '#e3f1fa', '#7bcb4f', '#2a6b3a', '#000000']) {
    const o = outlineOf(c);
    assert.ok(brightness(o) <= STYLE.outlineMaxLight + 0.01, c);
    assert.ok(brightness(o) <= brightness(c) + 1e-9, c);
  }
  assert.ok(brightness(outlineOf('#7bcb4f')) < brightness('#7bcb4f') * 0.6);
});

test('Stil-Helfer: part/poly/rr/ell/shadow ausgewogen, Fuellung+Kontur, ohne Verlaeufe', async () => {
  const { poly, rr, ell, shadow } = await import('../src/draw-utils.js');
  const draws = [
    (c) => poly(c, [[0, 0], [10, 0], [5, 8]], '#7bcb4f'),
    (c) => rr(c, 0, 0, 20, 10, 3, '#4f7fc8'),
    (c) => ell(c, 5, 5, 8, 4, '#d4503f'),
  ];
  for (const d of draws) {
    const m = mockCtx();
    d(m.ctx);
    assert.equal(m.depth, 0);
    assert.ok(m.counts.fill >= 3 && m.counts.stroke === 1 && m.counts.clip === 1);
    assert.equal(m.props.lineJoin, 'round');
    assert.equal(m.counts.createLinearGradient, undefined);
    assert.equal(m.counts.createRadialGradient, undefined);
  }
  const m = mockCtx();
  shadow(m.ctx, 10, 10, 12);
  assert.equal(m.depth, 0);
  assert.equal(m.counts.fill, 1);
  assert.equal(m.counts.createRadialGradient, undefined);
});

test('Stil-Helfer: rr mit winzigem w/h und grossem Radius bleibt endlich und ausgewogen', async () => {
  const { rr } = await import('../src/draw-utils.js');
  for (const [w, h, r] of [[2, 2, 50], [0, 0, 5], [30, 1, 99]]) {
    const m = mockCtx();
    rr(m.ctx, 0, 0, w, h, r, '#ffffff');
    assert.equal(m.depth, 0);
    assert.equal(m.counts.stroke, 1);
  }
});

test('Stil 1: Türme Stufe 1-3 unterscheiden sich (Goldband auf Stufe 2, Stufe 3 eigenes Gebäude), alle Typen', async () => {
  const { drawTower } = await import('../src/render.js');
  const { FIGURE_STYLE } = await import('../src/config.js');
  const draw = (type, level) => {
    const counts = {};
    const m = mockCtx(counts);
    let gold = 0;
    const ctx = new Proxy(m.ctx, {
      get: (t, k) => (k === 'stroke' ? (...a) => { if (m.props.strokeStyle === FIGURE_STYLE.trim.color) gold++; return t[k](...a); } : t[k]),
      set: (t, k, v) => { t[k] = v; return true; },
    });
    drawTower(ctx, { type, x: 100, y: 100, level, cooldown: 0.3, angle: 0.7 }, true);
    assert.equal(m.depth, 0, 'save/restore ausgewogen');
    return { total: Object.values(counts).reduce((a, b) => a + b, 0), gold };
  };
  for (const type of Object.keys(TOWER_TYPES)) {
    const [l1, l2, l3] = [1, 2, 3].map((level) => draw(type, level));
    assert.ok(l2.total > l1.total && l3.total > l2.total, `${type}: mehr Zeichenoperationen je Stufe`);
    assert.deepEqual([l1.gold, l2.gold], [0, 1], `${type}: Goldbänder je Stufe`);
    // B-173/B-174: Stufe 3 hat keine Goldbänder, sondern eine eigene Figur (Box 80 x 140 statt Stufe 2 mit Band)
    const { towerFigure } = await import('../src/figures.js');
    const f2 = towerFigure(type, 2, FIGURE_STYLE.trim), f3 = towerFigure(type, 3, FIGURE_STYLE.trim);
    assert.deepEqual([f3.w, f3.h], [80, 140], `${type}: Box Stufe 3`);
    assert.ok(f3.h > f2.h, `${type}: Stufe 3 höher als Stufe 2`);
  }
});

test('Stil 1: Kanone und Scharfschütze drehen zum Ziel, feste Türme stauchen sich beim Schuss; ungültige Werte', async () => {
  const { drawTower } = await import('../src/render.js');
  const { cannonTilt } = await import('../src/render-towers.js');
  const run = (type, over = {}) => {
    const counts = {};
    const m = mockCtx(counts);
    const log = [];
    const ctx = new Proxy(m.ctx, {
      get: (t, k) => (typeof t[k] === 'function' ? (...a) => { log.push(k + ':' + a.join(',')); return t[k](...a); } : t[k]),
      set: (t, k, v) => { t[k] = v; return true; },
    });
    drawTower(ctx, { type, x: 100, y: 100, level: 1, cooldown: 0.3, angle: 0.7, ...over }, false);
    assert.equal(m.depth, 0, `${type}: save/restore ausgewogen`);
    return { total: Object.values(counts).reduce((a, b) => a + b, 0), log };
  };
  const totals = new Set();
  for (const type of Object.keys(TOWER_TYPES)) {
    totals.add(run(type).total);
    for (const level of [NaN, undefined, 0, 7, 1.5, Infinity]) run(type, { level });
    for (const bad of [{ angle: NaN }, { cooldown: NaN }, { cooldown: -3 }, { cooldown: 1e9 }, { angle: 1e9 }]) run(type, bad);
    assert.notDeepEqual(run(type, { cooldown: 0 }).log, run(type, { cooldown: TOWER_TYPES[type].rate }).log, `${type}: Rückstoß sichtbar`);
  }
  assert.equal(totals.size, Object.keys(TOWER_TYPES).length, 'Typen unterscheiden sich in der Zeichnung');
  assert.ok(run('cannon').log.includes('rotate:' + cannonTilt(0.7)), 'Kanone neigt das Rohr');
  assert.ok(run('sniper').log.includes('rotate:0.7'), 'Gewehr zeigt zum Ziel');
  for (const type of ['arrow', 'frost', 'lightning']) assert.ok(!run(type).log.some((c) => c.startsWith('rotate:')), `${type}: fest`);
  // Rohr zeigt zur Seite des Ziels, nie nach unten, höchstens cannonTilt aus der Senkrechten
  assert.equal(cannonTilt(-Math.PI / 2), 0);
  assert.ok(cannonTilt(0) > 1 && cannonTilt(Math.PI) < -1);
  assert.ok(Math.abs(cannonTilt(Math.PI / 4) - Math.PI / 4) < 1e-9 && Math.abs(cannonTilt(-Math.PI / 4) - Math.PI / 4) < 1e-9);
  for (let a = -7; a < 7; a += 0.37) assert.ok(Math.abs(cannonTilt(a)) <= 1.25 + 1e-9);
  // Mörserfestung (Stufe 3): Mörser neigt sich höchstens cannonTilt3, auch ohne gültigen Winkel
  const { FIGURE_STYLE } = await import('../src/config.js');
  const max3 = FIGURE_STYLE.cannonTilt3;
  assert.ok(max3 > 0 && max3 < FIGURE_STYLE.cannonTilt);
  for (const a of [-7, -2, 0, 0.7, Math.PI, 5.5, NaN]) assert.ok(Math.abs(cannonTilt(a, max3)) <= max3 + 1e-9, `a=${a}`);
  assert.equal(cannonTilt(0, max3), max3);
  const l3 = { type: 'cannon', x: 100, y: 100, level: 3, cooldown: 0.3, angle: 0 };
  const logs = [];
  const m = mockCtx();
  drawTower(new Proxy(m.ctx, { get: (t, k) => (k === 'rotate' ? (r) => logs.push(r) : t[k]), set: (t, k, v) => { t[k] = v; return true; } }), l3, false);
  assert.deepEqual(logs, [max3], 'Stufe 3 dreht den Mörser höchstens um cannonTilt3');
});

// ---------- Weg im Flat-Pop-Stil (B-071) ----------
test('Weg: Breite 40 px in Kachelmitte, Rand ragt hoechstens 4 px darueber hinaus', async () => {
  const { PATH_STYLE, MAPS } = await import('../src/config.js');
  const { pathReach } = await import('../src/render-path.js');
  assert.ok(pathReach() - TILE / 2 <= PATH_STYLE.overhangMax, `Rand ragt ${pathReach() - TILE / 2} px hinaus`);
  assert.ok(PATH_STYLE.sandWidth < TILE);
  assert.equal(MAPS.meadow.theme.path.main, '#e2c88f');
});

test('Weg: Gegner-Konturen heben sich mindestens 25 % von der Wegmitte ab', async () => {
  const { PATH_STYLE, MAPS, ENEMY_TYPES } = await import('../src/config.js');
  const { brightness, outlineOf } = await import('../src/draw-utils.js');
  for (const theme of [MAPS.meadow.theme.path, PATH_STYLE.colors]) {
    for (const [k, def] of Object.entries(ENEMY_TYPES)) {
      const d = Math.abs(brightness(theme.mid) - brightness(outlineOf(def.color)));
      assert.ok(d >= 0.25, `${k}: Abstand ${d.toFixed(2)}`);
    }
  }
});

test('Weg: im Frame-Pfad wird nichts vom Weg gezeichnet, Aufbau bleibt schnell', async () => {
  let render; // je Messversuch frisch importiert, damit der Cache leer ist
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const s = createGame();
    const main = mockCtx();
    // Minimum aus 3 echten Neuaufbauten (Rechnerlast verfälscht Einzelmessungen)
    const ms = await minBuildMs(async (i) => { ({ render } = await import(`../src/render.js?weg-${i}`)); return () => render(main.ctx, s, {}); });
    assert.equal(offscreen.length, 3, 'jeder Versuch baut einen neuen Cache');
    const off = offscreen[offscreen.length - 1];
    assert.ok(off.m.counts.roundRect > 0, 'Randkreise im Cache');
    const before = { ...main.counts };
    render(main.ctx, s, {});
    for (const k of ['roundRect', 'arc', 'stroke', 'ellipse']) assert.ok((main.counts[k] || 0) - (before[k] || 0) <= 0, `Frame-Pfad zeichnet ${k}`);
    assert.ok(ms < 60, `Aufbau ${ms.toFixed(1)} ms`);
  } finally { delete globalThis.document; }
});

// ---------- Eingesunkener Weg mit Grasrand (B-143) ----------
test('Weg: dunkle Grasfuge mindestens 3 px ausserhalb der Kontur, dunkler als Erde, auf allen Karten gezeichnet', async () => {
  const { PATH_STYLE, MAPS } = await import('../src/config.js');
  const { drawPathStyled, contourReach, pathReach } = await import('../src/render-path.js');
  const { brightness } = await import('../src/draw-utils.js');
  for (const id of Object.keys(MAPS)) {
    const P = { ...PATH_STYLE, ...(MAPS[id].theme.pathStyle || {}) };
    const col = { ...P.colors, ...(MAPS[id].theme.path || {}) };
    assert.ok(P.grooveWidth / 2 - contourReach(P) >= 3, `${id}: Fuge nur ${(P.grooveWidth / 2 - contourReach(P)).toFixed(1)} px`);
    assert.ok(brightness(col.groove) < brightness(col.main) - 0.2, `${id}: Fuge nicht dunkler als Erde`);
    // Schichtfolge: Fuge zuerst (breiteste Linie), dann Kontur, Erde, helle Mitte nach oben versetzt
    const s = createGame({ mapId: id });
    const m = mockCtx();
    const widths = [];
    const ctx = new Proxy(m.ctx, { get(t, k) { const v = t[k]; return k === 'stroke' ? () => { widths.push([t.lineWidth, t.strokeStyle]); return v.apply(t); } : (typeof v === 'function' ? v.bind(t) : v); }, set(t, k, v) { t[k] = v; return true; } });
    drawPathStyled(ctx, s.paths || [s.path], MAPS[id].theme);
    assert.deepEqual(widths[1], [P.grooveWidth, col.groove], `${id}: Fuge als erste Schicht nach dem Schatten`);
    assert.deepEqual(widths[2], [P.contourWidth, col.outline], `${id}: Kontur`);
  }
  assert.ok(pathReach() >= PATH_STYLE.grooveWidth / 2, 'Fuge zaehlt zur Wegbreite');
  assert.ok(PATH_STYLE.midShift[1] < 0 && PATH_STYLE.sandShift[1] < 0, 'helle Schichten nach oben versetzt');
});

// ---------- Weg: Randfaelle (Tester B-071) ----------
test('Weg: alle Karten rendern ausgewogen, Cache wird einmal gebaut und bei Kartenwechsel neu', async () => {
  const { render } = await import('../src/render.js?wegmaps');
  const { MAPS } = await import('../src/config.js');
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    for (const mapId of Object.keys(MAPS)) {
      const s = createGame({ mapId });
      const main = mockCtx();
      render(main.ctx, s, {});
      const off = offscreen[0];
      const strokes = off.m.counts.stroke || 0;
      assert.ok(strokes > 0, `${mapId}: Weg im Cache`);
      render(main.ctx, s, {});
      assert.equal(off.m.counts.stroke || 0, strokes, `${mapId}: zweiter Aufruf zeichnet Weg nicht neu`);
      assert.equal(off.m.depth, 0, `${mapId}: save/restore ausgewogen`);
      assert.equal(main.depth, 0);
    }
  } finally { delete globalThis.document; }
});

test('Weg: drawPathStyled ist deterministisch, endlich und deckt Randecken und mehrere Wege ab', async () => {
  const { drawPathStyled } = await import('../src/render-path.js');
  const { MAPS, WIDTH, HEIGHT } = await import('../src/config.js');
  const run = (paths, theme) => {
    const calls = [];
    const m = mockCtx();
    const ctx = new Proxy(m.ctx, { get(t, k) { const v = t[k]; return typeof v === 'function' ? (...a) => { calls.push([k, ...a]); return v.apply(t, a); } : v; } });
    drawPathStyled(ctx, paths, theme);
    assert.equal(m.depth, 0);
    return calls;
  };
  const corner = [{ points: [{ x: 0, y: 0 }, { x: WIDTH, y: 0 }, { x: WIDTH, y: HEIGHT }, { x: 0, y: HEIGHT }] }];
  const degenerate = [{ points: [{ x: 5, y: 5 }, { x: 5, y: 5 }, { x: 5, y: 5 }] }];
  for (const paths of [corner, degenerate]) {
    const a = run(paths), b = run(paths);
    assert.deepEqual(a, b, 'gleiche Aufrufe');
    for (const c of a) for (const v of c.slice(1)) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${c[0]} nicht endlich`);
  }
  for (const id of Object.keys(MAPS)) {
    const s = createGame({ mapId: id });
    const paths = s.paths || [s.path];
    assert.deepEqual(run(paths, MAPS[id].theme), run(paths, MAPS[id].theme), `${id} deterministisch`);
  }
});

// ---------- Baumrahmen (B-077) ----------
test('Baumrahmen: nur im Hintergrund-Cache, Frame-Pfad zeichnet keine Kronen, Aufbau schnell', async () => {
  let render; // je Messversuch frisch importiert, damit der Cache leer ist
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const s = createGame();
    const main = mockCtx();
    // Minimum aus 3 echten Neuaufbauten (Rechnerlast verfälscht Einzelmessungen)
    const ms = await minBuildMs(async (i) => { ({ render } = await import(`../src/render.js?baumrahmen-${i}`)); return () => render(main.ctx, s, {}); });
    assert.equal(offscreen.length, 3, 'jeder Versuch baut einen neuen Cache');
    const off = offscreen[offscreen.length - 1];
    const n = off.m.counts.roundRect;
    assert.ok(n > 100 * 20, `Kronen im Cache (${n} Kreise)`);
    render(main.ctx, s, {});
    assert.equal(off.m.counts.roundRect, n, 'zweiter Frame zeichnet keine Kronen neu');
    for (const k of ['roundRect', 'arc', 'fill']) assert.equal(main.counts[k] || 0, 0, `Frame-Pfad zeichnet ${k}`);
    assert.ok(ms < 60, `Aufbau ${ms.toFixed(1)} ms`);
  } finally { delete globalThis.document; }
});

// ---------- Boden der Wiese (B-078) ----------
test('groundPatches: deterministisch, Plateaus nie auf dem Weg, nur Karten mit theme.ground haben Flecken', async () => {
  const { groundPatches } = await import('../src/decor.js');
  const { buildPath } = await import('../src/path.js');
  const { MAPS, GROUND_STYLE } = await import('../src/config.js');
  const a = groundPatches('meadow');
  assert.deepEqual(a, groundPatches('meadow'), 'deterministisch');
  assert.ok(a.patches.length > 0 && a.plateaus.length > 0 && a.tufts.length > 0);
  assert.ok(a.plateaus.length <= GROUND_STYLE.plateaus);
  const pts = buildPath(MAPS.meadow.waypoints, TILE).points;
  const dist = (x, y) => {
    let m = Infinity;
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1], dx = q.x - p.x, dy = q.y - p.y;
      const t = Math.max(0, Math.min(1, ((x - p.x) * dx + (y - p.y) * dy) / (dx * dx + dy * dy || 1)));
      m = Math.min(m, Math.hypot(x - p.x - t * dx, y - p.y - t * dy));
    }
    return m;
  };
  for (const p of a.plateaus) assert.ok(dist(p.x, p.y) >= GROUND_STYLE.plateauCenterMargin, 'Plateau-Mitte nicht auf dem Weg');
  for (const t of a.tufts) assert.ok(dist(t.x, t.y) >= GROUND_STYLE.tuftPathMargin, 'Büschel nicht auf dem Weg');
  for (const id of Object.keys(MAPS)) {
    const g = groundPatches(id);
    const on = !!MAPS[id].theme?.ground;
    assert.equal(g.patches.length > 0, on, `${id}: Flecken nur mit theme.ground`);
  }
  // Plateaus (bei Eis: Schneeverwehungen) gibt es genau bei Karten mit Boden-Theme
  for (const id of Object.keys(MAPS)) assert.equal(groundPatches(id).plateaus.length > 0, !!MAPS[id].theme?.ground, `${id}: Plateaus nur mit theme.ground`);
  assert.equal(groundPatches('gibtsnicht').plateaus.length, 0);
});

test('Boden der Wiese: nur im Cache, Kartenwechsel baut neu, Aufbau schnell', async () => {
  let render; // je Messversuch frisch importiert, damit der Cache leer ist
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const s = createGame();
    const main = mockCtx();
    // Minimum aus 3 echten Neuaufbauten (Rechnerlast verfälscht Einzelmessungen)
    const ms = await minBuildMs(async (i) => { ({ render } = await import(`../src/render.js?boden-${i}`)); return () => render(main.ctx, s, {}); });
    assert.equal(offscreen.length, 3, 'jeder Versuch baut einen neuen Cache');
    console.log(`B-078 Aufbau bgCanvas Wiese: ${ms.toFixed(1)} ms`);
    const off = offscreen[offscreen.length - 1];
    const q = off.m.counts.quadraticCurveTo;
    assert.ok(q > 21 * 4 * 10, `Flecken im Cache (${q} Kurven)`);
    render(main.ctx, s, {});
    assert.equal(off.m.counts.quadraticCurveTo, q, 'zweiter Frame zeichnet den Boden nicht neu');
    assert.equal(main.counts.quadraticCurveTo || 0, 0, 'Frame-Pfad zeichnet keine Flecken');
    assert.ok(ms < 60, `Aufbau ${ms.toFixed(1)} ms`);
    // Seit B-073 hat jede Karte theme.ground (Eis: Schneeverwehungen): der Flag je Karte steht in der Karten-Tabelle
    for (const id of Object.keys(MAPS)) assert.ok(MAPS[id].theme?.ground, `${id}: Boden-Theme`);
    const f = createGame({ mapId: 'ice' });
    render(main.ctx, f, {});
    assert.ok(off.m.counts.quadraticCurveTo > q, 'Eis zeichnet Flecken (Schneeverwehungen) im Cache');
    assert.equal(main.counts.quadraticCurveTo || 0, 0, 'Frame-Pfad zeichnet auch auf Eis keine Flecken');
    const q2 = off.m.counts.quadraticCurveTo;
    render(main.ctx, createGame(), {});
    assert.ok(off.m.counts.quadraticCurveTo > q2, 'Wechsel zurueck zur Wiese baut den Boden neu');
  } finally { delete globalThis.document; }
});

test('groundPatches (Randfälle): alle Karten, undefined, unbekannt, endlich, nie auf Wegkacheln, Tore frei', async () => {
  const { groundPatches, blobPoints } = await import('../src/decor.js');
  const { pathTiles } = await import('../src/path.js');
  const { MAPS, GROUND_STYLE: G, WIDTH, HEIGHT } = await import('../src/config.js');
  const empty = { patches: [], plateaus: [], tufts: [] };
  assert.deepEqual(groundPatches('gibts-nicht'), empty);
  assert.doesNotThrow(() => groundPatches(undefined));
  assert.deepEqual(groundPatches(undefined), groundPatches('meadow'), 'undefined = Standardkarte');
  for (const id of Object.keys(MAPS)) assert.doesNotThrow(() => groundPatches(id), id);
  const g = groundPatches('meadow');
  const tile = (x, y) => `${Math.floor(x / TILE)},${Math.floor(y / TILE)}`;
  const wp = MAPS.meadow.waypoints;
  const onPath = pathTiles(wp);
  // Wegrandkacheln: Wegkacheln samt 8 Nachbarn
  for (const t of g.tufts) {
    assert.ok(Number.isFinite(t.x) && Number.isFinite(t.y) && Number.isFinite(t.s));
    assert.ok(!onPath.has(tile(t.x, t.y)), 'Büschel nicht auf Wegkachel');
  }
  const nearAxis = (x, y) => wp.slice(0, -1).some((a, i) => {
    const b = wp[i + 1], ax = (a[0] + 0.5) * TILE, ay = (a[1] + 0.5) * TILE, bx = (b[0] + 0.5) * TILE, by = (b[1] + 0.5) * TILE;
    const cx = Math.max(Math.min(ax, bx), Math.min(Math.max(ax, bx), x)), cy = Math.max(Math.min(ay, by), Math.min(Math.max(ay, by), y));
    return Math.hypot(x - cx, y - cy) < 30;
  });
  const start = wp[0], goal = wp[wp.length - 1];
  for (const p of g.plateaus) {
    for (const v of [p.x, p.y, p.rx, p.ry]) assert.ok(Number.isFinite(v));
    const pts = blobPoints(p.x, p.y, p.rx, p.ry, p.seed, G.plateauPoints);
    for (const [x, y] of pts) {
      assert.ok(Number.isFinite(x) && Number.isFinite(y));
      assert.ok(!onPath.has(tile(x, y)), 'Plateaukante nicht auf Wegkachel');
      assert.ok(!nearAxis(x, y), 'Plateaukante nicht im Wegsaum (<30 px zur Achse)');
      assert.ok(x >= 0 && x <= WIDTH && y >= 0 && y <= HEIGHT, 'Plateau im Spielfeld');
    }
    for (const [c, r] of [start, goal]) {
      assert.ok(Math.hypot(p.x - (c + 0.5) * TILE, p.y - (r + 0.5) * TILE) > p.rx, 'Plateau deckt Start/Ziel nicht');
    }
  }
  for (const p of g.patches) for (const v of [p.x, p.y, p.rx, p.ry]) assert.ok(Number.isFinite(v));
});

test('Karten mit theme.ground zeichnen kein Schachbrett, Karten ohne es schon (alle Karten haben es seit B-073)', async () => {
  const { render } = await import('../src/render.js?schach');
  const { MAPS } = await import('../src/config.js');
  const made = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; made.push(c); return c; } };
  const rects = {};
  try {
    for (const id of Object.keys(MAPS)) {
      const before = made.map((c) => c.m.counts.fillRect || 0);
      render(mockCtx().ctx, createGame({ mapId: id }), {});
      rects[id] = Math.max(...made.map((c, i) => (c.m.counts.fillRect || 0) - (before[i] || 0)));
    }
  } finally { delete globalThis.document; }
  for (const id of Object.keys(MAPS)) {
    if (MAPS[id].theme?.ground) assert.ok(rects[id] < COLS * ROWS, `${id}: kein Schachbrett (${rects[id]} fillRect)`);
    else assert.ok(rects[id] > rects.meadow, `${id}: Schachbrett (${rects[id]} vs ${rects.meadow})`);
  }
  assert.ok(rects.ice < rects.fork * 3, 'Eis zeichnet kein Schachbrett mehr');
});

test('Wiesen-Deko (flatpop): nur im Cache, Aufbau schnell', async () => {
  let render; // je Messversuch frisch importiert, damit der Cache leer ist
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const main = mockCtx();
    const s = createGame();
    // Minimum aus 3 echten Neuaufbauten (Rechnerlast verfälscht Einzelmessungen)
    const ms = await minBuildMs(async (i) => { ({ render } = await import(`../src/render.js?flatdeko-${i}`)); return () => render(main.ctx, s, {}); });
    assert.equal(offscreen.length, 3, 'jeder Versuch baut einen neuen Cache');
    console.log(`B-079 Aufbau bgCanvas Wiese: ${ms.toFixed(1)} ms`);
    const off = offscreen[offscreen.length - 1];
    const b = off.m.counts.bezierCurveTo;
    assert.ok(b > 0, 'Streu-Deko im Cache');
    render(main.ctx, s, {});
    assert.equal(off.m.counts.bezierCurveTo, b, 'zweiter Frame zeichnet die Deko nicht neu');
    assert.equal(main.counts.bezierCurveTo || 0, 0, 'Frame-Pfad zeichnet keine Deko');
    assert.ok(ms < 60, `Aufbau ${ms.toFixed(1)} ms`);
  } finally { delete globalThis.document; }
});

test('Wiesen-Akzente: nur im Cache, zweiter Frame zeichnet nichts neu, Aufbau schnell', async () => {
  let render; // je Messversuch frisch importiert, damit der Cache leer ist
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const main = mockCtx();
    const s = createGame();
    // Minimum aus 3 echten Neuaufbauten (Rechnerlast verfälscht Einzelmessungen)
    const ms = await minBuildMs(async (i) => { ({ render } = await import(`../src/render.js?akzente-${i}`)); return () => render(main.ctx, s, {}); });
    assert.equal(offscreen.length, 3, 'jeder Versuch baut einen neuen Cache');
    console.log(`B-080 Aufbau bgCanvas Wiese: ${ms.toFixed(1)} ms`);
    const off = offscreen[offscreen.length - 1];
    const e = off.m.counts.bezierCurveTo, f = off.m.counts.fill;
    assert.ok(e > 0, 'Akzente im Cache');
    render(main.ctx, s, {});
    assert.equal(off.m.counts.bezierCurveTo, e, 'zweiter Frame zeichnet Akzente nicht neu');
    assert.equal(off.m.counts.fill, f);
    assert.ok(ms < 60, `Aufbau ${ms.toFixed(1)} ms`);
  } finally { delete globalThis.document; }
});

test('Wiesen-Licht: Abdunklung begrenzt, nur Wiese, Gradienten nur im Cache, Aufbau schnell', async () => {
  const { LIGHT_STYLE: L, MAPS } = await import('../src/config.js');
  assert.ok(L.vignetteAlpha <= L.maxDarken && L.treeShadowAlpha <= L.maxDarken, 'Abdunklung höchstens 15 %');
  assert.ok(L.maxDarken <= 0.15);
  const lighten = L.gradientAlpha + L.beamAlpha * L.beams.length;
  assert.ok(lighten <= 0.3, 'Aufhellung bleibt dezent');
  assert.equal(MAPS.meadow.theme.light, true);
  for (const id of ['ice', 'fork', 'twin']) {
    const l = MAPS[id].theme.light;
    assert.ok(l.vignetteAlpha <= 0.3, `${id}: Vignette begrenzt`);
    assert.ok((l.gradientAlpha ?? L.gradientAlpha) + (l.beamAlpha ?? L.beamAlpha) * L.beams.length <= 0.3, `${id}: Aufhellung dezent`);
  }
  const [sr, , sb] = MAPS.ice.theme.light.shadow.split(',').map(Number);
  assert.ok(sb > sr, 'Eis: Vignette bläulich (Blauanteil > Rotanteil)');
  let render; // je Messversuch frisch importiert, damit der Cache leer ist
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const main = mockCtx();
    const s = createGame();
    // Minimum aus 3 echten Neuaufbauten (Rechnerlast verfälscht Einzelmessungen)
    const ms = await minBuildMs(async (i) => { ({ render } = await import(`../src/render.js?licht-${i}`)); return () => render(main.ctx, s, {}); });
    assert.equal(offscreen.length, 3, 'jeder Versuch baut einen neuen Cache');
    console.log(`B-081 Aufbau bgCanvas Wiese: ${ms.toFixed(1)} ms`);
    const off = offscreen[offscreen.length - 1];
    assert.equal(off.m.counts.createLinearGradient, 1, 'Verlauf im Cache');
    assert.equal(off.m.counts.createRadialGradient, 1, 'Vignette im Cache');
    assert.equal(off.m.props.shadowBlur, undefined);
    assert.equal(off.m.props.globalAlpha, undefined);
    const built = offscreen.length;
    render(main.ctx, s, {});
    assert.equal(offscreen.length, built, 'Hintergrund nur einmal gebaut');
    assert.equal(off.m.counts.createLinearGradient, 1);
    assert.equal(off.m.counts.createRadialGradient, 1);
    for (const k of ['createLinearGradient', 'createRadialGradient']) assert.equal(main.counts[k], undefined, `Frame-Pfad: kein ${k}`);
    assert.equal(main.props.shadowBlur, undefined);
    assert.ok(ms < 60, `Aufbau ${ms.toFixed(1)} ms`);
  } finally { delete globalThis.document; }
});

test('B-117: keine Karte zeichnet Bauplatz-Inseln; Türme im Frame-Pfad, nicht im Hintergrund-Cache', async () => {
  const { MAPS } = await import('../src/config.js');
  const { render } = await import('../src/render.js?insel');
  for (const id of Object.keys(MAPS)) assert.ok(!MAPS[id].theme?.islands, `${id} ohne Inseln`);
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const frame = (s, ui = {}) => { const m = mockCtx(); render(m.ctx, s, ui); return (m.counts.ellipse || 0) + (m.counts.drawImage || 0); }; // Stil 1: Türme als Sprite (drawImage)
    const build = (s) => { s.gold = 9999; for (const [c, r] of [[3, 1], [5, 1], [7, 1]]) assert.ok(buildTower(s, 'cannon', c, r).ok, `${s.mapId} ${c},${r}`); };
    const s = createGame({ mapId: 'meadow' });
    const empty = frame(s);
    const cache = offscreen[offscreen.length - 1];
    const bgEll = cache.m.counts.ellipse || 0;
    build(s);
    const withTowers = frame(s);
    assert.equal(cache.m.counts.ellipse || 0, bgEll, 'Cache unverändert nach dem Bauen');
    assert.ok(withTowers > empty, 'Türme im Frame-Pfad');
    assert.equal(frame(s), withTowers, 'zweiter Frame zeichnet gleich');
    // gleiche Türme auf der Eiswelt: gleich viele zusätzliche Ellipsen (keine Insel auf der Wiese)
    const f = createGame({ mapId: 'ice' });
    const otherEmpty = frame(f);
    build(f);
    assert.equal(withTowers - empty, frame(f) - otherEmpty, 'Wiese zeichnet je Turm keine zusätzliche Insel');
    // Vorschau: gültig und ungültig erzeugen auf der Wiese keine zusätzlichen Ellipsen
    const hover = (map, ok) => frame(createGame({ mapId: map }), { buildType: 'cannon', hover: { col: 3, row: 1, ok } });
    assert.equal(hover('meadow', true) - frame(createGame({ mapId: 'meadow' })), hover('ice', true) - frame(createGame({ mapId: 'ice' })), 'gültige Vorschau ohne Insel');
    assert.equal(hover('meadow', false), frame(createGame({ mapId: 'meadow' })), 'ungültige Vorschau ohne Insel');
  } finally { delete globalThis.document; }
});

test('B-082: Reichweitenkreis ist Ring mit dezenter Fläche; drawTower (Shop-Vorschau) zeichnet keine Insel', async () => {
  const { RANGE_STYLE } = await import('../src/config.js');
  const { render, drawTower } = await import('../src/render.js?reichweite');
  assert.ok(RANGE_STYLE.fillAlpha <= RANGE_STYLE.maxFillAlpha && RANGE_STYLE.maxFillAlpha <= 0.1);
  assert.ok(RANGE_STYLE.ringAlpha > RANGE_STYLE.fillAlpha * 4, 'Ring deutlich kräftiger als Fläche');
  assert.ok(RANGE_STYLE.ringWidth >= 2);
  const s = createGame({ mapId: 'meadow' });
  s.gold = 9999;
  const { tower } = buildTower(s, 'cannon', 3, 1);
  const strokes = [];
  const m = mockCtx();
  const spy = new Proxy(m.ctx, { get(t, k) { return k === 'stroke' ? () => strokes.push([m.props.strokeStyle, m.props.lineWidth]) : t[k]; }, set(t, k, v) { t[k] = v; return true; } });
  render(spy, s, { selectedTowerId: tower.id });
  assert.ok(strokes.some(([c, w]) => c === `rgba(255,255,255,${RANGE_STYLE.ringAlpha})` && w === RANGE_STYLE.ringWidth), 'Ring gezeichnet');
  const a = mockCtx(), b = mockCtx();
  drawTower(a.ctx, tower, false);
  render(b.ctx, s, {});
  assert.ok((b.counts.ellipse || 0) > (a.counts.ellipse || 0), 'drawTower allein ohne Insel');
});

test('Tester B-082/B-117: Rand-Turm, Hover null/Rand, Meteor-Zielkreis und Kartenwechsel crashen nicht; keine Inseln auf allen Karten', async () => {
  const { render } = await import('../src/render.js?tester082');
  const run = (s, ui) => { const m = mockCtx(); render(m.ctx, s, ui); return m; };
  const s = createGame();
  s.gold = 99999;
  buildTower(s, 'arrow', 0, 0);
  buildTower(s, 'arrow', COLS - 1, ROWS - 1);
  assert.ok(s.towers.length >= 1);
  for (const ui of [{}, { hover: null, buildType: 'arrow' }, { hover: undefined }, { hover: { col: -1, row: 99, ok: false }, buildType: 'arrow' },
    { hover: { col: 0, row: 0, ok: true }, buildType: 'arrow' }, { aiming: true, hoverPx: { x: 0, y: 0 } }, { aiming: true }])
    run(s, ui);
  const wiese = run(s, {}).counts.ellipse || 0;
  const other = createGame({ mapId: 'twin' });
  for (const id of ['meadow', 'ice', 'fork', 'twin', 'volcano']) {
    const g = createGame({ mapId: id }); g.gold = 99999;
    buildTower(g, 'arrow', 0, 0); buildTower(g, 'arrow', COLS - 1, ROWS - 1);
    const g0 = createGame({ mapId: id });
    const withT = run(g, {}).counts.ellipse || 0, without = run(g0, {}).counts.ellipse || 0;
    assert.ok(withT - without < 20, `${id}: keine Insel-Ellipsen (Insel hätte 7 je Turm)`);
  }
  assert.ok(wiese > 0 && other);
});

// ---------- Welten Zangenangriff (B-072) und Zwei Fronten (B-099) ----------
test('B-072/B-099: Zwei Fronten und Fork zeichnen ihre Paletten aus config, die Wiese nicht (Boden, Weg, Laub)', async () => {
  const { render } = await import('../src/render.js?welten-farben');
  const seen = (id) => {
    const set = new Set();
    const m = new Proxy({}, { get: (_, k) => (k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : () => {}), set(_, k, v) { if (k === 'fillStyle' || k === 'strokeStyle') set.add(v); return true; } });
    render(m, createGame({ mapId: id }), {});
    return set;
  };
  const w = seen('twin'), f = seen('fork'), m = seen('meadow');
  for (const c of ['#7cb24f', '#dcc08a', '#3e2a14']) assert.ok(w.has(c), `Zwei Fronten: ${c}`);
  for (const c of ['#b3b45a', '#d6ab70', '#4a3018', '#e0803a']) assert.ok(f.has(c), `Fork: ${c}`);
  for (const c of ['#7cb24f', '#dcc08a', '#b3b45a', '#d6ab70', '#e0803a']) assert.ok(!m.has(c), `Wiese ohne ${c}`);
  assert.ok(!w.has('#b3b45a') && !f.has('#7cb24f'), 'keine Farben der anderen Welt');
  assert.ok(m.has('#5fae48') && !w.has('#5fae48') && !f.has('#5fae48'), 'Wiesen-Boden nur auf der Wiese');
});

test('B-072: Wegmitte hebt sich vom Boden ab (>= 10 % Helligkeit), Gegner-Konturen >= 25 % von der Wegmitte, alle Karten mit eigenem Weg', async () => {
  const { MAPS, ENEMY_TYPES, GROUND_STYLE, themed } = await import('../src/config.js');
  const { brightness, outlineOf } = await import('../src/draw-utils.js');
  for (const id of ['twin', 'fork']) {
    const path = MAPS[id].theme.path;
    const ground = themed(id, 'ground', GROUND_STYLE).base;
    // Die Wegmitte (hellste Wegflaeche) hebt sich ab; der Rand (dunkle Kontur) trennt zusaetzlich
    assert.ok(Math.abs(brightness(path.mid) - brightness(ground)) >= 0.1, `${id}: Wegmitte zu nah am Boden`);
    assert.ok(brightness(path.outline) < 0.3 && path.main !== ground, `${id}: dunkle Kontur`);
    for (const [k, def] of Object.entries(ENEMY_TYPES)) {
      const d = Math.abs(brightness(path.mid) - brightness(outlineOf(def.color)));
      assert.ok(d >= 0.25, `${id} ${k}: Abstand ${d.toFixed(2)}`);
    }
  }
});

test('B-072: Zwei Fronten und Fork nur im Hintergrund-Cache, kein Neuzeichnen, Gradienten nur im Cache, Aufbau unter 60 ms, Kartenwechsel baut neu', async () => {
  const { render } = await import('../src/render.js?welten-cache');
  // Zeitmessung getrennt: je Karte Minimum aus 3 echten Neuaufbauten in frisch importierten Modulen
  // (Rechnerlast verfälscht Einzelmessungen); eigene Canvas-Liste, damit die Prüfungen unten unberührt bleiben
  const fresh = [];
  const buildMs = {};
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; fresh.push(c); return c; } };
  try {
    for (const id of ['twin', 'fork']) {
      const s = createGame({ mapId: id });
      const made = fresh.length;
      buildMs[id] = await minBuildMs(async (i) => { const { render: r } = await import(`../src/render.js?welten-cache-${id}-${i}`); return () => r(mockCtx().ctx, s, {}); });
      assert.equal(fresh.length, made + 3, `${id}: jeder Versuch baut einen neuen Cache`);
    }
  } finally { delete globalThis.document; }
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const main = mockCtx();
    for (const id of ['twin', 'fork']) {
      const s = createGame({ mapId: id });
      const before = { ...(offscreen[offscreen.length - 1]?.m.counts || {}) }; // der Cache-Canvas wird pro Karte neu bemalt
      render(main.ctx, s, {});
      const ms = buildMs[id];
      console.log(`B-072 Aufbau bgCanvas ${id}: ${ms.toFixed(1)} ms`);
      const off = offscreen[offscreen.length - 1];
      const d = (k) => (off.m.counts[k] || 0) - (before[k] || 0);
      assert.ok(d('quadraticCurveTo') > 100, `${id}: Boden im Cache`);
      assert.ok(d('createLinearGradient') === 1 && d('createRadialGradient') === 1, `${id}: Licht im Cache`);
      assert.equal(off.m.props.shadowBlur, undefined);
      assert.equal(off.m.props.globalAlpha, undefined);
      const calls = { ...off.m.counts };
      const built = offscreen.length;
      render(main.ctx, s, {});
      assert.equal(offscreen.length, built, `${id}: Cache wird wiederverwendet`);
      assert.deepEqual(off.m.counts, calls, `${id}: zweiter Frame zeichnet den Hintergrund nicht neu`);
      for (const k of ['createLinearGradient', 'createRadialGradient', 'quadraticCurveTo', 'bezierCurveTo']) assert.equal(main.counts[k] || 0, 0, `${id}: Frame-Pfad zeichnet kein ${k}`);
      assert.ok(ms < 60, `${id}: Aufbau ${ms.toFixed(1)} ms`);
    }
    // Kartenwechsel zurueck zur Wiese baut den Hintergrund neu und zeichnet ihre Palette
    const built = offscreen.length;
    render(main.ctx, createGame({ mapId: 'meadow' }), {});
    const back = offscreen[offscreen.length - 1];
    assert.ok(back.m.counts.fillRect >= 1 && back.m.counts.quadraticCurveTo > 100, 'Wiese nach Fork neu gezeichnet');
    assert.equal(offscreen.length, built, 'derselbe Cache wird neu bemalt');
  } finally { delete globalThis.document; }
});

test('B-072: Hindernisse im neuen Stil (Kontur), nur im Hintergrund-Cache; Wiese/Eis behalten ihre Zeichnung', async () => {
  const { drawObstacleFlat, drawTree, useDecorStyle } = await import('../src/render-decor.js');
  const { themed, DECOR_STYLE } = await import('../src/config.js');
  const strokes = (fn) => { const m = mockCtx(); fn(m.ctx); return m.counts; };
  useDecorStyle(themed('fork', 'decor', DECOR_STYLE));
  try {
    for (const [kind, fir] of [['tree', true], ['tree', false], ['rock', false]]) {
      for (let v = 0; v < 3; v++) {
        const c = strokes((ctx) => drawObstacleFlat(ctx, 4, 6, kind, fir, v));
        assert.ok(c.stroke > 0 && c.fill > 0, `${kind}/${fir}/${v}: Flaeche mit Kontur`);
      }
    }
    assert.ok(strokes((ctx) => drawTree(ctx, 100, 100, 0, true)).stroke > 0);
  } finally { useDecorStyle(); }
  // Frame: nur der Hintergrund-Cache zeichnet Hindernisse
  const { render } = await import('../src/render.js?welten-hindernis');
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const main = mockCtx();
    const s = createGame({ mapId: 'fork', obstacles: OBST_FORK });
    render(main.ctx, s, {});
    const n = offscreen[offscreen.length - 1].m.counts.arcTo;
    const plainBg = mockCtx(); // gleicher Hintergrund ohne Hindernisse zum Vergleich
    globalThis.document = { createElement() { const c = { width: 0, height: 0, getContext: () => plainBg.ctx }; return c; } };
    const { render: render2 } = await import('../src/render.js?welten-hindernis-ohne');
    render2(mockCtx().ctx, createGame({ mapId: 'fork', obstacles: new Set() }), {}); // B-103: fork hat eigene Hindernisse
    assert.ok(n - (plainBg.counts.arcTo || 0) >= OBST_FORK.size * 4, `je Hindernis ein Bodenfleck (${n})`);
    render(main.ctx, s, {});
    assert.equal(main.counts.arcTo || 0, 0, 'Frame-Pfad zeichnet keine Hindernisse');
  } finally { delete globalThis.document; }
});

// B-103: Jede Karte mit Hindernissen zeichnet sie im Flat-Pop-Stil (drawObstacleFlat statt altem Quadrat).
test('B-103: Karten mit Hindernissen nutzen flatpop mit flatTrees, Eis mit kühlem Bodenfleck', async () => {
  const { themed, DECOR_STYLE } = await import('../src/config.js');
  for (const [id, m] of Object.entries(MAPS)) {
    if (!(m.obstacles || []).length) continue;
    assert.equal(m.theme?.decorStyle, 'flatpop', id);
    assert.equal(themed(id, 'decor', DECOR_STYLE).flatTrees, true, id);
  }
  assert.notEqual(themed('ice', 'decor', DECOR_STYLE).obstacleGround, DECOR_STYLE.obstacleGround);
});

// ---------- Eiswelt (B-073) ----------
test('B-073: Eis zeichnet seine Palette aus config (Schnee, Weg, Kristall), nicht die der anderen Welten', async () => {
  const { render } = await import('../src/render.js?eis-farben');
  const seen = (id) => {
    const set = new Set();
    const m = new Proxy({}, { get: (_, k) => (k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : () => {}), set(_, k, v) { if (k === 'fillStyle' || k === 'strokeStyle') set.add(v); return true; } });
    render(m, createGame({ mapId: id }), {});
    return set;
  };
  const i = seen('ice');
  for (const c of ['#e3f1fa', '#9db3c9', '#2f4560', '#7fe0ff', '#ffffff']) assert.ok(i.has(c), `Eis: ${c}`);
  for (const id of ['meadow', 'twin', 'fork']) {
    const o = seen(id);
    for (const c of ['#e3f1fa', '#9db3c9', '#2f4560', '#7fe0ff']) assert.ok(!o.has(c), `${id} ohne Eis-Farbe ${c}`);
  }
});

test('B-073: Eisweg dunkler als der Schnee (>= 15 %), Gegner-Konturen >= 25 % von der Wegmitte, Rand und Kontur dunkel', async () => {
  const { ENEMY_TYPES, GROUND_STYLE, themed } = await import('../src/config.js');
  const { brightness, outlineOf } = await import('../src/draw-utils.js');
  const path = MAPS.ice.theme.path;
  const ground = themed('ice', 'ground', GROUND_STYLE);
  for (const f of [ground.base, ground.plateauTop]) assert.ok(brightness(path.main) <= brightness(f) - 0.15, `Weg zu hell gegen ${f}`);
  assert.ok(brightness(path.mid) < brightness(ground.base) - 0.1, 'Wegmitte hebt sich vom Boden ab');
  assert.ok(brightness(path.outline) < 0.3 && brightness(path.edge) < brightness(path.main));
  for (const [k, def] of Object.entries(ENEMY_TYPES)) {
    const d = Math.abs(brightness(path.mid) - brightness(outlineOf(def.color)));
    assert.ok(d >= 0.25, `${k}: Abstand ${d.toFixed(2)}`);
  }
});

test('B-073: Schneekappen auf Tannen nur mit theme-Schnee (Eis), Kristall und Schneehaufen im Cache ohne arc/ellipse-Streu', async () => {
  const { snowCap } = await import('../src/draw-utils.js');
  const { drawTreeFrame } = await import('../src/render-trees.js');
  const { drawScatter, useDecorStyle } = await import('../src/render-decor.js');
  const { TREE_FRAME, DECOR_STYLE, themed } = await import('../src/config.js');
  const c1 = mockCtx(); snowCap(c1.ctx, 50, 20, 10, 15, '#ffffff', '#c6dcec');
  assert.equal(c1.counts.fill, 2);
  const crowns = [{ x: 100, y: 100, r: 16, kind: 'fir', row: 0, shade: 0, seed: 1 }];
  const ice = mockCtx(); drawTreeFrame(ice.ctx, crowns, themed('ice', 'treeFrame', TREE_FRAME));
  const plain = mockCtx(); drawTreeFrame(plain.ctx, crowns, themed('twin', 'treeFrame', TREE_FRAME));
  assert.equal(ice.counts.fill - plain.counts.fill, 6, 'je Stufe zwei Flaechen Schnee (3 Stufen)');
  useDecorStyle(themed('ice', 'decor', DECOR_STYLE));
  try {
    for (const kind of ['crystal', 'snowpile']) {
      const m = mockCtx(); drawScatter(m.ctx, { kind }, 60, 60);
      assert.ok(m.counts.fill > 0, kind);
      assert.equal((m.counts.arc || 0) + (m.counts.ellipse || 0), 0, `${kind}: Streu-Deko ohne arc/ellipse`);
    }
  } finally { useDecorStyle(); }
});

test('B-073: Eis nur im Hintergrund-Cache, kein Neuzeichnen, Licht bläulich, Aufbau unter 60 ms, Kartenwechsel baut neu', async () => {
  let render; // je Messversuch frisch importiert, damit der Cache leer ist
  const offscreen = [];
  globalThis.document = { createElement() { const m = mockCtx(); const c = { width: 0, height: 0, getContext: () => m.ctx, m }; offscreen.push(c); return c; } };
  try {
    const main = mockCtx();
    const s = createGame({ mapId: 'ice' });
    // Minimum aus 3 echten Neuaufbauten (Rechnerlast verfälscht Einzelmessungen)
    const ms = await minBuildMs(async (i) => { ({ render } = await import(`../src/render.js?eis-cache-${i}`)); return () => render(main.ctx, s, {}); });
    assert.equal(offscreen.length, 3, 'jeder Versuch baut einen neuen Cache');
    console.log(`B-073 Aufbau bgCanvas Eis: ${ms.toFixed(1)} ms`);
    const off = offscreen[offscreen.length - 1];
    assert.ok(off.m.counts.quadraticCurveTo > 100, 'Schneeboden im Cache');
    assert.equal(off.m.counts.createLinearGradient, 1);
    assert.equal(off.m.counts.createRadialGradient, 1);
    assert.equal(off.m.props.shadowBlur, undefined);
    assert.equal(off.m.props.globalAlpha, undefined);
    const calls = { ...off.m.counts };
    const built = offscreen.length;
    render(main.ctx, s, {});
    assert.equal(offscreen.length, built, 'Cache wiederverwendet');
    assert.deepEqual(off.m.counts, calls, 'zweiter Frame zeichnet den Hintergrund nicht neu');
    for (const k of ['createLinearGradient', 'createRadialGradient', 'quadraticCurveTo', 'bezierCurveTo']) assert.equal(main.counts[k] || 0, 0, `Frame-Pfad: kein ${k}`);
    assert.ok(ms < 60, `Aufbau ${ms.toFixed(1)} ms`);
    render(main.ctx, createGame(), {});
    assert.notDeepEqual(off.m.counts, calls, 'Wechsel zur Wiese baut neu');
  } finally { delete globalThis.document; }
});

test('Tester Welten-Block: Kartenwechsel durch alle 4 Karten ist reproduzierbar (kein Cache-Rest), unbekannte Id/undefined werfen nicht', async () => {
  const { render } = await import('../src/render.js?welten4');
  const { themed, MAPS: M, PATH_STYLE } = await import('../src/config.js');
  const sig = (id) => {
    const seen = new Set();
    const ctx = new Proxy({}, { get: (_, k) => (k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : () => {}), set(_, k, v) { if (k === 'fillStyle' || k === 'strokeStyle') seen.add(String(v)); return true; } });
    render(ctx, createGame({ mapId: id }), {});
    return [...seen].sort().join('|');
  };
  const ids = Object.keys(M);
  const first = {};
  for (const id of ids) first[id] = sig(id);
  for (const id of [...ids].reverse().concat(ids)) assert.equal(sig(id), first[id], `${id}: gleiche Farben nach Kartenwechsel`);
  assert.equal(new Set(Object.values(first)).size, ids.length, 'jede Karte sieht anders aus');
  for (const a of [undefined, null, 'gibtsnicht']) for (const k of ['path', 'pathStyle', 'decor', 'ground', 'light']) assert.doesNotThrow(() => themed(a, k, PATH_STYLE), `themed(${a},${k})`);
});

// ---------- B-069: HUD- und Knopf-Icons ----------
// Mock mit Transformationsmatrix: sammelt alle Punkte (inkl. Radius und halber Linienbreite) in Gerätekoordinaten.
function recordIcon(drawFn) {
  const props = {};
  const counts = {};
  const pts = [];
  const stack = [];
  let m = [1, 0, 0, 1, 0, 0];
  let depth = 0;
  const tp = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const sc = () => Math.max(Math.hypot(m[0], m[1]), Math.hypot(m[2], m[3]));
  const add = (x, y, r = 0) => { const [px, py] = tp(x, y); pts.push({ x: px, y: py, r: r * sc() }); };
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      return (...a) => {
        counts[k] = (counts[k] || 0) + 1;
        if (k === 'save') { depth++; stack.push(m.slice()); }
        else if (k === 'restore') { depth--; assert.ok(depth >= 0, 'restore ohne save'); m = stack.pop(); }
        else if (k === 'translate') m = [m[0], m[1], m[2], m[3], m[0] * a[0] + m[2] * a[1] + m[4], m[1] * a[0] + m[3] * a[1] + m[5]];
        else if (k === 'scale') m = [m[0] * a[0], m[1] * a[0], m[2] * a[1], m[3] * a[1], m[4], m[5]];
        else if (k === 'rotate') {
          const c = Math.cos(a[0]), s = Math.sin(a[0]);
          m = [m[0] * c + m[2] * s, m[1] * c + m[3] * s, m[2] * c - m[0] * s, m[3] * c - m[1] * s, m[4], m[5]];
        }
        else if (k === 'moveTo' || k === 'lineTo') add(a[0], a[1]);
        else if (k === 'bezierCurveTo') { add(a[0], a[1]); add(a[2], a[3]); add(a[4], a[5]); }
        else if (k === 'arcTo') { add(a[0], a[1]); add(a[2], a[3]); }
        else if (k === 'arc') add(a[0], a[1], a[2]);
        else if (k === 'ellipse') add(a[0], a[1], Math.max(a[2], a[3]));
        else if (k === 'fillRect') { add(a[0], a[1]); add(a[0] + a[2], a[1] + a[3]); }
        else if (k === 'stroke') {
          // Linienbreite wirkt nach außen: als Rand auf alle bisherigen Punkte anrechnen
          const half = (props.lineWidth ?? 1) * sc() / 2;
          for (const p of pts) p.r = Math.max(p.r, half);
        }
      };
    },
    set(_, k, v) { props[k] = v; return true; },
  });
  const res = drawFn(ctx);
  const b = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
  for (const p of pts) {
    b.minX = Math.min(b.minX, p.x - p.r); b.maxX = Math.max(b.maxX, p.x + p.r);
    b.minY = Math.min(b.minY, p.y - p.r); b.maxY = Math.max(b.maxY, p.y + p.r);
  }
  return { res, counts, depth, b, n: pts.length };
}

test('B-069: jedes Icon zeichnet, bleibt in seinem Rahmen (16 und 32 px), save/restore ausgewogen', async () => {
  const { drawIcon, ICON_NAMES } = await import('../src/render-icons.js');
  for (const name of ['gold', 'heart', 'heartEmpty', 'wave', 'meteor', 'freeze', 'repair', 'zoom', 'pause', 'play', 'map']) {
    assert.ok(ICON_NAMES.includes(name), `${name} fehlt`);
  }
  for (const name of ICON_NAMES) {
    for (const size of [16, 32]) {
      const cx = 50, cy = 70;
      const rec = recordIcon((ctx) => drawIcon(ctx, name, cx, cy, size));
      assert.equal(rec.res, true, name);
      assert.equal(rec.depth, 0, `${name}: save/restore ausgewogen`);
      assert.ok(rec.counts.fill > 0 && rec.n > 0, `${name}: zeichnet etwas`);
      const half = size / 2;
      assert.ok(rec.b.minX >= cx - half && rec.b.maxX <= cx + half && rec.b.minY >= cy - half && rec.b.maxY <= cy + half,
        `${name}@${size}: ${JSON.stringify(rec.b)} außerhalb ${half}`);
      // Motiv nutzt den Rahmen (mindestens 60 % der Kante), damit es bei 16 px lesbar bleibt
      assert.ok(rec.b.maxX - rec.b.minX >= size * 0.6 || rec.b.maxY - rec.b.minY >= size * 0.6, `${name}@${size}: zu klein`);
    }
  }
});

test('B-069: Fähigkeiten-Icons heißen wie die ABILITIES-Schlüssel, unbekannter Name zeichnet nichts', async () => {
  const { drawIcon, ICON_NAMES } = await import('../src/render-icons.js');
  const { ABILITIES } = await import('../src/config.js');
  for (const id of Object.keys(ABILITIES)) assert.ok(ICON_NAMES.includes(id), `Icon für ${id} fehlt`);
  const m = mockCtx();
  assert.equal(drawIcon(m.ctx, 'gibtsnicht', 0, 0, 32), false);
  assert.equal(m.depth, 0);
  assert.equal(m.counts.fill ?? 0, 0);
});

test('B-069 Randfälle (Tester): alle Icons zeichnen in jeder Anzeigegröße mit ausgeglichenem save/restore', async () => {
  const { drawIcon, ICON_NAMES } = await import('../src/render-icons.js');
  const { ICON } = await import('../src/config.js');
  assert.equal(ICON_NAMES.length, 16); // B-113: sound, soundOff
  for (const size of Object.values(ICON.sizes)) {
    for (const name of ICON_NAMES) {
      const m = mockCtx();
      assert.equal(drawIcon(m.ctx, name, size / 2, size / 2, size), true, `${name}@${size}`);
      assert.equal(m.depth, 0, `save/restore ausgeglichen: ${name}@${size}`);
    }
  }
});

// B-070: Kontrast der Shop-Karten (WCAG relative luminance)
test('contrastRatio: bekannte WCAG-Werte (Schwarz/Weiß 21:1, gleiche Farbe 1:1, symmetrisch)', async () => {
  const { contrastRatio, relativeLuminance } = await import('../src/hud.js');
  assert.equal(relativeLuminance('#000000'), 0);
  assert.equal(relativeLuminance('#ffffff'), 1);
  assert.ok(Math.abs(contrastRatio('#000000', '#ffffff') - 21) < 1e-9);
  assert.equal(contrastRatio('#5a3a22', '#5a3a22'), 1);
  assert.equal(contrastRatio('#ff9e8f', '#4e321d'), contrastRatio('#4e321d', '#ff9e8f'));
  // Referenz: #777777 auf Weiß ist knapp unter 4,5:1 (4,48)
  assert.ok(Math.abs(contrastRatio('#777777', '#ffffff') - 4.48) < 0.01);
});

test('Shop-Karten: Name, Preis (auch zu teuer), Beschreibung und Tasten-Badge mit mindestens 4,5:1', async () => {
  const { contrastRatio } = await import('../src/hud.js');
  const { SHOP_CARD: C } = await import('../src/config.js');
  assert.ok(C.minContrast >= 4.5);
  for (const bg of [C.bg, C.bgActive]) {
    for (const key of ['name', 'cost', 'costPoor', 'desc']) {
      const r = contrastRatio(C[key], bg);
      assert.ok(r >= C.minContrast, `${key} ${C[key]} auf ${bg}: ${r.toFixed(2)}`);
    }
  }
  assert.ok(contrastRatio(C.keyText, C.keyBg) >= C.minContrast, 'Tasten-Badge');
  // Zu teuer ist vom normalen Preis unterscheidbar (andere Farbe), Rahmen eigenständig
  assert.notEqual(C.costPoor, C.cost);
  assert.notEqual(C.poorEdge, C.bg);
});

test('B-070 Randfälle (Tester): SHOP_CARD-Farben im Format #rrggbb, Groß-/Kleinschreibung egal', async () => {
  const { contrastRatio } = await import('../src/hud.js');
  const { SHOP_CARD: C } = await import('../src/config.js');
  // contrastRatio versteht nur #rrggbb; Kurzform (#fff) oder Namen (red) ergäben NaN
  for (const [k, v] of Object.entries(C)) {
    if (typeof v === 'string') assert.match(v, /^#[0-9a-f]{6}$/i, `${k}: ${v}`);
  }
  assert.equal(contrastRatio('#FFFFFF', '#000000'), contrastRatio('#ffffff', '#000000'));
});

test('B-097: contrastRatio versteht auch die Kurzform #rgb, ungültige Farben ergeben NaN', async () => {
  const { contrastRatio, relativeLuminance } = await import('../src/hud.js');
  assert.equal(relativeLuminance('#fff'), 1);
  assert.equal(relativeLuminance('#000'), 0);
  assert.equal(relativeLuminance('#a3C'), relativeLuminance('#aa33cc'));
  assert.equal(contrastRatio('#fff', '#000'), contrastRatio('#ffffff', '#000000'));
  assert.equal(contrastRatio('#777', '#FFF'), contrastRatio('#777777', '#ffffff'));
  for (const bad of ['red', '#ff', '#ffff', '#fffffff', '#ggg', 'ffffff', '', null, undefined]) {
    assert.ok(Number.isNaN(relativeLuminance(bad)), `relativeLuminance(${bad})`);
    assert.ok(Number.isNaN(contrastRatio(bad, '#000')), `contrastRatio(${bad})`);
  }
});

// ---------- Wasser (B-104) ----------
test('B-104: Render zeichnet mit und ohne Wasser ohne Fehler; Geometrie deterministisch, nur auf der Wiese', async () => {
  const { waterGeometry, lakeOutline, mudSpots, drawWater, drawBridges } = await import('../src/render-water.js');
  const s = createGame({ mapId: 'meadow' });
  const g = waterGeometry('meadow', s.blocked);
  assert.deepEqual(g, waterGeometry('meadow', s.blocked), 'deterministisch');
  for (const id of Object.keys(MAPS)) if (id !== 'meadow') assert.equal(waterGeometry(id, createGame({ mapId: id }).blocked), null, id);
  // Fluss beginnt oben unter dem Baumrahmen, Brücke liegt waagrecht (Weg läuft in Zeile 2 nach rechts), gerade über dem Fluss
  assert.ok(g.river[0][1] < TILE / 2);
  assert.deepEqual(g.bridges, [{ x: 1.5 * TILE, y: 2.5 * TILE, horizontal: true }]);
  assert.ok(g.river.some(([x, y]) => x === 1.5 * TILE && y === 2.5 * TILE), 'Flusslinie läuft gerade unter der Brücke durch');
  // Schwung höchstens riverWiggle, See-Umriss umschließt alle Seekacheln-Mitten
  const { WATER_STYLE } = await import('../src/config.js');
  // Stil 1: Fluss biegt mit der gemalten Form nach links ab; jeder Flusspunkt liegt höchstens riverWiggle neben seiner Kachelmitte
  MAPS.meadow.river.forEach(([c, r], i) => {
    const [x, y] = g.river[i + 1]; // g.river[0] = oberes Ende unter dem Rahmen
    assert.ok(Math.hypot(x - (c + 0.5) * TILE, y - (r + 0.5) * TILE) <= WATER_STYLE.riverWiggle + 1e-9, `Flusspunkt ${c},${r}`);
  });
  assert.equal(g.river.length, MAPS.meadow.river.length + 1, 'Fluss mündet nicht quer über Bauplätze in den See');
  assert.equal(lakeOutline(g.lake, WATER_STYLE.lakeRadius).length, WATER_STYLE.lakePoints);
  // Stil 1: Fluss mündet nicht mehr in den See (eigene gemalte Lage), also kein Mündungsschlamm; Schlamm deterministisch
  assert.equal(g.mouth, false);
  assert.deepEqual(mudSpots(g), mudSpots(g));
  const joined = waterGeometry('meadow', s.blocked);
  joined.lake = { cx: 1.5 * TILE, cy: 6 * TILE, discs: [[1.5 * TILE, 5.5 * TILE], [1.5 * TILE, 6.5 * TILE]] };
  joined.mouth = true;
  assert.ok(mudSpots(joined).length >= 2, 'mit Mündung Schlamm links und rechts');
  const m = mockCtx();
  drawWater(m.ctx, g);
  drawBridges(m.ctx, g);
  assert.equal(m.depth, 0, 'save/restore ausgeglichen');
  assert.ok(m.counts.quadraticCurveTo > 0 && m.counts.clip === 1 && m.counts.fillRect > 0);
  const n = mockCtx();
  drawWater(n.ctx, null);
  drawBridges(n.ctx, null);
  assert.equal(Object.keys(n.counts).length, 0, 'ohne Wasser nichts zeichnen');
  // ganzer Render mit Turm neben dem Fluss und Vorschau über Wasser
  const { render } = await import('../src/render.js?wasser');
  globalThis.document = { createElement() { const c = mockCtx(); return { width: 0, height: 0, getContext: () => c.ctx }; } };
  try {
    for (const id of Object.keys(MAPS)) {
      const st = createGame({ mapId: id, gold: 1000 });
      if (id === 'meadow') assert.ok(buildTower(st, 'arrow', 2, 5).ok);
      const main = mockCtx();
      render(main.ctx, st, { buildType: 'arrow', hover: { col: 1, row: 5, ok: false } });
      assert.equal(main.depth, 0, id);
      if (id !== 'meadow') continue;
      const dry = mockCtx(); // gleicher Zustand ohne Wasser: Turm-Zeichnung braucht keinen zusätzlichen Clip (B-117)
      render(dry.ctx, { ...st, water: new Set() }, { buildType: 'arrow', hover: { col: 1, row: 5, ok: false } });
      assert.equal((main.counts.clip || 0) - (dry.counts.clip || 0), 0, 'kein Wasser-Clip im Frame-Pfad');
    }
  } finally { delete globalThis.document; }
});

test('B-104 Nachbesserung: See rund ohne Zipfel, Uferdeko deterministisch, nie auf Weg, Brunnen oder Baumrahmen', async () => {
  const { waterGeometry, lakeOutline, shoreDecor, drawWater } = await import('../src/render-water.js');
  const { WATER_STYLE } = await import('../src/config.js');
  const s = createGame({ mapId: 'meadow' });
  const g = waterGeometry('meadow', s.blocked);
  // Umriss konvex (keine Zipfel/Knubbel) und umschließt alle Seekachel-Mitten
  const pts = lakeOutline(g.lake, WATER_STYLE.lakeRadius);
  const n = pts.length;
  pts.forEach((p, i) => {
    const a = pts[(i + n - 1) % n], c = pts[(i + 1) % n];
    assert.ok((p[0] - a[0]) * (c[1] - p[1]) - (p[1] - a[1]) * (c[0] - p[0]) > 0, `Delle im Seeufer bei Punkt ${i}`);
  });
  const inside = ([x, y]) => pts.every((p, i) => { const q = pts[(i + 1) % n]; return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) >= 0; });
  for (const d of g.lake.discs) assert.ok(inside(d), `Seekachel-Mitte ${d} außerhalb`);
  // Uferdeko: alle Arten vorhanden, deterministisch
  const items = shoreDecor(g);
  assert.deepEqual(items, shoreDecor(g));
  assert.deepEqual(shoreDecor(null), []);
  for (const k of ['pad', 'reed', 'stone', 'flower', 'tuft']) assert.ok(items.some((p) => p.kind === k), `Art ${k} fehlt`);
  const tile = (p) => [Math.floor(p.x / TILE), Math.floor(p.y / TILE)];
  for (const p of items) {
    const [c, r] = tile(p);
    assert.ok(!s.blocked.has(`${c},${r}`), `${p.kind} auf dem Weg ${c},${r}`);
    assert.ok(!(c === 1 && r === 13), `${p.kind} über dem Brunnen`);
    assert.ok(p.x >= 0 && p.y <= ROWS * TILE, `${p.kind} außerhalb des Feldes (x ${p.x})`); // Stil 1: Rahmenwald liegt im Rand, nicht mehr im Feld
    if (p.kind === 'pad') assert.ok(inside([p.x, p.y]), 'Seerose liegt im See');
  }
  // Zeichnen ohne arc/ellipse (Kachel-Test der Kleindeko) und mit ausgeglichenem save/restore
  const m = mockCtx();
  drawWater(m.ctx, g);
  assert.equal(m.depth, 0);
  assert.ok(!m.counts.arc && !m.counts.ellipse, 'Wasser und Ufer zeichnen ohne arc/ellipse');
});

test('B-104 Randfall (Tester): Render ohne water-Set (undefined/null) wirft auf keiner Karte', async () => {
  const { render } = await import('../src/render.js?ohne-wasser-set');
  globalThis.document = { createElement() { const c = mockCtx(); return { width: 0, height: 0, getContext: () => c.ctx }; } };
  try {
    for (const id of Object.keys(MAPS)) for (const water of [undefined, null]) {
      const st = createGame({ mapId: id, water, obstacles: undefined });
      const m = mockCtx();
      render(m.ctx, st, { buildType: 'arrow', hover: { col: 1, row: 5, ok: true } });
      assert.equal(m.depth, 0, `${id} ${water}`);
    }
  } finally { delete globalThis.document; }
});

// ---------- Vulkan (B-030): Lava, Steinbrücke, Palette ----------
test('B-030: lavaGeometry nur auf dem Vulkan; Fluss über die Feldränder verlängert, drei Tümpel, eine Brücke quer zum Fluss', async () => {
  const { lavaGeometry, lavaDetails } = await import('../src/render-lava.js');
  const { HEIGHT } = await import('../src/config.js');
  for (const id of Object.keys(MAPS)) if (id !== 'volcano') assert.equal(lavaGeometry(id, createGame({ mapId: id }).blocked), null, id);
  const s = createGame({ mapId: 'volcano' });
  const g = lavaGeometry('volcano', s.blocked);
  assert.deepEqual(g, lavaGeometry('volcano', s.blocked), 'deterministisch');
  assert.ok(g.river[0][1] < 0 && g.river.at(-1)[1] > HEIGHT, 'Fluss läuft unter den Rahmen');
  assert.equal(g.pools.length, 3);
  assert.equal(g.bridges.length, 1);
  assert.equal(g.bridges[0].horizontal, true, 'Weg läuft waagrecht über die Brücke');
  const d = lavaDetails(g);
  assert.deepEqual(d, lavaDetails(g));
  assert.ok(d.some((p) => p.kind === 'plate') && d.some((p) => p.kind === 'spark'));
  assert.deepEqual(lavaDetails(null), []);
});

test('B-030: Tümpel sind ruhige Ovale (keine Acht), Einzeltümpel Kreise, alle vom Weg abgerückt', async () => {
  const { lavaGeometry, poolOutline } = await import('../src/render-lava.js');
  const { LAVA_STYLE: L } = await import('../src/config.js');
  const s = createGame({ mapId: 'volcano' });
  const g = lavaGeometry('volcano', s.blocked);
  for (const p of g.pools) {
    const pts = poolOutline(p, L.poolRadius);
    assert.equal(pts.length, L.poolPoints);
    // Oval: Abstand zur Mitte ändert sich monoton zwischen Längs- und Querachse (eine Acht hätte eine Taille)
    const d = pts.map(([x, y]) => Math.hypot(x - p.cx, y - p.cy));
    const q = L.poolPoints / 4;
    const long = p.hy >= p.hx;
    for (let i = 1; i <= q; i++) assert.ok(long ? d[i] >= d[i - 1] - 1e-9 : d[i] <= d[i - 1] + 1e-9, `Umriss ${i}`);
    if (p.discs.length === 1) assert.ok(d.every((v) => Math.abs(v - L.poolRadius) < 1e-9), 'Einzeltümpel ist ein Kreis');
    else assert.ok(Math.max(...d) > Math.min(...d) * 1.3, 'Mehrkachel-Tümpel ist länglich');
    // Kruste bleibt außerhalb der Wegkacheln (Wegrand verdeckt den Tümpel nicht)
    for (const [x, y] of poolOutline(p, L.poolRadius + L.crustWidth)) {
      assert.ok(!s.blocked.has(`${Math.floor(x / TILE)},${Math.floor(y / TILE)}`), `Tümpelrand auf dem Weg bei ${x.toFixed(1)},${y.toFixed(1)}`);
    }
  }
});

test('B-030: Lava und Steinbrücke zeichnen ohne arc/ellipse, save/restore ausgewogen, ohne Lava nichts', async () => {
  const { lavaGeometry, drawLava, drawLavaBridges } = await import('../src/render-lava.js');
  const g = lavaGeometry('volcano', createGame({ mapId: 'volcano' }).blocked);
  const m = mockCtx();
  drawLava(m.ctx, g);
  drawLavaBridges(m.ctx, g);
  assert.equal(m.depth, 0);
  assert.ok(!m.counts.arc && !m.counts.ellipse);
  assert.equal(m.counts.clip, 1, 'ein Clip je Brücke');
  const n = mockCtx();
  drawLava(n.ctx, null);
  drawLavaBridges(n.ctx, null);
  assert.equal(Object.keys(n.counts).length, 0);
});

test('B-030: Render Vulkan wirft nicht, Lava-Palette nur im Hintergrund-Cache, Turm neben Lava wird gezeichnet', async () => {
  const { render } = await import('../src/render.js?vulkan');
  const { LAVA_STYLE } = await import('../src/config.js');
  const seen = () => {
    const set = new Set();
    const ctx = new Proxy({}, { get: (_, k) => (k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : () => {}), set(_, k, v) { if (k === 'fillStyle' || k === 'strokeStyle') set.add(v); return true; } });
    return { set, ctx };
  };
  const offscreen = [];
  globalThis.document = { createElement() { const o = seen(); offscreen.push(o); return { width: 0, height: 0, getContext: () => o.ctx }; } };
  try {
    const s = createGame({ mapId: 'volcano', gold: 1000 });
    assert.ok(buildTower(s, 'cannon', 11, 8).tower.overheated);
    const main = mockCtx();
    assert.doesNotThrow(() => render(main.ctx, s, { buildType: 'arrow', hover: { col: 4, row: 6, ok: false } }));
    assert.equal(main.depth, 0);
    const bg = offscreen.at(-1).set;
    for (const c of [LAVA_STYLE.lava, LAVA_STYLE.core, LAVA_STYLE.crust, LAVA_STYLE.bridge.stone, MAPS.volcano.theme.ground.base, MAPS.volcano.theme.path.main]) assert.ok(bg.has(c), `Cache zeichnet ${c}`);
    const frame = seen();
    render(frame.ctx, s, {});
    assert.ok(!frame.set.has(LAVA_STYLE.lava) && !frame.set.has(LAVA_STYLE.crust), 'Frame-Pfad zeichnet keine Lava');
  } finally { delete globalThis.document; }
});

// ---------- B-112: Meteor-Animation zeichnen ----------
test('B-112 Render: Meteor in allen Phasen (Anflug, Einschlag, Krater) zeichnet ausgewogen, Gestein nur im Anflug', async () => {
  const { drawEffectUnder, drawEffectOver } = await import('../src/render-fx.js');
  const { render } = await import('../src/render.js');
  const { FX_STYLE } = await import('../src/config.js');
  const M = FX_STYLE.meteor;
  const max = M.flight + M.blast + M.crater;
  const mk = (age) => ({ kind: 'explosion', meteor: true, x: 300, y: 250, r: 100, ttl: max - age, max });
  const ages = [0, M.flight * 0.5, M.flight + 0.02, M.flight + M.blast * 0.4, M.flight + M.blast + 0.5, max - 0.1];
  const arcsOver = [];
  for (const age of ages) {
    const m = mockCtx();
    drawEffectUnder(m.ctx, mk(age));
    drawEffectOver(m.ctx, mk(age));
    assert.equal(m.depth, 0, `Alter ${age}`);
    const o = mockCtx();
    drawEffectOver(o.ctx, mk(age));
    arcsOver.push(o.counts.arc || 0);
  }
  assert.ok(arcsOver[0] > M.tailPoints && arcsOver[1] > M.tailPoints, 'Anflug: Schweif und Gestein');
  assert.ok(arcsOver[2] >= 3, 'Einschlag: Feuerball und Blitz');
  assert.equal(arcsOver[4], 0, 'Krater: nichts mehr über den Gegnern');
  const late = mockCtx();
  drawEffectUnder(late.ctx, mk(max - 0.1));
  assert.ok((late.counts.ellipse || 0) >= 2, 'Krater und Brandfleck');
  // Ganzes Bild, auch mit reduzierter Bewegung und kaputten Werten
  const s = createGame();
  s.time = 3;
  s.effects.push(...ages.map(mk), { kind: 'explosion', meteor: true, x: NaN, y: 1, r: -5, ttl: 1, max: 1 });
  for (const reducedMotion of [false, true]) {
    const m = mockCtx();
    render(m.ctx, s, { reducedMotion });
    assert.equal(m.depth, 0);
  }
});

// ---------- Gemalter Boden (B-142) ----------
test('Gemalter Boden: Rausch-Felder je Karte nur einmal gebaut, nur im Cache, nur mit theme.paint', async () => {
  const { render, paintStats } = await import('../src/render.js?b142');
  const offscreen = [];
  let pixelReads = 0;
  globalThis.document = {
    createElement() {
      const m = mockCtx();
      // Pixelzugriff nachbilden, damit die Flecken wirklich gemischt werden
      m.ctx.getImageData = (x, y, w, h) => { pixelReads++; return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4).fill(100) }; };
      const c = { width: 0, height: 0, getContext: () => m.ctx, m };
      offscreen.push(c);
      return c;
    },
  };
  try {
    assert.ok(MAPS.meadow.theme.paint, 'Wiese hat den Schalter');
    const main = mockCtx();
    const s = createGame({ mapId: 'meadow' });
    render(main.ctx, s, {});
    assert.equal(paintStats.builds, 1, 'erster Frame baut das Feld');
    const off = offscreen[offscreen.length - 1];
    assert.equal(off.m.counts.putImageData, 1, 'Flecken in den Cache geschrieben');
    for (let i = 0; i < 5; i++) render(main.ctx, s, {});
    assert.equal(paintStats.builds, 1, 'weitere Frames bauen nichts');
    assert.equal(off.m.counts.putImageData, 1, 'weitere Frames schreiben keine Pixel');
    assert.equal(main.counts.putImageData || 0, 0, 'Frame-Pfad schreibt keine Pixel');
    assert.equal((main.counts.createRadialGradient || 0) + (main.counts.createLinearGradient || 0), 0, 'Frame-Pfad ohne Verläufe');
    render(main.ctx, createGame({ mapId: 'meadow' }), {}); // neues Spiel: Cache neu, Feld bleibt
    assert.equal(off.m.counts.putImageData, 2);
    assert.equal(paintStats.builds, 1, 'neues Spiel auf derselben Karte nutzt das Feld weiter');
    const reads = pixelReads;
    for (const id of Object.keys(MAPS)) if (!MAPS[id].theme?.paint) render(main.ctx, createGame({ mapId: id }), {});
    assert.equal(pixelReads, reads, 'Karten ohne theme.paint bleiben ungefleckt');
    render(main.ctx, createGame({ mapId: 'meadow' }), {});
    assert.equal(paintStats.builds, 1, 'Rückkehr zur Wiese baut das Feld nicht neu');
    assert.equal(off.m.depth, 0);
  } finally { delete globalThis.document; }
});

test('Gemalter Boden: Rauschen deterministisch, Flecken hell und dunkel, Deckkraft begrenzt, Licht oben links', async () => {
  const { mottleField, valueNoise, fractalNoise } = await import('../src/decor.js');
  const { PAINT_STYLE: P, LIGHT_STYLE: L, WIDTH, HEIGHT } = await import('../src/config.js');
  for (let i = 0; i < 200; i++) {
    const x = i * 0.37, y = i * 0.11;
    const v = valueNoise(x, y, 5), f = fractalNoise(x, y, 5, 3);
    assert.ok(v >= 0 && v < 1 && f >= 0 && f < 1, 'Rauschen in [0, 1)');
    assert.equal(valueNoise(x, y, 5), v, 'deterministisch');
  }
  assert.ok(Math.abs(valueNoise(3.5, 2, 1) - valueNoise(3.5001, 2, 1)) < 0.01, 'stetig');
  const a = mottleField('meadow', P), b = mottleField('meadow', P), c = mottleField('ice', P);
  assert.deepEqual(a.dark, b.dark);
  assert.notDeepEqual(a.dark, c.dark, 'je Karte eigene Saat');
  assert.ok((a.cols - 1) * a.cell >= WIDTH && (a.rows - 1) * a.cell >= HEIGHT, 'Raster deckt das Feld');
  for (const [arr, max] of [[a.dark, P.darkAlpha], [a.light, P.lightAlpha]]) {
    const on = arr.filter((v) => v > 0.02).length / arr.length;
    assert.ok(on > 0.1 && on < 0.8, `Flecken statt Fläche (${on.toFixed(2)})`);
    assert.ok(arr.every((v) => v >= 0 && v <= max + 1e-6), 'Deckkraft begrenzt');
  }
  assert.ok(P.shadeAlpha <= L.maxDarken && P.vignetteAlpha <= L.maxDarken, 'Abdunklung je Schicht höchstens maxDarken');
  assert.ok(P.sunAlpha > P.sunMidAlpha && P.sunMid < P.sunEnd && P.sunEnd < 1 && P.vignetteX >= 0.5 && P.vignetteY >= 0.5, 'Licht oben links, Schatten rechts unten');
});

// ---------- Nacharbeit B-142/B-143 nach Designer ----------
test('Wegsaum: unterbrochene Büschel über der Fuge, 30 bis 50 % der Randlänge, Fuge innen mind. 3 px frei, je Karte eigene Art', async () => {
  const { PATH_STYLE } = await import('../src/config.js');
  const { fringeClumps, contourReach, drawPathStyled } = await import('../src/render-path.js');
  const kinds = {};
  for (const id of Object.keys(MAPS)) {
    const P = { ...PATH_STYLE, ...(MAPS[id].theme.pathStyle || {}) };
    const col = { ...P.colors, ...(MAPS[id].theme.path || {}) };
    assert.ok(col.fringe && P.fringeStep > 0, `${id}: Saum an`);
    assert.ok(P.fringeInner - contourReach(P) >= 3, `${id}: Fuge unter dem Saum nur ${(P.fringeInner - contourReach(P)).toFixed(1)} px`);
    assert.ok(P.fringeInner < P.grooveWidth / 2, `${id}: Saum liegt über der Fuge`);
    const s = createGame({ mapId: id });
    const lists = (s.paths || [s.path]).map((p) => p.points);
    const f = fringeClumps(lists, P);
    const share = f.covered / f.total;
    assert.ok(share >= 0.3 && share <= 0.5, `${id}: Saumanteil ${share.toFixed(2)}`);
    assert.deepEqual(fringeClumps(lists, P), f, `${id}: deterministisch`);
    // kein durchgehendes Band: der Abstand aufeinanderfolgender Teile springt immer wieder über eine Lücke
    let gaps = 0;
    for (let i = 1; i < f.items.length; i++) if (Math.hypot(f.items[i].x - f.items[i - 1].x, f.items[i].y - f.items[i - 1].y) > P.fringeGap[0]) gaps++;
    assert.ok(gaps > f.items.length / 8, `${id}: nur ${gaps} Lücken bei ${f.items.length} Teilen`);
    kinds[id] = P.fringeKind;
    const m = mockCtx();
    drawPathStyled(m.ctx, s.paths || [s.path], MAPS[id].theme);
    assert.equal(m.depth, 0);
  }
  assert.deepEqual(kinds, { meadow: 'blades', ice: 'snow', fork: 'leaves', twin: 'blades', volcano: 'ash', graveyard: 'blades' });
  assert.equal(MAPS.fork.theme.path.fringe, '#e0803a', 'Herbstlaub im Zangenangriff');
});

test('Gemalter Boden auf allen Karten: Farben aus der Kartenpalette (Eis hell, Vulkan dunkel), Flecken im Cache', async () => {
  const { PAINT_STYLE, themed } = await import('../src/config.js');
  const { render } = await import('../src/render.js?b142-alle');
  const lum = ([r, g, b]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const P = {};
  for (const id of Object.keys(MAPS)) {
    assert.ok(MAPS[id].theme.paint, `${id}: theme.paint`);
    P[id] = themed(id, 'paint', PAINT_STYLE);
  }
  assert.equal(new Set(Object.values(P).map((p) => p.dark.join())).size, Object.keys(MAPS).length, 'jede Karte eigene Fleckenfarbe');
  assert.ok(lum(P.ice.light) > 0.95 && lum(P.ice.dark) > 0.55, 'Eis hell');
  assert.ok(lum(P.volcano.light) < 0.45 && lum(P.volcano.dark) < 0.1, 'Vulkan dunkel');
  let puts = 0;
  globalThis.document = { createElement() { const m = mockCtx(); m.ctx.getImageData = (x, y, w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }); m.ctx.putImageData = () => { puts++; }; return { width: 0, height: 0, getContext: () => m.ctx, m }; } };
  try {
    for (const id of Object.keys(MAPS)) render(mockCtx().ctx, createGame({ mapId: id }), {});
  } finally { delete globalThis.document; }
  assert.equal(puts, Object.keys(MAPS).length, 'jede Karte mischt die Flecken einmal in den Cache');
});

test('Vignette und Abschattung dunkeln Weg-Ein-/Ausgang und Burgtor höchstens 20 % ab', async () => {
  const { PAINT_STYLE, LIGHT_STYLE, WIDTH, HEIGHT, themed } = await import('../src/config.js');
  const { paintDarkness } = await import('../src/render-light.js');
  assert.ok(PAINT_STYLE.gateDarkMax <= 0.2);
  for (const id of Object.keys(MAPS)) {
    const P = themed(id, 'paint', PAINT_STYLE);
    assert.ok(P.shadeAlpha <= LIGHT_STYLE.maxDarken && P.vignetteAlpha <= LIGHT_STYLE.maxDarken, `${id}: je Schicht begrenzt`);
    const s = createGame({ mapId: id });
    for (const p of s.paths || [s.path]) {
      for (const q of [p.points[0], p.points[p.points.length - 1]]) {
        // Tor-Kachel am Feldrand (der Wegpunkt selbst liegt außerhalb)
        const x = Math.min(Math.max(q.x, TILE / 2), WIDTH - TILE / 2), y = Math.min(Math.max(q.y, TILE / 2), HEIGHT - TILE / 2);
        const d = paintDarkness(x, y, P);
        assert.ok(d <= P.gateDarkMax, `${id}: ${x},${y} um ${(d * 100).toFixed(1)} % abgedunkelt`);
      }
    }
  }
  const P = themed('meadow', 'paint', PAINT_STYLE);
  assert.ok(paintDarkness(WIDTH, HEIGHT, P) > paintDarkness(WIDTH / 2, HEIGHT / 2, P), 'Ecke rechts unten dunkler als die Mitte');
  assert.equal(paintDarkness(0, 0, P) < 0.2, true);
});

test('Vulkan: Lava-Glühen über dem gemalten Bild nur auf Lavakacheln, wenige Flecken, Puls in den Grenzen', async () => {
  const { lavaGeometry, lavaGlowSpots, lavaGlowAlpha, drawLavaGlow } = await import('../src/render-lava.js');
  const { LAVA_STYLE, TILE: T } = await import('../src/config.js');
  const s = createGame({ mapId: 'volcano' });
  const spots = lavaGlowSpots(lavaGeometry('volcano', s.blocked));
  assert.ok(spots.length >= 10 && spots.length <= 25, `Flecken: ${spots.length}`);
  const onLava = (x, y) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => s.lava.has(`${Math.floor((x + dx) / T)},${Math.floor((y + dy) / T)}`));
  for (const sp of spots) assert.ok(onLava(sp.x, sp.y), `Flecken ${sp.x},${sp.y} nicht auf Lava`);
  const [bc, br] = MAPS.volcano.bridges[0];
  for (const sp of spots) assert.ok(Math.hypot(sp.x - (bc + 0.5) * T, sp.y - (br + 0.5) * T) >= LAVA_STYLE.pulse.bridgeGap, 'nicht auf der Brücke');
  const [lo, hi] = LAVA_STYLE.pulse.alpha;
  const as = [0, 0.5, 1, 1.7, 3].map((t) => lavaGlowAlpha(spots[0], t));
  assert.ok(as.every((a) => a >= lo - 1e-9 && a <= hi + 1e-9) && new Set(as).size > 1, 'pulsiert');
  assert.deepEqual(lavaGlowSpots(lavaGeometry('meadow', createGame({ mapId: 'meadow' }).blocked)), [], 'ohne Lava keine Flecken');
  // In Node (kein DOM) zeichnet es nichts und wirft nicht
  const m = mockCtx();
  drawLavaGlow(m.ctx, spots, 1);
  assert.equal(m.depth, 0);
});

// ---------- Stil 1: SVG-Formen aus dem Entwurf (svg-figure.js) ----------
test('svg-figure: Pfad-Leser (absolut/relativ, H/V/Q, Bogen als Ellipse), Teile, Deckkraft, Box', async () => {
  const { parsePathD, parseFigure, withAlpha, boxOf, tracePath } = await import('../src/svg-figure.js');
  assert.deepEqual(parsePathD('M14 38 V26 H22 L29 30 Z'), [['M', 14, 38], ['L', 14, 26], ['L', 22, 26], ['L', 29, 30], ['Z']]);
  assert.deepEqual(parsePathD('M10 10 l5 0 5 5 q1 1 2 2'), [['M', 10, 10], ['L', 15, 10], ['L', 20, 15], ['Q', 21, 16, 22, 17]]);
  assert.deepEqual(parsePathD('M0 0 L1 1 M2 2 3 3'), [['M', 0, 0], ['L', 1, 1], ['M', 2, 2], ['L', 3, 3]]);
  // Tür des Pfeilturms (Z.105): Halbellipse von (26,68) nach (42,68) über oben
  const arc = parsePathD('M26 84 V68 a8 9 0 0 1 16 0 V84')[2];
  assert.equal(arc[0], 'A');
  assert.ok(Math.abs(arc[1] - 34) < 1e-9 && Math.abs(arc[2] - 68) < 1e-9 && arc[3] === 8 && arc[4] === 9, `Mitte ${arc}`);
  assert.ok(Math.abs(arc[6] - Math.PI) < 1e-9 && Math.abs(arc[7] - 2 * Math.PI) < 1e-9 && arc[8] === false, 'über oben im Uhrzeigersinn');
  const calls = [];
  tracePath(new Proxy({}, { get: (_, k) => (...a) => calls.push(k) }), parsePathD('M0 0 Q1 1 2 2 a1 1 0 0 1 2 0 Z'));
  assert.deepEqual(calls, ['moveTo', 'quadraticCurveTo', 'ellipse', 'closePath']);
  const f = parseFigure('<circle cx="5" cy="5" r="2" fill="#fff" stroke="#2b1a10" stroke-width="3"/><g data-part="turn"><rect x="0" y="0" width="4" height="8" rx="2" fill="url(#s1-wood)"/></g><path d="M0 0 L10 0" stroke="#fff" opacity=".5"/><path d="M0 0 L5 5 L0 5" />');
  assert.deepEqual(f.groups.map((g) => g.name), ['main', 'turn', 'main']);
  assert.equal(f.groups[1].els[0].grad, 's1-wood');
  assert.equal(f.all[2].fill, null, 'offene Linie ohne Fläche: keine Füllung');
  assert.equal(f.all[2].stroke, 'rgba(255,255,255,0.5)');
  assert.equal(f.all[3].fill, '#000', 'SVG-Standard: schwarz gefüllt');
  assert.deepEqual(boxOf([f.all[0]]), [1.5, 1.5, 8.5, 8.5]);
  assert.equal(withAlpha('#2b1a10', 0.5), 'rgba(43,26,16,0.5)');
  assert.equal(withAlpha('rgba(30,20,50,.4)', 0.5), 'rgba(30,20,50,0.2)');
  assert.equal(withAlpha('#abc', 1), '#abc');
});

// C3/G5: Wellenfahne klickbar. Fahnen-Boxen je Karte (Entwurfs-px, Feld ab 0,0); Wiese hat eine Fahne im linken Rand.
test('Wellenfahne: flagBoxes liefert je Eingang eine Box im Rand', async () => {
  const { flagBoxes } = await import('../src/render.js');
  const meadow = flagBoxes(createGame({ mapId: 'meadow' }));
  assert.equal(meadow.length, 1);
  assert.ok(meadow[0].box[0] < 0, 'Wiese: Fahne links außerhalb des Feldes');
  for (const id of ['fork', 'twin']) assert.equal(flagBoxes(createGame({ mapId: id })).length, 2, id);
  // Zwischengespeichert: gleiche Liste beim zweiten Aufruf
  assert.equal(flagBoxes(createGame({ mapId: 'meadow' })), meadow);
});

// ---------- HiDPI: Hintergrund-Cache im Maßstab der Pixeldichte ----------

test('HiDPI: bgScaleOf liest den Maßstab aus der Transformation, bgCacheKey trennt Karte und Maßstab', async () => {
  const { bgScaleOf, bgCacheKey } = await import('../src/render.js');
  const tf = (a, b = 0) => ({ getTransform: () => ({ a, b }) });
  assert.equal(bgScaleOf({}), 1, 'ohne getTransform');
  assert.equal(bgScaleOf(tf(2)), 2);
  assert.equal(bgScaleOf(tf(2.0377)), 2.04, 'auf 1/100 gerundet');
  assert.equal(bgScaleOf(tf(0, 1.5)), 1.5, 'gedreht zählt die Länge');
  assert.equal(bgScaleOf(tf(NaN)), 1);
  assert.equal(bgScaleOf(tf(0)), 1);
  assert.equal(bgScaleOf(tf(100)), 4, 'nach oben begrenzt');
  assert.equal(bgCacheKey('meadow', 2), 'meadow@2');
  assert.notEqual(bgCacheKey('meadow', 2), bgCacheKey('meadow', 1));
  assert.notEqual(bgCacheKey('meadow', 2), bgCacheKey('ice', 2));
});

test('HiDPI: Rückfall-Hintergrund wird im Maßstab gerastert und bei Maßstabwechsel neu gebaut', async () => {
  const { render } = await import('../src/render.js?hidpi'); // eigene Instanz: frischer Cache
  const offscreen = [];
  globalThis.document = {
    createElement() {
      const m = mockCtx();
      const c = { width: 0, height: 0, getContext: () => m.ctx, m };
      offscreen.push(c);
      return c;
    },
  };
  try {
    const s = createGame();
    const main = mockCtx();
    let scale = 2;
    const drawn = [];
    const ctx = new Proxy(main.ctx, {
      get(t, k) {
        if (k === 'getTransform') return () => ({ a: scale, b: 0 });
        if (k === 'drawImage') return (...a) => { drawn.push(a); };
        return t[k];
      },
    });
    render(ctx, s, {});
    const off = offscreen[offscreen.length - 1];
    assert.equal(off.width, COLS * TILE * 2);
    assert.equal(off.height, ROWS * TILE * 2);
    assert.equal(off.m.counts.setTransform, 1, 'Cache zeichnet im Maßstab');
    assert.deepEqual(drawn.at(-1).slice(1), [0, 0, COLS * TILE, ROWS * TILE], 'in Feldgröße zurückskaliert');
    const builds = off.m.counts.fillRect;
    render(ctx, s, {});
    assert.equal(off.m.counts.fillRect, builds, 'gleicher Maßstab: nicht neu gezeichnet');
    scale = 1.5;
    render(ctx, s, {});
    assert.equal(off.width, COLS * TILE * 1.5);
    assert.ok(off.m.counts.fillRect > builds, 'neuer Maßstab: neu gebaut');
  } finally { delete globalThis.document; }
});

test('C-Abnahme 1 / Leistung: setPaintedExtent rundet und prüft, deviceSizeOf liest die Größe in Geräte-px', async () => {
  const { setPaintedExtent, deviceSizeOf, paintedImage } = await import('../src/render.js');
  const { VIEW_WIDTH: VW, VIEW_HEIGHT: VH } = await import('../src/config.js');
  assert.deepEqual(deviceSizeOf({}), { w: VW, h: VH }, 'ohne getTransform 1:1');
  const tf = (a, d) => ({ getTransform: () => ({ a, b: 0, c: 0, d, e: 0, f: 0 }) });
  assert.deepEqual(deviceSizeOf(tf(2182 / VW, 1600 / VH)), { w: 2182, h: 1600 });
  setPaintedExtent({ l: 12.4, t: -5, r: NaN, b: 3.6 });
  setPaintedExtent(null);
  assert.equal(paintedImage('meadow'), null, 'in Node kein Bild');
});

// C4 Ringmenü: Vorschau auf der Ringkachel (Reichweite + Geistturm) und gestrichelte Reichweite der nächsten Stufe
test('C4 Render: Bau-Ring-Vorschau und Verbessern-Vorschau zeichnen zusätzlich, ui bleibt unverändert', async () => {
  const { render } = await import('../src/render.js?ring');
  const s = createGame();
  s.gold = 99999;
  let spot = null;
  for (let r = 0; r < ROWS && !spot; r++) for (let c = 0; c < COLS && !spot; c++) if (buildTower(createGame(), 'arrow', c, r).ok) spot = { col: c, row: r };
  const run = (ui) => { const m = mockCtx(); render(m.ctx, s, ui); return m.counts; };
  const plain = run({ ring: spot });
  const ui = { ring: spot, ringPreview: 'cannon' };
  const copy = JSON.stringify(ui);
  const prev = run(ui);
  assert.equal(JSON.stringify(ui), copy);
  assert.ok((prev.arc || 0) > (plain.arc || 0), 'Reichweitenkreis');
  assert.ok((prev.save || 0) > (plain.save || 0), 'Geistturm gezeichnet');
  run({ ring: spot, ringPreview: 'gibtsnicht' }); // unbekannter Typ: kein Absturz
  const t = buildTower(s, 'arrow', spot.col, spot.row).tower;
  const sel = run({ selectedTowerId: t.id });
  const up = run({ selectedTowerId: t.id, upgradePreview: towerStats({ ...t, level: 2 }, s.modifiers).range });
  assert.ok((up.setLineDash || 0) > (sel.setLineDash || 0), 'gestrichelte Reichweite der nächsten Stufe');
  assert.ok((up.arc || 0) > (sel.arc || 0));
});

// ---------- B-180: Boss-Leiste im HUD ----------

test('B-180 Boss-Leiste: eine Ansicht je Boss (Nekromantin zuerst), Phase und Schild, mehr als zwei zählen zusammen', async () => {
  const { bossBarViews } = await import('../src/hud.js');
  const { ENEMY_TYPES: T } = await import('../src/config.js');
  const st = (enemies, time = 10) => ({ time, enemies });
  assert.deepEqual(bossBarViews(st([{ type: 'grunt', hp: 5, maxHp: 10 }])), [], 'kein Boss: keine Leiste');
  assert.deepEqual(bossBarViews(null), []);
  const ogre = { type: 'boss', hp: 550, maxHp: 1100 };
  const necro = { type: 'necro', hp: 400, maxHp: 1000, phase: 2, shieldUntil: 11 };
  const v = bossBarViews(st([ogre, { type: 'grunt', hp: 1, maxHp: 1 }, necro]));
  assert.equal(v.length, 2);
  assert.deepEqual(v[0], { name: T.necro.name, frac: 0.4, phase: 2, shielded: true }, 'Nekromantin zuerst, Phase II, Schild');
  assert.deepEqual(v[1], { name: T.boss.name, frac: 0.5, phase: 0, shielded: false }, 'Oger-König ohne Phase');
  assert.equal(bossBarViews(st([{ ...necro, phase: undefined }], 12))[0].phase, 1, 'Phase I');
  assert.equal(bossBarViews(st([necro], 12))[0].shielded, false, 'Schild abgelaufen');
  // drei Bosse: zweite Leiste ist die Summe der übrigen
  const three = bossBarViews(st([necro, ogre, { type: 'boss', hp: 1100, maxHp: 1100 }]));
  assert.equal(three.length, 2);
  assert.equal(three[1].name, `${T.boss.name} ×2`);
  assert.ok(Math.abs(three[1].frac - 1650 / 2200) < 1e-9);
  assert.equal(bossBarViews(st([necro, ogre, ogre]), 1)[0].name, 'Bosse ×3', 'gemischte Summe');
  // tote Bosse und kaputte Werte
  assert.deepEqual(bossBarViews(st([{ type: 'boss', hp: 0, maxHp: 1100 }])), []);
  assert.equal(bossBarViews(st([{ type: 'boss', hp: 5, maxHp: NaN }]))[0].frac, 0);
  assert.equal(bossBarViews(st([{ type: 'boss', hp: 5000, maxHp: 1100 }]))[0].frac, 1);
});

test('B-180 Boss-Leiste: Lage mittig zwischen HUD und Knöpfen, schmale Lücke macht sie schmaler', async () => {
  const { bossBarPlacement } = await import('../src/hud.js');
  const { BOSS_BAR } = await import('../src/config.js');
  // 1280x800 (gemessen): HUD endet bei 548, Knöpfe ab 853 -> Breite 272, links 564,5
  const p = bossBarPlacement(548, 853);
  assert.equal(p.width, BOSS_BAR.width);
  assert.ok(Math.abs(p.left - 564.5) < 1e-9);
  assert.ok(p.left > 548 && p.left + p.width < 853, 'schneidet weder HUD noch Knöpfe');
  const q = bossBarPlacement(600, 870); // Lücke 270 < 280
  assert.equal(q.width, 270 - BOSS_BAR.gapPad);
  assert.ok(q.left > 600 && q.left + q.width < 870);
  assert.equal(bossBarPlacement(500, 400).width, 0, 'keine Lücke');
  assert.equal(bossBarPlacement(NaN, 10), null);
});

test('B-180 Boss-Leiste sichtbar: kein kleiner Lebensbalken über Bossen, andere Gegner behalten ihn', async () => {
  const { drawEnemy } = await import('../src/render-enemies.js');
  const { FIGURE_STYLE: S } = await import('../src/config.js');
  const bar = (type, bossBar) => {
    const fills = [];
    const m = mockCtx();
    const ctx = new Proxy(m.ctx, { get: (t, k) => (k === 'fill' ? () => fills.push(m.props.fillStyle) : t[k]), set: (t, k, v) => { t[k] = v; return true; } });
    drawEnemy(ctx, { id: 1, type, x: 100, y: 100, dist: 0, hp: 1, maxHp: 10, slowUntil: 0, speed: 1, radius: 18 }, 1, null, false, bossBar);
    assert.equal(m.depth, 0);
    return fills.includes(S.hp.low); // wenig HP: rote Füllung (Kontur-Farbe hp.back nutzt auch die Figur)
  };
  for (const type of ['boss', 'necro']) {
    assert.equal(bar(type, false), true, `${type}: ohne Leiste kleiner Balken`);
    assert.equal(bar(type, true), false, `${type}: mit Leiste kein kleiner Balken`);
  }
  assert.equal(bar('grunt', true), true, 'Goblin behält den Balken');
});

test('B-180 render: reicht ui.bossBarShown an die Gegner weiter und zeichnet die Aura der Nekromantin', async () => {
  const { render } = await import('../src/render.js');
  const { FIGURE_STYLE: S, ENEMY_STYLE } = await import('../src/config.js');
  const { spawnEnemy } = await import('../src/game.js');
  const s = createGame();
  const n = spawnEnemy(s, 'necro');
  n.hp = n.maxHp / 10; // rote Füllung (hp.low)
  const run = (ui) => {
    const fills = [];
    const m = mockCtx();
    const ctx = new Proxy(m.ctx, { get: (t, k) => (k === 'fill' ? () => fills.push(m.props.fillStyle) : t[k]), set: (t, k, v) => { t[k] = v; return true; } });
    render(ctx, s, ui);
    return fills;
  };
  const glowRgba = 'rgba(125,255,154,';
  assert.ok(run({}).some((f) => typeof f === 'string' && f.startsWith(glowRgba)), 'Aura (Lichtfleck)');
  assert.ok(run({}).includes(S.hp.low), 'ohne Leiste: kleiner Balken');
  assert.ok(!run({ bossBarShown: true }).includes(S.hp.low), 'mit Leiste: kein kleiner Balken');
  assert.ok(ENEMY_STYLE.necro.glow === '#7dff9a');
});

// ---------- B-173/B-174: Stufe 3 als eigenes Gebäude ----------
test('Stufe 3: eigene Figur je Turm (Box 80 x 140, s3-Verläufe, Teil mit Ruhe-Animation), Stufe 1/2 unverändert', async () => {
  const { towerFigure } = await import('../src/figures.js');
  const { FIGURE_STYLE } = await import('../src/config.js');
  const { GRADIENTS } = await import('../src/svg-figure.js');
  // B-257: Königsjäger mit flachen Marmor-Tönen (Bauvorlage), ohne Verläufe
  const GRAD = { arrow: [], cannon: ['s3-basalt', 's3-lava'], frost: ['s3-ice'], sniper: ['s3-brick', 's3-darkwood', 's3-brass'], lightning: ['s3-copper'] };
  for (const type of Object.keys(TOWER_TYPES)) {
    const f2 = towerFigure(type, 2, FIGURE_STYLE.trim), f3 = towerFigure(type, 3, FIGURE_STYLE.trim);
    assert.deepEqual([f3.w, f3.h], [80, 140], type);
    assert.notEqual(f2.h, f3.h);
    const grads = new Set(f3.layers.flatMap((l) => l.els.map((e) => e.grad)).filter(Boolean));
    for (const g of GRAD[type]) { assert.ok(grads.has(g), `${type}: ${g}`); assert.ok(GRADIENTS[g], g); }
    assert.ok(f3.layers.some((l) => l.name === FIGURE_STYLE.idle[type].part), `${type}: Teil ${FIGURE_STYLE.idle[type].part}`);
    assert.ok(f2.layers.every((l) => l.name === 'main' || l.name === 'turn'), `${type}: Stufe 2 ohne Ruhe-Teil`);
    assert.equal(!!f3.turn.length, type === 'cannon' || type === 'sniper', `${type}: drehender Teil`);
  }
});

test('Stufe 3: Ruhe-Animation bewegt sich mit der Zeit, bei reduced motion steht sie; Zeichnen ausgewogen', async () => {
  const { drawTower } = await import('../src/render.js');
  const run = (type, time, reduced) => {
    const m = mockCtx();
    const log = [];
    const ctx = new Proxy(m.ctx, {
      get: (t, k) => (typeof t[k] === 'function' ? (...a) => { log.push(k + ':' + a.map((v) => (typeof v === 'number' ? v.toFixed(3) : v)).join(',')); return t[k](...a); } : t[k]),
      set: (t, k, v) => { t[k] = v; return true; },
    });
    drawTower(ctx, { type, x: 100, y: 100, level: 3, cooldown: 0, angle: 0.7 }, false, time, reduced);
    assert.equal(m.depth, 0, `${type}: save/restore ausgewogen`);
    return log.join('|');
  };
  for (const type of Object.keys(TOWER_TYPES)) {
    assert.equal(run(type, 0.35, true), run(type, 1.15, true), `${type}: reduziert ohne Ruhe-Versatz`);
    assert.notEqual(run(type, 0.35, false), run(type, 1.15, false), `${type}: Ruhe-Animation`);
    for (const time of [NaN, undefined, -3, 1e9]) run(type, time, false);
  }
});

test('Stufe 3: beim Aufstieg zeigt der Turm bis swapAt noch Stufe 2, danach das neue Gebäude', async () => {
  const { render } = await import('../src/render.js');
  const { MASTER_FX } = await import('../src/config.js');
  const { displayLevel } = await import('../src/render-master.js');
  const s = createGame();
  const t = { id: 77, type: 'cannon', x: 100, y: 100, col: 2, row: 2, level: 3, cooldown: 0, angle: 0.3 };
  s.towers.push(t);
  const fx = { kind: 'ascend', towerId: t.id, x: t.x, y: t.y, ttl: MASTER_FX.ascend.life - 0.1, max: MASTER_FX.ascend.life };
  s.effects.push(fx);
  assert.equal(displayLevel(s, t), 2);
  const m = mockCtx();
  render(m.ctx, s, {});
  assert.equal(m.depth, 0);
  fx.ttl = MASTER_FX.ascend.life - MASTER_FX.ascend.swapAt - 0.01;
  assert.equal(displayLevel(s, t), 3);
  s.effects.length = 0;
  assert.equal(displayLevel(s, t), 3);
});

// ---------- B-184: Albtraum-Stimmung und Abzeichen ----------
// Mock, der Füllungen mit Mischmodus und Clip-Rechtecke mitschreibt
function nightRecorder() {
  const props = {};
  const fills = [];
  const rects = [];
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      return (...a) => {
        if (k === 'createLinearGradient' || k === 'createRadialGradient') return { addColorStop() {} };
        if (k === 'fillRect') fills.push({ op: props.globalCompositeOperation ?? 'source-over', style: String(props.fillStyle) });
        if (k === 'rect') rects.push(a);
      };
    },
    set(_, k, v) { props[k] = v; return true; },
  });
  return { ctx, fills, rects };
}

// B-194 (Entscheidung des Menschen): ersetzt den Test der Nacht-Tönung; im Albtraum keine Tönung und keine Vignette mehr
test('B-194 Render: im Albtraum und mit ui.night keine Tönung (multiply) und keine Vignette, Spielfeld bleibt 20 x 14', async () => {
  const { render, nightOn } = await import('../src/render.js?nacht');
  const { WIDTH, HEIGHT } = await import('../src/config.js');
  const isTint = (f) => f.op === 'multiply' || f.style.startsWith('rgba(20,12,40,') || f.style.startsWith('rgba(8,4,16,');
  const grads = (state, ui) => {
    const m = mockCtx();
    render(m.ctx, state, ui);
    return (m.counts.createRadialGradient ?? 0) + (m.counts.createLinearGradient ?? 0);
  };
  const normal = createGame({ mapId: 'meadow' });
  const a = nightRecorder();
  render(a.ctx, normal, {});
  assert.equal(nightOn(normal, {}), false);
  assert.equal(a.fills.some(isTint), false, 'Normalmodus ohne Nacht-Look: keine Tönung');
  const nm = createGame({ mapId: 'meadow', mode: 'nightmare' });
  const b = nightRecorder();
  render(b.ctx, nm, {});
  assert.equal(nightOn(nm, {}), true);
  assert.equal(b.fills.some(isTint), false, 'Albtraum: keine Tönung, keine Vignette');
  const c = nightRecorder();
  render(c.ctx, normal, { night: true }); // Nacht-Look (B-185) im Normalmodus
  assert.equal(c.fills.some(isTint), false);
  // Vignette und rotes Licht waren Verläufe: im Albtraum nicht mehr als im Normalmodus
  assert.equal(grads(nm, {}), grads(normal, {}), 'keine zusätzlichen Verläufe im Albtraum');
  assert.deepEqual([COLS, ROWS, WIDTH / TILE, HEIGHT / TILE], [20, 14, 20, 14]);
});

test('B-194 Bewegung: Teilchen je Karte höchstens 60 (Handy 28), reduced motion steht still, je Frame keine Verläufe', async () => {
  const { motionParticles, drawNightmareMotion } = await import('../src/render-nightmare.js');
  const { NM_MOTION } = await import('../src/config.js');
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  const eyes = Array.from({ length: 40 }, (_, i) => ({ x: -20, y: i * 10 }));
  for (const id of Object.keys(MAPS)) {
    assert.ok(NM_MAPS[id], `${id}: eigene Albtraum-Datei`);
    const d = motionParticles(id, false, eyes), h = motionParticles(id, true, eyes);
    assert.ok(d.length > 0 && d.length <= NM_MOTION.maxDesktop, `${id}: ${d.length} Teilchen`);
    assert.ok(h.length <= NM_MOTION.maxCompact && h.length <= d.length, `${id}: Handy ${h.length}`);
    assert.deepEqual(motionParticles(id, false, eyes), d, `${id}: deterministisch`);
    const s = createGame({ mapId: id, mode: 'nightmare' });
    const rec = (t) => {
      const calls = [];
      const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return { addColorStop() {} }; }, set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; } });
      drawNightmareMotion(ctx, s, t, true, false, eyes);
      return calls;
    };
    assert.deepEqual(rec(0), rec(3), `${id}: reduced motion zeichnet t = 0 und t = 3 gleich`);
    const m = mockCtx();
    drawNightmareMotion(m.ctx, s, 1.7, false, false, eyes);
    assert.equal(m.counts.createRadialGradient, undefined, `${id}: kein Verlauf je Frame`);
    assert.equal(m.counts.createLinearGradient, undefined);
  }
  // Obergrenze greift auch bei zu vielen Einträgen
  NM_MAPS.meadow.motion.push({ kind: 'fall', count: [99, 99], color: '#fff' });
  try {
    assert.equal(motionParticles('meadow', false, eyes).length, NM_MOTION.maxDesktop);
    assert.equal(motionParticles('meadow', true, eyes).length, NM_MOTION.maxCompact);
  } finally { NM_MAPS.meadow.motion.pop(); }
});

test('B-194 Nachtrag: Glitzern, Puls, Rauch und Wippen bewegen sich, reduced motion steht still, Obergrenze gilt', async () => {
  const { motionParticles, drawNightmareMotion } = await import('../src/render-nightmare.js');
  const { NM_MOTION } = await import('../src/config.js');
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  NM_MAPS.__t = { motion: [
    { kind: 'twinkle', count: [2, 1], color: '#fff', at: [[10, 10], [20, 20]] },
    { kind: 'pulse', count: [1, 1], color: '#c58aff', at: [[[30, 30], [40, 40]]] },
    { kind: 'smoke', count: [1, 1], color: '#888', at: [[50, 50]] },
    { kind: 'bob', count: [1, 0], color: '#fff', shape: 'flame', core: '#eef', at: [[60, 60]] },
    { kind: 'bob', count: [1, 0], color: '#fff', shape: 'floe', at: [[70, 70]] },
    { kind: 'smoke', count: [3, 3], color: '#888', on: 'vent' },
    { kind: 'pulse', count: [5, 5], color: '#888' }, // ohne Punkte: nichts
    { kind: 'blink', count: [1, 1], color: '#d8ff5a', at: [[80, 80]], rx: 5, ry: 2.5, gap: 7 },
  ] };
  try {
    const d = motionParticles('__t');
    assert.deepEqual(d.map((p) => p.kind), ['twinkle', 'twinkle', 'pulse', 'smoke', 'bob', 'bob', 'blink']);
    assert.equal(d[2].pts.length, 2, 'Puls-Gruppe zählt als ein Teilchen');
    assert.equal(motionParticles('__t', true).length, 4);
    assert.equal(motionParticles('__t', false, [], { vent: [[1, 1], [2, 2]] }).filter((p) => p.kind === 'smoke').length, 3, 'Marken: höchstens so viele wie da');
    const state = { mapId: '__t' };
    const rec = (t, reduced) => {
      const calls = [];
      const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return { addColorStop() {} }; }, set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; } });
      drawNightmareMotion(ctx, state, t, reduced);
      return calls;
    };
    assert.deepEqual(rec(0, true), rec(2.3, true), 'reduced motion steht');
    assert.notDeepEqual(rec(0, false), rec(0.7, false), 'bewegt sich');
    const kinds = new Set(rec(0.5, false).map(([k]) => k));
    for (const k of ['lineTo', 'quadraticCurveTo', 'ellipse', 'stroke']) assert.ok(kinds.has(k), `zeichnet ${k}`);
    assert.ok(!kinds.has('createRadialGradient') && !kinds.has('createLinearGradient'), 'keine Verläufe je Frame');
    assert.ok(d.filter((p) => p.kind === 'bob').every((p) => p.amp === NM_MOTION.bob.amp), 'Wippen ±amp aus NM_MOTION');
    for (const k of ['twinkle', 'pulse', 'smoke', 'bob']) assert.ok(NM_MOTION[k], `NM_MOTION.${k}`);
  } finally { delete NM_MAPS.__t; }
});

test('B-184 Glut am Weg: 10 Punkte, deterministisch, neben der Wegmitte (höchstens 0,6 Kacheln)', async () => {
  const { emberPoints, drawEmbers } = await import('../src/render-light.js');
  const { NIGHT_STYLE: N } = await import('../src/config.js');
  const s = createGame({ mapId: 'meadow', mode: 'nightmare' });
  const pts = emberPoints(s.path);
  assert.equal(pts.length, N.glowCount);
  assert.deepEqual(pts, emberPoints(s.path), 'gleicher Weg, gleiche Punkte');
  const dist = (p) => Math.min(...s.path.segments.map(({ a, b }) => {
    const len2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
    const t = Math.max(0, Math.min(1, ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / len2));
    return Math.hypot(p.x - a.x - t * (b.x - a.x), p.y - a.y - t * (b.y - a.y));
  }));
  for (const p of pts) assert.ok(dist(p) > 0 && dist(p) <= N.glowSide * TILE + 1e-6, 'neben, aber nicht weiter als 0,6 Kacheln vom Weg');
  assert.deepEqual(emberPoints({ segments: [], length: 0 }), []);
  // je Punkt zwei Kreise (Hof, Kern), ohne Gradient
  const m = mockCtx();
  drawEmbers(m.ctx, pts, 1.3, N, true);
  assert.equal(m.counts.arc, 2 * N.glowCount);
  assert.equal(m.counts.createRadialGradient, undefined);
});

test('B-184 badgeSvg: gültiges SVG je Stufe, Band nur bei erreichten Stufen, Gold-Verlauf, klein ohne Mund', async () => {
  const { badgeSvg, OGRE_MOUTH } = await import('../src/badge-art.js');
  for (let t = 0; t <= 3; t++) {
    const svg = badgeSvg(44, t);
    assert.match(svg, /^<svg [^>]*viewBox="0 0 100 100"[^>]*>.*<\/svg>$/s);
    assert.equal((svg.match(/<svg/g) || []).length, 1);
    assert.equal(svg.includes('#c4452f'), t > 0, `Band (flag-red) bei Stufe ${t}`);
    assert.equal(svg.includes(OGRE_MOUTH), false, 'S 44 ohne Mund');
  }
  assert.ok(badgeSvg(44, 3).includes('#ffe27a'), 'Gold-Verlauf gold-light');
  assert.ok(badgeSvg(200, 3).includes(OGRE_MOUTH), 'groß mit Mund');
  assert.match(badgeSvg(200, 3), /badge-glow/);
  assert.doesNotMatch(badgeSvg(200, 2), /badge-glow/);
  assert.match(badgeSvg(40, 1, 'Bronze: Welle 20 im Albtraum'), /role="img" aria-label="Bronze: Welle 20 im Albtraum"/);
  assert.match(badgeSvg(120, 0), /stroke-dasharray/, 'offen: gestrichelt');
});


// ---------- B-185: goldene Türme ----------

// Zeichnet eine Turmfigur direkt (ohne Sprites) und sammelt alle gesetzten Farben und Verlaufsfarben
async function recordColors(type, level, opts) {
  const { drawTowerFigure } = await import('../src/render-towers.js');
  const colors = [];
  const calls = [];
  const props = {};
  let depth = 0;
  const grad = { addColorStop: (_, c) => colors.push(String(c).toLowerCase()) };
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      return (...a) => {
        calls.push(`${String(k)}:${a.map((v) => (typeof v === 'number' ? v.toFixed(2) : typeof v)).join(',')}`);
        if (k === 'save') depth++;
        if (k === 'restore') depth--;
        if (k === 'createLinearGradient' || k === 'createRadialGradient') return grad;
      };
    },
    set(_, k, v) { props[k] = v; if ((k === 'fillStyle' || k === 'strokeStyle') && typeof v === 'string') colors.push(v.toLowerCase()); return true; },
  });
  drawTowerFigure(ctx, { type, level, x: 100, y: 100, angle: 0.3 }, 0, 1, false, level, opts);
  return { colors: new Set(colors), calls: calls.join('\n'), depth };
}

test('B-185 goldene Türme: Gold-Farben statt Holz/Stein, Silhouette gleich, ohne Option unverändert', async () => {
  const { GOLD_TOWER_STYLE: G } = await import('../src/config.js');
  for (const type of Object.keys(TOWER_TYPES)) {
    for (let level = 1; level <= 3; level++) {
      const plain = await recordColors(type, level);
      const off = await recordColors(type, level, { gold: false });
      const gold = await recordColors(type, level, { gold: true });
      assert.equal(off.calls, plain.calls, `${type} L${level}: gold:false zeichnet wie ohne Option`);
      assert.deepEqual([...off.colors], [...plain.colors]);
      assert.equal(gold.depth, 0, 'save/restore ausgewogen');
      assert.ok([...gold.colors].some((c) => !plain.colors.has(c)), `${type} L${level}: golden zeichnet andere Farben`);
      assert.ok(gold.colors.has(G.sparkle.color), `${type} L${level}: Funkel in bolt`);
      // Silhouette: alle Pfade der normalen Figur kommen golden in gleicher Reihenfolge vor (plus Glanz und Funkel)
      const shape = (s) => s.split('\n').filter((c) => /^(moveTo|lineTo|arc|ellipse|arcTo|rect)/.test(c));
      const g = shape(gold.calls);
      let j = 0;
      for (const c of g) if (j < shape(plain.calls).length && c === shape(plain.calls)[j]) j++;
      assert.equal(j, shape(plain.calls).length, `${type} L${level}: gleiche Formen in gleicher Reihenfolge`);
    }
  }
  const p1 = await recordColors('arrow', 1);
  const g1 = await recordColors('arrow', 1, { gold: true });
  assert.ok(p1.colors.has('#c88a4c') && !g1.colors.has('#c88a4c'), 'Holz s1-wood ersetzt');
  assert.ok(g1.colors.has('#ffe27a') && g1.colors.has('#b9851d') && g1.colors.has('#e08a1c'), 'gold-light, gold-dark, gold-btn-b');
  assert.ok(!g1.colors.has('#a9703d') && !g1.colors.has('#6b5a48'), 'Zinnen und Fugen getauscht');
});

test('B-185 goldene Türme: Palette rein, Farben mit Deckkraft getauscht', async () => {
  const { goldPalette, goldColor, goldElements } = await import('../src/render-towers.js');
  const { parseFigure } = await import('../src/svg-figure.js');
  const pal = goldPalette();
  assert.equal(pal.grads['s1-stone'], 's1-stone-gold');
  assert.equal(goldColor('#a9703d', pal), '#e08a1c');
  assert.equal(goldColor('rgba(107,90,72,0.5)', pal), 'rgba(185,133,29,0.5)');
  assert.equal(goldColor('#2b1a10', pal), '#2b1a10', 'Kontur ink bleibt');
  const els = parseFigure('<rect x="10" y="38" width="48" height="12" rx="3" fill="url(#s1-wood)" stroke="#2b1a10" stroke-width="3"/>').all;
  const before = JSON.stringify(els);
  const out = goldElements(els, pal);
  assert.equal(JSON.stringify(els), before, 'Eingabe unverändert');
  assert.equal(out[0].grad, 's1-wood-gold');
  assert.equal(out.length, 2, 'Glanzkante oben auf dem Holz');
  assert.equal(out[1].width, 5);
});

test('B-185 goldene Türme: eigener Sprite-Satz, normaler Satz bleibt', async () => {
  const { setSpriteFactory, spriteStats } = await import('../src/sprites.js');
  const { drawTowerFigure } = await import('../src/render-towers.js');
  setSpriteFactory((w, h) => { const m = mockCtx(); return { width: w, height: h, getContext: () => m.ctx }; });
  try {
    const frame = (opts) => {
      const m = mockCtx();
      for (const type of Object.keys(TOWER_TYPES)) for (let level = 1; level <= 3; level++) drawTowerFigure(m.ctx, { type, level, x: 100, y: 100, angle: 0.5 }, 0, 1, false, level, opts);
      assert.equal(m.depth, 0);
    };
    const b0 = spriteStats.builds;
    frame();
    const normal = spriteStats.builds - b0;
    assert.ok(normal > 0);
    frame({ gold: true });
    assert.equal(spriteStats.builds - b0, 2 * normal, 'golden: eigener Satz je Typ und Stufe');
    frame();
    frame({ gold: true });
    assert.equal(spriteStats.builds - b0, 2 * normal, 'danach nichts neu gebaut');
  } finally { setSpriteFactory(); }
});

test('B-185 render(): goldene Türme nur mit ui.goldTowers (Spielfeld und Ring-Vorschau), Spielwerte unverändert', async () => {
  const { render } = await import('../src/render.js?goldui');
  const goldDark = '#b9851d'; // gold-dark: Steinfugen der goldenen Türme
  const record = (ui, s) => {
    const seen = [];
    const grad = { addColorStop: (_, c) => seen.push(String(c).toLowerCase()) };
    const props = {};
    const ctx = new Proxy({}, {
      get(_, k) {
        if (k in props) return props[k];
        if (k === 'canvas') return { width: 900, height: 660 };
        if (k === 'getTransform') return () => ({ a: 1, d: 1 });
        if (k === 'measureText') return () => ({ width: 10 });
        if (k === 'createLinearGradient' || k === 'createRadialGradient' || k === 'createPattern') return () => grad;
        return () => {};
      },
      set(_, k, v) { props[k] = v; if (typeof v === 'string') seen.push(v.toLowerCase()); return true; },
    });
    render(ctx, s, ui);
    return seen.filter((c) => c === goldDark).length;
  };
  const s = createGame({ mapId: 'meadow' });
  assert.ok(buildTower(s, 'arrow', 8, 5).ok);
  const snap = JSON.stringify(s.towers);
  const off = record({}, s);
  const on = record({ goldTowers: true }, s);
  assert.ok(on > off, 'mit Option werden Gold-Farben gezeichnet');
  assert.equal(record({ goldTowers: false }, s), off, 'ausgeschaltet wie ohne Option');
  // Ring-Vorschau (Geisterturm) folgt der Option
  const ring = { ring: { col: 3, row: 3 }, ringPreview: 'cannon' };
  assert.ok(record({ ...ring, goldTowers: true }, s) > record(ring, s), 'Ring-Vorschau golden');
  assert.equal(JSON.stringify(s.towers), snap, 'Rendering ändert keine Spielwerte');
});

// ---------- B-190: Gegner im Albtraum-Look ----------
test('B-190: Albtraum-Figur je Typ und Stil umschließt die normale Figur, Cache je Stil', async () => {
  const { enemyFigure, ENEMY_KINDS } = await import('../src/figures.js');
  for (const t of ENEMY_KINDS) {
    const normal = enemyFigure(t, false);
    for (const s of ['A', 'B', 'C']) {
      const f = enemyFigure(t, false, undefined, s);
      assert.ok(f && f.els.length > normal.els.length, `${t}/${s}: Figur`);
      assert.ok(f.box[0] <= normal.box[0] && f.box[1] <= normal.box[1] && f.box[2] >= normal.box[2] && f.box[3] >= normal.box[3], `${t}/${s}: Box`);
      assert.equal(f.w, normal.w); assert.equal(f.h, normal.h);
      assert.equal(enemyFigure(t, false, undefined, s), f, `${t}/${s}: Cache`);
      assert.ok(enemyFigure(t, true, undefined, s), `${t}/${s}: eingefroren`);
    }
    assert.notEqual(enemyFigure(t, false, undefined, 'A'), enemyFigure(t, false, undefined, null));
    assert.equal(enemyFigure(t, false, undefined, null), normal, 'ohne Stil: heutige Figur');
  }
});

test('B-190: nmColor nach Formel, NM_KEEP bleibt, Augen in Stilfarbe', async () => {
  const { enemyFigure, ENEMY_KINDS, nmColor, NM_KEEP } = await import('../src/figures.js');
  const { NM_ENEMY_STYLE } = await import('../src/config.js');
  const { withAlpha } = await import('../src/svg-figure.js');
  // #6cc03a = (108,192,58), L = 0.3*108 + 0.59*192 + 0.11*58 = 151.06; desat 0.28, dann 0.36 Richtung #2a3448
  const L = 0.3 * 108 + 0.59 * 192 + 0.11 * 58;
  const exp = [[108, 42], [192, 52], [58, 72]].map(([c, s]) => Math.round(c + (L - c) * 0.28 + (s - (c + (L - c) * 0.28)) * 0.36).toString(16).padStart(2, '0'));
  assert.equal(nmColor('#6cc03a', '#2a3448'), '#' + exp.join(''));
  const fills = (f) => new Set(f.els.flatMap((e) => [e.fill, e.stroke]).filter(Boolean));
  const grunt = fills(enemyFigure('grunt', false, undefined, 'A'));
  assert.ok(!grunt.has('#6cc03a'), 'Körper umgefärbt');
  assert.ok(grunt.has('#2b1a10'), 'Kontur bleibt');
  assert.ok(fills(enemyFigure('boss', false, undefined, 'B')).has('#f2c14e') && NM_KEEP.has('#f2c14e'), 'Krone bleibt Gold');
  for (const s of ['A', 'B', 'C']) {
    const eye = NM_ENEMY_STYLE[s].eye;
    for (const t of ENEMY_KINDS) {
      const f = enemyFigure(t, false, undefined, s);
      assert.ok(f.els.some((e) => e.fill === withAlpha(eye, 0.5)), `${t}/${s}: Fußaura in Augenfarbe`);
      if (t === 'wisp') assert.ok(fills(f).has(withAlpha(eye, 0.22)), `${s}: Irrlicht-Schein in Augenfarbe`);
      else if (t === 'wail') assert.ok(fills(f).has(withAlpha(eye, 0.2)), `${s}: Klagegeist-Schein in Augenfarbe (B-214, Augen schon leer)`);
      else if (t !== 'necro') assert.ok(fills(f).has(eye), `${t}/${s}: Augenfarbe`);
      if (t !== 'wisp' && t !== 'wail' && t !== 'necro') assert.ok(enemyFigure(t, false, undefined, s).els.some((e) => e.fill === eye && e.d), `${t}/${s}: Augenschlitz`);
    }
  }
  assert.ok(!enemyFigure('necro', false, undefined, 'A').els.some((e) => e.fill === NM_ENEMY_STYLE.A.eye && e.d), 'Nekromantin ohne Augen-Overlay');
});

test('B-190: Stil je Karte, Lebensbalken bleibt an der Figur', async () => {
  const { nmEnemyStyle } = await import('../src/render-enemies.js');
  assert.equal(nmEnemyStyle('meadow', false), null);
  assert.deepEqual(['meadow', 'ice', 'fork', 'twin', 'volcano'].map((m) => nmEnemyStyle(m, true)), ['A', 'C', 'B', 'C', 'B']);
  assert.equal(nmEnemyStyle('unbekannt', true), 'A');
  const { enemyFigure } = await import('../src/figures.js');
  const n = enemyFigure('tank', false), f = enemyFigure('tank', false, undefined, 'A');
  assert.ok(f.box[1] < n.box[1] && Math.abs(f.body[1] - n.box[1]) <= 3, 'Box mit Randlicht, body ohne');
});

test('B-190: drawEliteRing mit nmEye zeichnet zusätzlich den Innenring', async () => {
  const { drawEliteRing } = await import('../src/render-elite.js');
  const e = { x: 100, y: 100 };
  const a = mockCtx();
  drawEliteRing(a.ctx, e, 120, 40, 1, false);
  assert.equal(a.counts.ellipse, 1);
  const b = mockCtx();
  drawEliteRing(b.ctx, e, 120, 40, 1, false, '#d8ff5a');
  assert.equal(b.counts.ellipse, 2);
  assert.equal(b.props.strokeStyle, '#d8ff5a');
  assert.equal(b.depth, 0);
});

test('B-190: Render im Albtraum zeichnet alle Typen ohne Fehler', async () => {
  const { render } = await import('../src/render.js');
  const { ENEMY_KINDS } = await import('../src/figures.js');
  for (const mapId of ['meadow', 'fork', 'ice']) {
    const s = createGame({ mode: 'nightmare', mapId });
    ENEMY_KINDS.forEach((type, i) => s.enemies.push({ id: i + 1, type, x: 60 + i * 30, y: 100, dist: 10, radius: 10, hp: 5, maxHp: 10, slowUntil: i % 2 ? 99 : 0, elite: i === 0 ? 'swift' : null }));
    const m = mockCtx();
    render(m.ctx, s, {});
    assert.equal(m.depth, 0);
  }
});

// ---------- B-193: HUD im Albtraum ----------

test('B-193 nmWoodDeco: SVG ohne NaN für alle 5 Holzarten, Eisenband je Trenner, Zuordnung Karte -> Holz', async () => {
  const { nmWoodDeco, nmWoodKind, NM_WOOD_OF_MAP, NM_WOOD_KINDS, NM_WOOD_OVERHANG, NM_STYLE_NAME } = await import('../src/nm-wood.js');
  const { MAP_ORDER } = await import('../src/progress.js');
  assert.deepEqual(NM_WOOD_OF_MAP, { meadow: 'moss', ice: 'ice', fork: 'rust', twin: 'iron', volcano: 'ember', graveyard: 'iron' });
  for (const id of MAP_ORDER) {
    assert.ok(NM_WOOD_KINDS.includes(nmWoodKind(id, true)), `Holz für ${id}`);
    assert.ok(NM_STYLE_NAME[id], `Stilname für ${id}`);
    assert.equal(nmWoodKind(id, false), null, 'ohne Albtraum/Nacht-Look heutiges Holz');
  }
  for (const kind of NM_WOOD_KINDS) {
    const svg = nmWoodDeco(kind, 420, 56, [150, 290]);
    assert.match(svg, /^<svg class="plq-deco" aria-hidden="true" [^>]*>.*<\/svg>$/s, kind);
    assert.doesNotMatch(svg, /NaN|undefined/, kind);
    assert.match(svg, new RegExp(`height="${56 + NM_WOOD_OVERHANG[kind]}"`), `Höhe mit Überstand (${kind})`);
    assert.doesNotMatch(nmWoodDeco(kind, 0, 0), /NaN/, `leer ohne NaN (${kind})`);
  }
  assert.equal((nmWoodDeco('iron', 420, 56, [150, 290]).match(/class="nm-strap"/g) || []).length, 2, 'ein Band je Trenner');
  assert.match(nmWoodDeco('iron', 420, 56, [150]), /x="143"/, 'Band mittig auf dem Trenner (14 breit)');
  assert.equal(nmWoodDeco('moss', 420, 56, [150]).includes('nm-strap'), false);
  assert.equal(nmWoodDeco('holz', 420, 56), '', 'unbekannte Art: keine Deko');
  assert.equal(nmWoodKind('unbekannt', true), 'moss');
});

test('B-193 nmPlaquePlacement: Plakette 180 rechts neben dem HUD (Lücke 12), sonst null', async () => {
  const { nmPlaquePlacement } = await import('../src/nm-wood.js');
  assert.equal(nmPlaquePlacement(909, 1343, 8), 921);
  assert.equal(nmPlaquePlacement(909, 1343, 288), null, 'kein Platz für Plakette plus volle Boss-Leiste');
  assert.equal(nmPlaquePlacement(755, 853, 8), null, '1280 breit: zu eng');
  assert.equal(nmPlaquePlacement(100, 300, 0), 112, 'genau passend');
  assert.equal(nmPlaquePlacement(NaN, 300), null);
});

test('B-193 badgeSvg: gesperrt mit Schloss, Funkeln nur bei Gold ab 120', async () => {
  const { badgeSvg } = await import('../src/badge-art.js');
  const locked = badgeSvg(44, 0, '', { locked: true });
  assert.match(locked, /class="badge-lock"/);
  assert.match(locked, /stroke-dasharray/, 'offener Ring bleibt');
  assert.doesNotMatch(badgeSvg(44, 0), /badge-lock/, 'Standardaufruf unverändert');
  assert.equal((badgeSvg(200, 3).match(/class="badge-spark"/g) || []).length, 4, 'Gold groß: 4 Funkeln');
  assert.doesNotMatch(badgeSvg(44, 3), /badge-spark/);
  assert.doesNotMatch(badgeSvg(200, 2), /badge-spark/, 'Silber ohne Funkeln');
  assert.doesNotMatch(badgeSvg(200, 3), /NaN/);
});

test('B-193 goldMissedText: Silber noch möglich nur ohne Lebensverlust', async () => {
  const { goldMissedText } = await import('../src/hud.js');
  assert.equal(goldMissedText({ track: { livesLost: 0 } }), 'Gold verpasst – Silber ist noch möglich');
  assert.equal(goldMissedText({}), 'Gold verpasst – Silber ist noch möglich');
  assert.equal(goldMissedText({ track: { livesLost: 2 } }), 'Gold verpasst');
});

// ---------- Tester: Albtraum-Look im ganzen render() ----------
function logCtx() {
  const calls = [];
  const props = {};
  const ctx = new Proxy({}, {
    get: (_, k) => (k in props ? props[k] : (...a) => { calls.push([k, ...a.map((v) => (typeof v === 'object' ? '#' : v))]); return k.startsWith('create') ? { addColorStop() {} } : undefined; }),
    set: (_, k, v) => { props[k] = v; calls.push(['=' + String(k), v]); return true; },
  });
  return { ctx, calls };
}
const withEnemies = (mapId, mode) => {
  const s = createGame({ mapId, mode });
  s.gold = 99999;
  buildTower(s, 'arrow', 0, 0);
  buildTower(s, 'cannon', COLS - 1, ROWS - 1);
  for (const type of ['grunt', 'runner', 'tank', 'grunt', 'runner', 'tank']) spawnEnemy(s, type, 5);
  s.enemies.forEach((e, i) => { e.dist += i * 20; });
  return s;
};

test('Tester: reduced motion im ganzen render() steht still (alle Karten, Albtraum und Nacht-Look, mit Gegnern)', async () => {
  const { render } = await import('../src/render.js?tester-still');
  for (const id of Object.keys(MAPS)) {
    for (const [mode, ui] of [['nightmare', {}], [undefined, { night: true }]]) {
      const s = withEnemies(id, mode);
      const frame = () => { const m = logCtx(); render(m.ctx, s, { ...ui, reducedMotion: true }); return m.calls; };
      frame(); // Effekte einschwingen
      const a = frame();
      await new Promise((r) => setTimeout(r, 40));
      const b = frame();
      const i = a.findIndex((c, k) => JSON.stringify(c) !== JSON.stringify(b[k]));
      assert.equal(i, -1, `${id}/${mode || 'night'}: zwei Frames mit 40 ms Abstand gleich, erster Unterschied bei ${i}: ${JSON.stringify(a[i])} vs ${JSON.stringify(b[i])} (Länge ${a.length}/${b.length})`);
    }
  }
});

test('Tester: Normalmodus ohne Nacht-Look zeichnet keine Albtraum-Lichtinsel und keine Albtraum-Gegner (alle Karten)', async () => {
  const { render } = await import('../src/render.js?tester-normal');
  const { NM_WARM_LIGHT } = await import('../src/config.js');
  const { nmEnemyStyle } = await import('../src/render-enemies.js');
  for (const id of Object.keys(MAPS)) {
    assert.equal(nmEnemyStyle(id, false), null, `${id}: Gegner normal`);
    const s = withEnemies(id);
    const m = logCtx();
    render(m.ctx, s, {});
    assert.ok(!m.calls.some(([k, v]) => k === '=fillStyle' && v === NM_WARM_LIGHT.color), `${id}: keine Lichtinsel im Normalmodus`);
    const n = logCtx();
    render(n.ctx, s, { night: true });
    assert.ok(n.calls.some(([k, v]) => k === '=fillStyle' && v === NM_WARM_LIGHT.color), `${id}: Gegenprobe Nacht-Look`);
  }
});

test('B-190 Bildrate: Albtraum-Figur getrennt in Fußaura, Randlicht und Körper (Nekromantin-Live-Teil ohne Randlicht)', async () => {
  const { enemyFigure, ENEMY_KINDS } = await import('../src/figures.js');
  const { NM_ENEMY_STYLE } = await import('../src/config.js');
  const { withAlpha } = await import('../src/svg-figure.js');
  for (const t of ENEMY_KINDS) for (const s of ['A', 'B', 'C']) {
    const f = enemyFigure(t, false, undefined, s);
    assert.ok(f.nm, `${t}/${s}: Aufteilung`);
    assert.equal(f.nm.under[0].fill, withAlpha(NM_ENEMY_STYLE[s].eye, 0.5), `${t}/${s}: Fußaura`);
    assert.equal(f.nm.rim.grad, `nm-rim-${s.toLowerCase()}`);
    assert.equal(f.nm.els.length, f.els.length - 2, `${t}/${s}: Körper ohne Aura und Randlicht`);
    assert.ok(!f.nm.els.includes(f.nm.rim) && !f.nm.els.includes(f.nm.under[0]));
    if (f.cloak) assert.ok(!f.nm.live.back.some((el) => el.grad), `${t}/${s}: Live-Teil ohne Randlicht`);
  }
  assert.equal(enemyFigure('grunt', false).nm, undefined, 'ohne Stil: keine Aufteilung');
});

test('B-190 Bildrate: Albtraum-Gegner je Frame nur aus Sprites, Randlicht ungedreht auf ganzen Geräte-px', async () => {
  const { setSpriteFactory } = await import('../src/sprites.js');
  const { drawEnemy } = await import('../src/render-enemies.js');
  setSpriteFactory((w, h) => { const m = mockCtx(); return { width: w, height: h, getContext: () => m.ctx }; });
  try {
    for (const type of ['grunt', 'tank', 'necro']) {
      const e = { id: 1, type, x: 200, y: 150, dist: 20, hp: 10, maxHp: 10, slowUntil: 0 };
      const draw = () => {
        const m = mockCtx();
        const blits = [];
        m.props.getTransform = () => ({ a: 1.5, b: 0, c: 0, d: 1.5, e: 3, f: 4 });
        m.props.drawImage = (...a) => { blits.push(a); };
        drawEnemy(m.ctx, e, 1, null, true, false, 'A');
        assert.equal(m.depth, 0);
        return { counts: m.counts, blits };
      };
      draw(); // Sprites bauen
      const { counts, blits } = draw();
      assert.ok(!counts.createRadialGradient && !counts.createLinearGradient, `${type}: kein Verlauf je Frame`);
      assert.ok(blits.some((a) => a.length === 3 && Number.isInteger(a[1]) && Number.isInteger(a[2])), `${type}: Randlicht als ganzzahliger Blit`);
      assert.ok(counts.setTransform >= 1, `${type}: Randlicht ohne Drehung`);
      if (type !== 'necro') assert.equal(blits.length, 2, `${type}: Randlicht + ein Sprite`);
    }
  } finally { setSpriteFactory(); }
});

test('B-194 Bildrate: Nebelbänder werden ohne Canvas einmal geclippt, nicht je Band', async () => {
  const { drawNightmareMotion, motionParticles } = await import('../src/render-nightmare.js');
  const s = createGame({ mapId: 'ice' });
  assert.ok(motionParticles('ice').filter((p) => p.kind === 'fog').length > 1);
  const m = mockCtx();
  drawNightmareMotion(m.ctx, s, 1);
  assert.equal(m.counts.clip, 1);
  assert.equal(m.depth, 0);
});

test('Boss-Leiste: zu schmale Lücke (Albtraum-Plakette) -> volle Breite unter der HUD-Leiste', async () => {
  const { bossBarLayout } = await import('../src/hud.js');
  const { BOSS_BAR } = await import('../src/config.js');
  const wide = bossBarLayout(40, 548, 60, 853);
  assert.equal(wide.width, BOSS_BAR.width);
  assert.equal(wide.top, BOSS_BAR.top);
  const narrow = bossBarLayout(40, 1380, 60, 1500); // Lücke 120 < minWidth
  assert.equal(narrow.width, BOSS_BAR.width);
  assert.equal(narrow.top, 60 + BOSS_BAR.gapPad);
  assert.equal(narrow.left + narrow.width, 1380, 'rechtsbündig mit HUD');
  assert.equal(bossBarLayout(40, 200, 60, 150).left, 40, 'nie links neben das HUD');
  assert.equal(bossBarLayout(NaN, NaN, 0, 0), null);
});

// B-216: Albtraum Nachtfriedhof: eigene Datei, Tor-Schein nur auf Friedhofkacheln (nicht bebaubar), rote Augen
// B-246 (Variante B): Glutrisse entfallen, eine Gruft, Laternen glimmen, Augen in hohlen Randbäumen (eyeGnarl)
test('B-216: Albtraum Nachtfriedhof: Tore und Laternen nicht auf Bauplätzen, rote Augen im Randwald', async () => {
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  const { DOORS, LANTERNS } = await import('../src/nm-maps/graveyard.js');
  const { createGame, canBuild } = await import('../src/game.js');
  const nm = NM_MAPS.graveyard;
  assert.ok(nm && nm.painted.ground[1] === '#3a3046');
  const s = createGame({ mapId: 'graveyard', mode: 'nightmare' });
  assert.equal(DOORS.length, 1);
  assert.equal(LANTERNS.length, 4);
  for (const [x, y] of [...DOORS, ...LANTERNS]) assert.equal(canBuild(s, Math.floor(x / TILE), Math.floor(y / TILE)).ok, false);
  assert.ok(nm.motion.some((m) => m.kind === 'blink' && m.color === '#ff3a3a' && m.count[0] === 3));
  assert.ok(nm.shapes.eyeGnarl.eyes.length === 1 && nm.frame.big.includes('eyeGnarl'));
  // Wege und Bauplätze wie die normale Karte
  const n = createGame({ mapId: 'graveyard' });
  assert.deepEqual([...s.blocked].sort(), [...n.blocked].sort());
});

// Albtraum Nachtfriedhof: Effekte der anderen Albtraum-Karten wiederverwendet (Irrlichter, Laub, Mondglanz, Pfützen, Grabnebel)
test('Albtraum Nachtfriedhof: wiederverwendete Bewegung, Marken auf Pfützen und Grabsteinen, Grenzen eingehalten', async () => {
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  const { MIST } = await import('../src/nm-maps/graveyard.js');
  const { canBuild } = await import('../src/game.js');
  const { buildPaintedScene } = await import('../src/render-painted.js');
  const { motionParticles } = await import('../src/render-nightmare.js');
  const { NM_MOTION } = await import('../src/config.js');
  const s = createGame({ mapId: 'graveyard', mode: 'nightmare' });
  const sc = buildPaintedScene(s, 'nightmare');
  const kinds = new Set(NM_MAPS.graveyard.motion.map((m) => m.kind));
  for (const k of ['pulse', 'blink', 'rise', 'twinkle', 'smoke', 'fog', 'fall']) assert.ok(kinds.has(k), k);
  assert.ok(sc.marks.puddle.length >= 5 && sc.marks.stone.length >= 6);
  // Pfützen liegen auf dem Hauptweg, Glanzpunkte und Grabnebel auf nicht bebaubaren Kacheln (Friedhöfe)
  const tile = ([x, y]) => [Math.floor(x / TILE), Math.floor(y / TILE)];
  for (const p of [...sc.marks.puddle, ...MIST]) assert.equal(canBuild(s, ...tile(p)).ok, false, String(p));
  for (const compact of [false, true]) {
    const parts = motionParticles('graveyard', compact, sc.eyes, sc.marks);
    assert.ok(parts.length <= (compact ? NM_MOTION.maxCompact : NM_MOTION.maxDesktop));
    for (const k of ['rise', 'twinkle', 'smoke', 'fall']) assert.ok(parts.some((p) => p.kind === k), `${k} (compact ${compact})`);
  }
});

// ---------- B-214: Lähm-Plakette am Turm ----------
test('B-214: gelähmter Turm trägt die Plakette (Spirale, Restzeit-Bogen) über der Turmspitze, sonst nicht', async () => {
  const { drawTowerStun, stunBadgeAt, STUN_SPIRAL } = await import('../src/render-wail.js');
  const { ENEMY_STYLE } = await import('../src/config.js');
  const W = ENEMY_STYLE.wail;
  // Aufrufe mitschreiben (arc mit Winkeln, Kurven der Spirale)
  const rec = () => {
    const calls = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); }, set: () => true });
    return { ctx, calls };
  };
  const t = { type: 'arrow', level: 1, x: 100, y: 100, stunned: 0.75, stunMax: 1.5 };
  const r = rec();
  drawTowerStun(r.ctx, t, 0.3);
  assert.equal(r.calls.filter((c) => c[0] === 'quadraticCurveTo').length, STUN_SPIRAL.length - 1, 'Spirale gezeichnet');
  const arcs = r.calls.filter((c) => c[0] === 'arc');
  const bogen = arcs.find((c) => c[3] === W.arcR);
  assert.ok(bogen, 'Restzeit-Bogen');
  assert.ok(Math.abs(bogen[5] - bogen[4] - Math.PI) < 1e-9, 'halbe Restzeit = halber Kreis');
  const r2 = rec();
  drawTowerStun(r2.ctx, { ...t, stunned: 1.5 }, 0.3);
  const voll = r2.calls.find((c) => c[0] === 'arc' && c[3] === W.arcR);
  assert.ok(Math.abs(voll[5] - voll[4] - 2 * Math.PI) < 1e-9, 'volle Restzeit = ganzer Kreis');
  assert.equal(r.calls.filter((c) => c[0] === 'save').length, r.calls.filter((c) => c[0] === 'restore').length);
  // Lage: über der Turmspitze, waagerecht mittig
  const at = stunBadgeAt(t);
  assert.equal(at.x, t.x);
  assert.ok(at.y < t.y - TILE * 0.3, `über dem Turm (${at.y})`);
  assert.deepEqual(r.calls.find((c) => c[0] === 'translate').slice(1), [at.x, at.y]);
  // nicht gelähmt: nichts
  const n = rec();
  drawTowerStun(n.ctx, { ...t, stunned: 0 }, 0.3);
  assert.equal(n.calls.length, 0);
  // im Spiel: render zeichnet die Plakette nur am gelähmten Turm
  const { render } = await import('../src/render.js');
  const s = createGame({ mapId: 'graveyard' });
  s.gold = 1e5;
  let built = 0;
  for (let c = 0; c < 20 && built < 2; c++) for (let row = 0; row < 14 && built < 2; row++) if (buildTower(s, 'arrow', c, row).ok) built++;
  const count = () => { const m = mockCtx(); render(m.ctx, s, {}); assert.equal(m.depth, 0); return m.counts.quadraticCurveTo || 0; };
  const base = count();
  s.towers[0].stunned = 1; s.towers[0].stunMax = 1.5;
  assert.equal(count() - base, STUN_SPIRAL.length - 1, 'eine Plakette');
});

// ---------- B-213: Grabhügel des Totengräbers ----------
import { drawGraveMound, drawGraveMounds, moundPlace } from '../src/render-digger.js';

test('B-213 Grabhügel: liegen auf Wegkacheln, nicht auf Friedhofkacheln; zu, offen und mit steckender Schaufel', () => {
  const s = createGame({ mapId: 'graveyard' });
  const yard = new Set(MAPS.graveyard.graveyards.flatMap((g) => g.tiles.map(([c, r]) => `${c},${r}`)));
  assert.equal(s.graveMounds.length, 3);
  for (const m of s.graveMounds) {
    assert.ok(s.blocked.has(`${m.c},${m.r}`) && !yard.has(`${m.c},${m.r}`), `${m.c},${m.r}`);
    const p = moundPlace(m);
    assert.ok(Math.hypot(p.x - m.x, p.y - m.y) > 0.2 * TILE, 'zur Seite versetzt');
  }
  const draw = (state) => {
    const m = mockCtx();
    const fills = [];
    const ctx = new Proxy(m.ctx, { get: (t, k) => t[k], set: (t, k, v) => { if (k === 'fillStyle') fills.push(v); t[k] = v; return true; } });
    drawGraveMound(ctx, { ...s.graveMounds[0], state }, null);
    assert.equal(m.depth, 0);
    return { fills, counts: m.counts };
  };
  const closed = draw('closed'), open = draw('open'), stuck = draw('stuck');
  assert.ok(closed.fills.includes('#5a4630') && !closed.fills.includes('#1a1412'), 'zu: Erde, keine Grube');
  assert.ok(open.fills.includes('#1a1412') && open.fills.includes('#8a7050'), 'offen nach digDone: Grube und Aushub');
  assert.ok(stuck.fills.includes('#9a9a90') && !stuck.fills.includes('#1a1412'), 'erwischt: Schaufel steckt, Hügel zu');
  // ganze Karte: Hügel zeichnen, offene Grube mit Erdklumpen beim Aufsteigen
  s.graveMounds[0].state = 'open';
  s.graveMounds[0].openedAt = 0;
  s.time = 0.2;
  const m = mockCtx();
  drawGraveMounds(m.ctx, s, false, 'A');
  assert.equal(m.depth, 0);
  assert.ok(m.counts.arc > 0, 'Erdklumpen');
  const r = mockCtx();
  drawGraveMounds(r.ctx, s, true, null);
  assert.ok(!r.counts.arc, 'reduced: keine Klumpen');
});

// ---------- B-257: Königsjäger, Gift und Fangnetz ----------
test('B-257: Königsjäger-Figur mit Banner in der Box 80 x 140; Stufe 1/2 mit Köcher und Giftfläschchen', async () => {
  const { towerFigure } = await import('../src/figures.js');
  const { boxOf } = await import('../src/svg-figure.js');
  const { FIGURE_STYLE, POISON_FX } = await import('../src/config.js');
  const f3 = towerFigure('arrow', 3, FIGURE_STYLE.trim);
  assert.ok(f3.layers.some((l) => l.name === 'banners'), 'data-part="banners"');
  const [x0, y0, x1, y1] = boxOf(f3.layers.flatMap((l) => l.els));
  assert.ok(x0 >= 0 && y0 >= 0 && x1 <= 80 && y1 <= 140, `Box ${[x0, y0, x1, y1].map((v) => v.toFixed(1))}`);
  const poison = (lv) => towerFigure('arrow', lv, FIGURE_STYLE.trim).layers.flatMap((l) => l.els).filter((e) => e.fill === POISON_FX.head).length;
  assert.ok(poison(1) >= 2, 'Köcher-Spitzen und Fläschchen giftgrün');
  assert.ok(poison(2) > poison(1), 'Stufe 2: zweites Fläschchen');
  assert.ok(poison(3) > 0, 'Fläschchen-Regal');
  assert.equal(FIGURE_STYLE.idle.arrow.top, 39);
});

const callsOf = (r, name, color, slot = 2) => r.calls.filter((c) => c.startsWith(name + ':') && c.split('|')[slot] === color);
// Bodenringe: Ellipsen mit rx 15-25 Spiel-px (die Mock-Farbe bleibt nach restore stehen, daher über die Größe filtern)
const ringsOf = (r, color) => callsOf(r, 'ellipse', color).filter((c) => { const rx = parseFloat(c.split(':')[1].split(',')[2]); return rx > 15 && rx < 25; });

test('B-257: Giftdosen 1-3 als Tropfen und Ringdrittel, 0 nichts, kaputte Werte auf 0-3 begrenzt', async () => {
  const { recordEnemy } = await import('./helpers.js');
  const { POISON_FX } = await import('../src/config.js');
  for (const [stacks, n] of [[0, 0], [1, 1], [2, 2], [3, 3], [7, 3], [NaN, 0], [-1, 0]]) {
    const r = await recordEnemy({ type: 'grunt', hp: 5, poisonStacks: stacks, poisonUntil: 5 }, 1, undefined, true);
    assert.equal(r.depth, 0);
    assert.equal(callsOf(r, 'fill', POISON_FX.head, 1).length, n, `Tropfen bei ${stacks}`);
    assert.equal(ringsOf(r, POISON_FX.head).length, n, `Ringdrittel bei ${stacks}`);
    assert.equal(ringsOf(r, POISON_FX.ink).length, n ? 3 : 0, 'Unterlage: alle drei Drittel');
    if (n) {
      const rx = parseFloat(ringsOf(r, POISON_FX.head)[0].split(':')[1].split(',')[2]);
      assert.ok(rx >= 17 && rx <= 21, `Ring rx ${rx}`);
    }
  }
  assert.ok(POISON_FX.drop[0] >= 6 && POISON_FX.drop[0] <= 8 && POISON_FX.drop[1] >= 9 && POISON_FX.drop[1] <= 11);
  // abgelaufen: nichts; mit Bewegung zusätzlich Blasen
  const gone = await recordEnemy({ type: 'grunt', hp: 5, poisonStacks: 2, poisonUntil: 0.5 }, 1, undefined, true);
  assert.equal(callsOf(gone, 'fill', POISON_FX.head, 1).length, 0);
  const { beginPoisonFx } = await import('../src/render-poison.js');
  beginPoisonFx();
  const moving = await recordEnemy({ type: 'grunt', hp: 5, poisonStacks: 2, poisonUntil: 5 }, 1, undefined, false);
  assert.equal(callsOf(moving, 'fill', POISON_FX.head, 1).length, 4, '2 Tropfen + 2 Blasen');
});

test('B-257: Fangnetz: Gefangene am Boden, Ring = Restzeit, Glutling in lava-core, Boss ohne Netz, kaputte Zeiten nichts', async () => {
  const { recordEnemy, enemyExtent } = await import('./helpers.js');
  const { MASTER_FX } = await import('../src/config.js');
  const { beginPoisonFx } = await import('../src/render-poison.js');
  const N = MASTER_FX.net;
  const caught = (type, t, over = {}) => { beginPoisonFx(); return recordEnemy({ type, netted: true, netUntil: t + 1.5, netTotal: 3, ...over }, t); };
  for (const type of ['bat', 'wisp']) {
    // gefangen: keine Schwebe-Bewegung mehr (gleiche Lage zu zwei Zeiten), frei: schwebt
    const a = enemyExtent(await caught(type, 1)), b = enemyExtent(await caught(type, 1.37));
    assert.ok(Math.abs(a.bottom - b.bottom) < 1e-6, `${type}: am Boden`);
    const fa = enemyExtent(await recordEnemy({ type }, 1)), fb = enemyExtent(await recordEnemy({ type }, 1.37));
    assert.ok(Math.abs(fa.top - fb.top) > 1e-3, `${type}: frei schwebt`);
    const r = await caught(type, 1);
    const arc = ringsOf(r, N.ring.color);
    assert.equal(arc.length, 1, 'Ringbogen');
    const args = arc[0].split(':')[1].split('|')[0].split(',').map(Number);
    assert.ok(Math.abs(Math.abs(args[6] - args[5]) - Math.PI) < 0.01, 'Restzeit 0,5 -> halber Bogen');
    assert.ok(args[2] >= 18 && args[2] <= 22, `Ring rx ${args[2]}`);
    assert.ok(callsOf(r, 'stroke', N.rope).length >= 1, 'Kuppel');
  }
  const ember = await caught('ember', 1);
  assert.ok(callsOf(ember, 'stroke', N.ember.rope).length >= 1 && callsOf(ember, 'stroke', N.rope).length === 0, 'Glutling-Netz lava-core');
  assert.equal(ringsOf(ember, N.ember.ring).length, 1, 'Ring lava');
  const boss = await caught('boss', 1);
  assert.equal(callsOf(boss, 'stroke', N.rope).length + ringsOf(boss, N.ring.color).length, 0, 'Boss: kein Netz');
  for (const over of [{ netUntil: NaN }, { netTotal: -1 }, { netUntil: 0.5 }, { netted: false }]) {
    const r = await caught('bat', 1, over);
    assert.equal(callsOf(r, 'stroke', N.rope).length + ringsOf(r, N.ring.color).length, 0, JSON.stringify(over));
  }
  // Obergrenze maxNets je Bild
  beginPoisonFx();
  let domes = 0;
  for (let i = 0; i < N.maxNets + 5; i++) {
    const r = await recordEnemy({ type: 'bat', id: i, netted: true, netUntil: 3, netTotal: 3 }, 1);
    if (callsOf(r, 'stroke', N.rope).length) domes++;
  }
  assert.equal(domes, N.maxNets);
});

// ---------- B-261: Tageseffekte im Normal-Look, B-262: Eis-See im Rand ----------
test('B-261 Tageseffekte: jede Karte hat Teilchen, Handy höchstens maxCompact, keine Augen, ruhig bei reduced motion', async () => {
  const { motionParticles, drawNightmareMotion } = await import('../src/render-nightmare.js');
  const { NM_MOTION, NM_FLOW } = await import('../src/config.js');
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  const marks = { stone: [[100, 100], [200, 120]] };
  for (const id of ['meadow', 'ice', 'fork', 'twin', 'volcano', 'graveyard']) {
    const day = NM_MAPS[id].day;
    assert.ok(Array.isArray(day) && day.length > 0, `${id}: Tagesliste`);
    assert.ok(day.every((m) => m.kind !== 'blink' && NM_MOTION[m.kind]), `${id}: nur bekannte Arten, keine Augen`);
    assert.ok(day.every((m) => m.kind !== 'fog'), `${id}: kein Nebel`);
    const d = motionParticles(id, false, [], marks, 'normal'), h = motionParticles(id, true, [], marks, 'normal');
    assert.ok(d.length > 0 && d.length <= NM_MOTION.maxDesktop, `${id}: ${d.length} Tages-Teilchen`);
    assert.ok(h.length > 0 && h.length <= NM_MOTION.maxCompact && h.length <= d.length, `${id}: Handy ${h.length}`);
    assert.ok(d.length < motionParticles(id, false, [], marks).length, `${id}: weniger als im Albtraum`);
    assert.deepEqual(motionParticles(id, false, [], marks, 'normal'), d, `${id}: deterministisch`);
    const s = createGame({ mapId: id });
    const rec = (t, reduced) => {
      const calls = [];
      const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return { addColorStop() {} }; }, set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; } });
      drawNightmareMotion(ctx, s, t, reduced, false, [], marks, 'normal');
      return calls;
    };
    assert.deepEqual(rec(0, true), rec(3, true), `${id}: reduced motion steht still`);
    assert.notDeepEqual(rec(0, false), rec(0.7, false), `${id}: bewegt sich`);
  }
  // Strömung: Flüsse mit 2 bis 3 parallelen, versetzten Linien; Wasser zügig, Lava träge
  for (const [id, style] of [['meadow', 'water'], ['ice', 'water'], ['volcano', 'lava']]) {
    const flow = NM_MAPS[id].day.filter((m) => m.kind === 'glint');
    assert.ok(flow.length >= 2 && flow.length <= 3, `${id}: ${flow.length} Linien`);
    assert.ok(flow.every((m) => m.speed === NM_FLOW[style].speed), `${id}: Tempo ${style}`);
    assert.equal(new Set(flow.map((m) => m.shift)).size, flow.length, `${id}: Striche versetzt`);
  }
  assert.ok(NM_FLOW.lava.speed < NM_FLOW.water.speed, 'Lava träger als Wasser');
  // Lava-Strömung läuft nicht über die Brücke
  const [bc, br] = MAPS.volcano.bridges[0];
  for (const m of NM_MAPS.volcano.day.filter((e) => e.kind === 'glint')) {
    assert.ok(m.points.every((q) => !q || !(q[0] > bc * TILE && q[0] < (bc + 1) * TILE && q[1] > br * TILE && q[1] < (br + 1) * TILE)), 'Lücke an der Brücke');
  }
});

test('B-261 Albtraum-Teilchen unverändert, Glut und warmes Licht nur im Albtraum', async () => {
  const { motionParticles, drawNightmareMotion } = await import('../src/render-nightmare.js');
  // Anzahl vor B-261 (ohne Augen und Marken): Desktop, Handy
  const before = { meadow: [40, 19], ice: [57, 28], fork: [40, 18], twin: [31, 16], volcano: [49, 23], graveyard: [40, 18] };
  for (const [id, [d, h]] of Object.entries(before)) {
    assert.deepEqual([motionParticles(id, false).length, motionParticles(id, true).length], [d, h], `${id}: Albtraum unverändert`);
  }
  // Glanzlinien im Albtraum ohne Versatz (gleiches Bild wie vorher)
  assert.ok(motionParticles('meadow', false).filter((p) => p.kind === 'glint').every((p) => p.shift === 0));
  // Vulkan Normal-Look: keine Glut am Weg (Albtraum zeichnet mehr Bögen)
  const s = createGame({ mapId: 'volcano' });
  const count = (look) => { const m = mockCtx(); drawNightmareMotion(m.ctx, s, 0, true, false, [], {}, look); return m.counts.arc || 0; };
  const nm = createGame({ mapId: 'volcano', mode: 'nightmare' });
  const m2 = mockCtx(); drawNightmareMotion(m2.ctx, nm, 0, true, false, [], {}, 'nightmare');
  assert.ok(count('normal') < (m2.counts.arc || 0), 'keine Glut im Normal-Look');
});

test('B-262 Eiswelt: See, Bach und offenes Wasser nur im Normal-Look und ganz außerhalb des Feldes', async () => {
  const { buildPaintedSvg, buildPaintedScene } = await import('../src/render-painted.js');
  const { PAINTED_STYLE } = await import('../src/config.js');
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  const s = createGame({ mapId: 'ice' });
  const normal = buildPaintedSvg(s, { look: 'normal' }), nm = buildPaintedSvg(s, { look: 'nightmare' });
  assert.ok(normal.includes('id="day-frozen-lake"') && normal.includes('id="day-open-water"'), 'Normal-Look zeichnet See und Wasser');
  assert.ok(!nm.includes('day-frozen-lake') && !nm.includes('day-open-water'), 'Albtraum zeichnet die Normal-Fassung nicht');
  assert.ok(nm.includes('id="nm-frozen-lake"'), 'Albtraum behält seinen See');
  // Alle Formen (absolute Pfade, plus halbe Strichbreite) links oder rechts außerhalb des Feldes (Entwurfs-px)
  const FW = COLS * PAINTED_STYLE.unit;
  const group = (id) => normal.slice(normal.indexOf(`id="${id}"`), normal.indexOf('</g>', normal.indexOf(`id="${id}"`)));
  for (const id of ['day-frozen-lake', 'day-open-water']) {
    for (const [, d, rest] of group(id).matchAll(/d="([^"]+)"([^>]*)/g)) {
      if (/[a-z]/.test(d)) continue; // relative Risslinien liegen im See
      const xs = d.match(/-?\d+(\.\d+)?/g).map(Number).filter((_, i) => i % 2 === 0);
      const w = Number(rest.match(/stroke-width="([\d.]+)"/)?.[1] || 0) / 2;
      assert.ok(Math.max(...xs) + w < 0 || Math.min(...xs) - w > FW, `${id}: außerhalb des Feldes`);
    }
  }
  // Rand-Deko hält Abstand (reserve auch im Normal-Look), Bauplätze bleiben (kein Wasser in der Spiel-Logik)
  assert.deepEqual(NM_MAPS.ice.dayReserve, NM_MAPS.ice.reserve);
  const sc = buildPaintedScene(s, 'normal');
  const hit = (b) => NM_MAPS.ice.dayReserve.some((k) => b[0] < k[2] && k[0] < b[2] && b[1] < k[3] && k[1] < b[3]);
  assert.ok(![...sc.trees, ...sc.cliffs].some((t) => hit(t.box)), 'keine Bäume oder Klippen auf dem See');
  assert.equal(MAPS.ice.water, undefined, 'keine Wasserkacheln');
  assert.equal(s.water?.size ?? 0, 0);
});

test('Eiswelt-See (Nachfolger B-262): See und Wasser als Fläche in beiden Looks, kein Bach, Lichtung im Rand', async () => {
  const { buildPaintedSvg } = await import('../src/render-painted.js');
  const { motionParticles } = await import('../src/render-nightmare.js');
  const ice = await import('../src/nm-maps/ice.js');
  const normal = buildPaintedSvg(createGame({ mapId: 'ice' }), { look: 'normal' });
  const nm = buildPaintedSvg(createGame({ mapId: 'ice', mode: 'nightmare' }), { look: 'nightmare' });
  for (const [look, svg] of [['normal', normal], ['nightmare', nm]]) {
    assert.ok(svg.includes(`d="${ice.LAKE}"`) && svg.includes(`d="${ice.WATER_SHAPE}"`), `${look}: See und Wasser als Fläche`);
    assert.ok(!svg.includes('M-106.9 133 C-90.2 66.5'), `${look}: kein Bach`);
    const p = look === 'normal' ? 'day' : 'nm';
    assert.ok(svg.includes(`id="${p}-lake-deco"`), `${look}: Lichtung gezeichnet`);
    // Lichtung in der Figuren-Ebene: nach Licht und Korn (wie die Randbäume)
    assert.ok(svg.indexOf(`id="${p}-lake-deco"`) > svg.indexOf('filter="url(#p-grain)"'), `${look}: Lichtung über dem Licht`);
  }
  // Fußpunkte (Fläche-px, Feld 160..1120 x 64..736) im Rand, nicht auf einer Feldkachel
  for (const [x, y] of ice.LAKE_DECO) assert.ok(x < 160 || x > 1120 || y < 64 || y > 736, `Deko (${x}, ${y}) im Feld`);
  for (const [x] of ice.LAKE_DECO) assert.ok(x < 160 || x > 1120, `Deko (${x}) links oder rechts im Rand`);
  // Bäume auf allen vier Seiten des Sees (Fläche-px x 14..140, y 266..504) und mindestens 4 Teile am Wasser
  const left = ice.LAKE_DECO.filter(([x]) => x < 160);
  assert.ok(left.some(([, y]) => y < 266) && left.some(([, y]) => y > 504), 'Deko über und unter dem See');
  assert.ok(left.some(([x, y]) => x < 14 && y > 266 && y < 504) && left.some(([x, y]) => x > 128 && y > 266 && y < 504), 'Deko links und rechts am See');
  assert.ok(ice.LAKE_DECO.filter(([x]) => x > 1120).length >= 4, 'Deko am Wasser');
  // Albtraum: Schwert-Relikt über dem See, Helm bleibt
  assert.ok(ice.LANDMARKS.some((m) => m.x === 128 && m.y === 244) && ice.LANDMARKS.some((m) => m.x === 1212 && m.y === 484));
  // Bewegung Normal-Look: Wellenringe und Scholle in den Eislöchern dazu (Desktop 24, Handy 14)
  assert.deepEqual([motionParticles('ice', false, [], {}, 'normal').length, motionParticles('ice', true, [], {}, 'normal').length], [24, 14]);
});
