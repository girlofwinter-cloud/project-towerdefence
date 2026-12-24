// Unit-Tests für Gegner-Animation und Effekte (enemy-fx.js, fx-system.js)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, update, buildTower, startWave } from '../src/game.js';

import { buildPath } from '../src/path.js';
import { WAYPOINTS, TILE, ENEMY_TYPES, TOWER_TYPES } from '../src/config.js';
import { walkPhase, animSpeedFactor, facingFor, facingFlip, facingTilt, WALK_RATE, TILT_MAX } from '../src/enemy-fx.js';
import { createFx, syncTime, spawnParticle, updateParticles, liveParticles, syncFx, shakeAmplitude, shakeOffset, triggerShake, bossEntryShake, bossEntryProgress, MAX_PARTICLES, MAX_STEP, SHAKE_COOLDOWN, SHAKE_MAX, SHAKE_DURATION, K_SPARK, K_SMOKE, K_COIN } from '../src/fx-system.js';
import { freeTileNearPath, recordEnemy, withoutRandom, enemyExtent, mockCtx } from './helpers.js';

// ---------- Gegner: Zeichnung und Animation (B-011) ----------

test('walkPhase: Wertebereich, Periodizitaet, Monotonie im Zyklus, Versatz durch id, Tempo ~ speedFactor', () => {
  for (let t = -3; t < 40; t += 0.37) {
    for (const id of [0, 1, 7, 123]) {
      const p = walkPhase(t, id, 1.3);
      assert.ok(p >= 0 && p < Math.PI * 2, `p=${p}`);
    }
  }
  const period = (Math.PI * 2) / (WALK_RATE * 1.7);
  assert.ok(Math.abs(walkPhase(2.5 + period, 4, 1.7) - walkPhase(2.5, 4, 1.7)) < 1e-9
    || Math.abs(Math.abs(walkPhase(2.5 + period, 4, 1.7) - walkPhase(2.5, 4, 1.7)) - Math.PI * 2) < 1e-9);
  // innerhalb eines Zyklus steigend (kleine Schritte ohne Ueberlauf)
  let prev = walkPhase(0, 0, 1);
  let wraps = 0;
  for (let t = 0.01; t < 1; t += 0.01) {
    const p = walkPhase(t, 0, 1);
    if (p < prev) wraps++; else assert.ok(p > prev);
    prev = p;
  }
  assert.ok(wraps <= 2);
  assert.notEqual(walkPhase(1, 1, 1), walkPhase(1, 2, 1), 'id verschiebt die Phase');
  // doppeltes Tempo -> doppelte Phasenaenderung (kleines dt)
  const d1 = walkPhase(0.05, 0, 1) - walkPhase(0, 0, 1);
  const d2 = walkPhase(0.05, 0, 2) - walkPhase(0, 0, 2);
  assert.ok(Math.abs(d2 - 2 * d1) < 1e-9);
});

test('animSpeedFactor: schnelle Gegner schneller, verlangsamte langsamer, fehlende Felder sicher', () => {
  const T = ENEMY_TYPES;
  const f = (type, slow) => animSpeedFactor({ speed: T[type].speed, slowUntil: slow ? 10 : 0, slowFactor: 0.5 }, 1);
  assert.ok(f('runner') > f('grunt') && f('grunt') > f('tank') && f('tank') > f('boss'));
  assert.ok(f('grunt', true) < f('grunt'));
  assert.ok(Math.abs(f('grunt', true) - f('grunt') * 0.5) < 1e-12);
  const bare = animSpeedFactor({}, 1);
  assert.ok(bare > 0 && Number.isFinite(bare));
});

test('facingFor/facingFlip/facingTilt: Richtung des Wegsegments, Spiegelung, Neigung', () => {
  const right = buildPath([[0, 0], [5, 0], [5, 4], [1, 4]], TILE);
  assert.equal(facingFor(right, 0), 0);
  assert.equal(facingFor(right, -5), 0, 'vor dem Start: erstes Segment');
  assert.equal(facingFor(right, 2 * TILE), 0);
  assert.ok(Math.abs(facingFor(right, 5 * TILE + 10) - Math.PI / 2) < 1e-12, 'abwaerts');
  assert.ok(Math.abs(Math.abs(facingFor(right, 9 * TILE + 10)) - Math.PI) < 1e-12, 'nach links');
  assert.ok(Math.abs(Math.abs(facingFor(right, 1e9)) - Math.PI) < 1e-12, 'hinter dem Ende: letztes Segment');
  const up = buildPath([[0, 4], [0, 0]], TILE);
  assert.ok(Math.abs(facingFor(up, 10) + Math.PI / 2) < 1e-12, 'aufwaerts');
  assert.equal(facingFor(null, 5), 0);
  assert.equal(facingFor({ segments: [] }, 5), 0);
  assert.equal(facingFlip(0), 1);
  assert.equal(facingFlip(Math.PI), -1);
  assert.equal(facingFlip(-Math.PI), -1);
  assert.equal(facingFlip(Math.PI / 2), 1);
  assert.equal(facingFlip(-Math.PI / 2), 1);
  assert.equal(facingTilt(0), 0);
  assert.ok(Math.abs(facingTilt(Math.PI / 2) - TILT_MAX) < 1e-12);
  assert.ok(Math.abs(facingTilt(-Math.PI / 2) + TILT_MAX) < 1e-12);
  // jedes Segment des echten Wegs liefert endliche Werte im Bereich
  const real = buildPath(WAYPOINTS, TILE);
  for (let d = 0; d < real.length; d += 7) {
    const a = facingFor(real, d);
    assert.ok(Number.isFinite(a) && Math.abs(facingTilt(a)) <= TILT_MAX + 1e-12);
  }
});

test('Gegner-Zeichnung: alle Typen und ein unbekannter ohne Fehler, ausgewogen, globalAlpha unveraendert', async () => {
  for (const type of ['grunt', 'runner', 'tank', 'boss', 'healer']) {
    for (const [slow, hp] of [[false, 10], [true, 10], [false, 3], [true, 0], [false, 10]]) {
      const r = await recordEnemy({ type, slowUntil: slow ? 99 : 0, hp });
      assert.equal(r.depth, 0, `${type}: save/restore`);
      assert.equal(r.props.globalAlpha, undefined, `${type}: globalAlpha`);
    }
  }
  // Gegner ohne dist/speed/slowFactor (wie im alten Render-Test) und ohne Weg
  const r = await recordEnemy({ type: 'grunt', dist: undefined, speed: undefined, slowFactor: undefined, slowUntil: 99 }, 1, null);
  assert.equal(r.depth, 0);
});

test('Gegner-Zeichnung: Typen unterscheiden sich, Boss ist am groessten', async () => {
  const prints = {};
  const extent = {};
  for (const type of ['grunt', 'runner', 'tank', 'boss', 'healer']) {
    const r = await recordEnemy({ type });
    prints[type] = r.print;
    extent[type] = Math.max(...r.figure.filter((p) => p.depth > 0).map((p) => Math.hypot(p.x - r.e.x, p.y - r.e.y) + p.ext)) / r.e.radius;
  }
  const keys = Object.keys(prints);
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) assert.notEqual(prints[keys[i]], prints[keys[j]], `${keys[i]} == ${keys[j]}`);
  // Boss (B-067, Flat-Pop) hat die laengste Zeichenspur (Krone, Keule, Aura)
  for (const type of keys) if (type !== 'boss') assert.ok(prints.boss.length > prints[type].length, `Boss-Spur nicht laenger als ${type}`);
  assert.ok(extent.boss > extent.grunt && extent.boss > 1.15, `Boss-Ausdehnung ${extent.boss}`);
  // Unbekannter Typ nutzt den Rueckfall (weiter zeichnen, nicht crashen)
  assert.ok(prints.healer.length > 0);
});

test('Gegner-Zeichnung: Animation ueber time, deterministisch, Tempo und id wirken', async () => {
  for (const type of ['grunt', 'runner', 'tank', 'boss']) {
    const a = await recordEnemy({ type }, 1.0);
    const a2 = await recordEnemy({ type }, 1.0);
    const b = await recordEnemy({ type }, 1.13);
    assert.equal(a.print, a2.print, `${type}: deterministisch`);
    assert.notEqual(a.print, b.print, `${type}: Animation aendert die Zeichnung`);
  }
  const id1 = await recordEnemy({ type: 'grunt', id: 1 }, 1.0);
  const id2 = await recordEnemy({ type: 'grunt', id: 2 }, 1.0);
  assert.notEqual(id1.print, id2.print, 'id verschiebt die Phase');
  // time wird nicht durch Echtzeit ersetzt
  const realNow = Date.now;
  Date.now = () => { throw new Error('Date.now im Zeichnen'); };
  try { await recordEnemy({ type: 'tank' }, 2); } finally { Date.now = realNow; }
});

test('Gegner-Zeichnung: Blick nach links spiegelt die Figur, senkrecht neigt sie', async () => {
  for (const type of ['grunt', 'runner', 'tank', 'boss']) {
    const r = await recordEnemy({ type, x: 200, y: 150 }, 0.8, buildPath([[0, 0], [5, 0]], TILE));
    const l = await recordEnemy({ type, x: 200, y: 150 }, 0.8, buildPath([[5, 0], [0, 0]], TILE));
    assert.ok(l.print.includes('scale:-1.00,1.00') && !r.print.includes('scale:-1.00,1.00'), `${type}: nur links gespiegelt`);
    const rf = r.figure.filter((p) => p.depth > 0);
    const lf = l.figure.filter((p) => p.depth > 0);
    assert.equal(rf.length, lf.length);
    let asym = 0;
    for (let i = 0; i < rf.length; i++) {
      assert.ok(Math.abs((rf[i].x - 200) + (lf[i].x - 200)) < 1e-6, `${type}: x nicht gespiegelt`);
      assert.ok(Math.abs(rf[i].y - lf[i].y) < 1e-6, `${type}: y muss gleich bleiben`);
      asym += Math.abs(rf[i].x - 200);
    }
    assert.ok(asym > 0);
    const down = await recordEnemy({ type }, 0.8, buildPath([[0, 0], [0, 5]], TILE));
    const up = await recordEnemy({ type }, 0.8, buildPath([[0, 5], [0, 0]], TILE));
    assert.notEqual(down.print, up.print, `${type}: auf/ab unterscheidbar`);
    assert.notEqual(down.print, r.print);
  }
});

// ---- Tester-Ergaenzungen B-011 (unabhaengig geprueft) ----
function plainCtx() {
  const props = {};
  const st = { depth: 0, minDepth: 0, fills: [], draws: 0 };
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop() {} });
      return (...a) => {
        if (k === 'save') st.depth++;
        if (k === 'restore') { st.depth--; st.minDepth = Math.min(st.minDepth, st.depth); }
        if (k === 'fillRect') st.fills.push(a);
        if (k === 'drawImage') st.draws++;
      };
    },
    set(_, k, v) { props[k] = v; return true; },
  });
  return { ctx, st, props };
}
const testEnemy = (over) => ({ id: 1, x: 100, y: 100, dist: 50, hp: 5, maxHp: 10, slowUntil: 0, slowFactor: 0.5, speed: 1.4, radius: 11, type: 'grunt', ...over });

test('Gegner-Zeichnung: Prototype-Namen als Typ crashen nicht und bleiben ausgewogen', async () => {
  const { drawEnemy } = await import('../src/render-enemies.js');
  const path = buildPath(WAYPOINTS, TILE);
  for (const type of ['constructor', '__proto__', 'toString', 'hasOwnProperty', '', undefined, null]) {
    const { ctx, st } = plainCtx();
    drawEnemy(ctx, testEnemy({ type }), 1, path);
    assert.equal(st.depth, 0, `Typ ${String(type)}`);
    assert.equal(st.minDepth, 0);
  }
});

test('Gegner-Zeichnung: kaputter Weg und exotische dist-Werte crashen nicht', async () => {
  const { drawEnemy } = await import('../src/render-enemies.js');
  for (const path of [null, undefined, {}, { segments: [] }, { segments: null }]) {
    const { ctx, st } = plainCtx();
    drawEnemy(ctx, testEnemy({}), 1, path);
    assert.equal(st.depth, 0);
  }
  const real = buildPath(WAYPOINTS, TILE);
  for (const dist of [-5, 1e9, NaN, Infinity, -Infinity, undefined]) {
    const { ctx, st } = plainCtx();
    drawEnemy(ctx, testEnemy({ dist }), 1, real);
    assert.equal(st.depth, 0, `dist ${dist}`);
  }
});

test('walkPhase: bei grossem und negativem time im Bereich und stetig', async () => {
  const { walkPhase, WALK_RATE } = await import('../src/enemy-fx.js');
  for (const time of [0, 1, 1e3, 1e6, -1e3, -1e6]) {
    for (const id of [0, 1, 7, 1e6, -4, 2.5]) {
      const p = walkPhase(time, id, 1);
      assert.ok(p >= 0 && p < Math.PI * 2, `time ${time} id ${id}: ${p}`);
    }
  }
  // Bei time = 1e6 (ca. 11 Tage Spielzeit) ist ein 16-ms-Schritt noch genau (< 1e-6 Abweichung)
  const d = walkPhase(1e6 + 0.016, 0, 1) - walkPhase(1e6, 0, 1);
  assert.ok(Math.abs(d - 0.016 * WALK_RATE) < 1e-6);
  // speedFactor 0: Phase steht still (nur id-Versatz), kein NaN
  assert.equal(walkPhase(5, 1, 0), walkPhase(50, 1, 0));
});

test('Gegner-Zeichnung: alle Typen im ganzen render(), save/restore und globalAlpha unveraendert', async () => {
  const hadOff = 'OffscreenCanvas' in globalThis;
  const { render } = await import('../src/render.js');
  const state = createGame();
  for (const type of ['grunt', 'runner', 'tank', 'boss', 'unbekannt']) {
    state.enemies.push(testEnemy({ type, id: state.enemies.length + 1, slowUntil: type === 'tank' ? 99 : 0 }));
  }
  const { ctx, st, props } = plainCtx();
  render(ctx, state, { hover: null, selectedTowerId: null });
  render(ctx, state, { hover: null, selectedTowerId: null });
  assert.equal(st.depth, 0);
  assert.equal(st.minDepth, 0);
  assert.equal(props.globalAlpha, undefined);
  assert.equal(hadOff, 'OffscreenCanvas' in globalThis);
});

// ---------- Stil 1 (G7): Gegner nach dem Entwurf ----------
const ALL_ENEMIES = ['grunt', 'runner', 'tank', 'boss', 'healer', 'shielded', 'mage', 'skeleton', 'necro', 'beetle', 'bat', 'wisp', 'ember', 'wail', 'digger'];

// Sichtbare Größe einer Figur in Kacheln: umrandete Formen (Kontur #2b1a10) mal Maßstab, ohne Schatten
async function figureSize(type, frozen = false) {
  const { enemyFigure } = await import('../src/figures.js');
  const { boxOf } = await import('../src/svg-figure.js');
  const { FIGURE_STYLE: S } = await import('../src/config.js');
  const f = enemyFigure(type, frozen);
  const b = boxOf(f.els.filter((e) => e.stroke === S.outline));
  const k = (f.big ? S[f.big] : 1) / S.unit;
  return { w: (b[2] - b[0]) * k, h: (b[3] - b[1]) * k };
}

test('Stil 1 Gegner: Größe wie im Plan, Boss = Troll x 1,3, Nekromantin größer als der Goblin, Fußpunkt unter der Wegmitte', async () => {
  const { FIGURE_STYLE: S } = await import('../src/config.js');
  const { enemyFootY } = await import('../src/render-enemies.js');
  // Plan: Goblin 0,7 x 0,9; Flitzer 0,9 x 0,75; Troll 1,45 x 1,9 (Höhe dort samt Lebensbalken Z.113, Breite ohne Fäuste)
  const bar = (S.hp.h + S.hp.gap) / S.unit;
  const plan = { grunt: [0.7, 0.9, 0], runner: [0.9, 0.75, 0], tank: [1.45, 1.9, bar] };
  for (const [type, [pw, ph, extra]] of Object.entries(plan)) {
    const { w, h } = await figureSize(type);
    assert.ok(Math.abs(w - pw) <= 0.25, `${type}: Breite ${w.toFixed(2)} statt ${pw}`);
    assert.ok(Math.abs(h + extra - ph) <= 0.15, `${type}: Höhe ${(h + extra).toFixed(2)} statt ${ph}`);
  }
  const tank = await figureSize('tank'), boss = await figureSize('boss'), grunt = await figureSize('grunt');
  assert.ok(Math.abs(boss.w / tank.w - S.bossScale) < 0.05, 'Boss 1,3 x so breit wie der Troll');
  assert.ok(boss.h > tank.h * S.bossScale, 'Krone ragt über den Troll hinaus');
  assert.ok((await figureSize('necro')).h > grunt.h * 1.4, 'Nekromantin deutlich größer als der Goblin');
  for (const type of ['healer', 'shielded', 'mage', 'skeleton']) {
    const z = await figureSize(type);
    assert.ok(z.w <= 0.85 && z.h <= 1, `${type}: Goblin-Größe (${z.w.toFixed(2)} x ${z.h.toFixed(2)})`);
  }
  // Fußpunkt 14 Entwurfs-px unter der Wegmitte; Linienpunkte der Figur liegen nie tiefer (Schatten ausgenommen)
  const e = { x: 200, y: 150 };
  assert.ok(Math.abs(enemyFootY(e) - 150 - (S.enemyFoot / S.unit) * TILE) < 1e-9);
  for (const type of ALL_ENEMIES) {
    const r = await recordEnemy({ type }, 0.4, buildPath([[0, 0], [5, 0]], TILE));
    const lines = r.figure.filter((p) => p.depth > 0 && p.ext === 0);
    assert.ok(lines.length > 0 && Math.max(...lines.map((p) => p.y)) <= enemyFootY(r.e) + 0.05 * TILE, `${type}: Figur steht auf dem Fußpunkt`);
  }
});

test('Stil 1 Gegner: alle Typen zeichnen ausgewogen in alle Richtungen und gefroren, Laufen wippt und schwankt', async () => {
  const paths = [buildPath([[0, 0], [5, 0]], TILE), buildPath([[5, 0], [0, 0]], TILE), buildPath([[0, 0], [0, 5]], TILE), buildPath([[0, 5], [0, 0]], TILE)];
  for (const type of ALL_ENEMIES) {
    for (const slow of [false, true]) for (const time of [0, 0.45, 1.1]) for (const path of paths) {
      const r = await recordEnemy({ type, slowUntil: slow ? 99 : 0, hp: 4 }, time, path);
      assert.equal(r.depth, 0, `${type}: save/restore`);
      assert.equal(r.props.globalAlpha, undefined, `${type}: globalAlpha`);
      const x = enemyExtent(r);
      assert.ok(x.w < 3.5 && x.h < 3.5 && Number.isFinite(x.w), `${type}: Ausdehnung ${x.w.toFixed(2)} x ${x.h.toFixed(2)}`);
    }
    const seen = new Set();
    for (const time of [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]) seen.add((await recordEnemy({ type }, time)).print);
    assert.ok(seen.size >= 4, `${type}: Phasen unterscheiden sich`);
    // gefroren steht die Figur still (Glutling friert nie ein, siehe eigener Test)
    if (type === 'ember') continue;
    const still = new Set();
    for (const time of [0, 0.2, 0.4]) still.add((await recordEnemy({ type, slowUntil: 99 }, time)).print);
    assert.equal(still.size, 1, `${type}: eingefroren ohne Wippen`);
  }
  // Heil-Aura bleibt dem Schamanen vorbehalten
  const { drawHealAura } = await import('../src/render-enemies.js');
  const count = (type) => { let n = 0; drawHealAura(new Proxy({}, { get: () => () => { n++; }, set: () => true }), { type, x: 1, y: 1 }, 0); return n; };
  for (const type of ALL_ENEMIES) assert.equal(count(type) > 0, type === 'healer', `${type}: Aura`);
});

test('Stil 1 Gegner: dunkle Kontur hebt sich >= 0,25 von jeder Wegfarbe ab, Hauptfarben je Typ werden gezeichnet', async () => {
  const { MAPS, FIGURE_STYLE: S } = await import('../src/config.js');
  const { brightness } = await import('../src/draw-utils.js');
  const { paletteFor } = await import('../src/render-painted.js');
  // gemalter Weg (Fläche und Mitte), normal und Albtraum
  // Karten mit Moorweg (pathKind 'mud') zeichnen keinen path-Weg; ihr Kontrast steht im Test B-246
  for (const id of Object.keys(MAPS)) for (const look of ['normal', 'nightmare']) for (const road of paletteFor(id, look).pathKind === 'mud' ? [] : paletteFor(id, look).path.slice(3)) {
    assert.ok(Math.abs(brightness(S.outline) - brightness(road)) >= 0.25, `${id} ${look}: Kontur gegen Weg ${road}`);
  }
  const main = { grunt: '#6cc03a', runner: '#f4cf3a', tank: '#b5663e', boss: '#f2c14e', healer: '#f4f1e6', shielded: '#8a5326', mage: '#7a4bb0', skeleton: '#f2e9d8', necro: '#5b3d8a', beetle: '#b0703a', bat: '#4a3560', wisp: '#c9fff0', ember: '#ff7a1f', wail: '#d6def5', digger: '#7d6c58' };
  for (const type of ALL_ENEMIES) {
    const r = await recordEnemy({ type });
    assert.ok(r.print.includes('fill:|' + main[type]), `${type}: Hauptfarbe ${main[type]}`);
    const strokes = r.calls.filter((c) => c.startsWith('stroke:'));
    assert.ok(strokes.filter((c) => c.endsWith('|' + S.outline)).length >= strokes.length / 2, `${type}: überwiegend dunkel umrandet`);
  }
  const necro = await recordEnemy({ type: 'necro' });
  assert.ok(necro.print.includes('|#f2e9d8'), 'Nekromantin: Totenkopf am Stab');
});

test('Stil 1 Gegner: eingefroren mit Eis-Kristall (Z.111), Goblin als eigener Entwurf; unbekannte Typen als Goblin', async () => {
  for (const type of ALL_ENEMIES) {
    const n = await recordEnemy({ type });
    const f = await recordEnemy({ type, slowUntil: 99 });
    if (type === 'ember') { assert.ok(!f.print.includes('rgba(223,247,255,'), 'Glutling: nie Eis'); continue; }
    assert.ok(f.print.includes('rgba(223,247,255,'), `${type}: Eis-Kristall`);
    assert.ok(!n.print.includes('rgba(223,247,255,'), `${type}: ohne Frost kein Eis`);
  }
  const iced = await recordEnemy({ type: 'grunt', slowUntil: 99 });
  assert.ok(iced.print.includes('|#a8e2f5') && !iced.print.includes('|#7fd048'), 'gefrorener Goblin: blauer Kopf statt grünem');
  for (const type of ['zzz', '__proto__', 'constructor']) {
    const r = await recordEnemy({ type });
    assert.equal(r.depth, 0);
    assert.ok(r.print.includes('|#7fd048'), `${type}: Goblin-Rückfall`);
  }
});

test('Stil 1 Lebensbalken: nur bei Schaden, über der Figur (auch über der Krone), Füllung wächst mit den HP, Randfälle', async () => {
  const { FIGURE_STYLE: S } = await import('../src/config.js');
  const bars = (r) => r.world.filter((p) => p.hp);
  for (const type of ALL_ENEMIES) {
    assert.equal(bars(await recordEnemy({ type, hp: 10, maxHp: 10 })).length, 0, `${type}: voll ohne Balken`);
    const r = await recordEnemy({ type, hp: 4, maxHp: 10 });
    assert.ok(bars(r).length > 0, `${type}: Balken bei Schaden`);
    const top = Math.min(...r.figure.filter((p) => p.depth > 0).map((p) => p.y - (p.box ? p.box[1] : p.ext)));
    const bottom = Math.max(...bars(r).map((p) => p.y + p.ext));
    assert.ok(bottom < top, `${type}: Balken ${bottom.toFixed(1)} über der Figur ${top.toFixed(1)}`);
  }
  // Füllung: Abstand der Kappen-Mittelpunkte der farbigen Kapsel ~ HP-Anteil
  const inner = async (hp) => {
    const r = await recordEnemy({ type: 'tank', hp, maxHp: 100 });
    const xs = r.calls.filter((c) => c.startsWith('arc:') && [S.hp.good, S.hp.mid, S.hp.low].some((col) => c.includes('|' + col + '|'))).map((c) => parseFloat(c.slice(4)));
    return xs.length ? Math.max(...xs) - Math.min(...xs) : 0;
  };
  const w90 = await inner(90), w45 = await inner(45);
  assert.ok(w90 > w45 * 1.7 && w45 > 0, `Füllung ${w90} / ${w45}`);
  assert.ok((await recordEnemy({ type: 'grunt', hp: 2, maxHp: 10 })).print.includes('|' + S.hp.low), 'wenig HP: rot');
  for (const [hp, maxHp] of [[0, 10], [-5, 10], [15, 10], [5, 0], [NaN, 10], [5, NaN]]) {
    const r = await recordEnemy({ type: 'grunt', hp, maxHp });
    assert.equal(r.depth, 0, `hp ${hp}/${maxHp}`);
  }
});

test('Stil 1 Sprites: je Typ x Stufe x Pixeldichte genau einmal gebaut, danach nur drawImage', async () => {
  const { setSpriteFactory, spriteStats } = await import('../src/sprites.js');
  const { drawTower } = await import('../src/render.js');
  const { drawEnemy } = await import('../src/render-enemies.js');
  const made = [];
  setSpriteFactory((w, h) => { const m = mockCtx(); const c = { width: w, height: h, getContext: () => m.ctx }; made.push(c); return c; });
  try {
    const frame = (scale) => {
      const counts = {};
      const m = mockCtx(counts);
      const ctx = new Proxy(m.ctx, { get: (t, k) => (k === 'getTransform' ? () => ({ a: scale, b: 0 }) : t[k]), set: (t, k, v) => { t[k] = v; return true; } });
      for (const type of Object.keys(TOWER_TYPES)) for (let level = 1; level <= 3; level++) drawTower(ctx, { type, level, x: 100, y: 100, cooldown: 0, angle: 0.5 }, false);
      for (const type of ALL_ENEMIES) for (const slowUntil of [0, 99]) drawEnemy(ctx, { id: 1, type, x: 50, y: 50, dist: 0, hp: 5, maxHp: 10, slowUntil, speed: 1, radius: 10 }, 1, null);
      assert.equal(m.depth, 0);
      return counts;
    };
    const before = spriteStats.builds;
    const first = frame(1);
    const built = spriteStats.builds - before;
    // Türme Stufe 1/2: 5 Typen x 2, Kanone und Scharfschütze mit Teil vor dem drehenden Rohr (+2 x 2);
    // Stufe 3 (B-173/B-174): feste Teile vor und hinter dem bewegten Teil je ein Sprite (Pfeil, Kanone, Scharfschütze 2; Frost, Blitz 1);
    // Gegner: 15 Typen x 2 (B-213: Totengräber, B-214: Klagegeist), Glutling ohne Eis-Fassung nur 1 (B-167 bis B-170)
    assert.equal(built, 10 + 4 + 8 + 29, 'jede Figur genau ein Sprite');
    assert.ok(first.drawImage >= 10 + 4 + 8 + 29);
    frame(1);
    frame(1);
    assert.equal(spriteStats.builds - before, built, 'zweiter Frame baut nichts neu');
    frame(2);
    assert.equal(spriteStats.builds - before, 2 * built, 'neue Pixeldichte: eigener Satz');
    assert.ok(made.every((c) => c.width >= 1 && c.height >= 1));
    // Sprite doppelter Dichte ist doppelt so groß
    const w1 = made[0].width, w2 = made[built].width;
    assert.ok(Math.abs(w2 / w1 - 2) < 0.1, `Pixeldichte ${w1} -> ${w2}`);
  } finally { setSpriteFactory(); }
});

// ---------- Projektile und Effekte (B-012) ----------

test('fx-system: Pool ist begrenzt und ueberschreibt das Aelteste', () => {
  const fx = createFx();
  for (let i = 0; i < MAX_PARTICLES + 10; i++) spawnParticle(fx, K_SPARK, i, 0, 0, 0, 1, 1);
  assert.equal(liveParticles(fx), MAX_PARTICLES);
  // die ersten 10 (x = 0..9) wurden durch x = 256..265 ersetzt
  assert.equal(fx.px[0], MAX_PARTICLES);
  assert.equal(fx.px[9], MAX_PARTICLES + 9);
  assert.equal(fx.px[10], 10);
});

test('fx-system: Alterung nur bei dt > 0, Partikel laufen ab', () => {
  const fx = createFx();
  spawnParticle(fx, K_SMOKE, 5, 5, 10, 0, 0.5, 2);
  updateParticles(fx, 0);
  updateParticles(fx, -1);
  updateParticles(fx, NaN);
  assert.equal(fx.page[0], 0);
  assert.equal(fx.px[0], 5);
  updateParticles(fx, 0.2);
  assert.ok(Math.abs(fx.page[0] - 0.2) < 1e-6);
  assert.ok(fx.px[0] > 5);
  updateParticles(fx, 0.4);
  assert.equal(liveParticles(fx), 0);
});

test('fx-system: syncTime begrenzt den Zeitschritt, Pause gibt 0, Zeitsprung rueckwaerts und neuer Weg setzen zurueck', () => {
  const fx = createFx();
  const path = {};
  assert.equal(syncTime(fx, 1, path), 0); // erster Aufruf = Reset
  assert.ok(Math.abs(syncTime(fx, 1.05, path) - 0.05) < 1e-9);
  assert.equal(syncTime(fx, 1.05, path), 0, 'Pause');
  assert.equal(syncTime(fx, 500, path), MAX_STEP, 'grosser Sprung begrenzt');
  spawnParticle(fx, K_SPARK, 0, 0, 0, 0, 1, 1);
  assert.equal(syncTime(fx, 3, path), 0, 'Zeit rueckwaerts -> Reset');
  assert.equal(liveParticles(fx), 0);
  spawnParticle(fx, K_SPARK, 0, 0, 0, 0, 1, 1);
  assert.equal(syncTime(fx, 3.1, {}), 0, 'neuer Weg -> Reset');
  assert.equal(liveParticles(fx), 0);
  assert.equal(syncTime(fx, NaN, fx.pathRef), 0);
});

test('fx-system: Screen-Shake ist 0 ausserhalb, begrenzt, klingt monoton ab, deterministisch', () => {
  assert.equal(shakeAmplitude(0.9, 1, 2), 0, 'vor Start');
  assert.equal(shakeAmplitude(1 + SHAKE_DURATION, 1, 2), 0, 'nach Ende');
  assert.equal(shakeAmplitude(1, 1, 0), 0);
  assert.equal(shakeOffset(5, 1, 2, 0), 0);
  let prev = Infinity;
  for (let i = 0; i < 30; i++) {
    const t = 1 + (i / 30) * SHAKE_DURATION;
    const a = shakeAmplitude(t, 1, 100); // viel zu stark angefordert
    assert.ok(a <= SHAKE_MAX && a >= 0 && a <= prev);
    prev = a;
    for (const axis of [0, 1]) {
      const o = shakeOffset(t, 1, 100, axis);
      assert.ok(Math.abs(o) <= SHAKE_MAX);
      assert.equal(o, shakeOffset(t, 1, 100, axis));
    }
  }
  assert.ok(SHAKE_MAX <= 3);
  const fx = createFx();
  triggerShake(fx, 2, 100);
  assert.equal(fx.shakeStrength, SHAKE_MAX);
});

// Spielzustand mit Projektilen/Effekten fuer die Ableitung
function fxState(time = 1) {
  const s = createGame();
  s.time = time;
  return s;
}

test('fx-system: Projektil verschwindet -> Treffer-Blitz; Richtung aus der Bewegung', () => {
  const fx = createFx();
  const s = fxState(1);
  const p = { x: 10, y: 10, tx: 100, ty: 10, towerType: 'arrow' };
  s.projectiles.push(p);
  syncFx(fx, s);
  const slot = fx.slotOf.get(p);
  assert.ok(Math.abs(fx.sDx[slot] - 1) < 1e-6, 'Startrichtung zum Ziel');
  s.time = 1.016;
  p.x = 10; p.y = 20;
  syncFx(fx, s);
  assert.ok(fx.sDy[slot] > 0.99, 'Richtung aus der Bewegung');
  const before = liveParticles(fx);
  s.time = 1.032;
  s.projectiles = [];
  syncFx(fx, s);
  assert.ok(liveParticles(fx) > before, 'Treffer erzeugt Blitz und Funken');
  assert.equal(fx.sActive[slot], 0);
});

test('fx-system: Effekte erzeugen Partikel genau einmal; grosse Explosion loest Shake aus, kleine nicht', () => {
  const fx = createFx();
  const s = fxState(2);
  s.effects.push({ kind: 'explosion', x: 50, y: 50, r: 44, ttl: 0.3, max: 0.3 });
  syncFx(fx, s);
  const n = liveParticles(fx);
  assert.ok(n > 5);
  assert.ok(fx.shakeStrength > 0 && fx.shakeStrength <= SHAKE_MAX);
  syncFx(fx, s); // gleicher Effekt, gleiche Zeit
  assert.equal(liveParticles(fx), n);

  const fx2 = createFx();
  const s2 = fxState(2);
  s2.effects.push({ kind: 'explosion', x: 5, y: 5, r: 10, ttl: 0.3, max: 0.3 }, { kind: 'coin', x: 5, y: 5, ttl: 1, max: 1, text: '+1' }, { kind: 'zzz' }, null);
  syncFx(fx2, s2);
  assert.equal(fx2.shakeStrength, 0);
  let coins = 0;
  for (let i = 0; i < MAX_PARTICLES; i++) if (fx2.pkind[i] === K_COIN) coins++;
  assert.equal(coins, 1);
});

test('fx-system: Shake-Sperrzeit - zwei Explosionen kurz hintereinander = ein Shake, danach wieder moeglich, Reset leert die Sperre', () => {
  const fx = createFx();
  const s = fxState(2);
  s.effects.push({ kind: 'explosion', x: 50, y: 50, r: 44, ttl: 0.3, max: 0.3 });
  syncFx(fx, s);
  assert.equal(fx.shakeStart, 2);
  const n = liveParticles(fx);
  s.time = 2.5; // innerhalb der Sperre: Partikel ja, neuer Shake nein
  s.effects.push({ kind: 'explosion', x: 60, y: 60, r: 44, ttl: 0.3, max: 0.3 });
  syncFx(fx, s);
  assert.equal(fx.shakeStart, 2, 'kein zweiter Shake in der Sperrzeit');
  assert.ok(liveParticles(fx) > n - 1 && fx.pkind.some((k) => k === K_SPARK), 'Funken trotzdem');
  s.time = 2 + SHAKE_COOLDOWN + 0.01; // Sperre vorbei
  s.effects.push({ kind: 'explosion', x: 70, y: 70, r: 44, ttl: 0.3, max: 0.3 });
  syncFx(fx, s);
  assert.equal(fx.shakeStart, s.time, 'nach der Sperre wieder ein Shake');
  // Reset (Zeitsprung rueckwaerts) leert die Sperre
  s.time = 1;
  s.effects.push({ kind: 'explosion', x: 80, y: 80, r: 44, ttl: 0.3, max: 0.3 });
  syncFx(fx, s); // Reset, Effekt wird im selben Frame neu gesehen
  assert.equal(fx.shakeStart, 1, 'nach Reset sofort wieder ein Shake');
});

test('fx-system: deterministisch, ohne Math.random, Zustand nur gelesen', async () => {
  await withoutRandom(() => {
    const run1 = () => {
      const fx = createFx();
      const s = fxState(1);
      const frozen = JSON.stringify(s);
      s.projectiles.push({ x: 0, y: 0, tx: 80, ty: 0, towerType: 'cannon' }, { x: 0, y: 0, tx: 80, ty: 0, towerType: 'frost' });
      s.effects.push({ kind: 'explosion', x: 50, y: 50, r: 44, ttl: 0.3, max: 0.3 });
      const before = JSON.stringify(s);
      for (let i = 0; i < 30; i++) {
        s.time += 1 / 60;
        for (const p of s.projectiles) p.x += 2;
        syncFx(fx, s);
      }
      assert.equal(JSON.stringify(s.projectiles.map((p) => p.towerType)), JSON.stringify(['cannon', 'frost']));
      assert.notEqual(frozen, before);
      return Array.from(fx.px).join() + Array.from(fx.pvy).join() + fx.pkind.join();
    };
    assert.equal(run1(), run1());
  });
});

test('fx-system: viele Projektile (ueber Tracking-Grenze) und Pool-Grenze crashen nicht', () => {
  const fx = createFx();
  const s = fxState(1);
  for (let i = 0; i < 400; i++) s.projectiles.push({ x: i, y: 0, tx: 500, ty: 0, towerType: i % 2 ? 'frost' : 'cannon' });
  for (let f = 0; f < 20; f++) { s.time += 1 / 60; syncFx(fx, s); }
  assert.ok(liveParticles(fx) <= MAX_PARTICLES);
});

// --- Tester-Ergaenzungen B-012: Fuzz mit Zeitlimit, Reihenfolge-Unabhaengigkeit, Randfaelle ---
// Eigene createFx()-Instanzen bzw. frisches Modul (?query), damit nichts vom Modul-Singleton leakt.
function fuzzRng(seed) {
  let x = seed >>> 0;
  return () => (x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296;
}

test('B-012 Tester: Fuzz (NaN/Infinity/Zeitspruenge/viele Objekte) terminiert, jeder Aufruf < 250 ms, Shake <= 3', async () => {
  const fxs = await import('../src/fx-system.js?tester-fuzz');
  const fx = fxs.createFx();
  const R = fuzzRng(4711);
  const weird = [NaN, Infinity, -Infinity, -1, 0, 1e308, -1e308, 1e-300, 5e9, 100, 200.5];
  const pick = () => (R() < 0.5 ? weird[(R() * weird.length) | 0] : R() * 800 - 100);
  const types = ['arrow', 'cannon', 'frost', 'sniper', 'x', '__proto__', 'constructor', undefined, 5];
  const path = { points: [] };
  let time = 0;
  let worst = 0;
  for (let it = 0; it < 600; it++) {
    const projectiles = [];
    const effects = [];
    for (let i = 0, n = (R() * 700) | 0; i < n; i++) {
      projectiles.push({ x: pick(), y: pick(), tx: pick(), ty: pick(), towerType: types[(R() * types.length) | 0] });
    }
    for (let i = 0, n = (R() * 300) | 0; i < n; i++) {
      effects.push({ kind: ['explosion', 'coin', 'x', undefined][(R() * 4) | 0], x: pick(), y: pick(), r: pick(), ttl: pick(), max: pick() });
    }
    const j = R();
    time = j < 0.05 ? pick() : j < 0.1 ? time - R() * 10 : j < 0.2 ? time : time + R() * 3;
    const t0 = performance.now();
    fxs.syncFx(fx, { time, path: R() < 0.05 ? { points: [] } : path, projectiles, effects });
    worst = Math.max(worst, performance.now() - t0);
    assert.ok(fx.head >= 0 && fx.head < fxs.MAX_PARTICLES, 'Ringpuffer-Index gueltig');
    assert.ok(fxs.liveParticles(fx) <= fxs.MAX_PARTICLES);
    const a = fxs.shakeAmplitude(fx.lastTime, fx.shakeStart, fx.shakeStrength);
    assert.ok(a >= 0 && a <= fxs.SHAKE_MAX, `Shake-Amplitude ${a}`);
    const o = fxs.shakeOffset(fx.lastTime, fx.shakeStart, fx.shakeStrength, it & 1);
    assert.ok(Math.abs(o) <= fxs.SHAKE_MAX);
  }
  assert.ok(worst < 250, `langsamster syncFx-Aufruf ${worst.toFixed(1)} ms`);
});

test('B-012 Tester: Zeitschritt-Randfaelle von syncTime (NaN, Infinity, negativ, riesig, gleiche Zeit)', async () => {
  const { createFx, syncTime, MAX_STEP } = await import('../src/fx-system.js?tester-time');
  const fx = createFx();
  const path = {};
  assert.equal(syncTime(fx, 10, path), 0);
  assert.equal(syncTime(fx, 10, path), 0, 'gleiche Zeit = Pause');
  assert.equal(syncTime(fx, 10.05, path), 10.05 - 10);
  assert.equal(syncTime(fx, 1e9, path), MAX_STEP);
  assert.equal(syncTime(fx, Infinity, path), 0, 'Infinity wird wie 0 behandelt (Reset), nie unendlich');
  assert.equal(syncTime(fx, NaN, path), 0);
  assert.ok(Number.isFinite(fx.lastTime));
  assert.equal(syncTime(fx, -5, path), 0);
});

test('B-012 Tester: Pool voll (>256 Spawns) und Projektil-Tracking voll terminieren, Slot wird nach Treffer frei', async () => {
  const fxs = await import('../src/fx-system.js?tester-pool');
  const fx = fxs.createFx();
  const path = {};
  const projectiles = [];
  for (let i = 0; i < 400; i++) projectiles.push({ x: i, y: 0, tx: 500, ty: 0, towerType: 'cannon' });
  const t0 = performance.now();
  for (let f = 0; f < 50; f++) fxs.syncFx(fx, { time: f / 30, path, projectiles, effects: [] });
  assert.ok(performance.now() - t0 < 2000, 'Slot-Suche bleibt schnell');
  assert.equal(fx.sActive.reduce((a, b) => a + b, 0), fxs.MAX_TRACKED);
  assert.ok(fxs.liveParticles(fx) <= fxs.MAX_PARTICLES);
  fxs.syncFx(fx, { time: 3, path, projectiles: [], effects: [] });
  assert.equal(fx.sActive.reduce((a, b) => a + b, 0), 0, 'alle Slots frei');
});

test('B-012 Tester: Hit-Funken nur an der letzten Zielposition; leere Welle/Listen und fehlende Felder crashen nicht', async () => {
  const fxs = await import('../src/fx-system.js?tester-hit');
  const fx = fxs.createFx();
  const path = {};
  fxs.syncFx(fx, { time: 0, path });
  fxs.syncFx(fx, { time: 0.1, path, projectiles: [], effects: [] });
  assert.equal(fxs.liveParticles(fx), 0);
  const p = { x: 10, y: 10, tx: 50, ty: 60, towerType: 'arrow' };
  fxs.syncFx(fx, { time: 0.2, path, projectiles: [p], effects: [] });
  fxs.syncFx(fx, { time: 0.3, path, projectiles: [], effects: [] });
  assert.ok(fxs.liveParticles(fx) > 0, 'Treffer-Blitz');
  for (let i = 0; i < fxs.MAX_PARTICLES; i++) if (fx.pkind[i]) {
    assert.ok(Math.abs(fx.px[i] - 50) < 40 && Math.abs(fx.py[i] - 60) < 40, 'Funken am Ziel');
  }
});

test('B-012 Tester: Reihenfolge-Unabhaengigkeit, Shake-Rendering ohne Hintergrund-Cache (frisches render.js)', async () => {
  // Der vorhandene Shake-Test haengt davon ab, dass ein frueherer Test den Hintergrund-Cache gefuellt hat.
  // Hier: frisches Modul, jede Phase prueft nur die Differenz der translate-Aufrufe.
  const { render } = await import('../src/render.js?tester-shake');
  const { getFx } = await import('../src/render-fx.js');
  const s = createGame();
  s.time = 3;
  const calls = [];
  const props = { globalAlpha: 1 };
  const ctx = new Proxy({}, {
    get(_, k) { if (k in props) return props[k]; if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop() {} }); return (...a) => { if (k === 'translate') calls.push(a); }; },
    set(_, k, v) { props[k] = v; return true; },
  });
  render(ctx, s, {});
  const base = calls.length; // translate des Tors/Ausgangs, falls ohne Cache direkt gezeichnet
  render(ctx, s, {});
  assert.equal(calls.length, 2 * base, 'ohne Explosion kein zusaetzliches translate');
  s.effects.push({ kind: 'explosion', x: 200, y: 200, r: 44, ttl: 0.3, max: 0.3 });
  s.time = 3.02;
  calls.length = 0;
  render(ctx, s, {});
  assert.ok(calls.some(([x, y]) => (x !== 0 || y !== 0) && Math.abs(x) <= SHAKE_MAX && Math.abs(y) <= SHAKE_MAX), 'Shake aktiv');
  assert.equal(props.globalAlpha, 1);
  assert.ok(getFx().shakeStrength <= SHAKE_MAX);
});

test('B-012 Tester: 3x Update pro Frame (Tempo x3) und Spielende lassen den Pool beschraenkt, Pause friert ein', async () => {
  const fxs = await import('../src/fx-system.js?tester-speed');
  const fx = fxs.createFx();
  const s = createGame();
  const spot = freeTileNearPath(s);
  buildTower(s, 'cannon', spot[0], spot[1]);
  startWave(s);
  const t0 = performance.now();
  for (let f = 0; f < 600 && s.status === 'playing'; f++) {
    for (let i = 0; i < 3; i++) update(s, 0.05);
    fxs.syncFx(fx, s);
    assert.ok(fxs.liveParticles(fx) <= fxs.MAX_PARTICLES);
  }
  assert.ok(performance.now() - t0 < 5000);
  const before = Array.from(fx.page).join();
  fxs.syncFx(fx, s);
  fxs.syncFx(fx, s);
  assert.equal(Array.from(fx.page).join(), before, 'ohne Zeitfortschritt kein Altern');
});

// ---------- B-012 Tester Runde 2: Sperrzeit-Randfaelle ----------
function boom(s, x = 50, r = 44) {
  s.effects.push({ kind: 'explosion', x, y: 50, r, ttl: 0.3, max: 0.3 });
}

test('B-012 Tester R2: Sperrzeit-Grenzen (genau Cooldown, knapp darunter/darueber, gleiche Zeit, Zeit 0, negative Zeit)', () => {
  // Explosion bei time = 0 direkt nach createFx loest aus
  let fx = createFx();
  let s = fxState(0);
  boom(s);
  syncFx(fx, s);
  assert.equal(fx.shakeLock, 0, 'Explosion bei time 0 sperrt ab 0');
  assert.ok(fx.shakeStrength > 0);
  // gleicher Zeitpunkt: zweite Explosion ohne Zeitfortschritt wird gesperrt, Shake nicht neu gestartet
  boom(s, 60);
  const sparksBefore = fx.pkind.filter((k) => k === K_SPARK).length;
  syncFx(fx, s);
  assert.equal(fx.shakeLock, 0);
  assert.equal(fx.shakeStart, 0);
  assert.ok(fx.pkind.filter((k) => k === K_SPARK).length > sparksBefore, 'Funken trotz Sperre');
  assert.ok(fx.pkind.some((k) => k === K_SMOKE), 'Rauch trotz Sperre');
  // knapp unter dem Cooldown: gesperrt, shakeStart/Lock unveraendert
  s.time = SHAKE_COOLDOWN - 0.001;
  boom(s, 70);
  syncFx(fx, s);
  assert.equal(fx.shakeStart, 0, 'Shake nicht verlaengert');
  assert.equal(fx.shakeLock, 0);
  // genau Cooldown (Float exakt 1.2 - 0): wieder frei
  s.time = SHAKE_COOLDOWN;
  boom(s, 80);
  syncFx(fx, s);
  assert.equal(fx.shakeStart, SHAKE_COOLDOWN, 'genau am Cooldown wieder frei');
  assert.equal(fx.shakeLock, SHAKE_COOLDOWN);
  // knapp darueber vom neuen Lock
  s.time = SHAKE_COOLDOWN * 2 + 0.001;
  boom(s, 90);
  syncFx(fx, s);
  assert.equal(fx.shakeStart, s.time);
  // negative Zeit: Reset (rueckwaerts), danach Shake moeglich
  s.time = -5;
  boom(s, 95);
  syncFx(fx, s);
  assert.equal(fx.shakeStart, -5);
  assert.equal(fx.shakeLock, -5);
});

test('B-012 Tester R2: Sperrzeit - neuer Weg leert Sperre; kleine Explosion setzt keine Sperre; NaN/Infinity-Zeit crasht nicht', async () => {
  const { observeEffect } = await import('../src/fx-system.js?tester-r2');
  const fx = createFx();
  let s = fxState(3);
  boom(s, 50, 10); // klein
  syncFx(fx, s);
  assert.equal(fx.shakeLock, -Infinity, 'kleine Explosion sperrt nicht');
  boom(s, 60, 44);
  syncFx(fx, s);
  assert.equal(fx.shakeLock, 3);
  // neues Spiel (anderer Weg), gleiche/spaetere Zeit: Sperre muss weg sein
  const s2 = fxState(3.1);
  boom(s2, 70, 44);
  syncFx(fx, s2);
  assert.equal(fx.shakeStart, 3.1, 'neuer Weg -> Sperre geleert');
  // NaN/Infinity als Zeit direkt in observeEffect: kein Crash, kein NaN im Shake-Zustand
  const fx2 = createFx();
  observeEffect(fx2, { kind: 'explosion', x: 1, y: 1, r: 44 }, NaN);
  assert.equal(fx2.shakeLock, -Infinity, 'NaN-Zeit loest nichts aus');
  assert.ok(!Number.isNaN(fx2.shakeStart) && !Number.isNaN(fx2.shakeStrength));
  assert.ok(liveParticles(fx2) > 0, 'Partikel trotzdem');
  for (const bad of [Infinity, -Infinity]) {
    const f = createFx();
    observeEffect(f, { kind: 'explosion', x: 1, y: 1, r: 44 }, bad);
    assert.ok(shakeAmplitude(0, f.shakeStart, f.shakeStrength) <= SHAKE_MAX);
    assert.ok(shakeAmplitude(10, f.shakeStart, f.shakeStrength) <= SHAKE_MAX);
  }
  // ueber syncFx ist die Zeit immer endlich (syncTime filtert NaN/Infinity)
  const fx3 = createFx();
  const s3 = fxState(NaN);
  boom(s3);
  syncFx(fx3, s3);
  assert.ok(Number.isFinite(fx3.shakeLock) || fx3.shakeLock === -Infinity);
});




// ---------- Magier (B-126): Figur und Schild-Blase ----------

test('Magier B-126: Hut und Kugel gezeichnet, Schild-Blase nur bei ward > 0, Deckkraft wächst mit dem Schild', async () => {
  const { ENEMY_STYLE } = await import('../src/config.js');
  const c = ENEMY_STYLE.mage;
  const r = await recordEnemy({ type: 'mage' });
  for (const col of ['#7a4bb0', '#6b3fa0', '#9fe8ff', '#8a5326']) assert.ok(r.print.includes('|' + col), `Farbe ${col} fehlt`); // Stil 1: Kapuze, Robe, Kugel, Stab
  assert.ok(!r.print.includes(c.wardFill), 'ohne Schild keine Blase');
  const max = ENEMY_TYPES.mage.wardShare * 100;
  const alphaOf = async (ward) => {
    const rec = await recordEnemy({ type: 'grunt', hp: 100, maxHp: 100, ward });
    const fill = rec.calls.find((k) => k.startsWith('fill:') && k.includes('|' + c.wardFill + '|'));
    assert.ok(fill, `Blase bei ward ${ward}`);
    assert.ok(rec.calls.some((k) => k.startsWith('stroke:') && k.endsWith('|' + c.wardRing)), 'Ring der Blase');
    assert.equal(rec.depth, 0, 'save/restore ausgeglichen');
    return rec;
  };
  await alphaOf(max);
  await alphaOf(max / 4);
  const { drawWardBubble } = await import('../src/render-enemies.js');
  const alphas = (ward) => {
    const seen = [];
    const ctx = new Proxy({}, { get: () => () => {}, set: (_, k, v) => { if (k === 'globalAlpha') seen.push(v); return true; } });
    drawWardBubble(ctx, { id: 1, x: 0, y: 0, radius: 10, maxHp: 100, ward }, 0);
    return seen;
  };
  assert.deepEqual(alphas(0), [], 'ward 0: nichts');
  assert.ok(alphas(max)[0] > alphas(max / 4)[0], 'voller Schild deckender');
  assert.ok(alphas(max)[0] <= 1 && alphas(max / 4)[0] > 0);
});


test('Boss-Auftritt B-067: Wackeln unter 3 px, reduced motion schaltet es aus, Ring-Fortschritt', async () => {
  const { BOSS_ENTRY } = await import('../src/config.js');
  assert.ok(bossEntryShake(false) > 0 && bossEntryShake(false) < 3);
  assert.equal(bossEntryShake(true), 0);
  assert.equal(bossEntryProgress(5, 5), 0);
  assert.ok(Math.abs(bossEntryProgress(5 + BOSS_ENTRY.ringDuration / 2, 5) - 0.5) < 1e-9);
  assert.equal(bossEntryProgress(5 + BOSS_ENTRY.ringDuration + 1e-6, 5), -1);
  assert.equal(bossEntryProgress(BOSS_ENTRY.ringDuration, 0), -1);
  assert.equal(bossEntryProgress(4.9, 5), -1);
  assert.equal(bossEntryProgress(5, -Infinity), -1);
  const path = { points: [] };
  const boss = { type: 'boss', x: 100, y: 80, radius: 18 };
  const run = (reduced) => {
    const fx = createFx();
    const s = { time: 1, path, projectiles: [], effects: [], enemies: [] };
    syncFx(fx, s, reduced);
    s.time = 1.02;
    s.enemies.push(boss);
    syncFx(fx, s, reduced);
    const dust = liveParticles(fx);
    let maxOff = 0;
    for (let t = 1.02; t < 1.5; t += 0.005) maxOff = Math.max(maxOff, Math.abs(shakeOffset(t, fx.shakeStart, fx.shakeStrength, 0)), Math.abs(shakeOffset(t, fx.shakeStart, fx.shakeStrength, 1)));
    // gleicher Boss im naechsten Frame: kein zweiter Auftritt
    const start = fx.entryStart;
    s.time = 1.2;
    syncFx(fx, s, reduced);
    assert.equal(fx.entryStart, start, 'nur einmal pro Boss');
    return { fx, dust, maxOff };
  };
  const normal = run(false);
  assert.ok(normal.maxOff > 0 && normal.maxOff < 3, `Wackeln ${normal.maxOff}`);
  assert.ok(normal.dust > 0 && normal.dust <= BOSS_ENTRY.dustCount, `Auftritt erzeugt wenige Staubpartikel (${normal.dust})`);
  assert.equal(normal.fx.entryStart, 1.02);
  assert.equal(normal.fx.entryX, 100);
  const calm = run(true);
  assert.equal(calm.maxOff, 0, 'reduced motion: kein Wackeln');
  assert.equal(calm.fx.entryStart, 1.02, 'Ring bleibt als Hinweis');
  // normaler Gegner loest nichts aus
  const fx = createFx();
  syncFx(fx, { time: 1, path, enemies: [] });
  syncFx(fx, { time: 1.1, path, enemies: [{ type: 'grunt', x: 1, y: 1, radius: 12 }] });
  assert.equal(fx.entryStart, -Infinity);
  assert.equal(fx.shakeStrength, 0);
});

test('Boss-Auftritt B-067: render reicht ui.reducedMotion durch, Ring wird gezeichnet', async () => {
  const { render } = await import('../src/render.js');
  const { getFx, drawBossEntry } = await import('../src/render-fx.js');
  const { BOSS_ENTRY } = await import('../src/config.js');
  for (const reducedMotion of [false, true]) {
    const state = createGame();
    const { ctx, st } = plainCtx();
    render(ctx, state, { hover: null, selectedTowerId: null, reducedMotion });
    state.time += 0.05;
    state.enemies.push(testEnemy({ type: 'boss', radius: ENEMY_TYPES.boss.radius }));
    const before = st.fills.length;
    render(ctx, state, { hover: null, selectedTowerId: null, reducedMotion });
    assert.ok(st.fills.length > before);
    const fx = getFx();
    assert.equal(fx.entryStart, state.time);
    assert.equal(fx.shakeStrength > 0, !reducedMotion, `reducedMotion=${reducedMotion}`);
    assert.equal(st.depth, 0);
    // Ring: Ellipse am Boden in Ringfarbe; bei reduced motion ohne Wachsen (Radius = Boss-Radius)
    const rings = [];
    const props = {};
    drawBossEntry(new Proxy({}, { get: (_, k) => (k in props ? props[k] : (...a) => { if (k === 'ellipse') rings.push([a[2], props.strokeStyle]); }), set: (_, k, v) => { props[k] = v; return true; } }));
    assert.equal(rings.length, 1);
    assert.equal(rings[0][1], BOSS_ENTRY.ringColor);
    if (reducedMotion) assert.equal(rings[0][0], ENEMY_TYPES.boss.radius);
    else assert.ok(rings[0][0] < ENEMY_TYPES.boss.radius, 'Ring startet klein und waechst');
  }
});

// ---------- B-068: Projektile und Effekte im Flat-Pop-Stil ----------
test('B-068: Partikel-Obergrenze unveraendert, Treffer hoechstens 6 Funken, Muenze genau ein Partikel', async () => {
  const { spawnHit, observeEffect, T_ARROW, T_FROST, T_SNIPER } = await import('../src/fx-system.js');
  assert.equal(MAX_PARTICLES, 256);
  for (const type of [T_ARROW, T_FROST, T_SNIPER, 0]) {
    const fx = createFx();
    spawnHit(fx, type, 10, 10);
    assert.ok(liveParticles(fx) - 1 <= 6, `Typ ${type}: Funken`); // minus Treffer-Blitz
  }
  const fx = createFx();
  observeEffect(fx, { kind: 'coin', x: 5, y: 5 }, 1);
  assert.equal(liveParticles(fx), 1);
});

test('B-068: coinHop springt hoch, hopst nach und liegt dann; reduzierte Bewegung = kein Hopser', async () => {
  const { coinHop, coinSpin } = await import('../src/fx-system.js');
  const { FX_STYLE } = await import('../src/config.js');
  const c = FX_STYLE.coin;
  assert.equal(coinHop(0), 0);
  assert.equal(coinHop(c.split), 0);
  assert.equal(coinHop(c.end), 0);
  assert.equal(coinHop(1), 0);
  assert.ok(Math.abs(coinHop(c.split / 2) + c.hop) < 1e-9, 'Scheitel = volle Hoehe');
  assert.ok(Math.abs(coinHop((c.split + c.end) / 2) + c.hop * c.bounce) < 1e-9, 'Nachhopser kleiner');
  for (let u = -0.5; u <= 1.5; u += 0.01) {
    const h = coinHop(u);
    assert.ok(h <= 0 && h >= -c.hop, `u=${u}`);
    assert.equal(coinHop(u, true), 0);
    const w = coinSpin(u);
    assert.ok(w >= c.minWidth && w <= 1);
    assert.equal(coinSpin(u, true), 1);
  }
  for (const bad of [NaN, undefined, Infinity]) {
    assert.equal(coinHop(bad), 0);
    assert.equal(coinSpin(bad), 1);
  }
});

test('B-068: reduzierte Bewegung - Explosion ohne Wackeln, Muenze ohne Seitendrift, Partikel bleiben', () => {
  const run = (reduced) => {
    const fx = createFx();
    const s = fxState(2);
    s.effects.push({ kind: 'explosion', x: 50, y: 50, r: 44, ttl: 0.3, max: 0.3 }, { kind: 'coin', x: 9, y: 9, ttl: 1, max: 1, text: '+1' });
    syncFx(fx, s, reduced);
    let coin = -1;
    for (let i = 0; i < MAX_PARTICLES; i++) if (fx.pkind[i] === K_COIN) coin = i;
    return { fx, coin };
  };
  const calm = run(true);
  assert.equal(calm.fx.shakeStrength, 0);
  assert.equal(calm.fx.reduced, true);
  assert.equal(calm.fx.pvx[calm.coin], 0);
  assert.equal(calm.fx.pvy[calm.coin], 0);
  assert.ok(liveParticles(calm.fx) > 5, 'Funken und Rauch bleiben');
  const normal = run(false);
  assert.ok(normal.fx.shakeStrength > 0);
  assert.equal(normal.fx.reduced, false);
});

// Zeichen-Protokoll: jede Fuell-/Strichoperation mit aktueller Farbe; prueft save/restore und globalAlpha.
function logCtx() {
  const props = { globalAlpha: 1 };
  const st = { depth: 0, minDepth: 0, ops: [] };
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop() {} });
      if (k === 'measureText') return () => ({ width: 10 });
      return (...a) => {
        if (k === 'save') st.depth++;
        if (k === 'restore') { st.depth--; st.minDepth = Math.min(st.minDepth, st.depth); }
        if (k === 'fill' || k === 'fillRect' || k === 'fillText') st.ops.push(['fill', props.fillStyle]);
        if (k === 'stroke' || k === 'strokeText') st.ops.push(['stroke', props.strokeStyle]);
        if (k === 'ellipse') st.ops.push(['ellipse', a[1]]);
      };
    },
    set(_, k, v) { props[k] = v; return true; },
  });
  return { ctx, st, props };
}

test('B-068: Projektile je Typ im eigenen Stil, unbekannte als Rueckfall; save/restore und globalAlpha bleiben', async () => {
  const { getFx, drawProjectileFx } = await import('../src/render-fx.js');
  const { FX_STYLE } = await import('../src/config.js');
  const fx = getFx();
  const path = { points: [] };
  const ps = ['arrow', 'cannon', 'frost', 'sniper', 'lightning', 'zzz', undefined].map((t) => ({ x: 100, y: 100, tx: 200, ty: 100, towerType: t }));
  syncFx(fx, { time: 1, path, projectiles: ps });
  const expect = { arrow: FX_STYLE.arrow.head, cannon: FX_STYLE.cannon.color, frost: FX_STYLE.frost.color, sniper: FX_STYLE.sniper.bullet };
  for (const p of ps) {
    const { ctx, st, props } = logCtx();
    const drawn = drawProjectileFx(ctx, p);
    assert.equal(drawn, Object.hasOwn(expect, p.towerType), `${p.towerType}`);
    if (drawn) assert.ok(st.ops.some(([, c]) => c === expect[p.towerType]), `${p.towerType}: Stilfarbe`);
    assert.equal(st.depth, 0);
    assert.equal(st.minDepth, 0);
    assert.equal(props.globalAlpha, 1);
  }
  // nicht verfolgtes Projektil -> Rueckfall
  assert.equal(drawProjectileFx(logCtx().ctx, { x: 1, y: 1, towerType: 'arrow' }), false);
});

test('B-068: Explosion und Rauch unter den Gegnern, Funken/Muenzen darueber; Muenze hopst nur ohne reduzierte Bewegung', async () => {
  const { render } = await import('../src/render.js');
  const { getFx, drawParticles } = await import('../src/render-fx.js');
  const { FX_STYLE } = await import('../src/config.js');
  const s = createGame();
  s.time = 2;
  const { ctx, st, props } = logCtx();
  render(ctx, s, {});
  s.time = 2.05;
  s.enemies.push(testEnemy({ x: 200, y: 200 }));
  s.effects.push({ kind: 'explosion', x: 200, y: 200, r: 44, ttl: 0.25, max: 0.3 }, { kind: 'coin', x: 300, y: 200, ttl: 0.8, max: 0.8, text: '+5' });
  const baseColors = new Set(st.ops.map(([, c]) => c)); // Farben ohne Gegner (Boden, Deko)
  st.ops.length = 0;
  render(ctx, s, {});
  const first = (c) => st.ops.findIndex(([, x]) => x === c);
  const last = (c) => st.ops.map(([, x]) => x).lastIndexOf(c);
  // Gegner erkennen: erste Operation mit einer Farbe, die nur die Gegner-Zeichnung nutzt
  const { drawEnemy } = await import('../src/render-enemies.js');
  const solo = logCtx();
  drawEnemy(solo.ctx, testEnemy({ x: 200, y: 200 }), s.time, buildPath(WAYPOINTS, TILE));
  const fxColors = new Set(Object.values(FX_STYLE).flatMap((v) => Object.values(v)));
  const enemyColors = new Set(solo.st.ops.map(([, c]) => c).filter((c) => typeof c === 'string' && !fxColors.has(c) && !baseColors.has(c)));
  const enemy = st.ops.findIndex(([, c]) => enemyColors.has(c));
  assert.ok(first(FX_STYLE.explosion.fill) >= 0, 'Explosion gezeichnet');
  assert.ok(enemy >= 0, 'Gegner gezeichnet');
  assert.ok(last(FX_STYLE.explosion.fill) < enemy, 'Explosion vor (unter) dem Gegner');
  assert.ok(last(FX_STYLE.smoke.color) < enemy, 'Rauch vor (unter) dem Gegner');
  assert.ok(st.ops.slice(enemy).some(([k, c]) => k === 'stroke' && c === FX_STYLE.hit.spark), 'Funken ueber dem Gegner');
  assert.ok(st.ops.slice(enemy).some(([k, c]) => k === 'fill' && c === FX_STYLE.coin.color), 'Muenze ueber dem Gegner');
  assert.equal(st.depth, 0);
  assert.equal(props.globalAlpha, 1);
  // Schichten getrennt
  const under = logCtx();
  drawParticles(under.ctx, true);
  assert.ok(under.st.ops.every(([, c]) => c === FX_STYLE.smoke.color));
  const over = logCtx();
  drawParticles(over.ctx);
  assert.ok(!over.st.ops.some(([, c]) => c === FX_STYLE.smoke.color));
  // Muenz-Hoehe: mit Bewegung ueber dem Startpunkt, bei reduzierter Bewegung genau dort
  const fx = getFx();
  let coin = -1;
  for (let i = 0; i < MAX_PARTICLES; i++) if (fx.pkind[i] === K_COIN) coin = i;
  assert.ok(coin >= 0);
  for (const reduced of [false, true]) {
    fx.page[coin] = fx.plife[coin] * FX_STYLE.coin.split / 2;
    fx.reduced = reduced;
    const l = logCtx();
    drawParticles(l.ctx);
    const ys = l.st.ops.filter(([k]) => k === 'ellipse').map(([, y]) => y);
    assert.ok(ys.length > 0);
    if (reduced) assert.ok(ys.every((y) => Math.abs(y - fx.py[coin]) < 1e-6));
    else assert.ok(ys.every((y) => y < fx.py[coin] - FX_STYLE.coin.hop * 0.9));
  }
});

// ---------- Block A: Randfaelle vom Tester ----------
test('Boss-Auftritt Tester: zweiter Boss loest erneut aus, neues Spiel (neuer Weg) setzt Merker zurueck', () => {
  const fx = createFx();
  const path = { points: [] };
  const b1 = { type: 'boss', x: 10, y: 10, radius: 18 };
  const b2 = { type: 'boss', x: 40, y: 10, radius: 18 };
  const s = { time: 1, path, enemies: [b1] };
  syncFx(fx, s);
  assert.equal(fx.entryStart, 1);
  s.time = 3; syncFx(fx, s);
  assert.equal(fx.entryStart, 1, 'gleicher Boss: kein zweiter Auftritt');
  s.time = 4; s.enemies = [b1, b2]; syncFx(fx, s);
  assert.equal(fx.entryStart, 4);
  assert.equal(fx.entryX, 40);
  // Neues Spiel: neuer Weg -> Reset, derselbe Boss-Bezug wird wieder als neu erkannt
  syncFx(fx, { time: 0.5, path: { points: [] }, enemies: [b1] });
  assert.equal(fx.entryStart, 0.5);
});

test('Boss-Auftritt Tester: ungueltige Koordinaten und reduced motion ohne Wackeln, kein Absturz', () => {
  const fx = createFx();
  syncFx(fx, { time: 1, path: { points: [] }, enemies: [null, { type: 'boss', x: NaN, y: undefined, radius: Infinity }] }, true);
  assert.equal(fx.entryX, 0);
  assert.equal(fx.entryY, 0);
  assert.equal(fx.entryR, 0);
  assert.equal(fx.entryReduced, true);
  assert.equal(fx.shakeStrength, 0);
});

test('B-068 Tester: Partikel-Obergrenze haelt bei Massen von Explosionen und Muenzen', async () => {
  const { observeEffect } = await import('../src/fx-system.js');
  const fx = createFx();
  for (let i = 0; i < 400; i++) {
    observeEffect(fx, { kind: 'explosion', x: i, y: i, r: 44 }, i * 0.01);
    observeEffect(fx, { kind: 'coin', x: i, y: i }, i * 0.01);
  }
  assert.ok(liveParticles(fx) <= MAX_PARTICLES, `${liveParticles(fx)} > ${MAX_PARTICLES}`);
  assert.ok(fx.shakeStrength <= SHAKE_MAX);
});

test('B-068 Tester: coinHop stetig an split und end, coinSpin an Grenzen', async () => {
  const { coinHop, coinSpin } = await import('../src/fx-system.js');
  const { FX_STYLE } = await import('../src/config.js');
  const c = FX_STYLE.coin;
  for (const k of [c.split, c.end]) {
    assert.ok(Math.abs(coinHop(k - 1e-7)) < 1e-4, `Sprung vor ${k}`);
    assert.ok(Math.abs(coinHop(k + 1e-7)) < 1e-4, `Sprung nach ${k}`);
  }
  assert.ok(!Object.is(coinHop(0), -0) && !Object.is(coinHop(c.split), -0));
  assert.equal(coinSpin(0), 1);
  assert.equal(coinSpin(-Infinity), 1);
  assert.ok(coinSpin(1 / (2 * c.spins)) === c.minWidth, 'Kante: Mindestbreite');
});

// ---------- B-095: Boss und Effekte Feinschliff ----------
test('B-095: Zeitsprung rueckwaerts im selben Spiel loest den Boss-Auftritt nicht erneut aus, neuer Boss schon', () => {
  const fx = createFx();
  const path = { points: [] };
  const boss = { type: 'boss', x: 10, y: 10, radius: 18 };
  const s = { time: 5, path, enemies: [boss] };
  syncFx(fx, s);
  assert.equal(fx.entryStart, 5);
  // Zeitsprung zurueck (Reset), Boss steht noch auf dem Feld: kein Ring, kein Wackeln
  s.time = 2; syncFx(fx, s);
  assert.equal(fx.entryStart, -Infinity, 'kein erneuter Auftritt');
  assert.equal(fx.shakeStrength, 0, 'kein Wackeln');
  s.time = 2.5; syncFx(fx, s);
  assert.equal(fx.entryStart, -Infinity, 'auch im naechsten Frame nicht');
  // ein spaeter erscheinender Boss loest normal aus
  const boss2 = { type: 'boss', x: 40, y: 10, radius: 18 };
  s.time = 3; s.enemies = [boss, boss2, null]; syncFx(fx, s);
  assert.equal(fx.entryStart, 3);
  assert.equal(fx.entryX, 40);
});

test('B-095: Treffer-Blitz dauert laut STIL.md 0,08 s', async () => {
  const { spawnHit, T_ARROW, K_FLASH } = await import('../src/fx-system.js');
  const { FX_STYLE } = await import('../src/config.js');
  assert.equal(FX_STYLE.hit.flashLife, 0.08);
  const fx = createFx();
  spawnHit(fx, T_ARROW, 10, 10);
  const i = fx.pkind.indexOf(K_FLASH);
  assert.ok(i >= 0);
  assert.ok(Math.abs(fx.plife[i] - 0.08) < 1e-6);
  updateParticles(fx, 0.09);
  assert.equal(fx.pkind.indexOf(K_FLASH), -1, 'nach 0,09 s verschwunden');
});

test('Boss-Auftritt B-095: Staub aus BOSS_ENTRY, bei reduzierter Bewegung keiner, Pool-Grenze bleibt', async () => {
  const { BOSS_ENTRY } = await import('../src/config.js');
  const { K_DUST } = await import('../src/fx-system.js');
  const path = { points: [] };
  const run = (reduced, extra = 0) => {
    const fx = createFx();
    const s = { time: 1, path, projectiles: [], effects: [], enemies: [] };
    syncFx(fx, s, reduced);
    for (let i = 0; i < extra; i++) spawnParticle(fx, K_SPARK, 0, 0, 0, 0, 10, 1);
    s.time = 1.02;
    s.enemies.push({ type: 'boss', x: 100, y: 80, radius: 18 });
    syncFx(fx, s, reduced);
    return fx;
  };
  const fx = run(false);
  const dust = [];
  for (let i = 0; i < MAX_PARTICLES; i++) if (fx.pkind[i] === K_DUST) dust.push(i);
  assert.equal(dust.length, BOSS_ENTRY.dustCount);
  for (const i of dust) {
    assert.equal(fx.plife[i], Math.fround(BOSS_ENTRY.dustLife));
    assert.ok(Math.hypot(fx.pvx[i], fx.pvy[i]) <= BOSS_ENTRY.dustSpeed + 1e-3, 'Tempo aus Config');
    assert.ok(Math.hypot(fx.pvx[i], fx.pvy[i]) > 0, 'Staub bewegt sich');
  }
  // Staub verschwindet nach seiner Lebensdauer
  updateParticles(fx, BOSS_ENTRY.dustLife / 2);
  updateParticles(fx, BOSS_ENTRY.dustLife / 2 + 0.01);
  assert.equal(fx.pkind.filter((k) => k === K_DUST).length, 0);
  // reduzierte Bewegung: kein Staub
  assert.equal(liveParticles(run(true)), 0, 'reduced motion: kein Staub');
  // voller Pool: Obergrenze MAX_PARTICLES bleibt
  assert.equal(liveParticles(run(false, MAX_PARTICLES)), MAX_PARTICLES);
});

test('Boss-Auftritt B-095: Staub wird ohne globalAlpha in der Staubfarbe gezeichnet', async () => {
  const { updateFx, drawBossEntry } = await import('../src/render-fx.js');
  const { BOSS_ENTRY } = await import('../src/config.js');
  const state = createGame();
  updateFx(state, false);
  state.time += 0.05;
  state.enemies.push(testEnemy({ type: 'boss', radius: ENEMY_TYPES.boss.radius }));
  updateFx(state, false);
  const fills = [];
  const props = {};
  let depth = 0;
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      return () => {
        if (k === 'save') depth++;
        if (k === 'restore') depth--;
        if (k === 'fill') fills.push(props.fillStyle);
      };
    },
    set(_, k, v) { props[k] = v; return true; },
  });
  drawBossEntry(ctx);
  assert.equal(fills.filter((c) => c === BOSS_ENTRY.dustColor).length, BOSS_ENTRY.dustCount);
  assert.equal(props.globalAlpha, undefined);
  assert.equal(depth, 0);
});

// ---------- Tester Block D: Randfälle B-095 ----------
test('B-095 Randfall: Zeitsprung vorwaerts setzt nicht zurueck, Boss wird nicht erneut ausgeloest, timeJump bleibt aus', () => {
  const fx = createFx();
  const path = { points: [] };
  const boss = { type: 'boss', x: 10, y: 10, radius: 18 };
  const s = { time: 5, path, enemies: [boss] };
  syncFx(fx, s);
  assert.equal(fx.entryStart, 5);
  s.time = 500; syncFx(fx, s);
  assert.equal(fx.timeJump, false);
  assert.equal(fx.entryStart, 5, 'kein neuer Auftritt nach Sprung vorwaerts');
});

test('B-095 Randfall: timeJump gilt nur einen Frame, neues Spiel (neuer Weg) zeigt den Auftritt wieder', () => {
  const fx = createFx();
  const path = { points: [] };
  const boss = { type: 'boss', x: 10, y: 10, radius: 18 };
  const s = { time: 5, path, enemies: [boss] };
  syncFx(fx, s);
  s.time = 1; syncFx(fx, s);
  assert.equal(fx.timeJump, true);
  s.time = 1.05; syncFx(fx, s);
  assert.equal(fx.timeJump, false, 'Merker nur im Sprung-Frame');
  // neuer Weg = neues Spiel: kein Zeitsprung, Boss loest aus
  const s2 = { time: 0.5, path: { points: [] }, enemies: [boss] };
  syncFx(fx, s2);
  assert.equal(fx.timeJump, false);
  assert.equal(fx.entryStart, 0.5);
});

test('B-095 Randfall: Staub bei vollem Partikel-Pool ueberschreibt nur, Pool bleibt begrenzt, kein Absturz', async () => {
  const { BOSS_ENTRY } = await import('../src/config.js');
  const { K_DUST, spawnBossDust } = await import('../src/fx-system.js');
  const fx = createFx();
  for (let i = 0; i < MAX_PARTICLES; i++) spawnParticle(fx, K_SPARK, 0, 0, 0, 0, 10, 1);
  assert.equal(liveParticles(fx), MAX_PARTICLES);
  for (let k = 0; k < 50; k++) spawnBossDust(fx, 100, 80, 18);
  assert.equal(liveParticles(fx), MAX_PARTICLES);
  const dust = Array.from(fx.pkind).filter((k) => k === K_DUST).length;
  assert.equal(dust, Math.min(MAX_PARTICLES, 50 * BOSS_ENTRY.dustCount));
  for (let i = 0; i < MAX_PARTICLES; i++) assert.ok(Number.isFinite(fx.px[i]) && Number.isFinite(fx.py[i]));
});

// ---------- B-112: Meteor-Animation ----------
import { meteorPhase, meteorStep, K_ROCK } from '../src/fx-system.js';
import { FX_STYLE as FXS_B112 } from '../src/config.js';

const meteorFx = (age, over = {}) => {
  const M = FXS_B112.meteor;
  const max = M.flight + M.blast + M.crater;
  return { kind: 'explosion', meteor: true, x: 200, y: 200, r: 100, ttl: max - age, max, ...over };
};

test('B-112 meteorPhase: Anflug -> Einschlag -> Krater -> none, u läuft 0..1', () => {
  const M = FXS_B112.meteor;
  const ph = (age) => ({ ...meteorPhase(meteorFx(age)) });
  assert.deepEqual(ph(0), { phase: 'flight', u: 0 });
  assert.equal(ph(M.flight / 2).phase, 'flight');
  assert.equal(ph(M.flight + 0.01).phase, 'blast');
  assert.ok(Math.abs(ph(M.flight + M.blast / 2).u - 0.5) < 1e-9);
  assert.equal(ph(M.flight + M.blast + 0.01).phase, 'crater');
  assert.equal(ph(M.flight + M.blast + M.crater).phase, 'none', 'ttl 0 = vorbei');
  for (const bad of [null, {}, { ttl: NaN, max: 1 }, { ttl: 2, max: 1 }]) assert.equal(meteorPhase(bad).phase, 'none');
});

test('B-112 meteorStep: Einschlag genau einmal nach dem Anflug, Brocken und Funken begrenzt, Wackeln nur ohne reduced motion', () => {
  const M = FXS_B112.meteor;
  const fx = createFx();
  const e = meteorFx(0.05);
  assert.equal(meteorStep(fx, e, 1), false, 'im Anflug noch nichts');
  assert.equal(liveParticles(fx), 0);
  e.ttl -= M.flight;
  assert.equal(meteorStep(fx, e, 1.3), true);
  const n = liveParticles(fx);
  assert.equal(n, M.sparks + M.rocks + M.smoke);
  assert.ok(fx.pkind.some((k) => k === K_ROCK));
  assert.ok(fx.shakeStrength > 0 && fx.shakeStrength <= SHAKE_MAX);
  assert.equal(meteorStep(fx, e, 1.31), false, 'nur einmal');
  assert.equal(liveParticles(fx), n);

  const calm = createFx();
  assert.equal(meteorStep(calm, meteorFx(M.flight + 0.01), 1, true), true);
  assert.equal(calm.shakeStrength, 0, 'reduced motion: kein Wackeln');
  assert.ok(!calm.pkind.some((k) => k === K_ROCK || k === K_SPARK), 'reduced motion: keine fliegenden Brocken/Funken');
  assert.equal(liveParticles(calm), M.smoke);

  const late = createFx();
  assert.equal(meteorStep(late, meteorFx(M.flight + M.blast + 1), 5), false, 'vergangener Einschlag wird nicht nachgeholt');
  assert.equal(liveParticles(late), 0);
  assert.equal(meteorStep(late, { kind: 'explosion', x: 1, y: 1, r: 40, ttl: 0.3, max: 0.3 }, 5), false, 'Kanonen-Explosion ist kein Meteor');
});

test('B-112 syncFx: Meteor erzeugt beim ersten Sehen keine Kanonen-Partikel, der Einschlag folgt mit der Spielzeit; viele Meteore sprengen den Pool nicht', () => {
  const M = FXS_B112.meteor;
  const fx = createFx();
  const s = fxState(2);
  const e = meteorFx(0);
  s.effects.push(e);
  syncFx(fx, s);
  assert.equal(liveParticles(fx), 0);
  assert.equal(fx.shakeStrength, 0);
  s.time += M.flight + 0.02;
  e.ttl -= M.flight + 0.02;
  syncFx(fx, s);
  assert.ok(liveParticles(fx) > 0);
  assert.equal(fx.shakeStart, s.time);
  // 30 Meteore auf einmal: Ringpuffer bleibt in der Grenze
  for (let i = 0; i < 30; i++) s.effects.push(meteorFx(M.flight + 0.01, { x: i * 10 }));
  syncFx(fx, s);
  assert.ok(liveParticles(fx) <= MAX_PARTICLES);
});

// ---------- B-112 Tester: resetFx und Ablauf über syncFx ----------
import { resetFx as resetFxB112 } from '../src/fx-system.js';

test('B-112 Tester: Einschlag über syncFx genau einmal, nach resetFx kein Nachholen eines alten Kraters', () => {
  const M = FXS_B112.meteor;
  const fx = createFx();
  const s = fxState(2);
  const e = meteorFx(M.flight + 0.01);
  s.effects.push(e);
  syncFx(fx, s);
  const n = liveParticles(fx);
  assert.ok(n > 0);
  for (let i = 0; i < 3; i++) { s.time += 0.01; e.ttl -= 0.01; syncFx(fx, s); }
  assert.ok(liveParticles(fx) <= n, 'kein zweiter Einschlag in Folgeframes');
  resetFxB112(fx);
  assert.equal(liveParticles(fx), 0);
  const old = meteorFx(M.flight + M.blast + 0.5);
  const s2 = fxState(10);
  s2.effects.push(old);
  syncFx(fx, s2);
  assert.equal(liveParticles(fx), 0, 'Krater nach Reset löst keinen Einschlag aus');
  assert.equal(fx.shakeStrength, 0);
});

// ---------- B-127: Nekromantin und Skelett ----------

import { observeEnemy, observeEffect, K_SUMMON } from '../src/fx-system.js';

test('B-127: Boss-Auftritt auch für die Nekromantin, nicht für Skelette; Beschwörung erzeugt grüne Funken', () => {
  const fx = createFx();
  observeEnemy(fx, { type: 'skeleton', x: 10, y: 10, radius: 10 }, 1, false);
  assert.equal(bossEntryProgress(1, fx.entryStart ?? -99), -1);
  observeEnemy(fx, { type: 'necro', x: 50, y: 60, radius: 18 }, 2, false);
  assert.equal(fx.entryStart, 2);
  assert.equal(fx.entryX, 50);
  const g = createFx();
  observeEffect(g, { kind: 'summon', x: 30, y: 40, ttl: 0.6, max: 0.6 }, 0, false);
  const n = Array.from(g.pkind).filter((k) => k === K_SUMMON).length;
  assert.equal(n, FX_STYLE_B127.summon.count);
  const calm = createFx();
  observeEffect(calm, { kind: 'summon', x: 30, y: 40, ttl: 0.6, max: 0.6 }, 0, true);
  for (let i = 0; i < MAX_PARTICLES; i++) if (calm.pkind[i] === K_SUMMON) assert.equal(calm.pvy[i], 0, 'reduzierte Bewegung: steigt nicht');
});
import { FX_STYLE as FX_STYLE_B127 } from '../src/config.js';

// ---------- Stil 1 (G8): Effekte in der Sternsprache des Entwurfs ----------
test('Stil 1 Effekte: starPath und zigPath wie star()/zig() im Entwurf (Punkte, Radien, Enden, Ausschlag)', async () => {
  const { starPath, zigPath } = await import('../src/draw-utils.js');
  const pts = [];
  const ctx = { moveTo: (x, y) => pts.push([x, y]), lineTo: (x, y) => pts.push([x, y]), closePath: () => pts.push('Z') };
  starPath(ctx, 10, 20, 40, 22, 9, 0.2);
  assert.equal(pts.length, 19);
  assert.equal(pts[18], 'Z');
  pts.slice(0, 18).forEach(([x, y], i) => assert.ok(Math.abs(Math.hypot(x - 10, y - 20) - (i % 2 ? 22 : 40)) < 1e-9, `Zacke ${i}`));
  pts.length = 0;
  zigPath(ctx, 0, 0, 100, 0, 7, 8);
  assert.equal(pts.length, 8);
  assert.deepEqual(pts[0], [0, 0]);
  assert.ok(Math.abs(pts[7][0] - 100) < 1e-9 && Math.abs(pts[7][1]) < 1e-9);
  assert.ok(pts.every(([, y]) => Math.abs(y) <= 8 + 1e-9) && pts.some(([, y]) => Math.abs(y) > 4));
  const flip = [];
  zigPath({ moveTo: (x, y) => flip.push(y), lineTo: (x, y) => flip.push(y) }, 0, 0, 100, 0, 7, 8, true, -1);
  flip.forEach((y, i) => assert.ok(Math.abs(y + pts[i][1]) < 1e-9, 'sign kehrt die Zacken um'));
});

test('Stil 1 Effekte: Explosion mit Lichthof/Rauch unter und drei Sternen über den Figuren, Blitz als Zickzack in drei Lagen', async () => {
  const { drawEffectUnder, drawEffectOver } = await import('../src/render-fx.js');
  const { FX_STYLE } = await import('../src/config.js');
  const EX = FX_STYLE.explosion;
  const ex = { kind: 'explosion', x: 200, y: 200, r: 44, ttl: 0.2, max: 0.3 };
  const under = logCtx();
  drawEffectUnder(under.ctx, ex);
  const over = logCtx();
  drawEffectOver(over.ctx, ex);
  const stars = EX.stars.map((s) => s[4]);
  assert.ok(under.st.ops.some(([k, c]) => k === 'fill' && c === EX.fill), 'Lichthof unten');
  assert.ok(!under.st.ops.some(([, c]) => stars.includes(c)), 'keine Sterne unter den Figuren');
  for (const c of stars) assert.ok(over.st.ops.some(([k, x]) => k === 'fill' && x === c), `Stern ${c} oben`);
  for (const l of [under, over]) { assert.equal(l.st.depth, 0); assert.equal(l.props.globalAlpha === undefined || l.props.globalAlpha === 1, true); }
  // Größe: wächst schnell, schrumpft dann; abgelaufen zeichnet nichts
  const radius = (ttl) => { let r = 0; const c = { moveTo: (x, y) => { r = Math.max(r, Math.hypot(x - 200, y - 200)); }, lineTo: (x, y) => { r = Math.max(r, Math.hypot(x - 200, y - 200)); } }; drawEffectOver(new Proxy({}, { get: (_, k) => c[k] || (() => {}), set: () => true }), { ...ex, ttl }); return r; };
  assert.ok(radius(0.28) < radius(0.2) && radius(0.02) < radius(0.2) && radius(0) === 0);
  assert.ok(Math.abs(radius(0.3 * (1 - EX.grow)) - (EX.stars[0][0] * TILE) / 57) < 0.5, 'Außenstern 1,4 Kacheln breit');
  // Blitz: drei Lagen (Schein, Kontur, Kern), Zickzack mit mehr Punkten als Zielen, flackert über die Restzeit
  const bolt = (ttl) => {
    const props = {};
    const log = [];
    const ctx = new Proxy({}, { get: (_, k) => (k in props ? props[k] : (...a) => log.push(k === 'stroke' ? 'stroke:' + props.strokeStyle : k + ':' + a.map((v) => (typeof v === 'number' ? v.toFixed(2) : v)).join(','))), set: (_, k, v) => { props[k] = v; return true; } });
    drawEffectOver(ctx, { kind: 'bolt', points: [{ x: 0, y: 0 }, { x: 120, y: 0 }, { x: 120, y: 90 }], ttl, max: 0.25 });
    return log;
  };
  const b = bolt(0.2);
  assert.deepEqual(b.filter((c) => c.startsWith('stroke:')), ['stroke:' + FX_STYLE.bolt.outer, 'stroke:' + FX_STYLE.bolt.mid, 'stroke:' + FX_STYLE.bolt.core]);
  assert.ok(b.filter((c) => c.startsWith('lineTo')).length > 4, 'Zickzack');
  assert.notDeepEqual(bolt(0.2), bolt(0.15), 'flackert');
  assert.deepEqual(bolt(0.2), b, 'deterministisch');
});

test('B-168: dodge-Effekt zeigt Text "Verfehlt", Blitz und Nachbild; reduziert ohne Nachbild; ausgeglichen bei kaputten Werten', async () => {
  const { drawEffectOver } = await import('../src/render-fx.js');
  const D = FX_STYLE_B127.dodge;
  const run = (age, reduced) => { const texts = []; const m = mockCtx(); const ctx = new Proxy(m.ctx, { get: (t, k) => (k === 'fillText' ? (x) => texts.push(x) : t[k]), set: (t, k, v) => { t[k] = v; return true; } });
    drawEffectOver(ctx, { kind: 'dodge', x: 50, y: 50, ttl: D.life - age, max: D.life }, reduced); assert.equal(m.depth, 0); return { m, texts }; };
  const early = run(0.05, false);
  assert.deepEqual(early.texts, ['Verfehlt']);
  assert.ok(early.m.counts.arc >= 1, 'Blitz');
  const fills = early.m.counts.fill;
  const red = run(0.05, true);
  assert.deepEqual(red.texts, ['Verfehlt']);
  assert.ok(!red.m.counts.arc && fills > (red.m.counts.fill || 0), 'reduziert: kein Blitz, kein Nachbild');
  assert.ok(!run(0.3, false).m.counts.arc, 'Blitz nur kurz');
  for (const ttl of [NaN, -1, 5]) for (const r of [false, true]) drawEffectOver(mockCtx().ctx, { kind: 'dodge', x: 1, y: 1, ttl, max: 0.4 }, r);
});

// ---------- B-169: Panzerkäfer (Platzhalter-Darstellung) ----------
test('B-169 shellBreak-Effekt zeichnet ausgewogen', async () => {
  const { drawEffectOver } = await import('../src/render-fx.js');
  const { FX_STYLE: F } = await import('../src/config.js');
  // B-169 final: Splitter-Dreiecke und Ring, ausgewogen auch reduziert und bei kaputten Werten
  const sb = (age, reduced) => { const m = mockCtx(); drawEffectOver(m.ctx, { kind: 'shellBreak', x: 50, y: 50, ttl: F.shellBreak.life - age, max: F.shellBreak.life }, reduced); assert.equal(m.depth, 0); return m.counts; };
  assert.equal(sb(0.05, false).closePath, F.shellBreak.shards);
  assert.equal(sb(0.05, false).arc, 1, 'Ring');
  assert.ok(!sb(0.4, false).arc, 'Ring nur kurz');
  assert.equal(sb(0.05, true).closePath, F.shellBreak.shards);
  for (const ttl of [NaN, -1, 5]) for (const r of [false, true]) drawEffectOver(mockCtx().ctx, { kind: 'shellBreak', x: 1, y: 1, ttl, max: 0.4 }, r);
});

// ---------- B-167 bis B-170: finale Figuren der neuen Gegner ----------
test('B-167 Fledermaus: Spannweite 0,8-0,95 Kachel, fliegt >= 15 Entwurfs-px über dem Fußpunkt, zweites Flügelbild', async () => {
  const { enemyFigure, ENEMY_KINDS } = await import('../src/figures.js');
  const { boxOf } = await import('../src/svg-figure.js');
  const { FIGURE_STYLE: S } = await import('../src/config.js');
  for (const v of [0, 1]) {
    const f = enemyFigure('bat', false, v);
    const b = boxOf(f.els.filter((e) => e.stroke === S.outline));
    const w = (b[2] - b[0]) / S.unit;
    assert.ok(w >= 0.8 && w <= 0.95, `Bild ${v}: Breite ${w.toFixed(2)}`);
    assert.ok(f.h - b[3] >= 15, `Bild ${v}: Luft ${f.h - b[3]}`);
  }
  assert.notEqual(enemyFigure('bat', false, 1), enemyFigure('bat', false, 0));
  assert.ok(!ENEMY_KINDS.some((k) => k.includes('_') || /^\d/.test(k)), 'ENEMY_KINDS nur echte Typen');
});

test('B-167 Fledermaus: Schatten am Fußpunkt vor der Figur, Flügelschlag; reduziert und gefroren fest', async () => {
  const { ENEMY_STYLE: ES } = await import('../src/config.js');
  const { enemyFootY } = await import('../src/render-enemies.js');
  const r = await recordEnemy({ type: 'bat' }, 0.3);
  const i = r.calls.findIndex((c) => c.startsWith('ellipse:') && c.includes('|' + ES.bat.shadow + '|'));
  assert.ok(i >= 0 && i < r.calls.findIndex((c) => c.startsWith('save:')), 'Schatten vor der Figur');
  assert.ok(Math.abs(parseFloat(r.calls[i].split(':')[1].split(',')[1]) - enemyFootY(r.e)) < 0.01, 'Schatten am Fußpunkt');
  const frames = new Set();
  for (const t of [0, 0.07, 0.13, 0.2]) frames.add((await recordEnemy({ type: 'bat' }, t)).print);
  assert.ok(frames.size >= 3, 'bewegt sich');
  const red = new Set();
  for (const t of [0, 0.2, 0.33]) red.add((await recordEnemy({ type: 'bat' }, t, undefined, true)).print);
  assert.equal(red.size, 1, 'reduziert: kein Bildwechsel, kein Wippen');
});

test('B-168 Irrlicht: Lichthof flackert im Bereich, reduziert fest; schwebt statt zu gehen', async () => {
  const { drawWispGlow } = await import('../src/render-enemies.js');
  const { ENEMY_STYLE: ES } = await import('../src/config.js');
  const alphas = new Set();
  for (const t of [0, 0.12, 0.25, 0.37, 0.5, 0.61, 2, 7.3]) {
    const m = mockCtx();
    drawWispGlow(m.ctx, { id: 2, x: 10, y: 10 }, t);
    const a = parseFloat(m.props.fillStyle.split(',')[3]);
    assert.ok(a >= ES.wisp.glowAlpha * ES.wisp.flicker[0] - 1e-3 && a <= ES.wisp.glowAlpha * ES.wisp.flicker[1] + 1e-3, `Alpha ${a}`);
    alphas.add(a);
  }
  assert.ok(alphas.size >= 3, 'flackert');
  const fixed = new Set();
  for (const t of [0, 0.3, NaN]) { const m = mockCtx(); drawWispGlow(m.ctx, { id: 2, x: 10, y: 10 }, t, true); fixed.add(m.props.fillStyle); }
  assert.equal(fixed.size, 1, 'reduziert fest');
  for (const t of [NaN, Infinity, -1]) assert.equal((await recordEnemy({ type: 'wisp' }, t)).depth, 0);
});

test('B-169 Panzerkäfer: Schalen-Stufen nach Schichten, Stufe 0 deutlich schmaler, Figur wechselt mit e.shell', async () => {
  const { enemyFigure, shellStage } = await import('../src/figures.js');
  const { boxOf } = await import('../src/svg-figure.js');
  assert.deepEqual([5, 4, 3, 2, 1, 0, -1, NaN, undefined].map(shellStage), [5, 5, 3, 3, 1, 0, 0, 5, 5]);
  const dome = (stage) => { const f = enemyFigure('beetle', false, stage); const b = boxOf(f.els.filter((e) => e.fill === '#b0703a' || e.fill === '#e9a98c')); return b[2] - b[0]; };
  assert.ok(dome(5) - dome(0) >= 10, `Kuppel ${dome(5)} -> ${dome(0)}`);
  const prints = new Set();
  for (const shell of [5, 3, 1, 0]) prints.add((await recordEnemy({ type: 'beetle', shell })).print);
  assert.equal(prints.size, 4, 'vier Stufen sichtbar verschieden');
  assert.equal((await recordEnemy({ type: 'beetle', shell: 4 })).print, (await recordEnemy({ type: 'beetle', shell: 5 })).print);
  for (const shell of [NaN, -3, 99, 'x']) assert.equal((await recordEnemy({ type: 'beetle', shell, slowUntil: 99 })).depth, 0);
});

test('B-170 Glutling: nie Eis, Dampf beim Kälteschock, Funken mit Obergrenze, reduziert ohne Funken', async () => {
  const { ENEMY_STYLE: ES, ABILITIES } = await import('../src/config.js');
  const { setSpriteFactory } = await import('../src/sprites.js');
  const { drawEnemy } = await import('../src/render-enemies.js');
  const keys = [];
  setSpriteFactory((w, h) => ({ width: w, height: h, getContext: () => mockCtx().ctx }));
  try {
    const sp = await import('../src/sprites.js');
    const m = mockCtx();
    const ctx = new Proxy(m.ctx, { get: (t, k) => (k === 'getTransform' ? () => ({ a: 3, b: 0 }) : t[k]), set: (t, k, v) => { t[k] = v; return true; } });
    const before = sp.spriteStats.builds;
    drawEnemy(ctx, { id: 1, type: 'ember', x: 5, y: 5, dist: 0, hp: 5, maxHp: 5, slowUntil: 0, speed: 2 }, 1, null);
    drawEnemy(ctx, { id: 1, type: 'ember', x: 5, y: 5, dist: 0, hp: 5, maxHp: 5, slowUntil: 99, speed: 2 }, 1, null);
    keys.push(sp.spriteStats.builds - before);
  } finally { setSpriteFactory(); }
  assert.deepEqual(keys, [1], 'gefroren und normal: dasselbe Sprite (kein Eis)');
  const steam = (r) => r.calls.filter((c) => c.startsWith('arc:') && c.includes('|rgba(' + ES.ember.steamRgb)).length;
  const t = 10, start = t - 0.1;
  const hit = await recordEnemy({ type: 'ember', slowUntil: start + ABILITIES.freeze.duration }, t);
  assert.equal(steam(hit), ES.ember.steamPuffs.length, 'Dampfwölkchen');
  assert.ok(!hit.print.includes('rgba(223,247,255,'), 'kein Eis');
  assert.equal(steam(await recordEnemy({ type: 'ember', slowUntil: start + ABILITIES.freeze.duration }, t, undefined, true)), ES.ember.steamPuffs.length);
  assert.equal(steam(await recordEnemy({ type: 'ember', slowUntil: start + ABILITIES.freeze.duration }, t + 1)), 0, 'Dampf nur kurz');
  const sparks = (r) => r.calls.filter((c) => c.startsWith('arc:') && c.includes('|' + ES.ember.sparkColor + '|')).length;
  let seen = 0;
  for (const time of [0, 0.15, 0.4, 0.77, 1.3]) {
    const n = sparks(await recordEnemy({ type: 'ember' }, time)) - sparks(await recordEnemy({ type: 'ember' }, time, undefined, true));
    assert.ok(n >= 0 && n <= ES.ember.sparkMax, `Funken ${n}`);
    seen = Math.max(seen, n);
  }
  assert.ok(seen > 0, 'Funken sichtbar');
  for (const time of [NaN, Infinity, -2]) for (const slowUntil of [NaN, undefined, 99]) assert.equal((await recordEnemy({ type: 'ember', slowUntil }, time)).depth, 0);
});

// ---------- B-180: Nekromantin als Endboss (Optik) ----------

test('B-180 Nekromantin: Phase-2-Variante magenta statt grün, Box höher als der Oger-König, Umhang als eigener Teil', async () => {
  const { enemyFigure, NECRO_VARIANT_P2 } = await import('../src/figures.js');
  const { FIGURE_STYLE: S, ENEMY_STYLE } = await import('../src/config.js');
  const N = ENEMY_STYLE.necro;
  const p1 = await recordEnemy({ type: 'necro' });
  const p2 = await recordEnemy({ type: 'necro', phase: 2 });
  assert.ok(p1.print.includes(N.glow) && !p1.print.includes(N.glow2), 'Phase 1 grün');
  assert.ok(p2.print.includes(N.glow2) && !p2.print.includes(N.glow), 'Phase 2 magenta, kein Grün');
  assert.ok(!p2.print.includes('rgba(125,255,154,'), 'Phase 2: auch kein halbdurchsichtiges Grün');
  const f = enemyFigure('necro', false), boss = enemyFigure('boss', false);
  assert.ok(f.h * S.necroScale > boss.h * S.bossScale, 'Nekromantin höher als der Oger-König (Box)');
  assert.ok((await figureSize('necro')).h > (await figureSize('boss')).h, 'Nekromantin höher als der Oger-König (Konturen)');
  assert.ok(f.cloak.length > 0 && f.front.length > 0 && f.back.length > 0, 'Umhang getrennt (weht live)');
  assert.notEqual(enemyFigure('necro', false, NECRO_VARIANT_P2), f, 'Variante eigenes Bild');
  // verlangsamt: Reif am Saum statt Eisblock (kein Lichthof, kein Kristall wie bei anderen Typen)
  const slow = enemyFigure('necro', true);
  assert.ok(!slow.glow && !slow.shell, 'nie Eisblock');
  assert.ok(slow.els.length > f.els.length, 'Reif kommt dazu');
});

test('B-180 Nekromantin: Umhang und Kugel bewegen sich, reduced motion steht', async () => {
  const live = (r) => r.calls.filter((c) => c.startsWith('arc:') || c.startsWith('transform:')).join('\n');
  assert.notEqual(live(await recordEnemy({ type: 'necro' }, 0.3)), live(await recordEnemy({ type: 'necro' }, 0.9)), 'Kugelschein pulsiert');
  assert.ok((await recordEnemy({ type: 'necro' }, 0.5)).print.includes('transform:'), 'Umhang weht (skewX)');
  assert.ok(!(await recordEnemy({ type: 'necro' }, 0.5, undefined, true)).print.includes('transform:'), 'reduced: Umhang steht');
  const r1 = await recordEnemy({ type: 'necro' }, 0.3, undefined, true), r2 = await recordEnemy({ type: 'necro' }, 0.9, undefined, true);
  assert.equal(live(r1).replace(/transform:.*/g, ''), live(r2).replace(/transform:.*/g, ''), 'reduced: Kugel pulsiert nicht');
});

test('B-180 Nekromantin: Aura nur bei der Nekromantin, dreht (Phase 2 schneller), reduced ohne Drehung, ausgewogen', async () => {
  const { drawNecroAura, necroAuraAngle } = await import('../src/render-necro.js');
  const { ENEMY_STYLE } = await import('../src/config.js');
  const N = ENEMY_STYLE.necro;
  for (const type of ALL_ENEMIES) {
    const m = mockCtx();
    drawNecroAura(m.ctx, { type, x: 100, y: 100 }, 1);
    assert.equal((m.counts.ellipse || 0) > 0, type === 'necro', `${type}: Aura`);
    assert.equal(m.depth, 0);
    assert.equal(m.props.globalAlpha, undefined);
  }
  const e = { type: 'necro' };
  assert.ok(Math.abs(necroAuraAngle(e, N.auraTurn / 4) - Math.PI / 2) < 1e-9, 'eine Umdrehung in auraTurn s');
  assert.ok(Math.abs(necroAuraAngle({ phase: 2 }, N.auraTurn2 / 4) - Math.PI / 2) < 1e-9, 'Phase 2: auraTurn2');
  assert.equal(necroAuraAngle(e, 3, true), 0, 'reduced: keine Drehung');
  assert.equal(necroAuraAngle(e, NaN), 0);
  const m = mockCtx();
  drawNecroAura(m.ctx, { type: 'necro', x: NaN, y: 1 }, 1);
  assert.equal(m.counts.ellipse || 0, 0, 'kaputte Lage: nichts');
});

test('B-180 Nekromantin: kreisende Schädel nur in Phase 2, Schild-Kugel nur solange der Schild hält, ausgewogen', async () => {
  const { skullOffsets } = await import('../src/render-necro.js');
  const { ENEMY_STYLE } = await import('../src/config.js');
  const N = ENEMY_STYLE.necro;
  const skulls = (r) => r.calls.filter((c) => c.startsWith('arc:') && c.includes('|' + N.skull + '|')).length;
  const base = await recordEnemy({ type: 'necro' });
  const p2 = await recordEnemy({ type: 'necro', phase: 2 }, 1.3);
  assert.equal(skulls(p2), skulls(base) + 2, 'zwei Schädel kreisen');
  assert.notDeepEqual(skullOffsets(0.2), skullOffsets(1.1), 'Schädel bewegen sich');
  const still = skullOffsets(5, true);
  assert.ok(still[0][0] > 0 && still[1][0] < 0 && still.every((s) => s[2] && Math.abs(s[1]) < 1e-9), 'reduced: stehen links und rechts');
  const on = await recordEnemy({ type: 'necro', phase: 2, shieldUntil: 5 }, 4);
  const off = await recordEnemy({ type: 'necro', phase: 2, shieldUntil: 5 }, 5.5);
  assert.ok(on.print.includes('|' + N.shieldColor) && !off.print.includes('|' + N.shieldColor), 'Schild nur bis shieldUntil');
  for (const r of [on, off, p2]) { assert.equal(r.depth, 0); assert.equal(r.props.globalAlpha, undefined); }
});

test('B-180 Phasenwechsel: ein Ereignis ergibt genau einen Effekt (Druckwelle, Schrift), Wackeln, Beschwörungs-Fleck', async () => {
  const { drawEffectOver, drawEffectUnder } = await import('../src/render-fx.js');
  const { ENEMY_STYLE } = await import('../src/config.js');
  const N = ENEMY_STYLE.necro;
  const ev = { kind: 'phase2', id: 1, x: 100, y: 100, ttl: 2, max: 2 };
  // Zeichnet alle Effekte einer Liste wie render.js; zählt Schriften und Ringe
  const frame = (effects, reduced = false) => {
    const m = mockCtx();
    const out = { texts: [], rings: [] };
    const ctx = new Proxy(m.ctx, {
      get: (t, k) => (k === 'fillText' ? (txt) => out.texts.push(txt) : k === 'arc' ? (...a) => out.rings.push(a[2]) : t[k]),
      set: (t, k, v) => { t[k] = v; return true; },
    });
    for (const e of effects) drawEffectOver(ctx, e, reduced);
    assert.equal(m.depth, 0);
    return out;
  };
  const list = [{ kind: 'coin', x: 1, y: 1, ttl: 1, max: 1, text: '+1' }, ev];
  const at = (age, reduced) => frame([{ ...ev, ttl: ev.max - age }], reduced);
  assert.deepEqual(frame(list).texts.filter((t) => t === N.text), [N.text], 'genau eine Schrift „Zweite Phase!“');
  assert.equal(at(0.05).rings.length, 1, 'Druckwelle am Anfang');
  assert.equal(at(N.waveLife + 0.05).rings.length, 0, 'Druckwelle nach waveLife vorbei');
  assert.deepEqual(at(N.textLife + 0.05).texts, [], 'Schrift nach textLife vorbei');
  assert.ok(at(0.5 * N.waveLife).rings[0] > at(0.05).rings[0], 'Druckwelle wächst');
  assert.equal(at(0.5 * N.waveLife, true).rings[0], at(0.05, true).rings[0], 'reduced: wächst nicht');
  // Wackeln wie beim Boss-Auftritt, reduced ohne
  for (const reduced of [false, true]) {
    const f = createFx();
    syncFx(f, { time: 1, effects: [{ ...ev }], enemies: [], projectiles: [] }, reduced);
    assert.equal(shakeAmplitude(1, f.shakeStart, f.shakeStrength) > 0, !reduced, `Wackeln reduced=${reduced}`);
  }
  // Beschwörung: Bodenfleck (grün, Phase 2 magenta) unter den Figuren, Schädel darüber
  const spot = (p2) => { const m = mockCtx(); drawEffectUnder(m.ctx, { kind: 'summon', x: 50, y: 50, ttl: 0.3, max: 0.6, p2 }); assert.equal(m.depth, 0); return m.props.fillStyle; };
  assert.ok(spot(false).startsWith('rgba(125,255,154,') && spot(true).startsWith('rgba(255,95,208,'), 'Fleck in Phasenfarbe');
  const skull = mockCtx();
  drawEffectOver(skull.ctx, { kind: 'summon', x: 50, y: 50, ttl: 0.3, max: 0.6 });
  assert.ok(skull.counts.arc > 0 && skull.depth === 0, 'Schädel steigt auf');
});

// ---------- B-179: Elite-Abzeichen ----------

test('B-179 Elite: Goldstern und Fußring nur mit elite, je Eigenschaft eigenes Zeichen, Bosse nie, unbekannt crasht nicht', async () => {
  const { ENEMY_STYLE } = await import('../src/config.js');
  const E = ENEMY_STYLE.elite;
  const plain = await recordEnemy({ type: 'grunt' });
  assert.ok(!plain.print.includes('|' + E.gold + '|'), 'ohne elite kein Stern');
  const prints = {};
  for (const trait of ['shield', 'regen', 'swift', 'unbekannt']) {
    const r = await recordEnemy({ type: 'grunt', elite: trait, ward: 3 }, 0.7);
    assert.ok(r.print.includes('fill:|' + E.gold + '|'), `${trait}: Goldstern`);
    assert.ok(r.calls.some((c) => c.startsWith('ellipse:') && c.includes('|' + E.ring.slice(0, E.ring.lastIndexOf(',')))), `${trait}: Fußring`);
    assert.equal(r.depth, 0, `${trait}: save/restore`);
    // globalAlpha setzt hier die Schild-Blase (B-126, save/restore), das Abzeichen selbst nutzt Farben mit Alpha
    prints[trait] = r.calls.filter((c) => !c.startsWith('ellipse:')).join('\n');
  }
  const keys = Object.keys(prints);
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) assert.notEqual(prints[keys[i]], prints[keys[j]], `${keys[i]} == ${keys[j]}`);
  assert.ok(prints.shield.includes('|' + E.shield + '|'), 'Schild-Zeichen gefüllt');
  for (const type of ['boss', 'necro']) {
    const r = await recordEnemy({ type, elite: 'shield' });
    assert.ok(!r.print.includes(E.ring.slice(0, E.ring.lastIndexOf(','))), `${type}: kein Elite-Abzeichen (Fußring)`); // Gold allein zeigt auch die Krone
  }
});

test('B-179 Elite: Abzeichen mindestens minPx, über der Figur, reduced motion und eingefroren ohne Versatz', async () => {
  const { eliteBadgeSize, eliteGlyph } = await import('../src/render-elite.js');
  const { ENEMY_STYLE } = await import('../src/config.js');
  const E = ENEMY_STYLE.elite;
  assert.ok(eliteBadgeSize(1) >= E.minPx && eliteBadgeSize(0.1) === E.minPx && eliteBadgeSize(2) > eliteBadgeSize(1));
  assert.equal(eliteBadgeSize(NaN), eliteBadgeSize(1));
  assert.deepEqual(['swift', 'shield', 'regen', 'x', undefined].map(eliteGlyph), ['fast', 'shield', 'heal', null, null]);
  // Stern liegt oberhalb der Figur-Oberkante (Teile davon), Fußpunkt-Ring am Boden
  for (const trait of ['swift', 'regen']) {
    const still = new Set();
    for (const time of [0, 0.3, 0.7]) still.add((await recordEnemy({ type: 'grunt', elite: trait }, time, undefined, true)).calls.filter((c) => !c.startsWith('translate:') && !c.startsWith('rotate:') && !c.startsWith('scale:')).filter((c) => c.includes(E.cream) || c.includes(E.healA) || c.includes(E.ring)).join('\n'));
    assert.equal(still.size, 1, `${trait}: reduced ohne Versatz`);
    const moving = new Set();
    for (const time of [0, 0.2, 0.45]) moving.add((await recordEnemy({ type: 'grunt', elite: trait }, time)).calls.filter((c) => c.includes(E.cream) || c.includes(E.healA)).join('\n'));
    assert.ok(moving.size > 1, `${trait}: Zeichen bewegen sich`);
  }
});

// ---------- B-173/B-174: Stufe 3 (Ruhe-Animation, Spuren, Teilchen-Obergrenze, Effekte) ----------

test('Stufe 3 Hilfen: idlePose ruht bei reduced motion, bewegt sich sonst; shownLevel; trailTail; Budget', async () => {
  const { idlePose, shownLevel, trailTail, createBudget, takeBudget, resetBudget } = await import('../src/tower-fx.js');
  const { FIGURE_STYLE } = await import('../src/config.js');
  for (const [type, cfg] of Object.entries(FIGURE_STYLE.idle)) {
    const rest = { ...idlePose(cfg, 0.7, true) };
    assert.deepEqual([rest.dx, rest.dy, rest.sx, rest.sy, rest.skew, rest.alpha, rest.spark], [0, 0, 1, 1, 0, 1, true], `${type}: Grundstellung`);
    assert.deepEqual({ ...idlePose(cfg, NaN, false) }, rest, `${type}: ungültige Zeit`);
    const moved = [0.3, 0.7, 1.1].some((t) => { const p = idlePose(cfg, t, false); return p.dx || p.dy || p.sx !== 1 || p.skew || p.alpha !== 1; });
    assert.ok(moved, `${type}: bewegt sich`);
    for (let t = 0; t < 6; t += 0.13) {
      const p = idlePose(cfg, t, false);
      assert.ok(p.alpha >= 0 && p.alpha <= 1 && p.sx > 0 && Math.abs(p.dy) <= 8 + 1e-9 && Math.abs(p.skew) <= 0.06, `${type} t=${t}`);
    }
  }
  const sparks = new Set([0.1, 0.3, 0.5, 0.8].map((t) => idlePose(FIGURE_STYLE.idle.lightning, t, false).spark));
  assert.equal(sparks.size, 2, 'Funke blinkt');
  assert.equal(shownLevel(3, 0.1, 0.42), 2);
  assert.equal(shownLevel(3, 0.5, 0.42), 3);
  assert.equal(shownLevel(3, undefined, 0.42), 3);
  assert.equal(shownLevel(2, 0.1, 0.42), 2);
  // Spur: 14 % der Strecke, mindestens 18 px, nie hinter den Start
  const [x] = trailTail(0, 0, 100, 0, 300, 0, 0.14, 18);
  assert.ok(Math.abs(x - (100 - 42)) < 1e-9);
  assert.deepEqual(trailTail(0, 0, 10, 0, 20, 0, 0.14, 18), [0, 0]);
  assert.equal(trailTail(5, 5, 5, 5, 9, 9, 0.14, 18), null);
  const b = createBudget(10);
  assert.equal(takeBudget(b, 6), 6);
  assert.equal(takeBudget(b, 6), 4);
  assert.equal(takeBudget(b, 1), 0);
  resetBudget(b);
  assert.equal(takeBudget(b, NaN), 0);
  assert.equal(b.left, 10);
});

// Szene mit allen Stufe-3-Effekten; time = Spielzeit
function masterScene(time = 10) {
  const s = createGame();
  s.time = time;
  const tower = (id, type, x, y) => ({ id, type, x, y, level: 3, cooldown: 0.3, angle: 0.4, col: 0, row: 0 });
  s.towers = [tower(1, 'arrow', 100, 300), tower(2, 'sniper', 200, 300), tower(3, 'lightning', 300, 300)];
  s.towers[1].aimId = 11;
  s.enemies = [
    { id: 11, type: 'grunt', x: 150, y: 200, dist: 0, hp: 5, maxHp: 10, slowUntil: 0, markedUntil: time + 2, markedAt: time - 0.05, markBonus: 0.25 },
    { id: 12, type: 'tank', x: 250, y: 200, dist: 0, hp: 5, maxHp: 10, slowUntil: 0, markedUntil: time + 0.1, markedAt: time - 0.1, markBonus: 0.25 },
    { id: 13, type: 'bat', x: 400, y: 200, dist: 0, hp: 5, maxHp: 10, slowUntil: 0 },
    { id: 14, type: 'ember', x: 410, y: 200, dist: 0, hp: 5, maxHp: 10, slowUntil: 0 },
    { id: 15, type: 'grunt', x: 420, y: 200, dist: 0, hp: 5, maxHp: 10, slowUntil: 0 },
  ];
  s.grounds = [
    { kind: 'fire', x: 150, y: 200, r: 30, born: time - 0.2, until: time + 1.8 },
    { kind: 'ice', x: 410, y: 200, r: 32, born: time - 0.1, until: time + 2.9, towerId: 9 },
  ];
  s.projectiles = [
    { x: 130, y: 250, tx: 150, ty: 200, towerId: 1, towerType: 'arrow', master: TOWER_TYPES.arrow.master, side: false },
    { x: 140, y: 250, tx: 250, ty: 200, towerId: 1, towerType: 'arrow', master: TOWER_TYPES.arrow.master, side: true },
    { x: 180, y: 240, tx: 150, ty: 200, towerId: 2, towerType: 'sniper', master: TOWER_TYPES.sniper.master },
  ];
  s.effects = [
    { kind: 'ascend', towerId: 1, x: 100, y: 300, ttl: 1.5, max: 1.8 },
    { kind: 'storm', towerId: 3, x: 300, y: 200, r: 48, ttl: 1.75, max: 1.8 },
    { kind: 'stormWarn', x: 300, y: 200, r: 48, ttl: 0.2, max: 0.35 },
    { kind: 'multiHit', x: 150, y: 200, main: true, ttl: 0.1, max: 0.25 },
  ];
  return s;
}

test('Stufe 3 Effekte: Unter/Über/Spuren zeichnen ausgewogen, auch reduziert und im ganzen render()', async () => {
  const { beginMasterFx, drawMasterUnder, drawMasterOver, drawMasterTrails, masterBudgetLeft } = await import('../src/render-master.js');
  const { render } = await import('../src/render.js');
  const { MASTER_FX } = await import('../src/config.js');
  for (const reduced of [false, true]) {
    const s = masterScene();
    const counts = {};
    const m = mockCtx(counts);
    beginMasterFx(s);
    drawMasterUnder(m.ctx, s, reduced);
    drawMasterTrails(m.ctx, s, reduced);
    drawMasterOver(m.ctx, s, reduced);
    assert.equal(m.depth, 0, 'save/restore ausgewogen');
    assert.ok(counts.ellipse > 4 && counts.stroke > 10, 'zeichnet etwas');
    assert.ok(masterBudgetLeft() >= 0 && masterBudgetLeft() < MASTER_FX.maxParticles);
    const r = mockCtx();
    render(r.ctx, s, { reducedMotion: reduced });
    assert.equal(r.depth, 0);
  }
});

test('Stufe 3 Effekte: kaputte Werte (NaN-Radius, fehlender Turm) werfen nicht', async () => {
  const { beginMasterFx, drawMasterUnder, drawMasterOver, drawMasterTrails } = await import('../src/render-master.js');
  const s = masterScene();
  s.effects.push({ kind: 'storm', x: NaN, y: 1, r: NaN, ttl: NaN, max: 1 }, { kind: 'stormWarn', x: 1, y: 1, r: -3, ttl: 0.1, max: 0.35 },
    { kind: 'ascend', towerId: 999, ttl: 1, max: 1.8 }, { kind: 'multiHit', x: undefined, y: 3, ttl: 0.1, max: 0.25 });
  s.grounds.push({ kind: 'fire', x: 1, y: 1, r: NaN }, { kind: 'ice', x: 5, y: 5, r: 20 }, null);
  s.projectiles.push({ x: 1, y: 1, towerId: 999, master: TOWER_TYPES.arrow.master }, { x: NaN, y: 1, towerId: 1, master: TOWER_TYPES.arrow.master });
  s.enemies.push({ id: 99, type: 'unbekannt', x: 5, y: 5, hp: 1, maxHp: 2, markedUntil: s.time + 1 });
  const m = mockCtx();
  beginMasterFx(s);
  drawMasterUnder(m.ctx, s, false);
  drawMasterTrails(m.ctx, s, false);
  drawMasterOver(m.ctx, s, false);
  assert.equal(m.depth, 0);
});

// Zeichnet nur einen Durchgang der Szene und liefert die Aufrufe mit aktueller Füll- und Strichfarbe
async function colorCalls(s, reduced, pass) {
  const mod = await import('../src/render-master.js');
  const calls = [];
  const m = mockCtx();
  const ctx = new Proxy(m.ctx, {
    get: (t, k) => (typeof t[k] === 'function' ? (...a) => { calls.push([k, m.props.fillStyle, m.props.strokeStyle, ...a]); return t[k](...a); } : t[k]),
    set: (t, k, v) => { t[k] = v; return true; },
  });
  mod.beginMasterFx(s);
  mod[pass](ctx, s, reduced);
  assert.equal(m.depth, 0);
  return calls;
}

test('B-259: Falkenauge zeichnet Schuss-Spur, Zielstrahl und Geschoss rot; Stufe 1-2 bleibt gelb', async () => {
  const { MASTER_FX, FX_STYLE } = await import('../src/config.js');
  const { getFx, drawProjectileFx } = await import('../src/render-fx.js');
  const MK = MASTER_FX.mark;
  const strokes = (calls) => calls.filter(([k]) => k === 'stroke').map(([, , stroke]) => stroke);
  for (const reduced of [false, true]) {
    const trail = strokes(await colorCalls(masterScene(), reduced, 'drawMasterTrails'));
    assert.ok(trail.includes(MK.traceRed) && trail.includes(MK.trace), 'Spur rot mit hellem Kern');
    assert.equal(trail.includes(MK.traceGlow), !reduced, 'Schein nur ohne reduzierte Bewegung');
    assert.ok(!trail.includes('#ffffff'), 'keine weiße Spur mehr');
    const over = strokes(await colorCalls(masterScene(), reduced, 'drawMasterOver'));
    assert.ok(over.includes(MK.aimColor) && over.includes(MK.aimCore), 'Zielstrahl rot mit hellem Kern');
  }
  assert.ok(MK.aimW > 1.6, 'Zielstrahl dicker als vorher');
  // Geschoss: Stufe 3 rot, Stufe 1-2 gelb
  const fx = getFx();
  const lvl3 = { x: 100, y: 100, tx: 200, ty: 100, towerType: 'sniper', master: { markDuration: 2 } };
  const lvl1 = { x: 100, y: 120, tx: 200, ty: 120, towerType: 'sniper' };
  syncFx(fx, { time: 1, path: { points: [] }, projectiles: [lvl3, lvl1] });
  const colors = (p) => { const { ctx, st } = logCtx(); assert.ok(drawProjectileFx(ctx, p)); return st.ops.map(([, c]) => c); };
  // gestrichelte Linien zählen: setLineDash mit nicht-leerem Muster, danach stroke
  const dashed = (p) => {
    const ops = []; const props = {}; let dash = false;
    const ctx = new Proxy({}, {
      get(_, k) {
        if (k in props) return props[k];
        return (...a) => {
          if (k === 'setLineDash') dash = Array.isArray(a[0]) && a[0].length > 0;
          if (k === 'stroke') ops.push([dash, props.strokeStyle]);
        };
      },
      set(_, k, v) { props[k] = v; return true; },
    });
    assert.ok(drawProjectileFx(ctx, p));
    return ops.filter(([d]) => d).map(([, c]) => c);
  };
  const red = colors(lvl3);
  assert.ok(red.includes(MK.shotBullet), 'Stufe 3: helle Kugel bleibt');
  assert.ok(!red.includes(FX_STYLE.sniper.beam) && !red.includes(FX_STYLE.sniper.bullet));
  assert.ok(!red.includes(MK.traceRed), 'Stufe 3: keine rote Spur am Geschoss');
  assert.deepEqual(dashed(lvl3), [], 'Stufe 3: keine Strichelspur');
  const yellow = colors(lvl1);
  assert.ok(yellow.includes(FX_STYLE.sniper.beam) && yellow.includes(FX_STYLE.sniper.bullet));
  assert.ok(!yellow.includes(MK.shotBullet));
  assert.deepEqual(dashed(lvl1), [FX_STYLE.sniper.beam], 'Stufe 1-2: gelbe Strichelspur bleibt');
});

test('B-259: Zielstrahl gestrichelt in drei Lagen (ink, Rot, Kern), blinkt schnell; kein Fadenkreuz, keine Linse; nur Stufe 3', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const MK = MASTER_FX.mark;
  assert.deepEqual(MK.aimDash, [4, 4]);
  assert.deepEqual(MK.aimBlink, [0.65, 0.35, 40]);
  assert.equal(MK.aimW, 3);
  for (const k of ['aimGlowW', 'aimGlimmer', 'aimGlimmerHz', 'crossR', 'crossTick', 'crossW', 'lensR', 'lensGlowR']) assert.equal(MK[k], undefined, `${k} entfällt`);
  // Eigenes Protokoll: Farbe, Breite, Strichelung und Alpha je Strich
  const record = async (s, reduced) => {
    const mod = await import('../src/render-master.js');
    const m = mockCtx();
    const ops = [];
    let dash = [];
    const ctx = new Proxy(m.ctx, {
      get: (t, k) => (typeof t[k] === 'function' ? (...a) => {
        if (k === 'setLineDash') dash = a[0];
        ops.push({ k, fill: m.props.fillStyle, stroke: m.props.strokeStyle, w: m.props.lineWidth, alpha: m.props.globalAlpha, dash, a });
        return t[k](...a);
      } : t[k]),
      set: (t, k, v) => { t[k] = v; return true; },
    });
    mod.beginMasterFx(s);
    mod.drawMasterOver(ctx, s, reduced);
    assert.equal(m.depth, 0);
    assert.deepEqual(dash, [], 'Strichelung danach zurückgesetzt');
    return ops;
  };
  // Nur der zielende Scharfschütze, ohne Marken und andere Effekte (Gewitter nutzt Strichelung)
  const aimScene = () => {
    const s = masterScene();
    s.towers = [s.towers[1]];
    s.effects = [];
    s.projectiles = [];
    for (const e of s.enemies) e.markedUntil = 0;
    return s;
  };
  const ink = MASTER_FX.ink;
  for (const reduced of [false, true]) {
    const s = aimScene();
    const ops = await record(s, reduced);
    const beam = ops.filter((o) => o.k === 'stroke' && o.dash.length > 0);
    assert.deepEqual(beam.map((o) => o.stroke), [ink, MK.aimColor, MK.aimCore], 'Lagen: ink-Umriss, Rot, heller Kern');
    assert.deepEqual(beam.map((o) => o.w), [MK.aimW + 2, MK.aimW, MK.aimCoreW]);
    for (const o of beam) assert.deepEqual(o.dash, MK.aimDash, 'gestrichelt');
    const [base, amp, hz] = MK.aimBlink;
    const alpha = reduced ? 1 : base + amp * Math.sin(s.time * hz);
    for (const o of beam) assert.ok(Math.abs(o.alpha - alpha) < 1e-9, `Alpha ${o.alpha}`);
    const red = ops.filter((o) => o.k === 'stroke' && o.stroke === MK.aimColor);
    assert.equal(red.length, 1, 'kein Fadenkreuz');
    assert.ok(!ops.some((o) => o.k === 'arc' && o.a[0] === 150 && o.a[1] === 200), 'kein Kreis am Ziel');
    assert.ok(!ops.some((o) => o.k === 'fill' && (o.fill === MK.aimCore || o.fill === MK.traceGlow)), 'keine Linse');
    assert.ok(!ops.some((o) => o.k === 'stroke' && o.stroke === MK.traceGlow), 'kein Schein');
  }
  const low = aimScene();
  low.towers[0].level = 2;
  const none = await record(low, false);
  assert.ok(!none.some((o) => o.k === 'stroke' && (o.stroke === MK.aimColor || o.stroke === MK.aimCore || o.dash.length > 0)), 'Stufe 2: kein Zielstrahl');
});

test('B-259 Zielbild: Schuss-Spur breiter mit cremefarbenem Kern, Einschlag-Blitz am Ziel 0,15 s', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const { K_LASER, K_FLASH } = await import('../src/fx-system.js');
  const { getFx, drawParticles } = await import('../src/render-fx.js');
  const MK = MASTER_FX.mark;
  assert.equal(MK.trace, '#fff3d2', 'Kern cremefarben (Token cream)');
  assert.equal(MK.traceGlowW, 12);
  assert.equal(MK.traceRedW, 5);
  assert.equal(MK.traceLife, 0.15);
  // Spur über die ganze Länge: von der Mündung bis zum Geschoss
  const calls = await colorCalls(masterScene(), false, 'drawMasterTrails');
  const i = calls.findIndex(([k, , st]) => k === 'stroke' && st === MK.trace);
  const to = calls.slice(0, i).filter(([k]) => k === 'lineTo').pop();
  assert.deepEqual([to[3], to[4]], [180, 240], 'Kern endet am Geschoss');
  for (const reduced of [false, true]) {
    const fx = getFx();
    const path = { points: [] };
    const shot = { x: 100, y: 100, tx: 150, ty: 120, towerType: 'sniper', master: { markDuration: 2 } };
    const plain = { x: 300, y: 100, tx: 350, ty: 120, towerType: 'sniper' };
    syncFx(fx, { time: 1, path, projectiles: [shot, plain] }, reduced);
    syncFx(fx, { time: 1.01, path, projectiles: [] }, reduced);
    const lasers = [...fx.pkind.keys()].filter((j) => fx.pkind[j] === K_LASER);
    assert.equal(lasers.length, 1, 'genau ein Blitz, nur beim Falkenauge');
    assert.deepEqual([fx.px[lasers[0]], fx.py[lasers[0]]], [150, 120], 'Blitz am Ziel');
    assert.ok(Math.abs(fx.plife[lasers[0]] - 0.15) < 1e-6);
    assert.ok(fx.pkind.includes(K_FLASH), 'Stufe 1-2 behält den kleinen Treffer-Stern');
    const { ctx, st } = logCtx();
    drawParticles(ctx);
    const fills = st.ops.filter(([k]) => k === 'fill').map(([, c]) => c);
    assert.ok(fills.includes(MK.trace), 'heller Kern');
    assert.equal(fills.includes(MK.traceGlow), !reduced, 'roter Schein nur ohne reduzierte Bewegung');
    assert.equal(st.depth, 0);
    updateParticles(fx, 0.14);
    assert.ok(fx.pkind.includes(K_LASER), 'nach 0,14 s noch sichtbar');
    updateParticles(fx, 0.02);
    assert.ok(!fx.pkind.includes(K_LASER), 'nach 0,16 s verschwunden');
  }
});

test('Stufe 3 Effekte: Teilchen-Obergrenze hält auch bei vielen Aufstiegen', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const { masterBudgetLeft } = await import('../src/render-master.js');
  const s = masterScene();
  s.towers = [];
  s.effects = [];
  for (let i = 0; i < 40; i++) {
    s.towers.push({ id: 100 + i, type: 'arrow', x: 20 + (i % 20) * 40, y: 100 + Math.floor(i / 20) * 200, level: 3, cooldown: 0 });
    s.effects.push({ kind: 'ascend', towerId: 100 + i, x: 0, y: 0, ttl: 1.4, max: 1.8 }); // Alter 0,4: alle Funken sichtbar
  }
  const calls = await colorCalls(s, false, 'drawMasterOver');
  const sparks = calls.filter(([k, fill]) => k === 'fill' && fill === MASTER_FX.ascend.ringColor).length;
  assert.ok(sparks > 0 && sparks <= MASTER_FX.maxParticles, `Funken ${sparks}`);
  assert.equal(masterBudgetLeft(), 0, 'Obergrenze ausgeschöpft, nicht überschritten');
});

test('Stufe 3 Effekte: reduced motion ohne Säule, ohne Stern, ohne Funken; Brandfläche höchstens maxPatches', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const s = masterScene();
  const full = await colorCalls(s, false, 'drawMasterOver');
  const calm = await colorCalls(s, true, 'drawMasterOver');
  const rects = (c) => c.filter(([k]) => k === 'fillRect').length;
  assert.ok(rects(full) >= 2, 'Säule und Kern');
  assert.equal(rects(calm), 0, 'reduziert: keine Säule');
  assert.ok(calm.some(([k, , , t]) => k === 'fillText' && t === MASTER_FX.branch.text(TOWER_TYPES.arrow.master.name)), 'Text bleibt (B-362: Pfadname)');
  const star = (c) => c.filter(([k, fill]) => k === 'fill' && fill === MASTER_FX.multishot.starMain).length; // B-257: Sternfarbe starMain
  assert.ok(star(full) >= 1);
  assert.equal(star(calm), 0);
  const embers = (c) => c.filter(([k, fill]) => k === 'fill' && fill === MASTER_FX.burn.ember).length;
  assert.ok(embers(await colorCalls(s, false, 'drawMasterUnder')) > 0);
  assert.equal(embers(await colorCalls(s, true, 'drawMasterUnder')), 0);
  const many = masterScene();
  many.effects = []; // Rußfleck des Gewitters hat dieselbe Farbe
  for (let i = 0; i < 8; i++) many.grounds.push({ kind: 'fire', x: 50 + i * 60, y: 400, r: 30, born: many.time - 0.5, until: many.time + 1 });
  const soot = (await colorCalls(many, true, 'drawMasterUnder')).filter(([k, fill]) => k === 'fill' && fill === MASTER_FX.burn.soot).length;
  assert.equal(soot, MASTER_FX.burn.maxPatches);
});

test('Stufe 3 Effekte: Reif nur an Bodengegnern (nicht Fledermaus, Glutling, eingefroren); Marke nur solange markiert', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const rimeAt = (calls) => calls.filter(([k, fill]) => k === 'fill' && fill === MASTER_FX.iceFloor.rime).length;
  const s = masterScene();
  assert.equal(rimeAt(await colorCalls(s, false, 'drawMasterUnder')), 1, 'nur der Goblin auf dem Eis');
  s.enemies[4].frozenUntil = s.time + 1;
  assert.equal(rimeAt(await colorCalls(s, false, 'drawMasterUnder')), 0, 'eingefroren: Eisblock statt Reif');
  // Zielstrahl ist seit B-259 roter Laser (aimColor), die Marken bleiben in mark.color.
  const marks = (calls) => calls.filter(([k, , stroke]) => k === 'stroke' && (stroke === MASTER_FX.mark.color || stroke === MASTER_FX.mark.aimColor)).length;
  const s2 = masterScene();
  assert.ok(marks(await colorCalls(s2, false, 'drawMasterOver')) >= 3, 'zwei Marken und Zielstrahl');
  for (const e of s2.enemies) e.markedUntil = 0;
  assert.equal(marks(await colorCalls(s2, false, 'drawMasterOver')), 1, 'nur noch der Zielstrahl');
  s2.towers[1].level = 2;
  assert.equal(marks(await colorCalls(s2, false, 'drawMasterOver')), 0, 'Zielstrahl nur auf Stufe 3');
});

test('B-179 Elite: Schild bricht mit Splittern, Abzeichen fliegt beim Tod weg (Ereignisse genau einmal, Zeichnung ausgewogen)', async () => {
  const { spawnEnemy, useAbility } = await import('../src/game.js');
  const { drawEffectOver } = await import('../src/render-fx.js');
  const { FX_STYLE, ENEMY_STYLE } = await import('../src/config.js');
  const s = createGame();
  s.status = 'playing';
  const e = spawnEnemy(s, 'grunt', 10, null, 'shield');
  const plain = spawnEnemy(s, 'grunt', 10);
  e.dist = plain.dist = 3 * TILE;
  update(s, 1 / 60);
  assert.ok(e.ward > 0);
  useAbility(s, 'meteor', e.x, e.y);
  for (let i = 0; i < 180; i++) update(s, 1 / 60);
  assert.ok(e.hp <= 0 && plain.hp <= 0, 'Meteor trifft beide');
  // Effekte laufen nach ttl ab; daher jeden neuen Effekt beim Entstehen zählen
  const s2 = createGame();
  s2.status = 'playing';
  const seen = { eliteBreak: 0, eliteGone: 0 };
  const known = new Set();
  const a = spawnEnemy(s2, 'grunt', 10, null, 'shield');
  const b = spawnEnemy(s2, 'grunt', 10);
  a.dist = b.dist = 3 * TILE;
  update(s2, 1 / 60);
  useAbility(s2, 'meteor', a.x, a.y);
  for (let i = 0; i < 180; i++) {
    update(s2, 1 / 60);
    for (const fx of s2.effects) if (!known.has(fx)) { known.add(fx); if (fx.kind in seen) seen[fx.kind]++; }
  }
  assert.deepEqual(seen, { eliteBreak: 1, eliteGone: 1 }, 'je ein Ereignis, nur für den Elite-Gegner');
  // Zeichnung: Abzeichen (Goldstern) steigt und blendet aus, reduced steigt nicht; Splitter in Schildfarben
  const draw = (fx, reduced = false) => {
    const m = mockCtx();
    const ys = [];
    const ctx = new Proxy(m.ctx, { get: (t, k) => (k === 'translate' ? (x, y) => ys.push(y) : t[k]), set: (t, k, v) => { t[k] = v; return true; } });
    drawEffectOver(ctx, fx, reduced);
    assert.equal(m.depth, 0);
    return { ys, props: m.props, counts: m.counts };
  };
  const L = FX_STYLE.eliteGone.life;
  const gone = (ttl, reduced) => draw({ kind: 'eliteGone', type: 'grunt', elite: 'shield', x: 100, y: 100, ttl, max: L }, reduced).ys[0];
  assert.ok(gone(0.1 * L) < gone(0.9 * L), 'Abzeichen steigt');
  assert.equal(gone(0.1 * L, true), gone(0.9 * L, true), 'reduced: steigt nicht');
  assert.equal(draw({ kind: 'eliteGone', type: 'unbekannt', x: 1, y: 1, ttl: 0.1, max: L }).counts.fill > 0, true, 'unbekannter Typ crasht nicht');
  const br = mockCtx();
  const fills = [];
  const bctx = new Proxy(br.ctx, { get: (t, k) => (k === 'fill' ? () => fills.push(br.props.fillStyle) : t[k]), set: (t, k, v) => { t[k] = v; return true; } });
  drawEffectOver(bctx, { kind: 'eliteBreak', x: 100, y: 100, ttl: 0.3, max: FX_STYLE.eliteBreak.life });
  assert.equal(br.depth, 0);
  assert.ok(fills.length === FX_STYLE.eliteBreak.shards && fills.includes(ENEMY_STYLE.elite.shield), 'Splitter in Schildfarbe');
});

// ---------- B-178: Dampf, Schalen-Splitter, Zucken des Irrlichts ----------
test('B-178: steam, shellChip und dodge mit Richtung zeichnen ausgewogen, robust, reduziert ohne Bewegung', async () => {
  const { drawEffectOver } = await import('../src/render-fx.js');
  const F = FX_STYLE_B127;
  const draw = (e, reduced) => { const m = mockCtx(); const log = []; const ctx = new Proxy(m.ctx, { get: (t, k) => (k === 'arc' ? (...a) => { log.push(a); t.arc(...a); } : k === 'translate' ? (...a) => { log.push(a); t.translate(...a); } : t[k]), set: (t, k, v) => { t[k] = v; return true; } });
    drawEffectOver(ctx, e, reduced); assert.equal(m.depth, 0); return { m, log }; };
  // Dampf: je Wölkchen ein Kreis; reduziert bleibt y gleich, sonst steigt er
  const steam = (age, r) => draw({ kind: 'steam', x: 50, y: 50, ttl: F.steam.life - age, max: F.steam.life }, r).log.map((a) => a[1]);
  const n = (await import('../src/config.js')).ENEMY_STYLE.ember.steamPuffs.length;
  assert.equal(steam(0.1, false).length, n);
  assert.ok(steam(0.3, false)[0] < steam(0.1, false)[0], 'steigt');
  assert.equal(steam(0.3, true)[0], steam(0.1, true)[0], 'reduziert am Ort');
  // Splitter: shardCount Dreiecke, kein Ring
  const chip = draw({ kind: 'shellChip', x: 50, y: 50, ttl: F.shellChip.life - 0.05, max: F.shellChip.life }, false).m.counts;
  assert.equal(chip.closePath, F.shellChip.shards);
  assert.ok(!chip.arc, 'kein Ring');
  // Zucken: Nachbild seitlich versetzt in Richtung dx; reduziert kein Nachbild
  const dodge = (r) => draw({ kind: 'dodge', x: 50, y: 50, dx: 1, dy: 0, ttl: F.dodge.life - F.dodge.dodgeTime / 2, max: F.dodge.life }, r).log;
  const tx = dodge(false).find((a) => a.length === 2 && a[0] !== 0);
  assert.ok(tx && tx[0] > 50, 'Nachbild zuckt zur Seite');
  for (const kind of ['steam', 'shellChip', 'dodge']) {
    for (const ttl of [NaN, -1, 5]) for (const r of [false, true]) draw({ kind, x: 1, y: 1, dx: NaN, dy: undefined, ttl, max: NaN }, r);
  }
});

// B-212: Friedhof leuchtet beim Trupp auf: Ereignis am richtigen Friedhof, endet nach 0,8 s, Erdklumpen je Grabstein
import { graveyardGlowAlpha, drawGraveyardGlow } from '../src/render-fx.js';
import { K_DUST } from '../src/fx-system.js';
import { GRAVEYARD, FX_STYLE as FX_B212 } from '../src/config.js';
test('B-212: Trupp-Ereignis leuchtet am richtigen Friedhof auf und endet nach 0,8 s', () => {
  const s = createGame({ mapId: 'graveyard' });
  s.wave = GRAVEYARD.fromWave - 1;
  startWave(s);
  let glow = [];
  for (let k = 0; k < Math.ceil((GRAVEYARD.interval + 0.1) * 60) && !glow.length; k++) {
    update(s, 1 / 60);
    glow = s.effects.filter((e) => e.kind === 'graveyardGlow');
  }
  assert.deepEqual(glow.map((e) => e.index).sort(), [0, 1], 'beide Friedhöfe');
  const east = glow.find((e) => e.index === 0);
  assert.deepEqual(east.area, [12 * TILE, 2 * TILE, 15 * TILE, 5 * TILE]);
  assert.equal(east.max, 0.8);
  assert.ok(Math.abs(east.x - 13.5 * TILE) < 1e-9 && Math.abs(east.y - 3.5 * TILE) < 1e-9);
  for (let k = 0; k < 60; k++) update(s, 1 / 60);
  assert.ok(!s.effects.includes(east), 'nach 0,8 s vorbei');
  // Verlauf: steigt an, klingt aus; reduzierte Bewegung statisch
  const at = (u) => graveyardGlowAlpha({ ttl: 0.8 * (1 - u), max: 0.8 });
  assert.ok(at(0.15) > at(0.02) && at(0.15) > at(0.6) && at(0.6) > at(0.95));
  assert.ok(Math.abs(at(0.15) - FX_B212.graveyardGlow.alpha) < 1e-9);
  assert.equal(graveyardGlowAlpha({ ttl: 0.1, max: 0.8 }, true), FX_B212.graveyardGlow.alpha);
  assert.equal(graveyardGlowAlpha({ ttl: 0, max: 0.8 }), 0);
  // Erdklumpen: clods je Grabstein (4 Ecken), still bei reduzierter Bewegung
  const g = createFx();
  observeEffect(g, east, 0, false);
  assert.equal(Array.from(g.pkind).filter((k) => k === K_DUST).length, 4 * FX_B212.graveyardGlow.clods);
  const calm = createFx();
  observeEffect(calm, { ...east }, 0, true);
  for (let i = 0; i < MAX_PARTICLES; i++) if (calm.pkind[i] === K_DUST) assert.equal(Math.abs(calm.pvx[i]), 0);
  const m = mockCtx();
  drawGraveyardGlow(m.ctx, { ...east, ttl: 0.6 });
  assert.equal(m.depth, 0);
});

// ---------- B-214: Klagegeist ----------
import { wailRings, drawWailPulse, drawWailCharge, wailCharge, wailPulseLift } from '../src/render-wail.js';
import { ENEMY_STYLE as ES_B214 } from '../src/config.js';

test('B-214 Klagegeist: schwebt (kein Geh-Wippen), Laken in enemy-wail-body statt Irrlicht-Farbe', async () => {
  const { enemyFigure } = await import('../src/figures.js');
  const fills = new Set(enemyFigure('wail', false).els.map((e) => e.fill));
  assert.ok([...fills].some((f) => String(f).includes('214,222,245') || f === '#d6def5'), 'Laken #d6def5');
  assert.ok(![...fills].some((f) => String(f).includes('#c9fff0')), 'nicht das Irrlicht');
  // reduzierte Bewegung: steht still (kein Wippen); sonst schwebt er auf und ab
  const still = new Set(), moving = new Set();
  for (const time of [0, 0.2, 0.4]) {
    still.add((await recordEnemy({ type: 'wail' }, time, undefined, true)).print);
    moving.add((await recordEnemy({ type: 'wail' }, time)).print);
  }
  assert.equal(still.size, 1, 'reduziert ohne Wippen');
  assert.ok(moving.size > 1, 'schwebt');
  assert.equal(wailPulseLift({ wailAt: 6 }, 0.1, false), ES_B214.wail.pulseLift * (1 - 0.1 / ES_B214.wail.mouthLife), 'hebt sich nach dem Puls');
  assert.equal(wailPulseLift({ wailAt: 6 }, 0.1, true), 0);
});

test('B-214 Klagegeist: Puls mit 3 Ringen (versetzt), reduziert 1 Ring; Vorwarn-Ring nur in den letzten 0,8 s', () => {
  const W = ES_B214.wail, life = W.ringLife + (W.rings - 1) * W.ringGap;
  const fx = (age) => ({ kind: 'wailPulse', x: 100, y: 100, r: 60, ttl: life - age, max: life });
  assert.equal(wailRings(fx(W.ringGap * 2 + 0.01)).length, 3, 'alle drei Ringe');
  assert.equal(wailRings(fx(0.01)).length, 1, 'am Anfang nur der erste');
  const rs = wailRings(fx(0.25));
  assert.ok(rs[0].r > rs[1].r && rs[1].r > rs[2].r, 'äußere Ringe zuerst');
  assert.ok(rs.every((r) => r.r <= 60 && r.width >= W.ringWidth[1] && r.width <= W.ringWidth[0]));
  assert.equal(wailRings(fx(0.25), true).length, 1, 'reduziert: ein Ring');
  assert.equal(wailRings(fx(0.25), true)[0].r, 60, 'reduziert: steht beim vollen Radius');
  const m = mockCtx();
  drawWailPulse(m.ctx, fx(0.25));
  assert.equal(m.counts.arc, 3);
  assert.equal(m.depth, 0);
  const e = { type: 'wail', x: 50, y: 50, wailAt: 6 };
  assert.equal(wailCharge(e, 5), 0, 'vor der Vorwarnung nichts');
  assert.ok(wailCharge(e, 5.6) > 0 && wailCharge(e, 5.9) > wailCharge(e, 5.6), 'Ring blendet ein');
  const c = mockCtx();
  drawWailCharge(c.ctx, e, 5.6);
  assert.equal(c.counts.arc, 1);
  assert.equal(c.counts.setLineDash, 2, 'gestrichelt, danach zurückgesetzt');
  const n = mockCtx();
  drawWailCharge(n.ctx, e, 4);
  assert.equal(n.counts.arc || 0, 0);
});
// ---------- B-213: Totengräber (Bauvorlage Gegner-Totengraeber) ----------
import { diggerShovelAngle, digClockAngle, riseProgress, digFlip } from '../src/render-digger.js';
import { enemyFigure as enemyFigureB213 } from '../src/figures.js';

test('B-213 Totengräber: breiter als der Goblin, kleiner als der Troll; SVG mit Mantel und Schaufel-Teil', async () => {
  const d = await figureSize('digger'), g = await figureSize('grunt'), t = await figureSize('tank');
  assert.ok(d.w > g.w && d.h < t.h && d.w < t.w, `Totengräber ${d.w.toFixed(2)} x ${d.h.toFixed(2)}`);
  const f = enemyFigureB213('digger', false);
  assert.ok(f.els.some((el) => el.fill === '#7d6c58'), 'Mantel enemy-digger-coat');
  assert.ok(f.shovel?.some((el) => el.fill === '#9a9a90'), 'Schaufel als eigener Teil (data-part="shovel")');
  assert.ok(!f.still.some((el) => f.shovel.includes(el)), 'Sprite ohne Schaufel');
});

test('B-246 Totengräber: Mantel hebt sich >= 0,25 vom Moorweg-Kern ab (normal und Albtraum)', async () => {
  const { MAPS, NM_ENEMY_STYLE } = await import('../src/config.js');
  const { brightness } = await import('../src/draw-utils.js');
  const { nmColor } = await import('../src/figures.js');
  const { nmEnemyStyle } = await import('../src/render-enemies.js');
  const nmGraveyard = (await import('../src/nm-maps/graveyard.js')).default;
  const coat = ENEMY_TYPES.digger.color;
  const core = MAPS.graveyard.theme.painted.mud.core;
  assert.ok(Math.abs(brightness(coat) - brightness(core)) >= 0.25, `normal: Mantel ${coat} gegen Weg ${core}`);
  const nmCoat = nmColor(coat, NM_ENEMY_STYLE[nmEnemyStyle('graveyard', true)].shade);
  const nmCore = nmGraveyard.painted.mud.core;
  assert.ok(Math.abs(brightness(nmCoat) - brightness(nmCore)) >= 0.25, `Albtraum: Mantel ${nmCoat} gegen Weg ${nmCore}`);
});

test('B-213 Totengräber: Grab-Uhr proportional zu digT, Schaufel schwingt beim Graben, reduced motion fest', () => {
  assert.deepEqual([0, 1, 2].map(digClockAngle), [0, 180, 360]);
  assert.equal(digClockAngle(5), 360);
  const angles = [0, 0.1, 0.2, 0.3, 0.4, 0.45].map((digT) => diggerShovelAngle({ digT }));
  assert.ok(Math.max(...angles) > 20 && Math.min(...angles) < -5, `Stich ${angles.join(',')}`);
  const reduced = [0, 0.1, 0.25, 0.4, 1.3].map((digT) => diggerShovelAngle({ digT }, 0, false, true));
  assert.ok(reduced.every((a) => a === reduced[0] && a > 0), 'reduced: Grabhaltung konstant');
  assert.equal(diggerShovelAngle({}, 1, false, true), 0, 'reduced: kein Schwung beim Laufen');
  assert.equal(diggerShovelAngle({}, 1), ENEMY_STYLE_B213.walkSwing);
  assert.equal(digFlip({ digT: 1, digSide: 'left' }, 1), -1, 'blickt zum Hügel');
  assert.equal(digFlip({ digSide: 'left' }, 1), 1, 'beim Laufen Wegrichtung');
});

test('B-213 Skelette steigen aus der Grube: versetzt, reduced sofort', () => {
  const sk = (riseIdx) => ({ riseAt: 10, riseIdx });
  assert.equal(riseProgress(sk(0), 10), 0);
  assert.equal(riseProgress(sk(0), 10.25), 0.5);
  assert.ok(riseProgress(sk(2), 10.25) < riseProgress(sk(0), 10.25));
  assert.equal(riseProgress(sk(0), 11), 1);
  assert.equal(riseProgress(sk(0), 10, true), 1);
  assert.equal(riseProgress({}, 10), 1);
});

test('B-213 Grabhaltung: gräbt = Grab-Uhr (cream) und gedrehte Schaufel, läuft = ohne Uhr', async () => {
  const dig = await recordEnemy({ type: 'digger', digT: 0.2, digSide: 'up' }, 1);
  const walk = await recordEnemy({ type: 'digger' }, 1);
  assert.ok(dig.print.includes('|#fff3d2'), 'Grab-Uhr');
  assert.ok(!walk.print.includes('|#fff3d2'), 'ohne Graben keine Uhr');
  assert.equal(dig.depth, 0);
  const rot = (r) => r.calls.filter((c) => c.startsWith('rotate:')).join(';');
  assert.notEqual(rot(dig), rot(walk), 'Schaufel und Oberkörper drehen anders');
  const rising = await recordEnemy({ type: 'skeleton', riseAt: 1, riseIdx: 0 }, 1.1);
  assert.ok(rising.calls.some((c) => c.startsWith('clip:')), 'steigt: abgeschnitten');
  const hidden = await recordEnemy({ type: 'skeleton', riseAt: 1, riseIdx: 2 }, 1.1);
  assert.equal(hidden.calls.length, 0, 'noch in der Grube');
});
import { ENEMY_STYLE as ENEMY_STYLE_B213_ALL } from '../src/config.js';
const ENEMY_STYLE_B213 = ENEMY_STYLE_B213_ALL.digger;

// ---------- B-257: Giftpfeile, Fangnetz, Königsjäger ----------
test('B-257: Giftpfeil mit giftgrüner Spitze und gestrichelter Spur, Netz als Bündel (reduziert ohne Drehung)', async () => {
  const { getFx, drawProjectileFx } = await import('../src/render-fx.js');
  const { POISON_FX, FX_STYLE, MASTER_FX } = await import('../src/config.js');
  const fx = getFx();
  const poison = { x: 100, y: 100, tx: 300, ty: 100, towerType: 'arrow', poison: { dps: 3, duration: 3, maxStacks: 3 } };
  const plain = { x: 100, y: 140, tx: 300, ty: 140, towerType: 'arrow' };
  const net = { x: 100, y: 180, tx: 300, ty: 180, towerType: 'arrow', net: true, damage: 0 };
  const path = { points: [] }; // gleicher Weg: Abschussort bleibt gemerkt
  syncFx(fx, { time: 1, path, projectiles: [poison, plain, net] });
  poison.x = 160; // geflogen: Spur hinter dem Pfeil
  syncFx(fx, { time: 1.1, path, projectiles: [poison, plain, net] });
  const draw = (p) => { const r = logCtx(); assert.ok(drawProjectileFx(r.ctx, p)); assert.equal(r.st.depth, 0); assert.equal(r.props.globalAlpha, 1); return r.st.ops.map(([, c]) => c); };
  const pc = draw(poison);
  assert.ok(pc.includes(POISON_FX.head) && !pc.includes(FX_STYLE.arrow.head), 'Spitze giftgrün');
  assert.ok(pc.filter((c) => c === POISON_FX.trail).length >= POISON_FX.trailSteps, 'Spur in Stufen');
  assert.ok(draw(plain).includes(FX_STYLE.arrow.head), 'ohne Gift: Steinspitze');
  const nc = draw(net);
  assert.ok(nc.includes(MASTER_FX.net.rope) && nc.includes(MASTER_FX.net.weight), 'Bündel mit Gewichten');
  assert.ok(!nc.includes(FX_STYLE.arrow.head) && !nc.includes(POISON_FX.head), 'kein Pfeil');
  // Drehung: mit Bewegung abhängig von der Zeit, reduziert 0
  const rot = (reduced) => {
    syncFx(fx, { time: 1.3, path, projectiles: [net] }, reduced);
    let angle = null;
    const r = logCtx();
    const ctx = new Proxy(r.ctx, { get: (t, k) => (k === 'rotate' ? (a) => { angle = a; } : t[k]), set: (t, k, v) => { t[k] = v; return true; } });
    drawProjectileFx(ctx, net);
    return angle;
  };
  assert.ok(Math.abs(rot(false)) > 0.01, 'dreht');
  assert.equal(rot(true), 0, 'reduziert: keine Drehung');
});

function hunterScene(over = {}) {
  const s = createGame();
  s.time = 10;
  s.towers = [{ id: 1, type: 'arrow', x: 100, y: 300, level: 3, cooldown: 0.3, angle: 0, col: 0, row: 0, netCharge: 0, ...over }];
  s.enemies = [{ id: 21, type: 'grunt', x: 200, y: 200, dist: 0, hp: 5, maxHp: 10, slowUntil: 0 }];
  s.projectiles = [];
  s.effects = [];
  return s;
}

test('B-257: Netz lädt (4 Punkte, offen/abgegeben) und ist bereit (Schimmer + Bündel), kaputte Werte begrenzt', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const C = MASTER_FX.net.charge;
  const fills = (calls, c) => calls.filter(([k, fill]) => k === 'fill' && fill === c).length;
  for (const [charge, done] of [[0, 0], [1, 1], [3, 3], [NaN, 0], [-2, 0]]) {
    const calls = await colorCalls(hunterScene({ netCharge: charge }), false, 'drawMasterOver');
    assert.equal(fills(calls, C.done), done, `lädt ${charge}`);
    assert.equal(fills(calls, C.open), C.dots - done, `offen ${charge}`);
    assert.equal(fills(calls, C.glow), 0, 'kein Schimmer');
    assert.equal(fills(calls, MASTER_FX.net.rope), 0, 'kein Bündel');
  }
  for (const charge of [4, 9]) {
    for (const reduced of [false, true]) {
      const calls = await colorCalls(hunterScene({ netCharge: charge }), reduced, 'drawMasterOver');
      assert.equal(fills(calls, C.ready), C.dots, `bereit ${charge}: alle Punkte gold`);
      assert.equal(fills(calls, C.glow), 1, 'Schimmer');
      assert.equal(fills(calls, MASTER_FX.net.rope), 1, 'Bündel an der Spitze');
    }
  }
  // nur Stufe 3
  const low = await colorCalls(hunterScene({ netCharge: 4, level: 2 }), false, 'drawMasterOver');
  assert.equal(fills(low, C.ready) + fills(low, C.open), 0);
});

test('B-257: Salve mit ink-Unterlage und Farben aus MASTER_FX.multishot, Netz-Spur gepunktet; reduziert ohne Schein', async () => {
  const { MASTER_FX, TOWER_TYPES } = await import('../src/config.js');
  const MS = MASTER_FX.multishot;
  const master = TOWER_TYPES.arrow.master;
  const strokes = (calls, c) => calls.filter(([k, , stroke]) => k === 'stroke' && stroke === c).length;
  const s = hunterScene();
  s.projectiles = [
    { x: 150, y: 250, tx: 200, ty: 200, towerId: 1, towerType: 'arrow', master, side: false },
    { x: 150, y: 260, tx: 260, ty: 200, towerId: 1, towerType: 'arrow', master, side: true },
    { x: 150, y: 270, tx: 240, ty: 220, towerId: 1, towerType: 'arrow', master, side: true },
    { x: 150, y: 240, tx: 200, ty: 200, towerId: 1, towerType: 'arrow', net: true, damage: 0 },
  ];
  for (const reduced of [false, true]) {
    const calls = await colorCalls(s, reduced, 'drawMasterTrails');
    assert.equal(strokes(calls, MS.ink), 3, 'ink-Unterlage je Spur');
    assert.equal(strokes(calls, MS.main), 1);
    assert.equal(strokes(calls, MS.side), 2);
    assert.equal(strokes(calls, MS.glow), reduced ? 0 : 1, 'Schein nur am Hauptziel, nicht reduziert');
    assert.equal(strokes(calls, MASTER_FX.net.rope), 1, 'Netz-Spur');
    assert.ok(calls.some(([k, , , a]) => k === 'setLineDash' && a && a[0] === MASTER_FX.net.trailDash[0]), 'gepunktet');
  }
  // Obergrenze
  const many = hunterScene();
  for (let i = 0; i < 40; i++) many.projectiles.push({ x: 150 + i, y: 250, tx: 300, ty: 200, towerId: 1, towerType: 'arrow', master, side: true });
  assert.equal(strokes(await colorCalls(many, false, 'drawMasterTrails'), MS.ink), MS.maxTrails);
  assert.deepEqual(MS.muzzle, [72, 68]);
});

test('B-257: Heilsperre über dem Gegner (0,6 s, ausgewogen), zerrissenes Netz am Boss, ohne Gegner nichts', async () => {
  const { POISON_FX, MASTER_FX } = await import('../src/config.js');
  const B = POISON_FX.block;
  assert.equal(B.life, 0.6);
  const strokes = (calls, c) => calls.filter(([k, , stroke]) => k === 'stroke' && stroke === c).length;
  for (const reduced of [false, true]) {
    for (const ttl of [0.6, 0.5, 0.05, NaN]) {
      const s = hunterScene();
      s.effects = [{ kind: 'healBlocked', enemyId: 21, x: 200, y: 200, ttl, max: 0.6 }];
      const calls = await colorCalls(s, reduced, 'drawMasterOver');
      assert.equal(strokes(calls, B.plus), 1, `Plus ttl ${ttl}`);
      assert.equal(strokes(calls, B.slash), 1, 'Strich');
    }
  }
  const gone = hunterScene();
  gone.effects = [{ kind: 'healBlocked', enemyId: 99, x: 200, y: 200, ttl: 0.5, max: 0.6 }];
  assert.equal(strokes(await colorCalls(gone, false, 'drawMasterOver'), B.plus), 0);
  // Boss reißt das Netz: Seilstücke, nach life + fade unsichtbar
  const { netTornAlpha } = await import('../src/render-poison.js');
  const boss = hunterScene();
  boss.enemies[0].type = 'boss';
  boss.effects = [{ kind: 'netTorn', enemyId: 21, x: 200, y: 200, ttl: 0.4, max: 0.5 }];
  assert.equal(strokes(await colorCalls(boss, false, 'drawMasterOver'), MASTER_FX.net.rope), 1);
  assert.equal(netTornAlpha(0.2), 1);
  assert.ok(netTornAlpha(MASTER_FX.net.torn.life + MASTER_FX.net.torn.fade) < 1e-9);
  assert.equal(netTornAlpha(NaN), 0);
});

test('B-257: gefangene Fledermaus zeigt Reif auf dem Eis und Flamme im Brand wie ein Bodengegner', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const fills = (calls, c) => calls.filter(([k, fill]) => k === 'fill' && fill === c).length;
  const scene = (netted) => {
    const s = masterScene();
    s.effects = [];
    s.projectiles = [];
    s.enemies = [{ id: 13, type: 'bat', x: 400, y: 200, dist: 0, hp: 5, maxHp: 10, slowUntil: 0, netted, netUntil: s.time + 2, netTotal: 3 }];
    s.grounds = [
      { kind: 'ice', x: 400, y: 200, r: 32, born: s.time - 0.1, until: s.time + 2.9, towerId: 9 },
      { kind: 'fire', x: 400, y: 200, r: 30, born: s.time - 0.2, until: s.time + 1.8 },
    ];
    return s;
  };
  assert.equal(fills(await colorCalls(scene(false), false, 'drawMasterUnder'), MASTER_FX.iceFloor.rime), 0, 'frei: kein Reif');
  assert.equal(fills(await colorCalls(scene(true), false, 'drawMasterUnder'), MASTER_FX.iceFloor.rime), 1, 'gefangen: Reif');
  const flame = (calls) => fills(calls, MASTER_FX.burn.flame);
  const free = flame(await colorCalls(scene(false), false, 'drawMasterOver'));
  assert.ok(flame(await colorCalls(scene(true), false, 'drawMasterOver')) > free, 'gefangen: Flamme am Gegner');
});

// ---------- B-258: Schutzbruch und Gewitter-Umkreis ----------
function breakScene(effects, enemies) {
  const s = createGame({ gold: 1e9 });
  s.enemies = enemies ?? [
    { id: 1, type: 'mage', x: 200, y: 200, hp: 10, maxHp: 10, radius: 11, ward: 0 },
    { id: 2, type: 'beetle', x: 260, y: 200, hp: 10, maxHp: 10, radius: 12, shell: 3 },
    { id: 3, type: 'tank', x: 320, y: 200, hp: 10, maxHp: 10, radius: 14, elite: 'shield' },
  ];
  s.effects = effects;
  return s;
}
const sbFx = (type, enemyId, age = 0.1, extra = {}) => ({ kind: 'shieldBreak', type, enemyId, x: 200, y: 200, ttl: 0.75 - age, max: 0.75, ...extra });

test('B-258 Schutzbruch: je Art ausgewogen, mit passendem Bruchstück und Glyphe', async () => {
  const { MASTER_FX, ENEMY_STYLE } = await import('../src/config.js');
  const SB = MASTER_FX.shieldBreak;
  const want = { ward: ['stroke', ENEMY_STYLE.mage.wardRing], shell: ['fill', ENEMY_STYLE.beetle.fill], elite: ['stroke', ENEMY_STYLE.elite.shield] };
  for (const [type, id] of [['ward', 1], ['shell', 2], ['elite', 3]]) {
    const calls = await colorCalls(breakScene([sbFx(type, id)]), false, 'drawMasterOver');
    const [k, color] = want[type];
    assert.ok(calls.some((c) => c[0] === k && c[k === 'fill' ? 1 : 2] === color), `${type}: Bruchstück`);
    assert.equal(calls.filter((c) => c[0] === 'fill' && c[1] === SB.glyphFill).length, 1, `${type}: eine Glyphe`);
    assert.ok(calls.some((c) => c[0] === 'stroke' && c[2] === SB.color), `${type}: Ring`);
  }
});

test('B-258 Schutzbruch: Maße und Lebensdauer (Ring bis r 17–18, Glyphe 12 x 14, 0,6 s + 0,15 s)', async () => {
  const { shieldBreakRing, shieldGlyph } = await import('../src/render-shieldbreak.js');
  const { MASTER_FX } = await import('../src/config.js');
  const SB = MASTER_FX.shieldBreak;
  let maxR = 0;
  for (let a = 0; a < SB.life; a += 0.01) maxR = Math.max(maxR, shieldBreakRing(a).r);
  assert.ok(maxR >= 17 && maxR <= 18, `Ring max ${maxR}`);
  assert.equal(shieldBreakRing(SB.life), null);
  const g = shieldGlyph(0.3);
  assert.ok(g.w >= 11 && g.w <= 13 && g.h >= 13 && g.h <= 15);
  assert.ok(shieldGlyph(0).w > g.w, 'Pop');
  assert.ok(shieldGlyph(SB.glyphLife + SB.glyphFade - 0.01).alpha > 0);
  assert.equal(shieldGlyph(SB.glyphLife + SB.glyphFade), null);
  // die Logik gibt dem Ereignis genau so viel Lebenszeit
  const { createGame: cg, update: up, buildTower: bt, spawnEnemy: se } = await import('../src/game.js');
  const s = cg({ gold: 1e9 });
  const t = bt(s, 'lightning', ...freeTileNearPath(s)).tower;
  const b = se(s, 'beetle', 1);
  Object.assign(b, { x: t.x + 20, y: t.y, speed: 0, dist: 0 });
  b.hp = b.maxHp = 1e6;
  t.cooldown = 0;
  up(s, 0.001);
  const fx = s.effects.find((f) => f.kind === 'shieldBreak');
  assert.ok(fx, 'Ereignis'); assert.ok(Math.abs(fx.max - (SB.glyphLife + SB.glyphFade)) < 1e-9);
});

test('B-258 Schutzbruch: reduced motion ohne fliegende Teile, Ring statisch kurz', async () => {
  const { MASTER_FX, ENEMY_STYLE } = await import('../src/config.js');
  const { shieldBreakRing } = await import('../src/render-shieldbreak.js');
  const SB = MASTER_FX.shieldBreak;
  const calls = await colorCalls(breakScene([sbFx('shell', 2, 0.1), sbFx('ward', 1, 0.1)]), true, 'drawMasterOver');
  assert.ok(!calls.some((c) => c[0] === 'fill' && c[1] === ENEMY_STYLE.beetle.fill), 'keine Splitter');
  assert.ok(!calls.some((c) => c[0] === 'stroke' && c[2] === ENEMY_STYLE.mage.wardRing), 'keine Bögen');
  assert.equal(shieldBreakRing(0.1, true).r, SB.ring);
  assert.equal(shieldBreakRing(SB.reducedRing, true), null);
});

test('B-258 Schutzbruch: je Gegner ein Zeichen je minGap, kaputte Werte zeichnen nichts', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const SB = MASTER_FX.shieldBreak;
  const glyphs = (calls) => calls.filter((c) => c[0] === 'fill' && c[1] === SB.glyphFill).length;
  // Schild und Schale im selben Treffer: ein Zeichen
  assert.equal(glyphs(await colorCalls(breakScene([sbFx('ward', 2, 0.1), sbFx('shell', 2, 0.1)]), false, 'drawMasterOver')), 1);
  assert.equal(glyphs(await colorCalls(breakScene([sbFx('shell', 2, 0.5), sbFx('shell', 2, 0.1)]), false, 'drawMasterOver')), 2);
  const bad = [sbFx('unbekannt', 1), sbFx('ward', 999, 0.1, { x: NaN }), sbFx('shell', 2, NaN), sbFx('elite', 3, 0.1, { delay: 1 })];
  const calls = await colorCalls(breakScene(bad), false, 'drawMasterOver');
  assert.equal(calls.filter((c) => ['fill', 'stroke'].includes(c[0])).length, 0);
  // Gegner schon tot: Zeichen am Ereignisort
  assert.equal(glyphs(await colorCalls(breakScene([sbFx('elite', 77)], []), false, 'drawMasterOver')), 1);
});

test('B-258 Gewitter: Umkreis-Ring mit Radius stormRadius x TILE, 0,6 s; ohne Schutzbruch keine Zeichen', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const { stormAreaAlpha } = await import('../src/render-master.js');
  const AR = MASTER_FX.storm.area;
  const R = TOWER_TYPES.lightning.master.stormRadius * TILE;
  const s = breakScene([{ kind: 'storm', towerId: 9, x: 300, y: 200, r: R, ttl: 1.7, max: 1.8 }]);
  const under = await colorCalls(s, false, 'drawMasterUnder');
  assert.ok(under.some((c) => c[0] === 'arc' && Math.abs(c[5] - R) <= 1 && c[3] === 300), 'Kreis mit Wirkradius');
  assert.equal(stormAreaAlpha(0.1), 1);
  assert.ok(stormAreaAlpha(AR.life + AR.fade / 2) > 0);
  assert.equal(stormAreaAlpha(AR.life + AR.fade), 0);
  assert.equal(stormAreaAlpha(AR.life + 0.01, true), 0, 'reduced: ohne Ausblenden');
  assert.equal(stormAreaAlpha(NaN), 0);
  const over = await colorCalls(s, false, 'drawMasterOver');
  assert.ok(!over.some((c) => c[0] === 'fill' && c[1] === MASTER_FX.shieldBreak.glyphFill));
});

test('B-258 Rüstung gebrochen: Riss-Schild solange armorBrokenUntil läuft, blendet aus, nichts bei kaputten Werten', async () => {
  const { drawArmorBroken } = await import('../src/render-shieldbreak.js');
  const { drawMasterOver } = await import('../src/render-master.js');
  const { MASTER_FX } = await import('../src/config.js');
  const AM = MASTER_FX.shieldBreak.armorMark;
  const draw = (rest, reduced = false) => { const m = mockCtx(); drawArmorBroken(m.ctx, 50, 50, rest, reduced); assert.equal(m.depth, 0); return m; };
  assert.ok((draw(2).counts.stroke || 0) >= 2, 'Umriss und Riss');
  assert.equal(draw(2).props.globalAlpha, 1);
  assert.ok(Math.abs(draw(AM.fadeOut / 2).props.globalAlpha - 0.5) < 1e-9, 'blendet aus');
  assert.equal(draw(AM.fadeOut / 2, true).props.globalAlpha, 1, 'reduced: ohne Ausblenden');
  for (const rest of [0, -1, NaN]) assert.equal(draw(rest).counts.stroke, undefined);
  // im Spiel: nur Gegner mit laufendem Bruch bekommen das Zeichen
  const { createGame: cg, spawnEnemy: se } = await import('../src/game.js');
  const s = cg();
  const a = se(s, 'shielded', 1), b = se(s, 'shielded', 1);
  Object.assign(a, { x: 100, y: 100, armorBrokenUntil: s.time + 2 });
  Object.assign(b, { x: 200, y: 100 });
  const strokes = (st) => { const m = mockCtx(); drawMasterOver(m.ctx, st); assert.equal(m.depth, 0); return m.counts.stroke || 0; };
  const withMark = strokes(s);
  a.armorBrokenUntil = s.time - 1;
  assert.ok(withMark > strokes(s), 'Zeichen nur während des Bruchs');
});

// ---------- B-006: Heiler und Schildträger (aus game.test.js hierher verschoben) ----------
test('B-006 Render: Healer/Schildträger zeichnen ausgewogen, innerhalb des Radius, Aura mit richtigem Radius', async () => {
  const { drawEnemy, drawHealAura } = await import('../src/render-enemies.js?b006');
  const HEAL = ENEMY_TYPES.healer;
  for (const type of ['healer', 'shielded']) {
    for (const time of [0, 0.7, 2.1]) {
      const r = await recordEnemy({ type, id: 5 }, time);
      assert.equal(r.depth, 0, `${type}: save/restore`);
      assert.equal(r.props.globalAlpha, undefined);
      // Stil 1: Figur in Goblin-Größe (Entwurf 46 x 50 px bei Kachel 57), Schatten-Ellipse großzügig mitgezählt
      const x = enemyExtent(r);
      assert.ok(x.w <= 1.1 && x.h <= 1.2, `${type}: Figur zu gross (${x.w.toFixed(2)} x ${x.h.toFixed(2)} Kacheln)`);
    }
  }
  const radiiOf = (type, time) => {
    const arcs = [];
    let alphaDepth = 0;
    const props = {};
    const ctx = new Proxy({}, {
      get(_, k) {
        if (k in props) return props[k];
        return (...a) => {
          if (k === 'arc') arcs.push(a[2]);
          if (k === 'save') alphaDepth++;
          if (k === 'restore') alphaDepth--;
        };
      },
      set(_, k, v) { props[k] = v; return true; },
    });
    drawHealAura(ctx, { type, x: 50, y: 50 }, time);
    assert.equal(alphaDepth, 0);
    assert.equal(props.globalAlpha, undefined);
    return arcs;
  };
  const arcs = radiiOf('healer', 1);
  assert.equal(arcs.length, 1);
  assert.ok(Math.abs(arcs[0] - HEAL.healRadius * TILE) <= HEAL.healRadius * TILE * 0.1, `Aura-Radius ${arcs[0]}`);
  assert.notEqual(radiiOf('healer', 0.3)[0], radiiOf('healer', 1.1)[0], 'pulsiert über time');
  assert.equal(radiiOf('grunt', 1).length, 0, 'nur Healer haben eine Aura');
  assert.equal(radiiOf('shielded', 1).length, 0);
  assert.equal(typeof drawEnemy, 'function');
});

test('B-006 Render: render() zeichnet Healer samt Aura, ausgewogen, Alpha unverändert', async () => {
  const { render } = await import('../src/render.js?b006');
  const s = createGame();
  s.enemies.push({ id: 1, type: 'healer', x: 100, y: 100, radius: 11, hp: 5, maxHp: 10, slowUntil: 0, slowFactor: 1, dist: 10, speed: 1 });
  s.enemies.push({ id: 2, type: 'shielded', x: 140, y: 100, radius: 13, hp: 5, maxHp: 10, slowUntil: 99, slowFactor: 0.5, dist: 20, speed: 1 });
  const m = mockCtx();
  render(m.ctx, s, {});
  assert.equal(m.depth, 0);
  assert.equal(m.props.globalAlpha, undefined);
});

test('B-289 Hai-Biss: Wasserspritzer (Partikel des Frost-Treffers) am Hai, reduced motion wenige stehende Tropfen', async () => {
  const { createFx, observeEffect, liveParticles } = await import('../src/fx-system.js');
  const { PIRATE_MOTION } = await import('../src/config.js');
  const S = PIRATE_MOTION.shark;
  const a = createFx();
  observeEffect(a, { kind: 'sharkBite', x: 330, y: 420, ttl: S.biteLife, max: S.biteLife }, 0, false);
  assert.equal(liveParticles(a), S.splash);
  const b = createFx();
  observeEffect(b, { kind: 'sharkBite', x: 330, y: 420, ttl: S.biteLife, max: S.biteLife }, 0, true);
  assert.equal(liveParticles(b), S.splashStill);
  for (let i = 0; i < S.splashStill; i++) assert.equal(b.pvx[i] === 0 && b.pvy[i] === 0, true, 'still');
});

test('B-362: Aufstieg Pfad B: Pfadname als Text, Säule in Pfadfarbe, Teilchen höchstens maxParticles', async () => {
  const { MASTER_FX, FIGURE_STYLE } = await import('../src/config.js');
  for (const type of ['arrow', 'cannon', 'frost', 'sniper', 'lightning']) {
    const s = masterScene();
    s.towers = [{ id: 1, type, x: 100, y: 300, level: 3, branch: 'b', cooldown: 0, angle: 0, col: 0, row: 0 }];
    s.enemies = []; s.grounds = []; s.projectiles = [];
    s.effects = [{ kind: 'ascend', towerId: 1, branch: 'b', x: 100, y: 300, ttl: 1.4, max: 1.8 }];
    const calls = await colorCalls(s, false, 'drawMasterOver');
    const name = TOWER_TYPES[type].branches.b.name;
    assert.ok(calls.some(([k, , , t]) => k === 'fillText' && t === MASTER_FX.branch.text(name)), `${type}: Pfadname`);
    assert.ok(calls.some(([k, fill]) => k === 'fill' && fill === FIGURE_STYLE.branch.colors[type]) || calls.some(([k, , st]) => k === 'stroke' && st === FIGURE_STYLE.branch.colors[type]), `${type}: Pfadfarbe`);
    const calm = await colorCalls(s, true, 'drawMasterOver');
    assert.equal(calm.filter(([k]) => k === 'fillRect').length, 0, `${type}: reduziert ohne Säule`);
    assert.ok(calm.some(([k, , , t]) => k === 'fillText' && t === MASTER_FX.branch.text(name)));
  }
});

test('Aufstieg Pfad A: je Turm eigene Elemente, Pfadname, Gold bleibt, Teilchen-Obergrenze, reduziert ruhig', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const { masterBudgetLeft } = await import('../src/render-master.js');
  const sigs = new Set();
  for (const type of ['arrow', 'cannon', 'frost', 'sniper', 'lightning']) {
    const s = masterScene();
    s.towers = [{ id: 1, type, x: 100, y: 300, level: 3, branch: 'a', cooldown: 0, angle: 0, col: 0, row: 0 }];
    s.enemies = []; s.grounds = []; s.projectiles = [];
    s.effects = [{ kind: 'ascend', towerId: 1, branch: 'a', x: 100, y: 300, ttl: 1.4, max: 1.8 }];
    const calls = await colorCalls(s, false, 'drawMasterOver');
    const name = TOWER_TYPES[type].master.name;
    assert.ok(calls.some(([k, , , t]) => k === 'fillText' && t === MASTER_FX.branch.text(name)), `${type}: Pfadname`);
    sigs.add(calls.filter(([k]) => k === 'fill' || k === 'stroke').map(([k, f, st]) => `${f}|${st}`).sort().join(','));
    const calm = await colorCalls(s, true, 'drawMasterOver');
    assert.equal(calm.filter(([k]) => k === 'fillRect').length, 0, `${type}: reduziert ohne Säule`);
    assert.ok(calm.some(([k, , , t]) => k === 'fillText' && t === MASTER_FX.branch.text(name)));
  }
  assert.equal(sigs.size, 5, 'jeder Turm hat eigene Farben/Elemente');
  const s = masterScene();
  s.towers = []; s.effects = [];
  for (let i = 0; i < 40; i++) {
    s.towers.push({ id: 100 + i, type: 'cannon', x: 20 + (i % 20) * 40, y: 100 + Math.floor(i / 20) * 200, level: 3, branch: 'a', cooldown: 0 });
    s.effects.push({ kind: 'ascend', towerId: 100 + i, branch: 'a', x: 0, y: 0, ttl: 1.4, max: 1.8 });
  }
  await colorCalls(s, false, 'drawMasterOver');
  assert.equal(masterBudgetLeft(), 0, 'Obergrenze ausgeschöpft, nicht überschritten');
});

// ---------- B-362 Schritt 2: Aufsatz und Schuss/Treffer-Spuren Pfad B ----------
test('B-362: Treffer-Ereignisse nur bei Pfad B (Giftwolke, Stoßring, Zähl-Rauten, Durchschlag-Strahl, Kettenblitz)', async () => {
  const G = await import('../src/game.js');
  const P = await import('../src/path.js');
  // Wir stellen den Turm direkt an den Weg, damit die Gegner sicher in Reichweite laufen
  async function near(type, branch, n) {
    const s = G.createGame({ mapId: 'meadow' });
    s.gold = 99999;
    let best = null;
    const mid = P.pointAt(s.path, 500);
    for (let c = 0; c < 20; c++) for (let r = 0; r < 14; r++) if (G.canBuild(s, c, r).ok) {
      const d = Math.hypot((c + 0.5) * 40 - mid.x, (r + 0.5) * 40 - mid.y);
      if (!best || d < best.d) best = { c, r, d };
    }
    const t = G.buildTower(s, type, best.c, best.r).tower;
    t.level = 3; t.branch = branch;
    for (let i = 0; i < n; i++) { const e = G.spawnEnemy(s, 'tank'); e.dist = 470 + i * 14; }
    const kinds = {};
    for (let i = 0; i < 160; i++) {
      G.update(s, 0.05);
      for (const e of s.enemies) { e.hp = e.maxHp; }
      for (const e of s.effects) kinds[e.kind] ??= e;
    }
    return { s, kinds };
  }
  const want = { arrow: 'poisonCloud', cannon: 'knockRing', frost: 'iceCount', sniper: 'pierceBeam' };
  for (const [type, kind] of Object.entries(want)) {
    const b = await near(type, 'b', 6), a = await near(type, 'a', 6);
    assert.ok(b.kinds[kind], `${type} B: ${kind}`);
    assert.ok(!a.kinds[kind], `${type} A: kein ${kind}`);
  }
  const lb = await near('lightning', 'b', 12), la = await near('lightning', 'a', 12);
  assert.equal(lb.kinds.bolt?.branch, 'b');
  assert.equal(la.kinds.bolt?.branch, 'a');
});

test('B-362: Eis-Rauten zählen bis freezeEvery (Config); der letzte Treffer friert ein (Käfig), vorher kein Käfig', async () => {
  const G = await import('../src/game.js');
  const P = await import('../src/path.js');
  const s = G.createGame({ mapId: 'meadow' });
  s.gold = 99999;
  const mid = P.pointAt(s.path, 500);
  let best = null;
  for (let c = 0; c < 20; c++) for (let r = 0; r < 14; r++) if (G.canBuild(s, c, r).ok) { const d = Math.hypot((c + 0.5) * 40 - mid.x, (r + 0.5) * 40 - mid.y); if (!best || d < best.d) best = { c, r, d }; }
  const t = G.buildTower(s, 'frost', best.c, best.r).tower;
  t.level = 3; t.branch = 'b';
  const e = G.spawnEnemy(s, 'grunt'); e.dist = 500; e.hp = e.maxHp = 1e6;
  const seen = [], N = TOWER_TYPES.frost.branches.b.special.freezeEvery;
  for (let i = 0; i < 400 && seen.length < N; i++) {
    G.update(s, 0.05);
    e.dist = 500; e.x = mid.x; e.y = mid.y; e.hp = e.maxHp;
    for (const f of s.effects) if (f.kind === 'iceCount' && !seen.includes(f)) seen.push(f);
  }
  assert.deepEqual(seen.map((f) => f.n), Array.from({ length: N }, (_, i) => i + 1));
  assert.deepEqual(seen.map((f) => f.cage), Array.from({ length: N }, (_, i) => i === N - 1));
  assert.equal(seen[0].of, N);
});

test('B-362: Kettenblitz Pfad B: weiße Kette mit Stern je Knoten, alter Blitz fällt weg, Teilchen im Budget', async () => {
  const { MASTER_FX } = await import('../src/config.js');
  const { drawEffectOver } = await import('../src/render-fx.js');
  const pts = [{ x: 100, y: 300 }, { x: 150, y: 250 }, { x: 190, y: 270 }, { x: 230, y: 240 }];
  const run = async (branch) => {
    const s = masterScene();
    s.towers = []; s.enemies = []; s.grounds = []; s.projectiles = [];
    s.effects = [{ kind: 'bolt', points: pts, master: true, branch, ttl: 0.2, max: 0.25 }];
    return colorCalls(s, false, 'drawMasterOver');
  };
  const b = await run('b'), a = await run('a');
  assert.equal(b.filter(([k, , st]) => k === 'stroke' && st === MASTER_FX.branch.hit.chain.color).length > 0, true, 'weißer Kern');
  assert.equal(b.filter(([k, fill]) => k === 'fill' && fill === MASTER_FX.branch.hit.chain.node).length, pts.length - 1, 'Stern je Knoten');
  assert.equal(a.filter(([k, fill]) => k === 'fill' && fill === MASTER_FX.branch.hit.chain.node).length, 0, 'Pfad A unverändert');
  // render-fx zeichnet den Blitz von Pfad B nicht noch einmal in der alten Form
  const m = mockCtx();
  drawEffectOver(m.ctx, { kind: 'bolt', points: pts, master: true, branch: 'b', ttl: 0.2, max: 0.25 }, false);
  assert.equal(m.counts.stroke ?? 0, 0);
  const m2 = mockCtx();
  drawEffectOver(m2.ctx, { kind: 'bolt', points: pts, master: true, branch: 'a', ttl: 0.2, max: 0.25 }, false);
  assert.ok(m2.counts.stroke > 0);
});

test('B-362: Treffer-Spuren Pfad B zeichnen in Pfadfarbe, bleiben im Budget und lassen Zustand sauber', async () => {
  const { MASTER_FX, FIGURE_STYLE } = await import('../src/config.js');
  const mod = await import('../src/render-master.js');
  const C = FIGURE_STYLE.branch.colors;
  const s = masterScene();
  s.towers = [
    { id: 1, type: 'arrow', x: 100, y: 300, level: 3, branch: 'b', cooldown: 0, angle: 0, col: 0, row: 0 },
    { id: 4, type: 'sniper', x: 200, y: 300, level: 3, branch: 'b', cooldown: 0, angle: 0, col: 0, row: 0 },
  ];
  s.enemies = [{ id: 21, type: 'grunt', x: 150, y: 200, dist: 0, hp: 5, maxHp: 10, slowUntil: 0, poisonStacks: 4, poisonCap: 5, poisonUntil: s.time + 2 }];
  s.grounds = []; s.projectiles = [];
  s.effects = [
    { kind: 'poisonCloud', x: 150, y: 200, ttl: 1, max: 1.3 },
    { kind: 'iceCount', x: 200, y: 200, n: 3, of: 3, cage: true, ttl: 0.5, max: 1 },
    { kind: 'knockRing', x: 250, y: 200, toX: 250, toY: 170, ttl: 1, max: 1.4 },
    { kind: 'pierceBeam', towerId: 4, x: 150, y: 200, endX: 190, endY: 210, dirX: 1, dirY: 0.2, hits: [{ x: 150, y: 200 }, { x: 170, y: 205 }, { x: 190, y: 210 }], ttl: 0.4, max: 0.6 },
  ];
  for (const reduced of [false, true]) {
    const calls = await colorCalls(s, reduced, 'drawMasterOver');
    assert.ok(calls.some(([k, fill]) => k === 'fill' && fill === C.arrow), 'Giftwolke/Dosenpunkte in Giftgrün');
    assert.ok(calls.some(([k, fill]) => k === 'fill' && fill === C.frost), 'Rauten in Frostblau');
    assert.ok(calls.some(([k, , st]) => k === 'stroke' && st === C.cannon), 'Stoßring in Kanonenrot');
    assert.ok(calls.some(([k, , st]) => k === 'stroke' && st === C.sniper), 'Strahl/Ringe in Cyan');
    assert.ok(mod.masterBudgetLeft() >= 0 && mod.masterBudgetLeft() <= MASTER_FX.maxParticles);
  }
});

// B-362 Schritt 3: Ruhe-Animation der Pfad-B-Figuren (FIGURE_STYLE.idleB): ruht bei reduced motion, bewegt sich sonst, Versatz je Teil
test('B-362: idleB: Teile ruhen bei reduced motion, bewegen sich sonst, delay versetzt, blink bleibt im Bereich', async () => {
  const { idlePose } = await import('../src/tower-fx.js');
  const { towerFigure } = await import('../src/figures.js');
  const { FIGURE_STYLE } = await import('../src/config.js');
  for (const [type, cfgs] of Object.entries(FIGURE_STYLE.idleB)) {
    const f = towerFigure(type, 3, FIGURE_STYLE.trim, 'b');
    const names = new Set(f.layers.map((l) => l.name));
    for (const cfg of cfgs) {
      assert.ok(names.has(cfg.part), `${type}: Teil ${cfg.part} existiert in der Figur`);
      const rest = { ...idlePose(cfg, 0.7, true) };
      assert.equal(rest.alpha, 1, `${type}/${cfg.part}: Endbild voll sichtbar`);
      assert.deepEqual({ ...idlePose(cfg, NaN, false) }, rest);
      const moved = [0.2, 0.45, 0.9, 1.3].some((t) => { const p = idlePose(cfg, t, false); return p.dy || p.sx !== 1 || p.skewY || p.alpha !== 1; });
      assert.ok(moved, `${type}/${cfg.part}: bewegt sich`);
      if (cfg.blink) {
        const [a, b] = cfg.blink;
        for (const t of [0, 0.3, 0.6, 1.1, 2]) { const p = idlePose(cfg, t, false); assert.ok(p.alpha >= Math.min(a, b) - 1e-9 && p.alpha <= Math.max(a, b) + 1e-9, `${type}/${cfg.part}: alpha ${p.alpha}`); }
      }
    }
    // Teile desselben Typs mit delay laufen versetzt
    const del = cfgs.filter((c) => c.delay);
    for (const c of del) {
      const twin = cfgs.find((o) => o.part !== c.part && o.period === c.period && (o.blink || o.rise) && !o.delay);
      if (twin) assert.notEqual(idlePose(c, 0.1, false).alpha, idlePose(twin, 0.1, false).alpha, `${type}/${c.part}: versetzt`);
    }
  }
  // Pfad A: idle unverändert (Liste nur für B)
  assert.ok(!Array.isArray(FIGURE_STYLE.idle.arrow));
});

test('Gift: ein Tropfen je Dosis, höchstens 6, in Reihen zu 3', async () => {
  const { drawPoisonDrops } = await import('../src/render-poison.js');
  for (const [n, want] of [[1, 1], [3, 3], [5, 5], [9, 6]]) {
    const at = [];
    const ctx = new Proxy({}, { get: (t, k) => (k === 'translate' ? (x, y) => at.push([x, y]) : () => {}), set: () => true });
    drawPoisonDrops(ctx, 0, 100, n);
    assert.equal(at.length, want);
    assert.equal(new Set(at.map(([, y]) => y)).size, Math.ceil(want / 3));
  }
});
