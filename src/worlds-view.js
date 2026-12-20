// Ansichtsdaten des Atlas und gemeinsames Weiterspielen für Insel und Atlas.
import { CONTINUE_LABEL, OLD_WORLD_ISLAND, WORLD_LEVELS, WORLDS_ATLAS } from './config.js';
import { canEnterActTwo, hasNightmareWin, mapProgress, nightmareProgress, nightmareRoute, routeStars } from './progress.js';
import { continueTarget, siteStates, worldView } from './world-view.js';

const { worlds: atlasWorlds } = WORLDS_ATLAS;

function availableWorlds(progress, allOpen, worlds) {
  const [home, ...others] = worlds;
  const night = nightmareRoute(home.route);
  const completedNight = night.length > 0 && night.every(({ map }) => hasNightmareWin(progress, map));
  return [home, ...others.filter(({ route }) => route.length > 0
    && (allOpen || completedNight || route.some(({ map }) => map === progress.lastMap || mapProgress(progress, map).stars > 0)))];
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
  const rank = ({ map, act }) => act === 2 ? Math.max(1, nightmareProgress(progress, map).badge) : mapProgress(progress, map).stars;
  const collect = targets.filter(({ mode }) => mode === 'collect')
    .reduce((best, target) => !best || rank(target) < rank(best) ? target : best, null);
  return targets.find(({ mode }) => mode === 'next') ?? collect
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
  return {
    night: presented.act === 2, discovered, target,
    seals: worlds.map((world) => ({
      ...world,
      stars: routeStars(progress, world.route),
      open: available.includes(world),
      visitable: world === oldWorld ? discovered : available.includes(world),
      fog: world === oldWorld && !discovered,
    })),
    places: presented.places,
    specials: presented.places.filter(({ id }) => Object.hasOwn(WORLDS_ATLAS.specials, id)),
    marker: marked ? { ...marked, state: states[marked.id] } : null,
  };
}

export function oldWorldSites(places) {
  return places.map((place) => {
    const clouded = place.id !== OLD_WORLD_ISLAND.first;
    // B-387: der erste Ort ist spielbar (map = Karte in MAPS), die übrigen bleiben hinter den Wolken
    return { ...place, status: clouded ? 'locked' : 'ready', clouded, hint: clouded ? 'Gesperrt' : 'Spielbar', map: OLD_WORLD_ISLAND.maps[place.id] };
  });
}

// Gleiches Zustandsobjekt wie auf der Insel. Beim Sprung folgt die Insel der Welt des Kartenblatts.
export function followWorldTarget(state, target, openCard, chooseMap) {
  if (target.map) state.setWorld(target.world);
  state.setView(WORLD_LEVELS.defaultView);
  if (target.map) openCard(target);
  else chooseMap();
}
