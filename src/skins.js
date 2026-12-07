// Skin-Baukasten für Gegner (B-300): Sätze sind reine Daten (src/skins/), Anker stehen in config.js (ENEMY_ANCHORS).
// Ein Skin ändert nur die Optik (Aufsätze an der Figur), nie Spielwerte. Kein DOM, in Node testbar.
import { ENEMY_ANCHORS } from './config.js';
import { SKIN_SETS } from './skins/index.js';

const SETS = new Map(SKIN_SETS.map((s) => [s.id, s]));
let active = null;

export const skinIds = () => [...SETS.keys()];
export const skinSet = (id) => (SETS.has(id) ? SETS.get(id) : null);
export const getEnemySkin = () => active;
// id null oder unbekannt = kein Skin; Rückgabe: ob ein Skin aktiv ist
export function setEnemySkin(id) {
  active = SETS.has(id) ? id : null;
  return active !== null;
}

const num = (v) => (Number.isFinite(v) ? v : 0);
// Aufsätze des aktiven Skins für einen Gegnertyp; Aufsätze ohne bekannten Anker werden übersprungen.
// anchorKey: Schlüssel in ENEMY_ANCHORS, falls abweichend vom Typ (eingefrorener Goblin: 'gruntIced')
// variant: Zusatzbild; gibt es '<anchorKey>@<variant>' in ENEMY_ANCHORS, gilt dieser Eintrag, sonst der des Typs
const anchorsOf = (anchorKey, variant) => (variant !== undefined && Object.hasOwn(ENEMY_ANCHORS, `${anchorKey}@${variant}`) ? `${anchorKey}@${variant}` : anchorKey);
function activeParts(type, anchorKey = type, variant) {
  anchorKey = anchorsOf(anchorKey, variant);
  const set = active && SETS.get(active);
  if (!set || !set.parts || !Object.hasOwn(set.parts, type) || !Object.hasOwn(ENEMY_ANCHORS, anchorKey)) return [];
  const anchors = ENEMY_ANCHORS[anchorKey];
  return set.parts[type].filter((p) => p && typeof p.svg === 'string' && Object.hasOwn(anchors, p.anchor));
}

// SVG-Text der Aufsätze (leer ohne Skin oder ohne Eintrag), hängt hinter den Körper
export function skinSvg(type, anchorKey = type, variant) {
  anchorKey = anchorsOf(anchorKey, variant);
  return activeParts(type, anchorKey).map((p) => {
    const [ax, ay] = ENEMY_ANCHORS[anchorKey][p.anchor];
    const s = Number.isFinite(p.scale) && p.scale > 0 ? p.scale : 1;
    return `<g transform="translate(${ax + num(p.dx)} ${ay + num(p.dy)}) scale(${s})">${p.svg}</g>`;
  }).join('');
}

// Schlüsselteil für Caches: '' ohne wirksamen Skin (Figur bleibt gleich), sonst ':s<id>'
export const skinKey = (type, anchorKey = type, variant) => (activeParts(type, anchorKey, variant).length ? `:s${active}` : '');
