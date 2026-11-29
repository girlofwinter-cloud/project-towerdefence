// Tests für Startbildschirm und Spielende-Plakette (C5): reine Funktionen aus screens.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, MAX_WAVES } from '../src/config.js';
import { emptyProgress, MAP_ORDER } from '../src/progress.js';
import { mapCards, moveFocus, endView, starsHtml, STAR_COUNT, mapSelectOptions, mapSelectValue, parseMapSelectValue } from '../src/screens.js';

const [M0, M1, M2] = MAP_ORDER;

test('mapCards: frisch nur die erste Karte offen, gesperrte nennen den Vorgänger', () => {
  const cards = mapCards(emptyProgress());
  assert.deepEqual(cards.map((c) => c.id), MAP_ORDER);
  assert.deepEqual(cards.map((c) => c.open), MAP_ORDER.map((_, i) => i === 0));
  assert.equal(cards[0].line, 'Noch nicht gespielt');
  assert.equal(cards[0].label, `${MAPS[M0].name}, 0 von ${STAR_COUNT} Sternen, noch nicht gespielt`);
  assert.equal(cards[1].line, `Gewinne erst ${MAPS[M0].name}`);
  assert.match(cards[1].label, /gesperrt/);
});

test('mapCards: Sterne und beste Welle aus dem Fortschritt, Sieg schaltet die nächste Karte frei', () => {
  const p = { maps: { [M0]: { bestWave: MAX_WAVES, stars: 2 }, [M1]: { bestWave: 14, stars: 0 } } };
  const [a, b, c] = mapCards(p);
  assert.deepEqual([a.stars, a.bestWave, a.open], [2, MAX_WAVES, true]);
  assert.equal(a.line, `Beste Welle ${MAX_WAVES} / ${MAX_WAVES}`);
  assert.equal(a.label, `${MAPS[M0].name}, 2 von ${STAR_COUNT} Sternen, beste Welle ${MAX_WAVES}`);
  assert.deepEqual([b.open, b.line], [true, `Beste Welle 14 / ${MAX_WAVES}`]);
  assert.deepEqual([c.id, c.open], [M2, false], 'ohne Sieg auf der zweiten Karte bleibt die dritte zu');
});

test('mapCards: Testseite (allOpen) öffnet alle Karten', () => {
  assert.ok(mapCards(emptyProgress(), { allOpen: true }).every((c) => c.open));
});

test('moveFocus: nur über offene Karten, am Rand bleibt der Fokus', () => {
  const cards = mapCards({ maps: { [M0]: { bestWave: MAX_WAVES, stars: 1 } } });
  assert.equal(moveFocus(cards, M0, 1), M1);
  assert.equal(moveFocus(cards, M1, 1), M1, 'gesperrte dritte Karte wird übersprungen');
  assert.equal(moveFocus(cards, M0, -1), M0);
  assert.equal(moveFocus(cards, 'gibtsnicht', 1), M0);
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

// B-182: Knopf „Albtraum“ nur auf Karten mit allen Sternen (Testseite: auf allen)
test('B-182: mapCards zeigt den Albtraum nur bei allen Sternen', () => {
  const p = { maps: { [M0]: { bestWave: MAX_WAVES, stars: STAR_COUNT }, [M1]: { bestWave: MAX_WAVES, stars: STAR_COUNT - 1 } } };
  const cards = mapCards(p);
  assert.equal(cards[0].nightmare, true);
  assert.equal(cards[1].nightmare, false);
  assert.equal(cards[2].nightmare, false);
  assert.ok(mapCards(emptyProgress(), { allOpen: true }).every((c) => c.nightmare));
});

test('mapSelectOptions: normal nur Karten, Testmodus zusätzlich je Karte eine Albtraum-Variante', () => {
  const ids = Object.keys(MAPS);
  assert.deepEqual(mapSelectOptions().map((o) => o.value), ids);
  assert.ok(mapSelectOptions().every((o) => o.mode === 'normal'));
  const t = mapSelectOptions({ testMode: true });
  assert.equal(t.length, ids.length * 2);
  assert.deepEqual(t.slice(ids.length).map((o) => o.value), ids.map((id) => `${id}:nightmare`));
  assert.ok(t.slice(ids.length).every((o, i) => o.mode === 'nightmare' && o.mapId === ids[i]));
});

test('mapSelectValue/parseMapSelectValue: Karte und Modus hin und zurück', () => {
  assert.deepEqual(parseMapSelectValue('meadow:nightmare'), { mapId: 'meadow', mode: 'nightmare' });
  assert.deepEqual(parseMapSelectValue('meadow'), { mapId: 'meadow', mode: 'normal' });
  assert.equal(mapSelectValue('meadow'), 'meadow');
  assert.equal(mapSelectValue('meadow', 'nightmare'), 'meadow:nightmare');
  for (const o of mapSelectOptions({ testMode: true })) assert.deepEqual(parseMapSelectValue(o.value), { mapId: o.mapId, mode: o.mode });
});


// ---------- B-184: Abzeichen in Kartenauswahl und Siegbildschirm ----------
test('B-184: Zähler zählt Abzeichen über alle Karten (0..18), Slot-Labels je Stufe', async () => {
  const { badgeCounterText, badgeSlots } = await import('../src/screens.js');
  const { BADGE_MAX } = await import('../src/progress.js');
  assert.equal(BADGE_MAX, 18);
  assert.equal(badgeCounterText(emptyProgress()), 'Abzeichen 0 / 18');
  const p = { maps: {}, nightmare: { [M0]: { bestWave: 20, badge: 3 }, [M1]: { bestWave: 20, badge: 1 } } };
  assert.equal(badgeCounterText(p), 'Abzeichen 4 / 18');
  const all = { maps: {}, nightmare: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: 20, badge: 3 }])) };
  assert.equal(badgeCounterText(all), 'Abzeichen 18 / 18');
  const slots = badgeSlots(p, M1);
  assert.deepEqual(slots.map((x) => [x.tier, x.reached]), [[1, true], [2, false], [3, false]]);
  assert.equal(slots[0].label, `Bronze: Welle ${MAX_WAVES} im Albtraum`);
  assert.equal(slots[1].label, 'Silber: ohne Lebensverlust, offen');
  assert.match(slots[2].label, /^Gold: .+, offen$/);
  assert.equal(badgeSlots(p, M0)[2].label, 'Gold: ohne Fähigkeiten');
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
  assert.equal(v.reward, `Neue Belohnung freigeschaltet: Nacht-Look ${MAPS[M0].name}`);
  assert.equal(v.condition, 'Gold: ohne Fähigkeiten');
  // letztes fehlendes Gold: goldene Türme
  for (const id of MAP_ORDER.slice(1, -1)) p.nightmare[id] = { bestWave: 20, badge: 3 };
  const last = MAP_ORDER[MAP_ORDER.length - 1];
  res = recordResult(p, { mapId: last, status: 'won', wave: MAX_WAVES, lives: 5, mode: 'nightmare', goldOk: true, maxLives: 5 });
  assert.equal(nightmareWinView(p, last, res).reward, 'Neue Belohnung freigeschaltet: Goldene Türme');
  // kein Albtraum-Abzeichen (z. B. verloren): kein Albtraum-Siegbildschirm
  assert.equal(nightmareWinView(emptyProgress(), M1, { newBadge: 0 }), null);
});

// ---------- B-185: Menü „Aussehen“ ----------
import { cosmeticsView, cosmeticsHtml, toggleCosmetic, COS_LOCKED_NIGHT, COS_LOCKED_GOLD } from '../src/screens.js';
import { BADGE_TIERS } from '../src/config.js';
import { activeCosmetics } from '../src/cosmetics.js';
const goldOn = (ids) => ({ maps: {}, nightmare: Object.fromEntries(ids.map((id) => [id, { bestWave: MAX_WAVES, badge: BADGE_TIERS.length }])) });

test('B-185 cosmeticsView: je Karte ein Nacht-Look, frisch frei = an, gesperrt mit Grund und Fortschritt', () => {
  const v = cosmeticsView(goldOn([M1]));
  assert.deepEqual(v.night.map((r) => r.mapId), MAP_ORDER);
  const r1 = v.night.find((r) => r.mapId === M1);
  assert.deepEqual([r1.unlocked, r1.on, r1.reason], [true, true, '']);
  assert.equal(r1.label, `Nacht-Look ${MAPS[M1].name}, an`);
  const r0 = v.night.find((r) => r.mapId === M0);
  assert.deepEqual([r0.unlocked, r0.on, r0.reason], [false, false, COS_LOCKED_NIGHT]);
  assert.match(r0.label, /, gesperrt$/);
  assert.deepEqual([v.gold.unlocked, v.gold.on, v.gold.reason, v.gold.progressText], [false, false, COS_LOCKED_GOLD, 'Gold auf 1 / 6 Karten']);
});

test('B-185 cosmeticsHtml: gesperrter Schalter disabled mit „gesperrt“ im Label, Fortschritt nur bis 6 / 6', () => {
  const html = cosmeticsHtml(cosmeticsView(goldOn([M1])));
  assert.equal((html.match(/role="switch"/g) || []).length, MAP_ORDER.length + 1);
  assert.match(html, new RegExp(`data-key="night:${M0}" aria-checked="false" aria-label="Nacht-Look ${MAPS[M0].name}, gesperrt" disabled`));
  assert.match(html, new RegExp(`data-key="night:${M1}" aria-checked="true" aria-label="Nacht-Look ${MAPS[M1].name}, an">`));
  assert.match(html, /Gold auf 1 \/ 6 Karten/);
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
import { mapSlotHtml, starCounterText, nightmareCardInfo, nmStyleOf, startHeadView, cosPreviewView, NM_NEED } from '../src/screens.js';
import { GOLD_CONDITIONS, NM_STYLE_OF_MAP, NM_ENEMY_STYLE } from '../src/config.js';
import { nightmareWinView } from '../src/screens.js';
import { NM_STYLE_NAME } from '../src/nm-wood.js';
// alle Karten mit drei Sternen außer der letzten; erste Karte Bronze
const threeStars = () => ({
  maps: Object.fromEntries(MAP_ORDER.map((id, i) => [id, { bestWave: MAX_WAVES, stars: i < MAP_ORDER.length - 1 ? 3 : 2 }])),
  nightmare: { [M0]: { bestWave: MAX_WAVES, badge: 1 } },
});

test('B-191/B-245 mapSlotHtml Albtraum: Stil-Schild je Karte, drei Abzeichen, gesperrt mit Hinweis und aria-disabled', () => {
  const p = threeStars();
  const cards = mapCards(p);
  for (const card of cards.filter((c) => c.nightmare)) {
    const html = mapSlotHtml(card, 'nightmare', p);
    assert.match(html, new RegExp(`class="map-style"><i style="background:${NM_ENEMY_STYLE[NM_STYLE_OF_MAP[card.id]].eye}"></i>${NM_STYLE_NAME[card.id]}<`));
    // B-245: Bedingungen stehen nicht mehr in einem Kasten auf der Karte, sondern im Hinweis (Hover/Fokus); Karte startet direkt
    assert.equal((html.match(/class="badge /g) ?? []).length, 3, 'drei Abzeichen statt Sternen');
    assert.match(html, new RegExp(`^<button type="button" class="map-card plq" data-map="${card.id}"`));
    assert.doesNotMatch(html, /aria-disabled|map-cond|map-nightmare/);
  }
  const locked = cards.find((c) => !c.nightmare);
  const html = mapSlotHtml(locked, 'nightmare', p);
  assert.match(html, new RegExp(NM_NEED));
  assert.match(html, /^<button type="button" class="map-card plq"[^>]*aria-disabled="true">/);
  assert.match(html, /class="map-lock"/);
  assert.match(html, new RegExp(`class="map-best">${NM_NEED}<`));
  assert.doesNotMatch(html, /map-badges|map-cond/);
  // Bedingungskasten: nächste Stufe bzw. alles geholt
  assert.deepEqual(nightmareCardInfo(p, M0), { cond: `Gold: ${GOLD_CONDITIONS[M0].label}`, next: 'nächstes: Silber' });
  assert.equal(nightmareCardInfo(p, M1).next, 'nächstes: Bronze');
  p.nightmare[M0].badge = 3;
  assert.equal(nightmareCardInfo(p, M0).next, 'alle Abzeichen geholt');
  assert.equal(nmStyleOf('unbekannt').name, NM_STYLE_NAME.meadow);
});

test('B-191 mapSlotHtml Normal: Bestwert, „Albtraum offen“ bzw. „ab 3 Sternen“, kein Albtraum-Knopf; Kopf und Zähler je Ansicht', () => {
  const p = threeStars();
  const cards = mapCards(p);
  const open = mapSlotHtml(cards[0], 'normal', p);
  assert.match(open, /class="map-best">Beste Welle 20 \/ 20</);
  assert.match(open, /Albtraum offen/);
  assert.doesNotMatch(open, /map-nightmare|map-style/);
  assert.match(mapSlotHtml(cards[cards.length - 1], 'normal', p), /Albtraum ab 3 Sternen/);
  assert.equal(starCounterText(p), `Sterne ${3 * (MAP_ORDER.length - 1) + 2} / ${MAP_ORDER.length * STAR_COUNT}`);
  assert.equal(starCounterText(emptyProgress()), `Sterne 0 / ${MAP_ORDER.length * STAR_COUNT}`);
  assert.equal(startHeadView('nightmare').title, 'Albtraum');
  assert.equal(startHeadView('normal').title, 'Wähle deine Karte');
});

test('B-191 cosmeticsHtml: Unterzeile mit Stilname (frei) bzw. eigener Stufe (gesperrt), Zustandswort; Vorschau-Daten je Zeile', () => {
  const p = goldOn([M1]);
  p.nightmare[M0] = { bestWave: MAX_WAVES, badge: 2 };
  const view = cosmeticsView(p);
  const html = cosmeticsHtml(view);
  assert.match(html, new RegExp(`Frei · Stil ${NM_STYLE_NAME[M1]}`));
  assert.match(html, new RegExp(`${COS_LOCKED_NIGHT} \\(du: Silber\\)`));
  assert.match(html, new RegExp(`${COS_LOCKED_NIGHT} \\(du: kein Abzeichen\\)`));
  assert.match(html, /class="cos-state">An</);
  assert.equal((html.match(/class="cos-state">Gesperrt</g) || []).length, MAP_ORDER.length, 'vier Karten und goldene Türme gesperrt');
  const r1 = view.night.find((r) => r.mapId === M1);
  assert.deepEqual([r1.state, r1.style, r1.tier], ['An', NM_STYLE_NAME[M1], 3]);
  // Vorschau: Karte bzw. goldene Türme, Freischalt-Kasten mit den Bedingungen und der eigenen Stufe
  const v0 = cosPreviewView(view, `night:${M0}`);
  assert.deepEqual([v0.kind, v0.title, v0.state, v0.unlocked], ['night', `Vorschau: ${MAPS[M0].name}`, 'Gesperrt', false]);
  assert.match(v0.unlockText, /Du hast: Silber\.$/);
  assert.equal(v0.nightLabel, `Nacht-Look · ${NM_STYLE_NAME[M0]}`);
  const vg = cosPreviewView(view, 'gold');
  assert.deepEqual([vg.kind, vg.state], ['gold', 'Gesperrt']);
  assert.match(vg.unlockText, /Gold auf 1 \/ 6 Karten/);
  assert.equal(cosPreviewView(view, 'quatsch').key, `night:${M0}`, 'unbekannt: erste Zeile');
});

// ---------- B-192: Sieg und Niederlage im Albtraum ----------
import { nightmareLoseView, NM_TIPS, loseRingSvg } from '../src/screens.js';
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
import { endlessCards, endlessCounterText, endlessResultLines, ENDLESS_LOCKED, confirmLeaveText, tileHtml as endlessTile, mapSlotHtml as endlessSlot, cardTap as endlessTap } from '../src/screens.js';

test('B-235 endlessCards: gesperrt ohne Sieg, offen nach Sieg, Rekord mit Wiederholung, Fortsetzen nur mit Lauf', () => {
  const [A, B, C] = MAP_ORDER;
  const p = emptyProgress();
  p.maps[A] = { bestWave: MAX_WAVES, stars: 2 };
  p.maps[B] = { bestWave: MAX_WAVES, stars: 1 };
  p.maps[C] = { bestWave: 12, stars: 0 }; // verloren: bleibt gesperrt
  p.endless = { [B]: { bestWave: 34, retried: true } };
  const cards = endlessCards(p, { [A]: 7, [C]: 5 });
  const [a, b, c] = cards;
  assert.equal(cards.length, MAP_ORDER.length);
  assert.deepEqual([a.open, a.line, a.resumeWave], [true, 'Noch nicht gespielt', 7]);
  assert.deepEqual([b.open, b.bestWave, b.retried, b.line, b.resumeWave], [true, 34, true, 'Rekord: Welle 34 (mit Wiederholung)', 0]);
  assert.deepEqual([c.open, c.line, c.resumeWave], [false, ENDLESS_LOCKED, 0]);
  assert.equal(ENDLESS_LOCKED, 'Gewinne die Karte erst im Normalmodus');
  assert.match(c.label, /gesperrt/);
  // Testseite: alle offen
  assert.ok(endlessCards(emptyProgress(), {}, { allOpen: true }).every((x) => x.open));
  // kaputte Lauf-Angaben zählen als kein Lauf
  assert.equal(endlessCards(p, { [A]: 'x' })[0].resumeWave, 0);
});

test('B-235/B-245 Kartenreihe Endlos: Karte mit Rekord bzw. „Weiter ab Welle n“, Knopf „neuer Lauf“ nur mit Lauf, gesperrt mit Hinweis', () => {
  const p = emptyProgress();
  p.maps[MAP_ORDER[0]] = { bestWave: MAX_WAVES, stars: 3 };
  p.endless = { [MAP_ORDER[0]]: { bestWave: 9, retried: true } };
  const [withRun, locked] = endlessCards(p, { [MAP_ORDER[0]]: 4 });
  // Karte mit gespeichertem Lauf: „Weiter ab Welle 4“, daneben (Geschwister) der runde Knopf „neuer Lauf“
  const t = endlessTile(withRun, 'endless', p);
  assert.match(t, /^<button type="button" class="map-card plq" data-map="[^"]+" aria-label="[^"]*gespeicherter Lauf bei Welle 4">/);
  assert.match(t, /class="map-best">Weiter ab Welle 4</);
  assert.doesNotMatch(t, /map-run|map-play|map-stars/);
  const slot = endlessSlot(withRun, 'endless', p);
  assert.match(slot, /<\/button><button type="button" class="map-run new" data-map="[^"]+" data-run="new" aria-label="[^"]+: neuen Endlos-Lauf starten">/);
  assert.doesNotMatch(slot, /data-run="resume"/, 'Fortsetzen ist die Karte selbst');
  // ohne Lauf: Rekord kurz, kein Knopf „neuer Lauf“
  const freshCard = endlessCards(p, {})[0];
  assert.match(endlessTile(freshCard, 'endless', p), /class="map-best">Rekord: Welle 9</);
  assert.doesNotMatch(endlessSlot(freshCard, 'endless', p), /map-run/);
  // gesperrt: aria-disabled, kurze Zeile, Grund im Namen, kein Knopf
  const tl = endlessSlot(locked, 'endless', p);
  assert.match(tl, /aria-disabled="true"/);
  assert.doesNotMatch(tl, / disabled[ >]/);
  assert.match(tl, /class="map-best">Normal-Sieg nötig</);
  assert.match(tl, /aria-label="[^"]*Gewinne die Karte erst im Normalmodus"/);
  assert.match(tl, /class="map-lock"/);
  assert.doesNotMatch(tl, /map-run/);
  // Tipp: gesperrte Karte tut nichts, offene startet sofort
  assert.equal(endlessTap(locked, 'endless'), 'none');
  assert.equal(endlessTap(withRun, 'endless'), 'start');
  assert.equal(endlessTap(freshCard, 'endless'), 'start');
});

test('confirmLeaveText: Endlos-Lauf bleibt bis zum letzten Wellenende gespeichert', () => {
  assert.match(confirmLeaveText('endless'), /bis zum Ende der letzten Welle gespeichert/);
  assert.doesNotMatch(confirmLeaveText('endless'), /verloren/);
  assert.equal(confirmLeaveText('normal'), 'Das laufende Spiel geht dabei verloren. Neue Karte starten?');
  assert.equal(confirmLeaveText('nightmare'), confirmLeaveText('normal'));
});

test('B-235 Endlos-Ansicht hat alle sechs Karten inklusive Nachtfriedhof', () => {
  const cards = endlessCards(emptyProgress(), {}, { allOpen: true });
  assert.equal(cards.length, 6);
  assert.ok(cards.some((c) => c.id === 'graveyard' && c.name === MAPS.graveyard.name));
  for (const c of cards) assert.match(endlessSlot(c, 'endless', emptyProgress()), new RegExp(`class="map-name">${c.name}<`));
});

test('B-235 Kopf, Zähler und Endzeilen der Endlos-Ansicht', () => {
  assert.deepEqual(startHeadView('endless'), { title: 'Endlos', sub: 'Wie weit kommst du?' });
  const p = emptyProgress();
  assert.equal(endlessCounterText(p), 'Rekord 0');
  p.endless = { [MAP_ORDER[0]]: { bestWave: 12 }, [MAP_ORDER[1]]: { bestWave: 30 } };
  assert.equal(endlessCounterText(p), 'Rekord 30');
  assert.deepEqual(endlessResultLines({ bestWave: 10 }, { bestWave: 14 }), ['Rekord: Welle 14', 'Neuer Rekord!']);
  assert.deepEqual(endlessResultLines({ bestWave: 20 }, { bestWave: 20, retried: true }), ['Rekord: Welle 20 (mit Wiederholung)']);
});

// ---------- B-245: Kartenreihe (Seiten, Klick startet, Wischen, Karte) ----------
import { tileHtml, pageCount, pageOf, cardTap, swipeDir, moveFocus as moveFocusPages } from '../src/screens.js';
import { SCREENS } from '../src/config.js';
test('B-245 pageCount/pageOf: je Seite SCREENS.pageSize (5) Karten', () => {
  assert.equal(SCREENS.pageSize, 5);
  assert.deepEqual([1, 5, 6, 10, 11, 15].map(pageCount), [1, 1, 2, 2, 3, 3]);
  assert.equal(pageCount(0), 1, 'mindestens eine Seite');
  assert.deepEqual([0, 1, 2, 3, 4, 5, 9, 10].map(pageOf), [0, 0, 0, 0, 0, 1, 1, 2]);
});
test('B-245 cardTap: offene Karte startet sofort, gesperrte (Normal oder Albtraum) tut nichts', () => {
  const cards = mapCards(threeStars());
  const [a, b] = cards;
  const last = cards[cards.length - 1]; // 2 Sterne: Normal offen, Albtraum gesperrt
  assert.equal(cardTap(a, 'normal'), 'start');
  assert.equal(cardTap(b, 'normal'), 'start');
  assert.equal(cardTap(a, 'nightmare'), 'start');
  assert.equal(cardTap(last, 'nightmare'), 'none', 'Albtraum gesperrt: nicht startbar');
  assert.equal(cardTap(last, 'normal'), 'start');
  const fresh = mapCards(emptyProgress());
  assert.equal(cardTap(fresh[0], 'normal'), 'start');
  assert.equal(cardTap(fresh[1], 'normal'), 'none', 'gesperrt');
});
test('B-245 swipeDir: nach links wischen = nächste Seite, zu kurz oder eher senkrecht = nichts', () => {
  assert.equal(SCREENS.swipeMin, 40);
  assert.equal(swipeDir(-60, 10), 1);
  assert.equal(swipeDir(60, -10), -1);
  assert.equal(swipeDir(30, 0), 0, 'zu kurz');
  assert.equal(swipeDir(-39, 0), 0);
  assert.equal(swipeDir(-40, 0), 1, 'genau swipeMin');
  assert.equal(swipeDir(50, 80), 0, 'eher senkrecht');
  assert.equal(swipeDir(-50, 50), 0, 'gleich: kein Blättern');
});
test('B-245 Pfeil rechts springt über die Seitengrenze zur nächsten spielbaren Karte, gesperrte werden übersprungen', () => {
  const open = mapCards(emptyProgress(), { allOpen: true });
  const ids = open.map((c) => c.id);
  const n = SCREENS.pageSize;
  const to = moveFocusPages(open, ids[n - 1], 1);
  assert.equal(to, ids[n], 'erste Karte der nächsten Seite');
  assert.equal(pageOf(ids.indexOf(to)), 1);
  assert.equal(moveFocusPages(open, ids[n], -1), ids[n - 1]);
  // Albtraum: gesperrte letzte Karte wird übersprungen, am Rand bleibt die Wahl
  const nmCards = mapCards(threeStars()).map((c) => ({ ...c, open: c.nightmare }));
  const lastOpen = nmCards.filter((c) => c.open).at(-1).id;
  assert.equal(moveFocusPages(nmCards, lastOpen, 1), lastOpen);
});
test('B-245 tileHtml: Karte mit Sternen 28, Bestwert und Albtraum-Pille bzw. Stil-Schild und Abzeichen 28; gesperrt Normal disabled, Albtraum aria-disabled', () => {
  const p = threeStars();
  const cards = mapCards(p);
  const last = cards[cards.length - 1];
  // Normal: Sterne 28 unter dem Namen, Bestwert, Pille „Albtraum offen“, kein Knopf in der Karte, kein aria-pressed (Klick startet)
  const t = tileHtml(cards[0], 'normal', p);
  assert.match(t, /^<button type="button" class="map-card plq" data-map="[^"]+" aria-label="[^"]+">/);
  assert.match(t, /class="map-name">[^<]+<\/span><span class="map-stars"><svg width="28"/);
  assert.equal((t.match(/<svg width="28"/g) ?? []).length, STAR_COUNT);
  assert.match(t, /class="map-best">Beste Welle 20 \/ 20</);
  assert.match(t, /class="map-nm-open"/);
  assert.doesNotMatch(t, /map-play|map-nightmare|map-badges|aria-pressed|map-style/);
  assert.match(tileHtml(last, 'normal', p), /class="map-nm-locked">Albtraum ab 3 Sternen/);
  // Albtraum: Stil-Schild, drei Abzeichen 28, Zeile; gesperrt aria-disabled statt disabled, Schloss, „3 Sterne nötig“
  const tn = tileHtml(cards[0], 'nightmare', p);
  assert.equal((tn.match(/class="badge /g) ?? []).length, 3);
  assert.match(tn, /width="28"/);
  assert.match(tn, /class="map-style"/);
  assert.doesNotMatch(tn, /map-nm-open|map-nm-locked/);
  const tl = tileHtml(last, 'nightmare', p);
  assert.match(tl, /aria-disabled="true"/);
  assert.doesNotMatch(tl, / disabled[ >]/);
  assert.match(tl, /class="map-lock"/);
  assert.match(tl, new RegExp(`class="map-best">${NM_NEED}<`));
  // Normal gesperrt: disabled, Schloss, „Gewinne erst …“, keine Pille
  const fresh = mapCards(emptyProgress());
  const tf = tileHtml(fresh[1], 'normal', emptyProgress());
  assert.match(tf, / disabled>/, 'Normal gesperrt bleibt disabled');
  assert.match(tf, /class="map-lock"/);
  assert.match(tf, /class="map-best">Gewinne erst /);
  assert.doesNotMatch(tf, /map-nm-open|map-nm-locked/);
});

// ---------- B-237: Endlos-Meilensteine in Kachel, Tafel, Zähler und Endzeilen ----------
import { endlessMilestoneText } from '../src/screens.js';
test('B-237/B-245 Endlos-Karte zeigt Endlos-Abzeichen und das nächste Ziel', () => {
  const p = emptyProgress();
  const [A, B] = MAP_ORDER;
  p.maps[A] = { bestWave: MAX_WAVES, stars: 3 };
  p.maps[B] = { bestWave: MAX_WAVES, stars: 1 };
  p.endless = { [A]: { bestWave: 55, badge: 2 }, [B]: { bestWave: 10 } };
  const [withBadge, none] = endlessCards(p, {});
  assert.equal(withBadge.goal, 'Nächstes Ziel: Welle 75');
  assert.match(withBadge.label, /Abzeichen Silber, Nächstes Ziel: Welle 75/);
  assert.equal(none.goal, 'Nächstes Ziel: Welle 25');
  // Karte: Mini-Abzeichen nur mit Abzeichen (zwei erreicht, eines offen), mit Namen
  const t = endlessTile(withBadge, 'endless', p);
  assert.match(t, /class="map-stars map-minibadges"/);
  assert.equal((t.match(/class="badge t\d/g) ?? []).length, 2);
  assert.equal((t.match(/class="badge open/g) ?? []).length, 1);
  assert.doesNotMatch(endlessTile(none, 'endless', p), /map-stars/);
  assert.match(t, /aria-label="Bronze: Welle 25"/);
  assert.match(t, /aria-label="Gold: Welle 75, offen"/);
  // Karte: nächstes Ziel, auch ohne Abzeichen
  assert.match(t, /class="map-goal">Nächstes Ziel: Welle 75</);
  assert.match(endlessTile(none, 'endless', p), /map-goal">Nächstes Ziel: Welle 25</);
  p.endless[A].badge = 3;
  assert.match(endlessTile(endlessCards(p, {})[0], 'endless', p), /map-goal">Alle Meilensteine geschafft</);
  // gesperrt: keine Abzeichen, kein Ziel
  const locked = endlessCards(p, {})[2];
  assert.equal(locked.open, false);
  assert.doesNotMatch(endlessSlot(locked, 'endless', p), /map-minibadges|map-goal/);
});

test('B-237 Zähler, Meilenstein-Moment und Endzeilen mit Endlos-Abzeichen', () => {
  const p = emptyProgress();
  p.endless = { [MAP_ORDER[0]]: { bestWave: 52, badge: 2 }, [MAP_ORDER[1]]: { bestWave: 30, badge: 1 } };
  assert.equal(endlessCounterText(p), 'Rekord 52 · Abzeichen 3');
  assert.equal(endlessMilestoneText(1), 'Meilenstein: Welle 25 – Bronze!');
  assert.equal(endlessMilestoneText(3), 'Meilenstein: Welle 75 – Gold!');
  assert.deepEqual(endlessResultLines({ bestWave: 20 }, { bestWave: 52, badge: 2 }),
    ['Rekord: Welle 52', 'Neuer Rekord!', 'Neues Abzeichen: Bronze (Welle 25)', 'Neues Abzeichen: Silber (Welle 50)']);
  assert.deepEqual(endlessResultLines({ bestWave: 60, badge: 2 }, { bestWave: 60, badge: 2 }), ['Rekord: Welle 60']);
});

// Tester-Fund PR #164: Handy quer zeigt Kurztexte (data-short), damit die Wellenzahl nicht mit … abgeschnitten wird
test('B-237 Endlos-Karte: Kurztexte für Handy quer mit Wellenzahl, langer Text bleibt', () => {
  const p = emptyProgress();
  const [A] = MAP_ORDER;
  p.maps[A] = { bestWave: MAX_WAVES, stars: 3 };
  p.endless = { [A]: { bestWave: 52, badge: 2 } };
  const card = endlessCards(p, { [A]: 53 })[0];
  assert.equal(card.goalShort, 'Ziel: Welle 75');
  const t = endlessTile(card, 'endless', p);
  assert.match(t, /data-short="Ab Welle 53" class="map-best">Weiter ab Welle 53</);
  assert.match(t, /data-short="Ziel: Welle 75" class="map-goal">Nächstes Ziel: Welle 75</);
  // ohne Lauf: Rekordzeile ohne Kurztext; alle Meilensteine: kurzer Abschluss
  p.endless[A].badge = 3;
  const done = endlessCards(p, {})[0];
  assert.equal(done.goalShort, 'Alle Ziele geschafft');
  assert.match(endlessTile(done, 'endless', p), /<span class="map-best">Rekord: Welle 52</);
});

// ---------- B-253a Kartenblatt: bookView, tabView, MAP_INFO ----------
import { bookView, tabView, MAP_INFO, ENDLESS_NEED, badgeConditions, endlessCards as eCards, mapCards as mCards } from '../src/screens.js';

test('B-253 MAP_INFO: jede Karte aus MAP_ORDER hat Beschreibung und zwei Merkmale', () => {
  for (const id of MAP_ORDER) {
    assert.ok(MAP_INFO[id]?.desc.length > 20, id);
    assert.equal(MAP_INFO[id].facts.length, 2, id);
  }
});

test('B-253 bookView Normal offen: Status, Kasten je Sternzahl, drei Ziele, Spielen', () => {
  const [A, B] = MAP_ORDER;
  const p = emptyProgress();
  let v = bookView(mCards(p)[0], 'normal', p);
  assert.equal(v.status, 'Noch nicht gespielt');
  assert.deepEqual([v.next, v.nextSub], [`Welle ${MAX_WAVES} schaffen`, `Ein Sieg öffnet ${MAPS[B].name}`]);
  assert.deepEqual(v.goals.map((g) => g.text), [`Welle ${MAX_WAVES} schaffen`, 'mit mindestens 5 von 10 Leben', 'ohne ein Leben zu verlieren']);
  assert.ok(v.goals.every((g) => !g.done));
  assert.deepEqual(v.primary, { kind: 'play', text: 'Spielen', short: 'Spielen', target: A });
  assert.deepEqual(v.ribbon, { text: 'Albtraum öffnet mit 3 Sternen', switchTo: null });
  p.maps[A] = { bestWave: MAX_WAVES, stars: 1 };
  v = bookView(mCards(p)[0], 'normal', p);
  assert.equal(v.status, `Beste Welle ${MAX_WAVES} / ${MAX_WAVES} · 1 von 3 Sternen`);
  assert.equal(v.next, '2. Stern: mit 5 Leben gewinnen');
  assert.deepEqual(v.goals.map((g) => g.done), [true, false, false]);
  p.maps[A].stars = 2;
  assert.deepEqual([bookView(mCards(p)[0], 'normal', p).next, bookView(mCards(p)[0], 'normal', p).nextSub], ['3. Stern: ohne Lebensverlust', 'Öffnet den Albtraum']);
  p.maps[A].stars = 3;
  v = bookView(mCards(p)[0], 'normal', p);
  assert.equal(v.status, `Beste Welle ${MAX_WAVES} / ${MAX_WAVES} · alle 3 Sterne`);
  assert.equal(v.next, 'Albtraum-Bronze holen');
  assert.deepEqual(v.ribbon, { text: 'Albtraum offen auf 1 Karte', switchTo: 'nightmare' });
});

test('B-253 bookView Normal gesperrt: Goldknopf wählt den Vorgänger', () => {
  const [A, B] = MAP_ORDER;
  const p = { maps: { [A]: { bestWave: 12, stars: 0 } } };
  const v = bookView(mCards(p)[1], 'normal', p);
  assert.equal(v.status, 'Noch gesperrt');
  assert.deepEqual([v.next, v.nextSub], [`Gewinne ${MAPS[A].name}`, `Dort ist deine beste Welle 12 / ${MAX_WAVES}.`]);
  assert.equal(v.hint, `Spielen geht nach dem Sieg auf ${MAPS[A].name}.`);
  assert.deepEqual(v.primary, { kind: 'goto', text: `Zu ${MAPS[A].name}`, short: `Zu ${MAPS[A].name}`, target: A });
  assert.equal(v.name, MAPS[B].name);
  assert.ok(v.goals.every((g) => !g.done));
});

test('B-253 bookView Albtraum: offen mit Abzeichen-Zielen, gesperrt wechselt zu Normal', () => {
  const [A] = MAP_ORDER;
  const p = emptyProgress();
  p.maps[A] = { bestWave: MAX_WAVES, stars: 2 };
  let v = bookView(mCards(p)[0], 'nightmare', p);
  assert.equal(v.status, 'Albtraum gesperrt');
  assert.deepEqual([v.next, v.nextSub], ['3 Sterne im Normalmodus', `Du hast 2 von 3 Sternen auf ${MAPS[A].name}.`]);
  assert.deepEqual(v.primary, { kind: 'mode', text: 'Zu Normal wechseln', short: 'Zu Normal wechseln', target: 'normal' });
  p.maps[A].stars = 3;
  p.nightmare = { [A]: { bestWave: MAX_WAVES, badge: 2 } };
  v = bookView(mCards(p)[0], 'nightmare', p);
  assert.equal(v.status, `Beste Welle ${MAX_WAVES} / ${MAX_WAVES} · Silber erreicht`);
  assert.equal(v.next, 'Gold-Abzeichen');
  assert.equal(v.nextSub, `Ohne Lebensverlust und ${badgeConditions(A)[2]}.`);
  assert.deepEqual(v.goals.map((g) => g.done), [true, true, false]);
  assert.equal(v.goals[2].text, `Gold: ${badgeConditions(A)[2]}`);
  assert.deepEqual([v.primary.kind, v.primary.text, v.primary.target], ['play', 'Albtraum spielen', A]);
  assert.equal(v.ribbon.text, 'Endlos offen auf 1 Karte');
});

test('B-253 bookView Endlos: mit Lauf Fortsetzen + Neuer Lauf, ohne Lauf starten, gesperrt zu Normal', () => {
  const [A, B] = MAP_ORDER;
  const p = emptyProgress();
  p.maps[A] = { bestWave: MAX_WAVES, stars: 1 };
  p.endless = { [A]: { bestWave: 30, badge: 1 } };
  let v = bookView(eCards(p, { [A]: 31 })[0], 'endless', p);
  assert.deepEqual(v.primary, { kind: 'play', text: 'Fortsetzen (Welle 31)', short: 'Weiter (31)', target: A });
  assert.deepEqual([v.second.text, v.second.short], ['Neuer Lauf', 'Neu']);
  assert.equal(v.status, 'Rekord Welle 30 · Bronze');
  assert.deepEqual([v.next, v.nextSub], ['Silber-Abzeichen bei Welle 50', 'Noch 20 Wellen über deinem Rekord.']);
  assert.deepEqual(v.goals.map((g) => g.done), [true, false, false]);
  assert.equal(v.ribbon.text, 'Meilensteine 25 · 50 · 75');
  // Karte ohne resumeWave: Lauf aus runs
  assert.equal(bookView({ id: A, name: MAPS[A].name, open: true }, 'endless', p, { [A]: 31 }).primary.short, 'Weiter (31)');
  v = bookView(eCards(p)[0], 'endless', p);
  assert.equal(v.primary.text, 'Endlos starten');
  assert.equal(v.second, undefined);
  v = bookView(eCards(p)[1], 'endless', p);
  assert.equal(v.name, MAPS[B].name);
  assert.deepEqual([v.status, v.next], [ENDLESS_NEED, 'Erst Normal gewinnen']);
  assert.deepEqual([v.primary.kind, v.primary.text, v.primary.target], ['mode', 'Zu Normal wechseln', 'normal']);
});

test('B-253 tabView: Nebenzeile und gesperrt je Modus', () => {
  const [A, B] = MAP_ORDER;
  const p = emptyProgress();
  assert.deepEqual(tabView(mCards(p)[0], 'normal'), { id: A, name: MAPS[A].name, sub: 'Noch nicht gespielt', locked: false });
  assert.equal(tabView(mCards(p)[1], 'normal').locked, true);
  p.maps[A] = { bestWave: MAX_WAVES, stars: 2 };
  assert.equal(tabView(mCards(p)[0], 'normal').sub, '2 von 3 Sternen');
  assert.deepEqual([tabView(mCards(p)[0], 'nightmare', p).sub, tabView(mCards(p)[0], 'nightmare', p).locked], [NM_NEED, true]);
  p.maps[A].stars = 3;
  p.nightmare = { [A]: { bestWave: 9 } };
  assert.deepEqual([tabView(mCards(p)[0], 'nightmare', p).sub, tabView(mCards(p)[0], 'nightmare', p).locked], [`Beste Welle 9 / ${MAX_WAVES}`, false]);
  p.endless = { [A]: { bestWave: 44 } };
  assert.equal(tabView(eCards(p)[0], 'endless').sub, 'Rekord Welle 44');
  assert.deepEqual([tabView(eCards(p)[1], 'endless').sub, tabView(eCards(p)[1], 'endless').locked, tabView(eCards(p)[1], 'endless').id], ['Erst Normal gewinnen', true, B]);
});
