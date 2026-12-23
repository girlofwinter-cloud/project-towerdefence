import { ENEMY_BOOK, ENEMY_TYPES, enemyCatalog } from './config.js';
import { enemyFigure } from './figures.js';
import { drawEnemyIcon } from './render-enemies.js';
import { ENEMY_TEXTS, ENEMY_BOOK_WEAKNESSES, ENEMY_BOOK_TIPS } from './texts.js';

const pageSize = ENEMY_BOOK.columns * ENEMY_BOOK.rows;

export function enemyBookPages(encountered, types = ENEMY_TYPES) {
  const pages = [];
  for (const [type, { name }] of Object.entries(types)) {
    const entry = encountered.includes(type) ? {
      type,
      name,
      weakness: ENEMY_BOOK_WEAKNESSES[type] ?? 'Noch nicht verzeichnet',
      tip: ENEMY_BOOK_TIPS[type] ?? ENEMY_TEXTS[type] ?? 'Beobachtet, welche Türme ihn treffen. Baut diese an einer Biegung aus.',
    } : { type };
    if (!pages.length || pages.at(-1).length === pageSize) pages.push([]);
    pages.at(-1).push(entry);
  }
  return pages;
}

function portrait(entry) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const hasPortrait = Boolean(enemyFigure(entry.type, false));
  canvas.classList.toggle('unknown', !entry.name || !hasPortrait);
  canvas.width = canvas.height = ENEMY_BOOK.portraitSize;
  const context = canvas.getContext('2d');
  const size = canvas.width * ENEMY_BOOK.portraitFill;
  const margin = (canvas.width - size) / 2;
  context.translate(margin, margin);
  drawEnemyIcon(context, hasPortrait ? entry.type : 'grunt', size);
  return canvas;
}

export function mountEnemyBook(dialog, trigger, getEncountered, onOpen) {
  const find = (selector) => dialog.querySelector(selector);
  const grid = find('.eb-tiles');
  const previous = find('.eb-prev');
  const next = find('.eb-next');
  const title = find('.eb-entry h3');
  const weakness = find('.eb-weak');
  const advice = find('.eb-advice span');
  const tip = find('.eb-advice p');
  const largePortrait = find('.eb-portrait');
  let pages;
  let page = 0;
  let slot = 0;

  function select(index, focus) {
    slot = index;
    const entry = pages[page][slot];
    title.textContent = entry.name ?? 'Unbekannt';
    weakness.textContent = entry.name ? `Schwäche · ${entry.weakness}` : 'Noch nicht begegnet';
    advice.textContent = entry.name ? 'Alvas Rat' : 'Alvas Feldnotiz';
    tip.textContent = entry.tip ?? 'Sobald Ihr diesem Gegner im Kampf begegnet, trage ich ihn hier ein.';
    largePortrait.replaceChildren(portrait(entry));
    for (const [i, button] of Array.from(grid.children).entries()) button.setAttribute('aria-pressed', i === slot);
    if (focus) grid.children[slot].focus();
  }

  function showPage(index, selected = 0) {
    if (!pages[index]) return;
    page = index;
    grid.replaceChildren(...pages[page].map((entry, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.classList.toggle('unknown', !entry.name);
      button.setAttribute('aria-label', entry.name ?? 'Unbekannter Gegner');
      button.append(portrait(entry));
      button.addEventListener('click', () => select(i, true));
      return button;
    }));
    find('.eb-counter').textContent = `Seite ${page + 1} von ${pages.length}`;
    previous.disabled = page === 0;
    next.disabled = page === pages.length - 1;
    select(selected, dialog.open);
  }

  previous.addEventListener('click', () => showPage(page - 1));
  next.addEventListener('click', () => showPage(page + 1));
  trigger.addEventListener('click', () => {
    const encountered = getEncountered();
    pages = enemyBookPages(encountered, enemyCatalog());
    find('.eb-discovered').textContent = `${encountered.length} von ${Object.keys(enemyCatalog()).length} entdeckt`;
    showPage(page, slot);
    dialog.showModal();
    grid.children[slot].focus();
    onOpen();
  });
  find('.eb-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => trigger.focus());
  dialog.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const relative = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: ENEMY_BOOK.columns, ArrowUp: -ENEMY_BOOK.columns }[event.key];
    if (Number.isInteger(relative)) {
      event.preventDefault();
      const index = slot + relative;
      if (pages[page][index]) select(index, true);
    } else if (event.key === 'PageDown' || event.key === 'PageUp') {
      event.preventDefault();
      showPage(page + (event.key === 'PageDown' ? 1 : -1));
    }
  });
}
