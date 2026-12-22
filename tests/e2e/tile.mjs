// Gemeinsamer Helfer der Browser-Tests (kein Test): Bildschirmpunkt der Mitte einer Feldkachel.
// Stil 1: Der Canvas zeigt Feld + Rand (FRAME_MARGIN), angezeigt ggf. skaliert.
import { TILE, FRAME_MARGIN, VIEW_WIDTH } from '../../src/config.js';

export function tileCenter(box, col, row) {
  const s = box.width / VIEW_WIDTH;
  return [box.x + (FRAME_MARGIN + (col + 0.5) * TILE) * s, box.y + (FRAME_MARGIN + (row + 0.5) * TILE) * s];
}

// C5: Startbildschirm erscheint bei jedem Laden (außer ?test). Startet die Karte mapId (ohne: die vorgewählte)
// und wartet, bis das Spiel sichtbar ist. B-311c: Ort auf der Weltkarte antippen, „Spielen“ in der Ort-Tafel.
export async function enterGame(page, mapId) {
  await openSheet(page, mapId);
  await page.click('#world-card .book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
}

// Aus der Karte der Welten in die Inselansicht wechseln.
export async function openIsland(page) {
  await page.waitForSelector('#start-screen:not([hidden])');
  if (await page.locator('#start-screen.on-atlas').count()) {
    await page.getByRole('button', { name: 'Zur Insel', exact: true }).click();
  }
  await page.waitForSelector('#start-screen:not([hidden]) .world-place.current');
}

// Weltkarte abwarten und die Ort-Tafel von mapId (ohne: des vorgewählten Orts) öffnen.
export async function openSheet(page, mapId) {
  await openIsland(page);
  await selectMap(page, mapId ?? await page.locator('.world-place.current').getAttribute('data-map'));
}

// Ort antippen (startet nicht) und warten, bis die Tafel ihn zeigt.
export async function selectMap(page, mapId) {
  if (['xmas', 'race', 'manta'].includes(mapId)) return selectSpecial(page, mapId);
  await openIsland(page);
  const open = await page.isVisible('#world-card');
  if (!open || await page.locator('.world-place.current').getAttribute('data-map') !== mapId) {
    if (open) await page.click('#world-card .wc-close'); // die Tafel kann den Ort verdecken
    await page.click(`.world-place[data-map="${mapId}"]`);
  }
  await page.waitForSelector('#world-card:not([hidden]) .book-play');
}

// Bonus- und Event-Karten leben auf der Karte der Welten: Schild antippen, Tafel öffnet dort.
export async function selectSpecial(page, mapId) {
  await page.waitForSelector('#start-screen:not([hidden])');
  if (!await page.locator('#start-screen.on-atlas').count()) await page.getByRole('button', { name: 'Karte der Welten', exact: true }).click();
  if (await page.isVisible('#world-card')) await page.click('#world-card .wc-close');
  await page.locator(`.atlas-special[data-map="${mapId}"]`).click({ position: { x: 45, y: 22 } });
  await page.waitForSelector('#world-card:not([hidden]) .book-play');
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

// B-394: Gold-Bedingung, Medaille und Albtraum-Spielende ruhen, bis der Albtraum als Herausforderung kommt.
// Der Schalter aus config.js weckt sie, damit die Tests sie weiter prüfen (vor dem Spielstart aufrufen).
export const wakeAlbtraum = (page) => page.evaluate(async () => { (await import('/src/config.js')).NIGHTMARE.active = true; });
