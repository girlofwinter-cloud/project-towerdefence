// Skin-Schalter (B-301): welche Sätze gerade wählbar sind (Zeitfenster oder geheimer Code) und was gespeichert wird.
// Reine Logik ohne DOM, Datum und Speicher werden übergeben (in Node testbar). Nur Optik, nie Spielwerte.
import { SKIN_WINDOWS, SKIN_SWITCH, SKIN_UNLOCKS } from './config.js';
import { skinIds } from './skins.js';

const md = (s) => { const [m, d] = s.split('-').map(Number); return m * 100 + d; };

// Liegt der Tag von `now` im Fenster des Satzes? Fenster über den Jahreswechsel (von > bis) sind erlaubt.
export function inSkinWindow(id, now = new Date()) {
  const w = Object.hasOwn(SKIN_WINDOWS, id) ? SKIN_WINDOWS[id] : null;
  if (!w) return false;
  const today = (now.getMonth() + 1) * 100 + now.getDate();
  const from = md(w.from);
  const to = md(w.to);
  return from <= to ? today >= from && today <= to : today >= from || today <= to;
}

// Dauerhaft freigeschaltete Sätze (progress.skins.unlocked)
export function unlockedSkins(progress) {
  const u = progress?.skins?.unlocked;
  return Array.isArray(u) ? u.filter((x) => typeof x === 'string') : [];
}

// Sätze, die ein Sieg auf `mapId` jetzt freischaltet: Eintrag in SKIN_UNLOCKS für die Karte und `now` im Fenster
export function skinsUnlockedBy(mapId, now = new Date(), ids = skinIds()) {
  return ids.filter((id) => Object.hasOwn(SKIN_UNLOCKS, id) && SKIN_UNLOCKS[id].map === mapId && inSkinWindow(id, now));
}

// Sieg eintragen (verändert progress): neu freigeschaltete Sätze bleiben für immer. Rückgabe: nur die neuen.
export function unlockSkinsForWin(progress, mapId, now = new Date(), ids = skinIds()) {
  const have = unlockedSkins(progress);
  const fresh = skinsUnlockedBy(mapId, now, ids).filter((id) => !have.includes(id));
  if (fresh.length) progress.skins = { unlocked: [...have, ...fresh] };
  return fresh;
}

// Wählbare Sätze: freigeschaltete und vorhandene. Das Fenster zählt nur beim Freischalten.
export function availableSkins(progress, ids = skinIds()) {
  const have = unlockedSkins(progress);
  return ids.filter((id) => have.includes(id));
}

// Nächster Zustand beim Tippen auf den Schalter: aus -> Satz 1 -> Satz 2 -> ... -> aus
export function nextSkin(current, available) {
  if (!available.length) return null;
  const i = available.indexOf(current);
  return i === -1 ? available[0] : available[i + 1] ?? null;
}

// Gespeicherte Wahl, nur gültig, solange der Satz wählbar ist (Fenster vorbei = Skin verschwindet von selbst)
export function chosenSkin(storage, available) {
  let v = null;
  try { v = storage?.getItem(SKIN_SWITCH.prefKey) || null; } catch { /* Speicher gesperrt */ }
  return v && available.includes(v) ? v : null;
}
export function saveChosenSkin(storage, id) {
  try { storage?.setItem(SKIN_SWITCH.prefKey, id ?? ''); } catch { /* Speicher voll oder gesperrt */ }
}
