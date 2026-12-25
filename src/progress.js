// Fortschritt (B-093): Rekorde, Siege und freigeschaltete Karten.
// Reine Logik ohne DOM und ohne window: der Speicher wird als Objekt mit getItem/setItem übergeben.
import { MAPS, enemyCatalog, START_LIVES, PROGRESS_KEY, OLD_STARS_MAX, BADGE_TIERS, NIGHTMARE, ALL_MAPS_OPEN, DAILY_REWARDS, PENNANT_COLORS, MAP_BOOKS, WORLD_ROUTE, WORLDS_ATLAS, OLD_WORLD_ISLAND, OLD_WORLD_VARIANTS, CURSE_MEDALS, maxWavesFor } from './config.js';

import './maps/index.js';
import { sanitizeDaily, isDateString } from './daily.js';

// Alle Karten in der Reihenfolge von MAPS (Albtraum- und Kosmetik-Listen bauen darauf auf).
export const MAP_ORDER = Object.keys(MAPS);
// Kapitel-Freischaltung (05.12.): Karten je Kapitel wie in MAP_BOOKS; Karten ohne Kapitel bilden ein Kapitel dahinter.
const BOOK_MAPS = MAP_BOOKS.map((b) => b.maps.filter((id) => MAPS[id]));
const LOOSE_MAPS = MAP_ORDER.filter((id) => !BOOK_MAPS.some((m) => m.includes(id)) && !MAPS[id].world); // B-387: Karten anderer Welten bilden kein Kapitel
if (LOOSE_MAPS.length) BOOK_MAPS.push(LOOSE_MAPS);
// Spiel-Reihenfolge: Kapitel nacheinander, im Kapitel wie in MAP_BOOKS (Startkarte, nächste Karte nach einem Sieg)
// B-306: Event-Bücher (MAP_BOOKS[i].event) sind immer offen, hängen nicht an der Kapitelkette und stehen nicht in PLAY_ORDER
const isEventBook = (i) => !!MAP_BOOKS[i]?.event;
export const PLAY_ORDER = BOOK_MAPS.filter((_, i) => !isEventBook(i)).flat();
// B-266: Karten mit Albtraum (MAPS.<id>.noNightmare = kein Albtraum; zählt nicht für Abzeichen und Kosmetik)
export const NIGHTMARE_MAP_ORDER = MAP_ORDER.filter((id) => !MAPS[id].noNightmare);

// B-182: Albtraum-Ergebnisse liegen getrennt in progress.nightmare[mapId] = { bestWave } (fehlt, solange leer);
// B-183: dazu badge (1..3, fehlt solange kein Abzeichen). Seit B-394 kommen im Spiel keine neuen Abzeichen dazu (nur bei NIGHTMARE.active), alte zählen als Sieg. Normal-Rekorde und -Siege bleiben davon unberührt.
export function emptyProgress() {
  return { maps: {} };
}

const isCount = (v) => Number.isFinite(v) && v >= 0;
const CURSE_GOLD_BADGE = BADGE_TIERS.length; // B-394: altes Gold-Abzeichen

// ---------- B-313 bis B-315: Erststart ----------
// „Gespielt“ = es gibt einen Eintrag für den Ort (normal oder Albtraum); bloßes Auswählen (lastMap) zählt nicht.
export function hasPlayed(progress, id) {
  return [progress.maps, progress.nightmare].some((area) => !!area && Object.hasOwn(area, id));
}
export function hasPlayedAny(progress) {
  return [progress.maps, progress.nightmare].some((area) => !!area && Object.keys(area).length > 0);
}
// Erfolgreicher Wellenstart: Karte gilt als gespielt. Rückgabe: true, wenn sich etwas geändert hat (speichern).
export function markPlayed(progress, id) {
  if (!MAP_ORDER.includes(id) || progress.maps[id]) return false;
  // Neuer Spielstand: merken, dass noch kein Turm gebaut wurde (sonst sähe er nach dem Neuladen wie ein alter aus)
  if (!hasPlayedAny(progress)) progress.towerBuilt ??= false;
  progress.maps[id] = { bestWave: 0, stars: 0 };
  return true;
}
// B-313: erster gebauter Turm; der Hinweis kommt danach nie wieder. Rückgabe wie markPlayed.
export function markTowerBuilt(progress) {
  if (progress.towerBuilt === true) return false;
  progress.towerBuilt = true;
  return true;
}
// B-329a: geführter Einstieg beendet oder übersprungen. Rückgabe wie markPlayed.
// Tutorial gilt als vorbei, wenn es abgeschlossen ist oder schon eine Karte gewonnen ist (alte Spielstände ohne Merker).
export function tutorialPassed(progress) {
  return progress.tutorialDone === true || Object.values(progress.maps ?? {}).some((m) => m.stars > 0);
}
export function markTutorialDone(progress) {
  if (progress.tutorialDone === true) return false;
  progress.tutorialDone = true;
  return true;
}
// B-329b: von Alva erklärte Gegnertypen. Rückgabe wie markPlayed.
export function markEnemiesSeen(progress, types) {
  const fresh = types.filter((type) => !progress.seenEnemies?.includes(type));
  if (!fresh.length) return false;
  progress.encounteredEnemies ??= []; // Der neue Alva-Eintrag ist noch keine Begegnung.
  progress.seenEnemies = [...(progress.seenEnemies ?? []), ...fresh];
  return true;
}
// B-336: Begegnungen fürs Gegnerbuch werden beim Auftauchen erfasst.
export function markEnemyEncountered(progress, type) {
  if (!Object.hasOwn(enemyCatalog(), type) || progress.encounteredEnemies?.includes(type)) return false;
  (progress.encounteredEnemies ??= []).push(type);
  return true;
}
// B-311d: Story-Tafeln. storyDue = Ort, dessen Tafel nach dem ersten Sieg noch aussteht. Rückgabe wie markPlayed.
// B-332: Akt II (act 2) merkt sich seine Tafeln getrennt.
const STORY_KEYS = { 1: { seen: 'seenStory', due: 'storyDue' }, 2: { seen: 'seenNightStory', due: 'nightStoryDue' } };
export const storyDueSite = (progress, act = 1) => progress[STORY_KEYS[act].due];
export const storySeen = (progress, id, moment, act = 1) => !!progress[STORY_KEYS[act].seen]?.includes(`${id}:${moment}`);
export function markStoryDue(progress, id, act = 1) {
  const { due } = STORY_KEYS[act];
  if (storySeen(progress, id, 'after', act) || progress[due] === id) return false;
  progress[due] = id;
  return true;
}
export function markStorySeen(progress, id, moment, act = 1) {
  const { seen, due } = STORY_KEYS[act];
  if (moment === 'after' && progress[due] === id) delete progress[due];
  if (storySeen(progress, id, moment, act)) return false;
  progress[seen] = [...(progress[seen] ?? []), `${id}:${moment}`];
  return true;
}
// Alte Spielstände mit Fortschritt (ohne towerBuilt) brauchen den Hinweis nicht.
export function needsTowerHint(progress) {
  return progress.towerBuilt === false || (progress.towerBuilt === undefined && !hasPlayedAny(progress));
}
// Sichtbarkeit: nur im laufenden Spiel, ohne offenes Ringmenü und solange kein Turm steht
export function towerHintVisible(progress, state, ui) {
  return needsTowerHint(progress) && state.status === 'playing' && !state.towers.length && !ui.ring && ui.selectedTowerId === null;
}

// Bereinigt beliebige Daten zu gültigem Fortschritt: unbekannte Karten und falsche Typen fallen weg.
// lastMap (B-101, zuletzt gewählte Karte) bleibt nur, wenn es eine bekannte Karten-ID ist.
export function sanitizeProgress(raw) {
  const progress = emptyProgress();
  const isObj = raw && typeof raw === 'object' && !Array.isArray(raw);
  if (isObj && MAP_ORDER.includes(raw.lastMap)) progress.lastMap = raw.lastMap;
  if (isObj && typeof raw.towerBuilt === 'boolean') progress.towerBuilt = raw.towerBuilt; // B-313
  if (isObj && raw.actTwoSeen === true) progress.actTwoSeen = true;
  if (isObj && raw.voyageSeen === true) progress.voyageSeen = true; // B-395
  const daily = isObj ? sanitizeDaily(raw.daily) : undefined; // B-363/B-364: fehlt = keine Serie
  if (daily) progress.daily = daily;
  if (isObj && isDateString(raw.dailyLineSeen)) progress.dailyLineSeen = raw.dailyLineSeen; // B-366b: Alvas Tageszeile heute gezeigt
  if (isObj && raw.tutorialDone === true) progress.tutorialDone = true; // B-329a
  if (isObj && Array.isArray(raw.seenEnemies)) { // B-329b
    const seen = Object.keys(enemyCatalog()).filter((type) => raw.seenEnemies.includes(type));
    if (seen.length) progress.seenEnemies = seen;
  }
  // Nur alte Profile übernehmen Alvas bisherige Erklärungen.
  if (isObj) {
    const encountered = Array.isArray(raw.encounteredEnemies) ? raw.encounteredEnemies : progress.seenEnemies;
    if (encountered) progress.encounteredEnemies = Object.keys(enemyCatalog()).filter((type) => encountered.includes(type));
  }
  for (const { seen: seenKey, due } of Object.values(STORY_KEYS)) { // B-311d, B-332
    if (isObj && Array.isArray(raw[seenKey])) {
      const seen = MAP_ORDER.flatMap((id) => [`${id}:before`, `${id}:after`]).filter((key) => raw[seenKey].includes(key));
      if (seen.length) progress[seenKey] = seen;
    }
    if (isObj && MAP_ORDER.includes(raw[due])) progress[due] = raw[due];
  }
  const maps = isObj ? raw.maps : null;
  if (!maps || typeof maps !== 'object' || Array.isArray(maps)) return progress;
  for (const id of MAP_ORDER) {
    const entry = Object.prototype.hasOwnProperty.call(maps, id) ? maps[id] : null;
    if (!entry || typeof entry !== 'object') continue;
    const bestWave = isCount(entry.bestWave) ? Math.floor(entry.bestWave) : 0;
    const stars = isCount(entry.stars) ? Math.min(OLD_STARS_MAX, Math.floor(entry.stars)) : 0;
    progress.maps[id] = { bestWave, stars };
  }
  sanitizeNightmare(raw.nightmare, progress);
  sanitizeCursed(raw.cursed, progress);
  sanitizeCosmetics(raw.cosmetics, progress);
  // B-305: freigeschaltete Skin-Sätze (nur Namen; ob es den Satz gibt, prüft skin-switch.js bei jeder Abfrage)
  const un = raw.skins?.unlocked;
  if (Array.isArray(un)) {
    const ids = [...new Set(un.filter((x) => typeof x === 'string' && /^[a-z0-9-]{1,32}$/.test(x)))];
    if (ids.length) progress.skins = { unlocked: ids };
  }
  return progress;
}

// B-394: Medaillen bereinigen: nur Karten mit Fluch, nur 1 bis 3
function sanitizeCursed(raw, progress) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return;
  for (const id of MAP_ORDER) {
    const medal = Object.prototype.hasOwnProperty.call(raw, id) ? raw[id] : null;
    if (!MAPS[id].curse || !Number.isInteger(medal) || medal < 1 || medal > CURSE_MEDALS.length) continue;
    progress.cursed ??= {};
    progress.cursed[id] = medal;
  }
}

// B-185: Kosmetik-Auswahl bereinigen: nur Booleans, nur bekannte Karten (alte Spielstände bleiben ohne Bereich).
// Ob ein Element freigeschaltet ist, prüft src/cosmetics.js bei jeder Abfrage. Fehlt goldTowers, bleibt es weg
// (Default an, B-185); nur ein gespeichertes false ist ein bewusstes Aus.
function sanitizeCosmetics(raw, progress) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return;
  const night = {};
  const rawNight = raw.night && typeof raw.night === 'object' && !Array.isArray(raw.night) ? raw.night : {};
  for (const id of MAP_ORDER) {
    if (Object.prototype.hasOwnProperty.call(rawNight, id) && typeof rawNight[id] === 'boolean') night[id] = rawNight[id];
  }
  progress.cosmetics = { night };
  if (typeof raw.goldTowers === 'boolean') progress.cosmetics.goldTowers = raw.goldTowers;
  // B-366b: Belohnungen der Tagesserie: nur bekannte Schlüssel als Boolean, Wimpelfarbe nur aus der Liste
  const d = raw.daily;
  if (d && typeof d === 'object' && !Array.isArray(d)) {
    const daily = {};
    for (const { key } of DAILY_REWARDS) if (typeof d[key] === 'boolean') daily[key] = d[key];
    if (Object.hasOwn(PENNANT_COLORS, d.pennantColor)) daily.pennantColor = d.pennantColor;
    if (Object.keys(daily).length) progress.cosmetics.daily = daily;
  }
}

// B-182: Albtraum-Bereich bereinigen (alte Spielstände ohne Bereich bleiben ohne)
function sanitizeNightmare(raw, progress) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return;
  for (const id of MAP_ORDER) {
    const entry = Object.prototype.hasOwnProperty.call(raw, id) ? raw[id] : null;
    if (!entry || typeof entry !== 'object' || !isCount(entry.bestWave)) continue;
    progress.nightmare ??= {};
    progress.nightmare[id] = { bestWave: Math.floor(entry.bestWave) };
    // B-183: Abzeichen auf 0..3 begrenzen, ungültige Werte zählen als keins
    const badge = isCount(entry.badge) ? Math.min(BADGE_TIERS.length, Math.floor(entry.badge)) : 0;
    if (badge > 0) progress.nightmare[id].badge = badge;
    if (entry.won === true) progress.nightmare[id].won = true;
  }
}

// Lädt den Fortschritt; jeder Fehler (kein Speicher, werfender Speicher, kaputtes JSON) ergibt leeren Fortschritt.
export function loadProgress(storage) {
  try {
    const text = storage?.getItem(PROGRESS_KEY);
    if (typeof text !== 'string') return emptyProgress();
    return sanitizeProgress(JSON.parse(text));
  } catch {
    return emptyProgress();
  }
}

// Speichert still: liefert true bei Erfolg, false wenn der Speicher fehlt oder wirft (z. B. privater Modus).
export function saveProgress(storage, progress) {
  try {
    if (!storage) return false;
    storage.setItem(PROGRESS_KEY, JSON.stringify(sanitizeProgress(progress)));
    return true;
  } catch {
    return false;
  }
}

// Tagesserie beim automatischen Zählen (auch aus einem lange offenen Tab): nur `daily` lesen und schreiben.
function storedState(storage) {
  try {
    const raw = JSON.parse(storage?.getItem(PROGRESS_KEY));
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : null;
  } catch {
    return null;
  }
}
// Gespeicherten daily-Stand übernehmen. Ohne Speicher oder Stand (oder wenn er älter ist, z. B. Schreiben
// scheiterte) bleibt der Stand im Arbeitsspeicher, damit nicht zweimal gezählt wird.
export function reloadDaily(storage, progress) {
  const daily = sanitizeDaily(storedState(storage)?.daily);
  if (daily && !(progress.daily?.last > (daily.last ?? ''))) progress.daily = daily;
}
// Schreibt nur `daily` in den gespeicherten Stand, alle anderen Felder bleiben, wie sie dort liegen.
export function saveDaily(storage, progress) {
  const raw = storedState(storage);
  if (!raw) return saveProgress(storage, progress); // noch nichts gespeichert: nichts zu überschreiben
  try {
    storage.setItem(PROGRESS_KEY, JSON.stringify({ ...raw, daily: sanitizeDaily(progress.daily) }));
    return true;
  } catch {
    return false;
  }
}

export function mapProgress(progress, mapId) {
  return progress.maps[mapId] ?? { bestWave: 0, stars: 0 };
}
// B-394: Karte im Akt gewonnen (Haken)? Akt I und III: maps[id].stars > 0, Akt II: Sieg im Modus 'nightmare'.
export function isMapWon(progress, mapId, act = 1) {
  return act === 2 ? hasNightmareWin(progress, mapId) : mapProgress(progress, mapId).stars > 0;
}

// B-182: Albtraum-Stand einer Karte
export function nightmareProgress(progress, mapId) {
  return progress.nightmare?.[mapId] ?? { bestWave: 0 };
}

// B-182: Albtraum-Modus einer Karte ist offen, sobald sie im Normalmodus alle Sterne hat.
// Geheimer Code (secret.js): setNightmareOpenAll(true) öffnet den Albtraum aller Karten, ohne den Fortschritt zu ändern.
let nightmareOpenAll = false;
export function setNightmareOpenAll(on) { nightmareOpenAll = !!on; }

// Kapitel-Freischaltung (05.12.): Kapitel 1 ist immer offen, jedes weitere, sobald jede Karte des vorigen Kapitels
// im Normalmodus mindestens 1 Stern hat. Im offenen Kapitel sind alle Karten frei. bookIndex zählt ab 0.
export function bookIndexOf(mapId) {
  return BOOK_MAPS.findIndex((maps) => maps.includes(mapId));
}
// Vorheriges bzw. nächstes Kapitel der Kette (Event-Bücher übersprungen); null, wenn es keins gibt
export function chainPrev(bookIndex) {
  for (let j = bookIndex - 1; j >= 0; j--) if (!isEventBook(j)) return j;
  return null;
}
export function chainNext(bookIndex) {
  if (isEventBook(bookIndex)) return null;
  for (let j = bookIndex + 1; j < BOOK_MAPS.length; j++) if (!isEventBook(j)) return j;
  return null;
}
export function isBookUnlocked(progress, bookIndex) {
  if (bookIndex === 0 || isEventBook(bookIndex)) return true;
  const pi = chainPrev(bookIndex);
  const prev = pi === null ? null : BOOK_MAPS[pi];
  return !!prev && bookIndex < BOOK_MAPS.length && prev.every((id) => mapProgress(progress, id).stars > 0);
}
// Karten des vorigen Kapitels ohne Stern (Hinweis bei gesperrter Karte); leer, wenn das Kapitel offen ist
export function missingForBook(progress, bookIndex) {
  if (bookIndex <= 0 || isBookUnlocked(progress, bookIndex)) return [];
  return (BOOK_MAPS[chainPrev(bookIndex)] ?? []).filter((id) => !(mapProgress(progress, id).stars > 0));
}

export function isUnlocked(progress, mapId) {
  const i = bookIndexOf(mapId);
  return i >= 0 && isBookUnlocked(progress, i);
}

// Ob der Spieler die Karte im Normalmodus wählen darf: mit ALL_MAPS_OPEN jede bekannte Karte,
// sonst nur Karten offener Kapitel (isUnlocked).
export function isMapOpen(progress, mapId, allOpen = ALL_MAPS_OPEN) {
  return MAP_ORDER.includes(mapId) && (allOpen || isUnlocked(progress, mapId));
}

// B-311b: Freischaltung Ort für Ort für die Weltkarte (WORLD_ROUTE). Ersetzt die Kapitel-Freischaltung erst mit B-311c.
// Alles wird aus den Siegen (Feld stars > 0) berechnet, alte Spielstände brauchen keine Umstellung.
const hasStar = (progress, mapId) => mapProgress(progress, mapId).stars > 0;
const routeSites = (route) => route.filter((s) => s.type === 'route');

export function canEnterActTwo(progress, allOpen = ALL_MAPS_OPEN) {
  return allOpen || nightmareOpenAll || progress.actTwoSeen === true;
}

export function actTwoTurnPending(progress, route = WORLD_ROUTE) {
  const main = routeSites(route);
  return progress.actTwoSeen !== true && main.length > 0 && main.every((s) => hasStar(progress, s.map));
}

export function markActTwoSeen(progress) {
  if (!actTwoTurnPending(progress)) return false;
  progress.actTwoSeen = true;
  return true;
}

// B-394: Albtraum mit Fluch. Eine Medaille je Karte, egal aus welchem Akt, getrennt in progress.cursed[id]
// (1 Bronze, 2 Silber, 3 Gold). Altes Albtraum-Gold (Abzeichen 3) zählt als Gold.
export function curseMedal(progress, mapId) {
  if (!MAPS[mapId]?.curse) return 0;
  return Math.max(progress.cursed?.[mapId] ?? 0, nightmareProgress(progress, mapId).badge === CURSE_GOLD_BADGE ? CURSE_MEDALS.length : 0);
}
// Knopf „Albtraum“: Karte hat einen Fluch und ist in Akt I oder II gewonnen; testMode (Testseite): immer
export function curseOffered(progress, mapId, testMode = false) {
  return !!MAPS[mapId]?.curse && (testMode || isMapWon(progress, mapId, 1) || isMapWon(progress, mapId, 2));
}
// Spielende im Albtraum mit Fluch: nur die Medaille, sie wird nie schlechter. Akt-Stände bleiben unberührt.
function recordCurse(progress, mapId, medal) {
  const old = curseMedal(progress, mapId);
  if (medal > old) {
    progress.cursed ??= {};
    progress.cursed[mapId] = medal;
  }
  return { newRecord: false, newWin: old === 0 && medal > 0, unlockedMap: null, newMedal: medal > old ? medal : 0 };
}

// Alte Abzeichen belegen einen Sieg. Ein Wellenrekord kann auch aus einer Niederlage stammen.
export function hasNightmareWin(progress, mapId) {
  const { won, badge } = nightmareProgress(progress, mapId);
  return won === true || badge > 0;
}

// Hauptweg von Akt II (B-331): Orte mit Albtraum, sortiert nach night; ohne Angabe hinten in Akt-I-Folge.
export function nightmareRoute(route = WORLD_ROUTE) {
  const rank = (s) => s.night ?? Number.MAX_SAFE_INTEGER;
  return routeSites(route).filter((s) => NIGHTMARE_MAP_ORDER.includes(s.map)).sort((a, b) => rank(a) - rank(b));
}

// B-387: Alte Welt (Akt III) ist erreicht, wenn der letzte Ort von Akt II im Albtraum gewonnen ist (wie worlds-view: discovered)
export function oldWorldReached(progress, allOpen = ALL_MAPS_OPEN) {
  const last = nightmareRoute(WORLD_ROUTE).at(-1);
  return allOpen || (!!last && hasNightmareWin(progress, last.map));
}
// B-395: Aufbruch in die Alte Welt, einmal nach dem Ende von Akt II (auch nachträglich). Zählt nur echte Siege, nicht "alles offen".
export const voyageDue = (progress) => progress.voyageSeen !== true && oldWorldReached(progress, false);
export function markVoyageSeen(progress) {
  if (!voyageDue(progress)) return false;
  progress.voyageSeen = true;
  return true;
}
// Ob eine Karte spielbar ist: Ort der Lindenreich-Route (isSiteOpen) oder erster Ort der Alten Welt, sobald sie erreicht ist
export function isMapPlayable(progress, mapId, allOpen = ALL_MAPS_OPEN) {
  if (isSiteOpen(progress, mapId, WORLD_ROUTE, allOpen)) return true;
  const old = WORLDS_ATLAS.worlds.find((w) => w.id === OLD_WORLD_ISLAND.id);
  const site = Object.entries(OLD_WORLD_VARIANTS).find(([, ids]) => ids.includes(mapId))?.[0] ?? mapId;
  return !!old && oldWorldReached(progress, allOpen) && isSiteOpen(progress, site, old.route, allOpen);
}

export function isNightmareUnlocked(progress, mapId, route = WORLD_ROUTE, allOpen = ALL_MAPS_OPEN) {
  if (!NIGHTMARE_MAP_ORDER.includes(mapId) || !canEnterActTwo(progress, allOpen)) return false;
  if (allOpen || nightmareOpenAll) return true;
  const site = route.find((s) => s.map === mapId);
  if (!site) return false;
  const main = nightmareRoute(route);
  // Bonus-Orte: Albtraum öffnet in Akt II nach bonusAfter gewonnenen Albträumen des Hauptwegs, nicht durch Siege aus Akt I
  if (site.type === 'special') return hasNightmareWin(progress, mapId) || main.filter((s) => hasNightmareWin(progress, s.map)).length >= site.bonusAfter;
  if (site.type !== 'route') return false;
  const i = main.indexOf(site);
  return i === 0 || hasNightmareWin(progress, mapId) || hasNightmareWin(progress, main[i - 1].map);
}

export function nextNightmareSite(progress, route = WORLD_ROUTE, allOpen = ALL_MAPS_OPEN) {
  return nightmareRoute(route).find((s) => !hasNightmareWin(progress, s.map)
    && isNightmareUnlocked(progress, s.map, route, allOpen))?.map ?? null;
}

// Hauptweg: erster Ort, selbst gewonnen oder Vorgänger gewonnen. Ein eigener Stern hält den Ort immer offen,
// damit später eingefügte Orte nichts wieder sperren.
export function isSiteOpen(progress, mapId, route = WORLD_ROUTE, allOpen = ALL_MAPS_OPEN) {
  const site = route.find((s) => s.map === mapId);
  if (!site || !MAP_ORDER.includes(mapId)) return false;
  if (allOpen || site.type === 'event') return true;
  if (site.type === 'special') {
    return hasStar(progress, mapId) || routeSites(route).filter((s) => hasStar(progress, s.map)).length >= site.bonusAfter;
  }
  if (site.type !== 'route') return false;
  const main = routeSites(route);
  const i = main.indexOf(site);
  return i === 0 || hasStar(progress, mapId) || hasStar(progress, main[i - 1].map);
}

// "Weiter hier": erster offene Ort des Hauptwegs ohne Stern; null, wenn alle gewonnen sind
export function nextSite(progress, route = WORLD_ROUTE, allOpen = ALL_MAPS_OPEN) {
  return routeSites(route).find((s) => !hasStar(progress, s.map) && isSiteOpen(progress, s.map, route, allOpen))?.map ?? null;
}

// Zähler „x / y geschafft“ eines Akts: nur der Hauptweg zählt
export function routeWins(progress, route = WORLD_ROUTE, act = 1) {
  const main = act === 2 ? nightmareRoute(route) : routeSites(route);
  return { sum: main.filter((s) => isMapWon(progress, s.map, act)).length, max: main.length };
}

// Orte, die zwischen zwei Ständen aufgegangen sind (in Routen-Reihenfolge). before muss eine Kopie sein,
// denn recordResult verändert progress.
export function newlyOpenedSites(before, after, route = WORLD_ROUTE, allOpen = ALL_MAPS_OPEN) {
  return route.map((s) => s.map).filter((id) => isSiteOpen(after, id, route, allOpen) && !isSiteOpen(before, id, route, allOpen));
}

// Route der Welt, zu der eine Karte gehört (ohne Treffer: Lindenreich)
export const routeOfMap = (mapId) => WORLDS_ATLAS.worlds.find((w) => w.route.some((s) => s.map === mapId || OLD_WORLD_VARIANTS[s.map]?.includes(mapId)))?.route ?? WORLD_ROUTE;

// B-311c: wie startMap, aber mit der Freischaltung Ort für Ort: zuletzt gewählte Karte, falls ihr Ort offen ist;
// sonst der nächste Ort des Hauptwegs, sind alle gewonnen der letzte offene.
export function siteStartMap(progress, allOpen = ALL_MAPS_OPEN, route = WORLD_ROUTE) {
  const p = progress ?? emptyProgress();
  if (isSiteOpen(p, p.lastMap, route, allOpen) || (route === WORLD_ROUTE && isMapPlayable(p, p.lastMap, allOpen))) return p.lastMap;
  return nextSite(p, route, allOpen) ?? routeSites(route).filter((s) => isSiteOpen(p, s.map, route, allOpen)).at(-1).map;
}

// B-311c: wie mapAfterResult: nach einem Sieg auf dem Hauptweg der folgende Ort, falls offen; sonst bleibt die Karte.
export function siteAfterResult(progress, mapId, status, allOpen = ALL_MAPS_OPEN, route = routeOfMap(mapId)) {
  const main = routeSites(route);
  const i = main.findIndex((s) => s.map === mapId);
  const next = i >= 0 ? main[i + 1]?.map : null;
  return status === 'won' && next && isSiteOpen(progress, next, route, allOpen) ? next : mapId;
}

// Karte beim Öffnen des Spiels (B-101): zuletzt gewählte, falls freigeschaltet;
// sonst die erste offene Karte ohne Stern in PLAY_ORDER, sind alle gewonnen die letzte offene.
export function startMap(progress) {
  if (MAP_ORDER.includes(progress?.lastMap) && isUnlocked(progress, progress.lastMap)) return progress.lastMap;
  const p = progress ?? emptyProgress();
  const open = PLAY_ORDER.filter((id) => isUnlocked(p, id));
  return open.find((id) => !(mapProgress(p, id).stars > 0)) ?? open.at(-1) ?? PLAY_ORDER[0];
}

// Karte fürs nächste Spiel nach einem Spielende: nach einem Sieg die nächste Karte in PLAY_ORDER,
// falls es sie gibt und sie offen ist; sonst (Niederlage, letzte Karte, Kapitel noch zu) bleibt die Karte.
export function mapAfterResult(progress, mapId, status) {
  const next = PLAY_ORDER[PLAY_ORDER.indexOf(mapId) + 1];
  if (status !== 'won' || !PLAY_ORDER.includes(mapId) || !next) return mapId;
  return isUnlocked(progress, next) ? next : mapId;
}

// B-183: Albtraum-Abzeichen für ein Spielende: 0 keins, 1 Bronze (gewonnen), 2 Silber (ohne Lebensverlust),
// 3 Gold (Silber plus erfüllte Gold-Bedingung der Karte).
// noLoss (true/false): ob im ganzen Spiel kein Leben verloren ging; fehlt es, zählen nur die Leben am Ende.
export function nightmareBadgeFor(status, lives, maxLives, goldOk, noLoss) {
  if (status !== 'won') return 0;
  if (!(lives >= maxLives)) return 1;
  if (noLoss === false) return 1;
  return goldOk ? 3 : 2;
}

// Trägt ein Spielende ein (verändert progress). Rekord und Sieg gehen nie verloren.
// Rückgabe: newRecord (Wellenrekord verbessert), newWin (erster Sieg auf der Karte), unlockedMap (erste Karte eines neu
// freigeschalteten Kapitels oder null), unlockedBook (Index dieses Kapitels, nur wenn eins neu offen ist).
// mode 'nightmare' (B-182): Rekorde und Siege zählen getrennt vom Normalmodus.
// B-183: mit goldOk (true/false, Ergebnis von checkGoldCondition) wird im Albtraum auch das Abzeichen bewertet;
// maxLives = Höchstleben des Spiels (Standard NIGHTMARE.lives), noLoss = kein Leben im Spiel verloren (optional).
// Rückgabe dann zusätzlich newBadge (neu erreichte Stufe oder 0).
export function recordResult(progress, { mapId, status, wave, lives, mode, curse, medal = 0, goldOk, noLoss, maxLives = NIGHTMARE.active ? NIGHTMARE.lives : START_LIVES }) {
  const none = { newRecord: false, newWin: false, unlockedMap: null };
  if (!MAP_ORDER.includes(mapId)) return none;
  if (curse) return recordCurse(progress, mapId, medal); // B-394
  if (mode === 'nightmare') {
    const badge = typeof goldOk === 'boolean' ? nightmareBadgeFor(status, lives, maxLives, goldOk, noLoss) : null;
    return recordNightmare(progress, mapId, wave, badge, status === 'won');
  }
  const old = mapProgress(progress, mapId);
  const nextBook = chainNext(bookIndexOf(mapId)) ?? BOOK_MAPS.length; // Event-Karte oder letztes Kapitel: kein nächstes
  const wasUnlocked = isBookUnlocked(progress, nextBook);
  const stars = status === 'won' ? 1 : 0; // B-394: Haken statt Sterne
  const reached = isCount(wave) ? Math.floor(wave) : 0;
  const entry = { bestWave: Math.max(old.bestWave, reached), stars: Math.max(old.stars, stars) };
  progress.maps[mapId] = entry;
  const unlocked = !wasUnlocked && isBookUnlocked(progress, nextBook);
  // Neues Kapitel freigeschaltet (B-101): gemerkte Karte vergessen, damit der nächste Start dort landet.
  if (unlocked) delete progress.lastMap;
  const res = { newRecord: entry.bestWave > old.bestWave, newWin: stars > 0 && !(old.stars > 0), unlockedMap: unlocked ? BOOK_MAPS[nextBook][0] : null };
  if (unlocked) res.unlockedBook = nextBook;
  return res;
}

// badge: Stufe dieses Spiels (B-183) oder null (nicht bewertet); das gespeicherte Abzeichen wird nie schlechter.
function recordNightmare(progress, mapId, wave, badge, won) {
  const old = nightmareProgress(progress, mapId);
  const reached = isCount(wave) ? Math.floor(wave) : 0;
  const entry = { ...old, bestWave: Math.max(old.bestWave, reached) };
  const oldBadge = old.badge ?? 0;
  if (badge > oldBadge) entry.badge = badge;
  if (won && !entry.badge) entry.won = true;
  progress.nightmare ??= {};
  progress.nightmare[mapId] = entry;
  const res = { newRecord: entry.bestWave > old.bestWave, newWin: won && !(oldBadge > 0 || old.won), unlockedMap: null };
  if (badge !== null) res.newBadge = badge > oldBadge ? badge : 0;
  return res;
}

// Texte fürs Overlay am Spielende (B-094): erste Zeile Rekord, danach Hervorhebungen.
// before = Stand der Karte vor recordResult. Beim ersten Ergebnis ist jeder Rekord „neu“: keine Meldung.
// mapsOpen (ALL_MAPS_OPEN): alle Karten sind ohnehin offen, also keine Freischalt-Meldung.
export function resultLines(progress, mapId, res, before = { bestWave: 0, stars: 0 }, { mapsOpen = false, opened } = {}) {
  const p = mapProgress(progress, mapId);
  const lines = [`Rekord: Welle ${Math.min(p.bestWave, maxWavesFor(mapId))}`];
  if (res.newRecord && before.bestWave > 0) lines.push('Neuer Rekord!');
  if (res.newWin) lines.push('Ort geschafft!');
  // B-311c: opened = neu aufgegangene Orte (newlyOpenedSites); dann ersetzt das die Kapitel-Meldung
  if (opened) {
    if (!mapsOpen) for (const id of opened) lines.push(`Neuer Ort freigeschaltet: ${MAPS[id].name}`);
  } else if (res.unlockedMap && !mapsOpen) {
    const b = MAP_BOOKS[bookIndexOf(res.unlockedMap)];
    lines.push(b ? `Neues Kapitel freigeschaltet: Kapitel ${bookIndexOf(res.unlockedMap) + 1} „${b.title}“` : `Neue Karte freigeschaltet: ${MAPS[res.unlockedMap].name}`);
  }
  return lines;
}

// B-182: Overlay-Texte nach einem Spiel in Akt II
// before = Albtraum-Stand vor recordResult (erstes Ergebnis: keine Rekord-Meldung, wie resultLines)
export function nightmareResultLines(progress, mapId, res, before = { bestWave: 0 }) {
  const p = nightmareProgress(progress, mapId);
  const lines = [`Rekord: Welle ${p.bestWave}`];
  if (res.newRecord && before.bestWave > 0) lines.push('Neuer Rekord!');
  if (res.newWin) lines.push('Ort geschafft!');
  return lines;
}
