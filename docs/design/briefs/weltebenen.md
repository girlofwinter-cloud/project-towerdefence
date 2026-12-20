# Brief: Weltebenen (Hierarchie auf der Karte, Welten-Ebene ab Akt 3)
Stand: 20.12.2026 (überarbeitet nach Ist-Messung und UX/UI-Check) · Status: vorschlag

## Kern
Die Weltkarte bekommt eine klare Hierarchie: ein Ort ist das nächste Ziel, alles andere tritt zurück. Eine Welten-Ebene (gemalte Karte mit mehreren Landmassen) kommt erst mit Akt 3. · Stimmung: wie Weltkarte-Kampagne (gemalt, warm, Pergament) · Warum: Die heutige Karte ist mit allem geschafft gleich laut, ohne Fokus; Akt 3 spielt nicht mehr auf der Insel und die Welt soll wachsen.

## Ebenen: genau zwei (Mensch 20.12.)
1. **Insel** (Schritt 1): alle Orte einer Welt auf einer Karte, Fokus durch Farbe; keine Regionsansicht, Gebietsnamen nur als Schrift im Land.
2. **Welten-Ebene** (Schritt 2, ab Akt 3): Landmassen im Meer, Specials als Inseln, Siegel je Welt.
Grobe Skizze beider Ebenen (Desktop und Handy quer): https://claude.ai/artifact/LuAhxkQgmbb5xjcRS7fTL8 (nur Richtung, Platzhalter für Form und Farbe; zeigt 9 statt 8 Orte).

## Ist-Stand (Messung 20.12., Screenshots in `weltebenen-ist/`)
- 8 Hauptorte auf der Insel, dazu 3 Special-Inseln im Meer (Weihnachtsdorf, Manta Bay, Grand Prix) und 3 "?"-Gebiete: **die Zahl der Orte ist nicht das Problem**, Regionen wären eine Ebene zu viel.
- Alle Plaketten gleich groß und gleich laut (Name, Medaille, 3 goldene Sterne), viel Landschaft dazwischen; mit allem geschafft gibt es kein nächstes Ziel.
- Oben rechts drei gestapelte Zähler (Sterne 24/24, Medaillen 0/30, Ziele 0/3); Akt-I/II-Umschalter und "Aussehen" oben links; Hilfe, Ton, Vollbild, Gegnerbuch unten links.
- Specials liegen **schon** als Inseln im Meer; Akt II bleibt bis zum Übergang verborgen (B-316).
- 844x390: Grand-Prix-Plakette teils vom Gegnerbuch-Knopf verdeckt, Namen berühren sich.
- Kein Pergamentrahmen, keine Erfolge-Ansicht (es gibt nur "Aussehen" und die Abzeichen im Endlos-Modus).
- Zahlen sind aus den Screenshots geschätzt, nicht gemessen.

## Glossar
- **Welt** = eine Landmasse mit mehreren Orten (Insel Lindenreich; Akt 3 wird eine zweite Welt). Im Code heißt "Welt" an manchen Stellen die Themenwelt einer Karte (z. B. B-031); dort bleibt der Name, im Brief heißt das **Karten-Thema**.
- **Ort** = eine Spielkarte auf der Weltkarte. **Akt** = Story-Abschnitt (Akt I und II liegen auf derselben Welt). **Special** = Event- oder Bonus-Ort.

## Richtung
Stimmungsbild: bestehende Weltkarte (`weltkarte-kampagne.md`, Variante 3) · Mut: Standard · Farben: Stil "Gemalt und warm", Akt 3 darf eigene Optik haben (`akt-3.md`) · Versionen: 1; Bilder erst im /design.

## Theme/Story
Die Insel ist nur ein Teil der Welt; was dahinter liegt, liegt im Nebel und wird mit Akt 3 entdeckt. Designer darf Meer, Routen, Nebelränder und Landmassen dazudesignen.

## Spieler-Erlebnis
- Auf den ersten Blick klar, wo es weitergeht (Farbe und Glühen, nicht mehr Knöpfe).
- Erledigtes tritt zurück, Specials stören den Hauptweg nicht.
- Entdeckungsgefühl: Landmassen tauchen aus dem Nebel auf (ab Schritt 2).

## Umfang in zwei Schritten (Mensch 20.12.)
**Schritt 1: Hierarchie auf der heutigen Insel (ohne Regionen, ohne Welten-Ebene)**
- Orte als kleine Marker/Fähnchen statt gleich lauter Plaketten; Name und Sterne gedämpft oder erst beim Hover/Tippen.
- Vier Ortszustände (Regeln unten), Fokus durch Farbe statt durch UI.
- Weiterspielen-Knopf: ein Klick zum nächsten Ziel.
- Ein Fortschrittsschild statt drei gestapelter Zähler (Sterne x/y; Medaillen und Ziele beim Antippen, im Design zu bestätigen).
- Feste Leiste unten, gleich auf allen Ansichten: Aussehen, Gegnerbuch, Hilfe, Ton, Vollbild, Zurück/Menü. Die Karte selbst bleibt Fläche.
- Gebietsnamen (Gebirge, Küste, Wald, Meer) als gemalte Schrift im Land, keine Beschriftungskästen, kontrastreich, Handy quer lesbar.
- Pergamentrahmen als Objekt um die Karte (Handy nur dünne Kante).
- Umschalter Akt I/II bleibt; bleibt bis zum Übergang verborgen (B-316).

**Schritt 2: Welten-Ebene, sobald Akt 3 spielbar ist**
- Gemalte Weltkarte mit Landmassen im Meer, Nebel für Unbekanntes, ein Siegel je Welt (= das Schild in klein, gleiche Zahl, gleiche Quelle).
- Akt 3 als eigene Welt mit eigener Optik und Rahmen (Material je Welt anders, Maße gleich).
- Seitenwechsel über die Leiste ("Karte der Welten"), nicht als Pflichtklick vor der Insel; Startansicht bleibt die Welt des Fortschritts.
- Specials bleiben als Inseln im Meer (sie sind die Orte, kein Knopf in der Leiste). Zeitgebundenes Event: Insel leuchtet, bei Ablauf kurze Rückmeldung.

**Nicht dazu:** Regionen als eigene Ebene (entfallen, Mensch 20.12.), freies Scrollen/Zoomen, Änderungen an Spielkarten oder Balancing, Meta-Upgrades, eine Erfolge-Ansicht (gibt es nicht; nur mit eigenem Eintrag).
**Bleibt:** Sterne und Medaillen, Kartenblatt mit "Spielen", Code-Schalter und Testseite öffnen alles, Handy quer, keine Vignette, alte Spielstände laden.
**Ersetzt:** Regel "höchstens 2 Klicks" aus `weltkarte-kampagne.md` durch Weiterspielen (1 Klick); Browsen bis 3 Klicks (Insel, Ort, Spielen).

## Regeln
**Ortszustände** (Fokus durch Farbe):
1. **Unerreicht:** sepia/entsättigt im Nebel, kleiner Marker, Name bleibt lesbar (nicht "kaputt" wirken).
2. **Nächstes Ziel:** volle Farbe, Glühen/Pulsieren, einziger großer Hinweis (Sprechblase). Genau ein Ort je Akt.
3. **Geschafft:** ruhig, kleine Fahne; Sterne farbig, fehlende als leere Umrisse (damit 1 bis 2 Sterne nicht wie "fertig" aussehen).
4. **Sterne sammeln:** nur wenn alles geschafft ist; der Ort mit den wenigsten Sternen glüht schwächer.

**Nächstes Ziel und Weiterspielen:**
- Nächstes Ziel = erster Ort in Story-Reihenfolge (`WORLD_ROUTE`) im aktuellen Akt ohne Sieg. Sind parallel mehrere offen (Gabelungen), gilt die Routenreihenfolge als feste Priorität.
- Specials und Bonus-Orte sind nie "nächstes Ziel".
- Alles geschafft: Knopf heißt "Sterne sammeln" und führt zum Ort mit den wenigsten Sternen (Gleichstand: erster in der Route); bei überall 3 Sternen kein Glühen, Knopf "Karte wählen".
- Der Knopf wirkt global (über Akt und Welt hinweg), springt direkt zum Kartenblatt des Ziels; "Zurück" führt in die Welt des Ziels.
- Der Code-Schalter "alles offen" ändert nur die Erreichbarkeit, nicht den Fokus.

**Handy-Budget (844x390, 667x375; Zahlen im Design bestätigen):**
- Leiste und Schild zusammen in einer Zeile, höchstens 44 px hoch; Rahmen nur dünne Kante (ca. 4 px).
- Treffer-Kasten jedes Markers mindestens 44x44 px, auch wenn die Fahne kleiner gemalt ist; Abstände dichter Orte prüfen.
- Schrift im Land mit hellem Rand und Mindesthöhe (Richtwert 14 px auf dem Handy), Kontrast mindestens 3:1.
- Die Sprechblase des nächsten Ziels darf auf dem Handy zum Text am Weiterspielen-Knopf werden.

## Erfolg
- Alle Ansichten ohne Scrollen: 1280x800, 1920x1080, 844x390, 667x375; keine verdeckten Knöpfe (Grand Prix bei 844 behoben).
- Ohne Anleitung findet eine Testperson auf den ersten Blick das nächste Ziel (Ersatz für "unter 3 Sekunden").
- Vier Ortszustände sind unterscheidbar, auch auf dem Handy.
- Weiterspielen: 1 Klick zum Ziel, auch bei parallelen Zweigen und bei allem geschafft.
- Alte Spielstände laden; Tests mit "nichts gewonnen", "Zwischenstand", "alles geschafft", "alles 3 Sterne".
- Kleinste Version = Schritt 1.

## Offene Fragen
- Reisemittel/Animation zwischen Welten (Schiff, Luftschiff) bewusst offen (Schritt 2).
- Breadcrumb ("wo bin ich") erst ab Schritt 2 nötig; Hover mit Name und Sternen auf dem Desktop im Design klären.
- Leerer Zustand beim ersten Start (nur ein Ort offen): im Design zeigen.
- Welcher Inhalt hinter "Erfolge" stünde, falls die Ansicht kommt: eigenes Thema.

## Verhältnis zu Akt III
`akt-3.md` nennt Akt III noch ein "neues Gebiet auf der Weltkarte unter Wolkenbändern". Nach diesem Brief ist es eine eigene Welt auf der Welten-Ebene (Schritt 2); `akt-3.md` ist entsprechend zu lesen. Die erste Akt-III-Karte braucht die Welten-Ebene nicht, nur ihr Eintrag auf der Weltkarte.

## Inspiration: Kingdom-Rush-Weltkarte (nur Niveau und Prinzip, kein Nachbau)
- Kleine Marker, nur das nächste Ziel groß mit Sprechblase; Gebietsnamen als Schrift im Land (bei uns kontrastreicher); ein Fortschrittsschild; Menü-Leiste unten; Pergamentrolle als Rahmen; Fortschritt als Farbe (Sepia bis Farbe). Dort liegt alles auf einer Seite, das trägt unsere Welt nicht mehr, daher Welten-Ebene ab Akt 3.

## Befund UX/UI-Check (20.12.)
designer (nur Konzept, ohne Rendering) und eigene Logikprüfung sind in diesem Brief eingearbeitet: Diagnose belegt, Ebenenzahl reduziert, "nächstes Ziel" definiert, Handy-Budget, Doppelungen aufgelöst (Specials nur als Inseln, Siegel = Schild).

## Nächster Schritt
Auf Zuruf: `/design` mit diesem Brief, nur Schritt 1 (Insel Desktop und Handy, vier Ortszustände, Schild, Leiste), dann Backlog-Freigabe. Schritt 2 mit Akt III.
