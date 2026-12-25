// Sonderregeln (map-guide.js): Hermion erklärt sie in der normalen Sprechbox, vor Welle 1 und jederzeit über den Knopf. Nur DOM.
import { mountTutorialView } from './tutorial-view.js';
import { GUIDE_SPEAKER } from './map-guide.js';

export function mountGuide(root, { onOpen, onClose, reducedMotion }) {
  const button = Object.assign(document.createElement('button'), { type: 'button', className: 'guide-btn wbtn', hidden: true });
  const layer = Object.assign(document.createElement('div'), { id: 'guide-talk', hidden: true }); // fängt Klicks ab
  root.append(button, layer);
  let guide = null;
  const view = mountTutorialView(layer, { onSkip: () => close(), onNext: () => close(), reducedMotion });
  function open() {
    if (!guide || !layer.hidden) return;
    onOpen();
    layer.hidden = false;
    view.showLine({ mode: 'gespraech', speaker: GUIDE_SPEAKER, mood: 'froh', text: guide.lines.join(' '), next: 'Verstanden' });
    view.nextButton()?.focus({ preventScroll: true });
  }
  function close() {
    if (layer.hidden) return;
    view.hide();
    layer.hidden = true;
    onClose();
  }
  button.addEventListener('click', open);
  layer.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') close(); });
  return {
    open,
    close,
    isOpen: () => !layer.hidden,
    set(next) {
      if (next === guide) return;
      guide = next;
      if (!next) close();
      button.hidden = !next;
      button.textContent = next ? `ⓘ ${next.name}` : '';
    },
  };
}
