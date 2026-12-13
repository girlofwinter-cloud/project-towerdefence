// B-329a: DOM des Einstiegs (Alvas Sprachbox, Zielring, Zeigepfeil). Lage und Maße: style.css (aus einstieg.css).
// Keine Spiel-Logik (die liegt in tutorial.js); main.js liefert Zeile und Zielrechtecke.
import { TUTORIAL } from './config.js';
import { TUTORIAL_TEXTS } from './texts.js';
import { SPEAKERS } from './world-story.js';
import { speakerView } from './story-talk.js';

// Zeigepfeil: docs/design/export/einstieg/zeigepfeil.svg
const ARROW_SVG = '<svg viewBox="0 0 52 62" aria-hidden="true">'
  + '<path d="M17 5 Q26 2 35 5 Q37 18 35 29 Q42 28 48 31 Q39 46 28 58 Q26 60 24 58 Q13 46 4 31 Q10 28 17 29 Q15 17 17 5 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"/>'
  + '<path d="M22 9 Q21 20 22 30 Q22 33 19 34 L13 34" fill="none" stroke="#ffe27a" stroke-width="4" stroke-linecap="round"/>'
  + '<path d="M31 10 Q32 22 31 33 L40 34 Q33 44 27 51" fill="none" stroke="#b9851d" stroke-width="3" stroke-linecap="round"/></svg>';

let preloaded = null;
export function preloadFigures() {
  preloaded ??= Object.values(SPEAKERS).flatMap((s) => Object.values(s.figures ?? {})).map((src) => Object.assign(new Image(), { src }));
}

const el = (tag, className, text = '') => Object.assign(document.createElement(tag), { className, textContent: text });
const px = (v) => `${Math.round(v * 10) / 10}px`;

function figure({ name, src }) {
  const img = el('img', 'alva-fig');
  img.alt = name;
  img.src = src;
  return img;
}
function nameTag(name = TUTORIAL_TEXTS.name) { return el('span', 'alva-name', name); }
function textLine(text = '') {
  const p = el('p', 'alva-text', text);
  p.setAttribute('aria-live', 'polite');
  return p;
}
// B-329: Alva am Spielende (ohne data-mode und Knöpfe), line = { mood, text }
export function endAlva(line) {
  const box = el('div', 'alva alva-end');
  const panel = el('div', 'alva-box');
  panel.append(nameTag(), textLine(line.text));
  box.append(figure(speakerView('alva', line.mood)), panel);
  return box;
}

export function mountTutorialView(root, { onSkip, onNext, reducedMotion }) {
  let box = null, ring = null, arrow = null, shown = '';

  function build() {
    box = el('div', 'alva');
    const panel = el('div', 'alva-box');
    const skip = el('button', 'alva-skip', TUTORIAL_TEXTS.skip);
    const next = el('button', 'wbtn wbtn-gold alva-next', TUTORIAL_TEXTS.next);
    skip.type = next.type = 'button';
    skip.addEventListener('click', onSkip);
    next.addEventListener('click', onNext);
    const actions = el('div', 'alva-actions');
    actions.append(next);
    panel.append(nameTag(), skip, textLine(), actions);
    box.append(panel);
    root.append(box);
    shown = '';
  }
  // Ausdruck- oder Sprecherwechsel: neues Bild deckungsgleich darüber einblenden, danach das alte entfernen
  function setSpeaker(view) {
    const tag = box.querySelector('.alva-name');
    tag.textContent = view.name;
    tag.hidden = !view.name;
    box.classList.toggle('no-fig', !view.src);
    if (!view.src) {
      for (const node of box.querySelectorAll('.alva-fig')) node.remove();
      shown = '';
      return;
    }
    if (view.src === shown) return;
    const old = box.querySelector('.alva-fig');
    const img = figure(view);
    if (old) {
      img.style.animation = `alva-fade ${TUTORIAL.swapMs}ms linear both`;
      setTimeout(() => old.remove(), TUTORIAL.swapMs);
    }
    box.prepend(img);
    shown = view.src;
  }
  // line: { mode, speaker? (Standard Alva), mood, text, next?, away? (ohne Figur und Namen) } oder null; instant: ohne Ausblenden entfernen
  function showLine(line, instant = false) {
    if (!line) {
      if (!box) return;
      const gone = box;
      box = null;
      if (instant) { gone.remove(); return; }
      gone.classList.add('is-leaving');
      setTimeout(() => gone.remove(), TUTORIAL.leaveMs);
      return;
    }
    if (!box) build();
    if (box.dataset.mode !== line.mode) box.dataset.mode = line.mode;
    setSpeaker(line.away ? { name: '', src: null } : speakerView(line.speaker, line.mood));
    const text = box.querySelector('.alva-text');
    if (text.textContent !== line.text) text.textContent = line.text;
    box.querySelector('.alva-next').textContent = line.next ?? TUTORIAL_TEXTS.next;
  }
  // ringBox: { left, top, width, height, kind: 'tile' | 'round' }; point: { x, y, fromLeft } (Pfeilanker); null = weg
  function showMarks(ringBox, point) {
    if (!ringBox) { ring?.remove(); ring = null; }
    else {
      if (!ring) { ring = el('div', 'tut-ring'); root.append(ring); }
      ring.classList.toggle('tile', ringBox.kind === 'tile');
      ring.classList.toggle('round', ringBox.kind === 'round');
      for (const k of ['left', 'top', 'width', 'height']) ring.style[k] = px(ringBox[k]);
    }
    if (!point) { arrow?.remove(); arrow = null; }
    else {
      if (!arrow) { arrow = el('div', 'tut-arrow'); arrow.innerHTML = ARROW_SVG; root.append(arrow); }
      arrow.classList.toggle('from-left', !!point.fromLeft);
      arrow.style.left = px(point.x);
      arrow.style.top = px(point.y);
    }
  }
  // Tipp auf Gesperrtes: das Ziel stupst einmal (bei reduzierter Bewegung nichts). scale stört keine transform-Lage.
  function nudge(target) {
    if (reducedMotion()) return;
    for (const node of [target, ring, arrow]) node?.animate?.([{ scale: 1 }, { scale: TUTORIAL.nudgeScale }, { scale: 1 }], { duration: TUTORIAL.nudgeMs, easing: 'ease-out' });
  }
  return {
    showLine,
    showMarks,
    nudge,
    hide() { showLine(null, true); showMarks(null, null); },
    nextButton: () => box?.querySelector('.alva-next'),
  };
}
