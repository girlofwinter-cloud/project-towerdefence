# Brief (Protokoll): Zangenangriff-Albtraum "Fest verwüstet" (Basis Normal-Variante B)
Stand: 2026-12-11 · Status: vorschlag, Richtung offen (Mensch wählt) · erstellt mit `/entwurf`, Fragen selbst beantwortet aus `GESCHMACK.md`

## Entscheidungen (Entscheidung + Grund)
- **Nur schwerere Spielversion, Look frei** (GESCHMACK 4). Normal-B = goldener Nachmittag, Fest im Feld; der Albtraum darf weit davon liegen, die Story bleibt: **das Erntefest ist überrannt, verwüstet und verlassen** (Auftrag des Menschen).
- **Delta auf derselben Szene** `export/zangenangriff/zangenangriff-b-scene.svg` mit `-b-motion.json` und `-b-figures/` (GESCHMACK 3): gleiche Gebäude, Weg, Rand, Positionen; Palette, Licht, Deko hinzu/weg/getauscht und Bewegung ändern sich. Keine zweite Szene. Quelle des Generators: `zangenangriff-b-quelle/` (`lib-b.mjs` Objekt `C` für die Palette).
- **Weg, Raster, Fahnenkacheln, Türme, Zahlen unverändert** (GESCHMACK 4, 6); Albtraum-Zahlen kommen aus `NIGHTMARE`.
- **Hindernisse:** Die 56 blockierten Kacheln von Normal-B bleiben als Ausgang. Zusätzliche nur als Spielwert-Vorschlag (0 bis 3, abseits Weg), Entscheidung beim Menschen; Normal-B steht selbst noch unter Logik-Freigabe nach dem Spieltest.
- **Lesbarkeit:** Türme, Gegner, Balken, Reichweiten bleiben hell; kein Flächenlicht, keine Vignette, kein Abdunkeln am Rand (GESCHMACK 2). Nacht = dunkler Grund plus warme Lichtinseln aus sichtbaren Quellen (GESCHMACK 9). Weg-Kontrast und Bauplatz-Lesbarkeit vor Dekor.
- **Wiederverwenden** (INDEX): Palette aus `lib-b.mjs`, `halo`/`pool` (2d), `flamme`, `rauch-faden`, `moewe` als Krähe, `lampion`, `fahne-2`, Kürbis-Laterne (`flick`) aus B-figures; Klassen `wave`, `rise`, `flick`, `curl`, `gull`; `NM_MOTION` für Wetter, `drawXmasMotion`-Idee (Funken, Höfe). Dorfbewohner (`person`) werden getauscht oder entfernt (Geschichte: verlassen), Posen "liegt/Hut verloren" nur wenn nötig.
- **Name/Schrift:** Schilder erlaubt ("Erntefest" schief, halb abgerissen), keine realen Marken.

## Textkarten (6 Richtungen)
**1. Mondnacht, die Lichter brennen noch** (Empfehlung)
- Identität: Das Dorf ist geflohen, aber Lampions, Kürbislaternen und Festlaternen brennen einsam weiter.
- Palette: Boden Nachtblau-Indigo, Laub kühl-violett, Putz bläulich; Ziegel bleibt dunkelrot; neu `map-fork-b-nm-*`. Warm bleiben Kürbis, Fenster, Laternen, Lampions (`#ff9a3c`, `#ffc060`, `#ffd36a`).
- Licht: nur sichtbare Quellen: Kürbislaternen (Feld unten, Marktstand), Lampions an der Wimpelkette, Bühnenlaternen, Fenster, ein glimmendes Lagerfeuer-Rest auf dem Festplatz; Mond nur als Rand-Himmelsfarbe.
- Deko: Tische umgeworfen, Geschirr verstreut, Bühne leer (Instrumente liegen), Wimpelkette hängt durch, Vogelscheuche schief, Tor des Dorfs mit Schutzbalken; Dorfbewohner weg, nur Hut und Heugabel am Boden.
- Bewegung: Lampions `curl`, Laternen `flick`, Mühlenflügel dreht langsam, Krähen `gull`, Rauch dünn, Fahnen zerfetzt `wave`.
- Hindernisse: keine nötig. Teile: fast alles Umfärbung der Normal-Szene; neu: schiefe/umgeworfene Varianten (Bühnenvorhang, Tafel), Lagerfeuer-Rest.

**2. Kürbisnacht (Erntefest kippt ins Gruselige)**
- Identität: Dämmerung in Violett, die Kürbislaternen grinsen, Vogelscheuche lebt.
- Palette: Violett-Schwarz, Orange-Glut; neu `map-fork-b-pk-*`.
- Licht: grinsende Kürbislaternen als Hauptquelle, Bühne glimmt grün.
- Deko: Kürbisfeld mit Grinsegesichtern, Netze an Dächern, Vogelscheuche mit leuchtenden Augen, Krähen auf Dächern.
- Bewegung: Augen blinken, Kürbis `flick`, Fledermäuse (Index Fledermaus), Funken.
- Hindernisse: 1 bis 2 große Kürbis-Haufen (Spielwert-Idee). Risiko: im Vorschaubild flach violett, Weg verschwimmt; nähert sich Nachtfriedhof/Geisterflotte.

**3. Nebelmorgen danach**
- Identität: Kalter Frühnebel liegt über dem zertrampelten Festplatz, Tau auf Girlanden.
- Palette: Perlgrau, Mattgrün, blasses Rosa; neu `map-fork-b-fog-*`.
- Licht: fahles Morgenlicht, Laternen noch an; Nebel nur im Rand und über Boden außerhalb des Wegs.
- Deko: nasse hängende Wimpel, Tropfen, zertretene Kürbisse, Spuren überall.
- Bewegung: ziehende Nebelbänke (Index 2c `nebel-band`), Krähen, Tropfen.
- Hindernisse: keine. Risiko: Vorschaubild kontrastarm, Türme könnten verschwimmen; wenig "Albtraum"-Gefühl.

**4. Brandabend (Dorf in Flammen)**
- Identität: Scheune und Häuser brennen, Aschehimmel, Glut zwischen den Tischen.
- Palette: Glutorange, Rußbraun, Aschegrau; neu `map-fork-b-ash-*`.
- Licht: Brandherde (Scheune, Hof, Heuwagen) als Quellen.
- Deko: Brandruinen statt Dächer, Rauchsäulen, Funkenflug, verkohlte Bäume.
- Bewegung: `flamme`, Rauch `rise`, Asche fällt.
- Hindernisse: 2 Brandruinen. Risiko: gleiche Idee wie das alte Zangenangriff-Albtraum (verbrannte Steppe, B-197), Nähe zum Normal-Abendrot gering unterscheidbar; Flammen auf Gebäuden = viel neue Zeichnung.

**5. Herbststurm**
- Identität: Gewitter fegt über das Fest, Laub und Plane wirbeln.
- Palette: Grüngrau, Schieferblau, Laub bleibt satt; neu `map-fork-b-storm-*`.
- Licht: Blitz (kurz), Laternen, Fenster.
- Deko: Wolkenbank im Rand, abgerissene Wimpel, gebogene Bäume, Pfützen im Weg.
- Bewegung: Regenstriche (`NM_MOTION`), Laubwirbel, Blitz, wehende Tücher.
- Hindernisse: 1 umgestürzter Baum. Risiko: Küstenwache-Sturm-Nacht existiert schon.

**6. Raureif, erster Frost**
- Identität: Das Fest fror ein, Winter bricht über das Dorf herein.
- Palette: Türkis, Weiß, Lila-Schatten; neu `map-fork-b-ice-*`.
- Licht: tiefe Wintersonne, Eisglitzer.
- Deko: Reif auf Garben, gefrorene Kürbisse, Eiszapfen an Girlanden, Schnee auf Dächern.
- Bewegung: leichter Schnee, Eisfunkeln, Atemwölkchen.
- Hindernisse: keine. Risiko: Weihnachtsdorf/Eiswelt sehr nah; fast alles umzufärben, Aufwand hoch.

## Farbvorschau (Skript, kein Entwurf)
Presets: `docs/design/farbvorschau-zangenangriff-b.json`; Bilder (Scratchpad, nur Stimmung und Lesbarkeit): `mondnacht-verlassen.png`, `kuerbis-daemmerung.png`, `nebelmorgen.png`. Befund: Mondnacht trägt Weg, Gebäude und warme Lichter klar; Kürbisnacht wird flach violett (Weg verschwimmt); Nebelmorgen kontrastarm.

## Empfehlung
**Richtung 1 (Mondnacht, die Lichter brennen noch).** Sie erzählt "verlassen" am deutlichsten (Dorf weg, Lichter an), die warmen Lichtinseln halten Türme und Weg lesbar (GESCHMACK 9), und fast alles ist Umfärbung der vorhandenen Szene (geringster Aufwand, hoher Wiedererkennungswert zum Normal-B). Schwäche: Nacht gibt es schon (Nachtfriedhof, Geisterflotte, Weihnachtsdorf); die Kürbislaternen aus Richtung 2 als Lichtquellen übernehmen, damit es nach Erntefest bleibt. Als Alternative zur Abgrenzung: Richtung 4 (nur mit neuer Erzählung, nicht Steppe).

## Offene Fragen
- Welche Richtung (Mensch wählt, GESCHMACK 8).
- Zusätzliche Hindernisse (0 bis 3): erst nach der Normal-B-Logikfreigabe, Entscheidung beim Menschen.
