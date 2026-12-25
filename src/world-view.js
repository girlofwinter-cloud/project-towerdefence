// B-311c: Weltkarte, reine Ansichtsdaten (ohne DOM, in Node testbar): Zustand je Ort, Lage auf dem Bildschirm, Ort-Tafel.
// Maße aus WORLD_VIEW (config.js), Bauvorlage docs/design/elemente/Start-Weltkarte.md.
import { WORLD_ROUTE, WORLD_FREE, WORLD_VIEW, WORLD_INSEL, SITE_STATES, CONTINUE_LABEL, MAPS, MAX_WAVES, maxWavesFor } from './config.js';
import { mapProgress, isSiteOpen, nextSite, routeWins, isMapWon, canEnterActTwo, isNightmareUnlocked, nightmareRoute, nextNightmareSite, hasNightmareWin, nightmareProgress, NIGHTMARE_MAP_ORDER, hasPlayed, hasPlayedAny } from './progress.js';
import { storyTiles } from './world-story.js';
import { speakerView } from './story-talk.js';

// Untertitel der Ort-Tafel (UI-Text)
export const WORLD_SUB = {
  meadow: 'Lindenbach', ice: 'Eishafen Frostmark', volcano: 'Drachenhort von Glutfels', graveyard: 'Im Dunkelwald',
  fork: 'Dorf Goldähr', mine: 'Im Grauen Hochland', coast: 'Burg am Kap', pirates: 'Vor der Westküste',
  caravan: 'Die Alte Welt', giants: 'Die Alte Welt', hallen: 'Die Alte Welt', windkreis: 'Im Runenhain', runentore: 'Im Runenhain', mondspiegel: 'Am Orakel', 'drei-tore': 'Am Orakel', xmas: 'Insel Tannenlicht', race: 'Bonus-Karte im Südmeer', manta: 'Bonus-Karte in der Mantabucht',
};
const wonWord = (won) => (won ? 'geschafft' : 'noch nicht geschafft');
const firstSentence = (text) => String(text ?? '').match(/^.*?[.!?](?=\s|$)/)?.[0] ?? '';
// Vorschau der Ort-Tafel: erster Satz mit dem Namen der Stimme davor
const teaser = (id) => {
  const [first] = storyTiles(id, 'before');
  const sentence = firstSentence(first.text);
  return sentence && `${speakerView(first.speaker).name}: ${sentence}`;
};

// Alle Orte mit Zustand: status 'done' | 'open' | 'locked' (Hauptweg), 'event', 'bonus' | 'locked' (Special).
// allOpen: Testseite bzw. Code-Schalter (alles offen).
export function worldView(progress, opts = {}) {
  const { allOpen = false, route = WORLD_ROUTE, act = 1 } = opts;
  const view = baseView(progress, opts);
  // B-381a/b: Ortszustand der Insel (unerreicht, naechstes-ziel, geschafft) an jedem Ort
  const { states, mode } = siteStates(progress, { allOpen, route, act });
  for (const p of view.places) p.state = states[p.id];
  return { ...view, mode };
}

function baseView(progress, { allOpen = false, route = WORLD_ROUTE, act = 1 } = {}) {
  if (act === 2) return nightView(progress, { allOpen, route });
  const next = nextSite(progress, route, allOpen);
  const nextTag = hasPlayedAny(progress) ? 'Weiter hier' : 'Hier starten'; // B-314
  const places = route.map((site) => {
    const id = site.map;
    const won = isMapWon(progress, id);
    const open = isSiteOpen(progress, id, route, allOpen);
    const status = !open ? 'locked' : site.type === 'event' ? 'event' : site.type === 'special' ? 'bonus' : won ? 'done' : 'open';
    const tag = id === next ? nextTag : site.type === 'event' ? 'Event · immer offen'
      : site.type === 'special' ? (open ? 'Bonus' : `Nach ${site.bonusAfter} Siegen`) : null;
    const name = MAPS[id].name;
    const label = status === 'locked' ? (site.type === 'special' ? `${name}, gesperrt, öffnet nach ${site.bonusAfter} Siegen` : `${name}, gesperrt, noch im Nebel`)
      : `${name}, ${wonWord(won)}${tag ? `, ${tag}` : ''}`;
    return { id, name, type: site.type, at: site.at, keepPlate: site.keepPlate, patch: site.patch, scale: site.scale, status, won, next: id === next, tag, label, veil: id !== next && !hasPlayed(progress, id) };
  });
  const main = places.filter((p) => p.type === 'route');
  // Wegabschnitt i führt vom Ort i zum Ort i + 1
  const segments = main.slice(1).map((to) => (to.id === next ? 'open' : to.status === 'locked' ? 'locked' : 'done'));
  return { act: 1, places, free: WORLD_FREE, segments, next, wins: routeWins(progress, route) };
}

function nightmareLock(progress, site, route, allOpen) {
  if (!NIGHTMARE_MAP_ORDER.includes(site.map)) return { tag: 'Nur in Akt I', line: `${MAPS[site.map].name} gibt es nur in Akt I.` };
  if (!canEnterActTwo(progress, allOpen)) return { tag: 'Akt II gesperrt', line: 'Schließe den Hauptweg von Akt I ab und erlebe die Wende.' };
  if (site.type === 'special') return { tag: 'Bonus gesperrt', line: `Öffnet nach ${site.bonusAfter} Siegen auf dem Hauptweg von Akt II.` };
  const main = nightmareRoute(route);
  const previous = main[main.indexOf(site) - 1];
  return { tag: 'Noch im Fluchnebel', line: previous ? `Gewinne zuerst ${MAPS[previous.map].name} in Akt II.` : 'Noch gesperrt.' };
}

// Fackelweg der Nacht auf dem Sandweg der Szene: Wegstück i führt wie in Akt I vom Ort i zum Ort i + 1.
// Eine Etappe von Akt II leuchtet nur zwischen zwei offenen Albträumen und nimmt alle Stücke zwischen den beiden Orten,
// vorwärts wie zurück. back: die offene Etappe läuft entgegen Akt I (dann laufen auch die Striche rückwärts).
function nightSegments(places, route) {
  const roads = places.filter((p) => p.type === 'route').map((p) => p.id);
  const segments = roads.slice(1).map(() => 'locked');
  let back = false;
  const legs = nightmareRoute(route).map((s) => places.find((p) => p.id === s.map));
  legs.slice(1).forEach((to, i) => {
    const from = legs[i];
    if (from.status === 'locked' || to.status === 'locked') return;
    const a = roads.indexOf(from.id), b = roads.indexOf(to.id);
    if (to.next) back = b < a;
    for (let road = Math.min(a, b); road < Math.max(a, b); road++) {
      if (segments[road] !== 'open') segments[road] = to.next ? 'open' : 'done';
    }
  });
  return { segments, back };
}

// Akt II: die Nachtkarte folgt den Siegen auf dem Hauptweg.
function nightView(progress, { allOpen, route }) {
  const next = nextNightmareSite(progress, route, allOpen);
  const places = route.map((site) => {
    const id = site.map;
    const name = MAPS[id].name;
    const open = isNightmareUnlocked(progress, id, route, allOpen);
    const won = isMapWon(progress, id, 2);
    const lock = open ? null : nightmareLock(progress, site, route, allOpen);
    const tag = lock?.tag ?? (id === next ? 'Weiter hier' : null);
    const label = open
      ? `${name}, Akt II, ${wonWord(won)}${tag ? `, ${tag}` : ''}`
      : `${name}, verdeckt, ${lock.line}`;
    return { id, name, type: site.type, at: site.at, keepPlate: site.keepPlate, patch: site.patch, scale: site.scale,
      status: !open ? 'locked' : won ? 'done' : 'open', won, next: id === next, tag, label, lock };
  });
  const { segments, back } = nightSegments(places, route);
  return { act: 2, places, free: WORLD_FREE, segments, back, next, wins: routeWins(progress, route, 2) };
}

// Lage im Fenster: Maßstab auf der sicheren Zone, Szene mittig. Bildschirm-px = x(Szene-x), y(Szene-y).
export function worldLayout(w, h) {
  const V = WORLD_VIEW;
  const compact = h <= V.phoneMaxH || (w <= V.portraitMaxW && w < h);
  const size = compact ? (w <= V.kleinMaxW ? 'klein' : 'quer') : w >= V.xlMinW && h >= V.xlMinH ? 'xl' : w >= V.breitMinW ? 'breit' : 'desktop';
  // B-381b: Karte liegt im Rahmen und über der Leiste; Maßstab und Mitte nach Bauvorlage Start-Weltebenen
  const device = WORLD_INSEL.devices[size];
  const stacked = w <= (compact ? WORLD_INSEL.stackedMaxW : WORLD_INSEL.stackedDesktopMaxW);
  const button = compact || stacked ? WORLD_INSEL.devices.klein.leiste : device.leiste - 8;
  const F = stacked ? { ...device, leiste: 2 * button } : device;
  const rw = w - 2 * F.rahmen, rh = h - 2 * F.rahmen - F.leiste - F.luecke;
  // Bauvorlage: s = max(min(Rw/1600, Rh/1000), Rw/2400, Rh/1200); bei 844x390 schnitte das 3 px der sicheren Zone ab (Test verlangt sie ganz), daher nur min()
  const s = Math.min(rw / V.safe[0], rh / V.safe[1]);
  const tx = F.rahmen + rw / 2 - V.center[0] * s, ty = F.rahmen + rh / 2 - (V.center[1] + V.yOff) * s;
  // kleine Desktop-Fenster: Schilder schrumpfen mit (bis 0,7), damit sie sich nicht überlappen (Maßstab des Fensters, nicht der Karte)
  const k = size === 'desktop' ? Math.max(0.7, Math.min(1, Math.min(w / V.safe[0], h / V.safe[1]) / 0.8)) : V.sizes[size].k;
  const wide = size === 'breit' || size === 'xl' ? 1.3 : 1;
  const chrome = {
    pad: Math.round(12 * (compact ? 0.7 : 1) * wide) + F.rahmen, rb: Math.max(44, Math.round(46 * k)), bar: Math.max(40, Math.round(52 * k)),
    ribbon: Math.max(26, Math.round(36 * k)), ribbonFont: Math.max(12, Math.round(18 * k)),
  };
  // unterer Rand der Karte: darunter liegt die Leiste
  const floor = h - F.rahmen - F.leiste - F.luecke;
  return { w, h, s, tx, ty, size, compact, stacked, button, k, card: V.sizes[size].card, chrome, frame: F, floor, x: (u) => tx + u * s, y: (v) => ty + (v + V.yOff) * s };
}

// Treffer-Kasten eines Orts: Oberkante über der Miniatur, Unterkante = Unterkante der Plakette
export function placeBox(L, place) {
  const V = WORLD_VIEW;
  const [x, y] = place.at;
  const special = place.type === 'special';
  const nameSize = Math.round(15 * L.k * 10) / 10, mark = Math.round(18 * L.k);
  const plaque = Math.round(nameSize * 1.1 + mark + 12 * L.k + 8 + (place.tag ? 11 * L.k + 8 : 0));
  const top = L.y(y - 112);
  // am Fensterrand schmaler, die Mitte (Plakette) bleibt über dem Ort
  const w = Math.max(V.hitMinW, Math.min(V.hitW * L.s, 2 * L.x(x), 2 * (L.w - L.x(x))));
  // nie über den unteren Fensterrand (die Plakette hängt an der Unterkante)
  const h = Math.min(L.h - top, Math.max(V.hitMinH, L.y(y + (special ? (L.compact ? 14 : 38) : 58)) - top + plaque));
  return { scale: L.s, left: L.x(x) - w / 2, top, w, h, anchorY: L.y(y) - top, plateDx: place.keepPlate ? Math.min(0, L.w - (L.compact ? V.sideCol : 8) - V.plateHalf * L.k - L.x(x)) : 0, rx: (place.patch[0] + (place.next ? WORLD_INSEL.ring.goalDx : 0)) * L.s, ry: (place.patch[1] + (place.next ? WORLD_INSEL.ring.goalDy : 0)) * L.s, nameSize, mark, plaque };
}

// Ort-Tafel: rechts bzw. links neben dem Ort, nie über der Oberleiste, ganz im Fenster
export function cardPosition(L, place, cw, ch) {
  const ax = L.x(place.at[0]), ay = L.y(place.at[1]);
  const min = L.chrome.pad + L.chrome.bar + 8;
  const raw = ax < L.w * 0.52 ? ax + 125 * L.s + 12 : ax - 125 * L.s - 12 - cw;
  const left = Math.max(8, Math.min(L.w - cw - 8, raw));
  const top = Math.max(min, Math.min(L.floor - ch - 4, ay - ch * 0.45));
  return { left: Math.round(left), top: Math.round(top), maxHeight: Math.max(120, Math.round(L.floor - top - 4)) };
}

// Ort-Tafel in der Mitte (Weltkarte, ohne Ortsanker)
export function centeredCard(L, ch) {
  const min = L.chrome.pad + L.chrome.bar + 8;
  const top = Math.max(min, Math.min(L.floor - ch - 4, (L.floor - ch) / 2));
  return { left: Math.round((L.w - L.card) / 2), top: Math.round(top), maxHeight: Math.max(120, Math.round(L.floor - top - 4)) };
}

// Inhalt der Ort-Tafel. allOpen wie bei worldView;
export function cardView(progress, id, { allOpen = false, route = WORLD_ROUTE, act = 1 } = {}) {
  const world = worldView(progress, { allOpen, route, act });
  const place = world.places.find((p) => p.id === id);
  if (!place) return null;
  const { status, won, name } = place;
  const open = status !== 'locked';
  if (act === 2) {
    const nm = nightmareProgress(progress, id);
    const state = !open ? place.lock.line : nm.bestWave > 0 ? `${won ? 'Geschafft · ' : ''}Beste Welle ${nm.bestWave} / ${MAX_WAVES}` : won ? 'Geschafft' : 'Noch nicht gespielt';
    const line = '';
    return { act, id, name, sub: WORLD_SUB[id] ?? '', won, status, state, line, open, play: open ? 'Spielen' : 'Gesperrt' };
  }
  const { bestWave } = mapProgress(progress, id);
  const last = maxWavesFor(id);
  const best = Math.min(bestWave, last);
  const state = !open ? (place.type === 'special' ? place.label.split(', ').at(-1).replace('öffnet', 'Öffnet') : 'Noch im Nebel')
    : won ? `Geschafft · Beste Welle ${best} / ${last}`
      : bestWave > 0 ? `Beste Welle ${best} / ${last}`
        : status === 'bonus' ? 'Bonus-Karte' : status === 'event' ? 'Event, immer offen' : 'Noch nicht gespielt';
  const main = world.places.filter((p) => p.type === 'route');
  const before = main[main.indexOf(place) - 1];
  const line = !open && before ? `Gewinne ${before.name}, dann lichtet sich der Nebel.` : teaser(id);
  return { act, id, name, sub: WORLD_SUB[id] ?? '', won, status, state, line, open, play: open ? 'Spielen' : 'Gesperrt' };
}

// B-381a: Ortszustände und Weiterspielen-Ziel der Insel (reine Logik, Brief weltebenen.md).
// Liefert { next, states, mode }. states: Karten-Id -> SITE_STATES-Wert für jeden Ort der Route.
// next = nächstes Ziel (erster offener Ort ohne Sieg in Routenreihenfolge, auch bei Gabelungen); ist der Hauptweg
// geschafft, gibt es kein Ziel mehr (mode 'pick').
export function siteStates(progress, { allOpen = false, route = WORLD_ROUTE, act = 1 } = {}) {
  const next = act === 2 ? nextNightmareSite(progress, route, allOpen) : nextSite(progress, route, allOpen);
  const states = {};
  for (const { map: id } of route) {
    states[id] = id === next ? SITE_STATES.next : isMapWon(progress, id, act) ? SITE_STATES.done : SITE_STATES.unreached;
  }
  return { next, states, mode: next ? 'next' : 'pick' };
}

// Weiterspielen: ein Klick zum Ziel. map null = nichts zu glühen, Knopf "Karte wählen".
export function continueTarget(progress, opts = {}) {
  const { next, mode } = siteStates(progress, opts);
  return { map: next, mode, label: CONTINUE_LABEL[mode] };
}
