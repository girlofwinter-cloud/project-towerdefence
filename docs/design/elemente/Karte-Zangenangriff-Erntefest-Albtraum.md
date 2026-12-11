# Karte-Zangenangriff-Erntefest-Albtraum: Albtraum "Fest verwüstet" zu Variante B, Mondnacht mit Kürbislaternen
Fläche: https://claude.ai/artifact/5ejrn5ycaMo7JC2gEpwRCs (Datei `project/Zangenangriff-B-Albtraum.dc.html`, Normal-B als Referenz daneben). Backlog: B-307 (Albtraum-Teil, Status vorschlag). Brief-Protokoll: `docs/design/briefs/zangenangriff-erntefest-albtraum.md`. Basis: Normal-B in `Karte-Zangenangriff-Erntefest.md` (Abschnitt B). Stand: agent/brief-zangenangriff-erntefest. Das ist ein Delta auf derselben Szene: Weg, 55 Wegkacheln, 2 Fahnenkacheln und alle 56 blockierten Kacheln von Normal-B bleiben, nur Aussehen. Nicht anders als Normal-B hängt die Szene an der Logik-Freigabe der 56 Kacheln (Mensch entscheidet nach dem Spieltest).

## Maße
- Koordinaten, viewBox "-340 -10 1580 680", Feldursprung (50,50), Kachel 40, Bildausschnitte bei 1280/1920/2560/844: wie Normal-B. Szene `zangenangriff-b-albtraum-scene.svg`: 3874 Elemente (path 2026, ellipse 1233, circle 561, rect 54), 488,7 KB (Limit 500 KB, kaum Reserve); nur `path`, `ellipse`, `circle`, `rect`, kein `<g>`, `transform`, Verlauf oder Filter; `parseFigure` liest alles, 0 mal NaN.
- Bauplätze 167, Wegnachbarn 105 (wie Normal-B). Nichts Neues blockiert; Überstände von Dächern und Kronen wie Normal-B (höchstens 20 px).
- Lichter (nur sichtbare Quellen): 24 Kürbislaternen mit 4 Gesichtern (Kürbisfeld, Marktstand, Tafel, Dorftor, Bühne, Hof), 8 Lampions an den Wimpelketten, Bühnenlaternen, Fenster (einzelne dunkel), Lagerfeuer-Rest bei x 902 am Dorfplatz. Halo je Schicht Radius höchstens 18 px, Deckkraft höchstens 0,24; Lichtpfützen höchstens 34 px. Kein Flächenlicht, keine Vignette, kein Abdunkeln am Rand, kein Mond im Bild.
- Dörfler (`person`) und Klasse `walk` entfallen (verlassen).

## Tokens
Neu `map-fork-b-nm-*` (Werte stehen in `zangenangriff-b-albtraum-quelle/lib-b.mjs`, Objekt `C`, und `grade.mjs`):
| Teil | Wert |
|---|---|
| Boden oben | #232d63 (dunkler #1d2655, #141b42; heller #34417f) |
| Boden unten | #222b5f (#1e2757, #161d48) |
| Weizen-Ähren | #6773ae |
| Weg (Runde 2, abgedunkelt: Mensch fand ihn zu hell für Nacht) | Fläche #5f6078, Textur #6d6c88, Spuren hell #85839f, Rand #2c2a45, Kontur `ink` #2b1a10 beidseitig |
| Laub violett | #52296a, #6a3d86, #8a5fa6, #aa88c4 |
| Fichte | #2a2556, #3a3470, #4d478a |
| Putz | #7681b0, #59638f |
| Ziegel | #7a2a36, #9a3c48, #4c1a28 |
| Holz | #4f4268, #6c5c88, #352b4b |
| Stroh | #7f7a9c |
| Stoff | Rot #8e2f42, Blau #3d52a6, Burgund #6a2c4a, Creme #a7aed2 |
| Kürbis gewöhnlich | #a8531f, #d0782c |
| Licht warm | Kürbis #ff9a3c / #ffc060, Lampion und Fenster #ffd36a, Halo #ffcf70, Glut #ff9f2e, Gesicht #ffe27a, Kern #fff1b8 |
- Leitplanke: Licht bleibt die einzige warme Farbe; Weg bleibt heller als der Boden (gedämpftes Dämmergrau), für den Kontrast zu Türmen und Gegnern.

## Formen/SVG
- Quelle der Wahrheit: `docs/design/export/zangenangriff/zangenangriff-b-albtraum-scene.svg` (statisch), `-motion.json` (42 Positionen, Klassen `wave`, `spin`, `rise`, `flick`, `curl`, `gull`), `-figures/` (nur geänderte/neue: `fahne-zerfetzt`, `kraehe`, `lampion-nacht`, `muehlenfluegel-nacht`, `rauch-faden-nacht`; `flamme.svg` kommt unverändert aus `zangenangriff-b-figures/`), Generator `zangenangriff-b-albtraum-quelle/` (`node scene.mjs`, `motion.mjs`, `figuren.mjs`; `grade.mjs` = Tag-zu-Nacht-Mapping mit Schutzliste für Licht, `nacht.mjs` = neue Teile). Originale von Normal-B unverändert. Keine Pfadlisten hier.
- Wiederverwendet: komplette Normal-B-Szene und -Generator, Index 2d `halo`/`pool`, Index 2 `flamme`, `rauch-faden`, `moewe` (als Krähe), `fahne-2`, `lampion` (jeweils abgeleitet), Props `laubbaum`, `tanne`, `fels`, `busch`, `zaun`, `laterne`.
- **Neue Teile (Namen):** Kürbislaterne mit 4 Gesichtern, Hut und Heugabel am Boden, Schild "ERNTE | FEST" (halb abgerissen, Strichschrift), Schutzbalken am Dorftor, Lagerfeuer-Rest (Steinring, Glut), verstreutes Geschirr, umgefallene Bank, umgestürzter Dorf-Festtisch, zerstörte Tafel (Bein gebrochen, Kessel gekippt), Matschfleck (zertretene Kürbisse), liegende Fiedel, Bogen, Trommel und Notenblätter auf der leeren Bühne, zerrissenes Bühnentuch, zerrissene Markisen, schiefe Vogelscheuche, zwei umgeworfene Garben, Lampions an den Wimpelketten, Figuren zerfetzte Fahne, Krähe, leuchtender Lampion, Mühlenflügel mit fehlendem Segel, kühler Rauch.
- Erzählung: Dorf geflohen, Tafeln umgeworfen, Bühne leer, Tor verbarrikadiert; Lampions und Kürbislaternen brennen einsam weiter.

## Zustände
- Normal-Szene = diese Mondnacht-Szene mit Bewegung: Mühle dreht (Periode 18 s statt 6 s, nur dieser Eintrag), Lampions `curl`, Kürbislaternen `flick`, Fahnen zerfetzt `wave`, Krähen `gull`, Rauch `rise`. Lampions an den Ketten und Kürbis-Flammen stehen nur in der motion.json; die statische SVG zeigt dort nur Halos. `prefers-reduced-motion`: alle in Anfangslage.
- Handy 844x390: ganze Karte, kein Scrollen; Türme und Gegner auf allen 105 Wegnachbarn hell und lesbar (Vorschau `vorschau-b-albtraum/`).
- Bekannte Schwächen (vom designer genannt): Boden ziemlich gleichmäßig blau, Halos flach gestuft (3 Schichten), Dächer leicht bräunlich-rot, Schild unten rechts teils vor dem Baumrand, Dorf-Festtisch im Rand statt auf dem Festplatz, HUD verdeckt bei 1280 und Handy Randteile (Start-Knopf liegt am Handy auf dem Dorftor).
- Spielwert-Vorschlag (Entscheidung beim Menschen): 0 bis 3 zusätzliche blockierte Kacheln abseits des Wegs, z. B. umgestürzte Tafel oder Schild; hier keine angelegt.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | `MAPS.fork.nightmare.painted.scene` auf neue Szene `fork-erntefest-albtraum`; `obstacles` des Albtraums wie Normal-B (Entscheidung des Menschen) |
| `src/scenes/fork-nightmare-scene.js` (neu) | Szene-SVG wörtlich als String, wie `xmas-scene.js` |
| `src/painted-fork.js` (Normal-B-Einbau, neu) | Albtraum-Bewegung nach `zangenangriff-b-albtraum-motion.json` ergänzen, keine Spiel-Logik |
| `tests/render.test.js` | Szene lesbar mit `parseFigure`, kein `NaN`, Positionen im Rahmen |
- Reihenfolge: erst Normal-B einbauen, dann diesen Albtraum darauf. Die alte Albtraum-Optik "verbrannte Steppe" (`Karte-Zangenangriff-Albtraum.md`, B-197) wird damit ersetzt; Entscheidung beim Menschen.

## Tests
- Neu: Albtraum-Szene parst mit `parseFigure` (Elementzahl größer 3000, kein `NaN`, nur path/ellipse/circle/rect); jede Position der motion.json liegt im Rahmen; Dateigröße höchstens 500 KB.
- Bestehend: Logik-Tests zu `fork` ändern sich nur dort, wo sie die alten 4 Hindernisse nennen (Mensch entscheidet).

## Messbare Abnahme
- Screenshot `#game` bei 1280x800, 1920x1080, 2560x1440 und 844x390: ganze Karte, Wegbänder zusammenhängend, Wege laufen links und unten aus dem Bild, Ziel am Dorftor.
- Türme (28 px) und Gegner auf allen 105 Wegnachbarn heben sich vom Boden ab, Lebensbalken lesbar.
- Alle 56 blockierten Kacheln liegen unter ihrem Bauwerk; 167 Bauplätze.
- Kein Abdunkeln am Rand, keine Vignette, kein Flächenlicht; Halos höchstens 0,24 Deckkraft je Schicht.
- Bildrate gleich Normal-B; `npm test` und `npm run test:e2e` grün.
