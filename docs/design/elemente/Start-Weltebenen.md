# Start-Weltebenen (Brief weltebenen.md): Insel (Kartenwahl Akt I/II) und Welten-Ebene (Meer, Insel-Miniatur, Akt 3 im Nebel)
Index-IDs: Insel = V1 (neu, auf 2l aufgebaut), Welt-Szene = V2 Codex (neu), Marker/Schild/Siegel/Rahmen/Leiste = V1 (neu). Fläche: https://claude.ai/artifact/LXQPGT39Yx5STVgCxDYpba (Main = Insel 1280 Zwischenstand; Welt-*-Nebel/Entdeckt; Details = Marker, Siegel, Zoom). Backlog: neu. Stand: Entwurf Runde 1, Scratchpad `welt-design/out/`.

## Maße
- Szene-viewBox `0 -100 2400 1200`, Safe-Zone x 400..2000, y 0..1000. Anker aus `WORLD_ROUTE` / `WORLD_FREE` (`src/config.js`), unverändert.
- Maßstab `s = max(min(Rw/1600, Rh/1000), Rw/2400, Rh/1200)`; `Rw = W-2*rahmen`, `Rh = H-2*rahmen-leiste-gap`. Mitte der Safe-Zone (1200,500) liegt in der Mitte der Region. Y-Offset +100 (`Y(u)=ty+(u+100)*s`).
- Geräte (Werte in `insel-motion.json`/`geraete`): 1280x800 rahmen 16, leiste 52, gap 6; 1920x1080: 20/60/8; 2560x1440: 26/68/10; 844x390: 4/44/4; 667x375: 4/44/4.
- Leiste ist unten reserviert (überdeckt die Karte nicht): Karte ca. 10 % kleiner als die alte Vollhöhe auf Desktop. Handy: Leiste ohne Rand/Padding, Knöpfe exakt 44x44, Rahmen = dünner CSS-Rand 4 px.
- Orte: Marker-Anker und -Offsets je Ort in `insel-motion.json` (`orte`, `markerMassstab`). Gebietsnamen: Schrift Lilita One, Schriftgröße in Szene-Einheiten = max(size, 15/s) (Handy 14/s).
- Welten-Ebene (Kunst aus Variante 2, Codex): eine Szene `welt2-nebel.svg` / `welt2-entdeckt.svg` (viewBox 0 -100 2400 1200). Lindenreich-Miniatur ist darin enthalten (`linden-mini`, translate(136 214) scale(0.54), Küstenclip `chart-linden-clip`); keine zweite Miniatur. Weltkoordinaten Insel->Welt: `welt = [136 + 0.54*x, 214 + 0.54*y]` (Ziel-Marker). Hitbox Insel-Wechsel: x 440..1190, y 240..735. Specials-Anker (Szene): xmas (573,770) s 0,82; race (860,805) s 0,87; manta (1115,765) s 0,82; Plakette unterhalb (ay 52/78/62). Siegel: Linden (400,700), Alte Welt (2000,700); Handy (280,330) und (2120,520). Keine Route/Schiffe von V1 (V2 hat Seerouten und zwei Schiffe in der Szene).
- Tippziele alle >= 44x44 (gemessen, keine kleiner), kein Scrollen bei allen fünf Geräten.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Pergament | `paper-a`/`paper-b` | wie Design-System |
| Leiste | `wood-a` → `wood-b` | #a4672f → #7a4520 |
| Gold/Ring/Sammeln | `gold` | #f2c14e |
| Nacht-Leiste | `nm-wood` | wie Design-System |
| Namen Füllung | `name-fill` | #fff3d2 (Kontur `ink`, 0.2 x Schrift) |
- neu: `marker-ziel` = #e0553f (rot-gold, Ziel-Marker)
- neu: `world-sandstone` = #d8be8a, `world-lapis` = #2f6fb0 (Akt-3-Tafelrahmen)
- neu: `world-fog` = #e4dbc6 (Akt-3-Silhouette, Nebel-Muting)
- neu: `world-route` = Route Insel→Akt 3 (Wert in `welt-motion.json`)
- neu (aus V2): `atlas-sea` #83afa6, `atlas-sea-deep` #609d9a, `atlas-sea-shoal` #b8d5ad, `atlas-sand` #dab273, `atlas-garden` #8d9f63, `atlas-fog-light` #f4f1da (Werte der Szene, Quelle V2-Bauvorlage)

## Formen/SVG
Quelle Welten-Ebene: Variante 2 (`welten-v2-scene.svg`, `welten-v2-motion.json`), abgeleitet mit `src/gen-welt2.mjs`: Texte, Siegel und UI entfernt, Rennstrecken-Dunst (`chart-mist-race`) bei geöffnetem Grand Prix entfernt, `akt3-land` Deckkraft 0,62 (Nebel) bzw. 1 (entdeckt). Nebelbänke `fog-0..10` als eigene Datei `welt2-nebelrand.svg` (driftet, nur im Zustand Nebel). Ziel: Umsetzung als gruppierte SVG-Teile (`data-part`), Ortszustand der Specials über Gruppen (`chart-mist-manta` bei gesperrter Manta Bay sichtbar). Gebietsnamen in Lilita One (Textpfad, wie Insel), nicht die Georgia-Schrift von V2. `welt-meer/akt3-land/-silhouette/-nebel*.svg` aus V1 entfallen.
Alles als SVG in `welt-design/out/` (parseFigure-geprüft, ohne NaN); der developer codet nur Zustände/Animation. Animationswerte stehen in `insel-motion.json` und `welt-motion.json`.
- Neu gemalt, `figures/`: `marker-unerreicht|ziel|sammeln|bonus|event.svg`, `schild-fortschritt.svg`, `siegel-insel|akt3|gesperrt.svg`, `rahmen-insel.svg` (Pergamentrolle), `rahmen-akt3.svg` (Sandsteintafel, Lapis, Gold); Kachelteile `rahmen-{insel,akt3}-{ecke,kante-h,kante-v}.svg` (Kante Periode 40, Ecke 56x56).
- Welt (V2, nicht V1): `welt2-nebel.svg`, `welt2-entdeckt.svg`, `welt2-nebelrand.svg`, Bewegungswerte `welt2-motion.json`. Die V1-Welt-Dateien (`welt-meer`, `welt-akt3-*`, `welt-nebel*`) werden nicht eingebaut.
- Wiederverwendet 1:1: `weltkarte-scene.svg`, `weltkarte-akt2-delta.svg`, `orte/*` (Tag/Nacht), `nebel-*`, `fluch-*`, `dunst-insel(-nacht)`, `figures/siegesfahne|wagen|drache`, `feuer-stoss`, `leuchtfeuer` (Index "2l Weltkarte V3b", `docs/design/export/weltkarte/`).
- Props: palme, laubbaum, busch, fels, farn, orca aus `src/props.js` (nur Land/Meer-Deko, keine neuen Platzierungen nötig).
- Zustände per Filter statt neuer Dateien: unerreicht `saturate(.3) sepia(.55)` + Nebelbank Deckkraft .6 (Canvas: gleiche Wirkung per `ctx.filter`, falls verfügbar, sonst abgedunkelte Kopie).
- Gebietsnamen Welt (Lilita One, Textpfad): Das Lindenreich, Lindensee, Südmeer (Handy entfällt), Unbekanntes Land / Die Alte Welt, Salzdünen, Versunkene Hallen, Tempelgarten (nur entdeckt). Werte in `Ebenen.dc.html` (`wm2.namen`).

## Zustände
- Ort unerreicht: Sepia-Miniatur, Nebelbank, kleiner grauer Marker. Ziel: Vollfarbe, pulsierender Goldring, Marker `marker-ziel`, Sprechblase ("Hier geht's los!" bei 0 Siegen, sonst "Weiter hier!"; Handy keine), Wagen auf der Teilstrecke. Geschafft: `siegesfahne` + Chip mit 3 Sternen (voll/leer als Umriss, nicht nur Farbe). Sammeln (alles geschafft): Ort mit wenigsten Sternen dünner Goldring + funkelnde Fahne; Knopf "Sterne sammeln", bei allen 3 Sternen "Karte wählen".
- Specials (Rennen "Bonus"/"Nach 3 Siegen", Manta "Nach 6 Siegen", Weihnachtsdorf "Event"): nie Ziel, Marker bonus/event.
- Akt I / Akt II (Schalter 44 px, nächtlicher Delta + Fluch, Route Akt-II-Reihenfolge Piraten, Küste, Mine, Gabel, Friedhof, Wiese, Eis, Vulkan).
- Welt: Akt 3 "im Nebel" (Silhouette, dichter Nebel) und "entdeckt" (Land sichtbar, Nebelrand, Sandsteinrahmen; Annahme, der Rahmen wechselt dort). Siegel-Knöpfe schalten die Ebene. Handy: Namen nur Ziel/Special, Chips nur Sterne. Reduced motion: Schiffe, Wolken, Ringpuls, Funkeln aus.
- Kontrast: Namen #fff3d2 mit ink-Kontur >= 7:1 (geschätzt, nicht gemessen).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/screens.js` | Weltkarte als zwei Ebenen (Insel, Welt), Marker/Chips/Sprechblase, Leiste mit Fortschrittsschild, Schalter Akt I/II |
| `src/render-world.js` | Szene aus SVG, Filterzustände, Nebelbank, Welt-Schichten, Namen als Textpfad |
| `index.html`, `style.css` | Rahmen (Kachel-CSS bzw. 4-px-Rand Handy), Leiste, Maßstabsformel |
| `src/config.js` | nur lesen (WORLD_ROUTE/WORLD_FREE); neue Welt-3-Daten erst mit der Karte |
Bleiben: `#world`, `.world-place[data-map]`, `#world-card`.

## Tests
- Bestehende Weltkarten-Tests in `tests/screens.test.js` und e2e bleiben grün (nichts gewonnen / Zwischenstand / alles geschafft / alles 3 Sterne).
- Neu: `tests/render.test.js`: `parseFigure` über alle neuen SVGs ohne Fehler; e2e: kein Scrollbalken und alle Tippziele >= 44 px bei 1280x800, 1920x1080, 2560x1440, 844x390, 667x375.

## Messbare Abnahme
- Karten-Mitte (1200,500) liegt bei jedem Gerät in der Mitte der Region (±2 px).
- `getBoundingClientRect` aller Buttons >= 44x44; `scrollWidth/Height` = Fenstermaß.
- Screenshots der fünf Geräte weichen von den Flächen-Schalen nur in Kantenglättung ab.
- Marker des Ziels liegt auf dem Ort, genau ein Ziel (nie ein Special).
- Keine Vignette, kein Flächenlicht; `npm test` und `npm run test:e2e` grün.

## Nachtrag Handy Welten-Ebene (844, 667)
- "Südmeer" entfällt auf Handy. Siegel liegen frei im Meer: Lindenreich (280,330), Alte Welt (2120,520) in Szene-Einheiten; Plaketten der Specials seitlich versetzt (Weihnachtsdorf -24 px, Grand Prix +10 px, Manta Bay +22 px), nichts berührt sich, Tippziele >= 44 px (gemessen bei 844 und 667).

## Akt-II-Zustand der Welten-Ebene
- Lindenreich-Miniatur: im Zustand Akt II ersetzt die Nacht-Fassung die V2-Tagesminiatur. Inhalt wie die Insel-Ansicht Akt II (unverändert wiederverwendet): `weltkarte-scene.svg`, Orts-Miniaturen, `weltkarte-akt2-delta.svg`, `orte/<id>-nacht.svg`, Fluch-Wolkenbänke `fluch-<id>.svg` (driftend, Takt 22 s). Anker: Container left 136, top 260 (Welt-Box inkl. +100), `scale(0,54)`; Beschnitt auf die Küste mit `clip-path: path(...)` (Pfad `chart-linden-clip` aus der V2-Szene, y-Werte um +100 verschoben; Pfad in `Ebenen.dc.html` als `clipD`). Canvas: dieselbe Küste als `Path2D` clippen, vorher `translate(136, 214) scale(0.54)`.
- Specials im Meer: `orte/xmas-nacht.svg`, `race-nacht.svg`, `manta-nacht.svg` über den Tag-Inseln, an den V2-Ankern und Maßstäben (0,82 / 0,87 / 0,82).
- Meer und Alte Welt: einheitlicher Abendton `rgba(38,28,92,0.26)` über der V2-Szene, unter Nebel, Miniatur und Plaketten. Keine Vignette, kein Randverlauf.
- Plaketten, Siegel, Leiste: Nachtfarben wie auf der Insel (`PAL` Akt II). Nicht in der Nacht-Fassung: Fluch-Wolken der freien Inseln und Drache (Insel-Ansicht).
