# Brief: Weltkarte mit Kampagne
Stand: 12.12.2026 · Status: freigegeben (V3 abgenommen 12.12.)

## Kern
Eine gemalte Landkarte eines zusammenhängenden Reichs ersetzt das Bücherregal als Startbildschirm; der Spieler reist Ort für Ort über einen sichtbaren Weg, eine kurze rote Linie verbindet die Karten. · Stimmung: Abenteuerreise auf alter Pergament-Landkarte, gemalt und warm · Warum: Gefühl von Fortschritt und stärkerer erster Eindruck (kommerzieller Erfolg); bisher nur Sterne, Kapitel-Bücher und Kosmetik.

## Richtung
Stimmungsbild: heutiges Atlas-Buch (aufgeschlagenes Kapitel, `docs/design/elemente/Start-Buecherregal.md`) mit gemalten Ortsminiaturen der Karten-Themen und gestricheltem Reiseweg · Tageszeit/Licht: Akt 1 Tag und warmes Licht, Akt 2 dasselbe Land verflucht bei Nacht · Mut: Standard (mutig) · Weg: Route durchs Land, vom designer nach Geografie gelegt · Farben: Design-System „Gemalt und warm“ · Versionen: 2 (V1 nach Brief, dazu V2 frei und mutig von zweitem designer)

## Theme/Story
Akt 1: Horden fallen in ein friedliches Land ein. Der Spieler verteidigt Ort für Ort und folgt ihrer Spur bis zur Quelle. Wende am Ende von Akt 1: Ein uralter Fluch erwacht (Anknüpfung z. B. an den Drachen von Glutfels). Akt 2: das verfluchte Land über die Albtraum-Karten zurückerobern.
Der designer darf Landschaft, Orte zwischen den Karten, Wegdetails (Brücken, Wegweiser, Lagerfeuer) und Story-Bilder dazudesignen. Texte schreibt der Orchestrator, der Mensch gibt sie frei.

## Spieler-Erlebnis
- Jeder Sieg zeichnet den Weg weiter und öffnet den nächsten Ort (Belohnungsmoment).
- Story-Tafel (Bild + 2 bis 3 Sätze) beim ersten Start eines Orts und nach dem ersten Sieg; überspringbar, am Ort nachlesbar.
- Unbereiste Gegenden liegen im Nebel.

## Umfang
- Dazu: Weltkarte als Startbildschirm; Freischaltung Ort für Ort; Story-Tafeln; Event-Ort (Weihnachtsdorf) abseits des Wegs, immer offen, zur Saison geschmückt; Akt 2 als Albtraum-Weg.
- Nicht dazu: Meta-Upgrades, Währung, tägliche Aufgaben, Scrollen/Zoom, Änderungen an Spielkarten oder Balancing.
- Bleibt: Sterne und Medaillen, Kartenblatt bzw. Goldknopf „Spielen“, Code-Schalter und Testseite öffnen alles, Handy quer ohne Scrollen, keine Vignette.
- Entfällt: Bücherregal, `MAP_BOOKS` als Kapitel, 3-Sterne-Regel für Albtraum (ersetzt durch Akt 2), Umschalter Normal|Albtraum (sobald Akt 2 fertig).

## Details
- Ein Land: Wiese/Dorf in der Mitte, Gebirge mit Eiswelt und Vulkan, Küste mit Pirateninseln und Küstenwache, Nachtfriedhof im dunklen Wald, Erntefest (`fork`, früher Zangenangriff) und Zwergenmine als Orte im Land. Zwei Fronten gibt es nicht mehr (Mensch 12.12.).
- **Grand-Prix-Ring ist ein Special (Mensch 12.12.):** "was von unserer Welt", passt nicht in die Story. Raus aus der Route, eigene Insel im Meer, wie das Weihnachtsdorf. Bonus-Karte: öffnet nach 3 gewonnenen Orten (Mensch 12.12., Zahl in `config.js`), vorher Insel im Dunst mit Schloss und "Nach 3 Siegen". Route Akt 1: 8 Orte (Wiese → Eiswelt → Vulkan → Nachtfriedhof → Erntefest → Zwergenmine → Küstenwache → Pirateninseln).
- **Erweiterbar (Mensch 12.12., Pflicht):** Die Karte muss künftige Karten aufnehmen, ohne die Szene neu zu malen. (1) Im Land 3–4 freie Gebiete unter Wolkenbänken ("Unerforscht", ohne Schloss-Plakette), Weg mit vorbereiteter Abzweigung (Wegweiser). (2) Im Meer 2–3 Inselplätze für Specials (erste: Grand-Prix-Insel). (3) Ortsminiaturen als eigene SVG je Ort, in der Szene nur am Anker gesetzt; neuer Ort = neue Datei + Eintrag in `WORLD_ROUTE`. (4) Neue Orte kommen als Nebenweg oder Special mit eigener kurzer Geschichte (oder später Akt 3); Akt 1 und Wende bleiben unverändert.
- Reihenfolge nach Geografie (designer legt fest), **Wiese bleibt Start** (Mensch 12.12.). Schwierigkeitskurve danach prüfen.
- Akt 2 beginnt nach dem Sieg am letzten Ort von Akt 1: Story-Wende, Land verdunkelt sich, Albtraum-Weg öffnet Ort für Ort ab dem Start.
- Ganze Karte ohne Scrollen sichtbar; sie wächst: neue Karten kommen in freie Nebelgebiete.
- Neue Fassungen (Wiese, Eiswelt, Vulkan neu) ersetzen die alten Orte, wenn sie live gehen.

## Erfolg
- Alle Orte, Weg und Sterne auf einem Bildschirm: 1280x800, 844x390, 667x375, nichts abgeschnitten.
- Höchstens 2 Klicks von Weltkarte bis „Spielen“.
- Alte Spielstände laden: bereits gewonnene Orte sind offen (Test).
- Kleinste Version: Akt 1 komplett (8 Orte, Weg-Freischaltung, Story Akt 1, Event-Ort); Albtraum bis Akt 2 über den bisherigen Weg.

## Offene Fragen
- Genaue Route und damit Schwierigkeitskurve (nach Entwurf prüfen).
- Wie der Albtraum in der kleinsten Version erreichbar bleibt (Umschalter auf der Weltkarte oder am Ort).

## Entwürfe (12.12.)
- Fläche mit beiden Varianten: https://claude.ai/artifact/BcMUdU6WWFHdhrKGBWgWhN (V1 nach Brief: Pergament-Landkarte mit Plaketten; V2 frei: gemalte Insel im Meer mit Wolkenbänken). Wahl durch den Menschen offen.
- Variante 3 (Runde 2, Sonnet, Reihe 3 der Fläche): Basis Karte und Meer von V1 (Mensch: "am land ist es klar welche elemente da sind und auch das meer ist schöner"), ausgedünnt; aus V2 Wolkenbänke mit Namen und Schloss, Siegesfahnen, Planwagen, Goldring, Gebirgslicht; Drache Glimmer schläft in Akt 1 am Vulkan (Schatten als Vorbote), kreist in Akt 2 und speit Feuer (Mensch: Drache fliegt und speit Feuer).

## Story Akt 1 (12.12.)
Texte in `src/world-story.js` (Mensch-Freigabe 12.12.): Die Horde der Roten Krähen stiehlt am Glutfels das Glutsiegel, trägt es über Nachtfriedhof, Erntefest, Zwergenmine (Pulver) und Küstenwache zu den Pirateninseln; dort zerschlägt der Kapitän das Siegel, Wende "Der Fluch erwacht": Glimmer steigt auf, Akt 2. Specials (Weihnachtsdorf, Grand-Prix-Insel "wie aus einer anderen Welt") mit eigener kleiner Geschichte.

## Nächster Schritt
Designer-Runde 3 (B-311f): Grand-Prix-Insel, freie Gebiete, Inselplätze, Miniaturen als Einzeldateien. Danach Einbau in neuer Sitzung nach BACKLOG B-311a bis B-311e (nur Testserver). Alt: `/design` mit diesem Brief: Zielbild V1 (nach Brief) und V2 (frei, mutig), Desktop und Handy, Akt 1 und Akt-2-Stimmung.
