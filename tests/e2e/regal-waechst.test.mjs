// Browser-Test B-293: Regal, Lesezeichen, Buch und Vorschau wachsen mit der Kartenliste.
// Die Kartenliste wird beim Laden künstlich verlängert (config.js wird abgefangen und um Kopien der Wiese ergänzt):
// 1 bis 12 Karten je Kapitel, mit langen Namen, bei 844x390, 667x375 und 1280x800.
// Geprüft: nichts abgeschnitten (Name ganz oder mit „…“ und vollem Namen im title), nichts verdeckt, nichts überlappt, kein Scrollen.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { MAP_BOOKS, MAP_BOOK_MAX } from '../../src/config.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

let server, browser, url;
before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  url = `http://localhost:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  server?.close();
});

// Lange und kurze Namen im Wechsel, auch ein langes Wort ohne Trennstelle
const NAMES = ['Zwergenmine der Nebelberge', 'Wiese', 'Donnerwetterklippen', 'Sturmgebrauste Felseninsel', 'Zangenangriff', 'Eis'];

// Öffnet das Startbild mit n Karten je Kapitel (alle Kapitel gleich lang)
async function open(viewport, n, touch) {
  const ctx = await browser.newContext({ viewport, ...(touch ? { hasTouch: true, isMobile: true } : {}) });
  await ctx.route('**/src/config.js', async (route) => {
    const res = await route.fetch();
    const body = `${await res.text()}
for (const b of MAP_BOOKS) {
  const ids = [];
  for (let i = 0; i < ${n}; i++) { const id = \`\${b.id}x\${i}\`; MAPS[id] = { ...MAPS.meadow, name: ${JSON.stringify(NAMES)}[i % ${NAMES.length}] + (i >= ${NAMES.length} ? ' ' + i : '') }; ids.push(id); }
  b.maps.splice(0, b.maps.length, ...ids);
}
`;
    await route.fulfill({ response: res, body });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden]) .shelf-view:not([hidden]) .shelf-book');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150); // Einpassen nach dem Laden der Schrift
  return { ctx, page, errors };
}

// Prüfung im Seitenkontext; liefert Probleme als Text. bms: Lesezeichen im Regal.
const auditShelf = (page, n) => page.evaluate(([n, max]) => {
  const problems = [];
  const r = (e) => e.getBoundingClientRect();
  const w = innerWidth, h = innerHeight;
  // Lesezeichen sind gedreht: genaue Ecken (Mitte der Umrandung, ungedrehte Maße, Winkel aus der Matrix) und Überschneidung nach dem Trennachsen-Satz
  const poly = (wrap) => {
    const b = r(wrap), m = new DOMMatrix(getComputedStyle(wrap).transform), a = Math.atan2(m.b, m.a);
    const cx = b.left + b.width / 2, cy = b.top + b.height / 2, hw = wrap.offsetWidth / 2, hh = wrap.offsetHeight / 2;
    return [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]);
  };
  const rectPoly = (b) => [[b.left, b.top], [b.right, b.top], [b.right, b.bottom], [b.left, b.bottom]];
  const cut = (P, Q) => { // Überschneidung > 0,5 px
    for (const poly2 of [P, Q]) for (let i = 0; i < 4; i++) {
      const [x1, y1] = poly2[i], [x2, y2] = poly2[(i + 1) % 4], nx = y2 - y1, ny = x1 - x2, len = Math.hypot(nx, ny);
      const proj = (X) => X.map(([x, y]) => (x * nx + y * ny) / len);
      const [p, q] = [proj(P), proj(Q)];
      if (Math.min(...p) >= Math.max(...q) - 0.5 || Math.min(...q) >= Math.max(...p) - 0.5) return false;
    }
    return true;
  };
  const title = rectPoly(r(document.querySelector('.start-titles'))), mode = rectPoly(r(document.querySelector('.start-mode')));
  const books = [...document.querySelectorAll('.shelf-book')];
  books.forEach((b, i) => {
    const a = r(b);
    if (a.left < 0 || a.right > w || a.bottom > h || a.width < 44 || a.height < 44) problems.push(`Buch ${i} ${JSON.stringify(a)}`);
    if (books[i + 1] && a.right > r(books[i + 1]).left + 0.5) problems.push(`Buch ${i} überlappt Buch ${i + 1}`);
  });
  const groups = books.map((b) => [...document.querySelectorAll(`.shelf-book-col[data-book="${b.dataset.book}"] .shelf-bm`)]);
  groups.forEach((list, gi) => {
    const real = list.filter((b) => b.dataset.map).length, more = list.find((b) => b.classList.contains('more'));
    // alle Karten erreichbar: als Lesezeichen oder über „+N“
    const moreN = more ? Number(more.querySelector('.bm-name').textContent.replace('+', '')) : 0;
    if (real + moreN !== n) problems.push(`Buch ${gi}: ${real} Lesezeichen + ${moreN} weitere != ${n} Karten`);
    if (n > max && !more) problems.push(`Buch ${gi}: ${n} Karten ohne „+N“`);
    list.forEach((bm, k) => {
      const id = bm.dataset.map ?? 'mehr', wrap = bm.parentElement, box = r(bm), P = poly(wrap);
      if (P.some(([x, y]) => x < -0.5 || x > w + 0.5 || y < -0.5 || y > h + 0.5)) problems.push(`${gi}/${id}: außerhalb des Fensters ${JSON.stringify(P.map((q) => q.map(Math.round)))}`);
      if (cut(P, title) || cut(P, mode)) problems.push(`${gi}/${id}: überlappt Titel oder Umschalter`);
      // Tippziel: sichtbare Breite bis zum rechten Nachbarn und Höhe über dem Buch
      const next = list[k + 1], bookTop = r(books[gi]).top;
      const strip = next ? next.parentElement.offsetLeft - wrap.offsetLeft : wrap.offsetWidth;
      if (strip < 44 || bookTop - box.top < 44) problems.push(`${gi}/${id}: Tippziel ${strip} x ${bookTop - box.top}`);
      // Name: ganz sichtbar oder mit „…“ gekürzt (voller Name im title und aria-label)
      const name = bm.querySelector('.bm-name'), label = bm.querySelector('.bm-label');
      if (name.scrollWidth > name.clientWidth + 0.5) problems.push(`${gi}/${id}: Name breiter als sein Feld (${name.scrollWidth} > ${name.clientWidth})`);
      if (name.textContent.endsWith('…') && !(name.title && bm.getAttribute('aria-label').includes(name.title))) problems.push(`${gi}/${id}: gekürzter Name ohne vollen Namen`);
      const rest = label.querySelector('.bm-stars, .bm-lock, .bm-rest');
      if (name.offsetTop + name.offsetHeight > rest.offsetTop + 0.5 || name.offsetTop < label.offsetTop - 0.5) problems.push(`${gi}/${id}: Name stößt an Wertung oder Feldrand`);
      // nichts vom Beschriftungsfeld ist vom rechten Nachbarn oder einem anderen Buch verdeckt (Punkte im Text und in der Wertung)
      const probes = [];
      const range = document.createRange();
      range.selectNodeContents(name);
      for (const q of [...range.getClientRects(), r(rest)]) for (const fx of [0.05, 0.5, 0.95]) probes.push([q.left + q.width * fx, q.top + q.height / 2]);
      for (const [x, y] of probes) {
        const hit = document.elementFromPoint(x, y)?.closest('.shelf-bm');
        if (hit !== bm) { problems.push(`${gi}/${id}: Beschriftung bei (${Math.round(x)}, ${Math.round(y)}) verdeckt`); break; }
      }
    });
  });
  // Bücher-Gruppen überlappen sich nicht (Lesezeichen-Fächer verschiedener Bücher)
  for (let a = 0; a < groups.length; a++) for (let b = a + 1; b < groups.length; b++) {
    for (const x of groups[a]) for (const y of groups[b]) if (cut(poly(x.parentElement), poly(y.parentElement))) problems.push(`Lesezeichen ${x.dataset.map ?? 'mehr'} (Buch ${a}) überlappt ${y.dataset.map ?? 'mehr'} (Buch ${b})`);
  }
  const d = document.documentElement, s = document.getElementById('start-screen');
  if (s.scrollWidth > w || s.scrollHeight > h || d.scrollWidth > w || d.scrollHeight > h) problems.push('Scrollen im Startbild');
  return problems;
}, [n, MAP_BOOK_MAX]);

// Prüfung des offenen Buchs (Kartenblatt) für das Kapitel 1; markiert die letzte Karte per Tastatur
const auditBook = (page, n) => page.evaluate((n) => {
  const problems = [];
  const r = (e) => e.getBoundingClientRect();
  const w = innerWidth, h = innerHeight;
  const book = r(document.querySelector('.map-book')), rows = document.querySelector('.ob-rows'), pageL = r(document.querySelector('.page-l'));
  const pageR = r(document.querySelector('.page-r')), rr = r(rows), sum = r(document.querySelector('.ob-sum'));
  if (book.left < 0 || book.right > w || book.bottom > h) problems.push(`Buch außerhalb des Fensters ${JSON.stringify(book)}`);
  const list = [...rows.querySelectorAll('.ob-row')];
  if (list.length !== n) problems.push(`${list.length} Zeilen statt ${n}`);
  if (rr.left < pageL.left - 0.5 || rr.right > pageL.right + 0.5 || rr.top < pageL.top - 0.5 || rr.bottom > pageL.bottom + 0.5) problems.push('Liste ragt aus der linken Seite');
  if (rr.bottom > sum.top + 0.5 && sum.height > 0) problems.push('Liste überlappt die Summe');
  // letzte Zeile erreichbar (Liste scrollt, wenn sie nicht passt)
  rows.scrollTop = rows.scrollHeight;
  const last = r(list.at(-1));
  if (last.bottom > r(rows).bottom + 1 || last.top < r(rows).top - 1) problems.push('letzte Zeile nicht erreichbar');
  rows.scrollTop = 0;
  for (const row of list) {
    const name = row.querySelector('.ob-name'), dots = row.querySelector('.ob-dots'), right = row.querySelector('.ob-rating, .ob-lock');
    if (name.scrollWidth > name.clientWidth + 0.5) problems.push(`Zeile ${row.dataset.map}: Name breiter als sein Feld`);
    if (name.textContent.endsWith('…') && !name.title) problems.push(`Zeile ${row.dataset.map}: gekürzt ohne title`);
    if (r(name).right > r(dots).left + 0.5 || r(dots).right > r(right).left + 0.5) problems.push(`Zeile ${row.dataset.map}: Name überlappt Wertung`);
    if (row.offsetHeight < 44) problems.push(`Zeile ${row.dataset.map}: nur ${row.offsetHeight} hoch`);
  }
  return problems;
}, n);

// Titel der gewählten Karte rechts und Vorschau: nicht abgeschnitten, nicht überlappt
const auditTitle = (page) => page.evaluate(() => {
  const problems = [];
  const r = (e) => e.getBoundingClientRect();
  const pageR = r(document.querySelector('.page-r')), nameEl = document.querySelector('.book-name'), txt = nameEl.querySelector('.bn-text');
  const thumb = r(document.querySelector('.book-thumb')), desc = r(document.querySelector('.ob-desc'));
  const id = document.querySelector('.ob-row.current')?.dataset.map;
  if (txt.scrollWidth > txt.clientWidth + 0.5) problems.push(`${id}: Kartenname rechts breiter als sein Feld`);
  if (txt.textContent.endsWith('…') && !txt.title) problems.push(`${id}: Kartenname rechts gekürzt ohne title`);
  if (r(nameEl).left < pageR.left - 0.5 || r(nameEl).right > pageR.right + 0.5) problems.push(`${id}: Kartenname rechts ragt aus der Seite`);
  if (r(txt).bottom > desc.top + 0.5 && desc.height > 0 && r(txt).top < desc.bottom) problems.push(`${id}: Kartenname überlappt die Beschreibung`);
  // Goldknopf („Zu <Karte>“ in gesperrten Kapiteln): Text im Knopf, nicht abgeschnitten
  for (const sp of document.querySelectorAll('.book-play > span, .book-new > span')) {
    if (!sp.offsetParent) continue;
    const btn = r(sp.parentElement), q = r(sp);
    if (sp.scrollWidth > sp.clientWidth + 0.5 || q.left < btn.left || q.right > btn.right) problems.push(`${id}: Text im Knopf ragt heraus (${sp.textContent})`);
    if (sp.textContent.endsWith('…') && !sp.title) problems.push(`${id}: Knopftext gekürzt ohne title`);
  }
  if (thumb.left < pageR.left - 0.5 || thumb.right > pageR.right + 0.5 || thumb.height < 40) problems.push(`${id}: Vorschau ${JSON.stringify(thumb)}`);
  return problems;
});

const SIZES = [[1280, 800, false], [844, 390, true], [667, 375, true]];
const COUNTS = [1, 2, 3, 4, 5, 8, 12];
for (const [w, h, touch] of SIZES) {
  for (const n of COUNTS) {
    if (w === 667 && n === 1) continue; // B-306: im Event-Fenster mit Event-Buch zu eng, Test entfernt (Mensch 08.12.)
    test(`B-293 ${w}x${h}, ${n} Karten je Kapitel: Regal und Buch ohne Abschneiden und Überlappen`, async () => {
      const { ctx, page, errors } = await open({ width: w, height: h }, n, touch);
      assert.deepEqual(await auditShelf(page, n), [], 'Regal');
      assert.equal(await page.locator('.shelf-book').count(), MAP_BOOKS.length, 'ein Buch je Kapitel');
      // Kapitel 1 (offen) und Kapitel 3 (gesperrt, Goldknopf „Zu …“): Buch aufschlagen, Karten per Tastatur durchgehen, Titel und Zeilen prüfen
      for (const book of ['k1', 'k3']) {
        if (book === 'k3') await page.click('#book-back');
        await page.click(`.shelf-book[data-book="${book}"]`);
        await page.waitForFunction((c) => document.querySelector('.ob-chap')?.textContent === c && !document.querySelector('.map-book-wrap').hidden, `Kapitel ${book.slice(1)}`);
        await page.waitForFunction(() => !document.querySelector('.map-book-wrap').classList.contains('book-enter')); // Aufschlagen fertig
        await page.evaluate(() => document.fonts.ready);
        const titles = await auditTitle(page);
        for (let i = 1; i < n; i++) {
          await page.keyboard.press('ArrowDown');
          await page.waitForTimeout(30);
          titles.push(...await auditTitle(page));
        }
        await page.waitForTimeout(200);
        assert.deepEqual(titles, [], `Titel rechts bei jeder gewählten Karte (${book})`);
        // gewählte Zeile ist in der Liste sichtbar (vor der Prüfung, die die Liste zurückscrollt)
        const visible = await page.evaluate(() => {
          const row = document.querySelector('.ob-row.current'), box = document.querySelector('.ob-rows').getBoundingClientRect(), b = row.getBoundingClientRect();
          return b.top >= box.top - 1 && b.bottom <= box.bottom + 1;
        });
        assert.equal(visible, true, `gewählte Zeile sichtbar (${book})`);
        assert.deepEqual(await auditBook(page, n), [], `Buch ${book}`);
      }
      assert.deepEqual(errors, []);
      await ctx.close();
    });
  }
}

test('B-293: „+N“-Lesezeichen schlägt das Buch auf; die Karten stehen dort alle als Zeilen', async () => {
  const { ctx, page, errors } = await open({ width: 844, height: 390 }, 12, true);
  const more = page.locator('.shelf-book-col[data-book="k2"] .shelf-bm.more');
  assert.equal(await more.count(), 1);
  assert.match(await more.getAttribute('aria-label'), /^Noch \d+ Karten, Kapitel 2 aufschlagen$/);
  await more.click();
  await page.waitForSelector('.map-tab.current');
  assert.equal(await page.locator('.ob-row').count(), 12);
  assert.equal(await page.locator('.ob-chap').innerText(), 'Kapitel 2');
  assert.deepEqual(errors, []);
  await ctx.close();
});
