// Erklärungen der Sonderregeln (Akt III): Karte vor Welle 1 und kurze Schilder im Feld. Reine Daten und Lesen des
// Spielstands, kein DOM. Zahlen kommen aus den Kartenmodulen, damit Text und Regel nicht auseinanderlaufen.
import { DRAFT_MAPS, TILE, TOWER_TYPES } from './config.js';
import { ECHO, echoOf } from './maps/echo.js';
import { SIEGEL, GATE as TORE } from './maps/drei-tore.js';
import { GATE as RUNE } from './maps/runentore.js';
import { singers, stoneCenter } from './maps/singende-steine.js';
import { GODS, godState, helpReady } from './maps/pruefung-der-fuenf.js';
import { SEATS } from './maps/sechster-stuhl.js';

const pct = (f) => Math.round(f * 100);

// Je Karte: name = Name der Besonderheit, lines = zwei kurze Sätze, die Hermion spricht (Mensch 25.12.: weniger Text)
export const GUIDE_SPEAKER = 'hermion';
export const GUIDES = {
  echo: { name: 'Das Echo', lines: [
    'Jeder Turm bekommt gegenüber ein Echo, das mitschießt.',
    `Es macht aber nur ${pct(ECHO.damage)} % Schaden.`] },
  'drei-tore': { name: 'Die Prophezeiung', lines: [
    'Die Quelle zeigt dir, wer aus welchem Tor kommt.',
    'Tippe ein Siegel an, um je Welle ein Tor zu schließen.'] },
  runentore: { name: 'Die Runentore', lines: [
    'Ist das untere Tor geladen, tippe es an.',
    'Dann läuft die nächste Gruppe noch eine Ehrenrunde.'] },
  mondspiegel: { name: 'Das Mondlicht', lines: [
    'Im schwarzen Nebel treffen deine Türme schwach.',
    'Tippe eine Steinfigur an, dann wandert das Mondlicht dorthin.'] },
  'singende-steine': { name: 'Das Lied der Steine', lines: [
    'Türme nahe den singenden Steinen sind stärker.',
    'Das Lied wandert. Tippe einen Stein an, um es festzuhalten.'] },
  'pruefung-der-fuenf': { name: 'Fünf Prüfungen', lines: [
    'Die Götter stören deine Türme, einer nach dem anderen.',
    'Danach helfen sie dir: Tippe in einer Welle einen an.'] },
  'sechster-stuhl': { name: 'Die Stühle der Götter', lines: [
    'Setz den Turm, der am Stuhl steht, genau darauf.',
    'Dann trifft er weiter und härter.'] },
  orogas: { name: 'Orogas klopft', lines: [
    'Tippe das Tor an, dann klopft Orogas.',
    'Die Gegner in der Nähe stolpern kurz.'] },
};
export const guideFor = (mapId) => (Object.hasOwn(GUIDES, mapId) ? GUIDES[mapId] : null);

const tag = (x, y, text, tap = false) => ({ x, y, text, tap });
const atTile = (col, row, text, tap) => tag((col + 0.5) * TILE, (row + 0.5) * TILE, text, tap);

// Schilder im Feld: { x, y (Spiel-px), text, tap = hier antippen }
const TAGS = {
  echo: (s, ui) => {
    const out = s.towers.map((t) => echoOf(s, t)).filter(Boolean).map((e) => tag(e.x, e.y + TILE * 0.55, 'Echo'));
    const h = ui?.hover;
    const ghost = ui?.buildType && h?.ok && echoOf(s, { col: h.col, row: h.row, y: (h.row + 0.5) * TILE });
    if (ghost) out.push(tag(ghost.x, ghost.y + TILE * 0.55, `Echo ${pct(ECHO.damage)} %`));
    return out;
  },
  'drei-tore': (s) => SIEGEL.flatMap(([x, y], g) => {
    const below = y + 34;
    if (s.ext.closed === g) return [tag(x, below, 'Zu')];
    return s.ext.closed === null && s.time >= s.ext.readyAt ? [tag(x, below, 'Schließen', true)] : [];
  }),
  runentore: (s) => {
    const [x0, y0, x1] = RUNE.area, x = (x0 + x1) / 2;
    if (s.ext.turned) return [tag(x, y0, 'Umgelenkt')];
    if (s.ext.charge >= 1) return [tag(x, y0, 'Umlenken', true)];
    return [tag(x, y0, `Lädt ${pct(s.ext.charge)} %`)];
  },
  'singende-steine': (s) => singers(s.ext).map((i) => {
    const c = stoneCenter(i);
    return s.ext.hold === i ? tag(c.x, c.y + 6, 'Gehalten') : tag(c.x, c.y + 6, 'Singt', s.ext.hold === null);
  }),
  'pruefung-der-fuenf': (s) => GODS.flatMap((god, i) => {
    const [c0, , c1, r1] = god.tiles, x = ((c0 + c1 + 1) / 2) * TILE, y = (r1 + 1) * TILE - 8;
    const mood = godState(s, i);
    if (mood === 'prueft') return [tag(x, y, `${god.trial}: ${god.effect}`)];
    return mood !== 'stein' && helpReady(s) ? [tag(x, y, god.help.name, true)] : [];
  }),
  'sechster-stuhl': (s) => SEATS.flatMap((seat) => {
    const tower = s.towers.find((t) => t.col === seat.col && t.row === seat.row);
    const want = seat.type ? TOWER_TYPES[seat.type].name : 'Jeder Turm';
    if (!tower) return [atTile(seat.col, seat.row, want)];
    return seat.type && tower.type !== seat.type ? [atTile(seat.col, seat.row, `Lieber ${want}`)] : [];
  }),
  orogas: (s) => {
    if (!s.knock || !s.waveActive || s.knock.charge < 1) return [];
    const [x0, , , y1] = DRAFT_MAPS.orogas.knock.area;
    return [tag((x0 + 1.5) * TILE, y1 * TILE, 'Klopfen', true)];
  },
};
export function guideTags(state, ui) {
  if (state.status !== 'playing' || !Object.hasOwn(TAGS, state.mapId)) return [];
  if (state.mapId !== 'orogas' && !state.ext) return [];
  return TAGS[state.mapId](state, ui);
}
