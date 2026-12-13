// B-311c: Weltkarte, reine Ansichtsdaten (ohne DOM, in Node testbar): Zustand je Ort, Lage auf dem Bildschirm, Ort-Tafel.
// Maße aus WORLD_VIEW (config.js), Bauvorlage docs/design/elemente/Start-Weltkarte.md.
import { WORLD_ROUTE, WORLD_FREE, WORLD_VIEW, MAPS, MAX_WAVES, maxWavesFor, STAR_LIVES_SHARE, BADGE_TIERS } from './config.js';
import { mapProgress, isSiteOpen, nextSite, routeStars, isNightmareUnlocked, nightmareProgress, endlessUnlocked, badgeCount, BADGE_MAX, NIGHTMARE_MAP_ORDER, ENDLESS_MAP_ORDER, hasPlayed, hasPlayedAny } from './progress.js';
import { WORLD_STORY } from './world-story.js';
import { speakerView } from './story-talk.js';

const MAX_STARS = STAR_LIVES_SHARE.length;
// Untertitel der Ort-Tafel (UI-Text)
export const WORLD_SUB = {
  meadow: 'Lindenbach', ice: 'Eishafen Frostmark', volcano: 'Drachenhort von Glutfels', graveyard: 'Im Dunkelwald',
  fork: 'Dorf Goldähr', mine: 'Im Grauen Hochland', coast: 'Burg am Kap', pirates: 'Vor der Westküste',
  xmas: 'Insel Tannenlicht', race: 'Bonus-Karte im Südmeer', manta: 'Bonus-Karte in der Mantabucht',
};
const firstSentence = (text) => String(text ?? '').match(/^.*?[.!?](?=\s|$)/)?.[0] ?? '';
// Vorschau der Ort-Tafel: erster Satz mit dem Namen der Stimme davor
const teaser = (id) => {
  const sentence = firstSentence(WORLD_STORY[id]?.before);
  return sentence && `${speakerView(WORLD_STORY[id].voices?.before?.speaker).name}: ${sentence}`;
};

// Alle Orte mit Zustand: status 'done' | 'open' | 'locked' (Hauptweg), 'event', 'bonus' | 'locked' (Special).
// allOpen: Testseite bzw. Code-Schalter (alles offen).
export function worldView(progress, { allOpen = false, route = WORLD_ROUTE, act = 1 } = {}) {
  if (act === 2) return nightView(progress, { allOpen, route });
  const next = nextSite(progress, route, allOpen);
  const nextTag = hasPlayedAny(progress) ? 'Weiter hier' : 'Hier starten'; // B-314
  const places = route.map((site) => {
    const id = site.map;
    const stars = mapProgress(progress, id).stars;
    const open = isSiteOpen(progress, id, route, allOpen);
    const status = !open ? 'locked' : site.type === 'event' ? 'event' : site.type === 'special' ? 'bonus' : stars > 0 ? 'done' : 'open';
    const tag = id === next ? nextTag : site.type === 'event' ? 'Event · immer offen'
      : site.type === 'special' ? (open ? 'Bonus' : `Nach ${site.bonusAfter} Siegen`) : null;
    const name = MAPS[id].name;
    const label = status === 'locked' ? (site.type === 'special' ? `${name}, gesperrt, öffnet nach ${site.bonusAfter} Siegen` : `${name}, gesperrt, noch im Nebel`)
      : `${name}, ${stars} von ${MAX_STARS} Sternen${tag ? `, ${tag}` : ''}`;
    return { id, name, type: site.type, at: site.at, keepPlate: site.keepPlate, patch: site.patch, scale: site.scale, status, stars, next: id === next, medal: open && stars >= MAX_STARS, tag, label, veil: id !== next && !hasPlayed(progress, id) };
  });
  const main = places.filter((p) => p.type === 'route');
  // Wegabschnitt i führt vom Ort i zum Ort i + 1
  const segments = main.slice(1).map((to) => (to.id === next ? 'open' : to.status === 'locked' ? 'locked' : 'done'));
  return { act: 1, places, free: WORLD_FREE, segments, next, stars: routeStars(progress, route) };
}

// Ob der Albtraum eines Orts startbar ist (Regel wie bisher: Ort offen und isNightmareUnlocked)
const nightOpen = (progress, id, route, allOpen) => NIGHTMARE_MAP_ORDER.includes(id)
  && (allOpen || (isSiteOpen(progress, id, route, allOpen) && isNightmareUnlocked(progress, id)));

// Akt II: ganze Nachtkarte immer ansehbar, verdeckt sind nur die Karten ohne offenen Albtraum. stars = Abzeichen-Stufe.
function nightView(progress, { allOpen, route }) {
  const places = route.map((site) => {
    const id = site.map;
    const name = MAPS[id].name;
    const open = nightOpen(progress, id, route, allOpen);
    const badge = open ? nightmareProgress(progress, id).badge ?? 0 : 0;
    const tag = open ? null : NIGHTMARE_MAP_ORDER.includes(id) ? `${MAX_STARS} Sterne nötig` : 'Kein Albtraum';
    const label = open ? `${name}, Albtraum, ${badge > 0 ? `Abzeichen ${BADGE_TIERS[badge - 1]}` : 'noch kein Abzeichen'}` : `${name}, verdeckt, ${tag}`;
    return { id, name, type: site.type, at: site.at, keepPlate: site.keepPlate, patch: site.patch, scale: site.scale, status: !open ? 'locked' : badge > 0 ? 'done' : 'open', stars: badge, next: false, medal: false, tag, label };
  });
  const main = places.filter((p) => p.type === 'route');
  // Fackelweg nur zwischen zwei offenen Albträumen
  const segments = main.slice(1).map((to, i) => (to.status !== 'locked' && main[i].status !== 'locked' ? 'done' : 'locked'));
  return { act: 2, places, free: WORLD_FREE, segments, next: null, stars: routeStars(progress, route) };
}

// Zähler der Albtraum-Abzeichen; null, solange keiner offen und keins geholt ist
export function worldBadges(progress, { allOpen = false } = {}) {
  const have = badgeCount(progress);
  const open = allOpen || NIGHTMARE_MAP_ORDER.some((id) => isNightmareUnlocked(progress, id));
  return have > 0 || open ? { have, max: BADGE_MAX } : null;
}

// Lage im Fenster: Maßstab auf der sicheren Zone, Szene mittig. Bildschirm-px = x(Szene-x), y(Szene-y).
export function worldLayout(w, h) {
  const V = WORLD_VIEW;
  const s = Math.min(w / V.safe[0], h / V.safe[1]);
  const tx = w / 2 - V.center[0] * s, ty = h / 2 - (V.center[1] + V.yOff) * s;
  const compact = h <= V.phoneMaxH;
  const size = compact ? (w <= V.kleinMaxW ? 'klein' : 'quer') : w >= V.xlMinW && h >= V.xlMinH ? 'xl' : w >= V.breitMinW ? 'breit' : 'desktop';
  // kleine Desktop-Fenster: Schilder schrumpfen mit (bis 0,7), damit sie sich nicht überlappen
  const k = size === 'desktop' ? Math.max(0.7, Math.min(1, s / 0.8)) : V.sizes[size].k;
  const wide = size === 'breit' || size === 'xl' ? 1.3 : 1;
  const chrome = {
    pad: Math.round(12 * (compact ? 0.7 : 1) * wide), rb: Math.max(44, Math.round(46 * k)), bar: Math.max(40, Math.round(52 * k)),
    stars: Math.max(15, Math.round(22 * k)), ribbon: Math.max(26, Math.round(36 * k)), ribbonFont: Math.max(12, Math.round(18 * k)),
  };
  return { w, h, s, tx, ty, size, compact, k, card: V.sizes[size].card, chrome, x: (u) => tx + u * s, y: (v) => ty + (v + V.yOff) * s };
}

// Treffer-Kasten eines Orts: Oberkante über der Miniatur, Unterkante = Unterkante der Plakette
export function placeBox(L, place) {
  const V = WORLD_VIEW;
  const [x, y] = place.at;
  const special = place.type === 'special';
  const nameSize = Math.round(15 * L.k * 10) / 10, star = Math.round(15 * L.k);
  const plaque = Math.round(nameSize * 1.1 + star + 12 * L.k + 8 + (place.tag ? 11 * L.k + 8 : 0));
  const top = L.y(y - 112);
  // am Fensterrand schmaler, die Mitte (Plakette) bleibt über dem Ort
  const w = Math.max(V.hitMinW, Math.min(V.hitW * L.s, 2 * L.x(x), 2 * (L.w - L.x(x))));
  // nie über den unteren Fensterrand (die Plakette hängt an der Unterkante)
  const h = Math.min(L.h - top, Math.max(V.hitMinH, L.y(y + (special ? (L.compact ? 14 : 38) : 58)) - top + plaque));
  return { left: L.x(x) - w / 2, top, w, h, anchorY: L.y(y) - top, plateDx: place.keepPlate ? Math.min(0, L.w - (L.compact ? V.sideCol : 8) - V.plateHalf * L.k - L.x(x)) : 0, rx: place.patch[0] * L.s, ry: place.patch[1] * L.s, nameSize, star, plaque };
}

// Ort-Tafel: rechts bzw. links neben dem Ort, nie über der Oberleiste, ganz im Fenster
export function cardPosition(L, place, cw, ch) {
  const ax = L.x(place.at[0]), ay = L.y(place.at[1]);
  const min = L.chrome.pad + L.chrome.bar + 8;
  const raw = ax < L.w * 0.52 ? ax + 125 * L.s + 12 : ax - 125 * L.s - 12 - cw;
  const left = Math.max(8, Math.min(L.w - cw - (L.compact ? WORLD_VIEW.sideCol : 8), raw));
  const top = Math.max(min, Math.min(L.h - ch - 8, ay - ch * 0.45));
  return { left: Math.round(left), top: Math.round(top), maxHeight: Math.max(120, Math.round(L.h - top - 8)) };
}

// Inhalt der Ort-Tafel. allOpen wie bei worldView; endlessReady: Endlos freigegeben; runs = gespeicherte Endlos-Läufe.
export function cardView(progress, id, { allOpen = false, endlessReady = false, runs = {}, route = WORLD_ROUTE, act = 1 } = {}) {
  const world = worldView(progress, { allOpen, route, act });
  const place = world.places.find((p) => p.id === id);
  if (!place) return null;
  const { status, stars, name } = place;
  const open = status !== 'locked';
  if (act === 2) {
    const nm = nightmareProgress(progress, id);
    const state = !open ? place.tag : nm.bestWave > 0 ? `Beste Welle ${nm.bestWave} / ${MAX_WAVES}` : 'Noch nicht gespielt';
    const line = open ? teaser(id)
      : NIGHTMARE_MAP_ORDER.includes(id) ? `Hol in Akt I ${MAX_STARS} Sterne auf ${name}, dann weicht der Fluch.` : `${name} hat keinen Albtraum.`;
    return { act, id, name, sub: WORLD_SUB[id] ?? '', stars, status, state, line, open, play: open ? 'Spielen' : 'Gesperrt',
      nightmare: open ? { badge: stars, bestWave: nm.bestWave } : null, endless: null };
  }
  const { bestWave } = mapProgress(progress, id);
  const last = maxWavesFor(id);
  const best = Math.min(bestWave, last);
  const starsText = stars >= MAX_STARS ? 'Medaille!' : `${stars} von ${MAX_STARS} Sternen`;
  const state = !open ? (place.type === 'special' ? place.label.split(', ').at(-1).replace('öffnet', 'Öffnet') : 'Noch im Nebel')
    : status === 'done' ? `${starsText} · Beste Welle ${best} / ${last}`
      : bestWave > 0 ? `Beste Welle ${best} / ${last}${stars > 0 ? ` · ${starsText}` : ''}`
        : status === 'bonus' ? 'Bonus-Karte' : status === 'event' ? 'Event, immer offen' : 'Noch nicht gespielt';
  const main = world.places.filter((p) => p.type === 'route');
  const before = main[main.indexOf(place) - 1];
  const line = !open && before ? `Gewinne ${before.name}, dann lichtet sich der Nebel.` : teaser(id);
  let nightmare = null;
  if (open && NIGHTMARE_MAP_ORDER.includes(id) && (allOpen || isNightmareUnlocked(progress, id))) {
    const nm = nightmareProgress(progress, id);
    const badge = nm.badge ?? 0;
    nightmare = { badge, bestWave: nm.bestWave };
  }
  let endless = null;
  if (open && endlessReady && ENDLESS_MAP_ORDER.includes(id) && (allOpen || endlessUnlocked(progress, id))) {
    endless = { resume: Number.isInteger(runs[id]) && runs[id] > 0 ? runs[id] : 0 };
  }
  return { act, id, name, sub: WORLD_SUB[id] ?? '', stars, status, state, line, open, play: open ? 'Spielen' : 'Gesperrt', nightmare, endless };
}
