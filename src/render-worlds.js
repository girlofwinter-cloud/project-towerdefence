// B-382: zeichnet die Welten-Ebene aus den gemalten Exporten. Der Spielstand wird in worlds-view.js ausgewertet.
import { OLD_WORLD_ISLAND, WORLDS_ATLAS, WORLD_VIEW } from './config.js';
import { WORLD_NIGHT } from './scenes/world-scene.js';
import { oldWorldLabels } from './worlds-view.js';

const A = WORLDS_ATLAS;
const files = new URL('../assets/welten/weltebenen/', import.meta.url);
const artUrl = (file) => new URL(file, files).href;
const svgNamespace = 'http://www.w3.org/2000/svg';
const cache = new Map();

function load(file, type) {
  if (!cache.has(file)) {
    cache.set(file, fetch(artUrl(file)).then((response) => {
      if (!response.ok) throw new Error(file);
      return type === 'json' ? response.json()
        : response.text().then((text) => new DOMParser().parseFromString(text, 'image/svg+xml').documentElement);
    }).catch((error) => { cache.delete(file); throw error; }));
  }
  return cache.get(file);
}

function svg(tag, attrs, content) {
  const node = document.createElementNS(svgNamespace, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (content) node.innerHTML = content;
  return node;
}

function nightArt(scene, view) {
  const [x, y, width, height] = A.seaBounds;
  scene.append(svg('rect', { x, y, width, height, fill: A.nightWash }));
  const island = scene.querySelector('#linden-mini');
  scene.append(island);
  const clipped = island.querySelector('[clip-path]');
  clipped.append(svg('g', {}, WORLD_NIGHT.delta));
  const places = view.places.filter(({ type }) => type === 'route').sort((a, b) => a.at[1] - b.at[1]);
  for (const { id, at, scale } of places) {
    clipped.append(svg('g', { transform: `translate(${at.join(' ')}) scale(${scale})` }, WORLD_NIGHT.places[id]));
  }
  for (const [index, { id, status }] of places.entries()) {
    if (status !== 'locked' || !WORLD_NIGHT.clouds[id]) continue;
    const cloud = svg('g', {}, WORLD_NIGHT.clouds[id]);
    const { drift, period, stagger } = WORLD_VIEW.cloud;
    motionStyle(cloud, { x: drift, y: 0, seconds: period, delay: -index * stagger });
    clipped.append(cloud);
  }
  for (const { id } of view.specials) {
    const { at, scale } = A.specials[id];
    scene.append(svg('g', { transform: `translate(${at.join(' ')}) scale(${scale})` }, WORLD_NIGHT.places[id]));
  }
}

function motionStyle(node, motion) {
  node.classList.add('atlas-drift');
  for (const [name, value] of Object.entries({
    dx: `${motion.x}px`, dy: `${motion.y}px`, time: `${motion.seconds}s`, delay: `${motion.delay}s`,
  })) node.style.setProperty(`--atlas-${name}`, value);
}

function animateParts(scene, motions) {
  for (const motion of motions) {
    const part = scene.querySelector(`#${motion.id}`);
    if (!part) continue;
    const wrap = svg('g', {});
    part.before(wrap);
    wrap.append(part);
    motionStyle(wrap, motion);
  }
}

async function sceneFor(view) {
  const [source, motion, fog] = await Promise.all([
    load(view.discovered ? 'welt2-entdeckt.svg' : 'welt2-nebel.svg'),
    load('welt2-motion.json', 'json'),
    view.discovered ? null : load('welt2-nebelrand.svg'),
  ]);
  const scene = source.cloneNode(true);
  scene.removeAttribute('width');
  scene.removeAttribute('height');
  scene.setAttribute('aria-hidden', 'true');
  if (view.night) nightArt(scene, view);
  for (const { id, status } of view.specials) {
    const island = scene.querySelector(`use[href="#chart-o-${id}"]`);
    if (status === 'locked' && !view.night) island.style.filter = A.lockedFilter;
  }
  if (view.specials.some(({ id, status }) => id === 'manta' && status !== 'locked')) {
    scene.querySelector('#chart-mist-manta')?.remove();
  }
  if (fog) scene.append(...[...fog.children].map((node) => node.cloneNode(true)));
  // Schein beim Zeigen auf eine Insel: Kopie ihrer Küstenlinie, sichtbar erst per CSS
  for (const { id, coast } of A.worlds) {
    const path = scene.querySelector(coast);
    if (!path) continue;
    const glow = path.cloneNode(false);
    for (const name of ['fill', 'stroke', 'stroke-width', 'opacity']) glow.removeAttribute(name);
    glow.setAttribute('class', 'atlas-glow');
    glow.setAttribute('data-world', id);
    path.parentNode.append(glow);
  }
  animateParts(scene, [...motion.waves, ...motion.ships, ...motion.fog]);
  if (view.discovered) {
    // Wolken der Alten Welt: Reihenfolge wie in insel-nebel.svg, erst sammeln, dann entfernen
    const layer = scene.querySelector('#akt3-wolken');
    const clouds = [...layer.children];
    // wie auf der Insel: eine Wolkenbank zusätzlich über dem gesperrten Götterberg
    const bank = svg('g', { transform: `translate(${OLD_WORLD_ISLAND.mountainCloud.offset.join(' ')})` });
    bank.append(clouds[0].cloneNode(true));
    bank.querySelector('[id]')?.removeAttribute('id');
    if (!view.oldWorld.open.includes('goetterberg')) layer.append(bank);
    for (const index of view.oldWorld.clouds) clouds[index]?.remove();
    for (const [name, x, y, angle] of oldWorldLabels(motion.akt3.labels, view.oldWorld.open)) {
      const label = svg('text', { x, y, transform: `rotate(${angle} ${x} ${y})`, class: 'atlas-region' });
      label.textContent = name;
      scene.append(label);
    }
  }
  return scene;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function position(node, at, compactAt = at, portraitAt = at) {
  const [x, y, width, height] = A.viewBox;
  node.classList.add('atlas-position');
  for (const [name, value] of Object.entries({
    x: (at[0] - x) / width, y: (at[1] - y) / height,
    cx: (compactAt[0] - x) / width, cy: (compactAt[1] - y) / height,
    px: (portraitAt[0] - x) / width, py: (portraitAt[1] - y) / height,
  })) node.style.setProperty(`--atlas-${name}`, `${value * 100}%`);
  return node;
}

function figure(name) {
  const img = element('img', 'atlas-figure');
  img.src = artUrl(`figures/${name}.svg`);
  img.alt = '';
  return img;
}

function sealNode(seal, onWorld) {
  const name = seal.fog ? seal.unknown : seal.name;
  const { sum, max } = seal.wins;
  const score = seal.fog ? 'Im Nebel' : seal.open ? `✓ ${sum} / ${max}` : 'Entdeckt';
  const node = element(seal.visitable ? 'button' : 'div', 'atlas-seal');
  if (seal.visitable) {
    node.type = 'button';
    node.addEventListener('click', () => onWorld(seal));
    node.setAttribute('aria-label', seal.open ? `${name}, ${sum} von ${max} Orten geschafft, Welt öffnen` : `${name} öffnen`);
  }
  node.append(figure(`siegel-${seal.fog ? 'gesperrt' : seal.seal}`), element('span', 'atlas-score', score));
  return position(node, seal.at, seal.compactAt, seal.portraitAt);
}

function specialNode(place, onSite) {
  const { at, plaqueY, compactX } = A.specials[place.id];
  const [x, y] = at;
  const node = element('button', 'atlas-special plq');
  node.type = 'button';
  node.dataset.map = place.id;
  node.dataset.status = place.status;
  node.style.setProperty('--atlas-special-rise', `${plaqueY + A.specialHitRise}px`);
  node.append(element('span', 'atlas-special-name', place.name));
  if (place.tag) node.append(element('small', 'atlas-special-state', place.tag));
  node.setAttribute('aria-label', place.label);
  node.addEventListener('click', () => onSite(place.id));
  return position(node, [x, y + plaqueY], [x + compactX, y + plaqueY]);
}

function islandHit(onWorld, world, [x, y, right, bottom], placeControl) {
  const [, , width, height] = A.viewBox;
  const node = element('button', 'atlas-island-hit');
  node.type = 'button';
  node.dataset.world = world.id;
  node.setAttribute('aria-label', `${world.name} öffnen`);
  node.style.width = `${(right - x) / width * 100}%`;
  node.style.height = `${(bottom - y) / height * 100}%`;
  node.addEventListener('click', () => onWorld(world));
  placeControl.append(position(node, [(x + right) / 2, (y + bottom) / 2]));
}

export function mountWorldsAtlas(root, { onWorld, onSite }) {
  const map = root.querySelector('.worlds-map');
  const plane = root.querySelector('.worlds-plane');
  const art = root.querySelector('.worlds-art');
  const controls = root.querySelector('.worlds-places');
  const specials = root.querySelector('.worlds-specials');
  const loading = root.querySelector('.worlds-loading');
  let renderId = 0;
  let sceneKey = '';
  const vars = {
    fade: `${A.fadeMs}ms`, tap: `${A.tap}px`, 'day-sea': A.sea, 'night-sea': A.nightSea, 'label-gap': `${A.labelGap}px`,
  };
  for (const [name, value] of Object.entries(vars)) root.style.setProperty(`--atlas-${name}`, value);
  const fit = () => {
    const compact = window.innerHeight <= WORLD_VIEW.phoneMaxH;
    const portrait = window.innerWidth <= WORLD_VIEW.portraitMaxW && window.innerWidth < window.innerHeight;
    const device = A.display[compact || portrait ? 'compact' : root.parentElement.dataset.size] ?? A.display.desktop;
    root.dataset.compact = String(compact);
    root.dataset.portrait = String(portrait);
    for (const [name, value] of Object.entries(device)) root.style.setProperty(`--atlas-${name}`, `${value}px`);
    const specialSpace = portrait ? 2 * (A.tap + device.gap) : 0;
    plane.style.setProperty('--atlas-special-space', `${specialSpace}px`);
    const heightScale = portrait ? A.viewBox[3] : A.safe[1];
    const scale = Math.min(map.clientWidth / A.safe[0], Math.max(0, map.clientHeight - specialSpace) / heightScale);
    plane.style.setProperty('--atlas-scale', scale);
    plane.style.width = `${A.viewBox[2] * scale}px`;
    plane.style.height = `${A.viewBox[3] * scale}px`;
  };
  if (typeof ResizeObserver === 'function') new ResizeObserver(fit).observe(map);
  else window.addEventListener('resize', fit); // ältere Browser ohne ResizeObserver

  async function render(view) {
    root.dataset.night = String(view.night);
    root.dataset.discovered = String(view.discovered);
    controls.replaceChildren();
    // jede besuchbare Insel ist als Ganzes anklickbar, nicht nur ihr Siegel
    for (const seal of view.seals) {
      const hit = seal.hit ?? A.linden.hit;
      if (seal.visitable) islandHit(onWorld, seal, hit, controls);
    }
    for (const seal of view.seals) {
      const title = element('span', 'atlas-label', seal.fog ? seal.unknown : seal.name);
      controls.append(position(title, seal.titleAt), sealNode(seal, onWorld));
    }
    for (const [kind, [name, x, y]] of Object.entries(A.labels)) {
      controls.append(position(element('span', `atlas-label atlas-landmark atlas-${kind}`, name), [x, y]));
    }
    specials.replaceChildren(...view.specials.map((place) => specialNode(place, onSite)));
    if (view.marker) {
      const { x, y, scale } = A.linden;
      const marker = figure('marker-ziel');
      marker.classList.add('atlas-target');
      controls.append(position(marker, [x + scale * view.marker.at[0], y + scale * view.marker.at[1]]));
    }

    const key = [view.discovered, view.night, ...view.oldWorld.open, ...view.places.map(({ status }) => status)].join('/');
    if (sceneKey === key) return;
    sceneKey = key;
    const id = ++renderId;
    loading.hidden = false;
    loading.textContent = 'Karte wird geladen …';
    try {
      const scene = await sceneFor(view);
      if (id !== renderId) return;
      art.replaceChildren(scene);
      loading.hidden = true;
    } catch {
      if (id !== renderId) return;
      sceneKey = '';
      loading.textContent = 'Die Karte konnte nicht geladen werden.';
    }
  }

  return {
    render,
    show(on) {
      if (on === !root.hidden) return;
      root.hidden = !on;
      root.inert = !on;
      if (on) fit();
    },
  };
}
