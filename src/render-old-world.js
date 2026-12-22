// SVG-Landschaft aus Bauvorlage 2l-3. Die Ortszustände kommen aus worlds-view.js.
import { OLD_WORLD_ISLAND as I, WORLD_INSEL } from './config.js';
import { oldWorldSites } from './worlds-view.js';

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

function motionCss(animations) {
  const rules = animations.map(({ id, ms, origin, easing, frames, delays }) => {
    const name = `alte-welt-${id}`;
    const selector = `.old-world-scene [data-fx="${id}"]`;
    const keys = Object.entries(frames).map(([time, css]) => `${time}%{${css}}`).join('');
    const offsets = delays.map((delay, index) => `${selector}[data-i="${index}"]{animation-delay:${delay}ms}`).join('');
    return `@keyframes ${name}{${keys}}${selector}{transform-box:fill-box;transform-origin:${origin};animation:${name} ${ms}ms ${easing} infinite}${offsets}`;
  });
  return `@media (prefers-reduced-motion:no-preference){${rules.join('')}}`;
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

function plaque(site, index, artwork, compact) {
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
    group.append(flag(artwork.firstFlag, fx, fy, scale, index));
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
  root.append(svg('style', {}, motionCss(motion.animationen)));
  const art = svg('g', { 'aria-hidden': 'true' });
  root.append(art);
  art.append(...ground.children);
  for (const id of motion.ebenen) {
    const index = sites.findIndex((place) => place.id === id);
    const { x, y } = sites[index];
    const group = svg('g', { transform: at(x, y) });
    group.append(...localArt[index].children);
    art.append(group);
  }
  const bank = svg('g', { transform: at(...I.mountainCloud.offset) });
  bank.append(fog.querySelector(I.mountainCloud.source).cloneNode(true));
  art.append(...fog.children, bank);
  return root;
}

export function mountOldWorld(root) {
  let pending;
  let picture;
  let layout;
  let compact;

  // Lage der Szene im Fenster, damit Orts-Knopf und Tafel an derselben Stelle liegen
  let view;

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
    if (compact !== phone) {
      compact = phone;
      picture.labels.replaceChildren(...picture.sites.map((site, index) => plaque(site, index, picture, phone)));
    }
  }

  return async function render(nextLayout) {
    layout = nextLayout;
    root.style.height = `${layout.h - layout.frame.leiste - layout.frame.luecke}px`;
    if (picture) { fit(); return view; }
    if (pending) { await pending.catch(() => {}); return view; }
    root.textContent = 'Karte wird geladen …';
    pending = loadIsland();
    try {
      const artwork = await pending;
      const map = scene(artwork);
      const labels = svg('g', {});
      map.append(labels);
      picture = { ...artwork, root: map, labels };
      root.replaceChildren(map);
      fit();
      return view;
    } catch {
      root.textContent = 'Die Karte konnte nicht geladen werden.';
    } finally {
      pending = null;
    }
  };
}
