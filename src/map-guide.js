// Erklärungen der Sonderregeln (Akt III): Karte vor Welle 1 und kurze Schilder im Feld. Reine Daten und Lesen des
// Spielstands, kein DOM. Zahlen kommen aus den Kartenmodulen, damit Text und Regel nicht auseinanderlaufen.
import { DRAFT_MAPS, TILE, TOWER_TYPES, KNOCK } from './config.js';
import { ECHO, echoOf } from './maps/echo.js';
import { SIEGEL, GATE as TORE } from './maps/drei-tore.js';
import { GATE as RUNE } from './maps/runentore.js';
import { MIRROR } from './maps/mondspiegel.js';
import { singers, stoneCenter, SONG } from './maps/singende-steine.js';
import { GODS, TRIAL_WAVES, godState, helpReady } from './maps/pruefung-der-fuenf.js';
import { SEATS, SEAT_BONUS } from './maps/sechster-stuhl.js';

const pct = (f) => Math.round(f * 100);

// Je Karte: name = Name der Besonderheit, idea = ein Satz, rows = [Überschrift, Text] in der Reihenfolge des Spielens
export const GUIDES = {
  echo: {
    name: 'Das Echo',
    idea: 'Jeder Turm wirkt doppelt: Er erscheint als blasser Geisterturm auf der gegenüberliegenden Seite.',
    rows: [
      ['So geht es', 'Baut Ihr links, schießt rechts an derselben Stelle ein Echo mit. Und umgekehrt.'],
      ['Stärke', `Das Echo schießt kurz danach und macht ${pct(ECHO.damage)} % vom Schaden.`],
      ['Achtung', 'Baut Ihr selbst auf die Stelle des Echos, ersetzt Euer Turm das Echo.'],
      ['Tipp', 'Beide Wege bringen verschiedene Gegner. Sucht Plätze, die auf beiden Seiten nützen.'],
    ],
  },
  'drei-tore': {
    name: 'Die Prophezeiung',
    idea: 'Die Gegner kommen aus drei Toren, und Ihr seht vorher, wer woher kommt.',
    rows: [
      ['Vor der Welle', 'Das Rauchbild zeigt die Gegner je Tor. Die Quelle unten antippen zeigt es erneut.'],
      ['Ein Tor schließen', 'Tippt das Siegel an einem Tor an. Seine Gegner gehen auf die beiden anderen Wege.'],
      ['Grenze', 'Je Welle nur ein Tor. Nach der Welle öffnet es sich wieder.'],
      ['Tipp', 'Schließt das Tor, gegen dessen Gegner Ihr am schlechtesten gerüstet seid.'],
    ],
  },
  runentore: {
    name: 'Die Runentore',
    idea: 'Die Gegner springen durch Tore von Terrasse zu Terrasse. Eines davon könnt Ihr umlenken.',
    rows: [
      ['Aufladen', `Das Tor unten in der Mitte lädt während der Wellen ${RUNE.recharge} Sekunden.`],
      ['Antippen', 'Ist es geladen, tippt es an. Die nächste Gruppe läuft die mittlere Terrasse noch einmal.'],
      ['Grenze', 'Bosse sind zu groß, und niemand läuft die Runde zweimal.'],
      ['Tipp', 'Baut die stärksten Türme auf der mittleren Terrasse.'],
    ],
  },
  mondspiegel: {
    name: 'Das Mondlicht',
    idea: 'Die Gegner sind verschleiert. Voll treffen Eure Türme sie nur im Mondstrahl.',
    rows: [
      ['Ohne Licht', `Verschleierte Gegner nehmen nur ${pct(MIRROR.veil)} % Schaden.`],
      ['Im Strahl', 'Voller Schaden, und die Gegner laufen etwas langsamer.'],
      ['Antippen', `Tippt eine Steinfigur an, dann schwenkt der Strahl dorthin. Danach lädt der Spiegel ${MIRROR.charge} Sekunden.`],
      ['Tipp', 'Baut dort, wo der Strahl den Weg lange trifft, und lenkt ihn auf die Horde.'],
    ],
  },
  'singende-steine': {
    name: 'Das Lied der Steine',
    idea: 'Drei Steine singen. Türme in ihrem Klangkreis sind stärker.',
    rows: [
      ['Wirkung', `${pct(SONG.damage - 1)} % mehr Schaden und schnellere Schüsse.`],
      ['Wandern', 'Nach jeder Welle zieht das Lied einen Stein weiter.'],
      ['Festhalten', 'Tippt einen singenden Stein an, dann bleibt das Lied dort. Nochmal antippen löst es.'],
      ['Tipp', 'Haltet den Stein fest, bei dem Eure meisten Türme stehen.'],
    ],
  },
  'pruefung-der-fuenf': {
    name: 'Fünf Prüfungen',
    idea: 'Ein Gott nach dem anderen stört Eure Türme. Hat er Euch geprüft, hilft er Euch.',
    rows: [
      ['Prüfung', `Je ${TRIAL_WAVES} Wellen: Türme im Kreis des Gottes werden geschwächt. Sein Schild sagt, womit.`],
      ['Freund', 'Danach könnt Ihr ihn während einer Welle um Hilfe bitten: Gott antippen.'],
      ['Grenze', 'Je Welle nur eine Hilfe.'],
      ['Tipp', 'Baut die ersten Türme außerhalb des Kreises, der gerade prüft.'],
    ],
  },
  'sechster-stuhl': {
    name: 'Die Stühle der Götter',
    idea: 'An der Tafel stehen sechs Stühle. Sie sind besondere Bauplätze.',
    rows: [
      ['Passender Turm', 'Das Schild am Stuhl nennt den Turm, den sein Gott mag.'],
      ['Belohnung', `Er reicht ${pct(SEAT_BONUS.range - 1)} % weiter und trifft ${pct(SEAT_BONUS.damage - 1)} % härter.`],
      ['Sechster Stuhl', 'Dort wirkt der Vorteil mit jedem Turm.'],
      ['Tipp', 'Besetzt die Stühle früh, die viel Weg erreichen.'],
    ],
  },
  orogas: {
    name: 'Orogas klopft',
    idea: 'Hinter dem Lichttor steht Orogas. Klopft er, geraten die Gegner ins Stolpern.',
    rows: [
      ['Antippen', `Tippt das Tor an. Die Gegner nahe am Tor bleiben kurz stehen. Danach holt Orogas ${KNOCK.recharge} Sekunden aus.`],
      ['Stärker werden', `Alle ${KNOCK.riegelEvery} Wellen fällt ein Riegel: Das Klopfen reicht weiter und wirkt länger.`],
      ['Grenze', 'Flieger spüren nichts, Bosse kaum. Die Gegner sind hier außerdem schneller.'],
      ['Tipp', 'Klopft, wenn viele Gegner bei Euren stärksten Türmen sind.'],
    ],
  },
};
// Hermion erklärt zuerst, was auf der Karte zu tun ist. Zahlen bleiben an die Regeln gebunden.
const HERMION = {
  echo: `Wenn du einen Turm baust, erscheint auf der anderen Seite ein Echo. Es schießt mit und macht ${pct(ECHO.damage)} Prozent Schaden. Baust du auf seinen Platz, verschwindet es.`,
  'drei-tore': 'Die Horde kommt aus drei Toren. Vor jeder Welle zeigt dir der Rauch, wer wo herauskommt. Tippe auf ein Siegel, um ein Tor für diese Welle zu schließen. Seine Gegner nehmen dann die anderen Wege.',
  runentore: `Die Horde springt durch Runentore. Das untere Tor lädt ${RUNE.recharge} Sekunden. Tippe es dann an: Die nächste Gruppe läuft die mittlere Terrasse noch einmal. Bosse und Gegner, die schon umgeleitet wurden, bleiben auf ihrem Weg.`,
  mondspiegel: `Im Dunkeln sind die Gegner verhüllt und bekommen nur ${pct(MIRROR.veil)} Prozent Schaden. Im Mondstrahl treffen deine Türme sie voll und sie laufen langsamer. Tippe eine Steinfigur an, um das Licht zu ihr zu lenken. Danach lädt der Spiegel ${MIRROR.charge} Sekunden.`,
  'singende-steine': `Singende Steine stärken Türme in ihrem Kreis: Sie schießen schneller und machen ${pct(SONG.damage - 1)} Prozent mehr Schaden. Nach jeder Welle wandert das Lied weiter. Tippe einen singenden Stein an, um es festzuhalten; tippe noch einmal, um es zu lösen.`,
  'pruefung-der-fuenf': `Ein Gott nach dem anderen prüft dich. Je ${TRIAL_WAVES} Wellen schwächt er Türme in seinem Kreis. Danach kannst du ihn während einer Welle antippen und um Hilfe bitten. Pro Welle geht das einmal.`,
  'sechster-stuhl': `Die sechs Stühle sind Bauplätze. Das Schild sagt dir, welchen Turm der jeweilige Gott mag. Der passende Turm schießt ${pct(SEAT_BONUS.range - 1)} Prozent weiter und trifft ${pct(SEAT_BONUS.damage - 1)} Prozent stärker. Auf dem sechsten Stuhl bekommt jeder Turm den Vorteil.`,
  orogas: `Tippe während einer Welle auf das Tor: Orogas klopft und hält Gegner in der Nähe kurz auf. Danach braucht er ${KNOCK.recharge} Sekunden Pause. Alle ${KNOCK.riegelEvery} Wellen wird sein Klopfen stärker. Flieger spüren es nicht, Bosse nur wenig.`,
};
for (const [id, speech] of Object.entries(HERMION)) GUIDES[id].speech = speech;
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
