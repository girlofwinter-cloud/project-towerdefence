// Startbildschirm mit Kartenkarten und Spielende-Plakette (Stil 1, C5).
// Reine Funktionen (mapCards, endView, starSvg) sind in Node testbar; mountStartScreen braucht das DOM
// und wird nur von main.js aufgerufen. Fortschritt wird hier nur gelesen, nie gespeichert.
import { MAPS, MAX_WAVES, ENDLESS, STAR_LIVES_SHARE, START_LIVES, VIEW_WIDTH, VIEW_HEIGHT, FRAME_MARGIN, SCREENS, MAP_BOOKS, MAP_BOOK_MAX, SHELF, XMAS_PROMO, BADGE_TIERS, GOLD_CONDITIONS, COSMETICS, TOWER_TYPES } from './config.js';
import { skinSet } from './skins.js';
import { xmasPromoState, xmasDefsHtml, xmasShelfHtml, xmasPillHtml, xmasRibbonHtml, xmasRowLabel, XMAS_MEDAL_SVG } from './xmas-promo.js'; // B-306
import { NM_WOOD_OF_MAP } from './nm-wood.js';
import { MAP_ORDER, NIGHTMARE_MAP_ORDER, ENDLESS_MAP_ORDER, mapProgress, isUnlocked, bookIndexOf, chainNext, isBookUnlocked, missingForBook, isMapOpen, isNightmareUnlocked, nightmareProgress, badgeCount, BADGE_MAX, endlessProgress, endlessUnlocked, endlessBadgeCount, nextEndlessMilestone } from './progress.js';
import { isGoldTowersUnlocked, isNightUnlocked, goldMapsProgress, nightLookChosen, goldTowersChosen, setNightLook, setGoldTowers } from './cosmetics.js';
import { badgeSvg, HORN_L, HORN_R, FACE, EYE_L, EYE_R } from './badge-art.js';
import { createGame } from './game.js';
import { drawTowerFigure, towerFootY } from './render-towers.js';
import { buildPaintedSvg, rasterizePainted, paletteFor } from './render-painted.js';
import { rasterizeSceneThumb, sceneGround, sceneFor } from './painted-pirates.js'; // B-289: Karten mit fertiger Szene-SVG

export const STAR_COUNT = STAR_LIVES_SHARE.length;

// Wert einer Option der Kartenauswahl im Band: 'meadow' (Normal) bzw. 'meadow:nightmare' (Albtraum).
export const mapSelectValue = (mapId, mode = 'normal') => (mode === 'nightmare' ? `${mapId}:nightmare` : mapId);
export function parseMapSelectValue(value) {
  const [mapId, m] = String(value).split(':');
  return { mapId, mode: m === 'nightmare' ? 'nightmare' : 'normal' };
}
// Optionen der Kartenauswahl im Band. testMode: zusätzlich je Karte eine Albtraum-Variante.
export function mapSelectOptions({ testMode = false } = {}) {
  const ids = Object.keys(MAPS);
  const opts = ids.map((mapId) => ({ value: mapId, mapId, mode: 'normal' }));
  if (testMode) for (const mapId of NIGHTMARE_MAP_ORDER) opts.push({ value: mapSelectValue(mapId, 'nightmare'), mapId, mode: 'nightmare' });
  return opts;
}

// Kapitel-Freischaltung (05.12.): Bedingung für ein gesperrtes Kapitel (bookIndex ab 0)
export const chapterUnlockText = (bookIndex) => `Öffnet mit 1 Stern auf jeder Karte in Kapitel ${bookIndex}`;
export const chapterNeed = (bookIndex) => `Hol in Kapitel ${bookIndex} auf jeder Karte einen Stern`;

// Daten je Kartenkarte in MAP_ORDER. allOpen: Testseite (alle Karten offen, auch Albtraum).
// mapsOpen: alle normalen Karten wählbar (ALL_MAPS_OPEN), Albtraum bleibt an die Sterne gebunden.
export function mapCards(progress, { allOpen = false, mapsOpen = false } = {}) {
  return MAP_ORDER.map((id, i) => {
    const name = MAPS[id].name;
    const open = allOpen || isMapOpen(progress, id, mapsOpen);
    const { bestWave, stars } = mapProgress(progress, id);
    const lockedBy = open ? null : chapterNeed(bookIndexOf(id));
    const best = bestWave > 0 ? `Beste Welle ${bestWave} / ${MAX_WAVES}` : 'Noch nicht gespielt';
    const line = open ? best : lockedBy;
    const label = open
      ? `${name}, ${stars} von ${STAR_COUNT} Sternen, ${bestWave > 0 ? `beste Welle ${bestWave}` : 'noch nicht gespielt'}`
      : `${name}, gesperrt: ${lockedBy}`;
    const nightmare = open && NIGHTMARE_MAP_ORDER.includes(id) && (allOpen || isNightmareUnlocked(progress, id)); // B-182: Knopf „Albtraum“ (B-266: nicht auf Karten ohne Albtraum)
    return { id, name, open, stars, bestWave, line, label, nightmare };
  });
}

// B-235: Daten je Kartenkarte in der Endlos-Ansicht. runs = { [mapId]: Welle des gespeicherten Laufs } (hasRun, 0 = keiner).
// open: Karte im Normalmodus gewonnen (allOpen: Testseite); resumeWave > 0: Knopf „Fortsetzen“.
export const ENDLESS_LOCKED = 'Gewinne die Karte erst im Normalmodus';
export function endlessCards(progress, runs = {}, { allOpen = false } = {}) {
  return ENDLESS_MAP_ORDER.map((id) => { // B-266: ohne Karten, die (noch) nicht im Endlos-Modus laufen
    const name = MAPS[id].name;
    const open = allOpen || endlessUnlocked(progress, id);
    const { bestWave, retried = false, badge = 0 } = endlessProgress(progress, id);
    const next = nextEndlessMilestone(progress, id); // B-237: nächster Meilenstein (null = alle geschafft)
    const goal = next ? `Nächstes Ziel: Welle ${next}` : 'Alle Meilensteine geschafft';
    const goalShort = next ? `Ziel: Welle ${next}` : 'Alle Ziele geschafft'; // Handy quer: Kurztext, Wellenzahl bleibt sichtbar
    const resumeWave = open && Number.isInteger(runs[id]) && runs[id] > 0 ? runs[id] : 0;
    const record = bestWave > 0 ? `Rekord: Welle ${bestWave}${retried ? ' (mit Wiederholung)' : ''}` : 'Noch nicht gespielt';
    const line = open ? record : ENDLESS_LOCKED;
    const badgeText = badge > 0 ? `, Abzeichen ${BADGE_TIERS[badge - 1]}` : '';
    const label = open
      ? `${name} endlos, ${record}${badgeText}, ${goal}${resumeWave > 0 ? `, gespeicherter Lauf bei Welle ${resumeWave}` : ''}`
      : `${name} endlos, gesperrt: ${ENDLESS_LOCKED}`;
    return { id, name, open, bestWave, retried, resumeWave, line, label, badge, goal, goalShort };
  });
}
// Rückfrage beim Verlassen eines laufenden Spiels über die Kartenauswahl; im Endlos-Modus ist der Lauf bis zum
// letzten Wellenende gespeichert und lässt sich fortsetzen.
export function confirmLeaveText(mode) {
  return mode === 'endless'
    ? 'Dein Endlos-Lauf ist bis zum Ende der letzten Welle gespeichert und lässt sich fortsetzen. Neue Karte starten?'
    : 'Das laufende Spiel geht dabei verloren. Neue Karte starten?';
}
// B-235: Zähler im Kopf der Endlos-Ansicht (höchster Rekord über alle Karten);
// B-237: mit Endlos-Abzeichen zusätzlich deren Zahl („Rekord 30 · Abzeichen 2“)
export function endlessCounterText(progress) {
  const n = endlessBadgeCount(progress);
  return `Rekord ${Math.max(0, ...ENDLESS_MAP_ORDER.map((id) => endlessProgress(progress, id).bestWave))}${n > 0 ? ` · Abzeichen ${n}` : ''}`;
}
// B-237: höchste Endlos-Abzeichen-Stufe über alle Karten (0 = keins)
export function endlessBestTier(progress) {
  return Math.max(0, ...ENDLESS_MAP_ORDER.map((id) => endlessProgress(progress, id).badge ?? 0));
}
// B-237: Kurzer Moment im Spiel beim Erreichen eines Meilensteins (tier 1..3)
export function endlessMilestoneText(tier) {
  return `Meilenstein: Welle ${ENDLESS.milestones[tier - 1]} – ${BADGE_TIERS[tier - 1]}!`;
}
// B-235: Zeilen am Ende eines Endlos-Laufs; before = Rekord vor dem Lauf, after = Stand danach (endlessProgress).
// B-237: before.badge = Abzeichen zu Laufbeginn; jede im Lauf neu erreichte Stufe bekommt eine Zeile.
export function endlessResultLines(before, after) {
  const lines = [`Rekord: Welle ${after.bestWave}${after.retried ? ' (mit Wiederholung)' : ''}`];
  if (after.bestWave > before.bestWave) lines.push('Neuer Rekord!');
  for (let t = (before.badge ?? 0) + 1; t <= (after.badge ?? 0); t++) {
    lines.push(`Neues Abzeichen: ${BADGE_TIERS[t - 1]} (Welle ${ENDLESS.milestones[t - 1]})`);
  }
  return lines;
}

// ---------- B-184: Albtraum-Abzeichen in Kartenauswahl und Siegbildschirm ----------
// Bedingungen der drei Stufen einer Karte (Bronze, Silber, Gold).
export function badgeConditions(mapId) {
  return [`Welle ${MAX_WAVES} im Albtraum`, 'ohne Lebensverlust', GOLD_CONDITIONS[mapId]?.label ?? ''];
}
// Drei Slots einer Karte: Stufe, erreicht ja/nein, zugänglicher Name (z. B. „Gold: ohne Fähigkeiten, offen“).
export function badgeSlots(progress, mapId) {
  const have = nightmareProgress(progress, mapId).badge ?? 0;
  const cond = badgeConditions(mapId);
  return BADGE_TIERS.map((name, i) => ({ tier: i + 1, reached: have > i, label: `${name}: ${cond[i]}${have > i ? '' : ', offen'}` }));
}
// Zähler im Kopf der Kartenauswahl (jede Stufe zählt, Gold auf einer Karte = 3)
export function badgeCounterText(progress) {
  return `Abzeichen ${badgeCount(progress)} / ${BADGE_MAX}`;
}
// B-191: Zähler im Normalmodus (Sterne über alle Karten)
export function starCounterText(progress) {
  const n = MAP_ORDER.reduce((sum, id) => sum + mapProgress(progress, id).stars, 0);
  return `Sterne ${n} / ${MAP_ORDER.length * STAR_COUNT}`;
}
// B-191: Bedingungskasten einer Albtraum-Karte (Gold-Bedingung und nächste offene Stufe)
// Siegbildschirm im Albtraum. res = Rückgabe von recordResult (mit newBadge), progress = Stand danach.
// tier = höchstes neue Abzeichen dieses Spiels, sonst die vorhandene höchste Stufe; fly nur bei neuem Abzeichen;
// reward nur, wenn Gold neu erreicht wurde (Nacht-Look der Karte, beim letzten Gold die goldenen Türme). null = kein Albtraum-Sieg.
export function nightmareWinView(progress, mapId, res = {}) {
  const have = nightmareProgress(progress, mapId).badge ?? 0;
  const fresh = res.newBadge > 0 ? Math.min(BADGE_TIERS.length, res.newBadge) : 0;
  const tier = fresh || have;
  if (!tier || !MAPS[mapId]) return null;
  const name = MAPS[mapId].name;
  let reward = null;
  if (fresh === BADGE_TIERS.length) {
    reward = `Neue Belohnung freigeschaltet: ${isGoldTowersUnlocked(progress) ? COSMETICS.goldTowers.name : `${COSMETICS.night.name} ${name}`}`;
  }
  const cond = badgeConditions(mapId);
  return {
    tier,
    fly: fresh > 0,
    title: `${name} – ${BADGE_TIERS[tier - 1]}-Abzeichen`,
    condition: `${BADGE_TIERS[tier - 1]}: ${cond[tier - 1]}`,
    slots: badgeSlots(progress, mapId),
    reward,
    // B-192: Bedingungsliste (erreicht bis zur gezeigten Stufe) und nächstes Ziel (nur unter Gold)
    conds: BADGE_TIERS.map((t, i) => ({ text: cond[i], tier: t, ok: i < tier })),
    next: tier >= BADGE_TIERS.length ? null : { name: BADGE_TIERS[tier],
      text: tier === 1 ? `Welle ${MAX_WAVES} schaffen, ohne ein Leben zu verlieren.` : `Silber plus: ${cond[2]}.` },
    wood: NM_WOOD_OF_MAP[mapId] ?? 'moss',
  };
}
// B-192: Tipps für den Niederlage-Bildschirm im Albtraum (einer je Niederlage, nach der erreichten Welle)
export const NM_TIPS = [
  'Verbessere wenige Türme kräftig, statt viele schwache zu bauen.',
  'Spar dir eine Fähigkeit für die Boss-Wellen auf.',
  'Frost vor Kanonen: gebremste Gruppen stehen länger im Feuer.',
  'Schau vor jeder Welle in die Vorschau und baue passend.',
  'Baue an Kurven, dort sind Gegner am längsten in Reichweite.',
];
// B-192: Niederlage im Albtraum. run = { wave, lives, maxLives } des Spiels, progress = Stand danach. null = keine bekannte Karte.
export function nightmareLoseView(progress, mapId, run = {}) {
  if (!MAPS[mapId]) return null;
  const wave = Math.max(0, Math.floor(run.wave) || 0);
  const best = nightmareProgress(progress, mapId).bestWave ?? 0;
  return {
    title: `${MAPS[mapId].name} – Welle ${wave} von ${MAX_WAVES}`,
    values: [['Welle', `${wave} / ${MAX_WAVES}`], ['Leben', `${Math.max(0, run.lives ?? 0)} / ${run.maxLives ?? 0}`], ['Bester Lauf', `Welle ${Math.max(best, wave)}`]],
    tip: NM_TIPS[wave % NM_TIPS.length],
    slots: badgeSlots(progress, mapId),
  };
}
// B-192: leerer Ring mit Ogerkopf (Niederlage), Box 100, Augen pulsieren (.nm-pulse)
export function loseRingSvg(size) {
  const head = 'transform="translate(12,12) scale(0.76)"';
  return `<svg class="end-lose-ring" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">`
    + '<circle cx="50" cy="50" r="36" fill="var(--night-card-b)" stroke="var(--muted)" stroke-width="3" stroke-dasharray="7 6"/>'
    + `<g ${head} fill="#5a4a6a" fill-opacity="0.55"><path d="${HORN_L}"/><path d="${HORN_R}"/><path d="${FACE}"/></g>`
    + `<g class="nm-pulse" ${head} fill="var(--nm-eye-moss)"><path d="${EYE_L}"/><path d="${EYE_R}"/></g></svg>`;
}

// Neuer Fokus in der Kartenreihe bei Pfeil links/rechts: nur offene Karten, am Rand bleibt er stehen.
export function moveFocus(cards, currentId, dir) {
  const open = cards.filter((c) => c.open).map((c) => c.id);
  const i = open.indexOf(currentId);
  if (i < 0) return open[0] ?? currentId;
  return open[Math.max(0, Math.min(open.length - 1, i + dir))];
}

// Anzeige der Spielende-Plakette: Bandfarbe, Titel und volle Sterne (nur bei Sieg).
export function endView(status, stars) {
  if (status === 'won') return { title: 'Gewonnen!', ribbon: '#c4452f', stars: Math.max(0, Math.min(STAR_COUNT, stars)), showStars: true };
  return { title: 'Verloren', ribbon: '#6b5a48', stars: 0, showStars: false };
}

// Stern als SVG (voll Gold, leer Dunkelbraun, Kontur Tinte)
export function starSvg(full, size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">`
    + `<path d="M12 2.2 L14.9 8.6 L21.8 9.3 L16.6 14 L18.1 20.9 L12 17.3 L5.9 20.9 L7.4 14 L2.2 9.3 L9.1 8.6 Z" fill="${full ? '#f2c14e' : '#5a3a22'}" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
export const starsHtml = (n, size) => Array.from({ length: STAR_COUNT }, (_, i) => starSvg(i < n, size)).join('');

const LOCK_SVG = '<svg class="map-lock" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">'
  + '<path d="M13 20 V14 a9 9 0 0 1 18 0 V20" fill="none" stroke="#2b1a10" stroke-width="7"/><path d="M13 20 V14 a9 9 0 0 1 18 0 V20" fill="none" stroke="#d9dde2" stroke-width="3"/>'
  + '<rect x="8" y="20" width="28" height="20" rx="4" fill="#f2c14e" stroke="#2b1a10" stroke-width="3"/><circle cx="22" cy="29" r="3" fill="#2b1a10"/></svg>';

// ---------- Vorschaubilder (nur Browser) ----------
// Gemaltes SVG der Karte klein rastern (Faktor 0.25), davon nur das Feld zeigen. Gecacht, eines nach dem anderen.
// night (B-191): Vorschau im Albtraum-Look des Kartenstils; buildPaintedSvg malt ihn ab den Karten (B-194ff), bis dahin wie heute.
// B-289: Karten mit fertiger Szene (theme.painted.scene) zeigen die Szene samt stillem Hai und Strudel (thumbSource).
const THUMB_SCALE = 0.25;
const thumbCache = new Map();
let thumbQueue = Promise.resolve();
function thumbFor(mapId, night = false) {
  const key = `${mapId}|${night ? 'night' : 'day'}`;
  if (!thumbCache.has(key)) {
    thumbCache.set(key, thumbQueue = thumbQueue.then(() => new Promise((r) => setTimeout(r, 0)))
      .then(() => (thumbSource(mapId) === 'scene' ? rasterizeSceneThumb(sceneFor(MAPS[mapId].theme.painted.scene, night ? 'nightmare' : 'normal'), THUMB_SCALE)
        : rasterizePainted(buildPaintedSvg(createGame({ mapId }), { look: night ? 'nightmare' : 'normal' }), THUMB_SCALE)))
      .catch(() => null));
  }
  return thumbCache.get(key);
}
// Quelle des Vorschaubilds: 'scene' (fertige Szene-SVG) oder 'painted' (gebaute Szene)
export function thumbSource(mapId) {
  return MAPS[mapId]?.theme?.painted?.scene ? 'scene' : 'painted';
}
// Bodenfarbe, bis das Bild fertig ist (Szene: Meer)
export function thumbGround(mapId) {
  return (thumbSource(mapId) === 'scene' ? sceneGround(MAPS[mapId].theme.painted.scene) : null) ?? paletteFor(mapId).ground?.[1] ?? '#78a043';
}
function paintThumb(cv, mapId, { night = false } = {}) {
  const c = cv.getContext('2d');
  c.fillStyle = thumbGround(mapId); // Bodenfarbe, bis das Bild fertig ist
  c.fillRect(0, 0, cv.width, cv.height);
  thumbFor(mapId, night).then((img) => {
    if (!img) return;
    const m = FRAME_MARGIN * THUMB_SCALE;
    c.drawImage(img, m, m, (VIEW_WIDTH - 2 * FRAME_MARGIN) * THUMB_SCALE, (VIEW_HEIGHT - 2 * FRAME_MARGIN) * THUMB_SCALE, 0, 0, cv.width, cv.height);
  });
}

// ---------- Startbildschirm (DOM) ----------
// opts: getProgress(), allOpen, mapsOpen (alle normalen Karten offen), currentMap() (vorgewählte Karte), currentMode() (Ansicht beim Öffnen, B-184),
// onPick(id, mode) (mode 'normal' | 'nightmare').
// Rückgabe: show(closable, { atShelf }), hide(), isOpen(), handleKey(ev) (true = Taste verbraucht).
// B-184: kleines Schloss (Albtraum gesperrt) und Hinweistext
const SMALL_LOCK = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 11 V8 a5 5 0 0 1 10 0 V11" fill="none" stroke="var(--lock-shackle)" stroke-width="2.5"/>'
  + '<rect x="4" y="10" width="16" height="12" rx="3" fill="#f2c14e" stroke="#2b1a10" stroke-width="2"/></svg>';
export const NM_NEED = '3 Sterne nötig';
// B-191: Mond (24er Box) und Fahne (Symbol im Kopf, Normal)
export const MOON_SVG = (size) => `<svg class="moon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3 A9 9 0 1 0 21 14 A7 7 0 1 1 14 3 Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/></svg>`;
const FLAG_SVG = '<svg width="60" height="60" viewBox="0 0 60 60" aria-hidden="true"><path d="M18 8 V54" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>'
  + '<path d="M20 10 L50 20 L20 32 Z" fill="var(--flag-red)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M10 54 H28" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/></svg>';
// B-235: Unendlich-Zeichen (24er Box) für Umschalter, Kopf und Zähler der Endlos-Ansicht
export const INF_SVG = (size) => `<svg class="inf" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">`
  + '<path d="M12 12 C9.5 7.5 3 7.5 3 12 C3 16.5 9.5 16.5 12 12 C14.5 7.5 21 7.5 21 12 C21 16.5 14.5 16.5 12 12 Z" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>'
  + '<path d="M12 12 C9.5 7.5 3 7.5 3 12 C3 16.5 9.5 16.5 12 12 C14.5 7.5 21 7.5 21 12 C21 16.5 14.5 16.5 12 12 Z" fill="none" stroke="var(--cream)" stroke-width="2.2" stroke-linejoin="round"/></svg>';
// Kopfzeile je Ansicht
export function startHeadView(view) {
  if (view === 'endless') return { title: 'Endlos', sub: 'Wie weit kommst du?' };
  return view === 'nightmare'
    ? { title: 'Albtraum', sub: 'Für Profis: jede Karte mit 3 Sternen' }
    : { title: 'Project TowerDefence', sub: 'Hol 3 Sterne, um den Albtraum zu öffnen' };
}

// ---------- B-253 Kartenblatt (Bauvorlage Startbildschirm-Kartenblatt): Buch mit Reitern ----------
// Beschreibung und zwei Merkmale je Karte (linke Buchseite); UI-Text, kein Balancing.
// B-266: Tempo-Aufschlag einer Karte aus MAPS.<id>.modifiers.enemySpeed als Text („+25 %“), ohne Aufschlag leer
export function speedText(mapId) {
  const f = MAPS[mapId]?.modifiers?.enemySpeed ?? 1;
  return f > 1 ? `+${Math.round((f - 1) * 100)} %` : '';
}
export const MAP_INFO = {
  meadow: { desc: 'Ein langer Weg in Kurven bis zur Burg. Hier lernst du alle Türme in Ruhe kennen.', facts: ['1 Eingang, langer Weg', 'Gut zum Lernen'] },
  ice: { desc: 'Auf Glatteis rutschen Gegner schneller. Kanone und Frostturm wirken schwächer, Fledermäuse kommen doppelt.', facts: ['Gegner rutschen schneller', 'Kanone und Frost schwächer'] },
  fork: { desc: 'Zwei Eingänge, die Wege treffen sich in der Mitte. Oben kommt der schnelle Schwarm, unten die schwere Kolonne.', facts: ['2 Eingänge', 'Schwarm oben, Kolonne unten'] },
  twin: { desc: 'Zwei getrennte Wege laufen erst kurz vor der Burg zusammen. Ein Turm am Zusammenfluss reicht nicht.', facts: ['2 getrennte Wege', 'Erst vor der Burg vereint'] },
  volcano: { desc: 'Ein Lavafluss quert die Karte. Lava verbrennt Gegner am Weg, Türme direkt daneben überhitzen.', facts: ['Lava schadet Gegnern', 'Türme an Lava langsamer'] },
  pirates: { desc: 'Vom Piratenschiff über Brücken zum Schatz: Gebaut wird nur auf den Inseln, ringsum ist Wasser.', facts: ['Bauen nur auf Inseln', 'Weg über zwei Brücken'] },
  coast: { desc: 'Vom Meer greifen Boote an: Auf dem Wasser erreicht sie nur die Kanone, an Land baust du den Rest der Verteidigung.', facts: ['Wasser: nur Kanone (+20 % Schaden)', 'Zwei Landungen, zwei Tore'] }, // B-298
  xmas: { desc: 'Ein verschneites Dorf: Der Weg schlängelt sich zwischen den Häusern zum Weihnachtsbaum auf dem Marktplatz.', facts: ['1 Eingang, langer Weg', 'Schneemänner und Geschenke im Weg'] }, // B-302
  graveyard: { desc: 'Ein Schlangenweg zur Burg. Aus zwei Friedhöfen kriechen Skelett-Trupps über Nebenwege dazu.', facts: ['2 Friedhöfe, Skelett-Trupps', 'Gräber nicht bebaubar'] },
  race: { desc: `Ein langer Rundkurs mit Haarnadel und Serpentine. Gegner sind hier schneller (Rennstrecke): ${speedText('race')}.`, facts: ['1 Eingang, sehr langer Weg', `Gegner ${speedText('race')} schneller`] },
  mine: { desc: 'Gegner verschwinden in zwei Stollen und tauchen auf der anderen Seite wieder auf. Im Stollen trifft sie nichts, leuchtende Augen am Tor kündigen sie an.', facts: ['2 Stollen, Gegner unsichtbar', 'Berg und Stollen nicht bebaubar'] },
};
export const ENDLESS_SOON = 'Endlos kommt bald'; // Knopf ausgegraut, solange Endlos nicht fertig ist (ENDLESS_RELEASED)
export const ENDLESS_NEED = 'Erst Normal gewinnen'; // B-253: Nebenzeile des Reiters und Kasten, Endlos gesperrt

// Text eines Stern-Ziels aus dem Lebensanteil (0 = nur gewinnen, 1 = ohne Lebensverlust)
function starGoalText(share) {
  if (share <= 0) return `Welle ${MAX_WAVES} schaffen`;
  if (share >= 1) return 'ohne ein Leben zu verlieren';
  return `mit mindestens ${Math.ceil(share * START_LIVES)} von ${START_LIVES} Leben`;
}
const wavesWord = (k) => (k === 1 ? '1 Welle' : `${k} Wellen`);
const cardsWord = (n) => `${n} ${n === 1 ? 'Karte' : 'Karten'}`;
// Band links je Modus: text und switchTo (Modus des Knopfs „Umschalten“, null = kein Knopf)
// endlessReady = false: Endlos noch nicht fertig, kein Umschalten dorthin
function ribbonView(view, progress, endlessReady = true) {
  if (view === 'endless') return { text: `Meilensteine ${ENDLESS.milestones.join(' · ')}`, switchTo: null };
  if (view === 'nightmare') {
    if (!endlessReady) return { text: ENDLESS_SOON, switchTo: null };
    const n = ENDLESS_MAP_ORDER.filter((id) => endlessUnlocked(progress, id)).length;
    return { text: `Endlos offen auf ${cardsWord(n)}`, switchTo: n > 0 ? 'endless' : null };
  }
  const n = MAP_ORDER.filter((id) => isNightmareUnlocked(progress, id)).length;
  return n > 0 ? { text: `Albtraum offen auf ${cardsWord(n)}`, switchTo: 'nightmare' } : { text: 'Albtraum öffnet mit 3 Sternen', switchTo: null };
}
const toNormal = () => ({ kind: 'mode', text: 'Zu Normal wechseln', short: 'Zu Normal wechseln', target: 'normal' });

// Inhalt des Buchs zur gewählten Karte. card aus mapCards (view 'normal'/'nightmare') bzw. endlessCards (view 'endless');
// runs = { [mapId]: Welle des gespeicherten Laufs }, nur nötig, wenn card.resumeWave fehlt.
// primary.kind: 'play' startet card.id, 'goto' wählt die Karte target, 'mode' wechselt in den Modus target.
// nextHead = Überschrift des Kastens, next/nextSub = seine zwei Zeilen; hint nur bei gesperrter Normal-Karte.
export function bookView(card, view, progress, runs = {}, { endlessReady = true, mapsOpen = false } = {}) {
  const { id, name } = card;
  const ribbon = ribbonView(view, progress, endlessReady);
  const i = MAP_ORDER.indexOf(id);
  if (view === 'endless') {
    const { bestWave, badge = 0 } = endlessProgress(progress, id);
    const goals = ENDLESS.milestones.map((w, k) => ({ text: `${BADGE_TIERS[k]}: Welle ${w}`, done: badge > k }));
    if (!card.open) {
      return { name, status: ENDLESS_NEED, nextHead: 'So öffnest du ihn', next: ENDLESS_NEED,
        nextSub: `Ein Sieg auf ${name} öffnet den Endlos-Modus.`, goals, primary: toNormal(), ribbon };
    }
    const m = nextEndlessMilestone(progress, id);
    const status = bestWave > 0 ? `Rekord Welle ${bestWave}${badge > 0 ? ` · ${BADGE_TIERS[badge - 1]}` : ''}` : 'Noch nicht gespielt';
    const next = m ? `${BADGE_TIERS[badge]}-Abzeichen bei Welle ${m}` : 'Alle Meilensteine geschafft';
    const nextSub = m ? `Noch ${wavesWord(m - bestWave)} über deinem Rekord.` : 'Spiel weiter für einen neuen Rekord.';
    const runWave = card.resumeWave ?? (Number.isInteger(runs[id]) && runs[id] > 0 ? runs[id] : 0);
    const base = { name, status, nextHead: 'Als Nächstes', next, nextSub, goals, ribbon };
    if (runWave > 0) {
      return { ...base, primary: { kind: 'play', text: `Fortsetzen (Welle ${runWave})`, short: `Weiter (${runWave})`, target: id },
        second: { kind: 'new', text: 'Neuer Lauf', short: 'Neu', target: id } };
    }
    return { ...base, primary: { kind: 'play', text: 'Endlos starten', short: 'Endlos starten', target: id } };
  }
  if (view === 'nightmare') {
    const cond = badgeConditions(id);
    const goals = badgeSlots(progress, id).map((s, k) => ({ text: `${BADGE_TIERS[k]}: ${cond[k]}`, done: s.reached }));
    if (!NIGHTMARE_MAP_ORDER.includes(id)) { // B-284: Karte ohne Albtraum (noNightmare), gesperrt wie eine Karte unter 3 Sternen
      return { name, status: 'Nur Normal', nextHead: 'Kein Albtraum', next: 'Diese Karte gibt es nur im Normalmodus',
        nextSub: `${name} hat keinen Albtraum.`, goals, primary: toNormal(), ribbon };
    }
    if (!card.nightmare) {
      const { stars } = mapProgress(progress, id);
      return { name, status: 'Albtraum gesperrt', nextHead: 'So öffnest du ihn', next: `${STAR_COUNT} Sterne im Normalmodus`,
        nextSub: `Du hast ${stars} von ${STAR_COUNT} Sternen auf ${name}.`, goals, primary: toNormal(), ribbon };
    }
    const { bestWave = 0, badge = 0 } = nightmareProgress(progress, id);
    const status = bestWave > 0 ? `Beste Welle ${bestWave} / ${MAX_WAVES}${badge > 0 ? ` · ${BADGE_TIERS[badge - 1]} erreicht` : ''}` : 'Noch nicht gespielt';
    const subs = [`Welle ${MAX_WAVES} im Albtraum schaffen.`, `Welle ${MAX_WAVES} ohne Lebensverlust.`, `Ohne Lebensverlust und ${cond[2]}.`];
    const next = badge < BADGE_TIERS.length ? `${BADGE_TIERS[badge]}-Abzeichen` : 'Alle Abzeichen geholt';
    const nextSub = badge < BADGE_TIERS.length ? subs[badge] : 'Der Albtraum-Look dieser Karte ist frei.';
    return { name, status, nextHead: 'Als Nächstes', next, nextSub, goals,
      primary: { kind: 'play', text: 'Albtraum spielen', short: 'Albtraum spielen', target: id }, ribbon };
  }
  const { bestWave, stars } = mapProgress(progress, id);
  const goals = STAR_LIVES_SHARE.map((share, k) => ({ text: starGoalText(share), done: card.open && stars > k }));
  if (!card.open) {
    // Kapitel gesperrt: Weg zur ersten Karte des vorigen Kapitels, die noch keinen Stern hat
    const bi = bookIndexOf(id);
    const missing = missingForBook(progress, bi);
    const prevId = missing[0] ?? MAP_ORDER[0];
    const prev = MAPS[prevId].name;
    const rest = missing.length === 1 ? `Es fehlt nur noch ${prev}.` : `Es fehlen noch ${missing.map((m) => MAPS[m].name).join(', ')}.`;
    return { name, status: 'Noch gesperrt', nextHead: 'So öffnest du sie', next: chapterNeed(bi),
      nextSub: rest, hint: `Kapitel ${bi + 1} öffnet, wenn jede Karte in Kapitel ${bi} einen Stern hat.`,
      goals, primary: { kind: 'goto', text: `Zu ${prev}`, short: `Zu ${prev}`, target: prevId }, ribbon };
  }
  const starText = stars >= STAR_COUNT ? `alle ${STAR_COUNT} Sterne` : `${stars} von ${STAR_COUNT} Sternen`;
  const status = bestWave > 0 ? `Beste Welle ${bestWave} / ${MAX_WAVES} · ${starText}` : 'Noch nicht gespielt';
  // Ein Sieg hier öffnet das nächste Kapitel, wenn diese Karte die letzte ohne Stern im Kapitel ist
  const bi = bookIndexOf(id);
  const nb = chainNext(bi); // B-306: Event-Bücher zählen nicht als nächstes Kapitel
  const opensNext = !mapsOpen && nb !== null && !isBookUnlocked(progress, nb)
    && missingForBook(progress, nb).length === 1 && missingForBook(progress, nb)[0] === id;
  const nm = NIGHTMARE_MAP_ORDER.includes(id); // B-266: Karte ohne Albtraum bzw. ohne Endlos: kein Hinweis darauf
  const en = endlessReady && ENDLESS_MAP_ORDER.includes(id);
  const boxes = [
    [`Welle ${MAX_WAVES} schaffen`, opensNext ? `Ein Sieg öffnet Kapitel ${nb + 1}` : en ? 'Ein Sieg öffnet den Endlos-Modus' : 'Der erste Stern'],
    [`2. Stern: mit ${Math.ceil(STAR_LIVES_SHARE[1] * START_LIVES)} Leben gewinnen`, en ? 'Ein Sieg öffnet auch den Endlos-Modus' : nm ? 'Ein Schritt zum Albtraum' : 'Fast perfekt'],
    ['3. Stern: ohne Lebensverlust', nm ? 'Öffnet den Albtraum' : 'Das perfekte Spiel'],
    nm ? ['Albtraum-Bronze holen', `Welle ${MAX_WAVES} im Albtraum schaffen`] : ['Alle Sterne geholt', 'Kein Albtraum auf dieser Karte'],
  ];
  const [next, nextSub] = boxes[Math.min(stars, STAR_COUNT)];
  return { name, status, nextHead: 'Als Nächstes', next, nextSub, goals,
    primary: { kind: 'play', text: 'Spielen', short: 'Spielen', target: id }, ribbon };
}

// Reiter einer Karte: Name, Nebenzeile, gesperrt (in diesem Modus nicht spielbar; der Reiter bleibt wählbar).
// card wie bei bookView; progress nur für die Nebenzeile im Albtraum (beste Welle).
export function tabView(card, view, progress = null) {
  const { id, name } = card;
  if (view === 'endless') {
    const sub = !card.open ? ENDLESS_NEED : card.bestWave > 0 ? `Rekord Welle ${card.bestWave}` : 'Noch nicht gespielt';
    // Vorleser: Rekord voll, mit Hinweis auf Wiederholung (die Nebenzeile bleibt kurz)
    const aria = card.open && card.bestWave > 0 && card.retried ? `${sub} (mit Wiederholung)` : sub;
    return { id, name, sub, aria, locked: !card.open };
  }
  if (view === 'nightmare') {
    const best = progress ? (nightmareProgress(progress, id).bestWave ?? 0) : 0;
    const sub = !card.nightmare ? NM_NEED : best > 0 ? `Beste Welle ${best} / ${MAX_WAVES}` : 'Noch nicht gespielt';
    return { id, name, sub, locked: !card.nightmare };
  }
  const sub = !card.open ? 'Noch gesperrt' : card.bestWave > 0 ? `${card.stars} von ${STAR_COUNT} Sternen` : 'Noch nicht gespielt';
  return { id, name, sub, locked: !card.open };
}

// Seitenlogik für die spätere Blätterleiste (Bauvorlage „Mehr als 6 Karten“, zurückgestellt)
// Seiten für n Karten (mindestens eine)
export const pageCount = (n) => Math.max(1, Math.ceil(n / SCREENS.pageSize));
// Seite der Karte mit Index i
export const pageOf = (i) => Math.floor(Math.max(0, i) / SCREENS.pageSize);

// B-266: Blätterleiste der Reiter (Bauvorlage Kartenblatt „Mehr als 6 Karten“, Variante 1). n Karten, per Reiter im
// Fenster, off = erster sichtbarer Reiter (geklemmt auf 0..n-per). Bis SCREENS.tabsMax Karten: keine Leisten.
// up/down: Ziel-off der Leiste, Text (Desktop „Karten 6–7“, kurz „6–7“; am Ende „Anfang“/„Ende“), disabled.
export function tabPager(n, per, off = 0, { short = false } = {}) {
  if (n <= SCREENS.tabsMax) return { paged: false, off: 0, per: n };
  per = Math.max(1, Math.min(per, n));
  const max = n - per;
  off = Math.max(0, Math.min(max, Math.round(off)));
  const range = (a, b) => (short ? `${a}–${b}` : `Karten ${a}–${b}`);
  const upOff = Math.max(0, off - per), downOff = Math.min(max, off + per);
  const up = off === 0 ? { off, text: 'Anfang', disabled: true } : { off: upOff, text: range(upOff + 1, off), disabled: false };
  const down = off === max ? { off, text: 'Ende', disabled: true } : { off: downOff, text: range(off + per + 1, downOff + per), disabled: false };
  return { paged: true, off, per, up, down };
}
// Erster sichtbarer Reiter, damit Reiter i im Fenster liegt (gewählte bzw. neu freigeschaltete Karte)
export function tabOffFor(i, off, per) {
  if (i < off) return i;
  if (i >= off + per) return i - per + 1;
  return off;
}
// Marke „neu“ an der unteren Leiste: offene, noch nie gespielte Karte unterhalb des Fensters
export const newBelow = (cards, off, per) => cards.some((c, i) => i >= off + per && c.open && !(c.bestWave > 0));

// ---------- B-284: Regal mit Kapitelbüchern (Bauvorlage Start-Buecherregal), rein und testbar ----------
// Kapitelbuch einer Karte bzw. Karten eines Buchs (Reihenfolge wie in MAP_BOOKS)
export const bookOf = (mapId) => MAP_BOOKS.find((b) => b.maps.includes(mapId)) ?? null;
export const bookMaps = (bookId) => [...(MAP_BOOKS.find((b) => b.id === bookId)?.maps ?? [])];

// Daten des Regals: je Buch Summe und Höchstzahl der Sterne, je Karte Sterne, Medaille (Albtraum geschafft) und offen.
// mode 'nightmare': zusätzlich je Karte Abzeichen und ob der Albtraum offen ist (Aussehen dazu folgt in Teil C).
export function shelfView(progress, mode = 'normal', { allOpen = false, mapsOpen = false } = {}) {
  const p = progress ?? { maps: {} };
  const books = MAP_BOOKS.map((b, i) => {
    // Hinweis-Punkt: Karten ohne Stern im Kapitel, das als Nächstes ein Kapitel öffnet
    const nx = chainNext(i); // B-306: Event-Bücher stehen nicht in der Kapitelkette
    const gates = mode !== 'nightmare' && !allOpen && !mapsOpen && nx !== null && isBookUnlocked(p, i) && !isBookUnlocked(p, nx);
    const maps = b.maps.filter((id) => MAPS[id]).map((id) => {
      const name = MAPS[id].name;
      const open = allOpen || isMapOpen(p, id, mapsOpen);
      const stars = open ? mapProgress(p, id).stars ?? 0 : 0;
      const nm = nightmareProgress(p, id);
      const medal = (nm.bestWave ?? 0) >= MAX_WAVES;
      const nmOpen = NIGHTMARE_MAP_ORDER.includes(id) && open && (allOpen || isNightmareUnlocked(p, id));
      const badge = nm.badge ?? 0;
      // B-284 Teil C: Schloss im Albtraum: „nur Normal“ (Karte ohne Albtraum) bzw. „3 Sterne“ (noch keine 3 Sterne)
      const nmLock = !NIGHTMARE_MAP_ORDER.includes(id) ? NM_ONLY_NORMAL : nmOpen ? null : NM_LOCK_SHORT;
      const what = mode === 'nightmare'
        ? `Albtraum ${nmLock === NM_ONLY_NORMAL ? 'nicht vorhanden, nur Normal' : nmLock ? `gesperrt, ${NM_NEED}` : `${badge} von ${BADGE_TIERS.length} Abzeichen`}`
        : `${stars} von ${STAR_COUNT} Sternen${medal ? ', Albtraum geschafft' : ''}${open ? '' : ', gesperrt'}`;
      const hint = gates && stars === 0;
      const label = `${name}: ${what}${hint ? `, ein Stern hier fehlt noch für Kapitel ${i + 2}` : ''}. Kartenblatt mit dieser Karte öffnen`;
      return { id, name, stars, medal, open, badge, nmOpen, nmLock, label, hint };
    });
    const nmMode = mode === 'nightmare';
    // Albtraum: Abzeichen, nur Karten mit Albtraum (ohne noNightmare)
    const sum = nmMode ? maps.reduce((s, c) => s + (c.nmOpen ? c.badge : 0), 0) : maps.reduce((s, c) => s + c.stars, 0);
    const max = nmMode ? maps.filter((c) => c.nmLock !== NM_ONLY_NORMAL).length * BADGE_TIERS.length : maps.length * STAR_COUNT;
    // Kapitel-Freischaltung: gesperrtes Kapitel (Normal) zeigt Schloss + „Kapitel N-1“; Bedingung und Stand im aria-label
    const locked = !nmMode && !allOpen && !mapsOpen && !isBookUnlocked(p, i);
    const prevMaps = locked ? MAP_BOOKS[i - 1].maps.filter((id) => MAPS[id]) : [];
    const lock = locked ? { text: `Kapitel ${i}`, done: prevMaps.length - missingForBook(p, i).length, of: prevMaps.length } : null;
    const chap = b.event ? 'Event' : `Kapitel ${i + 1}`;
    const label = lock
      ? `Kapitel ${i + 1}: ${b.title}, gesperrt. ${chapterUnlockText(i)}, ${lock.done} von ${lock.of} geschafft. Kapitel aufschlagen`
      : `${chap}: ${b.title}, ${sum} von ${max} ${nmMode ? 'Abzeichen' : 'Sternen'}. ${b.event ? 'Buch' : 'Kapitel'} aufschlagen`;
    return { id: b.id, n: i + 1, event: !!b.event, title: b.title, emblem: b.emblem, sum, max, label, maps, lock };
  });
  return { mode, books, sum: books.reduce((s, b) => s + b.sum, 0), max: books.reduce((s, b) => s + b.max, 0) };
}

// Stufe der Bauvorlage: K (Handy klein), Q (Handy quer), D (Desktop)
export function shelfSize(w, h) {
  if (w > h && h <= SHELF.phoneMaxH) return w <= SHELF.kMaxW ? 'K' : 'Q';
  return 'D';
}
// Drehung um den unteren Mittelpunkt (transform-origin 50% 100%): Bildschirmpunkt eines Punkts (lx, ly) im Lesezeichen
function bmPoint(b, w, lx, ly) {
  const r = (b.rot * Math.PI) / 180, dx = lx - w / 2, dy = ly - b.h;
  return [b.x + w / 2 + dx * Math.cos(r) - dy * Math.sin(r), b.y + b.h + dx * Math.sin(r) + dy * Math.cos(r)];
}
// Linke Kante von Lesezeichen n auf Bildschirmhöhe Y (x-Wert)
function bmLeftAt(n, w, Y) {
  const r = (n.rot * Math.PI) / 180;
  const s = (Y - (n.y + n.h) + (w / 2) * Math.sin(r)) / Math.cos(r);
  return n.x + w / 2 - (w / 2) * Math.cos(r) - s * Math.sin(r);
}
// Überdeckung des Namensfelds von Lesezeichen a durch den rechten Nachbarn n (px in a, Drehung eingerechnet)
export function bmOverlap(a, n, bm) {
  let over = 0;
  for (let k = 0; k <= 8; k++) {
    const [X, Y] = bmPoint(a, bm.w, bm.w, bm.band + (bm.label * k) / 8);
    over = Math.max(over, (X - bmLeftAt(n, bm.w, Y)) * Math.cos((a.rot * Math.PI) / 180));
  }
  return over;
}

// Lage von Brett, Büchern und Lesezeichen (Fächer) für ein Fenster w x h (Tabellen D/Q/K der Bauvorlage).
// Bücher: x, y, w, h; Lesezeichen: x, y, h, rot (Grad), z, padR (rechter Innenabstand des Namensfelds).
export function shelfLayout(w, h, books = MAP_BOOKS) {
  const size = shelfSize(w, h);
  const S = SHELF[size], bm = S.bm;
  const W = size === 'D' ? Math.min(w, SHELF.maxW) : w;
  const x0 = (w - W) / 2;
  // B-293: bis 3 Bücher wie in der Bauvorlage (Gewichte 3 : 3 : 2,4, weniger Bücher mittig); mit mehr Büchern teilen sie sich die Breite
  const W0 = books.some((b) => b.event) ? SHELF.weightsEvent : SHELF.weights; // B-306: mit Event-Buch gleich breite Kapitelbücher
  const wts = books.map((_, i) => W0[i] ?? W0.at(-1));
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const wsum = books.length <= W0.length ? sum(W0) : sum(wts);
  const avail = W - 2 * S.m - Math.max(0, books.length - 1) * S.gap;
  const boardY = size === 'D' ? Math.min(S.boardY, h - S.boardBottom) : h - S.boardBottom;
  const bookTop = bm.cardTop + bm.arc + 3 + bm.band + bm.label + bm.gapT + bm.thumbH + 2;
  let colX = x0 + S.m + (avail - (avail * sum(wts)) / wsum) / 2;
  const out = books.map((b, i) => {
    const colW = (avail * wts[i]) / wsum;
    const bw = Math.round(colW * SHELF.bookShare);
    const bx = Math.round(colX + (colW - bw) / 2);
    // B-293: der gedrehte Fächer bleibt in seiner Spalte samt halber Lücke (oben ragen die äußeren Ecken um h * sin(Drehung) hinaus),
    // damit sich die Fächer benachbarter Bücher nicht überdecken
    const swing = (bookTop + bm.tuck - bm.cardTop - bm.arc) * Math.sin((bm.rot * Math.PI) / 180);
    const spanMax = Math.min(size === 'D' ? bw - 8 : colW + 0.4 * S.gap, colW + S.gap - 0.5 - 2 * swing);
    // B-293: so viele Lesezeichen, wie mit sichtbarer Breite >= minStrip in den Fächer passen (höchstens MAP_BOOK_MAX);
    // darüber zeigt das letzte Lesezeichen „+N“ und schlägt das Buch auf (dort stehen alle Karten)
    const cap = Math.min(MAP_BOOK_MAX, Math.max(0, Math.floor((spanMax - bm.w) / SHELF.minStrip) + 1));
    const hidden = b.maps.length > cap ? b.maps.length - Math.max(0, cap - 1) : 0;
    const entries = b.maps.slice(0, hidden ? Math.max(0, cap - 1) : b.maps.length).map((id) => ({ id }));
    if (hidden && cap > 0) entries.push({ id: `more:${b.id}`, more: hidden });
    const n = entries.length;
    const off = n > 1 ? Math.min(bm.w + 6, (spanMax - bm.w) / (n - 1)) : 0;
    const start = bx + bw / 2 - (bm.w + off * (n - 1)) / 2;
    const bms = entries.map((e, k) => {
      const t = n > 1 ? (k / (n - 1)) * 2 - 1 : 0;
      const y = bm.cardTop + bm.arc * t * t;
      return { ...e, x: Math.round(start + k * off), y: Math.round(y), h: Math.round(bookTop + bm.tuck - y), rot: bm.rot * t, z: k + 1, padR: SHELF.padR };
    });
    // B-293: der gedrehte Fächer darf nicht aus dem Fenster ragen (Ecken nach der Drehung), sonst Verschieben nach innen
    if (bms.length) {
      const xs = (m) => [[0, 0], [bm.w, 0], [0, m.h], [bm.w, m.h]].map(([lx, ly]) => bmPoint(m, bm.w, lx, ly)[0]);
      const lo = Math.min(...bms.flatMap(xs)), hi = Math.max(...bms.flatMap(xs));
      const dx = lo < SHELF.edge ? SHELF.edge - lo : hi > w - SHELF.edge ? w - SHELF.edge - hi : 0;
      for (const m of bms) m.x = Math.round(m.x + dx);
    }
    for (let k = 0; k < bms.length - 1; k++) bms[k].padR = Math.ceil(SHELF.padR + bmOverlap(bms[k], bms[k + 1], bm));
    const col = colX;
    colX += colW + S.gap;
    return { id: b.id, colX: col, colW, x: bx, y: bookTop, w: bw, h: boardY - bookTop, bms };
  });
  return { size, w, h, x0, W, m: S.m, title: { y: S.titleY, h: S.titleH }, board: { y: boardY, h: S.boardH }, spine: S.spine, bm, books: out };
}

// Regal-HTML (Bauvorlage HTML-Gerüst). Lage aus shelfLayout als Inline-Stil, Farben über die Tokens --book-N-a/-b.
const BM_NAME = { graveyard: 'Nacht&shy;friedhof', fork: 'Zangen&shy;angriff', mine: 'Zwergen&shy;mine', pirates: 'Piraten&shy;inseln', coast: 'Küsten&shy;wacht', xmas: 'Weihnachts&shy;dorf' }; // weiche Trennstellen
const EMBLEM = {
  leaf: [['M22.5 24h3v19h-3z', 'wood-fig-a'], ['M24 29C14 29 7 22 7 11c10 0 17 7 17 18z', 'map-meadow-1'], ['M24 25c0-11 7-18 17-18 0 11-7 18-17 18z', 'map-meadow-2']],
  arrows: [['M9 41l-3-3L34 10l3 3z', 'wood-fig-a'], ['M30 7L42 6 41 18z', 'castle-icon-a'], ['M39 41l3-3L14 10l-3 3z', 'wood-fig-a'], ['M18 7L6 6 7 18z', 'castle-icon-a']],
  // Kapitel 3 „Wundersam“: großer und kleiner Funkelstern
  sparkle: [['M22 6C24 20 28 24 42 26C28 28 24 32 22 46C20 32 16 28 2 26C16 24 20 20 22 6z', 'gold-btn-b'], ['M38 2C39 8 40 9 46 10C40 11 39 12 38 18C37 12 36 11 30 10C36 9 37 8 38 2z', 'gold-btn-b']],
};
const emblemSvg = (kind) => `<svg class="sb-emblem" viewBox="0 0 48 48" aria-hidden="true">${(EMBLEM[kind] ?? []).map(([d, f]) => `<path d="${d}" fill="var(--${f})" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`).join('')}</svg>`;
const MEDAL_SVG = '<svg class="bm-medal" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11.5" fill="var(--gold-btn-b)" stroke="var(--ink)" stroke-width="2.5"/>'
  + '<circle cx="14" cy="13" r="8" fill="var(--gold-light)" stroke="var(--ink)" stroke-width="1.5"/>'
  + '<path d="M14 8.2l1.5 3 3.3.4-2.4 2.3.6 3.3L14 15.6l-3 1.6.6-3.3-2.4-2.3 3.3-.4z" fill="var(--gold-btn-b)" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const BRACKET_SVG = (style) => `<svg class="shelf-bracket" style="${style}" viewBox="0 0 40 46" aria-hidden="true"><path d="M2 2H38V10H14L10 44H2Z" fill="var(--shelf-bracket)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/></svg>`;
// Bewertung am Lesezeichen: Sterne bzw. nur Schloss (Normal), 3 Abzeichen-Plätze bzw. Schloss mit Text (Albtraum)
function bmRating(c, nm, size) {
  const lock = nm ? c.nmLock : c.open ? null : ''; // Normal gesperrt: nur das Schloss, ohne Text
  if (lock != null) return `<span class="bm-lock">${SMALL_LOCK.replace('width="22" height="22"', `width="${size}" height="${size}"`)}${lock}</span>`;
  if (!nm) return `<span class="bm-stars">${starsHtml(c.stars, size)}</span>`;
  return `<span class="bm-stars bm-badges">${BADGE_TIERS.map((_, k) => nmSlotSvg(c.badge > k ? k + 1 : 0, size)).join('')}</span>`;
}
const STAR_PX = { D: [20, 24], Q: [13, 14], K: [12, 13] }; // Sterne am Lesezeichen bzw. an der Summe
// ---------- B-284 Teil C: Albtraum-Regal (Bauvorlage „Teil C“): Abzeichen-Plätze, Deckel-Beiwerk, Stimmung ----------
// Abzeichen-Platz am Lesezeichen (viewBox 24: Kreis r 10, Innenkreis r 6,5); tier 0 = offen
const NM_SLOT = [['nm-badge-empty-b', 'nm-badge-empty-a'], ['badge-bronze-b', 'badge-bronze-a'], ['badge-silver-b', 'badge-silver-a'], ['gold-btn-b', 'gold-light']];
export const nmSlotSvg = (tier, size) => {
  const [o, i] = NM_SLOT[Math.max(0, Math.min(3, tier))];
  return `<svg class="bm-slot" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--${o})" stroke="var(--ink)" stroke-width="2"/>`
    + `<circle cx="12" cy="12" r="6.5" fill="var(--${i})"/></svg>`;
};
const RUNE_PATH = 'M4 3v18M4 9l7-6M4 9l7 6M22 3l6 9-6 9M38 3v18M38 3l8 6-8 6M54 3v18M50 9h8M50 15h8';
const runeSvg = (cls) => `<svg class="${cls}" viewBox="0 0 64 24" aria-hidden="true"><path d="${RUNE_PATH}" fill="none" stroke="var(--nm-rune)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// Eisenecke (viewBox 24), je Ecke gedreht über die Klasse
export const ironCornersHtml = () => ['tl', 'tr', 'br', 'bl'].map((c) => `<svg class="nm-corner ${c}" viewBox="0 0 24 24" aria-hidden="true">`
  + '<path d="M2 2H22V8H8V22H2Z" fill="var(--nm-iron)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><circle cx="5" cy="5" r="1.6" fill="var(--ink)"/></svg>').join('');
const CLASP_SVG = '<svg class="sb-clasp" viewBox="0 0 24 36" aria-hidden="true"><path d="M0 8H14V28H0Z" fill="var(--nm-iron-dark)" stroke="var(--ink)" stroke-width="1.5"/>'
  + '<path d="M9 14V11a5 5 0 0 1 10 0v3" fill="none" stroke="var(--nm-iron)" stroke-width="2.5"/><path d="M6 14H22V27H6Z" fill="var(--nm-iron)" stroke="var(--ink)" stroke-width="1.5"/>'
  + '<circle cx="14" cy="20" r="2" fill="var(--nm-rune)"/></svg>';
const WEB_SVG = (cls, style) => `<svg class="shelf-web ${cls}" style="${style}" viewBox="0 0 100 100" aria-hidden="true"><path d="M100 0L14 0 M100 0L22 34 M100 0L50 66 M100 0L84 84 M100 0L100 92 M70 0Q76 5 73 12Q82 14 82 23Q91 22 94 29Q98 25 100 32 M47 0Q58 9 52 21Q67 25 69 41Q83 38 90 52Q96 45 100 57 M23 0Q39 13 30 31Q53 37 55 59Q76 55 86 76Q94 65 100 83" fill="none" stroke="var(--nm-fog)" stroke-opacity=".55" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>`;
const BAT_SVG = (style) => `<svg class="shelf-bat" style="${style}" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 0V5" stroke="var(--nm-fog)" stroke-opacity=".55" stroke-width="1"/>`
  + '<path d="M12 5C8 5 5 8 6 13L3 26Q7 23 9 27L12 31L15 27Q17 23 21 26L18 13C19 8 16 5 12 5Z" fill="var(--nm-bush)" stroke="var(--nm-wood-moss-a)" stroke-width="1.6" stroke-linejoin="round"/>'
  + '<circle cx="10" cy="20" r="1.4" fill="var(--nm-eye-red)"/><circle cx="14" cy="20" r="1.4" fill="var(--nm-eye-red)"/></svg>';
const DRIP_SVG = '<svg class="sc-drip" viewBox="0 0 16 12" preserveAspectRatio="none" aria-hidden="true"><path d="M1 1H15V4Q14 9 12.5 4Q11 2 10 3V7Q9 10 8 7V3Q6 2 4 4Q3 11 2 4Z" fill="var(--nm-wax-a)" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"/></svg>';
export const NM_SHELF_HINT = 'Albtraum: Abzeichen Bronze, Silber, Gold · Karten mit Schloss brauchen erst 3 Sterne';
const CANDLE = { D: [16, 40], Q: [9, 22], K: [8, 20] };
const WEB = { D: 130, Q: 64, K: 56 };
// B-285: Normal-Regal (Bauvorlage Start-Regal-Normal-Deko): Topfpflanze in Lücke 1 (statt Öllampe, Mensch 05.12.), Sanduhr in Lücke 2
const PLANT = { D: [26, 46], Q: [14, 26], K: [12, 22] };
const HOURGLASS = { D: [22, 38], Q: [12, 21], K: [10, 18] };
// Wenige Staubkörnchen oben im Sonnenstrahl (dort, wo er über den Lesezeichen sichtbar ist): [Anteil x der Strahlbreite, Anteil y der Strahlhöhe, Durchmesser]
const DUST = {
  D: [[0.32, 0.1, 6], [0.55, 0.16, 5], [0.72, 0.07, 7], [0.45, 0.21, 5]],
  Q: [[0.4, 0.14, 5], [0.65, 0.22, 4]],
  K: [[0.4, 0.14, 4], [0.65, 0.22, 3]],
};
const SKEW = Math.tan((22 * Math.PI) / 180); // Neigung von Mond- und Sonnenstrahl (skewX -22 Grad)
// Lage der Stimmungs-Teile (rein, testbar): Mondstrahl, Mondfleck, Kerzen mittig in den Buchlücken, Spinnweben, Fledermäuse und Irrlichter (nur D)
export function shelfMood(L) {
  const beam = { x: L.x0 + 0.56 * L.W, w: 0.28 * L.W, h: L.board.y };
  const spot = { x: beam.x - SKEW * L.board.y, y: L.board.y - 6, w: beam.w, h: L.size === 'D' ? 31 : 17 };
  const gapX = L.books.slice(0, -1).map((b, i) => (b.x + b.w + L.books[i + 1].x) / 2); // Mitten der Buchlücken
  const inGap = (cx, [w, h]) => ({ x: cx - w / 2, y: L.board.y + 4 - h, w, h });
  const candles = gapX.map((cx) => inGap(cx, CANDLE[L.size]));
  const desk = L.size === 'D';
  // B-285 (Normal): Pflanze, Sanduhr; Sonnenstrahl wie der Mondstrahl (beam), Staub darin (x vor dem Skew gerechnet, dann zur Höhe y verschoben)
  const plant = gapX.length > 0 ? inGap(gapX[0], PLANT[L.size]) : null; // B-293: nur, wo eine Buchlücke da ist
  const hourglass = gapX.length > 1 ? inGap(gapX[1], HOURGLASS[L.size]) : null;
  const dust = DUST[L.size].map(([fx, fy, d], i) => {
    const y = fy * beam.h;
    return { x: beam.x + fx * beam.w - SKEW * y - d / 2, y: y - d / 2, w: d, h: d, dur: 9 + i * 2, delay: -2.3 * i };
  });
  return { beam, spot, candles, plant, hourglass, dust, web: WEB[L.size],
    bats: desk ? [330, 1000].map((x) => ({ x: L.x0 + x, y: L.board.y + L.board.h, w: 26, h: 35 })) : [],
    wisps: desk ? candles.map((c, i) => ({ x: c.x + c.w / 2 - 7, y: i ? 88 : 92, w: 14, h: 14 })) : [] };
}
function moodHtml(L) {
  const px = (v) => `${Math.round(v * 10) / 10}px`;
  const M = shelfMood(L);
  const box = (r) => `left:${px(r.x)};top:${px(r.y)};width:${px(r.w)};height:${px(r.h)}`;
  let html = `<div class="shelf-beam" style="left:${px(M.beam.x)};top:0;width:${px(M.beam.w)};height:${px(M.beam.h)}"></div>`
    + `<div class="shelf-moonspot" style="${box(M.spot)}"></div>`;
  for (const c of M.candles) {
    const g = c.w * 9;
    html += `<div class="shelf-candle" style="${box(c)}"><span class="sc-flame"></span><span class="sc-wax">${DRIP_SVG}</span></div>`
      + `<div class="shelf-glow" style="left:${px(c.x + c.w / 2 - g / 2)};top:${px(c.y + c.h * 0.18 - g / 2)};width:${px(g)};height:${px(g)}"></div>`;
  }
  html += WEB_SVG('tr', `right:0;top:0;width:${M.web}px;height:${M.web}px`);
  if (L.size === 'D') html += WEB_SVG('bl', `left:${px(L.x0 + 60)};top:${px(L.board.y + L.board.h)};width:70px;height:70px`);
  for (const b of M.bats) html += BAT_SVG(box(b));
  for (const w of M.wisps) html += `<span class="shelf-wisp" style="${box(w)}"></span>`;
  if (L.size === 'D') html += `<p class="shelf-hint">${NM_SHELF_HINT}</p>`;
  return html;
}

// ---------- B-285: Normal-Regal (Bauvorlage Start-Regal-Normal-Deko): Messing, Goldprägung, Pflanze, Sanduhr, dezenter Sonnenstrahl ----------
// Messingecke (viewBox 24), je Ecke gedreht über die Klasse
const brassCornersHtml = () => ['tl', 'tr', 'br', 'bl'].map((c) => `<svg class="brass-corner ${c}" viewBox="0 0 24 24" aria-hidden="true">`
  + '<path d="M2 2H22V7H11Q7 7 7 11V22H2Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/>'
  + '<path d="M4 4H19M4 4V19" stroke="var(--gold-light)" stroke-width="1.2" stroke-linecap="round" fill="none"/>'
  + '<circle cx="5" cy="5" r="1.7" fill="var(--gold-btn-b)" stroke="var(--ink)" stroke-width=".8"/></svg>').join('');
const ornSvg = (cls) => `<svg class="sb-orn ${cls}" viewBox="0 0 96 18" aria-hidden="true">`
  + '<path d="M5 9H30M66 9H91M30 9C33 3 39 3 41 8M30 9C33 15 39 15 41 10M66 9C63 3 57 3 55 8M66 9C63 15 57 15 55 10" fill="none" stroke="var(--gold)" stroke-width="2.2" stroke-linecap="round"/>'
  + '<path d="M48 2L54 9L48 16L42 9Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="1"/>'
  + '<circle cx="3" cy="9" r="2" fill="var(--gold)"/><circle cx="93" cy="9" r="2" fill="var(--gold)"/></svg>';
const capSvg = (cls) => `<svg class="sb-cap ${cls}" viewBox="0 0 26 10" preserveAspectRatio="none" aria-hidden="true">`
  + '<path d="M1 1H25V7Q13 11 1 7Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>';
// Topfpflanze (viewBox 26 x 46): Tontopf mit Rand, drei Blätter
const PLANT_SVG = '<svg viewBox="0 0 26 46" aria-hidden="true">'
  + '<path d="M13 31Q6 24 3 14Q10 16 13 27Z" fill="var(--map-meadow-2)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/>'
  + '<path d="M13 31Q20 23 24 12Q16 15 13 27Z" fill="var(--map-meadow-3)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/>'
  + '<path d="M13 31Q10 18 13 4Q17 18 13 31Z" fill="var(--map-meadow-1)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/>'
  + '<path d="M13 28V10" stroke="var(--map-meadow-3)" stroke-width="1" stroke-linecap="round"/>'
  + '<path d="M3 30H23V35H3Z" fill="var(--wood-fig-a)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>'
  + '<path d="M5 35H21L19 45H7Z" fill="var(--wood-fig-a)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>'
  + '<path d="M7 37H18" stroke="var(--wood-fig-b)" stroke-width="1.4" stroke-linecap="round"/></svg>';
const HOURGLASS_SVG = '<svg viewBox="0 0 22 38" aria-hidden="true"><path d="M3 5V33M19 5V33" stroke="var(--ink)" stroke-width="4.5"/><path d="M3 5V33M19 5V33" stroke="var(--wood-fig-a)" stroke-width="2"/>'
  + '<path d="M6 5H16Q16 13 12 19Q16 25 16 33H6Q6 25 10 19Q6 13 6 5Z" fill="var(--ice-a)" fill-opacity=".55" stroke="var(--ink)" stroke-width="1.4"/>'
  + '<path d="M7.5 9H14.5Q13.5 14 11 17.5Q8.5 14 7.5 9Z" fill="var(--gold)"/><path d="M11 18V30" stroke="var(--gold)" stroke-width="1"/>'
  + '<path d="M6.5 33Q11 26.5 15.5 33Z" fill="var(--gold)"/>'
  + '<path d="M1 1H21V5H1ZM1 33H21V37H1Z" fill="var(--wood-fig-b)" stroke="var(--ink)" stroke-width="1.6"/></svg>';
const GRAIN_SVG = '<svg class="shelf-grain" viewBox="0 0 1280 30" preserveAspectRatio="none" aria-hidden="true">'
  + '<g fill="none" stroke="var(--wood-b)" stroke-opacity=".5" stroke-width="1.5" vector-effect="non-scaling-stroke">'
  + '<path d="M0 6C160 3 260 10 420 6S700 2 860 7 1120 9 1280 5" vector-effect="non-scaling-stroke"/>'
  + '<path d="M0 15C120 17 240 12 360 15Q420 17 470 13M520 14C700 18 880 11 1040 15S1200 13 1280 16" vector-effect="non-scaling-stroke"/>'
  + '<path d="M0 24C200 22 330 27 520 23S860 26 1000 22 1200 25 1280 23" vector-effect="non-scaling-stroke"/>'
  + '<ellipse cx="495" cy="14" rx="22" ry="5" vector-effect="non-scaling-stroke"/><ellipse cx="495" cy="14" rx="10" ry="2.5" vector-effect="non-scaling-stroke"/>'
  + '<ellipse cx="1110" cy="20" rx="16" ry="4" vector-effect="non-scaling-stroke"/></g></svg>';
function normalDecoHtml(L, promo = null) {
  const px = (v) => `${Math.round(v * 10) / 10}px`;
  const M = shelfMood(L);
  const box = (r) => `left:${px(r.x)};top:${px(r.y)};width:${px(r.w)};height:${px(r.h)}`;
  // Sonnenstrahl wie der Mondstrahl im Albtraum: hinter den Büchern, dezent (Mensch 05.12.)
  let html = `<div class="shelf-sunbeam" style="left:${px(M.beam.x)};top:0;width:${px(M.beam.w)};height:${px(M.beam.h)}"></div>`
    + (M.plant && !promo ? `<div class="shelf-plant" style="${box(M.plant)}">${PLANT_SVG}</div>` : '')
    + (M.hourglass && !promo ? `<div class="shelf-hourglass" style="${box(M.hourglass)}">${HOURGLASS_SVG}</div>` : '');
  for (const d of M.dust) html += `<span class="shelf-dust" style="${box(d)};--dur:${d.dur}s;--delay:${Math.round(d.delay * 10) / 10}s"></span>`;
  return html;
}

// promo: Zustand der Weihnachts-Aktion (xmasPromoState) oder null; im Fenster ersetzen Kerze und Schneekugel Pflanze und Sanduhr
export function shelfHtml(view, L, promo = null) {
  if (view.mode !== 'normal') promo = null;
  const px = (v) => `${Math.round(v * 10) / 10}px`;
  const [starBm, starSum] = STAR_PX[L.size];
  const ph = L.size === 'D' ? 10 : 6; // Seitenschnitt über dem Buch (dazu 4 px unter dem Buchrand)
  const nm = view.mode === 'nightmare';
  let html = `<div class="shelf-board" style="top:${px(L.board.y)};height:${px(L.board.h)}">${nm ? '' : GRAIN_SVG}</div>`;
  html += nm ? moodHtml(L) : normalDecoHtml(L, promo);
  if (L.size === 'D') { // Konsolen unter dem Brett, nur Desktop
    const y = L.board.y + L.board.h - 2;
    html += BRACKET_SVG(`left:${px(L.x0 + 90)};top:${px(y)}`) + BRACKET_SVG(`left:${px(L.x0 + L.W - 130)};top:${px(y)};transform:scaleX(-1)`);
  }
  view.books.forEach((b, i) => {
    const g = L.books[i];
    if (!g) return;
    const n = Math.min(b.n, 3);
    html += `<div class="shelf-book-col" data-book="${b.id}" style="--book-a:var(--book-${b.event ? 'ev' : n}-a);--book-b:var(--book-${b.event ? 'ev' : n}-b)">`
      + `<button type="button" class="shelf-book${b.event ? ' ev' : ''}" data-book="${b.id}" aria-label="${b.label}" style="left:${px(g.x)};top:${px(g.y)};width:${px(g.w)};height:${px(g.h)};--spine:${px(L.spine)}">`
      + `<span class="sb-spine"><span class="sb-ridge"></span><span class="sb-ridge"></span>${nm ? '' : capSvg('top') + capSvg('bottom')}</span><span class="sb-frame"></span>`
      + (nm ? '' : `<span class="sb-brass">${brassCornersHtml()}${ornSvg('top')}${ornSvg('bottom')}</span>`)
      + (nm ? `<span class="sb-nm">${ironCornersHtml()}${runeSvg('sb-rune top')}${runeSvg('sb-rune bottom')}${CLASP_SVG}</span>` : '')
      + `<span class="sb-content" aria-hidden="true"><span class="sb-chap">${b.event ? 'Event' : `Kapitel ${b.n}`}</span><span class="sb-title">${b.title}</span>${emblemSvg(b.emblem)}`
      + (b.lock ? `<span class="sb-lock">${SMALL_LOCK.replace('width="22" height="22"', `width="${starSum}" height="${starSum}"`)}`
        + `<span>${b.lock.text}</span></span></span></button>`
        : `<span class="sb-sum">${nm ? `${nmSlotSvg(3, starSum)}Abzeichen ` : starSvg(true, starSum)}${b.sum} / ${b.max}</span></span></button>`)
      + `<div class="shelf-pages" style="left:${px(g.x + L.spine / 2)};top:${px(g.y - ph)};width:${px(g.w - L.spine / 2 - 6)};height:${px(ph + 4)}"></div>`;
    const more = g.bms.find((x) => x.more);
    b.maps.forEach((c) => {
      const m = g.bms.find((x) => x.id === c.id);
      const xm = !!promo && c.id === XMAS_PROMO.map; // B-306: Medaille am Lesezeichen Weihnachtsdorf (Event-Buch)
      if (!m) return;
      html += `<div class="shelf-bm-wrap${xm ? ' xmas' : ''}" style="--x:${px(m.x)};--y:${px(m.y)};--h:${px(m.h)};--rot:${Math.round(m.rot * 100) / 100}deg;--z:${m.z}">`
        + `<button type="button" class="shelf-bm${(nm ? c.nmLock : !c.open) ? ' locked' : ''}" data-map="${c.id}" aria-label="${c.label}${xm ? xmasRowLabel(promo) : ''}" style="--padR:${px(m.padR)}">`
        + `<span class="bm-band"></span><span class="bm-label"><span class="bm-name">${BM_NAME[c.id] ?? c.name}</span>${bmRating(c, nm, starBm)}</span>`
        + `<span class="bm-thumb"><canvas width="${L.bm.thumbW * 2}" height="${L.bm.thumbH * 2}"></canvas></span></button>`
        + `${c.medal ? MEDAL_SVG : ''}${c.hint ? '<span class="bm-hint" aria-hidden="true"></span>' : ''}${xm ? XMAS_MEDAL_SVG : ''}</div>`;
    });
    // B-293: passen nicht alle Karten in den Fächer, zeigt das letzte Lesezeichen „+N“ und öffnet das Buch
    if (more) {
      html += `<div class="shelf-bm-wrap" style="--x:${px(more.x)};--y:${px(more.y)};--h:${px(more.h)};--rot:${Math.round(more.rot * 100) / 100}deg;--z:${more.z}">`
        + `<button type="button" class="shelf-bm more" data-book="${b.id}" aria-label="Noch ${more.more} Karten, Kapitel ${b.n} aufschlagen" style="--padR:${px(more.padR)}">`
        + `<span class="bm-band"></span><span class="bm-label"><span class="bm-name">+${more.more}</span><span class="bm-rest">Karten</span></span>`
        + `<span class="bm-thumb">${emblemSvg(b.emblem)}</span></button></div>`;
    }
    html += '</div>';
  });
  return html + xmasShelfHtml(promo, L);
}

// ---------- B-293: lange Namen einpassen (nur Browser, braucht Layout) ----------
// Text in sein Feld bringen, ohne ihn stumm abzuschneiden: erst Schrift bis minPx verkleinern (normaler Umbruch), dann mit
// Umbruch an jeder Stelle, zuletzt mit „…“ kürzen (voller Name steht im aria-label und im title). maxH: höchste erlaubte Texthöhe.
export function fitText(el, opts) {
  // Text von außen neu gesetzt (z. B. anderer Kartenname im Goldknopf): neuer Volltext; sonst der gemerkte
  const full = el.dataset.shown !== undefined && el.textContent === el.dataset.shown ? el.dataset.full : el.textContent;
  el.dataset.full = full;
  fitInto(el, full, opts);
  el.dataset.shown = el.textContent;
}
function fitInto(el, full, { minPx = 0, minRatio = 0, maxH = Infinity }) {
  el.textContent = full;
  el.style.fontSize = '';
  el.style.overflowWrap = '';
  el.removeAttribute('title');
  const base = parseFloat(getComputedStyle(el).fontSize);
  const over = () => el.scrollWidth > el.clientWidth + 0.5 || el.offsetHeight > maxH + 0.5;
  if (!over()) return;
  const min = Math.max(minPx, base * minRatio), sizes = [];
  for (let f = base; f >= min - 0.01; f -= 0.5) sizes.push(f);
  for (const wrap of ['', 'anywhere']) {
    el.style.overflowWrap = wrap;
    for (const f of sizes) {
      el.style.fontSize = `${f}px`;
      if (!over()) return;
    }
  }
  // Letzter Ausweg: bei kleinster Schrift kürzen (ohne weiche Trennstellen, damit die Länge stimmt)
  const plain = full.replace(/\u00ad/g, '');
  let lo = 0, hi = plain.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    el.textContent = `${plain.slice(0, mid).trimEnd()}…`;
    if (over()) hi = mid - 1; else lo = mid;
  }
  el.textContent = `${plain.slice(0, lo).trimEnd()}…`;
  el.title = plain;
}
// Namen der Lesezeichen im Regal einpassen: Höhe = Feld minus Wertungszeile
export function fitShelfNames(shelf) {
  const minPx = SHELF.fitMin[shelf.dataset.size] ?? SHELF.fitMin.D;
  for (const name of shelf.querySelectorAll('.bm-name')) {
    const label = name.parentElement, rest = label.querySelector('.bm-stars, .bm-lock, .bm-rest');
    const gap = parseFloat(getComputedStyle(label).rowGap) || 0;
    fitText(name, { minPx, maxH: label.clientHeight - (rest?.offsetHeight ?? 0) - gap });
  }
}

// ---------- B-253: Bausteine von Buch und Reitern (rein, testbar) ----------
// Bewertung einer Karte je Modus: 3 Sterne (Normal), 3 Albtraum-Abzeichen bzw. 3 Endlos-Meilensteine, je mit Namen
export function ratingHtml(card, view, progress, size) {
  if (view === 'endless') {
    const badge = card.badge ?? 0;
    return ENDLESS.milestones.map((w, k) => badgeSvg(size, badge > k ? k + 1 : 0, `${BADGE_TIERS[k]}: Welle ${w}${badge > k ? '' : ', offen'}`)).join('');
  }
  if (view === 'nightmare') return badgeSlots(progress, card.id).map((s) => badgeSvg(size, s.reached ? s.tier : 0, s.label)).join('');
  return starsHtml(card.open ? card.stars : 0, size);
}
// Reiter einer Karte (Bauvorlage: .map-tab mit Vorschau, Name, Nebenzeile, Bewertung). Gesperrt: .locked und Schloss,
// bleibt wählbar. Gewählt (.current, aria-selected) setzt mountStartScreen.
export function tabHtml(card, view, progress) {
  const t = tabView(card, view, progress);
  return `<button type="button" class="map-tab${t.locked ? ' locked' : ''}" role="tab" aria-selected="false" data-map="${t.id}" aria-label="${t.name}, ${t.aria ?? t.sub}${t.locked ? ', gesperrt' : ''}">`
    + `<span class="tab-thumb"><canvas class="tab-preview" width="104" height="70"></canvas>${t.locked ? LOCK_SVG : ''}</span>`
    + `<span class="tab-text"><span class="tab-name">${t.name}</span><span class="tab-sub">${t.sub}</span></span>`
    + `<span class="tab-rating">${t.locked ? '' : ratingHtml(card, view, progress, 19)}</span></button>`;
}
// B-284 Teil B: Zeile einer Karte auf der linken Buchseite (Bauvorlage „Buch offen“): Name, Punktlinie, dann 3 Sterne
// (Normal) bzw. 3 Abzeichen (Albtraum) bzw. Schloss mit Text. Bleibt .map-tab, damit Wahl und Tastatur wie beim Reiter laufen;
// gewählt (.current, aria-pressed) setzt mountStartScreen.
export const NM_ONLY_NORMAL = 'nur Normal';
export const NM_LOCK_SHORT = '3 Sterne'; // B-284 Teil C: Schloss am Lesezeichen im Albtraum
export const NM_REG_LOCKED = 'Albtraum öffnet mit 3 Sternen auf einer Karte';
export function rowView(card, view, progress = null) {
  const t = tabView(card, view, progress);
  let lockText = null;
  if (view === 'nightmare' && !NIGHTMARE_MAP_ORDER.includes(card.id)) lockText = NM_ONLY_NORMAL;
  else if (t.locked) lockText = view === 'nightmare' ? NM_NEED : view === 'endless' ? ENDLESS_NEED : 'Noch gesperrt';
  const aria = `${t.name}, ${lockText && view === 'nightmare' ? `Albtraum ${lockText}` : t.aria ?? t.sub}${t.locked ? ', gesperrt' : ''}`;
  return { id: t.id, name: t.name, locked: t.locked, lockText, aria };
}
// promo: Zustand der Weihnachts-Aktion (xmasPromoState); nur die Zeile der Aktionskarte bekommt Pille und Hinweis im aria-label
export function rowHtml(card, view, progress, size = 24, promo = null) {
  const r = rowView(card, view, progress);
  const ev = !!promo && card.id === XMAS_PROMO.map && view === 'normal';
  const right = r.lockText ? `<span class="ob-lock">${SMALL_LOCK}${r.lockText}</span>` : `<span class="ob-rating">${ratingHtml(card, view, progress, size)}</span>`;
  return `<button type="button" class="map-tab ob-row${r.locked ? ' locked' : ''}" aria-pressed="false" data-map="${r.id}" aria-label="${r.aria}${ev ? xmasRowLabel(promo) : ''}">`
    + `<span class="ob-name">${r.name}</span>${ev ? xmasPillHtml(promo) : ''}<span class="ob-dots" aria-hidden="true"></span>${right}</button>`;
}
// Kopf und Summe der linken Buchseite: „Kapitel N“ (im Albtraum „Kapitel N · Albtraum“), Titel, Summe der Sterne bzw. Abzeichen
export function chapterView(bookId, view, progress, opts = {}) {
  const b = shelfView(progress, view, opts).books.find((x) => x.id === bookId);
  if (!b) return null;
  const nm = view === 'nightmare';
  const sum = nm ? b.maps.reduce((s, c) => s + (c.nmOpen ? c.badge : 0), 0) : b.sum;
  const max = nm ? b.maps.filter((c) => NIGHTMARE_MAP_ORDER.includes(c.id)).length * BADGE_TIERS.length : b.max;
  return { n: b.n, event: b.event, chap: `${b.event ? 'Event' : `Kapitel ${b.n}`}${nm ? ' · Albtraum' : ''}`, title: b.title, sum, max,
    sumLabel: `${sum} von ${max} ${nm ? 'Abzeichen' : 'Sternen'}` };
}
// Überlage der Buch-Vorschau: Schloss (gesperrt); kein Stilname, der interessiert Spieler nicht
export function bookThumbExtraHtml(id, view, locked) {
  return locked ? LOCK_SVG : '';
}
const CHECK_SVG = '<svg class="goal-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10 L8 15 L17 4" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FACT_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3 V20" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/><path d="M7 4 L18 8 L7 12Z" fill="var(--flag-red)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const PLAY_SVG = '<svg width="24" height="26" viewBox="0 0 20 22" aria-hidden="true"><path d="M3 2 L18 11 L3 20Z" fill="currentColor" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/></svg>';
const GO_SVG = '<svg width="24" height="26" viewBox="0 0 20 22" aria-hidden="true"><path d="M2 11 H16 M10 4 L17 11 L10 18" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// Kurztexte der Ziele (Handy-Chips): Normal „Sieg“, „5 Leben“, „0 verloren“; Albtraum/Endlos die Stufen
export function goalShort(view, k) {
  if (view !== 'normal') return BADGE_TIERS[k];
  const share = STAR_LIVES_SHARE[k];
  return share <= 0 ? 'Sieg' : share >= 1 ? '0 verloren' : `${Math.ceil(share * START_LIVES)} Leben`;
}
// Ziel-Zeilen: Symbol (Stern bzw. Abzeichen), langer und kurzer Text, Haken wenn erreicht (offen: .off)
export function goalsHtml(view, goals) {
  return goals.map((g, k) => {
    const svg = view === 'normal' ? starSvg(g.done, 24) : badgeSvg(24, g.done ? k + 1 : 0);
    const ico = svg.startsWith('<svg class="') ? svg.replace('<svg class="', '<svg class="goal-ico ') : svg.replace('<svg ', '<svg class="goal-ico" ');
    return `<li${g.done ? '' : ' class="off"'}>${ico}<span class="goal-long">${g.text}</span><span class="goal-short">${goalShort(view, k)}</span>${CHECK_SVG}</li>`;
  }).join('');
}
// Band links: Text und Knopf „Umschalten“ (data-mode-to); Endlos mit den drei Meilenstein-Medaillen
export function ribbonHtml(ribbon, view) {
  const text = `<span>${ribbon.text}</span>`;
  if (view === 'endless') return text + ENDLESS.milestones.map((_, k) => badgeSvg(22, k + 1)).join('');
  if (!ribbon.switchTo) return text;
  const night = ribbon.switchTo === 'nightmare';
  return `${text}<button type="button" class="wbtn${night ? ' wbtn-night' : ''}" data-mode-to="${ribbon.switchTo}">${night ? MOON_SVG(20) : INF_SVG(20)}Umschalten</button>`;
}
// Endlos-Leiste 0 bis letzter Meilenstein: Füllung in % der Leiste, Marken in % der Fläche (Leiste endet bei 90 %)
export function endlessTrackView(bestWave, badge = 0) {
  const max = ENDLESS.milestones.at(-1);
  return { fill: Math.round(100 * Math.min(1, Math.max(0, bestWave) / max)),
    marks: ENDLESS.milestones.map((w, k) => ({ wave: w, left: +(90 * w / max).toFixed(2), tier: badge > k ? k + 1 : 0 })) };
}

// ---------- Startbildschirm (DOM): Buch mit Reitern (B-253) ----------
// Ein Reiter wählt die Karte, der Goldknopf führt bookView.primary aus, Doppelklick auf einen offenen Reiter startet.
export function mountStartScreen(root, opts) {
  const tabs = root.querySelector('.map-tabs');
  const book = root.querySelector('.map-book');
  const pagesEl = root.querySelector('.book-pages');
  const q = (sel) => book?.querySelector(sel);
  const playBtn = q('.book-play');
  const newBtn = q('.book-new');
  const ribbonEl = q('.book-ribbon');
  const modeBar = root.querySelector('.start-mode');
  const counter = root.querySelector('.badge-count');
  const endlessBtn = modeBar?.querySelector('button[data-mode="endless"]');
  if (endlessBtn && !(opts.endlessReady ?? true)) {
    endlessBtn.setAttribute('aria-disabled', 'true');
    endlessBtn.setAttribute('aria-label', 'Endlos, kommt bald');
    endlessBtn.title = ENDLESS_SOON;
    endlessBtn.classList.add('soon');
  }
  // Knopf „Zurück zum Spiel“: nur sichtbar, wenn die Auswahl aus einem Spiel heraus geöffnet wurde
  const back = root.querySelector('.start-back');
  back?.addEventListener('click', () => close());
  let closable = false;
  let cards = [];
  let ecards = []; // B-235: Karten der Endlos-Ansicht
  let progress = null;
  let selected = null; // gewählte Karte (.current); bleibt beim Moduswechsel
  let view = 'normal'; // B-184: Ansicht Normal oder Albtraum (B-235: oder Endlos)
  // B-284: Regal (Kapitelbücher) vor dem Kartenblatt; bookId = aufgeschlagenes Buch, dessen Karten die Reiter sind
  const shelf = root.querySelector('.shelf-view');
  // B-284 Teil C: Eisenecken am Einband (nur im Albtraum sichtbar)
  if (shelf) root.querySelector('.map-book')?.insertAdjacentHTML('afterbegin', `<span class="ob-nm" aria-hidden="true">${ironCornersHtml()}</span>`);
  const wrap = root.querySelector('.map-book-wrap');
  // B-306: Weihnachts-Aktion (Zeitfenster, Modus Normal, Freischaltung); Datum für Tests über opts.now
  const promo = () => xmasPromoState(progress, view, (opts.now ?? (() => new Date()))());
  if (!root.querySelector('#xmas-defs')) root.insertAdjacentHTML('afterbegin', xmasDefsHtml());
  const bookBack = root.querySelector('#book-back');
  let bookId = MAP_BOOKS[0]?.id ?? null;
  let onShelf = !!shelf;
  // B-266: in der Albtraum-Ansicht nur Karten mit Albtraum. B-284: mit Regal zeigt das Buch alle seine Karten,
  // eine Karte ohne Albtraum ist dort eine gesperrte Zeile „nur Normal“ (Wechsel behält die gewählte Karte)
  const modeCards = () => (view === 'endless' ? ecards : view === 'nightmare' && !shelf ? cards.filter((c) => NIGHTMARE_MAP_ORDER.includes(c.id)) : cards);
  // B-284: nur die Karten des aufgeschlagenen Buchs, in dessen Reihenfolge (leer: alle, z. B. Buch ohne Karte im Modus)
  const viewCards = () => {
    const all = modeCards();
    if (!shelf) return all;
    const inBook = bookMaps(bookId).map((id) => all.find((c) => c.id === id)).filter(Boolean);
    return inBook.length ? inBook : all;
  };
  const cardOf = (id) => viewCards().find((c) => c.id === id) ?? viewCards()[0];
  // Endlos noch nicht fertig: Knopf bleibt sichtbar, aber ausgegraut und ohne Wirkung (Testseite: offen)
  const endlessReady = opts.endlessReady ?? true;
  const bookOpts = { endlessReady, mapsOpen: !!opts.mapsOpen };
  const currentView = () => bookView(cardOf(selected), view, progress, {}, bookOpts);
  const tabBtn = (id) => tabs?.querySelector(`.map-tab[data-map="${id}"]`);
  // B-266: Blätterleisten ab 7 Karten (tabPager); tabOff = erster sichtbarer Reiter im Fenster .map-tabs
  const col = root.querySelector('.tabs-col');
  const upBtn = root.querySelector('.tabs-up');
  const downBtn = root.querySelector('.tabs-down');
  let tabOff = 0;
  const phone = () => !!window.matchMedia?.('(orientation: landscape) and (max-height: 519.98px)').matches;
  // Abstand zweier Reiter im Fenster (0 = nicht messbar, z. B. verborgen)
  function tabStep() {
    const list = tabs?.querySelectorAll('.map-tab') ?? [];
    return list.length > 1 ? list[1].offsetTop - list[0].offsetTop : 0;
  }
  // Reiter, die ganz ins Fenster passen; ohne Messung der Richtwert SCREENS.tabsPerPage
  function tabsPer() {
    const step = tabStep(), first = tabs?.querySelector('.map-tab');
    if (!step || !tabs.clientHeight) return SCREENS.tabsPerPage[phone() ? 'phone' : 'desktop'];
    const cs = getComputedStyle(tabs);
    const inner = tabs.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    return Math.max(1, Math.floor((inner + step - first.offsetHeight + 1) / step));
  }
  function scrollTabsTo(off) {
    const step = tabStep();
    if (!tabs || !step) return;
    const n = viewCards().length;
    tabs.scrollTop = off >= n - tabsPer() ? tabs.scrollHeight : off * step; // letztes Fenster: ganz nach unten
  }
  // Leisten beschriften; ensure: gewählte Karte ins Fenster holen; scroll: Fenster auf tabOff stellen
  function updatePager({ ensure = false, scroll = true } = {}) {
    const list = viewCards();
    const paged = list.length > SCREENS.tabsMax;
    col?.classList.toggle('paged', paged);
    if (upBtn) upBtn.hidden = !paged;
    if (downBtn) downBtn.hidden = !paged;
    if (!paged) { tabOff = 0; if (tabs) tabs.scrollTop = 0; return; }
    const short = phone();
    let pg = tabPager(list.length, tabsPer(), tabOff, { short });
    const i = list.findIndex((c) => c.id === selected);
    if (ensure && i >= 0) pg = tabPager(list.length, pg.per, tabOffFor(i, pg.off, pg.per), { short });
    tabOff = pg.off;
    if (scroll) scrollTabsTo(tabOff);
    for (const [btn, bar, dir] of [[upBtn, pg.up, 'oben'], [downBtn, pg.down, 'unten']]) {
      if (!btn) continue;
      btn.querySelector('.tabs-label').textContent = bar.text;
      btn.disabled = bar.disabled;
      btn.dataset.off = String(bar.off);
      btn.setAttribute('aria-label', `Karten nach ${dir} blättern, ${short && !bar.disabled ? `Karten ${bar.text}` : bar.text}`);
    }
    const mark = downBtn?.querySelector('.tabs-new');
    if (mark) mark.hidden = !newBelow(list, pg.off, pg.per);
  }
  for (const btn of [upBtn, downBtn]) {
    btn?.addEventListener('click', () => {
      if (btn.disabled) return;
      tabOff = Number(btn.dataset.off) || 0;
      updatePager();
    });
  }
  // Mausrad und Wischen scrollen nativ (Einrasten); die Leisten folgen
  tabs?.addEventListener('scroll', () => {
    const step = tabStep();
    if (!step || !col?.classList.contains('paged')) return;
    const atEnd = tabs.scrollTop >= tabs.scrollHeight - tabs.clientHeight - 1;
    tabOff = atEnd ? viewCards().length : Math.round(tabs.scrollTop / step); // am Ende: tabPager klemmt auf n - per
    updatePager({ scroll: false });
  }, { passive: true });
  window.addEventListener?.('resize', () => { if (!root.hidden) updatePager({ ensure: true }); });

  const sym = root.querySelector('.start-sym');
  const title = root.querySelector('.start-title');
  const sub = root.querySelector('.start-sub');
  function build() {
    progress = opts.getProgress();
    cards = mapCards(progress, { allOpen: opts.allOpen, mapsOpen: opts.mapsOpen });
    ecards = endlessCards(progress, opts.getRuns?.() ?? {}, { allOpen: opts.allOpen });
    if (!cards.some((c) => c.id === selected)) selected = cards[0]?.id ?? null;
    const nm = view === 'nightmare';
    const en = view === 'endless'; // B-235
    root.classList.toggle('nightmare', nm);
    root.classList.toggle('endless', en);
    for (const b of modeBar?.querySelectorAll('button') ?? []) b.setAttribute('aria-checked', String(b.dataset.mode === view));
    // B-191: Kopf (Symbol, Titel, Untertitel) und Zähler je Ansicht
    const hv = startHeadView(view);
    if (title) title.textContent = hv.title;
    if (sub) sub.textContent = hv.sub;
    if (sym) sym.innerHTML = nm ? badgeSvg(60, 3) : en ? INF_SVG(60) : FLAG_SVG;
    if (counter) {
      const text = nm ? badgeCounterText(progress) : en ? endlessCounterText(progress) : starCounterText(progress);
      const main = text.split(' · ')[0]; // B-237: Endlos-Abzeichen folgen als Mini-Abzeichen mit Zahl
      const [word, num] = [main.slice(0, main.indexOf(' ')), main.slice(main.indexOf(' ') + 1)];
      const enBadges = en ? endlessBadgeCount(progress) : 0;
      const extra = enBadges > 0 ? `${badgeSvg(20, endlessBestTier(progress))}<span class="bc-num" aria-hidden="true">${enBadges}</span>` : '';
      counter.setAttribute('aria-label', text);
      counter.innerHTML = `${nm ? badgeSvg(38, 3) : en ? INF_SVG(36) : starSvg(true, 36)}<span aria-hidden="true"><span class="bc-word">${word} </span><span class="bc-num">${num}</span></span>${extra}`;
    }
    if (tabs) {
      tabs.innerHTML = viewCards().map((c) => rowHtml(c, view, progress, 24, promo())).join('');
    }
    fillChapter();
    markTabs();
    updatePager({ ensure: true }); // B-266
    fillBook();
    renderShelf();
  }
  // B-284 Teil B: Kopf und Summe der linken Buchseite, Farbe des Einbands, Albtraum-Kennung (.nm; Look folgt in Teil C)
  function fillChapter() {
    if (!book || !shelf) return;
    const c = chapterView(bookId, view, progress, { allOpen: opts.allOpen, mapsOpen: opts.mapsOpen });
    if (!c) return;
    const k = c.event ? 'ev' : Math.min(c.n, 3);
    book.style.setProperty('--book-a', `var(--book-${k}-a)`);
    book.style.setProperty('--book-b', `var(--book-${k}-b)`);
    book.classList.toggle('nm', view === 'nightmare');
    if (nmReg) { // B-284 Teil C: Sperre gilt im Regal und im Buch; Schloss im Knopf
      const locked = nmLocked();
      if (locked) nmReg.setAttribute('aria-disabled', 'true');
      else nmReg.removeAttribute('aria-disabled');
      nmReg.classList.toggle('locked', locked);
      if (locked && !nmReg.querySelector('.mode-lock')) nmReg.insertAdjacentHTML('beforeend', `<span class="mode-lock">${SMALL_LOCK}</span>`);
      nmReg.setAttribute('aria-label', locked ? `Albtraum, gesperrt: ${NM_REG_LOCKED}` : 'Albtraum');
    }
    const set = (sel, v) => { const el = book.querySelector(sel); if (el) el.innerHTML = v; };
    set('.ob-chap', c.chap);
    set('.ob-title', c.title);
    const sumEl = book.querySelector('.ob-sum');
    if (sumEl) {
      sumEl.innerHTML = `${view === 'nightmare' ? badgeSvg(20, 3) : starSvg(true, 20)}<span>${c.sum} / ${c.max}</span>`;
      sumEl.setAttribute('aria-label', c.sumLabel);
    }
  }
  // Hinweis neben dem Zurück-Knopf (Register Albtraum gesperrt); leer = aus
  const hintBox = root.querySelector('.ob-hint');
  const nmReg = modeBar?.querySelector('button[data-mode="nightmare"]');
  // B-284 Teil C: Albtraum bleibt zu, solange keine Karte 3 Sterne hat (Regal, Register und ←/→)
  const nmLocked = () => !!shelf && view !== 'nightmare' && !cards.some((c) => c.nightmare);
  // Moduswechsel mit Sperre: gesperrter Albtraum zeigt nur den Hinweis, der Modus bleibt
  function tryView(v) {
    if (v === 'nightmare' && nmLocked()) { showHint(NM_REG_LOCKED); return; }
    showHint();
    setView(v);
  }
  function showHint(text = '') {
    if (!hintBox) return;
    hintBox.textContent = text;
    hintBox.hidden = !text;
  }
  // B-284: Regal neu zeichnen (Lage aus shelfLayout für die aktuelle Fenstergröße)
  function renderShelf() {
    if (!shelf || !progress) return;
    const L = shelfLayout(window.innerWidth, window.innerHeight);
    shelf.dataset.size = L.size;
    shelf.classList.toggle('nm', view === 'nightmare'); // B-284 Teil C: Regal bei Nacht
    shelf.dataset.map = selected ?? ''; // vorgewählte Karte (Enter öffnet ihr Buch)
    shelf.innerHTML = shelfHtml(shelfView(progress, view, { allOpen: opts.allOpen, mapsOpen: opts.mapsOpen }), L, promo());
    for (const b of shelf.querySelectorAll('.shelf-bm[data-map]')) paintThumb(b.querySelector('canvas'), b.dataset.map, { night: view === 'nightmare' });
    fitShelfNames(shelf); // B-293
    document.fonts?.ready.then(() => { if (!root.hidden && onShelf) fitShelfNames(shelf); }); // nach dem Laden der Schrift neu messen
  }
  // Regal zeigen; focusBook: Fokus auf dieses Buch (Rückkehr aus dem Kartenblatt)
  function showShelf(focusBook = null) {
    if (!shelf) return;
    onShelf = true;
    showHint();
    root.classList.add('shelf');
    document.body.classList.remove('on-book');
    document.body.classList.add('on-shelf');
    shelf.hidden = false;
    if (wrap) wrap.hidden = true;
    renderShelf();
    if (focusBook) shelf.querySelector(`.shelf-book[data-book="${focusBook}"]`)?.focus({ preventScroll: true });
  }
  // Buch aufschlagen: Kartenblatt mit den Karten des Buchs, mapId gewählt (sonst die erste Karte des Buchs)
  function openBook(id, mapId = null) {
    if (!shelf) return;
    bookId = id;
    onShelf = false;
    showHint();
    root.classList.remove('shelf');
    document.body.classList.remove('on-shelf');
    document.body.classList.add('on-book');
    shelf.hidden = true;
    if (wrap) wrap.hidden = false;
    const list = viewCards();
    selected = list.find((c) => c.id === mapId)?.id ?? list[0]?.id ?? selected;
    build();
    updatePager({ ensure: true });
    tabBtn(selected)?.focus({ preventScroll: true });
  }
  // Buch im Regal aufschlagen: Ton, Deckel klappt auf (CSS .opening), danach das offene Buch mit Einblenden (.book-enter)
  let opening = null;
  function openBookAnimated(id, mapId = null) {
    if (!shelf || !id || opening) return;
    opts.onBookOpen?.(view);
    const el = shelf.querySelector(`.shelf-book[data-book="${id}"]`);
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const done = () => {
      opening = null;
      shelf.classList.remove('opening-book');
      el?.classList.remove('opening');
      if (root.hidden || !onShelf) return; // inzwischen geschlossen
      openBook(id, mapId);
      if (still || !wrap) return;
      wrap.classList.remove('book-enter');
      void wrap.offsetWidth; // Animation neu starten
      wrap.classList.add('book-enter');
    };
    if (still || !el) { done(); return; }
    el.classList.add('opening');
    shelf.classList.add('opening-book');
    opening = setTimeout(done, SCREENS.bookOpenMs);
  }
  wrap?.addEventListener('animationend', (ev) => { if (ev.animationName === 'book-enter') wrap.classList.remove('book-enter'); });
  shelf?.addEventListener('click', (ev) => {
    const t = ev.target instanceof Element ? ev.target : null;
    if (t?.closest('[data-xmas-go]')) { // B-306: Schild-Knopf bzw. Siegel: vor dem Sieg die Karte ansehen, danach spielen
      if (promo()?.unlocked) pick(XMAS_PROMO.map);
      else openBookAnimated(XMAS_PROMO.book, XMAS_PROMO.map);
      return;
    }
    const bm = t?.closest('.shelf-bm');
    if (bm) { openBookAnimated(bm.dataset.book ?? bookOf(bm.dataset.map)?.id, bm.dataset.map); return; }
    const bk = t?.closest('.shelf-book');
    if (bk) openBookAnimated(bk.dataset.book);
  });
  bookBack?.addEventListener('click', () => showShelf(bookId));
  window.addEventListener?.('resize', () => { if (root.hidden) return; if (onShelf) renderShelf(); else fitBook(); });
  document.fonts?.ready.then(() => { if (!root.hidden && !onShelf) fitBook(); }); // nach dem Laden der Schrift neu messen
  function markTabs() {
    for (const b of tabs?.querySelectorAll('.map-tab') ?? []) {
      const on = b.dataset.map === cardOf(selected)?.id; // B-284: Karte ohne Zeile in diesem Modus (z. B. ohne Albtraum): die Zeile, die das Buch zeigt
      b.classList.toggle('current', on);
      b.setAttribute('aria-pressed', String(on)); // B-284 Teil B: Zeilen sind Knöpfe
    }
  }
  // Buchinhalt aus bookView zur gewählten Karte
  function fillBook() {
    if (!book) return;
    const card = cardOf(selected);
    if (!card) return;
    const v = bookView(card, view, progress, {}, bookOpts);
    for (const k of pagesEl?.querySelectorAll(':scope > * > *') ?? []) k.style.opacity = '';
    const locked = v.primary.kind !== 'play';
    const en = view === 'endless';
    book.classList.toggle('locked', locked);
    const thumb = q('.book-thumb');
    if (thumb) {
      for (const el of thumb.querySelectorAll('.map-lock')) el.remove();
      thumb.insertAdjacentHTML('beforeend', bookThumbExtraHtml(card.id, view, locked));
      const page = thumb.parentElement;
      for (const el of page.querySelectorAll('.xmas-ribbon')) el.remove();
      if (card.id === XMAS_PROMO.map && view === 'normal') page.insertAdjacentHTML('beforeend', xmasRibbonHtml(promo())); // B-306: Band „Sieg schaltet den Skin frei“
      const cv = thumb.querySelector('canvas');
      if (cv) paintThumb(cv, card.id, { night: view === 'nightmare' });
    }
    const info = MAP_INFO[card.id];
    q('.book-desc').textContent = info?.desc ?? '';
    q('.book-facts').innerHTML = (info?.facts ?? []).map((f) => `<li>${FACT_SVG}${f}</li>`).join('');
    if (ribbonEl) ribbonEl.innerHTML = ribbonHtml(v.ribbon, view);
    q('.book-no').textContent = `Karte ${viewCards().indexOf(card) + 1} von ${viewCards().length}`;
    q('.book-name').innerHTML = `${locked ? LOCK_SVG : ''}<span class="bn-text">${v.name}</span>`;
    q('.book-rating').innerHTML = ratingHtml(card, view, progress, 40);
    q('.book-status').textContent = v.status;
    q('.book-next b').textContent = `${v.nextHead}:`;
    q('.book-next-text').textContent = v.next;
    q('.book-next-sub').textContent = v.nextSub;
    q('.book-goals-head').textContent = en ? 'Meilensteine' : 'Ziele';
    const goals = q('.book-goals');
    goals.innerHTML = goalsHtml(view, v.goals);
    goals.hidden = en;
    const track = q('.book-track');
    track.hidden = !en;
    if (en) {
      const tv = endlessTrackView(card.bestWave ?? 0, card.badge ?? 0);
      track.querySelector('.track-fill').style.width = `${tv.fill}%`;
      track.querySelector('.track-rec').textContent = `Rekord ${card.bestWave ?? 0}`;
      for (const el of track.querySelectorAll('.track-mark')) el.remove();
      track.insertAdjacentHTML('beforeend', tv.marks.map((m) => `<span class="track-mark" style="left: ${m.left}%">${badgeSvg(26, m.tier)}<span class="track-label">${m.wave}</span></span>`).join(''));
    }
    const hintEl = q('.book-hint');
    hintEl.hidden = !v.hint;
    hintEl.textContent = v.hint ?? '';
    if (playBtn) playBtn.innerHTML = `${v.primary.kind === 'play' ? PLAY_SVG : GO_SVG}<span class="long">${v.primary.text}</span><span class="short">${v.primary.short}</span>`;
    if (newBtn) {
      newBtn.hidden = !v.second;
      if (v.second) {
        newBtn.querySelector('.long').textContent = v.second.text;
        newBtn.querySelector('.short').textContent = v.second.short;
        newBtn.setAttribute('aria-label', `${v.name}: neuen Endlos-Lauf starten`);
      }
    }
    fitBook(); // B-293
  }
  // B-293: lange Kartennamen in Zeilen und Titel des Buchs einpassen (Messung nur bei sichtbarem Buch)
  function fitBook() {
    if (!book || !wrap || wrap.hidden) return;
    for (const el of book.querySelectorAll('.ob-name, .bn-text, .book-play > span, .book-new > span')) fitText(el, { minRatio: SHELF.fitBookRatio });
    revealRow(selected);
  }
  // gewählte Zeile in der scrollbaren Liste sichtbar halten (Liste ist ab etwa 5 Karten höher als die Buchseite)
  function revealRow(id) {
    const b = tabBtn(id);
    if (!tabs || !b) return;
    const t = tabs.getBoundingClientRect(), r = b.getBoundingClientRect();
    if (r.top < t.top) tabs.scrollTop -= t.top - r.top;
    else if (r.bottom > t.bottom) tabs.scrollTop += r.bottom - t.bottom;
  }
  // Wechsel der gewählten Karte: Inhalt wird sofort neu gefüllt (Zustand, Goldknopf und Vorleser stimmen gleich)
  // und blendet 120 ms ein (Übergang in style.css); reduced motion ohne Blende
  function fadeFill() {
    fillBook();
    const kids = [...(pagesEl?.querySelectorAll(':scope > * > *') ?? [])];
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || root.hidden || !kids.length) return;
    kids.forEach((k) => { k.style.transition = 'none'; k.style.opacity = '0'; });
    void pagesEl.offsetWidth; // Startwert 0 festschreiben, damit der Übergang läuft
    kids.forEach((k) => { k.style.transition = ''; k.style.opacity = ''; });
  }
  function select(id) {
    if (!id || id === selected) return;
    // B-284: Karte aus einem anderen Buch (z. B. Goldknopf „Zur Karte …“): dieses Buch aufschlagen
    if (shelf && !onShelf && !viewCards().some((c) => c.id === id) && bookOf(id)) { openBook(bookOf(id).id, id); return; }
    selected = id;
    markTabs();
    updatePager({ ensure: true }); // B-266: gewählte Karte im Fenster
    fadeFill();
  }
  function setView(v) {
    if (v === view || (v === 'endless' && !endlessReady)) return;
    const tabFocus = !!tabs?.contains(document.activeElement);
    view = v;
    build(); // gewählte Karte bleibt
    if (tabFocus) tabBtn(selected)?.focus({ preventScroll: true });
  }
  // Goldknopf: play startet (Endlos setzt einen gespeicherten Lauf fort), goto wählt die Zielkarte, mode wechselt den Modus
  function runPrimary() {
    const p = currentView().primary;
    if (p.kind === 'play') pick(p.target, view);
    else if (p.kind === 'goto') select(p.target);
    else if (p.kind === 'mode') setView(p.target);
  }
  modeBar?.addEventListener('click', (ev) => {
    const b = ev.target instanceof Element ? ev.target.closest('button[data-mode]') : null;
    if (!b) return;
    tryView(['nightmare', 'endless'].includes(b.dataset.mode) ? b.dataset.mode : 'normal');
  });
  tabs?.addEventListener('click', (ev) => {
    const b = ev.target instanceof Element ? ev.target.closest('.map-tab') : null;
    if (b) select(b.dataset.map);
  });
  // Doppelklick auf einen offenen Reiter startet direkt
  tabs?.addEventListener('dblclick', (ev) => {
    const b = ev.target instanceof Element ? ev.target.closest('.map-tab') : null;
    if (!b || b.classList.contains('locked')) return;
    select(b.dataset.map);
    pick(b.dataset.map, view);
  });
  // Fokus = gewählt (auch per Tab, auch auf gesperrte Reiter)
  tabs?.addEventListener('focusin', (ev) => {
    const b = ev.target instanceof Element ? ev.target.closest('.map-tab') : null;
    if (b) select(b.dataset.map);
  });
  playBtn?.addEventListener('click', runPrimary);
  // B-235: „Neuer Lauf“ (nur mit gespeichertem Lauf)
  newBtn?.addEventListener('click', () => pick(selected, 'endless', { resume: false }));
  // Band links: „Umschalten“ wechselt den Modus
  ribbonEl?.addEventListener('click', (ev) => {
    const b = ev.target instanceof Element ? ev.target.closest('button[data-mode-to]') : null;
    if (b) setView(b.dataset.modeTo);
  });
  // B-235: Endlos: extra.resume (Fortsetzen); ohne Angabe setzt die Karte einen gespeicherten Lauf fort
  function pick(id, mode = 'normal', extra) {
    if (mode === 'endless') {
      if (!endlessReady) return;
      const ec = ecards.find((c) => c.id === id);
      if (!ec?.open) return;
      extra = { resume: extra?.resume ?? ec.resumeWave > 0 };
    } else {
      const card = cards.find((c) => c.id === id);
      if (!card?.open || (mode === 'nightmare' && !card.nightmare)) return;
    }
    if (closable && opts.confirmLeave && !opts.confirmLeave()) return; // laufendes Spiel nicht ungefragt verwerfen
    hide();
    if (mode === 'endless') opts.onPick(id, mode, extra);
    else opts.onPick(id, mode);
  }
  // atShelf: auch aus dem Spiel heraus das Regal statt des Buchs (Home-Knopf im HUD)
  function show(canClose = false, { atShelf = false } = {}) {
    closable = canClose;
    if (back) back.hidden = !canClose;
    view = ['nightmare', 'endless'].includes(opts.currentMode?.()) ? opts.currentMode() : 'normal';
    if (view === 'endless' && !endlessReady) view = 'normal';
    selected = opts.currentMap();
    bookId = bookOf(selected)?.id ?? bookId;
    build();
    root.hidden = false;
    document.body.classList.add('on-start');
    // B-284: beim Laden und über den Home-Knopf das Regal (im Modus der Karte, Fokus auf ihr Buch), vom Spielende gleich das Buch
    if (shelf && !canClose) showShelf();
    else if (shelf && atShelf) showShelf(bookId);
    else if (shelf) openBook(bookId, selected);
    updatePager({ ensure: true }); // B-266: erst jetzt messbar
    root.scrollTop = 0;
    if (!onShelf) tabBtn(selected)?.focus({ preventScroll: true });
  }
  function hide() {
    root.hidden = true;
    document.body.classList.remove('on-start', 'on-shelf', 'on-book');
  }
  const MODES = ['normal', 'nightmare', 'endless'];
  function handleKey(ev) {
    if (root.hidden) return false;
    const key = ev.key;
    // Ton (M) und Bedienung oben rechts bleiben erreichbar
    const onTopButton = ev.target instanceof Element && ev.target.closest('.top-buttons');
    if (key.toLowerCase() === 'm') return false;
    if (onTopButton && (key === 'Enter' || key === ' ')) return true; // Knopf löst selbst aus, Spiel bekommt die Taste nicht
    // Eigene Knöpfe lösen selbst aus (Umschalter, „Aussehen“, „Zurück“, Buch-Knöpfe, Band)
    const ownButton = ev.target instanceof Element && ev.target.closest('.start-mode, .cos-open, .start-back, .book-play, .book-new, .book-ribbon, .shelf-view button, #book-back');
    if (ownButton && (key === 'Enter' || key === ' ')) return true;
    // B-284: im Regal wählen Buch und Lesezeichen (Tab, Enter); ←/→ wechselt den Modus, Esc schließt wie bisher
    if (onShelf && shelf) {
      if (key === 'ArrowLeft' || key === 'ArrowRight') {
        ev.preventDefault();
        const i = MODES.indexOf(view) + (key === 'ArrowLeft' ? -1 : 1);
        tryView(MODES[Math.max(0, Math.min(MODES.length - 1, i))]);
      } else if (key === 'Enter' || key === ' ') {
        ev.preventDefault();
        openBookAnimated(bookOf(selected)?.id ?? bookId, selected);
      } else if (key === 'Escape') close();
      return true;
    }
    if (key === 'Escape' && shelf) { showShelf(bookId); return true; } // Kartenblatt: Esc zurück zum Regal
    if (key === 'ArrowUp' || key === 'ArrowDown') {
      // ↑/↓: voriger/nächster Reiter, auch gesperrte
      ev.preventDefault();
      const all = viewCards().map((c) => ({ ...c, open: true }));
      select(moveFocus(all, selected, key === 'ArrowUp' ? -1 : 1));
      tabBtn(selected)?.focus({ preventScroll: true });
    } else if (key === 'ArrowLeft' || key === 'ArrowRight') {
      // ←/→: Modus wechseln, Karte bleibt
      ev.preventDefault();
      const i = MODES.indexOf(view) + (key === 'ArrowLeft' ? -1 : 1);
      tryView(MODES[Math.max(0, Math.min(MODES.length - 1, i))]); // B-284 Teil C: gleiche Sperre wie der Klick
    } else if (key === 'Enter' || key === ' ') {
      ev.preventDefault();
      runPrimary();
    } else if (key === 'Escape') close();
    return true; // alle Spieltasten sind gesperrt (Tab bewegt weiter den Fokus, main.js nutzt Tab nicht)
  }
  function close() { if (closable) hide(); }
  // B-284: view() = aktuelle Ansicht ('normal' | 'nightmare' | 'endless'), z. B. für die Menümusik
  return { show, hide, handleKey, isOpen: () => !root.hidden, view: () => view };
}

// ---------- B-185: Menü „Aussehen“ (Bauvorlage docs/design/elemente/Kosmetik-Aussehen.md) ----------
export const COS_LOCKED_NIGHT = 'Gold im Albtraum nötig';
export const COS_LOCKED_GOLD = 'Gold auf allen Karten nötig';
// Zeilen des Menüs: je Karte (MAP_ORDER) der Nacht-Look, dazu die goldenen Türme mit Fortschritt.
// on = freigeschaltet und nicht abgeschaltet; gesperrt = immer aus.
// B-191: state (Zustandswort), sub (Unterzeile: frei mit Stilname, gesperrt mit Grund und eigener Stufe), tier (bestes Abzeichen)
const tierName = (t) => (t > 0 ? BADGE_TIERS[t - 1] : 'kein Abzeichen');
export function cosmeticsView(progress) {
  const row = (key, mapId, title, unlocked, chosen, reason) => {
    const on = unlocked && chosen;
    return { key, mapId, title, unlocked, on, reason: unlocked ? '' : reason,
      state: unlocked ? (on ? 'An' : 'Aus') : 'Gesperrt',
      label: `${title}, ${unlocked ? (on ? 'an' : 'aus') : 'gesperrt'}` };
  };
  const night = NIGHTMARE_MAP_ORDER.map((id) => { // B-266: nur Karten mit Albtraum
    const r = row(`night:${id}`, id, `${COSMETICS.night.name} ${MAPS[id].name}`, isNightUnlocked(progress, id), nightLookChosen(progress, id), COS_LOCKED_NIGHT);
    const tier = nightmareProgress(progress, id).badge ?? 0;
    return { ...r, tier, sub: r.unlocked ? 'Frei' : `${COS_LOCKED_NIGHT} (du: ${tierName(tier)})` };
  });
  const prog = goldMapsProgress(progress);
  const g = row('gold', null, COSMETICS.goldTowers.name, isGoldTowersUnlocked(progress), goldTowersChosen(progress), COS_LOCKED_GOLD);
  const gold = { ...g, sub: g.unlocked ? 'Frei · alle Türme in Gold' : `${COS_LOCKED_GOLD} (du: ${prog.done} / ${prog.total})`,
    done: prog.done, total: prog.total, progressText: `Gold auf ${prog.done} / ${prog.total} Karten` };
  return { night, gold };
}
// Eine Zeile als HTML: Mini-Vorschau (Canvas, main/screens malt), Name mit Unterzeile, Zustandswort, Schalter rechts.
// name: sichtbarer Name (beim Nacht-Look nur die Karte). Gesperrt: Schloss in Vorschau, Name und Schalter.
function cosRowHtml(r, name) {
  const lock = r.unlocked ? '' : SMALL_LOCK;
  const mini = r.mapId
    ? `<canvas class="cos-mini" data-map="${r.mapId}" width="128" height="88"></canvas>`
    : '<canvas class="cos-mini cos-mini-gold" width="120" height="88"></canvas>';
  return `<div class="cos-row${r.unlocked ? '' : ' locked'}" data-row="${r.key}"><span class="cos-thumb">${mini}${lock}</span>`
    + `<span class="cos-text"><span class="cos-name">${lock}${name}</span><span class="cos-sub">${r.sub}</span></span>`
    + `<span class="cos-state">${r.state}</span>`
    + `<button type="button" class="sw" role="switch" data-key="${r.key}" aria-checked="${r.on}" aria-label="${r.label}"${r.unlocked ? '' : ' disabled'}><span class="knob"></span>${lock}</button></div>`;
}
// B-305: Zeile „Gegner-Skins“ im Menü Aussehen (rein, testbar). avail = wählbare Sätze, choice = gewählter Satz oder null.
// Ohne wählbaren Satz keine Zeile (null). Schaltet wie der Startknopf durch: aus, Satz 1, Satz 2, aus.
export const COS_SKIN_NAME = 'Gegner-Skins';
export const COS_SKIN_HINT = 'Nur Optik, keine Spielwerte';
export function skinRowView(avail, choice) {
  if (!avail?.length) return null;
  const on = choice != null && avail.includes(choice);
  const setName = on ? (skinSet(choice)?.name ?? choice) : '';
  return { key: 'skin', title: COS_SKIN_NAME, unlocked: true, on, setName,
    state: on ? 'An' : 'Aus', sub: on ? `${setName} · Nur Optik` : COS_SKIN_HINT,
    label: `${COS_SKIN_NAME}, ${on ? `an: ${setName}` : 'aus'}` };
}
const SKIN_STAR = '<svg width="22" height="22" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 L17 11 L25 11 L19 16 L21 24 L14 19 L7 24 L9 16 L3 11 L11 11 Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/></svg>';
function skinSectionHtml(r) {
  return `<h3 class="cos-sec">${SKIN_STAR}${COS_SKIN_NAME}</h3><div class="cos-row" data-row="skin"><span class="cos-thumb">${SKIN_STAR}</span>`
    + `<span class="cos-text"><span class="cos-name">${COS_SKIN_NAME}</span><span class="cos-sub">${r.sub}</span></span>`
    + `<span class="cos-state">${r.state}</span>`
    + `<button type="button" class="sw" role="switch" data-key="skin" aria-checked="${r.on}" aria-label="${r.label}"><span class="knob"></span></button></div>`;
}
const MOON_SEC = (size) => MOON_SVG(size).replace('class="moon"', 'class="moon cos-moon"');
// Inhalt der Plakette (rein, testbar). Fortschrittsleiste mit Medaillenreihe nur, solange die goldenen Türme gesperrt sind.
export function cosmeticsHtml(view) {
  const g = view.gold;
  const pct = g.total ? Math.round((100 * g.done) / g.total) : 0;
  const medals = view.night.map((r) => `<span>${badgeSvg(24, r.tier >= BADGE_TIERS.length ? BADGE_TIERS.length : 0)}${MAPS[r.mapId].name}</span>`).join('');
  const prog = g.unlocked ? '' : `<div class="cos-prog"><span class="cos-prog-text">${g.progressText}</span>`
    + `<span class="cos-bar" role="progressbar" aria-label="${g.progressText}" aria-valuemin="0" aria-valuemax="${g.total}" aria-valuenow="${g.done}"><span style="width:${pct}%"></span></span>`
    + `<span class="cos-medals" aria-hidden="true">${medals}</span></div>`;
  return `<h3 class="cos-sec">${MOON_SEC(22)}${COSMETICS.night.name} je Karte</h3>${view.night.map((r) => cosRowHtml(r, MAPS[r.mapId].name)).join('')}`
    + `<h3 class="cos-sec">${MOON_SEC(22)}${COSMETICS.goldTowers.name}</h3>${cosRowHtml(g, COSMETICS.goldTowers.name)}${prog}`
    + (view.skin ? skinSectionHtml(view.skin) : '');
}
// B-191: Vorschau rechts (ab 1200 px Breite) für eine Zeile (rein, testbar): Titel, Zustand, Beschriftungen und Freischalt-Kasten.
export function cosPreviewView(view, key) {
  const r = view.night.find((x) => x.key === key) ?? (key === 'gold' ? view.gold : view.night[0]);
  const state = r.state;
  if (!r.mapId) {
    return { key: r.key, title: `Vorschau: ${COSMETICS.goldTowers.name}`, state, kind: 'gold', unlocked: r.unlocked,
      text: 'Gleiche Türme, gleiche Werte: Holz und Stein werden zu Gold, dazu ein leises Funkeln.',
      unlockTitle: r.unlocked ? 'Freigeschaltet mit Gold auf allen Karten' : 'Gold-Abzeichen auf allen Karten holen',
      unlockText: `Welle ${MAX_WAVES} im Albtraum, ohne Lebensverlust und mit der Bedingung jeder Karte. Du hast: Gold auf ${view.gold.done} / ${view.gold.total} Karten.` };
  }
  const name = MAPS[r.mapId].name;
  const cond = badgeConditions(r.mapId);
  return { key: r.key, title: `Vorschau: ${name}`, state, kind: 'night', mapId: r.mapId, unlocked: r.unlocked, nightLabel: COSMETICS.night.name,
    text: `Im ${COSMETICS.night.name} spielst du ${name} im Aussehen des Albtraums, auch im Normalmodus. Nur Optik, keine Spielwerte.`,
    unlockTitle: r.unlocked ? `Freigeschaltet mit Gold auf ${name}` : `Gold-Abzeichen auf ${name} holen`,
    unlockText: `${cond.join(', ')}. Du hast: ${tierName(r.tier)}.` };
}
// Schalter umlegen (verändert progress); false, wenn gesperrt oder unbekannt.
export function toggleCosmetic(progress, key) {
  const view = cosmeticsView(progress);
  if (key === 'gold') return setGoldTowers(progress, !view.gold.on);
  const r = view.night.find((x) => x.key === key);
  return r ? setNightLook(progress, r.mapId, !r.on) : false;
}

// B-191: Türme fürs Menü „Aussehen“ (nur Browser): Figuren über drawTowerFigure, golden wie im Spiel (GOLD_TOWER_STYLE)
const PREVIEW_TOWERS = ['arrow', 'cannon', 'frost', 'lightning', 'sniper'];
function paintTowers(cv, types, gold, footY = cv.height - 8, scale = 1) {
  const c = cv.getContext('2d');
  const step = cv.width / types.length;
  types.forEach((type, i) => {
    if (!TOWER_TYPES[type]) return;
    c.save();
    c.translate(step * (i + 0.5), footY);
    c.scale(scale, scale);
    drawTowerFigure(c, { type, x: 0, y: -towerFootY({ y: 0 }), level: 1, angle: -Math.PI / 2 }, 0, 0, true, 1, gold ? { gold: true } : null);
    c.restore();
  });
}
// Vorschau „Goldene Türme“: oben 5 normal, unten 5 golden (Fußlinien bei 130 / 276 von 290, doppelt aufgelöst)
function paintTowerRows(cv) {
  const c = cv.getContext('2d');
  c.clearRect(0, 0, cv.width, cv.height);
  const k = cv.height / 290;
  paintTowers(cv, PREVIEW_TOWERS, false, 130 * k, 1.35 * k);
  paintTowers(cv, PREVIEW_TOWERS, true, 276 * k, 1.35 * k);
}
// Dialog (DOM, nur Browser). opts: getProgress(), onChange() (speichern und Optik anwenden), returnFocus (Element).
// Rückgabe: open(), close(), isOpen(), handleKey(ev) (true = Taste verbraucht).
export function mountCosmeticsMenu(root, opts) {
  const body = root.querySelector('.cos-body');
  const preview = root.querySelector('.cos-preview');
  let lastFocus = null;
  let selected = null; // B-191: gewählte Zeile (Vorschau rechts)
  function build() {
    const focusedKey = document.activeElement?.closest?.('.sw')?.dataset.key;
    const view = cosmeticsView(opts.getProgress());
    const sk = opts.getSkin?.();
    view.skin = sk ? skinRowView(sk.avail, sk.choice) : null; // B-305
    const intro = root.querySelector('.cos-intro');
    if (intro) intro.textContent = view.skin ? 'Belohnungen aus dem Albtraum und Gegner-Skins. Nur Optik, keine Spielwerte.' : 'Belohnungen aus dem Albtraum. Nur Optik, keine Spielwerte.';
    body.innerHTML = cosmeticsHtml(view);
    for (const cv of body.querySelectorAll('canvas.cos-mini[data-map]')) paintThumb(cv, cv.dataset.map, { night: true });
    const goldCv = body.querySelector('canvas.cos-mini-gold');
    if (goldCv) paintTowers(goldCv, ['arrow'], true, goldCv.height - 6, 2.4);
    if (focusedKey) body.querySelector(`.sw[data-key="${focusedKey}"]`)?.focus({ preventScroll: true });
    select(selected ?? view.night[0].key, view);
  }
  // Zeile wählen: Rahmen und Vorschau rechts
  function select(key, view = cosmeticsView(opts.getProgress())) {
    selected = key;
    for (const row of body.querySelectorAll('.cos-row')) row.classList.toggle('chosen', row.dataset.row === key);
    if (!preview || key === 'skin') return; // Skin-Zeile hat keine Vorschau, die letzte bleibt stehen
    const v = cosPreviewView(view, key);
    preview.querySelector('.cp-title').textContent = v.title;
    const st = preview.querySelector('.cp-state');
    st.textContent = v.state;
    st.dataset.state = v.state;
    preview.dataset.kind = v.kind;
    preview.querySelector('.cp-text').textContent = v.text;
    preview.querySelector('.cp-medal').innerHTML = badgeSvg(66, v.unlocked ? BADGE_TIERS.length : 0);
    preview.querySelector('.cp-utitle').textContent = v.unlockTitle;
    preview.querySelector('.cp-utext').textContent = v.unlockText;
    if (v.kind === 'night') {
      preview.querySelector('.cp-nightfig figcaption').textContent = v.nightLabel;
      paintThumb(preview.querySelector('.cp-day'), v.mapId);
      paintThumb(preview.querySelector('.cp-nightcv'), v.mapId, { night: true });
    } else {
      paintTowerRows(preview.querySelector('.cp-towers'));
    }
  }
  body.addEventListener('click', (ev) => {
    const sw = ev.target instanceof Element ? ev.target.closest('.sw') : null;
    const row = ev.target instanceof Element ? ev.target.closest('.cos-row') : null;
    if (row && !sw) { select(row.dataset.row); return; }
    if (!sw || sw.disabled) return;
    if (sw.dataset.key === 'skin') { selected = 'skin'; opts.onSkin?.(); build(); return; } // B-305
    if (toggleCosmetic(opts.getProgress(), sw.dataset.key)) { opts.onChange(); selected = sw.dataset.key; build(); }
  });
  body.addEventListener('focusin', (ev) => { // Tastatur: Fokus auf einem Schalter wählt seine Zeile
    const sw = ev.target instanceof Element ? ev.target.closest('.sw') : null;
    if (sw && sw.dataset.key !== selected) select(sw.dataset.key);
  });
  root.querySelector('.cos-close')?.addEventListener('click', close);
  root.addEventListener('click', (ev) => { if (ev.target === root) close(); }); // Tipp neben die Plakette
  function open() {
    lastFocus = document.activeElement;
    selected = null;
    build();
    root.hidden = false;
    body.scrollTop = 0;
    (body.querySelector('.sw:not(:disabled)') ?? root.querySelector('.cos-close'))?.focus({ preventScroll: true });
  }
  function close() {
    if (root.hidden) return;
    root.hidden = true;
    lastFocus?.focus?.({ preventScroll: true });
  }
  const focusables = () => [...root.querySelectorAll('button:not(:disabled)')];
  function handleKey(ev) {
    if (root.hidden) return false;
    if (ev.key === 'Escape') { ev.preventDefault(); close(); return true; }
    if (ev.key === 'Tab') { // Fokus bleibt im Dialog
      const f = focusables();
      const i = f.indexOf(document.activeElement);
      if (ev.shiftKey && i <= 0) { ev.preventDefault(); f[f.length - 1]?.focus(); }
      else if (!ev.shiftKey && i === f.length - 1) { ev.preventDefault(); f[0]?.focus(); }
      return true;
    }
    if (String(ev.key).toLowerCase() === 'm') return false; // Ton bleibt schaltbar
    return true; // Enter/Leertaste lösen den fokussierten Knopf selbst aus; keine Spieltasten
  }
  return { open, close, handleKey, isOpen: () => !root.hidden, refresh: () => { if (!root.hidden) build(); } };
}
