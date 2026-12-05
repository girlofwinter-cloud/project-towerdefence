// Gemeinsamer Helfer der Browser-Tests (kein Test): Bildschirmpunkt der Mitte einer Feldkachel.
// Stil 1: Der Canvas zeigt Feld + Rand (FRAME_MARGIN), angezeigt ggf. skaliert.
import { TILE, FRAME_MARGIN, VIEW_WIDTH, MAP_BOOKS } from '../../src/config.js';

export function tileCenter(box, col, row) {
  const s = box.width / VIEW_WIDTH;
  return [box.x + (FRAME_MARGIN + (col + 0.5) * TILE) * s, box.y + (FRAME_MARGIN + (row + 0.5) * TILE) * s];
}

// C5: Startbildschirm erscheint bei jedem Laden (außer ?test). Startet die Karte mapId (ohne: die vorgewählte)
// und wartet, bis das Spiel sichtbar ist. B-253: Reiter wählt die Karte, der Goldknopf im Buch startet.
// B-284: vorher steht das Regal; das Lesezeichen der Karte öffnet das Kartenblatt.
export async function enterGame(page, mapId) {
  await openSheet(page, mapId);
  if (mapId) await selectMap(page, mapId);
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
}

// B-284: Startbild offen abwarten; steht das Regal, das Buch von mapId (ohne: der vorgewählten Karte) aufschlagen und
// die Karte per Reiter wählen. Über das Buch statt das Lesezeichen, weil das Buch immer oben liegt (auch in schmalen Fenstern).
export async function openSheet(page, mapId) {
  await page.waitForSelector('#start-screen:not([hidden]) :is(.shelf-view:not([hidden]) .shelf-book, .map-tab.current)');
  if (await page.isVisible('.shelf-view')) {
    const id = mapId ?? await page.locator('.shelf-view').getAttribute('data-map');
    await page.click(`.shelf-book[data-book="${MAP_BOOKS.find((b) => b.maps.includes(id)).id}"]`);
    await page.waitForSelector('#start-screen:not([hidden]) .map-tab.current');
    if (await page.locator('.map-tab.current').getAttribute('data-map') !== id) await page.click(`.map-tab[data-map="${id}"]`);
  }
  await page.waitForSelector('#start-screen:not([hidden]) .map-tab.current');
  // Aufschlag-Animation (.book-enter) abwarten, damit Maße des Buchs nicht mitten im Einblenden gemessen werden
  await page.waitForFunction(() => !document.querySelector('.map-book-wrap.book-enter'));
}

// B-253: Karte per Reiter wählen (startet nicht) und warten, bis das Buch sie zeigt.
// B-284: Reiter nur für Karten des aufgeschlagenen Buchs; sonst über das Regal (Zurück, Buch, Reiter)
export async function selectMap(page, mapId) {
  if (!(await page.isVisible(`.map-tab[data-map="${mapId}"]`))) {
    if (!(await page.isVisible('.shelf-view'))) await page.click('#book-back');
    await openSheet(page, mapId);
  } else await page.click(`.map-tab[data-map="${mapId}"]`);
  await page.waitForSelector(`.map-tab.current[data-map="${mapId}"]`);
}

// C4 Ringmenü: Klick bzw. Tipp auf die Kachel (Mitte jedes Mal neu gemessen), touch = Tipp statt Mausklick.
export async function clickTile(page, col, row, { touch = false } = {}) {
  const box = await page.locator('#game').boundingBox();
  const at = tileCenter(box, col, row);
  if (touch) await page.touchscreen.tap(...at);
  else await page.mouse.click(...at);
}

// Bau-Ring auf der freien Kachel öffnen und warten, bis er sichtbar ist.
export async function openRing(page, col, row, opts) {
  await clickTile(page, col, row, opts);
  await page.waitForSelector('#shop:not([hidden]) .tower-btn');
  await ringSettled(page);
}

// Einblend-Animation der Ringknöpfe (0,14 s) abwarten, damit Maße und Klickziele stimmen
export async function ringSettled(page) {
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running' || !a.effect?.target?.closest?.('.ring')));
}

// Turm über den Bau-Ring bauen: Kachel anklicken, dann den Turmknopf im Ring (ersetzt Turmleiste + Klick aufs Feld).
export async function build(page, type, col, row, opts = {}) {
  await openRing(page, col, row, opts);
  const btn = page.locator(`#shop .tower-btn[data-type="${type}"]`);
  if (opts.touch) await btn.tap();
  else await btn.click();
}

// Turm-Ring eines Turms öffnen (Klick auf seine Kachel).
export async function openTower(page, col, row, opts) {
  await clickTile(page, col, row, opts);
  await page.waitForSelector('#tower-info:not([hidden])');
  await ringSettled(page);
}
