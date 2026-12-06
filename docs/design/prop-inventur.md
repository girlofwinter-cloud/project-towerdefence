# Prop-Inventur (B-294, erster Schritt)

Stand 06.12., nur Bestandsaufnahme, kein Code geändert. Quellen: `src/render-painted.js`, `src/painted-*.js`, `src/nm-maps/*.js`, `src/scenes/*`, `src/nm-wood.js`, `MAPS` in `src/config.js`.

## Wie Teile heute gelöst sind (drei Arten)
1. **Formfunktion `svg(c)` mit Palette `c`** (Normal-Look): `PINE`, `ROUND`, `BARE`, `ROCK` in `render-painted.js`, `GNARL`/`CHAPEL` in `painted-graveyard.js`, `TIRES` in `painted-race.js`. Farben kommen aus `theme.painted` je Karte (`pine[0..3]`, `round`, `trunk`, `snow`, `fruit`), `shapeOf(kind, nm)` wählt die Form. Tag/Nacht: Palette-Austausch über `paletteFor(mapId, look)`.
2. **Albtraum-Formen je Karte** in `src/nm-maps/<id>.js` (`shapes`, `RAW`, `form(w,h,svg)`), teils Kopien derselben Zeichnung mit Augen/Glut (Baum, Busch, Fels, Farn in `meadow.js` und `twin.js` fast identisch; Tanne in `ice.js`; kahler Baum in `volcano.js`).
3. **Flache Szene als Einzel-SVG** (`src/scenes/pirates-*.js`, 642 Elemente, keine `<g>`/`<symbol>`): Palmen, Felsen, Wellen, Inseln sind eingebrannt, nicht wiederverwendbar.
Dazu Streu-Tupfen (`DOTS` in `render-painted.js`: flower, crystal, tuft, leaf, ember, stone) und Boden/Wasser/Weg als Filter-/Verlaufsschichten in `buildPaintedSvg`.

## Teile nach Häufigkeit
Karten: Wiese, Eiswelt, Zangenangriff (fork), Zwei Fronten (twin), Vulkan, Pirateninseln, Nachtfriedhof, Grand-Prix-Ring, Zwergenmine. N = Normal-Look, A = Albtraum/Nacht.

| Teil | Karten | Datei(en) | N | A | Lösung |
|---|---|---|---|---|---|
| Tanne (Nadelbaum, mit Schneehaube) | Wiese, Eiswelt, fork, twin, Vulkan (pineShare), Friedhof | `render-painted.js` PINE; A: `nm-maps/ice.js` FIR | ja (Palette) | ja (ice, twin) | `svg(c)`, Schnee über `c.snow` |
| Laubbaum (rund, Früchte) | Wiese, fork, twin, Friedhof(Anteil) | `render-painted.js` ROUND | ja | nur als Verzerrung (`twistedTree`) | `svg(c)`, `c.fruit` |
| Kahler/knorriger Baum | Vulkan, Friedhof, Albtraum Wiese/Twin | BARE, `painted-graveyard.js` GNARL, `nm-maps/meadow.js`+`twin.js` twistedTree, `volcano.js` | ja | ja | `svg(c)` bzw. RAW-Form, 3 Kopien |
| Fels (Hindernis und Streu) | alle 9 | `render-painted.js` ROCK; A: `meadow.js`, `twin.js` ROCK, `ice.js` ROCK_SNOW, `volcano.js` | ja (c.rock, c.snow) | ja | `svg(c)`, ca. 4 Alt-Varianten |
| Boden-Tupfen (Blume/Kristall/Blatt/Glut/Gras/Stein) | alle 9 | `DOTS` in `render-painted.js`, `pal.dotKind` | ja | ja (Palette) | Funktionen, Palette `dots[3]` |
| Busch / Farn / Pilze | Wiese-A, twin-A, Friedhof-A | `nm-maps/meadow.js` bush, `twin.js` BUSH/FERN | nein | ja | nur Albtraum, kein Tag-Gegenstück |
| Laterne / Lampe | Friedhof, Mine, Ring (Nacht), Wiese-A | `painted-graveyard.js` lanterns, `painted-mine.js` lantern(), `painted-race.js` mastSvg, `nm-maps/*` | ja (3 verschiedene Zeichnungen) | ja (Glut/Licht) | je Karte eigene Funktion |
| Zaun | Friedhof, fork-A, twin-A | `painted-graveyard.js` fenceSvg, `nm-maps/twin.js` FENCE, `fork.js` | ja | ja | je Karte eigene Funktion |
| Brücke (Holz) | Wiese, Eiswelt, Friedhof (Moos) | `buildPaintedSvg` (`c.bridge[0..3]`, `bridgeMoss`) | ja | ja (Palette) | Inline im Builder |
| Kristall (groß) | Eiswelt (Tupfen), Mine | `painted-mine.js` crystal(), `nm-maps/ice.js` CRYSTAL | ja | ja | 2 Zeichnungen |
| Knochen, Schädel, Spinnweben | Mine-A, Eis-A, Friedhof-A | `nm-maps/mine.js` bone/skull/web, `ice.js` BONES | nein | ja | RAW je Karte, ähnlich |
| Reifenstapel, Zuschauer, Flaggen | Ring | `painted-race.js` TIRES, raceCrowd | ja | ja (Nacht) | `svg(c)` + Listen |
| Fahne, Burg, Klippen | Wiese, fast alle Karten (Rand) | `render-painted.js` FLAG, CASTLE, CLIFF_* | ja | Palette | feste SVG-Strings |
| Wellen/Kringel, Strudel, Hai, Palmen, Inseln | nur Pirateninseln | `src/scenes/pirates*.js`, `painted-pirates.js` | ja | ja (`-nm`) | eingebrannte Flach-SVG, Strudel/Kringel/Hai als Einzel-SVG + Positionsliste |
| Wasser (Fluss/See) | Wiese, Eis, Friedhof-A | `render-water.js`, `paintedWater` | ja | ja | Filter, Geometrie in config |
| Lava/Glutrisse | Vulkan, fork-A | `render-lava.js`, `nm-maps/volcano.js` CRACK | ja | ja | Geometrie + Palette |
| Nebel / Dunst, Rauch, Glut | Friedhof, Mine, Ring, twin, ice (alle A) | `nm-maps/*.js` MIST/SMOKE/HAZE, `fx-system.js` | nur A | ja | Bewegungsschicht (Canvas), keine Prop-Frage |
| Schneefall, Polarlicht | Pirateninseln-A | `painted-pirates.js` | nein | ja | Bewegungsschicht |

Nicht vorhanden (obwohl in der Aufgabenstellung genannt): Palmen als eigene Form, Wellen als wiederverwendbares Symbol, Büsche im Normal-Look, Nebel als Prop. Palmen und Wellen stecken nur eingebrannt in der Pirateninseln-Szene.

Auffälliger Doppelaufwand: Baum/Busch/Farn/Fels-Zeichnungen der Albtraum-Karten Wiese und Zwei Fronten sind fast Kopien; Laterne gibt es als 3 unterschiedliche Zeichnungen; Fels als ca. 4.

## Empfehlung: 10 Teile mit größtem Nutzen
1. `tanne` (PINE, mit/ohne Schnee)
2. `laubbaum` (ROUND)
3. `kahlbaum` (BARE/GNARL zusammengeführt, Albtraum mit Augen als Option)
4. `fels` (ein ROCK, Varianten Schnee/Glut/Moos über Palette)
5. `palme` (neu, Pirateninseln, Strand-Karten)
6. `busch` (neu für Normal, aus dem Albtraum-Busch abgeleitet) mit `farn`
7. `laterne` (eine Zeichnung, Licht an/aus für Tag/Nacht)
8. `zaun` (Segment, 1 Kachel, Holz/Eisen per Palette)
9. `kristall` (Eis/Mine, Farbe per Palette)
10. `wellenkringel` (Welle/Schaum, aus `PIRATES_CURL`) und `bruecke` (Holz-Brücke, Maß 104x80 Entwurfs-px)
(Nebel/Rauch/Glut bleiben Bewegungsschicht, kein Symbol.)

### Eis-Gruppe (Nachtrag, Wunsch des Menschen 06.12.)
Aus der Pirateninseln-Albtraum-Szene (`src/scenes/pirates-nightmare-scene.js`) für künftige Eis-Karten: `schneeinsel` (Insel mit Kiesel-Ring), `eisscholle`, `eisschiff` (festgefroren), `eisloch`, `orca`. Als Schichten statt Symbole: Polarlicht nur im Wasser, Schneefall, dunkle Reichweiten-Strichelung auf Schnee. Beim Bau von B-294 zuerst prüfen, was davon die Eiswelt schon selbst hat, und doppelte Eis-Teile (Kristall, Schneefels, Tanne mit Schnee) zusammenführen.

## Form der Bibliothek
- Ablage: `docs/design/system/props/<name>.svg` je Teil, mit `viewBox` in Entwurfs-px, Fußpunkt unten Mitte, Farben als Platzhalter `{{pal.baum.0}}`; dazu `props/README.md` mit Tabelle (Name, Maße, Fußpunkt, Paletten-Slots, Varianten).
- Benennung: `<teil>` klein, deutsch, ohne Karte (`tanne`, `fels`); Varianten `<teil>@schnee`, `@nacht`, `@augen`.
- Palette: neuer Block `prop.<teil>.<slot>` in `tokens.json` (Tag und Nacht je Satz: `prop.baum.tag`, `prop.baum.nacht`), weil `c.pine/round/trunk/snow/rock/...` heute pro Karte in `theme.painted` stehen; Karte nennt nur Satzname plus Abweichungen. Konturfarbe `#2b1a10` als Token (`kontur.prop`).
- Code-Seite: bleibt `svg(c)`-Funktionen, aber in ein Modul `src/props.js` (reine Strings, in Node testbar) gezogen; Karten und `nm-maps` importieren statt zu kopieren. Szene-SVGs für `svg-figure.js` nutzen kein `<use>`: der Export expandiert Symbole zu Elementen (Skript `scripts/`, deterministisch).
- Bauvorlagen verweisen mit Zeile "Props: tanne (@schnee) x12 an Kacheln …, palme x6" statt SVG-Pfaden zu wiederholen; neue Teile erst in die Bibliothek, dann verweisen.
- Abgleich-Regel (README ergänzen): Prop-SVG und `src/props.js` gleichzeitig ändern; Test vergleicht Farben/Maße.

## Szene für den Screenshot-Vergleich
**Wiese (Normal)**: nutzt PINE, ROUND, ROCK, Tupfen, Brücke, Fahne/Burg schon als `svg(c)`-Formen, ist deterministisch (Test `painted.test.js`), keine Sonderlogik; Umstellung ist reiner Umzug nach `props.js`, Pixelvergleich leicht. Zweite Wahl: Eiswelt (gleiche Formen mit Schneepalette, prüft `@schnee`). Nicht geeignet: Pirateninseln (eingebrannt, erst nach Palme/Welle neu zu zeichnen).
