// Erklärkarte der Sonderregeln (map-guide.js): öffnet vor Welle 1, der Knopf zeigt sie jederzeit wieder. Nur DOM.
import { speakerView } from './story-talk.js';
import { GUIDE_SPEAKER } from './map-guide.js';

export function mountGuide(root, { onOpen, onClose }) {
  const button = Object.assign(document.createElement('button'), { type: 'button', className: 'guide-btn wbtn', hidden: true });
  const dialog = Object.assign(document.createElement('dialog'), { className: 'guide plq' });
  dialog.setAttribute('aria-labelledby', 'guide-title');
  root.append(button, dialog);
  let guide = null;
  const el = (tag, text, className) => Object.assign(document.createElement(tag), { textContent: text, className: className ?? '' });
  function open() {
    if (!guide || dialog.open) return;
    const ok = el('button', 'Verstanden', 'wbtn wbtn-gold');
    ok.type = 'button';
    ok.autofocus = true;
    ok.addEventListener('click', () => dialog.close());
    const who = speakerView(GUIDE_SPEAKER, 'froh');
    const face = Object.assign(el('img', '', 'guide-face'), { src: who.src, alt: '' });
    const title = el('h2', guide.name);
    title.id = 'guide-title';
    const say = el('div', '', 'guide-say');
    say.append(el('p', who.name, 'guide-who'), title, ...guide.lines.map((line) => el('p', line)), ok);
    dialog.replaceChildren(face, say);
    onOpen();
    dialog.showModal();
  }
  button.addEventListener('click', open);
  dialog.addEventListener('close', onClose);
  return {
    open,
    isOpen: () => dialog.open,
    set(next) {
      if (next === guide) return;
      guide = next;
      if (!next && dialog.open) dialog.close();
      button.hidden = !next;
      button.textContent = next ? `ⓘ ${next.name}` : '';
    },
  };
}
