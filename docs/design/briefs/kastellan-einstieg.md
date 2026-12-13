# Brief: Alva, die Erzählerin (Einstieg ohne Erklären)
Stand: 13.12.2026 · Status: vorschlag

## Kern
Alva, eine junge Kastellanin, begleitet den Spieler (Feldherr des Lindenreichs) durchs ganze Spiel und bringt ihm auf einer neuen, kurzen Lernkarte das Spielen bei, ohne Erklärtexte. · Stimmung: warmherzig, klug, mit leisem Humor · Warum: Neue Spieler sollen schnell ins Spiel finden. Das ist eine der drei Grundlagen für eine kommerzielle Veröffentlichung (Steam): Einstieg, leichte erste Karte, Englisch. Bisher gibt es kein Tutorial, und die Schwierigkeit ist auf eine erfahrene Spielerin ausgelegt.

## Richtung (Figur und Lernkarte)
Stimmungsbild: Stil "Gemalt und warm" (Design-System), Story-Welt Lindenreich wie auf der Weltkarte · Lernkarte: Vorschlag Vorhof von Burg Lindenbach am Morgen, freundlich und hell · Mut: Standard · Weg: kommt als grauer Weg (Ablauf "Neue Karte") · Farben: frei im Design-System · Versionen: entschieden, siehe unten

## Entschieden (Mensch, 13.12.)
- Erzählerin ist Alva in der Fassung von Codex: `docs/design/export/erzaehlerin/alva-freundlich.svg`. Alter Kastellan und kleine Cartoon-Porträts sind verworfen.
- Große gezeichnete Halbfigur mit Sprachbox, nur in Gesprächen. Hände sichtbar.
- Während laufender Wellen erscheint Alva nicht, auch nicht klein. Kein Umbau der Fähigkeiten-Knöpfe.

## Theme/Story
Der Spieler ist der neue Feldherr des Lindenreichs. Alva ist Kastellanin der Burg Lindenbach, kennt jede Mauer und jeden Kobold-Trick. Auf der Lernkarte zeigt sie dem neuen Feldherrn im Vorhof, wie man Türme stellt, bevor die Kobolde am Lindentor (Wiese) wirklich angreifen. Danach begleitet sie ihn auf allen Karten. Erzählendes auf der Lernkarte darf der designer dazudesignen.

## Spieler-Erlebnis
- Neuer Spieler: Er muss nichts lesen und versteht trotzdem sofort, was zu tun ist. Alva zeigt auf den nächsten Schritt.
- Später: Eine vertraute Figur kommentiert Story, neue Gegner und Siege. Das Spiel bekommt dadurch ein Gesicht.

## Umfang
- Dazu: Alva (drei Ausdrücke), Sprachbox, neue Lernkarte mit geführtem Einstieg, Alva spricht die Story-Tafeln, einmalige "Momente", Spruch bei Sieg und Niederlage, Schalter im Menü zum Abschalten.
- Nicht dazu: Sprachausgabe, Albtraum-Version der Lernkarte, Änderung der Schwierigkeit von Wiese und anderen Karten.
- Bleibt: Spielfeld 20x14, freies Raster, Handy im Querformat, alle bestehenden Karten und Wellen.

## Details
- **Figur:** Alva, erwachsene junge Frau mit weichen Zügen, hochgeschlossen, familienfreundlich.
- **Sprache:** leicht mittelalterlich gefärbt ("Feldherr", "Ihr"), kurze Sätze, gut ins Englische übersetzbar.
- **Darstellung:** in Gesprächen große Halbfigur links mit breiter Sprachbox darunter. Ausdrücke: freundlich, besorgt, jubelnd.
- **Geführter Teil (Lernkarte):** 1. Bogenturm setzen, 2. Welle starten, 3. Turm ausbauen. Pfeil oder Leuchten zeigt auf den Schritt, alles andere ist so lange gesperrt. Danach spielt man frei.
- **Lernkarte:** kurzer, klarer Weg, ca. 6 Wellen, nur Goblins und Flitzer, kaum zu verlieren. Sie liegt vor der Wiese auf der Weltkarte.
- **Momente:** je Spielstand nur einmal (neuer Gegnertyp, erster Boss, neue Turmsorte, Fähigkeit), immer zwischen den Wellen (z. B. Ankündigung vor der Welle), dazu immer Sieg und Niederlage. Im Menü abschaltbar.
- **Story-Tafeln:** Alva erscheint nicht nur im Tutorial. Ist eine Karte geschafft und die Story geht weiter, kommt sie auf dem Startbildschirm (Weltkarte) mit dem nächsten Teil der Geschichte (Mensch 13.12.). Grundlage ist B-311d (Tafeln beim ersten Start eines Orts und nach dem ersten Sieg); Texte aus `src/world-story.js`, leicht umformuliert in ihre Stimme.
- **Texte:** alle neuen Texte von Anfang an in einer Textdatei statt fest im Code, als Vorbereitung für Englisch.

## Erfolg
- Ein neuer Spieler setzt in unter 30 Sekunden ohne Lesen seinen ersten Turm.
- Er gewinnt die Lernkarte beim ersten Versuch und spielt danach die Wiese.
- Prüfung: Spieltest des Menschen mit einer fremden Person.
- Kleinste Version: Alva mit Sprachbox plus die drei geführten Schritte auf grauem Weg. Momente und Story-Stimme kommen später.

## Offene Fragen
- Bestehende Spielstände: Vorschlag ist, dass die Lernkarte für sie offen ist, aber keine Pflicht.
- Thema der Lernkarte: Vorhof von Burg Lindenbach ist nur ein Vorschlag.

## Nächster Schritt
Ausdrücke "besorgt" und "jubelnd" (Auftrag in `docs/design/export/erzaehlerin/`). Danach grauer Weg der Lernkarte (Ablauf "Neue Karte").
