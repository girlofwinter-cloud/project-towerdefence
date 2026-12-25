// Erklärkarte der Sonderregeln (map-guide.js): öffnet vor Welle 1, der Knopf zeigt sie jederzeit wieder. Nur DOM.
export function mountGuide(root, { onOpen, onClose }) {
  const button = Object.assign(document.createElement('button'), { type: 'button', className: 'guide-btn wbtn', hidden: true });
  const dialog = Object.assign(document.createElement('dialog'), { className: 'guide plq' });
  dialog.setAttribute('aria-labelledby', 'guide-title');
  root.append(button, dialog);
  let guide = null;
  const el = (tag, text, className) => Object.assign(document.createElement(tag), { textContent: text, className: className ?? '' });
  function open() {
    if (!guide || dialog.open) return;
    const explanation = document.createElement('div');
    explanation.className = 'guide-explanation';
    explanation.append(el('p', guide.speech));
    const portrait = Object.assign(document.createElement('img'), { src: 'assets/sprecher/hermion-froh.webp', alt: '', className: 'guide-portrait' });
    const ok = el('button', 'Verstanden', 'wbtn wbtn-gold');
    ok.type = 'button';
    ok.autofocus = true;
    ok.addEventListener('click', () => dialog.close());
    const title = el('h2', guide.name);
    title.id = 'guide-title';
    dialog.replaceChildren(portrait, el('p', 'Hermion erklärt', 'guide-kicker'), title, explanation, ok);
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
