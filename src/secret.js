// Geheimer Code (Hintertür): alle Karten freischalten. Reine Logik, ohne DOM (in Node testbar).
import { SECRET } from './config.js';

// Gespeicherter Schalter; Speicher wird übergeben (kann fehlen oder werfen).
export function loadSecretOpen(storage) {
  try { return storage?.getItem(SECRET.storageKey) === '1'; } catch { return false; }
}

export function saveSecretOpen(storage, on) {
  try { storage?.setItem(SECRET.storageKey, on ? '1' : '0'); } catch { /* Speicher voll oder gesperrt */ }
}

// Tastenfolge erkennen: feed(key) gibt true, wenn die Folge gerade vollständig eingegeben wurde.
// Falsche Taste setzt zurück (zählt aber als Anfang, falls sie die erste Taste der Folge ist).
export function createKeyCode(keys = SECRET.keys.map((k) => k.toLowerCase())) {
  let pos = 0;
  return {
    feed(rawKey) {
      const key = String(rawKey ?? '').toLowerCase();
      if (key === keys[pos]) pos += 1;
      else pos = key === keys[0] ? 1 : 0;
      if (pos === keys.length) { pos = 0; return true; }
      return false;
    },
    reset() { pos = 0; },
  };
}

// Mehrfach-Tipp erkennen: tap(nowMs) gibt true beim n-ten Tipp in Folge (je höchstens gapMs Abstand).
export function createTapCode(taps = SECRET.titleTaps, gapMs = SECRET.tapGapMs) {
  let n = 0;
  let last = -Infinity;
  return {
    tap(now) {
      n = now - last <= gapMs ? n + 1 : 1;
      last = now;
      if (n >= taps) { n = 0; return true; }
      return false;
    },
  };
}
