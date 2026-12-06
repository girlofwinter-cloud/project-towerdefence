# Geschmack und Entscheidungsrahmen (Entwurf, vom Menschen zu korrigieren)

Zweck: Damit der designer und der Orchestrator eine Karte (z. B. Albtraum der Küstenwache) entwerfen können, ohne vorher zu fragen. Abgeleitet aus bisherigen Entscheidungen des Menschen (Memory, Briefs, Ledger), nicht erfunden. **Stand 06.12.2026, Status: Entwurf, offene Fragen unten.**
Nicht doppelt: Maße, Wege, Rand und Boden stehen in `docs/design/karten-referenz/STILREGELN.md`, Farben und Formen in `docs/STIL.md` und `docs/design/system/`. Diese Datei sagt nur, **wie entschieden wird**.

## 1. Maßstab (so soll es aussehen)
- Gemalt und warm: flache Farben, ein Licht- und ein Schattenton, dicke dunkle Kontur (`ink`), weiche Bodenschatten. Nie Lineal-Formen (Rechtecke, "nur Grundformen"), sondern Kurven, leicht schiefe Kanten.
- Bestes Beispiel: **Grand-Prix-Albtraum** ("wirklich toll", PR #216); dazu Wiese, Wiese-Albtraum, Nachtfriedhof B (Bilder in `karten-referenz/`).
- **Eine Identität je Karte in einem Satz**, die sich in Boden, Belag des Wegs, Rand-Thema, Deko und Bewegung wiederholt, bei gleicher Machart wie alle anderen Karten.
- Mutig statt langweilig ("lieber zu viel als langweilig"), aber nur innerhalb von Lesbarkeit und Spiel-Logik.

## 2. Harte Regeln (nie brechen)
- Feld 20x14 und Bauplätze bleiben; Großes (Gebäude, Bäume, Berge, Stadt) nur im Außenrand, im Feld nur Bodenmalerei und höchstens 2–3 Hindernisse.
- Kein Abdunkeln am Rand, keine Vignette; Flüsse und Wege laufen aus dem Bild; Übergang mit Bäumen/Deko.
- Türme, Gegner, Lebensbalken, Reichweiten, Bauvorschau bleiben immer hell und lesbar (auch im Albtraum, auch zwischen Effekten).
- Kein Flächenlicht über Bedien-Inhalt; Stimmung nur aus sichtbaren Lichtquellen (Lampe, Kerze, Laterne, Glut). Partikel groß genug, sonst sieht man sie nicht.
- Bauten und Deko als gemalte SVG-Form in der Bauvorlage, nie als Maßtabelle.
- Außenrand gehört in den Entwurf des designers (2560x1440 mitentwerfen), nicht dem developer überlassen; sparsam, ruhig, keine Häufung.
- Stimmigkeit vor Wunsch-Wortlaut: Material, Kontur und Licht müssen zur schon vorhandenen Szene passen (Beispiel: Backstein gegen helle Sandstein-Burg war falsch).
- Tageszeit/Stimmung aus dem Brief wörtlich übernehmen (Küstenwache: Abendrot, nicht "Tag").
- Skizzen nie live; ins Spiel nur fertige Designs. Neue Karten nie grob skizzieren (Nachtfriedhof gefiel nicht), Varianten nur als Skizze, ausgearbeitet wird genau eine.

## 3. Wiederverwenden vor Neuzeichnen
Reihenfolge: `docs/design/INDEX.md` → Props (`src/props.js`) → Export der Vorgängerkarte → vorhandene Effekte (`drawNightmareMotion`/`NM_MOTION`, fx-system-Partikel, Rauch/Glut vom Vulkan, Wasser/Brücken der Pirateninseln) → erst dann neu. Neues begründen. Albtraum = **Delta auf derselben Szene und denselben SVG-Exportdateien** (Palette, Licht, Deko hinzu/weg/getauscht, Bewegung), keine zweite Szene.

## 4. Albtraum-Leitlinien
- Gleiches Spiel, andere Bedrohung: neue Optik, keine neue Mechanik, keine Änderung an Weg oder Spiel-Logik (Albtraum-Zahlen kommen aus `NIGHTMARE`).
- Düster heißt Farbe, Licht und Bewegung, nicht Unlesbarkeit.
- Pirateninseln-Albtraum (Brief) setzte "dramatisch und abenteuerlich, kein Grusel"; Wiese/Zwei Fronten gingen weiter ins Düstere (Augen, verdrehte Bäume). Siehe offene Frage 1.
- Eigene Musik je Albtraum ist gewünscht (Download und Lizenz macht der Mensch).

## 5. Spielwert (Leitplanken, nicht Aufgabe des Designers)
- Zielbild "recht schwer, aber gut"; Albtraum deutlich schwerer als Normal; Welle 20 ohne Lebensverlust bleibt mit optimalem Spiel möglich.
- Balancing führt der Mensch (Spieltest auf dem Testserver); Sims nur Leitplanke, knapp halten. Hindernisse: wenige, Wirkung messen.

## 6. Entscheidungsrahmen
**Darf der designer/Orchestrator allein:** Palette, Licht, Deko, Effekte, Bewegung, Rand, Konzept wählen (zwei Skizzen, eines ausarbeiten, Begründung im Bericht), Bauvorlage, Index-Einträge.
**Entscheidet der Mensch:** neue Mechanik oder Änderung an Weg/Spiel-Logik/Balancing-Zahlen, Live-Schaltung (neue Modi/große Features nur Testserver), Musik und Lizenz, Änderungen an `.claude/`, ein ganz neuer Stil, den es in den Referenzen nicht gibt.
**Kosten:** höchstens 2 Runden; jedes Rendering bei 1280/1920/844 selbst ansehen, plus Zoom auf Tore, Ecken, Anschlüsse; Fehler vor der Abgabe beheben, nie als "offen" melden.

## 7. Offene Fragen an den Menschen (kurz beantworten genügt)
1. **Grusel:** Wie düster darf ein Albtraum sein? "Dramatisch ohne Grusel" (Piraten) oder auch Augen, Geister, Knochen (Wiese)? Gilt das je Karte oder einheitlich?
2. **Küstenwache-Albtraum:** Eher Sturm und Nacht, Geisterflotte, brennender Hafen oder Nebel? Oder soll ich zwei Richtungen zeigen und du wählst?
3. **Hafenstadt im Albtraum:** Soll die Stadt im Rand sichtbar zerstört/bedroht wirken (Feuer, Ruinen) oder nur anders beleuchtet sein?
4. **Mut:** Wie weit darf sich der Albtraum vom Normal-Look entfernen (gleiche Szene mit Delta vs. deutlich anderes Thema wie "Eisige Nordsee")?
5. **Bewegung:** Gibt es eine Obergrenze für Animationen (Anzahl Figuren, Partikel), z. B. wegen Handy-Leistung?
6. **Hindernisse im Albtraum:** Dürfen zusätzliche Hindernisse (Wracks, Felsen) im Feld dazukommen oder bleibt das Feld wie im Normal?
7. **Texte und Namen** auf der Karte (Schilder, Schiffsnamen): erwünscht oder keine Schrift im Bild?
8. **Referenz:** Gibt es eine Karte, die dir bisher am besten gefällt, außer Grand-Prix-Albtraum? Daran messe ich künftig zuerst.
