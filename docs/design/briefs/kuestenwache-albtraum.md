# Brief (Protokoll): Küstenwache-Albtraum
Stand: 2026-12-06 · Status: vorschlag, Richtung offen (Mensch wählt) · erstellt mit `/entwurf`, Fragen selbst beantwortet aus `GESCHMACK.md`

## Entscheidungen (Entscheidung + Grund)
- **Nur schwerere Spielversion, Look frei** (GESCHMACK 4). Normal = Abendrot, Burg-Festung; Albtraum darf weit weg davon liegen.
- **Delta auf derselben Szene** `export/kuestenwacht/kuestenwacht-scene.svg` (GESCHMACK 3): gleiche Küste, Stege, Tore, Stadt; Palette, Licht, Wetter, Deko und Bewegung ändern sich. Keine zweite Szene.
- **Wege, Wasserregel, Türme, Zahlen unverändert** (GESCHMACK 4, 6). Albtraum-Zahlen kommen aus `NIGHTMARE`.
- **Hindernisse im Feld:** höchstens 0 bis 3 zusätzliche, nur als Spielwert-Vorschlag; Entscheidung beim Menschen. Wasserwege bleiben frei.
- **Lesbarkeit:** Türme, Gegner, Boote, Balken hell; kein Flächenlicht, keine Vignette, kein Abdunkeln am Rand (GESCHMACK 2).
- **Wiederverwenden** (INDEX): Rauch/Flamme/Funken, `wrack`, `fregatte`, `flash`, `puffa`, `kugel`/`fontaene`, Wellenringe, Möwen, Kringel; `NM_MOTION`/`drawNightmareMotion` für Wetter-Partikel. Neues je Karte unten begründet.
- **Name/Schrift:** Schiffsnamen und Schilder erlaubt, keine realen Marken.

## Textkarten (6 Richtungen)
**1. Sturm-Nacht** (Wunsch des Menschen)
- Identität: Gewitternacht über dem Hafen, die Stadt hält mit Laternen und Fackeln dagegen.
- Palette: Meer tiefblau-indigo, Land kühl-grün, Stein bläulich; neu `map-storm-*`, Blitzweiß, Laternengelb bleibt warm.
- Licht: nur Laternen, Fackeln, Leuchtfeuer, Blitzflash (kurz, nicht flächig über Inhalt).
- Deko: Wolkenbank im Rand, Wellen mit Gischtkämmen, Fregatten als Silhouetten mit Lichtern, Wracks glimmen.
- Bewegung: Regenstriche (nur außerhalb Weg/Türme dichter), seltene Blitze, stärkeres Wippen, wehende Fahnen.
- Hindernisse: 1 bis 2 Treibwracks an der Küste (Spielwert-Idee). Teile: `wrack`, `flash`, Rauch, `NM_MOTION` Regen; neu: Wolken, Blitz.

**2. Nebel am Morgen**
- Identität: Milchiger Frühnebel, Gegner tauchen aus dem Grau auf.
- Palette: Perlgrau, Mattblau, blasses Rosa am Horizont; neu `map-fog-*`.
- Licht: weiches Morgenlicht, Laternen noch an; Nebel nur über dem Wasser und im Rand, nie über Weg/Türmen.
- Deko: Nebelbänke, Tau, Glockenboje, Schiffe nur als Schemen im Meer.
- Bewegung: ziehende Nebelbänke (langsam), Glocke im Rand schwingt, Möwen.
- Hindernisse: keine. Teile: Möwen, Rauch (`drift`), Wellenringe; neu: Nebelbank.

**3. Geisterflotte**
- Identität: Mondnacht, ein Geschwader gespenstischer Schiffe belagert die Stadt.
- Palette: Mondgrün, Tintenblau, Geisterweiß; neu `map-ghost-*`; Stadt bleibt warm beleuchtet als Gegenpol.
- Licht: grüne Irrlichter an den Wracks, Mond, Laternen der Stadt.
- Deko: durchscheinende Fregatten (zerrissene Segel), Skelett-Wracks, Totenkopf-Flaggen, Nebelfetzen.
- Bewegung: Irrlichter schweben, Geisterschiffe wippen, grüne Funken statt Glut.
- Hindernisse: 1 bis 2 Geisterwracks. Teile: `fregatte`, `wrack`, `ember`, Wellenringe; neu: Umfärbung, Irrlicht.

**4. Stadt im Brand**
- Identität: Die Hafenstadt brennt, Feuerruinen statt heiler Dächer, Aschenhimmel.
- Palette: Glutorange, Rußbraun, Aschegrau; neu `map-ash-*`; Meer dunkelrot-bronze.
- Licht: Brandherde als sichtbare Quellen.
- Deko: Feuerruinen im Rand, zerbrochene Dächer, Rauchsäulen, Funkenflug, qualmende Wracks.
- Bewegung: Flammen `flick`, Funken, Asche fällt.
- Hindernisse: 2 Brandruinen. Teile: Flamme/Rauch/Glut des Vulkans und der Seeschlacht; neu: Ruinen-Häuser. Nähe zum Normal-Abendrot: gering unterscheidbar, daher Risiko.

**5. Eiswinter**
- Identität: Polarwinter, Eisschollen im Meer, Frost an der Mauer.
- Palette: Türkis, Schneeweiß, Lila-Schatten; neu `map-ice-*`.
- Licht: tiefe Wintersonne, Eis glitzert.
- Deko: Schnee auf Dächern und Land, Schollen statt Inseln, Eiszapfen am Tor.
- Bewegung: leichter Schneefall, Schollen driften, Atemwölkchen.
- Hindernisse: 1 bis 2 Eisschollen am Ufer. Teile: Schnee aus Wiese-Albtraum prüfen, Wellenringe; neu: Schollen. Aufwand hoch, da fast alles umgefärbt.

**6. Hochsommer-Armada**
- Identität: Strahlender Mittag, aber eine riesige Kriegsflotte füllt das Meer.
- Palette: Kobaltblau, Sand, Weiß; neu `map-noon-*`.
- Licht: hartes Tageslicht, Segel leuchten.
- Deko: viele Fregatten mit bunten Flaggen, Kanonenrauch, Treibgut.
- Bewegung: Segel flattern, Mündungsfeuer, Wellen.
- Hindernisse: keine. Teile: `fregatte`, `flash`, `puffa`; neu: weitere Rumpfvarianten. Kein Düster-Zwang, aber nahe am Normalen Tag-Look.

## Farbvorschau (Skript, nur Stimmung)
Presets `docs/design/farbvorschau-kuestenwache.json` für Sturm-Nacht, Nebel, Geisterflotte; Bilder im Scratchpad. Grenze: Der Meer-Verlauf (`coast-sea`) wird nicht umgefärbt, Sturm-Nacht wirkt in der Vorschau deshalb zu hell. Neue Motive nur im Text.

## Empfehlung
**Sturm-Nacht** (1): vom Menschen gewünscht, entfernt sich stark vom warmen Abendrot, Lesbarkeit durch Lichtquellen der Stadt gut, viel Wiederverwendung. Zweite Wahl **Geisterflotte** (3, Mensch mag Geister-Thema, Gegenpol warme Stadt). Nebel ist am billigsten, aber die Boote verlieren Lesbarkeit. Brand liegt zu nah am Normal-Look.

## Budget
Konzepte: 0 designer-Läufe. Ausarbeitung nach Wahl: 1 Lauf, höchstens 1 Nachbesserung.
