// Zentrale Spiel-Konfiguration: alle Zahlen zum Balancing stehen hier.
import { pathTiles } from './path.js';

export const TILE = 40;
export const COLS = 20;
export const ROWS = 14;
export const WIDTH = COLS * TILE;
export const HEIGHT = ROWS * TILE;
// Stil 1: Rand um das Spielfeld (Wald, Burg, Fahne, Klippen). Nur Optik: Spiel-Logik rechnet weiter im Feld (WIDTH x HEIGHT).
export const FRAME_MARGIN = 50; // px bei 1x je Seite (1,25 Kacheln)
export const VIEW_WIDTH = WIDTH + 2 * FRAME_MARGIN;   // Canvas = Feld + 2 * Rand
export const VIEW_HEIGHT = HEIGHT + 2 * FRAME_MARGIN;
// HiDPI (nur Optik): Backing-Store des Canvas = Anzeigegröße (style.css, Vollbild) x Pixeldichte, diese höchstens maxDpr
export const VIEW_FIT = { maxDpr: 2, maxSide: 4096 }; // maxSide: Obergrenze des Backing-Store je Seite in Geräte-px (Handy-Nahansicht)

export const START_GOLD = 150;
export const START_LIVES = 10;

// B-394: Albtraum als freiwillige Kür je Karte mit Fluch (Schalter createGame({ curse: true }), unabhängig vom Modus
// 'nightmare' = Akt II). Welche Karte welchen Fluch hat, steht in MAPS[id].curse. Startwerte ungemessen.
// Wenige Flüche, die sich über die Karten wiederholen (Mensch 22.12.). Jeder verlangt eine andere Strategie.
export const CURSES = {
  fog: { name: 'Nebel', line: 'Weniger Reichweite, zähere Gegner, nur 10 Leben.', towerRange: 0.8, enemyHp: 1.2, lives: 10 },
  // Jeder Gegner außer Bossen steht delay Sekunden nach dem Tod einmal mit hpShare seines Lebens wieder auf (Gold erst dann endgültig)
  revive: { name: 'Wiedergänger', line: 'Gegner stehen einmal wieder auf, nur 10 Leben.', enemyHp: 1, lives: 10, hpShare: 0.25, delay: 1.2 },
  // Während der Welle friert alle interval Sekunden der nächste Turm (Baureihenfolge) duration Sekunden ein
  frost: { name: 'Frost', line: 'Türme frieren reihum ein, zähere Gegner, nur 10 Leben.', enemyHp: 1.2, lives: 10, interval: 8, duration: 4 },
  // Türme mit einem Nachbarturm (8 Felder ringsum) überhitzen: Feuerintervall mal overheat
  heat: { name: 'Gluthitze', line: 'Nachbartürme überhitzen, zähere Gegner, nur 10 Leben.', enemyHp: 1.2, lives: 10, overheat: 1.5 },
  // Höchstens maxTowers Türme gleichzeitig
  limit: { name: 'Wenige Hände', line: 'Höchstens 14 Türme, zähere Gegner, nur 10 Leben.', enemyHp: 1.1, lives: 10, maxTowers: 14 },
};
// Sichtbarer Nebel (Nebelbänder der Albtraum-Wiese, painted-meadow.js drawCurseFog), auch im Tag-Look. Ihre Grundfarbe ist
// sehr zart, darum wird jedes Band layers-mal übereinander gemalt. bands: [Figur, x, y (Rahmen-px), Klasse, Phase s, Maßstab]
export const CURSE_FOG = {
  layers: 5,
  compactEvery: 2, // Handy: nur jedes zweite Band
  bands: [
    ['nebel-band', 180, 110, 'drift', -1, 1.3], ['nebel-band', 640, 190, 'drift2', -4, 1.5],
    ['nebel-band', 1000, 300, 'drift', -7, 1.2], ['nebel-band', 330, 340, 'drift2', -10, 1.6],
    ['nebel-band', 760, 440, 'drift', -13, 1.4], ['nebel-band', 140, 540, 'drift2', -16, 1.3],
    ['nebel-band', 540, 610, 'drift', -19, 1.5], ['nebel-band', 980, 570, 'drift2', -22, 1.2],
    ['nebel-band-duenn', -90, 320, 'drift', -3, 1.4], ['nebel-band-duenn', 1180, 160, 'drift2', -8, 1.3],
  ],
};
// Aussehen der übrigen Flüche (render-curse.js): air = Schwebeteilchen (rise px/s, negativ = fällt)
export const CURSE_FX = {
  air: {
    revive: { color: '#9dff9a', count: 36, size: 2.6, rise: 14, sway: 10, alpha: 0.75 },
    frost: { color: '#7fc8ff', count: 70, size: 2.2, rise: -26, sway: 14, alpha: 0.85 },
    heat: { color: '#ffb04a', count: 44, size: 2.2, rise: 30, sway: 8, alpha: 0.8 },
    limit: { color: '#c9a8ff', count: 26, size: 2.8, rise: 8, sway: 18, alpha: 0.7 },
  },
  grave: { glow: '#6fe07a', ink: '#2b1a10', bone: '#fff3d2', spark: '#d8ffd0' },
  ice: { fill: '#bfeaff', edge: '#f4fdff' },
  heat: { glow: '#ff6a1f', spark: '#ffd23a' },
};
// Medaillen je Karte (progress.cursed): 1 Bronze, 2 Silber, 3 Gold; goal = Text der Anzeige und der Ort-Tafel
export const CURSE_MEDALS = [
  { name: 'Bronze', goal: 'gewinnen' },
  { name: 'Silber', goal: 'alle Leben behalten' },
  { name: 'Gold', goal: 'alle Leben, keine Fähigkeit' },
];
// Ab dieser Lebensanzahl (oder weniger) warnt das HUD in Rot.
export const LOW_LIVES = 3;
export const MAX_WAVES = 20;
// HP-Zuwachs je Welle: früh (bis 5), Mitte (6-10), spät (ab 11)
export const HP_GROWTH = { early: 1.15, mid: 1.26, late: 1.14 }; // late 1.11 -> 1.14 (27.11., Maßstab Spiel mit Aufrüsten; mit teurer Endstufe)
export const SELL_RATIO = 0.7;
export const MAX_LEVEL = 3;
// Aufrüstkosten: Anteil der Baukosten je aktueller Stufe (Stufe 1→2, 2→3), mal Stufe
export const UPGRADE_COST_FACTOR = { 1: 0.75, 2: 1.5 }; // 2 -> 3: dreifacher Baupreis (27.11., Wunsch des Menschen: Max muss teuer sein)
// Schadensfaktor je Stufe (Index = Stufe); Stufe 3 bewusst unter 1,5^2, weil sie zusätzlich eine Fähigkeit hat
export const LEVEL_DAMAGE = [1, 1, 1.5, 2.02];
// Zielregeln der Türme (Reihenfolge = Umschalt-Reihenfolge) mit deutschen Anzeigenamen
export const TARGET_MODES = ['first', 'last', 'strong', 'close'];
export const TARGET_MODE_NAMES = { first: 'Erster', last: 'Letzter', strong: 'Stärkster', close: 'Nächster' };

// Spielgeschwindigkeiten (Taste F / Button) und maximale Teilschrittlänge der Simulation in Sekunden.
export const SPEED_STEPS = [1, 2, 3];
export const MAX_SUBSTEP = 0.05;

// Anteil Bäume bei Hindernissen (Rest sind Felsen), 0..1.
export const OBSTACLE_TREE_SHARE = 0.7;

// Stil-Parameter einer Karte (B-072): Ist theme.<key> ein Objekt, überschreibt es einzelne Werte des Basisblocks
// (z. B. Palette von Eiswelt oder Zangenangriff); bei true/fehlend gilt der Basisblock der Wiese unverändert.
export function themed(mapId, key, base) {
  const v = MAPS[mapId]?.theme?.[key];
  return v && typeof v === 'object' ? { ...base, ...v } : base;
}

// B-104: Fluss und See der Wiese (Kacheln [spalte, zeile]). Der Fluss ist eine Kette von oben (unter dem Baumrahmen)
// bis zum See, inklusive Brückenkachel; Wasser = Fluss + See ohne Brücken (Brücken liegen auf dem Weg).
// Stil 1: Kacheln folgen der gemalten Form aus dem Entwurf (MEADOW_PAINTED_WATER): Wasser, wo die Kachelmitte im gemalten
// Wasser liegt. Gleich viele Wasserkacheln wie vorher (13 ohne Brücke), also gleich viele Bauplätze.
const MEADOW_RIVER = [[1, 0], [1, 1], [1, 2], [1, 3], [0, 3], [0, 4]];
const MEADOW_LAKE = [[0, 11], [1, 11], [2, 11], [3, 11], [0, 12], [1, 12], [2, 12], [3, 12]];
// Gemalte Form (Entwurf Z.66–77) in Entwurfs-px, Feld ab (0,0), Kachel 57: Fluss als kubische Bézier-Kette
// [Start, dann je 3 Punkte; Breite PAINTED_STYLE.river], See als Ellipse des Wassers [cx, cy, rx, ry] (Sandufer im Zeichnen +22/+18 wie im Entwurf).
const MEADOW_PAINTED_WATER = {
  // Karten-Feinschliff: Fluss eng über den Flusskacheln geführt, See etwas kleiner (Bauplätze höchstens 15 % unter Wasser)
  river: [[80, -98], [82, -40], [90, 40], [86, 130], [86, 185], [72, 200], [50, 202], [30, 204], [27, 222], [27, 240], [27, 262], [-40, 265], [-81, 266]], // knickfrei: Tangenten an den Stoßstellen gleich gerichtet
  lake: [114, 688, 118, 60],
};
const MEADOW_BRIDGES = [[1, 2]];
// Kacheln einer Liste ohne die Brücken-Kacheln (Brücken liegen auf dem Weg, sind also weder Wasser noch Lava)
const withoutBridges = (list, bridges) => list.filter(([c, r]) => !bridges.some(([bc, br]) => bc === c && br === r));

// B-030: Lava des Vulkans (Kacheln [spalte, zeile]). Lavafluss als Kette von oben nach unten (1 Kachel breit, schlängelnd,
// inklusive Brückenkachel), dazu einzelne Lavatümpel neben dem Weg. Lava = Fluss + Tümpel ohne Brücken.
const VOLCANO_LAVA_RIVER = [
  [13, 0], [13, 1], [13, 2], [13, 3], [13, 4], [13, 5], [12, 5], [12, 6], [12, 7], [12, 8], [13, 8], [13, 9], [13, 10], [13, 11], [13, 12], [13, 13],
];
const VOLCANO_LAVA_POOLS = [[4, 6], [4, 7], [9, 8], [17, 7]]; // drei Tümpel: [4,6]+[4,7], [9,8], [17,7]
const VOLCANO_BRIDGES = [[13, 11]];

// B-289: Inseln der Pirateninseln (Kacheln [spalte, zeile]) als Rechtecke ohne einzelne Eckkacheln.
const tileRect = (c0, c1, r0, r1, cut = []) => {
  const out = [];
  for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (!cut.some(([a, b]) => a === c && b === r)) out.push([c, r]);
  return out;
};
const PIRATE_ISLANDS = [
  tileRect(1, 6, 1, 12, [[1, 1], [6, 1], [6, 2], [6, 11], [6, 12], [1, 12]]), // West
  tileRect(9, 12, 6, 13, [[12, 13]]),                                         // Mitte-Süd
  tileRect(14, 19, 1, 13, [[14, 1], [19, 1], [14, 11], [14, 12], [14, 13], [15, 13], [16, 13]]), // Schatzinsel (läuft rechts und unten aus dem Feld)
];
const PIRATE_BRIDGES = [[0, 3], [7, 10], [8, 10], [13, 7]];
// Wasser = jede Kachel, die weder auf einer Insel noch eine Brücke ist (Weg-Kacheln auf Inseln sind Inselkacheln)
const PIRATE_WATER = tileRect(0, COLS - 1, 0, ROWS - 1).filter(([c, r]) => !PIRATE_ISLANDS.flat().some(([a, b]) => a === c && b === r)
  && !PIRATE_BRIDGES.some(([a, b]) => a === c && b === r));

// B-298: Küstenwache: Meer = Zeilen 0-3 ganz, dazu Spalten 0-3 ab Zeile 4 (hier fahren die Boote); Wasser (nicht bebaubar,
// nie auf dem Weg) = Meer ohne die Wegkacheln der Boote
const COAST_SEA = [...tileRect(0, 15, 0, 3), ...tileRect(0, 3, 4, ROWS - 1)]; // Spalten 16 bis 19 sind die Stadt
const COAST_PATHS = [
  [[-1, 1], [12, 1], [12, 4], [12, 7], [14, 7], [14, 5], [20, 5]], // Tor 1: Zeile 5 (Stadtrand Spalte 16), der Weg läuft durch die Stadt hinaus
  [[-1, 5], [1, 5], [1, 11], [4, 11], [7, 11], [7, 9], [11, 9], [11, 12], [20, 12]], // Tor 2: Zeile 12
];
const COAST_WATER = COAST_SEA.filter(([c, r]) => !COAST_PATHS.some((w) => pathTiles(w).has(`${c},${r}`)));

// Schnee-Palette der Eiswelt (Stil 1, G9), auch vom Weihnachtsdorf genutzt
const ICE_PAINTED = {
    ground: ['#eef6fb', '#cfe1ee', '#a9c6dc'], mottle: [0.36, 0.49, 0.61], mottleOpacity: 0.75, lit: [1, 1, 1], litOpacity: 0.6,
    sun: ['#ffffff', '#e4f3ff'], grainOpacity: 0.1,
    path: ['#8fb0c8', '#2f4560', '#4f6682', '#9db3c9', '#b4c7d9'], pathDots: ['#ffffff', '#4f6682'],
    dotKind: 'crystal', dots: ['#ffffff', '#bff0ff', '#7fe0ff'], dotChance: 0.16,
    pineShare: 1, pine: ['#285f52', '#2f6f5f', '#3d8270', '#9fd0c0'], snow: '#ffffff',
    rock: ['#8aa6bd', '#c9d8e6'], cliff: ['#f6fbff', '#f2f8fc', '#a9c6dc', '#6f8ea8', '#4f6682'],
    stone: ['#eef2f6', '#c4cfd9', '#8d9cab'],
};

// Karten: Wegpunkte in Kachel-Koordinaten [spalte, zeile].
// Erster und letzter Punkt liegen außerhalb des Spielfelds (Ein-/Ausgang).
// Meldung beim Bauen auf einem Hindernis; Karten mit anderen Hindernissen setzen MAPS.<id>.obstacleReason
export const OBSTACLE_REASON = 'Hier wächst ein Baum oder liegt ein Fels';

// B-303b: große Teile des Weihnachtsdorfs, die ihre Kacheln sperren (Kacheln [Spalte, Zeile] nach der Zeichnung, aus
// weihnachtsdorf-4-verdeckt.json); der Riesenbaum steht im Bogen des oberen Wegs, das Lebkuchenhaus links davon
const XMAS_OBSTACLE_GROUPS = {
  gingerHouse: [[2, 4], [2, 5], [3, 3], [3, 4], [3, 5], [4, 3], [4, 4], [4, 5]],
  carousel: [[4, 8], [4, 9], [4, 10], [5, 8], [5, 9], [5, 10], [6, 8], [6, 9], [6, 10]],
  campfire: [[14, 7], [15, 7]],
  tree: [[9, 0], [9, 1], [9, 2], [9, 3], [10, 0], [10, 1], [10, 2], [10, 3], [8, 4], [9, 4], [10, 4], [11, 4]],
};

// Erntefest-Zangenangriff (Variante B, Mensch 11.12.): große Bauten im Feld sperren ihre Kacheln (Kacheln [Spalte, Zeile] nach der
// Zeichnung, aus zangenangriff-b-motion.json); keine liegt neben dem Weg, nur [2,8] und [11,4] berühren ihn diagonal
const FORK_OBSTACLE_GROUPS = {
  mill: [[12, 0], [13, 0], [12, 1], [13, 1]],
  barn: [[7, 0], [8, 0], [9, 0], [7, 1], [8, 1], [9, 1]],
  oaks: [[5, 0], [6, 0]],
  hayTower: [[2, 0], [3, 0]],
  house: [[16, 0], [17, 0], [18, 0]],
  sheafField: [[0, 6], [1, 6], [2, 6], [0, 7], [1, 7], [2, 7], [0, 8], [1, 8], [2, 8]],
  stage: [[11, 3], [12, 3], [13, 3], [11, 4], [12, 4], [13, 4]],
  tables: [[12, 5], [13, 5]],
  market: [[6, 7], [7, 7], [8, 7]],
  appleTree: [[1, 9]],
  pumpkinField: [[5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13]],
  farm: [[12, 10], [13, 10], [14, 10], [12, 11], [13, 11], [14, 11]],
  hayCart: [[15, 12], [16, 12]],
};

// Wiese "Aufbruch in Lindenbach" (Mensch-Freigabe der neuen Hindernisse: Brief wiese-neu): gemalte Bauten und Findling sperren 17 Kacheln
// ([Spalte, Zeile] aus wiese-v1-motion.json, Feld hindernisse); keine liegt auf Weg, Wasser oder Wellenfahne [0,3]
const MEADOW_OBSTACLE_GROUPS = {
  boulder: [[8, 1]], // Findling mit Wegweiser
  mill: [[2, 0], [3, 0], [2, 1], [3, 1]], // Lindenbach-Wassermühle
  linden: [[14, 0], [15, 0], [14, 1], [15, 1]], // Lindenmutter mit Schaukel
  beeStand: [[18, 6]],
  cherryTree: [[12, 12]],
  sheepPen: [[7, 12], [8, 12], [7, 13], [8, 13]],
  gateTower: [[19, 10]], // Lindentor Nord
  guardHouse: [[19, 12]], // Lindentor Süd
};

// Eiswelt neu "Eishafen Frostmark" (Mensch-Freigabe der neuen Hindernisse: Brief eiswelt-neu, B-309): gemalte Bauten, Fels, Wald und die Hafenbucht
// sperren 38 Kacheln ([Spalte, Zeile] aus eiswelt-motion.json, Feld hindernisse); keine liegt auf Weg oder Wellenfahne [0,10]; 197 Bauplätze
const ICE_OBSTACLE_GROUPS = {
  oldMountain: [[1, 0], [2, 0], [1, 1], [2, 1], [2, 2]], // Der Alte Berg (Gletscherzunge)
  crystalCave: [[0, 4], [1, 4], [0, 5], [1, 5]], // Kristallgrotte
  pineGrove: [[6, 3], [7, 3], [6, 4]], // Tannenhain
  fishingHut: [[11, 3], [12, 3], [11, 4], [12, 4]], // Eisfischer-Hütte "Käptns Loch"
  sealRocks: [[15, 5], [16, 5]], // Robbenfelsen
  sledStation: [[11, 9], [12, 9]], // Hundeschlitten-Station
  icebreaker: [[6, 11], [7, 11], [8, 11], [6, 12], [7, 12], [8, 12]], // Eisschiff "Frostbrecher"
  barrels: [[9, 12]], // Fasslager
  iceHarvest: [[16, 12]], // Eisernte-Stapel
  bay: [[18, 11], [19, 11], [17, 12], [18, 12], [19, 12], [17, 13], [18, 13], [19, 13]], // Hafenbucht (offenes Wasser)
  beacon: [[19, 3]], // Frostfeuer (Leuchtfeuer-Turm)
  guardHut: [[19, 5]], // Wachhütte der Frostwacht
};

// Vulkan neu "Der Drachenhort von Glutfels" (Mensch-Freigabe der neuen Hindernisse: Brief vulkan-neu, B-310): gemalte Berge, Ruinen, Fels
// und der Glutsee sperren 54 Kacheln ([Spalte, Zeile] aus vulkan-motion.json, Feld hindernisse); keine liegt auf Weg, Lava oder Wellenfahne [0,9];
// 160 Bauplätze. Der Glutsee ist nur Hindernis, keine Spiel-Lava (kein Schaden, kein Überhitzen).
const VOLCANO_OBSTACLE_GROUPS = {
  fireMountain: [[5, 0], [6, 0], [7, 0], [8, 0], [5, 1], [6, 1], [7, 1], [8, 1]], // Der Glutberg (Vulkankegel mit Krater)
  watchRuin: [[0, 2], [1, 2], [0, 3], [1, 3]], // Ruine der Aschenwacht
  dragonRibs: [[6, 4], [7, 4], [8, 4], [6, 5], [7, 5], [8, 5]], // Rippen des Urdrachen
  burntTree: [[1, 8]], // Der Alte Brandbaum
  basalt: [[14, 5], [15, 5], [14, 6], [15, 6]], // Basaltsäulen
  crystals: [[11, 9], [12, 9], [11, 10], [12, 10]], // Glutkristalle
  obsidian: [[17, 0], [18, 0], [17, 1], [18, 1]], // Obsidianspitzen mit Schlot
  hoard: [[18, 4], [19, 4], [18, 5], [19, 5]], // Der Hort (Schatzhügel)
  guardRock: [[18, 8]], // Wächterfels mit Kiste
  nest: [[0, 12], [1, 12], [0, 13], [1, 13]], // Drachennest
  forgeRuin: [[5, 12], [6, 12], [7, 12], [5, 13], [6, 13], [7, 13]], // Ruine der Aschenesse
  lakeOfEmbers: [[18, 11], [19, 11], [17, 12], [18, 12], [19, 12], [17, 13], [18, 13], [19, 13]], // Glutsee (Hindernis, keine Spiel-Lava)
};
// Albtraum "Der Drache ist erwacht": der Drache steht über [19,6..9]; Vorschlag der Bauvorlage "Drachenlager" (Hort nach unten verlängert), 156 Bauplätze
const VOLCANO_NM_OBSTACLES = [[19, 6], [19, 7], [19, 8], [19, 9]];

// Manta Bay, Boxengasse: entlang der Startgeraden, Gasse in Zeile row, Boxen darunter (beide nicht bebaubar)
const MANTA_PIT = { row: 9, from: 0, to: 5 };
// B-316: eigene Horde je Karte (MAPS.<id>.horde). from: erste Welle der Horde (davor unverändert); heavy: Typen, die als eine
// Kolonne laufen; mixed: Typen, die gleichmäßig in dieser Kolonne mitlaufen; bossGap: Sekunden zwischen Bossen einer eigenen
// Boss-Liste (Nekromantin nach Oger-König zusätzlich FINAL_NECRO_DELAY). hpBand: Gesamt-HP der Horden-Welle im Verhältnis zur
// unveränderten Welle; minGap: Mindestabstand der normalen Gegner in Sekunden.
// B-318: slots = Wellen mit Sonderwelle; je Spiel kommen verschiedene Einträge aus horde.pool (per Seed, ohne Seed die ersten in
// Reihenfolge). slotSize: Größe je Platz; atLeast eines Eintrags gilt auf seinem Stamm-Platz home und wird sonst im Verhältnis
// der Größen umgerechnet.
export const HORDE = {
  from: 6, heavy: ['tank', 'shielded'], mixed: ['healer', 'beetle'], bossGap: 3, hpBand: [0.9, 1.15], minGap: 0.25,
  slots: [7, 11, 14, 18], slotSize: [0.65, 1, 1.15, 1.45],
  warnAhead: 2, // B-317: Ankündigung ab Start der Welle so viele Wellen vor der Sonderwelle
};

// B-393: Formationen und Resistenzen (Werte ungetestet, Spieltest des Menschen). Gilt für jede Karte außer der Wiese
// (Mensch 23.12., auch für alle künftigen): horde.formation = eigene Folge aus drei Formationen, horde.traits = eigene
// Resistenzen je Gegnertyp (frostproof, blastResist); Trolle bekommen keine. ram: Schwere zuerst, Pause, schneller Rest.
// escort: eine Kolonne, Heiler und Magier in der Mitte. zebra: Gegnerarten strikt im Wechsel.
// Gilt ab Welle from auf Karten mit horde.formation. squads: gemischte Trupps (rank vorn zuerst), swarm: dichte Schübe
// je Gegnerart, rearguard: leichte Vorhut, Pause, schwere Nachhut. size = Gegner je Trupp/Schub, gap/pause in Sekunden.
export const FORMATION = {
  from: 4,
  ram: { name: 'Sturmbock', gap: 0.25, pause: 4 },
  escort: { name: 'Geleitzug', gap: 0.3, pause: 0.3 },
  zebra: { name: 'Wechselschritt', gap: 0.28, pause: 0.28 },
  heavy: ['shielded', 'tank', 'beetle'], // Spitze beim Sturmbock
  support: ['healer', 'mage'], // Mitte des Geleitzugs
  mageFront: 4, // Magier laufen nie unter den ersten so vielen Gegnern eines Trupps (Mensch 25.12.)
  squads: { name: 'Stoßtrupps', size: 9, gap: 0.3, pause: 5 },
  swarm: { name: 'Schwärme', size: 14, gap: 0.18, pause: 4 },
  rearguard: { name: 'Vorhut und Nachhut', gap: 0.35, pause: 7 },
  rank: ['shielded', 'tank', 'talos', 'beetle', 'grunt', 'skeleton', 'minotaur', 'runner', 'ember', 'bat', 'wisp', 'digger', 'wail', 'mage', 'healer'],
  light: ['grunt', 'runner', 'ember', 'bat'], // Vorhut
};

// B-317: Tipp je Sonderwelle fürs Banner (tip), sachlich nach den Turmwerten; icon = Gegner-Zeichen der Welle
const TIP = {
  shields: 'Blitz bricht Schilde, Kanonen schlagen durch.',
  shells: 'Blitz knackt die Käferschalen.',
  armor: 'Blitz bricht Schilde und Schalen.',
  trolls: 'Scharfschützen treffen Trolle härter.',
  healers: 'Giftpfeile bremsen die Heilung.',
  wisps: 'Irrlichter weichen Kanone und Frost meist aus.',
  embers: 'Glutlinge sind gegen Frost immun.',
  flyers: 'Kanone und Frost treffen keine Flieger.',
  runners: 'Frost bremst die Flitzer.',
  sprint: 'Frost bremst Flitzer, aber keine Glutlinge.',
  priests: 'Blitz löscht Magier-Schilde, Gift bremst Heilung.',
  mages: 'Blitz löscht Magier-Schilde.',
  masses: 'Flächenschaden hilft gegen die Masse.',
  coldRunners: 'Flitzer sind kältefest: Blitz und Pfeile.',
  hardMasses: 'Die Masse ist sprengfest: Pfeile und Blitz.',
  hardShields: 'Blitz bricht Schilde, dann wirken Kanonen.',
};

// B-317/B-319: Gold-Nachschub je Sonderwellen-Platz für Karten mit schwerem Schwerpunkt (ungetestet)
const HEAVY_SUPPLY = [80, 120, 150, 200];

// Eiswelt "Panzerkolonne" (Werte ungetestet, Spieltest des Menschen)
const ICE_HORDE = {
  newEnemyScale: { wisp: 0.5, wail: 0.5 }, // Panzerkäfer wieder dabei, Fledermäuse nicht mehr doppelt
  normal: {
    factors: { grunt: 0.65, runner: 0.6, shielded: 2.5, tank: 1.05 }, atLeast: { shielded: 4 },
    fill: ['shielded', 'tank'], trim: ['grunt', 'runner'],
  },
  focus: 'shielded',
  supply: HEAVY_SUPPLY, // B-317: Gold-Nachschub vor den Sonderwellen
  formation: ['squads', 'rearguard', 'swarm'], // B-393: Wechsel je Welle
  traits: { shielded: { frostproof: true, blastResist: 0.5 }, beetle: { frostproof: true } }, // B-393: blastResist = Anteil weniger Kanonenschaden; Trolle bewusst ohne (schon die stärksten)
  pool: [
    { home: 7, name: 'Schildwall', icon: 'shielded', tip: 'Blitz bricht Schilde, dann wirken Kanonen.', factors: { grunt: 0.25, runner: 0.2, bat: 0.5 }, atLeast: { shielded: 15 }, fill: ['shielded'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Käferpanzer', icon: 'beetle', tip: TIP.shells, factors: { grunt: 0.2, runner: 0.2, tank: 0.5 }, atLeast: { beetle: 22 }, fill: ['beetle'], trim: ['grunt', 'runner', 'tank'] },
    {
      home: 14, name: 'Trollmarsch', icon: 'tank', tip: TIP.trolls, factors: { grunt: 0.15, runner: 0.15, tank: 1.6, shielded: 2 },
      fill: ['tank'], trim: ['grunt', 'runner', 'bat'],
    },
    {
      home: 18, name: 'Eiserne Kolonne', icon: 'shielded', tip: TIP.armor, factors: { grunt: 0.25, runner: 0.2, tank: 0.85, shielded: 3, beetle: 2.5 },
      atLeast: { shielded: 15 }, fill: ['shielded', 'beetle'], trim: ['grunt', 'runner', 'tank'],
    },
    {
      home: 11, name: 'Schamanenzug', icon: 'healer', tip: TIP.healers, factors: { grunt: 0.15, runner: 0.15, bat: 0.5, healer: 3 },
      atLeast: { healer: 16 }, fill: ['healer', 'healer', 'tank'], trim: ['grunt', 'runner', 'tank'],
    },
    {
      home: 11, name: 'Irrlichtreigen', icon: 'wisp', tip: TIP.wisps, factors: { grunt: 0.15, runner: 0.15, bat: 0.5, mage: 2 },
      atLeast: { wisp: 22 }, fill: ['wisp'], trim: ['grunt', 'runner', 'tank'],
    },
  ],
  bosses: { 15: ['boss', 'boss'] }, // zwei Oger-Könige statt der Nekromantin
};

// Vulkan "Glutsturm" (Werte ungetestet, Spieltest des Menschen)
const VOLCANO_HORDE = {
  focus: 'ember',
  newEnemyScale: { bat: 0.9, wail: 0.5 },
  formation: ['swarm', 'squads', 'rearguard'], // B-393
  traits: { ember: { blastResist: 0.5 }, runner: { frostproof: true } },
  normal: {
    factors: { grunt: 0.65, runner: 1.25, ember: 3, tank: 0.9 }, atLeast: { ember: 5 },
    fill: ['ember', 'runner'], trim: ['grunt', 'tank'],
  },
  pool: [
    { home: 7, name: 'Glutregen', icon: 'ember', tip: TIP.embers, factors: { grunt: 0.3, runner: 0.5, tank: 0.75 }, atLeast: { ember: 14 }, fill: ['ember'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Aschenflug', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.2, ember: 0.5, runner: 1.6, bat: 4 }, atLeast: { bat: 20 }, fill: ['bat', 'runner'], trim: ['grunt'] },
    { home: 14, name: 'Lavasturm', icon: 'ember', tip: TIP.embers, factors: { grunt: 0.2, runner: 0.6, tank: 0.8, ember: 6 }, atLeast: { ember: 26 }, fill: ['ember'], trim: ['grunt', 'runner', 'tank'] },
    { home: 18, name: 'Feuerwalze', icon: 'ember', tip: TIP.embers, factors: { grunt: 0.2, runner: 0.45, tank: 0.9, ember: 9 }, atLeast: { ember: 40 }, fill: ['ember'], trim: ['grunt', 'runner', 'tank'] },
    {
      home: 11, name: 'Eilangriff', icon: 'runner', tip: 'Glutflitzer spüren keinen Frost: Blitz und Pfeile.', factors: { grunt: 0.15, tank: 0.8, ember: 0.5, runner: 1.6 },
      atLeast: { runner: 45 }, fill: ['runner', 'ember', 'tank'], trim: ['grunt', 'tank'],
    },
    {
      home: 11, name: 'Aschepriester', icon: 'mage', tip: TIP.priests, factors: { grunt: 0.15, runner: 0.3, tank: 0.8, ember: 0.5 },
      atLeast: { mage: 14, healer: 6 }, fill: ['mage', 'ember', 'tank'], trim: ['grunt', 'runner', 'tank'],
    },
  ],
  bosses: { 10: ['boss', 'necro'] }, // ein Oger-König und eine Nekromantin
};

// B-319: Horden der übrigen Karten (Werte ungetestet, Spieltest des Menschen). Die Wiese bleibt klassisch ohne Horde (Mensch 13.12.). focus: Schwerpunkt der Karte, je Karte ein anderer.
// Erntefest "Käferplage": Panzerkäfer in der schweren Kolonne unten (lanes)
const FORK_HORDE = {
  focus: 'beetle',
  normal: {
    factors: { grunt: 0.7, runner: 0.8, tank: 0.8, beetle: 2 }, atLeast: { beetle: 4 },
    fill: ['beetle', 'grunt'], trim: ['grunt', 'tank', 'runner'],
  },
  supply: HEAVY_SUPPLY, // schwerer Schwerpunkt: Nachschub wie in der Eiswelt
  pool: [
    { home: 7, name: 'Käferplage', icon: 'beetle', tip: TIP.shells, factors: { grunt: 0.3, runner: 0.4, tank: 0.5 }, atLeast: { beetle: 16 }, fill: ['beetle'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Maisdiebe', icon: 'runner', tip: TIP.coldRunners, factors: { grunt: 0.3, runner: 2, tank: 0.5 }, atLeast: { runner: 36 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 14, name: 'Scheunentrolle', icon: 'tank', tip: TIP.trolls, factors: { grunt: 0.15, runner: 0.15, tank: 1.6 }, atLeast: { tank: 11 }, fill: ['tank'], trim: ['grunt', 'runner', 'bat'] },
    { home: 18, name: 'Kartoffelkäfer', icon: 'beetle', tip: TIP.shells, factors: { grunt: 0.2, runner: 0.2, tank: 0.6, beetle: 3 }, atLeast: { beetle: 36 }, fill: ['beetle'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Strohschilde', icon: 'shielded', tip: TIP.shields, factors: { grunt: 0.25, runner: 0.25, tank: 0.6, shielded: 3 }, atLeast: { shielded: 16 }, fill: ['shielded'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Krähenschwarm', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.25, runner: 0.25, bat: 5 }, atLeast: { bat: 30 }, fill: ['bat', 'beetle'], trim: ['grunt', 'runner'] },
  ],
  formation: ['ram', 'zebra', 'swarm'],
  traits: { runner: { frostproof: true }, beetle: { blastResist: 0.5 } },
};

// Pirateninseln "Seehexen": Magier schirmen die Mannschaft ab
const PIRATE_HORDE = {
  focus: 'mage',
  normal: {
    factors: { grunt: 0.8, runner: 0.8, tank: 0.9, mage: 3 }, atLeast: { mage: 4 },
    fill: ['grunt', 'mage'], trim: ['grunt', 'tank'],
  },
  bosses: { 15: ['boss', 'necro'] }, // ein Oger-König zur Nekromantin
  pool: [
    { home: 7, name: 'Seehexen', icon: 'mage', tip: TIP.mages, factors: { grunt: 0.3, runner: 0.3, tank: 0.6 }, atLeast: { mage: 14 }, fill: ['mage', 'grunt', 'tank'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Entermannschaft', icon: 'grunt', tip: TIP.hardMasses, factors: { grunt: 1.6, runner: 0.6, tank: 0.5 }, atLeast: { grunt: 45 }, fill: ['grunt'], trim: ['runner', 'tank'] },
    { home: 14, name: 'Beutezug', icon: 'runner', tip: TIP.runners, factors: { grunt: 0.2, runner: 2.2, tank: 0.5 }, atLeast: { runner: 50 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 18, name: 'Voodoozauber', icon: 'mage', tip: TIP.priests, factors: { grunt: 0.2, runner: 0.2, tank: 0.8, mage: 4, healer: 2 }, atLeast: { mage: 18, healer: 6 }, fill: ['mage', 'healer', 'tank'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Kielholer', icon: 'tank', tip: TIP.trolls, factors: { grunt: 0.15, runner: 0.15, tank: 1.6 }, atLeast: { tank: 11 }, fill: ['tank'], trim: ['grunt', 'runner', 'bat'] },
    { home: 11, name: 'Papageienschwarm', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.25, runner: 0.25, bat: 5 }, atLeast: { bat: 30 }, fill: ['bat', 'tank'], trim: ['grunt', 'runner'] },
  ],
  formation: ['escort', 'swarm', 'rearguard'],
  traits: { mage: { frostproof: true }, grunt: { blastResist: 0.4 } },
};

// Weihnachtsdorf "Lichterzauber": Irrlichter
const XMAS_HORDE = {
  focus: 'wisp',
  normal: {
    factors: { grunt: 0.7, runner: 0.8, wisp: 3 }, atLeast: { wisp: 4 },
    fill: ['wisp', 'grunt'], trim: ['grunt', 'tank'],
  },
  pool: [
    { home: 7, name: 'Lichterzauber', icon: 'wisp', tip: TIP.wisps, factors: { grunt: 0.2, runner: 0.2, tank: 0.8 }, atLeast: { wisp: 20 }, fill: ['wisp', 'tank'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Geschenkediebe', icon: 'runner', tip: TIP.runners, factors: { grunt: 0.2, runner: 2, tank: 0.5 }, atLeast: { runner: 36 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 14, name: 'Schneetrolle', icon: 'tank', tip: TIP.trolls, factors: { grunt: 0.15, runner: 0.15, tank: 1.6 }, atLeast: { tank: 11 }, fill: ['tank'], trim: ['grunt', 'runner', 'bat'] },
    { home: 18, name: 'Sternschnuppen', icon: 'wisp', tip: TIP.wisps, factors: { grunt: 0.2, runner: 1.2, tank: 0.6, wisp: 4 }, atLeast: { wisp: 30, runner: 30 }, fill: ['wisp', 'runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 11, name: 'Lebkuchenheer', icon: 'grunt', tip: TIP.hardMasses, factors: { grunt: 1.6, runner: 0.5, tank: 0.5 }, atLeast: { grunt: 45 }, fill: ['grunt'], trim: ['runner', 'tank'] },
    { home: 11, name: 'Nussknackergarde', icon: 'shielded', tip: TIP.shields, factors: { grunt: 0.25, runner: 0.25, tank: 0.6, shielded: 3 }, atLeast: { shielded: 16 }, fill: ['shielded'], trim: ['grunt', 'runner', 'tank'] },
  ],
  formation: ['zebra', 'squads', 'swarm'],
  traits: { shielded: { frostproof: true }, grunt: { blastResist: 0.4 } },
};

// Nachtfriedhof "Untote Scharen": viele Goblins; Klagegeister und Totengräber kommen in ihrer üblichen Anzahl (applyHorde)
const GRAVEYARD_HORDE = {
  focus: 'grunt',
  normal: {
    factors: { grunt: 1.5, runner: 0.6, tank: 0.9 }, atLeast: { wisp: 3 },
    fill: ['grunt'], trim: ['runner', 'tank'],
  },
  bosses: { 10: ['boss', 'necro'] }, // ein Oger-König und eine Nekromantin
  pool: [
    { home: 7, name: 'Auferstandene', icon: 'grunt', tip: TIP.hardMasses, factors: { grunt: 2, runner: 0.2, tank: 0.5 }, atLeast: { grunt: 40 }, fill: ['grunt'], trim: ['runner', 'tank'] },
    { home: 11, name: 'Leichenzug', icon: 'healer', tip: TIP.healers, factors: { grunt: 0.2, runner: 0.2, tank: 0.7, healer: 3 }, atLeast: { healer: 16 }, fill: ['healer', 'healer', 'tank'], trim: ['grunt', 'runner', 'tank'] },
    { home: 14, name: 'Moorleichen', icon: 'tank', tip: TIP.trolls, factors: { grunt: 0.15, runner: 0.15, tank: 1.6 }, atLeast: { tank: 11 }, fill: ['tank'], trim: ['grunt', 'runner'] },
    { home: 18, name: 'Geisterstunde', icon: 'wisp', tip: TIP.wisps, factors: { grunt: 0.2, runner: 0.2, tank: 0.7, wisp: 5 }, atLeast: { wisp: 30 }, fill: ['wisp', 'tank'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Totenwache', icon: 'shielded', tip: TIP.shields, factors: { grunt: 0.25, runner: 0.25, tank: 0.6, shielded: 3 }, atLeast: { shielded: 16 }, fill: ['shielded'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Hexensabbat', icon: 'mage', tip: TIP.mages, factors: { grunt: 0.25, runner: 0.25, tank: 0.8, mage: 3 }, atLeast: { mage: 14 }, fill: ['mage', 'tank'], trim: ['grunt', 'runner'] },
  ],
  formation: ['swarm', 'escort', 'ram'],
  traits: { skeleton: { frostproof: true }, grunt: { blastResist: 0.4 } },
};

// Grand-Prix-Ring "Vollgas": Flitzer
const RACE_HORDE = {
  focus: 'runner',
  normal: {
    factors: { grunt: 0.5, runner: 1.7, tank: 0.8 },
    fill: ['runner', 'tank'], trim: ['grunt', 'tank'],
  },
  pool: [
    { home: 7, name: 'Startfeld', icon: 'runner', tip: TIP.runners, factors: { grunt: 0.2, runner: 2, tank: 0.5 }, atLeast: { runner: 36 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 11, name: 'Windschatten', icon: 'runner', tip: TIP.runners, factors: { grunt: 0.2, runner: 2.4, tank: 0.6 }, atLeast: { runner: 60 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 14, name: 'Schwertransport', icon: 'tank', tip: TIP.trolls, factors: { grunt: 0.15, runner: 0.15, tank: 1.6 }, atLeast: { tank: 11 }, fill: ['tank'], trim: ['grunt', 'runner', 'bat'] },
    { home: 18, name: 'Schlussspurt', icon: 'runner', tip: TIP.sprint, factors: { grunt: 0.2, runner: 2, tank: 0.8, ember: 4 }, atLeast: { runner: 70, ember: 16 }, fill: ['runner', 'ember', 'tank'], trim: ['grunt'] },
    { home: 11, name: 'Leitplanken', icon: 'shielded', tip: TIP.shields, factors: { grunt: 0.25, runner: 0.25, tank: 0.6, shielded: 3 }, atLeast: { shielded: 16 }, fill: ['shielded'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Abgaswolke', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.25, runner: 0.25, bat: 5 }, atLeast: { bat: 30 }, fill: ['bat', 'tank'], trim: ['grunt', 'runner'] },
  ],
  formation: ['ram', 'swarm', 'zebra'],
  traits: { shielded: { frostproof: true }, runner: { blastResist: 0.4 } },
};

// Karawanenrast (Akt III, B-387): Plünderer der Alten Welt, schnelle Reiter und Riesenträger (Werte ungetestet, Spieltest des Menschen;
// Gegner der Alten Welt kommen mit B-385, bis dahin die bekannten Typen)
const CARAVAN_HORDE = {
  focus: 'minotaur', // Schwerpunkt: Minotauren; jede Karte hat einen eigenen Schwerpunkt (Test)
  // B-393 wie Akt I und II (Mensch 23.12.): Golem und Minotaurus ohne Resistenz, Glutling ist schon frostimmun
  formation: ['squads', 'swarm', 'rearguard'],
  traits: { runner: { frostproof: true }, shielded: { frostproof: true, blastResist: 0.5 } },
  normal: {
    factors: { grunt: 0.55, runner: 1.4, tank: 0.85 }, atLeast: { minotaur: 6 },
    fill: ['minotaur', 'runner', 'tank'], trim: ['grunt', 'tank'],
  },
  pool: [
    { home: 7, name: 'Wüstenreiter', icon: 'runner', tip: 'Zentauren spüren keinen Frost: Blitz und Pfeile.', factors: { grunt: 0.2, runner: 2, tank: 0.5 }, atLeast: { runner: 34 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 11, name: 'Stierherde', icon: 'minotaur', tip: 'Minotauren stürmen getroffen los: Frost bremst.', factors: { grunt: 0.2, runner: 0.2, tank: 0.6 }, atLeast: { minotaur: 24 }, fill: ['minotaur'], trim: ['grunt', 'runner', 'tank'] },
    { home: 14, name: 'Riesenträger', icon: 'tank', tip: 'Scharfschützen treffen Golems härter.', factors: { grunt: 0.15, runner: 0.15, tank: 1.6 }, atLeast: { tank: 11 }, fill: ['tank'], trim: ['grunt', 'runner', 'bat'] },
    { home: 18, name: 'Plünderzug', icon: 'runner', tip: 'Zentauren spüren keinen Frost: Blitz und Pfeile.', factors: { grunt: 0.2, runner: 2, tank: 1.2 }, atLeast: { runner: 64, tank: 14 }, fill: ['runner', 'runner', 'tank'], trim: ['grunt'] },
    { home: 11, name: 'Amazonen', icon: 'shielded', tip: TIP.hardShields, factors: { grunt: 0.25, runner: 0.25, tank: 0.6, shielded: 9.4 }, atLeast: { shielded: 26 }, fill: ['tank', 'runner', 'grunt'], trim: ['grunt', 'runner', 'tank'] }, // Mensch 23.12.: ein Viertel weniger Amazonen
    { home: 11, name: 'Geierschwarm', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.25, runner: 0.25, bat: 5 }, atLeast: { bat: 30 }, fill: ['bat', 'tank'], trim: ['grunt', 'runner'] },
  ],
};

// Straße der Riesen (Akt III): Brontars Prüfung, Talos im Mittelpunkt (Werte ungetestet, Spieltest des Menschen).
// Normale Wellen wie auf der Karawanenrast, dazu mindestens 2 Talos; eigene Sonderwellen und Formationsfolge.
const GIANTS_HORDE = {
  focus: 'talos',
  formation: ['rearguard', 'squads', 'swarm'],
  traits: CARAVAN_HORDE.traits,
  normal: { ...CARAVAN_HORDE.normal, atLeast: { ...CARAVAN_HORDE.normal.atLeast, talos: 2 } },
  pool: [
    { home: 7, name: 'Donnerläufer', icon: 'runner', tip: 'Zentauren spüren keinen Frost: Blitz und Pfeile.', factors: { grunt: 0.2, runner: 2, tank: 0.5 }, atLeast: { runner: 32, talos: 2 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 11, name: 'Hörnersturm', icon: 'minotaur', tip: 'Minotauren stürmen getroffen los: Frost bremst.', factors: { grunt: 0.2, runner: 0.2, tank: 0.5 }, atLeast: { minotaur: 22, talos: 3 }, fill: ['minotaur'], trim: ['grunt', 'runner', 'tank'] },
    { home: 14, name: 'Erzwache', icon: 'talos', tip: 'Talos eilt mit geplatzter Ferse: Frost bereit!', factors: { grunt: 0.1, runner: 0.2, tank: 0.3 }, atLeast: { talos: 10 }, fill: ['talos'], trim: ['grunt', 'runner', 'tank'] },
    { home: 18, name: 'Riesenmarsch', icon: 'talos', tip: 'Scharfschützen treffen Talos und Golems hart.', factors: { grunt: 0.1, runner: 0.2, tank: 0.8 }, atLeast: { talos: 8, tank: 6 }, fill: ['talos', 'tank'], trim: ['grunt', 'runner'] },
    { home: 11, name: 'Tempelwache', icon: 'shielded', tip: TIP.hardShields, factors: { grunt: 0.2, runner: 0.25, tank: 0.5, shielded: 9.4 }, atLeast: { shielded: 24, talos: 3 }, fill: ['tank', 'runner', 'grunt'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Sturmschwingen', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.2, runner: 0.25, bat: 5 }, atLeast: { bat: 30, talos: 2 }, fill: ['bat', 'tank'], trim: ['grunt', 'runner'] },
  ],
};

// Versunkene Hallen (Akt III, B-398): Chioneas Prüfung, die Hydra im Mittelpunkt (Werte ungetestet, Spieltest des Menschen).
// Aufbau wie die Straße der Riesen; wo dort Talos steht, stehen hier etwa anderthalb- bis zweimal so viele Hydras.
const HALLS_HORDE = {
  focus: 'hydra',
  formation: ['rearguard', 'swarm', 'squads'],
  traits: CARAVAN_HORDE.traits,
  normal: { ...CARAVAN_HORDE.normal, atLeast: { ...CARAVAN_HORDE.normal.atLeast, hydra: 4 } },
  pool: [
    { home: 7, name: 'Uferläufer', icon: 'runner', tip: 'Zentauren spüren keinen Frost: Blitz und Pfeile.', factors: { grunt: 0.2, runner: 2, tank: 0.5 }, atLeast: { runner: 32, hydra: 4 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 11, name: 'Stierflut', icon: 'minotaur', tip: 'Minotauren stürmen getroffen los: Frost bremst.', factors: { grunt: 0.2, runner: 0.2, tank: 0.5 }, atLeast: { minotaur: 22, hydra: 5 }, fill: ['minotaur'], trim: ['grunt', 'runner', 'tank'] },
    { home: 14, name: 'Schlangenbrut', icon: 'hydra', tip: 'Gift stoppt die Heilung der Hydra.', factors: { grunt: 0.1, runner: 0.2, tank: 0.3 }, atLeast: { hydra: 14 }, fill: ['hydra'], trim: ['grunt', 'runner', 'tank'] },
    { home: 18, name: 'Lagunenmarsch', icon: 'hydra', tip: 'Gift gegen Hydras, Scharfschützen gegen Golems.', factors: { grunt: 0.1, runner: 0.2, tank: 0.8 }, atLeast: { hydra: 9, tank: 6, talos: 2 }, fill: ['hydra', 'tank'], trim: ['grunt', 'runner'] },
    { home: 11, name: 'Hallenwache', icon: 'shielded', tip: TIP.hardShields, factors: { grunt: 0.2, runner: 0.25, tank: 0.5, shielded: 9.4 }, atLeast: { shielded: 24, hydra: 5 }, fill: ['tank', 'runner', 'grunt'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Nachtschwingen', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.2, runner: 0.25, bat: 5 }, atLeast: { bat: 30, hydra: 4 }, fill: ['bat', 'tank'], trim: ['grunt', 'runner'] },
  ],
};

// Zwergenmine "Trollstollen": Trolle
const MINE_HORDE = {
  focus: 'tank',
  normal: {
    factors: { grunt: 0.6, runner: 0.6, tank: 1.4 },
    fill: ['tank', 'grunt'], trim: ['grunt', 'runner'],
  },
  supply: HEAVY_SUPPLY,
  bosses: { 15: ['boss', 'boss'] }, // zwei Oger-Könige statt der Nekromantin
  pool: [
    { home: 7, name: 'Trollstollen', icon: 'tank', tip: TIP.trolls, factors: { grunt: 0.15, runner: 0.15, tank: 1.7 }, atLeast: { tank: 7 }, fill: ['tank'], trim: ['grunt', 'runner', 'bat', 'tank'] },
    { home: 11, name: 'Grubenwache', icon: 'shielded', tip: TIP.hardShields, factors: { grunt: 0.25, runner: 0.25, tank: 0.8, shielded: 3 }, atLeast: { shielded: 16 }, fill: ['shielded', 'tank'], trim: ['grunt', 'runner'] },
    { home: 14, name: 'Stollenkäfer', icon: 'beetle', tip: TIP.shells, factors: { grunt: 0.25, runner: 0.25, tank: 0.7, beetle: 3 }, atLeast: { beetle: 24 }, fill: ['beetle', 'tank'], trim: ['grunt', 'runner'] },
    { home: 18, name: 'Bergrutsch', icon: 'tank', tip: TIP.trolls, factors: { grunt: 0.15, runner: 0.15, tank: 1.5 }, atLeast: { tank: 18 }, fill: ['tank'], trim: ['grunt', 'runner', 'bat', 'tank'] },
    { home: 11, name: 'Grubengeister', icon: 'wisp', tip: TIP.wisps, factors: { grunt: 0.25, runner: 0.25, tank: 0.7, wisp: 5 }, atLeast: { wisp: 24 }, fill: ['wisp', 'tank'], trim: ['grunt', 'runner'] },
    { home: 11, name: 'Höhlenflatterer', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.25, runner: 0.25, bat: 5 }, atLeast: { bat: 30 }, fill: ['bat', 'tank'], trim: ['grunt', 'runner'] },
  ],
  formation: ['escort', 'rearguard', 'ram'],
  traits: { shielded: { frostproof: true, blastResist: 0.5 }, beetle: { frostproof: true } },
};

// Küstenwache "Lazarettflotte": Schamanen heilen die Landungstrupps (Landungen bleiben)
const COAST_HORDE = {
  focus: 'healer',
  normal: {
    factors: { grunt: 0.9, runner: 0.8, healer: 3 }, atLeast: { healer: 6 },
    fill: ['grunt', 'healer'], trim: ['grunt', 'runner'],
  },
  pool: [
    { home: 7, name: 'Lazarettschiffe', icon: 'healer', tip: TIP.healers, factors: { grunt: 0.35, runner: 0.3, tank: 0.8 }, atLeast: { healer: 14 }, fill: ['healer', 'healer', 'tank'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Sturmflut', icon: 'grunt', tip: TIP.masses, factors: { grunt: 1.6, runner: 0.6, tank: 0.5 }, atLeast: { grunt: 45 }, fill: ['grunt'], trim: ['runner', 'tank'] },
    { home: 14, name: 'Kaperfahrt', icon: 'runner', tip: TIP.coldRunners, factors: { grunt: 0.2, runner: 2.2, tank: 0.5 }, atLeast: { runner: 50 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 18, name: 'Rettungsflotte', icon: 'healer', tip: TIP.healers, factors: { grunt: 0.3, runner: 0.2, tank: 0.8, healer: 5 }, atLeast: { healer: 26 }, fill: ['healer', 'healer', 'tank'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Rammböcke', icon: 'tank', tip: TIP.trolls, factors: { grunt: 0.15, runner: 0.15, tank: 1.6 }, atLeast: { tank: 11 }, fill: ['tank'], trim: ['grunt', 'runner', 'bat'] },
    { home: 11, name: 'Nebelzauberer', icon: 'mage', tip: TIP.mages, factors: { grunt: 0.25, runner: 0.25, tank: 0.8, mage: 3 }, atLeast: { mage: 14 }, fill: ['mage', 'tank'], trim: ['grunt', 'runner'] },
  ],
  formation: ['squads', 'escort', 'zebra'],
  traits: { healer: { frostproof: true }, runner: { frostproof: true } }, // Boote trifft nur die Kanone: hier nichts sprengfest
};

// Manta Bay "Schwingen über der Bucht": Fledermäuse
const MANTA_HORDE = {
  focus: 'bat',
  normal: {
    factors: { grunt: 0.7, runner: 0.6, bat: 3 }, atLeast: { bat: 10 },
    fill: ['bat', 'grunt'], trim: ['grunt', 'runner', 'tank'],
  },
  pool: [
    { home: 7, name: 'Möwenschreck', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.2, runner: 0.2, tank: 0.6 }, atLeast: { bat: 30 }, fill: ['bat', 'tank'], trim: ['grunt', 'runner'] },
    { home: 11, name: 'Brandungstrolle', icon: 'tank', tip: TIP.trolls, factors: { grunt: 0.15, runner: 0.15, tank: 1.6 }, atLeast: { tank: 11 }, fill: ['tank'], trim: ['grunt', 'runner', 'bat'] },
    { home: 14, name: 'Rochenflug', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.2, runner: 1.4, bat: 5 }, atLeast: { bat: 40, runner: 25 }, fill: ['bat', 'runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 18, name: 'Flughundwolke', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.2, runner: 0.2, bat: 8 }, atLeast: { bat: 80 }, fill: ['bat', 'tank'], trim: ['grunt', 'runner'] },
    { home: 11, name: 'Krabbenmarsch', icon: 'beetle', tip: TIP.shells, factors: { grunt: 0.25, runner: 0.25, tank: 0.7, beetle: 3 }, atLeast: { beetle: 22 }, fill: ['beetle'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Strandpiraten', icon: 'grunt', tip: TIP.masses, factors: { grunt: 1.6, runner: 0.6, tank: 0.5 }, atLeast: { grunt: 45 }, fill: ['grunt'], trim: ['runner', 'tank'] },
  ],
  formation: ['swarm', 'zebra', 'rearguard'],
  traits: { runner: { frostproof: true }, beetle: { blastResist: 0.5 } },
};

// B-292: Karten-Flags (alle optional; Tests laufen über MAPS und lesen sie, eine neue Karte braucht keine Test-Änderung):
//   noNightmare      kein Albtraum (zählt nicht für Abzeichen, Kosmetik, Albtraum-Tests)
//   normalWaves      Wellen im Normalmodus, falls weniger als MAX_WAVES (Albtraum unberührt)
//   nightmareObstacles  zusätzliche Hindernisse [[spalte, zeile], …] nur im Albtraum-Modus (B-299)
//   islands          Bauen nur auf Inseln (alles andere Wasser)
//   tunnels          Stollen im Weg (Gegner im Stollen unsichtbar)
//   lava, hazards    Lava im Feld bzw. Gefahr (Hai) auf Brückenkacheln
//   obstacleGroups   benannte Hindernisgruppen (große Bauten der Szene, Weihnachtsdorf), obstacles = Vereinigung plus Einzelne
//   horde            eigene Horde ab HORDE.from (B-316): focus (Schwerpunkt), newEnemyScale (ersetzt den der Karte), normal und
//                    pool (Vorrat an Sonderwellen mit name, home, icon und tip) wie Wellen-Themen (factors, atLeast, fill, trim),
//                    bosses[n] = Boss-Liste, supply = Gold-Nachschub je Sonderwellen-Platz (B-317)
//   balanceLike      Karte, deren Skript-Werte in den Balancing-Simulationen mitgelten (z. B. für eine Kopie, tests/balance/sim.js)
export const MAPS = {
  meadow: {
    curse: 'fog', // B-394: Fluch im Albtraum (CURSES)
    name: 'Wiese',
    waypoints: [
      [-1, 2],
      [5, 2],
      [5, 8],
      [11, 8],
      [11, 3],
      [16, 3],
      [16, 11],
      [20, 11],
    ],
    // Wiese neu: 17 Kacheln große Bauten und Findling (vorher B-103: Fels [8,1], Baum [12,12]) - Ausnahme von "2 bis 4 Hindernisse"
    obstacleGroups: MEADOW_OBSTACLE_GROUPS,
    obstacles: Object.values(MEADOW_OBSTACLE_GROUPS).flat(),
    obstacleReason: 'Hier steht ein Findling, eine Mühle, ein Baum oder ein Gebäude',
    flagTiles: [[0, 3]], // Wellenfahne am Eingang ragt hierüber ins Feld: nicht bebaubar, Klick startet die Welle (Test: flagTilesOf)
    // B-104: Wasser ist nicht bebaubar (canBuild), Brücken sind Weg-Kacheln (nur Optik, Gegner laufen normal)
    river: MEADOW_RIVER,
    lake: MEADOW_LAKE,
    bridges: MEADOW_BRIDGES,
    water: [...withoutBridges(MEADOW_RIVER, MEADOW_BRIDGES), ...MEADOW_LAKE],
    paintedWater: MEADOW_PAINTED_WATER,
    // Stil 1: painted = Hintergrund aus dem SVG des Entwurfs (render-painted.js); Palette über PAINTED_PALETTE,
    // andere Karten überschreiben sie mit theme.painted. Bis das Bild gerastert ist, zeichnet render.js schlichte Kacheln.
    // Wiese neu: gemalte Szene src/scenes/meadow-scene.js (Albtraum meadow-nm, Bewegung src/painted-meadow.js); Fluss, See, Brücke,
    // Burg und Fahnenmast malt die Szene (noCastle); die Palette ist nur Rückfall
    theme: { painted: { scene: 'meadow', noCastle: true } },
    // Mensch 13.12.: erste Karte für neue Spieler - Gegner-Leben mal normalEnemyHp, nur im Normalmodus
    // (nicht Albtraum). Regler für den Spieltest.
    normalEnemyHp: 0.75,
    // Mensch 13.12.: erste Karte und Tutorial - im Normalmodus nur 12 Wellen (Sieg nach Welle 12, siehe maxWavesFor)
    normalWaves: 12,
  },
  // Eiswelt (B-029): kühles Farbschema (theme). Mensch 23.12.: kein Glatteis und keine schwächeren Türme mehr (vorher zu schwer).
  ice: {
    curse: 'frost',
    name: 'Eiswelt',
    // B-171: Eiswelt-Schwerpunkt Fledermäuse (doppelt), halb so viele Irrlichter, keine Panzerkäfer. Gemessen ohne
    // Fähigkeiten: Pfeil-Mix verliert in Welle 17/18, Kanonen-Mix in Welle 18 (mit allen neuen Gegnern: Pfeil-Mix schon Welle 11).
    newEnemyScale: { wisp: 0.5, beetle: 0, bat: 2, wail: 0.5 }, // seit B-316 nur noch Maß für das HP-Band der Horde
    graveMounds: [[2, 12, 'up'], [9, 4, 'right'], [14, 6, 'left']], // B-367: Grabstellen des Totengräbers (gemalt in src/grave-figures.js)
    // B-316 "Panzerkolonne": Schildträger, Trolle, Panzerkäfer (hier wieder dabei), wenig Goblins/Flitzer, Fledermäuse einfach
    horde: ICE_HORDE,
    waypoints: [
      [-1, 12],
      [4, 12],
      [4, 7],
      [9, 7],
      [9, 1],
      [14, 1],
      [14, 9],
      [17, 9],
      [17, 4],
      [20, 4],
    ],
    // Eiswelt neu: 38 Kacheln große Bauten, Fels, Wald und Hafenbucht (vorher B-103: [2,2], [9,12], [16,12]) - Ausnahme von "2 bis 4 Hindernisse"
    obstacleGroups: ICE_OBSTACLE_GROUPS,
    obstacles: Object.values(ICE_OBSTACLE_GROUPS).flat(),
    obstacleReason: 'Hier steht ein Gebäude, ein Fels oder ein Eisberg',
    flagTiles: [[0, 10]], // Wellenfahne am Eingang ragt hierüber ins Feld: nicht bebaubar, Klick startet die Welle (Test: flagTilesOf)
    theme: {
      // Stil 1 (G9): Schnee #eef6fb -> #a9c6dc, Flecken #5d7e9c, Tannen und Felsen mit Schneekappe, Eiskristalle als Tupfen
      // Eiswelt neu: gemalte Szene src/scenes/ice-scene.js (Albtraum ice-nm, Bewegung src/painted-ice.js); Boden, Weg, Küste, Tor und
      // Hindernisse malt die Szene (noCastle); ICE_PAINTED ist nur Rückfall (Palette)
      painted: { ...ICE_PAINTED, scene: 'ice', noCastle: true },
    },
  },
  // Zangenangriff (B-033): zwei Eingänge links oben und links unten, beide Wege laufen bei [10, 7] zusammen.
  // extraPaths: weitere Wegpunkt-Listen; Gegner verteilen sich abwechselnd auf alle Wege.
  // graveyards (B-210, optional): [{ tiles: [[c,r],...], waypoints: [[c,r],...] }]; tiles = Friedhofkacheln (nicht bebaubar),
  // waypoints = Nebenweg vom Friedhof bis in den Hauptweg/Ausgang. Dort erscheinen nur Skelett-Trupps (GRAVEYARD), keine Wellengegner.
  // lanes (B-099): Gegnertyp -> fester Weg (0 = Hauptweg oben, 1 = erster extraPath unten). Nicht genannte Typen
  // wechseln weiter ab. Oben kommt der schnelle Schwarm (Flitzer), unten die schwere Kolonne (Troll, Schildträger,
  // Schamane), damit man auf beiden Seiten unterschiedlich bauen muss.
  fork: {
    curse: 'limit',
    name: 'Zangenangriff',
    horde: FORK_HORDE, // B-319
    // B-171: Fledermaus und Glutling laufen mit dem schnellen Schwarm oben, Panzerkäfer mit der schweren Kolonne unten.
    lanes: { runner: 0, tank: 1, shielded: 1, healer: 1, mage: 1, bat: 0, ember: 0, beetle: 1 },
    waypoints: [
      [-1, 2],
      [5, 2],
      [5, 5],
      [10, 5],
      [10, 7],
      [15, 7],
      [15, 2],
      [18, 2],
      [18, 12],
      [20, 12],
    ],
    // B-046/B-099: schwächere Kanone. Seit den festen Seiten (lanes) ohne schnellere Gegner und ohne Pfeil-Abzug:
    // Pfeil-Mix über beide Wege gewinnt mit 2 bis 8 Leben, nur die obere Seite verteidigt verliert in Welle 13 bis 14.
    // Bei enemySpeed 1,02 verliert auch die Strategie über beide Wege. Nicht ahnungslos ändern.
    modifiers: { towerDamage: { cannon: 0.92 } },
    newEnemyScale: { ember: 0.6, wail: 0.5 }, // etwas weniger Glutlinge (Balancing 27.11., Spätphase 16 %)
    graveMounds: [[2, 2, 'up'], [2, 12, 'up'], [18, 9, 'left']], // B-367: Grabstellen des Totengräbers (gemalt in src/grave-figures.js)
    // Erntefest (Variante B): große Bauten der Szene sperren 56 Kacheln (vorher B-103: Baum, Fels, Baum, Baum) - Ausnahme von
    // "2 bis 4 Hindernisse" (Test B-103: Karten mit obstacleGroups)
    obstacleGroups: FORK_OBSTACLE_GROUPS,
    obstacles: Object.values(FORK_OBSTACLE_GROUPS).flat(),
    obstacleReason: 'Hier steht ein Gebäude, ein Feld oder ein Festtisch',
    flagTiles: [[0, 0], [0, 10]], // Wellenfahne am Eingang ragt hierüber ins Feld: nicht bebaubar, Klick startet die Welle (Test: flagTilesOf)
    theme: {
      // Stil 1 (G9): Herbst warm: Goldocker #d9a94e -> Rostbraun #8a5a2b, Flecken Rost #b0482a und Orange #e0803a,
      // grüne Reste in der Mitte des Verlaufs und im Wegschatten; Laub #e0803a/#c9562f an Bäumen und als Tupfen
      // Erntefest: gemalte Szene (src/scenes/fork-scene.js, Albtraum fork-nm, Bewegung src/painted-fork.js); die Palette ist nur Rückfall
      painted: {
        scene: 'fork',
        ground: ['#d9a94e', '#c08a3c', '#8a5a2b'], mottle: [0.69, 0.28, 0.16], mottleOpacity: 0.42, lit: [0.92, 0.55, 0.24], litOpacity: 0.5,
        sun: ['#ffe2a8', '#ffc870'],
        path: ['#666529', '#2b1a10', '#7d5632', '#d6ab70', '#e8c88e'], pathDots: ['#fff2c8', '#7d5632'],
        dotKind: 'leaf', dots: ['#e0803a', '#c9562f', '#e8a93a'], dotChance: 0.22,
        pineShare: 0.2, pine: ['#4e6a30', '#5f7a3a', '#71904a', '#b5c97a'], round: ['#c9562f', '#e0803a', '#f6c27a'], fruit: '#f2c14e',
        cliff: ['#cf9f4a', '#d3a34e', '#b98c5c', '#7a5a45', '#5e4331'],
      },
    },
    extraPaths: [
      [
        [-1, 12],
        [3, 12],
        [3, 9],
        [10, 9],
        [10, 7],
        [15, 7],
        [15, 2],
        [18, 2],
        [18, 12],
        [20, 12],
      ],
    ],
  },
  // Vulkan (B-030): schwerste Karte nach Zwei Fronten. Ein Lavafluss quert die Karte (eine Brücke), dazu Lavatümpel neben
  // dem Weg. Lava ist nicht bebaubar; Gegner auf Wegkacheln direkt neben Lava nehmen Schaden (LAVA.dps), Türme direkt
  // neben Lava überhitzen und schießen langsamer (LAVA.overheat). Werte per Strategie-Simulation gemessen.
  volcano: {
    curse: 'heat',
    name: 'Vulkan',
    waypoints: [
      [-1, 11],
      [3, 11],
      [3, 2],
      [10, 2],
      [10, 11],
      [16, 11],
      [16, 3],
      [20, 3],
    ],
    // Gemessen (Strategie-Läufe, dt 1/30 und 1/60, Skript im Scratchpad): Kanonen-Mix auf Plätzen ohne Überhitzung gewinnt
    // mit 4 Leben, dieselben Mischungen auf den besten (oft überhitzten) Plätzen verlieren ab Welle 5. Ohne Lava-Schaden
    // verliert jede Strategie bis Welle 4; ohne Überhitzung brechen bei der Platzwahl nach Abdeckung deutlich weniger Gegner durch.
    // Perfektes Spiel (10 von 10 Leben) gelingt mit kühlen Plätzen und dem Scharfschützen als drittem Turm (Test in game.test.js).
    // Nicht ahnungslos ändern.
    modifiers: { enemySpeed: 1.15 },
    newEnemyScale: { bat: 0.9, wail: 0.5 }, // etwas weniger Fledermäuse (Balancing 27.11.)
    graveMounds: [[2, 11, 'up'], [10, 5, 'left'], [16, 9, 'right']], // B-367: Grabstellen des Totengräbers (gemalt in src/grave-figures.js)
    horde: VOLCANO_HORDE, // B-316 "Glutsturm": viele Glutlinge (frostimmun) und Flitzer, weniger Goblins und Trolle
    lavaRiver: VOLCANO_LAVA_RIVER,
    lavaPools: VOLCANO_LAVA_POOLS,
    bridges: VOLCANO_BRIDGES,
    lava: [...withoutBridges(VOLCANO_LAVA_RIVER, VOLCANO_BRIDGES), ...VOLCANO_LAVA_POOLS],
    // Vulkan neu: 54 Kacheln Berge, Ruinen, Fels und Glutsee (vorher B-103: [1,8], [7,1], [18,8]) - Ausnahme von "2 bis 4 Hindernisse"
    obstacleGroups: VOLCANO_OBSTACLE_GROUPS,
    obstacles: Object.values(VOLCANO_OBSTACLE_GROUPS).flat(),
    nightmareObstacles: VOLCANO_NM_OBSTACLES, // Drachenlager, nur Albtraum
    obstacleReason: 'Hier steht eine Ruine, ein Fels oder ein Hort',
    flagTiles: [[0, 9]], // Wellenfahne am Eingang ragt hierüber ins Feld: nicht bebaubar, Klick startet die Welle (Test: flagTilesOf)
    theme: {
      // Stil 1 (G9): Kruste #6b5a55 -> #2d1f20, schwache Glutflecken #ffb04a, kahle Bäume, Lava statt Wasser, Steinbrücke
      // Vulkan neu: gemalte Szene src/scenes/volcano-scene.js (Albtraum volcano-nm, Bewegung src/painted-volcano.js); Boden, Weg, Lava, Brücke,
      // Tor und Hindernisse malt die Szene (noCastle); die Palette hier ist nur Rückfall
      painted: {
        scene: 'volcano', noCastle: true, flagSide: 'above', // Fahne über dem Weg ([0,9]), unten steht das Drachennest
        ground: ['#6b5a55', '#4a3a38', '#2d1f20'], mottle: [0.07, 0.04, 0.04], mottleOpacity: 0.6, lit: [1, 0.69, 0.29], litOpacity: 0.16,
        sun: ['#ffb070', '#ff8a40'], grainOpacity: 0.14,
        path: ['#211718', '#1f1415', '#4a3836', '#8b7468', '#9c857a'], pathDots: ['#c8b0a0', '#2d1f20'],
        dotKind: 'ember', dots: ['#ffb04a', '#ff7a1f', '#8a7c78'], dotChance: 0.2,
        pineShare: 0.3, leafy: 'bare', pine: ['#2e2422', '#3a2d2a', '#4a3b38', '#6a5450'], trunk: ['#241a18', '#3a2a26'], fruit: null,
        rock: ['#5a4a48', '#7a6a66'], cliff: ['#4f3f3c', '#54433f', '#5a4644', '#2a1c1c', '#1a1010'],
        stone: ['#a89890', '#7d6e68', '#54463f'], bridge: ['#9a8a80', '#6a5a52', '#3a2c28', '#54463f'],
        lava: { glow: '#ff7a1f', crust: '#2a1a17', body: '#ff7a1f', core: '#ffc23a', hot: '#ffe58a', plate: '#4a2a22' },
      },
    },
  },
  // Pirateninseln (B-289, grauer Weg, nur Testserver; Brief docs/design/briefs/piraten.md): Gebaut wird nur auf drei
  // Inseln, alles andere ist Wasser (nicht bebaubar). Der Weg läuft vom Schiff links über einen Steg auf die Westinsel,
  // über eine Brücke auf die Mittelinsel, über eine zweite Brücke auf die Schatzinsel und rechts hinaus zur Truhe.
  // Brücken sind Wegkacheln über dem Wasser (wie Wiese/Vulkan). Optik, Albtraum folgt später.
  pirates: {
    curse: 'revive',
    name: 'Pirateninseln',
    newEnemyScale: { wail: 0.5 }, // Klagegeist gedämpft (höchstens 1 je Welle), Mensch 19.12.
    graveMounds: [[2, 3, 'up'], [10, 9, 'left'], [18, 6, 'left']], // B-367: Grabstellen des Totengräbers (gemalt in src/grave-figures.js)
    horde: PIRATE_HORDE, // B-319
    // B-292: Balancing-Ausnahme (B-289, Mensch 05.12.): Balancing am Ende, bis dahin nicht in diesen Strategie-Simulationen
    waypoints: [[-1, 3], [4, 3], [4, 6], [2, 6], [2, 10], [10, 10], [10, 7], [16, 7], [16, 11], [18, 11], [18, 3], [20, 3]],
    islands: PIRATE_ISLANDS,
    bridges: PIRATE_BRIDGES, // Steg am Schiff (0,3), Brücke West-Mitte (7–8,10), Brücke Mitte-Schatzinsel (13,7)
    water: PIRATE_WATER,
    obstacles: [[1, 8], [19, 9], [3, 5], [3, 8], [5, 2]], // Palmen/Felsen: Westinsel (1,8), (3,5), (3,8), (5,2), Schatzinsel (19,9)
    modifiers: { enemyHp: 1.1 }, // Spieltest Mensch 05.12.: zu leicht, Leben +10 %
    obstacleReason: 'Hier steht eine Palme oder ein Fels',
    flagTiles: [[0, 1]], // Wellenfahne über dem Eingang, steht im Wasser (kein Bauplatz geht verloren) (Test: flagTilesOf)
    // Hai und Strudel (B-289): gezeichnet als Figur über der Szene (PIRATE_MOTION)
    // Hai (B-289, Mensch 05.12.): frisst ab und zu einen Gegner, der auf den Brückenkacheln bridge läuft, komplett (jeder
    // Typ, auch Boss und Schild), Gold wie ein Abschuss, auch im Albtraum. Abstand zufällig gleichverteilt
    // minInterval..maxInterval s Spielzeit; ist beim Ablauf niemand auf der Brücke, wartet er bereit auf den nächsten.
    // seed: Start der Zufallsquelle, wenn createGame keinen seed bekommt. snapDelay: s vom Sprung bis zum Zuschnappen
    // (dann ist der Gegner weg). Der Strudel bleibt reine Optik.
    hazards: [{ kind: 'shark', tile: [8, 11], bridge: [[7, 10], [8, 10]], minInterval: 12, maxInterval: 28, seed: 289, snapDelay: 0.25 }, { kind: 'whirl', tile: [13, 5] }],
    nightmareObstacles: [[5, 8], [11, 12], [15, 4], [15, 12]], // B-333 Akt II (Mensch 14.12. freigegeben): Geisterwrack, Grabstein, Irrlichtfels, Anker; nur Albtraum
    // gemalte Optik: fertige Szene-SVG (src/scenes/pirates-scene.js) statt gebauter Szene; Rückfall beim Laden: Wiesen-Palette
    theme: { painted: { scene: 'pirates' } },
  },
  // Weihnachtsdorf (B-302, grauer Weg "Zwei Bögen um den Markt"; Brief docs/design/briefs/weihnachtsdorf.md): zwei Eingänge links,
  // zwei Ausgänge rechts. Weg A (oben) und Weg B (unten, extraPaths) machen je einen Bogen um den freien Marktplatz in der
  // Mitte (Spalten 8-11, Zeilen 6-7), kreuzen und berühren sich nicht; Gegner verteilen sich abwechselnd. Optik vorerst nur
  // Schnee-Palette der Eiswelt, Skins und Szene kommen später.
  xmas: {
    name: 'Weihnachtsdorf',
    newEnemyScale: { wail: 0.5 }, // Klagegeist gedämpft (höchstens 1 je Welle), Mensch 19.12.
    horde: XMAS_HORDE, // B-319
    // Mensch 08.12.: Tempo 0,7 (bei 1,0 bis 0,8 verlieren alle Skripte vor Welle 20; bei 0,7 schafft goldSearch Welle 20 ohne Verlust)
    modifiers: { enemySpeed: 0.7 },
    waypoints: [[-1, 2], [7, 2], [7, 5], [12, 5], [12, 2], [20, 2]],
    extraPaths: [[[-1, 11], [7, 11], [7, 8], [12, 8], [12, 11], [20, 11]]],
    // B-303b (Mensch 08.12.): die vier kleinen Hindernisse bleiben (Lebkuchenhaus-Eingang (3,5), Geschenkestapel (16,5) und (3,8),
    // Schneemann (16,8)); dazu sperren die großen Teile der Szene (Tannenbaum, Lebkuchenhaus, Karussell, Lagerfeuer) ihre
    // Kacheln, Maße nach der Zeichnung (weihnachtsdorf-4-verdeckt.json). Eisbahn, Schlitten und die Deko bleiben bebaubar.
    obstacleGroups: XMAS_OBSTACLE_GROUPS,
    obstacles: [...new Set([[3, 5], [16, 5], [3, 8], [16, 8], ...Object.values(XMAS_OBSTACLE_GROUPS).flat()].map(([c, r]) => `${c},${r}`))].map((k) => k.split(',').map(Number)), // Ausnahme von "2 bis 4 Hindernisse" (Test B-103: Karten mit obstacleGroups)
    obstacleReason: 'Hier steht ein Fels oder liegt ein Geschenkestapel',
    flagTiles: [[0, 0], [0, 9]], // Wellenfahnen an beiden Eingängen (Test: flagTilesOf)
    noNightmare: true,
    // B-303b: gemalte Szene V4 "Tannennacht im Lichterschein" (src/scenes/xmas-scene.js, Bewegung painted-weihnacht.js); ICE_PAINTED nur Rückfall (Weg, Fels)
    theme: { painted: { ...ICE_PAINTED, scene: 'xmas', ground: ['#1f352a', '#17271f', '#101c16'] } }, // Rückfall: Nachtboden (Mondmoos, Nachtboden, Tannenschwarz)
  },
  // Nachtfriedhof (B-211): Schlangenweg links oben -> rechts unten, zwei Friedhöfe schicken Skelett-Trupps über
  // kurze Nebenwege in den Hauptweg (B-210). Optik: B-246 (Gräberallee, Moorpfad), gezeichnet in src/painted-graveyard.js.
  graveyard: {
    curse: 'revive',
    name: 'Nachtfriedhof',
    horde: GRAVEYARD_HORDE, // B-319
    waypoints: [[-1, 1], [9, 1], [9, 4], [3, 4], [3, 11], [10, 11], [10, 8], [16, 8], [16, 12], [20, 12]],
    graveyards: [
      { tiles: [[12, 2], [13, 2], [14, 2], [12, 3], [13, 3], [14, 3], [12, 4], [13, 4], [14, 4]], waypoints: [[12, 3], [9, 3]] },
      { tiles: [[0, 12], [1, 12], [2, 12], [0, 13], [1, 13], [2, 13]], waypoints: [[2, 13], [6, 13], [6, 11]] },
    ],
    obstacles: [[6, 7], [13, 11], [18, 4]],
    obstacleReason: 'Hier steht eine Kapelle, ein Baum oder ein Fels', // (18,4) Kapelle, (6,7) kahler Baum, (13,11) Fels
    // B-213: Grabhügel des Totengräbers [Spalte, Zeile, Seite]: liegen auf Wegkacheln, Hügel zur Seite 'up'/'down'/'left'/'right'
    graveMounds: [[2, 1, 'up'], [3, 7, 'left'], [13, 8, 'up']],
    excludeEnemies: ['ember', 'bat'], // B-215: keine Glutlinge und Fledermäuse (Plätze entfallen; auch keine Albtraum-Fledermäuse der Nekromantin)
    flagTiles: [[0, 2]], // Wellenfahne unter dem Eingang (wie Zwei Fronten oben; Vorlage nannte [0,0]) (Test: flagTilesOf)
    // B-246: Variante B "Gräberallee, Moorpfad" (Bauvorlage Karte-Nachtfriedhof-B, Tokens map-graveyard-*): nasser Moorweg
    // mit Pfützen und Wurzeln, Friedhöfe im Eisenzaun mit Torbogen, Laternen, Gräbern und Gruft (painted.mud, painted.yard,
    // gezeichnet in src/painted-graveyard.js), Rand aus kahlen Bäumen und Tannen ganz im Rand, ohne Abdunkeln.
    theme: {
      painted: {
        pathKind: 'mud', maxOverhang: 0, treeChance: 0.55, pineShare: 0.35, leafy: 'gnarl',
        ground: ['#6a7a5c', '#56664e', '#46564a'], mottle: [0.14, 0.18, 0.14], mottleOpacity: 0.6, lit: [0.8, 0.86, 1], litOpacity: 0.18,
        sun: ['#c8d6ff', '#c8d4f0'], sunAlpha: [0.2, 0.1], grainOpacity: 0.14, // Mondlicht schwach (Entwurf .2 -> 0)
        dotKind: 'tuft', dots: ['#3e5440', '#2e4636', '#e6d27a'], dotChance: 0.22,
        pine: ['#1a2a24', '#22362c', '#2e4636', '#5a6a52'], round: ['#2a2a40', '#5e5e7c', '#5a6a52'],
        trunk: ['#2a2a40', '#5e5e7c'], fruit: null,
        rock: ['#6a7090', '#b8c8e6'], cliff: ['#5a6a52', '#3e4c40', '#4a4c66', '#2a2a40', '#2b1a10'],
        // Moorweg: Rand, Fläche, nasse Spurrinnen, Erdklumpen, Wurzel außen/innen, Pfütze/Glanz, Grasfransen
        mud: { edge: '#4a3a28', core: '#3a2a1c', wet: '#2b1a10', clod: '#6a5038', root: ['#1c2420', '#5e4a34'], puddle: ['#2a3448', '#c8d6ff'], tuft: ['#3e5440', '#2e4636'] },
        // Friedhöfe: Boden, Moos-Allee, Eisenzaun/Spitzen, Grabstein, Gruft, Dach, Tür, Laterne, Holzkreuz, Moos, Glanz, Nebel
        yard: {
          ground: '#3a4a3a', aisle: '#5e7458', aisleTuft: '#9ab896', aisleFlower: '#e6d27a', fence: ['#1a1412', '#5a5f78'], grave: ['#aab0c8', '#5a5f78'],
          crypt: ['#8a8ea8', '#4a4c66'], roof: '#3e3a58', door: '#1a1412', doorGlow: null, lantern: '#ffd27a', cross: ['#8a6a48', '#4a3a28'],
          moss: '#5a7a5a', mossStone: '#5a7a6a', stoneLight: '#e8ecf8', fog: '#c8d6ff', fogAlpha: 0.18, fogBand: 0.16,
        },
        // Hindernisse mit eigener Form: [Form, Maßstab] (Kapelle 1,05 k hoch, kahler Baum 1,2 k hoch)
        obstacleShapes: { '18,4': ['chapel', 0.7], '6,7': ['gnarl', 0.64] },
      },
    },
  },
  // Grand-Prix-Ring (B-266, Bauvorlage Karte-Rennstrecke Schritt 1): langer Rundkurs, Ein- und Ausgang beide links
  // (Zeile 2 rein, Zeile 11 raus). Schlichte Optik wie die Wiese ohne Fluss/See; Asphalt, Rand-Deko und Bewegung folgen
  // (B-267 bis B-269). Albtraum seit B-277 mit den normalen NIGHTMARE-Regeln (Nachtfärbung in src/nm-maps/race.js).
  race: {
    curse: 'limit',
    name: 'Grand-Prix-Ring',
    newEnemyScale: { wail: 0.5 }, // Klagegeist gedämpft (höchstens 1 je Welle), Mensch 19.12.
    horde: RACE_HORDE, // B-319
    waypoints: [[-1, 2], [5, 2], [5, 5], [11, 5], [11, 2], [17, 2], [17, 10], [12, 10], [12, 8], [6, 8], [6, 11], [-1, 11]],
    obstacles: [[18, 1], [11, 11]], // außen an den Kurven (17,2) und (12,10)
    obstacleReason: 'Hier liegen Reifenstapel', // Meldung beim Bauen auf einem Hindernis (Standard OBSTACLE_REASON)
    // Kiesbett (B-270, Mensch 04.12.: nicht bebaubar): Kacheln, deren Mittelpunkt im Umriss RACE_TRACK.runoff liegt (Test)
    gravel: [[4, 1], [5, 1], [16, 1], [17, 1], [6, 2], [18, 2], [6, 3], [18, 3], [18, 4], [18, 9], [11, 10], [18, 10],
      [12, 11], [13, 11], [15, 11], [16, 11], [17, 11]],
    flagTiles: [[0, 0]], // Wellenfahne über dem Eingang (flagAt: oben und unten je 1 Kachel, Gleichstand -> oben; Vorlage nannte [0,3]) (Test: flagTilesOf)
    // Rennstrecke: Gegner rasen. 1.3 kostet goldSearch Leben (4 bzw. 2), 1.25 gewinnt ohne Verlust (Messung 30.11., Mensch)
    modifiers: { enemySpeed: 1.25 },
    // B-281 (Spieltest Mensch 04.12.: Albtraum leicht, nur Welle 20 schwer): im Albtraum Flitzer, Fledermäuse und Irrlichter in Welle 1–18 mal factor
    // (nicht mehr Flitzer, sondern etwas stärkere, Mensch 04.12.); Welle 19 und 20 und alle anderen Typen unverändert
    nightmareEarlyHp: { until: 18, factor: 1.2, types: ['runner', 'bat', 'wisp'] },
    // B-267: Asphaltweg mit Curbs und Markierungen (Bauvorlage Karte-Rennstrecke, Tokens race-*), gezeichnet in
    // src/painted-race.js (Maße RACE_TRACK). Boden wie die Wiese (flacher Merge: nur Weg, Farben und Hindernisse neu).
    theme: {
      painted: {
        pathKind: 'asphalt', noVignette: true,
        // B-268: keine Burg am Ausgang (Mensch, 30.11.): das Ziel markiert der Karo-Zielbogen; Randbäume lichter (Tribünen, Boxen)
        noCastle: true, treeChance: 0, sideChance: 0, // keine Randbäume (Mensch, 30.11.: wie der Entwurf)
        mow: [0.07, 0.05], // Mähmuster: Kachel-Schachfelder cream/ink mit Deckkraft hell/dunkel, Feld und Rand
        noCliffs: true, // keine Klippen-Plateaus im Rand (Entwurf: freier Rasen)
        // Weg: Grasschatten (path-groove), Kontur (ink), Randlinie (race-line), Asphalt, Fahrbahnmitte
        path: ['#3a6a2c', '#2b1a10', '#f6f1e4', '#5a5e68', '#6c707a'],
        // Rennstrecke: Linie/Markierung, Curb rot (flag-red), Bremsspur, Karo dunkel, Reifen, Reifen oben
        race: { line: '#f6f1e4', red: '#c4452f', rubber: 'rgba(24,22,26,0.32)', karoDark: '#1e1c20', tire: '#2a2626', tireHi: '#5a5454',
          // B-268 Rand-Deko: Beton, Stahl, Tribüne/Sitzreihen, Landeplatz, Ampel aus, Glas (sky-a, hell), ink, cream
          concrete: '#ddd5c4', steel: '#9aa3ad', stand: '#4a4a52', standLine: '#6a6a74', pad: '#6a6c72',
          lampOff: '#5a2a26', glass: ['#cdeefa', '#8fd0e8'], ink: '#2b1a10', cream: '#fff3d2',
          // Rennleitung gemalt: Licht-/Schattenkanten Beton (race-concrete-light/-dark), Orange (race-orange-light/-dark),
          // Dach hell (race-red-light) und dunkel (flag-red-dark), Mast hell (race-steel-light)
          concreteTone: ['#f3ecdc', '#b0a58e'], orangeTone: ['#ffb070', '#c8622a'], redTone: ['#e2785c', '#8f2e20'], steelLight: '#c9d0d8',
          // Teamfarben (Rennleitung, Fan-Fahnen) (level-3, hp-good, gold, ab-freeze-a, race-team-violet, heart), Weste der Streckenposten (level-3)
          teams: ['#ff8a3d', '#74d048', '#f2c14e', '#8fd8f2', '#a98ae0', '#e0393e'], vest: '#ff8a3d', heart: '#e0393e',
          // Werbebanden: race-ad-green, sell-b, gold-dark, ice-deep, race-ad-violet
          ads: ['#2e7a3a', '#a8412c', '#b9851d', '#1f5d96', '#6a4a9a'],
          // Publikum: Hemden (heart, gold, hp-good, ab-freeze-a, level-3, race-team-violet, cream, ice-deep), Köpfe race-skin-1..4
          shirts: ['#e0393e', '#f2c14e', '#74d048', '#8fd8f2', '#ff8a3d', '#a98ae0', '#fff3d2', '#1f5d96'],
          skins: ['#f0c9a0', '#d9a477', '#a86f48', '#7fbf6a'], shadow: 'rgba(20,30,10,0.35)', lampRed: '#ff4a3a',
          // B-270 Kiesbett: Fläche, Körner dunkel, Körner hell (race-gravel, race-gravel-dot, race-gravel-light)
          gravel: ['#dcc9a0', '#a48d68', '#f3e8cc'] },
        // Reifenstapel außen an den Kurven (17,2) und (12,10): [Form, Maßstab] (Entwurf 48 -> 57)
        obstacleShapes: { '18,1': ['tires', 1.19], '11,11': ['tires', 1.19] },
      },
    },
  },
  // Bergwerk (B-282, grauer Bau, nur Testserver), Grundriss "Zwei Burgen": ein Eingang oben, ein Stollen ab (9,7) teilt
  // sich; Weg 0 kommt bei (16,7) heraus und läuft zur Burg rechts unten, Weg 1 kommt bei (4,10) heraus und läuft zur Burg
  // links unten. Beide Ausgänge kosten dieselben Leben. Gegner wählen die Wege abwechselnd (alternateLanes). Optik folgt.
  // tunnels: [[i, j], ...] = Wegpunkt-Indizes des Hauptwegs; die Strecke von waypoints[i] bis waypoints[j] liegt unter der
  // Erde. extraTunnels: dasselbe je extraPath (gleicher Index). Die Kacheln von waypoints[i] (Öffnung) und waypoints[j]
  // (Ausgang) sind Weg (gesperrt), die Kacheln dazwischen bebaubar, außer ein sichtbares Wegstück liegt darüber.
  // Gegner dort sind unsichtbar und nicht treffbar (game.js inTunnel).
  mine: {
    curse: 'frost',
    name: 'Zwergenmine',
    newEnemyScale: { wail: 0.5 }, // Klagegeist gedämpft (höchstens 1 je Welle), Mensch 19.12.
    graveMounds: [[9, 1, 'left'], [4, 5, 'left'], [16, 9, 'right']], // B-367: Grabstellen des Totengräbers (gemalt in src/grave-figures.js)
    lanes: { digger: 0 }, // B-367: Totengräber nur auf dem Hauptweg, dort liegen alle drei Grabstellen (rechte Senkrechte fehlt auf dem Zweitweg)
    horde: MINE_HORDE, // B-319
    waypoints: [[9, -1], [9, 3], [4, 3], [4, 7], [9, 7], [16, 7], [16, 11], [20, 11]],
    tunnels: [[4, 5]], // Ast zur Burg rechts: (9,7) -> (16,7)
    extraPaths: [[[9, -1], [9, 3], [4, 3], [4, 7], [9, 7], [9, 10], [4, 10], [4, 12], [-1, 12]]],
    extraTunnels: [[[4, 6]]], // Ast zur Burg links: (9,7) -> (9,10) -> (4,10)
    alternateLanes: true, // gemeinsamer Eingang: Wege strikt abwechselnd, ohne Schübe und Versatz (planLanes)
    // B-282 Bauvorlage Karte-Bergwerk: 57 Bergkacheln (der gemalte Berg deckt jede zu mindestens 50 %; Weg- und Torkacheln
    // ausgenommen). Die Stollenkacheln liegen im Berg und sind damit ebenfalls gesperrt (Mensch, 04.12.).
    obstacles: [[12, 5], [13, 5],
      [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 6],
      [10, 7], [11, 7], [12, 7], [13, 7], [14, 7], [15, 7],
      [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8], [15, 8],
      [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9], [12, 9], [13, 9], [14, 9],
      [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10],
      [5, 11], [6, 11], [7, 11], [8, 11], [9, 11], [10, 11],
      [5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [10, 12]],
    obstacleReason: 'Hier steht der Berg',
    flagTiles: [], // Wellenanzeige als Bronzegong im oberen Rand (theme.painted.gong), keine Fahnen-Kachel im Feld
    modifiers: { enemySpeed: 0.8, enemyHp: 0.8 }, // Spieltest Mensch 04.12.: bei 0.65 sterben Gegner vor den Stollen; 0.8 Leben, 0.8 Tempo
    // B-282: Variante 2 "Canyon" (Bauvorlage Karte-Bergwerk, Tokens map-mine-*, wood-*): Gleisweg, Berg mit Gipfeln,
    // Zwergengesicht-Stollentore, Zwergensiedlung mit zwei Festungen im Rand (gezeichnet in src/painted-mine.js).
    // Keine Randbäume, keine Klippen, keine Vignette; der Berg ersetzt die Figuren der Hindernis-Kacheln (mountain).
    theme: {
      painted: {
        pathKind: 'rail', mountain: true, tunnelGates: true, treeChance: 0, sideChance: 0, noCliffs: true,
        ground: ['#d68e5e', '#c47a52', '#a8583c'], mottle: [0.4, 0.2, 0.12], mottleOpacity: 0, lit: [1, 0.85, 0.66], litOpacity: 0, grainOpacity: 0.12,
        sun: ['#ffcf7a', '#5a2a4a'], // Licht-Farbstich (map-mine-sun, map-mine-dusk), diagonal in painted-mine.js
        // Weg: Schatten außen (map-mine-path-groove), Kontur (ink), Rand (map-volcano-path-edge), Gleisbett, Mitte
        path: ['#7a3a26', '#2b1a10', '#4a3836', '#6a5a56', '#74645e'], pathDots: ['#8c7c74', '#3a2e2c'],
        dotKind: 'stone', dots: ['#e0a878', '#8a4a32', '#c8865a'], dotChance: 0.027, // Kiesel (map-mine-pebble-a/b/c); Spieltest Mensch 04.12.: Boden ruhig (war 0.19, dann 0.08)
        pineShare: 0,
        rock: ['#b86a48', '#e8a878'], cliff: ['#e8a878', '#b86a48', '#e8a878', '#844032', '#844032'],
        stone: ['#e0b08a', '#c08060', '#8a5040'],
        // Wellenanzeige: Bronzegong im oberen Rand (Rahmen-px): Box, Scheibe [x, y, r], Zahl (Größe, Grundlinie, Kontur);
        // compact.box: Ausweichlage im Handy-Layout (oberer Rand liegt außerhalb des Bildschirms): linker Rand neben (0,0)
        gong: { box: [362, 2, 414, 48], disc: [388, 28, 17], number: 19, numberY: 35, outline: 3, compact: { box: [2, 52, 48, 98] } },
        // Farben der Szene (painted-mine.js), alle aus Tokens: map-mine-*, wood-*, ink, cream, gold*, stone-a
        mine: {
          ink: '#2b1a10', cream: '#fff3d2', gold: '#f2c14e', goldLight: '#ffe27a', goldA: '#ffd45a', goldB: '#e08a1c', horn: '#e3d2b0',
          base: '#c47a52', blot: ['#d68e5e', '#b0623f', '#cf9a68', '#a8583c', '#dba070'], strata: '#ffd8a8',
          pebble: ['#e0a878', '#8a4a32', '#c8865a'], crack: '#7a3a26', tuft: '#7a8a3a', moss: '#a26a3a',
          crystal: ['#5fd0c0', '#e0fff8'],
          gravel: ['#3a2e2c', '#8c7c74', '#5a4a46'], rail: '#3a3436', railShine: '#c9c3bd', wood: ['#6e4528', '#8a5a30', '#a0683c'],
          rock: ['#e8a878', '#b86a48', '#844032'], peak: '#f0c090', carved: ['#e0b08a', '#c08060', '#8a5040'],
          rune: '#c9a24a', vein: '#d8a860', eye: '#ffb347', flag: '#2f6f8a',
          roof: ['#3f5a6a', '#5f7a8a'], roof2: ['#6a3a2a', '#8a5a40'], sun: '#ffcf7a', dusk: '#5a2a4a',
          smoke: ['#e8d8c8', '#a08070'], gong: '#d9903a', ember: '#ff9a3c',
          dwarf: { skin: '#f0b98a', cheek: '#e08a6a', boot: '#4a3a2c', belt: '#5a3a22', helm: '#9a979e', axe: '#b9bcc4',
            smock: ['#2f6f8a', '#5a3a6a', '#2f5a3a', '#8a6a2a', '#8a3a2e'], beard: ['#f0e0d0', '#c46a2a', '#8a5a30', '#f0e0b0', '#f0d090'] },
        },
      },
    },
  },
  // Küstenwache (B-298, grauer Weg, nur Testserver; Brief docs/design/briefs/kuestenwacht.md): Wasser oben (Zeilen 0-3)
  // und links (Spalten 0-3), nicht bebaubar. Zwei Wasserwege (Boote) laufen zu zwei Anlegestellen (docks) und gehen dort
  // in zwei getrennte Landwege zu zwei Stadttoren am rechten Rand über. Im Wasser sind Gegner nur für Türme ab
  // Türme mit hitsWater (nur Kanone) Ziel, Meteor und Kälteschock treffen sie nicht (boatWater, game.js inBoatWater).
  // landings: Schübe kommen paarweise in zufälliger Reihenfolge auf beiden Stegen, plus Zeitversatz bis jitter Sekunden
  // (aus seed und Welle, planLandings). Optik, Musik, Regal-Eintrag, Albtraum folgt (Teil B).
  coast: {
    curse: 'fog',
    name: 'Küstenwache',
    newEnemyScale: { wail: 0.5 }, // Klagegeist gedämpft (höchstens 1 je Welle), Mensch 19.12.
    horde: COAST_HORDE, // B-319
    // Hinweis im Spiel (main.js applyMapHints): steht an der Kanone im Bauring und erscheint beim Kartenstart
    towerHint: { cannon: 'Trifft als einziger Turm Boote im Wasser, mit 20 % mehr Schaden.' },
    startHint: 'Boote im Wasser trifft nur die Kanone (+20 % Schaden). Baue sie an der Küste.',
    waypoints: COAST_PATHS[0],
    extraPaths: [COAST_PATHS[1]],
    gates: [[16, 5], [16, 12]], // Stadttore am Stadtrand (nur Markierung), 7 Zeilen auseinander
    docks: [[12, 4], [4, 11]], // erste Landkachel je Weg (Steg)
    water: COAST_WATER,
    sea: COAST_SEA, // Boote fahren auf den Meer-Kacheln (inBoatWater); Weg-Kacheln darin sind Wasserweg
    boatWater: true,
    city: [16, 0, 19, 13], // Vorstadt: ganzer rechter Rand (Spalten c0..c1, Zeilen r0..r1), bebaubar außer Weg und Hindernisse; die Tore liegen an ihrem Rand (Spalte 16)
    flagTiles: [], // Wellenanzeige als Schiffsglocke am Holzgalgen im oberen Rand (theme.painted.gong), keine Fahne
    theme: { painted: { scene: 'coast',
      // Wellenanzeige (Bauvorlage Abschnitt Wellenanzeige, Rahmen-px wie beim Bergwerk-Gong): Galgen steckt in der Szene, die Scheibe ist leer
      gong: { box: [562, 1, 610, 49], disc: [586, 32, 14], number: 17, numberY: 38, outline: 3, compact: { box: [1, 52, 49, 100] } },
      gongColors: { ink: '#2b1a10', cream: '#fff3d2', gold: '#f2c14e', wood: ['#7a4520', '#a4672f', '#c88a4c'], gong: '#c88a4c' }, // ink, cream, gold, wood-b, wood-a, wood-fig-a
      ground: ['#adbd52', '#7f9a3a', '#4b5c24'] } }, // Szene src/scenes/coast-scene.js; ground nur Rückfall (map-dusk-grass-light, -grass, -tuft)
    // drei Felsen an der Küste, dazu 9 Platzhalter für Häuser in der Vorstadt (Spalten 16 bis 19, locker verteilt, nicht an den Toren);
    // Ausnahme von der Regel "2 bis 4 Hindernisse": Karten mit city (Test game.test.js B-103)
    obstacles: [[7, 5], [15, 10], [6, 13], [17, 1], [19, 2], [16, 3], [18, 7], [16, 8], [19, 9], [17, 10], [16, 13], [18, 0]],
    landings: { seed: 298, jitter: 3 },
    nightmareObstacles: [[9, 5], [5, 9], [13, 10], [9, 12]], // B-299 Geisterflotte (Mensch 06.12. freigegeben): Geisterwrack, Grabstein, Anker, Irrlichtfels; nur Albtraum, nie auf Weg, Wasserweg oder Steg
    nightmareSpeed: 1.27, // B-299 (Mensch 06.12.: Albtraum "etwas schneller", ca. 0,7): Gegner-Tempo mal 1,27 (0,55 -> ca. 0,70); nur Albtraum
    // Startwert (Messung 06.12., dt 1/30): Fast die Hälfte des Wegs ist Wasser, dort trifft nur die Kanone, deshalb viel langsamer
    // als Zwei Fronten (0,9). Bei 0,6 gewinnt goldSearch (normal) ohne Lebensverlust, das einfache perfectRun verliert 8 Leben;
    // bei 0,5 gewinnt der Aufrüst-Test ohne Fähigkeiten mit vollen Leben (zu leicht); 0,55 erfüllt alle Balancing-Tests.
    // Der Spieltest des Menschen ist der Maßstab.
    modifiers: { enemySpeed: 0.55 },
  },
  // Manta Bay: zweite Grand-Prix-Strecke, öffnet nach 6 gewonnenen Orten (Mensch 13.12.).
  // Lange Startgerade mit Boxengasse (darunter Lagune, später mit Manta-Dach), enge Haarnadel, zwei Schikanen;
  // das Kiesbett liegt auf den stärksten Turmplätzen und ist hier bebaubar (gravelBuildable, Mensch 13.12.).
  manta: {
    curse: 'heat',
    name: 'Manta Bay',
    newEnemyScale: { wail: 0.5 }, // Klagegeist gedämpft (höchstens 1 je Welle), Mensch 19.12.
    horde: MANTA_HORDE, // B-319
    waypoints: [[-1, 8], [7, 8], [7, 1], [9, 1], [9, 8], [12, 8], [12, 7], [14, 7], [14, 8], [16, 8], [16, 4], [17, 4], [17, -1]],
    pit: MANTA_PIT,
    // Kacheln folgen der gemalten Szene (painted-manta.js): Tribünen, Palmen, Felsen, Reifen, Boxengasse
    obstacles: [[5, 0], [6, 0], [14, 0], [15, 0], [19, 0], [1, 1], [2, 1], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3], [3, 3], [5, 1], [10, 1], [11, 1], [13, 2], [10, 3], [11, 3], [13, 3], [14, 3], [10, 4], [11, 4], [10, 5], [11, 5], [19, 5], [3, 6], [4, 6], [5, 6], [6, 6], [10, 6], [11, 6], [3, 7], [4, 7], [5, 7], [6, 7], [10, 7], [11, 7], [1, 9], [2, 9], [3, 9], [4, 9], [5, 9], [10, 9], [11, 9], [12, 9], [13, 9], [0, 10], [1, 10], [2, 10], [3, 10], [4, 10], [5, 10], [10, 10], [11, 10], [12, 10], [13, 10], [10, 11], [11, 11], [12, 11], [13, 11], [15, 11], [16, 11], [15, 12], [17, 12], [8, 13], [14, 13], [17, 13], [18, 13]],
    obstacleReason: 'Hier ist kein Platz (Tribüne, Palmen, Felsen, Fahrerlager oder Boxengasse)',
    gravel: [[7, 0], [8, 0], [9, 0], [6, 1], [6, 2], [10, 2], [8, 7], [17, 7], [8, 8], [17, 8], [9, 9], [15, 9], [16, 9]],
    water: [[1, 0], [2, 0], [3, 0], [4, 0], [0, 11], [1, 11], [2, 11], [3, 11], [4, 11], [5, 11], [6, 11], [0, 12], [1, 12], [2, 12], [3, 12], [4, 12], [5, 12], [6, 12], [7, 12], [0, 13], [1, 13], [2, 13], [3, 13], [4, 13], [5, 13], [6, 13], [7, 13]],
    modifiers: { enemySpeed: 1.25 }, // wie der Grand-Prix-Ring
    greyPath: '#5a5e68', // Weg asphaltgrau, bis das gemalte Bild geladen ist
    gravelBuildable: true, // Kiesbett ist nur Optik, Türme dürfen darauf
    flagTiles: [[0, 9]], // Wellenfahne unter dem Eingang (liegt in der Boxengasse)
  },
  caravan: {
    name: 'Karawanenrast',
    waypoints: [[-1, 12], [3, 12], [3, 2], [7, 2], [7, 9], [12, 9], [12, 4], [17, 4], [17, 14]],
    obstacles: [
      [9, 11], [10, 11], [11, 11], [9, 12], [10, 12], // Oase
      [13, 7], [14, 6], [14, 7], [15, 6], [15, 7], [13, 8], [14, 8], [15, 8], [16, 8], // Steinhand
      [14, 5], [15, 5], // Fingerspitzen der Steinhand (Mensch 20.12.)
      [13, 6], [16, 6], [16, 7], // Steinhand, größer (Entwurf Runde 2)
      [14, 9], [15, 9], [14, 10], [15, 10], [15, 11], // Unterarm der Steinhand
      [5, 7], [6, 7], [5, 8], [6, 8], // Riesenkrug
      [18, 1], [19, 1], [18, 2], [19, 2], // Krebspanzer
      [18, 12], [19, 12], [18, 13], [19, 13], // gestürzte Riesensäule
      [9, 1], [10, 1], [9, 2], [10, 2], // Händlerzelt
      [0, 9], [1, 9], [0, 10], [1, 10], // Riesentreppe
      [0, 5], [1, 5], [0, 6], [1, 6], // Karawanenlager
      [5, 4], [5, 5], // Felsbogen
      [19, 8], [19, 9], // Obelisk
    ],
    obstacleReason: 'Hier steht ein Fels, ein Zelt oder ein Bau der Riesen (Oase, Steinhand, Obelisk)',
    curse: 'heat', // B-394: Fluch im Albtraum (CURSES), Werte ungetestet (Spieltest des Menschen)
    world: 'alte-welt', // gehört nicht zum Lindenreich: kein Kapitel, nicht in WORLD_ROUTE (OLD_WORLD_ROUTE)
    horde: CARAVAN_HORDE, // B-387 (Werte ungetestet)
    // Besetzung Akt III: diese Typen kommen hier nicht vor, Medusa ersetzt die Nekromantin;
    // looks = Aussehen und Name je Typ (ENEMY_LOOKS), Werte gleich.
    typeHp: { shielded: 1.8 }, // Spieltest Mensch 23.12.: Amazonen waren zu stark, 1,8-fache Leben (162 Basis), nur beim Spawn (HP-Band unverändert)
    refillEnemies: ['beetle'], // kommen nicht; anders als excludeEnemies bleibt ihr Leben im HP-Band, andere füllen auf
    excludeEnemies: ['healer', 'mage', 'wisp', 'wail', 'skeleton', 'necro', 'digger'],
    bossSwap: { necro: 'medusa' },
    looks: { grunt: 'hoplit', runner: 'zentaur', tank: 'golem', shielded: 'amazone', boss: 'zyklop' },
    words: [['Schildträgern', 'Amazonen']], // Turm-Tooltips
    flagTiles: [[0, 13]], // Wellenfahne unter dem Eingang ragt über die Kachel ins Feld: nicht bebaubar (Test: flagTilesOf)
    // B-387: gemalte Szene src/scenes/caravan-scene.js (Boden, Weg, Bauten), Bewegung src/painted-caravan.js;
    // die Palette hier ist nur Rückfall
    theme: {
      painted: {
        scene: 'caravan', noCastle: true, flagSide: 'below', // Fahne unter dem Eingang, oben steht die Riesentreppe
        ground: ['#f5b565', '#e8954d', '#c9733a'], mottle: [0.07, 0.04, 0.04], mottleOpacity: 0.6, lit: [1, 0.88, 0.58], litOpacity: 0.16,
        sun: ['#ffe08a', '#ffb070'], grainOpacity: 0.14,
        path: ['#46261a', '#64361f', '#80452a', '#985734', '#b57648'], pathDots: ['#b57648', '#46261a'],
        dotKind: 'stone', dots: ['#c9733a', '#f5b565', '#b57648'], dotChance: 0.2,
        pineShare: 0, leafy: 'bare', pine: ['#5d8a3a', '#3f6a30', '#8fb04a', '#5d8a3a'], trunk: ['#80452a', '#46261a'], fruit: null,
        rock: ['#d98a58', '#f2b887'], cliff: ['#d98a58', '#f2b887', '#9c5a62', '#7a4472', '#46261a'],
        stone: ['#f6e8cd', '#c7ad88', '#a78a86'], bridge: ['#c7ad88', '#a78a86', '#7a5f66', '#46261a'],
      },
    },
    noNightmare: true,
  },
};
// Akt III, Karte 2 (Brief akt-3.md): Kreuzweg. Zwei Eingänge (oben, links), beide Wege laufen zwischen den
// Füßen einer Riesenstatue gemeinsam (Zeile 6) und trennen sich über Kreuz (Ausgänge unten und rechts).
MAPS.giants = {
  name: 'Straße der Riesen',
  waypoints: [[3, -1], [3, 3], [7, 3], [7, 6], [13, 6], [13, 11], [17, 11], [17, 14]],
  extraPaths: [[[-1, 11], [3, 11], [3, 9], [7, 9], [7, 6], [13, 6], [13, 2], [17, 2], [17, 5], [20, 5]]],
  obstacles: [
    [9, 0], [10, 0], [11, 0], [9, 1], [10, 1], [11, 1], [9, 2], [10, 2], [11, 2], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4], [8, 5], [9, 5], [10, 5], [11, 5], [12, 5], // rechter Riesenfuß (Bein läuft aus dem Bild)
    [0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2], [0, 3], [1, 3], [2, 3], [0, 4], [1, 4], [2, 4], [0, 5], [1, 5], [2, 5], // linker Riesenfuß (Bein läuft aus dem Bild)
    [18, 0], [19, 0], [18, 1], [19, 1], // Riesentreppe mit Säulenstümpfen
    [4, 12], [5, 12], [4, 13], [5, 13], // Riesenkelch mit ausgelaufenem Wasser
    [14, 3], [15, 3], [14, 4], [15, 4], // alter Olivenbaum
    [10, 10], [11, 10], [10, 11], [11, 11], // junger Olivenbaum
    [9, 12], [10, 12], [11, 12], [12, 12], [9, 13], [10, 13], [11, 13], [12, 13], // liegende Säule
    [0, 6], [1, 6], [2, 6], [0, 7], [1, 7], [2, 7], [0, 8], [1, 8], [2, 8], // gestürzter Steinkopf
    [15, 7], [16, 7], [15, 8], [16, 8], // Riesenschild
  ],
  obstacleReason: 'Hier stehen die Füße des Riesen, liegen Trümmer oder steht ein Olivenbaum',
  // gemalte Szene src/scenes/giants-scene.js (Boden, Weg, Bauten, Pfosten an Ein- und Ausgängen), Bewegung
  // src/painted-giants.js; noFlag: keine Wellenfahne (der Entwurf hat eigene Pfosten, Wellenstart über den Knopf)
  theme: { painted: { scene: 'giants', noCastle: true, noFlag: true } },
  flagTiles: [], // ohne Fahne ist keine Kachel dafür gesperrt
  world: 'alte-welt',
  noNightmare: true,
  // Besetzung wie auf der Karawanenrast (Akt III), Talos kommt über die Horde dazu
  ...Object.fromEntries(['typeHp', 'refillEnemies', 'excludeEnemies', 'bossSwap', 'looks', 'words'].map((k) => [k, MAPS.caravan[k]])),
  horde: GIANTS_HORDE,
  // Spieltest des Menschen 23.12.: zu wenig Geld und etwas zu schwer, darum zweimal mehr Kopfgeld; Startgold bleibt wie überall
  modifiers: { rewardFactor: 1.4 },
};
// B-398 Akt III, Karte 3 (Brief docs/design/briefs/versunkene-hallen.md): zwei Stege, zwei kippbare Götterschalen.
const HALLS_LAGOON = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [0, 12], [1, 12], [0, 13], [1, 13], [2, 13],
  ...[17, 18, 19].flatMap((c) => [0, 1, 2, 11, 12, 13].map((r) => [c, r])),
  ...[6, 7, 8, 9, 10, 11].flatMap((c) => [[c, 6], [c, 7]])];
// Götterschalen (B-398): lane = Weg des Stegs, tile/size = antippbare Fläche der Figur (Kacheln, nicht bebaubar),
// from/to = Kacheln, zwischen denen der Steg allein läuft (nur dort wird gespült), aim = Stegkachel unter dem Guss
const HALLS_BOWLS = [
  { name: 'Obere Schale', lane: 0, tile: [9, 0], size: [3, 2], from: [3, 6], to: [15, 6], aim: [10, 4], color: '#f2c14e' },
  { name: 'Untere Schale', lane: 1, tile: [9, 12], size: [3, 2], from: [3, 6], to: [15, 6], aim: [10, 9], color: '#c9562f' },
];
MAPS.hallen = {
  name: 'Versunkene Hallen',
  waypoints: [[-1, 6], [3, 6], [3, 2], [8, 2], [8, 4], [12, 4], [12, 2], [15, 2], [15, 6], [20, 6]],
  extraPaths: [[[-1, 6], [3, 6], [3, 11], [8, 11], [8, 9], [12, 9], [12, 11], [15, 11], [15, 6], [20, 6]]],
  alternateLanes: true, // gemeinsamer Eingang: die Horde teilt sich abwechselnd
  bowls: HALLS_BOWLS,
  water: HALLS_LAGOON,
  obstacles: [
    ...HALLS_BOWLS.flatMap(({ tile: [c, r], size: [w, h] }) => Array.from({ length: w * h }, (_, i) => [c + (i % w), r + Math.floor(i / w)])),
    // Mensch 24.12.: links am Eingang gesperrt (Mondschrein, Einbruch), sonst reicht der Bau zu Beginn für den Sieg
    ...[4, 5, 7, 8, 9, 10].flatMap((r) => [0, 1, 2].map((c) => [c, r])),
  ],
  obstacleReason: 'Hier stehen die Götterfiguren oder Trümmer im Gebäude',
  flagTiles: [],
  world: 'alte-welt',
  noNightmare: true,
  ...Object.fromEntries(['typeHp', 'refillEnemies', 'excludeEnemies', 'bossSwap', 'looks', 'words'].map((k) => [k, MAPS.caravan[k]])),
  horde: HALLS_HORDE,
  modifiers: { rewardFactor: 1.4 }, // wie Straße der Riesen
  // gemalte Szene src/scenes/hallen-scene.js, Wächter, Guss und Mystik src/painted-hallen.js; keine Burg, keine Wellenfahne
  theme: { painted: { scene: 'hallen', noCastle: true, noFlag: true } },
};
// B-399 Akt III, Der Windkreis (Runenhain, Anemors Prüfung). Ein Eingang, ein Ziel, zwei
// spiegelgleiche Ringhälften: Der Wind gibt an jeder Weggabel die Seite vor (WIND, game.js). Werte ungetestet (Spieltest).
// Wellen wie auf den anderen Karten der Alten Welt, mit den Harpyien als Anemors Wesen.
const WIND_HORDE = {
  focus: 'harpy',
  formation: ['swarm', 'rearguard', 'squads'],
  traits: CARAVAN_HORDE.traits,
  normal: { ...CARAVAN_HORDE.normal, atLeast: { ...CARAVAN_HORDE.normal.atLeast, harpy: 6 } },
  pool: [
    { home: 7, name: 'Windläufer', icon: 'runner', tip: 'Zentauren spüren keinen Frost: Blitz und Pfeile.', factors: { grunt: 0.2, runner: 2, tank: 0.5 }, atLeast: { runner: 32, harpy: 6 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 11, name: 'Wirbelherde', icon: 'minotaur', tip: 'Minotauren stürmen getroffen los: Frost bremst.', factors: { grunt: 0.2, runner: 0.2, tank: 0.5 }, atLeast: { minotaur: 22, harpy: 8 }, fill: ['minotaur'], trim: ['grunt', 'runner', 'tank'] },
    { home: 14, name: 'Harpyiensturm', icon: 'harpy', tip: 'Harpyien fliegen: Kanonen treffen sie nicht.', factors: { grunt: 0.1, runner: 0.2, tank: 0.3 }, atLeast: { harpy: 40 }, fill: ['harpy'], trim: ['grunt', 'runner', 'tank'] },
    { home: 18, name: 'Steinmarsch', icon: 'tank', tip: 'Scharfschützen treffen Golems härter.', factors: { grunt: 0.1, runner: 0.2, tank: 1.4 }, atLeast: { tank: 11, harpy: 11 }, fill: ['tank', 'harpy'], trim: ['grunt', 'runner'] },
    { home: 11, name: 'Kreiswache', icon: 'shielded', tip: TIP.hardShields, factors: { grunt: 0.2, runner: 0.25, tank: 0.5, shielded: 9.4 }, atLeast: { shielded: 24, harpy: 8 }, fill: ['tank', 'runner', 'grunt'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Morgenschwingen', icon: 'bat', tip: TIP.flyers, factors: { grunt: 0.2, runner: 0.25, bat: 5 }, atLeast: { bat: 30, harpy: 8 }, fill: ['bat', 'tank'], trim: ['grunt', 'runner'] },
  ],
};
// Windwechsel (ungetestet: Spieltest des Menschen). Anemor dreht den Wind selbst, der Spieler muss beide Seiten verteidigen
// (Mensch 25.12.). plan: ab Welle from gelten die Drehzeiten at (s Spielzeit nach Wellenstart, 0 = beim Start der Welle).
// warn = Ansage so viele Sekunden vor dem Dreh, fill = in dieser Zeit davor leuchten die sechs Runen nacheinander auf
export const WIND = {
  plan: [{ from: 3, at: [0] }, { from: 9, at: [12] }, { from: 15, at: [8, 20] }],
  warn: 3,
  fill: 12,
};
MAPS.windkreis = {
  name: 'Der Windkreis',
  // Weg A (oben herum) und Weg B (unten herum); Wind A = waypoints, Wind B = extraPaths
  waypoints: [[-1, 7], [3, 7], [3, 1], [16, 1], [16, 7], [13, 7], [13, 10], [6, 10], [6, 7], [8, 7]],
  extraPaths: [[[-1, 7], [3, 7], [3, 13], [16, 13], [16, 7], [13, 7], [13, 4], [6, 4], [6, 7], [8, 7]]],
  // forks = Weggabeln (Wegkacheln), split = Ende der ersten Ringhälfte auf beiden Wegen.
  wind: { forks: [[3, 7], [13, 7]], split: [16, 7] },
  // Gesperrte Kacheln aus docs/design/export/windkreis/r3/hindernisse.json
  obstacles: [
    [9, 5], [10, 5], [9, 6], [10, 6], [9, 7], [10, 7], [9, 8], [10, 8], [9, 9], [10, 9], // Windstein (schwebender Stein)
    [6, 2], [6, 3], // Kreisstein hinten links
    [13, 2], [13, 3], // Kreisstein hinten rechts
    [4, 5], [4, 6], [4, 7], // Kreisstein Mitte links
    [15, 5], [15, 6], // Kreisstein Mitte rechts
    [6, 11], [6, 12], // Kreisstein vorn links
    [13, 11], [13, 12], // Kreisstein vorn rechts
    [0, 5], [1, 5], [0, 6], [1, 6], // Säulen am Eingang
    [2, 5], [2, 6], [4, 8], [5, 8], // Buschgruppe am Eingang
    [0, 8], [1, 8], [2, 8], [0, 9], [1, 9], [2, 9], // Zypressenhain am Eingang
    [0, 12], [1, 12], [2, 12], [0, 13], [1, 13], [2, 13], // Umgestürzter Steinriese
    [0, 0], [1, 0], [0, 1], [1, 1], // Haine oben links
    [17, 0], [18, 0], [19, 0], [18, 1], [19, 1], [18, 2], [19, 2], [19, 3], // Berghang oben rechts
    [18, 5], [19, 5], [18, 6], [19, 6], // Zypressen rechts Mitte
    [17, 9], [18, 9], // Reisezelte
    [18, 11], [19, 11], [17, 12], [18, 12], [19, 12], // Zypressenhain rechts unten
  ],
  obstacleReason: 'Hier steht ein Runenstein, ein Baum oder ein Fels',
  flagTiles: [],
  world: 'alte-welt',
  noNightmare: true,
  ...Object.fromEntries(['typeHp', 'refillEnemies', 'excludeEnemies', 'bossSwap', 'looks', 'words'].map((k) => [k, MAPS.caravan[k]])),
  horde: WIND_HORDE,
  modifiers: { rewardFactor: 1.4 }, // wie Straße der Riesen und Versunkene Hallen
  // gemalte Szene src/scenes/windkreis-scene.js, Steine, Wind und Mystik src/painted-windkreis.js; keine Burg, keine Fahne
  theme: { painted: { scene: 'windkreis', noCastle: true, noFlag: true, loading: '#4a8080', ground: ['#4a8080', '#5b958e', '#32616e'] } }, // loading/ground: Hangfarben, bis das Bild da ist
};
// B-399 Akt III, Finale am Götterberg (bisher nur Testseite): ein langer Weg zum Lichttor, hinter dem Orogas klopft.
// Wellen aus allen Sagenwesen des Akts, Zerberus als Schwerpunkt (Werte ungetestet, Spieltest des Menschen).
const OROGAS_HORDE = {
  focus: 'cerberus',
  formation: ['squads', 'rearguard', 'swarm'],
  traits: CARAVAN_HORDE.traits,
  normal: { ...CARAVAN_HORDE.normal, atLeast: { ...CARAVAN_HORDE.normal.atLeast, cerberus: 3, hydra: 2, talos: 1, harpy: 4 } },
  pool: [
    { home: 7, name: 'Götterboten', icon: 'runner', tip: 'Zentauren spüren keinen Frost: Blitz und Pfeile.', factors: { grunt: 0.2, runner: 2, tank: 0.5 }, atLeast: { runner: 30, harpy: 8, cerberus: 3 }, fill: ['runner', 'tank'], trim: ['grunt', 'tank'] },
    { home: 11, name: 'Höllenrudel', icon: 'cerberus', tip: 'Zerberus wird schneller, wenn Köpfe fallen: Frost!', factors: { grunt: 0.2, runner: 0.2, tank: 0.4 }, atLeast: { cerberus: 18, minotaur: 6 }, fill: ['cerberus'], trim: ['grunt', 'runner', 'tank'] },
    { home: 14, name: 'Sagenzug', icon: 'hydra', tip: 'Gift stoppt die Heilung der Hydra.', factors: { grunt: 0.1, runner: 0.2, tank: 0.4 }, atLeast: { hydra: 7, talos: 4, cerberus: 6, harpy: 12, minotaur: 8 }, fill: ['hydra', 'harpy'], trim: ['grunt', 'runner', 'tank'] },
    { home: 18, name: 'Sturm auf das Tor', icon: 'talos', tip: 'Scharfschützen treffen Talos und Golems hart.', factors: { grunt: 0.1, runner: 0.4, tank: 0.8 }, atLeast: { talos: 6, hydra: 5, cerberus: 8, minotaur: 10 }, fill: ['cerberus', 'talos'], trim: ['grunt', 'runner'] },
    { home: 11, name: 'Torwache', icon: 'shielded', tip: TIP.hardShields, factors: { grunt: 0.2, runner: 0.25, tank: 0.5, shielded: 9.4 }, atLeast: { shielded: 24, cerberus: 4 }, fill: ['tank', 'runner', 'grunt'], trim: ['grunt', 'runner', 'tank'] },
    { home: 11, name: 'Himmelsschwarm', icon: 'harpy', tip: TIP.flyers, factors: { grunt: 0.2, runner: 0.25, bat: 4 }, atLeast: { bat: 24, harpy: 20 }, fill: ['harpy', 'bat'], trim: ['grunt', 'runner'] },
  ],
};
const OROGAS = {
  name: 'Orogas klopft',
  waypoints: [[2, -1], [2, 5], [5, 5], [5, 2], [10, 2], [10, 6], [7, 6], [7, 9], [3, 9], [3, 12], [12, 12], [12, 8], [15, 8], [15, 6], [17, 6]],
  // Gesperrte Kacheln aus docs/design/export/orogas-klopft/r3/hindernisse.json
  obstacles: [
    [18, 0], [19, 0], [18, 1], [19, 1], [18, 2], [19, 2], [18, 3], [19, 3], [18, 4], [19, 4], [18, 5], [19, 5], [18, 6], [19, 6], [18, 7], [19, 7], [18, 8], [19, 8], [18, 9], [19, 9], [17, 0], [17, 1], [17, 2], [17, 3], [17, 4], [17, 5], [17, 7], [17, 8], [17, 9], // Lichttor mit Berg und Treppe
    [16, 0], [16, 1], [16, 2], // Fuß des Berges links vom Tor
    [3, 0], [4, 0], [3, 1], [4, 1], [3, 2], [4, 2], [3, 3], [4, 3], // Tempelrest am Eingang
    [0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2], // Zypressen und Olivenbaum am Eingang
    [6, 0], [7, 0], [8, 0], [9, 0], [6, 1], [7, 1], [8, 1], [9, 1], // Liegende Saeule oben
    [0, 7], [1, 7], [0, 8], [1, 8], [0, 9], [1, 9], // Herabgestuerzter Tempelfluegel
    [6, 10], [7, 10], [8, 10], [9, 10], [6, 11], [7, 11], [8, 11], [9, 11], // Zerfallene Saeule (Trommeln) unten
    [14, 10], [15, 10], [16, 10], [14, 11], [15, 11], [16, 11], [14, 12], [15, 12], [16, 12], // Der sechste Stuhl
    [0, 12], [1, 12], [0, 13], [1, 13], // Reiselager
  ],
  obstacleReason: 'Hier stehen das Tor, Felsen oder Trümmer',
  // Das Lichttor (Kacheln): at = Schwelle, von der die Klopfwelle ausgeht; area = antippbare Fläche [x0, y0, x1, y1]
  knock: { at: [20.2, 6.15], area: [17, -1.25, 23.15, 6.25] },
  flagTiles: [],
  world: 'alte-welt',
  noNightmare: true,
  ...Object.fromEntries(['typeHp', 'refillEnemies', 'excludeEnemies', 'bossSwap', 'looks', 'words'].map((k) => [k, MAPS.caravan[k]])),
  horde: OROGAS_HORDE,
  // Die Horde rennt hier schneller (MAP_INFO sagt es vorher an), Kopfgeld wie bei den Nachbarn
  modifiers: { enemySpeed: 1.2, rewardFactor: 1.4 },
  // gemalte Szene src/scenes/orogas-scene.js, Tor, Riegel, Orogas und Klopfwelle src/painted-orogas.js
  theme: { painted: { scene: 'orogas', noCastle: true, noFlag: true, loading: '#c6b7da', ground: ['#c6b7da', '#d8cce8', '#a895c5'] } },
};
// Probestrecken zum Spielen: nur die Testseite hängt sie an MAPS (kein Menü, keine Weltkarte, kein Fortschritt).
// Eigene Horden je Akt-III-Karte (Mensch 25.12.: neue Gegner und spannende Trupps; Werte ungetestet, Spieltest des Menschen).
// Die Lebenssumme je Welle hält HORDE.hpBand, es ändert sich die Mischung.
const P3 = (home, name, icon, tip, factors, atLeast, fill, trim = ['grunt', 'runner', 'tank']) => ({ home, name, icon, tip, factors: { grunt: 0.15, runner: 0.2, tank: 0.5, ...factors }, atLeast, fill, trim });
const TIP3 = {
  heal: 'Priesterinnen heilen: Gift bremst das.',
  seer: 'Orakel schützt mit Schilden: Blitz hilft.',
  hound: 'Weniger Köpfe, mehr Tempo: Frost!',
  air: 'Harpyien fliegen: Kanonen treffen sie nicht.',
  talos: 'Talos eilt mit geplatzter Ferse: Frost bereit!',
  wisp: TIP.wisps,
};
const akt3Horde = (focus, formation, atLeast, pool) => ({
  focus, formation,
  traits: { runner: { frostproof: true }, shielded: { frostproof: true, blastResist: 0.5 } },
  normal: { factors: { grunt: 0.55, runner: 1.4, tank: 0.85 }, atLeast, fill: ['minotaur', 'runner', 'tank'], trim: ['grunt', 'tank'] },
  pool,
});
export const RUNENTORE_HORDE = akt3Horde('healer', ['squads', 'rearguard', 'zebra'], { minotaur: 4, harpy: 8, healer: 6 }, [
  P3(7, 'Torspringer', 'runner', 'Zentauren spüren keinen Frost: Blitz und Pfeile.', { runner: 2 }, { runner: 30, harpy: 8 }, ['runner', 'harpy']),
  P3(11, 'Heilerzug', 'healer', TIP3.heal, { tank: 0.9, healer: 3 }, { healer: 12, tank: 4 }, ['healer', 'tank', 'grunt']),
  P3(14, 'Torharpyien', 'harpy', TIP3.air, {}, { harpy: 40 }, ['harpy']),
  P3(18, 'Eherner Sprung', 'talos', TIP3.talos, { tank: 0.6 }, { talos: 8, healer: 8 }, ['talos', 'healer']),
  P3(11, 'Sprungherde', 'minotaur', 'Minotauren stürmen getroffen los: Frost bremst.', {}, { minotaur: 22, harpy: 8 }, ['minotaur']),
  P3(11, 'Amazonenflug', 'shielded', 'Blitz bricht Schilde, dann wirken Kanonen.', { shielded: 8 }, { shielded: 20, harpy: 12 }, ['harpy', 'runner']),
]);
export const MONDSPIEGEL_HORDE = akt3Horde('mage', ['zebra', 'rearguard', 'squads'], { cerberus: 3, harpy: 6, mage: 6 }, [
  P3(7, 'Nachtläufer', 'runner', 'Zentauren spüren keinen Frost: Blitz und Pfeile.', { runner: 2 }, { runner: 30, cerberus: 3 }, ['runner', 'tank']),
  P3(11, 'Schleierpriester', 'mage', TIP3.seer, { tank: 0.8, mage: 2.5 }, { mage: 12, tank: 4 }, ['mage', 'tank', 'grunt']),
  P3(14, 'Höllenhunde', 'cerberus', TIP3.hound, {}, { cerberus: 10 }, ['cerberus']),
  P3(18, 'Mondschatten', 'cerberus', TIP3.seer, { tank: 0.6 }, { cerberus: 10, mage: 10, harpy: 10 }, ['cerberus', 'harpy']),
  P3(11, 'Mondlichter', 'wisp', TIP3.wisp, { mage: 2 }, { wisp: 20 }, ['wisp', 'cerberus']),
  P3(11, 'Nachtflug', 'bat', 'Kanone und Frost treffen keine Flieger.', { bat: 4 }, { bat: 24, harpy: 16 }, ['bat', 'harpy']),
]);
export const DREI_TORE_HORDE = akt3Horde('cerberus', ['swarm', 'zebra', 'squads'], { minotaur: 4, cerberus: 4, healer: 3, mage: 3 }, [
  P3(7, 'Torläufer', 'runner', 'Zentauren spüren keinen Frost: Blitz und Pfeile.', { runner: 2 }, { runner: 30, cerberus: 4 }, ['runner', 'tank']),
  P3(11, 'Prophetenchor', 'mage', TIP3.seer, { tank: 0.7, mage: 2, healer: 2 }, { mage: 8, healer: 8 }, ['mage', 'healer', 'tank']),
  P3(14, 'Dreiköpfige Meute', 'cerberus', TIP3.hound, { grunt: 0.1 }, { cerberus: 11 }, ['cerberus']),
  P3(18, 'Zug der Prophezeiung', 'talos', TIP3.heal, { tank: 0.8 }, { talos: 6, cerberus: 8, healer: 10 }, ['talos', 'cerberus', 'healer']),
  P3(11, 'Amazonenwall', 'shielded', 'Blitz bricht Schilde, dann wirken Kanonen.', { shielded: 9 }, { shielded: 24, healer: 6 }, ['tank', 'runner', 'grunt']),
  P3(11, 'Orakelvögel', 'bat', 'Kanone und Frost treffen keine Flieger.', { bat: 5 }, { bat: 30, harpy: 10 }, ['bat', 'harpy']),
]);
// Besetzung dieser Karten: die Priester von Akt III kommen dazu
export const akt3Cast = (extra) => ({
  excludeEnemies: ['healer', 'mage', 'wisp', 'wail', 'skeleton', 'necro', 'digger'].filter((type) => !extra.includes(type)),
  looks: { ...MAPS.caravan.looks, healer: 'heilpriesterin', mage: 'orakel' },
});
MAPS.orogas = OROGAS; // live (Mensch 25.12.)
export const DRAFT_MAPS = {}; // src/maps/index.js hängt unfertige Kartenmodule an
// Deckkraft durchscheinender Schüsse (p.ghost, Echo)
export const GHOST_SHOT_ALPHA = 0.45;
// Götterschalen (B-398, ungetestet: Spieltest des Menschen). push = Rückspülweite (Kacheln), bossFactor = Anteil davon bei
// Bossen, recharge = Ladezeit je Schale (s Spielzeit, nur während einer Welle), duration = Lauf des Schwalls über den Steg (s),
// carrySpeed = Tempo, mit dem ein erfasster Gegner zurückgetragen wird (Kacheln/s)
export const BOWL = { push: 4, damageShare: 0.05, bossFactor: 0.25, recharge: 35, duration: 1, carrySpeed: 10 };
// Orogas klopft (B-399, ungetestet: Spieltest des Menschen). Nach je riegelEvery geschafften Wellen fällt einer von
// riegel Riegeln. stun = Stolperdauer (s) bei allen Riegeln bzw. offenem Tor, reach = Reichweite der Welle ab der Schwelle
// (Kacheln: halbes Feld bis ganze Karte), beide steigen je Riegel gleichmäßig. travel = Lauf der Welle (s), recharge =
// Ladezeit (s Spielzeit, nur während einer Welle), bossFactor = Anteil der Stolperdauer bei Bossen
export const KNOCK = { riegel: 5, riegelEvery: 4, stun: [1, 2], reach: [10, 22], travel: 1, recharge: 30, bossFactor: 0.25 };
// Orogas klopft (nur Optik, aus orogas-klopft-motion.json): Bewegung über der gemalten Szene (src/painted-orogas.js).
// Zeiten s, Strecken Rahmen-px, Winkel Grad. Paare [a, b] = von/nach bzw. kleinster/größter Wert.
export const OROGAS_MOTION = {
  gate: [858, 296], // Fuß des Tors: Drehpunkt der Beule
  banner: { period: 1.7, squeeze: 0.82, skew: 5 },
  glint: { period: 4.6 },
  cloud: { period: 26, way: 56, lift: 3 },
  float: { period: 4.2, lift: 9, hop: 14 },
  lamp: { period: 1.4, alpha: [0.55, 1], glows: [[22, '#ffd469', 0.3], [11, '#fff0b0', 0.4]] },
  rays: { period: 6.5, alpha: [0.78, 1] },
  cracks: { period: 3.6, alpha: [0.6, 1] },
  blink: { period: 6.4, duration: 0.3 },
  // Leises Zittern des Tors (nur Bild): Ausschlag je Zahl der Riegel (0 = offen)
  tremble: { period: 3.6, shift: [0, 3.2, 2.6, 2, 1.5, 1], dust: [1, 4, 3] },
  bulge: { duration: 0.7, shift: 6 },
  debris: { duration: 2.2, stone: 1.2, delay: 0.05 },
  // Druckwelle: spans = Bogenlängen übereinander (weiche Enden), half = halber Bogen um die Blickrichtung nach Westen,
  // bands = [Abstand zur Front (negativ = dahinter), Breite, Farbe, Deckkraft]: Bodenschatten, heller Saum, Staubschleier
  wave: {
    fade: 0.45, half: 108, spans: [1, 0.9, 0.78],
    bands: [[13, 14, '#6b578a', 0.09], [-86, 44, '#ffd469', 0.05], [-56, 40, '#ffd98a', 0.09], [-30, 32, '#ffe9a0', 0.14], [-12, 20, '#fff0c0', 0.24], [0, 7, '#fffaf0', 0.4]],
  },
  pebbles: { count: 44, hop: 14, duration: 0.55, scale: 1.2 }, // Goldkiesel, die die Welle anhebt
  ready: { period: 3.2, scale: [0.9, 1.15], alpha: [0.45, 1] },
  load: { radius: 23, width: 6, back: ['#2b1a10', 0.6], color: '#ffe08a' },
  motes: { life: 11, drift: [-70, -46], color: '#fff0b0', edge: '#d99a2b', edgeWidth: 0.7 },
  stumble: { duration: 1.1, tilt: 22, hop: 10, starLift: 9 },
  sprite: { step: 0.5, max: 3 },
};
// Der Windkreis (nur Optik, aus windkreis-motion.json): Bewegung über der gemalten Szene (src/painted-windkreis.js).
// Zeiten s, Strecken Rahmen-px, Winkel Grad. Paare [a, b] = von/nach bzw. kleinster/größter Wert. Die Drehzeiten stehen in WIND.
export const WIND_MOTION = {
  stone: { period: 4.6, lift: 4, liftBig: 6 },
  veil: { speed: 58, len: 140, width: 14, waveSpeed: 2.2, // wellePhaseJeS
    colors: { // [Farbe, Deckkraft] je Lage: aktiv und Ansage (geist)
      active: { outer: ['#64dcd0', 0.34], mid: ['#d8fff0', 0.42], core: ['#fff6a1', 0.88], thread: ['#d8fff0', 0.7], dust: ['#fff6a1', 0.95], head: ['#fff6a1', 0.22] },
      ghost: { outer: ['#64dcd0', 0.26], mid: ['#84ead5', 0.28], core: ['#84ead5', 0.5], thread: ['#84ead5', 0.55], dust: ['#84ead5', 0.9], head: ['#84ead5', 0.2] },
    } },
  grass: { period: 1.4, tilt: 9, offset: 0.11 },
  arrow: { period: 1.6, alpha: [0.75, 1] },
  ready: { period: 1.6, scale: [0.985, 1.02], alpha: [0.55, 1], star: [0.65, 0.95], starScale: 0.8 },
  stages: 6,
  turn: { duration: 1.8, runeStep: 0.16, veil: { len: 180, width: 16, gap: 190, speed: 520 }, star: [0.8, 2.2], fogLift: 26, spiralTurn: 90, spiralScale: [0.35, 1.12] },
  announce: { fadeIn: 0.5, stay: 5, fadeOut: 0.8, bob: 6, bobPeriod: 3.6, blink: 1.6, ghostAlpha: [0.25, 0.9], puff: 1, puffShift: [-18, 26] },
  leaves: { count: 22, lap: [16, 30], center: [450, 376], radiusX: [180, 520], radiusY: [130, 310], flat: [0.6, 0.72] },
  fog: { shift: 46, period: 17, footPeriod: 5.5, ground: { period: 34, lift: 4 } },
  glint: { period: 3.4, offset: 0.61, alpha: [0.3, 1], scale: [0.6, 1.35] },
  light: { period: 7, shift: 7, alpha: [0.35, 1] },
  swirl: { count: 26, radii: [[76, 24], [62, 19]], lap: [11, 8], tilt: 7, backAlpha: 0.75, colors: ['#f2fffa', '#fff6a1'], dot: [2.3, 1.6] },
  aura: { period: 6, offset: 0.9, breathe: [0.3, 1], alpha: 0.65, alphaBig: 0.5, still: 0.55, stillBig: 0.4, turning: 0.55 },
  spark: { period: 5.5, rise: 34 },
  twinkle: { period: 3.2, scale: [0.3, 1.1] },
  smoke: { period: 4.2, rise: 18, drift: 6, alpha: 0.8 },
  fox: { period: 3.8, scale: 1.05 },
  path: [ // Weg-Schimmer vor dem großen Stein: [x1, x2, y, Farbe, Breite, Deckkraft]
    [424, 476, 230, '#c9a67c', 34, 0.24], [420, 480, 230, '#e8cfa4', 16, 0.16],
  ],
  sprite: { step: 0.5, max: 3 }, // vorgerenderte Figuren: Auflösung in Stufen, höchstens max Geräte-px je Canvas-Einheit
};
// Versunkene Hallen "Die Mondwache" (nur Optik, aus hallen-v2-motion.json): Bewegung über der gemalten Szene
// (src/painted-hallen.js). Zeiten s, Strecken Rahmen-px. Paare [a, b] = von/nach bzw. kleinster/größter Wert.
export const HALLS_MOTION = {
  waechter: { dy: 2, period: 4.2, offset: 2.1 }, // Kopf, Arme, Schale und Wasser wippen gemeinsam
  wake: 0.25, // Augen öffnen, wenn die Schale voll wird
  water: { base: 9, rise: 8, lift: 0.9, scale: [0.45, 1], figureScale: 0.9, ripple: 1 }, // Wasserstand in der Schale
  pearls: 5,
  ring: { scale: [1.6, 2.4], alpha: 0.9, period: 1.4 }, // Bereit-Ring um die volle Schale
  pointer: { dy: 7, period: 0.9, offset: 0.15, alpha: 0.9, covered: 0.3 }, // Zeiger zum eigenen Steg; covered = über einem Turm
  tip: { grow: 0.14, hold: 0.7, back: 0.35, arms: 3 }, // Kippen der Schale
  jet: { // Strahl vom Ausguss (origin) zur Stegmitte (target)
    grow: 0.12, hold: 0.75, end: 1.0, dash: [14, 12], speed: 260, foamPeriod: 0.18, foamScale: [0.85, 1.15], color: '#eafff8',
    oben: { origin: [470, 122], target: [470, 230] }, unten: { origin: [470, 523], target: [470, 430] },
  },
  wet: { // Wasser auf dem Steg: film = Zeit bis der Film am Treffpunkt ist, from = Beginn der Spülfront, after = Nachlauf
    film: 0.12, from: 0.1, after: 1.8, afterWidth: [25, 12],
    layers: [['#1b5a6b', 29, 0.9], ['#2fc3bb', 25, 0.93], ['#8ff0dc', 11, 0.85]],
    glint: { color: '#ffffff', width: 2.4, dash: [14, 20], speed: 120 },
  },
  crest: { scaleY: [0.85, 1], period: 0.18, drops: 6, dropRadius: 3, dropColor: '#dcfff4' },
  mirror: { // Spiegelbild in waagrechten Streifen: Ausschlag a, Periode p; beim Guss zerbricht es (broken)
    top: 286, strip: 12, strips: 7, x: [280, 260], rest: { a: 0.8, p: 3.2 }, broken: { a: 9, p: 0.45, decay: 1.8 }, phase: 0.9,
    shimmer: { dx: 10, period: 3.5 },
  },
  flame: { scale: [1, 1.15], period: 0.6, offset: 0.17 },
  fire: { sx: [1, 0.92], sy: [1, 1.16], period: 0.5 },
  wisp: { rx: 14, ry: 8, period: 7, alpha: [0.3, 1] },
  glint: { period: 2.8, visible: 0.3, scale: [0.4, 1.1] },
  fall: { dy: 40, period: 0.8, alpha: 0.9 },
  ripple: { scale: [0.7, 1.5], alpha: 0.7, period: 3, offset: 0.5 }, // Wasserringe
  fog: { dx: 36, dy: 3, period: { 'nebel-a': 16, 'nebel-b': 22, 'nebel-c': 13 }, alpha: [0.6, 1], breathe: 7, offset: 1.7, compact: 9 },
  spark: { count: 3, countCompact: 1, rise: 58, wobble: 9, life: 3.4, scale: [1.15, 0.55] },
  rune: { alpha: [0.15, 0.85], period: 4.5, offset: 0.6, still: 0.6, pour: 1.2 },
  ghost: { alpha: [0.35, 1], dy: -3, period: 3.2 },
  sleeper: { period: 14, visible: 2.4 },
  stillPour: 0.4, // reduced motion: Guss = so lange stehendes Stegwasser
  sprite: { step: 0.5, max: 3 }, // vorgerenderte Figuren: Auflösung in Stufen, höchstens max Geräte-px je Canvas-Einheit
};
// Grauer Bau der Versunkenen Hallen (Ladebild, solange die gemalte Szene noch nicht steht); tail = Länge des Schwalls in Kacheln
export const HALLS_GREY = {
  land: '#e6e6e3', path: '#b9a283', obstacle: '#a78a86', stone: '#c7ad88', ink: '#2b1a10', water: '#4f8fc7', empty: '#7a5f66',
  text: '#2b1a10', ready: '#f6e7c3', tail: 3, waveWidth: 0.8, stripe: 0.12, stripeAlpha: 0.8, font: 0.36,
};
// B-282: Tunnel. warnTime = Sekunden vor dem Austritt, ab denen der Ausgang den Gegner ankündigt (tunnelExitWarnings).
export const TUNNEL = { warnTime: 0.6 };
// B-282: grauer Bau der Tunnel (nur Optik): Öffnung (ink) mit Rand inset (Anteil Kachel), Verbindung gestrichelt
// (stone-line, Strichmuster in Anteilen der Kachel, Deckkraft), Staub am Ausgang (stone-b, Radius Anteil Kachel)
export const TUNNEL_STYLE = {
  opening: '#2b1a10', inset: 0.15,
  line: '#6b5a48', lineWidth: 2, dash: [0.2, 0.2], lineAlpha: 0.5,
  dust: '#b9a283', dustR: 0.45, dustAlpha: 0.6,
  // B-282 Bergwerk (theme.painted.tunnelGates): statt Staub glühen die Augen des Zwergengesicht-Tors. Spiel-px relativ zur
  // Kachelmitte des Ausgangs: Augen [x, y] je 8 x 5 (gold-light), Glow r 18 um (0, -3) mit Deckkraft 0,5,
  // Flackern in 2 Stufen (Deckkraft 1 <-> 0,25) mit Periode 0,6 s; bei reduced motion dauerhaft hell
  eyes: [[-12, -5], [4, -5]], eyeSize: [8, 5], eyeColor: '#ffe27a', eyeGlowR: 18, eyeGlowY: -3, eyeGlowAlpha: 0.5,
  eyeFlicker: [1, 0.25], eyePeriod: 0.6,
  // B-283 (Entwurf des designers, Variante2): bei Warnung puffen Staubwolken aus dem Mund und die Helmlampe flackert hart.
  // Staub: Kreise [x, y, r] relativ zur Kachelmitte, Füllung stone-a, Kontur stone-b 1 px; je Kreis Phasen-Gruppe
  // i % 3 mit Versatz puffShift s; Puff puffPeriod s (ease-out), Maßstab puffScale, Deckkraft puffAlpha; reduced motion:
  // stehende Wolke (Maßstab 1, Deckkraft puffStill). Lampe: Mitte lamp, Radius lampR, Verlauf gold-light -> gold-btn-a
  // (transparent), Flackern lampPeriod s in lampSteps Stufen von lampFlicker[0] nach lampFlicker[1]; reduced: hell
  puffs: [[0, 16, 8], [-7, 19, 6], [7, 19, 6], [-3, 12, 5], [4, 11, 4.5], [0, 23, 5]],
  puffFill: '#e3d2b0', puffLine: '#b9a283', puffLineWidth: 1, puffShift: [0, 0.35, 0.7],
  puffPeriod: 1.1, puffScale: [0.4, 1.5], puffAlpha: [0.9, 0], puffStill: 0.6,
  lamp: [16, -14], lampR: 16, lampColor: '#ffe27a', lampEdge: 'rgba(255,212,90,0)', lampFlicker: [1, 0.25], lampSteps: 3, lampPeriod: 0.45,
  // B-283: Profilkopf am Eingang (gateProfile, Blick nach Westen), im Takt unabhängig von Gegnern (Wunsch Mensch): alle
  // cycle s ein Schub von burst s (zwei Puff-Runden), weich ein- und ausgeblendet über fade s, dann Ruhe; reduced: ruhig.
  // ein Auge (gemalt 7 x 3,5 bei -9, -7) glüht größer, Glow um seine Mitte; Staubwolke wie am Ausgang, um 90 Grad gedreht
  // aus dem Mund (Öffnung links unten), Helmlampe vorn oben am Helm. Gleiche Farben, Zeiten und reduced-motion-Regeln
  // B-287b Albtraum (Bergwerk): Staub nm-mine-dust mit ink-Kontur 1,2 px; Grubenlaterne des warnenden Ausgangs
  // (nm-maps gateLamps, Fuß x, y) wechselt auf gold-light: Körper 7 x 9 über dem Fuß, Glow r lampR um (x, y - 4),
  // Flackern lampPeriod s in lampSteps Stufen (1 <-> 0,2); reduced motion: hell
  // lampBody [Breite, Höhe] über dem Fuß (Mitte x), lampGlowDy Versatz der Glow-Mitte, lampLineWidth Kontur des Körpers
  nightmare: { puffFill: '#c8c0d8', puffLine: '#2b1a10', puffLineWidth: 1.2, lampR: 30, lampPeriod: 0.3, lampFlicker: [1, 0.2],
    lampBody: [7, 9], lampGlowDy: -4, lampLineWidth: 1.5 },
  entry: { cycle: 6, burst: 1.8, fade: 0.2, eyes: [[-10, -8]], eyeSize: [9, 5.5], glow: [-5.5, -5.25], lamp: [-12, -20],
    puffs: [[-14, 14, 8], [-17, 7, 6], [-17, 21, 6], [-10, 11, 5], [-9, 18, 4.5], [-21, 14, 5]] },
};
// B-289: Bewegung über der Szene der Pirateninseln (Bauvorlage Karte-Pirateninseln.md, Zustand "ruhig", nur Optik).
// Rahmen-px. Hai: Anker, wippt bob px nach oben und zurück in period s; Strudel: Anker, Augen (relativ zum Anker) drehen
// je 360° in spin s; Kringel: schwingen swing px nach rechts und zurück in period s, Versatz je Phase phases s.
// prefers-reduced-motion: alles in Anfangslage.
// Hai (Mensch 05.12.): Figur um den Anker auf scale vergrößert; Anker so tief im Wasser, dass der Hai in Ruhe Brücke und
// Weg (Zeile 10) nicht überdeckt. Biss (Ereignis sharkBite, Dauer biteLife s): schnellt zum Gegner hoch (Kopf biteDy px
// unter ihm, Höhepunkt beim Zuschnappen nach snapDelay des hazards-Eintrags), zeigt openLead s davor die Biss-Figur
// (Maul offen), schnappt zu und taucht ab; dazu splash Wassertropfen (Partikel des Frost-Treffers), reduced motion: nur
// splashStill und kein Sprung.
export const PIRATE_MOTION = {
  shark: { anchor: [381.2, 526], bob: 3.2, period: 2.6, scale: 1.4, biteLife: 0.7, biteDy: 16, openLead: 0.12, splash: 10, splashStill: 4,
    splashSpeed: [60, 140], splashLife: [0.3, 0.5], splashSpread: 24, splashGap: 8 }, // Streuung bzw. Abstand still (px)
  whirl: { anchor: [590, 271.6], eyes: [[-6.8, -4.4], [6.8, -4.4]], spin: 6 },
  curl: { swing: 4, period: 3.2, phases: [0, -1.1, -2.2] },
  // B-333 Albtraum „Die Nacht der Entführung“ (Bauvorlage Karte-Pirateninseln-Akt2.md, piraten-akt2-motion.json):
  // Knochenhai statt Hai (Anker, Wippen, Biss wie shark), Geisterhauch spout alle period s, Schlüssel [Anteil, Deckkraft,
  // Maßstab x, Maßstab y] um origin (Figur-px), danach unsichtbar. Die übrigen Figuren bewegen sich nach COAST_MOTION.
  nm: {
    spout: { period: 3.4, origin: [6, -8], keys: [[0, 0, 0.3, 0.3], [0.1, 1, 1, 1], [0.35, 0, 1.2, 1.3]] },
    // Zerfetzte Fahne statt der Standard-Fahne: Fuß (Rahmen-px), Tuch cloth weht um pivot (Figur-px), Maßstab x/y pendelt je
    // period s pro Richtung von 1 zu scale; Wellenzahl number [x, Grundlinie y, Schriftgröße] in Figur-px
    flag: { foot: [70, 128], pivot: [2, -32], period: 1.2, scale: [0.9, 1.08], number: [15, -25, 16] },
  },
};
// Karawanenrast (B-387, Bauvorlage Karte-Karawanenrast.md, karawanenrast-motion.json): Bewegung über der gemalten Szene
// (src/painted-caravan.js), nur Optik. Rahmen-px, Zeiten in s, Winkel in Grad; Pivot = Figur-px (Ursprung = Fuß).
// wedel: Palmen schwingen +-deg; flackern: Feuer skaliert sx/sy;
// wimpel: Maßstab x und Scherung; kamel: kopf/schwanz (Teile je Figur) drehen um den Pivot, Kopf hebt sich um dy;
// glanz, funkeln: Deckkraft (funkeln auch Maßstab); dunst: Versatz dx, Deckkraft, Breite. sand: Sandtreiben (Canvas), zwei
// Tiefen (Körner), Richtung dir Grad (zeigt nach rechts oben).
// Handy und Tablet wie Desktop (Mensch 24.12.); reduced: kein Sandtreiben, Figuren in Grundstellung, Sterne und Dunst aus.
export const CARAVAN_MOTION = {
  wedel: { deg: 1.6, period: 4.2 },
  flackern: { sy: 1.14, sx: 0.9, period: 0.5 },
  wimpel: { sx: 0.86, skew: 3, period: 1.3, pivot: [0, -22] },
  kamel: {
    kopf: { dy: -0.9, deg: [-1, 1.5], period: 1.1, pivot: { 'kamel-ruht': [18, -20], 'kamel-steht': [20, -35] } },
    schwanz: { deg: [-5, 9], period: 2.4, pivot: { 'kamel-ruht': [-26, -8], 'kamel-steht': [-27, -31] } },
  },
  glanz: { alpha: [0.1, 1], period: 3 },
  funkeln: { alpha: [0.25, 1], scale: [0.7, 1.15], period: 2.4 },
  dunst: { dx: 14, alpha: [0.2, 0.55], scaleX: 1.5, period: 8 },
  // Sandsturm (Mensch 21.12.): alle period s zieht er ab start s für length s durch (sanft ein und aus, sin²): Nebel haze-fach
  // dichter, Körner dichter, schneller (drift) und mit Schweif, dazu ein warmer Schleier tint (Deckkraft) über dem Bild
  storm: {
    period: 50, start: 10, length: 16, haze: 2.6, grains: 0.55, drift: 2.2, trail: 2.5, tint: 0.24, tintColor: '226, 150, 84',
    // Feinsand: im Sturm kommen viele winzige Körner dazu (Anzahl wächst mit der Stärke), fast waagerecht und sehr schnell;
    // Sandschwaden: breite, flache, schnelle Nebelbänder fegen durchs Bild (n, Radius, Tempo px/s, Deckkraft)
    fine: { n: 900, size: [0.5, 1.1], speed: 340, dir: -14, wobble: 16, alpha: 0.75, color: '#ffdca0' },
    sheets: { n: 7, radius: [320, 520], flat: 0.22, speed: 220, alpha: 0.34 },
  },
  // Aufklaren (Mensch 21.12.): nach dem Sturm (start s, alle period s, length s lang, sanft ein und aus) lichtet sich der Dunst
  // um amount (Anteil): Schleier und Nebelschwaden werden dünn, die Wüste ist kurz klar zu sehen
  clear: { period: 50, start: 36, length: 12, amount: 0.85 },
  // Sandnebel: weiche Schwaden (Radius px, Höhe als Anteil), treiben mit dem Wind und atmen mit den Böen (gust von sand)
  haze: {
    n: 20, radius: [150, 300], flat: 0.5, speed: 14, alpha: 0.3, color: '255, 226, 168',
    // dauerhafter Dunstschleier (Wüstenluft, Mensch 21.12.): oben (Ferne) dichter als unten, auch auf dem Handy und bei reduced motion
    veil: { top: 0.2, bottom: 0.05, color: '255, 222, 170' },
  },
  sand: {
    // Körner (kleine Punkte, kein Strich) treiben mit dem Wind nach rechts oben, wackeln leicht und werden von Böen
    // (gust: Periode s, wandert über die Breite) dichter und dünner. size = Radius px, wobble = Querschwingung px
    dir: -30, gust: 7,
    layers: [
      { n: 220, size: [0.45, 0.9], speed: 40, alpha: 0.5, wobble: 5, color: '#ffe3a8' },
      { n: 110, size: [0.7, 1.3], speed: 75, alpha: 0.6, wobble: 8, color: '#fff0c8' },
      { n: 40, size: [1.0, 1.8], speed: 120, alpha: 0.5, wobble: 10, color: '#f5b565' },
    ],
  },
};
// Straße der Riesen (Fassung 1, strasse-der-riesen-motion.json): Bewegung über der gemalten Szene (src/painted-giants.js),
// nur Optik. Rahmen-px, Zeiten in s, Winkel in Grad; Pivot = Figur-px (Ursprung = Fuß).
export const GIANTS_MOTION = {
  flackern: { sy: 1.14, sx: 0.9, period: 0.5 },
  wimpel: { sx: 0.86, skew: 3, period: 1.3, pivot: [0, -22] },
  glut: { alpha: [0.55, 1], scale: [0.92, 1.08], period: 2.4 }, // Licht im Steinkopf
  rauch: { dx: -14, dy: -44, scale: [0.5, 1.4], alpha: 0.85, period: 4.2 },
  funke: { visible: 0.18, scale: [0.7, 1.25], period: 2.6 }, // Blitzfunken am Donnerkeil
  kreisen: { rx: 34, ry: 12, period: 9, wingSy: 0.6, wingPeriod: 0.8 }, // Vögel
  wiegen: { deg: 1.4, period: 5 }, // Zypressen
  // Goldstaub: speed [x, y] px/s, area [x, y, Breite, Höhe]
  dust: { n: 18, radius: [2, 3], color: '#fff0b0', speed: [-7, 3], life: 9, alpha: 0.75, area: [-340, -10, 1580, 680] },
  // Sandnebel (Mensch 23.12.): wie CARAVAN_MOTION.haze, aber weniger und blasser, ohne Schleier und Sturm;
  // n Schwaden über area [x, Breite] samt Seitenzonen, breathe = Periode des Auf- und Abblendens in s
  mist: { n: 30, radius: [140, 260], flat: 0.45, speed: 12, breathe: 9, alpha: 0.27, color: '255, 242, 216', area: [-700, 2300] },
  // Sandtreiben (Nachtrag Runde 2, Mensch 23.12. etwas mehr): wie CARAVAN_MOTION.sand, ohne Sturm; fade [voll bis x, null ab x]
  sand: {
    dir: -30, gust: 9, fade: [300, 1000],
    layers: [
      { n: 140, size: [1.0, 1.6], speed: 22, alpha: 0.48, wobble: 4, color: '#fff0c8' },
      { n: 76, size: [1.4, 2.2], speed: 40, alpha: 0.55, wobble: 5, color: '#b8692f' },
      { n: 28, size: [2.0, 2.8], speed: 62, alpha: 0.48, wobble: 7, color: '#e8843d' },
    ],
  },
};
export const DEFAULT_MAP_ID = 'meadow';

// Letzte Welle eines Spiels: im Normalmodus MAPS.<id>.normalWaves, sonst (auch Albtraum) MAX_WAVES.
export function maxWavesFor(mapId, mode = 'normal') {
  return ((mode === 'normal' || !NIGHTMARE.active) && MAPS[mapId]?.normalWaves) || MAX_WAVES; // B-394: Akt II wie Akt I
}

// B-093: Fortschritt im localStorage (Schlüssel mit Version, damit spätere Formate sauber neu beginnen).
export const PROGRESS_KEY = 'td-progress-v1';
// B-394: Ein Sieg gibt einen Haken. Gespeichert wird er weiter im Feld stars der Karte (> 0 = gewonnen);
// alte Spielstände tragen dort noch 1 bis 3 Sterne, dieser Höchstwert begrenzt sie beim Laden.
export const OLD_STARS_MAX = 3;

// ---------- Testseite (test.html bzw. index.html?test) ----------
// Nur für manuelles Testen: Gold-Vorrat bei „Unbegrenztes Gold“ und wählbare Spieltempos.
export const TEST_TOOLS = {
  gold: 99999,
  speeds: [1, 2, 3, 5, 10],
};
// Alias für die Standardkarte (bestehender Code und Tests)
export const WAYPOINTS = MAPS[DEFAULT_MAP_ID].waypoints;

// range in Kacheln, rate = Sekunden zwischen Schüssen, projectileSpeed in Kacheln/Sekunde
export const TOWER_TYPES = {
  arrow: {
    name: 'Pfeilturm',
    key: '1',
    cost: 55,
    range: 3,
    damage: 12,
    rate: 0.6,
    projectileSpeed: 12,
    color: '#c8a165',
    description: 'Giftpfeile: Schaden über Zeit, bremst Heilung.',
    hitsAir: true, // B-167: trifft Flieger
    // B-257 Giftpfeile: jeder Treffer gibt eine Dosis (dps Schaden/s je Dosis, Index = Stufe - 1; höchste Stufe zählt),
    // bis maxStacks Dosen; jeder Treffer erneuert die Dauer (duration s). Vergiftete Gegner werden nicht geheilt.
    special: { poison: { dps: [3, 4, 6], duration: 3, maxStacks: 3 } },
    // B-175/B-257 Stufe 3 "Königsjäger", Mehrfachschuss: bis zu multiTargets Ziele zugleich, Nebenziele mit extraDamage (Anteil).
    // Fangnetz: nach every Salven fliegt zusätzlich ein Netz (projectileSpeed Kacheln/s) auf Flieger, Irrlicht, Glutling oder Boss:
    // Flieger flyerGround s am Boden, Irrlicht wispNoDodge s ohne Ausweichen, Glutling emberHold s Stillstand,
    // Boss reißt es: slowFactor bossSlow für bossSlowDuration s.
    master: {
      name: 'Königsjäger', multiTargets: 3, extraDamage: 0.6,
      net: { every: 4, flyerGround: 3, wispNoDodge: 3, emberHold: 1, bossSlow: 0.5, bossSlowDuration: 1, projectileSpeed: 16 },
    },
    // B-362 Pfad B "Giftmeister": Einzelziel (kein Mehrfachschuss, kein Netz), special ersetzt das Gift des Grundturms:
    // Gift ist die Hauptwirkung: je Dosis flatPerSec (fester Sockel, HP/s) plus pctPerSec (Anteil der max. HP je Sekunde, Index = Stufe - 1), duration s Nachticken, bis maxStacks Dosen, spreadOnDeath = Anteil der Dosen, den ein am Gift Gestorbener an Gegner im Umkreis (splash) weitergibt;
    // Bosse nur bossPctFactor; der Prozent-Anteil je Gegner höchstens maxTickShare der max. HP je Sekunde, bei Bossen bossMaxTickShare (Mensch 23.12.: 1,5 % und 0,5 %); damageFactor mehr Pfeilschaden.
    branches: { b: { name: 'Giftmeister', damageFactor: 1.035, special: { poison: { flatPerSec: [2, 3, 4], pctPerSec: [0.006, 0.009, 0.015], spreadOnDeath: 0.35, splash: 1, duration: 6, maxStacks: 6, bossPctFactor: 0.1, maxTickShare: 0.015, bossMaxTickShare: 0.005 } } } },
  },
  cannon: {
    name: 'Kanone',
    key: '2',
    cost: 90,
    hitsWater: true, // B-298: darf Boote im Wasser (Küstenwache) beschießen
    range: 3.4,
    damage: 30,
    rate: 1.4,
    projectileSpeed: 7,
    splash: 1.1,
    color: '#5a5f6b',
    description: 'Flächenschaden gegen Gruppen.',
    hitsAir: false,
    // Rückstoß: das getroffene Ziel wird knockback Kacheln auf seinem Weg zurückgeworfen (Boss nur Faktor bossKnockbackFactor),
    // danach knockbackCooldown Sekunden Schutzzeit.
    special: { knockback: 0.5, bossKnockbackFactor: 0.5, knockbackCooldown: 6 },
    // B-176 Stufe 3 "Mörserfestung", Brandfläche: die Explosion hinterlässt burnDuration Sekunden brennenden Boden
    // (Radius = Splash), Schaden je Sekunde burnShare (Anteil des Treffers); zählt nicht als Treffer gegen die Schale.
    master: { name: 'Mörserfestung', burnDuration: 2, burnShare: 0.15 },
    // B-362 Pfad B "Belagerungskanone": damageFactor (mal Stufe-3-Schaden), kleinerer Splash (Kacheln), stärkerer Rückstoß, kein Brandboden.
    branches: { b: { name: 'Belagerungskanone', damageFactor: 1.91, splash: 0.9, special: { knockback: 1, bossKnockbackFactor: 0.5, knockbackCooldown: 6 } } },
  },
  frost: {
    name: 'Frostturm',
    key: '3',
    cost: 70,
    range: 2.4,
    damage: 4,
    rate: 0.9,
    projectileSpeed: 10,
    slow: 0.5,
    slowDuration: 1.5,
    color: '#6ec6e8',
    description: 'Verlangsamt Gegner um 50 %.',
    hitsAir: false,
    // Einfrieren: jeder freezeEvery-te Treffer des Turms stoppt das Ziel für freezeDuration Sekunden (Boss immun).
    special: { freezeEvery: 5, freezeDuration: 0.6 },
    // B-176 Stufe 3 "Eiszitadelle", Eisboden: am Treffpunkt iceDuration Sekunden eine Eisfläche (Radius iceRadius Kacheln),
    // die Bodengegner darauf wie der Frost verlangsamt; die Wirkung hält iceLinger Sekunden nach (nicht Glutling/Flieger).
    master: { name: 'Eiszitadelle', iceDuration: 3, iceRadius: 0.8, iceLinger: 0.25 },
    // B-362 Pfad B "Gletscherherz": Einzelziel statt Fläche, kein Eisboden; special ersetzt die Werte des Grundturms
    // (friert jeden freezeEvery-ten Treffer für freezeDuration Sekunden ein, Boss bleibt immun), damageFactor mehr Schaden;
    // freezeRadius (Kacheln): beim Einfrieren auch andere Bodengegner im Radius um das Ziel (kein Boss, Flieger, Glutling).
    branches: { b: { name: 'Gletscherherz', damageFactor: 1.41, special: { freezeEvery: 4, freezeDuration: 1.2, freezeRadius: 0.9 } } },
  },
  sniper: {
    name: 'Scharfschütze',
    key: '4',
    cost: 140,
    range: 6,
    damage: 80,
    rate: 2.2,
    projectileSpeed: 30,
    color: '#8e5bd1',
    description: 'Riesige Reichweite, hoher Einzelschaden.',
    hitsAir: true,
    // Rüstungsbrecher: gegen Gegner, deren Basis-HP (ENEMY_TYPES[type].hp, ohne Wellen-Skalierung) >= bonusMinHp ist, Faktor bonusDamage auf den Schaden; ignoriert dabei Rüstung.
    special: { bonusMinHp: 300, bonusDamage: 1.5, ignoreArmor: true },
    // B-176 Stufe 3 "Falkenauge", Markieren: das getroffene Ziel nimmt markDuration Sekunden lang markBonus (Anteil) mehr Schaden von allen Türmen.
    master: { name: 'Falkenauge', markDuration: 3, markBonus: 0.25 },
    // B-362 Pfad B "Laserlanze": Laser durch das Ziel, trifft alle Gegner in der Linie vor und hinter dem Ziel
    // (ab Turm gemessen bis pierceLength Kacheln, Breite pierceWidth, höchstens pierce Treffer); das Ziel nimmt vollen Schaden, der erste weitere Treffer (ab Turm) pierceShare * pierceFalloff, jeder
    // nächste wieder mal pierceFalloff (Mensch 23.12.: zu stark); kein Markieren.
    branches: { b: { name: 'Laserlanze', damageFactor: 0.753, pierce: 99, pierceLength: 8, pierceWidth: 0.5, pierceShare: 1, pierceFalloff: 0.8 } },
  },
  lightning: {
    name: 'Blitzturm',
    key: '5',
    cost: 100,
    range: 3,
    damage: 16,
    rate: 0.8,
    projectileSpeed: 0, // Blitz trifft sofort, kein Projektil
    // Kettenblitz: springt auf bis zu chainCount weitere Gegner im Umkreis chainRange (Kacheln);
    // jeder Sprung macht nur chainFalloff (Anteil) des Schadens des vorigen Treffers. Skaliert nicht mit der Stufe (Ausnahme Stufe 3: master.chainFalloff).
    chainCount: 6,
    chainRange: 2.2,
    chainFalloff: 0.9,
    boltDuration: 0.25, // Sekunden, die die Blitzlinie sichtbar bleibt
    color: '#e8c93a',
    description: 'Schutzbrecher: Der Kettenblitz trifft sofort, verfehlt nie und bricht Magier-Schilde, Käferschalen und Elite-Schilde.',
    hitsAir: true,
    // B-258 Rüstung brechen (Mensch 30.11.): jeder Kettentreffer nimmt Schildträgern armorBreak Sekunden lang die Rüstung,
    // dann treffen alle Türme voll.
    special: { armorBreak: 3 },
    // B-175 Stufe 3 "Sturmspule", Gewitter: alle stormEvery Sekunden ein Einschlag in Reichweite;
    // Flächenschaden stormDamage (Anteil des Turmschadens) im Umkreis stormRadius (Kacheln), trifft auch Flieger.
    // B-258: Zielwahl zählt je Gegner im Umkreis 1, dazu protectWeight je geschütztem Gegner (Schild, Schale) oder Zauberer.
    // B-258 (Mensch 30.11.: mehr Schaden auf Höchststufe): levelDamage ersetzt LEVEL_DAMAGE[3], chainFalloff ersetzt
    // den Kettenabfall des Grundturms (Kette verliert je Sprung weniger).
    // Überladung (Mensch 30.11.): das Hauptziel der Kette verliert zusätzlich overload (Anteil seiner AKTUELLEN HP);
    // zermürbt Bosse und Trolle, wird mit sinkenden HP schwächer (kein Bosskiller). Kettensprünge ohne Überladung.
    master: { name: 'Sturmspule', stormEvery: 2.5, stormRadius: 1.2, stormDamage: 2, protectWeight: 3, levelDamage: 2.12, chainFalloff: 0.93,
      overload: 0.002 },
    // B-362 Pfad B "Kettenblitz": längere und breitere Kette (chainCount/chainRange ersetzen den Grundturm), Schaden levelDamage (Pfad A: 2,12)
    // statt Stufe-3-Faktor; kein Gewitter, keine Überladung.
    branches: { b: { name: 'Kettenblitz', levelDamage: 1.6, chainCount: 8, chainRange: 2.4, chainFalloff: 0.9, overload: 0.0012 } },
  },
};

// Fähigkeitstexte werden aus den Werten gebaut, damit Zahlen nur an einer Stelle stehen.
const pct = (x) => `${Math.round(x * 100)} %`;
const num = (x) => String(x).replace('.', ',');
const SPECIAL_TEXTS = {
  arrow: (s) => `Giftpfeile: Jeder Treffer vergiftet (bis ${s.poison.maxStacks} Dosen, je Dosis ${s.poison.dps.join('/')} Schaden/s nach Stufe, ${num(s.poison.duration)} s), auch außerhalb der Reichweite. Vergiftete Gegner werden nur halb so stark geheilt.`,
  cannon: (s) => `Rückstoß: Treffer wirft das Ziel ${num(s.knockback)} Kacheln auf dem Weg zurück (Bosse nur ${pct(s.bossKnockbackFactor)}).`,
  frost: (s) => `Einfrieren: Jeder ${s.freezeEvery}. Treffer stoppt das Ziel für ${num(s.freezeDuration)} s (Bosse sind immun). Glutlinge sind immun gegen Verlangsamung und Einfrieren.`,
  lightning: (s, d) => `Schutzbrecher: Jeder Kettentreffer löscht Magier-Schilde, knackt eine Käferschale, bricht Elite-Schilde und nimmt Schildträgern ${num(s.armorBreak)} s lang die Rüstung (dann treffen alle Türme voll). Springt auf bis zu ${d.chainCount} weitere Gegner im Umkreis von ${num(d.chainRange)} Kacheln, jeder Sprung mit ${pct(d.chainFalloff)} des vorigen Schadens.`,
  sniper: (s) => `Rüstungsbrecher: Gegen zähe Gegner (ab ${s.bonusMinHp} Basis-HP) ${pct(s.bonusDamage - 1)} mehr Schaden, Rüstung wird ignoriert.`,
};
// B-323: Kurzfassungen für die Turm-Info neben dem Turm (verdeckt sonst Bauplätze). Langtext bleibt im Tooltip.
const SPECIAL_SHORTS = {
  arrow: () => 'Giftpfeile: Gift über Zeit, bremst Heilung.',
  cannon: () => 'Rückstoß: wirft Gegner zurück.',
  frost: (s) => `Jeder ${s.freezeEvery}. Treffer friert ein.`,
  lightning: (s, d) => `Bricht Schilde und Rüstung, springt auf ${d.chainCount} Gegner.`,
  sniper: (s) => `${pct(s.bonusDamage - 1)} mehr gegen zähe Gegner, ignoriert Rüstung.`,
};
const MASTER_SHORTS = {
  arrow: (m) => `${m.multiTargets} Ziele, Fangnetz`,
  cannon: () => 'Boden brennt',
  frost: () => 'Eisfläche bremst',
  sniper: (m) => `Ziel nimmt ${pct(m.markBonus)} mehr Schaden`,
  lightning: () => 'Gewitter und Überladung',
};
// B-175: Stufe-3-Fähigkeiten (master.text), ebenfalls aus den Werten gebaut.
const MASTER_TEXTS = {
  arrow: (m) => `${m.name}, Mehrfachschuss und Fangnetz: bis zu ${m.multiTargets} Giftpfeile auf verschiedene Ziele (Nebenziele ${pct(m.extraDamage)}); nach ${m.net.every} Salven fliegt ein Netz auf Flieger, Irrlicht, Glutling oder Boss: Flieger ${num(m.net.flyerGround)} s am Boden, Irrlicht ${num(m.net.wispNoDodge)} s ohne Ausweichen, Glutling ${num(m.net.emberHold)} s festgehalten, Boss ${num(m.net.bossSlowDuration)} s um ${pct(1 - m.net.bossSlow)} gebremst.`,
  cannon: (m) => `${m.name}, Brandfläche: Die Explosion lässt den Boden ${num(m.burnDuration)} s brennen (${pct(m.burnShare)} des Treffers je Sekunde).`,
  frost: (m) => `${m.name}, Eisboden: Am Treffpunkt bleibt ${num(m.iceDuration)} s eine Eisfläche, die Gegner darauf verlangsamt (nicht Glutlinge und Flieger).`,
  sniper: (m) => `${m.name}, Markieren: Das Ziel nimmt ${num(m.markDuration)} s lang ${pct(m.markBonus)} mehr Schaden von allen Türmen.`,
  lightning: (m) => `${m.name}, Gewitter: Alle ${num(m.stormEvery)} s schlägt ein Blitz bevorzugt bei geschützten Gegnern und Zauberern ein und bricht Schutz im Umkreis (${pct(m.stormDamage)} des Turmschadens im Umkreis von ${num(m.stormRadius)} Kacheln, auch Flieger). Die Kette verliert je Sprung nur ${pct(1 - m.chainFalloff)}. Überladung: Das erste Ziel verliert zusätzlich ${num(m.overload * 100)} % seiner aktuellen HP.`,
};
// B-362: Pfad B je Turm (branches.b.text/short), ebenfalls aus den Werten gebaut.
const BRANCH_TEXTS = {
  arrow: (b) => `${b.name}, Einzelziel: nur ein Ziel, dafür ${pct(b.damageFactor - 1)} mehr Pfeilschaden und bis zu ${b.special.poison.maxStacks} Giftdosen (Stufe 3: ${num(b.special.poison.pctPerSec[2] * 100)} % der max. HP je Sekunde und Dosis, ${num(b.special.poison.duration)} s lang; Bosse nur ${pct(b.special.poison.bossPctFactor)}); das Gift (Hauptwirkung) springt auf Gegner im Umkreis von ${num(b.special.poison.splash)} Kacheln um das Ziel und geht beim Tod zu ${pct(b.special.poison.spreadOnDeath)} der Dosen auf Nachbarn über; kein Mehrfachschuss, kein Fangnetz.`,
  cannon: (b) => `${b.name}, Einzelziel: ${pct(b.damageFactor - 1)} mehr Schaden, Rückstoß ${num(b.special.knockback)} Kacheln, dafür kleinerer Splash (${num(b.splash)} Kacheln) und kein Brandboden.`,
  sniper: (b) => `${b.name}: Ein Laser trifft alle Gegner in der Schusslinie, mit ${pct(1 - b.damageFactor)} weniger Schaden (bis ${num(b.pierceLength)} Kacheln), jeder weitere Gegner ${pct(1 - b.pierceFalloff)} weniger, dafür kein Markieren.`,
  lightning: (b) => `${b.name}: Die Kette (${num(b.levelDamage)}-facher Stufe-3-Schaden) springt auf bis zu ${b.chainCount} weitere Gegner im Umkreis von ${num(b.chainRange)} Kacheln, dafür kein Gewitter. Überladung: Das erste Ziel verliert zusätzlich ${num(b.overload * 100)} % seiner aktuellen HP.`,
  frost: (b) => `${b.name}: Jeder ${b.special.freezeEvery}. Treffer friert ${num(b.special.freezeDuration)} s ein, auch Bodengegner im Umkreis von ${num(b.special.freezeRadius)} Kacheln (Boss immun), ${pct(b.damageFactor - 1)} mehr Schaden, dafür kein Eisboden.`,
};
const BRANCH_SHORTS = {
  arrow: (b) => `Prozent-Gift (${num(b.special.poison.duration)} s), springt auf Nachbarn`,
  cannon: (b) => `${pct(b.damageFactor - 1)} mehr Schaden, kleiner Splash`,
  sniper: (b) => `Laser trifft die ganze Linie, jeder weitere Gegner ${pct(1 - b.pierceFalloff)} weniger`,
  lightning: (b) => `Kette auf ${b.chainCount} Gegner`,
  frost: (b) => `Jeder ${b.special.freezeEvery}. Treffer friert ${num(b.special.freezeDuration)} s ein, auch im Umkreis`,
};
for (const [type, build] of Object.entries(BRANCH_TEXTS)) {
  const b = TOWER_TYPES[type].branches.b;
  b.text = build(b);
  b.short = `${b.name}: ${BRANCH_SHORTS[type](b)}.`;
}
for (const [type, build] of Object.entries(MASTER_TEXTS)) TOWER_TYPES[type].master.text = build(TOWER_TYPES[type].master);
for (const [type, build] of Object.entries(MASTER_SHORTS)) TOWER_TYPES[type].master.short = `${TOWER_TYPES[type].master.name}: ${build(TOWER_TYPES[type].master)}.`;
// B-167: dazu je Turm ein Satz, ob er Flieger trifft (Tooltip und Turm-Info).
const airText = (d) => (d.hitsAir ? 'Trifft Flieger.' : 'Trifft keine Flieger.');
for (const [type, build] of Object.entries(SPECIAL_TEXTS)) {
  TOWER_TYPES[type].special.text = `${build(TOWER_TYPES[type].special, TOWER_TYPES[type])} ${airText(TOWER_TYPES[type])}`;
  TOWER_TYPES[type].special.short = `${SPECIAL_SHORTS[type](TOWER_TYPES[type].special, TOWER_TYPES[type])} ${airText(TOWER_TYPES[type])}`;
}

// Aktive Fähigkeiten (B-038): lange Abklingzeiten, damit das Spiel nicht leichter wird.
// Zeiten in Sekunden Spielzeit, radius in Kacheln, slow = Anteil der Verlangsamung (0,7 = 70 % langsamer).
// short = Kurzname auf dem Knopf (B-058), der volle Name steht im zugänglichen Namen.
export const ABILITIES = {
  // Meteor (B-112): damage = Schaden in der Mitte in Welle 1, wächst mit hpScale(Welle) wie die Gegner-HP;
  // edge = Anteil des Schadens am Rand des Radius (linear abfallend). Rüstung zählt nicht (Flächenschaden).
  meteor: { name: 'Meteor', short: 'Meteor', key: 'q', cooldown: 60, radius: 2.5, damage: 265, edge: 0.6 }, // 30.11.: 250 -> 265 (Troll 500 Leben: weiter mind. 50 %)
  freeze: { name: 'Kälteschock', short: 'Kälte', key: 'w', cooldown: 60, slow: 0.7, duration: 4 },
  repair: { name: 'Notfall-Reparatur', short: 'Reparatur', key: 'e', cooldown: 120, maxUses: 2, heal: 1 },
};
ABILITIES.meteor.text = meteorText(1);

// Meteor-Schaden (B-112) in Welle wave bei Abstand frac (0 = Mitte, 1 = Rand des Radius); Welle < 1 zählt als 1.
// lateGrowth (B-186): spätes HP-Wachstum des Modus wie bei den Gegnern (Standard HP_GROWTH.late).
export function meteorDamage(wave, frac = 0, lateGrowth) {
  const m = ABILITIES.meteor;
  const f = frac > 0 ? Math.min(frac, 1) : 0;
  return m.damage * hpScale(Math.max(1, wave || 0), lateGrowth) * (1 - (1 - m.edge) * f);
}

// Beschreibung mit dem aktuellen Schaden der Welle (Tooltip des Knopfs, main.js aktualisiert sie je Welle).
export function meteorText(wave, lateGrowth) {
  const m = ABILITIES.meteor;
  return `Flächenschaden ${Math.round(meteorDamage(wave, 0, lateGrowth))} in der Mitte (am Rand ${pct(m.edge)}), wächst mit der Welle. `
    + `Umkreis ${num(m.radius)} Kacheln, Abklingzeit ${m.cooldown} s.`;
}
ABILITIES.freeze.text = `Alle Gegner ${pct(ABILITIES.freeze.slow)} langsamer für ${ABILITIES.freeze.duration} s, Abklingzeit ${ABILITIES.freeze.cooldown} s.`;
ABILITIES.repair.text = `+${ABILITIES.repair.heal} Leben, höchstens ${ABILITIES.repair.maxUses}× pro Spiel, Abklingzeit ${ABILITIES.repair.cooldown} s.`;

// Lava (B-030, Karte Vulkan): dps = Schaden pro Sekunde für Gegner auf einer Wegkachel direkt neben Lava (8er-Nachbarschaft),
// mal hpScale(Welle), damit die Lava auch in späten Wellen spürbar bleibt. Gilt auch für den Boss.
// overheat = Faktor auf das Feuerintervall von Türmen auf einer Kachel direkt neben Lava (größer = langsamer).
export const LAVA = { dps: 7.5, overheat: 1.5 };

// speed in Kacheln/Sekunde, reward = Gold pro Kill, leak = verlorene Leben am Ziel
// Vergiftete Gegner werden nur mit diesem Anteil geheilt; mehrere Heiler zählen alle (Mensch 25.12.).
export const POISON_HEAL_FACTOR = 0.5;
// Healer: healRadius in Kacheln, healPerSec = Anteil der maxHp des Ziels pro Sekunde,
//   healInterval = Sekunden (Spielzeit) zwischen zwei Heilimpulsen.
// Schildträger: armor = Anteil des Schadens, den Treffer ohne Splash blockiert (0,5 = 50 %).
// Magier (B-126): wardRadius in Kacheln, wardInterval = Sekunden (Spielzeit) zwischen zwei Zaubern,
//   wardShare = Anteil der maxHp des Ziels, den der Schild schluckt (jeder Schaden, auch Splash, Kette, Lava).
// boss: true = Boss (immun gegen Einfrieren, nur anteiliger Rückstoß, Boss-Auftritt und Boss-Sound).
// Nekromantin (B-127): beschwört alle summonInterval Sekunden (Spielzeit) summonCount Gegner vom Typ summonType,
//   summonBehind Kacheln hinter sich auf ihrem Weg (nie vor den Wegstart), jeweils summonSpacing Kacheln versetzt.
//   B-180 (vorläufige Werte): phase2 = zweite Phase, sobald die HP auf at * maxHp oder darunter fallen (genau einmal):
//   beschwört dann alle summonInterval Sekunden summonCount Gegner und ist shieldDuration Sekunden lang unverwundbar.
export const ENEMY_TYPES = {
  grunt: { name: 'Goblin', hp: 40, speed: 1.4, reward: 4, leak: 1, radius: 11, color: '#6fbf4a' },
  runner: { name: 'Flitzer', hp: 25, speed: 2.6, reward: 3, leak: 1, radius: 9, color: '#f2c14e' },
  // 30.11. (Entscheidung des Menschen: Trolle und Oger-König nur minimal langsamer): Troll 0.8 -> 0.78, dafür 450 -> 500
  // Leben (sonst Wächter „Stufe 3 nicht übermächtig“ verletzt); Oger-König 0.6 -> 0.57 (holt die Trolle sonst ein).
  // Gemessen mit allen Normal-Wächtern: 0.78/480 und 0.75/525 (Oger 0.55) zu leicht beim Aufrüsten, 0.7 hielt mit keinem Leben-Wert.
  tank: { name: 'Panzer-Troll', hp: 500, speed: 0.78, reward: 12, leak: 2, radius: 14, color: '#b5523b' },
  boss: { name: 'Oger-König', hp: 1100, speed: 0.57, reward: 65, leak: 6, radius: 18, color: '#7a2e8e', boss: true },
  healer: { name: 'Schamane', hp: 70, speed: 1.1, reward: 9, leak: 1, radius: 11, color: '#3fbf8f', healRadius: 1.5, healPerSec: 0.02, healInterval: 1 },
  shielded: { name: 'Schildträger', hp: 90, speed: 1.0, reward: 12, leak: 2, radius: 13, color: '#6f86a8', armor: 0.5 },
  mage: { name: 'Magier', hp: 90, speed: 1.1, reward: 6, leak: 1, radius: 11, color: '#d9c3a0', wardRadius: 2.5, wardInterval: 5, wardShare: 0.15 },
  necro: { name: 'Nekromantin', hp: 1000, speed: 0.6, reward: 75, leak: 6, radius: 18, color: '#3d4a5c', boss: true,
    summonInterval: 8, summonCount: 2, summonType: 'skeleton', summonBehind: 0.6, summonSpacing: 0.3,
    phase2: { at: 0.5, summonInterval: 5, summonCount: 3, shieldDuration: 2 } },
  // Minotaurus (Akt III, Werte ungetestet): nach dem ersten Treffer stürmt er dauerhaft mit Tempo mal chargeFactor.
  minotaur: { name: 'Minotaurus', hp: 90, speed: 0.9, reward: 5, leak: 2, radius: 13, color: '#9a4326', chargeFactor: 2 },
  // Medusa (Akt III, Spieltest Mensch 23.12.): alle petrifyInterval s versteinert sie bis zu petrifyCount freie Türme
  //   (die nächsten) im Umkreis petrifyRadius (Kacheln) für petrifyDuration s; phase2 wie bei der Nekromantin
  //   (einmal, unverwundbar shieldDuration s).
  medusa: { name: 'Medusa', hp: 2200, speed: 0.6, reward: 75, leak: 6, radius: 18, color: '#5fae2f', boss: true,
    petrifyInterval: 6, petrifyCount: 2, petrifyRadius: 5, petrifyDuration: 4,
    phase2: { at: 0.5, petrifyInterval: 5, shieldDuration: 2 } },
  // Akt III, Sagenwesen der späteren Karten (B-396, Werte ungetestet).
  // Hydra: heilt sich selbst (selfHealPerSec = Anteil der maxHp je Sekunde), Gift unterbindet das.
  hydra: { name: 'Hydra', hp: 420, speed: 0.8, reward: 12, leak: 2, radius: 15, color: '#1f9e8e', selfHealPerSec: 0.03 },
  harpy: { name: 'Harpyie', hp: 70, speed: 1.6, reward: 6, leak: 1, radius: 10, color: '#d9663a', flying: true },
  // Talos: fällt er auf heel.at der maxHp, platzt die Ferse: Rüstung weg, Tempo mal heel.speedFactor.
  talos: { name: 'Talos', hp: 600, speed: 0.6, reward: 16, leak: 2, radius: 15, color: '#c98a3a', armor: 0.4, heel: { at: 0.5, speedFactor: 1.6 } },
  // Zerberus: je Drittel Leben ein Kopf; headSpeed = Tempo-Faktor nach verbliebenen Köpfen.
  cerberus: { name: 'Zerberus', hp: 420, speed: 1.0, reward: 12, leak: 2, radius: 14, color: '#7a3b34', headSpeed: { 3: 1, 2: 1.35, 1: 1.8 } },
  skeleton: { name: 'Skelett', hp: 18, speed: 0.9, reward: 1, leak: 1, radius: 10, color: '#e6e0cf' },
  // Glutling (B-170): slowImmune = immun gegen Frost-Slow und Einfrieren (Frost-Schaden wirkt normal);
  //   chillFactor = Anteil der Kälteschock-Verlangsamung, der trotzdem wirkt (0,5 = halbe Wirkung).
  ember: { name: 'Glutling', hp: 70, speed: 2.0, reward: 6, leak: 1, radius: 10, color: '#d79a2b', slowImmune: true, chillFactor: 0.5 },
  // Irrlicht (B-168): weicht Geschossen mit projectileSpeed < dodgeBelow (Kacheln/s) aus, nur jedes dodgeEvery-te trifft
  //   (fester Zähler je Irrlicht, kein Zufall). Kein Schaden von Explosionen, die anderen galten; nie Rückstoß.
  wisp: { name: 'Irrlicht', hp: 60, speed: 1.5, reward: 6, leak: 1, radius: 10, color: '#bff0ff', dodgeBelow: 11, dodgeEvery: 3 },
  // Fledermaus (B-167): flying = Flieger, nur Türme mit hitsAir zielen auf sie; Kanonen-Splash trifft sie nicht.
  bat: { name: 'Fledermaus', hp: 20, speed: 1.8, reward: 3, leak: 1, radius: 9, color: '#5d4a66', flying: true },
  // Panzerkäfer (B-169): shellHits = Schichten der Schale; jeder Treffer (nicht Lava) nimmt eine Schicht und macht 0 Schaden.
  beetle: { name: 'Panzerkäfer', hp: 120, speed: 1.0, reward: 10, leak: 2, radius: 12, color: '#2f7a3d', shellHits: 5 },
  // Klagegeist (B-214): schwebt (zählt nicht als Flieger). Alle stunInterval s lähmt er alle Türme im Umkreis
  //   stunRadius (Kacheln) für stunDuration s (gelähmte Türme schießen nicht).
  wail: { name: 'Klagegeist', hp: 70, speed: 1.3, reward: 8, leak: 1, radius: 10, color: '#d6def5', stunInterval: 6, stunRadius: 1.5, stunDuration: 1.5 },
  // Totengräber (B-213, Werte grob, Balancing in B-217): hält am nächsten zugeschütteten Grabhügel (MAPS.<id>.graveMounds)
  //   auf seinem Weg digTime Sekunden (Spielzeit, Einfrieren hält an) und gräbt digCount Gegner vom Typ digType aus,
  //   jeweils digSpacing Kacheln hinter dem Hügel. Stirbt er vorher, bleibt der Hügel zu.
//   digSpeed (B-247): Tempo der ausgegrabenen Gegner in Kacheln/s (mal enemySpeed-Modifikator).
//   walkGuard: Schaufel-Schild; solange er noch nicht gegraben hat und nicht gräbt, nimmt er diesen Anteil weniger Schaden.
  digger: { name: 'Totengräber', hp: 450, speed: 0.9, reward: 10, leak: 2, radius: 13, color: '#7d6c58',
    digTime: 2, digCount: 3, digType: 'skeleton', digSpacing: 0.3, digSpeed: 0.6, walkGuard: 0.4 },
};

// Zaubernde Endbosse (Ankündigung, Boss-Leiste zuerst, Gewitter-Ziel, Abstand zum Oger-König)
export const CASTER_BOSSES = ['necro', 'medusa'];

// Akt III, Besetzung einer Karte (MAPS.<id>.looks): nur Aussehen und Name, alle Werte kommen vom Typ `type`.
export const ENEMY_LOOKS = {
  hoplit: { name: 'Hoplit', type: 'grunt' },
  zentaur: { name: 'Zentaur', type: 'runner' },
  golem: { name: 'Golem', type: 'tank' },
  amazone: { name: 'Amazone', type: 'shielded' },
  zyklop: { name: 'Zyklop', type: 'boss' },
  // Noch auf keiner Karte besetzt
  heilpriesterin: { name: 'Heilpriesterin', type: 'healer' },
  orakel: { name: 'Orakel-Priester', type: 'mage' },
};
// Alle Gegner, die man kennen kann (Gegnerbuch, Alva): Typen und Aussehen, je eigener Merker
export const enemyCatalog = () => ({ ...ENEMY_TYPES, ...ENEMY_LOOKS });
export const enemyName = (key) => (ENEMY_LOOKS[key] ?? ENEMY_TYPES[key])?.name ?? key;
export const enemyType = (key) => ENEMY_LOOKS[key]?.type ?? key;
// Gegnername in einem Tooltip-Text der Karte ersetzen (MAPS.<id>.words)
export const mapText = (text, mapId) => (MAPS[mapId]?.words ?? []).reduce((t, [from, to]) => t.replaceAll(from, to), text);
// Bewegung der Akt-III-Figuren (gegner-akt3-motion.json; Strecken Entwurfs-px, Zeiten s, Winkel Grad)
export const AKT3_STYLE = {
  size: { cerberus: 1.35 }, // Zeichen-Maßstab je Figur (nur Optik); Zerberus so groß wie Talos und Hydra
  gait: { // bob = Hub, step = ein Schritt, sway = Schwanken
    hoplit: { bob: 2, step: 0.6, sway: 3 }, zentaur: { bob: 4, step: 0.34, sway: 3 },
    golem: { bob: 3, step: 1.1, sway: 4 }, amazone: { bob: 2, step: 0.8, sway: 3 }, minotaur: { bob: 2.5, step: 0.8, sway: 3 },
    zyklop: { bob: 3, step: 1.2, sway: 4 }, medusa: { bob: 1.5, step: 1, sway: 3 },
    heilpriesterin: { bob: 2.5, step: 0.8, sway: 3 }, orakel: { bob: 1.5, step: 0.9, sway: 2.5 },
    hydra: { bob: 0, step: 1.8, sway: 1.5 }, harpy: { bob: 0, step: 1, sway: 0 },
    talos: { bob: 2, step: 1.4, sway: 3 }, cerberus: { bob: 1.7, step: 0.9, sway: 2.5 },
  },
  // Gang im veränderten Zustand (lean = Neigung nach vorn in Grad)
  talosHeel: { bob: 2.6, step: 0.55, sway: 3, lean: 5 },
  cerberusHeads: { 2: { bob: 2, step: 0.6, sway: 3, lean: 3 }, 1: { bob: 2.6, step: 0.36, sway: 3.5, lean: 6 } },
  hydra: { breathe: 1.035, breathPeriod: 1.8, swap: 0.45, pulse: 1.06, pulsePeriod: 0.9,
    // Heilanzeige (live über der Figur): Ring am Boden und aufsteigende Plus, Maße in Spiel-px
    heal: { color: '#8dff6a', ink: '#2b1a10', ringRx: 40, ringFlat: 0.3, ringW: 3, ringInkW: 5.5, ringGrow: 0.18,
            count: 3, period: 1.2, rise: 30, start: 12, spread: 13, arm: 5.5, w: 3.6, inkW: 6.6 } },
  harpy: { flap: 0.15, height: 24, hover: 4, hoverHz: 1.6, shadowMin: 0.85 },
  talos: {
    plug: { scale: 1.18, pivot: [20.5, 91.1], period: 1.2 }, heart: { scale: 1.25, pivot: [46.2, 43.6], period: 0.5 },
    stream: { alpha: 0.55, scaleX: 1.2, pivot: [18.5, 92.4], period: 0.35 },
    burst: { life: 0.8, swapAt: 0.1, beamGrow: 0.15, beamFrom: 0.3, beamFade: 0.45, pivot: [19.8, 89.8], partLife: 0.7, spin: 40, shake: 2,
      parts: { teil1: [-26.4, -15.8], teil2: [-22.4, -14.5], teil3: [22.4, -17.2], teil4: [14.5, -22.4], teil5: [19.8, 9.2] } },
  },
  cerberus: {
    nod: { y: 1.3, period: 1.4, offset: 0.35 }, tail: { angle: 6, pivot: [22.4, 58.1], period: 0.7 }, speedLines: { alpha: 0.35, x: -3.3, period: 0.3 },
    // Feueratem (nur Optik, Mensch 25.12.): alle period s für length s aus jedem verbliebenen Kopf; mouths = [x, y, Richtung] in Figur-px
    fire: { period: 2.8, length: 0.9, reach: 34, flames: 7, radius: 8, colors: ['#ff6a1f', '#ffa62b', '#ffe16a'],
      mouths: { 3: [[43.5, 32, 0], [18, 46, -0.55], [69, 46, 0.55]], 2: [[43.5, 32, 0], [69, 46, 0.55]], 1: [[43.5, 32, 0]] } },
    puff: { size: 52.8, hold: 0.25, life: 0.6, from: 0.6, to: 1.35, rise: 9.2, jerk: 2.6, heads: { 2: [12.5, 33], 1: [61.4, 25.1] } },
  },
  charge: { bob: 3, step: 0.3, sway: 3, windup: 0.25, back: 6 },
  cast: 1.5, // Medusa zeigt so lange das Wirk-Bild
  // Ansage (#message) beim Erscheinen und Versteinern, Sekunden Echtzeit (bei jedem Tempo gleich lang lesbar)
  notice: { appear: 'Medusa ist da! Ihr Blick versteinert Eure Türme.', petrify: 'Medusa versteinert Eure Türme!', seconds: 3 },
  // Schild-Kreis der Amazone, solange ihre Rüstung hält (Farbe boss-shield, Kontur ink); radius = Anteil der Figurhöhe
  shield: { radius: 0.62, fill: 0.25, ink: 6, line: 3.5 },
  zyklop: {
    crackGlow: '#ffb02a', crackAlpha: 0.55, crackPulse: 1.6,
    eye: { pivot: [58.5, 31.2], scale: 1.14, alpha: 0.7, pulse: 1.1 },
    dust: { life: 0.5, from: 0.6, to: 1.25, pivot: [57.2, 140.4] },
  },
  medusa: {
    snakes: [[39.1, 37.7], [36.3, 29], [40.6, 21.8], [52.2, 18.8], [65.3, 21.8], [68.1, 29], [65.3, 37.7]],
    angle: 8, period: 1.2, offset: 0.17, tongueOn: 0.35, tongueOff: 0.45, dashSpeed: 16, stoneFloat: 4, stonePeriod: 1.8,
    eyes: [52.2, 34.8], // Augenmitte in Figur-px
  },
  stone: { // versteinerter Turm: anchor = Turmfuß im Zeichen, aim = Ziel des Strahls in Kacheln über dem Turmfuß
    filter: 'grayscale(1) brightness(0.92) contrast(0.85)', anchor: [42, 110], fade: 0.15, aim: 0.8,
    grow: 0.15, flicker: 0.7, flickerStep: 0.12, beamHeight: 2.4, // Strahl so viel dicker als die Zeichnung
    // Schriftzug über dem versteinerten Turm (Spiel-px; 844x390: 1 px = 0,7 CSS-px)
    label: { text: 'Versteinert!', font: '22px "Lilita One", "Trebuchet MS", sans-serif', size: 22, line: 5, color: '#fff3d2', ink: '#2b1a10', above: 88, pop: 0.3, popScale: 0.35 },
  },
};

// B-127: Boss-Merkmal statt Typname. Nimmt einen Gegner ({ type }) oder einen Typnamen.
export function isBoss(e) {
  const type = typeof e === 'string' ? e : e?.type;
  return Object.hasOwn(ENEMY_TYPES, type ?? '') && ENEMY_TYPES[type].boss === true;
}

// B-005/B-123: Wer die nächste Welle startet, während eine läuft, bekommt sofort einen Bonus nach Risiko:
// höchstens dieses Vielfache ihres Wellenbonus, wenn noch die volle Gegner-HP der laufenden Welle auf dem Feld ist.
export const EARLY_START_MAX = 3;

// B-298: Küstenwache: Kanonentreffer auf Boote im Wasser machen so viel Anteil mehr Schaden (Mensch 06.12.: 20 %)
export const BOAT_CANNON_BONUS = 0.2;
// B-298: Küstenwache: Gegner im Wasser sind nur für Türme mit hitsWater (TOWER_TYPES: nur die Kanone) wählbar
// B-298: Platzhalter-Optik des grauen Wegs der Küstenwache (render.js drawCoastGrey): Meer blau, Land hellgrau, Küstenlinie,
// Stege, Tore, Stadtfläche. Fällt mit der gemalten Szene (Teil B) weg.
export const COAST_GREY = { sea: '#4f8fc7', seaPathAlpha: 0.55, land: '#e6e6e3', coastLine: '#2f2f2f', coastWidth: 2, dock: '#8a5a2b', dockThick: 0.34,
  gate: '#b0402f', gateThick: 0.3, city: 'rgba(255, 224, 140, 0.2)', cityEdge: '#8a6d1f', label: '#1f1f1f', font: 0.42 };

export const GREY_GRAVEL = '#dcc9a0'; // Kiesbett auf grauen Teststrecken (race-gravel)
// Boxengasse auf grauen Teststrecken: Gasse, Boxen, Randlinie, Beschriftung
export const GREY_PIT = { lane: '#7b808a', box: '#ddd5c4', line: '#f6f1e4', width: 3, font: 0.45 };


// B-298 Teil B: Bewegung der Küstenwache (Bauvorlage Karte-Kuestenwacht.md, animationen.json), nur Optik. Zeiten in s
// (period = voller Hin-und-zurück-Zyklus), Wege in Rahmen-px. prefers-reduced-motion: alles in Anfangslage, rise steht mit
// still, ember, leap, flash, puffa, ball und splash unsichtbar. Schlüssel [Anteil, Wert ...] linear dazwischen.
export const COAST_MOTION = {
  bob: { period: 2.6, amp: 3.2 },
  curl: { period: 3.2, swing: 4, offset: -2 },
  wave: { period: 1.2, scale: [0.9, 1.08] },
  spin: { period: 6, pivots: { 'strudel-auge-l': [-6.8, -4.4], 'strudel-auge-r': [6.8, -4.4] } },
  rise: { period: 6, peak: 0.15, alpha: 0.9, shift: [40, -60], scale: [0.6, 1.5], still: 0.6 },
  drift: { period: 9, shift: [18, -6] },
  drift2: { period: 16, shift: [-26, 4] }, // B-299 Geisterflotte: Nebelbänder, langsamer, Gegenrichtung (Parallax)
  atem: { period: 7, alpha: [0.6, 1], still: 0.85 }, // B-299: Nebelbänder atmen (Deckkraft), reduced: stehend 0,85
  flick: { period: 0.5, scale: [0.88, 1.14] },
  ember: { period: 2.4, peak: 0.2, shift: [12, -40] },
  flash: { period: 3.6, on: 0.12, grow: 1.25 },
  puffa: { period: 3.6, peak: 0.2, alpha: 0.95, shift: [14, 10], scale: [0.4, 1.4] },
  ball: { period: 3.6, fall: 0.12, height: 80 },
  splash: { period: 3.6, keys: [[0.12, 0.2, 0.2, 1], [0.2, 1, 1.05, 1.05], [0.3, 1, 1, 1], [0.5, 0.6, 1, 0.6], [0.6, 0, 1, 0.6]] }, // [Anteil, Deckkraft, Maßstab x, y]
  ring: { period: 3.6, scale: [0.55, 1.5], alpha: [0.9, 0] },
  schaum: { period: 3.2, shift: 4, alpha: [0.3, 1] },
  glitzer: { period: 3, alpha: [0.1, 1] },
  swing: { period: 2.4, deg: 7 }, // Schiffsglocke an der Wellenanzeige: -deg bis +deg um den Aufhängepunkt (Ursprung der Figur)
  gull: { period: 9, path: [[-40, 6], [0, -8], [40, 6]] },
  leap: { period: 6, keys: [[0.55, 14, -30, 0], [0.65, 14, -30, 1], [0.75, -12, 0, 1], [0.88, 8, 35, 1], [0.92, 8, 35, 0]] }, // [Anteil, y, Grad, Deckkraft]
  walk: { period: 12, shift: 46 },
  licht: { period: 2.4, alpha: [0.62, 1], still: 0.85 }, // B-333 Pirateninseln Akt II: Alvas Lichtschein, reduced: stehend 0,85
};
// B-303b: Bewegung des Weihnachtsdorfs (V4 "Tannennacht im Lichterschein"), nur Optik, Zeiten in s (period = voller Zyklus),
// Maße in Rahmen-px. prefers-reduced-motion: alles in Anfangslage (Schnee steht, Funken und Rauch fehlen). Fenster, Ketten,
// Laternen, Schornsteine, Stern und Feuer liegen in src/scenes/xmas-scene.js. Die Werte der CSS-Ebene des Entwurfs
// (Zustände der Bauvorlage) standen nicht in den Dateien; hier nach den Zeiten der Bauvorlage und Vorbild COAST_MOTION gesetzt.
export const XMAS_MOTION = {
  window: { period: 1.7, phase: 0.37, alpha: [0, 0.3], color: '#ffd166' }, // Kerzenflackern der Fenster (Deckkraft des Lichts über der Scheibe)
  bulb: { period: 1.8, phase: 0.41, alpha: [0.2, 0.9], r: 2.1, glowR: 4.2, glowAlpha: 0.3, still: 0.7 }, // Lichterketten blinken, je dritte Birne versetzt
  lamp: { period: 4, alpha: [0.6, 1], rings: [[2.6, 0.05], [1.8, 0.07], [1.1, 0.1]], color: '#ffd166', dy: 0 }, // Hof [Radius mal r, Deckkraft], atmet
  smoke: { period: 5, puffs: 3, rise: 38, drift: 10, r: [4, 10], alpha: 0.32, peak: 0.25, color: '#cfe6e0' }, // Schornsteinrauch
  star: { period: 3.6, rings: 3, r: 64, scale: [0.55, 1.5], alpha: 0.5, width: 1.4, color: '#ffd166', glow: { r: 15, alpha: [0.1, 0.3], color: '#fff3b0' } }, // Sternringe am Baum
  fire: { period: 0.9, glow: [[58, 0.03], [38, 0.05], [22, 0.07]], color: '#ff9f2e', dy: -6, // Flackern des Feuerscheins (Radius, Deckkraft je Ring)
    sparks: { count: 7, period: 2.4, rise: 46, sway: 6, r: 1.6, peak: 0.2, colors: ['#ffb02e', '#ff7a1f', '#fff0a0'] } },
  ice: { period: 3, alpha: [0.1, 1], color: '#8fdcf5', r: 1.8, spots: [[112, 428], [150, 440], [182, 424], [128, 462], [174, 468]] }, // Eisfunkeln (wie glitzer)
  fog: { period: 9, shift: [18, -6], atem: { period: 7, alpha: [0.6, 1], still: 0.85 }, color: '#cfe6e0', scale: 1.6,
    // Nebelband = vier gestapelte Ellipsen [dx, dy, rx, ry, Deckkraft] (Index 2c nebel-band, Skala scale), nur im Außenrand
    parts: [[0, 0, 150, 15, 0.08], [-34, -4, 104, 11, 0.09], [46, 4, 88, 10, 0.08], [-6, 1, 58, 7, 0.07]],
    // die vier seitlichen Bänder (x -215 und 1110) sitzen weiter außen als im Entwurf (-150/-170/1010/1020), damit sie nie ins Feld ragen (Bauvorlage: Nebel nie über Bauplätzen)
    bands: [[80, 8], [480, 2], [870, 10], [1150, 20], [-210, 14], [20, 654], [430, 662], [840, 654], [1150, 650], [-230, 648], [-215, 250], [-215, 405], [1110, 262], [1110, 420]] },
  // Schneetreiben in drei Tiefen: Flockendurchmesser, Anzahl, Fallgeschwindigkeit (px/s), Deckkraft; wrap = Umlaufrahmen [x, y, Breite, Höhe]
  snow: { layers: [{ size: 2, count: 34, speed: 12, alpha: 0.7 }, { size: 3.5, count: 26, speed: 20, alpha: 0.6 }, { size: 6.5, count: 9, speed: 32, alpha: 0.4 }],
    sway: { amp: 7, period: 5 }, wrap: [-350, -150, 1600, 960], seed: 303, color: '#eef6f2' },
};
// Wiese neu (Normal "Aufbruch in Lindenbach" und Albtraum "Der Fluch von Lindenbach"): Bewegung der Figuren über der Szene (src/painted-meadow.js),
// nur Optik. Gemeinsame Klassen (wave, spin, rise, drift, drift2, glitzer, gull, bob, ember, atem) haben die Werte von COAST_MOTION;
// hier nur die neuen (wiese-v1-motion.json, wiese-albtraum-motion.json). Zeiten in s, Maße in Rahmen-px.
// hideReduced: Figuren, die bei prefers-reduced-motion entfallen; compact: Handy (Zeiger grob), je Gruppe so viele Figuren behalten
// (gleichmäßig aus der Liste gewählt, Bauvorlagen "Handy 844")
export const MEADOW_MOTION = {
  swing: { period: 3.2, deg: 9 }, // Schaukel: -deg bis +deg um die Aufhängung
  summ: { period: 1.6, rx: 5, ry: 4 }, // Bienen, Libellen: x = rx sin t, y = ry cos 2t
  blatt: { period: 7, peak: 0.15, alpha: 0.9, shift: [-18, 46], rot: 160 }, // Blütenblätter fallen
  blink: { period: 5.5, from: 0.92, to: 0.96, min: 0.1 }, // Augenpaare: Blinzeln zwischen from und to (Anteil der Periode), Höhe bis min
  hideReduced: ['glitzer', 'blatt', 'schmetterling-rosa', 'schmetterling-gelb'],
  compact: [{ names: ['glitzer'], keep: 28 }],
};
export const MEADOW_NM_MOTION = {
  hideReduced: ['gluehwuermchen', 'blatt-geist', 'glitzer', 'fledermaus'],
  compact: [{ names: ['gluehwuermchen'], keep: 14 }, { names: ['glitzer'], keep: 8 }, { names: ['nebel-band', 'nebel-band-duenn'], keep: 4 },
    { names: ['pilzschein'], keep: 3 }, { names: ['blatt-geist'], keep: 5 }],
};
// Eiswelt neu (Normal "Eishafen Frostmark" und Albtraum "Die Ewige Nacht von Frostmark"): Bewegung der Figuren über der Szene (src/painted-ice.js),
// nur Optik. Gemeinsame Klassen (wave, rise, drift, drift2, glitzer, gull, bob, blink, atem) haben die Werte von COAST_MOTION bzw. MEADOW_MOTION;
// hier nur die neuen (eiswelt-motion.json). Zeiten in s, Maße in Rahmen-px.
export const ICE_MOTION = {
  flacker: { period: 0.55, sx: 0.94, sy: 1.16 }, // Frostfeuer: Maßstab (1,1) -> (sx, sy), Fuß fest
  tauchen: { period: 12, keys: [[0, -30, 12, 0], [0.1, -24, 0, 1], [0.7, 16, -1, 1], [0.82, 22, 12, 0], [1, 30, 12, 0]] }, // Orca: [Anteil, dx, dy, Deckkraft], linear
  // Fenster (warmes Flackern wie XMAS_MOTION.window, als Hof um die Scheibe) und Laternenhöfe (wie XMAS_MOTION.lamp)
  window: { period: 1.7, phase: 0.37, alpha: [0.1, 0.45], color: '#ffd166', rings: [[1.3, 0.08], [0.9, 0.14], [0.5, 0.3]] },
  lamp: { period: 4, alpha: [0.6, 1], rings: [[2.6, 0.05], [1.8, 0.07], [1.1, 0.1]], color: '#ffd166' },
  // Schneetreiben in drei Tiefen (Normal: wenig, blaugrau, weiß wäre auf Schnee unsichtbar)
  snow: { layers: [{ size: 2, count: 12, speed: 8, alpha: 0.7 }, { size: 3.5, count: 8, speed: 14, alpha: 0.6 }, { size: 6.5, count: 3, speed: 22, alpha: 0.4 }],
    sway: { amp: 7, period: 5 }, wrap: [-350, -150, 1600, 960], seed: 309, color: '#a9c6dc' },
  hideReduced: ['glitzer', 'eisglitzer', 'frostfunke', 'nebel-band-eis'],
  compact: [{ names: ['eisglitzer'], keep: 52 }], // Handy: Glitzer jede zweite Position
};
export const ICE_NM_MOTION = {
  window: { period: 1.7, phase: 0.37, alpha: [0.1, 0.5], color: '#ffd166', rings: [[1.3, 0.08], [0.9, 0.14], [0.5, 0.3]] },
  snow: { layers: [{ size: 2, count: 48, speed: 16, alpha: 0.7 }, { size: 3.5, count: 36, speed: 26, alpha: 0.6 }, { size: 6.5, count: 12, speed: 40, alpha: 0.4 }],
    sway: { amp: 8, period: 5 }, wrap: [-350, -150, 1600, 960], seed: 310, color: '#eef6f2', compactKeep: 0.5 }, // Schneesturm; Handy: halb so viele Flocken
  hideReduced: ['glitzer', 'eisglitzer', 'frostfunke', 'nebel-band-eis', 'fledermaus-eis'],
  compact: [{ names: ['eisglitzer'], keep: 52 }, { names: ['nebel-band-eis'], keep: 3 }, { names: ['fledermaus-eis'], keep: 2 }],
};
// Vulkan neu (Normal "Der Drachenhort von Glutfels" und Albtraum "Der Drache ist erwacht"): Bewegung der Figuren und der Lava über der Szene
// (src/painted-volcano.js), nur Optik (vulkan-motion.json, Feld klassen). Zeiten in s, Maße in Rahmen-px; Anteile = Stand im Takt (0..1).
// keys: [Anteil, Wert, ...] linear zwischen den Stützstellen (ease: weich, sonst linear).
export const VOLCANO_MOTION = {
  rise: { alpha: [[0, 0], [0.15, 0.9], [1, 0]], to: [40, -60], scale: [0.6, 1.5], toNm: [50, -90] }, // Rauch aus Kratern und Schloten
  funke: { alpha: [[0, 0], [0.2, 1], [1, 0]], to: [10, -34], sway: 3 }, // Glutfunke steigt von der Lava
  atmen: { sx: 0.99, sy: 1.035, pivot: [0, 26] }, // Drache atmet: Maßstab hin und zurück um die Unterkante
  kopf: { keys: [[0, 0], [0.04, 0], [0.08, -9], [0.28, -9], [0.38, 1], [0.6, -2], [0.8, 2], [1, 0]] }, // Grad um den Halsansatz; hebt sich vor dem Feuer
  schwanz: { deg: [-7, 7] }, // Grad um die Wurzel, hin und zurück
  fluegel: { keys: [[0, 0], [0.33, -7], [0.66, 3], [1, 0]] }, // Grad um die Schulter
  // Feuer-Takt 10 s: Anteil -> [Deckkraft, Maßstab]; Maßstab wird mit dem Maßstab der Position multipliziert
  feuerstoss: { keys: [[0, 0, 0.2], [0.06, 0, 0.2], [0.2, 1, 1], [0.25, 1, 1.06], [0.3, 1, 1], [0.4, 0, 0.8], [1, 0, 0.8]] },
  puff: { fade: [0.05, 0.45], alpha: 0.9, to: [14, -34], scale: [0.6, 1.5] }, // Rauchwölkchen aus den Nüstern, Fenster 5 bis 45 %
  ringe: { scale: [0.3, 2.4], alpha: 0.9 }, // Glutringe am Stromeinlauf (drei Phasen)
  glitzer: { alpha: [0.1, 1] }, // Schatzglanz
  // Albtraum
  blink: { shut: [0.86, 0.89, 0.92, 0.95] }, // Augen: offen bis 86 %, zu bei 89 bis 92 %, wieder offen bei 95 %
  fall: { alpha: [[0, 0], [0.12, 0.8], [0.8, 0.8], [1, 0]], from: [0, -34], to: [10, 52], deg: 160 }, // Ascheregen (nur Außenrand)
  flacker: { sx: [1, 0.94, 1.04, 0.97], sy: [0.9, 1.12, 0.95, 1.05], alpha: [0.85, 1], pivot: [0, 10] }, // brennende Ruinen, Flamme am Maul
  ball: { fire: [0.12, 0.3, 0.4], travel: 0.85, scale: [1, 1.4] }, // Feuerball: erscheint bei 12 %, fliegt 85 % der Figurbreite, erlischt bei 40 %
  funkenflug: { keys: [[0, 0], [0.1, 0], [0.14, 1], [0.3, 1], [0.55, 0], [1, 0]], to: [0.14, -0.1] }, // Anteil der Figurbreite
  puff2: { keys: [[0, 0], [0.18, 0], [0.34, 0.85], [0.8, 0], [1, 0]], scale: [1, 1.6], dy: -24 }, // Glutwolke an der Flammenspitze
  drift: { dx: 14, alpha: [0.55, 1] }, // Aschewolken im Rand
  // Handy 844: Funken, Glitzer und Aschenflocken jede zweite Position (keep = Zahl der verbleibenden Figuren je Name)
  compact: [{ names: ['glut-funke'], keep: 12 }, { names: ['gold-glanz'], keep: 8 }],
  compactNm: [{ names: ['glut-funke'], keep: 16 }, { names: ['gold-glanz'], keep: 8 }, { names: ['asche-flocke'], keep: 16 }],
};

// B-298: Gegnerboote im Wasser (Bauvorlage Abschnitt Gegnerboote): Boot und Kielwasser unter dem Gegner, Ursprung = Fußpunkt
// (e.x, e.y). bigRadius: Gegner ab diesem Radius (Bosse, Trolle) fahren das große Boot; bobPhase: Phase je
// Gegner = (id * bobPhase) mod bob.period; fade: Boot bleibt nach der Landung so viele s am Steg und blendet aus; hit:
// Kanonentreffer im Wasser (Kugel fällt, Fontäne und Ring) auf (e.x, e.y + dy), so lange life s.
export const COAST_BOAT = { bigRadius: 14, bobPhase: 0.7, fade: 1, hit: { dy: 8, life: 3.6 } };

// B-124: Karten mit mehreren Eingängen: Gegner (ohne feste Seite) kommen in Schüben von `burst` Gegnern je Seite,
// und je Welle startet eine Seite `offset` Sekunden später (die Seite wechselt von Welle zu Welle).
export const LANE_ASYNC = { burst: 5, offset: 6 };

// B-210: Friedhof-Spawns (Karten mit MAPS.<id>.graveyards). interval: Trupp-Takt in s, size: Skelette je Trupp,
// spacing: Abstand der Skelette eines Trupps in s, fromWave: erste Welle mit Trupps, type: Gegnertyp der Trupps,
// speed: Tempo der Trupp-Skelette in Kacheln/s (B-247: langsamer als beschworene Skelette, mal enemySpeed-Modifikator).
// interval: Sekunden zwischen Trupps (Normal); intervalNightmare: im Albtraum (Spieler-Feedback: Normal war zu schwer)
export const GRAVEYARD = { interval: 14, intervalNightmare: 12, size: 4, spacing: 0.6, fromWave: 3, type: 'skeleton', speed: 0.6 };

// B-121: Nach Wellenende startet die nächste Welle nach so vielen Sekunden Spielzeit automatisch (nicht vor Welle 1).
export const AUTO_WAVE_DELAY = 5;
// Schalter Auto-Start: localStorage-Schlüssel ('1' an, '0' aus) und Standard ohne gespeicherte Wahl.
export const AUTO_WAVE_SETTING = { storageKey: 'td-auto-wave', defaultOn: true };

// Leiste oben in schmalen Desktopfenstern (CSS-px): menuRoom = Platz links für den Home-Knopf, gap = Abstand Holzleiste zu
// den Knöpfen, pickGap = Abstand der Kartenwahl zu den Knöpfen, edge = kleinster Abstand zum Fensterrand
export const TOP_BAR = { menuRoom: 60, gap: 8, pickGap: 16, edge: 4 };

// Ankündigung schwerer Boss-Wellen (alle Karten, auch ohne Horde): Namen und sachlicher Tipp; necro, sobald eine Nekromantin dabei ist
export const BOSS_ANNOUNCE = {
  name: 'Boss-Welle', finale: 'Das große Finale',
  tips: { boss: 'Bosse lassen sich nicht einfrieren.', necro: 'Die Nekromantin beschwört Skelette.', medusa: 'Medusa versteinert zwei Türme zugleich.' },
};
// B-317: großes Banner beim ersten Erscheinen der Sonderwellen-Warnung, so viele Sekunden (ohne Pausenzeit)
// Karte nur im Seitenrand neben dem Feld (min/maxWidth in Fenster-px); towerOverhang: so weit ragen Türme seitlich über ihr
// Feld hinaus (Feld-px bei 1x), diesen Streifen lässt die Karte frei
export const WAVE_BANNER = { seconds: 5, towerOverhang: 16, minWidth: 150, maxWidth: 220 };

// B-123: Münz-Explosion an der Goldanzeige beim Frühstart-Bonus (Darstellung, in CSS-px und Sekunden)
export const COIN_BURST = { count: 12, minDist: 35, maxDist: 75, fall: 40, duration: 1.0, stagger: 0.25 };

// B-005/B-123: Frühstart-Bonus der Welle `wave` bei Risiko `risk` (0..1, Anteil der Gegner-HP auf dem Feld).
// Einzige Stelle der Formel; Spiel-Logik und HUD nutzen sie.
export function earlyStartBonus(wave, risk) {
  const share = Number.isFinite(risk) ? Math.min(1, Math.max(0, risk)) : 0;
  return Math.floor(waveBonus(wave) * EARLY_START_MAX * share);
}

export function waveBonus(wave) {
  return 10 + wave;
}

// true = alle normalen Karten von Anfang an spielbar (Albtraum bleibt an alle Sterne gebunden).
// false (05.12.): Kapitel-Freischaltung, ein Kapitel öffnet, wenn jede Karte im vorigen Kapitel mind. 1 Stern hat.
export const ALL_MAPS_OPEN = false;
// B-232: kleiner deterministischer Zufall (mulberry32), liefert Zahlen in [0, 1)
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const listHp = (counts) => Object.entries(counts).reduce((s, [type, c]) => s + ENEMY_TYPES[type].hp * c, 0);

// B-232/B-316: Anzahl je normalem Gegnertyp nach Thema (factors, atLeast, fill, trim). reference: unveränderte Welle, deren
// Gesamt-HP das Band band ([unten, oben] als Faktor) vorgibt; bosses: Boss-Typen der neuen Welle. order: Typen in Reihenfolge des Auftretens.
function themeCounts(reference, normals, bosses, theme, band) {
  const order = [];
  const counts = {};
  for (const { type } of normals) {
    if (!(type in counts)) order.push(type);
    counts[type] = (counts[type] || 0) + 1;
  }
  const target = reference.reduce((s, e) => s + ENEMY_TYPES[e.type].hp, 0);
  for (const type of order) counts[type] = Math.round(counts[type] * (theme.factors[type] ?? 1));
  for (const [type, min] of Object.entries(theme.atLeast || {})) {
    if (!(type in counts)) order.push(type);
    counts[type] = Math.max(counts[type] || 0, min);
  }
  const bossHp = bosses.reduce((s, type) => s + ENEMY_TYPES[type].hp, 0);
  const [low, high] = band;
  const fill = theme.fill || [];
  for (let i = 0; fill.length && listHp(counts) + bossHp < target * low; i++) {
    const type = fill[i % fill.length];
    if (!(type in counts)) order.push(type);
    counts[type] = (counts[type] || 0) + 1;
  }
  const trim = theme.trim || [];
  for (let i = 0, misses = 0; misses < trim.length && listHp(counts) + bossHp > target * high; i++) {
    const type = trim[i % trim.length];
    if (counts[type] > 0) { counts[type]--; misses = 0; } else misses++;
  }
  return { order, counts };
}

// HP-Multiplikator pro Welle: Gegner werden mit jeder Welle zäher.
// Welle 1-5 moderat (+15 %), Welle 5-10 steil (+26 %), danach +11 % (B-125: vorher +7 %, Spätphase war zu leicht).
// B-182: lateGrowth ersetzt HP_GROWTH.late (Albtraum-Modus: NIGHTMARE.hpGrowthLate).
export function hpScale(wave, lateGrowth = HP_GROWTH.late) {
  const early = Math.min(wave, 5) - 1;
  const mid = Math.max(Math.min(wave, 10) - 5, 0);
  const late = Math.max(wave - 10, 0);
  return Math.pow(HP_GROWTH.early, early) * Math.pow(HP_GROWTH.mid, mid) * Math.pow(lateGrowth, late);
}

// Spätphase (B-013): ab dieser Welle laufen Heiler in der Troll-Gruppe mit, ab der Welle danach kommen
// pro Welle ein Troll und zwei Flitzer mehr dazu. Die Wellen 1-13 bleiben davon unberührt.
const LATE_WAVE = 14;

// B-127: In dieser Welle kommt die Nekromantin statt des Oger-Königs (Anzahl NECRO_WAVE_COUNT)
export const NECRO_WAVE = 15;
// Anzahl Nekromantinnen in Welle NECRO_WAVE, Normal und Albtraum (Spieltest 28.11.: zwei waren im Albtraum nicht ohne
// Lebensverlust schaffbar; Entscheidung des Menschen: in beiden Modi nur eine)
export const NECRO_WAVE_COUNT = 1;
// Letzte Welle: Oger-König UND Nekromantin (Wunsch des Menschen); Anzahl Nekromantinnen dort (vorläufig)
export const FINAL_WAVE_NECROS = 1;
// 30.11. (Wunsch des Menschen): in der letzten Welle kommen die Nekromantinnen so viele Sekunden nach den Oger-Königen
// (die Nekromantin ist schneller und lief sonst mit ihnen zusammen)
export const FINAL_NECRO_DELAY = 6;

// B-171: Die neuen Gegner in den Wellen. from = erste Welle, count = Anzahl in Welle from, perWave = Zuwachs je Welle
// danach (abgerundet), max = Obergrenze, gap = Sekunden zwischen zwei Gegnern der Gruppe.
// Fledermäuse kommen als Schwarm nach den Flitzern, Glutlinge danach, Panzerkäfer zwischen den Trollen,
// Irrlichter mit großen Abständen am Ende (vor den Bossen).
export const NEW_ENEMY_WAVES = {
  bat: { from: 6, count: 2, perWave: 0.5, max: 9, gap: 0.3 }, // mehr Fledermäuse (Wunsch des Menschen 27.11.)
  ember: { from: 8, count: 2, perWave: 0.25, max: 5, gap: 0.6 },
  beetle: { from: 11, count: 3, perWave: 0.25, max: 5, gap: 1.0, offset: 0.5 }, // offset: Sekunden nach dem ersten Troll
  wisp: { from: 10, count: 1, perWave: 0.2, max: 3, gap: 1.5 },
  // B-214: Klagegeister nur auf den Karten in maps (Werte grob, Feinabstimmung B-217)
  wail: { from: 9, count: 1, perWave: 0.4, max: 3, gap: 1.5, maps: ['graveyard', 'ice', 'fork', 'volcano', 'pirates', 'xmas', 'race', 'mine', 'coast', 'manta'] }, // B-217: perWave 0.2 -> 0.4; alle Karten außer Wiese (Mensch 19.12.), außer Friedhof per newEnemyScale gedämpft
  digger: { from: 7, count: 1, perWave: 0.2, max: 3, gap: 2.0, maps: ['graveyard', 'mine', 'ice', 'volcano', 'pirates', 'fork'] }, // B-213: nur auf maps; B-367 fünf weitere Karten
};

// B-171: Anzahl eines neuen Gegnertyps in Welle `wave` (0 vor seiner ersten Welle). Karten können die Anzahl über
// MAPS.<id>.newEnemyScale[type] (Faktor, abgerundet, mindestens 1) dämpfen oder verstärken.
export function newEnemyCount(type, wave, mapId, scales = MAPS[mapId]?.newEnemyScale) {
  const w = NEW_ENEMY_WAVES[type];
  if (!w || wave < w.from || (w.maps && !w.maps.includes(mapId)) || MAPS[mapId]?.excludeEnemies?.includes(type)) return 0;
  const n = Math.min(w.max, w.count + Math.floor((wave - w.from) * w.perWave));
  const scale = scales?.[type] ?? 1;
  return scale === 1 ? n : scale <= 0 ? 0 : Math.max(1, Math.floor(n * scale));
}

// B-179 (vorläufige Werte, Balancing folgt): gemischtere Mitte. Zusätzliche Gegner je Welle zu den normalen Gruppen
// (Trolle, Heiler, Schildträger; nur Typen, die in der Welle ohnehin schon vorkommen). Wellen 5 und 10 bleiben gleich.
export const WAVE_EXTRAS = {
  6: { tank: 1 },
  7: { healer: 1 },
  9: { shielded: 1 },
  11: { healer: 1 },
  12: { shielded: 1 },
};

// B-179: Elite-Gegner ab Welle `from`: count in Welle from, danach +1 je `every` Wellen, höchstens max. Gewählt werden
// gleichmäßig verteilte Gegner der Typen `types` (feste Auswahl, kein Zufall); die Eigenschaft wechselt reihum (traits).
// swift: Tempo mal speed; shield: einmaliger Schild (wie der Magier-Schild) von wardShare * maxHp;
// regen: heilt healPerSec * maxHp pro Sekunde, erst pauseAfterHit s nach dem letzten HP-Schaden (0 = immer).
// Normalmodus viel leichter (Wunsch des Menschen 28.11.); die Albtraum-Werte stehen in NIGHTMARE.elite. Elite-Gegner bringen rewardFactor mal so viel Gold. Flag enemy.elite fürs Abzeichen.
export const ELITE = {
  from: 10, count: 1, every: 3, max: 3,
  types: ['grunt', 'runner', 'tank', 'shielded'],
  traits: ['shield', 'regen'], // 'swift' (Werte unten) zu stark gegen Zwei Fronten, Balancing 27.11.
  swift: { speed: 1.35 },
  shield: { wardShare: 0.15 },
  regen: { healPerSec: 0.01, pauseAfterHit: 2 },
  rewardFactor: 1.5,
};

// Spieltest 28.11. (Welle 10 im Albtraum zu schwer): Oger-König dieser Wellen ohne zweite Phase, ohne Heilung und ohne
// Magier-Schild. 30.11.: gilt in allen Modi (Albtraum darf nicht leichter sein als Normal).
export const PLAIN_BOSS_WAVES = [10];

// B-182: Albtraum-Modus. Gilt zusätzlich zu den Karten-Modifikatoren.
// goldFactor: mal START_GOLD (gerundet); rewardFactor: mal Kopfgeld (gerundet, mindestens 1); lives: Start- und Höchstleben
// (auch Grenze der Reparatur); repairUses: Einsätze der Reparatur; hpGrowthLate: ersetzt HP_GROWTH.late;
// eliteBonus: Elite-Gegner mehr je Welle (auch über ELITE.max hinaus); eliteEarlier: so viele Wellen früher ab ELITE.from;
// hpSteps (B-189): Gegner-Leben ab Welle from mal factor (siehe nightmareHpFactor).
// B-186 (28.11., grob, Feinabstimmung macht der Mensch): vorher goldFactor 0.7, rewardFactor 0.8, hpGrowthLate 1.18,
// eliteEarlier 2. Damit scheiterten Kanonen-Mix und perfektes Spiel schon in Welle 2-10 (Start-Gold reichte nicht).
// Damals gemessen (dt 1/30): Kanonen-Mix scheitert in Welle 10-16 (normal 16-20), perfektes Spiel
// erreicht Welle 19-20 (meist knapp verloren, Zangenangriff ohne Lebensverlust); Start-Gold kürzen kippt Eiswelt und
// Zwei Fronten schon in Welle 2-3.
// B-189 (28.11., Entscheidung des Menschen „deutlich“ nach eigenem Spiel: Albtraum war leicht): Elite ab Welle 8
// (eliteEarlier 0 -> 2) mit einem mehr (eliteBonus 1 -> 2); hpSteps neu (Gegner-Leben gestuft, auch Bosse und Elite;
// Lava und Meteor wachsen nicht mit). Erster Versuch (hpFactor 1.4 ab Welle 1, rewardFactor 0.8) war im Spieltest des
// Menschen zu schwer (verloren in Welle 1-5); jetzt Wellen 1-7 und Gold wie bisher, ab Welle 12 +40 %, dazwischen +20 %
// (rewardFactor 0.9 -> 1).
export const NIGHTMARE = {
  // Mensch 22.12. (B-394): Akt I und II sind gleich schwer, die Aufschläge sind abgeschaltet. Die Werte bleiben für die
  // spätere Extra-Herausforderung je Karte (dann active: true für diesen Modus).
  active: false,
  goldFactor: 1, rewardFactor: 1, lives: 5, repairUses: 1, hpGrowthLate: 1.16, eliteBonus: 1, eliteEarlier: 2,
  hpSteps: [{ from: 8, factor: 1.2 }, { from: 12, factor: 1.3 }],
  // Spieltest 29.11. (kleine Gegner verpuffen sofort, Bosse sind eine plötzliche Wand): Leben je Gegnertyp mal Faktor
  // (ab Welle 1, zusätzlich zu hpSteps). Trolle schwächer (Spieler-Feedback; in den Simulationen brachen fast nur sie durch).
  // Aufrüst-Skript 20 Türme ohne/mit Fähigkeiten vorher -> jetzt: Wiese 14/19 -> 15/gewonnen, Eiswelt 17/20 -> 20/gewonnen,
  // Zangenangriff 18/gewonnen -> 20/gewonnen, Zwei Fronten 10/10 -> 13/18, Vulkan 13/20 -> 18/20; Kanonen-Mix scheitert weiter.
  // 30.11. (Entscheidung des Menschen: Albtraum darf nirgends leichter sein als Normal): Abschläge für Trolle (0.85) und
  // Bosse (0.75) gestrichen, Normal bleibt unverändert (gesenkte Grundwerte machten Normal zu leicht, test:balance).
  typeHp: { grunt: 1.2, runner: 1.2 },
  // Spieltest 30.11. (Wunsch: normale Gegner stärker): normale Gegner (nicht Bosse, nicht HEAVY_TYPES) mal normalHp
  normalHp: 1,
  // Spieltest 30.11. (Vorschlag des Menschen): Anzahl Goblins und Flitzer je Welle mal weakCount (gerundet), mehr Gold
  // für Trolle und Bosse. 1.5: bestes Gold-Skript (goldSearch) gewinnt ohne Fähigkeiten auf 5 von 6 Karten
  // (Zwei Fronten Welle 19); 2: alle Karten verlieren Leben; 1: nur Zangenangriff.
  weakCount: 1.5,
  // Spieltest 28.11. (Welle 15 zu schwer): Elite höchstens mal specialHpCap; Bosse behalten den vollen Faktor
  specialHpCap: 1.2,
  // Spieltest 30.11. (Entscheidung des Menschen: Trollhorde in Welle 20 kaum schaffbar): Trolle (HEAVY_TYPES) höchstens
  // mal heavyHpCap aus hpSteps (statt 1.3 ab Welle 12)
  heavyHpCap: 1.15,
  // Elite im Albtraum (ersetzt ELITE.shield/regen): Heilung immer, auch unter Beschuss (Entscheidung des Menschen 28.11.)
  // Spieltest 28.11. (Welle 15 kaum schaffbar, Eliten zu stark): Schild 0.3 -> 0.18, Heilung 0.025 -> 0.012 (knapp über Normalmodus), eliteBonus 2 -> 1,
  // specialHpCap 1.3 -> 1.2, Leben ab Welle 12 mal 1.3 statt 1.4
  elite: { shield: { wardShare: 0.18 }, regen: { healPerSec: 0.012, pauseAfterHit: 0 } },
  // Boss-Verstärkung (Wunsch des Menschen 28.11.): Nekromantin beschwört zusätzlich necroBats Fledermäuse je Beschwörung
  // (in Phase 2 necroBatsP2); Oger-König bekommt eine zweite Phase: bei at * maxHp Schild für shieldDuration s und
  // danach Tempo mal speedFactor (Wut). necroPhase2 ersetzt Werte der Nekromantin-Phase 2 (Spieltest 28.11.: Phase 2
  // kaum spürbar): schnellerer Takt, mehr Skelette und Wut-Tempo.
  bossBuff: {
    necroBats: 1, necroBatsP2: 2,
    ogrePhase2: { at: 0.5, shieldDuration: 1.5, speedFactor: 1.2 }, // Spieltest 28.11.: Schild 2 -> 1.5 s, Wut 1.35 -> 1.2
    necroPhase2: { summonInterval: 5, summonCount: 4, speedFactor: 1.3 }, // Spieltest 28.11.: Takt 3 -> 5 s (zu oft)
  },
};

// Spieltest 30.11.: Typen, die für NIGHTMARE.normalHp nicht als „normale Gegner“ zählen (neben den Bossen)
export const HEAVY_TYPES = ['tank'];

// Spieltest 22.12. (Mensch: Flitzer und Co. sterben immer): mehr Leben für die leichten Gegner ab Welle from (Werte ungetestet)
export const LIGHT_HP = { from: 4, factor: { runner: 1.6, bat: 1.5, grunt: 1.3 } };
export function lightHpFactor(wave, type) {
  return wave >= LIGHT_HP.from ? LIGHT_HP.factor[type] ?? 1 : 1;
}

// B-189: Leben-Faktor der Gegner in Welle `wave`: factor der letzten Stufe aus mods.hpSteps mit from <= wave, sonst 1
// (Normalmodus ohne hpSteps immer 1). special = Elite: höchstens mods.specialHpCap.
// type: Gegnertyp, zusätzlich mal mods.typeHp[type] (Spieltest 29.11.: kleine Gegner verpuffen, Bosse als plötzliche Wand).
export function nightmareHpFactor(wave, mods = {}, special = false, type = null) {
  let f = 1;
  for (const step of mods?.hpSteps || []) if (wave >= step.from) f = step.factor;
  if (special && mods?.specialHpCap) f = Math.min(f, mods.specialHpCap);
  // heavyHpCap (Spieltest 30.11.: Trollhorde in Welle 20 kaum schaffbar): Stufen-Faktor der HEAVY_TYPES höchstens so hoch
  if (HEAVY_TYPES.includes(type) && mods?.heavyHpCap) f = Math.min(f, mods.heavyHpCap);
  // normalHp (Spieltest 30.11.): alle Gegner außer Bossen und HEAVY_TYPES zusätzlich mal normalHp
  const normal = type && !isBoss(type) && !HEAVY_TYPES.includes(type) ? mods?.normalHp ?? 1 : 1;
  // B-281: Karten-Faktor für einzelne Typen in frühen Wellen (earlyHp = { until, factor, types }), danach unverändert
  const E = mods?.earlyHp, early = E && wave <= E.until && E.types.includes(type) ? E.factor : 1;
  return f * (mods?.typeHp?.[type] ?? 1) * normal * early; // Typ-Faktor nach der Elite-Grenze (Elite-Grunzer nicht schwächer als normale)
}

// B-179: Anzahl der Elite-Gegner in Welle `wave` (0 vor ELITE.from). mods (B-182): { eliteBonus, eliteEarlier }.
export function eliteCount(wave, mods = {}) {
  const bonus = mods.eliteBonus ?? 0;
  const from = ELITE.from - (mods.eliteEarlier ?? 0);
  if (wave < from) return 0;
  return Math.min(ELITE.max + bonus, ELITE.count + bonus + Math.floor((wave - from) / ELITE.every));
}

// B-179: markiert eliteCount(wave) Einträge der Spawn-Liste (gleichmäßig verteilt unter ELITE.types) mit elite = Eigenschaft.
function markElites(list, wave, mods) {
  const n = eliteCount(wave, mods);
  const pool = list.filter((e) => ELITE.types.includes(e.type));
  const k = Math.min(n, pool.length);
  for (let i = 0; i < k; i++) pool[Math.floor(((i + 0.5) * pool.length) / k)].elite = ELITE.traits[(wave + i) % ELITE.traits.length];
}

// Spawn-Liste einer Welle ohne Karten-Horde (Grundwelle).
// scales: Faktoren der neuen Gegner (Standard: MAPS.<id>.newEnemyScale).
function baseWaveFor(wave, mapId, mods = {}, scales = MAPS[mapId]?.newEnemyScale, shortFinal = false) {
  const list = [];
  let t = 0;
  const extras = WAVE_EXTRAS[wave] || {};
  const add = (type, count, gap) => {
    if (!(count > 0)) return;
    for (let i = 0; i < count; i++) {
      list.push({ type, at: t });
      t += gap;
    }
    t += 1;
  };

  const lateTanks = Math.max(wave - LATE_WAVE, 0);
  const lateRunners = 2 * lateTanks;
  // weakCount (Albtraum, Spieltest 30.11.): mehr Goblins und Flitzer, mehr Gold für die starken Gegner
  const weak = (n) => Math.round(n * (mods?.weakCount ?? 1)); // Albtraum
  add('grunt', weak(6 + wave * 3), Math.max(0.3, 0.9 - wave * 0.04));
  if (wave >= 3) add('runner', weak(3 + wave * 2 + lateRunners), 0.35);
  const extra = (type) => {
    const n = newEnemyCount(type, wave, mapId, scales);
    if (n) add(type, n, NEW_ENEMY_WAVES[type].gap);
  };
  extra('bat');
  extra('ember');
  const tankStart = t;
  if (wave >= 5) add('tank', Math.floor(wave / 2) + 1 + lateTanks + (extras.tank || 0), 1.0);
  // B-171: Panzerkäfer laufen zwischen den Trollen mit (verlängern die Welle nicht)
  const beetles = newEnemyCount('beetle', wave, mapId, scales);
  for (let i = 0; i < beetles; i++) list.push({ type: 'beetle', at: tankStart + NEW_ENEMY_WAVES.beetle.offset + i * NEW_ENEMY_WAVES.beetle.gap });
  if (beetles) list.sort((a, b) => a.at - b.at);
  add('shielded', (wave >= 9 ? 1 + Math.floor((wave - 9) / 2) : 0) + (extras.shielded || 0), 1.0);
  // B-126: Magier laufen kurz nach der Troll-Gruppe
  if (wave >= 8) add('mage', 1 + Math.floor((wave - 8) / 4), 1.5);
  if (wave < LATE_WAVE) add('healer', (wave >= 7 ? 1 + Math.floor((wave - 7) / 4) : 0) + (extras.healer || 0), 1.2);
  // Spätphase: Heiler laufen mitten in der Troll-Gruppe mit, statt ihr als letzte Gruppe hinterherzulaufen
  if (wave >= LATE_WAVE) {
    const healers = 2 + Math.floor((wave - LATE_WAVE) / 3);
    for (let i = 0; i < healers; i++) list.push({ type: 'healer', at: tankStart + 2 + i * 2 });
    list.sort((a, b) => a.at - b.at);
  }
  extra('wisp');
  extra('wail'); // B-214: Klagegeister am Ende (nur Karten in NEW_ENEMY_WAVES.wail.maps)
  extra('digger'); // B-213: Totengräber (nur Karten aus NEW_ENEMY_WAVES.digger.maps)
  // B-127: Bosse in jeder 5. Welle; in Welle NECRO_WAVE kommt die Nekromantin statt des Oger-Königs
  // Letzte Welle: die Nekromantinnen ersetzen ebenso viele Oger-Könige
  const finalNecros = wave === MAX_WAVES || shortFinal ? FINAL_WAVE_NECROS : 0;
  const bosses = wave === NECRO_WAVE ? NECRO_WAVE_COUNT : Math.floor(wave / 10) + 1 - finalNecros;
  if (wave % 5 === 0) add(wave === NECRO_WAVE ? 'necro' : 'boss', bosses, 3);
  if (finalNecros) t += FINAL_NECRO_DELAY;
  add('necro', finalNecros, 3);
  markElites(list, wave, mods);
  return list;
}

// B-318: die Sonderwellen eines Spiels in der Reihenfolge der HORDE.slots (ohne Seed die ersten aus dem Vorrat, mit Seed
// verschiedene per Fisher-Yates gezogen).
export function hordeDraw(mapId, seed) {
  const pool = [...(MAPS[mapId]?.horde?.pool ?? [])];
  if (Number.isInteger(seed)) {
    const rand = mulberry32((seed ^ 0x318) >>> 0);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  }
  return pool.slice(0, HORDE.slots.length);
}

// B-316: Sonderwelle der Karten-Horde ({ name, factors, ... }) oder null. seed (B-318): Ziehung des Spiels.
export function hordeWave(wave, mapId, seed) {
  const slot = HORDE.slots.indexOf(wave);
  const entry = slot < 0 ? null : hordeDraw(mapId, seed)[slot];
  if (!entry) return null;
  const home = HORDE.slots.indexOf(entry.home);
  if (slot === home) return entry;
  const scale = HORDE.slotSize[slot] / HORDE.slotSize[home];
  return { ...entry, atLeast: Object.fromEntries(Object.entries(entry.atLeast || {}).map(([type, n]) => [type, Math.round(n * scale)])) };
}

// B-317: Gold-Nachschub vor der Sonderwelle `wave` (0, wenn keine oder die Karte keinen hat). Hängt am Platz, nicht an der Welle.
export function hordeSupply(wave, mapId) {
  return MAPS[mapId]?.horde?.supply?.[HORDE.slots.indexOf(wave)] ?? 0;
}

// B-316: Reihenfolge der normalen Gegner einer Horden-Welle: je Typ eine Gruppe wie in der Grundwelle; die HORDE.heavy-Typen
// bilden zusammen eine Kolonne, in der die HORDE.mixed-Typen gleichmäßig verteilt mitlaufen.
function hordeOrder(order, counts) {
  const group = (type) => Array(counts[type] || 0).fill(type);
  const spread = (list) => list.map((type, i) => ({ type, key: (i + 0.5) / list.length }));
  const column = [...spread(HORDE.heavy.flatMap(group)), ...HORDE.mixed.flatMap((type) => spread(group(type)))]
    .sort((a, b) => a.key - b.key)
    .map((e) => e.type);
  const inColumn = (type) => HORDE.heavy.includes(type) || HORDE.mixed.includes(type);
  const out = [];
  let placed = false;
  for (const type of order) {
    if (!inColumn(type)) out.push(...group(type));
    else if (!placed && HORDE.heavy.includes(type)) { out.push(...column); placed = true; }
  }
  if (!placed) out.push(...column);
  return out;
}

// B-316: baut die Horden-Welle. reference = unveränderte Welle der Karte (HP-Band, Dauer, Boss-Abstände), source = Welle
// mit den Faktoren der Horde, theme = Sonderwelle oder horde.normal, bossList = eigene Boss-Liste oder undefined.
function applyHorde(reference, source, theme, bossList, wave, mods, excluded = []) {
  // Von der Karte ausgeschlossene Typen fallen weg, fill füllt das HP-Band wieder auf (reference bleibt unverändert)
  const normals = (list) => list.filter((e) => !isBoss(e) && !excluded.includes(e.type));
  const bosses = bossList ?? source.filter((e) => isBoss(e)).map((e) => e.type);
  const { order, counts } = themeCounts(reference, normals(source), bosses, theme, HORDE.hpBand);
  // kartenexklusive Typen (Klagegeister, Totengräber) behalten exakt ihre Anzahl aus newEnemyCount, auch in Sonderwellen
  for (const type of order) if (NEW_ENEMY_WAVES[type]?.maps) counts[type] = source.filter((e) => e.type === type).length;
  const types = hordeOrder(order, counts);
  const lastAt = (list) => normals(list).reduce((m, e) => Math.max(m, e.at), 0);
  const duration = Math.max(lastAt(reference), (types.length - 1) * HORDE.minGap);
  const step = types.length > 1 ? duration / (types.length - 1) : 0;
  const list = types.map((type, i) => ({ type, at: i * step }));
  const end = list.length ? list[list.length - 1].at : 0;
  if (!bossList) {
    // Bosse wie in der Grundwelle, nur hinter die neue Kolonne verschoben
    for (const e of source) if (isBoss(e)) list.push({ type: e.type, at: end + e.at - lastAt(source) });
  } else {
    const first = reference.find((e) => isBoss(e));
    let t = end + (first ? first.at - lastAt(reference) : HORDE.bossGap);
    bossList.forEach((type, i) => {
      if (i) t += HORDE.bossGap + (CASTER_BOSSES.includes(type) && !CASTER_BOSSES.includes(bossList[i - 1]) ? FINAL_NECRO_DELAY : 0);
      list.push({ type, at: t });
    });
  }
  markElites(list, wave, mods);
  return list;
}

// Erzeugt die Spawn-Liste einer Welle: [{ type, at, elite? }] (at = Sekunden nach Wellenstart).
// mapId (B-171): kartenabhängige Anzahl der neuen Gegner und eigene Horde (B-316, Wellen HORDE.from bis MAX_WAVES).
// mods (B-182): Elite-Felder und weakCount des Albtraum-Modus. seed (B-318): Ziehung der Sonderwellen.
export function waveFor(wave, mapId, mods = {}, seed) {
  return castFor(plainWaveFor(wave, mapId, mods, seed), mapId);
}

// Besetzung der Karte: Boss-Tausch (MAPS.<id>.bossSwap) und Aussehen (MAPS.<id>.looks, look am Eintrag)
function castFor(list, mapId) {
  const { bossSwap, looks } = MAPS[mapId] ?? {};
  if (!bossSwap && !looks) return list;
  return list.map((e) => {
    const type = bossSwap?.[e.type] ?? e.type;
    return looks?.[type] ? { ...e, type, look: looks[type] } : { ...e, type };
  });
}

function plainWaveFor(wave, mapId, mods, seed) {
  // Mensch 13.12.: auf Karten mit normalWaves bringt die letzte Welle des Normalmodus die Nekromantin als Endboss
  // (Albtraum erkennbar an mods.bossBuff)
  const shortFinal = !mods?.bossBuff && wave < MAX_WAVES && wave === maxWavesFor(mapId);
  const base = baseWaveFor(wave, mapId, mods, undefined, shortFinal);
  const horde = MAPS[mapId]?.horde;
  if (!horde || wave > MAX_WAVES) return magesBehind(base);
  if (wave < HORDE.from) return applyFormation(base, wave, horde);
  const source = baseWaveFor(wave, mapId, mods, horde.newEnemyScale);
  return applyFormation(applyHorde(base, source, hordeWave(wave, mapId, seed) ?? horde.normal, horde.bosses?.[wave], wave, mods, [...(MAPS[mapId].excludeEnemies ?? []), ...(MAPS[mapId].refillEnemies ?? [])]), wave, horde);
}

// B-393: Formation der Welle ('squads' | 'swarm' | 'rearguard' | 'ram' | 'escort' | 'zebra') oder null.
export function formationFor(wave, mapId) {
  const cycle = MAPS[mapId]?.horde?.formation;
  return cycle && wave >= FORMATION.from && wave <= MAX_WAVES ? cycle[(wave - FORMATION.from) % cycle.length] : null;
}

// Magier weg von der Spitze: ein Trupp mit zu wenig anderen Gegnern schließt sich dem vorigen (sonst dem nächsten) an.
function holdBackMages(groups) {
  const merged = [];
  let carry = [];
  for (const g of groups) {
    const troop = [...carry, ...g];
    carry = [];
    if (troop.filter((e) => e.type !== 'mage').length >= FORMATION.mageFront) merged.push(troop);
    else if (merged.length) merged[merged.length - 1].push(...troop);
    else carry = troop;
  }
  if (carry.length) merged.push(carry);
  return merged.map((troop) => {
    const others = troop.filter((e) => e.type !== 'mage');
    const front = others.slice(0, FORMATION.mageFront);
    const rest = troop.filter((e) => !front.includes(e));
    return [...front, ...rest];
  });
}

// Wellen ohne Formation: gleiche Zeiten, nur die Reihenfolge ändert sich
function magesBehind(list) {
  const normals = list.filter((e) => !isBoss(e));
  const [order = []] = holdBackMages([normals]);
  return [...order.map((e, i) => ({ ...e, at: normals[i].at })), ...list.filter((e) => isBoss(e))];
}

// B-393: stellt die normalen Gegner neu auf (Anzahl und Eliten bleiben). Die Welle dauert nie länger als vorher,
// Bosse behalten ihren Abstand zum letzten normalen Gegner.
function applyFormation(list, wave, horde) {
  const cycle = horde.formation;
  if (!cycle || wave < FORMATION.from) return magesBehind(list);
  const kind = cycle[(wave - FORMATION.from) % cycle.length];
  const F = FORMATION[kind];
  const normals = list.filter((e) => !isBoss(e));
  if (!normals.length) return list;
  const rank = (e) => { const i = FORMATION.rank.indexOf(e.type); return i < 0 ? FORMATION.rank.length : i; };
  const byType = [...new Set(normals.map((e) => e.type))].map((type) => normals.filter((e) => e.type === type));
  let groups;
  if (kind === 'squads') {
    const n = Math.max(2, Math.ceil(normals.length / F.size));
    groups = Array.from({ length: n }, () => []);
    let k = 0; // fortlaufend über alle Arten, so werden die Trupps gleich groß und gemischt
    for (const group of byType) for (const e of group) groups[k++ % n].push(e);
    for (const g of groups) g.sort((a, b) => rank(a) - rank(b));
  } else if (kind === 'swarm') {
    const chunks = byType.map((g) => Array.from({ length: Math.ceil(g.length / F.size) }, (_, i) => g.slice(i * F.size, (i + 1) * F.size)));
    groups = [];
    for (let i = 0; chunks.some((c) => c[i]); i++) for (const c of chunks) if (c[i]) groups.push(c[i]);
  } else if (kind === 'zebra') {
    const mixed = [];
    for (let i = 0; byType.some((g) => g[i]); i++) for (const g of byType) if (g[i]) mixed.push(g[i]);
    groups = [mixed];
  } else if (kind === 'ram') {
    const sorted = [...normals].sort((a, b) => rank(a) - rank(b));
    const heavy = (e) => FORMATION.heavy.includes(e.type);
    groups = [sorted.filter(heavy), sorted.filter((e) => !heavy(e))].filter((g) => g.length);
  } else if (kind === 'escort') {
    const support = normals.filter((e) => FORMATION.support.includes(e.type));
    const guard = normals.filter((e) => !FORMATION.support.includes(e.type)).sort((a, b) => rank(a) - rank(b));
    // Wachen abwechselnd nach vorn und hinten, so sind beide Hälften gleich stark
    groups = [guard.filter((_, i) => i % 2 === 0), support, guard.filter((_, i) => i % 2 === 1)].filter((g) => g.length);
  } else {
    const light = normals.filter((e) => FORMATION.light.includes(e.type));
    const rest = normals.filter((e) => !FORMATION.light.includes(e.type)).sort((a, b) => rank(a) - rank(b));
    groups = [light, rest].filter((g) => g.length);
  }
  // Trupps mit echter Pause dazwischen gelten einzeln, sonst ist die ganze Welle ein Zug
  groups = holdBackMages(F.pause > 1 ? groups : [groups.flat()]);
  let t = 0;
  const placed = [];
  groups.forEach((g, i) => {
    if (i) t += F.pause - F.gap;
    for (const e of g) { placed.push({ ...e, at: t }); t += F.gap; }
  });
  const oldEnd = Math.max(...normals.map((e) => e.at));
  const rawEnd = placed[placed.length - 1].at;
  const scale = rawEnd > oldEnd && rawEnd > 0 ? oldEnd / rawEnd : 1;
  for (const e of placed) e.at *= scale;
  const end = rawEnd * scale;
  return [...placed, ...list.filter((e) => isBoss(e)).map((e) => ({ ...e, at: end + e.at - oldEnd }))];
}

// B-393: Hinweis für die Wellen-Vorschau: Formation und Resistenzen der Gegner, die in der Welle vorkommen.
export function formationNote(wave, mapId, types) {
  const kind = formationFor(wave, mapId);
  if (!kind) return '';
  const traits = MAPS[mapId].horde.traits || {};
  const named = (key) => types.filter((t) => traits[t]?.[key]).map((t) => enemyName(MAPS[mapId].looks?.[t] ?? t)).join(', ');
  const frost = named('frostproof'), blast = named('blastResist');
  const shield = types.some((t) => traits[t]?.blastResist && ENEMY_TYPES[t].armor); // der Blitz bricht den Schild
  return [FORMATION[kind].name, frost && `Kältefest: ${frost}`, blast && `Sprengfest: ${blast}${shield ? ' (bis der Blitz den Schild bricht)' : ''}`].filter(Boolean).join('. ');
}

// Wie waveSummary, aber nach Aussehen getrennt (Anzeige: Vorschau, Boss-Ankündigung, Alva), z. B. { hoplit: 9 }
export function waveLooks(wave, mapId, mods = {}, seed) {
  const summary = {};
  for (const e of waveFor(wave, mapId, mods, seed)) summary[e.look ?? e.type] = (summary[e.look ?? e.type] || 0) + 1;
  return summary;
}

// Zusammenfassung einer Welle: Anzahl pro Gegnertyp, z. B. { grunt: 8, runner: 3 }
// mods: Modifikatoren des Spiels (Albtraum ändert die Boss-Anzahl einzelner Wellen)
export function waveSummary(wave, mapId, mods = {}, seed) {
  const summary = {};
  for (const { type } of waveFor(wave, mapId, mods, seed)) summary[type] = (summary[type] || 0) + 1;
  return summary;
}

// Stil Flat-Pop (docs/STIL.md, Abschnitte 2 und 3): Palette und Maße für src/draw-utils.js
export const STYLE = {
  shadowTone: '#2b1b3d',   // kühles Violett für Schatten und Bodenschatten
  lightTone: '#fff3c9',    // warmes Creme für Licht
  lightMix: 0.28,          // Anteil Lichtton auf der Lichtfläche
  shadeMix: 0.4,           // Anteil Schattenton auf der Schattenfläche
  band: 2,                 // Breite der Licht-/Schattenbänder in px bei 1x
  outlineWidth: 1.3,       // Konturbreite in px bei 1x
  outlineDarken: 0.55,     // Kontur = Eigenfarbe um diesen Anteil abgedunkelt
  outlineMaxLight: 0.35,   // Kontur nie heller als diese Helligkeit (0..1)
  groundShadowAlpha: 0.38, // Alpha des Bodenschattens
  groundShadowWidth: 1.15, // Breite des Bodenschattens in Radien (1,0 bis 1,3)
  groundShadowHeight: 0.33,// Höhe des Bodenschattens in Radien (30 bis 35 %)
  groundShadowOffset: 0.12,// Versatz nach rechts unten in Radien
  palette: {
    gold: '#f4c542', goldDark: '#b07a14', red: '#d4503f', heart: '#e8455a', blue: '#4f7fc8',
    ice: '#7fd8f4', iceLight: '#bff0ff', wood: '#c58f55', woodDark: '#8a5a34', stone: '#b3adaa',
    skin: '#f2c9a0', leaf: '#4a8a3a', leafDark: '#3c7a30', dark: '#4a3030', pole: '#6b4a2b', string: '#f0e6d2',
  },
};

// HUD- und Knopf-Icons im Flat-Pop-Stil (B-069, docs/STIL.md Abschnitt 5). Zeichenraster 32x32, Mitte im Ursprung.
export const ICON = {
  grid: 32,          // Zeichenraster in px (Motiv innerhalb von ±half)
  half: 13,          // halbe Motivgröße (26 px Motiv, 3 px Rand)
  outline: 2,        // Kontur im Raster (bei 16 px noch 1 px)
  maxDpr: 3,         // höchste Pixeldichte der vorgerenderten Bilder
  sizes: { hud: 22, heart: 16, inline: 16, button: 20, ability: 26, title: 26, result: 40 }, // Anzeigegröße in CSS-px (title: Überschrift, result: Sieg/Niederlage)
  colors: {
    heartEmpty: '#5b4a5e', flag: '#d4503f', meteorRock: '#7a6a64', meteorCrater: '#55474a', flame: '#ff7a1f', flameCore: '#ffc23a',
    glass: '#bff0ff', glassShine: '#ffffff', pause: '#fff3c9', play: '#7fd24a', paper: '#e2c88f', mapMark: '#d4503f',
    bone: '#f1e8d2', boneDark: '#4a3030', castleGate: '#4a3030', castleRoof: '#d4503f', // B-096: Totenkopf, Burg
    speaker: '#e2c88f', soundWave: '#7fd8f4', mute: '#d4503f', // B-113: Ton an/aus
  },
};

// C2: Holzleiste (HUD) blasst aus, wenn die Maus bis zu dimPad CSS-px um sie herum steht
export const HUD_BAR = { dimPad: 8 };


// Kapitel-Bücher im Startmenü (B-284); Reihenfolge der Karten wie hier, nicht MAP_ORDER
export const MAP_BOOKS = [
  { id: 'k1', title: 'Aufbruch',    maps: ['meadow', 'ice', 'volcano'],  emblem: 'leaf' },
  { id: 'k2', title: 'Umzingelt',   maps: ['graveyard', 'fork'], emblem: 'arrows' },
  { id: 'k3', title: 'Wundersam', maps: ['race', 'mine', 'pirates', 'coast', 'manta'], emblem: 'sparkle' }, // B-298: Küstenwache
  // B-306: Event-Buch (Mensch 08.12.): immer offen, nicht in der Kapitelkette und nicht in PLAY_ORDER, bleibt auch nach dem Event im Regal
  { id: 'ev', title: 'Weihnachten', maps: ['xmas'], emblem: 'sparkle', event: true },
];

// B-311b: Orte der Weltkarte; Freischaltung Ort für Ort (progress.js: isSiteOpen).
// type 'route' = Hauptweg in dieser Reihenfolge, 'event' = immer offen, 'special' = offen ab bonusAfter gewonnenen Route-Orten.
// keepPlate = Schild rückt nach innen, wenn es sonst über den rechten Rand oder die Knopfspalte (sideCol) ragt.
// night (B-331): Platz des Orts auf dem Hauptweg von Akt II (kleinste Zahl zuerst); Akt I läuft in der Reihenfolge unten.
// B-311c (Bauvorlage Start-Weltkarte): at = Anker in Szene-Koordinaten, patch = Plattenradius [rx, ry], scale = Maßstab der Miniatur.
export const WORLD_ROUTE = [
  { map: 'meadow', type: 'route', night: 6, at: [1180, 540], patch: [118, 56], scale: 1 },
  { map: 'ice', type: 'route', night: 7, at: [860, 270], patch: [118, 56], scale: 1 },
  { map: 'volcano', type: 'route', night: 8, at: [1390, 200], patch: [118, 56], scale: 1 },
  { map: 'graveyard', type: 'route', night: 5, at: [1790, 340], patch: [118, 56], scale: 1 },
  { map: 'fork', type: 'route', night: 4, at: [1760, 650], patch: [118, 56], scale: 1 },
  { map: 'mine', type: 'route', night: 3, at: [1030, 790], patch: [118, 56], scale: 1 },
  { map: 'coast', type: 'route', night: 2, at: [700, 600], patch: [118, 56], scale: 1 },
  { map: 'pirates', type: 'route', night: 1, at: [520, 320], patch: [96, 46], scale: 1 },
  { map: 'xmas', type: 'event', at: [500, 740], patch: [86, 40], scale: 1 },
  { map: 'race', type: 'special', bonusAfter: 3, at: [1888, 848], patch: [92, 44], scale: 0.76 }, // Grand-Prix-Insel
  { map: 'manta', type: 'special', bonusAfter: 6, at: [1944, 196], keepPlate: true, patch: [44, 24], scale: 0.62 }, // Manta-Bucht im Nordosten
];
// B-311c: freie Plätze ohne Karte (nur „?“-Schild, nicht klickbar); haze = freies Gebiet im Land mit dünnem Dunst
export const WORLD_FREE = [
  { id: 'frei-nw', at: [478, 150], scale: 0.62 },
  { id: 'frei-sw', at: [650, 896], scale: 0.58 },
  { id: 'frei-ost', at: [1505, 440], scale: 0.8, haze: true },
  { id: 'frei-sued', at: [1515, 718], scale: 0.8, haze: true },
  { id: 'frei-west', at: [935, 545], scale: 0.8, haze: true },
];
// B-329a: geführter Einstieg mit Alvas Sprachbox (Bauvorlage Overlay-Einstieg-Sprachbox). wave1Hp: Leben-Faktor nur für
// Welle 1 im Einstieg, damit der eine Pfeilturm auf tile alles hält; waveEndDelay: Pause nach Welle 1 in s;
// hitMin/ringMin: kleinste Trefferzone bzw. kleinster Zielring in px, ringTiles/arrowTiles in Kacheln, ringPad um Knöpfe in px
export const TUTORIAL = {
  mapId: 'meadow', tile: [12, 5], tower: 'arrow', upgradeLevel: 2, wave1Hp: 0.9, waveEndDelay: 0.6,
  ghostAlpha: 0.85, hitMin: 44, ringMin: 44, ringTiles: 1.35, ringPad: 6, arrowTiles: 1.3,
  swapMs: 150, leaveMs: 180, nudgeMs: 400, nudgeScale: 1.25,
};
// B-329b: Alva erklärt neue Gegner; Ausdruck und Schalter im Menü ('1' an, '0' aus)
export const ALVA = { mood: 'freundlich', storageKey: 'td-alva', defaultOn: true,
  // Spielende (Textwahl): Sieg „knapp“ bis closeLives Leben; Niederlage früh bis earlyShare der Wellen, spät über lateShare
  end: { closeLives: 3, earlyShare: 1 / 3, lateShare: 2 / 3 },
  // B-311d Story-Tafeln: höchstens pageMax Zeichen je Seite (Sprachbox), Ausdruck je Anlass
  story: { pageMax: 200, mood: { before: 'freundlich', after: 'jubelnd', read: 'freundlich', daily: 'freundlich' } },
  // B-332: Akt II, Alva fehlt von Anfang an bis zum Albtraum-Sieg auf until
  away: { until: 'volcano' } };
// B-313: Erststart-Hinweis am Bauplatz (reine Optik, Maße in Canvas-px; fontCompact für Touch, dort ist der Canvas verkleinert)
export const TOWER_HINT = {
  font: 20, fontCompact: 28, pad: 12, gap: 14, radius: 12, line: 3, tail: 9,
  ring: 4, pulse: 0.14, period: 1.4, // Markierung: Strichbreite, Anteil des Pulsierens, Takt in s
  paper: '#f6e7c3', ink: '#2b1a10', mark: '#ffe266', fill: 'rgba(255,226,102,0.35)', // paper-a, ink, hl
};
// B-311c: Maße der Weltkarte (reine Optik). safe = Szene-Ausschnitt, der immer ganz ins Fenster passt (Mitte = center),
// yOff = Versatz der viewBox (0 -100 2400 1200). sizes je Gerät: k = Schild-Maßstab, card = Breite der Ort-Tafel (px).
// B-381a: Weltebenen-Gerüst. Ansichten: 'insel' (Karte einer Welt) und 'welten' (Karte der Welten); aktive Welt vorerst nur das Lindenreich.
export const WORLD_LEVELS = { views: ['insel', 'welten'], defaultView: 'insel', defaultWorld: 'lindenreich' };
// Bauvorlage 2l-3. Ortsanker, Ebenen und Bewegung kommen direkt aus dem Export.
export const OLD_WORLD_ISLAND = {
  id: 'alte-welt',
  first: 'karawanenrast',
  maps: { karawanenrast: 'caravan', riesenstrasse: 'giants', hallen: 'hallen', runenhain: 'windkreis', runentore: 'runentore', orakel: 'mondspiegel', dreitore: 'drei-tore', goetterberg: 'pruefung-der-fuenf', orogas: 'orogas', sechsterstuhl: 'sechster-stuhl' }, // Ort auf der Insel -> Karte in MAPS, in Reihenfolge der Route
  // Canvas der Insel (old-world-canvas.js): Bilder je Sekunde, höchste Pixeldichte, Rand um den Ausschnitt in Szene-px
  paint: { fps: 30, maxDpr: 1.5, margin: 120 },
  plaque: {
    widths: { karawanenrast: 188, riesenstrasse: 221, hallen: 238, runenhain: 148, runentore: 160, orakel: 111, dreitore: 150, goetterberg: 161, orogas: 196, sechsterstuhl: 232 },
    compactBelow: 1000, height: 38, compactHeight: 54, compactWidth: 1.39,
    font: 28, compactFont: 36, radius: 9, stroke: 4,
    locked: '#524658', ready: '#f2c14e',
    hintOffset: 8,
  },
  flag: { gap: 9, y: 5, scale: 0.93, compactScale: 1.09 },
  // Spielbare Orte: Orts-Knopf wie in Akt I/II (Ring, Schild, Blase, Tafel daneben).
  // at = Lage des Schilds, ring = Ringmitte um das Wahrzeichen, flag = Fahne daneben; Szene-px relativ zum Ortsanker.
  playable: {
    karawanenrast: { at: [4, -118], ring: [4, -130], flag: [-88, -112] }, // Steinhand
    // clouds = Wolkenbänke aus insel-nebel.svg (Reihenfolge im Bild), die über der Statue liegen und beim Freischalten weichen
    riesenstrasse: { at: [194, -128], ring: [194, -140], flag: [44, -76], clouds: [11, 12, 14, 15, 16, 17, 18, 19, 20] }, // Straße zwischen den Riesenfüßen
    hallen: { at: [0, -128], ring: [0, -140], flag: [-130, -40], clouds: [10, 13, 21] }, // Tempelgiebel in der Lagune
    runenhain: { at: [0, -138], ring: [0, -150], flag: [-128, -44], clouds: [3, 5, 6, 7, 8, 9] }, // schwebende Runensteine
    runentore: { at: [0, -62], ring: [0, -74], flag: [-124, -20] }, // Sprungtore
    orakel: { at: [0, -128], ring: [0, -140], flag: [-110, -36], clouds: [0, 1, 2] }, // Halbrund der Seherin
    dreitore: { at: [0, -62], ring: [0, -74], flag: [-128, -16], clouds: [4] }, // drei Marmorbögen
    goetterberg: { at: [204, -162], ring: [204, -174], flag: [-128, -44], plate: -204 }, // Ring am Tempel, Tafel daneben an der Treppe (Riesenkopf frei)
    orogas: { at: [0, -80], ring: [0, -92], flag: [-134, -16] }, // Lichttor
    sechsterstuhl: { at: [0, -78], ring: [0, -90], flag: [-152, -6], plate: -84 }, // Sternenspiegel mit den Stühlen, Tafel links neben der Prüfung
  },
  // Die Anfangswolken lassen den Berg frei. Für den gesperrten Götterberg
  // wird eine bestehende Wolkenbank über seiner Ortsminiatur platziert.
  mountainCloud: { source: '[data-fx="nebel"][data-i="0"]', offset: [-734, -22] },
};
// B-387: Hauptweg der Alten Welt (weitere Orte folgen mit Akt III); at/patch ohne Wirkung (Insel hat eigene Orte)
export const OLD_WORLD_ROUTE = [
  { map: 'caravan', type: 'route', at: [0, 0], patch: [118, 56], scale: 1 },
  { map: 'giants', type: 'route', at: [0, 0], patch: [118, 56], scale: 1 },
  { map: 'hallen', type: 'route', at: [0, 0], patch: [118, 56], scale: 1 },
  ...['windkreis', 'runentore', 'mondspiegel', 'drei-tore', 'pruefung-der-fuenf', 'orogas', 'sechster-stuhl'].map((map) => ({ map, type: 'route', at: [0, 0], patch: [118, 56], scale: 1 })),
];
// B-395: Aufbruch in die Alte Welt. Koordinaten wie WORLDS_ATLAS.viewBox; view = Ausschnitt, der immer ganz zu sehen ist.
// route: Weg vom Vulkan zur Küste, Seeweg nördlich um die „?“-Insel, Landweg zur Karawanenrast. keel = Wasserlinie im Schiffsbild (Anteil).
export const VOYAGE = {
  view: [360, 50, 1700, 850],
  route: {
    start: 'M885 266 Q889 232 925 215',
    sea: 'M950 202 C1040 138 1314 119 1354 261 S1338 468 1361 551',
    land: 'M1378 557 Q1427 584 1474 567',
  },
  target: { at: [1486, 551], radius: 49, labelY: 82 },
  ship: { size: 87, keel: 0.85, bob: 2.5, bobTurns: 8 },
  sailMs: 6500, fogMs: 1800, fadeMs: 500,
};
// B-382: Szene-Koordinaten des Atlas und Stern-Routen der Welten. Die Route der Alten Welt kommt mit Akt III.
export const WORLDS_ATLAS = {
  worlds: [
    { id: WORLD_LEVELS.defaultWorld, name: 'Das Lindenreich', seal: 'insel', acts: [1, 2], route: WORLD_ROUTE,
      coast: '#linden-mini > g > path[stroke="#2b1a10"]',
      at: [400, 700], compactAt: [310, 330], portraitAt: [650, 735], titleAt: [815, 225] },
    { id: OLD_WORLD_ISLAND.id, name: 'Die Alte Welt', unknown: 'Unbekanntes Land', seal: 'akt3', acts: [3], route: OLD_WORLD_ROUTE,
      at: [2130, 715], compactAt: [2210, 525], portraitAt: [1880, 735], titleAt: [1770, 195],
      hit: [1400, 245, 2230, 690], // Klickfläche über der ganzen Insel (wie linden.hit)
      coast: '#akt3-land > path[fill="#e2cc88"]' }, // Küstenpfad im Bild: leuchtet beim Zeigen auf die Insel
  ],
  specials: {
    xmas: { at: [573, 770], scale: 0.82, plaqueY: 52, compactX: -140 },
    race: { at: [860, 805], scale: 0.87, plaqueY: 78, compactX: 0 },
    manta: { at: [1115, 765], scale: 0.82, plaqueY: 62, compactX: 120 },
  },
  viewBox: [0, -100, 2400, 1200], safe: [2240, 1030], seaBounds: [-500, -400, 3400, 1900],
  linden: { x: 136, y: 214, scale: 0.54, hit: [440, 240, 1190, 705] },
  labels: { sea: ['Südmeer', 1260, 980], lake: ['Lindensee', 840, 575] },
  fadeMs: 280, tap: 44, specialHitRise: 35,
  display: {
    compact: { frame: 4, gap: 4 }, desktop: { frame: 16, gap: 6 },
    breit: { frame: 20, gap: 8 }, xl: { frame: 26, gap: 10 },
  },
  nightWash: 'rgba(38,28,92,0.26)', sea: '#83afa6', nightSea: '#6b8993',
  lockedFilter: 'saturate(.3) sepia(.55)', labelGap: 6,
};
// Ortszustände auf der Insel und Texte des Weiterspielen-Ziels (UI-Text)
export const SITE_STATES = { unreached: 'unerreicht', next: 'naechstes-ziel', done: 'geschafft' };
export const CONTINUE_LABEL = { next: 'Weiterspielen', pick: 'Karte wählen' };
// B-381b: Insel-Optik (Bauvorlage Start-Weltebenen, Werte aus insel-motion.json). devices: Rahmen, Leiste und Lücke in px je Größe
// (Maßstab s = max(min(Rw/1600, Rh/1000), Rw/2400, Rh/1200), Rw = W - 2 rahmen, Rh = H - 2 rahmen - leiste - luecke).
export const WORLD_INSEL = {
  devices: { desktop: { rahmen: 16, leiste: 52, luecke: 6 }, breit: { rahmen: 20, leiste: 60, luecke: 8 }, xl: { rahmen: 26, leiste: 68, luecke: 10 },
    quer: { rahmen: 4, leiste: 44, luecke: 4 }, klein: { rahmen: 4, leiste: 44, luecke: 4 } },
  stackedMaxW: 640, stackedDesktopMaxW: 759,
  frameTile: { kante: 26, ecke: 56 }, // Kachelmaße der Rahmen-SVGs (Höhe der Kante, Seite der Ecke)
  markerScale: { unerreicht: 0.8, ziel: 1, bonus: 0.9, event: 0.9 },
  marker: {"meadow": [-112, 10], "ice": [-112, 10], "volcano": [-112, 10], "graveyard": [-112, 10], "fork": [-112, 10], "mine": [-112, 10], "coast": [-112, 10], "pirates": [-90, 10], "race": [-82, 10], "xmas": [-80, 10], "manta": [-38, 10]}, // Fuß der Stange relativ zum Ortsanker (Szene-Einheiten)
  unreachedFilter: 'saturate(0.3) sepia(0.55)',
  ring: { goalDx: 14, goalDy: 12, collectDelay: 2.4 }, // Zielring: Patch + Zusatz; Sammeln-Ring pulsiert in 2,4 s
  bubble: { start: "Hier geht's los!", next: 'Weiter hier!', rise: 125, bob: 1.8 },
  names: { font: 'Lilita One', fill: '#fff3d2', stroke: '#2b1a10', strokeWidth: 0.2, minPx: 15, minPxPhone: 14, list: [] },
  popover: ['Sterne', 'Medaillen', 'Ziele'],
  nightTint: 'rgba(36, 24, 56, 0.55)', // Akt II: Rahmen in Nachtfassung
};
export const WORLD_VIEW = {
  safe: [1600, 1000], center: [1200, 500], yOff: 100,
  plateHalf: 76, // halbe Schildbreite bei k = 1, für keepPlate
  phoneMaxH: 519.98, portraitMaxW: 520, kleinMaxW: 739.98, breitMinW: 1600, xlMinW: 2400, xlMinH: 1300,
  sizes: {
    desktop: { k: 1, card: 320 }, breit: { k: 1.2, card: 380 }, xl: { k: 1.5, card: 420 },
    quer: { k: 0.68, card: 262 }, klein: { k: 0.64, card: 270 }, // 270 statt 244: Spielen und Albtraum in einer Zeile
  },
  sideCol: 60, // Handy: rechte Spalte mit Ton und Vollbild, die Tafel bleibt links davon
  hitW: 240, hitMinW: 50, hitMinH: 60, // Treffer eines Orts: Breite in Szene-Einheiten, Mindestmaße in px
  flag: { dx: -112, dy: 10, scale: 0.8, deg: 4, period: 1.8 }, // Siegesfahne an geschafften Orten
  wagon: { scale: 0.85, lift: 3, period: 0.6 }, // Planwagen vor dem offenen Ort
  // B-315: Pergament-Dunst über noch nie gespielten Orten (Akt I). alpha = Deckkraft der ganzen Ebene; rx/ry/dy = Ellipse
  // um den Ort (Szene-Einheiten, mal Maßstab des Orts); core = voll deckender Anteil des Radius; clear = Anteil, den
  // ein gespielter Ort aus den Nachbar-Schleiern freiräumt.
  veil: { color: '#f6efdc', alpha: 0.14, rx: 280, ry: 200, dy: -30, core: 0.4, clear: 0.8 },
  beacon: { dx: -112, dy: 10, scale: 0.8 }, // Akt II: Leuchtfeuer statt Fahne an befreiten Orten
  torch: { flicker: 0.9 }, // Akt II: Fackelweg
  // Akt II: Drache Glimmer kreist über dem Vulkan und speit Feuer (keys: Anteil des Takts -> [Deckkraft, Maßstab])
  dragon: { x: 1330, y: 330, rx: 340, ry: 70, period: 20, scale: 1.5, bob: 3, bobPeriod: 1.2,
    mouth: [86, 4], fireScale: 1.8, takt: 10, glow: 64,
    keys: [[0, 0, 0.2], [0.06, 0, 0.2], [0.2, 1, 1], [0.25, 1, 1.06], [0.3, 1, 1], [0.4, 0, 0.8], [1, 0, 0.8]] },
  cloud: { drift: 14, period: 22, stagger: 2.6, dissolve: 1.6, rise: 40 }, // Wolkenbänke (Szene-Einheiten, s)
  march: { period: 1.2, step: 27 }, // laufende Wegstriche
  shadow: { from: 700, to: 2100, y: 330, scale: 0.9, alpha: 0.14, period: 50, fade: 0.08 }, // Drachenschatten (Akt 1)
};

// Shop-Karten im Flat-Pop-Stil (B-070): flache Flächen statt Verlauf. main.js setzt die Werte als
// CSS-Variablen (--card-*) auf #shop, style.css nutzt nur diese Variablen. Schrift auf Karte und
// aktiver Karte braucht mindestens minContrast (WCAG, Test in tests/render.test.js).
export const SHOP_CARD = {
  bg: '#4e321d',        // Karte
  bgActive: '#62402a',  // gewählte Karte (dazu goldener Rahmen)
  name: '#fff4dc',      // Turmname
  cost: '#ffe27a',      // Preis
  costPoor: '#ff9e8f',  // Preis, wenn das Gold nicht reicht
  desc: '#d1bb94',      // Beschreibung
  keyText: '#fff4dc',   // Tasten-Badge: Schrift
  keyBg: '#2e1d10',     // Tasten-Badge: Fläche
  iconBg: '#5fae48',    // Fläche hinter der Mini-Turm-Vorschau (Wiese)
  poorEdge: '#d4503f',  // Rahmen "zu teuer" (zusätzlich grau getönte Vorschau, nicht nur Farbe)
  minContrast: 4.5,
};

// Stil 1 (G6, G7): Türme und Gegner nach docs/design/stil1-entwurf.dc.html. Maße in Entwurfs-px (Kachel = unit),
// gezeichnet mit TILE / unit. Formen stehen in src/figures.js, hier nur Lage, Größe und Farben.
export const FIGURE_STYLE = {
  unit: 57,
  towerFoot: 22,  // Fußpunkt des Turms unter der Kachelmitte (0,39 Kachel, Entwurf Z.197)
  enemyFoot: 14,  // Fußpunkt des Gegners unter der Wegmitte (Z.199)
  towerScale: { arrow: 1.15, cannon: 1.2, frost: 1.15, sniper: 1.08, lightning: 1.15 }, // Scharfschütze 1,2 x 0,9 (Plan)
  // Stufenmarke (.bd1, Z.15): Kreis rechts unten am Turm, Mitte bei (W + dx, H + dy) der Turm-Box
  badge: { colors: ['#d7dde0', '#f2c14e', '#ff8a3d'], r: 11, line: 2.5, dx: -9, dy: -15, ink: '#2b1a10', font: '14px "Lilita One", "Trebuchet MS", sans-serif', textDy: 0.5 },
  // B-362: Pfadmerkmal der Stufe-3-Türme mit Verzweigung (Tuerme-Pfadmerkmal.md): Fußring (Spiel-px um den Fußpunkt) und Chip A/B an der Stufenmarke
  branch: {
    colorA: '#f2c14e', colors: { arrow: '#8bd22f', cannon: '#ff6a4a', frost: '#4fb6ff', sniper: '#38d5d0', lightning: '#ff5fd0' },
    ring: { rx: 24.8, ry: 8.2, inkW: 6, colorW: 3 },
    badgeShiftB: 2, // Pfad B: Stufenmarke und Chip um so viele Entwurfs-px nach rechts (die Figur ist breiter, Marke soll nicht auf Rad/Eis liegen)
    chip: { r: 7.5, line: 2.5, dx: 8, dy: 8, font: 'bold 10.5px "Trebuchet MS", sans-serif', textDy: 0.5, ink: '#2b1a10' },
  },
  trim: { color: '#f2c14e', ink: '#2b1a10', width: 3, edge: 5 }, // Goldband ab Stufe 2 (Stufe 3: zwei Bänder)
  cannonTilt: 1.25, // größte Neigung des Kanonenrohrs aus der Senkrechten (rad)
  cannonTilt3: 0.5, // Mörser der Mörserfestung (Stufe 3): längeres Rohr, neigt sich weniger, ragt nicht weit zur Seite
  muzzle: 0.55,     // Mündungsfeuer, solange der Rückstoß-Anteil darüber liegt
  squash: 0.05,     // Stauchung feststehender Türme direkt nach dem Schuss (Anteil der Höhe)
  recoil: { arrow: 0, cannon: 4, frost: 0, sniper: 3, lightning: 0 }, // Rückstoß drehender Teile in Entwurfs-px
  shotGlow: { frost: 'rgba(216,247,255,0.85)', lightning: 'rgba(255,246,168,0.9)', edge: 'rgba(255,255,255,0)', r: 26 }, // Aufleuchten beim Schuss
  // B-173/B-174: Stufe 3 ist ein eigenes Gebäude (Box 80 x 140, docs/design/elemente/Tuerme-*.md)
  towerScale3: { arrow: 1.3, cannon: 1, frost: 1, sniper: 1, lightning: 1 },
  // B-362 Schritt 3: Pfad B hat je Turm eine eigene Stufe-3-Figur (Box 90 x 112, figures-branch.js), Maßstab je Typ
  // Breite höchstens Pfad A +5 %, Höhe höchstens Pfad A (B wirkt nie größer; Frost am stärksten verkleinert)
  towerScale3b: { arrow: 1.22, cannon: 0.874, frost: 0.848, sniper: 0.954, lightning: 0.839 },
  // Pfad B: Rückstoß des Rohrs der Belagerungskanone (Entwurfs-px, entlang des Rohrs); Lanze: Ruhewinkel im Bild und erlaubter Schwenk (rad, nur nach oben)
  recoilB: { cannon: 5, sniper: 3 },
  lanceB: { rest: -1.1317, min: -2.97, max: -0.17 },
  // Ruhe-Animation Pfad B: je Turm eine Liste benannter Teile (period s, delay s). rise = steigt und verblasst, blink [von, bis] = Deckkraft,
  // skewY = Fahne wellt (Grad), grow/fade = Herzschlag (Skala 1 + grow)
  idleB: {
    arrow: [{ part: 'bub', period: 1.6, rise: 16 }, { part: 'bub2', period: 1.6, rise: 16, delay: 0.8 }, { part: 'eyes', period: 1.8, blink: [0.25, 1] }],
    cannon: [{ part: 'flag', period: 2, skewY: 6, at: [70, 12] }, { part: 'glow', period: 1.6, blink: [0.25, 1] }],
    frost: [{ part: 'heart', period: 1.3, grow: 0.07, fade: 0, at: [45, 60] }, { part: 'mist', period: 2.6, blink: [0.25, 1] }],
    sniper: [{ part: 'eye', period: 1.8, blink: [0.25, 1] }, { part: 'ring1', period: 1.4, blink: [1, 0.45] }, { part: 'ring2', period: 1.4, blink: [1, 0.45], delay: 0.35 }, { part: 'ring3', period: 1.4, blink: [1, 0.45], delay: 0.7 }],
    lightning: [{ part: 'arc1', period: 0.9, blink: [1, 0.1] }, { part: 'arc2', period: 0.9, blink: [1, 0.1], delay: 0.4 }],
  },
  // Ruhe-Animation des benannten Teils der Stufe-3-Figur (Entwurfs-px, Sekunden); bei reduced motion aus
  idle: {
    arrow: { part: 'banners', period: 2, skew: 3, top: 39 },              // Banner: skewX 0 <-> 3 Grad um die Aufhängung am Mast (B-257)
    cannon: { part: 'smoke', period: 1.6, rise: 8 },                      // Rauch steigt und verblasst
    frost: { part: 'crystal', period: 3, squeeze: 0.25, bobPeriod: 2.4, bob: 3, at: [40, 9] }, // Kristall dreht und schwebt
    sniper: { part: 'glow', period: 1.4, grow: 0.3, fade: 0.4, at: [40, 30] }, // Linsenschein pulsiert
    lightning: { part: 'cloud', period: 2.4, bob: 3, spark: 'spark', sparkPeriod: 0.9, sparkOn: [[0, 0.27], [0.4, 0.63]] },
  },
  // Mündungsfeuer der Stufe 3 (Mörser x 1,4; Fernrohr wie Stufe 1/2)
  flash3: { cannon: [19.6, 8.4, 6, 0.4, '#ffe266', 2.5], sniper: [11, 4, 5, 0.2, '#fff6a8', 2] },
  // Shop-Vorschau (48x48): Skalierung und Verschiebung nach unten in px
  icon: { arrow: { scale: 0.58, dy: 10 }, cannon: { scale: 0.59, dy: 10 }, frost: { scale: 0.57, dy: 10 }, sniper: { scale: 0.53, dy: 11 }, lightning: { scale: 0.54, dy: 11 } },
  // Gegner
  bob: 1.6,          // Wippen beim Laufen (Entwurfs-px)
  sway: 0.05,        // Schwanken beim Laufen (rad)
  tilt: 0.35,        // Anteil der Neigung auf senkrechten Wegstücken (aufrechte Figuren kippen nur leicht)
  bossScale: 1.3,    // Oger-König = Troll x 1,3 mit Krone
  // Riesen ohne Boss-Merkmal: nur Zeichenmaßstab je Figur (Trefferradius, Leben, Tempo bleiben); Symbole (Gegnerbuch) unberührt
  drawScale: { talos: 1.5, hydra: 1.25 },
  necroScale: 1.56,  // Nekromantin (B-180): sichtbar höchste Figur, auch an den Konturen über dem Oger-König
  // Lebensbalken (Z.113), nur bei Schaden: Breite = share x Figurbreite (mind. minW), über der Figur
  hp: { back: '#2b1a10', good: '#74d048', mid: '#f2c14e', low: '#e5481f', h: 12, inner: 6, pad: 3, gap: 4, minW: 34, share: 0.71, r: 6 },
  outline: '#2b1a10',
};

// B-173/B-174: Optik der Stufe-3-Fähigkeiten und des Aufstiegs (nur Darstellung, keine Spielwerte).
// Maße in Spiel-px (Kachel 40), Zeiten in Sekunden. Bauvorlagen: docs/design/elemente/Effekte-*.md
export const MASTER_FX = {
  maxParticles: 120, // Obergrenze aller Stufe-3-Teilchen zusammen je Bild (Funken, Flämmchen, Glanz, Spuren)
  ink: '#2b1a10',
  ascend: {
    width: 1.25, core: 0.4, grow: 0.36, swapAt: 0.42, ring: 0.7, sparks: 6, sparkRise: 110, sparkR: 6, sparkSpread: 0.7, sparkLife: 0.7,
    text: 'Stufe 3!', textLife: 1.2, textRise: 16, textLift: 1.2, life: 1.8, fadeFrom: 0.9,
    colors: ['#ffe27a', '#fff3d2', 'rgba(255,243,210,0)'], coreColor: 'rgba(255,255,255,0.55)', ringColor: '#ffe27a', ringW: 4, ringFlat: 0.33,
    font: '30px "Lilita One", "Trebuchet MS", sans-serif', textInk: 6,
  },
  // B-362: Aufstieg je Pfad (Tuerme-Pfadmerkmal.md, pfad-motion.json): Säule/Ring in Pfadfarbe, eigene Teilchenform nur für Pfad B (A bleibt Gold mit Funkensternen)
  branch: {
    text: (name) => `${name}!`,
    particles: { arrow: 6, cannon: 6, frost: 6, sniper: 3, lightning: 2 }, // Menge je Pfad B, zählt gegen maxParticles
    arrow: { rise: 46, r: 5, puddleRx: 40, life: 0.9 },
    cannon: { w: 4, h: 6, dist: [50, 62], dustRx: 52, life: 0.8 },
    frost: { w: 9, h: [16, 38], grow: 0.3, life: 1.2 },
    sniper: { beamW: 5, beamLen: 235, beamLife: 0.5, ringR: 14, ringLife: 0.6 },
    lightning: { kinks: 5, amp: 9, reach: 36, starR: 5, life: 0.9 },
    // Pfad A: goldene Säule/Ring bleiben, dazu je Turm eigene Teilchen (Menge zählt gegen maxParticles)
    a: {
      particles: { arrow: 6, cannon: 6, frost: 6, sniper: 4, lightning: 3 },
      gold: '#f0dcb0',
      arrow: { life: 1.1, netRx: 34, netR: 4, netSpokes: 6, netRings: 2, rope: '#e8c185', feather: '#fff3d2', crown: '#f2c14e', crownAt: 58, rise: 60 },
      cannon: { life: 1.0, flame: '#ff7a1f', core: '#ffc23a', ember: '#ffe58a', smoke: 'rgba(110,98,88,0.7)', smokeRx: 50, glowRx: 34, flameH: 22, rise: 56 },
      frost: { life: 1.3, ice: '#8fd8f2', edge: '#3b8fcb', white: '#e8fbff', floorRx: 56, shard: [14, 26], flakeR: 3.5, fall: 50 },
      sniper: { life: 1.0, ring: '#fff3d2', mark: '#ff4f6e', feather: '#8a5326', reticleR: 20, ringR: 34, tick: 8, drift: 46 },
      lightning: { life: 1.0, cloud: '#4a4458', bolt: '#fff6a8', spark: '#8fb8ff', cloudLift: 78, boltLen: 80, kinks: 5, amp: 9 },
    },
    // Schuss/Treffer-Spuren (pfad-motion.json "treffer"); Zeiten in s, Maße in Spiel-px
    hit: {
      poison: { life: 1.3, puffs: [[-6, 2, 5], [5, -1, 6.5], [0, -7, 8], [8, 6, 5.5]], alpha: 0.65, grow: 0.35, trail: { w: 4, inkW: 6 } },
      knock: { life: 1.4, rx: 22, ry: 6, ringW: 3, inkW: 5, chevron: 16, chevronW: 3, chevronGap: 10, fade: 0.5 },
      cage: { spikes: 5, w: 7, h: [24, 36], grow: 0.2, diamondR: 4.5, diamondGap: 11, diamondLift: 14, life: 0.8, inkW: 1.5 },
      pierce: { life: 0.6, beamLife: 0.25, beamW: 5, inkW: 8, ringR: 14, ringLife: 0.35, ringStagger: 0.1, ringW: 2.5, core: '#e8fffd', coreW: 1.6, ext: 8 },
      chain: { hold: 0.5, glowAlpha: 0.8, w: 3.4, inkW: 7, color: '#ffffff', glow: '#ff9fe6', starR: 6.5, kinks: 5, amp: 8, flicker: 30, node: '#fff6a8', nodeInkW: 1.5 },
    },
  },
  // B-257: Giftpfeil-Salve des Königsjägers (Effekte-Mehrfachschuss.md): Spuren in Giftgrün mit ink-Unterlage, Mündung Ballista-Spitze
  multishot: { main: '#a6e22e', glow: 'rgba(200,242,122,0.35)', side: '#c8f27a', ink: 'rgba(43,26,16,0.5)', w: [4, 9, 2.5], trailShare: 0.14, trailMin: 18, star: [11, 8], starMain: '#c8f27a', starSide: '#fff3d2', starLife: 0.25, maxTrails: 24, muzzle: [72, 68] },
  // B-257 Fangnetz (Effekte-Netz.md): Bündel im Flug, Kuppel über Gefangenen, Bodenring = Restzeit, Boss reißt das Netz.
  // charge: Anzeige "Netz lädt/bereit" am Königsjäger (Tuerme-Koenigsjaeger.md), Lagen in Box-px der Stufe-3-Figur
  net: { rope: '#e8c185', ink: '#2b1a10', ropeW: 1.5, inkW: 3, cross: '#8a5326', weight: '#8a7560', weightInkW: 1.2, bundleR: 5.5, weightR: 1.8, weightOff: 7.5, spin: 1,
    trailShare: 0.14, trailMin: 14, trailDash: [2, 4], trailW: 1, dome: [0.9, 0.8], knotR: 1.5, footWeightR: 3, fade: 0.15,
    ring: { rx: 0.5, flat: 0.32, w: 2.5, inkW: 4, inkAlpha: 0.55, color: '#ffe266' },
    ember: { rope: '#ffc23a', ring: '#ff7a1f', flicker: [0.65, 1], period: 0.35 },
    wispDim: 0.4, torn: { life: 0.45, fade: 0.15 }, muzzle: [72, 68], maxNets: 16,
    charge: { dots: 4, at: [54, 89], gap: 5, r: 1.6, line: 1, done: '#fff3d2', open: '#2b1a10', openAlpha: 0.35, ready: '#f2c14e',
      bundleR: 4.8, bundleInkW: 1.8, crossW: 1, glowAt: [54, 78], glowR: 9, glow: '#ffe27a', glowAlpha: [0.55, 0.85], period: 1.2, reducedAlpha: 0.7 } },
  storm: {
    tele: 0.35, teleColor: '#ffe266', teleW: 2.5, teleDash: [7, 5], flat: 0.36, cloud: '#4a4458', cloudLift: 40, puffs: [[-16, 0, 14], [0, -6, 18], [16, 0, 12]], cloudInk: 2.5,
    bolt: '#fff6a8', boltW: [8, 5, 1.6], kinks: 6, kinkAmp: 12, branches: 2, branchLen: [20, 30], flicker: [0.1, 0.05, 0.1], reducedFlash: 0.15,
    light: 1.2, ring: 0.65, ringFrom: 0.3, ringTo: 1.35, ringW: 3, soot: 0.3, sootR: 0.8, sootLife: 1.0, cloudLife: 1.8, life: 1.8, maxStrikes: 6,
    link: 0.15, linkDash: [4, 4], linkW: 2, electric: '#8fb8ff',
    // B-258: fester Ring genau um den Wirkradius; Schutzbruch-Zeichen im Umkreis kleiner und von innen nach außen versetzt
    area: { w: 3, inkW: 5, inkAlpha: 0.5, fillAlpha: 0.14, life: 0.4, fade: 0.2 }, breakScale: 0.8, breakStagger: 0.03,
  },
  burn: {
    soot: 'rgba(43,26,16,0.45)', flames: 5, flameH: 18, flicker: [0.27, 0.35, 0.42], embers: 3, emberRise: 26, emberR: 2, fadeIn: 0.1, fadeOut: 0.35, maxPatches: 4,
    glow: ['rgba(255,194,58,0.55)', 'rgba(255,122,31,0)'], flame: '#ff7a1f', core: '#ffc23a', ember: '#ffe58a', inkW: 2,
    ring: 0.4, ringFrom: 0.3, ringTo: 1.3, ringW: 5, enemyFlame: 10, enemyFlameH: 12,
  },
  iceFloor: {
    fill: 'rgba(232,251,255,0.85)', edge: '#3b8fcb', inner: 'rgba(143,216,242,0.45)', ry: 0.36, grow: 0.35, overshoot: 1.05, shrinkTo: 0.85, fadeOut: 0.7, glints: 3, twinkle: 1.2, maxPerTower: 3,
    edgeW: 2.5, crackW: 1.5, cracks: 4, innerShare: 0.68, innerShift: 6, glintR: [3.5, 5], glint: '#ffffff',
    rime: 'rgba(143,216,242,0.8)', rimeLine: '#e8fbff', rimeShare: 0.6, rimeRy: 4, rimeTicks: 3, rimeTick: 4,
  },
  mark: {
    color: '#ff4f6e', aim: 0.6, aimW: 3, aimColor: '#ff2a3a', aimCore: '#ffd6dc', aimCoreW: 1.2, traceLife: 0.15, ring: 18, tick: 9, spin: 3, popFrom: 1.6, pop: 0.2, fadeOut: 0.2, tag: true,
    inkW: 6, lineW: 3, arrow: [18, 11], arrowGap: 6, trace: '#fff3d2', traceW: 2, traceRed: '#ff2a3a', traceRedW: 5, traceGlow: 'rgba(255,42,58,0.4)', traceGlowW: 12,
    // B-259 Zielbild: Einschlag-Blitz am Ziel (traceLife s), Stern mit Kern in trace (cream) und rotem Schein
    flashR: 9, flashWaist: 0.3, flashGlowR: 14, flashGrow: 0.4,
    // B-259: Zielstrahl gestrichelt (aimDash) über ink-Umriss, Alpha blinkt schnell:
    // aimBlink = [Grundwert, Ausschlag, Frequenz in rad/s] (Entscheidung Mensch)
    aimDash: [4, 4], aimBlink: [0.65, 0.35, 40],
    shotBullet: '#ffd6dc', // B-259: helle Geschoss-Kugel ohne Strichelspur (nur Stufe 3)
    tagSize: [46, 20], tagR: 9, tagText: '#ff9e8f', tagFont: '14px "Lilita One", "Trebuchet MS", sans-serif', tagLife: 1, tagTypes: ['tank', 'boss'],
  },
  // B-258 Schutzbruch (Effekte-Schutzbruch.md): Zeichen am Gegner, dessen Schutz der Blitz bricht (Blitz Stufe 1–3 und Gewitter).
  // minGap: je Gegner höchstens ein Zeichen (Ring, Glyphe) je minGap Sekunden; reduced: Ring statisch reducedRing Sekunden.
  shieldBreak: { ring: 14, ringFrom: 0.3, ringTo: 1.25, life: 0.45, ringW: 2, inkW: 3.5, inkAlpha: 0.5, fadeFrom: 0.7, color: '#fff6a8', shards: 6, shardAngle: 15, shardSize: [4, 8], shardFrom: 6, shardTo: 20, shardInkW: 1,
    glyph: [12, 14], glyphLift: 10, glyphLife: 0.6, glyphFade: 0.15, pop: [1.3, 0.12], glyphFill: '#bff6ff', glyphInkW: 1.8, crackW: 1.6,
    piece: { life: 0.35, ward: 8, elite: 6, shell: 10 }, maxActive: 12, minGap: 0.3, reducedRing: 0.2,
    arcs: 4, arcLen: 50, arcW: 2, eliteGap: 20, eliteW: 3, eliteInkW: 5, splinters: 3, splinterSize: [3, 4], slotLife: 0.6, slotDash: [2, 2],
    armorMark: { lift: 9, size: [9, 10.5], fadeOut: 0.4 } }, // B-258: kleiner Riss-Schild über dem Balken, solange die Rüstung gebrochen ist
  bolt3: { width: 1.5, branch: 0.4 }, // Kettenblitz der Sturmspule: Breite x 1,5, je Segment ein Ast (Anteil der Segmentlänge)
};

// Stil 1 (docs/design/stil1-entwurf.dc.html): gemalter Hintergrund als SVG, einmal in den Hintergrund-Cache gerastert.
// Formen und Farben stehen in render-painted.js (portiert aus dem Entwurf), hier nur Maße und Regeln. Nur Optik.
// C-Abnahme 8: Auswahl eines Turms als Bodenellipse (Breite/Höhe in Kacheln, Strich und Außenkontur in px)
export const SELECT_RING = { width: 0.9, height: 0.35, line: 3, outline: 2, color: '#ffe266', outlineColor: '#2b1a10' };

export const PAINTED_STYLE = {
  unit: 57,                // Kachelgröße des Entwurfs in px; Formen werden mit TILE / unit skaliert
  seed: 42,                // feste Saat (je Karte kommt ein Hash der Karten-ID dazu)
  maxOverhang: 0.3,        // Randbäume dürfen höchstens so viele Kacheln ins Feld ragen (Stamm immer im Rand)
  // B-194: Reihe 1 der Albtraum-Rand-Deko: Fuß 8–20 Spiel-px vor der Feldkante, höchstens 34 Spiel-px hoch; chance je Platz
  nmSmall: { foot: [8, 20], maxH: 34, chance: 0.6 },
  treeChance: 0.85,        // Rahmenwald: Anteil besetzter Plätze
  treeScale: [0.8, 1.15],  // Größe der Randbäume
  river: [92, 76, 66],     // Fluss: Sand, Kontur, Wasser (Strichbreiten in Entwurfs-px, Z.66–68; schmaler als im Entwurf, Bauplätze frei)
  lakeRadius: [34, 28, 25], // See ohne gemalte Form: Hüllradius je Seekachel für Sand, Kontur, Wasser (px bei 1x)
  castleScale: 0.8,        // Burgtor am Ausgang (im Rand)
  flagScale: 0.9125,       // Wellenfahne am Eingang (1,25 x 0,73): das Tuch ragt ins Feld, dort ist nicht bebaubar (MAPS.<id>.flagTiles)
  flagLift: 30,            // Fahne: Fuß so weit über (bzw. Spitze so weit unter) der Wegmitte (Entwurfs-px); Tuch liegt so in einer Kachelzeile
  flagNumber: 35,          // C-Abnahme 10: Zahl auf der Wellenfahne (Entwurfs-px vor Fahnen-Maßstab; ca. 22 CSS-px bei 1280x800)
  flagNumberDisc: [50, 33, 22], // Grand-Prix-Ring: ink-Kreis hinter der Wellenzahl (Mitte x, y, Radius; Fahnen-Entwurfs-px, Zahl "20" ganz drin)
  flagHitPad: 8,           // Klickfläche der Fahne: Spielraum um die Box (Spiel-px)
  flagTopGap: 64,          // Fahne: Mindestabstand der Spitze zur Canvas-Oberkante (Entwurfs-px); sonst kleiner (Zwei Fronten, Zeile 1)
  obstacleTree: 0.62,      // Baum auf Hindernis-Kachel
  obstacleRock: 1.2,       // Fels auf Hindernis-Kachel
  keepOut: 46,             // halbe Breite der freien Bahn für den Weg im Rand (Entwurfs-px)
  lava: [96, 60, 50, 26],  // Lavafluss: Glühen, Kruste, Fläche, Kern (Strichbreiten in Entwurfs-px; Kachel 57, Kruste ragt kaum über)
  lavaPool: [28, 18, 15, 8], // Lavatümpel: Radius je Lage wie oben (Spiel-px, Umriss aus render-lava.js poolOutline; Kruste ragt höchstens 15 % in Bauplätze)
  // C-Abnahme 1: Seitenzonen neben dem Canvas = gleiche Malerei mit dichtem Wald (Raster und Versatz in Entwurfs-px;
  // 48 Entwurfs-px sind bei 1280x800 rund 41 CSS-px), darken = Deckkraft der Abdunklung am Fensterrand (0 = aus, Mensch 05.12.: keine dunklen Seiten auf allen Karten)
  // compactWidth: Breite des verwischten Hintergrundbilds (#backdrop) im Handy-Layout (px); shade: RGB der Abdunklung
  sideZone: { step: [48, 38], chance: 0.85, jitter: [16, 12], darken: 0, quantum: 32, compactWidth: 320, shade: '20,30,10' },
  rasterDelay: 150,        // ms: nach einer Größenänderung erst so lange warten, dann neu rastern (bis dahin altes Bild skaliert)
};

// B-267: Asphaltweg des Grand-Prix-Rings (Bauvorlage Karte-Rennstrecke, Weg-Geometrie und Markierungen), alles in
// Entwurfs-px (Kachel = PAINTED_STYLE.unit). Nur Optik.
export const RACE_TRACK = {
  radius: 38,                         // Eckenradius der gerundeten Mittellinie
  // Strichbreiten: Grasschatten, Kontur, Randlinie, Curbs, Asphalt, Fahrbahnmitte (Kontur-Ring 9 = 6 Spiel-px, Curb-Band 10)
  widths: [86, 82, 64, 74, 54, 22],
  midAlpha: 0.3, grainAlpha: 0.35,    // Deckkraft Fahrbahnmitte und Körnung
  curb: [52, 71], curbDash: [12, 12], // Curb je Ecke von P - d1*52 bis P + d2*71, rote Striche 12/12
  line: { w: 3, dash: [14, 14], alpha: 0.8, gap: 60, start: [-71, 260] }, // Mittellinie; ausgespart: Startgerade x -71..260 und je 60 vor/nach Schrift
  brake: [100, 46, 8, 3],             // Bremsspur: von P - d1*100 bis P - d1*46, seitlich ±8, Strich 3
  // Startaufstellung: geschlossene Kästen [x0, y0] 37 x 26 (26 x 18 Spiel-px), Strich 4, Ziffer 17 (12 Spiel-px); vor der
  // Startlinie (links davon), 1 und 3 oben, 2 unten; Start-/Ziellinie [x0, y0, x1, y1] (Karo 6)
  grid: { slots: [[67, 122], [25, 137], [-17, 122]], size: [37, 26], w: 4, digit: 17 },
  startLine: [108, 121.5, 120, 163.5], finishLine: [-14, 634.5, -2, 676.5], karo: 6,
  // Schriftzüge: [Text, x, Grundlinie y, Drehung]; 28 px (20 Spiel-px), Sperrung 1,5, Kontur ink 5; Breite je Zeichen (textLength)
  labels: [['START', 185, 151, 0], ['ZIEL', 200, 664, 0]],
  // Kurvenschrift: [Text, Kacheln in Leserichtung]; folgt der gerundeten Mittellinie, mittig auf dem Stück. Nur wo der Name
  // wirklich passt (Mensch, 04.12.): SCHIKANE = Rechts-Links-Kombination (12,10)-(12,8) mit 2 Kacheln dazwischen
  curveLabels: [['SCHIKANE', [[8, 8], [12, 8], [12, 10], [16, 10]]]],
  font: 28, spacing: 1.5, charW: 21, textH: 28, outline: 5,
  // B-270: Kiesbett-Auslaufzonen außen an den schnellen Kurven (Entwurf „Grand-Prix-Ring: Auslaufzonen“, Variante A).
  // corners: [Spalte, Zeile, Außenradius, Auslauf]; Fächer um den Bogenmittelpunkt der Wegecke (Innenradius inner),
  // Einlauf entry[0] gerade + entry[1] schräg, Auslauf gerade + Abschrägung chamfer. K6 und K7 getrennt (Mensch, 04.12.).
  // Kontur ink (Deckkraft, Breite 3 = 2,1 Spiel-px, Handy mind. 2 Spiel-px), Ebene Deckkraft alpha; Kornmuster grain px,
  // dots [x, y, r, 0 = race-gravel-dot | 1 = race-gravel-light]. Kacheln mit Mittelpunkt im Umriss sind gesperrt (MAPS.race.gravel).
  runoff: {
    corners: [[5, 2, 120, 51], [17, 2, 120, 63], [17, 10, 128, 74], [12, 10, 120, 0]],
    inner: 74, entry: [34, 34], chamfer: 28, arcStep: 6,
    outline: [0.55, 3], alpha: 0.85,
    grain: 9, dots: [[2, 2, 1.1, 0], [6.5, 3, 0.8, 1], [4, 6.5, 0.9, 0], [8, 7.5, 0.7, 1]],
  },
};

// B-268: Rand-Deko des Grand-Prix-Rings (Bauvorlage Karte-Rennstrecke, „Rand-Deko“), Entwurfs-px, Feld ab 0,0, Fuß = unten Mitte.
// Boxen [x0, y0, x1, y1]. Nur Optik. Angleichung an den Entwurf (30.11.): Tribüne und Ampel im linken Rand, Landeplatz rechts,
// Rennleitung (Turm) rechts; oben und unten nur Kleinteile. Boxengasse und Garagen entfernt (Mensch, 04.12.).
export const RACE_DECO = {
  seed: 7,                                       // Zufall des Publikums (Hemd, Kopf, springende Köpfe)
  head: { r: 3.2, body: [4.5, 3], bodyDy: 5 },   // Kopf r, Schultern rx/ry und Abstand unter dem Kopf
  cheer: 24,                                     // springende Köpfe (Marke crowd, fehlen im Rasterbild)
  // Haupttribüne links, senkrecht: 5 Spalten Köpfe (Abstand 12, Reihen 13, Spalten versetzt 6), Dachkante außen links
  // 7 (ink) + 3 (flag-red, Strich 14/14); davor zum Feld hin die Werbebanden (senkrecht) und eine Leitplanke
  stand: { box: [-114, 196, -40, 536], cols: [-102, -90, -78, -66, -54], row0: 206, step: 13, shift: 6, roof: [7, 3, 14] },
  ads: { x: [-38, -26], h: 68, font: 9, maxText: 62, texts: ['GOBLIN-GRIP REIFEN', 'OGERKRAFT ÖL', 'FUNKENBRÄU', 'TROLLHAMMER BREMSEN', 'KOBOLD-KOLBEN'] },
  // Haupttribüne oben (wieder da, 30.11.): über die ganze Breite samt Seitenzonen, liegt teils hinter der HUD-Leiste.
  // Köpfe als Muster (tile Köpfe breit), Abstand 12, Reihen 13, versetzt 6; Dachkante wie links. cheer = springende Köpfe
  // oben (auf dem Raster des Musters, in den Lücken der HUD-Leiste), die übrigen springen auf der linken Tribüne.
  // Werbebanden davor y -13..-1, Felder 140 breit, Texte und Farben wie links (Reihenfolge ab x 0 fortlaufend)
  top: { box: [-2000, -54, 3140, -14], rows: [-42, -29, -16], step: 12, shift: 6, tile: 10,
    cheer: [[-156, -42], [-114, -29], [-84, -42], [486, -29], [504, -42], [810, -29], [1164, -42], [1206, -29], [1248, -42], [1290, -29]],
    ads: { y: [-13, -1], w: 140, maxText: 130 } },
  // Startampel links neben der Wellenfahne: Kasten 36 x 86, 5 Lampen r 7 senkrecht im Abstand 15, Mast bis zum Fuß
  lights: { box: [-146, 2, -110, 88], lampX: -128, lamps: [15, 30, 45, 60, 75], r: 7, foot: 97 },
  // Zielbogen an der Ausfahrt: Pfosten x -7 (Füße y 618 und 698), Banner Karo, Schild ink 14 x 36, „ZIEL“ 11 px, 3 Herzwimpel r 5
  arch: { x: -7, feet: [618, 698], banner: [-20, 560, 6, 640], sign: [14, 36], font: 11, pennants: [-16, -7, 2], pennantY: 552, pennantR: 5 },
  // Rennleitung rechts als Kanzelturm (Bauvorlage Karte-Rennstrecke-Rennleitung, Variante A), Mitte x 1177 im freien Streifen
  // x 1140..1211 (Canvas-Kante): Sockel 60 x 40 (Beton, 2 Fenster, Tür), Schaft 36 x 60 (Beton, Streifen level-3 stripe breit,
  // 2 Fenster), Karo-Band karoH, Balkon deck [Breite, Höhe], Glaskanzel glass [unten, oben, Höhe] schräg nach außen,
  // Flachdach roof [unten, oben, Höhe]; Fahnenmast bis mastTop, Rotlicht beacon an der rechten Dachecke; Aufschrift font px, maxW breit
  control: { x: 1177, foot: 330, base: [60, 40], shaft: [36, 60], stripe: 8, karoH: 10, deck: [62, 6], glass: [50, 62, 34],
    roof: [65.5, 52, 11], mastTop: 124, beacon: [1203, 163], font: 10, textY: 348, maxW: 62, text: 'RENNLEITUNG' },
  grill: { at: [-150, 590], size: [16, 10] },
  // Landeplatz rechts, wo die Boxengasse war (Mensch, 04.12.): Platz r 32, Ring r 27 (Strich 7/6); Hubschrauber Maßstab 0,68,
  // Mitte Rumpf (Nabe des Rotors darüber), Rotorblatt halb 22 Spiel-px. Alles im Canvas-Rand rechts (x 1140..1211), sonst
  // schneidet die Canvas-Kante den Rotor ab (der lag links außerhalb und drehte nur als Stummel)
  pad: { at: [1176, 600], r: 32, ring: 27, dash: [7, 6], heli: [1178, 597], scale: 0.68, blade: 22 },
  // Streckenposten (Fuß), Box 18 x 44; Fahnentuch in der Bewegungsschicht
  marshals: [[-152, 300], [-152, 470], [1160, 410], [300, 846]], marshalBox: [18, 44],
  // Reifenstapel im Rand (Fuß, Form wie Hindernis, Maßstab 1,19)
  tires: [[-24, 852], [930, 852], [1300, 852], [1300, 300]], tireScale: 1.19,
  // Leitplanken: [x0, y0, x1, y1] als Mittellinie, Strich 6 ink + 3 race-steel: vor der Tribüne, oben (rechts und unten entfallen)
  rails: [[-21, 196, -21, 536], [300, -2, 1000, -2]], railW: [6, 3],
  // B-269 Bewegung: Fähnchen im Publikum (Mast oben, Entwurfs-px), Mast 6 Spiel-px, Tuch 6 x 4;
  // Karo-Fahne der Rennleitung 20 x 13 Spiel-px (nach links); Fahnen der Posten (Drehpunkt Fuß + (12, -36))
  fanFlags: [[-96, 228], [-96, 314], [-84, 398], [-96, 482], [-60, 520], [-120, -62], [492, -62], [1260, -62]], // 5 links, 3 oben
  fanFlag: { w: 6, h: 4, pole: 6 }, controlFlag: { w: -20, h: 13, tip: 1.6 }, marshalPivot: [12, -36],
  marshalFlags: ['#74d048', '#f2c14e', '#3a7bd5', '#f2c14e'], // grün (hp-good), gelb (gold), blau (castle-flag), gelb
  smoke: { color: '#f6f1e4', alpha: 0.6, r: 3, lift: 13, period: 3 }, // Grillrauch (race-line)
};

// B-278: Grand-Prix-Ring im Albtraum, Nacht-Boden mit Lichtinseln (Bauvorlage Karte-GrandPrixRing-Albtraum, Teil B-278).
// Nur Optik, alles im gemalten Rasterbild (keine Kosten je Bild).
export const RACE_NIGHT = {
  shade: 0.55, // Dunkelgrad (race-night-shade) über der ganzen gemalten Fläche
  // Lichtinseln [Spalte, Zeile, rx, ry, Stärke] in Kacheln ab Feld-Ecke: Löcher in der Dunkelheit, warme Tönung (screen)
  islands: [[3.6, 2.5, 4.0, 2.4, 1], [11.5, 3.6, 2.7, 2.7, 1], [17.5, 7.0, 2.4, 3.2, 1], [14.6, 10.2, 3.4, 2.1, 1],
    [3.6, 11.4, 4.0, 2.2, 1], [1.4, 6.9, 1.9, 3.0, 0.55]],
  hole: [[0, 1], [0.55, 0.85], [1, 0]],   // Deckung des Lochs [Verlaufsstelle, Deckung], mal Stärke
  tint: [[0, 0.34], [0.6, 0.12], [1, 0]], // Tönung race-night-lamp-glow [Stelle, Deckkraft], mal Stärke
  // Flutlichtmasten: Fuß, Kopf (Entwurfs-px), Ziel-Insel; cone = Lichtkegel im Rasterbild (Mast 4 flackert, B-280)
  masts: [
    { foot: [-160, 104], head: [-160, -44], island: 0, cone: true },
    { foot: [711, -6], head: [711, -50], island: 1, cone: true },
    { foot: [1290, 482], head: [1290, 356], island: 2, cone: true },
    { foot: [1278, 862], head: [1278, 742], island: 3, cone: true },
    { foot: [318, 880], head: [318, 806], island: 4, cone: false },
  ],
  mast: { leg: 4, legTop: 8, strut: 14 }, // Beine Fuß (±4) -> Kopf (±4, +8), Zickzack-Streben alle 14 px
  // Lichtkegel: Kopf ±half quer bis Inselmitte ±w, w = widthK · √((rx·nx)² + (ry·ny)²); Verlauf [Stelle, Deckkraft]
  cone: { half: 18, widthK: 0.75, stops: [[0, 0.85], [0.6, 0.28], [1, 0]], blur: 3, alpha: 0.58 },
  // Reflektoren beidseits des gerundeten Wegs: ab Weglänge from alle step px, Abstand side von der Mittellinie;
  // Wegenden um extend px verlängert, nur Punkte in box [x0, y0, x1, y1] (Entwurfs-px)
  reflect: { from: 20, step: 57, side: 30, extend: 200, r: 2.1, glow: 4, blur: 3, glowAlpha: 0.7, box: [-190, -80, 1330, 880] },
  // Lichterkette am Zielbogen: je Bannerseite x, Birnen von y0 bis y1 alle step px
  bulbs: { x: [-23, 9], y: [564, 638], step: 9, r: 1.9, outline: 0.8, glow: 5, glowAlpha: 0.45, blur: 3 },
  // B-279: Rand nachts (Entwurfs-px), über der Dunkelheit. Neon: [Strich, Schein-Breite, Schein-Deckkraft, Weichzeichnung]
  // Nacht-Tribüne links: Köpfe in 7 Spalten, Reihen alle step ab row0 (jede zweite Spalte +shift), Sitzreihen senkrecht alle
  // lines px, Schleier shade, Anteil Handys phones; Dach außen roof [x0, x1] mit 9 Lampen (Gehäuse lampBox, r lampR)
  stand: { box: [-158, 198, -60, 512], rx: 5, lines: 14, cols: [-150, -136, -122, -108, -94, -80, -67], row0: 208, step: 13, shift: 6,
    shade: 0.12, phones: 0.26, roof: [-184, -158], lamps: [210, 34, 9], lampBox: [14, 12], lampR: 3.6, neon: [2.5, 8, 0.4, 7],
    band: { x: -56, neon: [3, 10, 0.45, 7] } },
  // Handy: Rechteck size (rx 1) neben dem Kopf (dx, dy), Schein r glow (nm-rim-a)
  phone: { size: [3, 4], dx: 4, dy: -4, glow: 6.5, glowAlpha: 0.6, blur: 3 },
  // LED-Banden vor der Tribüne: 5 Felder je h hoch, Schrift senkrecht (font, Breite w), Schein-Kopie; Leitplanke davor
  leds: { x: [-52, -38], h: 62.8, font: 9, w: 54, glowAlpha: 0.9, blur: 3,
    texts: [['GOBLIN-GRIP', 'gold'], ['OGERKRAFT ÖL', 'neon'], ['FUNKENBRÄU', 'iceB'], ['TROLLHAMMER', 'good'], ['KOBOLD-KOLBEN', 'neon']] },
  rail: [-28, 196, -28, 514],
  // Videowand: Rahmen (rx 5), Schein +glow[0] (Deckkraft, Weichzeichnung), Bild mit Einzug inset; Karofahne [dx, dy, w, h, Stab];
  // Schriften [Text, Größe, Breite, Mitte dx, dy]; Füße bei dx, Länge foot[0], Strich foot[1]
  screen: { box: [-170, 524, -60, 588], rx: 5, glow: [6, 0.35, 7], inset: 5, flag: [14, 12, 18, 12, 22],
    title: ['NACHT', 15, 0, 70, 26], sub: ['GRAND PRIX', 13, 88, 55, 48], feet: [22, 88], foot: [10, 5] },
  // Obere Tribüne: Kopfreihen als Muster (Breite tile, Abstand step, versetzt shift), Schleier shade, phones Handys in x phoneX;
  // LED-Band y, Wörter alle step ab x0 (Breite = Zeichen · charW), Neonkante neonY
  top: { box: [-2000, -74, 3140, -16], rows: [-62, -49, -36, -23], tile: 84, step: 12, shift: 6, shade: 0.2, phones: 70, phoneX: [-190, 1330],
    led: { y: [-15, -2], x0: -130, step: 140, charW: 7, font: 9, glowAlpha: 0.8, words: ['NACHTRENNEN', 'FUNKENBRÄU', 'GOBLIN-GRIP', 'NACHTRENNEN', 'OGERKRAFT ÖL'] },
    neonY: -16 },
  // Rennleitung hell: Fensterschein um die Kanzel (+rx, +ry, Deckkraft), Kanzel (Einzug, Deckkraft), Köpfe [dx, dy ab Kanzel unten]
  control: { glow: [22, 18, 0.7], inset: 3, glass: 0.9, heads: [[-10, -12], [14, -11]], headR: 3.4, beaconR: 3.5 },
  lampHi: [2, -2, -2], // Glanzpunkt der Ampel-Lampen: r, dx, dy
  pad: { n: 10, r: 32, core: 2.6, glow: 7, glowAlpha: 0.35, blur: 3 }, // Randlichter Landeplatz (alle 36° ab 0°)
  // Rand-Reserve: Nacht-Tribüne, Videowand; Masten ±mastReserve um den Kopf
  reserve: [[-186, 190, -26, 516], [-176, 518, -54, 600]], mastReserve: 36,
  // B-280: Randschein um Türme und Gegner (race-night-halo): Figur 8-mal um ±r Spiel-px versetzt, beim Bauen blur px weich
  halo: { color: 'rgba(255,243,210,0.55)', r: 1.5, blur: 1 },
  // Bewegung: Lampenschein der Masten 0-3 (Puls, Spiel-px), Dachlampen links (r), Dunst über Inseln 1, 3, 4 (rx, ry)
  glow: { r: 42, base: 0.6, alpha: [0.8, 1], period: 3.2 }, roofGlow: { r: 9, base: 0.5 },
  fog: { islands: [1, 3, 4], rx: 130, ry: 20, alpha: [0.1, 0.16] },
  phones: { alpha: [0.1, 0.9], period: 2.6 },
  lampGlow: 16, beacon: { r: 3.5, glow: 14, glowAlpha: 0.9 }, // Schein der Ampel-Lampen und des Rotlichts (an)
};

// Stil 1, Plan G9: Palette und Elemente des gemalten Hintergrunds. Basis = Wiese (Farben aus dem Entwurf);
// andere Karten überschreiben einzelne Schlüssel über MAPS.<id>.theme.painted (themed(), flacher Merge). Nur Optik.
export const PAINTED_PALETTE = {
  ground: ['#9bd25a', '#6aa83f', '#3f7a35'],   // Bodenverlauf oben links -> unten rechts (Z.52)
  mottle: [0.10, 0.27, 0.08], mottleOpacity: 0.75, // dunkle Flecken (RGB 0..1, Z.36)
  lit: [1, 0.93, 0.45], litOpacity: 0.55,      // helle Flecken
  grainOpacity: 0.18,
  sun: ['#fff0b0', '#ffd980'],                 // Licht oben links (innen, außen)
  // Weg von außen nach innen: Grasschatten 86, Kontur 72, Kante 64, Fläche 54, Mitte 30; dann helle und dunkle Punkte
  path: ['#3a6a2c', '#2b1a10', '#8f5f34', '#d5a566', '#e8c185'], pathDots: ['#fff2c8', '#8f5f34'],
  dotKind: 'flower',                           // Tupfen im Feld: flower, crystal, leaf, ember
  dots: ['#fff3d2', '#ffd36a', '#f58aa5'],
  dotChance: 0.19,                             // Tupfen je freier Feldkachel
  pineShare: 0.45,                             // Anteil Tannen im Rahmenwald
  leafy: 'round',                              // zweite Baumart: round (Laubbaum) oder bare (kahl)
  pine: ['#2f7a3d', '#3d9447', '#59b254', '#a6dc6a'], // Stufen unten, Mitte, oben, Glanz
  round: ['#3a8c3c', '#52a849', '#b6e276'],    // Krone dunkel, hell, Glanz
  fruit: '#d6483a',                            // Früchte am Laubbaum (null = keine)
  trunk: ['#6b4524', '#7a4d27'],               // Tanne, Laubbaum
  snow: null,                                  // Schneekappen auf Bäumen und Felsen (null = keine)
  rock: ['#a9a08d', '#d6cdb8'],
  cliff: ['#8fc84f', '#92cc52', '#b98c5c', '#7a5a45', '#5e4331'], // Plateau oben, unten, Wand hell, dunkel, Rillen
  stone: ['#e3d2b0', '#b9a283', '#8a7560'],    // Burg
  bridge: ['#c88a4c', '#8a5326', '#3b2210', '#6d3f1b'], // Holz hell, dunkel, Fugen, obere Brüstung
  lava: null,                                  // Lava (nur Karten mit Lavakacheln): siehe Vulkan
};

// B-294 Prop-Bibliothek (src/props.js, docs/design/system/props/): Farbsätze Tag und Nacht je Teil.
// Tag = Wiese (PAINTED_PALETTE), Nacht = Nachtfriedhof (theme.painted); die Eis-Teile gibt es nur in einer Palette (Tag = Nacht).
// Schlüssel wie in den Karten-Paletten, damit die Formfunktionen svg(c) unverändert bleiben. Tokens: prop.<teil>.tag / .nacht.
const PROP_ICE = { ice: ['#8cc0da', '#eef8fd', '#a9d2e6', '#ffffff'], pebble: '#8aa6bd', deep: '#1c4a6e', orca: ['#1f2630', '#f5f8fc'] };
export const PROP_PALETTES = {
  tag: {
    pine: ['#2f7a3d', '#3d9447', '#59b254', '#a6dc6a'], trunk: ['#6b4524', '#7a4d27'], snowCap: '#ffffff',
    round: ['#3a8c3c', '#52a849', '#b6e276'], fruit: '#d6483a',
    rock: ['#a9a08d', '#d6cdb8'], eye: '#ffe266', crystal: ['#ffffff', '#bff0ff', '#7fe0ff'],
    lampGlow: null, lampLight: '#ffe27a', curl: '#e8fbff',
    bridge: ['#c88a4c', '#8a5326', '#3b2210', '#6d3f1b'], bridgeMoss: null, ...PROP_ICE,
  },
  nacht: {
    pine: ['#1a2a24', '#22362c', '#2e4636', '#5a6a52'], trunk: ['#2a2a40', '#5e5e7c'], snowCap: '#ffffff',
    round: ['#2a2a40', '#5e5e7c', '#5a6a52'], fruit: null,
    rock: ['#6a7090', '#b8c8e6'], eye: '#ffe266', crystal: ['#ffffff', '#bff0ff', '#7fe0ff'],
    lampGlow: 'rgba(255,226,122,0.35)', lampLight: '#ffe27a', curl: '#ffffff',
    bridge: ['#c88a4c', '#8a5326', '#3b2210', '#6d3f1b'], bridgeMoss: '#8aa890', ...PROP_ICE,
  },
};
// Welche Palettenschlüssel zu welchem Token prop.<teil>.<tag|nacht> gehören (Reihenfolge = Reihenfolge im Token-Wert)
export const PROP_TOKEN_KEYS = {
  tanne: ['pine', 'trunk', 'snowCap'], laubbaum: ['round', 'trunk', 'fruit'], kahlbaum: ['trunk', 'pine', 'eye'], fels: ['rock', 'snowCap'],
  palme: ['pine', 'trunk'], busch: ['round', 'pine'], laterne: ['trunk', 'lampLight', 'lampGlow'], zaun: ['trunk'], kristall: ['crystal'],
  wellenkringel: ['curl'], bruecke: ['bridge', 'bridgeMoss'],
  schneeinsel: ['ice', 'pebble'], eisscholle: ['ice'], eisschiff: ['ice', 'bridge'], eisloch: ['ice', 'deep'], orca: ['orca', 'ice'],
};

// Wasser der Wiese (B-104): Maße der Fluss- und Seegeometrie (render-water.js) und Rückfall-Farbe.
export const WATER_STYLE = {
  water: '#5aa9d6',        // Fläche (Rückfall-Zeichnung)
  riverWiggle: 4,          // seitlicher Schwung je Kachel, höchstens (deterministisch)
  lakeRadius: 21,          // Radius je Seekachel (Umriss = Hülle der Kreise um die Kachelmitten)
  lakePoints: 24,          // Stützpunkte des Seeumrisses
  lakeHarmonics: 2,        // Hülle geglättet: nur Radius-Harmonische bis zu dieser Ordnung (rund/oval, keine Zipfel)
  lakeScale: 0.97,         // geglätteter Umriss etwas kleiner, damit er die Seekacheln nur knapp ausfüllt
};

// Lava des Vulkans (B-030): Maße der Geometrie (render-lava.js), Rückfall-Farbe und Glühen über dem gemalten Bild.
export const LAVA_STYLE = {
  lava: '#ff7a1f',         // Fläche
  riverWiggle: 3,          // seitlicher Schwung je Kachel, höchstens (deterministisch)
  edgePad: 24,             // Fluss läuft über Ober- und Unterkante hinaus (unter den Rahmen)
  poolJoin: 1.15,          // Tümpel aus mehreren Kacheln: Radius mal diesem Faktor (breiteres Oval)
  poolSpan: 0.8,           // Anteil der halben Kachel-Ausdehnung, um den das Oval in Längsrichtung wächst
  poolPoints: 32,          // Stützpunkte des Tümpel-Umrisses (Oval)
  poolShift: 9,            // Tümpel rücken so viele px vom angrenzenden Weg weg (der Wegrand verdeckt sie sonst)
  // Karten-Feinschliff: Glühen über dem gemalten Hintergrund (je Frame wenige weiche Flecken auf den Lavakacheln,
  // Lage einmal je Karte berechnet). Aus bei prefers-reduced-motion. Puls läuft den Fluss hinab (phaseStep je Flecken).
  pulse: { color: '255,205,110', radius: 15, alpha: [0.03, 0.24], speed: 1.7, phaseStep: 0.8, bridgeGap: 30 },
};

// Reichweitenkreis (B-082): kräftiger Ring, sehr dezente Fläche (ca. 8 %), damit er über Deko und Plateaus ruhig wirkt.
export const RANGE_STYLE = {
  fillAlpha: 0.08,
  ringAlpha: 0.75,
  ringWidth: 2,
  maxFillAlpha: 0.1,      // Obergrenze (Test)
};

// B-334 Abdeckungs-Vorschau: Wegkacheln in Reichweite beim Bauen golden, kleine Plakette mit der Zahl (reine Optik).
// Farben aus den Tokens gold (#f2c14e), gold-light (#ffe27a), ink (#2b1a10).
export const COVERAGE_PREVIEW = {
  tileFill: 'rgba(242,193,78,0.5)',    // gold
  tileLine: '#ffe27a',                 // gold-light
  tileLineWidth: 2,
  tileRadius: 10,                      // abgerundete Kacheln (gemalter Stil)
  tileInset: 3,                        // Abstand der Goldkachel zum Kachelrand in px
  plaqueFill: '#2b1a10',               // ink
  plaqueText: '#ffe27a',               // gold-light
  plaqueLine: '#f2c14e',               // gold
  font: 16, fontCompact: 24, pad: 8, radius: 9, lineWidth: 2, gap: 8,
  textOne: '1 Wegfeld',
  textMany: (n) => `${n} Wegfelder`,
};

// C4 Ringmenü (docs/design/elemente/Menue-Ring-Bauen.md, Menue-Ring-Turm.md). Maße in CSS-px, Winkel in Grad.
// Radius = max(minRadius, radiusTiles Kacheln), kompakt (Handy) fest compactRadius. edge = Abstand über den Radius
// hinaus bis zur Außenkante (halber Knopf + Preisschild); so bleibt der Ring ganz im sichtbaren Bereich.
export const RING_MENU = {
  radiusTiles: 1.55,
  minRadius: 68,
  compactRadius: 62,
  edge: 42,
  gap: 6,                                  // Abstand zur HUD-Leiste und zu den runden Knöpfen oben
  buildAngles: [-90, -18, 54, 126, 198],   // Reihenfolge = TOWER_TYPES = Tasten 1–5
  towerAngles: { upgrade: -90, target: 0, sell: 180, close: 90 },
  silhouetteInset: 0.15,                   // Treffer-Box der Turmfigur: seitlich je 15 % schmaler (Nachbarkacheln)
  upgradePreview: { color: '#ffe266', width: 2, dash: [6, 6] }, // Reichweite der nächsten Stufe (gestrichelt)
  ghostAlpha: 0.55,                        // Geistturm der Bau-Vorschau
};

// Gegner-Zusätze (die Figuren selbst: FIGURE_STYLE und src/figures.js)
export const ENEMY_STYLE = {
  traitMark: { r: 4.5, gap: 2, ink: '#3b2f26', shield: '#e6eef8', frost: '#8fdcff', blast: '#e8b45a', strike: '#ff5a48' }, // B-393
  // B-126: Schild-Blase um geschützte Gegner (Stärke ~ ward/Höchstschild)
  mage: {
    wardFill: 'rgba(90,175,255,0.42)', wardRing: 'rgba(215,244,255,1)', wardRingWidth: 2.6, wardPad: 6,
    wardInk: 'rgba(30,50,110,0.75)', wardMinAlpha: 0.7, wardPulse: 0.6, wardSpeed: 3,
    // Zauber beim Wirken: Runenkreis am Boden und Lichtfäden zu den Geschützten (nur Optik), Spiel-px und Sekunden
    cast: { life: 0.9, radius: 30, flat: 0.5, foot: 10, runes: 6, rune: 4, spin: 1.6, line: 2, glow: 5, sag: 18, grow: 0.35, fade: 0.35,
      color: '#bfe9ff', halo: 'rgba(90,160,255,0.45)', ink: 'rgba(30,40,80,0.6)', dot: 3 },
  },
  // B-169: Schicht-Anzeige als Segmente (Platzhalter, nicht mehr gezeichnet: die Figur zeigt die Schalen-Stufe), Spiel-px
  beetle: { segW: 4, segH: 3, segGap: 1.5, lift: 3, fill: '#9aa6b2', ink: '#2b1a10', line: 1 },
  // B-167 Fledermaus (Bauvorlage Gegner-Fledermaus): Schatten am Boden, Körper wippt, Flügelschlag. Entwurfs-px, Hz
  bat: {
    shadow: 'rgba(20,30,40,0.28)', // figure-shadow, heller: weit weg
    shadowDx: 4, shadowRx: 10, shadowRy: 2.5, shadowShrink: 0.15,
    hover: 2.5, hoverHz: 2.2, flapHz: 8,
  },
  // B-168 Irrlicht: Lichthof flackert (Alpha-Bereich), schwebt. glow = enemy-wisp-glow #9effd9 als RGB
  wisp: { flicker: [0.72, 1], flickerHz: 9, reducedFlicker: 0.9, glowRgb: '158,255,217', glowAlpha: 0.3, glowR: 18, glowY: 30, hover: 2, hoverHz: 1.6 },
  // B-214 Klagegeist (Bauvorlage Gegner-Klagegeist): Schweben (Entwurfs-px, Hz), Vorwarn-Ring chargeTime s vor dem Puls,
  // Puls als rings Schallringe (Versatz ringGap s, je ringLife s, Strich ringWidth Spiel-px), Mundbögen mouthLife s,
  // Figur hebt sich pulseLift Entwurfs-px. Plakette am gelähmten Turm (Spiel-px; Handy mindestens badgeRMin CSS-px).
  // glow = enemy-wail-glow, shade = enemy-wail-shade, body = enemy-wail-body, ink/cream wie Stufenmarke.
  wail: {
    hover: 3, hoverHz: 1.2, chargeTime: 0.8, chargeAlpha: 0.45, chargeWidth: 2, chargeDash: [6, 6],
    rings: 3, ringGap: 0.1, ringLife: 0.45, ringWidth: [4, 1.5], ringMinWidth: 2, ringStart: 0.2, ringBackAlpha: 0.5, ringBackPad: 2,
    mouthLife: 0.3, mouthY: 28, pulseLift: 4,
    badgeR: 8, badgeRMin: 7, badgeLift: 6, badgeLine: 1.5, spinHz: 1, spiralWidth: 2, arcR: 10, arcWidth: 2.5, arcBack: 4.5,
    tint: 0.35, fadeLife: 0.5, fadePuffs: 4, fadeRise: 12, fadeSink: 8, fadeAlpha: 0.6, fadeR: 3,
    glow: '#b8c8ff', shade: '#8f9cc8', body: '#d6def5', ink: '#2b1a10', cream: '#fff3d2',
  },
  // B-170 Glutling: Lodern (scaleY), Funken aus der Spitze (Spiel-px, höchstens sparkMax je Glutling),
  // Dampf beim Kälteschock (steam #f4f1ea, Versatz in Entwurfs-px zum Fußpunkt)
  ember: {
    flameHz: 6, flameStretch: 0.05,
    sparkRate: 3, sparkMax: 3, sparkColor: '#ffe58a', sparkSize: [1.5, 2.5], sparkRise: 22, sparkDrift: 6, sparkLife: 0.7, sparkTop: 50,
    steamRgb: '244,241,234', steamAlpha: 0.75, steamPuffs: [[-8, -26], [0, -32], [8, -24]],
    steamR: [3, 8], steamRise: 16, steamLife: 0.5, steamInk: 'rgba(43,26,16,0.5)', steamLine: 1.5,
  },
  // B-180 Nekromantin (Bauvorlage Gegner-Nekromantin). Maße in Entwurfs-px (mal TILE/57 und necroScale), Zeiten in s.
  // glow = necro-glow #7dff9a, glow2 = necro-glow-2 #ff5fd0, shield = boss-shield #bff6ff, skull wie Skelett
  necro: {
    glow: '#7dff9a', glow2: '#ff5fd0', ink: '#2b1a10', skull: '#f2e9d8',
    // Boden-Aura: Lichtfleck (rx in Kacheln, ry = rx * flat) und Runenring (Radien, flach, 5 Spitzen), Drehung je Umdrehung
    spotRx: 1.6, flat: 0.3, spotAlpha: 0.22, ringOuter: 84, ringInner: 64, ringAlpha: 0.6, ringWidth: 2.5,
    spikes: 5, spikeLen: 12, spikeHalf: 5, auraTurn: 8, auraTurn2: 4,
    orb: [64, 10], orbR: 12, orbAlpha: 0.3, orbPulse: 0.3, orbHz: 1 / 1.4,       // Leuchtschein der Stabkugel pulsiert
    cloakTop: 40, cloakSkew: -4, cloakPeriod: 2, cloakPeriod2: 1,                 // Umhang: skewX 0 -> -4 Grad um die Oberkante
    skullOrbit: 62, skullR: 7, skullTurn: 3, head: [38, 25],                      // Phase 2: zwei Schädel kreisen um den Kopf
    shieldR: 0.8, shieldAlpha: 0.18, shieldLine: 4, shieldInk: 7, shieldColor: '#bff6ff', // Schild-Kugel r = 0,8 x Figurhöhe
    waveWidth: 5, waveFrom: 0.3, waveTo: 1.3, waveLife: 0.6,                      // Druckwelle beim Phasenwechsel
    text: 'Zweite Phase!', font: '26px "Lilita One", "Trebuchet MS", sans-serif', textLine: 6, textLife: 1.2, textGap: 10,
    summonRx: 16, summonRy: 6, summonRise: 8, summonAlpha: 0.55, summonSkullR: 4.5, // Beschwörung: Bodenfleck + Schädel steigt
  },
  // B-213 Totengräber (Bauvorlage Gegner-Totengraeber), Entwurfs-px (mal TILE/57), Winkel in Grad, Zeiten in s.
  // Graben: strokes Stiche à strokeTime; je Stich Schaufel 0 -> shovelDig (digShare), -> shovelThrow (throwShare), -> 0;
  // Oberkörper neigt bis lean. Erdklumpen fliegt clodArc nach hinten (Bogenhöhe clodLift). Grab-Uhr um den Fußpunkt
  // (clockRx/clockRy in Kacheln). Skelette steigen je riseTime, Versatz riseGap. Hügel: Box 40 x 22, Fuß (20, 22),
  // moundOut Kacheln quer zum Weg nach außen. Farben: grave-soil, grave-soil-light, wood-fig-b, cream, ink, map-graveyard-path-earth.
  digger: {
    strokes: 4, strokeTime: 0.5, shovelDig: 30, shovelThrow: -15, lean: 6, digShare: 0.5, throwShare: 0.35,
    walkSwing: 4, reducedAngle: 20, stuckAngle: 25, pivot: [45.5, 30], blade: [44, 49],
    clodArc: 14, clodLift: 7, clodR: [2, 3], clodMinPx: 2, clodsPerRise: 3,
    riseTime: 0.5, riseGap: 0.15,
    clockRx: 0.45, clockRy: 0.15, clockLine: 2.5, clockInk: 4, clockMinPx: 2, clockAlpha: 0.85,
    moundOut: 0.32, moundW: 40, moundH: 22, moundLine: 2.5, crossInk: 5, crossLine: 2.5, pitLine: 2, pitGlowAlpha: 0.35,
    soil: '#5a4630', soilLight: '#8a7050', earth: '#b0a07e', wood: '#8a5326', pit: '#1a1412', cream: '#fff3d2', ink: '#2b1a10',
    // B-367: Erdklumpen beim Aufsteigen je Karte [hell, dunkel], normal und Albtraum (Bauvorlage Karte-Totengraeber-Grabstellen)
    mounds: {
      mine: { clod: ['#a8583c', '#7a3a26'], clodNm: ['#5a4a6e', '#3a2e4a'] },
      ice: { clod: ['#ffffff', '#cfe1ee'], clodNm: ['#c8d0ee', '#8a94c4'] },
      volcano: { clod: ['#5a4a48', '#ffb04a'], clodNm: ['#5e4644', '#ff8a2a'] },
      pirates: { clod: ['#f6e3a8', '#c9a45e'], clodNm: ['#e4ecf4', '#aeb8c4'] },
      fork: { clod: ['#8a5a2b', '#6a4426'], clodNm: ['#5a4048', '#3a2a30'] },
    },
  },
  // B-179 Elite-Abzeichen (Bauvorlage Gegner-Elite): Goldstern mit Zeichen, gestrichelter Fußring. Box 20 x 20 Entwurfs-px.
  elite: {
    gold: '#f2c14e', cream: '#fff3d2', ink: '#2b1a10', ring: 'rgba(242,193,78,0.9)', // elite-ring
    shield: '#bff6ff', healA: '#a8e070', healB: '#3a8a3c',                             // boss-shield, ab-repair-a/-b
    // 8-zackiger Stern (R 9,5 / r 7,6) als Punktliste in der 20er-Box
    star: [10, 0.5, 12.9, 3, 16.7, 3.3, 17, 7.1, 19.5, 10, 17, 12.9, 16.7, 16.7, 12.9, 17, 10, 19.5, 7.1, 17, 3.3, 16.7, 3, 12.9, 0.5, 10, 3, 7.1, 3.3, 3.3, 7.1, 3],
    size: 20, minPx: 14, dx: 0.28, lift: 0.55, starLine: 2, innerR: 6.2, innerLine: 1.2, glyphLine: 2,
    ringPad: 4, ringFlat: 0.3, ringDash: [6, 4], ringWidth: 2.5, ringPulse: [0.5, 0.9], ringPeriod: 2,
    // Eigenschaftszeichen an der Figur (Spiel-px, Zeiten in s)
    dashes: 3, dashLen: 8, dashGap: 6, dashRun: 10, dashPeriod: 0.5, dashWidth: 2.5,
    arcR: 0.62, arcSpan: 1.2, arcWidth: 3, arcInk: 5, arcPulse: [0.55, 1], arcPeriod: 1.2,
    plus: 3, plusSize: 4, plusRise: 14, plusPeriod: 1.5, plusWidth: 2.5, plusInk: 5,
  },
};

// B-180 Boss-Lebensleiste (Bauvorlage HUD-Bossleiste, nur Anzeige): höchstens maxBars Leisten, weitere Bosse
// zählen in der letzten Leiste zusammen. Breite und Abstand in CSS-px (Desktop, mittig zwischen HUD und Knöpfen),
// fadeAfter = Sekunden, die die leere Leiste nach dem Tod noch steht.
export const BOSS_BAR = { maxBars: 2, width: 272, gapPad: 8, top: 6, fadeAfter: 1, minWidth: 200 }; // minWidth: schmalere Lücke -> Leiste unter das HUD

// Auftritt des Bosses (B-067, nur Darstellung): Bodenschlag-Ring plus leichtes Wackeln.
// Bei prefers-reduced-motion entfällt das Wackeln, der Ring wächst nicht.
export const BOSS_ENTRY = {
  shake: 2.4,          // Wackel-Amplitude in px (unter 3 px, SHAKE_MAX begrenzt zusätzlich)
  ringDuration: 0.55,  // Dauer des Bodenschlag-Rings in Sekunden Spielzeit
  ringRadius: 2.2,     // Endradius des Rings in Boss-Radien
  ringStart: 0.5,      // Startradius in Boss-Radien
  ringWidth: 3.5,      // Linienbreite in px (wird zum Ende dünner)
  ringColor: 'rgba(244,197,66,0.85)',
  ringDrop: 0.7,       // Ring-Mitte unterhalb der Boss-Mitte in Boss-Radien (am Boden)
  ringFlat: 0.4,       // Höhe der Ring-Ellipse relativ zur Breite (Draufsicht)
  // Staub beim Aufstampfen (B-095): wenige Wölkchen am Boden, bei reduzierter Bewegung keine
  dustCount: 8,        // Anzahl Staubpartikel (klein halten, Pool hat 256 Plätze)
  dustColor: 'rgba(245,236,214,0.7)', // heller, halbdurchsichtiger Staub (hebt sich vom Sandweg ab)
  dustLife: 0.6,       // Lebensdauer in Sekunden Spielzeit
  dustSpeed: 90,       // Startgeschwindigkeit nach außen in px/s
  dustStart: 0.9,      // Startabstand von der Ring-Mitte in Boss-Radien (am Rand der Figur)
  dustSize: 4,         // Grundgröße in px (plus bis zu dustSizeVar)
  dustSizeVar: 2,
  dustGrow: 0.8,       // Aufblähen über die Lebensdauer (Anteil der Größe), schrumpft zum Ende auf 0
};

// B-257: Gift der Pfeile (nur Darstellung, Effekte-Gift.md). Maße in Spiel-px (Kachel 40), Zeiten in Sekunden.
// Spitze und Spur des Giftpfeils, Tropfen neben dem Lebensbalken, Bodenring in Dritteln, Blasen, Heilsperre-Zeichen.
export const POISON_FX = {
  head: '#a6e22e', trail: '#a6e22e', trailShare: 0.14, trailMin: 16, trailW: 2, trailDash: [4, 3], trailAlpha: 0.9, trailSteps: 4, trailReduced: 0.7,
  drop: [7, 10], dropGap: 2, dropRow: 3, dropMax: 6, dropInkW: 1.5, gloss: 'rgba(255,243,210,0.8)',
  ring: { rx: 0.48, flat: 0.3, w: 2.5, inkW: 4, inkAlpha: 0.55, seg: 0.9 },
  bubbles: { r: [2.2, 1.9, 1.6], rise: 14, life: 1.6, stagger: 0.5, belly: 0.35, inkW: 1 }, // belly: Start über dem Fuß (Anteil der Figurhöhe)
  block: { r: 13, box: 30, above: 10, plus: '#78f0aa', plusW: 3, slash: '#ff6b5a', slashW: 2.2, slashInkW: 4, life: 0.9, pop: [1.3, 0.12] },
  ink: '#2b1a10',
};

// Projektile und Effekte im Flat-Pop-Stil (B-068, nur Darstellung). Maße in px bei 1x, Zeiten in Sekunden Spielzeit.
// Konturen werden aus der Eigenfarbe abgeleitet (outlineOf). Bei prefers-reduced-motion: kein Hopsen, kein Drehen.
export const FX_STYLE = {
  petrify: { life: 1.5 }, // Medusa versteinert einen Turm (Ereignis 'petrify', nur Optik)
  // Stil 1 (G8): Formen und Farben aus dem Entwurf (Pfeil Z.123, Scharfschuss Z.125, Kugel Z.130, Explosion Z.131–135,
  // Frost Z.137–141, Blitz Z.143–145). Maße in Entwurfs-px (Kachel 57), gezeichnet mit TILE / 57.
  arrow: { shaft: '#e8c185', head: '#d9dde2', fletch: '#d6483a', ink: '#2b1a10', back: 14, front: 12, tip: 14, headLen: 8, headHalf: 5, fletchLen: 5, shaftWidth: 2.4, inkWidth: 5, fletchWidth: 3, headLine: 2 },
  cannon: { color: '#33283a', ink: '#2b1a10', radius: 6, line: 2, trail: 'rgba(43,26,16,0.6)', trailWidth: 3, trailLen: 70, dash: [2, 10] },
  frost: { color: '#bfeeff', light: '#ffffff', ink: '#2b1a10', beam: 'rgba(143,216,242,0.5)', beamWidth: 7, core: '#f4fcff', coreWidth: 3, dash: [10, 6], beamLen: 60, r1: 13, r2: 5, points: 6, spin: 6, line: 2 },
  sniper: { beam: 'rgba(255,246,168,0.85)', bullet: '#fff6a8', ink: '#2b1a10', beamLen: 90, beamWidth: 2, dash: [14, 5], bulletR: 3.5, line: 1.5 },
  bolt: { outer: 'rgba(127,208,255,0.35)', outerWidth: 12, mid: '#2b1a10', midWidth: 6, core: '#fffbd0', coreWidth: 3, step: 30, amp: 8, flicker: 20 },
  // Explosion: Lichthof und Rauch unter den Figuren, drei Sterne darüber (Größe 1,4 Kacheln = Außenradius 40)
  explosion: {
    fill: 'rgba(255,246,168,0.35)', glowR: 58, glowCore: 0.55,
    smoke: [['#6b625b', -14, -18, 15], ['#80776e', 16, -10, 12], ['#80776e', -30, 2, 10]], smokeInk: 'rgba(43,26,16,0.85)', smokeLine: 3,
    stars: [[40, 22, 9, 0.2, '#e5481f', 4], [26, 13, 8, 0.5, '#ffc93c', 3], [12, 6, 7, 0.1, '#fffbd0', 0]], ink: '#2b1a10',
    grow: 0.25, shrink: 0.4, // Anteil der Dauer bis zur vollen Größe; Schrumpfen bis zum Ende
  },
  // Treffer: Blitz (Vierzack-Stern) 0,08 s laut STIL.md; Funken als kurze Striche, Eis als kleine Rauten.
  hit: {
    flash: '#fff3c9', flashSize: 4, flashAlpha: 0.8, flashLife: 0.08, flashStart: 0.6, flashGrow: 0.6, flashWaist: 0.3,
    spark: '#f4c542', sparkWidth: 1.5, sparkTail: 0.04, // sparkTail: Strichlänge in Sekunden Flugweg
    ice: '#bff0ff', iceSize: 1.6, iceBase: 1.5, iceStretch: 1.4, iceLine: 1, // iceBase: Partikelgröße ohne Vergrößerung
  },
  smoke: { color: '#9a8fa6', alpha: 0.45, grow: 0.6 }, // unter den Gegnern
  // B-127: Beschwörung der Nekromantin: grüne Lichtfunken steigen auf (life = Effektdauer in s Spielzeit, size in px)
  // B-212: Friedhof leuchtet beim Skelett-Trupp auf (Bauvorlage Karte-Nachtfriedhof, Zustände). life in s, radius in Kacheln,
  // Farbe map-graveyard-lantern; je Grabstein (vier Ecken der Fläche) clods Erdklumpen (Tempo px/s, Größe px)
  graveyardGlow: { life: 0.8, radius: 1.5, alpha: 0.45, color: '#ffd27a', edgeWidth: 3, clods: 3, clodSpeed: 40, clodLife: 0.5, clodSize: 2.5, inset: 0.4 },
  summon: { color: '#7dff9a', count: 6, life: 0.6, size: 2.2, sizeVar: 1.2, speed: 30, spread: 8, alpha: 0.85 },
  // B-169: Schale des Panzerkäfers bricht (Platzhalter): Splitter fliegen auseinander (life in s Spielzeit, Maße in px)
  // B-169 Schale bricht (letzte Schicht): Dreieck-Splitter mit Schwerkraft und heller Ring. Größen in Entwurfs-px, Tempo in px/s
  shellBreak: {
    life: 0.55, shards: 7, shardColors: ['#b0703a', '#7a4a24', '#e8b27a'], shardSize: [4, 7], // enemy-beetle-shell/-ridge/-shine
    shardSpeed: [60, 110], shardAngle: [-160, -20], gravity: 260, spin: 8, fadeFrom: 0.6, reducedLife: 0.3,
    shardInk: '#2b1a10', shardLine: 1.5, originDy: -22, flash: '#fff3c9', flashR: [10, 26], flashLife: 0.2, flashLine: 2,
  },
  // B-179: Elite-Schild bricht: Splitter wie bei der Schale, in Schildfarben (boss-shield, ice-b, weiß), Ursprung vor der Brust
  eliteBreak: {
    life: 0.45, shards: 6, shardColors: ['#bff6ff', '#8fd8f2', '#ffffff'], shardSize: [3, 5],
    shardSpeed: [60, 100], shardAngle: [-160, -20], gravity: 260, spin: 8, fadeFrom: 0.6, reducedLife: 0.3,
    shardInk: '#2b1a10', shardLine: 1.5, originDy: -24, flash: '#bff6ff', flashR: [8, 20], flashLife: 0.15, flashLine: 2,
  },
  // B-179: Elite-Abzeichen beim Tod: fliegt rise Entwurfs-px hoch und blendet aus (life in s Spielzeit)
  eliteGone: { life: 0.3, rise: 12 },
  coin: { color: '#f4c542', dark: '#b07a14', shine: '#fff3c9', hop: 12, bounce: 0.3, split: 0.55, end: 0.85, spins: 1.5, minWidth: 0.3, fadeFrom: 0.6, drift: 20,
    edgeWidth: 1, inner: 0.72, shineMin: 0.6, shineOffset: 0.3, shineR: 0.22 }, // Rand, Innenfläche und Glanz relativ zur Größe
  coinText: { color: '#f4c542', outline: '#3b2415', outlineWidth: 3, rise: 10, lift: 20, font: 'bold 13px system-ui, sans-serif' }, // lift: Start über dem Gegner in px
  chill: { rgb: '120,200,255', alpha: 0.25 }, // Frost-Schimmer über dem ganzen Feld
  // B-168: Irrlicht weicht aus: Nachbild, weißer Blitz, Text "Verfehlt" (life = missLife in s, Maße in Entwurfs-px, Text in px)
  dodge: {
    life: 0.6, ghostAlpha: 0.35, ghostLife: 0.25, flash: '#ffffff', flashAlpha: 0.6, flashR: 16, flashLife: 0.1,
    missText: 'Verfehlt', missFont: '13px "Lilita One", "Trebuchet MS", sans-serif',
    missColor: '#fff3d2', missOutline: '#2b1a10', missOutlineWidth: 3, missRise: 12, missLift: 18,
    dodgeDx: 9, dodgeTime: 0.16, // B-178: Seitwärtszucken (Entwurfs-px), ease-out, zurück in dodgeTime s
  },
  // B-178: Frost-Treffer auf Glutling: Dampfwölkchen (Farben/Maße wie ENEMY_STYLE.ember.steam*), life in s Spielzeit
  steam: { life: 0.5 },
  // B-178: verlorene Schicht des Panzerkäfers (nicht die letzte): 2 kleine Splitter, kein Ring (Werte wie shellBreak)
  shellChip: {
    life: 0.35, shards: 2, shardColors: ['#b0703a', '#7a4a24', '#e8b27a'], shardSize: [3, 4],
    shardSpeed: [50, 80], shardAngle: [-140, -40], gravity: 260, spin: 8, fadeFrom: 0.6, reducedLife: 0.25,
    shardInk: '#2b1a10', shardLine: 1.5, originDy: -22, flash: '#fff3c9', flashR: [0, 0], flashLife: 0, flashLine: 0,
  },
  // Meteor (B-112): Anflug -> Einschlag -> Krater. Zeiten in Sekunden Spielzeit (flight + blast + crater = Effektdauer),
  // Radien als Anteil des Meteor-Radius r, sonst px. Der Schaden fällt sofort (game.js), der Anflug ist darum kurz.
  meteor: {
    flight: 0.28, blast: 0.75, crater: 4,
    // Anflug: schräg von rechts oben; Gestein mit Kontur, Glanzpunkt, Feuerschweif aus wenigen Kreisen
    fromX: 130, fromY: -230, fromMin: 0.45, rock: '#7a6a64', rockR: 10, rockShine: '#b3adaa',
    glow: '#ff7a1f', glowR: 17, glowAlpha: 0.45,
    tail: ['#ff7a1f', '#ffc23a', '#fff3c9'], tailPoints: 7, tailSpacing: 11, tailSize: 9, tailMin: 0.25, tailAlpha: 0.85,
    shadow: '#2b1b3d', shadowAlpha: 0.4, shadowFrom: 0.12, shadowTo: 0.45, shadowFlat: 0.6,
    target: '#ff5a28', targetAlpha: 0.65, targetWidth: 2.5,
    // Einschlag (Anteile der Einschlagdauer): Blitz, Feuerball in drei Lagen, Schockwellen-Ring bis zum Radius
    flash: '#fffbe8', flashEnd: 0.16, flashR: 0.95,
    // Feuerball als Wolke aus Puffs (Flat-Pop): firePuffs Kreise um die Mitte, puffDist/puffR in Feuerball-Radien
    fire: ['#ff7a1f', '#ffc23a', '#fff3c9'], fireR: [0.5, 0.36, 0.2], fireGrow: 0.18, fireEnd: 0.7, fireStart: 0.3,
    firePuffs: 7, puffDist: 0.55, puffR: 0.55, fireDrift: 0.35, fireEdge: 2,
    wave: '#fff3c9', waveEdge: '#ff7a1f', waveEnd: 0.6, waveFrom: 0.2, waveWidth: 8, waveEdgeWidth: 3,
    // Krater: dunkle Mulde mit hellem Rand, Brandfleck außen, Glutpunkte; verblasst über die Kraterzeit
    pit: '#55474a', craterRim: '#8b7468', craterR: 0.34, craterFlat: 0.72, rimWidth: 3, rimStones: 9, rimStoneR: 3.2,
    scorch: '#2b1b3d', scorchAlpha: 0.32, scorchR: 0.7,
    embers: 5, ember: '#ffc23a', emberR: 2.2, emberEnd: 0.45,
    // Partikel beim Einschlag (Pool hat 256 Plätze; ein Meteor braucht höchstens sparks + rocks + smoke)
    sparks: 14, sparkSpeed: 300, sparkSpeedVar: 220, sparkLife: 0.45,
    rocks: 8, rockSpeed: 220, rockSpeedVar: 120, rockLift: 170, rockLife: 0.75, rockSize: 3.2, chunk: '#5a4a48',
    smoke: 6, smokeSize: 9, smokeSizeVar: 5, smokeLife: 1.1, smokeSpread: 0.5, smokeSpeed: 22,
    shake: 2.8, // Wackeln in px (SHAKE_MAX begrenzt), nur ohne prefers-reduced-motion
  },
};

// B-113: Töne (Web Audio, synthetisiert, keine Dateien). Jeder Ton besteht aus Lagen:
// osc = Oszillator (wave, freq -> endFreq in Hz), noise = gefiltertes Rauschen (filter, cutoff in Hz, q).
// duration in s, gain = Spitzenlautstärke der Lage (0..1), attack = Anstiegszeit in s, delay = Start nach s (optional),
// endCutoff = Filterfrequenz am Ende (optional, Rauschen gleitet exponentiell von cutoff dorthin).
// Die Hüllkurve fällt exponentiell bis SOUND.floorGain ab.
export const SOUND = {
  masterGain: 0.12,     // Gesamtlautstärke (leise)
  masterLowpass: 4500,  // Tiefpass am Master in Hz (nimmt Schärfe)
  masterLowpassQ: 0.7,
  floorGain: 0.0001,    // Endwert der Hüllkurve (exponentiell, darf nicht 0 sein)
  attack: 0.005,        // Standard-Anstiegszeit in s
  noiseLength: 0.5,     // Länge des gemeinsamen Rauschen-Buffers in s
  storageKey: 'td-sound', // localStorage-Schlüssel für Ton an/aus
  defaultOn: true,
  // B-188: Lautstärke je Musik und Effekte (0..1, Schieber in 5-%-Schritten), gespeichert als JSON { music, sfx }.
  // Gain = Wert hoch volumeCurve (2 = leicht quadratisch: das Gehör empfindet die Schritte gleichmäßiger als linear).
  volumeStorageKey: 'td-volume',
  defaultVolume: 1,
  volumeCurve: 2,
  volumeStep: 0.05,
  // Begrenzung: höchstens perWindow Töne je Art (Schuss je Turmtyp, Tod, Boss) pro window Sekunden Echtzeit
  // Schuss-Töne zusammen höchstens total pro totalWindow (Tode, Boss, Warnton und Meteor zählen nie dagegen;
  // Kanonenschüsse zählen mit, werden aber nie verschluckt, siehe totalExemptShots).
  limit: { window: 0.12, perWindow: 1, total: 3, totalWindow: 0.15 },
  limitOverrides: { death: { window: 0.1, perWindow: 2 } }, // eigene Grenzen je Art (Warnton: lifeLost.limit)
  totalExempt: ['lifeLost', 'meteorFlight', 'meteorImpact'],
  // Schuss-Arten, die die gemeinsame Grenze nie verschluckt (zählen aber mit); ihre Grenze je Art gilt weiter
  totalExemptShots: ['cannon'],
  // Tonhöhen-Variation je Schuss (Anteil, ±), damit Salven nicht maschinell klingen
  shotPitchVar: { arrow: 0.06, cannon: 0.04, frost: 0.05, sniper: 0.05, lightning: 0.05 },
  shots: {
    // Pfeil: tiefer Sehnen-"Twang" mit leisem Oberton, dann Flug-"Wusch" (Bandpass gleitet nach oben)
    arrow: [
      { type: 'osc', wave: 'triangle', freq: 230, endFreq: 185, duration: 0.12, gain: 0.2, attack: 0.002 },
      { type: 'osc', wave: 'sine', freq: 460, endFreq: 370, duration: 0.06, gain: 0.06, attack: 0.002 },
      { type: 'noise', filter: 'bandpass', cutoff: 900, endCutoff: 2600, q: 1.5, duration: 0.18, gain: 0.11, attack: 0.055, delay: 0.02 },
    ],
    // Kanone: tiefer Abschuss-Bumm mit Rauschen und kurzem Nachgrollen (lauteste Schuss-Synthese, unter dem Warnton)
    cannon: [
      { type: 'osc', wave: 'sine', freq: 110, endFreq: 32, duration: 0.45, gain: 0.44 },
      { type: 'noise', filter: 'lowpass', cutoff: 900, q: 0.7, duration: 0.25, gain: 0.34 },
      { type: 'noise', filter: 'lowpass', cutoff: 250, q: 0.7, duration: 0.5, gain: 0.3, attack: 0.02 },
    ],
    // Frost: sanftes, glasiges "Kling" (zwei Sinus zwischen 1200 und 1800 Hz)
    frost: [
      { type: 'osc', wave: 'sine', freq: 1500, endFreq: 1420, duration: 0.22, gain: 0.1 },
      { type: 'osc', wave: 'sine', freq: 1790, endFreq: 1760, duration: 0.12, gain: 0.04 },
    ],
    // Scharfschütze: kurzes, tieferes "Tock" (Rauschen im Bandpass plus Sinus)
    sniper: [
      { type: 'noise', filter: 'bandpass', cutoff: 1500, q: 2, duration: 0.06, gain: 0.25 },
      { type: 'osc', wave: 'sine', freq: 420, endFreq: 220, duration: 0.07, gain: 0.15 },
    ],
    // Blitz: kurzes Zischen
    lightning: [
      { type: 'noise', filter: 'bandpass', cutoff: 2500, q: 1.2, duration: 0.11, gain: 0.18 },
      { type: 'osc', wave: 'triangle', freq: 95, endFreq: 70, duration: 0.09, gain: 0.03 },
    ],
  },
  // Besiegter Gegner: kurzer "Plopp", Tonhöhe zufällig um ±pitchVar (Anteil) variiert
  death: {
    pitchVar: 0.25,
    layers: [{ type: 'osc', wave: 'sine', freq: 440, endFreq: 170, duration: 0.1, gain: 0.3, attack: 0.008 }],
  },
  // Boss besiegt: tiefer, größerer Ton
  boss: {
    pitchVar: 0,
    layers: [
      { type: 'osc', wave: 'triangle', freq: 220, endFreq: 55, duration: 0.7, gain: 0.7 },
      { type: 'osc', wave: 'sine', freq: 110, endFreq: 40, duration: 0.9, gain: 0.6 },
      { type: 'noise', filter: 'lowpass', cutoff: 500, q: 0.7, duration: 0.4, gain: 0.4 },
    ],
  },
  // Leben verloren (Gegner am Ziel): zwei kurze, absteigende Töne. Höchstens ein Warnton je limit-Fenster,
  // auch wenn mehrere Leben auf einmal verloren gehen.
  lifeLost: {
    pitchVar: 0,
    limit: { window: 0.8, perWindow: 1 },
    layers: [
      { type: 'osc', wave: 'triangle', freq: 494, endFreq: 470, duration: 0.14, gain: 0.45 },
      { type: 'osc', wave: 'triangle', freq: 370, endFreq: 340, duration: 0.22, gain: 0.45, delay: 0.13 },
      { type: 'osc', wave: 'sine', freq: 185, endFreq: 170, duration: 0.3, gain: 0.25, delay: 0.13 },
    ],
  },
  // Meteor (Fähigkeit): kurzes Pfeifen/Rauschen beim Anflug, beim Einschlag dumpfer Knall mit Nachgrollen.
  // Einschlag zählt nur, wenn er höchstens impactLate Anteile der Einschlagphase zurückliegt (sonst nicht nachholen).
  meteor: {
    impactLate: 0.5,
    flight: [
      { type: 'osc', wave: 'sine', freq: 1800, endFreq: 500, duration: 0.28, gain: 0.14 },
      { type: 'noise', filter: 'bandpass', cutoff: 1400, q: 1.5, duration: 0.28, gain: 0.22, attack: 0.15 },
    ],
    impact: [
      { type: 'osc', wave: 'sine', freq: 110, endFreq: 30, duration: 0.9, gain: 1 },
      { type: 'osc', wave: 'triangle', freq: 70, endFreq: 28, duration: 1.4, gain: 0.5 },
      { type: 'noise', filter: 'lowpass', cutoff: 900, q: 0.7, duration: 0.5, gain: 0.9 },
      { type: 'noise', filter: 'lowpass', cutoff: 220, q: 0.7, duration: 1.6, gain: 0.6, attack: 0.06 }, // Nachgrollen
    ],
  },
  // B-114: Aufnahmen (Kenney, CC0, siehe assets/sounds/LIZENZ.md) statt Synthese. Schlüssel wie soundKey().
  // Je Ton mehrere Varianten (zufällig), gain = Lautstärke vor dem Master, pitchVar = Tonhöhen-Variation (±Anteil).
  // Fehlt eine Datei oder schlägt Laden/Dekodieren fehl, spielt die Synthese von oben als Ersatz.
  samples: {
    base: 'assets/sounds/',
    sounds: {
      // Pfeil: echter Bogenschuss (Battle Sound Effects, CC0); feuert oft, daher leise
      'shot:arrow':     { files: ['arrow-1', 'arrow-2', 'arrow-3'], gain: 0.12, pitchVar: 0.08 },
      // Kanone: Abschussknall (Aufnahme schon tiefer gestimmt und laut gemischt), deutlich lauter als andere Schüsse
      'shot:cannon':    { files: ['cannon-1', 'cannon-2', 'cannon-3'], gain: 0.5, pitchVar: 0.06 },
      'shot:frost':     { files: ['frost-1', 'frost-2', 'frost-3'], gain: 0.2, pitchVar: 0.06 },
      // Scharfschütze: einzelner Gewehrknall (Free Firearm Sound Library, CC0); Stufe 3 "Falkenauge": schwerer Laser
      'shot:sniper':    { files: ['sniper-1', 'sniper-2', 'sniper-3'], gain: 0.33, pitchVar: 0.05 },
      'shot:sniper:master': { files: ['sniper-master-1', 'sniper-master-2', 'sniper-master-3'], gain: 0.35, pitchVar: 0.05 },
      // Blitzturm: elektrischer Zap (Kenney laserLarge, andere Aufnahmen als der Scharfschütze Stufe 3)
      'shot:lightning': { files: ['lightning-1', 'lightning-2', 'lightning-3'], gain: 0.33, pitchVar: 0.06 },
      // Gewitter der Sturmspule (Blitzturm Stufe 3): Donnerknall mit kurzem Grollen, alle paar Sekunden je Turm
      storm:            { files: ['storm-1', 'storm-2'], gain: 0.8, pitchVar: 0.06 },
      // Tod: kurze Monster-Schreie (OpenGameArt, CC0); enemyRate = Tonhöhe je Gegnertyp (klein/schnell höher)
      death:            { files: ['death-1', 'death-2', 'death-3', 'death-4'], gain: 0.55, pitchVar: 0.08,
                          enemyRate: { runner: 1.25, grunt: 1.1, minotaur: 0.85, hydra: 0.8, harpy: 1.35, talos: 0.75, cerberus: 0.95, healer: 1.05, mage: 1.0, shielded: 0.95, tank: 0.85, skeleton: 1.35, ember: 1.2, wisp: 1.3, bat: 1.4, beetle: 0.9, wail: 1.15, digger: 0.9 } }, // B-214: wail = Klagegeist
      // Boss-Tod: langer, tiefer Schrei, zusätzlich tiefer abgespielt (rate = Grund-Tonhöhe)
      boss:             { files: ['boss-1', 'boss-2'], gain: 0.9, pitchVar: 0.03, rate: 0.85 },
      lifeLost:         { files: ['life-lost-1', 'life-lost-2'], gain: 0.8, pitchVar: 0 },
      meteorFlight:     { files: ['meteor-flight-1', 'meteor-flight-2'], gain: 0.7, pitchVar: 0.05 },
      meteorImpact:     { files: ['meteor-impact-1', 'meteor-impact-2'], gain: 1.4, pitchVar: 0.04 },
    },
  },
  // B-115: Ereignis-Töne (Bauen, Ausbauen, Verkaufen, Wellenstart, Sieg, Niederlage). Deutlich lauter als Schüsse,
  // zählen nicht gegen die gemeinsame Schuss-Grenze; je Art eigene Grenze (limit). layers = Synthese-Ersatz.
  events: {
    // B-289: Hai schnappt zu (Synthese-Ersatz: dumpfer Schlag mit tiefem Knurren)
    sharkBite: {
      pitchVar: 0.05,
      limit: { window: 0.3, perWindow: 1 },
      layers: [
        { type: 'noise', filter: 'lowpass', cutoff: 700, q: 0.8, duration: 0.12, gain: 0.6 },
        { type: 'osc', wave: 'triangle', freq: 90, endFreq: 60, duration: 0.4, gain: 0.3, attack: 0.02 },
      ],
    },
    // Bauen: drei dumpfe Holzschläge
    build: {
      pitchVar: 0.04,
      limit: { window: 0.25, perWindow: 1 },
      layers: [
        { type: 'noise', filter: 'lowpass', cutoff: 900, q: 0.8, duration: 0.07, gain: 0.5 },
        { type: 'osc', wave: 'triangle', freq: 190, endFreq: 120, duration: 0.08, gain: 0.5 },
        { type: 'noise', filter: 'lowpass', cutoff: 900, q: 0.8, duration: 0.07, gain: 0.4, delay: 0.16 },
        { type: 'osc', wave: 'triangle', freq: 180, endFreq: 115, duration: 0.08, gain: 0.4, delay: 0.16 },
        { type: 'noise', filter: 'lowpass', cutoff: 900, q: 0.8, duration: 0.1, gain: 0.5, delay: 0.32 },
        { type: 'osc', wave: 'triangle', freq: 170, endFreq: 105, duration: 0.12, gain: 0.5, delay: 0.32 },
      ],
    },
    // Ausbauen: aufsteigender Dreiklang
    upgrade: {
      pitchVar: 0,
      limit: { window: 0.2, perWindow: 1 },
      layers: [
        { type: 'osc', wave: 'triangle', freq: 523, endFreq: 523, duration: 0.1, gain: 0.35 },
        { type: 'osc', wave: 'triangle', freq: 659, endFreq: 659, duration: 0.1, gain: 0.35, delay: 0.08 },
        { type: 'osc', wave: 'triangle', freq: 784, endFreq: 784, duration: 0.2, gain: 0.35, delay: 0.16 },
      ],
    },
    // Verkaufen: zwei helle Münz-Klänge
    sell: {
      pitchVar: 0.03,
      limit: { window: 0.2, perWindow: 1 },
      layers: [
        { type: 'osc', wave: 'sine', freq: 1900, endFreq: 1850, duration: 0.12, gain: 0.25 },
        { type: 'osc', wave: 'sine', freq: 2300, endFreq: 2250, duration: 0.18, gain: 0.25, delay: 0.07 },
      ],
    },
    // B-123: Münzregen beim Frühstart-Bonus (Ersatz: helles, aufsteigendes Klingeln)
    coinBurst: {
      pitchVar: 0.03,
      limit: { window: 0.3, perWindow: 1 },
      layers: [
        { type: 'osc', wave: 'sine', freq: 1800, endFreq: 1780, duration: 0.1, gain: 0.25 },
        { type: 'osc', wave: 'sine', freq: 2200, endFreq: 2180, duration: 0.1, gain: 0.25, delay: 0.06 },
        { type: 'osc', wave: 'sine', freq: 2700, endFreq: 2650, duration: 0.2, gain: 0.25, delay: 0.12 },
      ],
    },
    // Wellenstart: kurzes Horn (Quinte aufwärts)
    waveStart: {
      pitchVar: 0,
      limit: { window: 1, perWindow: 1 },
      layers: [
        { type: 'osc', wave: 'sawtooth', freq: 233, endFreq: 233, duration: 0.16, gain: 0.25, attack: 0.03 },
        { type: 'osc', wave: 'sawtooth', freq: 349, endFreq: 349, duration: 0.35, gain: 0.25, attack: 0.03, delay: 0.15 },
      ],
    },
    // Sieg: kurze aufsteigende Fanfare
    won: {
      pitchVar: 0,
      limit: { window: 2, perWindow: 1 },
      layers: [
        { type: 'osc', wave: 'triangle', freq: 392, endFreq: 392, duration: 0.14, gain: 0.4 },
        { type: 'osc', wave: 'triangle', freq: 523, endFreq: 523, duration: 0.14, gain: 0.4, delay: 0.13 },
        { type: 'osc', wave: 'triangle', freq: 659, endFreq: 659, duration: 0.14, gain: 0.4, delay: 0.26 },
        { type: 'osc', wave: 'triangle', freq: 784, endFreq: 784, duration: 0.6, gain: 0.45, delay: 0.39 },
      ],
    },
    // Niederlage: dumpfer, absteigender Jingle
    lost: {
      pitchVar: 0,
      limit: { window: 2, perWindow: 1 },
      layers: [
        { type: 'osc', wave: 'triangle', freq: 349, endFreq: 345, duration: 0.3, gain: 0.4 },
        { type: 'osc', wave: 'triangle', freq: 330, endFreq: 326, duration: 0.3, gain: 0.4, delay: 0.3 },
        { type: 'osc', wave: 'triangle', freq: 311, endFreq: 307, duration: 0.3, gain: 0.4, delay: 0.6 },
        { type: 'osc', wave: 'triangle', freq: 294, endFreq: 270, duration: 0.9, gain: 0.45, delay: 0.9 },
        { type: 'osc', wave: 'sine', freq: 147, endFreq: 135, duration: 1.2, gain: 0.3, delay: 0.6 },
      ],
    },
  },
  // Ortsklicks verwenden die vorhandene Buch-Aufnahme und haben einen kurzen Synthese-Ersatz.
  worldPlace: {
    worldPick: {
      sample: 'bookOpen',
      layers: [{ type: 'noise', filter: 'bandpass', cutoff: 2100, q: 1.2, duration: 0.06, gain: 0.45 }],
    },
    worldLocked: {
      sample: 'bookOpenNm',
      layers: [{ type: 'noise', filter: 'lowpass', cutoff: 480, q: 0.8, duration: 0.09, gain: 0.55 }],
    },
  },
  // Synthese-Ersatz fürs Buch: Deckel schwingt auf, landet dumpf, dann flattern die Seiten.
  menu: {
    bookOpen: {
      pitchVar: 0.04,
      layers: [
        { type: 'noise', filter: 'bandpass', cutoff: 500, endCutoff: 1600, q: 1.2, duration: 0.18, gain: 0.16, attack: 0.04 },
        { type: 'noise', filter: 'lowpass', cutoff: 600, q: 0.8, duration: 0.09, gain: 0.45, delay: 0.17 },
        { type: 'osc', wave: 'triangle', freq: 150, endFreq: 85, duration: 0.11, gain: 0.35, delay: 0.17 },
        { type: 'noise', filter: 'bandpass', cutoff: 2600, endCutoff: 5200, q: 0.9, duration: 0.12, gain: 0.14, delay: 0.24 },
        { type: 'noise', filter: 'bandpass', cutoff: 3000, endCutoff: 6000, q: 0.9, duration: 0.1, gain: 0.1, delay: 0.33 },
      ],
    },
    // Albtraum: schwerer Deckel, leises Knarzen, dumpfere Seiten
    bookOpenNm: {
      pitchVar: 0.03,
      layers: [
        { type: 'osc', wave: 'square', freq: 72, endFreq: 58, duration: 0.24, gain: 0.06, attack: 0.03 },
        { type: 'noise', filter: 'bandpass', cutoff: 380, endCutoff: 1000, q: 1.4, duration: 0.2, gain: 0.16, attack: 0.05 },
        { type: 'noise', filter: 'lowpass', cutoff: 420, q: 0.8, duration: 0.12, gain: 0.5, delay: 0.19 },
        { type: 'osc', wave: 'triangle', freq: 110, endFreq: 55, duration: 0.16, gain: 0.4, delay: 0.19 },
        { type: 'noise', filter: 'bandpass', cutoff: 1800, endCutoff: 3400, q: 0.9, duration: 0.14, gain: 0.12, delay: 0.27 },
      ],
    },
  },
  // B-115: Aufnahmen der Ereignis-Töne (Kenney, CC0, siehe LIZENZ.md). Aufbau wie samples, Schlüssel = Ereignis-Art.
  eventSamples: {
    base: 'assets/sounds/',
    sounds: {
      build:     { files: ['build-1', 'build-2'], gain: 0.8, pitchVar: 0.04 },
      upgrade:   { files: ['upgrade-1', 'upgrade-2'], gain: 0.6, pitchVar: 0 },
      sell:      { files: ['sell-1', 'sell-2'], gain: 0.7, pitchVar: 0.03 },
      // B-123: dieselben Münz-Aufnahmen, lauter und heller als beim Verkaufen
      coinBurst: { files: ['sell-2', 'sell-1'], gain: 0.95, pitchVar: 0.03, rate: 1.18 },
      waveStart: { files: ['wave-start'], gain: 0.8, pitchVar: 0 },
      won:       { files: ['won'], gain: 0.9, pitchVar: 0 },
      lost:      { files: ['lost'], gain: 0.9, pitchVar: 0 },
      // B-289: Hai schnappt zu (Kenney Impact + leises Knurren, siehe LIZENZ.md)
      sharkBite: { files: ['shark-bite'], gain: 0.9, pitchVar: 0.05 },
    },
  },
  // Menü: Aufnahme fürs Buch-Aufschlagen (Kenney RPG Audio, CC0, siehe LIZENZ.md); die Synthese in menu bleibt Ersatz.
  // Albtraum: dieselbe Aufnahme langsamer (rate < 1), klingt tiefer und schwerer.
  menuSamples: {
    base: 'assets/sounds/',
    sounds: {
      bookOpen:   { files: ['book-open'], gain: 0.8, pitchVar: 0.04 },
      bookOpenNm: { files: ['book-open'], gain: 0.85, pitchVar: 0.03, rate: 0.78 },
    },
  },
  // B-116: Hintergrundmusik ("The Old Tower Inn", RandomMind, CC0, siehe assets/sounds/LIZENZ.md).
  // Eigener Gain direkt zum Ausgang (nicht über Master und Effekt-Tiefpass), deutlich leiser als die Effekte.
  // Geladen erst nach den Effekt-Aufnahmen. Stille am Anfang/Ende (Betrag <= silence) wird per loopStart/loopEnd
  // übersprungen; ist danach weniger als minLoop Sekunden übrig, läuft die ganze Datei.
  music: {
    base: 'assets/music/',
    file: 'music-old-tower-inn', // Rückfall für Karten ohne eigenen (oder ladbaren) Titel
    // B-118: eigener Titel je Karte (file = Dateiname ohne Endung). gain = Lautstärkefaktor auf music.gain,
    // gleicht die unterschiedliche Lautheit der Titel aus (RMS gegenüber old-tower-inn: ice -6,5 dB,
    // fork -4,3 dB, volcano +4,1 dB).
    byMap: {
      meadow:  { file: 'music-old-tower-inn', gain: 1 },
      ice:     { file: 'music-ice', gain: 2.0 },
      fork:    { file: 'music-fork', gain: 1.6 },
      volcano: { file: 'music-volcano', gain: 0.6 },
      coast:   { file: 'music-coast', gain: 1 }, // Pirate Adventure (Mensch 06.12.), RMS 0,21 wie Pirateninseln
      pirates: { file: 'music-pirates', gain: 1 }, // Treasure Hunter (Mensch 05.12.), RMS 0,235; +3 dB (Mensch: lauter)
      graveyard: { file: 'music-graveyard', gain: 0.6 }, // eigener Titel (Mensch 04.12.), RMS 0,201
      manta:   { file: 'music-race', gain: 1.4 }, // vorerst der Grand-Prix-Titel
      race:    { file: 'music-race', gain: 1.4 }, // eigener Titel (Mensch 05.12.), RMS 0,124; +3 dB (Mensch: zu leise)
      xmas:    { file: 'music-xmas', gain: 1.4 }, // B-303b: Wintery Loop (OpenGameArt, CC0, Mensch 08.12.), RMS 0,144 (0,21 / 0,144 = 1,46, abgerundet wie Ring)
      caravan: { file: 'music-akt3', gain: 1.1 }, // Akt III: Ancient greek inspired folk (Mensch 22.12.), RMS 0,192; x1,1 wie Küstenwache (Mensch 23.12.: zu leise)
      giants:  { file: 'music-giants', gain: 1.8 }, // Misty Ridge (Mensch 25.12.), RMS 0,12
      hallen:  { file: 'music-akt3', gain: 1.1 }, // wie die Karawanenrast
      runentore: { file: 'music-runenhain', gain: 1.3 }, // My Little Garden of Eden
      mondspiegel: { file: 'music-orakel', gain: 1.5 }, // Singing Violin
      'drei-tore': { file: 'music-orakel', gain: 1.5 },
      'pruefung-der-fuenf': { file: 'music-akt3', gain: 1.1 }, // wie die Karawanenrast (eigener Titel offen)
      orogas: { file: 'music-akt3', gain: 1.1 },
      'sechster-stuhl': { file: 'music-akt3', gain: 1.1 },
      windkreis: { file: 'music-windkreis', gain: 1.5 }, // Mystical Celtic Instrumental (Mensch 25.12.), RMS 0,142
      mine:    { file: 'music-mine', gain: 1 }, // King's Feast (Mensch 05.12.), RMS 0,187; +3,5 dB (Mensch: zu leise)
    },
    // Im Weihnachtsfenster dient der Event-Titel im normalen Menü als Rückfall.
    eventMap: 'xmas',
    // Auf der Insel "Die Alte Welt" läuft schon der Titel dieser Karte.
    oldWorldMap: 'caravan',
    // Startbildschirm: diese Titel laufen nacheinander (Mensch 23.12., gut 10 Minuten). gain gleicht auf
    // RMS 0,192 von The Bard's Tale an (dort 6 dB angehoben).
    menuTrack: { file: 'music-bards-tale', gain: 2.16, then: [
      { file: 'music-harvest-season', gain: 0.93 }, // RMS 0,208
      { file: 'music-exploration', gain: 3.3 },     // RMS 0,058 (leise Aufnahme)
    ] },
    // B-187: eigener Titel je Karte im Albtraum-Modus (Vorrang vor dem Kartentitel). Format wie byMap;
    // file: null = kein eigener Albtraum-Titel -> Kartentitel, dann Rückfall file. gain wie bei byMap.
    nightmare: {
      byMap: {
        meadow:  { file: 'music-nightmare', gain: 0.52 }, // RMS 0,240 (Wiese 0,126)
        ice:     { file: null, gain: 1 },
        fork:    { file: 'music-nightmare-fork', gain: 1.08 },
        volcano: { file: 'music-nightmare-volcano', gain: 0.78 },
        graveyard: { file: 'music-nightmare-graveyard', gain: 2.55 }, // Casket (Mensch 05.12.), RMS 0,049 (leise Aufnahme)
        race:    { file: 'music-nightmare-race', gain: 0.46 }, // Hyper Ultra-Racing (Mensch 05.12.), RMS 0,385; +3 dB (Mensch: zu leise)
        mine:    { file: null, gain: 1 }, // B-287a: Albtraum-Musik offen (Brief), bis dahin Kartentitel
        coast: { file: null, gain: 1 }, // B-299: Albtraum-Musik offen (Mensch lädt), bis dahin Kartentitel
        manta:   { file: null, gain: 1 }, // B-326: kein eigener Albtraum-Titel, Kartentitel
        pirates: { file: null, gain: 1 }, // B-291: Albtraum-Musik offen, bis dahin Kartentitel
      },
      // B-284: Startbildschirm in der Albtraum-Ansicht spielt diesen Titel (gehörte zur Karte Zwei Fronten, die entfallen ist; Mensch 05.12.)
      menuTrack: { file: 'music-nightmare-twin', gain: 1.16 },
    },
    gain: 0.025,         // Lautstärke im laufenden Spiel
    pausedFactor: 0.6,   // bei Pause etwas leiser (Anteil von gain)
    fadeIn: 2,           // Einblenden in s (Start, Ton wieder an, neues Spiel)
    fadeOut: 0.6,        // Ausblenden in s (Sieg, Niederlage), damit die Jingles hörbar sind
    fadeChange: 0.5,     // Übergang Pause <-> Spiel in s
    silence: 0.001,      // Grenzwert für Stille (ca. -60 dB)
    minLoop: 1,          // kürzeste Schleife in s
  },
};

// B-183: Gold-Bedingungen im Albtraum (je Karten-ID eine Bedingung, geprüft von checkGoldCondition in game.js).
// kind: 'noAbilities' (keine Fähigkeit benutzt), 'noTower' (Turmtyp tower nie gebaut),
// 'maxTowerTypes' (höchstens max verschiedene Turmtypen im ganzen Spiel), 'noSell' (nie verkauft).
export const GOLD_CONDITIONS = {
  // 30.11. (Entscheidung des Menschen): Gold überall ohne Fähigkeiten („das ist ja Albtraum“), kein Segen je Karte
  meadow:  { kind: 'noAbilities', label: 'ohne Fähigkeiten' },
  ice:     { kind: 'noAbilities', label: 'ohne Fähigkeiten' },
  fork:    { kind: 'noAbilities', label: 'ohne Fähigkeiten' },
  volcano: { kind: 'noAbilities', label: 'ohne Fähigkeiten' },
  graveyard: { kind: 'noAbilities', label: 'ohne Fähigkeiten' },
  race:    { kind: 'noAbilities', label: 'ohne Fähigkeiten' }, // B-277: Albtraum auf dem Ring, Regel wie überall
  mine:    { kind: 'noAbilities', label: 'ohne Fähigkeiten' }, // B-287a: Bergwerk-Albtraum, Regel wie überall (Brief)
  pirates: { kind: 'noAbilities', label: 'ohne Fähigkeiten' }, // B-291: Pirateninseln-Albtraum, Regel wie überall
  coast:   { kind: 'noAbilities', label: 'ohne Fähigkeiten' }, // B-299: Küstenwache-Albtraum (Geisterflotte), Regel wie überall
  manta:   { kind: 'noAbilities', label: 'ohne Fähigkeiten' }, // B-326: Manta-Bay-Albtraum, Regel wie überall
};

// B-183: Albtraum-Abzeichen je Karte, Index + 1 = Stufe (1 Bronze: Welle 20 geschafft, 2 Silber: ohne Lebensverlust,
// 3 Gold: Silber plus Gold-Bedingung der Karte). 0 = noch kein Abzeichen.
export const BADGE_TIERS = ['Bronze', 'Silber', 'Gold'];

// B-185: Kosmetik-Belohnungen aus dem Albtraum-Modus (nur Aussehen, keine Spielwerte).
// night: Nacht-Look je Karte, frei mit Gold-Abzeichen auf dieser Karte; goldTowers: goldene Türme, frei mit Gold auf allen Karten.
export const COSMETICS = {
  night: { name: 'Nacht-Look' },
  goldTowers: { name: 'Goldene Türme' },
};

// B-184: Albtraum-Stimmung (auch Nacht-Look B-185) nur über dem Spielfeld, Bauvorlage Albtraum-Stimmung.
// strength = Gesamtstärke k; die Deckkräfte unten sind schon mit k multipliziert. Farben als „r,g,b“ für rgba().
export const NIGHT_STYLE = {
  strength: 0.75,
  tint: '20,12,40', tintAlpha: 0.47,          // night-tint, Mischmodus multiply
  ember: '255,90,42', emberAlpha: 0.26,       // night-ember: rotes Licht von unten
  emberX: 0.7, emberY: 1.0, emberRadius: 0.6, // Mitte in Feldbreite/-höhe, Radius in Felddiagonalen
  // Glut am Weg (pro Frame): Anzahl, seitlicher Abstand zur Wegmitte in Kacheln, Kern/Hof in Spiel-px, Takt in s
  glowCount: 10, glowSide: 0.6, glowCore: 3, glowHalo: 7, glowPeriod: 1.8, glowPhaseStep: 0.2,
  glowHot: '255,229,138', glowLava: '255,122,31', // lava-hot / lava
};

// B-190: Gegner im Albtraum-Look (Bauvorlage docs/design/elemente/Gegner-Albtraum.md), je Kartenstil A/B/C:
// shade = Körper-Umfärbung (nm-shade-*), eye = Augen und Fußaura (nm-eye-*), rim = Randlicht (nm-rim-*)
export const NM_ENEMY_STYLE = {
  A: { shade: '#2a3448', eye: '#d8ff5a', rim: '#e8f4ff' }, // Verfluchter Wald
  B: { shade: '#30201c', eye: '#ffb02a', rim: '#ffd0a0' }, // Verbrannte Erde
  C: { shade: '#252d4c', eye: '#e6b8ff', rim: '#c8d8ff' }, // Düstere Magie
};
// Kartenstil je Karte (Entscheidung des Menschen; auch für HUD-Holz u. a.), unbekannte Karte: A
export const NM_STYLE_OF_MAP = { meadow: 'A', ice: 'C', fork: 'B', volcano: 'B', graveyard: 'A', race: 'A' }; // graveyard, race: wie Rückfall (B-277)
// B-194: Bewegung der Albtraum-Karten (render-nightmare.js), Grundwerte je Art in Spiel-px und Sekunden.
// Anzahl und Farben je Karte in src/nm-maps/<id>.js (motion). Obergrenze aller Teilchen je Karte: Desktop / Handy.
// fog.rx/ry: Halbachsen eines Nebelbands; fall/rise.area: Streifen über dem Feld, in dem die Teilchen starten.
export const NM_MOTION = {
  fog: { bands: 3, sway: 50, period: 16, alpha: [0.08, 0.13], rx: 350, ry: 60 },
  fall: { drop: 120, drift: 30, period: 7, r: [1.2, 2.6], fade: 0.15 },
  rise: { lift: 110, period: 4.5, core: 1.6, halo: 4, haloAlpha: 0.25, shrink: 0.4 },
  blink: { period: 5.5, closed: 0.2, rx: 2.2, ry: 1.7, gap: 2.5, shut: 0.08 },
  glint: { speed: 40, dash: [16, 30], width: 2.4 },
  ripple: { period: 6, dash: [26, 40], width: 2.4, alpha: 0.6 },
  // B-194 Nachtrag: Glitzerstern (Vierzack, Radius r·s, Taille waist·s), Puls weicher Flecken, Rauch (steigt lift px,
  // wächst grow), Wippen (±amp px); Zeiten in Sekunden
  twinkle: { period: 2.2, alpha: [0.15, 1], size: [0.4, 1.15], r: 6, waist: 1.3 },
  pulse: { period: 2.6, alpha: [0.45, 1], r: 14 },
  smoke: { period: 3.6, lift: 60, grow: [0.6, 1.6], r: 10, fade: 0.15 },
  bob: { period: 3.2, amp: 9 },
  // B-269 Grand-Prix-Ring (Spiel-px, Sekunden): Fahne flattert (Scherung, Tuchspitze hebt sich um tip), Rotor dreht
  // (scaleX 1 -> -1 -> 1), Startampel (alle step s eine Lampe mehr, hold s alle an, dann aus; reduced: still Lampen an),
  // Rotlicht (an für den Anteil on, sonst Deckkraft off), Publikum springt (Kopf r, Schultern body, Sprung jump)
  flutter: { period: 1.6, tip: 1.2 },
  spin: { period: 0.5, blade: 34, width: [3, 1.4] },
  lamp: { period: 4.8, step: 0.6, hold: 0.6, n: 5, still: 3, r: 4.9 },
  beacon: { period: 1.2, on: 0.6, off: 0.2, r: 2.5 },
  cheer: { period: 0.9, jump: 2, r: 2.2, body: [3.2, 2.1], bodyDy: 3.5 },
  // B-280 Grand-Prix-Ring im Albtraum (Spiel-px, Sekunden). Flackermast: Helligkeit a linear zwischen Stützstellen
  // [Anteil der Periode, a]; bei jedem Einbruch (dips) sparks Funken ab Bank-Unterkante (Leben sparkLife, fallen sparkFall,
  // seitlich ±sparkDrift, r sparkR); Lampenschein r glow (α glowAlpha·a), Kegel α coneAlpha·a (screen), Lampen-Abdeckung
  // α cover·(1 - a). Rennwagen: alle period s eine Fahrt von from nach to in drive s, Spur y, Ein-/Ausblenden fade
  flicker: { period: 9, curve: [[0, 1], [0.04, 0.25], [0.05, 1], [0.08, 0.1], [0.09, 0.9], [0.10, 0.2], [0.12, 1], [1, 1]],
    dips: [0.04, 0.08], sparks: 3, sparkLife: 0.6, sparkFall: 18, sparkDrift: 8, sparkR: 1.6, glow: 42, glowAlpha: 0.8, coneAlpha: 0.58, cover: 0.85 },
  car: { period: 11, drive: 4.2, from: -180, to: 980, y: 584, fade: 0.25 },
  // B-283 Bergwerk: Hin-und-her-Fahren (Versatz range px, Periode s); Lore und Seilbahn setzen eigene Werte
  slide: { period: 7, range: [-60, 120] },
  // B-287c Bergwerk-Albtraum: Geister-Zwerge (Option ghost von bob/slide): Deckkraft alpha (Lore mit Schieber cartAlpha),
  // Hof hinter jedem Zwerg: Ellipse [x, y, rx, ry] im Figur-Maßstab in nm-mine-ghost-halo, Deckkraft haloAlpha
  ghost: { alpha: 0.54, cartAlpha: 0.5, halo: [0, -14, 13, 18], haloColor: '#cfefff', haloAlpha: 0.5 },
  // B-287b/c Außenrand (Rahmen-px): ein Zusatz erscheint nur ganz im sichtbaren Rand (Seitenzone >= a + fit) und nicht
  // im Eckbereich corner px um die Bildecken (nur Terrassen-Zusätze)
  rim: { fit: 24, corner: 120 },
  sprite: 32,
  maxDesktop: 60,
  maxCompact: 28,
};
// B-261: Strömung im Normal-Look (Art glint, mehrere parallele Linien): Wasser zügig, Lava träge.
// speed px/s, dash [Strich, Lücke] px, width px, alpha; shift = Versatz je Linie (Anteil eines Strich-Takts)
export const NM_FLOW = {
  water: { speed: 46, dash: [12, 30], width: 1.8, alpha: 0.75 },
  lava: { speed: 12, dash: [16, 38], width: 2.4, alpha: 0.8 },
  shift: [0, 0.41, 0.73],
};
// B-194: warme Lichtinsel unter jedem Turm im Albtraum (nm-warm-light #ffe2a0, radial α 0,42 -> 0), Halbachsen in Kacheln
export const NM_WARM_LIGHT = { color: 'rgba(255,226,160,0.42)', rx: 0.9, ry: 0.6, dy: 0.2 };
// Zusätze: Randlicht-Verlauf [Anteil, Deckkraft], Fußaura-Deckkraft, Dornen (bone), Elite-Innenring (Abstand
// nach innen zum Goldring und Breite in Entwurfs-px), Umfärbung (Entsättigung, Anteil Schattenfarbe)
export const NM_ENEMY_FX = {
  rimStops: [[0, 0.5], [0.6, 0.16], [1, 0]], auraAlpha: 0.5, bone: '#e8dcc0',
  eliteInset: 4, eliteWidth: 2, desat: 0.28, shadeMix: 0.36, wispMix: 0.45,
};

// B-184: Albtraum-Abzeichen (Medaille mit Oger-Kopf), Bauvorlage Albtraum-Abzeichen. Nur Aussehen.
export const BADGE_STYLE = {
  ink: '#2b1a10', ribbon: '#c4452f', cream: '#fff3d2', eye: '#ffc22a', eyeGlow: '#ff7a1f', muted: '#e8d3a8', // ink, flag-red, cream, ogre-eye, lava, muted
  // Verlauf je Stufe (Index = Stufe - 1): badge-bronze-a/-b, badge-silver-a/-b, gold-light/gold-btn-b
  tiers: [['#f0b47a', '#8a4f24'], ['#ffffff', '#8f9aa6'], ['#ffe27a', '#e08a1c']],
  small: 44,     // bis zu dieser Größe: dicke Linien, ohne Augenschein, Nase, Mund, Hauer
  openFace: 56,  // offen: ab dieser Größe gestrichelter Kopf
  big: 100,      // ab dieser Größe: Rand 4 px, Band-Rand 3
  // B-193: Funkeln (bolt) bei Gold ab sparkFrom; Schloss bei „gesperrt“ (gold, lock-shackle)
  spark: '#fff6a8', sparkFrom: 120, lock: '#f2c14e', shackle: '#d9dde2',
};

// B-185: goldene Türme (nur Aussehen, Bauvorlage docs/design/elemente/Kosmetik-Aussehen.md).
// Farbtausch in den Turm-SVGs: Verläufe (Stein, Holz) und flache Farben; Silhouette und Stufenmarke bleiben.
export const GOLD_TOWER_STYLE = {
  // Gold-Verläufe (werden in svg-figure.js GRADIENTS eingetragen): Stein gold-light -> gold -> gold-dark,
  // Holz gold-btn-a -> gold-btn-b (etwas kräftiger, damit Holz und Stein unterscheidbar bleiben)
  gradients: {
    's1-stone-gold': { type: 'linear', x1: 0, y1: 0, x2: 1, y2: 0, stops: [[0, '#ffe27a'], [0.5, '#f2c14e'], [1, '#b9851d']] },
    's1-wood-gold': { type: 'linear', x1: 0, y1: 0, x2: 1, y2: 0, stops: [[0, '#ffd45a'], [1, '#e08a1c']] },
  },
  // Stein -> s1-stone-gold, Holz/Kupfer -> s1-wood-gold; Eis, Lava, Kugel und Leuchten bleiben (Turmtyp erkennbar)
  grads: {
    's1-stone': 's1-stone-gold', 's3-marble': 's1-stone-gold', 's3-brick': 's1-stone-gold', 's3-basalt': 's1-stone-gold',
    's1-wood': 's1-wood-gold', 's3-darkwood': 's1-wood-gold', 's3-copper': 's1-wood-gold',
  },
  colors: {
    '#a9703d': '#e08a1c', // wood-fig-c -> gold-btn-b (Zinnen, Dach)
    '#6b5a48': '#b9851d', // stone-line -> gold-dark (Steinfugen)
    '#8a7560': '#b9851d', // Stein dunkel (Kanone Stufe 3) -> gold-dark
    '#c88a4c': '#ffd45a', // Holz hell -> gold-btn-a
    '#8a5326': '#b9851d', // Holz dunkel -> gold-dark
    '#c9794a': '#f2c14e', // Kupfer (Blitzturm) -> gold
    '#7a3f1e': '#b9851d', // Kupfer dunkel -> gold-dark
    '#f3b78a': '#ffe27a', // Kupfer Licht -> gold-light
    '#e8a070': '#ffe27a', // copper-a -> gold-light
  },
  // Glanzkante oben auf Holzteilen (rect): gold-light 5, rund, α 0,9; inset = Abstand zur Oberkante in Entwurfs-px
  gloss: { color: '#ffe27a', width: 5, alpha: 0.9, inset: 4 },
  // Funkel (14er Box, Mitte 7/7) in bolt mit ink-Rand; size in Kacheln; spots relativ zur Figur-Box (x, y 0..1)
  sparkle: {
    path: 'M7 0 L8.5 5.5 L14 7 L8.5 8.5 L7 14 L5.5 8.5 L0 7 L5.5 5.5 Z',
    color: '#fff6a8', ink: '#2b1a10', line: 1.2, size: 0.4,
    spots: [[0.22, 0.35], [0.8, 0.7]],
    period: 1.4, offset: 0.6, alpha: [0.55, 1], scale: [0.7, 1.15], reducedAlpha: 0.9,
  },
};

// Geheimer Code: schaltet alle Karten frei, auch den Albtraum (Abzeichen und Belohnungen bleiben verdient).
// Eingabe auf dem Startbildschirm: Wort tippen oder mehrmals schnell auf den Titel tippen (Handy).
// Dieselbe Eingabe noch einmal macht es rückgängig.
export const SECRET = {
  storageKey: 'td-secret-v1',
  keys: ['m', 'a', 'k', 'e', 'i', 't', 's', 'o'], // „makeitso“ tippen (Groß-/Kleinschreibung egal)
  titleTaps: 5,
  tapGapMs: 700, // größter Abstand zwischen zwei Tipps
};

// B-300: Anker je Gegnertyp für Skin-Aufsätze (Koordinaten der Figur in figures.js, Fußpunkt unten mittig).
// head = Scheitel (Mütze, Geweih), neck = Hals (Schal), back = Rücken (Rucksack), hand = Hand (Stab, Geschenk).
// Abweichende Zusatzbilder: Eintrag '<typ>@<variante>' (z. B. 'beetle@0'), sonst gilt der Typ-Eintrag.
// Fehlt ein Anker, wird der Aufsatz übersprungen. gruntIced = eingefrorener Goblin (Entwurf 54 x 56).
// Neuer Skin-Satz: Datei src/skins/<id>.js nach Muster von test.js anlegen und in src/skins/index.js eintragen.
// Aufsatz-SVG liegt um den Anker (0,0); Platzierung = Anker + dx/dy, skaliert mit scale. Nur Optik, nie Spielwerte.
const GOBLIN_ANCHORS = { head: [24, 5], neck: [24, 29], back: [24, 32], hand: [42, 17] };
export const ENEMY_ANCHORS = {
  grunt: GOBLIN_ANCHORS,
  healer: GOBLIN_ANCHORS,
  shielded: { ...GOBLIN_ANCHORS, head: [24, 2] }, // Helm
  mage: { ...GOBLIN_ANCHORS, head: [24, -5] }, // Kapuze
  skeleton: GOBLIN_ANCHORS,
  gruntIced: { head: [27, 9], neck: [27, 35], back: [27, 36] },
  runner: { head: [38, 4], neck: [34, 20], back: [24, 18], hand: [50, 18] },
  tank: { head: [48, 10], neck: [48, 42], back: [48, 40], hand: [84, 56] },
  boss: { head: [48, -6], neck: [48, 42], back: [48, 40], hand: [84, 56] }, // Krone
  necro: { head: [38, 6], neck: [38, 38], back: [38, 44], hand: [62, 52] },
  ember: { head: [21, 3], back: [21, 30] },
  wisp: { head: [20, 8], neck: [20, 30] },
  bat: { head: [26, 4], neck: [26, 28], back: [26, 24] },
  wail: { head: [22, 4], neck: [22, 26] },
  beetle: { head: [28, 8], back: [28, 20] }, // Kopf sitzt unter der Schale: Aufsatz auf der Schale (Stufen 5, 3, 1)
  'beetle@0': { head: [28, 18], back: [28, 26] }, // ohne Schale: weicher Rücken, sichtbare Oberkante um y 19
  digger: { head: [26, 1], neck: [26, 28], back: [26, 36], hand: [45, 30] },
};

// B-301: Skin-Schalter. Zeitfenster je Skin-Satz (Monat-Tag, 'MM-TT'); liegt das Fenster über den Jahreswechsel, gilt von >= bis.
// null = nie nach Datum, nur über den geheimen Code (Testsatz). Sätze ohne Datei in src/skins/ werden ignoriert.
// Außerhalb des Fensters ist der Schalter im Menü verborgen; der Code öffnet alle Sätze unabhängig vom Datum.
export const SKIN_WINDOWS = {
  test: null,
  weihnacht: { from: '12-01', to: '01-06' },
};
// B-305: Freischalten eines Satzes: Sieg auf der Karte `map`, nur im Zeitfenster aus SKIN_WINDOWS (Event); danach für immer verfügbar.
// Neuer Satz mit Belohnung: hier eintragen (und in src/skins/index.js). Sätze ohne Eintrag gibt es nur über den Geheimcode.
export const SKIN_UNLOCKS = {
  weihnacht: { map: 'xmas' },
};
// Karten mit festem Skin: dort gilt der Satz immer (ohne Freischaltung und Menüwahl), auf allen anderen Karten die Menüwahl.
export const MAP_SKINS = {
  xmas: 'weihnacht',
};
export const SKIN_SWITCH = {
  prefKey: 'td-skin-v1', // gewählter Satz ('' oder fehlt = aus)
};

// B-306: Weihnachts-Start-Promo (Variante A, Bauvorlagen Start-Weihnachts-Regal und -Kartenhinweis). Nur Optik und Texte, keine Spielwerte.
// Sichtbar nur im Modus Normal und im Zeitfenster SKIN_WINDOWS[skin]; „freigeschaltet“ = Satz in progress.skins.unlocked.
// Maße je Regalstufe D/Q/K (CSS-px): s = Skala des Teils, cap = Haube (trim = Buchbreite minus, depth = Tiefe, dx = Einrückung), lamp = Lichterkette
// (Abstand der Birnen, Skala, Durchhang), hat = Mützchen (Mitte relativ zur Fenstermitte), gift = Geschenkstapel (nur D).
export const XMAS_PROMO = {
  skin: 'weihnacht', map: 'xmas', book: 'ev',
  size: {
    D: { cap: { trim: 28, depth: 13, dx: 14 }, candle: 1, globe: 1, hat: { s: 0.9, rot: -14, dx: -188, y: 36 }, gift: { s: 1, right: 18, foot: 6 }, lamp: { step: 37, s: 1, sag: 7, wire: 3, span: 320 }, medal: 34, sealDx: 0 },
    Q: { cap: { trim: 24, depth: 9, dx: 14 }, candle: 0.6, globe: 0.56, hat: { s: 0.62, rot: -14, dx: -102, y: 18 }, gift: null, lamp: { step: 26, s: 0.75, sag: 4, wire: 2, span: 320 }, medal: 19, sealDx: 155 }, // Siegel: Mitte rechts der Plakette (Vorlage 167, dort ohne Sternezähler)
    K: { cap: { trim: 24, depth: 9, dx: 14 }, candle: 0.6, globe: 0.56, hat: { s: 0.62, rot: -14, dx: -102, y: 18 }, gift: null, lamp: { step: 26, s: 0.75, sag: 4, wire: 2, span: 320 }, medal: 19, sealDx: 128 },
  },
  bulbColors: ['#e0483a', '#ffd45a', '#5dbb63', '#8fd8f2'], // xmas-bulb-1..4
  months: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'],
  text: {
    sign: 'Weihnachtsdorf', signBefore: 'Gewinne die Karte, hol den Skin!', signAfter: 'Weihnachts-Skin freigeschaltet',
    goBefore: 'Ansehen', goAfter: 'Spielen', until: (d) => `bis ${d}`,
    sealBefore: 'Event', sealAfter: 'Frei',
    sealLabel: 'Weihnachtsdorf, Event: Karte gewinnen und Weihnachts-Skin freischalten',
    sealLabelAfter: 'Weihnachtsdorf, Weihnachts-Skin freigeschaltet: Karte spielen',
    signLabel: 'Weihnachtsdorf ansehen', signLabelAfter: 'Weihnachtsdorf spielen',
    pillBefore: 'Event', pillAfter: 'Skin frei', pillShortAfter: 'Frei',
    bandBefore: 'Sieg schaltet den Weihnachts-Skin frei', bandBeforeShort: 'Sieg = Weihnachts-Skin',
    bandAfter: 'Weihnachts-Skin freigeschaltet', bandAfterShort: 'Weihnachts-Skin frei',
  },
};

// B-326: Farben des Albtraums auf Manta Bay (Tokens manta-night-*, gezeichnet in src/painted-manta-nacht.js)
export const MANTA_NIGHT = {
  ground: '#0f2140', water: '#0b2a4a', asphalt: '#2f3557', gold: '#ffbd36', teal: '#4de6cb', pink: '#ff4fa3',
  light: '#fff8dc', ink: '#0a1226', shade: '#02040f', flood: '#fff1c4', wash: '#fff3d2', surf: '#8ff7ea',
};

// Manta Bay: Fahrbahn wie der Grand-Prix-Ring, eigene Lage von Startaufstellung und Schrift; kleinerer Eckenradius,
// weil die Schikanen nur eine Kachel versetzen. Das Kiesbett malt painted-manta.js aus MAPS.manta.gravel.
export const MANTA_TRACK = {
  ...RACE_TRACK,
  radius: 28,
  grid: { ...RACE_TRACK.grid, slots: [[67, 464], [25, 479], [-17, 464]] },
  startLine: [108, 463.5, 120, 505.5], finishLine: [976.5, 36, 1018.5, 48],
  labels: [['START', 185, 493, 0], ['ZIEL', 1007, 140, -90]],
  curveLabels: [], // keine Schrift auf der Strecke außer Start und Ziel (Mensch, 13.12.)
  runoff: { ...RACE_TRACK.runoff, corners: [] },
};
MAPS.manta.theme = {
  painted: {
    ...MAPS.race.theme.painted,
    builder: 'manta', // eigenes Bild (painted-manta.js) statt der gebauten Szene
    loading: '#2a9fae', // Buchtwasser, solange das Bild lädt (statt grauem Ersatzweg)
    flagSide: 'below',
    obstacleShapes: {},
  },
};

// B-336: Raster und Zeichenfläche nach der Bauvorlage fürs Gegnerbuch.
export const ENEMY_BOOK = { columns: 3, rows: 3, portraitSize: 300, portraitFill: 5 / 6 };

// ---------- B-363/B-364: Tagesbelohnung und Tagesquests (nur Anerkennung, kein Spielvorteil) ----------
// Meilenstein-Abzeichen der Tagesserie (Tage in Folge)
export const MILESTONES = [3, 7, 14, 30];
// B-366b: Aussehen der Serien-Abzeichen (Laterne mit wachsendem Licht) und des Tagessiegels, nur Optik.
// Namen je Stufe (Index = Stufe - 1, passend zu MILESTONES); Farben = Tokens badge-*, seal-*, siehe Bauvorlage Tageskarte-Abzeichen
// Tageskarte: Größen (px) der Abzeichen und Siegel in Karte und Chip, Dauer der Kurzmeldung "Tag gezählt"
export const DAILY_CARD = { hero: 40, pill: 28, seal: 30, chipBadge: 24, chipSeal: 22, toastMs: 2500 };
// B-366b Teil 2: Kosmetik-Belohnungen der Tagesserie (nur Aussehen, kein Spielvorteil). at = Serienstufe (MILESTONES),
// frei, sobald progress.daily.badges sie enthält. Wimpelfarbe: Rot = flag-red, Blau/Gold = pennant-*, Grün = message-info.
export const DAILY_REWARDS = [
  { at: MILESTONES[0], key: 'alva', name: 'Alvas Tageszeile', sub: 'Alva begrüßt dich einmal am Tag' },
  { at: MILESTONES[1], key: 'fireflies', name: 'Glühwürmchen', sub: 'Leises Leuchten um Türme und Weltkarte' },
  { at: MILESTONES[2], key: 'pennant', name: 'Zierwimpel', sub: 'Ein Wimpel an jedem Turm, Farbe wählbar' },
  { at: MILESTONES[3], key: 'moonlight', name: 'Mondlicht', sub: 'Laternen leuchten auf der Weltkarte' },
];
export const PENNANT_COLORS = { rot: { name: 'Rot', color: '#c4452f' }, blau: { name: 'Blau', color: '#3f7fbf' }, gruen: { name: 'Grün', color: '#4f8a34' }, gold: { name: 'Gold', color: '#e0a31c' } };
export const PENNANT_DEFAULT = 'rot';
// Alvas Tageszeilen (Auswahl nach Datum)
export const DAILY_ALVA_LINES = [
  'Guten Morgen, Wächter. Das Lindenreich hat Euch vermisst.',
  'Die Laternen brennen heller, seit Ihr da seid.',
  'Heute spüre ich Meteore in der Luft.',
];
// Bewegung und Maße der Belohnungen (Werte aus tageskarte-abzeichen-motion.json, Maße in Spiel- bzw. Karten-px). Zeiten in s.
export const DAILY_FX = {
  fireflies: { towers: 10, world: 8, compactFactor: 0.5, radius: [2, 3.5], core: '#fff6a8', glow: '255,212,90', glowAlpha: 0.55, glowScale: 5,
    float: [10, 24], period: [5, 9], blink: [1.6, 3.2], alphaMax: 0.9, still: 0.7, orbit: [18, 46], lift: 22 },
  pennant: { pole: 24, flagW: 22, flagH: 16, poleWidth: 3, flagWidth: 2.4, sway: 2.4, deg: 5, ink: '#2b1a10' },
  moon: { tint: '207,230,255', tintAlpha: 0.12, lamp: '255,246,168', lampAlpha: 0.85, lampR: 22, lampDy: -26, pulse: 3.0, pulseDepth: 0.15 },
};
export const DAILY_BADGE_NAMES = ['Funke', 'Flamme', 'Leuchtfeuer', 'Mondlicht'];
export const DAILY_BADGE_STYLE = {
  ink: '#2b1a10', ribbon: '#c4452f', cream: '#fff3d2', muted: '#e8d3a8', // ink, flag-red, cream, muted
  rim: [['#f0b47a', '#8a4f24'], ['#ffffff', '#8f9aa6'], ['#ffe27a', '#e08a1c'], ['#f4f8ff', '#7f93b8']], // badge-bronze, badge-silver, gold-light->gold-btn-b, badge-moon
  night: [['#4a2e1c', '#2b1a10'], ['#4a2e1c', '#2b1a10'], ['#523117', '#2b1a10'], ['#2f3d63', '#141c33']], // badge-night-a, Stufe 4 badge-moon-night
  flame: ['#ffb347', '#ff9a2a', '#ffd45a', '#cfe6ff'], core: ['#fff3c0', '#ffe27a', '#fff6a8', '#ffffff'], // badge-flame-1..4, badge-flame-core-1..4
  nextRing: '#ffd45a', lockedMetal: '#6f6050', // gold-btn-a, badge-locked-metal
  nextDisc: '#6e5a45', nextMetal: '#9a8a76', nextGlass: '#1d120a', // Zustand "nächstes": Scheibe, Metall, Glas
  moon: '#f4f8ff', star: '#fff6a8', // Mondsichel/Glimmen, Stern (bolt)
  waxA: '#e8644a', waxB: '#8a2a1a', waxShine: '#ff9a82', sealFlame: '#ffe27a', sealEmpty: '#8a6a4a', // seal-wax-a/-b, Siegel
};
// Tageszahlen werden in Blöcken dieser Länge gezählt; je Block wird ein verpasster Tag verziehen
export const DAILY_GRACE_BLOCK_DAYS = 7;
// Liegt der letzte Abholtag mehr Tage in der Zukunft, gilt er als Uhr-Fehler: Abholen geht wieder, die Serie startet bei 1
export const DAILY_FUTURE_LAST_DAYS = 7;
// Je Tag so viele Ziele aus DAILY_QUESTS (Auswahl deterministisch aus dem Datum)
export const DAILY_QUEST_COUNT = 3;
// kind: win = Karte gewinnen, meteor = Meteor werfen, wave = Welle erreichen
export const DAILY_QUESTS = [
  { id: 'win', kind: 'win', goal: 1, text: 'Gewinne eine Karte' },
  { id: 'meteor5', kind: 'meteor', goal: 5, text: 'Wirf 5-mal den Meteor' },
  { id: 'wave5', kind: 'wave', goal: 5, text: 'Erreiche Welle 5' },
  { id: 'wave10', kind: 'wave', goal: 10, text: 'Erreiche Welle 10' },
  { id: 'wave15', kind: 'wave', goal: 15, text: 'Erreiche Welle 15' },
];
