// Startbildschirm mit Kartenkarten und Spielende-Plakette (Stil 1, C5).
// Reine Funktionen (mapCards, endView, doneSvg) sind in Node testbar; mountStartScreen braucht das DOM
// und wird nur von main.js aufgerufen. Fortschritt wird hier nur gelesen, nie gespeichert.
import { oldWorldMapsAt, oldWorldPlaceOf, OLD_WORLD_ISLAND, WORLD_LEVELS, WORLD_INSEL, WORLDS_ATLAS, MAPS, MAX_WAVES, maxWavesFor, VIEW_WIDTH, VIEW_HEIGHT, FRAME_MARGIN, XMAS_PROMO, BADGE_TIERS, GOLD_CONDITIONS, COSMETICS, TOWER_TYPES, DAILY_REWARDS, DAILY_BADGE_NAMES, PENNANT_COLORS, CURSES, CURSE_MEDALS } from './config.js';
import { skinSet } from './skins.js';
import { xmasPromoState, xmasDefsHtml, xmasShelfHtml, xmasPillHtml, xmasRibbonHtml, xmasRowLabel, XMAS_MEDAL_SVG } from './xmas-promo.js'; // B-306
import { NM_WOOD_OF_MAP } from './nm-wood.js';
import { oldWorldReached, MAP_ORDER, NIGHTMARE_MAP_ORDER, mapProgress, bookIndexOf, isMapOpen, canEnterActTwo, isNightmareUnlocked, nightmareProgress, curseOffered, curseMedal, voyageDue } from './progress.js';
import { isGoldTowersUnlocked, isNightUnlocked, nightLookChosen, goldTowersChosen, setNightLook, setGoldTowers, isDailyRewardUnlocked, dailyRewardChosen, setDailyReward, pennantColor, setPennantColor } from './cosmetics.js';
import { badgeSvg, dailyBadgeSvg, HORN_L, HORN_R, FACE, EYE_L, EYE_R } from './badge-art.js';
import { createGame } from './game.js';
import { drawTowerFigure, towerFootY } from './render-towers.js';
import { buildPaintedSvg, rasterizePainted, paletteFor } from './render-painted.js';
import { rasterizeSceneThumb, sceneGround, sceneFor } from './painted-pirates.js'; // B-289: Karten mit fertiger Szene-SVG
import { worldView, worldLayout, placeBox, cardPosition, centeredCard, cardView, continueTarget } from './world-view.js'; // B-311c
import { drawWorldBase, drawWorldFx, drawWorldFrame } from './render-world.js';
import { INSEL_SCHILD, INSEL_SCHILD_BOX } from './scenes/insel-art.js';
import { mountWorldsAtlas } from './render-worlds.js';
import { mountOldWorld } from './render-old-world.js';
import { campaignStart, campaignTarget, followWorldTarget, worldsView } from './worlds-view.js';
import { WORLD_ACT1_TITLE, WORLD_ACT2_TITLE, WORLD_ACT3_TITLE, WORLD_STORY_ACT2, VOYAGE_TEXTS } from './world-story.js';
import { mountVoyage } from './voyage.js'; // B-395
import { mountTutorialView, preloadFigures } from './tutorial-view.js'; // B-311d: Alvas Sprachbox
import { beforeStory, dueStory, turnStory, readStory, nextStoryPage, storyLine } from './story-talk.js';

// Wert einer Option der Kartenauswahl im Band: 'meadow' (Normal) bzw. 'meadow:nightmare' (Albtraum).
export const mapSelectValue = (mapId, mode = 'normal', curse = false) => `${mapId}${mode === 'nightmare' ? ':nightmare' : ''}${curse ? ':curse' : ''}`;
export function parseMapSelectValue(value) {
  const [mapId, ...flags] = String(value).split(':');
  return { mapId, mode: flags.includes('nightmare') ? 'nightmare' : 'normal', ...(flags.includes('curse') && { curse: true }) };
}
// Optionen der Kartenauswahl im Band. testMode: zusätzlich je Karte eine Albtraum-Variante.
export function mapSelectOptions({ testMode = false } = {}) {
  const ids = Object.keys(MAPS);
  const opts = ids.map((mapId) => ({ value: mapId, mapId, mode: 'normal' }));
  if (testMode) for (const mapId of NIGHTMARE_MAP_ORDER) opts.push({ value: mapSelectValue(mapId, 'nightmare'), mapId, mode: 'nightmare' });
  return opts;
}
// B-394: Testseite: zusätzlich Albtraum mit Fluch je Karte mit Fluch, mit dem Aussehen beider Akte
export function curseSelectOptions() {
  return Object.keys(MAPS).filter((id) => MAPS[id].curse).flatMap((mapId) =>
    ['normal', 'nightmare'].map((mode) => ({ value: mapSelectValue(mapId, mode, true), mapId, mode, curse: true })));
}

export const chapterNeed = (bookIndex) => `Hol in Kapitel ${bookIndex} auf jeder Karte einen Sieg`;

// Daten je Kartenkarte in MAP_ORDER. allOpen: Testseite (alle Karten offen, auch Albtraum).
// mapsOpen: alle normalen Karten wählbar (ALL_MAPS_OPEN), Akt II bleibt an seine Freischaltung gebunden.
export function mapCards(progress, { allOpen = false, mapsOpen = false } = {}) {
  return MAP_ORDER.map((id, i) => {
    const name = MAPS[id].name;
    const open = allOpen || isMapOpen(progress, id, mapsOpen);
    const { bestWave, stars } = mapProgress(progress, id);
    const lockedBy = open ? null : chapterNeed(bookIndexOf(id));
    const last = maxWavesFor(id);
    const shown = Math.min(bestWave, last); // alte Spielstände: Rekord über der letzten Welle nur gekappt anzeigen
    const best = bestWave > 0 ? `Beste Welle ${shown} / ${last}` : 'Noch nicht gespielt';
    const line = open ? best : lockedBy;
    const label = open
      ? `${name}, ${stars > 0 ? 'geschafft' : 'noch nicht geschafft'}, ${bestWave > 0 ? `beste Welle ${shown}` : 'noch nicht gespielt'}`
      : `${name}, gesperrt: ${lockedBy}`;
    const nightmare = open && NIGHTMARE_MAP_ORDER.includes(id) && (allOpen || isNightmareUnlocked(progress, id)); // B-182: Knopf „Albtraum“ (B-266: nicht auf Karten ohne Albtraum)
    return { id, name, open, stars, bestWave, line, label, nightmare };
  });
}

// Rückfrage beim Verlassen eines laufenden Spiels über die Kartenauswahl.
export function confirmLeaveText() {
  return 'Das laufende Spiel geht dabei verloren. Neue Karte starten?';
}

// ---------- B-184: Albtraum-Abzeichen in Kartenauswahl und Siegbildschirm ----------
// Bedingungen der drei Stufen einer Karte (Bronze, Silber, Gold).
export function badgeConditions(mapId) {
  return [`Welle ${maxWavesFor(mapId, 'nightmare')} im Albtraum`, 'ohne Lebensverlust', GOLD_CONDITIONS[mapId]?.label ?? ''];
}
// Drei Slots einer Karte: Stufe, erreicht ja/nein, zugänglicher Name (z. B. „Gold: ohne Fähigkeiten, offen“).
export function badgeSlots(progress, mapId) {
  const have = nightmareProgress(progress, mapId).badge ?? 0;
  const cond = badgeConditions(mapId);
  return BADGE_TIERS.map((name, i) => ({ tier: i + 1, reached: have > i, label: `${name}: ${cond[i]}${have > i ? '' : ', offen'}` }));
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
      text: tier === 1 ? `Welle ${maxWavesFor(mapId, 'nightmare')} schaffen, ohne ein Leben zu verlieren.` : `Silber plus: ${cond[2]}.` },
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
    title: `${MAPS[mapId].name} – Welle ${wave} von ${maxWavesFor(mapId, 'nightmare')}`,
    values: [['Welle', `${wave} / ${maxWavesFor(mapId, 'nightmare')}`], ['Leben', `${Math.max(0, run.lives ?? 0)} / ${run.maxLives ?? 0}`], ['Bester Lauf', `Welle ${Math.max(best, wave)}`]],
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

// Anzeige der Spielende-Plakette: Bandfarbe, Titel und Haken (nur bei Sieg).
export function endView(status) {
  return status === 'won' ? { title: 'Gewonnen!', ribbon: '#c4452f', won: true } : { title: 'Verloren', ribbon: '#6b5a48', won: false };
}

// B-394: Haken eines geschafften Orts (Goldscheibe mit Haken); offen: leere dunkle Scheibe
export function doneSvg(done, size) {
  return `<svg class="done-mark${done ? ' is-done' : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">`
    + `<circle cx="12" cy="12" r="10" fill="${done ? 'var(--gold-light)' : 'var(--star-empty)'}" stroke="var(--ink)" stroke-width="2"/>`
    + `${done ? '<path d="M7 12.4 L10.6 16 L17.2 8.4" fill="none" stroke="var(--ink)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' : ''}</svg>`;
}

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
// onPick(id, mode, curse) (mode 'normal' | 'nightmare', curse = Albtraum mit Fluch, B-394).
// Rückgabe: show(closable, { atShelf }), hide(), isOpen(), handleKey(ev) (true = Taste verbraucht).
// B-184: kleines Schloss (Albtraum gesperrt) und Hinweistext
const SMALL_LOCK = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 11 V8 a5 5 0 0 1 10 0 V11" fill="none" stroke="var(--lock-shackle)" stroke-width="2.5"/>'
  + '<rect x="4" y="10" width="16" height="12" rx="3" fill="#f2c14e" stroke="#2b1a10" stroke-width="2"/></svg>';
// B-191: Mond (24er Box) und Fahne (Symbol im Kopf, Normal)
export const MOON_SVG = (size) => `<svg class="moon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3 A9 9 0 1 0 21 14 A7 7 0 1 1 14 3 Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/></svg>`;
// ---------- B-253 Kartenblatt (Bauvorlage Startbildschirm-Kartenblatt): Buch mit Reitern ----------
// Beschreibung und zwei Merkmale je Karte (linke Buchseite); UI-Text, kein Balancing.
// B-266: Tempo-Aufschlag einer Karte aus MAPS.<id>.modifiers.enemySpeed als Text („+25 %“), ohne Aufschlag leer
export function speedText(mapId) {
  const f = MAPS[mapId]?.modifiers?.enemySpeed ?? 1;
  return f > 1 ? `+${Math.round((f - 1) * 100)} %` : '';
}
export const MAP_INFO = {
  meadow: { desc: 'Ein langer Weg in Kurven bis zur Burg. Hier lernst du alle Türme in Ruhe kennen.', facts: ['1 Eingang, langer Weg', 'Gut zum Lernen'] },
  ice: { desc: 'Ein Hafen im ewigen Eis: Eine gepanzerte Kolonne zieht zwischen Häusern, Felsen und Eisbergen zur Burg.', facts: ['Gepanzerte Gegner', 'Gebäude und Eis im Feld'] },
  fork: { desc: 'Zwei Eingänge, die Wege treffen sich in der Mitte. Oben kommt der schnelle Schwarm, unten die schwere Kolonne.', facts: ['2 Eingänge', 'Schwarm oben, Kolonne unten'] },
  volcano: { desc: 'Ein Lavafluss quert die Karte. Lava verbrennt Gegner am Weg, Türme direkt daneben überhitzen.', facts: ['Lava schadet Gegnern', 'Türme an Lava langsamer'] },
  pirates: { desc: 'Vom Piratenschiff über Brücken zum Schatz: Gebaut wird nur auf den Inseln, ringsum ist Wasser.', facts: ['Bauen nur auf Inseln', 'Weg über zwei Brücken'] },
  coast: { desc: 'Vom Meer greifen Boote an: Auf dem Wasser erreicht sie nur die Kanone, an Land baust du den Rest der Verteidigung.', facts: ['Wasser: nur Kanone (+20 % Schaden)', 'Zwei Landungen, zwei Tore'] }, // B-298
  xmas: { desc: 'Ein verschneites Dorf: Der Weg schlängelt sich zwischen den Häusern zum Weihnachtsbaum auf dem Marktplatz.', facts: ['1 Eingang, langer Weg', 'Schneemänner und Geschenke im Weg'] }, // B-302
  graveyard: { desc: 'Ein Schlangenweg zur Burg. Aus zwei Friedhöfen kriechen Skelett-Trupps über Nebenwege dazu.', facts: ['2 Friedhöfe, Skelett-Trupps', 'Gräber nicht bebaubar'] },
  race: { desc: `Ein langer Rundkurs mit Haarnadel und Serpentine. Gegner sind hier schneller (Rennstrecke): ${speedText('race')}.`, facts: ['1 Eingang, sehr langer Weg', `Gegner ${speedText('race')} schneller`] },
  manta: { desc: `Die zweite Rennstrecke, auf einer Insel in der Bucht: enge Haarnadel und zwei Schikanen. Gegner sind hier schneller: ${speedText('manta')}.`, facts: ['1 Eingang, Haarnadel und Schikanen', `Gegner ${speedText('manta')} schneller`] },
  caravan: { desc: 'Die Karawane rastet im Schatten einer Riesenhand. Ein langer Weg führt durch die Dünen, an Oase und Lager vorbei.', facts: ['1 Eingang, langer Weg', 'Steinhand, Oase und Lager'] },
  giants: { desc: 'Zwei Wege treffen sich zwischen den Füßen eines Riesen und trennen sich über Kreuz wieder. Talos, der Riese aus Erz, marschiert mit.', facts: ['2 Eingänge, 2 Ausgänge', 'Riesenfüße und Trümmer im Feld'] },
  hallen: { desc: 'Zwei Stege führen über die Lagune zur Tempeltreppe. Tippe eine Götterschale an: Ihr Wasser spült die Horde auf ihrem Steg zurück. Die Hydra heilt sich.', facts: ['2 Stege, 1 Ausgang', '2 Götterschalen zum Kippen'] },
  orogas: { desc: 'Hier rennt die Horde schneller. Tippe das Tor an: Orogas klopft und bringt sie ins Stolpern.', facts: ['1 Eingang, schnellere Horde', 'Tor antippen: Orogas klopft'] }, // B-399 (bisher nur Testseite)
  windkreis: { desc: 'Schwebende Runensteine im Morgennebel. Anemor dreht den Wind, und die Horde läuft andersherum um den großen Stein: Verteidige beide Seiten. Die Runen zählen bis zum Drehen herunter.', facts: ['1 Eingang, der Wind bestimmt den Weg', 'Harpyien fliegen: Kanonen treffen nicht'] },
  runentore: { desc: 'Drei Terrassen über dem Nebelmeer, verbunden durch Runentore. Tippt das geladene Tor an: Die nächste Gruppe läuft eine Ehrenrunde.', facts: ['3 Terrassen, 2 Runentore', 'Tor antippen: Ehrenrunde'] },
  'drei-tore': { desc: 'Drei Hundeköpfe sind die Eingänge zum Orakel. Die Quelle zeigt, wer woher kommt, und je Welle könnt Ihr ein Tor verschließen.', facts: ['3 Eingänge, 1 Ausgang', 'Tor antippen: verschließen'] },
  mondspiegel: { desc: 'Nachts im Theater der Seherin sind die Gegner verschleiert: Nur im Mondstrahl treffen Eure Türme voll. Tippt eine Steinfigur an, um den Strahl zu lenken.', facts: ['Im Schatten nur gut halber Schaden', 'Steinfigur antippen: Strahl lenken'] }, // B-399 (bisher nur Testseite)
  mine: { desc: 'Gegner verschwinden in zwei Stollen und tauchen auf der anderen Seite wieder auf. Im Stollen trifft sie nichts, leuchtende Augen am Tor kündigen sie an.', facts: ['2 Stollen, Gegner unsichtbar', 'Berg und Stollen nicht bebaubar'] },
};
const PLAY_SVG = '<svg width="24" height="26" viewBox="0 0 20 22" aria-hidden="true"><path d="M3 2 L18 11 L3 20Z" fill="currentColor" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/></svg>';
// ---------- B-311c: Startbildschirm = Weltkarte (Bauvorlage Start-Weltkarte). Orte sind Knöpfe über zwei Canvas-Ebenen
// (render-world.js); ein Klick öffnet die Ort-Tafel, dort startet „Spielen“ (höchstens 2 Klicks). Zustand aus world-view.js.
const WORLD_ICONS = {
  lock: '<svg class="wp-lock" viewBox="0 0 26 26" aria-hidden="true"><path d="M7 12V9a6 6 0 0 1 12 0v3" fill="none" stroke="#2b1a10" stroke-width="5"/><path d="M7 12V9a6 6 0 0 1 12 0v3" fill="none" stroke="#fff3d2" stroke-width="2.2"/><rect x="4" y="11" width="18" height="13" rx="3" fill="#c9a86c" stroke="#2b1a10" stroke-width="2.5"/><circle cx="13" cy="17" r="2.2" fill="#2b1a10"/></svg>',
  close: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4L16 16M16 4L4 16" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><path d="M4 4L16 16M16 4L4 16" stroke="var(--cream)" stroke-width="2.6" stroke-linecap="round"/></svg>',
};

// HTML eines Orts: Ring, Plakette (Marke, Name, Haken) und Schloss
export function worldPlaceHtml(place, box, { current = false, picked = false } = {}) {
  const locked = place.status === 'locked';
  const ring = picked ? 'sel' : place.next ? 'next' : place.status === 'event' || place.status === 'bonus' ? 'special' : '';
  const cls = `world-place map-tab st-${place.status}${place.type === 'event' ? ' ev' : ''}${place.next ? ' next' : ''}${current ? ' current' : ''}${place.state ? ` site-${place.state}` : ''} ty-${place.type}`;
  // B-381b: Sprechblase am nächsten Ziel ("Hier geht's los!" vor dem ersten Sieg, danach "Weiter hier!"); Handy blendet sie per CSS aus
  const B = WORLD_INSEL.bubble;
  const bubble = place.next ? `<span class="wp-bubble" style="left:${(box.w / 2).toFixed(1)}px;top:${(box.anchorY - B.rise * box.scale).toFixed(1)}px" aria-hidden="true">${place.tag === 'Hier starten' ? B.start : B.next}</span>` : '';
  const style = `left:${box.left.toFixed(1)}px;top:${box.top.toFixed(1)}px;width:${box.w.toFixed(1)}px;height:${box.h.toFixed(1)}px`;
  const ringStyle = `left:${(box.w / 2 - box.rx).toFixed(1)}px;top:${(box.anchorY - box.ry).toFixed(1)}px;width:${(2 * box.rx).toFixed(1)}px;height:${(2 * box.ry).toFixed(1)}px`;
  return `<button type="button" class="${cls}" data-map="${place.id}" style="${style}" aria-label="${place.label}" aria-pressed="${current}">`
    + `<span class="wp-ring ${ring}" style="${ringStyle}"></span>${bubble}`
    + `<span class="wp-plate" style="font-size:${box.nameSize}px${box.plateDx ? `;margin-left:${box.plateDx.toFixed(1)}px` : ''}">${place.tag && !place.next ? `<span class="wp-tag">${place.tag}</span>` : ''}`
    + `<span class="wp-name">${place.name}</span><span class="wp-done">${doneSvg(!locked && place.won, box.mark)}</span></span>`
    + `${locked ? `<span class="wp-lockbox" style="top:${Math.max(2, box.anchorY - 13).toFixed(1)}px">${WORLD_ICONS.lock}</span>` : ''}</button>`;
}

// Menümusik-Ansicht: die Insel der Alten Welt hat ihren Titel. Ist sie echt erreicht (Akt I und II geschafft,
// "alles offen" zählt nicht), läuft sonst überall die normale Menümusik (Mensch 23.12.)
export function menuView(progress, { old = false, night = false } = {}) {
  if (old) return 'alte-welt';
  if (oldWorldReached(progress, false)) return 'normal';
  return night ? 'nightmare' : 'normal';
}

// Inhalt der Ort-Tafel; promo = xmasPromoState (nur für das Weihnachtsdorf)
// B-394: die drei Medaillen als Plätze: erreichte farbig, offene leer (Grafik der Abzeichen)
export function curseSlotsHtml(size, medal) {
  return `<span class="wc-medal">${CURSE_MEDALS.map(({ name, goal }, i) => badgeSvg(size, i < medal ? i + 1 : 0, `${name}: ${goal}${i < medal ? '' : ', offen'}`)).join('')}</span>`;
}
// Albtraum auf der Ort-Tafel: die Zeile nennt den Fluch vor dem Start (mit Medaillen), der Knopf steht neben „Spielen“,
// damit er auch auf dem Handy quer ohne Scrollen sichtbar ist. curse = { name, line, medal } oder undefined
function curseLineHtml(curse) {
  if (!curse) return '';
  return `<p class="wc-curse"><b>Albtraum-Fluch ${curse.name}:</b> ${curse.line} ${curseSlotsHtml(22, curse.medal)}</p>`;
}
const curseButtonHtml = (curse) => (curse ? `<button type="button" class="wbtn wbtn-night book-curse">${MOON_SVG(18)}Albtraum</button>` : '');

export function worldCardHtml(card, promo = null) {
  const facts = MAP_INFO[card.id]?.facts ?? [];
  const locked = !card.open;
  const night = card.act === 2; // Akt II: „Spielen“ startet die Nachtkarte
  return `<button type="button" class="wc-close rb" aria-label="Tafel schließen">${WORLD_ICONS.close}</button>`
    + `<h2 class="book-name" id="world-card-name">${card.name}</h2><p class="wc-sub">${card.sub}</p>`
    + (card.siblings?.length ? `<div class="wc-maps" role="group" aria-label="Karten an diesem Ort">${card.siblings.map((m) => `<button type="button" class="wc-map" data-map="${m.id}" aria-pressed="${m.on}"${m.locked ? ' disabled' : ''}>${m.name}</button>`).join('')}</div>` : '')
    + `<p class="wc-state"><span class="book-rating">${doneSvg(!locked && card.won, 24)}</span><span class="book-status">${card.state}</span></p>`
    + (card.line ? `<p class="wc-line book-desc">${card.line}</p>` : '')
    + (card.open && (!night || WORLD_STORY_ACT2[card.id]) ? '<button type="button" class="wc-story">Geschichte lesen</button>' : '')
    + (facts.length ? `<p class="wc-facts">${facts.join(' · ')}</p>` : '')
    + (card.id === XMAS_PROMO.map ? xmasRibbonHtml(promo) : '')
    + curseLineHtml(card.curse)
    + `<div class="wc-actions"><button type="button" class="wbtn ${night ? 'wbtn-night' : 'wbtn-gold'} book-play"${locked ? ' disabled' : ''}>${locked ? '' : PLAY_SVG}${card.play}</button>`
    + curseButtonHtml(card.curse) + '</div>';
}

// B-394: Haken statt des gemalten Sterns (liegt deckungsgleich über der Scheibe im Schild)
const SCHILD_HAKEN = '<circle cx="30" cy="29" r="16" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.6"/><path d="M21 29.5L27 35.5L39.5 22.5" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
// B-381b: Fortschrittsschild (gemalte Holztafel, Text im dunklen Feld); text z. B. "12 / 24"
export function schildHtml(text) {
  const [vx, vy, vw, vh] = INSEL_SCHILD_BOX;
  return `<svg class="bc-schild" viewBox="${vx} ${vy} ${vw} ${vh}" aria-hidden="true">${INSEL_SCHILD}${SCHILD_HAKEN}<text x="100" y="35.5" text-anchor="middle" font-family="Lilita One, Trebuchet MS, sans-serif" font-size="21" fill="#fff3d2">${text}</text></svg>`;
}

export function mountStartScreen(root, opts) {
  const base = root.querySelector('.world-base');
  const fx = root.querySelector('.world-fx');
  const placesEl = root.querySelector('.world-places');
  const cardEl = root.querySelector('#world-card');
  const counter = root.querySelector('.badge-count');
  const bar = root.querySelector('.world-bar');
  const tools = bar.querySelector('.wb-tools');
  const frameCv = root.querySelector('.world-frame');
  const contBtn = bar.querySelector('.world-continue');
  const topButtons = document.querySelector('.top-buttons');
  const topHome = document.createComment('top-buttons');
  topButtons?.before(topHome);
  const back = root.querySelector('.start-back'); // nur sichtbar, wenn die Karte aus einem Spiel heraus geöffnet wurde
  back?.addEventListener('click', () => close());
  const worldsBtn = root.querySelector('.worlds-open');
  const worldsEl = root.querySelector('#worlds-view');
  const drawOldWorld = mountOldWorld(root.querySelector('.old-world-art'));
  let oldView; // Lage der gemalten Insel, sobald geladen
  const urlPreview = opts.allOpen && new URLSearchParams(location.search).get('welten') === 'entdeckt';
  let preview = urlPreview;
  const media = (q) => window.matchMedia?.(q);
  const stillQuery = media('(prefers-reduced-motion: reduce)');
  const baseOpen = !!(opts.allOpen || opts.mapsOpen); // Testseite bzw. Code-Schalter
  let open = baseOpen;
  const viewOpts = { allOpen: open };
  let closable = false;
  let fromGame = false; // Karte mitten im Spiel geöffnet: kein Aufbruch (B-395)
  let progress = null;
  let world = null;
  let island = null; // world ohne Bonus-/Event-Orte und freie Plätze
  let builtWorld = null;
  let layout = null;
  let selected = null;
  let continueTo;
  let cardOpen = false;
  let raf = 0;
  let act = 1; // 1 = Tag, 2 = Albtraum-Karte
  const actTabs = root.querySelector('.world-acts');
  const actBtns = [...root.querySelectorAll('.world-acts button')];
  let lockedSeen = null; // gesperrte Orte beim letzten Aufbau: neu offene lösen ihre Wolke auf
  const dissolve = new Map();
  const cache = new Map();
  const promo = () => xmasPromoState(progress, 'normal', (opts.now ?? (() => new Date()))());
  const activeWorld = () => WORLDS_ATLAS.worlds.find(({ id }) => id === getActiveWorld());
  const route = () => activeWorld()?.route; // B-387: auch die Alte Welt hat eine Route (Karawanenrast)
  const placeBtn = (id) => placesEl.querySelector(`.world-place[data-map="${id}"]`);
  if (!root.querySelector('#xmas-defs')) root.insertAdjacentHTML('afterbegin', xmasDefsHtml());
  const isAtlas = () => getWorldView() === 'welten';
  const isOldIsland = () => !isAtlas() && getActiveWorld() === OLD_WORLD_ISLAND.id;
  const effAct = () => (getActiveWorld() === OLD_WORLD_ISLAND.id ? 1 : act); // B-387: Alte Welt kennt keinen Albtraum, ihre Karten spielen im Normalmodus
  const isAtlasPlace = (id) => isAtlas() && Object.hasOwn(WORLDS_ATLAS.specials, id);
  const cardAct = (id) => isAtlasPlace(id) ? (act === 2 ? act : WORLDS_ATLAS.worlds[0].acts[0]) : effAct();
  const cardOf = (id) => cardView(progress, id, {
    ...viewOpts, act: cardAct(id),
    route: isAtlasPlace(id) ? WORLDS_ATLAS.worlds[0].route : route(),
  });
  const updateIslandChrome = () => {
    const old = isOldIsland();
    root.classList.toggle('on-old-island', old);
    root.classList.toggle('act2', !old && act === 2);
    root.querySelector('.start-title').textContent = old ? activeWorld().name : WORLDS_ATLAS.worlds[0].name;
    root.querySelector('.start-sub').textContent = old ? 'Akt III' : act === 2 ? 'Akt II · Der Fluch' : 'Akt I · Die Horde';
    for (const b of actBtns) { // Akt III ist die Alte Welt, nicht ein weiterer Modus des Lindenreichs
      const current = Number(b.dataset.act) === (old ? 3 : act);
      b.setAttribute('aria-checked', String(current));
      b.tabIndex = current ? 0 : -1;
    }
  };
  const openDestination = ({ world: id, act: nextAct, map }) => {
    const changed = act !== nextAct || builtWorld !== id;
    if (id !== OLD_WORLD_ISLAND.id || map) act = nextAct;
    setActiveWorld(id);
    if (changed) {
      cardOpen = false;
      lockedSeen = null;
      dissolve.clear();
      build();
    }
    if (map) {
      opts.onBookOpen?.(effAct() === 2 ? 'nightmare' : 'normal');
      openCard(map);
    } else worldsBtn.focus({ preventScroll: true });
  };
  const atlas = mountWorldsAtlas(worldsEl, {
    onWorld: (seal) => {
      if (cardOpen) closeCard({ focus: false });
      setWorldView('insel');
      openDestination({ world: seal.id, act: seal.acts.includes(act) ? act : seal.acts[0] });
    },
    onSite: (map) => activatePlace(map, { focus: false }), // Bonus- und Event-Karten öffnen ihre Tafel direkt auf der Weltkarte
  });
  const toggleLevel = () => {
    if (cardOpen) closeCard({ focus: false });
    setWorldView(isAtlas() ? 'insel' : 'welten');
  };
  worldsBtn.addEventListener('click', toggleLevel);
  worldsEl.addEventListener('click', (ev) => { // Klick neben die Bonus-Karte schließt die Tafel
    if (cardOpen && !(ev.target instanceof Element && ev.target.closest('.atlas-special'))) closeCard({ focus: false });
  });

  function refreshLevel() {
    const atlasView = isAtlas() ? worldsView(progress, { ...viewOpts, act, preview }) : null;
    if (atlasView) atlas.render(atlasView);
    continueTo = atlasView?.target ?? continueTarget(progress, { ...viewOpts, act, route: route() });
    replayBtn.hidden = !atlasView?.discovered; // B-395
    const { map, label, mode } = continueTo;
    contBtn.dataset.mode = mode;
    contBtn.textContent = label;
    contBtn.classList.toggle('wbtn-night', act === 2);
    contBtn.classList.toggle('wbtn-gold', act !== 2);
    contBtn.setAttribute('aria-label', map ? `${label}: ${MAPS[map].name}` : label);
  }

  const syncLevel = () => {
    const on = isAtlas();
    if (!on && island && !island.places.some((p) => p.id === selected)) { selected = world.next ?? island.places[0].id; mark(); }
    atlas.show(on);
    root.classList.toggle('on-atlas', on);
    updateIslandChrome();
    const label = on ? 'Zur Insel' : 'Karte der Welten';
    worldsBtn.title = label;
    worldsBtn.setAttribute('aria-label', label);
    root.setAttribute('aria-labelledby', on ? 'worlds-title' : 'start-title');
    setInert(!!story || voyage.active());
    if (!root.hidden && layout) {
      if (isOldIsland()) draw();
      refreshLevel();
      animate();
    }
  };
  worldState.onChange(syncLevel);

  function build() {
    progress = opts.getProgress();
    builtWorld = getActiveWorld();
    world = worldView(progress, { ...viewOpts, act: effAct(), route: route() });
    // Bonus- und Event-Karten leben auf der Weltkarte; die Insel zeigt nur den Hauptweg, keine freien Plätze
    // Alte Welt: gesperrte Orte haben keinen Knopf, nur das graue Schild im Bild (render-old-world.js)
    const onIsland = (p) => p.type === 'route' && (builtWorld !== OLD_WORLD_ISLAND.id || p.status !== 'locked');
    const night = act === 2;
    updateIslandChrome();
    const second = canEnterActTwo(progress, open);
    const third = preview || oldWorldReached(progress, open);
    if (actTabs) actTabs.hidden = !second && !third;
    for (const b of actBtns) if (b.dataset.act !== '1') b.hidden = !(b.dataset.act === '2' ? second : third);
    const set = (sel, text) => { const el = root.querySelector(sel); if (el) el.textContent = text; };
    set('.world-banner', builtWorld === OLD_WORLD_ISLAND.id ? WORLD_ACT3_TITLE : night ? WORLD_ACT2_TITLE : WORLD_ACT1_TITLE);
    const shown = world.places.filter(onIsland);
    const selectable = isAtlas() && cardOpen ? world.places : shown; // Bonus-Karten nur mit offener Tafel auf der Weltkarte
    if (!selectable.some((p) => p.id === selected)) selected = world.next ?? shown[0].id;
    island = { ...world, places: onePerSite(shown), free: [] };
    const now = performance.now() / 1000;
    const locked = new Set(world.places.filter((p) => p.status === 'locked').map((p) => p.id));
    for (const id of lockedSeen ?? []) if (!locked.has(id)) dissolve.set(id, now);
    lockedSeen = locked;
    if (counter) {
      const text = `${world.wins.sum} / ${world.wins.max}`;
      const info = `${world.wins.sum} von ${world.wins.max} Orten geschafft`;
      counter.setAttribute('aria-label', info);
      counter.title = info;
      counter.innerHTML = schildHtml(text);
    }
    draw();
    refreshLevel();
  }

  // Alte Welt: je Ort ein Knopf, auch wenn er mehrere Karten hat (gewählte, sonst die nächste, sonst die erste)
  function onePerSite(places) {
    if (builtWorld !== OLD_WORLD_ISLAND.id) return places;
    const best = (p) => (p.id === selected ? 2 : p.id === world.next ? 1 : 0);
    const sites = new Map();
    for (const p of places) {
      const site = oldWorldPlaceOf(p.id);
      if (!sites.has(site) || best(p) > best(sites.get(site))) sites.set(site, p);
    }
    return [...sites.values()];
  }
  // In der Ort-Tafel zu einer anderen Karte desselben Orts wechseln
  function switchMap(id) {
    selected = id;
    island = { ...island, places: onePerSite(world.places.filter((p) => p.type === 'route' && p.status !== 'locked')) };
    drawPlaces();
    mark();
    drawCard();
    cardEl.querySelector(`.wc-map[data-map="${id}"]`)?.focus({ preventScroll: true });
  }

  // Maße, Canvas, Orte und Tafel neu aufbauen
  function draw() {
    if (!world) return;
    const w = window.innerWidth, h = window.innerHeight;
    layout = worldLayout(w, h);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const cv of [base, fx]) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    cache.clear();
    const st = root.style;
    const C = layout.chrome;
    root.dataset.size = layout.size;
    root.classList.toggle('stacked-bar', layout.stacked);
    const F = layout.frame;
    st.setProperty('--w-bar-reserve', `${F.leiste + (layout.compact ? F.rahmen : F.luecke)}px`);
    for (const [name, v] of Object.entries({ pad: C.pad, rb: C.rb, bar: C.bar, ribbon: C.ribbon, ribbonfont: C.ribbonFont, k: layout.k,
      frame: F.rahmen, leiste: F.leiste, luecke: F.luecke, btn: layout.button })) {
      st.setProperty(`--w-${name}`, name === 'k' ? String(v) : `${v}px`);
    }
    drawWorldBase(base.getContext('2d'), layout, island, dpr);
    if (frameCv) {
      frameCv.width = Math.round(w * dpr); frameCv.height = Math.round(h * dpr);
      drawWorldFrame(frameCv.getContext('2d'), layout, dpr, act === 2 && getActiveWorld() !== OLD_WORLD_ISLAND.id);
    }
    if (builtWorld === OLD_WORLD_ISLAND.id) {
      if (!oldView) placesEl.innerHTML = '';
      drawOldWorld(layout, world).then((view) => {
        if (!view || builtWorld !== OLD_WORLD_ISLAND.id) return;
        oldView = view;
        drawPlaces();
        const late = cardOpen && cardEl.hidden; // Aufbruch: Tafel war offen, bevor die Insel stand
        drawCard();
        if (late) focusCard();
      });
      if (oldView) drawPlaces();
    } else drawPlaces();
    drawCard();
    animate();
  }

  // Alte Welt: Orte liegen auf ihrer gemalten Insel, Anker und Maßstab kommen aus deren Szene
  function placeView(place) {
    if (builtWorld !== OLD_WORLD_ISLAND.id) return { view: layout, place, box: () => placeBox(layout, place) };
    const key = oldWorldPlaceOf(place.id);
    const site = oldView.sites.find(({ id }) => id === key);
    const { at, ring } = OLD_WORLD_ISLAND.playable[key];
    const view = { ...layout, s: oldView.s, x: oldView.x, y: oldView.y };
    const moved = { ...place, at: [site.x + at[0], site.y + at[1]] }; // Oval (patch) wie in Akt I/II
    // der Ring liegt höher als das Schild (um die Steinhand), der Klickbereich reicht bis zu seiner Oberkante
    const box = () => {
      const b = placeBox(view, moved);
      const centre = view.y(site.y + ring[1]);
      const top = Math.min(b.top, centre - b.ry);
      return { ...b, top, h: b.h + b.top - top, anchorY: centre - top };
    };
    // Tafel neben dem Ring
    return { view, place: { ...moved, at: [site.x + ring[0], site.y + ring[1]] }, box };
  }

  function drawPlaces() {
    const focused = placesEl.contains(document.activeElement) ? document.activeElement.dataset.map : null;
    placesEl.innerHTML = island.places.map((p) => {
      return worldPlaceHtml(p, placeView(p).box(), { current: p.id === selected, picked: cardOpen && p.id === selected });
    }).join('');
    if (focused) placeBtn(focused)?.focus({ preventScroll: true });
  }

  function drawCard() {
    const waiting = isOldIsland() && !oldView; // Tafel erst, wenn die Insel steht
    const card = cardOpen && !waiting ? cardOf(selected) : null;
    cardEl.hidden = !card;
    root.classList.toggle('has-card', !!card);
    if (!card) return;
    // B-394: Albtraum-Knopf nach dem ersten Sieg (Testseite immer)
    const curse = card.open && curseOffered(progress, card.id, !!opts.allOpen && !opts.worldDemo?.())
      ? { ...CURSES[MAPS[card.id].curse], medal: curseMedal(progress, card.id) } : undefined;
    const ids = isOldIsland() ? oldWorldMapsAt(oldWorldPlaceOf(card.id)) : [];
    const siblings = ids.length > 1 ? ids.map((id) => ({ id, name: MAPS[id].name, on: id === card.id, locked: world.places.find((p) => p.id === id)?.status === 'locked' })) : [];
    cardEl.innerHTML = worldCardHtml({ ...card, curse, siblings }, promo());
    cardEl.style.width = `${layout.card}px`;
    cardEl.style.maxHeight = 'none';
    const height = cardEl.offsetHeight;
    const anchor = isAtlas() ? null : placeView(world.places.find((p) => p.id === selected));
    const pos = !anchor ? centeredCard(layout, height)
      : cardPosition(anchor.view, anchor.place, layout.card, height);
    cardEl.style.left = `${pos.left}px`;
    cardEl.style.top = `${pos.top}px`;
    cardEl.style.maxHeight = `${pos.maxHeight}px`;
  }

  // Bewegte Ebene; reduced motion: ein Standbild
  function animate() {
    cancelAnimationFrame(raf);
    const ctx = fx.getContext('2d');
    const dpr = fx.width / layout.w;
    const frame = (ms) => {
      if (root.hidden || isAtlas() || isOldIsland()) return;
      const reduced = !!stillQuery?.matches;
      drawWorldFx(ctx, layout, island, ms / 1000, { dpr, reduced, dissolve, cache, makeCanvas: () => document.createElement('canvas'), daily: opts.getDailyFx?.() });
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }
  stillQuery?.addEventListener?.('change', () => { if (!root.hidden && layout) animate(); });
  window.addEventListener?.('resize', () => { if (!root.hidden) draw(); });

  function openOldWorld() {
    if (isOldIsland()) return;
    if (cardOpen) closeCard({ focus: false });
    const old = WORLDS_ATLAS.worlds.find(({ id }) => id === OLD_WORLD_ISLAND.id);
    setWorldView('insel');
    openDestination({ world: old.id, act: old.acts[0] });
    actBtns.find((b) => b.dataset.act === '3')?.focus({ preventScroll: true });
  }
  // Beim Aktwechsel schließt eine offene Ortstafel.
  function setAct(n) {
    if (n === 3) { openOldWorld(); return; }
    if ((n === act && getActiveWorld() !== OLD_WORLD_ISLAND.id) || (n === 2 && !canEnterActTwo(progress, open))) return;
    act = n;
    setActiveWorld(WORLD_LEVELS.defaultWorld);
    cardOpen = false;
    lockedSeen = null;
    dissolve.clear();
    build();
    if (act !== 2) return;
    selected = world.next ?? selected; // Akt II beginnt nicht am ersten Ort von Akt I
    mark();
    showNightDue();
  }
  // B-332: ausstehende Tafel aus Akt II (nach dem ersten Albtraum-Sieg), danach bleibt die Karte
  function showNightDue() {
    const due = opts.storyAllowed?.() ? dueStory(progress, viewOpts.allOpen, 2) : null;
    if (due) tell(due, () => { if (!depart()) placeBtn(selected)?.focus({ preventScroll: true }); });
    else depart();
  }
  // B-395: Aufbruch in die Alte Welt, einmal nach dem Ende von Akt II; endet an der Karawanenrast
  function depart() {
    if (fromGame || !opts.storyAllowed?.() || !voyageDue(progress)) return false;
    const night = dueStory(progress, viewOpts.allOpen, 2); // die Tafeln am Vulkan gehen voraus
    if (night) tell(night, playVoyage);
    else playVoyage();
    return true;
  }
  function playVoyage() {
    clearStory(); // keine Tafel unter dem Aufbruch (Testseite)
    voyage.start(() => {
      opts.onVoyageSeen?.();
      setWorldView('insel');
      const old = WORLDS_ATLAS.worlds.find(({ id }) => id === OLD_WORLD_ISLAND.id);
      openDestination({ world: old.id, act: old.acts[0], map: OLD_WORLD_ISLAND.maps[OLD_WORLD_ISLAND.first] });
    });
  }
  for (const b of actBtns) b.addEventListener('click', () => setAct(Number(b.dataset.act)));
  function chooseMap() {
    const place = world.places.find((p) => p.id === selected && p.status !== 'locked')
      ?? world.places.find((p) => p.status !== 'locked');
    if (!place) return;
    if (cardOpen && selected === place.id) cardEl.querySelector('.book-play')?.focus({ preventScroll: true });
    else {
      opts.onBookOpen?.(effAct() === 2 ? 'nightmare' : 'normal');
      openCard(place.id);
    }
  }
  contBtn.addEventListener('click', () => {
    if (isAtlas()) followWorldTarget(worldState, continueTo, openDestination, chooseMap);
    else if (continueTo.map) pick(continueTo.map, effAct() === 2 ? 'nightmare' : 'normal');
    else chooseMap();
  });
  function mark() {
    for (const b of placesEl.querySelectorAll('.world-place')) {
      const on = b.dataset.map === selected;
      const p = world.places.find((x) => x.id === b.dataset.map);
      b.classList.toggle('current', on);
      b.setAttribute('aria-pressed', String(on));
      const ring = b.querySelector('.wp-ring');
      ring.className = `wp-ring ${on && cardOpen ? 'sel' : p.next ? 'next' : p.status === 'event' || p.status === 'bonus' ? 'special' : ''}`;
    }
  }
  function openCard(id) {
    selected = id;
    cardOpen = true;
    mark();
    drawCard();
    focusCard();
  }
  function focusCard() {
    (cardEl.querySelector('.book-play:not(:disabled)') ?? cardEl.querySelector('.wc-close'))?.focus({ preventScroll: true });
  }
  function closeCard({ focus = true } = {}) {
    cardOpen = false;
    mark();
    drawCard();
    if (focus && !isAtlas()) placeBtn(selected)?.focus({ preventScroll: true });
  }
  function activatePlace(id, closeOpts) {
    const card = cardOf(id);
    if (!card) return;
    opts.onPlaceSound?.(card.open ? 'worldPick' : 'worldLocked');
    if (cardOpen && selected === id) closeCard(closeOpts);
    else openCard(id);
  }
  placesEl.addEventListener('click', (ev) => {
    const b = ev.target instanceof Element ? ev.target.closest('.world-place') : null;
    if (b) activatePlace(b.dataset.map);
  });
  cardEl.addEventListener('click', (ev) => {
    const t = ev.target instanceof Element ? ev.target.closest('button') : null;
    if (!t) return;
    if (t.matches('.wc-close')) closeCard();
    else if (t.matches('.wc-map')) switchMap(t.dataset.map);
    else if (t.matches('.book-play')) pick(selected, cardAct(selected) === 2 ? 'nightmare' : 'normal');
    else if (t.matches('.book-curse')) pick(selected, cardAct(selected) === 2 ? 'nightmare' : 'normal', true);
    else if (t.matches('.wc-story')) tell(readStory(progress, selected, cardAct(selected)), () => cardEl.querySelector('.wc-story')?.focus({ preventScroll: true }));
  });

  function pick(id, mode, curse = false) {
    const card = cardOf(id);
    if (!card?.open || (mode === 'nightmare' && card.act !== 2)) return;
    const start = () => {
      hide();
      opts.onPick(id, mode, curse);
    };
    // B-311d: vor dem ersten Start eines Orts die Story-Tafel (B-332: auch vor dem ersten Albtraum)
    const go = () => {
      const intro = !curse && opts.storyAllowed?.() ? beforeStory(progress, id, mode === 'nightmare' ? 2 : 1) : null;
      if (intro) tell(intro, start);
      else start();
    };
    if (closable && opts.confirmLeave) opts.confirmLeave(go); // laufendes Spiel nicht ungefragt verwerfen
    else go();
  }
  // B-311d: Story-Tafel über der Karte; dahinter ist alles gesperrt (inert), ohne Abdunkeln
  const storyEl = root.appendChild(Object.assign(document.createElement('div'), { id: 'world-story', hidden: true }));
  storyEl.setAttribute('role', 'dialog');
  storyEl.setAttribute('aria-modal', 'true');
  const storyView = mountTutorialView(storyEl, {
    onSkip: () => endStory(),
    onNext: () => {
      if (nextStoryPage(story)) { storyView.showLine(storyLine(story)); return; }
      const { id, moment, done, act: storyAct } = story;
      if (done === 'Zur Karte') closeCard({ focus: false }); // der Knopf verspricht die Karte
      endStory();
      if (moment === 'read') {
        opts.onStorySeen?.({ id, moment: 'before', act: storyAct }); // gerade gelesen: die Anfangs-Tafel nicht gleich nochmal
        pick(id, storyAct === 2 ? 'nightmare' : 'normal');
      }
    },
    reducedMotion: () => !!stillQuery?.matches,
  });
  // Klick neben die Sprachbox (auf den Schleier) schließt wie "Überspringen"
  storyEl.addEventListener('click', (ev) => {
    ev.stopPropagation();
    if (story && !ev.target.closest('.alva-box')) endStory();
  });
  let story = null;
  let storyDone = null;
  const voyage = mountVoyage(root, { onChange: (on) => setInert(on), reducedMotion: () => !!stillQuery?.matches });
  const replayBtn = worldsEl.appendChild(Object.assign(document.createElement('button'),
    { type: 'button', className: 'wbtn voyage-replay', textContent: VOYAGE_TEXTS.replay, hidden: true }));
  replayBtn.addEventListener('click', () => {
    if (cardOpen) closeCard({ focus: false });
    voyage.start(() => replayBtn.focus({ preventScroll: true })); // Wiederholung: danach bleibt die Karte der Welten
  });
  const setInert = (on) => {
    for (const node of root.children) {
      if (node === storyEl || node === voyage.el) continue;
      const shared = node === bar || node.id === 'daily-card' || node.classList.contains('dc-toast') || node.classList.contains('world-score');
      node.inert = on || (node !== cardEl && !shared && (node === worldsEl ? !isAtlas() : isAtlas()));
    }
  };
  function tell(next, done) {
    if (!next) return;
    story = next;
    storyDone = done;
    storyEl.setAttribute('aria-label', story.title ?? 'Geschichte');
    preloadFigures();
    storyEl.hidden = false;
    setInert(true);
    storyView.showLine(storyLine(story));
    storyView.nextButton()?.focus({ preventScroll: true });
  }
  function clearStory() {
    story = storyDone = null;
    storyView.hide();
    storyEl.hidden = true;
    setInert(false);
  }
  // letzte Seite, "Überspringen", Esc oder Klick daneben: gesehen, danach geht es weiter
  function endStory() {
    const told = story;
    const done = storyDone;
    clearStory();
    if (told.moment === 'daily') opts.onDailyLineSeen?.(); // B-366b
    else if (told.moment === 'turn') opts.onActTwoSeen?.();
    else if (told.moment !== 'read') opts.onStorySeen?.(told);
    done?.();
  }
  // atShelf: aus dem Spiel nur die Karte zeigen (Home-Knopf); sonst liegt vom Spielende her gleich die Tafel des Orts offen
  function show(canClose = false, { atShelf = false } = {}) {
    closable = canClose;
    fromGame = atShelf;
    // Testseite (B-383): Weltzustand-Knöpfe zeigen den echten Stand statt "alles offen"
    const demo = opts.worldDemo?.();
    open = baseOpen && !demo;
    viewOpts.allOpen = open;
    preview = !!(urlPreview || demo?.preview);
    if (back) back.hidden = !canClose;
    progress = opts.getProgress();
    const currentAct = opts.currentMode?.() === 'nightmare' && canEnterActTwo(progress, open) ? 2 : 1;
    const start = campaignStart(progress, { ...viewOpts, act: currentAct,
      map: (!canClose && progress.lastMap) || opts.currentMap(currentAct) });
    act = start.act;
    selected = start.map;
    setActiveWorld(start.world);
    cardOpen = canClose && !atShelf;
    lockedSeen = null;
    setWorldView(canClose ? 'insel' : 'welten');
    root.hidden = false; // vor dem Aufbau: die Tafel wird gemessen
    document.body.classList.add('on-start');
    if (topButtons) tools.insertBefore(topButtons, back.nextElementSibling);
    build();
    root.scrollTop = 0;
    if (cardOpen) openCard(selected);
    if (act === 2) { showNightDue(); return; }
    const turn = canEnterActTwo(progress, open) ? null : turnStory(progress);
    const showTurn = () => tell(turn, () => {
      setAct(2);
      placeBtn(selected)?.focus({ preventScroll: true });
    });
    const due = opts.storyAllowed?.() ? dueStory(progress, viewOpts.allOpen) : null;
    if (due) tell(due, () => {
      if (turn) showTurn();
      else if (due.nextMap) pick(due.nextMap, 'normal'); // direkt weiter zur nächsten Karte (mit deren Anfangs-Tafel)
      else (cardEl.querySelector('.book-play:not(:disabled)') ?? placeBtn(selected))?.focus({ preventScroll: true });
    });
    else if (turn) showTurn();
    else if (depart()) return;
    else if (opts.storyAllowed?.()) tell(opts.dailyTalk?.(), () => placeBtn(selected)?.focus({ preventScroll: true })); // B-366b: Alvas Tageszeile
  }
  function hide() {
    clearStory();
    voyage.stop();
    root.hidden = true;
    setWorldView(WORLD_LEVELS.defaultView);
    cancelAnimationFrame(raf);
    cardOpen = false;
    dissolve.clear();
    document.body.classList.remove('on-start');
    if (topButtons && topHome.parentNode) topHome.after(topButtons);
  }
  function handleKey(ev) {
    if (root.hidden) return false;
    const key = ev.key;
    // Ton (M) und Bedienung oben rechts bleiben erreichbar
    const onTopButton = ev.target instanceof Element && ev.target.closest('.top-buttons');
    if (key.toLowerCase() === 'm') return false;
    if (voyage.active()) { voyage.key(ev); return true; }
    if (story) { // Story-Tafel offen: Knöpfe lösen selbst aus, Esc überspringt, sonst geht nichts dahinter
      if (key === 'Escape') endStory();
      else if ((key === 'Enter' || key === ' ') && !storyEl.contains(ev.target)) { ev.preventDefault(); storyView.nextButton()?.click(); }
      return true;
    }
    // Eigene Knöpfe (Orte, Tafel, „Aussehen“, „Zurück“) lösen selbst aus
    if (ev.target instanceof Element && ev.target.closest('#start-screen button') && (key === 'Enter' || key === ' ')) return true;
    if (key === 'Escape') {
      const help = bar.querySelector('.help[open]');
      if (help) {
        help.open = false;
        help.querySelector('summary').focus();
        return true;
      }
    }
    if (onTopButton) return true; // Regler und Knöpfe behalten ihre native Tastaturbedienung
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[key];
    if (step && actBtns.includes(ev.target)) {
      ev.preventDefault();
      const shown = actBtns.filter((b) => !b.hidden);
      const next = shown[(shown.indexOf(ev.target) + step + shown.length) % shown.length];
      next.focus({ preventScroll: true });
      setAct(Number(next.dataset.act));
      return true;
    }
    if (isAtlas()) {
      if (key === 'Escape') { if (cardOpen) closeCard({ focus: false }); else close(); }
      return true;
    }
    if (key === 'Escape') {
      if (cardOpen) closeCard();
      else if (closable) close();
      else { toggleLevel(); worldsBtn.focus({ preventScroll: true }); }
      return true;
    }
    if (step) {
      ev.preventDefault();
      const ids = island.places.map((p) => p.id);
      const next = ids[(ids.indexOf(selected) + step + ids.length) % ids.length];
      if (cardOpen) openCard(next);
      else { selected = next; mark(); placeBtn(next)?.focus({ preventScroll: true }); }
    } else if (key === 'Enter' || key === ' ') {
      ev.preventDefault();
      if (cardOpen) pick(selected, effAct() === 2 ? 'nightmare' : 'normal');
      else activatePlace(selected);
    }
    return true; // alle Spieltasten sind gesperrt (Tab bewegt weiter den Fokus, main.js nutzt Tab nicht)
  }
  function close() { if (closable) hide(); }
  // view(): Ansicht für die Menümusik (Akt II ist Albtraum, die Alte Welt hat eigene Musik)
  const view = () => menuView(opts.getProgress(), { old: isOldIsland(), night: effAct() === 2 });
  return { show, hide, handleKey, playVoyage, isOpen: () => !root.hidden, view };
}

// ---------- B-185: Menü „Aussehen“ (Bauvorlage docs/design/elemente/Kosmetik-Aussehen.md) ----------
// B-394: Abzeichen gibt es nicht mehr; wer den Nacht-Look oder die goldenen Türme schon hat, behält sie.
export const COS_LOCKED = 'Zurzeit nicht freischaltbar';
// Zeilen des Menüs: je Karte (MAP_ORDER) der Nacht-Look, dazu die goldenen Türme.
// on = freigeschaltet und nicht abgeschaltet; gesperrt = immer aus.
// B-191: state (Zustandswort), sub (Unterzeile: frei oder gesperrt mit Grund)
export function cosmeticsView(progress) {
  const row = (key, mapId, title, unlocked, chosen, reason) => {
    const on = unlocked && chosen;
    return { key, mapId, title, unlocked, on, reason: unlocked ? '' : reason,
      state: unlocked ? (on ? 'An' : 'Aus') : 'Gesperrt',
      label: `${title}, ${unlocked ? (on ? 'an' : 'aus') : 'gesperrt'}` };
  };
  const night = NIGHTMARE_MAP_ORDER.map((id) => { // B-266: nur Karten mit Nachtfassung
    const r = row(`night:${id}`, id, `${COSMETICS.night.name} ${MAPS[id].name}`, isNightUnlocked(progress, id), nightLookChosen(progress, id), COS_LOCKED);
    return { ...r, sub: r.unlocked ? 'Frei' : COS_LOCKED };
  });
  const g = row('gold', null, COSMETICS.goldTowers.name, isGoldTowersUnlocked(progress), goldTowersChosen(progress), COS_LOCKED);
  const gold = { ...g, sub: g.unlocked ? 'Frei · alle Türme in Gold' : COS_LOCKED };
  return { night, gold };
}
// B-366b: Zeilen der Tagesserie (Belohnungen der Serien-Abzeichen, nur Optik). Gesperrt: Silhouette und Hinweis mit Tagen.
export function dailyRows(progress) {
  return DAILY_REWARDS.map((r, i) => {
    const unlocked = isDailyRewardUnlocked(progress, r.key);
    const on = unlocked && dailyRewardChosen(progress, r.key);
    return { key: `daily:${r.key}`, rewardKey: r.key, tier: i + 1, title: r.name, unlocked, on,
      state: unlocked ? (on ? 'An' : 'Aus') : 'Gesperrt',
      sub: unlocked ? r.sub : `Gesperrt: ${r.at} Tage Tagesserie`,
      label: `${r.name}, ${unlocked ? (on ? 'an' : 'aus') : 'gesperrt'}`,
      pennant: r.key === 'pennant' && unlocked ? pennantColor(progress) : null };
  });
}
function dailyRowHtml(r) {
  const pens = r.pennant === null ? '' : `<span class="cos-pens" role="group" aria-label="Wimpelfarbe">${Object.entries(PENNANT_COLORS).map(([k, c]) =>
    `<button type="button" class="cos-pen" data-pennant="${k}" aria-pressed="${r.pennant === k}" aria-label="${c.name}" style="background:${c.color}"></button>`).join('')}</span>`;
  const badge = dailyBadgeSvg(44, r.tier, r.unlocked ? 'reached' : 'locked', `${DAILY_BADGE_NAMES[r.tier - 1]}, ${r.unlocked ? 'erreicht' : 'gesperrt'}`);
  return `<div class="cos-row daily${r.unlocked ? '' : ' locked'}" data-row="${r.key}"><span class="cos-thumb daily-thumb">${badge}</span>`
    + `<span class="cos-text"><span class="cos-name">${r.title}</span><span class="cos-sub">${r.sub}</span></span>${pens}`
    + `<span class="cos-state">${r.state}</span>`
    + `<button type="button" class="sw-daily" role="switch" data-key="${r.key}" aria-checked="${r.on}" aria-label="${r.label}"${r.unlocked ? '' : ' disabled'}><span class="knob"></span></button></div>`;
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
// Inhalt der Plakette (rein, testbar).
export function cosmeticsHtml(view) {
  const g = view.gold;
  return `<h3 class="cos-sec">${MOON_SEC(22)}${COSMETICS.night.name} je Karte</h3>${view.night.map((r) => cosRowHtml(r, MAPS[r.mapId].name)).join('')}`
    + `<h3 class="cos-sec">${MOON_SEC(22)}${COSMETICS.goldTowers.name}</h3>${cosRowHtml(g, COSMETICS.goldTowers.name)}`
    + (view.daily ? `<h3 class="cos-sec">Tagesserie</h3>${view.daily.map(dailyRowHtml).join('')}` : '')
    + (view.skin ? skinSectionHtml(view.skin) : '');
}
const unlockBox = (unlocked) => (unlocked ? { unlockTitle: 'Freigeschaltet', unlockText: 'Diese Belohnung bleibt dir erhalten.' }
  : { unlockTitle: COS_LOCKED, unlockText: 'Für diese Belohnung gibt es gerade kein Ziel.' });
// B-191: Vorschau rechts (ab 1200 px Breite) für eine Zeile (rein, testbar): Titel, Zustand, Beschriftungen und Freischalt-Kasten.
export function cosPreviewView(view, key) {
  const r = view.night.find((x) => x.key === key) ?? (key === 'gold' ? view.gold : view.night[0]);
  const state = r.state;
  if (!r.mapId) {
    return { key: r.key, title: `Vorschau: ${COSMETICS.goldTowers.name}`, state, kind: 'gold', unlocked: r.unlocked,
      text: 'Gleiche Türme, gleiche Werte: Holz und Stein werden zu Gold, dazu ein leises Funkeln.',
      ...unlockBox(r.unlocked) };
  }
  const name = MAPS[r.mapId].name;
  return { key: r.key, title: `Vorschau: ${name}`, state, kind: 'night', mapId: r.mapId, unlocked: r.unlocked, nightLabel: COSMETICS.night.name,
    text: `Im ${COSMETICS.night.name} spielst du ${name} auch in Akt I im Aussehen von Akt II. Nur Optik, keine Spielwerte.`,
    ...unlockBox(r.unlocked) };
}
// Schalter umlegen (verändert progress); false, wenn gesperrt oder unbekannt.
export function toggleCosmetic(progress, key) {
  if (key.startsWith('daily:')) { // B-366b
    const r = dailyRows(progress).find((x) => x.key === key);
    return r ? setDailyReward(progress, r.rewardKey, !r.on) : false;
  }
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
    const focusedKey = document.activeElement?.closest?.('.sw, .sw-daily')?.dataset.key;
    const view = cosmeticsView(opts.getProgress());
    const sk = opts.getSkin?.();
    view.skin = sk ? skinRowView(sk.avail, sk.choice) : null; // B-305
    view.daily = dailyRows(opts.getProgress()); // B-366b
    const intro = root.querySelector('.cos-intro');
    if (intro) intro.textContent = view.skin ? 'Belohnungen und Gegner-Skins. Nur Optik, keine Spielwerte.' : 'Belohnungen. Nur Optik, keine Spielwerte.';
    body.innerHTML = cosmeticsHtml(view);
    for (const cv of body.querySelectorAll('canvas.cos-mini[data-map]')) paintThumb(cv, cv.dataset.map, { night: true });
    const goldCv = body.querySelector('canvas.cos-mini-gold');
    if (goldCv) paintTowers(goldCv, ['arrow'], true, goldCv.height - 6, 2.4);
    if (focusedKey) body.querySelector(`:is(.sw, .sw-daily)[data-key="${focusedKey}"]`)?.focus({ preventScroll: true });
    select(selected ?? view.night[0].key, view);
  }
  // Zeile wählen: Rahmen und Vorschau rechts
  function select(key, view = cosmeticsView(opts.getProgress())) {
    selected = key;
    for (const row of body.querySelectorAll('.cos-row')) row.classList.toggle('chosen', row.dataset.row === key);
    if (!preview || key === 'skin' || key.startsWith('daily:')) return; // Skin-Zeile hat keine Vorschau, die letzte bleibt stehen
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
    const pen = ev.target instanceof Element ? ev.target.closest('.cos-pen') : null; // B-366b: Wimpelfarbe
    if (pen) { if (setPennantColor(opts.getProgress(), pen.dataset.pennant)) { opts.onChange(); build(); } return; }
    const sw = ev.target instanceof Element ? ev.target.closest('.sw, .sw-daily') : null;
    const row = ev.target instanceof Element ? ev.target.closest('.cos-row') : null;
    if (row && !sw) { select(row.dataset.row); return; }
    if (!sw || sw.disabled) return;
    if (sw.dataset.key === 'skin') { selected = 'skin'; opts.onSkin?.(); build(); return; } // B-305
    if (toggleCosmetic(opts.getProgress(), sw.dataset.key)) { opts.onChange(); selected = sw.dataset.key; build(); }
  });
  body.addEventListener('focusin', (ev) => { // Tastatur: Fokus auf einem Schalter wählt seine Zeile
    const sw = ev.target instanceof Element ? ev.target.closest('.sw, .sw-daily') : null;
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

// ---------- B-381a: Weltzustand (aktive Welt, Ansicht Insel/Welten-Ebene) ----------
// Kleine Schnittstelle für die Optik (B-381b) und die Welten-Ebene (B-382); reiner Zustand ohne DOM.
export function createWorldState({ view = WORLD_LEVELS.defaultView, world = WORLD_LEVELS.defaultWorld } = {}) {
  let current = { view: WORLD_LEVELS.views.includes(view) ? view : WORLD_LEVELS.defaultView, world };
  const listeners = new Set();
  const emit = () => listeners.forEach((fn) => fn({ ...current }));
  return {
    get: () => ({ ...current }),
    getView: () => current.view,
    setView(v) {
      if (!WORLD_LEVELS.views.includes(v) || v === current.view) return false;
      current = { ...current, view: v };
      emit();
      return true;
    },
    getWorld: () => current.world,
    setWorld(id) {
      if (!id || id === current.world) return false;
      current = { ...current, world: id };
      emit();
      return true;
    },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}
export const worldState = createWorldState();
export const getWorldView = () => worldState.getView();
export const setWorldView = (v) => worldState.setView(v);
export const getActiveWorld = () => worldState.getWorld();
export const setActiveWorld = (id) => worldState.setWorld(id);
