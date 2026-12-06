# Karte-Kuestenwacht-Geisterflotte (Albtraum-Variante, freie Exploration): Mondnacht, Geisterflotte belagert die warm erleuchtete Stadt
Fläche: keine (nur Export). Backlog: Albtraum Küstenwache. Stand: agent/geschmack, Entwurf, Mensch entscheidet Variante. Delta auf `export/kuestenwacht/` (Küste, Stege, Tore, Stadt, Wege, Wasserwege unverändert).

## Maße
- Szene `viewBox="-190 -10 1280 680"` wie Normal, Rahmen-px (Feld ab 50,50, Kachel 40). Rand für 1920/2560 ist derselbe wie Normal (nur umgefärbt).
- Mond (118,36) r 27 mit Hof (Ringe r 52/60, Glühen rx 150) und Mondspur (die 26 Streifen der Sonnenspur, Deckkraft x0,7).
- Geisterfregatten: (46,190) Skala 0,9 und (-14,548) Skala 1,05 (Rumpf >= 67 px von den Bootsbahnen y 110 / y 270 / x 110; Masten enden bei y 148, also 38 px von der Bahnmitte, außerhalb des 40-px-Bandes). Geisterwracks (620,90) und (450,176) wie die Normal-Wracks, Geistersegler (200,34) und (-150,520).
- **Neue Hindernisse (nur Zeichnung, developer trägt in `MAPS.coast.obstacles` ein; Figuren-Ursprung = Kachelmitte, Fußpunkt +14 px):**
  | Kachel (Spalte,Zeile) | Figur |
  |---|---|
  | (9,5) | `hindernis-geisterwrack` |
  | (5,9) | `hindernis-grabstein` |
  | (13,10) | `hindernis-anker` |
  | (9,12) | `hindernis-irrlichtfels` |
  Keine liegt auf Weg-, Wasserweg- oder Stegkachel; der Weg bleibt rundum befahrbar. Spiel-Logik (`obstacles`) und Wirkung: Entscheidung des Menschen. Irrlicht über (9,5) und (9,12) steht in positions.json.

## Tokens
Nur Deltas (alle `neu:`), Szene ersetzt die Normal-Werte per Farbtausch:
| Token | Wert | statt (Normal) |
|---|---|---|
| `map-ghost-sea-1/2/3` (Verlauf `coast-sea-ghost`, oben->unten, Stops 0/0,55/1) | #1d5560, #12394f, #0a2142 | `map-dusk-sea-*` |
| `map-ghost-moon`, `-moon-shade` | #eafff6, #cdeee2 | `map-dusk-sun` |
| `map-ghost-glow` (Hof, Irrlicht, Geisterschein) | #9ff5d0 / #7dffc0 | – |
| `map-ghost-foam` (Schaum, Wellenringe) | #d8fff0 | `cream`/#fff0c8 |
| `map-ghost-shallow`, `-deep`, `-mark` | #2f8a86, #0a1f33, #58b4b0 | `map-dusk-shallow/-deep/-mark` |
| `map-ghost-grass` 1..3 (hell, Fläche, Halm; Nachtfassung 06.12., vorher #6ea58a, #4a8068, #2c4d44, zu hell) | #375245, #273e34, #172521 | `map-dusk-grass*` |
| `map-ghost-sand`, `-sand-light` | #8fae9f, #a9c7b4 | `map-dusk-sand*` |
| `map-ghost-rock`, `-rock-dark` | #8d9fb2, #566a80 | `pirate-rock*` |
| `map-ghost-path-earth/-mid/-edge/-dot` (Nachtfassung, vorher #d8c9a2, #ece1bf, #6e5a46, #fffbe6) | #8f8668, #aca17e, #6e5a46, #e8e6cc; Stadtstraßen #a09470/#b8ac88 | `path-*` |
| `map-ghost-bone`, `-ink` | #d6ece2, #10243a | `ink` auf Geisterfiguren |
| `coast-stone-c` (Schattenseite Stadt) | #7d7596 | #a78a86 (Lichtseite bleibt warm) |
Düsterfassung 06.12. (Mensch wählt Geisterflotte): Verlauf `coast-sea-ghost` jetzt #0d3440, #082436, #040f22; Land x0,34 Licht (Grün-Tokens oben um ca. 30 % dunkler), Wegband #706850/#8c8264, Rand #3d3228, Flachwasser #1c5a60, Felsen #56687e. Deko entfernt (Szene und positions.json): Blüten, Muscheln, Seesterne, Bojen, Planken, Delfin, Galeone, Strudel, Segler, Insel-Zelt und -Fässer; Wellenstriche und Kringel/Glitzer halbiert. **Vorstadt (Spalten 16 bis 19) bleibt als Spielfeld-Hindernisse wie Normal, nur dunkel/kühl gefärbt (Fußpunkte wie Normal, Kontur ink, warmes Licht nur aus Fenstern):** (17,1) Haus mit Schornstein, (19,2) Schuppen, (16,3) drei Fässer, (18,7) Fachwerkhaus, (16,8) drei Kisten, (19,9) Steinhaus, (17,10) Brunnen, (16,13) Heukarren, (18,0) Wachzelt; Felsgruppen (7,5), (15,10), (6,13); Zelt-Feuer und Schornstein-Rauch (positions.json) zurück. Stadt (Fenster, Fackeln) bleibt warm. Nachtfassung 06.12.: Dächer nachtblau (#3a4278, #505c96, #323a70, #48528c, Schiefer #3a3560/#4a4570), Putz/Stein um 20 % gedimmt (Lichtfaktor 0,8, Farbton warm). Fledermäuse Skala 2,2 (8 statt 5), Irrlichter Skala x1,5.
Warm bleiben: Stadt (Putz, Terrakotta, Schiefer, Fenster #ffd36a), Fackeln/Feuerschalen (`flick`), Leuchtfeuer und Wachturm-Insel (Feuer), Holz, Boote, Boje. Gegenpol Warm/Grün ist die Bildidee.
`GRADIENTS['coast-sea-ghost'] = { type:'linear', x1:0,y1:0,x2:0,y2:1, stops:[[0,'#1d5560'],[0.55,'#12394f'],[1,'#0a2142']] }`.

## Formen/SVG
- `export/kuestenwacht-geisterflotte/kuestenwacht-geisterflotte-scene.svg`: Normal-Szene umgefärbt, Mond mit Hof statt Sonne, statische Nebelschwaden (18 Ellipsen, nie auf Bootsbahnen). Einziger Verlauf `url(#coast-sea-ghost)`; `parseFigure` geprüft (1566 Elemente, keine NaN).
- `figures/` (24 Teile, je eigener Ursprung): neu gezeichnet `geisterfregatte` (durchscheinender Rumpf mit Geisterschein, gezackter Kiel, grüne Kanonenpforten, zerrissene Segel mit Löchern, Totenkopf-Flagge), `geisterwrack` (Rippen, Schädel, Stumpfmast), `geistersegler`, `fledermaus`, `irrlicht`, `funke-geist`, `nebel`, vier `hindernis-*`; umgefärbte Normal-Figuren `g-glitzer`, `g-kringel`, `g-schaum`, `g-ring`, `g-flash(-2)`, `g-puffa(-2..4)`, `g-kugel`, `g-fontaene`, `g-delfin`. Alle weiteren Figuren aus `positions.json` kommen unverändert aus `export/kuestenwacht/figures/` (zuerst Geister-Ordner, dann Normal suchen).
- `positions.json`: vollständige Liste der Geister-Szene (139), `animationen.json`: Klassenzuordnung.
- Entfallen gegenüber Normal: Fischer-/Ruderboote, Segler im Meer, Möwen, Wrackfeuer und Wrackrauch, Normal-Fregatten und -Wracks.
Props: neu (keine Prop-Teile genutzt). Index-IDs wiederverwendet: Szene `Karte-Kuestenwacht`, Figuren flash, puffa, kugel, fontaene, ring, kringel, schaum, glitzer, delfin, fahne, flamme (Stadt), boje, fass, planke; Klassen bob, drift, ember, gull, static.

## Gegnerboote (Geisterlook, 06.12.)
Acht neue Figuren in `export/kuestenwacht-geisterflotte/figures/`: `g-boot-h`, `g-boot-v`, `g-boot-gross-h`, `g-boot-gross-v`, `g-kielwasser-h`, `g-kielwasser-v`, `g-kielwasser-gross-h`, `g-kielwasser-gross-v`. Maße, Ursprung (0,0 = Fußpunkt des Gegners) und Boxen wie die Normal-Boote (`export/kuestenwacht/gegnerboote-positionen.json`); Klassen unverändert `bob` (Boot) und `schaum` (Kielwasser).
- Rumpf `#1c3f4c` (94 % deckend), Kontur `map-ghost-ink` #10243a, mondgrüner Schimmer `#9ff5d0` 55 % als breite Unterkontur (Boot bleibt heller als das Meer), Wasserlinie `#58b4b0`, Deck morsch `#6b6a5c`, Reling `#cfe9dc`, Plankenlücken #10243a.
- Bug: Geisterlaterne `#7dffc0` mit Hof `#9ff5d0` 35 % statt gelbem Knopf. Flagge: kleine Boote zerrissener Wimpel `#bdf3df`, große Boote Totenkopf-Fahne `#1a1230` mit Rand `#bdf3df`.
- Kielwasser `#bdf3df` statt Creme, plus zwei Geisterschaum-Punkte `#d8fff0`/`#9ff5d0`.
- Abnahme: Boot und Bug im Screenshot 1280 klar vom Meer abgehoben, Gegner auf dem Deck lesbar; Normal-Boote unverändert. Fläche: Artefakt Geister-1280 (Testboote mit Platzhalter-Gegner).

## Feinschliff (06.12.)
Stadt rechts (x >= 845: Mauer, Häuser, Burg, Türme) um ein Viertel gedämpft (Sättigung und Helligkeit x0,75); Fenster, Fackeln, Laternen unverändert. Streu-Deko im Rand unten (Zaun, Pfosten, Büsche, Bäumchen, kleine Felsen; 89 Teile bei y >= 612, x > 200) entfernt; Vorstadt, Hindernisse, Wege, Stege, Tore, Bauplätze und Inseln unberührt. `positions.json` unverändert (150 Einträge).

## Nebelbänder (06.12.)
Neu (Index-ID neu, baut auf `nebel` auf): `figures/nebel-band.svg` (300 x 34 px, vier weiche Ellipsen `#d8fff0`/`#bdf3df`/`#eafff6`, Deckkraft je Band höchstens 0,23, nach Mensch-Wunsch um ein Drittel gesenkt) und `nebel-band-duenn.svg` (höchstens 0,08, aktuell nicht verwendet). 8 Instanzen in `positions.json` (nur Meer und Außenrand in drei Höhenlagen; keine Bänder an der Vorstadt oder am Mauerfuß), direkt nach den ersten Figuren eingereiht, also unter Türmen, Gegnern, Booten, Lebensbalken und Bauvorschau. Kein Nebel über Weg, Bauplätzen, Vorstadt oder Stadt. Klassen: `drift` (9 s) und neu `drift2` (16 s, (0,0) -> (-26,4) px, Parallax) plus Atmen `atem` (7 s, Deckkraft 0,6 -> 1, innere Gruppe); beide in `animationen.json`. reduced motion: stehend, Deckkraft 0,85. Abnahme: Screenshot 1280, Weg und Bauplätze unverändert erkennbar, keine Abdunklung am Rand.

## Zustände
Nur ein Look (Albtraum-Modus). Animationen nur vorhandene Klassen: Geisterschiffe `bob`, Irrlichter `bob` (schweben), grüne Funken `ember`, Nebel `drift`, Fledermäuse `gull`, Mündungsfeuer `flash`. reduced motion wie Normal (stehend, `ember`/`flash`/`puffa` unsichtbar).

## Betroffene Dateien
`src/scenes/coast-scene.js` (Geister-Variante daneben), `src/svg-figure.js` (`coast-sea-ghost`), `src/config.js` (Albtraum-Look `coast`, `obstacles` nur nach Entscheidung des Menschen), Renderer wählt Szene nach Modus.

## Tests
- `tests/painted.test.js`: `parseFigure` der Geister-Szene und aller 24 Figuren ohne NaN; jeder Eintrag in positions.json verweist auf eine Figur (Geister- oder Normal-Ordner) und liegt in der viewBox; keine Figur der Klassen `bob`/`drift` näher als 42 px an einer Wasserweg-Mitte, ausgenommen Masten der beiden Geisterfregatten.
- Bestehende Küstenwache-Tests unverändert.

## Messbare Abnahme
- Screenshot `#game` bei 1280x800, 1920x1080, 844x390: Bootsrouten, Weg und Türme klar sichtbar, Stadt warm, kein Abdunkeln am Rand.
- Hindernisse nur auf den vier genannten Kacheln.
- `npm test` grün, Konsole ohne Fehler.

## Index-Einträge (nachzutragen)
| ID | Inhalt |
|---|---|
| Karte-Kuestenwacht-Geisterflotte | Küstenwache-Albtraum "Geisterflotte": Mondnacht, durchscheinende Geisterschiffe, Irrlichter, Nebel, warme Stadt als Gegenpol, vier neue Hindernisse |
| Export `kuestenwacht-geisterflotte/` | Szene-SVG, 24 Figuren, positions.json, animationen.json (Delta zu `kuestenwacht/`) |
