// B-185: Kosmetik-Belohnungen (Nacht-Look je Karte, goldene Türme). Reine Logik ohne DOM.
// Die Auswahl liegt in progress.cosmetics = { night: { [mapId]: bool }, goldTowers: bool }.
// Freischaltung ergibt sich immer aus den Albtraum-Abzeichen; abgeschaltete Elemente bleiben frei.
// Entscheidung: eine frisch freigeschaltete Belohnung ist sofort an. Nur ein bewusstes Aus (false) schaltet sie ab;
// fehlt der Eintrag, gilt sie als an.
import { BADGE_TIERS, DAILY_REWARDS, PENNANT_COLORS, PENNANT_DEFAULT } from './config.js';
import { NIGHTMARE_MAP_ORDER, nightmareProgress } from './progress.js';

const GOLD = BADGE_TIERS.length;

function hasGold(progress, mapId) {
  return (nightmareProgress(progress, mapId).badge ?? 0) >= GOLD;
}

// Nacht-Look einer Karte ist frei, sobald diese Karte Gold im Albtraum hat.
export function isNightUnlocked(progress, mapId) {
  return NIGHTMARE_MAP_ORDER.includes(mapId) && hasGold(progress, mapId);
}

// Fortschritt zu den goldenen Türmen: Karten mit Gold von allen Karten („Gold auf x / 5 Karten“).
export function goldMapsProgress(progress) {
  return { done: NIGHTMARE_MAP_ORDER.filter((id) => hasGold(progress, id)).length, total: NIGHTMARE_MAP_ORDER.length }; // B-266: nur Karten mit Albtraum
}

export function isGoldTowersUnlocked(progress) {
  const { done, total } = goldMapsProgress(progress);
  return done === total;
}

// Schaltet den Nacht-Look einer Karte an oder aus (verändert progress). Nur wenn freigeschaltet; Rückgabe true bei Erfolg.
export function setNightLook(progress, mapId, on) {
  if (!isNightUnlocked(progress, mapId)) return false;
  progress.cosmetics ??= { night: {} };
  progress.cosmetics.night ??= {};
  progress.cosmetics.night[mapId] = !!on;
  return true;
}

// Schaltet die goldenen Türme an oder aus (verändert progress). Nur wenn freigeschaltet; Rückgabe true bei Erfolg.
export function setGoldTowers(progress, on) {
  if (!isGoldTowersUnlocked(progress)) return false;
  progress.cosmetics ??= { night: {} };
  progress.cosmetics.goldTowers = !!on;
  return true;
}

// Gewählt = nicht ausdrücklich abgeschaltet (Default an, auch wenn noch nie etwas gespeichert wurde).
export function nightLookChosen(progress, mapId) {
  return progress?.cosmetics?.night?.[mapId] !== false;
}
export function goldTowersChosen(progress) {
  return progress?.cosmetics?.goldTowers !== false;
}

// B-366b: Belohnungen der Tagesserie (alva, fireflies, pennant, moonlight). Frei, sobald das Serien-Abzeichen in
// progress.daily.badges steht; Auswahl in progress.cosmetics.daily = { [key]: bool, pennantColor }, fehlender Eintrag = an.
const reward = (key) => DAILY_REWARDS.find((r) => r.key === key);
export function isDailyRewardUnlocked(progress, key) {
  const r = reward(key);
  return !!r && !!progress?.daily?.badges?.includes(r.at);
}
export function dailyRewardChosen(progress, key) {
  return progress?.cosmetics?.daily?.[key] !== false;
}
// Schaltet eine Belohnung an oder aus (nur wenn frei); Rückgabe true bei Erfolg.
export function setDailyReward(progress, key, on) {
  if (!isDailyRewardUnlocked(progress, key)) return false;
  progress.cosmetics ??= { night: {} };
  progress.cosmetics.daily ??= {};
  progress.cosmetics.daily[key] = !!on;
  return true;
}
export function pennantColor(progress) {
  const c = progress?.cosmetics?.daily?.pennantColor;
  return Object.hasOwn(PENNANT_COLORS, c) ? c : PENNANT_DEFAULT;
}
export function setPennantColor(progress, color) {
  if (!isDailyRewardUnlocked(progress, 'pennant') || !Object.hasOwn(PENNANT_COLORS, color)) return false;
  progress.cosmetics ??= { night: {} };
  progress.cosmetics.daily ??= {};
  progress.cosmetics.daily.pennantColor = color;
  return true;
}
const dailyActive = (p, key) => isDailyRewardUnlocked(p, key) && dailyRewardChosen(p, key);

// Für das Rendering: was auf dieser Karte aktiv ist (freigeschaltet und nicht abgeschaltet).
export function activeCosmetics(progress, mapId) {
  const p = progress ?? { maps: {} };
  return {
    night: nightLookChosen(p, mapId) && isNightUnlocked(p, mapId),
    goldTowers: goldTowersChosen(p) && isGoldTowersUnlocked(p),
  };
}

// B-366b: aktive Belohnungen der Tagesserie fürs Rendering (kartenunabhängig): pennant = Farbschlüssel oder null.
export function activeDailyCosmetics(progress) {
  const p = progress ?? { maps: {} };
  return { alva: dailyActive(p, 'alva'), fireflies: dailyActive(p, 'fireflies'), pennant: dailyActive(p, 'pennant') ? pennantColor(p) : null, moonlight: dailyActive(p, 'moonlight') };
}
