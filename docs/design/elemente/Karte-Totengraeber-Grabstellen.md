# Karte-Totengraeber-Grabstellen (B-367): gemalte Grabstelle je Karte für den Totengräber auf mine, ice, volcano, pirates, fork
Fläche: https://claude.ai/artifact/YWmBg61RYxWQYMTVTqTKAk (Karten mit Hügeln, Schalter Karte / Normal-Albtraum / zu-gräbt-offen). Backlog: B-367. Brief: `docs/design/briefs/totengraeber-karten.md`. Stand: agent/brief-totengraeber-karten, Runde 1.

## Maße
- Alle Stellen haben die Box des Friedhof-Hügels: 40 x 22 Entwurfs-px (mal TILE/57 = 28 x 15 px bei Kachel 40), Fuß (20, 22), `moundOut` 0,32 Kachel quer zum Weg nach außen (ENEMY_STYLE.digger), Drehung wie `SIDE_ROT`. Hinweisteile (Spitzhacke, Eisaxt, Pfahl, X, Vogelscheuche) ragen bis y = -13 und x = -2..44 über die Box; SVG-viewBox `-6 -22 52 46`, Fuß (20, 22) darin bei (26, 44) vom Bildrand.
- Ein Hügel belegt keinen Bauplatz: er liegt zu 0,09 Kachel auf dem Weg und zu 0,3 Kachel auf der Nachbarkachel. Alle Nachbarkacheln sind freie Bauplätze und bleiben es (Bauplätze je Karte unverändert; laut Index ice 197 und volcano 160, die übrigen Zahlen ungemessen, der Einbau-Test zählt sie vorher und nachher). Steht ein Turm auf der Nachbarkachel, verdeckt er die obere Hälfte des Hügels; der untere Körper bleibt sichtbar (Probe mit echten Türmen, Bild im Scratchpad `probe/`). Kein Hügel verschwindet ganz.
- Plätze `graveMounds` (`[Spalte, Zeile, Seite]`, Hauptweg, Nachbarkachel frei, nicht neben Lavapool/Hindernis):
  - `mine`: `[[7,3,'up'],[4,5,'left'],[16,9,'right']]`: oberer Gang (Nachbar 7,2), linke Senkrechte (3,5), rechte Senkrechte unter dem Tunnelausgang (17,9). Alle auf sichtbarer Schiene, nicht im Tunnel (Zeile 7, Spalten 10 bis 15).
  - `ice`: `[[4,9,'left'],[9,4,'right'],[14,6,'left']]`: Nachbarn (3,9), (10,4), (13,6), je ein Segment der Eisstraße, nicht an Seehund-Felsen (15 bis 16, 5).
  - `volcano`: `[[7,2,'down'],[10,5,'left'],[16,9,'right']]`: Nachbarn (7,3), (9,5), (17,9); Abstand zu Lavapools (4,7), (9,8), (17,7) mindestens 1,5 Kacheln, nicht auf der Brücke (13,11).
  - `pirates`: `[[2,7,'left'],[10,9,'left'],[18,6,'left']]`: Nachbarn (1,7), (9,9), (17,6) liegen auf Insel-Land (Sandstreifen und Wiese), nie im Wasser, nicht auf Brücken (7 bis 8,10) und (13,7).
  - `fork`: `[[13,7,'down'],[15,4,'right'],[18,9,'left']]`: alle auf dem gemeinsamen Weg beider Wege (Wegstück ab (10,7)), damit Totengräber auf Lane 0 und Lane 1 anhalten; Nachbarn (13,8), (16,4), (17,9).
- Handy 844x390 (Kachel ca. 19 px): Hügel ca. 13 x 7 px, lesbar als Haufen mit Kontur; Hinweisteile verschmelzen zu einem Fleck, der Haufen bleibt erkennbar (geprüft Mine und Vulkan, Normal und Albtraum).

## Tokens
Konturen immer `ink` (#2b1a10), 2,5 px Körper, 2 px Gruben/Einzelteile, `stroke-linejoin="round"`. Farben je Karte (Normal | Albtraum):
| Karte | Teil | Normal | Albtraum |
|---|---|---|---|
| mine | Erde / Kamm | #7a3a26 / #a8583c (`map-mine-path-edge`-Nähe) | #3a2e4a / #5a4a6e |
| mine | Fels / Licht | #c08060 / #e0b08a (painted.stone) | #6a5a7e / #9a8ab8 |
| mine | Holz, Messing, Lampe, Eisen | `wood-fig-b` #8a5326, #d79a2b, `gold-light` #ffe27a, #9a9a90 (`enemy-digger-blade`) | #5a4030, #8a8a70, #d8ff5a, #7a7a8a |
| ice | Schnee / Schatten | `snow` #ffffff / #cfe1ee (`map-ice-2`) | #c8d0ee / #8a94c4 |
| ice | Eis hell / Eis | `ice-a` #e8fbff / `ice-b` #8fd8f2 | #cdd8ff / #6a7ed0 |
| ice | Grube, Glitzer, unter dem Eis | #10243c, #bff0ff, rgba(47,69,96,0.6) | #0a0c24, #e6b8ff, rgba(20,24,60,0.7) |
| volcano | Asche / Kamm / Fels | #3a2d2a / #5a4a48 / #4f3f3c (`map-volcano-2`, painted.cliff) | #33282a / #5e4644 / #3d2e30 |
| volcano | Glut außen, mittel, innen | #ff7a1f, #ffb04a, #ffe58a (`s3-lava`) | #ff4a1f, #ff8a2a, #ffd070 |
| pirates | Sand / hell / dunkel | #e9cf8e / #f6e3a8 / #c9a45e | #aeb8c4 / #e4ecf4 / #7a8898 |
| pirates | Gold, Truhe, Seestern, Holz | #f2c14e (`gold`), #8a5326 / #a86a30, #ee8a4a, `wood-fig-b` | #d8ff5a, #4a4a5a / #626278, #9ab0c8, #4a4a52 |
| fork | Erde / Kamm | #6a4426 / #8a5a2b (`map-fork-3`) | #3a2a30 / #5a4048 |
| fork | Stroh, Stoff, Maulwurfsnase, Gras | #e8c88e (`map-fork-path-mid`), #e0803a, #e9a0a0, #71904a | #9a8a6a, #c9562f, #c08088, #4a5a3a |
- Grubenschein im Albtraum (Gruppe `open`): Pfad der Grube mit `NM_ENEMY_STYLE[stil].eye` bei Alpha 0,35 (= `pitGlowAlpha`), schon in die Albtraum-SVG eingebaut. Stil: mine A #d8ff5a, ice C #e6b8ff, volcano B #ffb02a, pirates A #d8ff5a, fork B #ffb02a (`NM_STYLE_OF_MAP`: mine und pirates fehlen dort, Rückfall A; ice, fork, volcano wie eingetragen).
- Erdklumpen beim Aufsteigen (`drawRiseClods`): neu `ENEMY_STYLE.digger.mounds.<karte>.clod = [hell, dunkel]`: mine #a8583c/#7a3a26, ice #ffffff/#cfe1ee, volcano #5a4a48/#ffb04a, pirates #f6e3a8/#c9a45e, fork #8a5a2b/#6a4426; Albtraum: Albtraum-Paletten oben.
- neu: keine Tokens im Design-System nötig; die Farben stehen als Karten-Palette im Generator `docs/design/export/totengraeber/quelle/gen.mjs` (Tabelle `PAL`) und sind aus `THEME.maps.<id>` abgeleitet.

## Formen/SVG
Eine Quelle: `docs/design/export/totengraeber/quelle/gen.mjs` (`node gen.mjs <ordner>`). Je Karte und Look eine SVG, die `src/svg-figure.js` (`parseFigure`) liest (geprüft: alle zehn Dateien parsen, keine NaN/undefined; nur path, circle, ellipse, polygon-frei):
- Normal: `docs/design/export/totengraeber/<karte>-grabstelle.svg`; Albtraum: `<karte>-grabstelle-albtraum.svg` (`mine`, `ice`, `volcano`, `pirates`, `fork`).
- Gruppen `<g data-part="closed|digging|open">`, alle im Koordinatensystem der Box (0,0 bis 40,22, Fuß (20,22)), ohne transform; die Gruppen `digging` und `open` tragen `display="none"`, das `parseFigure` ignoriert: der developer wählt die Gruppe per `groups.find(g => g.name === zustand)` und zeichnet nur diese.
- Einbindung: `drawGraveMound(ctx, m, nm)` zeichnet statt der Friedhof-Pfade (`moundShape`, `pitShape`, `heapShape`, Kreuz) die Figur der Karte: gleiche Transformation (`translate(x,y) rotate(rot) scale(U) translate(-20,-22)`), Zustand `closed` und `digging` -> Gruppe `closed` bzw. `digging`, `open` -> `open`, `stuck` -> `closed` plus Schaufel wie bisher. Friedhof (`graveyard`) bleibt unverändert (Code-Pfade bleiben für diese Karte).
- Digging-Gruppe: wie `closed` plus 3 bis 5 Erdbrösel und Staubbögen (kein Ersatz der Grab-Uhr und der Schaufel des Totengräbers).
- Teile (alle neu, Namen für den Index): `grabstelle-mine` (Schutthaufen mit Stützbalken, Zwergenhelm, Spitzhacke), `grabstelle-eis` (Schneewehe, Eisscholle mit Eingefrorenem, Eisaxt), `grabstelle-vulkan` (Aschehaufen, Glutriss, verkohlter Pfahl), `grabstelle-piraten` (Sandhügel, Treibholz-X, Truhe), `grabstelle-erntefest` (Maulwurfshügel, Vogelscheuchen-Pfahl). Keine Props aus `props.js` verwendet (Hügel sind eigene Formen); Vorlage: Friedhofs-Hügel `Gegner-Totengraeber`.
- Theme je Stelle: mine Zwerge verschüttet; ice jemand im Eis eingefroren (Helm unter der Scholle); volcano etwas Altes unter Asche und Glut; pirates Schatz im Sand (X, Münze, Truhe); fork Maulwurf hat Uraltes freigelegt (Vogelscheuche als Grabzeichen).

## Zustände
- zu (`closed`): Hügel mit Hinweisteil, Skelette noch drin.
- gräbt (`digging`): wie zu plus Brösel; der Totengräber steht davor, Grab-Uhr und Schaufel wie bisher.
- offen (`open`): Grube (Albtraum mit Schein), Aushub rechts, Hinweisteil schief oder umgefallen; Skelette steigen über `riseProgress` auf.
- Schaufel steckt (`stuck`, Gräber erwischt): Gruppe `closed` plus Schaufel wie Friedhof.
- Handy: gleiche Figur, nicht verkleinert; reduced motion: keine Änderung (Hügel statisch, nur Klumpen entfallen).
- Albtraum-Delta je Stelle: nur Palette (Tabelle oben), keine neue Form; Schein nur klein in der offenen Grube (kein Flächenlicht, keine Vignette).
- Barrierefreiheit: Zustand nie nur über Farbe (zu/offen unterscheidet die Form: Grube, Aushub, Hinweisteil kippt).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | `graveMounds` der fünf Karten (Tripel oben), `NEW_ENEMY_WAVES.digger.maps` um die fünf Karten, optional `ENEMY_STYLE.digger.mounds` (Klumpenfarben) |
| `src/render-digger.js` | Hügel je Karte aus SVG-Gruppen (`parseFigure` einmal beim Laden) statt Friedhof-Pfade; Rückfall für unbekannte Karte: Friedhofsform |
| `src/skins/` oder `src/figures.js` | SVG-Texte der zehn Dateien als Zeichenketten (kein Fetch zur Laufzeit) |
| `tests/render.test.js` | Zähltests der Hügel-Zeichenaufrufe je Karte (Optik-Zähltest, Regel 2) |
IDs und Klassen: keine.

## Tests
- Bestehende Tests zu `graveMounds`/Totengräber (`tests/game.test.js`, `tests/render.test.js`) bleiben unverändert grün; Friedhof unverändert.
- Neu `tests/game.test.js`: je Karte hat `MAPS[id].graveMounds` 3 Einträge, jede Kachel liegt auf dem Hauptweg (Weg-Kachel), die Nachbarkachel in Seitenrichtung ist weder Hindernis noch Wasser (Pirateninseln: Insel-Land) und kein Tunnel/Brücken-Stück; ein Totengräber der Lane 0 und der Lane 1 (fork) hält an jedem Hügel an und gräbt 3 Skelette aus.
- Neu `tests/render.test.js`: `parseFigure` liest alle zehn SVGs mit den Gruppen `closed`, `digging`, `open` und ohne NaN; `drawGraveMound` zeichnet je Karte und Zustand nur die gewählte Gruppe.

## Messbare Abnahme
- Anzahl Bauplätze je Karte vor und nach dem Einbau gleich (Test über `buildable`-Kacheln).
- 1280x800: jeder Hügel misst ca. 28 x 15 px (ohne Hinweisteil), Fuß 0,32 Kachel von der Wegmitte; Screenshot je Karte zeigt drei Hügel am Weg, Türme, Gegner und Balken daneben lesbar.
- 844x390: Hügel als Haufen erkennbar (Kontur sichtbar), Albtraum Vulkan: Glutriss sichtbar.
- Nur Normal und Albtraum der fünf Karten; Friedhof pixelgleich zu vorher.
- `npm test` grün, `npm run test:e2e` grün, Konsole ohne Fehler.
