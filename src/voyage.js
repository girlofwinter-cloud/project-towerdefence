// B-395: Aufbruch in die Alte Welt (Übergang Akt II zu Akt III): gemalte Bilder mit Alvas Sprachbox und die Schiffsfahrt auf
// der Karte der Welten. Nur Anzeige; wann er läuft, entscheidet progress.js (voyageDue). Maße: VOYAGE in config.js, Texte: world-story.js.
import { VOYAGE, WORLDS_ATLAS } from './config.js';
import { VOYAGE_STORY, VOYAGE_TEXTS, NO_FIGURE } from './world-story.js';
import { mountTutorialView } from './tutorial-view.js';

const picture = (name) => `assets/aufbruch/${name}.webp`;
const WORLD_ART = 'assets/welten/weltebenen/';
const MAP_LAYERS = { open: 'welt2-entdeckt.svg', closed: 'welt2-nebel.svg', fog: 'welt2-nebelrand.svg' };

// Fahrt weich anfahren und anlegen (0 bis 1)
export const sailProgress = (t) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

const dots = (d) => `<path class="vy-dots vy-edge" d="${d}"/><path class="vy-dots" d="${d}"/>`;

export function voyageMapHtml() {
  const [x, y, width, height] = WORLDS_ATLAS.viewBox;
  const { route, ship, target } = VOYAGE;
  const layer = (file, cls = '') => `<image class="${cls}" href="${WORLD_ART}${file}" x="${x}" y="${y}" width="${width}" height="${height}"/>`;
  return `<svg class="vy-map" viewBox="${VOYAGE.view.join(' ')}" role="img" aria-label="${VOYAGE_TEXTS.map}">`
    + layer(MAP_LAYERS.open)
    + `<g class="vy-fog">${layer(MAP_LAYERS.closed)}${layer(MAP_LAYERS.fog)}</g>`
    + `<defs><mask id="vy-trail" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${width}" height="${height}">`
    + `<path class="vy-sea" d="${route.sea}" fill="none" stroke="#fff" stroke-width="24"/></mask></defs>`
    + dots(route.start) + dots(route.sea)
    + `<g mask="url(#vy-trail)"><path class="vy-dots vy-gold" d="${route.sea}"/></g>`
    + `<g class="vy-target">${dots(route.land)}<circle cx="${target.at[0]}" cy="${target.at[1]}" r="${target.radius}"/>`
    + `<text x="${target.at[0]}" y="${target.at[1] + target.labelY}">${VOYAGE_TEXTS.target}</text></g>`
    + `<image class="vy-ship" href="${picture('schiff')}" width="${ship.size}" height="${ship.size}"/></svg>`;
}

// root: Startbildschirm; onChange: Hintergrund sperren oder freigeben; reducedMotion: Fahrt springt ans Ziel
export function mountVoyage(root, { onChange, reducedMotion }) {
  const el = root.appendChild(Object.assign(document.createElement('div'), { id: 'voyage', hidden: true }));
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.tabIndex = -1;
  el.style.setProperty('--vy-fade', `${VOYAGE.fadeMs}ms`);
  el.style.setProperty('--vy-fog', `${VOYAGE.fogMs}ms`);
  el.setAttribute('aria-label', VOYAGE_TEXTS.title);
  const stage = el.appendChild(Object.assign(document.createElement('div'), { className: 'vy-stage' }));
  let step = -1;
  let done = null;
  let raf = 0;
  let timer = 0;
  let preloaded = null;
  const active = () => step >= 0;
  const talk = mountTutorialView(el, { onSkip: () => finish(), onNext: () => next(), reducedMotion });

  // neue Szene über die alte blenden, danach die alte entfernen
  function setScene(node) {
    const old = [...stage.children];
    stage.append(node);
    setTimeout(() => { for (const n of old) n.remove(); }, VOYAGE.fadeMs);
  }
  function next() {
    step += 1;
    const page = VOYAGE_STORY[step];
    if (!page) { finish(); return; }
    if (page.map) { showMap(); return; }
    const img = Object.assign(document.createElement('img'), { className: 'vy-picture', src: picture(page.picture), alt: page.alt });
    setScene(img);
    talk.showLine({ mode: 'gespraech', speaker: 'alva', mood: NO_FIGURE, text: page.text, next: page.next });
    talk.nextButton().focus({ preventScroll: true });
  }
  function showMap() {
    talk.hide();
    const scene = Object.assign(document.createElement('div'), { className: 'vy-scene', innerHTML: voyageMapHtml()
      + `<button type="button" class="wbtn vy-skip">${VOYAGE_TEXTS.skip}</button>`
      + `<button type="button" class="wbtn wbtn-gold vy-go">${VOYAGE_TEXTS.sail}</button>` });
    setScene(scene);
    const go = scene.querySelector('.vy-go');
    const sea = scene.querySelector('.vy-sea');
    const ship = scene.querySelector('.vy-ship');
    const length = sea.getTotalLength();
    const { size, keel, bob, bobTurns } = VOYAGE.ship;
    sea.style.strokeDasharray = length;
    const place = (t) => {
      const p = sea.getPointAtLength(length * t);
      const wave = t > 0 && t < 1 ? Math.sin(t * bobTurns * 2 * Math.PI) * bob : 0;
      ship.setAttribute('x', p.x - size / 2);
      ship.setAttribute('y', p.y - size * keel + wave);
      sea.style.strokeDashoffset = length * (1 - t);
    };
    const arrive = () => {
      place(1);
      scene.classList.add('arrived');
      timer = setTimeout(() => {
        go.textContent = VOYAGE_TEXTS.land;
        go.hidden = false;
        go.onclick = next;
        go.focus({ preventScroll: true });
      }, reducedMotion() ? 0 : VOYAGE.fogMs);
    };
    const sail = () => {
      go.hidden = true;
      el.focus({ preventScroll: true }); // nicht auf "Überspringen": ein zweites Enter soll nichts auslösen
      if (reducedMotion()) { arrive(); return; }
      const begin = performance.now();
      const frame = (now) => {
        const t = (now - begin) / VOYAGE.sailMs;
        place(sailProgress(t));
        if (t < 1) raf = requestAnimationFrame(frame);
        else arrive();
      };
      raf = requestAnimationFrame(frame);
    };
    place(0);
    go.onclick = sail;
    scene.querySelector('.vy-skip').onclick = () => finish();
    go.focus({ preventScroll: true });
  }
  function stop() {
    if (!active()) return;
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    step = -1;
    done = null;
    talk.hide();
    stage.replaceChildren();
    el.hidden = true;
    onChange(false);
  }
  // letztes Bild, "Überspringen" oder Esc: weiter zur Alten Welt
  function finish() {
    const after = done;
    stop();
    after?.();
  }
  return {
    active,
    stop,
    el,
    start(after) {
      if (active()) return;
      preloaded ??= [...VOYAGE_STORY.filter((p) => p.picture).map((p) => picture(p.picture)), picture('schiff'),
        ...Object.values(MAP_LAYERS).map((f) => WORLD_ART + f)].map((src) => Object.assign(new Image(), { src }));
      done = after;
      el.hidden = false;
      onChange(true);
      next();
    },
    // Esc überspringt; Enter und Leertaste lösen den Hauptknopf aus, auch wenn der Fokus woanders liegt
    key(ev) {
      if (ev.repeat) ev.preventDefault(); // gehaltene Taste blättert nicht durch
      else if (ev.key === 'Escape') finish();
      else if ((ev.key === 'Enter' || ev.key === ' ') && !(ev.target instanceof Element && ev.target.closest('#voyage button'))) {
        ev.preventDefault();
        (talk.nextButton() ?? el.querySelector('.vy-go:not([hidden])'))?.click();
      }
    },
  };
}
