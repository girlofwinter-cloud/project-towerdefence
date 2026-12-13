// B-194: Albtraum-Look je Karte (Palette, Rand-Deko, Bewegung), eine Datei je Karte. Nur Optik, keine Spielwerte.
// Schnittstelle einer Kartendatei (export default, alle Teile optional):
//   painted:  flache Überschreibung der Kartenpalette (gleiche Schlüssel wie PAINTED_PALETTE in config.js)
//   shapes:   eigene Formen { name: { w, h, svg: (c) => '…', eyes?: [[x, y], …] } } in Entwurfs-px, Fuß unten Mitte;
//             eyes = Augenpaare (Mitte) in Form-Koordinaten, die Bewegungsschicht lässt sie blinzeln
//   frame:    Rand-Deko { big: [...], mid: [...], small: [...], edge: [...] } (Formnamen aus shapes oder pine/round/bare);
//             big: Rahmenwald und Seitenzonen, mid: Seitenzonen (zweite Reihe), small: Reihe 1 (innen, niedrig).
//             Leere Listen = Bäume der normalen Karte in Albtraum-Palette.
//   noCliffs: true = keine Klippen-Plateaus im Rand
//   mow:      true = Mähmuster der Karte (Palette mow) auch im Albtraum (B-278)
//   obstacle: { rock: name, tree: name } Form der Hindernisse (Fels 'rock', Baum 'tree')
//   defs:     zusätzliche <defs>-Inhalte (Verläufe mit Präfix nm-)
//   svgUnder: (scene, palette) => SVG über dem Boden, unter Fluss und Weg (Entwurfs-px, Feld ab 0,0)
//   svgDeco:  (scene, palette, shapes) => feste Deko in der Figuren-Ebene (über Licht und Korn, unter den Randbäumen);
//             shapes = Formen pine, bare, rock aus render-painted.js
//   svgOver:  (scene, palette) => SVG über Weg und Tupfen, unter Licht und Figuren
//   motion:   Bewegung, nach Wichtigkeit sortiert (Arten und Grundwerte: NM_MOTION in config.js, Zeichnen: render-nightmare.js)
//             [{ kind: 'fog'|'fall'|'rise'|'blink'|'glint'|'ripple', count: [desktop, handy], color, … }]
//   reserve:  Rechtecke [x0, y0, x1, y1] in Entwurfs-px ohne Rand-Deko (z. B. Rand-Lava)
//   embers:   true = Glut am Weg (B-184) als Teil der Bewegung (nur Albtraum)
//   B-280: motion-Arten flicker (Flackermast mit Kegel-Sprite und Funken) und car (Neon-Rennwagen, Sprite); fog mit at/rx/ry
//   gateLamps: [[x, y], …] Fuß der Grubenlaternen an den Toren (Spiel-px), Warnung am Ausgang (B-287b)
//   terraceOpts: { fit, avoid } Felsterrassen des Bergwerks im Albtraum (painted-mine.js terracesSvg)
//   svgFrame: (scene, palette, ext) => SVG in Rahmen-px über der Bergwerk-Szene (B-287b), ext = Seitenzonen in Rahmen-px
//   halo:     { color, r, blur } Randschein um Türme und Gegner im Albtraum-Look (Sprite je Schlüssel, sprites.js)
// Normal-Look (B-261/B-262), gleiche Datei, nur Optik:
//   day:         Bewegung im Normal-Look, freundlich (Arten wie motion, ohne blink und Nebel); Strömung über flow.js
//   dayMarks:    (scene) => Marken der normalen Szene für on: in day (z. B. Grabsteine)
//   daySvgUnder: (scene, palette) => SVG über dem Boden im Normal-Look (z. B. See der Eiswelt)
//   daySvgDeco:  wie svgDeco, im Normal-Look
//   dayReserve:  wie reserve, im Normal-Look
import meadow from './meadow.js';
import ice from './ice.js';
import fork from './fork.js';
import volcano from './volcano.js';
import graveyard from './graveyard.js';
import race from './race.js';
import mine from './mine.js';
import pirates from './pirates.js';
import coast from './coast.js';
import manta from './manta.js';

export const NM_MAPS = { meadow, ice, fork, volcano, graveyard, race, mine, pirates, coast, manta };
const EMPTY = {};
export const nightmareOf = (mapId) => NM_MAPS[mapId] ?? EMPTY;
