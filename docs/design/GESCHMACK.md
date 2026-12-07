# Geschmack und Entscheidungsrahmen (Entwurf, vom Menschen zu korrigieren)

Zweck: Damit der designer und der Orchestrator eine Karte (z. B. Albtraum der Küstenwache) entwerfen können, ohne vorher zu fragen. Abgeleitet aus bisherigen Entscheidungen des Menschen (Memory, Briefs, Ledger), nicht erfunden. **Stand 06.12.2026, Status: Entwurf, offene Fragen unten.**
Nicht doppelt: Maße, Wege, Rand und Boden stehen in `docs/design/karten-referenz/STILREGELN.md`, Farben und Formen in `docs/STIL.md` und `docs/design/system/`. Diese Datei sagt nur, **wie entschieden wird**.

## 1. Maßstab (so soll es aussehen)
- Gemalt und warm: flache Farben, ein Licht- und ein Schattenton, dicke dunkle Kontur (`ink`), weiche Bodenschatten. Nie Lineal-Formen (Rechtecke, "nur Grundformen"), sondern Kurven, leicht schiefe Kanten.
- Bestes Beispiel: **Grand-Prix-Albtraum** ("wirklich toll", PR #216); dazu Wiese, Wiese-Albtraum, Nachtfriedhof B (Bilder in `karten-referenz/`).
- **Eine Identität je Karte in einem Satz**, die sich in Boden, Belag des Wegs, Rand-Thema, Deko und Bewegung wiederholt, bei gleicher Machart wie alle anderen Karten.
- Mutig statt langweilig ("lieber zu viel als langweilig"), aber nur innerhalb von Lesbarkeit und Spiel-Logik.

## 2. Harte Regeln (nie brechen)
- Feld 20x14 bleibt; Bauplätze und Rand: Ausnahme für Themenkarten siehe Abschnitt 9 (Mensch 08.12.). Sonst: Großes (Gebäude, Bäume, Berge, Stadt) nur im Außenrand, im Feld nur Bodenmalerei und höchstens 2–3 Hindernisse.
- Kein Abdunkeln am Rand, keine Vignette; Flüsse und Wege laufen aus dem Bild; Übergang mit Bäumen/Deko.
- Türme, Gegner, Lebensbalken, Reichweiten, Bauvorschau bleiben immer hell und lesbar (auch im Albtraum, auch zwischen Effekten).
- Kein Flächenlicht über Bedien-Inhalt; Stimmung nur aus sichtbaren Lichtquellen (Lampe, Kerze, Laterne, Glut). Partikel groß genug, sonst sieht man sie nicht.
- Bauten und Deko als gemalte SVG-Form in der Bauvorlage, nie als Maßtabelle.
- Außenrand gehört in den Entwurf des designers (2560x1440 mitentwerfen), nicht dem developer überlassen; sparsam, ruhig, keine Häufung.
- Stimmigkeit vor Wunsch-Wortlaut: Material, Kontur und Licht müssen zur schon vorhandenen Szene passen (Beispiel: Backstein gegen helle Sandstein-Burg war falsch).
- Tageszeit/Stimmung aus dem Brief wörtlich übernehmen (Küstenwache: Abendrot, nicht "Tag").
- Skizzen nie live; ins Spiel nur fertige Designs. Neue Karten nie grob skizzieren (Nachtfriedhof gefiel nicht), Der designer liefert keine Skizzen, nur fertige Designs (Mensch 07.12.). Mehrere Versionen sind erlaubt und bei Themenkarten gewollt (siehe unten); das gilt auch für Albtraum-Karten (Mensch 07.12., ersetzt die Regel vom 06.12.). **Entwürfe für den Menschen immer als Design-Artefakt (Claude Design) mit Referenz auf das bestehende Design der Karte**, nicht nur als Dateien im Repo; Bauvorlage und Export bleiben die Quelle der Wahrheit.

## 3. Wiederverwenden vor Neuzeichnen
Reihenfolge: `docs/design/INDEX.md` → Props (`src/props.js`) → Export der Vorgängerkarte → vorhandene Effekte (`drawNightmareMotion`/`NM_MOTION`, fx-system-Partikel, Rauch/Glut vom Vulkan, Wasser/Brücken der Pirateninseln) → erst dann neu. Neues begründen. Albtraum = **Delta auf derselben Szene und denselben SVG-Exportdateien** (Palette, Licht, Deko hinzu/weg/getauscht, Bewegung), keine zweite Szene.

## 4. Albtraum-Leitlinien (Mensch 06.12.)
- Albtraum ist **nur die schwierigere Spielversion**, kein Grusel-Zwang. Er kann düster sein, muss aber nicht; auch eine spannende Variante der normalen Welt ist richtig. Name ggf. später ändern, jetzt bleibt er.
- Der Look darf sich vom Normal-Look **stark entfernen** (anderes Thema, andere Tageszeit, anderes Wetter).
- **Schwerer darf auch durch zusätzliche Hindernisse im Feld** kommen (Wracks, Felsen); weiter wenige je Karte, Wirkung messen. Spiel-Logik-Änderung daran (`obstacles`) im Bericht ausweisen.
- Neue Albtraum-Karten zeigen **mehrere Richtungen**: Textkarten (5 bis 6) plus Farbvorschau per Skript für die aussichtsreichsten 3 (`tools/farbvorschau.mjs`) engen ein; der designer liefert dann **zwei fertige Versionen** (keine Skizzen, Mensch 07.12., vorher 06.12. nur eine ausgearbeitet), Ablauf wie bei Themenkarten unten.
- **Themenkarten (neu, Mensch 07.12., zuerst Weihnachtsdorf):** Textkarten und Farbvorschau engen die Richtung vorher ein (billig, Orchestrator, mit dem Paket `docs/design/designer-paket.md`); dann liefert der designer **zwei fertige Versionen** (keine Skizzen) in Claude Design, höchstens eine Korrekturrunde. Der Mensch wählt, nur die gewählte geht weiter, die andere bleibt Entwurf im Archiv. Drei Versionen nur auf Wunsch.
- Ideen für Küstenwache-Albtraum: Sturm und Nacht (neu, Wunsch), Nebel, Geisterflotte, Stadt im Brand mit Feuerruinen. Brennender Hafen allein gab es schon.
- Gleiches Spiel, andere Bedrohung: keine neue Mechanik, keine Änderung am Weg (Albtraum-Zahlen kommen aus `NIGHTMARE`).
- Schrift im Bild (Schilder, Schiffsnamen) ist erlaubt, wenn sie passt; keine Marken oder Namen realer Firmen.
- Eigene Musik je Albtraum ist gewünscht (Download und Lizenz macht der Mensch).

## 5. Spielwert (Leitplanken, nicht Aufgabe des Designers)
- Zielbild "recht schwer, aber gut"; Albtraum deutlich schwerer als Normal; Welle 20 ohne Lebensverlust bleibt mit optimalem Spiel möglich.
- Balancing führt der Mensch (Spieltest auf dem Testserver); Sims nur Leitplanke, knapp halten. Hindernisse: wenige, Wirkung messen.

## 6. Entscheidungsrahmen
**Darf der designer/Orchestrator allein:** Palette, Licht, Deko, Effekte, Bewegung, Rand, Konzept wählen (Textkarten und Farbvorschau, eine ausarbeiten, Begründung im Bericht), Bauvorlage, Index-Einträge.
**Entscheidet der Mensch:** neue Mechanik oder Änderung an Weg/Spiel-Logik/Balancing-Zahlen, Live-Schaltung (neue Modi/große Features nur Testserver), Musik und Lizenz, Änderungen an `.claude/`, ein ganz neuer Stil, den es in den Referenzen nicht gibt.
**Token-Budget (Mensch 06.12.):** Animation ist erwünscht und nicht begrenzt, aber sparsam entwerfen und nicht endlos iterieren. Der Orchestrator behält die Token für Design und Entwicklung im Auge (Budget vor dem Start nennen, Tool-Aufrufe je Agent aus `.claude/ledger/audit.jsonl`) und meldet, wenn es aus dem Ruder läuft.
**Kosten:** höchstens 2 Runden; jedes Rendering bei 1280/1920/844 selbst ansehen, plus Zoom auf Tore, Ecken, Anschlüsse; Fehler vor der Abgabe beheben, nie als "offen" melden.

## 7. Maßstab-Karten (Mensch 06.12.)
Am besten gefallen: **Pirateninseln** (kreativ umgesetzt), **Küstenwache**, **Nachtfriedhof** (neue Mechanik: Gegner kommen aus dem Boden), dazu Grand-Prix-Albtraum. Kreative, eigenständige Ideen pro Karte sind erwünscht; neue Mechanik-Ideen als Vorschlag melden (entscheidet der Mensch).

## 8. Wahl der Variante (Mensch 06.12.)
Im Normalfall wählt der **Mensch** die beste Richtung; der Orchestrator gibt nur eine begründete Empfehlung. Nur auf ausdrückliche Anweisung "komplette Entwicklung übernehmen" wählt der Orchestrator selbst und arbeitet bis zum Testserver durch.

## 9. Anmerkungen aus der Weihnachtsdorf-Runde 2 (Mensch 08.12.)
- **Mehr Mut:** Beide Entwürfe waren zu brav. Der designer baut **große Elemente**, auch mitten im Feld (z. B. Riesenbaum, Marktstände, Karussell, großes Haus). **Weniger Baufläche ist egal** (Themenkarten, zuerst Weihnachtsdorf; Richtwert mindestens ca. 150 Bauplätze). Der Weg bleibt fest, Türme, Gegner und Reichweiten bleiben lesbar. Verdeckte Kacheln listet der designer im Bericht; sie werden danach Hindernisse (Logik-Änderung, entscheidet der Mensch, perfektes Spiel bis Welle 20 muss möglich bleiben). Das lockert Abschnitt 2 ("Großes nur im Rand") für diese Karten.
- **Wege sehen aus wie Wege, nicht wie Straßen:** wie auf der Wiese (`karten-referenz/wiese.jpg`): ausgetretener, unregelmäßiger Pfad, weiche wellende Ränder, wechselnde Breite, kein Pflasterraster, kein Mittelstreifen, keine Fahrbahn-Optik.
- **Zwei Versionen = zwei wirklich verschiedene Welten**, nicht dasselbe Feld mit anderem Rand. Version 1 vom Menschen vorgegeben (Weihnachtsmarkt bei Nacht, warme Lichter, bunt, Comic-Stil wie die Pirateninseln), Version 2 **freie Exploration**: soll anders aussehen und kreativ sein.
- **Nacht heißt Nacht:** dunkler Grund mit warmen Lichtinseln, keine helle Tagesszene; Lesbarkeit der Türme/Gegner prüfen.
- **Entwürfe immer in Claude Design ansehen** (Animationen, Schnee, Lichter live), nicht nur als SVG im Repo. Der designer soll **direkt dort** bauen können; wird ausprobiert (08.12.), Ergebnis steht danach hier.
- **Wegvorschläge immer als Bild** vorlegen (Mensch sah den grauen Weg vorher nie). Gewählt: "Zwei Bögen um den Markt", zwei Eingänge links, zwei Ausgänge rechts, **kein Kreuz** (Kreuz mit Haken wirkte wie ein Hakenkreuz).
- **Gegner-Skins aus Runde 1 passen**, bleiben; nur Mängel beheben (Rentiernase deckt Stoßzähne, Oger-Mütze lässt Ohrenspitze heraus).
