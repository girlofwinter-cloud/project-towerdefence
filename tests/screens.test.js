// Tests für Startbildschirm und Spielende-Plakette (C5): reine Funktionen aus screens.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, MAX_WAVES, maxWavesFor, BADGE_TIERS, GOLD_CONDITIONS, MAP_BOOKS } from '../src/config.js';
import { emptyProgress, bookIndexOf, MAP_ORDER, NIGHTMARE_MAP_ORDER, nightmareRoute } from '../src/progress.js';
import { mapCards, endView, starsHtml, STAR_COUNT, mapSelectOptions, mapSelectValue, parseMapSelectValue, cosmeticsView, cosmeticsHtml, toggleCosmetic, COS_LOCKED_NIGHT, COS_LOCKED_GOLD, cosPreviewView, skinRowView, COS_SKIN_NAME, COS_SKIN_HINT, nightmareWinView, nightmareLoseView, NM_TIPS, loseRingSvg, confirmLeaveText, MAP_INFO, chapterNeed } from '../src/screens.js';
import { activeCosmetics } from '../src/cosmetics.js';
import { NM_STYLE_NAME } from '../src/nm-wood.js';

const [M0, M1, M2] = MAP_ORDER;
// B-306: Bauvorlage-Layout (Regal-Maße, Lücken) gilt für die drei Kapitel-Bücher; das Event-Buch kommt als viertes Buch dazu (eigener Test)
const CHAIN = MAP_BOOKS.filter((b) => !b.event);

test('mapCards: frisch nur Kapitel 1 offen, gesperrte nennen das Kapitel davor', () => {
  const cards = mapCards(emptyProgress());
  assert.deepEqual(cards.map((c) => c.id), MAP_ORDER);
  assert.deepEqual(cards.map((c) => c.open), MAP_ORDER.map((id) => bookIndexOf(id) === 0 || id === 'xmas')); // B-306: Event-Buch immer offen
  assert.equal(cards[0].line, 'Noch nicht gespielt');
  assert.equal(cards[0].label, `${MAPS[M0].name}, 0 von ${STAR_COUNT} Sternen, noch nicht gespielt`);
  assert.equal(cards[2].line, 'Hol in Kapitel 1 auf jeder Karte einen Stern');
  assert.equal(chapterNeed(1), cards[2].line);
  assert.match(cards[2].label, /gesperrt: Hol in Kapitel 1/);
});

test('mapCards: Sterne und beste Welle aus dem Fortschritt, Sieg schaltet die nächste Karte frei', () => {
  const p = { maps: { [M0]: { bestWave: maxWavesFor(M0), stars: 2 }, [M1]: { bestWave: 14, stars: 0 } } };
  const [a, b, c] = mapCards(p);
  assert.deepEqual([a.stars, a.bestWave, a.open], [2, maxWavesFor(M0), true]);
  assert.equal(a.line, `Beste Welle ${maxWavesFor(M0)} / ${maxWavesFor(M0)}`);
  assert.equal(a.label, `${MAPS[M0].name}, 2 von ${STAR_COUNT} Sternen, beste Welle ${maxWavesFor(M0)}`);
  assert.deepEqual([b.open, b.line], [true, `Beste Welle 14 / ${MAX_WAVES}`]);
  assert.deepEqual([c.id, c.open], [M2, false], 'Kapitel 2 bleibt zu, solange Kapitel 1 nicht überall einen Stern hat');
});

test('mapCards: Testseite (allOpen) öffnet alle Karten', () => {
  assert.ok(mapCards(emptyProgress(), { allOpen: true }).every((c) => c.open));
});

test('endView: Sieg rotes Band mit Sternen (begrenzt), Niederlage graues Band ohne Sterne', () => {
  assert.deepEqual(endView('won', 2), { title: 'Gewonnen!', ribbon: '#c4452f', stars: 2, showStars: true });
  assert.equal(endView('won', 9).stars, STAR_COUNT);
  assert.deepEqual(endView('lost', 3), { title: 'Verloren', ribbon: '#6b5a48', stars: 0, showStars: false });
});

test('starsHtml: immer STAR_COUNT Sterne, davon n voll', () => {
  const html = starsHtml(2, 24);
  assert.equal(html.match(/<svg/g).length, STAR_COUNT);
  assert.equal(html.match(/#f2c14e/g).length, 2);
  assert.equal(html.match(/#5a3a22/g).length, STAR_COUNT - 2);
});

// B-180: Boss-Leiste (src/boss-bar.js) mit einem kleinen Schein-DOM: zeigt, füllt, Phase II, blendet nach dem Tod aus
test('B-180 Boss-Leiste: erscheint mit dem Boss, Phase-Text und Schild, steht nach dem Tod noch fadeAfter s', async () => {
  const { createBossBars } = await import('../src/boss-bar.js');
  const { BOSS_BAR } = await import('../src/config.js');
  const el = () => {
    const cls = new Set();
    const vars = {};
    const attrs = {};
    return { hidden: true, textContent: '', classList: { toggle: (c, on) => (on ? cls.add(c) : cls.delete(c)), has: (c) => cls.has(c) }, style: { setProperty: (k, v) => { vars[k] = v; } }, vars, attrs, setAttribute: (k, v) => { attrs[k] = v; } };
  };
  const mkBar = () => { const b = el(); b.parts = { '.bb-name': el(), '.bb-phase': el(), '.bb-track': el() }; b.querySelector = (q) => b.parts[q]; return b; };
  const bars = [mkBar(), mkBar()];
  const box = { ...el(), querySelectorAll: () => bars };
  const rect = (left, right) => ({ getBoundingClientRect: () => ({ left, right }) });
  const doc = { getElementById: (id) => (id === 'boss-bars' ? box : id === 'hud-bar' ? rect(0, 548) : null), querySelector: () => rect(853, 900) };
  const update = createBossBars(doc);
  const ui = {};
  const necro = { type: 'necro', hp: 600, maxHp: 1000 };
  const state = { time: 0, enemies: [necro] };
  update(state, ui, 0);
  assert.equal(box.hidden, false);
  assert.equal(ui.bossBarShown, true);
  assert.equal(bars[0].hidden, false);
  assert.equal(bars[1].hidden, true, 'nur eine Leiste bei einem Boss');
  assert.equal(bars[0].parts['.bb-name'].textContent, 'Nekromantin');
  assert.equal(bars[0].parts['.bb-phase'].textContent, 'Phase I');
  assert.equal(bars[0].vars['--f'], '0.600');
  assert.equal(bars[0].parts['.bb-track'].attrs['aria-valuenow'], '60');
  assert.equal(box.vars['--bb-w'], '272px');
  Object.assign(necro, { hp: 400, phase: 2, shieldUntil: 2 });
  update(state, ui, 0.1);
  assert.equal(bars[0].parts['.bb-phase'].textContent, 'Phase II');
  assert.ok(bars[0].classList.has('p2') && bars[0].classList.has('shielded'));
  state.enemies = [];
  update(state, ui, 1);
  assert.equal(box.hidden, false, 'leere Leiste steht noch');
  assert.equal(bars[0].vars['--f'], '0.000');
  update(state, ui, 1 + BOSS_BAR.fadeAfter + 0.01);
  assert.equal(box.hidden, true, 'danach ausgeblendet');
  assert.equal(ui.bossBarShown, false);
  // ohne Element im DOM: nichts tun, nicht crashen
  createBossBars({ getElementById: () => null })(state, ui, 0);
});

test('B-311e: mapCards übernimmt die Akt-II-Freischaltung, Testseite kann alle öffnen', () => {
  const p = { maps: { [M0]: { bestWave: MAX_WAVES, stars: STAR_COUNT }, [M1]: { bestWave: MAX_WAVES, stars: STAR_COUNT - 1 } } };
  assert.equal(mapCards(p)[0].nightmare, false);
  const cards = mapCards(withActTwo(p));
  const main = nightmareRoute().map((s) => s.map);
  for (const id of main) assert.equal(cards.find((c) => c.id === id).nightmare, id === main[0], id);
  assert.ok(mapCards(emptyProgress(), { allOpen: true }).every((c) => c.nightmare === NIGHTMARE_MAP_ORDER.includes(c.id)));
});

test('mapSelectOptions: normal nur Karten, Testmodus zusätzlich je Karte eine Albtraum-Variante', () => {
  const ids = Object.keys(MAPS);
  assert.deepEqual(mapSelectOptions().map((o) => o.value), ids);
  assert.ok(mapSelectOptions().every((o) => o.mode === 'normal'));
  const t = mapSelectOptions({ testMode: true });
  const nm = NIGHTMARE_MAP_ORDER; // B-266: Albtraum-Variante je Karte mit Albtraum
  assert.equal(t.length, ids.length + nm.length);
  assert.deepEqual(t.slice(ids.length).map((o) => o.value), nm.map((id) => `${id}:nightmare`));
  assert.ok(t.slice(ids.length).every((o, i) => o.mode === 'nightmare' && o.mapId === nm[i]));
});

test('mapSelectValue/parseMapSelectValue: Karte und Modus hin und zurück', () => {
  assert.deepEqual(parseMapSelectValue('meadow:nightmare'), { mapId: 'meadow', mode: 'nightmare' });
  assert.deepEqual(parseMapSelectValue('meadow'), { mapId: 'meadow', mode: 'normal' });
  assert.equal(mapSelectValue('meadow'), 'meadow');
  assert.equal(mapSelectValue('meadow', 'nightmare'), 'meadow:nightmare');
  for (const o of mapSelectOptions({ testMode: true })) assert.deepEqual(parseMapSelectValue(o.value), { mapId: o.mapId, mode: o.mode });
});


test('B-184: Siegbildschirm zeigt das höchste neue Abzeichen, Einflug nur bei neuem, Belohnung nur bei neuem Gold', async () => {
  const { nightmareWinView } = await import('../src/screens.js');
  const { recordResult } = await import('../src/progress.js');
  const p = emptyProgress();
  // erstes Spiel: Silber (volle Leben, Gold-Bedingung verfehlt) -> Bronze und Silber neu, gezeigt wird Silber
  let res = recordResult(p, { mapId: M0, status: 'won', wave: MAX_WAVES, lives: 5, mode: 'nightmare', goldOk: false, maxLives: 5 });
  let v = nightmareWinView(p, M0, res);
  assert.deepEqual([v.tier, v.fly, v.reward], [2, true, null]);
  assert.equal(v.title, `${MAPS[M0].name} – Silber-Abzeichen`);
  assert.deepEqual(v.slots.map((x) => x.reached), [true, true, false]);
  // schwächeres Ergebnis: kein neues Abzeichen, vorhandene höchste Stufe ohne Einflug
  res = recordResult(p, { mapId: M0, status: 'won', wave: MAX_WAVES, lives: 2, mode: 'nightmare', goldOk: false, maxLives: 5 });
  v = nightmareWinView(p, M0, res);
  assert.deepEqual([v.tier, v.fly, v.reward], [2, false, null]);
  // Gold neu: Belohnung Nacht-Look dieser Karte
  res = recordResult(p, { mapId: M0, status: 'won', wave: MAX_WAVES, lives: 5, mode: 'nightmare', goldOk: true, maxLives: 5 });
  v = nightmareWinView(p, M0, res);
  assert.deepEqual([v.tier, v.fly], [3, true]);
  assert.equal(v.reward, `Neue Belohnung freigeschaltet: Albtraum-Look ${MAPS[M0].name}`);
  assert.equal(v.condition, 'Gold: ohne Fähigkeiten');
  // letztes fehlendes Gold: goldene Türme
  for (const id of NIGHTMARE_MAP_ORDER.slice(1, -1)) p.nightmare[id] = { bestWave: 20, badge: 3 }; // B-266: Karten mit Albtraum
  const last = NM_LAST;
  res = recordResult(p, { mapId: last, status: 'won', wave: MAX_WAVES, lives: 5, mode: 'nightmare', goldOk: true, maxLives: 5 });
  assert.equal(nightmareWinView(p, last, res).reward, 'Neue Belohnung freigeschaltet: Goldene Türme');
  // kein Albtraum-Abzeichen (z. B. verloren): kein Albtraum-Siegbildschirm
  assert.equal(nightmareWinView(emptyProgress(), M1, { newBadge: 0 }), null);
});

// ---------- B-185: Menü „Aussehen“ ----------
const goldOn = (ids) => ({ maps: {}, nightmare: Object.fromEntries(ids.map((id) => [id, { bestWave: MAX_WAVES, badge: BADGE_TIERS.length }])) });

test('B-185 cosmeticsView: je Karte ein Nacht-Look, frisch frei = an, gesperrt mit Grund und Fortschritt', () => {
  const v = cosmeticsView(goldOn([M1]));
  assert.deepEqual(v.night.map((r) => r.mapId), NIGHTMARE_MAP_ORDER); // B-266: je Karte mit Albtraum
  const r1 = v.night.find((r) => r.mapId === M1);
  assert.deepEqual([r1.unlocked, r1.on, r1.reason], [true, true, '']);
  assert.equal(r1.label, `Albtraum-Look ${MAPS[M1].name}, an`);
  const r0 = v.night.find((r) => r.mapId === M0);
  assert.deepEqual([r0.unlocked, r0.on, r0.reason], [false, false, COS_LOCKED_NIGHT]);
  assert.match(r0.label, /, gesperrt$/);
  assert.deepEqual([v.gold.unlocked, v.gold.on, v.gold.reason, v.gold.progressText], [false, false, COS_LOCKED_GOLD, 'Gold auf 1 / 10 Karten']);
});

test('B-185 cosmeticsHtml: gesperrter Schalter disabled mit „gesperrt“ im Label, Fortschritt nur bis 7 / 7', () => {
  const html = cosmeticsHtml(cosmeticsView(goldOn([M1])));
  assert.equal((html.match(/role="switch"/g) || []).length, NIGHTMARE_MAP_ORDER.length + 1); // B-266
  assert.match(html, new RegExp(`data-key="night:${M0}" aria-checked="false" aria-label="Albtraum-Look ${MAPS[M0].name}, gesperrt" disabled`));
  assert.match(html, new RegExp(`data-key="night:${M1}" aria-checked="true" aria-label="Albtraum-Look ${MAPS[M1].name}, an">`));
  assert.match(html, /Gold auf 1 \/ 10 Karten/);
  assert.match(html, /aria-valuenow="1"/);
  const all = cosmeticsHtml(cosmeticsView(goldOn(MAP_ORDER)));
  assert.doesNotMatch(all, /disabled|cos-prog|gesperrt/);
});

test('B-185 toggleCosmetic: schaltet um, gesperrt/unbekannt bleibt unverändert', () => {
  const p = goldOn([M1]);
  assert.equal(toggleCosmetic(p, `night:${M0}`), false);
  assert.equal(toggleCosmetic(p, 'gold'), false);
  assert.equal(toggleCosmetic(p, 'quatsch'), false);
  assert.equal(p.cosmetics, undefined);
  assert.equal(toggleCosmetic(p, `night:${M1}`), true);
  assert.deepEqual(p.cosmetics, { night: { [M1]: false } }, 'nur das bewusste Aus wird gespeichert');
  assert.equal(activeCosmetics(p, M1).night, false);
  assert.equal(toggleCosmetic(p, `night:${M1}`), true);
  assert.equal(activeCosmetics(p, M1).night, true);
  const g = goldOn(MAP_ORDER);
  assert.equal(toggleCosmetic(g, 'gold'), true);
  assert.equal(activeCosmetics(g, M2).goldTowers, false);
});

// ---------- B-191: Kartenauswahl und Menü „Aussehen“ im Albtraum ----------
const NM_LAST = NIGHTMARE_MAP_ORDER.at(-1);
const LOCKED_MAIN = nightmareRoute().at(-1).map; // letzter Hauptort von Akt II

function withActTwo(progress = emptyProgress()) {
  const wins = Object.fromEntries(WORLD_ROUTE.filter(({ type }) => type === 'route')
    .map(({ map }) => [map, { bestWave: maxWavesFor(map), stars: 1 }]));
  return { ...progress, actTwoSeen: true, maps: { ...wins, ...progress.maps } };
}

const campaignWithStars = () => withActTwo({
  maps: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, stars: id === LOCKED_MAIN ? 2 : 3 }])),
  nightmare: { [M0]: { bestWave: MAX_WAVES, badge: 1 } },
});

test('B-191 cosmeticsHtml: Unterzeile „Frei“ ohne Stilname bzw. eigener Stufe (gesperrt), Zustandswort; Vorschau-Daten je Zeile', () => {
  const p = goldOn([M1]);
  p.nightmare[M0] = { bestWave: MAX_WAVES, badge: 2 };
  const view = cosmeticsView(p);
  const html = cosmeticsHtml(view);
  assert.match(html, />Frei</);
  assert.doesNotMatch(html, new RegExp(NM_STYLE_NAME[M1]), 'kein Stilname');
  assert.match(html, new RegExp(`${COS_LOCKED_NIGHT} \\(du: Silber\\)`));
  assert.match(html, new RegExp(`${COS_LOCKED_NIGHT} \\(du: kein Abzeichen\\)`));
  assert.match(html, /class="cos-state">An</);
  assert.equal((html.match(/class="cos-state">Gesperrt</g) || []).length, NIGHTMARE_MAP_ORDER.length, 'vier Karten und goldene Türme gesperrt'); // B-266
  const r1 = view.night.find((r) => r.mapId === M1);
  assert.deepEqual([r1.state, r1.tier], ['An', 3]);
  // Vorschau: Karte bzw. goldene Türme, Freischalt-Kasten mit den Bedingungen und der eigenen Stufe
  const v0 = cosPreviewView(view, `night:${M0}`);
  assert.deepEqual([v0.kind, v0.title, v0.state, v0.unlocked], ['night', `Vorschau: ${MAPS[M0].name}`, 'Gesperrt', false]);
  assert.match(v0.unlockText, /Du hast: Silber\.$/);
  assert.equal(v0.nightLabel, 'Albtraum-Look');
  assert.doesNotMatch(v0.text, new RegExp(NM_STYLE_NAME[M0]), 'Vorschau-Text ohne Stilname');
  const vg = cosPreviewView(view, 'gold');
  assert.deepEqual([vg.kind, vg.state], ['gold', 'Gesperrt']);
  assert.match(vg.unlockText, /Gold auf 1 \/ 10 Karten/);
  assert.equal(cosPreviewView(view, 'quatsch').key, `night:${M0}`, 'unbekannt: erste Zeile');
});

// ---------- B-192: Sieg und Niederlage im Albtraum ----------
test('B-192 nightmareWinView: Bedingungsliste passend zur Stufe, nächstes Ziel bis Gold, Holz der Karte', async () => {
  const { recordResult } = await import('../src/progress.js');
  const p = emptyProgress();
  let res = recordResult(p, { mapId: M0, status: 'won', wave: MAX_WAVES, lives: 3, mode: 'nightmare', goldOk: true, maxLives: 5, noLoss: false });
  let v = nightmareWinView(p, M0, res);
  assert.equal(v.tier, 1);
  assert.deepEqual(v.conds.map((c) => [c.tier, c.ok]), [['Bronze', true], ['Silber', false], ['Gold', false]]);
  assert.equal(v.conds[2].text, GOLD_CONDITIONS[M0].label);
  assert.deepEqual(v.next, { name: 'Silber', text: `Welle ${MAX_WAVES} schaffen, ohne ein Leben zu verlieren.` });
  assert.equal(v.wood, 'moss');
  res = recordResult(p, { mapId: M0, status: 'won', wave: MAX_WAVES, lives: 5, mode: 'nightmare', goldOk: false, maxLives: 5 });
  v = nightmareWinView(p, M0, res);
  assert.deepEqual(v.conds.map((c) => c.ok), [true, true, false]);
  assert.deepEqual(v.next, { name: 'Gold', text: `Silber plus: ${GOLD_CONDITIONS[M0].label}.` });
  res = recordResult(p, { mapId: M0, status: 'won', wave: MAX_WAVES, lives: 5, mode: 'nightmare', goldOk: true, maxLives: 5 });
  v = nightmareWinView(p, M0, res);
  assert.deepEqual([v.conds.every((c) => c.ok), v.next], [true, null]);
});

test('B-192 nightmareLoseView: Titel mit Welle, Werte, Tipp aus NM_TIPS, Slots; Ring mit pulsierenden Augen', () => {
  const p = emptyProgress();
  p.nightmare = { [M1]: { bestWave: 15, badge: 1 } };
  const v = nightmareLoseView(p, M1, { wave: 12, lives: 0, maxLives: 5 });
  assert.equal(v.title, `${MAPS[M1].name} – Welle 12 von ${MAX_WAVES}`);
  assert.deepEqual(v.values, [['Welle', `12 / ${MAX_WAVES}`], ['Leben', '0 / 5'], ['Bester Lauf', 'Welle 15']]);
  assert.ok(NM_TIPS.includes(v.tip));
  assert.notEqual(nightmareLoseView(p, M1, { wave: 13, lives: 0, maxLives: 5 }).tip, v.tip, 'anderer Tipp bei anderer Welle');
  assert.deepEqual(v.slots.map((x) => x.reached), [true, false, false]);
  assert.equal(nightmareLoseView(p, M2, { wave: 3 }).values[2][1], 'Welle 3', 'ohne Bestwert: diese Welle');
  assert.equal(nightmareLoseView(p, 'quatsch', { wave: 3 }), null);
  const ring = loseRingSvg(160);
  assert.match(ring, /width="160"/);
  assert.match(ring, /class="nm-pulse"/);
});

// ---------- B-235: Endlos-Ansicht der Kartenauswahl ----------

test('confirmLeaveText: Endlos-Lauf bleibt bis zum letzten Wellenende gespeichert', () => {
  assert.match(confirmLeaveText('endless'), /bis zum Ende der letzten Welle gespeichert/);
  assert.doesNotMatch(confirmLeaveText('endless'), /verloren/);
  assert.equal(confirmLeaveText('normal'), 'Das laufende Spiel geht dabei verloren. Neue Karte starten?');
  assert.equal(confirmLeaveText('nightmare'), confirmLeaveText('normal'));
});

// ---------- B-253a Kartenblatt: bookView, tabView, MAP_INFO ----------

test('B-253 MAP_INFO: jede Karte aus MAP_ORDER hat Beschreibung und zwei Merkmale', () => {
  for (const id of MAP_ORDER) {
    assert.ok(MAP_INFO[id]?.desc.length > 20, id);
    assert.equal(MAP_INFO[id].facts.length, 2, id);
  }
});

// ---------- B-253b: Bausteine des Buchs (Ziele, Band, Endlos-Leiste) ----------

// ---------- Tester-Randfälle B-180 Boss-Leiste (src/boss-bar.js) mit Schein-DOM: neues Spiel nach Niederlage mit lebendem Boss. ----------
function fakeDoc() {
  const el = () => {
    const cls = new Set();
    const vars = {};
    const attrs = {};
    return { hidden: true, textContent: '', classList: { toggle: (c, on) => (on ? cls.add(c) : cls.delete(c)), has: (c) => cls.has(c) }, style: { setProperty: (k, v) => { vars[k] = v; } }, vars, attrs, setAttribute: (k, v) => { attrs[k] = v; } };
  };
  const mkBar = () => { const b = el(); b.parts = { '.bb-name': el(), '.bb-phase': el(), '.bb-track': el() }; b.querySelector = (q) => b.parts[q]; return b; };
  const bars = [mkBar(), mkBar()];
  const box = { ...el(), querySelectorAll: () => bars };
  const rect = (left, right) => ({ getBoundingClientRect: () => ({ left, right }) });
  const doc = { getElementById: (id) => (id === 'boss-bars' ? box : id === 'hud-bar' ? rect(0, 548) : null), querySelector: () => rect(853, 900) };
  return { doc, box, bars };
}

test('B-180 Boss-Leiste: nach Niederlage mit lebendem Boss zeigt ein neues Spiel keine alte (leere) Leiste', async () => {
  const { createBossBars } = await import('../src/boss-bar.js');
  const { doc, box } = fakeDoc();
  const update = createBossBars(doc);
  const ui = {};
  // Spiel verloren, die Nekromantin lebt noch (Endbildschirm)
  const lostGame = { time: 300, status: 'lost', enemies: [{ type: 'necro', hp: 600, maxHp: 1000 }] };
  update(lostGame, ui, 10);
  update(lostGame, ui, 20);
  assert.equal(box.hidden, false);
  // "Nochmal": neues Spielobjekt ohne Gegner
  const fresh = { time: 0, status: 'playing', enemies: [] };
  update(fresh, ui, 20.1);
  assert.equal(box.hidden, true, 'im neuen Spiel keine Boss-Leiste vom alten Spiel');
  assert.equal(ui.bossBarShown, false);
});

test('B-193 Boss-Leiste: Prozentzahl gerundet 0–100, Krone nur beim Oger-König', async () => {
  const { bossBarExtras } = await import('../src/boss-bar.js');
  const { ENEMY_TYPES: T } = await import('../src/config.js');
  assert.deepEqual(bossBarExtras({ name: T.boss.name, frac: 0.624 }), { pct: 62, crown: true });
  assert.deepEqual(bossBarExtras({ name: `${T.boss.name} ×2`, frac: 1.4 }), { pct: 100, crown: true });
  assert.deepEqual(bossBarExtras({ name: T.necro.name, frac: -1 }), { pct: 0, crown: false });
  assert.deepEqual(bossBarExtras({ name: 'Bosse ×3', frac: NaN }), { pct: 0, crown: false });
  // Schein-DOM: .bb-pct bekommt den Text
  const pct = { textContent: '' };
  const el = () => ({ hidden: true, textContent: '', classList: { toggle() {} }, style: { setProperty() {} }, setAttribute() {} });
  const bar = el();
  const parts = { '.bb-name': el(), '.bb-phase': el(), '.bb-track': el(), '.bb-pct': pct };
  bar.querySelector = (q) => parts[q];
  const box = { ...el(), querySelectorAll: () => [bar], style: { setProperty() {} } };
  const doc = { getElementById: (id) => (id === 'boss-bars' ? box : null), querySelector: () => null };
  const { createBossBars } = await import('../src/boss-bar.js');
  createBossBars(doc)({ time: 0, enemies: [{ type: 'boss', hp: 682, maxHp: 1100 }] }, {}, 0);
  assert.equal(pct.textContent, '62%');
});

// ---------- B-266: Blätterleiste der Reiter ab 7 Karten, Grand-Prix-Ring ohne Albtraum und Endlos ----------
test('B-266 Kartenblatt: race nennt den Tempo-Aufschlag aus MAPS.race.modifiers', async () => {
  const { speedText } = await import('../src/screens.js');
  const pct = `+${Math.round((MAPS.race.modifiers.enemySpeed - 1) * 100)} %`;
  assert.equal(speedText('race'), pct);
  assert.equal(speedText('meadow'), '');
  assert.ok(MAP_INFO.race.facts.includes(`Gegner ${pct} schneller`));
  assert.match(MAP_INFO.race.desc, new RegExp(`Gegner sind hier schneller \\(Rennstrecke\\): \\${pct}`));
});

test('mapCards mapsOpen: frisch alle normalen Karten offen, Albtraum weiter gesperrt', () => {
  const cards = mapCards(emptyProgress(), { mapsOpen: true });
  assert.deepEqual(cards.map((c) => c.open), MAP_ORDER.map(() => true));
  assert.ok(cards.every((c) => !c.nightmare));
});

// ---------- B-293: Regal wächst mit der Kartenliste (künstlich verlängerte Listen, nur Layout ohne Browser) ----------
const synthBooks = (count, per) => Array.from({ length: count }, (_, b) => ({ id: `s${b + 1}`, title: `Kapitel ${b + 1}`, emblem: 'leaf', maps: Array.from({ length: per }, (_, i) => `s${b + 1}m${i}`) }));
// Ecken eines Lesezeichens nach der Drehung um den unteren Mittelpunkt (wie transform-origin 50% 100%)
const bmCorners = (m, bw) => {
  const a = (m.rot * Math.PI) / 180;
  return [[0, 0], [bw, 0], [0, m.h], [bw, m.h]].map(([lx, ly]) => {
    const dx = lx - bw / 2, dy = ly - m.h;
    return [m.x + bw / 2 + dx * Math.cos(a) - dy * Math.sin(a), m.y + m.h + dx * Math.sin(a) + dy * Math.cos(a)];
  });
};

// B-287a: Karte vorübergehend ohne Albtraum (wie MAPS.<id>.noNightmare), danach zurück
function withoutNightmare(id, fn) {
  const i = NIGHTMARE_MAP_ORDER.indexOf(id);
  NIGHTMARE_MAP_ORDER.splice(i, 1);
  MAPS[id].noNightmare = true;
  try { return fn(); } finally { NIGHTMARE_MAP_ORDER.splice(i, 0, id); delete MAPS[id].noNightmare; }
}

test('B-289 Vorschaubild: pirates aus der fertigen Szene (Meer-Türkis vorab, Hai und Strudel still), andere Karten wie bisher', async () => {
  const { thumbSource, thumbGround } = await import('../src/screens.js');
  const { drawSceneThumb } = await import('../src/painted-pirates.js');
  const { paletteFor } = await import('../src/render-painted.js');
  const { PIRATE_MOTION } = await import('../src/config.js');
  assert.equal(thumbSource('pirates'), 'scene');
  assert.equal(thumbGround('pirates'), '#6fdbe0'); // map-pirate-sea-1
  for (const id of Object.keys(MAPS)) {
    if (MAPS[id].theme?.painted?.scene) continue; // B-292: Karten mit fertiger Szene
    assert.equal(thumbSource(id), 'painted', id);
    assert.equal(thumbGround(id), paletteFor(id).ground[1], id);
  }
  // Szene plus Figuren in Ruhepose (Hai genau am Anker, ohne Wippen)
  const calls = [];
  const ctx = new Proxy({}, { get: (_, k) => (...a) => { calls.push([k, ...a]); return k.startsWith('create') ? { addColorStop() {} } : undefined; }, set: () => true });
  assert.equal(drawSceneThumb(ctx, 'pirates'), true);
  assert.ok(calls.filter(([k]) => k === 'fill' || k === 'stroke').length > 600, 'Szene');
  assert.ok(calls.some(([k, a, b]) => k === 'translate' && a === PIRATE_MOTION.shark.anchor[0] && b === PIRATE_MOTION.shark.anchor[1]), 'Hai still');
  assert.ok(calls.some(([k, a, b]) => k === 'translate' && a === PIRATE_MOTION.whirl.anchor[0] && b === PIRATE_MOTION.whirl.anchor[1]), 'Strudel');
  assert.equal(drawSceneThumb(ctx, 'graveyard'), false); // Eiswelt neu, Vulkan neu: ice und volcano haben Szenen
});

test('B-305 skinRowView/cosmeticsHtml: Zeile nur mit wählbarem Satz, Zustand und Name des gewählten Satzes', () => {
  assert.equal(skinRowView([], null), null);
  const off = skinRowView(['weihnacht'], null);
  assert.deepEqual([off.on, off.state, off.sub, off.label], [false, 'Aus', COS_SKIN_HINT, `${COS_SKIN_NAME}, aus`]);
  const on = skinRowView(['test', 'weihnacht'], 'weihnacht');
  assert.deepEqual([on.on, on.state], [true, 'An']);
  assert.match(on.sub, /^.+ · Nur Optik$/);
  assert.match(on.label, /an: /);
  assert.equal(skinRowView(['test'], 'weihnacht').on, false, 'nicht wählbarer Satz zählt als aus');
  const base = cosmeticsView(goldOn([M1]));
  assert.equal(cosmeticsHtml(base).includes('data-key="skin"'), false, 'ohne Satz keine Zeile');
  const html = cosmeticsHtml({ ...base, skin: on });
  assert.equal((html.match(/role="switch"/g) || []).length, NIGHTMARE_MAP_ORDER.length + 2);
  assert.match(html, /data-key="skin" aria-checked="true"/);
});

// ---------- B-311c: Weltkarte als Startbildschirm ----------
import { worldView, worldBadges, worldLayout, placeBox, cardPosition, cardView, WORLD_SUB } from '../src/world-view.js';
import { mountStartScreen, worldPlaceHtml, worldCardHtml } from '../src/screens.js';
import { siteStartMap, siteAfterResult, resultLines } from '../src/progress.js';
import { OLD_WORLD_ISLAND, WORLD_ROUTE, WORLD_VIEW } from '../src/config.js';
import { planSound } from '../src/sound-events.js';
import { mockCtx } from './helpers.js';

const wonMaps = (...ids) => ({ maps: Object.fromEntries(ids.map((id) => [id, { bestWave: MAX_WAVES, stars: 2 }])) });
const ROUTE = WORLD_ROUTE.filter((s) => s.type === 'route').map((s) => s.map);
const statusOf = (p, id, opts) => worldView(p, opts).places.find((x) => x.id === id).status;
const WINDOWS = [[1280, 800], [844, 390], [667, 375], [1920, 1080], [2560, 1440]];

test('B-311c worldView: Route hat 8 Orte, Grand-Prix und Event nicht darin, Zähler x / 24', () => {
  const v = worldView(emptyProgress());
  assert.equal(ROUTE.length, 8);
  assert.ok(!ROUTE.includes('race') && !ROUTE.includes('xmas'));
  assert.equal(v.segments.length, 7);
  assert.deepEqual(v.stars, { sum: 0, max: 24 });
  assert.equal(worldView({ maps: { meadow: { bestWave: 20, stars: 3 }, xmas: { bestWave: 20, stars: 3 }, race: { bestWave: 20, stars: 3 } } }).stars.sum, 3);
  for (const s of WORLD_ROUTE) assert.ok(WORLD_SUB[s.map], `Untertitel fehlt: ${s.map}`);
});

test('B-311c worldView: 4 Siege -> Orte 1-4 geschafft, Ort 5 Goldring, 6-8 im Nebel, Grand-Prix offen', () => {
  const v = worldView(wonMaps(...ROUTE.slice(0, 4)));
  const route = v.places.filter((p) => p.type === 'route');
  assert.deepEqual(route.map((p) => p.status), ['done', 'done', 'done', 'done', 'open', 'locked', 'locked', 'locked']);
  assert.equal(v.next, ROUTE[4]);
  assert.equal(route[4].tag, 'Weiter hier');
  assert.deepEqual(v.segments, ['done', 'done', 'done', 'open', 'locked', 'locked', 'locked']);
  assert.equal(v.places.find((p) => p.id === 'race').status, 'bonus');
  assert.equal(v.places.find((p) => p.id === 'xmas').status, 'event');
});

test('B-311c worldView: alter Spielstand mit gewonnener Karte 3 öffnet Orte 1 bis 4', () => {
  const p = wonMaps(...ROUTE.slice(0, 3));
  assert.deepEqual(ROUTE.map((id) => statusOf(p, id) !== 'locked'), [true, true, true, true, false, false, false, false]);
});

test('B-311c worldView: Special zu bei 2, offen bei 3 Siegen', () => {
  const two = wonMaps(ROUTE[0], ROUTE[1]);
  assert.equal(statusOf(two, 'race'), 'locked');
  assert.equal(worldView(two).places.find((p) => p.id === 'race').tag, 'Nach 3 Siegen');
  assert.equal(statusOf(wonMaps(...ROUTE.slice(0, 3)), 'race'), 'bonus');
  assert.equal(statusOf(emptyProgress(), 'race', { allOpen: true }), 'bonus');
});

test('B-311c worldView: ein zusätzlicher Ort bricht keinen alten Spielstand', () => {
  const p = wonMaps(...ROUTE);
  const route = [...WORLD_ROUTE, { map: 'twofronts', type: 'route', at: [1505, 440], patch: [118, 56], scale: 1 }];
  MAPS.twofronts = { ...MAPS.meadow, name: 'Neu' };
  try {
    const v = worldView(p, { route });
    assert.ok(ROUTE.every((id) => v.places.find((x) => x.id === id).status === 'done'));
  } finally { delete MAPS.twofronts; }
});

test('B-311c Ort-Tafel: jeder offene Ort hat „Spielen“ (2 Klicks: Ort, Spielen), gesperrte „Gesperrt“', () => {
  const p = wonMaps(...ROUTE.slice(0, 2));
  for (const place of worldView(p).places) {
    const card = cardView(p, place.id);
    const html = worldCardHtml(card);
    assert.match(html, /class="wbtn wbtn-gold book-play"/);
    assert.equal(card.play, place.status === 'locked' ? 'Gesperrt' : 'Spielen');
    assert.equal(/book-play" disabled/.test(html), place.status === 'locked');
  }
  assert.match(cardView(p, 'graveyard').line, /Gewinne Vulkan|Gewinne /);
  assert.equal(cardView(p, 'race').state, 'Öffnet nach 3 Siegen');
  assert.equal(cardView(p, 'graveyard').state, 'Noch im Nebel');
});

test('B-377: Ein Ortsklick meldet den Freigabestatus und öffnet oder schließt die Ortstafel', (t) => {
  const { ctx } = mockCtx();
  class TestElement {
    children = [];
    dataset = {};
    events = {};
    style = { setProperty() {} };
    classList = { add() {}, remove() {}, toggle() {} };
    querySelector(selector) {
      if (!this[selector]) this[selector] = Object.assign(new TestElement(), { parentElement: this });
      return this[selector];
    }
    querySelectorAll() { return []; }
    setAttribute() {}
    addEventListener(name, fn) { this.events[name] = fn; }
    appendChild(node) { this.children.push(node); return node; }
    append(...nodes) { this.children.push(...nodes); }
    replaceChildren(...nodes) { this.children = nodes; }
    contains() { return false; }
    getContext() { return ctx; }
    focus() {}
  }
  const globals = {
    Element: TestElement,
    document: { createElement: () => new TestElement(), createComment() {}, querySelector: () => null, body: new TestElement() },
    window: { innerWidth: 1280, innerHeight: 800, addEventListener() {} },
    requestAnimationFrame: () => 1,
    cancelAnimationFrame() {},
  };
  for (const [name, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value, configurable: true });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, name, original);
      else delete globalThis[name];
    });
  }

  const root = new TestElement();
  const progress = emptyProgress();
  let currentMap = ROUTE[0];
  const sounds = [];
  const starts = [];
  const initialWorld = worldState.get();
  const onChange = worldState.onChange;
  t.mock.method(worldState, 'onChange', (fn) => {
    const unsubscribe = onChange(fn);
    t.after(unsubscribe);
    return unsubscribe;
  });
  const screen = mountStartScreen(root, {
    getProgress: () => progress, currentMap: () => currentMap, onPlaceSound: (kind) => sounds.push(kind),
    onPick: (id, mode) => starts.push([id, mode]),
  });
  t.after(() => {
    setActiveWorld(initialWorld.world);
    setWorldView(initialWorld.view);
  });
  const clickPlace = (id) => {
    const target = new TestElement();
    target.dataset.map = id;
    target.closest = (selector) => selector === '.world-place' ? target : null;
    root.querySelector('.world-places').events.click({ target });
  };
  const card = root.querySelector('#world-card');
  screen.show(true, { atShelf: true });
  assert.deepEqual(sounds, []);
  clickPlace(ROUTE[0]);
  assert.deepEqual(sounds, ['worldPick']);
  assert.equal(card.hidden, false);
  assert.match(card.innerHTML, /book-play">/);

  const locked = ROUTE.find((id) => !cardView(progress, id).open);
  clickPlace(locked);
  assert.deepEqual(sounds, ['worldPick', 'worldLocked']);
  assert.equal(card.hidden, false);
  assert.match(card.innerHTML, /book-play" disabled/);
  assert.ok(card.innerHTML.includes(cardView(progress, locked).line));
  screen.handleKey({ key: 'Enter', preventDefault() {} });
  assert.deepEqual(starts, []);
  assert.deepEqual(sounds, ['worldPick', 'worldLocked']);

  clickPlace(locked);
  assert.equal(card.hidden, true);
  assert.deepEqual(sounds, ['worldPick', 'worldLocked', 'worldLocked']);

  currentMap = progress.lastMap = OLD_WORLD_ISLAND.maps[OLD_WORLD_ISLAND.first];
  screen.show(true, { atShelf: true });
  assert.equal(getActiveWorld(), OLD_WORLD_ISLAND.id);
  const toggleAtlas = root.querySelector('.worlds-open').events.click;
  toggleAtlas();
  assert.equal(getWorldView(), 'welten');
  const specials = root.querySelector('#worlds-view').querySelector('.worlds-specials');
  const event = specials.children.find(({ dataset }) => dataset.status === 'event');
  const bonus = specials.children.find(({ dataset }) => dataset.status === 'locked');
  const play = () => card.events.click({
    target: Object.assign(new TestElement(), { closest: () => ({ matches: (selector) => selector === '.book-play' }) }),
  });

  sounds.length = 0;
  bonus.events.click();
  assert.deepEqual(sounds, ['worldLocked']);
  assert.equal(card.hidden, false);
  assert.match(card.innerHTML, /book-play" disabled/);
  play();
  assert.deepEqual(starts, []);

  event.events.click();
  assert.deepEqual(sounds, ['worldLocked', 'worldPick']);
  assert.equal(card.hidden, false);
  assert.match(card.innerHTML, /book-play">/);
  assert.equal(getActiveWorld(), OLD_WORLD_ISLAND.id);
  toggleAtlas();
  assert.equal(getWorldView(), 'insel');
  assert.equal(getActiveWorld(), OLD_WORLD_ISLAND.id);
  assert.equal(card.hidden, true);

  toggleAtlas();
  specials.children.find(({ dataset }) => dataset.status === 'event').events.click();
  play();
  assert.deepEqual(starts, [[event.dataset.map, 'normal']]);
});

test('B-377: Ortstöne nutzen Buch-Aufnahmen und fallen vor dem Laden auf Synthese zurück', () => {
  const open = { kind: 'worldPick' };
  const locked = { kind: 'worldLocked' };
  const buffer = {};
  const buffers = new Map([['bookOpen', [buffer]], ['bookOpenNm', [buffer]]]);
  const pickPlan = planSound(open, buffers, () => 0.5);
  const lockedPlan = planSound(locked, buffers, () => 0.5);
  assert.equal(pickPlan.buffer, buffer);
  assert.equal(lockedPlan.buffer, buffer);
  assert.ok(lockedPlan.rate < pickPlan.rate);
  assert.deepEqual(planSound(open, new Map()), { type: 'synth' });
  assert.deepEqual(planSound(locked, new Map()), { type: 'synth' });
});

test('B-311e Ort-Tafel: Akt I bietet keinen Einstieg in Akt II, Endlos weiter nur freigegeben und gewonnen', () => {
  const p = { maps: { meadow: { bestWave: MAX_WAVES, stars: 3 }, ice: { bestWave: MAX_WAVES, stars: 2 } } };
  assert.equal(cardView(p, 'meadow').nightmare ?? null, null);
  assert.equal(cardView(p, 'ice').nightmare ?? null, null);
  assert.doesNotMatch(worldCardHtml(cardView(withActTwo(p), 'meadow')), /world-nightmare/);
  assert.doesNotMatch(worldCardHtml(cardView(p, 'ice')), /world-nightmare/);
  assert.equal(cardView(p, 'meadow').endless, null, 'Endlos gesperrt, solange nicht freigegeben');
  assert.deepEqual(cardView(p, 'meadow', { endlessReady: true, runs: { meadow: 7 } }).endless, { resume: 7 });
  assert.equal(worldBadges(emptyProgress()), null);
  assert.equal(worldBadges(p), null);
  assert.equal(worldBadges(withActTwo(p)).have, 0);
});

test('B-311c worldPlaceHtml: Knopf mit Name, Sternen und Schloss nur bei gesperrt', () => {
  const v = worldView(wonMaps(ROUTE[0]));
  const L = worldLayout(1280, 800);
  const html = (id) => { const p = v.places.find((x) => x.id === id); return worldPlaceHtml(p, placeBox(L, p)); };
  assert.match(html('meadow'), /data-map="meadow"/);
  assert.doesNotMatch(html('meadow'), /wp-lock/);
  assert.match(html('volcano'), /wp-lockbox/);
  assert.match(html('volcano'), /aria-label="Vulkan, gesperrt, noch im Nebel"/);
  assert.match(html('ice'), /Weiter hier/);
});

test('B-311c Lage: sichere Zone ganz im Fenster, Orte mindestens 44 px und im Fenster, Tafel unter der Oberleiste', () => {
  const v = worldView(wonMaps(...ROUTE.slice(0, 4)));
  for (const [w, h] of WINDOWS) {
    const L = worldLayout(w, h);
    assert.ok(L.x(400) >= -0.5 && L.x(2000) <= w + 0.5 && L.y(0) >= -0.5 && L.y(1000) <= h + 0.5, `sichere Zone ${w}x${h}`);
    for (const p of v.places) {
      const b = placeBox(L, p);
      assert.ok(b.w >= 44 && b.h >= 44, `${p.id} Tippziel ${w}x${h}`);
      assert.ok(b.left >= 0 && b.top >= 0 && b.left + b.w <= w && b.top + b.h <= h + 0.5, `${p.id} im Fenster ${w}x${h}: ${JSON.stringify(b)}`);
      const c = cardPosition(L, p, L.card, 260);
      assert.ok(c.left >= 0 && c.left + L.card <= w && c.top >= L.chrome.pad + L.chrome.bar, `Tafel ${p.id} ${w}x${h}`);
    }
  }
  assert.equal(worldLayout(844, 390).size, 'quer');
  assert.equal(worldLayout(667, 375).size, 'klein');
  assert.equal(worldLayout(1280, 800).k, 1);
  assert.equal(worldLayout(844, 390).k, WORLD_VIEW.sizes.quer.k);
});

test('B-311c Start- und Folgekarte nach Orten; Meldung nennt den neuen Ort', () => {
  assert.equal(siteStartMap(emptyProgress(), false), 'meadow');
  assert.equal(siteStartMap(wonMaps('meadow'), false), 'ice');
  assert.equal(siteStartMap({ ...wonMaps('meadow'), lastMap: 'meadow' }, false), 'meadow');
  assert.equal(siteStartMap({ ...wonMaps('meadow'), lastMap: 'volcano' }, false), 'ice', 'gesperrte lastMap');
  assert.equal(siteStartMap(wonMaps(...ROUTE), false), ROUTE.at(-1));
  assert.equal(siteAfterResult(wonMaps('meadow'), 'meadow', 'won', false), 'ice');
  assert.equal(siteAfterResult(emptyProgress(), 'meadow', 'lost', false), 'meadow');
  assert.equal(siteAfterResult(wonMaps('xmas'), 'xmas', 'won', false), 'xmas');
  const lines = resultLines(wonMaps('meadow'), 'meadow', { unlockedMap: null }, undefined, { opened: ['ice'] });
  assert.ok(lines.includes('Neuer Ort freigeschaltet: Eiswelt'), lines.join('|'));
});

test('B-311e Akt II: der erste Ort ist offen, ein Sieg öffnet den nächsten Ort, „Spielen“ im Nacht-Stil', () => {
  const p = withActTwo();
  const first = worldView(p, { act: 2 });
  assert.equal(first.places.length, WORLD_ROUTE.length);
  const [start, second, third] = nightmareRoute().map((s) => s.map);
  assert.equal(first.places.find((place) => place.id === start).status, 'open');
  assert.equal(first.places.find((place) => place.id === 'xmas').tag, 'Kein Albtraum');
  assert.equal(cardView(p, second, { act: 2 }).play, 'Gesperrt');
  p.nightmare = { [start]: { bestWave: MAX_WAVES, badge: 1 } };
  assert.equal(statusOf(p, start, { act: 2 }), 'done');
  assert.equal(statusOf(p, second, { act: 2 }), 'open');
  assert.equal(statusOf(p, third, { act: 2 }), 'locked');
  const card = cardView(p, start, { act: 2 });
  assert.equal(card.play, 'Spielen');
  assert.match(worldCardHtml(card), /wbtn-night book-play/);
  assert.doesNotMatch(worldCardHtml(card), /world-nightmare|wc-goals-stars/);
  const all = worldView(emptyProgress(), { act: 2, allOpen: true });
  assert.ok(all.places.filter((x) => x.id !== 'xmas').every((x) => x.status === 'open')); // B-326: Manta Bay hat einen Albtraum
  assert.equal(all.places.find((x) => x.id === 'manta').tag, null);
  assert.equal(all.places.find((x) => x.id === 'xmas').status, 'locked');
});

test('B-314 worldView: „Hier starten“ nur vor dem ersten Spiel, danach „Weiter hier“', () => {
  const next = (p) => { const v = worldView(p); return v.places.find((x) => x.id === v.next); };
  assert.equal(next(emptyProgress()).tag, 'Hier starten');
  assert.match(next(emptyProgress()).label, /Hier starten$/);
  assert.equal(next({ maps: {}, lastMap: ROUTE[0] }).tag, 'Hier starten', 'Auswählen zählt nicht');
  assert.equal(next({ maps: { [ROUTE[0]]: { bestWave: 0, stars: 0 } } }).tag, 'Weiter hier');
});

test('B-315 worldView: Schleier nur an nie gespielten Orten (auch Event/Special) außer dem nächsten, nie in Akt II', () => {
  const fresh = worldView(emptyProgress());
  assert.deepEqual(fresh.places.filter((p) => !p.veil).map((p) => p.id), [fresh.next]);
  const v = worldView({ maps: { meadow: { bestWave: 0, stars: 0 } }, nightmare: { race: { bestWave: 2 } }, endless: { xmas: { bestWave: 2 } } });
  assert.deepEqual(v.places.filter((p) => !p.veil).map((p) => p.id).sort(), [...new Set(['meadow', 'race', 'xmas', v.next])].sort());
  const later = worldView(wonMaps(ROUTE[0]));
  assert.equal(later.places.find((p) => p.id === later.next).veil, false, 'nächster Ort ohne Schleier, auch ungespielt');
  assert.ok(worldView(emptyProgress(), { act: 2 }).places.every((p) => !p.veil));
});


test('Manta Bay: offen ab 6 gewonnenen Route-Orten, Schild bleibt links vom rechten Rand bzw. der Knopfspalte', () => {
  const won = (n) => ({ maps: Object.fromEntries(ROUTE.slice(0, n).map((id) => [id, { bestWave: MAX_WAVES, stars: 1 }])) });
  assert.equal(statusOf(won(5), 'manta'), 'locked');
  assert.equal(statusOf(won(6), 'manta'), 'bonus');
  const place = worldView(emptyProgress()).places.find((p) => p.id === 'manta');
  assert.ok(placeBox(worldLayout(667, 375), place).plateDx < 0, 'Handy: Schild rückt nach innen');
  assert.equal(placeBox(worldLayout(1920, 1080), place).plateDx, 0, 'breites Fenster: Schild bleibt mittig');
});

test('B-366b: dailyBadgeSvg: Zustände, Größen, keine NaN, Funkeln nur groß', async () => {
  const { dailyBadgeSvg, sealSvg } = await import('../src/badge-art.js');
  for (const state of ['reached', 'next', 'locked']) for (let tier = 1; tier <= 4; tier++) for (const size of [120, 64, 44]) {
    const svg = dailyBadgeSvg(size, tier, state, 'x');
    assert.ok(!/NaN|undefined/.test(svg), `${state} ${tier} ${size}`);
    assert.ok(svg.includes(`class="badge daily-badge t${tier} ${state}"`));
    assert.ok(svg.includes(`width="${size}"`) && svg.includes('role="img"'));
  }
  assert.ok(dailyBadgeSvg(120, 4).includes('dl-glim'));
  assert.ok(!dailyBadgeSvg(44, 4).includes('dl-glim'));
  assert.ok(!dailyBadgeSvg(120, 2).includes('dl-glim'), 'Stufe 2 funkelt nicht');
  assert.ok(dailyBadgeSvg(64, 1, 'next').includes('dl-next'));
  assert.ok(!dailyBadgeSvg(64, 1, 'reached').includes('dl-next'));
  assert.ok(dailyBadgeSvg(64, 1, 'locked').includes('stroke-dasharray'), 'gesperrt: gestrichelter Ring');
  assert.ok(dailyBadgeSvg(64, 1).includes('aria-hidden') && !dailyBadgeSvg(64, 1, 'reached', 'Funke').includes('aria-hidden'), 'ohne Label versteckt, mit Label benannt');
  assert.ok(sealSvg(44, true).includes('class="seal"') && sealSvg(44, false).includes('seal empty'));
  assert.ok(!/NaN|undefined/.test(sealSvg(44) + sealSvg(44, false)));
});

test('B-366b: Menü Aussehen: vier Zeilen Tagesserie, gesperrt mit Tagen, Schalter und Wimpelfarbe', async () => {
  const { dailyRows, cosmeticsHtml, toggleCosmetic, cosmeticsView } = await import('../src/screens.js');
  const p = { maps: {}, daily: { streak: 14, badges: [3, 7, 14], seals: 0 } };
  const rows = dailyRows(p);
  assert.deepEqual(rows.map((r) => r.state), ['An', 'An', 'An', 'Gesperrt']);
  assert.equal(rows[3].sub, 'Gesperrt: 30 Tage Tagesserie');
  assert.equal(rows[2].pennant, 'rot');
  const html = cosmeticsHtml({ ...cosmeticsView(p), daily: rows });
  assert.equal((html.match(/data-key="daily:/g) || []).length, 4);
  assert.equal((html.match(/class="cos-pen"/g) || []).length, 4, 'vier Wimpelfarben');
  assert.ok(/data-key="daily:moonlight"[^>]*disabled/.test(html));
  assert.equal(toggleCosmetic(p, 'daily:fireflies'), true);
  assert.equal(dailyRows(p)[1].on, false);
  assert.equal(toggleCosmetic(p, 'daily:moonlight'), false, 'gesperrt');
  assert.equal(toggleCosmetic(p, 'daily:gibtsnicht'), false);
});

test('Akt I: Ort-Tafel hat auch mit allOpen keinen Albtraum-Knopf und keine Abzeichen-Ziele', () => {
  const card = cardView(emptyProgress(), 'meadow', { allOpen: true });
  assert.equal(card.nightmare, null);
  assert.doesNotMatch(worldCardHtml(card), /world-nightmare|wc-goals-badges/);
});

// ---------- B-381a: Ortszustände, nächstes Ziel, Weiterspielen, Weltzustand ----------
import { siteStates, continueTarget } from '../src/world-view.js';
import { createWorldState, getWorldView, setWorldView, getActiveWorld, setActiveWorld, worldState } from '../src/screens.js';
import { SITE_STATES, CONTINUE_LABEL } from '../src/config.js';

const MAIN_IDS = WORLD_ROUTE.filter((s) => s.type === 'route').map((s) => s.map);
const wonProgress = (stars) => ({ maps: Object.fromEntries(Object.entries(stars).map(([id, n]) => [id, { bestWave: 20, stars: n }])) });
const allStars = (n) => wonProgress(Object.fromEntries(WORLD_ROUTE.map((s) => [s.map, n])));

test('Ortszustände: nichts gewonnen, erster Ort ist das Ziel', () => {
  const v = siteStates(emptyProgress());
  assert.equal(v.next, MAIN_IDS[0]);
  assert.equal(v.states[MAIN_IDS[0]], SITE_STATES.next);
  for (const id of MAIN_IDS.slice(1)) assert.equal(v.states[id], SITE_STATES.unreached);
  assert.equal(v.mode, 'next');
  assert.equal(continueTarget(emptyProgress()).label, CONTINUE_LABEL.next);
});

test('Ortszustände: Zwischenstand, Specials und Event nie Ziel', () => {
  const p = wonProgress({ [MAIN_IDS[0]]: 1, [MAIN_IDS[1]]: 2, [MAIN_IDS[2]]: 3 }); // öffnet das erste Special
  const v = siteStates(p);
  assert.equal(v.next, MAIN_IDS[3]);
  assert.equal(v.states[MAIN_IDS[0]], SITE_STATES.done);
  assert.equal(v.states[MAIN_IDS[3]], SITE_STATES.next);
  for (const s of WORLD_ROUTE.filter((x) => x.type !== 'route')) assert.notEqual(v.states[s.map], SITE_STATES.next);
  assert.equal(Object.values(v.states).filter((x) => x === SITE_STATES.next).length, 1);
});

test('Ortszustände: ein Special mit Stern bleibt geschafft, wird aber nie Ziel', () => {
  const special = WORLD_ROUTE.find((s) => s.type === 'special').map;
  const v = siteStates(wonProgress({ [special]: 3 }));
  assert.equal(v.states[special], SITE_STATES.done);
  assert.equal(v.next, MAIN_IDS[0]);
});

test('Ortszustände: alles geschafft führt zu Sterne sammeln beim Ort mit den wenigsten Sternen', () => {
  const stars = Object.fromEntries(MAIN_IDS.map((id) => [id, 3]));
  stars[MAIN_IDS[2]] = 1;
  stars[MAIN_IDS[4]] = 1; // Gleichstand: erster der Route gewinnt
  const v = siteStates(wonProgress(stars));
  assert.equal(v.next, null);
  assert.equal(v.collect, MAIN_IDS[2]);
  assert.equal(v.states[MAIN_IDS[2]], SITE_STATES.collect);
  assert.equal(v.states[MAIN_IDS[4]], SITE_STATES.done);
  assert.deepEqual(continueTarget(wonProgress(stars)), { map: MAIN_IDS[2], mode: 'collect', label: CONTINUE_LABEL.collect });
});

test('Ortszustände: überall 3 Sterne, kein Glühen, Knopf Karte wählen', () => {
  const v = siteStates(allStars(3));
  assert.equal(v.next, null);
  assert.equal(v.collect, null);
  assert.ok(Object.values(v.states).every((x) => x === SITE_STATES.done));
  assert.deepEqual(continueTarget(allStars(3)), { map: null, mode: 'pick', label: CONTINUE_LABEL.pick });
});

test('Ortszustände: Gabelungen, Routenreihenfolge ist feste Priorität', () => {
  const route = [
    { map: 'meadow', type: 'route' }, { map: 'ice', type: 'route' }, { map: 'volcano', type: 'route' },
    { map: 'graveyard', type: 'route' }, { map: 'xmas', type: 'event' },
  ];
  // Eis und Friedhof tragen schon einen Stern (zweite Spur), Wiese und Vulkan sind offen und ohne Sieg
  const p = wonProgress({ ice: 1, graveyard: 1 });
  const v = siteStates(p, { route });
  assert.equal(v.next, 'meadow');
  assert.equal(v.states.volcano, SITE_STATES.unreached);
  assert.equal(v.states.ice, SITE_STATES.done);
  // Wiese gewonnen: nun ist Vulkan offen und das nächste Ziel (nicht Eis, nicht Friedhof)
  const v2 = siteStates(wonProgress({ meadow: 1, ice: 1, graveyard: 1 }), { route });
  assert.equal(v2.next, 'volcano');
  assert.equal(Object.values(v2.states).filter((x) => x === SITE_STATES.next).length, 1);
});

test('Ortszustände: allOpen setzt kein Ziel auf Specials', () => {
  const v = siteStates(emptyProgress(), { allOpen: true });
  assert.equal(v.next, MAIN_IDS[0]);
});

test('Ortszustände: alte Spielstände ohne neue Felder laden', () => {
  const old = { maps: { meadow: { bestWave: 20, stars: 2 } }, lastMap: 'meadow' }; // kein actTwoSeen, keine Abzeichen
  const v = siteStates(old);
  assert.equal(v.states.meadow, SITE_STATES.done);
  assert.equal(v.next, MAIN_IDS[1]);
  assert.doesNotThrow(() => siteStates(old, { act: 2 }));
  assert.equal(siteStates(old, { act: 2 }).next, null); // Akt II noch nicht betreten
  assert.equal(siteStates({ ...old, actTwoSeen: true }, { act: 2 }).next, nightmareRoute(WORLD_ROUTE)[0].map);
});

test('Weltzustand: Ansicht und aktive Welt', () => {
  const st = createWorldState();
  assert.deepEqual(st.get(), { view: 'insel', world: 'lindenreich' });
  const seen = [];
  const off = st.onChange((s) => seen.push(s.view));
  assert.equal(st.setView('welten'), true);
  assert.equal(st.setView('welten'), false);
  assert.equal(st.setView('unbekannt'), false);
  assert.equal(st.getView(), 'welten');
  assert.equal(st.setWorld('alte-welt'), true);
  assert.equal(st.getWorld(), 'alte-welt');
  off();
  st.setView('insel');
  assert.deepEqual(seen, ['welten', 'welten']); // Ansichts- und Weltwechsel melden je einmal
  // gemeinsamer Zustand für die UI
  setWorldView('welten');
  assert.equal(getWorldView(), 'welten');
  setWorldView('insel');
  assert.equal(getWorldView(), 'insel');
  assert.equal(getActiveWorld(), worldState.getWorld());
  assert.equal(setActiveWorld(getActiveWorld()), false);
});
