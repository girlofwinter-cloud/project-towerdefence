// B-236: Endlos-Modus, Bonus-Wahl alle 5 Wellen (Angebot, Wirkung, Stapelgrenze, Warten, Speichern/Laden).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENDLESS, ABILITIES, START_LIVES, ENEMY_TYPES, AUTO_WAVE_DELAY, waveBonus, endlessStage } from '../../src/config.js';
import { createGame, startWave, update, chooseBonus, bonusOfferFor, applyBonuses, towerStats, spawnEnemy, useAbility, abilityCooldownLeft, maxLives, setAutoWave, buildTower, canBuild } from '../../src/game.js';
import { snapshotRun, restoreRun } from '../../src/endless-save.js';

const POOL = ENDLESS.bonusPool;
const EVERY = ENDLESS.bonus.every;
const roundtrip = (x) => JSON.parse(JSON.stringify(x));

// Welle sofort beenden (Spawn-Liste und Gegner leeren, ein Schritt)
function clearWave(s) {
  s.spawnQueue = [];
  s.enemies = [];
  update(s, 1 / 60);
}
// Spiel im Endlos-Modus bis zum Ende von Welle `wave` (Angebote dazwischen mit dem ersten Bonus schließen)
function playTo(wave, seed = 7) {
  const s = createGame({ mode: 'endless', seed });
  while (s.wave < wave) {
    if (s.bonusOffer) chooseBonus(s, s.bonusOffer[0]);
    assert.equal(startWave(s).ok, true);
    clearWave(s);
  }
  return s;
}
// Spiel mit offenem Angebot, das id enthält
function offered(id) {
  const s = createGame({ mode: 'endless', seed: 3 });
  s.wave = EVERY;
  s.bonusOffer = [id];
  return s;
}

test('B-236: Pool hat Name, Kurztext, Wirkung und maxStacks; je Turmtyp ein Schadens-Bonus', () => {
  for (const [id, b] of Object.entries(POOL)) {
    assert.ok(b.name && b.text && b.kind && Number.isInteger(b.maxStacks) && b.maxStacks >= 1, id);
  }
  assert.ok(Object.values(POOL).filter((b) => b.kind === 'towerDamage').length >= 4);
  assert.ok(Object.keys(POOL).length >= ENDLESS.bonus.choices);
});

test('B-236: Angebot erst nach Welle 5, drei verschiedene, gleicher Seed -> gleiches Angebot', () => {
  const s = playTo(EVERY - 1);
  assert.equal(s.bonusOffer, null, 'nach Welle 4 kein Angebot');
  assert.notEqual(s.autoWaveIn, null);
  startWave(s);
  clearWave(s);
  assert.equal(s.bonusOffer.length, ENDLESS.bonus.choices);
  assert.equal(new Set(s.bonusOffer).size, s.bonusOffer.length, 'verschieden');
  assert.ok(s.bonusOffer.every((id) => Object.hasOwn(POOL, id)));
  assert.deepEqual(playTo(EVERY).bonusOffer, s.bonusOffer, 'gleicher Seed');
  assert.deepEqual(bonusOfferFor(7, EVERY, {}), s.bonusOffer);
  // verschiedene Seeds ergeben nicht immer dasselbe Angebot
  const offers = new Set([1, 2, 3, 4, 5, 6, 8, 9].map((seed) => bonusOfferFor(seed, EVERY, {}).join()));
  assert.ok(offers.size > 1);
  // Normalmodus und Albtraum: nie ein Angebot
  for (const mode of ['normal', 'nightmare']) {
    const n = createGame({ mode });
    n.wave = EVERY - 1;
    startWave(n);
    clearWave(n);
    assert.equal(n.bonusOffer, undefined, mode);
    assert.equal(n.autoWaveIn, AUTO_WAVE_DELAY, mode);
  }
});

test('B-236: offenes Angebot: kein Auto-Countdown, startWave verweigert, Wahl startet den Countdown', () => {
  const s = playTo(EVERY);
  assert.equal(s.autoWaveIn, null);
  for (let i = 0; i < 600; i++) update(s, 1 / 60);
  assert.equal(s.wave, EVERY, 'Auto-Start wartet');
  assert.deepEqual(startWave(s), { ok: false, reason: 'Erst einen Bonus wählen' });
  setAutoWave(s, false);
  setAutoWave(s, true);
  assert.equal(s.autoWaveIn, null, 'setAutoWave startet keinen Countdown');
  assert.equal(chooseBonus(s, s.bonusOffer[1]).ok, true);
  assert.equal(s.bonusOffer, null);
  assert.equal(s.autoWaveIn, AUTO_WAVE_DELAY);
  assert.equal(startWave(s).ok, true);
  // ohne Auto-Start: kein Countdown nach der Wahl
  const m = playTo(EVERY);
  setAutoWave(m, false);
  chooseBonus(m, m.bonusOffer[0]);
  assert.equal(m.autoWaveIn, null);
});

test('B-236: chooseBonus nur aus dem Angebot, wirkt genau einmal', () => {
  const s = playTo(EVERY);
  const foreign = Object.keys(POOL).find((id) => !s.bonusOffer.includes(id));
  assert.equal(chooseBonus(s, foreign).ok, false);
  assert.equal(chooseBonus(s, 'gibtsnicht').ok, false);
  assert.deepEqual(s.bonuses, {});
  const id = s.bonusOffer[0];
  assert.equal(chooseBonus(s, id).ok, true);
  assert.deepEqual(s.bonuses, { [id]: 1 });
  assert.equal(chooseBonus(s, id).ok, false, 'Angebot geschlossen');
  assert.deepEqual(s.bonuses, { [id]: 1 });
});

test('B-236: Wirkung Schaden, Reichweite, Frost, Kopfgeld, Fähigkeiten, Leben', () => {
  const tower = (s, type) => ({ type, level: 1 });
  // Schaden eines Turmtyps, andere Typen unverändert
  let s = offered('damage-cannon');
  const dmg = towerStats(tower(s, 'cannon'), s.modifiers).damage;
  const arrow = towerStats(tower(s, 'arrow'), s.modifiers).damage;
  chooseBonus(s, 'damage-cannon');
  assert.ok(Math.abs(towerStats(tower(s, 'cannon'), s.modifiers).damage - dmg * POOL['damage-cannon'].factor) < 1e-9);
  assert.equal(towerStats(tower(s, 'arrow'), s.modifiers).damage, arrow);
  // Reichweite aller Türme
  s = offered('range');
  const range = towerStats(tower(s, 'sniper'), s.modifiers).range;
  chooseBonus(s, 'range');
  assert.ok(Math.abs(towerStats(tower(s, 'sniper'), s.modifiers).range - range * POOL.range.factor) < 1e-9);
  // Frost
  s = offered('frost');
  const slow = towerStats(tower(s, 'frost'), s.modifiers).slow;
  chooseBonus(s, 'frost');
  assert.ok(Math.abs(towerStats(tower(s, 'frost'), s.modifiers).slow - slow * POOL.frost.factor) < 1e-9);
  // Kopfgeld
  s = offered('bounty');
  const reward = spawnEnemy(s, 'boss', 10).reward;
  chooseBonus(s, 'bounty');
  assert.equal(spawnEnemy(s, 'boss', 10).reward, Math.round(reward * POOL.bounty.factor));
  assert.ok(spawnEnemy(s, 'boss', 10).reward > reward);
  // Fähigkeiten laden schneller
  s = offered('cooldown');
  chooseBonus(s, 'cooldown');
  assert.equal(useAbility(s, 'freeze').ok, true);
  assert.ok(Math.abs(abilityCooldownLeft(s, 'freeze') - ABILITIES.freeze.cooldown * POOL.cooldown.factor) < 1e-9);
  // Leben: +amount Leben und Höchstleben, genau einmal
  s = offered('lives');
  s.lives = START_LIVES;
  chooseBonus(s, 'lives');
  assert.equal(s.lives, START_LIVES + POOL.lives.amount);
  assert.equal(maxLives(s), START_LIVES + POOL.lives.amount);
  applyBonuses(s); // neu berechnen ändert nichts
  assert.equal(s.lives, START_LIVES + POOL.lives.amount);
  assert.equal(maxLives(s), START_LIVES + POOL.lives.amount);
  // Eiswelt: Karten-Modifikatoren bleiben und werden multipliziert
  const ice = createGame({ mode: 'endless', mapId: 'ice' });
  const iceDmg = ice.modifiers.towerDamage.frost;
  ice.bonusOffer = ['damage-frost'];
  chooseBonus(ice, 'damage-frost');
  assert.ok(Math.abs(ice.modifiers.towerDamage.frost - iceDmg * POOL['damage-frost'].factor) < 1e-9);
  assert.equal(ice.modifiers.enemySpeed, createGame({ mode: 'endless', mapId: 'ice' }).modifiers.enemySpeed);
  assert.ok(ENEMY_TYPES.boss.reward > 0);
});

test('B-236: Stapelgrenze: volle Boni kommen nicht mehr ins Angebot', () => {
  const full = Object.fromEntries(Object.entries(POOL).map(([id, b]) => [id, b.maxStacks]));
  const { range, frost, bounty } = full;
  delete full.range; delete full.frost; delete full.bounty;
  for (let w = EVERY; w <= 20 * EVERY; w += EVERY) {
    const offer = bonusOfferFor(11, w, full);
    assert.deepEqual([...offer].sort(), ['bounty', 'frost', 'range'], `Welle ${w}`);
  }
  assert.ok(range && frost && bounty);
  // nur noch einer frei: Angebot mit einem Bonus; keiner frei: null
  full.range = POOL.range.maxStacks - 1;
  full.frost = POOL.frost.maxStacks;
  full.bounty = POOL.bounty.maxStacks;
  assert.deepEqual(bonusOfferFor(11, EVERY, full), ['range']);
  full.range = POOL.range.maxStacks;
  assert.equal(bonusOfferFor(11, EVERY, full), null);
  // Stapel wirken multiplikativ bis zur Grenze
  const s = createGame({ mode: 'endless' });
  for (let i = 0; i < POOL.range.maxStacks; i++) { s.bonusOffer = ['range']; chooseBonus(s, 'range'); }
  assert.ok(Math.abs(s.modifiers.towerRange - POOL.range.factor ** POOL.range.maxStacks) < 1e-9);
});

test('B-236: per Frühstart übersprungene 5er-Welle bringt das Angebot beim nächsten Wellenende', () => {
  const s = playTo(EVERY - 1);
  startWave(s); // Welle 5
  s.spawnQueue = [];
  assert.equal(startWave(s).ok, true, 'Frühstart Welle 6');
  clearWave(s);
  assert.equal(s.wave, EVERY + 1);
  assert.ok(s.bonusOffer);
  chooseBonus(s, s.bonusOffer[0]);
  startWave(s);
  clearWave(s);
  assert.equal(s.bonusOffer, null, 'nur ein Angebot je 5 Wellen');
});

test('B-236: Speichern/Laden erhält Boni und offenes Angebot; alter Schnappschuss ohne Boni lädt', () => {
  const s = playTo(2 * EVERY);
  assert.ok(s.bonusOffer);
  s.lives = maxLives(s);
  const snap = roundtrip(snapshotRun(s));
  assert.deepEqual(snap.bonuses, s.bonuses);
  assert.deepEqual(snap.bonusOffer, s.bonusOffer);
  const b = restoreRun(snap);
  assert.deepEqual(b.bonuses, s.bonuses);
  assert.deepEqual(b.bonusOffer, s.bonusOffer);
  assert.deepEqual(b.modifiers, s.modifiers);
  assert.equal(b.autoWaveIn, null);
  assert.equal(startWave(b).ok, false);
  assert.equal(b.lives, s.lives);
  // Leben-Bonus: geladene Leben über START_LIVES bleiben erhalten
  const l = createGame({ mode: 'endless', seed: 2 });
  l.wave = EVERY;
  l.bonusOffer = ['lives'];
  chooseBonus(l, 'lives');
  const lb = restoreRun(roundtrip(snapshotRun(l)));
  assert.equal(lb.lives, START_LIVES + POOL.lives.amount);
  assert.equal(maxLives(lb), START_LIVES + POOL.lives.amount);
  // alter Schnappschuss ohne die neuen Felder
  const old = roundtrip(snapshotRun(playTo(3)));
  delete old.bonuses;
  delete old.bonusOffer;
  const o = restoreRun(old);
  assert.ok(o);
  assert.deepEqual(o.bonuses, {});
  assert.equal(o.bonusOffer, null);
  // ungültige Boni oder Angebote: abgelehnt
  const bad = [
    { bonuses: { gibtsnicht: 1 } },
    { bonuses: { range: 0 } },
    { bonuses: { range: POOL.range.maxStacks + 1 } },
    { bonuses: { range: 1.5 } },
    { bonuses: [] },
    { bonusOffer: ['gibtsnicht'] },
    { bonusOffer: ['range', 'range'] },
    { bonusOffer: [] },
    { bonusOffer: ['range', 'frost', 'bounty', 'lives'] },
    { bonusOffer: 'range' },
    { bonuses: { range: POOL.range.maxStacks }, bonusOffer: ['range'] },
  ];
  for (const extra of bad) assert.equal(restoreRun({ ...snap, ...extra }), null, JSON.stringify(extra));
});

test('B-236: Laden mit Boni: Türme nutzen die Wirkung (Reichweite) sofort', () => {
  const s = createGame({ mode: 'endless', seed: 4 });
  s.wave = EVERY;
  s.bonusOffer = ['range'];
  chooseBonus(s, 'range');
  let spot = null;
  for (let c = 0; c < 20 && !spot; c++) for (let r = 0; r < 14 && !spot; r++) if (canBuild(s, c, r).ok) spot = [c, r];
  buildTower(s, 'arrow', ...spot);
  const b = restoreRun(roundtrip(snapshotRun(s)));
  assert.equal(towerStats(b.towers[0], b.modifiers).range, towerStats(s.towers[0], s.modifiers).range);
});

test('B-236: bonusCardsView: Name, Kurztext, Stapelstand, Taste; unbekannte ids fallen weg', async () => {
  const { bonusCardsView } = await import('../../src/hud.js');
  const v = bonusCardsView(['range', 'gibtsnicht', 'lives'], { range: 1 });
  assert.deepEqual(v.map((c) => [c.id, c.key, c.stack]), [['range', '1', `Stufe 2 / ${POOL.range.maxStacks}`], ['lives', '2', `Stufe 1 / ${POOL.lives.maxStacks}`]]);
  assert.equal(v[0].name, POOL.range.name);
  assert.equal(v[0].text, POOL.range.text);
  assert.match(v[1].aria, /Taste 2/);
  assert.deepEqual(bonusCardsView(null), []);
});

// B-250: vor "%" steht ein geschütztes Leerzeichen, damit "%" auf dem Handy nicht allein umbricht
test('B-250: Bonus-Texte ohne normales Leerzeichen vor %', () => {
  for (const [id, b] of Object.entries(POOL)) {
    assert.ok(!/ %/.test(b.text), `${id}: ${b.text}`);
    if (b.text.includes('%')) assert.match(b.text, / %/, id);
  }
});

// ---------- B-238: Endlos-Modus, Zinsen auf gespartes Gold am Ende jeder Welle. ----------
const { rate, cap } = ENDLESS.interest;

// Gold nach dem Ende von Welle 1, wenn vor dem Ende `gold` vorhanden war
function goldAfterWave1(mode, gold) {
  const s = createGame({ mode, seed: 5 });
  startWave(s);
  s.gold = gold;
  s.effects = [];
  clearWave(s);
  return s;
}

test('B-238: Konfiguration rate 0.05, cap 50', () => {
  assert.equal(rate, 0.05);
  assert.equal(cap, 50);
});

test('B-238: Zinsen = floor(Gold vor dem Wellenbonus * rate), dazu Wellenbonus', () => {
  const s = goldAfterWave1('endless', 250);
  const interest = Math.floor(250 * rate);
  assert.equal(s.lastInterest, interest);
  assert.equal(s.gold, 250 + interest + waveBonus(endlessStage(1)));
  assert.ok(s.effects.some((fx) => fx.kind === 'coin' && fx.text === `+${interest} Zinsen`));
});

test('B-238: Zinsen höchstens cap', () => {
  const s = goldAfterWave1('endless', 100000);
  assert.equal(s.lastInterest, cap);
  assert.equal(s.gold, 100000 + cap + waveBonus(endlessStage(1)));
});

test('B-238: kein Gold, keine Zinsen und kein Zins-Effekt', () => {
  const s = goldAfterWave1('endless', 10);
  assert.equal(s.lastInterest, 0);
  assert.ok(!s.effects.some((fx) => fx.text?.includes('Zinsen')));
});

test('B-238: Normal und Albtraum ohne Zinsen', () => {
  for (const mode of ['normal', 'nightmare']) {
    const s = goldAfterWave1(mode, 1000);
    assert.equal(s.lastInterest, undefined, mode);
    assert.ok(!s.effects.some((fx) => fx.text?.includes('Zinsen')), mode);
    assert.equal(s.gold - 1000, waveBonus(1), `${mode}: nur der Wellenbonus`);
  }
});

test('B-238: genau einmal je Wellenende, weitere Schritte zahlen nichts', () => {
  const s = goldAfterWave1('endless', 400);
  const after = s.gold;
  update(s, 1 / 60);
  update(s, 1 / 60);
  assert.equal(s.gold, after);
  assert.equal(s.effects.filter((fx) => fx.text?.includes('Zinsen')).length, 1);
});

test('B-238: kein Zins beim Frühstart, nur am echten Wellenende', () => {
  const s = createGame({ mode: 'endless', seed: 5 });
  startWave(s);
  s.spawnQueue = [];
  s.gold = 1000;
  const res = startWave(s); // Frühstart: Welle 1 läuft noch (Gegner unterwegs)
  assert.equal(res.ok, true);
  assert.equal(s.gold, 1000 + waveBonus(endlessStage(1)) + res.bonus);
  assert.equal(s.lastInterest, 0);
  assert.ok(!s.effects.some((fx) => fx.text?.includes('Zinsen')));
  const before = s.gold;
  clearWave(s);
  assert.equal(s.lastInterest, Math.min(cap, Math.floor(before * rate)));
  assert.equal(s.gold, before + s.lastInterest + waveBonus(endlessStage(2)));
});
