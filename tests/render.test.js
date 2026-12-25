// Unit-Tests für Rendering mit Mock-Kontext (Gelände, Türme, Effekte)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, buildTower, towerStats, spawnEnemy, update, pourBowl, knockGate } from '../src/game.js';
import { parseFigure } from '../src/svg-figure.js';
import { drawHallsMotion, drawHallsOver, hallsFigures, hallsBowlLook, wetStretch, pointerAlpha } from '../src/painted-hallen.js';
import { HALLS_SCENE } from '../src/scenes/hallen-scene.js';
import { drawOrogasMotion, drawOrogasOver, orogasView, orogasParts, orogasOverParts, orogasFigures, stumblePose } from '../src/painted-orogas.js';
import { OROGAS_SCENE, OROGAS_POSITIONS } from '../src/scenes/orogas-scene.js';
import { drawWindMotion, windFigures, windParts, windView, windHalves, veil } from '../src/painted-windkreis.js';
import { WIND_SCENE } from '../src/scenes/windkreis-scene.js';

import { recoilOffset } from '../src/tower-fx.js';

import { FIGURE_STYLE, TOWER_TYPES, TILE, COLS, ROWS, MAPS, HALLS_MOTION, DRAFT_MAPS, WIND_MOTION, WIND, KNOCK } from '../src/config.js';

import { liveParticles, SHAKE_MAX } from '../src/fx-system.js';
import { mockCtx, freeTileNearPath, withoutRandom, minBuildMs } from './helpers.js';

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

// ---------- Dekoration: tatsaechlich gezeichnete Formen (Tester, Runde 2) ----------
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
        else if (k === 'ellipse') { if (a[2] === FIGURE_STYLE.branch.ring.rx) return; /* B-362: Fußring gehört nicht zur Figur */ for (let i = 0; i < 32; i++) { const q = i / 32 * 2 * Math.PI; P(a[0] + a[2] * Math.cos(q), a[1] + a[3] * Math.sin(q)); } }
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

test('Render: Tuerme aller Typen zeichnen, save/restore unveraendert', async () => {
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
  render(m.ctx, s, { selectedTowerId: s.towers[0].id });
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
  const { render } = await import('../src/render.js?eis'); // frische Instanz, kein Cache aus anderen Tests
  const { paletteFor } = await import('../src/render-painted.js');
  const styles = () => {
    const seen = new Set();
    const ctx = new Proxy({}, { get: (_, k) => (k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : () => {}), set(_, k, v) { if (k === 'fillStyle' || k === 'strokeStyle') seen.add(v); return true; } });
    return { ctx, seen };
  };
  const a = styles();
  render(a.ctx, createGame({ mapId: 'ice' }), {});
  const ice = paletteFor('ice').ground[1];
  assert.ok(a.seen.has(ice), 'Eis-Boden im Rückfall sichtbar');
  const b = styles();
  render(b.ctx, createGame(), {});
  assert.ok(!b.seen.has(ice), 'Wiese ohne Eis-Boden');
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
    const boxes = [];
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
// ---------- Eingesunkener Weg mit Grasrand (B-143) ----------
// ---------- Weg: Randfaelle (Tester B-071) ----------
// ---------- Baumrahmen (B-077) ----------
// ---------- Boden der Wiese (B-078) ----------
test('B-117: keine Karte zeichnet Bauplatz-Inseln; Türme im Frame-Pfad, gleich viel je Turm auf jeder Karte', async () => {
  const { MAPS } = await import('../src/config.js');
  const { render } = await import('../src/render.js?insel');
  for (const id of Object.keys(MAPS)) assert.ok(!MAPS[id].theme?.islands, `${id} ohne Inseln`);
  const frame = (s, ui = {}) => { const m = mockCtx(); render(m.ctx, s, ui); return (m.counts.ellipse || 0) + (m.counts.drawImage || 0); }; // Stil 1: Türme als Sprite (drawImage)
  const build = (s) => { s.gold = 9999; for (const [c, r] of [[4, 1], [5, 1], [7, 1]]) assert.ok(buildTower(s, 'cannon', c, r).ok, `${s.mapId} ${c},${r}`); };
  const s = createGame({ mapId: 'meadow' });
  const empty = frame(s);
  build(s);
  const withTowers = frame(s);
  assert.ok(withTowers > empty, 'Türme im Frame-Pfad');
  assert.equal(frame(s), withTowers, 'zweiter Frame zeichnet gleich');
  // gleiche Türme auf der Eiswelt: gleich viele zusätzliche Ellipsen (keine Insel auf der Wiese)
  const f = createGame({ mapId: 'ice' });
  const otherEmpty = frame(f);
  build(f);
  assert.equal(withTowers - empty, frame(f) - otherEmpty, 'Wiese zeichnet je Turm keine zusätzliche Insel');
  // Vorschau: gültig und ungültig erzeugen auf der Wiese keine zusätzlichen Ellipsen
  const hover = (map, ok) => frame(createGame({ mapId: map }), { buildType: 'cannon', hover: { col: 4, row: 1, ok } });
  assert.equal(hover('meadow', true) - frame(createGame({ mapId: 'meadow' })), hover('ice', true) - frame(createGame({ mapId: 'ice' })), 'gültige Vorschau ohne Insel');
  assert.equal(hover('meadow', false), frame(createGame({ mapId: 'meadow' })), 'ungültige Vorschau ohne Insel');
});

test('B-082: Reichweitenkreis ist Ring mit dezenter Fläche', async () => {
  const { RANGE_STYLE } = await import('../src/config.js');
  const { render } = await import('../src/render.js?reichweite');
  assert.ok(RANGE_STYLE.fillAlpha <= RANGE_STYLE.maxFillAlpha && RANGE_STYLE.maxFillAlpha <= 0.1);
  assert.ok(RANGE_STYLE.ringAlpha > RANGE_STYLE.fillAlpha * 4, 'Ring deutlich kräftiger als Fläche');
  assert.ok(RANGE_STYLE.ringWidth >= 2);
  const s = createGame({ mapId: 'meadow' });
  s.gold = 9999;
  const { tower } = buildTower(s, 'cannon', 4, 1);
  const strokes = [];
  const m = mockCtx();
  const spy = new Proxy(m.ctx, { get(t, k) { return k === 'stroke' ? () => strokes.push([m.props.strokeStyle, m.props.lineWidth]) : t[k]; }, set(t, k, v) { t[k] = v; return true; } });
  render(spy, s, { selectedTowerId: tower.id });
  assert.ok(strokes.some(([c, w]) => c === `rgba(255,255,255,${RANGE_STYLE.ringAlpha})` && w === RANGE_STYLE.ringWidth), 'Ring gezeichnet');
});

// B-333: Akt II der Pirateninseln hat keinen Schnee mehr: Reichweite weiß wie auf allen Karten (ersetzt B-291 „dunkel gestrichelt“)
test('B-333: Reichweite in Akt II der Pirateninseln weiß und durchgezogen (gewählter Turm und Bauvorschau), wie im Normal-Look', async () => {
  const { RANGE_STYLE } = await import('../src/config.js');
  const { render } = await import('../src/render.js?reichweite-akt2');
  const ink = `rgba(43,26,16,${RANGE_STYLE.ringAlpha})`;
  const draw = (mode, ui) => {
    const s = createGame({ mapId: 'pirates', mode });
    s.gold = 9999;
    const { tower } = buildTower(s, 'cannon', 3, 9);
    assert.ok(tower, 'Turm auf der Westinsel (3,9)');
    const strokes = [], fills = [];
    const m = mockCtx();
    let dash = [];
    const spy = new Proxy(m.ctx, { get(t, k) {
      if (k === 'stroke') return () => strokes.push([m.props.strokeStyle, m.props.lineWidth, dash]);
      if (k === 'fill') return () => fills.push(m.props.fillStyle);
      if (k === 'setLineDash') return (d) => { dash = d; };
      if (k === 'restore') return () => { dash = []; t.restore(); };
      return t[k];
    }, set(t, k, v) { t[k] = v; return true; } });
    render(spy, s, typeof ui === 'function' ? ui(tower) : ui);
    return { strokes, fills };
  };
  const sel = (tower) => ({ selectedTowerId: tower.id });
  const white = `rgba(255,255,255,${RANGE_STYLE.ringAlpha})`;
  for (const [name, r] of [['gewählt', draw('nightmare', sel)], ['Bauvorschau', draw('nightmare', { hover: { col: 9, row: 6, ok: true }, buildType: 'arrow' })], ['Akt I', draw('normal', sel)]]) {
    assert.ok(r.strokes.some(([c, w, d]) => c === white && w === RANGE_STYLE.ringWidth && !d.length), `${name}: Ring weiß`);
    assert.ok(!r.strokes.some(([c]) => c === ink), `${name}: kein ink-Ring`);
  }
  assert.ok(draw('nightmare', sel).fills.includes(`rgba(255,255,255,${RANGE_STYLE.fillAlpha})`), 'Fläche weiß');
});

// B-333: Turmlicht in Akt II der Pirateninseln warm wie auf den anderen Albtraum-Karten (ersetzt B-291 „heller auf Schnee“)
test('B-333: Turmlicht in Akt II der Pirateninseln NM_WARM_LIGHT', async () => {
  const { NM_WARM_LIGHT } = await import('../src/config.js');
  const { render } = await import('../src/render.js?akt2-licht');
  const s = createGame({ mapId: 'pirates', mode: 'nightmare' });
  s.gold = 9999;
  assert.ok(buildTower(s, 'cannon', 3, 9).tower);
  const m = logCtx();
  render(m.ctx, s, {});
  assert.ok(m.calls.some(([k, v]) => k === '=fillStyle' && v === NM_WARM_LIGHT.color));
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
// B-103: Jede Karte mit Hindernissen zeichnet sie im Flat-Pop-Stil (drawObstacleFlat statt altem Quadrat).
// ---------- Eiswelt (B-073) ----------
test('Tester Welten-Block: Kartenwechsel durch alle 4 Karten ist reproduzierbar (kein Cache-Rest), unbekannte Id/undefined werfen nicht', async () => {
  const { render } = await import('../src/render.js?welten4');
  const { themed, MAPS: M } = await import('../src/config.js');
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
  // B-292: Karten mit gleichem Farbschema (z. B. Kopie einer Karte) sehen gleich aus; verschiedene Farbschemata müssen verschieden aussehen
  assert.equal(new Set(Object.values(first)).size, new Set(ids.map((id) => JSON.stringify(M[id].theme))).size, 'jede Karte sieht anders aus');
  for (const a of [undefined, null, 'gibtsnicht']) for (const k of ['path', 'pathStyle', 'decor', 'ground', 'light']) assert.doesNotThrow(() => themed(a, k, {}), `themed(${a},${k})`);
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
  const { lavaGeometry } = await import('../src/render-lava.js');
  const { HEIGHT } = await import('../src/config.js');
  for (const id of Object.keys(MAPS)) if (!MAPS[id].lava) assert.equal(lavaGeometry(id, createGame({ mapId: id }).blocked), null, id);
  const s = createGame({ mapId: 'volcano' });
  const g = lavaGeometry('volcano', s.blocked);
  assert.deepEqual(g, lavaGeometry('volcano', s.blocked), 'deterministisch');
  assert.ok(g.river[0][1] < 0 && g.river.at(-1)[1] > HEIGHT, 'Fluss läuft unter den Rahmen');
  assert.equal(g.pools.length, 3);
  assert.equal(g.bridges.length, 1);
  assert.equal(g.bridges[0].horizontal, true, 'Weg läuft waagrecht über die Brücke');
});

test('B-030: Tümpel sind ruhige Ovale (keine Acht), Einzeltümpel Kreise, alle vom Weg abgerückt', async () => {
  const { lavaGeometry, poolOutline } = await import('../src/render-lava.js');
  const { LAVA_STYLE: L, PAINTED_STYLE } = await import('../src/config.js');
  const [, crust, body] = PAINTED_STYLE.lavaPool; // Lagen des gemalten Tümpels: Glühen, Kruste, Fläche, Kern
  const s = createGame({ mapId: 'volcano' });
  const g = lavaGeometry('volcano', s.blocked);
  for (const p of g.pools) {
    const pts = poolOutline(p, body);
    assert.equal(pts.length, L.poolPoints);
    // Oval: Abstand zur Mitte ändert sich monoton zwischen Längs- und Querachse (eine Acht hätte eine Taille)
    const d = pts.map(([x, y]) => Math.hypot(x - p.cx, y - p.cy));
    const q = L.poolPoints / 4;
    const long = p.hy >= p.hx;
    for (let i = 1; i <= q; i++) assert.ok(long ? d[i] >= d[i - 1] - 1e-9 : d[i] <= d[i - 1] + 1e-9, `Umriss ${i}`);
    if (p.discs.length === 1) assert.ok(d.every((v) => Math.abs(v - body) < 1e-9), 'Einzeltümpel ist ein Kreis');
    else assert.ok(Math.max(...d) > Math.min(...d) * 1.3, 'Mehrkachel-Tümpel ist länglich');
    // Kruste bleibt außerhalb der Wegkacheln (Wegrand verdeckt den Tümpel nicht)
    for (const [x, y] of poolOutline(p, crust)) {
      assert.ok(!s.blocked.has(`${Math.floor(x / TILE)},${Math.floor(y / TILE)}`), `Tümpelrand auf dem Weg bei ${x.toFixed(1)},${y.toFixed(1)}`);
    }
  }
});

test('B-030: Render Vulkan wirft nicht, Rückfall zeigt die Lava-Kacheln, Turm neben Lava wird gezeichnet', async () => {
  const { render } = await import('../src/render.js?vulkan');
  const { LAVA_STYLE } = await import('../src/config.js');
  const s = createGame({ mapId: 'volcano', gold: 1000 });
  assert.ok(buildTower(s, 'cannon', 11, 8).tower.overheated);
  const main = mockCtx();
  const fills = new Set();
  const ctx = new Proxy(main.ctx, { set(t, k, v) { if (k === 'fillStyle') fills.add(v); t[k] = v; return true; } });
  assert.doesNotThrow(() => render(ctx, s, { buildType: 'arrow', hover: { col: 4, row: 6, ok: false } }));
  assert.equal(main.depth, 0);
  assert.ok(fills.has(LAVA_STYLE.lava), 'Rückfall zeichnet Lava-Kacheln');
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
// ---------- Nacharbeit B-142/B-143 nach Designer ----------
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
  for (const id of ['fork']) assert.equal(flagBoxes(createGame({ mapId: id })).length, 2, id);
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
  for (const id of Object.keys(MAPS).filter((m) => !MAPS[m].noNightmare)) { // B-266: jede Karte mit Albtraum
    assert.ok(NM_MAPS[id], `${id}: eigene Albtraum-Datei`);
    // B-333: Pirateninseln bewegen sich in der fertigen Szene (Nachtfähre, Irrlichter, Hai: src/painted-pirates.js), nicht
    // in dieser Schicht; Ersatz: Test „B-333 Bewegung“ in tests/painted.test.js (reduced motion still)
    if (MAPS[id].theme?.painted?.scene) { assert.deepEqual(motionParticles(id, false, eyes), [], 'pirates: keine doppelte Bewegung'); continue; }
    // B-326: eigene gemalte Szene (builder, Manta Bay) bewegt sich in painted-manta-motion.js, ebenfalls nicht in dieser
    // Schicht; Ersatz: Test „B-326 Bewegung“ unten (reduced motion still, Figurenzahl)
    if (MAPS[id].theme?.painted?.builder) { assert.deepEqual(motionParticles(id, false, eyes), [], `${id}: keine doppelte Bewegung`); continue; }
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
  const { emberPoints, drawEmbers } = await import('../src/render-nightmare.js');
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
  assert.deepEqual(['meadow', 'ice', 'fork', 'volcano'].map((m) => nmEnemyStyle(m, true)), ['A', 'C', 'B', 'B']);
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
  assert.deepEqual(NM_WOOD_OF_MAP, { meadow: 'moss', ice: 'ice', fork: 'rust', volcano: 'ember', graveyard: 'iron', race: 'iron', mine: 'iron', pirates: 'iron', coast: 'iron', manta: 'iron' }); // B-287a: Bergwerk, B-333: Pirateninseln Akt II ohne Schnee, B-326: Manta Bay
  for (const id of MAP_ORDER.filter((m) => !MAPS[m].noNightmare)) { // B-266: jede Karte mit Albtraum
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
  // Ecken können Wasser sein (Versunkene Hallen): dann ein freier Platz am Weg
  if (!buildTower(s, 'arrow', 0, 0).ok) buildTower(s, 'arrow', ...freeTileNearPath(s));
  if (!buildTower(s, 'cannon', COLS - 1, ROWS - 1).ok) buildTower(s, 'cannon', ...freeTileNearPath(s));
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
  const s = createGame({ mapId: 'graveyard' }); // Eiswelt neu: ice hat keine Nebelbänder der allgemeinen Schicht mehr
  assert.ok(motionParticles('graveyard').filter((p) => p.kind === 'fog').length > 1);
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

// ---------- B-367: Grabstellen des Totengräbers auf fünf Karten ----------
test('B-367 Grabstellen: je Karte und Look drei Zustandsgruppen ohne NaN, Hügel und Klumpen in Kartenfarben, Friedhof unverändert', async () => {
  const { GRAVE_SVG } = await import('../src/grave-figures.js');
  const { parseFigure } = await import('../src/svg-figure.js');
  const { ENEMY_STYLE } = await import('../src/config.js');
  const watch = (m, fills) => new Proxy(m.ctx, { get: (t, k) => t[k], set: (t, k, v) => { if (k === 'fillStyle') fills.push(v); t[k] = v; return true; } });
  for (const id of ['mine', 'ice', 'volcano', 'pirates', 'fork']) {
    const s = createGame({ mapId: id });
    assert.equal(s.graveMounds.length, 3, id);
    for (const [look, nm] of [['normal', null], ['nightmare', 'A']]) {
      const fig = parseFigure(GRAVE_SVG[id][look]);
      for (const name of ['closed', 'digging', 'open']) {
        const g = fig.groups.find((x) => x.name === name);
        assert.ok(g && g.els.length > 3, `${id} ${look} ${name}`);
        assert.ok(!/NaN|undefined/.test(JSON.stringify(g.els)), `${id} ${look} ${name}: keine NaN`);
      }
      for (const state of ['closed', 'digging', 'open', 'stuck']) {
        const m = mockCtx();
        drawGraveMound(m.ctx, { ...s.graveMounds[0], state }, nm, id);
        assert.equal(m.depth, 0, `${id} ${look} ${state}`);
        assert.ok(m.counts.fill > 3, `${id} ${look} ${state}: zeichnet`);
      }
    }
    // Erdklumpen beim Aufsteigen in Kartenfarben (normal und Albtraum)
    s.graveMounds[0].state = 'open';
    s.graveMounds[0].openedAt = 0;
    s.time = 0.2;
    for (const [nm, key] of [[null, 'clod'], ['A', 'clodNm']]) {
      const m = mockCtx();
      const fills = [];
      drawGraveMounds(watch(m, fills), s, false, nm);
      assert.ok(m.counts.arc > 0, `${id} Klumpen`);
      assert.ok(ENEMY_STYLE.digger.mounds[id][key].some((c) => fills.includes(c)), `${id} Klumpenfarbe ${key}`);
    }
  }
  // Friedhof bleibt bei seinen Pfaden (Erde #5a4630)
  const y = createGame({ mapId: 'graveyard' });
  const m = mockCtx();
  const fills = [];
  drawGraveMound(watch(m, fills), y.graveMounds[0], null, 'graveyard');
  assert.ok(fills.includes('#5a4630'));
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

test('B-257: Giftdosen als Tropfen (bis 6) und Ringdrittel (bis 3), 0 und kaputte Werte nichts', async () => {
  const { recordEnemy } = await import('./helpers.js');
  const { POISON_FX } = await import('../src/config.js');
  for (const [stacks, n, drops = n] of [[0, 0], [1, 1], [2, 2], [3, 3], [5, 3, 5], [7, 3, 6], [NaN, 0], [-1, 0]]) {
    const r = await recordEnemy({ type: 'grunt', hp: 5, poisonStacks: stacks, poisonUntil: 5 }, 1, undefined, true);
    assert.equal(r.depth, 0);
    assert.equal(callsOf(r, 'fill', POISON_FX.head, 1).length, drops, `Tropfen bei ${stacks}`);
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
  // fork (Erntefest) hat seit 11.12. eine fertige Szene mit eigener Bewegung (painted-fork.js) statt Tageseffekten
  // meadow (Wiese neu) hat wie fork seit 11.12. eine fertige Szene mit eigener Bewegung (painted-meadow.js)
  // ice (Eiswelt neu) hat wie meadow und fork eine fertige Szene mit eigener Bewegung (painted-ice.js)
  // volcano (Vulkan neu) ebenso (painted-volcano.js)
  for (const id of ['graveyard']) {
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
  // Strömung der Lava: Vulkan neu zeichnet sie als Fließanimation der Szene (painted-volcano.js, Test in tests/volcano-glutfels.test.js)
  assert.ok(NM_FLOW.lava.speed < NM_FLOW.water.speed, 'Lava träger als Wasser');
});

test('B-261 Albtraum-Teilchen unverändert, Glut und warmes Licht nur im Albtraum', async () => {
  const { motionParticles, drawNightmareMotion } = await import('../src/render-nightmare.js');
  // Anzahl vor B-261 (ohne Augen und Marken): Desktop, Handy
  const before = { graveyard: [40, 18] }; // Vulkan neu: volcano hat keine Albtraum-Teilchen der allgemeinen Schicht mehr
  for (const [id, [d, h]] of Object.entries(before)) {
    assert.deepEqual([motionParticles(id, false).length, motionParticles(id, true).length], [d, h], `${id}: Albtraum unverändert`);
  }
  // Glanzlinien im Albtraum ohne Versatz (gleiches Bild wie vorher)
  assert.ok(motionParticles('meadow', false).filter((p) => p.kind === 'glint').every((p) => p.shift === 0));
  // Normal-Look: keine Glut am Weg (Albtraum zeichnet mehr Bögen); Vulkan neu: vorher volcano, jetzt graveyard
  const s = createGame({ mapId: 'graveyard' });
  const count = (look) => { const m = mockCtx(); drawNightmareMotion(m.ctx, s, 0, true, false, [], {}, look); return m.counts.arc || 0; };
  const nm = createGame({ mapId: 'graveyard', mode: 'nightmare' });
  const m2 = mockCtx(); drawNightmareMotion(m2.ctx, nm, 0, true, false, [], {}, 'nightmare');
  assert.ok(count('normal') < (m2.counts.arc || 0), 'keine Glut im Normal-Look');
});

// Eiswelt neu (Brief eiswelt-neu): ersetzt die Tests B-262 (See im Normal-Look), Eiswelt-See und B-286 (offenes Wasser, Reserve der Randbäume);
// See, Wasser und Rand-Deko der allgemeinen Schicht sind entfallen, die Szene malt Hafenbucht und Meereis selbst.
test('Eiswelt neu: Szene statt See und Rand-Deko, Hafenbucht sperrt 8 Kacheln, Bauplätze bleiben, kein Wasser in der Spiel-Logik', async () => {
  const { NM_MAPS } = await import('../src/nm-maps/index.js');
  const { sceneFor } = await import('../src/painted-pirates.js');
  const s = createGame({ mapId: 'ice' });
  assert.equal(MAPS.ice.theme.painted.scene, 'ice');
  assert.equal(MAPS.ice.theme.painted.noCastle, true);
  assert.equal(sceneFor('ice', 'normal'), 'ice');
  assert.equal(sceneFor('ice', 'nightmare'), 'ice-nm');
  assert.equal(NM_MAPS.ice.dayReserve, undefined, 'keine Reserve der Randbäume mehr');
  assert.equal(MAPS.ice.water, undefined, 'keine Wasserkacheln: die Bucht ist ein Hindernis');
  assert.equal(s.water?.size ?? 0, 0);
  assert.equal(MAPS.ice.obstacleGroups.bay.length, 8);
  for (const [c, r] of MAPS.ice.obstacleGroups.bay) assert.ok(s.obstacles.has(`${c},${r}`), `Bucht ${c},${r} nicht bebaubar`);
});

// B-267: Grand-Prix-Ring, Asphaltweg (Bauvorlage Karte-Rennstrecke, Abschnitt Tests)
test('Rennstrecke: beide Wegkanten gleich (Asphalt-Schichten 2–7 ohne transform, gleiche d)', async () => {
  const { buildPaintedSvg } = await import('../src/render-painted.js');
  const svg = buildPaintedSvg(createGame({ mapId: 'race' }));
  const layers = svg.match(/<path class="race-layer"[^>]*>/g) || [];
  assert.equal(layers.length, 5, 'Kontur, Randlinie, Asphalt, Mitte, Körnung (Curbs eigene Schicht)');
  const ds = new Set(layers.map((p) => p.match(/ d="([^"]+)"/)[1]));
  assert.equal(ds.size, 1, 'alle Schichten mit derselben d');
  for (const p of layers) {
    assert.ok(!/transform=/.test(p), 'kein transform');
    assert.ok(p.includes('stroke-linecap="butt"') && p.includes('stroke-linejoin="round"'), 'butt und round');
  }
  assert.ok(/<path class="curb"[^>]*>/.test(svg) && !/<path class="curb"[^>]*transform=/.test(svg), 'Curbs ohne Versatz');
  assert.ok(!svg.includes('stroke-dasharray="2 22"'), 'keine Erdweg-Punkte');
});

test('Rennstrecke: Markierungen auf dem Asphalt, Curbs nur an den 10 Ecken', async () => {
  const { raceScene } = await import('../src/painted-race.js');
  const wp = MAPS.race.waypoints.map(([c, r]) => [(c + 0.5) * TILE, (r + 0.5) * TILE]);
  // Mittellinie mit über den Rand verlängerten Enden
  const ext = (a, b) => [a[0] + Math.sign(a[0] - b[0]) * 400, a[1] + Math.sign(a[1] - b[1]) * 400];
  const line = [ext(wp[0], wp[1]), ...wp, ext(wp.at(-1), wp.at(-2))];
  const segDist = ([px, py], [ax, ay], [bx, by]) => {
    const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  };
  const toLine = (p) => Math.min(...line.slice(1).map((b, i) => segDist(p, line[i], b)));
  const rectDist = ([x0, y0, x1, y1], [px, py]) => Math.hypot(Math.max(x0 - px, 0, px - x1), Math.max(y0 - py, 0, py - y1));
  const corners = wp.slice(1, -1);
  const sc = raceScene(MAPS.race);
  const kinds = sc.marks.map((m) => m.kind);
  assert.equal(kinds.filter((k) => k === 'slot').length, 3);
  assert.equal(kinds.filter((k) => k === 'label').length, 3, 'START, ZIEL und Kurvenschrift SCHIKANE');
  // Kurvenschrift: jedes Zeichen auf der Mittellinie, die Schrift läuft durch beide Ecken der Schikane (12,8) und (12,10)
  const curved = sc.marks.filter((m) => m.curve);
  assert.deepEqual(curved.map((m) => m.text), ['SCHIKANE']);
  for (const m of curved) {
    for (const p of m.pts) assert.ok(toLine(p) <= 15, `${m.text}: Zeichen ${p} liegt auf der (gerundeten) Mittellinie`);
    const [x0, y0, x1, y1] = m.rect, cx = 12.5 * TILE;
    assert.ok(y0 <= 8.5 * TILE + 1 && y1 >= 10.5 * TILE - 1 && x0 < cx - 10 && x1 > cx + 10, `${m.text} läuft um beide Ecken`);
  }
  assert.equal(kinds.filter((k) => k === 'brake').length, 20, 'je Ecke 2 Bremsspuren');
  assert.ok(kinds.includes('start') && kinds.includes('finish'));
  for (const m of sc.marks.filter((k) => !k.curve)) {
    const [x0, y0, x1, y1] = m.rect;
    for (const p of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) assert.ok(toLine(p) <= 15, `${m.kind} ${m.text || ''}: Ecke ${p} ${toLine(p).toFixed(1)} px von der Mitte`);
    // Bremsspuren liegen am Einlauf ihrer Ecke (enden vor der Rundung), alle anderen halten 40 px Abstand zu jeder Ecke
    if (m.kind === 'brake') assert.ok(rectDist(m.rect, m.corner) >= 38 * TILE / 57 - 1.5, 'Bremsspur endet vor der Rundung');
    else for (const c of corners) assert.ok(rectDist(m.rect, c) >= 40, `${m.kind} ${m.text || ''}: Abstand zur Ecke ${c}`);
  }
  assert.equal(sc.curbs.length, 10, 'genau 10 Curbs');
  sc.curbs.forEach((cb, i) => {
    assert.deepEqual(cb.corner.map(Math.round), corners[i].map(Math.round));
    assert.ok(Math.hypot(cb.start[0] - cb.corner[0], cb.start[1] - cb.corner[1]) <= 37, 'Curb beginnt nah an der Ecke');
    assert.ok(Math.hypot(cb.end[0] - cb.corner[0], cb.end[1] - cb.corner[1]) <= 50, 'Curb endet nah an der Ecke');
  });
});

// B-270: Kiesbett-Auslaufzonen an K1, K5, K6, K7
test('Rennstrecke: Kiesbett-Zonen an 4 Kurven, mind. 18 px von der Wegmitte, Kies nicht bebaubar', async () => {
  const { raceScene } = await import('../src/painted-race.js');
  const { buildPaintedSvg } = await import('../src/render-painted.js');
  const { canBuild } = await import('../src/game.js');
  const wp = MAPS.race.waypoints.map(([c, r]) => [(c + 0.5) * TILE, (r + 0.5) * TILE]);
  const ext = (a, b) => [a[0] + Math.sign(a[0] - b[0]) * 400, a[1] + Math.sign(a[1] - b[1]) * 400];
  const line = [ext(wp[0], wp[1]), ...wp, ext(wp.at(-1), wp.at(-2))];
  const segDist = ([px, py], [ax, ay], [bx, by]) => {
    const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  };
  // gerundete Mittellinie (Quadratik wie roundedPath) dicht abgetastet
  const R = 38 * TILE / 57, center = [];
  for (let i = 1; i < line.length - 1; i++) {
    const [p, a, b] = [line[i], line[i - 1], line[i + 1]];
    const u = (q, r) => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [(r[0] - q[0]) / l, (r[1] - q[1]) / l]; };
    const d1 = u(a, p), d2 = u(p, b), s = [p[0] - d1[0] * R, p[1] - d1[1] * R], e = [p[0] + d2[0] * R, p[1] + d2[1] * R];
    for (let k = 0; k <= 20; k++) {
      const t = k / 20;
      center.push([(1 - t) ** 2 * s[0] + 2 * t * (1 - t) * p[0] + t * t * e[0], (1 - t) ** 2 * s[1] + 2 * t * (1 - t) * p[1] + t * t * e[1]]);
    }
  }
  // Polylinie: Anfang, Bögen aller Ecken (gerade Stücke dazwischen), Ende; die spitzen Ecken selbst gehören nicht zum Weg
  const rounded = [line[0], ...center, line.at(-1)];
  const toLine = (q) => Math.min(...rounded.slice(1).map((b, i) => segDist(q, rounded[i], b)));
  const sc = raceScene(MAPS.race);
  assert.deepEqual(sc.runoffs.map((z) => z.corner.map((v) => Math.round(v / TILE - 0.5))), [[5, 2], [17, 2], [17, 10], [12, 10]]);
  for (const z of sc.runoffs) {
    // Rand der Zone (auch zwischen den Eckpunkten) hält Abstand zur Wegmitte
    let min = Infinity;
    z.pts.forEach((a, i) => {
      const b = z.pts[(i + 1) % z.pts.length];
      for (let k = 0; k <= 8; k++) min = Math.min(min, toLine([a[0] + (b[0] - a[0]) * k / 8, a[1] + (b[1] - a[1]) * k / 8]));
    });
    assert.ok(min >= 18, `Zone an ${z.corner}: ${min.toFixed(1)} px von der Wegmitte`);
  }
  // K6 und K7 getrennt: kein Punkt der einen Zone in der Hülle der anderen
  const box = (z) => [Math.min(...z.pts.map((q) => q[0])), Math.max(...z.pts.map((q) => q[0]))];
  assert.ok(box(sc.runoffs[3])[1] < box(sc.runoffs[2])[0], 'K7 endet links vor K6');
  const svg = buildPaintedSvg(createGame({ mapId: 'race' }));
  assert.ok(svg.indexOf('class="race-runoff"') < svg.indexOf('class="curb"'), 'Kiesbett unter den Curbs');
  // Hindernisse (Reifenstapel) bleiben; Kies-Kacheln (Mittelpunkt im Umriss) sind gesperrt (Mensch, 04.12.)
  assert.deepEqual(MAPS.race.obstacles, [[18, 1], [11, 11]]);
  const inPoly = ([x, y], p) => {
    let ins = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i], [xj, yj] = p[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins;
    }
    return ins;
  };
  const inside = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (sc.runoffs.some((z) => inPoly([(c + 0.5) * TILE, (r + 0.5) * TILE], z.pts))) inside.push([c, r]);
  }
  assert.deepEqual(MAPS.race.gravel, inside, 'MAPS.race.gravel = Kacheln mit Mittelpunkt im Kiesbett');
  const s = createGame({ mapId: 'race' });
  for (const [c, r] of MAPS.race.gravel) {
    assert.equal(s.blocked.has(`${c},${r}`) || s.obstacles.has(`${c},${r}`), false, `(${c},${r}) weder Weg noch Reifenstapel`);
    assert.deepEqual(canBuild(s, c, r), { ok: false, reason: 'Im Kiesbett kann nicht gebaut werden' }, `(${c},${r}) Kies`);
  }
  for (const [c, r] of [[6, 1], [3, 1], [18, 5], [18, 8], [19, 3], [10, 10], [14, 11]]) assert.equal(canBuild(s, c, r).ok, true, `(${c},${r}) Gras bebaubar`);
  for (const [c, r] of [[18, 1], [11, 11]]) assert.equal(canBuild(s, c, r).ok, false, `(${c},${r}) Reifenstapel`);
});

test('Rennstrecke: Asphalt reicht ohne Seitenzonen und mit über den Bildrand, Reifenstapel, keine Vignette', async () => {
  const { buildPaintedSvg } = await import('../src/render-painted.js');
  const { FRAME_MARGIN, PAINTED_STYLE } = await import('../src/config.js');
  const MU = FRAME_MARGIN / (TILE / PAINTED_STYLE.unit);
  for (const ext of [undefined, { l: 120, t: 0, r: 120, b: 0 }]) {
    const svg = buildPaintedSvg(createGame({ mapId: 'race' }), { ext });
    const d = svg.match(/<path class="race-layer" d="([^"]+)"/)[1];
    const nums = [...d.matchAll(/[MLQ] ?(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
    const far = -MU - (ext ? ext.l * PAINTED_STYLE.unit / TILE : 0) - 60;
    assert.ok(nums[0][0] <= far, `Eingang reicht bis ${nums[0][0]} (Bildrand ${far + 60})`);
    assert.ok(nums.at(-1)[0] <= far, `Ausgang reicht bis ${nums.at(-1)[0]}`);
  }
  const svg = buildPaintedSvg(createGame({ mapId: 'race' }));
  assert.equal((svg.match(/<g class="tires">/g) || []).length, 2, 'zwei Reifenstapel');
  assert.ok(!svg.includes('id="vignette-frame"'), 'Rand ohne Abdunkeln');
});

// ---------- B-269: Grand-Prix-Ring, Bewegung im Normal-Look ----------
test('B-269 Rennstrecke: 42/20 Teilchen, alle Köpfe genau einmal, Bewegungsteile nicht auf Bauplätzen', async () => {
  const { motionParticles } = await import('../src/render-nightmare.js');
  const { canBuild } = await import('../src/game.js');
  const { NM_MOTION, RACE_DECO } = await import('../src/config.js');
  const { buildPaintedScene } = await import('../src/render-painted.js');
  const s = createGame({ mapId: 'race' });
  const marks = buildPaintedScene(s).marks;
  const d = motionParticles('race', false, [], marks, 'normal'), h = motionParticles('race', true, [], marks, 'normal');
  assert.equal(d.length, 42);
  assert.equal(h.length, 20);
  assert.ok(d.length <= NM_MOTION.maxDesktop && h.length <= NM_MOTION.maxCompact);
  const count = (l, k) => l.filter((p) => p.kind === k).length;
  for (const [k, n] of [['flutter', [13, 8]], ['spin', [1, 1]], ['lamp', [1, 1]], ['beacon', [1, 1]], ['cheer', [24, 8]], ['smoke', [2, 1]]]) {
    assert.deepEqual([count(d, k), count(h, k)], n, k);
  }
  // Handy: weniger springen, aber jeder Kopf der Rasterlücken bleibt sichtbar (genau einmal)
  const heads = (l) => l.filter((p) => p.kind === 'cheer').flatMap((p) => p.heads.map((q) => `${q[0]},${q[1]}`));
  assert.equal(heads(d).length, RACE_DECO.cheer);
  assert.deepEqual([...heads(h)].sort(), [...heads(d)].sort());
  assert.deepEqual(new Set(heads(d)), new Set(marks.crowd.map(([x, y]) => `${x},${y}`)), 'Köpfe = Marken crowd');
  // Ankerpunkte: im Rand oder auf nicht bebaubaren Kacheln
  const pts = d.flatMap((p) => p.heads || p.pts || [[p.x, p.y]]);
  for (const [x, y] of pts) {
    const inField = x >= 0 && x < COLS * TILE && y >= 0 && y < ROWS * TILE;
    assert.ok(!inField || !canBuild(s, Math.floor(x / TILE), Math.floor(y / TILE)).ok, `Teilchen auf Bauplatz bei ${x},${y}`);
  }
});

test('B-269 Rennstrecke: reduced motion steht (Ampel 3 Lampen, Rotlicht an, Fahnen gerade, kein Rauch), sonst Bewegung', async () => {
  const { drawNightmareMotion } = await import('../src/render-nightmare.js');
  const { NM_MOTION, MAPS: M } = await import('../src/config.js');
  const s = createGame({ mapId: 'race' });
  const rec = (t, reduced, compact = false) => {
    const calls = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return { addColorStop() {} }; }, set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; } });
    drawNightmareMotion(ctx, s, t, reduced, compact, [], {}, 'normal');
    return calls;
  };
  for (const compact of [false, true]) assert.deepEqual(rec(0, true, compact), rec(2.3, true, compact), 'reduced motion steht still');
  assert.notDeepEqual(rec(0.2, false), rec(0.7, false), 'bewegt sich');
  // Ampel: genau still Lampen rot (Kreise r = lamp.r)
  const lamps = (calls) => calls.filter((c) => c[0] === 'arc' && c[3] === NM_MOTION.lamp.r).length;
  assert.equal(lamps(rec(0, true)), NM_MOTION.lamp.still);
  assert.equal(lamps(rec(0.1, false)), 0, 'Startfolge beginnt dunkel');
  assert.equal(lamps(rec(3.2, false)), NM_MOTION.lamp.n, 'alle an vor dem Start');
  assert.equal(lamps(rec(4.0, false)), 0, 'dann aus');
  // Rotlicht an (volle Deckkraft vor dem Kreis r = beacon.r), kein Rauch (kein Sprite/Ellipse nach smoke)
  const red = M.race.theme.painted.race.lampRed;
  const calls = rec(0, true);
  const bi = calls.findIndex((c) => c[0] === 'arc' && c[3] === NM_MOTION.beacon.r);
  assert.ok(bi > 0);
  const alpha = calls.slice(0, bi).filter((c) => c[0] === '=globalAlpha').at(-1)[1];
  assert.equal(alpha, 1, 'Rotlicht an');
  assert.ok(calls.slice(0, bi).some((c) => c[0] === '=fillStyle' && c[1] === red));
  assert.equal(calls.filter((c) => c[0] === 'drawImage' || (c[0] === 'ellipse' && c[3] === c[4])).length, 0, 'kein Rauch');
});

// Grand-Prix-Ring: Wellenzahl auf dem Karo-Tuch liegt auf einem vollen ink-Kreis (Bauvorlage Karte-Rennstrecke), andere Karten ohne
test('Wellenfahne: auf race liegt hinter der Wellenzahl ein voller ink-Kreis, sonst nicht', async () => {
  const { drawFlagNumber } = await import('../src/render.js');
  const { PAINTED_STYLE } = await import('../src/config.js');
  const record = (disc) => {
    const calls = [], m = mockCtx();
    m.props.arc = (...a) => calls.push(['arc', ...a]);
    m.props.fill = () => calls.push(['fill', m.props.fillStyle]);
    m.props.fillText = (t) => calls.push(['fillText', t, m.props.fillStyle]);
    drawFlagNumber(m.ctx, '20', disc);
    return calls;
  };
  assert.equal(MAPS.race.theme.painted.pathKind, 'asphalt', 'race erkennt den Kreis am Asphaltweg');
  const race = record(true);
  const arc = race.findIndex((c) => c[0] === 'arc'), txt = race.findIndex((c) => c[0] === 'fillText');
  assert.ok(arc >= 0 && arc < txt, 'Kreis vor der Zahl');
  assert.deepEqual(race[arc + 1], ['fill', '#2b1a10'], 'Kreis voll in ink');
  assert.equal(race[txt][2], '#fff3d2', 'Zahl in cream');
  const [cx, cy, r] = PAINTED_STYLE.flagNumberDisc;
  assert.ok(cx === 50 && r >= PAINTED_STYLE.flagNumber * 0.6 && cy - r <= 45 - PAINTED_STYLE.flagNumber * 0.7 && cy + r >= 45, 'Zahl ganz im Kreis');
  assert.equal(record(false).filter((c) => c[0] === 'arc').length, 0, 'andere Karten ohne Kreis');
});

// Bewegung in den Seitenzonen (#backdrop-motion): gleiche Teilchen wie im Canvas, nur wenn die Karte bewegt ist
test('drawSideMotion: zeichnet im Albtraum (auch ohne fertiges Bild), sonst erst mit gemaltem Bild; save/restore ausgeglichen', async () => {
  const { drawSideMotion } = await import('../src/render.js');
  const off = mockCtx();
  assert.equal(drawSideMotion(off.ctx, createGame({ mapId: 'race' }), {}), false, 'Normal-Look ohne fertiges Bild: nichts');
  assert.equal(Object.keys(off.counts).length, 0, 'keine Zeichenaufrufe');
  const on = mockCtx();
  assert.equal(drawSideMotion(on.ctx, createGame({ mapId: 'meadow', mode: 'nightmare' }), { reducedMotion: true }), true);
  assert.ok(Object.keys(on.counts).length > 0, 'Albtraum-Bewegung gezeichnet');
  assert.equal(on.depth, 0, 'save/restore ausgeglichen');
});

// ---------- B-280: Grand-Prix-Ring im Albtraum, Bewegung und Randschein ----------
test('B-280 Ring-Albtraum: Bewegung 24 Teile (Handy 15, mit Karo-Fahne) in Tabellen-Reihenfolge, Dunst an Inseln 1, 3, 4', async () => {
  const { motionParticles } = await import('../src/render-nightmare.js');
  const { raceNightMarks } = await import('../src/painted-race.js');
  const marks = raceNightMarks();
  const d = motionParticles('race', false, [], marks), h = motionParticles('race', true, [], marks);
  assert.equal(d.length, 24);
  assert.equal(h.length, 15);
  const order = (ps) => ps.map((p) => p.kind).filter((k, i, a) => k !== a[i - 1]);
  assert.deepEqual(order(d), ['lamp', 'beacon', 'flutter', 'flicker', 'car', 'pulse', 'twinkle', 'fog']);
  assert.equal(d.filter((p) => p.kind === 'pulse').length, 2, 'Puls: Masten 0-3 und Dachlampen');
  assert.equal(d.filter((p) => p.kind === 'twinkle').length, 14);
  assert.equal(h.filter((p) => p.kind === 'twinkle').length, 6);
  assert.deepEqual(d.filter((p) => p.kind === 'fog').map((p) => [p.x, p.y]), [[460, 144], [584, 408], [144, 456]]);
  assert.deepEqual(h.filter((p) => p.kind === 'fog').map((p) => [p.x, p.y]), [[460, 144], [584, 408]], 'Handy: Inseln 1 und 3');
  const phones = new Set(marks.phone.map(String));
  assert.ok(d.filter((p) => p.kind === 'twinkle').every((p) => phones.has(String([p.x, p.y]))), 'Funkeln auf Handy-Marken');
});

test('B-280 Ring-Albtraum: Flackermast, Rennwagen, reduced motion steht still (Mast hell, keine Funken, kein Wagen)', async () => {
  const { flickerAlpha, carState, drawNightmareMotion } = await import('../src/render-nightmare.js');
  const { raceNightMarks } = await import('../src/painted-race.js');
  assert.ok(flickerAlpha(0.045) < 1);
  assert.equal(flickerAlpha(0.5), 1);
  assert.equal(flickerAlpha(0), 1);
  assert.ok(Math.abs(carState(0).x + 180) < 1e-9 && Math.abs(carState(4.2).x - 980) < 1e-9);
  assert.equal(carState(2).y, 584);
  assert.equal(carState(6), null, 'zwischen zwei Fahrten unsichtbar');
  assert.ok(carState(11 + 2).x > -180, 'alle 11 s eine Fahrt');
  const s = createGame({ mapId: 'race', mode: 'nightmare' }), marks = raceNightMarks();
  const rec = (t, reduced) => {
    const calls = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return { addColorStop() {} }; }, set: (_, k, v) => { calls.push(['=' + String(k), v]); return true; } });
    drawNightmareMotion(ctx, s, t, reduced, false, [], marks);
    return calls;
  };
  assert.deepEqual(rec(0.4, true), rec(2.4, true), 'reduced motion: pixelgleich zu jeder Zeit');
  const arcs = (calls) => calls.filter((c) => c[0] === 'arc').length;
  // Einbruch bei 0,04 · 9 s = 0,36 s: Funken (3) nur ohne reduced motion; Wagen fährt (t 0,36 < 4,2) nur ohne reduced motion
  assert.ok(arcs(rec(0.4, false)) > arcs(rec(0.4, true)), 'Funken und Rad-Kreise nur in Bewegung');
  const fills = (calls) => calls.filter((c) => c[0] === '=fillStyle' && c[1] === '#fff6a8').length;
  assert.equal(fills(rec(0.4, true)), 0, 'reduced: keine Funken');
  assert.ok(fills(rec(0.4, false)) > 0, 'Funken beim Einbruch');
});

test('B-280 Ring-Albtraum: Randschein je Sprite-Schlüssel einmal gebaut, kein shadowBlur/filter beim Zeichnen, nur Albtraum auf dem Ring', async () => {
  const { setSpriteFactory, spriteStats } = await import('../src/sprites.js');
  const { render } = await import('../src/render.js');
  let halos = 0;
  setSpriteFactory((w, h) => {
    const props = {};
    const c = new Proxy({}, { get: (_, k) => (k in props ? props[k] : () => ({ addColorStop() {} })), set: (_, k, v) => { if (k === 'globalCompositeOperation' && v === 'source-in') halos++; props[k] = v; return true; } });
    return { width: w, height: h, getContext: () => c };
  });
  const frame = (mapId, mode) => {
    const s = createGame({ mapId, mode });
    buildTower(s, 'cannon', 8, 4);
    spawnEnemy(s, 'grunt');
    const sets = [];
    const ctx = new Proxy({}, { get: (_, k) => (k === 'getTransform' ? () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }) : () => ({ addColorStop() {} })), set: (_, k, v) => { sets.push(k); return true; } });
    render(ctx, s, {});
    return sets;
  };
  try {
    halos = 0;
    let sets = frame('race', 'nightmare');
    const first = halos, builds = spriteStats.builds;
    assert.ok(first >= 2, `Halo für Turm und Gegner gebaut (${first})`);
    assert.ok(!sets.includes('shadowBlur') && !sets.includes('filter'), 'kein shadowBlur/filter je Bild');
    sets = frame('race', 'nightmare');
    assert.equal(halos, first, 'zweites Bild baut keinen Halo');
    assert.equal(spriteStats.builds, builds, 'zweites Bild baut nichts');
    halos = 0;
    frame('race', 'normal');
    frame('meadow', 'nightmare');
    assert.equal(halos, 0, 'kein Halo im Normal-Look und auf anderen Karten');
  } finally { setSpriteFactory(); }
});

// ---------- B-280 Randfälle (Tester): Nacht-Kosmetik, Zustand nach dem Bild, Stufen und goldene Türme ----------
async function haloProbe() {
  const { setSpriteFactory } = await import('../src/sprites.js');
  const { render, drawTower } = await import('../src/render.js');
  const probe = { keys: 0 };
  setSpriteFactory((w, h) => {
    const props = {};
    const c = new Proxy({}, { get: (_, k) => (k in props ? props[k] : () => ({ addColorStop() {} })), set: (_, k, v) => { if (k === 'globalCompositeOperation' && v === 'source-in') probe.keys++; props[k] = v; return true; } });
    return { width: w, height: h, getContext: () => c };
  });
  const ctx = () => new Proxy({}, { get: (_, k) => (k === 'getTransform' ? () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }) : () => ({ addColorStop() {} })), set: () => true });
  return { probe, render, drawTower, ctx, done: () => setSpriteFactory() };
}

test('B-280 Randfall: Nacht-Look-Kosmetik (ui.night) im Normalmodus auf dem Ring zeigt den Randschein, auf anderen Karten nicht', async () => {
  const h = await haloProbe();
  try {
    for (const [mapId, want] of [['race', true], ['meadow', false], ['graveyard', false]]) {
      h.probe.keys = 0;
      const s = createGame({ mapId, mode: 'normal' });
      buildTower(s, 'cannon', 8, 4);
      h.render(h.ctx(), s, { night: true });
      assert.equal(h.probe.keys > 0, want, `${mapId} mit Nacht-Look: Halo ${want ? 'erwartet' : 'verboten'}`);
    }
  } finally { h.done(); }
});

test('B-280 Randfall: Halo-Zustand endet mit dem Bild (Turm-Symbol im HUD, danach andere Karte ohne Halo)', async () => {
  const h = await haloProbe();
  try {
    const s = createGame({ mapId: 'race', mode: 'nightmare' });
    buildTower(s, 'arrow', 8, 4);
    h.render(h.ctx(), s, {});
    assert.ok(h.probe.keys > 0, 'Halo im Ring-Albtraum');
    h.probe.keys = 0;
    h.drawTower(h.ctx(), { type: 'cannon', x: 20, y: 20, level: 1, cooldown: 0, angle: 0 }, false); // wie main.js Bau-Symbol
    assert.equal(h.probe.keys, 0, 'HUD-Turmsymbol nach dem Bild ohne Halo');
    const m = createGame({ mapId: 'meadow', mode: 'nightmare' });
    buildTower(m, 'cannon', 8, 4);
    spawnEnemy(m, 'grunt');
    h.render(h.ctx(), m, {});
    assert.equal(h.probe.keys, 0, 'Kartenwechsel Ring -> Wiese: kein Halo');
  } finally { h.done(); }
});

test('B-280 Randfall: Turm-Stufen 1-3 und goldene Türme bekommen je eigenen Halo, je Schlüssel einmal gebaut', async () => {
  const { upgradeTower } = await import('../src/game.js');
  const h = await haloProbe();
  try {
    const s = createGame({ mapId: 'race', mode: 'nightmare' });
    s.gold = 1e6;
    const t = buildTower(s, 'cannon', 8, 4);
    const id = (t && t.id) ?? s.towers.at(-1).id;
    const counts = [];
    for (let lvl = 1; lvl <= 3; lvl++) {
      h.probe.keys = 0;
      h.render(h.ctx(), s, {});
      counts.push(h.probe.keys);
      h.probe.keys = 0;
      h.render(h.ctx(), s, {});
      assert.equal(h.probe.keys, 0, `Stufe ${lvl}: zweites Bild baut keinen Halo`);
      if (lvl < 3) { upgradeTower(s, id); s.effects = []; } // ohne Aufstiegs-Effekt sofort neue Figur
    }
    assert.equal(s.towers.find((x) => x.id === id).level, 3, 'Stufe 3 erreicht');
    assert.ok(counts.every((n) => n > 0), `jede Stufe baut neuen Halo (${counts})`);
    h.probe.keys = 0;
    h.render(h.ctx(), s, { goldTowers: true });
    assert.ok(h.probe.keys > 0, 'goldener Turm: eigener Halo');
  } finally { h.done(); }
});

// B-282: Gegner im Stollen werden nicht gezeichnet (auch keine Lebensleiste); kurz vor dem Austritt glühen die Augen des
// Ausgangstors (Bauvorlage Karte-Bergwerk: ersetzt den Staub des grauen Baus; Optik-Zähltest umgestellt: Glow-Kreis + 2 Augen)
test('Render: versteckter Gegner (Tunnel) wird nicht gezeichnet, Augen am Ausgang glühen', async () => {
  const { render } = await import('../src/render.js?tunnel');
  const { TUNNEL, TUNNEL_STYLE } = await import('../src/config.js');
  const s = createGame({ mapId: 'mine' });
  const drawCount = (ui = {}) => { const m = mockCtx({}); render(m.ctx, s, ui); assert.equal(m.depth, 0); return m.counts; };
  const empty = drawCount();
  const e = spawnEnemy(s, 'grunt', 1, 0);
  e.hp = 5; // verletzt: sichtbar mit Lebensleiste
  e.dist = 5 * TILE;
  e.x = 5 * TILE; e.y = 2.5 * TILE;
  const shown = drawCount();
  const total = (c) => Object.values(c).reduce((a, b) => a + b, 0);
  assert.ok(total(shown) > total(empty), 'sichtbarer Gegner wird gezeichnet');
  const a = s.tunnels[0][0];
  e.dist = a.from + 2 * TILE; // mitten im Stollen, weit vom Ausgang
  e.hidden = true;
  assert.deepEqual(drawCount(), empty, 'im Stollen: nichts gezeichnet');
  e.dist = a.to - e.speed * TILE * TUNNEL.warnTime * 0.5; // kurz vor dem Austritt: Augen glühen (ein Glow-Kreis, zwei Augen)
  const eyes = drawCount();
  // B-283: dazu 6 Staubkreise und der Schein der Helmlampe (Optik-Zähltest, Entwurf des designers): 1 + 6 + 1 Kreise
  assert.equal(eyes.arc, (empty.arc || 0) + 1 + TUNNEL_STYLE.puffs.length + 1, 'Glow, Staub und Helmlampe am Ausgang');
  assert.equal(eyes.fillRect, (empty.fillRect || 0) + 2, 'zwei leuchtende Augen');
  e.dist = a.to - e.speed * TILE * TUNNEL.warnTime * 2; // noch weit vor dem Austritt: keine Augen
  assert.deepEqual(drawCount(), empty, 'ohne Warnung leuchtet nichts');
});

// B-283: Staubwolken aus dem Mund und harte Helmlampe nur am warnenden Ausgang; reduced motion: stehende Wolke, Lampe hell
test('Render: Bergwerk-Tor puffst Staub und Helmlampe flackert nur bei Warnung, reduced motion steht', async () => {
  const { render } = await import('../src/render.js?tunnel-puff');
  const { TUNNEL, TUNNEL_STYLE: S } = await import('../src/config.js');
  const s = createGame({ mapId: 'mine' });
  const e = spawnEnemy(s, 'grunt', 1, 1); // Weg 1: Ausgang (4,10)
  const t = s.tunnels[1][0];
  e.hidden = true;
  const arcs = (ui) => {
    const out = [];
    const m = mockCtx({});
    const ctx = new Proxy(m.ctx, { get: (o, k) => (k === 'arc' ? (...a) => { out.push([...a.slice(0, 3), o.globalAlpha]); return o.arc(...a); } : o[k]) });
    render(ctx, s, ui);
    return out;
  };
  const near = (x, y) => (q) => Math.abs(q[0] - x) < 1e-6 && Math.abs(q[1] - y) < 1e-6;
  const lamp = near(t.exit.x + S.lamp[0], t.exit.y + S.lamp[1]);
  e.dist = t.to - e.speed * TILE * TUNNEL.warnTime * 2; // weit vor dem Austritt: nichts
  assert.ok(!arcs({ reducedMotion: true }).some(lamp), 'ohne Warnung keine Helmlampe');
  e.dist = t.to - e.speed * TILE * TUNNEL.warnTime * 0.5;
  const r = arcs({ reducedMotion: true });
  assert.deepEqual(r.filter(lamp).map((q) => [q[2], q[3]]), [[S.lampR, S.lampFlicker[0]]], 'Lampe hell');
  for (const [dx, dy, rad] of S.puffs) {
    assert.deepEqual(r.filter(near(t.exit.x + dx, t.exit.y + dy)).map((q) => [q[2], q[3]]), [[rad, S.puffStill]], `Staub ${dx},${dy} steht`);
  }
  assert.deepEqual([S.puffPeriod, S.puffShift, S.puffScale, S.lampPeriod, S.lampSteps], [1.1, [0, 0.35, 0.7], [0.4, 1.5], 0.45, 3]);
});

// B-283: Profilkopf am Eingang (9,7) im Takt: Schub (Auge, Lampe, Staub), dann Ruhe; reduced motion ruhig; Ausgänge nur bei Warnung
test('Render: Bergwerk-Eingangstor im Takt mit Pausen, reduced motion ruhig, Ausgänge nur bei Warnung', async () => {
  const { render, entryBurst } = await import('../src/render.js?tunnel-entry');
  const { TUNNEL, TUNNEL_STYLE: S } = await import('../src/config.js');
  const E = S.entry;
  assert.deepEqual([E.cycle, E.burst, E.fade], [6, 1.8, 0.2]);
  // Stärke: weich ein (0 -> 1 in fade s), voll, weich aus, dann Pause bis zum nächsten Zyklus
  assert.equal(entryBurst(0), 0);
  assert.ok(Math.abs(entryBurst(0.1) - 0.5) < 1e-9);
  assert.equal(entryBurst(0.9), 1);
  assert.ok(Math.abs(entryBurst(1.7) - 0.5) < 1e-9);
  for (const t of [1.8, 3, 5.9]) assert.ok(entryBurst(t) < 1e-9, `Pause bei ${t} s`);
  assert.equal(entryBurst(6.9), 1, 'nächster Zyklus');
  const s = createGame({ mapId: 'mine' });
  const t = s.tunnels[0][0];
  const draw = (sec, reducedMotion = false) => {
    const arcs = [], rects = [];
    const m = mockCtx({});
    const ctx = new Proxy(m.ctx, { get: (o, k) => (k === 'arc' ? (...a) => { arcs.push([...a.slice(0, 3), o.globalAlpha]); return o.arc(...a); }
      : k === 'fillRect' ? (...a) => { rects.push(a); return o.fillRect(...a); } : o[k]) });
    const orig = performance.now;
    performance.now = () => sec * 1000;
    try { render(ctx, s, { reducedMotion }); } finally { performance.now = orig; }
    return { arcs, rects };
  };
  const near = (x, y) => (q) => Math.abs(q[0] - x) < 1e-6 && Math.abs(q[1] - y) < 1e-6;
  const eye = (r, w, g) => r.rects.some(([x, y, a, b]) => x === w.x + g.eyes[0][0] && y === w.y + g.eyes[0][1] && a === g.eyeSize[0] && b === g.eyeSize[1]);
  const lamp = (r) => r.arcs.some(near(t.entry.x + E.lamp[0], t.entry.y + E.lamp[1]));
  const dust = (r) => E.puffs.filter(([dx, dy]) => r.arcs.some(near(t.entry.x + dx, t.entry.y + dy))).length;
  // Im Schub (ohne Gegner): Auge glüht, Lampe, 6 Staubkreise
  const on = draw(6 * 100 + 0.9);
  assert.ok(eye(on, t.entry, E) && lamp(on) && dust(on) === E.puffs.length, 'Schub: Auge, Lampe, Staub');
  assert.ok(E.puffs.every(([dx]) => dx < 0), 'Staub kommt links aus dem Mund (Stollen nach Westen)');
  // Pause und reduced motion: Tor ruhig wie im Bild
  for (const r of [draw(6 * 100 + 4), draw(6 * 100 + 0.9, true)]) assert.ok(!eye(r, t.entry, E) && !lamp(r) && dust(r) === 0, 'ruhig');
  // Ausgänge: ohne Warnung ruhig, mit Warnung an (4,10)
  const exits = s.tunnels.flat().map((x) => x.exit);
  for (const x of exits) assert.ok(!eye(on, x, { eyes: S.eyes, eyeSize: S.eyeSize }), 'Ausgang ohne Warnung ruhig');
  const e = spawnEnemy(s, 'grunt', 1, 1);
  const down = s.tunnels[1][0];
  e.dist = down.to - e.speed * TILE * TUNNEL.warnTime * 0.5;
  e.hidden = true;
  assert.ok(eye(draw(6 * 100 + 4, true), down.exit, { eyes: S.eyes, eyeSize: S.eyeSize }), 'warnender Ausgang an, auch in der Eingangs-Pause');
});

// B-282: Augen leuchten am richtigen Ausgang (Lage aus TUNNEL_STYLE.eyes relativ zur Kachelmitte), flackern in 2 Stufen,
// bei reduced motion dauerhaft hell
test('Render: Bergwerk-Augen am richtigen Ausgang, Flackern 2 Stufen, reduced motion hell', async () => {
  const { render } = await import('../src/render.js?tunnel-eyes');
  const { TUNNEL, TUNNEL_STYLE: S } = await import('../src/config.js');
  const s = createGame({ mapId: 'mine' });
  const e = spawnEnemy(s, 'grunt', 1, 1); // Weg 1: Ausgang (4,10)
  const t = s.tunnels[1][0];
  e.dist = t.to - e.speed * TILE * TUNNEL.warnTime * 0.5;
  e.hidden = true;
  const rects = (ui) => {
    const out = [];
    const m = mockCtx({});
    const ctx = new Proxy(m.ctx, { get: (o, k) => (k === 'fillRect' ? (...a) => { out.push([...a, o.globalAlpha]); return o.fillRect(...a); } : o[k]) });
    render(ctx, s, ui);
    return out.filter(([, , w, h]) => w === S.eyeSize[0] && h === S.eyeSize[1]);
  };
  const r = rects({ reducedMotion: true });
  assert.deepEqual(r.map(([x, y]) => [x, y]), S.eyes.map(([dx, dy]) => [t.exit.x + dx, t.exit.y + dy]), 'Augen am Ausgang (4,10)');
  assert.ok(r.every((x) => x[4] === S.eyeFlicker[0]), 'reduced motion: dauerhaft hell');
  assert.deepEqual(S.eyeFlicker, [1, 0.25]);
  assert.equal(S.eyePeriod, TUNNEL.warnTime);
});

// B-287b: Albtraum-Bergwerk: Warnung am Ausgang mit Staub nm-mine-dust (ink-Kontur), Grubenlaterne dieses Tors gold-light
// (Glow r 30, Körper), nur am warnenden Ausgang; ohne Warnung und im Normal-Look keine gelbe Laterne
test('B-287b Render: Albtraum-Bergwerk warnt mit Staub nm-mine-dust und gelber Laterne nur am warnenden Ausgang', async () => {
  const { render } = await import('../src/render.js?tunnel-nm');
  const { TUNNEL, TUNNEL_STYLE: S } = await import('../src/config.js');
  const { nightmareOf } = await import('../src/nm-maps/index.js');
  const lamps = nightmareOf('mine').gateLamps;
  const run = (mode, warn) => {
    const s = createGame({ mapId: 'mine', mode });
    const e = spawnEnemy(s, 'grunt', 1, 1); // Weg 1: Ausgang (4,10)
    const t = s.tunnels[1][0];
    e.hidden = true;
    e.dist = t.to - e.speed * TILE * TUNNEL.warnTime * (warn ? 0.5 : 2);
    const arcs = [], rects = [];
    const m = mockCtx({});
    const ctx = new Proxy(m.ctx, { get: (o, k) => (k === 'arc' ? (...a) => { arcs.push([...a.slice(0, 3), o.fillStyle]); return o.arc(...a); }
      : k === 'fillRect' ? (...a) => { rects.push([...a, o.fillStyle]); return o.fillRect(...a); } : o[k]) });
    render(ctx, s, { reducedMotion: true });
    return { arcs, rects, t };
  };
  const near = (x, y) => (q) => Math.abs(q[0] - x) < 1e-6 && Math.abs(q[1] - y) < 1e-6;
  const [warned, other] = [lamps[2], lamps[1]]; // Laterne am Ausgang (4,10) bzw. (16,7)
  const { arcs, rects, t } = run('nightmare', true);
  for (const [dx, dy] of S.puffs) assert.deepEqual(arcs.filter(near(t.exit.x + dx, t.exit.y + dy)).map((q) => q[3]), [S.nightmare.puffFill], `Staub ${dx},${dy}`);
  assert.equal(S.nightmare.puffFill, '#c8c0d8'); // nm-mine-dust
  assert.deepEqual(arcs.filter(near(warned[0], warned[1] - 4)).map((q) => q[2]), [S.nightmare.lampR], 'Glow r 30 an der Laterne des Ausgangs');
  assert.ok(rects.some((q) => near(warned[0] - 3.5, warned[1] - 9)(q) && q[4] === S.lampColor), 'Körper gold-light');
  assert.ok(!arcs.some(near(other[0], other[1] - 4)) && !rects.some(near(other[0] - 3.5, other[1] - 9)), 'anderer Ausgang bleibt grün');
  const calm = run('nightmare', false);
  assert.ok(!calm.arcs.some(near(warned[0], warned[1] - 4)) && !calm.rects.some(near(warned[0] - 3.5, warned[1] - 9)), 'ohne Warnung keine gelbe Laterne');
  const normal = run('normal', true);
  assert.ok(!normal.arcs.some(near(warned[0], warned[1] - 4)), 'Normal-Look ohne Grubenlaterne');
  assert.ok(normal.arcs.filter(near(normal.t.exit.x + S.puffs[0][0], normal.t.exit.y + S.puffs[0][1])).every((q) => q[3] === S.puffFill), 'Normal: Staub wie bisher');
});

// ---------- B-289: Pirateninseln (gemalte Szene, Hai, Strudel, Kringel) ----------
// Regel 2: früher Zähltest der grauen H/S-Platzhalter, jetzt "Figuren statt Platzhalter" (Bauvorlage Karte-Pirateninseln.md)
test('B-289 Pirateninseln: Hai, Strudel und Kringel über dem Boden statt grauer Platzhalter, andere Karten ohne', async () => {
  const { render } = await import('../src/render.js?b289');
  const { WATER_STYLE, PIRATE_MOTION } = await import('../src/config.js');
  const { PIRATES_CURLS } = await import('../src/scenes/pirates-scene.js');
  const s = createGame({ mapId: 'pirates' });
  const m = logCtx();
  render(m.ctx, s, {});
  assert.equal(m.calls.filter(([k]) => k === 'fillText').length, 0, 'keine Buchstaben-Platzhalter');
  assert.ok(m.calls.some(([k, v]) => k === '=fillStyle' && v === WATER_STYLE.water), 'Rückfall beim Laden: Wasser flach');
  const at = (x, y) => m.calls.some(([k, a, b]) => k === 'translate' && Math.abs(a - x) < 1e-6 && Math.abs(b - y) < 1e-6);
  assert.ok(at(...PIRATE_MOTION.whirl.anchor), 'Strudel am Anker');
  assert.ok(m.calls.some(([k, a, b]) => k === 'translate' && a === PIRATE_MOTION.shark.anchor[0] && Math.abs(b - PIRATE_MOTION.shark.anchor[1]) <= PIRATE_MOTION.shark.bob + 1e-6), 'Hai am Anker, wippt höchstens bob');
  const curls = m.calls.filter(([k, a, b]) => k === 'translate' && PIRATES_CURLS.some(([x, y]) => b === y && a >= x - 1e-6 && a <= x + PIRATE_MOTION.curl.swing + 1e-6));
  assert.ok(curls.length >= PIRATES_CURLS.length, 'jeder Kringel');
  // reduced motion: Anfangslage (Hai genau am Anker, Kringel genau an ihrer Stelle)
  const r = logCtx();
  render(r.ctx, createGame({ mapId: 'pirates' }), { reducedMotion: true });
  assert.ok(r.calls.some(([k, a, b]) => k === 'translate' && a === PIRATE_MOTION.shark.anchor[0] && b === PIRATE_MOTION.shark.anchor[1]), 'Hai still');
  for (const [x, y] of PIRATES_CURLS) assert.ok(r.calls.some(([k, a, b]) => k === 'translate' && a === x && b === y), `Kringel ${x},${y} still`);
  // andere Karten: keine Gefahren und keine Piraten-Figuren
  for (const id of Object.keys(MAPS)) if (!MAPS[id].islands) assert.equal(MAPS[id].hazards, undefined, id);
  const o = logCtx();
  render(o.ctx, createGame({ mapId: 'meadow' }), {});
  assert.ok(!o.calls.some(([k, a, b]) => k === 'translate' && a === PIRATE_MOTION.shark.anchor[0] && Math.abs(b - PIRATE_MOTION.shark.anchor[1]) <= PIRATE_MOTION.shark.bob), 'Wiese ohne Hai');
});

test('B-289 Hai-Biss: Ereignis sharkBite -> Hai springt zum Gegner (Höhepunkt beim Zuschnappen, Maul davor offen) und zurück, größer gezeichnet; reduced motion ohne Sprung', async () => {
  const { sharkBiteOf, render } = await import('../src/render.js?b289bite');
  const { sharkPose, biteOpen } = await import('../src/painted-pirates.js');
  const { PIRATE_MOTION, FRAME_MARGIN } = await import('../src/config.js');
  const S = PIRATE_MOTION.shark;
  assert.equal(sharkBiteOf({ effects: [] }), null);
  const snap = MAPS.pirates.hazards.find((h) => h.kind === 'shark').snapDelay;
  const bite = sharkBiteOf({ effects: [{ kind: 'sharkBite', x: 330, y: 420, snap, ttl: S.biteLife - snap, max: S.biteLife }] });
  assert.ok(Math.abs(bite.t - snap) < 1e-9 && bite.life === S.biteLife);
  const [x, y] = sharkPose(0, false, bite);
  assert.ok(Math.abs(x - (330 + FRAME_MARGIN)) < 1e-9 && Math.abs(y - (420 + FRAME_MARGIN + S.biteDy)) < 1e-9, 'Zuschnappen: am Gegner');
  assert.deepEqual(sharkPose(0, false, { ...bite, t: 0 }), S.anchor, 'Start am Ruheplatz');
  assert.deepEqual(sharkPose(0, false, { ...bite, t: S.biteLife }), S.anchor, 'Ende am Ruheplatz');
  assert.deepEqual(sharkPose(0, true, bite), S.anchor, 'reduced: kein Sprung');
  // Maul offen kurz vor dem Zuschnappen, sonst zu (auch reduced)
  assert.equal(biteOpen({ ...bite, t: snap - S.openLead / 2 }), true);
  assert.equal(biteOpen({ ...bite, t: snap }), false, 'nach dem Zuschnappen normale Figur');
  assert.equal(biteOpen({ ...bite, t: 0.01 }), false, 'Aufstieg mit normaler Figur');
  assert.equal(biteOpen({ ...bite, t: snap - S.openLead / 2 }, true), false);
  // Ruhe: Hai (vergrößert, auch ganz oben gewippt) bleibt unter Zeile 10 (Brücke und Weg)
  const { parseFigure, boxOf } = await import('../src/svg-figure.js');
  const { PIRATES_SHARK } = await import('../src/scenes/pirates-scene.js');
  const top = S.anchor[1] - S.bob + boxOf(parseFigure(PIRATES_SHARK).all)[1] * S.scale;
  assert.ok(S.scale > 1 && top >= FRAME_MARGIN + 11 * TILE, `Oberkante ${top} unter der Brücke`);
  // render zeichnet den Hai während des Bisses über dem Gegner, skaliert
  const s = createGame({ mapId: 'pirates' });
  s.effects.push({ kind: 'sharkBite', x: 330, y: 420, snap, ttl: S.biteLife - snap, max: S.biteLife });
  const m = logCtx();
  render(m.ctx, s, {});
  assert.ok(m.calls.some(([k, a, b]) => k === 'translate' && Math.abs(a - (330 + FRAME_MARGIN)) < 1e-6 && Math.abs(b - (420 + FRAME_MARGIN + S.biteDy)) < 1e-6));
  assert.ok(m.calls.some(([k, a, b]) => k === 'scale' && a === S.scale && b === S.scale));
});

// ---------- B-311c: Weltkarte ----------
import fsWorld from 'node:fs';
import { parseFigure as parseWorld } from '../src/svg-figure.js';
import { drawWorldBase, drawWorldFx, worldArt } from '../src/render-world.js';
import { worldView, worldLayout } from '../src/world-view.js';

const WORLD_DIR = new URL('../docs/design/export/weltkarte/', import.meta.url);
const worldFiles = [...fsWorld.readdirSync(WORLD_DIR).filter((f) => f.endsWith('.svg')), ...fsWorld.readdirSync(new URL('orte/', WORLD_DIR)).map((f) => `orte/${f}`)];
const finiteEls = (els) => els.every((e) => e.box.every(Number.isFinite));

test('B-311c parseFigure liest Szene, Delta und jede orte/*.svg ohne NaN', () => {
  assert.ok(worldFiles.includes('weltkarte-scene.svg') && worldFiles.includes('weltkarte-akt2-delta.svg'));
  for (const f of worldFiles) {
    const els = parseWorld(fsWorld.readFileSync(new URL(f, WORLD_DIR), 'utf8')).all;
    assert.ok(els.length > 0 && finiteEls(els), f);
  }
  const delta = parseWorld(fsWorld.readFileSync(new URL('weltkarte-akt2-delta.svg', WORLD_DIR), 'utf8')).groups.map((g) => g.name);
  for (const part of ['props-nacht', 'wash', 'lichter', 'fluch']) assert.ok(delta.includes(part), part);
});

test('B-311c Datenmodul world-scene: Anzahl Elemente wie im Export (Generator nachgezogen), alle endlich', () => {
  const art = worldArt();
  const count = (f) => parseWorld(fsWorld.readFileSync(new URL(f, WORLD_DIR), 'utf8')).all.length;
  assert.equal(art.scene.length, count('weltkarte-scene.svg'));
  assert.equal(art.places.meadow.length, count('orte/meadow.svg'));
  assert.equal(art.clouds.ice.length, count('nebel-ice.svg'));
  assert.equal(art.ways.length, 7);
  for (const els of [art.scene, ...Object.values(art.places), ...Object.values(art.clouds), ...Object.values(art.haze), ...art.anims.map((a) => a.els)]) assert.ok(finiteEls(els));
});

test('B-311c Weltkarte zeichnen: save/restore ausgeglichen; reduced motion steht still', () => {
  const view = worldView({ maps: { meadow: { bestWave: 20, stars: 2 } } });
  const L = worldLayout(1280, 800);
  const base = mockCtx();
  drawWorldBase(base.ctx, L, view);
  assert.equal(base.depth, 0);
  const calls = (t, reduced) => {
    const log = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { log.push(`${String(k)}:${a.join(',')}`); return { addColorStop() {} }; }, set: (_, k, v) => { log.push(`${String(k)}=${v}`); return true; } });
    drawWorldFx(ctx, L, view, t, { reduced });
    return log;
  };
  assert.deepEqual(calls(1, true), calls(17, true));
  assert.notDeepEqual(calls(1, false), calls(17, false));
  const fx = mockCtx();
  drawWorldFx(fx.ctx, L, view, 3);
  assert.equal(fx.depth, 0);
});

test('B-311c Akt II zeichnen: save/restore ausgeglichen; reduced motion steht still (Drache ohne Feuer)', () => {
  const view = worldView({ maps: { meadow: { bestWave: 20, stars: 3 }, ice: { bestWave: 20, stars: 3 } }, nightmare: { meadow: { bestWave: 20, badge: 1 } } }, { act: 2 });
  const L = worldLayout(1280, 800);
  const calls = (t, reduced) => {
    const log = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { log.push(`${String(k)}:${a.join(',')}`); return { addColorStop() {} }; }, set: (_, k, v) => { if (typeof v !== 'object') log.push(`${String(k)}=${v}`); return true; } });
    drawWorldFx(ctx, L, view, t, { reduced });
    return log;
  };
  assert.deepEqual(calls(2, true), calls(17, true));
  assert.ok(calls(2, false).some((c) => c.startsWith('createRadialGradient')), 'Feuerstoß bei t = 2 s');
  assert.ok(!calls(2, true).some((c) => c.startsWith('createRadialGradient')));
  const m = mockCtx();
  drawWorldBase(m.ctx, L, view);
  drawWorldFx(m.ctx, L, view, 2);
  assert.equal(m.depth, 0);
});

// ---------- B-313: Erststart-Hinweis ----------
import { drawTowerHint, TOWER_HINT_TEXT } from '../src/render.js';
import { towerHintTile } from '../src/hud.js';
import { createGame as hintGame, canBuild as hintCanBuild } from '../src/game.js';
import { MAPS as HINT_MAPS } from '../src/config.js';

test('B-313 Bauplatz des Hinweises ist auf jeder Karte frei und direkt am Weg', () => {
  for (const mapId of Object.keys(HINT_MAPS)) {
    const state = hintGame({ mapId });
    const { col, row } = towerHintTile(state);
    assert.ok(hintCanBuild(state, col, row).ok, mapId);
    assert.ok([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([c, r]) => state.blocked.has(`${col + c},${row + r}`)), mapId);
  }
});

test('B-313 Hinweis zeichnen: Text, save/restore ausgeglichen, reduced motion ohne Pulsieren', () => {
  const state = hintGame();
  const calls = (time, reducedMotion) => {
    const log = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { log.push(`${String(k)}:${a.join(',')}`); }, set: () => true });
    drawTowerHint(ctx, state, { reducedMotion }, time);
    return log;
  };
  assert.ok(calls(0, false).some((c) => c.startsWith(`fillText:${TOWER_HINT_TEXT}`)));
  assert.notDeepEqual(calls(0, false), calls(0.7, false));
  assert.deepEqual(calls(0, true), calls(0.7, true));
  const m = mockCtx();
  drawTowerHint(m.ctx, state, {});
  assert.equal(m.depth, 0);
});

test('B-315 Schleier: eigene Ebene, schwach und vor den Miniaturen aufgetragen; ohne Canvas-Fabrik kein Fehler', () => {
  const L = worldLayout(1280, 800);
  const draw = (view, makeCanvas) => {
    const log = [];
    const ctx = new Proxy({}, { get: (_, k) => (...a) => { log.push(String(k)); return { addColorStop() {} }; }, set: (_, k, v) => { log.push(`${String(k)}=${v}`); return true; } });
    drawWorldBase(ctx, L, view, 1, makeCanvas);
    return log;
  };
  const layer = mockCtx();
  const make = () => ({ getContext: () => layer.ctx });
  const log = draw(worldView({ maps: { meadow: { bestWave: 1, stars: 0 } } }), make);
  const at = log.indexOf('drawImage');
  assert.ok(at > 0 && log.slice(at).includes('fill'), 'Miniaturen liegen darüber');
  assert.ok(log.slice(0, at).includes(`globalAlpha=${WORLD_VEIL.alpha}`));
  assert.ok(WORLD_VEIL.alpha <= 0.14);
  assert.equal(layer.depth, 0);
  assert.equal(layer.counts.createRadialGradient, WORLD_ROUTE_ALL.length, 'je Ort eine Ellipse: Schleier oder Freiräumen');
  assert.equal(layer.props.globalCompositeOperation, 'destination-out');
  assert.ok(!draw(worldView({ maps: {} }, { act: 2 }), make).includes('drawImage'), 'Akt II ohne Schleier');
  assert.doesNotThrow(() => draw(worldView({ maps: {} }), null));
  assert.doesNotThrow(() => draw(worldView({ maps: {} }), undefined));
});
import { WORLD_VIEW as WORLD_CFG, WORLD_ROUTE as WORLD_ROUTE_ALL } from '../src/config.js';
const WORLD_VEIL = WORLD_CFG.veil;


test('Manta Bay: beim Laden ruhige Wasserfläche statt grauem Ersatzweg, bei Ladefehler Ersatzzeichnung', async () => {
  const { loadingFill } = await import('../src/render.js');
  assert.match(loadingFill('manta', 'loading'), /^#/);
  assert.equal(loadingFill('manta', 'failed'), null);
  assert.equal(loadingFill('manta', 'ready'), null);
  assert.equal(loadingFill('race', 'loading'), null);
});

// ---------- B-326: Manta Bay im Albtraum ----------
test('B-326 Manta-Nacht: ohne Sonnenlicht, mit Neon-Manta, ohne NaN; Bootslicht an 20 Booten', async () => {
  const { buildPaintedSvg } = await import('../src/render-painted.js');
  const N = await import('../src/painted-manta-nacht.js');
  const s = createGame({ mapId: 'manta', mode: 'nightmare' });
  const svg = buildPaintedSvg(s, { look: 'nightmare', ext: { l: 220, t: 90, r: 220, b: 90 } });
  assert.doesNotMatch(svg, /url\(#p-sun\)/);
  assert.match(svg, /id="neon-manta"/);
  assert.doesNotMatch(svg, /NaN|undefined/);
  const tag = N.nachtFarben(buildPaintedSvg(createGame({ mapId: 'manta' })));
  assert.equal(N.mitBootslicht(tag + N.GALA.map(N.galaYacht).join('')).count, 20);
  // Spiel: Bewegliches und schwenkende Kegel fehlen im Standbild und liegen für die Bewegung bereit
  const split = { sprites: [], top: '', defs: '', shared: '' };
  const bild = buildPaintedSvg(s, { look: 'nightmare', split });
  assert.doesNotMatch(bild, /class="mb-anim"|NaN|undefined/);
  assert.equal(split.night.kegel.length, 2);
  assert.equal(split.sprites.filter((sp) => sp.svg.includes('mb-anim')).length, split.sprites.length);
  for (const teil of ['shadow', 'open', 'hell', 'licht']) assert.doesNotMatch(split.night[teil], /NaN|undefined/, teil);
});

test('B-326 Bewegung: reduced motion steht still (Blitze aus), höchstens 124 Figuren je Frame', async () => {
  const { drawMantaNacht, nachtFigur, kegelWinkel } = await import('../src/painted-manta-motion.js');
  const N = await import('../src/painted-manta-nacht.js');
  const plaetze = N.figurenPlaetze();
  const figs = Object.fromEntries(Object.keys(N.FIGUREN).map((n) => [n, { r: 16, canvas: {} }]));
  const view = { x: -700, y: -300, w: 2600, h: 1500 };
  const zeichne = (t, reduced) => {
    const calls = [];
    drawMantaNacht({ drawImage: (_, ...a) => calls.push(a), globalAlpha: 1 }, { figs, kegel: [], ...plaetze }, view, t, reduced);
    return calls;
  };
  for (let t = 0; t < 8; t += 0.05) assert.ok(zeichne(t, false).length <= 124);
  assert.deepEqual(zeichne(0.01, true), zeichne(3.3, true));
  for (let t = 0; t < 3; t += 0.01) assert.equal(nachtFigur('blitz', t, true).alpha, 0);
  assert.deepEqual(nachtFigur('firework', 1.7, true), { alpha: 0.7, scale: 0.8 });
  const k = N.KEGEL.find((x) => x.sweep);
  assert.equal(kegelWinkel(k, 2, true), 0);
  assert.equal(kegelWinkel(k, 0), -k.sweep);
});

test('B-334: Bau-Vorschau zeichnet goldene Wegkacheln und Plakette "<n> Wegfelder"', async () => {
  const { COVERAGE_PREVIEW: C } = await import('../src/config.js');
  const { coveredPathTiles } = await import('../src/game.js');
  const { render } = await import('../src/render.js?abdeckung');
  const s = createGame({ mapId: 'meadow' });
  const [col, row] = freeTileNearPath(s);
  const n = coveredPathTiles(s, col, row, TOWER_TYPES.cannon.range).length;
  assert.ok(n > 1);
  const draw = (ui) => {
    const texts = [];
    let gold = 0;
    const m = mockCtx();
    const spy = new Proxy(m.ctx, { get(t, k) {
      if (k === 'fillText') return (txt) => texts.push(txt);
      if (k === 'roundRect') return (...a) => { if (m.props.fillStyle === C.tileFill) gold++; };
      if (k === 'fillText') return (txt) => texts.push(txt);
      if (k === 'measureText') return (txt) => ({ width: txt.length * 8 });
      return t[k];
    }, set(t, k, v) { t[k] = v; return true; } });
    render(spy, s, ui);
    return { texts, gold };
  };
  const on = draw({ buildType: 'cannon', hover: { col, row, ok: true } });
  assert.equal(on.gold, n, 'eine Goldkachel je Wegfeld');
  assert.ok(on.texts.includes(C.textMany(n)), 'Plakette mit Zahl');
  const off = draw({ hover: { col, row, ok: true } });
  assert.equal(off.gold, 0);
  assert.ok(!off.texts.some((t) => String(t).includes('Wegfeld')));
  assert.ok(!draw({ buildType: 'cannon', hover: { col, row, ok: false } }).texts.some((t) => String(t).includes('Wegfeld')), 'ungültig: keine Plakette');
  assert.equal(C.textOne, '1 Wegfeld');
});

test('B-334: Plakette weicht bei Turm in Reihe 0 unter den Reichweitenkreis aus', async () => {
  const { COVERAGE_PREVIEW: C, TOWER_TYPES: T, TILE: TL } = await import('../src/config.js');
  const { render } = await import('../src/render.js?abdeckung0');
  const s = createGame({ mapId: 'meadow' });
  const boxes = [];
  const m = mockCtx();
  const spy = new Proxy(m.ctx, { get(t, k) {
    if (k === 'roundRect') return (...a) => { if (m.props.fillStyle === C.plaqueFill) boxes.push(a); };
    if (k === 'measureText') return (txt) => ({ width: txt.length * 8 });
    return t[k];
  }, set(t, k, v) { t[k] = v; return true; } });
  render(spy, s, { buildType: 'cannon', hover: { col: 4, row: 0, ok: true } });
  assert.equal(boxes.length, 1);
  assert.ok(boxes[0][1] >= (0.5 * TL) + T.cannon.range * TL, 'Plakette unterhalb des Kreises');
});

test('B-334: Plakette liegt bei offenem Ringmenü außerhalb des Ringradius', async () => {
  const { COVERAGE_PREVIEW: C, TILE: TL } = await import('../src/config.js');
  const { render } = await import('../src/render.js?abdeckung-ring');
  const s = createGame({ mapId: 'meadow' });
  const ringArea = { x: 4.5 * TL, y: 0.5 * TL + 60, r: 150 }; // Ring größer als die Kanonen-Reichweite, nach unten geschoben
  const boxes = [];
  const m = mockCtx();
  const spy = new Proxy(m.ctx, { get(t, k) {
    if (k === 'roundRect') return (...a) => { if (m.props.fillStyle === C.plaqueFill) boxes.push(a); };
    if (k === 'measureText') return (txt) => ({ width: txt.length * 8 });
    return t[k];
  }, set(t, k, v) { t[k] = v; return true; } });
  render(spy, s, { ring: { col: 4, row: 0 }, ringPreview: 'cannon', ringArea });
  assert.equal(boxes.length, 1);
  const [l, t, w, h] = boxes[0];
  const d = Math.hypot(Math.max(l - ringArea.x, 0, ringArea.x - (l + w)), Math.max(t - ringArea.y, 0, ringArea.y - (t + h)));
  assert.ok(d >= ringArea.r, 'Plakette außerhalb des Rings');
});

test('B-334 (tester): veraltetes ringArea ohne offenen Ring wird ignoriert, Plakette bleibt im Feld (alle Ecken)', async () => {
  const { COVERAGE_PREVIEW: C, WIDTH: W, HEIGHT: H, COLS: CO, ROWS: RO } = await import('../src/config.js');
  const { render } = await import('../src/render.js?abdeckung-ecken');
  const s = createGame({ mapId: 'meadow' });
  for (const [col, row] of [[0, 0], [CO - 1, 0], [0, RO - 1], [CO - 1, RO - 1]]) {
    const boxes = [];
    const m = mockCtx();
    const spy = new Proxy(m.ctx, { get(t, k) {
      if (k === 'roundRect') return (...a) => { if (m.props.fillStyle === C.plaqueFill) boxes.push(a); };
      if (k === 'measureText') return (txt) => ({ width: txt.length * 8 });
      return t[k];
    }, set(t, k, v) { t[k] = v; return true; } });
    render(spy, s, { buildType: 'cannon', hover: { col, row, ok: true }, ringArea: { x: 0, y: 0, r: 2000 } });
    assert.equal(boxes.length, 1, `Ecke ${col},${row}`);
    const [l, t, w, h] = boxes[0];
    assert.ok(l >= 0 && t >= 0 && l + w <= W && t + h <= H, `Plakette im Feld bei ${col},${row}`);
  }
});

// ---------- B-366b Teil 2: Glühwürmchen, Zierwimpel, Mondlicht ----------
test('B-366b: Zierwimpel sitzt auf der Turmspitze jedes Turmtyps und folgt der Farbwahl', async () => {
  const { drawPennant } = await import('../src/render-daily.js');
  const { towerTop } = await import('../src/render-towers.js');
  const { PENNANT_COLORS } = await import('../src/config.js');
  for (const type of Object.keys(TOWER_TYPES)) for (const level of [1, 3]) {
    const t = { type, x: 200, y: 200 };
    const [x, y] = towerTop(t, level);
    assert.equal(x, 200);
    assert.ok(y < 200 && y > 200 - 3 * TILE, `${type} ${level}: Spitze über der Kachelmitte (${y})`);
    const { ctx, props } = mockCtx();
    const fills = [];
    const c = new Proxy(ctx, { get: (o, k) => (k === 'fill' ? () => fills.push(props.fillStyle) : o[k]), set: (o, k, v) => { o[k] = v; return true; } });
    drawPennant(c, t, level, 'blau', 1, false);
    assert.deepEqual(fills, [PENNANT_COLORS.blau.color]);
  }
});

test('B-366b: Glühwürmchen: Anzahl, Handy halbiert, reduced = Standbild, nie ohne Turm', async () => {
  const { drawTowerFireflies, fireflyCount, fireflyPose, drawWorldFireflies, drawMoonlight } = await import('../src/render-daily.js');
  const { DAILY_FX } = await import('../src/config.js');
  assert.equal(fireflyCount(10, false), 10);
  assert.equal(fireflyCount(10, true), 10 * DAILY_FX.fireflies.compactFactor);
  assert.equal(fireflyCount(0, true), 0);
  const towers = [{ x: 100, y: 100 }, { x: 300, y: 200 }];
  const run = (opts, time = 3) => { const m = mockCtx(); drawTowerFireflies(m.ctx, towers, time, opts); return m.counts.arc ?? 0; };
  assert.equal(run({}), 20, 'je Glühwürmchen Schein und Kern');
  assert.equal(run({ compact: true }), 10);
  const none = mockCtx(); drawTowerFireflies(none.ctx, [], 1); assert.equal(none.counts.arc ?? 0, 0);
  const a = fireflyPose(2, 1, true, {}), b = fireflyPose(2, 9, true, {});
  assert.deepEqual(a, b, 'reduced: gleiche Lage zu jeder Zeit');
  assert.equal(a.alpha, DAILY_FX.fireflies.still);
  const w = mockCtx(); drawWorldFireflies(w.ctx, [[10, 10]], 1, { reduced: true }); assert.equal(w.counts.arc, 16);
  const m = mockCtx(); drawMoonlight(m.ctx, 800, 600, [[5, 5], [9, 9]], 1); assert.equal(m.counts.fillRect, 1, 'eine Tönung, kein Abdunkeln'); assert.equal(m.counts.arc, 2);
  assert.ok(DAILY_FX.moon.tintAlpha <= 0.12);
});

test('B-366b: drawFigures zeichnet Wimpel und Glühwürmchen nur bei aktiver Belohnung', async () => {
  const { render } = await import('../src/render.js');
  const s = createGame({ mapId: 'meadow' });
  const [c, r] = freeTileNearPath(s);
  buildTower(s, 'arrow', c, r);
  const count = (ui) => { const m = mockCtx(); render(m.ctx, s, ui); return m.counts.arc ?? 0; };
  const base = count({});
  assert.ok(count({ fireflies: true }) >= base + 20);
  const m1 = mockCtx(); render(m1.ctx, s, {});
  const m2 = mockCtx(); render(m2.ctx, s, { pennant: 'gold' });
  assert.ok((m2.counts.quadraticCurveTo ?? 0) > (m1.counts.quadraticCurveTo ?? 0), 'Wimpel nur mit Farbwahl');
});

// B-362: Pfadmerkmal Stufe 3 (Fußring + Chip A/B), Stufe 1-2 nichts
test('B-362: Stufe 3 zeichnet Fußring und Chip A/B in Pfadfarbe, Stufe 2 nichts', async () => {
  const { drawTowerFigure, drawTowerBadge } = await import('../src/render-towers.js');
  const run = (t, level) => {
    const m = mockCtx();
    const rec = { ring: [], text: [] };
    let ring = false;
    const ctx = new Proxy(m.ctx, {
      get: (o, k) => (typeof o[k] === 'function' ? (...a) => {
        if (k === 'ellipse') ring = a[2] === FIGURE_STYLE.branch.ring.rx;
        if (k === 'stroke' && ring) rec.ring.push(m.props.strokeStyle);
        if (k === 'restore') ring = false;
        if (k === 'fillText') rec.text.push(a[0]);
        return o[k](...a);
      } : o[k]),
      set: (o, k, v) => { o[k] = v; return true; },
    });
    ctx.canvas = { width: 100, height: 100 };
    drawTowerFigure(ctx, t, 0, 0, false, level);
    drawTowerBadge(ctx, t, level);
    return rec;
  };
  const B = FIGURE_STYLE.branch;
  for (const type of ['arrow', 'cannon', 'frost', 'sniper', 'lightning']) {
    const base = { type, x: 100, y: 100, level: 3, cooldown: 0, angle: 0 };
    const a = run({ ...base, branch: 'a' }, 3), b = run({ ...base, branch: 'b' }, 3), lo = run({ ...base, level: 2 }, 2);
    assert.deepEqual(a.ring.length, 2, `${type}: Fußring A (Kontur + Farbe)`);
    assert.equal(a.ring[1], B.colorA);
    assert.equal(b.ring[1], B.colors[type]);
    assert.deepEqual(a.text, ['3', 'A']);
    assert.deepEqual(b.text, ['3', 'B']);
    assert.deepEqual(lo.ring, []);
    assert.deepEqual(lo.text, ['2']);
  }
});

// B-362 Schritt 3: Pfad B hat je Turm eine eigene Stufe-3-Figur (statt Figur + Aufsatz); Pfad A bleibt die heutige Figur
test('B-362: Pfad B zeichnet seine eigene Figur nur an Stufe 3 B; A bleibt; reduced motion und gelähmt behalten sie', async () => {
  const { drawTowerFigure } = await import('../src/render-towers.js');
  const { towerFigure, towerBranchFig } = await import('../src/figures.js');
  // Merkmal je Typ: Füllfarbe, die nur in der B-Figur vorkommt
  const mark = { arrow: '#8bd22f', cannon: '#ff6a4a', frost: '#8fd8f2', sniper: '#6fe6e0', lightning: '#d6dae2' };
  const fills = (t, level, reduced = false) => {
    const m = mockCtx();
    const seen = new Set();
    const ctx = new Proxy(m.ctx, {
      get: (o, k) => (typeof o[k] === 'function' ? (...a) => {
        if (k === 'fill' && typeof m.props.fillStyle === 'string') seen.add(m.props.fillStyle.toLowerCase());
        return o[k](...a);
      } : o[k]),
      set: (o, k, v) => { o[k] = v; return true; },
    });
    ctx.canvas = { width: 100, height: 100 };
    drawTowerFigure(ctx, t, 0, 1.3, reduced, level);
    assert.equal(m.depth, 0, 'save/restore ausgewogen');
    return seen;
  };
  for (const type of Object.keys(mark)) {
    const base = { type, x: 100, y: 100, level: 3, cooldown: 0, angle: -0.5 };
    assert.equal(fills({ ...base, branch: 'b' }, 3).has(mark[type]), true, `${type}: B zeigt die eigene Figur`);
    assert.equal(fills({ ...base, branch: 'b' }, 3, true).has(mark[type]), true, `${type}: reduced motion: Figur bleibt`);
    assert.equal(fills({ ...base, branch: 'b', stunned: 2 }, 3).has(mark[type]), true, `${type}: gelähmt: Figur bleibt`);
    assert.equal(fills({ ...base, branch: 'a' }, 3).has(mark[type]), false, `${type}: A ohne B-Figur`);
    assert.equal(fills({ ...base, branch: undefined }, 3).has(mark[type]), false, `${type}: ohne Pfad wie A`);
    assert.equal(fills({ ...base, level: 2, branch: 'b' }, 2).has(mark[type]), false, `${type}: Stufe 2 ohne B-Figur`);
    // Figur-Schlüssel: A unverändert (TOWER_SVG3), B eigene
    const fa = towerFigure(type, 3, FIGURE_STYLE.trim), fb = towerFigure(type, 3, FIGURE_STYLE.trim, 'b');
    assert.notEqual(fa, fb);
    assert.equal(fa.branch, null);
    assert.equal(fb.branch, 'b');
    assert.equal(towerFigure(type, 3, FIGURE_STYLE.trim, 'b'), fb, 'zwischengespeichert');
    assert.equal(towerFigure(type, 2, FIGURE_STYLE.trim, 'b').branch, null, 'Stufe 2 ignoriert den Pfad');
    assert.equal(towerBranchFig({ type, branch: 'b' }, 3), 'b');
    assert.equal(towerBranchFig({ type, branch: 'a' }, 3), null);
    assert.equal(towerBranchFig({ type, branch: 'b' }, 2), null);
  }
  assert.equal(towerBranchFig({ type: 'arrow', branch: 'b' }, 3), 'b');
});

test('B-362: Pfad B Turmbild bleibt in Größe und Grenzen (Breite höchstens 2,5 Kacheln samt Kontur, Fuß wie Stufe 1 und 2, Maßstab je Pfad)', async () => {
  const { towerFigure } = await import('../src/figures.js');
  const { towerScaleOf } = await import('../src/render-towers.js');
  for (const type of ['arrow', 'cannon', 'frost', 'sniper', 'lightning']) {
    const f = towerFigure(type, 3, FIGURE_STYLE.trim, 'b');
    const k = towerScaleOf(type, 3, 'b');
    assert.ok(Math.abs(towerScaleOf(type, 3) - FIGURE_STYLE.towerScale3[type] * TILE / FIGURE_STYLE.unit) < 1e-9, `${type}: A behält seinen Maßstab`);
    assert.ok(Math.abs(k - FIGURE_STYLE.towerScale3b[type] * TILE / FIGURE_STYLE.unit) < 1e-9);
    assert.deepEqual([f.w, f.h], [90, 112], `${type}: Box 90 x 112`);
    const [x0, y0, x1, y1] = f.box;
    assert.ok((x1 - x0) * k <= 2.5 * TILE, `${type}: Breite ${(x1 - x0) * k}`);
    assert.ok(y1 - f.h <= 9, `${type}: Fuß: nur Schatten und Kontur unter dem Fußpunkt (${y1 - f.h})`);
    assert.ok(y0 >= -6, `${type}: Spitze nicht weit über dem Bild (${y0})`);
    assert.ok((f.h - y0) * k <= 2.6 * TILE, `${type}: Höhe ${(f.h - y0) * k}`);
    assert.ok((f.h - y0) * k >= 1.4 * TILE, `${type}: nicht zu klein`);
  }
  // Pivot/Mündung der Kanone und der Lanze
  const c = towerFigure('cannon', 3, FIGURE_STYLE.trim, 'b'), s = towerFigure('sniper', 3, FIGURE_STYLE.trim, 'b');
  assert.deepEqual([c.pivot, c.muzzle], [[58, 76], [4, 56]]);
  assert.deepEqual([s.pivot, s.muzzle], [[47, 72], [78, 6]]);
  assert.ok(c.turn.length > 0 && s.turn.length > 0 && c.follow.includes('glow') && s.follow.includes('tip'));
  // Ruhewinkel der Lanze = Richtung Drehpunkt -> Mündung
  assert.ok(Math.abs(Math.atan2(6 - 72, 78 - 47) - FIGURE_STYLE.lanceB.rest) < 1e-3);
});

test('B-362: Lanze schwenkt nur nach oben, Mündung und Spiegelung folgen; Belagerungskanone blickt zum Ziel', async () => {
  const { lanceAim, towerMuzzle, figurePoint } = await import('../src/render-towers.js');
  const L = FIGURE_STYLE.lanceB;
  for (const a of [0, 0.5, 1.4, 2.6, Math.PI, -0.3, -1.6, -3, 7, NaN]) for (const flip of [1, -1]) {
    const v = lanceAim(a, flip);
    assert.ok(v >= L.min - 1e-9 && v <= L.max + 1e-9, `Winkel ${a}/${flip} -> ${v}`);
  }
  assert.ok(Math.abs(lanceAim(-0.8, 1) - -0.8) < 1e-9, 'innerhalb: unverändert');
  assert.equal(lanceAim(0.5, 1), L.max, 'Ziel schräg unten rechts: waagerecht');
  assert.ok(Math.abs(lanceAim(Math.PI - 0.5, -1) - L.max) < 1e-9, 'gespiegelt gleich');
  // Mündung: höher als der Drehpunkt, auf der Seite des Ziels
  const pv = [0, 0];
  const t = { type: 'sniper', x: 200, y: 200, level: 3, branch: 'b', angle: -0.6 };
  figurePoint(t, 3, 47, 72, pv);
  const mR = towerMuzzle(t, 3);
  assert.ok(mR[0] > pv[0] && mR[1] < pv[1], 'Ziel rechts oben');
  const mL = towerMuzzle({ ...t, angle: Math.PI + 0.6 }, 3);
  figurePoint({ ...t, angle: Math.PI + 0.6 }, 3, 47, 72, pv);
  assert.ok(mL[0] < pv[0] && mL[1] < pv[1], 'Ziel links oben');
  const mDown = towerMuzzle({ ...t, angle: 1.2 }, 3);
  figurePoint({ ...t, angle: 1.2 }, 3, 47, 72, pv);
  assert.ok(mDown[1] <= pv[1], 'Lanze zeigt nie unter den Drehpunkt');
  // Kanone B: Rohr zeigt im Bild nach links, Figur spiegelt, wenn das Ziel rechts liegt
  const c = { type: 'cannon', x: 200, y: 200, level: 3, branch: 'b', angle: 0 };
  const right = towerMuzzle(c, 3), left = towerMuzzle({ ...c, angle: Math.PI }, 3);
  assert.ok(right[0] > c.x && left[0] < c.x, 'Mündung auf der Seite des Ziels');
  // Pfad A der Kanone ändert sich nicht
  assert.equal(towerMuzzle({ ...c, branch: 'a' }, 3)[0], towerMuzzle({ ...c, branch: 'a', angle: Math.PI }, 3)[0]);
});

test('B-362: Pfad B Rohr und Lanze schlagen beim Schuss zurück, Mündungsfeuer an der Mündung', async () => {
  const { drawTowerFigure } = await import('../src/render-towers.js');
  const tr = (t, shot) => {
    const m = mockCtx();
    const rec = [];
    const ctx = new Proxy(m.ctx, {
      get: (o, k) => (typeof o[k] === 'function' ? (...a) => { if (k === 'translate') rec.push(a.map((v) => +v.toFixed(3)).join(',')); return o[k](...a); } : o[k]),
      set: (o, k, v) => { o[k] = v; return true; },
    });
    ctx.canvas = { width: 100, height: 100 };
    drawTowerFigure(ctx, t, shot, 0, false, 3);
    return rec.join('|');
  };
  for (const type of ['cannon', 'sniper']) {
    const t = { type, x: 100, y: 100, level: 3, branch: 'b', angle: -0.6, cooldown: 0 };
    assert.notEqual(tr(t, 1), tr(t, 0), `${type}: Rückstoß verschiebt das Teil`);
    assert.equal(tr(t, 1), tr(t, 1));
    assert.equal(tr({ ...t, stunned: 2 }, 1), tr({ ...t, stunned: 2 }, 0), `${type}: gelähmt ohne Rückstoß`);
  }
});

test('B-362: Pfad B Aufsatz entfällt: kein render-branch mehr, Figur braucht keine Teilchen aus dem Budget', async () => {
  const { drawTowerFigure } = await import('../src/render-towers.js');
  const { beginMasterFx, masterBudgetLeft } = await import('../src/render-master.js');
  const { MASTER_FX } = await import('../src/config.js');
  const m = mockCtx();
  m.ctx.canvas = { width: 100, height: 100 };
  beginMasterFx({ towers: [], enemies: [] });
  for (let i = 0; i < 20; i++) drawTowerFigure(m.ctx, { type: ['arrow', 'cannon', 'frost', 'sniper', 'lightning'][i % 5], x: 100 + i, y: 100, level: 3, branch: 'b', angle: 0.3, cooldown: 0 }, 0.5, 0.7, false, 3);
  assert.equal(masterBudgetLeft(), MASTER_FX.maxParticles, '20 Türme B verbrauchen kein Teilchen-Budget');
  assert.equal(m.depth, 0);
  assert.equal(MASTER_FX.branch.over, undefined);
});

// ---------- Akt III: Figuren der Karawanenrast ----------
// Kontext, der jeden Aufruf mit Argumenten mitschreibt
function recordingCtx() {
  const calls = [];
  const ctx = new Proxy({}, {
    get: (o, k) => (k in o ? o[k] : (...a) => { calls.push([k, ...a]); return k.startsWith('create') ? { addColorStop() {} } : undefined; }),
    set: (o, k, v) => { calls.push(['set', k, v]); o[k] = v; return true; },
  });
  return { ctx, calls };
}
test('Akt III: jede neue Figur hat Elemente, auch eingefroren; Zustandsbilder unterscheiden sich', async () => {
  const { enemyFigure } = await import('../src/figures.js');
  const keys = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'zyklop', 'medusa'];
  for (const key of keys) for (const frozen of [false, true]) assert.ok(enemyFigure(key, frozen).els.length > 0, `${key} ${frozen}`);
  assert.ok(enemyFigure('hoplit', true).shell, 'Hoplit: Eis-Überzug, nicht der Goblin-Eisentwurf');
  for (const key of ['minotaur', 'zyklop', 'medusa']) assert.notEqual(enemyFigure(key, false, 1).els.length + enemyFigure(key, false, 1).w, enemyFigure(key, false).els.length + enemyFigure(key, false).w, key);
  assert.deepEqual(enemyFigure('medusa', false).live.map((g) => g.name).filter((n) => n.startsWith('schlange')).length, 7);
});

test('Akt III: Karawanenrast zeichnet ihre Besetzung, andere Karten weiter den Goblin; Namen in Vorschau, Banner und Leiste', async () => {
  const { createGame, spawnEnemy } = await import('../src/game.js');
  const { drawEnemy } = await import('../src/render-enemies.js');
  const { wavePreviewText, waveWarningView, wavePlaqueView, bossBarViews } = await import('../src/hud.js');
  const { MAPS, MAX_WAVES, waveLooks } = await import('../src/config.js');
  const drawn = (mapId, type) => {
    const s = createGame({ mapId });
    const e = spawnEnemy(s, type, 1);
    const { ctx, calls } = recordingCtx();
    drawEnemy(ctx, e, 0.1, s.path, true);
    return { e, calls: JSON.stringify(calls) };
  };
  assert.equal(drawn('caravan', 'grunt').e.look, 'hoplit');
  assert.equal(drawn('meadow', 'grunt').e.look, undefined);
  assert.notEqual(drawn('caravan', 'grunt').calls, drawn('meadow', 'grunt').calls);

  const forbidden = /Goblin|Flitzer|Troll|Oger|Schildträger/;
  for (let w = 1; w <= MAX_WAVES; w++) {
    for (let seed = 0; seed < 8; seed++) {
      const s = createGame({ mapId: 'caravan', seed });
      s.wave = w - 1;
      const text = `${wavePreviewText(s)} ${JSON.stringify(wavePlaqueView(s))} ${JSON.stringify(waveWarningView(s))}`;
      assert.doesNotMatch(text, forbidden, `Welle ${w}`);
      for (const [look, n] of Object.entries(waveLooks(w, 'caravan', s.modifiers, seed))) {
        if (look === 'hoplit') assert.ok(text.includes(`${n}× Hoplit`), `Welle ${w}: ${look}`);
      }
    }
  }
  for (const entry of MAPS.caravan.horde.pool) assert.doesNotMatch(`${entry.name} ${entry.tip}`, forbidden);
  const s = createGame({ mapId: 'caravan' });
  spawnEnemy(s, 'boss', 5);
  spawnEnemy(s, 'medusa', 15);
  assert.deepEqual(bossBarViews(s).map((v) => [v.name, v.figure]), [['Medusa', 'medusa'], ['Zyklop', 'zyklop']]);
});

test('Akt III: bewegte Endbosse, Sturm, versteinerter Turm und Blickstrahl zeichnen ohne Fehler; reduziert steht alles', async () => {
  const { createGame, spawnEnemy } = await import('../src/game.js');
  const { drawEnemy } = await import('../src/render-enemies.js');
  const { drawStoneSign, drawPetrifyBeam, drawPetrifiedTower } = await import('../src/render-akt3.js');
  const s = createGame({ mapId: 'caravan' });
  for (const type of ['boss', 'medusa', 'minotaur']) {
    const e = spawnEnemy(s, type, 5);
    Object.assign(e, { charging: true, chargeAt: 1, castAt: 1 });
    for (const reduced of [false, true]) {
      const at = (t) => { const { ctx, calls } = recordingCtx(); drawEnemy(ctx, e, t, s.path, reduced); return JSON.stringify(calls); };
      assert.ok(at(3).length > 100, type);
      assert.equal(at(3.1) === at(3.4), reduced, `${type} reduced=${reduced}`);
    }
  }
  const tower = { x: 100, y: 100, petrified: true, petrifiedAt: 1 };
  const { ctx, calls } = recordingCtx();
  let painted = 0;
  drawPetrifiedTower(ctx, tower, '1', () => painted++);
  drawStoneSign(ctx, tower, 1.05);
  drawPetrifyBeam(ctx, { x: 100, y: 100, fromX: 200, fromY: 120, ttl: 0.4, max: 0.7 });
  assert.equal(painted, 1);
  assert.ok(calls.length > 20);
});

test('Akt III: Medusa zeigt während der Unverwundbarkeit die Schild-Kugel', async () => {
  const { createGame, spawnEnemy } = await import('../src/game.js');
  const { drawEnemy } = await import('../src/render-enemies.js');
  const { ENEMY_STYLE } = await import('../src/config.js');
  const s = createGame({ mapId: 'caravan' });
  const e = spawnEnemy(s, 'medusa', 15);
  const shielded = () => {
    const { ctx, calls } = recordingCtx();
    drawEnemy(ctx, e, 1, s.path, false);
    return calls.some(([k, p, v]) => k === 'set' && p === 'strokeStyle' && v === ENEMY_STYLE.necro.shieldColor);
  };
  assert.equal(shielded(), false);
  e.shieldUntil = 3;
  assert.equal(shielded(), true);
});

test('Akt III: Schild-Kreis der Amazone nur mit intakter Rüstung; Medusa-Ansage je Ereignis einmal; Schriftzug', async () => {
  const { createGame, spawnEnemy } = await import('../src/game.js');
  const { drawEnemy } = await import('../src/render-enemies.js');
  const { drawStoneLabel } = await import('../src/render-akt3.js');
  const { medusaNotice } = await import('../src/hud.js');
  const { ENEMY_STYLE, AKT3_STYLE } = await import('../src/config.js');
  const ring = (mapId, broken) => {
    const s = createGame({ mapId });
    const e = spawnEnemy(s, 'shielded', 10);
    if (broken) e.armorBrokenUntil = 9;
    const { ctx, calls } = recordingCtx();
    drawEnemy(ctx, e, 1, s.path, false);
    return calls.some(([k, p, v]) => k === 'set' && p === 'strokeStyle' && v === ENEMY_STYLE.necro.shieldColor);
  };
  assert.equal(ring('caravan', false), true);
  assert.equal(ring('caravan', true), false);
  assert.equal(ring('meadow', false), false);

  const s = createGame({ mapId: 'caravan' });
  const seen = new WeakSet();
  assert.equal(medusaNotice(s, seen), null);
  s.enemies.push(spawnEnemy(createGame({ mapId: 'caravan' }), 'medusa', 15));
  assert.equal(medusaNotice(s, seen), AKT3_STYLE.notice.appear);
  assert.equal(medusaNotice(s, seen), null);
  s.effects.push({ kind: 'petrify', ttl: 1, max: 1 });
  assert.equal(medusaNotice(s, seen), AKT3_STYLE.notice.petrify);
  assert.equal(medusaNotice(s, seen), null);

  for (const reduced of [false, true]) {
    const { ctx, calls } = recordingCtx();
    drawStoneLabel(ctx, { x: 100, y: 200, petrifiedAt: 1 }, 1.05, reduced);
    assert.ok(calls.some(([k, text]) => k === 'fillText' && text === 'Versteinert!'));
    assert.equal(calls.some(([k, x]) => k === 'scale' && x > 1), !reduced);
  }
});

test('Versunkene Hallen: Szene und Figuren parsen ohne NaN', () => {
  const els = [...parseFigure(HALLS_SCENE).all, ...Object.values(hallsFigures()).flatMap((f) => f.els)];
  assert.ok(els.length > 1500);
  for (const el of els) assert.ok((el.box || []).every(Number.isFinite), el.d || el.tag);
});

test('Versunkene Hallen: Augen offen und fünf Perlen nur bei voller Schale, Wasser wächst mit dem Füllstand', () => {
  assert.deepEqual([hallsBowlLook(0.6).open, hallsBowlLook(0.6).pearls], [false, 3]);
  assert.deepEqual([hallsBowlLook(1).open, hallsBowlLook(1).pearls], [true, 5]);
  assert.equal(hallsBowlLook(0).waterScale, 0);
  assert.ok(hallsBowlLook(0.2).waterScale < hallsBowlLook(0.9).waterScale);
});

test('Versunkene Hallen: beim Guss ist am Ende der ganze Steg nass, danach trocknet er', () => {
  const bowl = { from: 100, to: 1000, pour: { t: 1, front: 100 } };
  const full = wetStretch(bowl, 500, 0.999);
  assert.deepEqual([full.from, full.to], [100, 1000]);
  assert.equal(wetStretch(bowl, 500, 0.05).from, null); // erst nur der Film am Treffpunkt
  assert.ok(wetStretch(bowl, 500, 2).alpha < 1);
  assert.equal(wetStretch(bowl, 500, 5), null);
  assert.equal(wetStretch(bowl, 500, 0.6, true), null); // reduced motion: nur kurz
});

test('Versunkene Hallen: Bewegung zeichnet Guss und Nachlauf ohne Fehler, auch reduced, compact und im Rand', () => {
  const s = createGame({ mapId: 'hallen', seed: 1 });
  {
    const bad = [];
    const ctx = new Proxy({}, {
      get: (t, k) => t[k] ?? ((...a) => { if (a.some((v) => Number.isNaN(v))) bad.push(k); return { addColorStop() {} }; }),
      set: (t, k, v) => { t[k] = v; return true; },
    });
    assert.equal(pourBowl(s, 0).ok, true);
    for (let i = 0; i < 80; i++) {
      update(s, 0.05);
      drawHallsMotion(ctx, s, i * 0.05, i % 2 === 0, i % 3 === 0, i % 5 === 0);
      drawHallsOver(ctx, s, i * 0.05, i % 2 === 0);
    }
    assert.deepEqual(bad, []);
  }
});

test('Versunkene Hallen: Zeiger ist über einem Turm durchscheinend', () => {
  assert.equal(pointerAlpha([], 470, 148), HALLS_MOTION.pointer.alpha);
  assert.equal(pointerAlpha([{ col: 10, row: 3 }], 470, 148), HALLS_MOTION.pointer.covered);
});

// ---------- Windkreis (B-399) ----------
const windGame = () => { Object.assign(MAPS, DRAFT_MAPS); return createGame({ mapId: 'windkreis', seed: 1 }); };
const windNames = (parts) => parts.filter((p) => p[0] === 'fig').map((p) => p[1]);
const windVeils = (parts) => parts.filter((p) => p[0] === 'veil').map((p) => p[1]);

test('Windkreis: Szene und Figuren parsen vollständig ohne NaN', () => {
  const els = parseFigure(WIND_SCENE).all;
  assert.equal(els.length, (WIND_SCENE.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length);
  for (const el of [...els, ...Object.values(windFigures()).flatMap((f) => f.els)]) assert.ok(el.box.every(Number.isFinite), el.d || el.tag);
});

test('Windkreis: Windschleier liefert Punkte ohne NaN, auch am Anfang und Ende', () => {
  for (const half of Object.values(windHalves()).flat()) {
    for (const d of [0, 60, 400, half.L.at(-1) + 50]) {
      const v = veil(half.P, half.L, d, WIND_MOTION.veil.len, WIND_MOTION.veil.width, 1);
      for (const list of [v.outer, v.mid, v.core, v.f1, v.f2, v.dust, [v.head]]) assert.ok(list.flat().every(Number.isFinite));
    }
  }
});

test('Windkreis: je Wind nur dessen Schleier, die ruhende Hälfte nur ruht-*', () => {
  const s = windGame();
  for (const [side, other] of [['a', 'b'], ['b', 'a']]) {
    s.wind.side = side === 'a' ? 0 : 1;
    const parts = windParts(windView(s), 3);
    assert.deepEqual(new Set(windVeils(parts).map((v) => v.half)), new Set([side]));
    const names = windNames(parts);
    assert.ok(names.includes(`glanz-${side}`) && names.includes(`ruht-${other}`));
    assert.ok(!names.includes(`glanz-${other}`) && !names.includes(`ruht-${side}`));
  }
});

test('Windkreis: Ruhe, Countdown, Drehen und Ansage wählen ihre Figuren', () => {
  const s = windGame();
  const runes = (names) => names.filter((n) => n.startsWith('rune-')).length;
  let names = windNames(windParts(windView(s), 1));
  assert.ok(!names.includes('bereit-ring') && names.includes('stern') && names.includes('fuchs'));
  assert.equal(runes(names), 6);
  assert.ok(!names.some((n) => n.startsWith('anemor')));
  s.waveActive = true;
  s.wind.queue = [WIND.fill / 2]; // halbe Zeit bis zum Dreh: 3 von 6 Runen
  names = windNames(windParts(windView(s), 1));
  assert.ok(!names.includes('bereit-ring') && !names.includes('stern'));
  assert.equal(runes(names), 3);
  assert.deepEqual(names.filter((n) => n.startsWith('aura-')), ['aura-gross']);
  s.wind.turnedAt = s.time;
  s.time += 0.9;
  let parts = windParts(windView(s), 1);
  names = windNames(parts);
  assert.ok(['runenbild', 'spirale', 'anemor', 'fuchs-wach'].every((n) => names.includes(n)));
  assert.deepEqual(new Set(windVeils(parts).map((v) => v.half)), new Set(['a', 'b']));
  assert.ok(windVeils(parts).every((v) => v.rev === (v.half !== 'a')), 'ruhende Richtung läuft rückwärts');
  assert.equal(windView(s, true).turn, null, 'reduzierte Bewegung: kein Übergang');
  s.wind.turnedAt = null;
  s.waveActive = false;
  s.wave = WIND.plan[0].from - 1; // Pause vor Anemors Welle
  parts = windParts(windView(s), 1, { since: 1 });
  names = windNames(parts);
  assert.ok(names.includes('anemor-pustet') && names.includes('fuchs-wach') && names.includes('bereit-ring'));
  assert.ok(!windNames(windParts(windView(s), 1, { since: 60 })).includes('anemor-pustet'), 'in langer Pause gibt er den Bauplatz frei');
  assert.ok(windVeils(parts).some((v) => v.ghost && v.half === 'b'));
});

test('Windkreis: reduzierte Bewegung steht still; Zeichnen läuft in Canvas und Rand', () => {
  const s = windGame();
  const view = windView(s, true);
  assert.deepEqual(windParts(view, 1, { reduced: true }), windParts(view, 7, { reduced: true }));
  assert.ok(!windNames(windParts(view, 1, { reduced: true })).some((n) => ['funkel', 'rauch', 'lichtstaub'].includes(n)));
  for (const [side, wave] of [[false, 0], [true, 0], [false, 5]]) { // wave 5: Ansage mit Anemors Atem
    s.wave = wave;
    const { ctx, calls } = recordingCtx();
    drawWindMotion(ctx, s, 2, false, false, side);
    assert.ok(calls.length > 0);
    assert.equal(calls.filter(([k]) => k === 'save').length, calls.filter(([k]) => k === 'restore').length);
  }
});

// ---------- Orogas klopft (B-399) ----------
const orogasGame = () => { Object.assign(MAPS, DRAFT_MAPS); return createGame({ mapId: 'orogas', seed: 1 }); };

test('Orogas: Szene und Figuren parsen vollständig ohne NaN, Plätze kennen nur vorhandene Figuren', () => {
  const els = parseFigure(OROGAS_SCENE).all;
  assert.equal(els.length, (OROGAS_SCENE.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length);
  for (const el of [...els, ...Object.values(orogasFigures()).flatMap((f) => f.els)]) assert.ok(el.box.every(Number.isFinite), el.d || el.tag);
  for (const name of Object.values(OROGAS_POSITIONS.reihenfolge).flat()) assert.ok(orogasFigures()[name], name);
});

test('Orogas: je Riegelzahl die passenden Riegel am Tor, offen zeigt Orogas', () => {
  const s = orogasGame();
  for (const [wave, riegel] of [[0, 5], [4, 4], [8, 3], [12, 2], [16, 1], [20, 0]]) {
    s.wave = wave;
    const names = windNames(orogasParts(orogasView(s), 1));
    assert.equal(orogasView(s).riegel, riegel);
    assert.equal(names.filter((n) => n.startsWith('riegel-')).length, riegel);
    assert.equal(names.filter((n) => n.startsWith('liegt-')).length, 5 - riegel);
    assert.ok(names.includes(`tor-${riegel}`) && names.includes(`strahlen-${riegel}`));
    assert.equal(names.includes('gesicht'), riegel === 0);
  }
});

test('Orogas: bereit, klopfen und laden wählen ihre Teile; die Welle folgt der Spiel-Logik', () => {
  const s = orogasGame();
  const wave = () => orogasOverParts(orogasView(s), 1).find((p) => p[0] === 'wave');
  assert.ok(windNames(orogasParts(orogasView(s), 1)).includes('klopfstern'));
  assert.equal(wave(), undefined);
  knockGate(s);
  s.time += 0.5;
  assert.equal(wave()[1], (s.knock.reach * 0.5) / KNOCK.travel);
  const parts = orogasParts(orogasView(s), 1);
  assert.ok(windNames(parts).includes('staubwolke') && !windNames(parts).includes('klopfstern'));
  assert.ok(parts.some((p) => p[0] === 'load'));
  assert.ok(windNames(orogasOverParts(orogasView(s), 1)).includes('kiesel'), 'Kiesel hüpfen mit der Welle');
  s.time += 5;
  assert.equal(wave(), undefined);
});

test('Orogas: reduzierte Bewegung steht still ohne Welle und Staub; Zeichnen läuft in Canvas und Rand', () => {
  const s = orogasGame();
  knockGate(s);
  s.time += 0.4;
  const view = orogasView(s);
  assert.deepEqual(orogasParts(view, 1, { reduced: true }), orogasParts(view, 7, { reduced: true }));
  assert.ok(!windNames(orogasParts(view, 1, { reduced: true })).some((n) => ['staubwolke', 'kiesel', 'funkel'].includes(n)));
  assert.deepEqual(orogasOverParts(view, 1, { reduced: true }), []);
  for (const drawIt of [(ctx) => drawOrogasMotion(ctx, s, 2), (ctx) => drawOrogasMotion(ctx, s, 2, false, false, true), (ctx) => drawOrogasOver(ctx, s, 2)]) {
    const { ctx, calls } = recordingCtx();
    drawIt(ctx);
    assert.ok(calls.length > 0);
    assert.equal(calls.filter(([k]) => k === 'save').length, calls.filter(([k]) => k === 'restore').length);
  }
});

test('Orogas: stolpernde Gegner taumeln und tragen Sternchen', async () => {
  const { drawEnemy } = await import('../src/render-enemies.js');
  const s = orogasGame();
  const e = spawnEnemy(s, 'grunt', 1);
  Object.assign(e, { stumbleAt: 0, stumbleUntil: 1 });
  assert.notEqual(stumblePose(e, 0.2).tilt, 0);
  assert.deepEqual(stumblePose(e, 0.2, true), { tilt: 0, hop: 0 });
  const count = (time) => {
    const { ctx, calls } = recordingCtx();
    drawEnemy(ctx, e, time, s.path);
    return calls.length;
  };
  assert.ok(count(0.9) > count(1.1), 'danach ohne Zeichen');
});

test('Bauplatz-Marken: nur auf Karten mit buildMarks, während der Welle nur beim Bauen', async () => {
  const { render } = await import('../src/render.js');
  const { MAPS } = await import('../src/config.js');
  await import('../src/maps/index.js');
  const tiles = (mapId, waveActive, ui = {}) => {
    const s = createGame({ mapId });
    s.waveActive = waveActive;
    const m = mockCtx();
    render(m.ctx, s, ui);
    return m.counts.roundRect || 0;
  };
  const id = 'pruefung-der-fuenf';
  const calm = tiles(id, false);
  const wave = tiles(id, true);
  assert.ok(MAPS[id].buildMarks && calm - wave > 100, 'zwischen den Wellen sind die freien Kacheln markiert');
  assert.equal(tiles(id, true, { buildType: 'arrow' }), calm, 'beim Bauen auch während der Welle');
});
