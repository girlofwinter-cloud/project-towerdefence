// Ansichtsdaten des Atlas und gemeinsames Weiterspielen für Insel und Atlas.
import { CONTINUE_LABEL, MAPS, OLD_WORLD_ISLAND, WORLD_LEVELS, WORLDS_ATLAS } from './config.js';
import { canEnterActTwo, hasNightmareWin, isMapWon, nightmareRoute, routeWins } from './progress.js';
import { continueTarget, siteStates, worldView } from './world-view.js';

const { worlds: atlasWorlds } = WORLDS_ATLAS;

function availableWorlds(progress, allOpen, worlds) {
  const [home, ...others] = worlds;
  const night = nightmareRoute(home.route);
  const completedNight = night.length > 0 && night.every(({ map }) => hasNightmareWin(progress, map));
  return [home, ...others.filter(({ route }) => route.length > 0
    && (allOpen || completedNight || route.some(({ map }) => map === progress.lastMap || isMapWon(progress, map))))];
}

export function campaignStart(progress, { map, act, allOpen = false, worlds = atlasWorlds }) {
  const available = availableWorlds(progress, allOpen, worlds);
  const saved = available.find(({ route }) => route.some((site) => site.map === progress.lastMap));
  const current = available.find(({ route }) => route.some((site) => site.map === map));
  const world = current ?? saved ?? available[0];
  return { world: world.id, act: world.acts.includes(act) ? act : world.acts[0],
    map: current ? map : saved === world ? progress.lastMap : null };
}

export function campaignTarget(progress, { allOpen = false, worlds = atlasWorlds } = {}) {
  const targets = availableWorlds(progress, allOpen, worlds).flatMap(({ id, acts, route }) =>
    acts.filter((act) => act !== 2 || canEnterActTwo(progress, allOpen)).map((act) =>
      ({ ...continueTarget(progress, { allOpen, act, route }), world: id, act })));
  return targets.find(({ mode }) => mode === 'next')
    ?? { map: null, mode: 'pick', label: CONTINUE_LABEL.pick };
}

export function worldsView(progress, { act = 1, allOpen = false, preview = false, worlds = atlasWorlds } = {}) {
  const available = availableWorlds(progress, allOpen, worlds);
  const [home, oldWorld] = worlds;
  const presented = worldView(progress, { allOpen, act: act === 2 ? act : home.acts[0], route: home.route });
  const states = siteStates(progress, { allOpen, act: presented.act, route: home.route }).states;
  const lastNight = nightmareRoute(home.route).at(-1);
  const discovered = preview || available.includes(oldWorld) || !!lastNight && hasNightmareWin(progress, lastNight.map);
  const target = campaignTarget(progress, { allOpen, worlds });
  const marked = target.world === home.id && target.act === presented.act
    ? presented.places.find(({ id }) => id === target.map) : null;
  // Alte Welt: gleicher Freischalt-Stand wie auf der Insel, damit dieselben Wolken weichen
  const openSites = oldWorldSites(Object.keys(OLD_WORLD_ISLAND.maps).map((id) => ({ id })),
    worldView(progress, { allOpen, route: oldWorld.route }).places).filter((site) => !site.clouded).map(({ id }) => id);
  return {
    oldWorld: { open: openSites, clouds: openSites.flatMap((id) => OLD_WORLD_ISLAND.playable[id].clouds ?? []) },
    night: presented.act === 2, discovered, target,
    seals: worlds.map((world) => ({
      ...world,
      wins: routeWins(progress, world.route), // Siegel zählen auch in Akt II die Siege aus Akt I
      open: available.includes(world),
      visitable: world === oldWorld ? discovered : available.includes(world),
      fog: world === oldWorld && !discovered,
    })),
    places: presented.places,
    specials: presented.places.filter(({ id }) => Object.hasOwn(WORLDS_ATLAS.specials, id)),
    marker: marked ? { ...marked, state: states[marked.id] } : null,
  };
}

export function oldWorldSites(places, states = []) {
  return places.map((place) => {
    const map = OLD_WORLD_ISLAND.maps[place.id];
    // der erste Ort liegt immer frei, weitere mit Karte, sobald die Route sie öffnet (states = worldView().places)
    const clouded = place.id !== OLD_WORLD_ISLAND.first && !states.some((s) => s.id === map && s.status !== 'locked');
    return { ...place, status: clouded ? 'locked' : 'ready', clouded, hint: clouded ? 'Gesperrt' : 'Spielbar', map };
  });
}

// Auf der Karte der Welten tragen nur aufgedeckte Orte der Alten Welt ihren Namen, die übrigen liegen noch unter Wolken.
export function oldWorldLabels(labels, open = [OLD_WORLD_ISLAND.first]) {
  const revealed = new Set(open.map((id) => MAPS[OLD_WORLD_ISLAND.maps[id]].name));
  return labels.filter(([name]) => revealed.has(name));
}

// Gleiches Zustandsobjekt wie auf der Insel. Beim Sprung folgt die Insel der Welt des Kartenblatts.
export function followWorldTarget(state, target, openCard, chooseMap) {
  if (target.map) state.setWorld(target.world);
  state.setView(WORLD_LEVELS.defaultView);
  if (target.map) openCard(target);
  else chooseMap();
}

// Reiseweg der Alten Welt in Wegstücke teilen (Kurven enden genau auf den Ortsankern). Stück i führt vom Ort i zum Ort i + 1,
// Zustand wie auf der Insel von Akt I: zum nächsten Ziel 'open' (läuft), zu gesperrten Orten 'locked', sonst 'done'.
export function oldWorldWays(path, sites, places, next) {
  const [start, ...curves] = path.split('C').map((part) => part.trim());
  const ways = [];
  let from = start.replace(/^M/, '').trim();
  let parts = [];
  for (const curve of curves) {
    parts.push(`C${curve}`);
    const end = curve.split(' ').slice(-2).join(' ');
    const site = sites[ways.length + 1];
    if (!site || end !== `${site.x} ${site.y}`) continue;
    const id = OLD_WORLD_ISLAND.maps[site.id];
    const place = places.find((p) => p.id === id);
    const state = id && id === next ? 'open' : !place || place.status === 'locked' ? 'locked' : 'done';
    ways.push({ d: `M${from} ${parts.join(' ')}`, state });
    from = end;
    parts = [];
  }
  return ways;
}
