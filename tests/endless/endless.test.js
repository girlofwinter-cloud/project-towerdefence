// B-230: Endlos-Wellen über MAX_WAVES (config.js). Ausführen: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { MAPS, MAX_WAVES, ENEMY_TYPES, ENDLESS, NIGHTMARE, waveFor, hpScale, eliteCount, endlessBossCount, isBoss, endlessStage, endlessWaveFor, endlessTheme, endlessPreview, START_GOLD } from '../../src/config.js';
import { modeModifiers, createGame, startWave, spawnEnemy, stageOf, update, setAutoWave, earlyStartRisk, MODES } from '../../src/game.js';
import { chooseBonus } from '../../src/game.js'; // B-236
import { endlessRewardFactor, GRAVEYARD, START_LIVES, waveBonus } from '../../src/config.js';

const hash = (v) => createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0, 16);
const NM = modeModifiers('nightmare');

// Fingerabdrücke von main (0dcefc0, ohne Endlos-Code berechnet): waveFor(1..20) je Karte, normal und Albtraum.
// 28.11.: neu berechnet, weil Welle 15 auch im Normalmodus nur eine Nekromantin hat (Entscheidung des Menschen);
// geprüft: identisch mit main plus genau dieser Änderung.
// 30.11.: neu berechnet für FINAL_NECRO_DELAY (Nekromantin in Welle 20 hinter den Oger-Königen, Wunsch des Menschen);
// geprüft: mit FINAL_NECRO_DELAY 0 exakt die alten Werte.
const WAVES_BEFORE = {
  meadow: '5feefd9b996efe45',
  ice: 'dfbb8dc68ff745b8',
  fork: 'f299033c42f979ed',
  twin: 'fb05978a0d41d49f',
  volcano: '6748b96d2e291221',
  graveyard: 'dd642765001b5be6', // B-214/B-217: Klagegeister auf graveyard (gewollt, vom Menschen freigegeben)
};
// hpScale auf 12 gültige Stellen gerundet: Math.pow weicht zwischen Node-Versionen in der letzten Stelle ab (CI Node 22)
const HP_BEFORE = '275b052babe7f8a0';
const r12 = (x) => Number(x.toPrecision(12));

test('B-230: Wellen 1 bis 20 unverändert (alle Karten, normal und Albtraum)', () => {
  assert.deepEqual(Object.keys(WAVES_BEFORE).sort(), Object.keys(MAPS).sort(), 'Fingerabdruck für jede Karte');
  for (const [id, want] of Object.entries(WAVES_BEFORE)) {
    assert.ok(MAPS[id], `Karte ${id}`);
    const w = [];
    // 30.11.: Albtraum-Wellen ohne weakCount (mehr Goblins/Flitzer, gewollt, Entscheidung des Menschen) müssen exakt
    // gleich bleiben; die Wirkung von weakCount prüft tests/albtraum-randfaelle.test.js
    for (let i = 1; i <= MAX_WAVES; i++) w.push([waveFor(i, id), waveFor(i, id, { ...NM, weakCount: 1 })]);
    assert.equal(hash(w), want, `Karte ${id}`);
  }
});

test('B-230: hpScale 1 bis 20 unverändert (normal und Albtraum)', () => {
  const hp = [];
  for (let i = 1; i <= MAX_WAVES; i++) hp.push(r12(hpScale(i)), r12(hpScale(i, NIGHTMARE.hpGrowthLate)));
  assert.equal(hash(hp), HP_BEFORE);
});

test('B-230: Endlos-Wellen 21 bis 150 sind gültig, normale Gegner gedeckelt', () => {
  for (const id of Object.keys(MAPS)) {
    // Deckel: normale Gegner der Welle 20 dieser Karte plus ENDLESS.normal.max
    const cap = waveFor(MAX_WAVES, id).filter((e) => !isBoss(e)).length + ENDLESS.normal.max;
    for (let w = MAX_WAVES + 1; w <= 150; w++) {
      for (const mods of [{}, NM]) {
        const list = waveFor(w, id, mods);
        assert.ok(list.length > 0, `Welle ${w}`);
        for (let i = 0; i < list.length; i++) {
          assert.ok(Object.hasOwn(ENEMY_TYPES, list[i].type), `Typ ${list[i].type}`);
          assert.ok(Number.isFinite(list[i].at), `at Welle ${w}`);
          if (i) assert.ok(list[i].at >= list[i - 1].at, `sortiert Welle ${w}`);
        }
        assert.ok(list.filter((e) => !isBoss(e)).length <= cap, `Deckel Welle ${w} ${id}`);
        assert.equal(list.filter((e) => isBoss(e)).length, endlessBossCount(w), `Bosse Welle ${w}`);
        assert.equal(list.filter((e) => e.elite).length, eliteCount(w, mods), `Eliten Welle ${w}`);
      }
    }
  }
});

test('B-230: Bosszahl wächst monoton, Welle 99 mit mindestens 10 Bossen, beide Bosstypen', () => {
  for (let w = MAX_WAVES + 5; w <= 150; w += 5) assert.ok(endlessBossCount(w) >= endlessBossCount(w - 5), `Welle ${w}`);
  for (let w = ENDLESS.boss.everyFrom + 1; w <= 150; w++) {
    assert.ok(endlessBossCount(w) >= endlessBossCount(w - 1), `Welle ${w}`);
    assert.ok(endlessBossCount(w) > 0, `Welle ${w}`);
  }
  assert.ok(endlessBossCount(MAX_WAVES + 5) > 0);
  assert.ok(endlessBossCount(99) >= 10);
  const types = new Set(waveFor(99).filter((e) => isBoss(e)).map((e) => e.type));
  assert.deepEqual([...types].sort(), ['boss', 'necro']);
});

test('B-230: Eliten wachsen in Endlos-Wellen über das bisherige Maximum', () => {
  assert.ok(eliteCount(99) > eliteCount(MAX_WAVES));
  for (let w = MAX_WAVES + 1; w <= 150; w++) assert.ok(eliteCount(w) >= eliteCount(w - 1), `Welle ${w}`);
  assert.ok(eliteCount(150) <= ENDLESS.elite.max);
});

test('B-230: hpScale wächst streng und endlich bis Welle 150, flacher als vorher', () => {
  for (let w = 2; w <= 150; w++) {
    assert.ok(Number.isFinite(hpScale(w)) && hpScale(w) > hpScale(w - 1), `Welle ${w}`);
  }
  assert.ok(Math.abs(hpScale(MAX_WAVES + 1) / hpScale(MAX_WAVES) - ENDLESS.hpGrowth) < 1e-9);
});

test('B-231/B-239: Endlos-Stufe gleichmäßig n + stageOffset (2), streng steigend', () => {
  assert.equal(endlessStage(1), 3);
  assert.equal(endlessStage(10), 12);
  assert.equal(endlessStage(11), 13);
  assert.equal(endlessStage(0), endlessStage(1));
  for (let n = 2; n <= 150; n++) assert.ok(endlessStage(n) > endlessStage(n - 1), `Welle ${n}`);
});

test('B-231: endlessWaveFor(n) entspricht waveFor(Stufe) auf allen Karten', () => {
  for (const id of Object.keys(MAPS)) {
    assert.deepEqual(endlessWaveFor(5, id), waveFor(7, id), id); // B-239: Stufe 5 + 2
    assert.deepEqual(endlessWaveFor(5, id, NM), waveFor(7, id, NM), `${id} Albtraum`);
  }
});

test('B-231: Endlos-Startgold liegt über START_GOLD', () => {
  assert.ok(ENDLESS.startGold > START_GOLD);
});

// B-232: Wellen-Themen mit Seed und Vorschau
const THEME_SEEDS = [1, 2, 7, 42, 1234, 99999];
const totalHp = (list) => list.reduce((s, e) => s + ENEMY_TYPES[e.type].hp, 0);

test('B-232: gleicher Seed ergibt gleiche Themenfolge, verschiedene Seeds meist andere', () => {
  const seq = (seed) => Array.from({ length: 100 }, (_, i) => endlessTheme(i + 1, seed));
  for (const seed of THEME_SEEDS) assert.deepEqual(seq(seed), seq(seed), `Seed ${seed}`);
  const distinct = new Set(THEME_SEEDS.map((s) => seq(s).join(',')));
  assert.ok(distinct.size >= THEME_SEEDS.length - 1, `nur ${distinct.size} verschiedene Folgen`);
});

test('B-232: Welle 1 gemischt, nie zweimal dasselbe Thema, Bossparade erst ab Mindeststufe', () => {
  for (const seed of THEME_SEEDS) {
    assert.equal(endlessTheme(1, seed), 'mixed');
    const seen = new Set();
    for (let n = 2; n <= 120; n++) {
      const th = endlessTheme(n, seed);
      seen.add(th);
      assert.ok(Object.hasOwn(ENDLESS.themes, th), th);
      assert.notEqual(th, endlessTheme(n - 1, seed), `Seed ${seed} Welle ${n}`);
      const min = ENDLESS.themes[th].minStage ?? 0;
      assert.ok(endlessStage(n) >= min, `${th} zu früh in Welle ${n}`);
    }
    assert.ok(seen.size >= 4, `Seed ${seed}: zu wenige Themen`);
  }
  assert.ok(ENDLESS.themes.bossParade.minStage > endlessStage(1));
});

test('B-232: Themenwellen gültig, HP nahe an Gemischt, Eliten und Bosse erhalten', () => {
  for (const id of Object.keys(MAPS)) {
    for (const seed of [3, 42]) {
      for (let n = 1; n <= 120; n++) {
        const list = endlessWaveFor(n, id, {}, seed);
        const base = endlessWaveFor(n, id);
        const th = endlessTheme(n, seed);
        const where = `${id} Seed ${seed} Welle ${n} ${th}`;
        assert.ok(list.length > 0, where);
        for (let i = 0; i < list.length; i++) {
          assert.ok(Object.hasOwn(ENEMY_TYPES, list[i].type), `Typ ${list[i].type} ${where}`);
          assert.ok(Number.isFinite(list[i].at) && list[i].at >= 0, `at ${where}`);
          if (i) assert.ok(list[i].at >= list[i - 1].at, `sortiert ${where}`);
        }
        const ratio = totalHp(list) / totalHp(base);
        assert.ok(ratio >= 0.7 && ratio <= 1.4, `HP-Verhältnis ${ratio.toFixed(2)} ${where}`);
        assert.equal(list.filter((e) => e.elite).length, base.filter((e) => e.elite).length, `Eliten ${where}`);
        const bosses = list.filter((e) => isBoss(e)).length;
        const baseBosses = base.filter((e) => isBoss(e)).length;
        if (th === 'bossParade') assert.equal(bosses, baseBosses + ENDLESS.themes.bossParade.extraBosses, where);
        else assert.equal(bosses, baseBosses, where);
        if (th === 'mixed') assert.deepEqual(list, base, where);
      }
    }
  }
});

test('B-232: Themen verändern die Liste in die gewünschte Richtung', () => {
  const count = (list, type) => list.filter((e) => e.type === type).length;
  for (const seed of THEME_SEEDS) {
    for (let n = 2; n <= 60; n++) {
      const th = endlessTheme(n, seed);
      const list = endlessWaveFor(n, 'meadow', {}, seed);
      const base = endlessWaveFor(n, 'meadow');
      if (th === 'swarm') assert.ok(count(list, 'bat') > count(base, 'bat') && count(list, 'grunt') < count(base, 'grunt'), `Welle ${n}`);
      if (th === 'ember') assert.ok(count(list, 'ember') > count(base, 'ember'), `Welle ${n}`);
      if (th === 'ghost') assert.ok(count(list, 'wisp') > count(base, 'wisp'), `Welle ${n}`);
      if (th === 'armored') assert.ok(count(list, 'grunt') < count(base, 'grunt'), `Welle ${n}`);
    }
  }
});

test('B-232: Vorschau nennt Thema, Namen und Anzahl je Typ der Liste', () => {
  for (const id of Object.keys(MAPS)) {
    for (let n = 1; n <= 40; n++) {
      const p = endlessPreview(n, id, 42);
      assert.equal(p.theme, endlessTheme(n, 42));
      assert.equal(p.name, ENDLESS.themes[p.theme].name);
      const want = {};
      for (const { type } of endlessWaveFor(n, id, {}, 42)) want[type] = (want[type] || 0) + 1;
      assert.deepEqual(p.summary, want, `${id} Welle ${n}`);
    }
  }
  assert.equal(endlessPreview(1, 'meadow', 5).name, 'Gemischt');
});

// ---- B-233: Endlos-Modus in createGame ----
// Welle sofort beenden: alle Gegner und Spawns entfernen, dann ein Schritt
function clearWave(s) {
  s.spawnQueue = [];
  s.enemies = [];
  update(s, 1 / 60);
}

test('B-233: createGame endless: Modus, Startgold, Leben, Seed, retried', () => {
  assert.ok(MODES.includes('endless'));
  assert.deepEqual(modeModifiers('endless'), { endless: true });
  const s = createGame({ mode: 'endless', seed: 42 });
  assert.equal(s.mode, 'endless');
  assert.equal(s.gold, ENDLESS.startGold);
  assert.equal(s.gold, 999); // B-239: 600 -> 999 (Entscheidung des Menschen)
  assert.equal(s.lives, START_LIVES);
  assert.equal(s.seed, 42);
  assert.equal(s.retried, false);
  assert.equal(createGame({ mode: 'endless' }).seed, 1, 'Standard-Seed');
  assert.equal(createGame({ mode: 'endless', seed: 'x' }).seed, 1, 'kein Ganzzahl-Seed');
  const n = createGame({});
  assert.equal(n.mode, 'normal');
  assert.equal(n.gold, START_GOLD);
  assert.ok(!('seed' in n) && !('retried' in n), 'Normalmodus ohne Endlos-Felder');
});

test('B-233: stageOf: Endlos-Modus Stufe, sonst Welle', () => {
  const e = createGame({ mode: 'endless' });
  const n = createGame({});
  for (const w of [1, 5, 10, 11, 30]) {
    assert.equal(stageOf(e, w), endlessStage(w));
    assert.equal(stageOf(n, w), w);
    assert.equal(stageOf(createGame({ mode: 'nightmare' }), w), w);
  }
  e.wave = 3;
  assert.equal(stageOf(e), 5); // B-239: 3 + 2
});

test('B-233: Endlos-Welle 21+ startbar, Status nie won, Auto-Countdown läuft weiter', () => {
  const s = createGame({ mode: 'endless', seed: 7 });
  s.lives = 1e9;
  for (let w = 1; w <= MAX_WAVES + 3; w++) {
    const r = startWave(s);
    assert.equal(r.ok, true, `Welle ${w}`);
    assert.equal(s.spawnQueue.length, endlessWaveFor(w, s.mapId, {}, 7).length, `Liste Welle ${w}`);
    clearWave(s);
    assert.equal(s.status, 'playing', `Welle ${w}`);
    if (s.bonusOffer) chooseBonus(s, s.bonusOffer[0]); // B-236: nach jeder 5. Welle erst einen Bonus wählen
    assert.equal(s.autoWaveIn !== null, true, `Countdown nach Welle ${w}`);
  }
  setAutoWave(s, false);
  setAutoWave(s, true);
  assert.notEqual(s.autoWaveIn, null, 'setAutoWave nach Welle 20 im Endlos-Modus');
  // Normalmodus: nach Welle 20 gewonnen, kein weiterer Start
  const n = createGame({});
  n.wave = MAX_WAVES - 1;
  startWave(n);
  clearWave(n);
  assert.equal(n.status, 'won');
  assert.equal(startWave(n).ok, false);
});

test('B-233: Wellenliste aus endlessWaveFor mit Seed', () => {
  const s = createGame({ mode: 'endless', seed: 99 });
  startWave(s);
  const want = endlessWaveFor(1, s.mapId, {}, 99);
  assert.equal(s.spawnQueue.length, want.length);
  assert.deepEqual(s.spawnQueue.map((e) => e.type).sort(), want.map((e) => e.type).sort());
  assert.ok(s.spawnQueue.every((e) => e.wave === 1), 'Wellenzahl bleibt die Endlos-Welle');
});

test('B-233: Gegner-HP Endlos-Welle 5 = Normal-Welle 7 (B-239), Wellenbonus der Stufe', () => {
  const e = createGame({ mode: 'endless' });
  const n = createGame({});
  for (const type of ['grunt', 'tank', 'boss']) {
    const a = spawnEnemy(e, type, 5);
    const b = spawnEnemy(n, type, 7);
    assert.equal(a.hp, b.hp, type);
    assert.equal(a.wave, 5, 'Gegner trägt die Endlos-Welle');
  }
  e.wave = 4; e.waveActive = true; e.spawnQueue = []; e.enemies = [];
  const gold = e.gold;
  update(e, 1 / 60);
  // B-238: dazu Zinsen auf das Gold vor dem Wellenbonus
  const interest = Math.min(ENDLESS.interest.cap, Math.floor(gold * ENDLESS.interest.rate));
  assert.equal(e.gold - gold, waveBonus(6) + interest, 'Wellenbonus der Stufe 6 plus Zinsen');
});

test('B-233: Frühstart-Risiko im Endlos-Modus mit Liste und HP der Stufe', () => {
  const s = createGame({ mode: 'endless', seed: 3 });
  startWave(s);
  s.spawnQueue = [];
  const total = endlessWaveFor(1, s.mapId, {}, 3).reduce((sum, x) => sum + Math.round(ENEMY_TYPES[x.type].hp * hpScale(3)), 0); // B-239: Stufe 3
  s.enemies = [];
  const hp = spawnEnemy(s, 'tank', 1).hp;
  assert.equal(earlyStartRisk(s), Math.min(1, hp / total));
});

test('B-233: Kopfgeld wächst mäßig mit der Stufe, Normalmodus unverändert', () => {
  const e = createGame({ mode: 'endless' });
  let last = 0;
  for (const w of [1, 5, 10, 20, 40]) {
    const r = spawnEnemy(e, 'tank', w).reward;
    assert.equal(r, Math.max(1, Math.round(ENEMY_TYPES.tank.reward * endlessRewardFactor(endlessStage(w)))));
    assert.ok(r >= last, `Welle ${w}`);
    last = r;
  }
  assert.ok(last > ENEMY_TYPES.tank.reward, 'wächst');
  assert.equal(endlessRewardFactor(ENDLESS.reward.from), 1);
  assert.ok(spawnEnemy(e, 'grunt', 1).reward >= 1);
  // Normalmodus Welle 10: Kopfgeld und HP wie in der Tabelle
  const n = createGame({});
  for (const type of ['grunt', 'tank', 'boss']) {
    const x = spawnEnemy(n, type, 10);
    assert.equal(x.reward, ENEMY_TYPES[type].reward, type);
    assert.equal(x.hp, Math.round(ENEMY_TYPES[type].hp * hpScale(10)), type);
  }
});

test('B-233: Boss-Sieg gibt im Endlos-Modus ein Leben zurück, gedeckelt; Skelett nicht', () => {
  const s = createGame({ mode: 'endless' });
  s.lives = START_LIVES - 2;
  s.waveActive = true;
  s.spawnQueue = [{ type: 'grunt', at: 1e9 }]; // Welle läuft weiter
  for (const type of ['boss', 'necro', 'skeleton', 'tank']) {
    const before = s.lives;
    const e = spawnEnemy(s, type, 1);
    s.enemies = [e];
    e.hp = 0;
    update(s, 1 / 60);
    assert.equal(s.lives, before + (isBoss(type) ? 1 : 0), type);
  }
  assert.equal(s.lives, START_LIVES);
  assert.ok(s.effects.some((fx) => fx.kind === 'coin' && fx.text === '+1 ♥'));
  const b = spawnEnemy(s, 'boss', 1);
  s.enemies = [b];
  b.hp = 0;
  update(s, 1 / 60);
  assert.equal(s.lives, START_LIVES, 'nicht über maxLives');
  // Normalmodus: kein Leben zurück
  const n = createGame({});
  n.lives = 5;
  n.waveActive = true;
  n.spawnQueue = [{ type: 'grunt', at: 1e9 }];
  const nb = spawnEnemy(n, 'boss', 1);
  n.enemies = [nb];
  nb.hp = 0;
  update(n, 1 / 60);
  assert.equal(n.lives, 5);
});

test('B-233: Friedhof-Trupps prüfen im Endlos-Modus die Stufe', () => {
  const wave = 2; // Stufe 4 >= GRAVEYARD.fromWave, Normal-Welle 2 darunter
  assert.ok(wave < GRAVEYARD.fromWave && endlessStage(wave) >= GRAVEYARD.fromWave);
  const count = (mode) => {
    const s = createGame({ mode });
    s.entranceCount = 1;
    s.graveyards = [{ lane: 0, timer: 0.01, queue: [] }];
    s.wave = wave;
    s.waveActive = true;
    s.spawnQueue = [{ type: 'grunt', at: 1e9 }];
    update(s, 0.05);
    return s.graveyards[0].queue.length + s.enemies.length;
  };
  assert.ok(count('endless') > 0);
  assert.equal(count('normal'), 0);
});

// ---------- B-235: HUD im Endlos-Modus ----------
import { startButtonView, waveHudView, wavePreviewText } from '../../src/hud.js';

test('B-235 startButtonView: im Endlos-Modus keine Grenze bei MAX_WAVES', () => {
  const s = createGame({ mapId: 'meadow', mode: 'endless', seed: 3 });
  s.wave = MAX_WAVES;
  assert.deepEqual(startButtonView(s), { disabled: false, label: `Welle ${MAX_WAVES + 1} starten`, showKey: true });
  s.waveActive = true;
  assert.notEqual(startButtonView(s).label, 'Letzte Welle läuft…');
  const n = createGame({ mapId: 'meadow' });
  n.wave = MAX_WAVES;
  assert.equal(startButtonView(n).disabled, true);
});

test('B-235 waveHudView: Endlos ohne „/ 20“, mit Rekord (die laufende Welle überholt ihn)', () => {
  const s = createGame({ mapId: 'meadow', mode: 'endless', seed: 3 });
  s.wave = 7;
  assert.deepEqual(waveHudView(s, 12), { wave: 7, small: ' Rekord 12' });
  s.wave = 15;
  assert.deepEqual(waveHudView(s, 12), { wave: 15, small: ' Rekord 15' });
  const n = createGame({ mapId: 'meadow' });
  assert.deepEqual(waveHudView(n, 12), { wave: 0, small: ` / ${MAX_WAVES}` });
});

test('B-235 wavePreviewText: Endlos mit Themenname und Anzahl, Normal wie bisher', () => {
  const s = createGame({ mapId: 'meadow', mode: 'endless', seed: 5 });
  s.wave = MAX_WAVES + 3;
  const p = endlessPreview(MAX_WAVES + 4, 'meadow', 5);
  const text = wavePreviewText(s);
  assert.ok(text.startsWith(`Kommt: ${p.name} – `), text);
  for (const [type, k] of Object.entries(p.summary)) assert.ok(text.includes(`${k}× ${ENEMY_TYPES[type].name}`));
  s.waveActive = true;
  assert.equal(wavePreviewText(s), null);
  const n = createGame({ mapId: 'meadow' });
  assert.match(wavePreviewText(n), /^Kommt: \d+× /);
  n.wave = MAX_WAVES;
  assert.equal(wavePreviewText(n), null);
});


test('B-239: Bosszahl gedeckelt bei ENDLESS.boss.max', () => {
  assert.equal(endlessBossCount(2000), ENDLESS.boss.max);
  assert.ok(endlessBossCount(99) < ENDLESS.boss.max);
});

// ---------- B-251: Endlos-Wellenende in einer Meldung ----------
import { endlessWaveEndText } from '../../src/hud.js';

test('B-251 endlessWaveEndText: Meilenstein und Zinsen zusammen, Rekord bleibt erhalten, sonst wie bisher', () => {
  assert.deepEqual(endlessWaveEndText({ milestone: 'Meilenstein: Welle 25 – Bronze!', interest: 12 }), { text: 'Meilenstein: Welle 25 – Bronze! · Zinsen +12', ttl: 3 });
  assert.deepEqual(endlessWaveEndText({ milestone: 'Meilenstein: Welle 25 – Bronze!', interest: 0 }), { text: 'Meilenstein: Welle 25 – Bronze!', ttl: 3 });
  assert.deepEqual(endlessWaveEndText({ interest: 7 }), { text: 'Zinsen +7', ttl: 2 });
  assert.deepEqual(endlessWaveEndText({ record: true }), { text: 'Neuer Rekord!', ttl: 2 });
  assert.deepEqual(endlessWaveEndText({ milestone: 'M', interest: 5, record: true }), { text: 'M · Neuer Rekord! · Zinsen +5', ttl: 3 });
  assert.equal(endlessWaveEndText({}), null);
  assert.equal(endlessWaveEndText({ interest: 0, record: false, milestone: '' }), null);
});
