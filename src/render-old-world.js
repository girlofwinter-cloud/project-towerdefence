// SVG-Landschaft aus Bauvorlage 2l-3. Die Ortszustände kommen aus worlds-view.js.
// Das SVG ist unsichtbare Vorlage (Lage, Zustände, Vorlesetext); sichtbar ist das Canvas aus old-world-canvas.js.
import { OLD_WORLD_ISLAND as I, WORLD_INSEL, WORLD_VIEW } from './config.js';
import { oldWorldSites, oldWorldWays } from './worlds-view.js';
import { mountPainter } from './old-world-canvas.js';
import { WORLD_ROUTE_RED } from './render-world.js';
import { WORLD_FIGURES } from './scenes/world-scene.js';

const assets = new URL('../assets/welten/alte-welt/', import.meta.url);
const figures = new URL('../assets/welten/weltebenen/figures/', import.meta.url);
const namespace = 'http://www.w3.org/2000/svg';

function svg(tag, attrs, content) {
  const node = document.createElementNS(namespace, tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
  if (content) node.textContent = content;
  return node;
}

async function fetchFile(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(url.href);
  return response;
}

async function loadSvg(url) {
  const source = await (await fetchFile(url)).text();
  const { documentElement: node } = new DOMParser().parseFromString(source, 'image/svg+xml');
  if (node.localName !== 'svg') throw new Error(url.href);
  return node;
}

async function loadIsland() {
  const [motion, ground, fog, lockedFlag, firstFlag] = await Promise.all([
    fetchFile(new URL('insel-motion.json', assets)).then((response) => response.json()),
    loadSvg(new URL('insel-grund.svg', assets)),
    loadSvg(new URL('insel-nebel.svg', assets)),
    loadSvg(new URL('marker-unerreicht.svg', figures)),
    loadSvg(new URL('marker-ziel.svg', figures)),
  ]);
  const sites = oldWorldSites(motion.orte);
  const localArt = await Promise.all(sites.map(({ datei }) => loadSvg(new URL(datei, assets))));
  return { motion, ground, fog, lockedFlag, firstFlag, sites, localArt };
}

function at(x, y, scale = 1) {
  return `translate(${x} ${y}) scale(${scale})`;
}

function flag(source, x, y, scale, index) {
  const node = svg('g', { transform: at(x, y, scale), 'aria-hidden': 'true' });
  node.append(...Array.from(source.children, (part) => part.cloneNode(true)));
  // Wie im Export bewegt sich das Tuch. Stange und Fuß stehen fest.
  const cloth = svg('g', { 'data-fx': 'fahne', 'data-i': index });
  const first = node.querySelector('path[d^="M2 -"]');
  const end = node.querySelector('circle[cx="0"]');
  first.before(cloth);
  while (cloth.nextElementSibling !== end) cloth.append(cloth.nextElementSibling);
  return node;
}

// Reiseweg wie in Akt I: gesperrt blass gepunktet, sonst Rot auf Tinte gestrichelt; zum nächsten Ziel läuft er
function route(ways) {
  const nodes = [];
  const line = (d, attrs) => svg('path', { d, fill: 'none', 'stroke-linecap': 'round', ...attrs });
  for (const { d, state } of ways) {
    if (state === 'locked') { nodes.push(line(d, { stroke: '#fff3d2', 'stroke-width': 4, 'stroke-dasharray': '4 12', opacity: 0.5 })); continue; }
    const move = state === 'open' ? { class: 'way-open' } : {};
    nodes.push(line(d, { stroke: '#2b1a10', 'stroke-width': 11, 'stroke-dasharray': '20 7', ...move }),
      line(d, { stroke: WORLD_ROUTE_RED, 'stroke-width': 6, 'stroke-dasharray': '16 11', ...move }));
  }
  return nodes;
}

// blaue Siegesfahne wie in Akt I
function victoryFlag([x, y]) {
  const source = new DOMParser().parseFromString(`<svg xmlns="${namespace}">${WORLD_FIGURES.siegesfahne}</svg>`, 'image/svg+xml');
  const node = svg('g', { transform: at(x, y, WORLD_VIEW.flag.scale), 'data-flag': 'sieg' });
  node.append(...source.documentElement.children);
  return node;
}

// Planwagen wie in Akt I: auf dem Wegstück zum nächsten Ziel, wippt mit demselben Takt
const wagonMotion = () => {
  const { lift, period } = WORLD_VIEW.wagon;
  const still = 'transform:translateY(0px)';
  return { id: 'wagen', ms: period * 1000, easing: 'ease-in-out', delays: [0], origin: '50% 50%',
    frames: { 0: still, 50: `transform:translateY(-${lift}px)`, 100: still } };
};
function wagon(ways) {
  const way = ways.find(({ state }) => state === 'open');
  if (!way) return [];
  const line = svg('path', { d: way.d });
  const { x, y } = line.getPointAtLength(line.getTotalLength() * WORLD_VIEW.islandWagonAt);
  const source = new DOMParser().parseFromString(`<svg xmlns="${namespace}">${WORLD_FIGURES.wagen}</svg>`, 'image/svg+xml');
  const figure = svg('g', { 'data-fx': 'wagen', 'data-i': 0 });
  figure.append(...source.documentElement.children);
  const place = svg('g', { transform: at(x, y, WORLD_VIEW.wagon.scale), 'aria-hidden': 'true' });
  place.append(figure);
  return [place];
}

function plaque(site, index, artwork, compact, won) {
  const { id, name, x, y, clouded, hint } = site;
  const P = I.plaque;
  const width = P.widths[id] * (compact ? P.compactWidth : 1);
  const height = compact ? P.compactHeight : P.height;
  const font = compact ? P.compactFont : P.font;
  const { fill, stroke } = WORLD_INSEL.names;
  const group = svg('g', { transform: at(x, y), 'data-site': id, 'data-status': site.status,
    ...(clouded ? { role: 'img', 'aria-label': `${name}, ${hint}` } : {}) });
  const scale = compact ? I.flag.compactScale : I.flag.scale;
  // Spielbar: nur die Fahne gehört zum Bild, Schild und Ring kommen vom Orts-Knopf (screens.js)
  if (!clouded) {
    const [fx, fy] = I.playable[id].flag;
    group.setAttribute('aria-hidden', 'true');
    group.append(won ? victoryFlag([fx, fy]) : flag(artwork.firstFlag, fx, fy, scale, index));
    return group;
  }
  group.append(flag(artwork.lockedFlag, -width / 2 - I.flag.gap, I.flag.y, scale, index));
  group.append(svg('rect', { x: -width / 2, y: -height / 2, width, height, rx: P.radius,
    fill: P.locked, stroke, 'stroke-width': P.stroke }));
  group.append(svg('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': font, fill }, name));
  return group;
}

function scene(artwork) {
  const { motion, ground, sites, localArt, fog } = artwork;
  const root = svg('svg', { class: 'old-world-scene', viewBox: motion.viewBox.join(' ') });
  const art = svg('g', { 'aria-hidden': 'true' });
  root.append(art);
  art.append(...ground.children);
  const roads = svg('g', {}); // Reiseweg: über dem Boden, unter Orten und Wolken
  art.append(roads);
  for (const id of motion.ebenen) {
    const index = sites.findIndex((place) => place.id === id);
    const { x, y } = sites[index];
    const group = svg('g', { transform: at(x, y) });
    group.append(...localArt[index].children);
    art.append(group);
  }
  const clouds = [...fog.children];
  const travel = svg('g', {}); // Planwagen über Orten und Wolken
  art.append(...clouds, travel);
  return { root, roads, clouds, travel };
}

export function mountOldWorld(root) {
  let pending;
  let picture;
  let layout;
  let compact;
  let state = { places: [], next: null };
  let drawn; // Zustand, für den Weg und Fahnen gebaut sind

  // Lage der Szene im Fenster, damit Orts-Knopf und Tafel an derselben Stelle liegen
  let view;
  let repaint;

  function fit() {
    const { w, h, frame } = layout;
    const mapHeight = h - frame.leiste - frame.luecke;
    const rw = w - 2 * frame.rahmen;
    const rh = mapHeight - 2 * frame.rahmen;
    const [x, y, width, height] = picture.motion.viewBox;
    const [left, top, right, bottom] = picture.motion.sicher;
    const scale = Math.max(Math.min(rw / (right - left), rh / (bottom - top)), rw / width, rh / height);
    const originX = w / 2 - ((left + right) / 2 - x) * scale;
    const originY = mapHeight / 2 - ((top + bottom) / 2 - y) * scale;
    view = {
      s: scale,
      x: (u) => originX + (u - x) * scale,
      y: (v) => originY + (v - y) * scale,
      sites: picture.sites,
    };
    Object.assign(picture.root.style, {
      left: `${originX}px`,
      top: `${originY}px`,
      width: `${width * scale}px`, height: `${height * scale}px`,
    });
    const phone = w < I.plaque.compactBelow;
    const won = new Set(state.places.filter((p) => p.won).map((p) => p.id));
    const ways = oldWorldWays(picture.motion.route, picture.sites, state.places, state.next);
    const sites = oldWorldSites(picture.motion.orte, state.places);
    const key = JSON.stringify([phone, [...won], ways.map((way) => way.state), sites.map((site) => site.clouded)]);
    if (drawn !== key) {
      drawn = key;
      compact = phone;
      picture.roads.replaceChildren(...route(ways));
      picture.travel.replaceChildren(...wagon(ways));
      // Wolken über freigeschalteten Orten weichen
      const cleared = new Set(sites.filter((site) => !site.clouded).flatMap((site) => I.playable[site.id].clouds ?? []));
      picture.clouds.forEach((node, index) => { node.style.display = cleared.has(index) ? 'none' : ''; });
      picture.labels.replaceChildren(...sites.map((site, index) => plaque(site, index, picture, compact, won.has(site.map))));
    }
    repaint({ x: view.x(0), y: view.y(0), scale }, drawn);
  }

  return async function render(nextLayout, nextState) {
    layout = nextLayout;
    state = nextState;
    root.style.height = `${layout.h - layout.frame.leiste - layout.frame.luecke}px`;
    if (picture) { fit(); return view; }
    if (pending) { await pending.catch(() => {}); return view; }
    root.textContent = 'Karte wird geladen …';
    pending = loadIsland();
    try {
      const artwork = await pending;
      const { root: map, roads, clouds, travel } = scene(artwork);
      const labels = svg('g', {});
      map.append(labels);
      picture = { ...artwork, root: map, roads, labels, clouds, travel };
      root.replaceChildren(map);
      repaint = mountPainter(root, map, [...artwork.motion.animationen, wagonMotion()]);
      fit();
      return view;
    } catch {
      root.textContent = 'Die Karte konnte nicht geladen werden.';
    } finally {
      pending = null;
    }
  };
}
