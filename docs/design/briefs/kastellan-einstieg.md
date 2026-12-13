# Brief: Alva, die Erzählerin (Einstieg ohne Erklären)
Stand: 13.12.2026 · Status: vorschlag

## Kern
Alva, eine junge Kastellanin, begleitet den Spieler (Feldherr des Lindenreichs) durchs ganze Spiel und bringt ihm in den ersten Runden auf der Wiese das Spielen bei, ohne Erklärtexte. · Stimmung: warmherzig, klug, mit leisem Humor · Warum: Neue Spieler sollen schnell ins Spiel finden. Das ist eine der drei Grundlagen für eine kommerzielle Veröffentlichung (Steam): Einstieg, leichte erste Karte, Englisch. Bisher gibt es kein Tutorial, und die Schwierigkeit ist auf eine erfahrene Spielerin ausgelegt.

## Richtung (Figur)
Stimmungsbild: Stil "Gemalt und warm" (Design-System), Story-Welt Lindenreich wie auf der Weltkarte · Versionen: entschieden, siehe unten

## Entschieden (Mensch, 13.12.)
- Keine eigene Lernkarte: Das Tutorial läuft in den ersten Runden der Wiese.
- Die Wiese wird für alle leichter (leichte erste Karte). Wer es schwer mag, hat den Wiese-Albtraum, er bleibt unverändert.
- Erzählerin ist Alva in der Fassung von Codex: `docs/design/export/erzaehlerin/alva-freundlich.svg`. Alter Kastellan und kleine Cartoon-Porträts sind verworfen.
- Große gezeichnete Halbfigur mit Sprachbox, nur in Gesprächen. Hände sichtbar.
- Während laufender Wellen erscheint Alva nicht, auch nicht klein. Kein Umbau der Fähigkeiten-Knöpfe.

## Theme/Story
Der Spieler ist der neue Feldherr des Lindenreichs. Alva ist Kastellanin der Burg Lindenbach, kennt jede Mauer und jeden Kobold-Trick. Auf der Wiese zeigt sie dem neuen Feldherrn, wie man Türme stellt, während die Kobolde auf das Lindentor zulaufen. Danach begleitet sie ihn auf allen Karten.

## Spieler-Erlebnis
- Neuer Spieler: Er muss nichts lesen und versteht trotzdem sofort, was zu tun ist. Alva zeigt auf den nächsten Schritt.
- Später: Eine vertraute Figur kommentiert Story, neue Gegner und Siege. Das Spiel bekommt dadurch ein Gesicht.

## Umfang
- Dazu: Alva (drei Ausdrücke), Sprachbox, geführter Einstieg auf der Wiese, leichtere Wiese, Alva spricht die Story-Tafeln, einmalige "Momente", Spruch bei Sieg und Niederlage, Schalter im Menü zum Abschalten.
- Nicht dazu: Sprachausgabe, eine neue Karte, Änderung der Schwierigkeit anderer Karten und des Wiese-Albtraums.
- Bleibt: Spielfeld 20x14, freies Raster, Handy im Querformat, alle bestehenden Karten und Wellen.

## Details
- **Figur:** Alva, erwachsene junge Frau mit weichen Zügen, hochgeschlossen, familienfreundlich.
- **Sprache:** leicht mittelalterlich gefärbt ("Feldherr", "Ihr"), kurze Sätze, gut ins Englische übersetzbar.
- **Darstellung:** in Gesprächen große Halbfigur links mit breiter Sprachbox darunter. Ausdrücke: freundlich, besorgt, jubelnd.
- **Geführter Teil (Wiese):** 1. Bogenturm setzen, 2. Welle starten, 3. Turm ausbauen. Pfeil oder Leuchten zeigt auf den Schritt, alles andere ist so lange gesperrt. Danach spielt man normal weiter.
- **Wiese leichter:** Stärke legt der Spieltest des Menschen fest.
- **Momente:** je Spielstand nur einmal (neuer Gegnertyp, erster Boss, neue Turmsorte, Fähigkeit), immer zwischen den Wellen (z. B. Ankündigung vor der Welle), dazu immer Sieg und Niederlage. Im Menü abschaltbar.
- **Neue Gegner und Bosse (Mensch 13.12.):** Alva erklärt jeden neuen Gegnertyp und jeden Boss, bevor er zum ersten Mal kommt (zwischen den Wellen): in ein bis zwei Sätzen, was er kann und was gegen ihn hilft.
- **Story-Tafeln:** Alva erscheint nicht nur im Tutorial. Ist eine Karte geschafft und die Story geht weiter, kommt sie auf dem Startbildschirm (Weltkarte) mit dem nächsten Teil der Geschichte (Mensch 13.12.). Grundlage ist B-311d (Tafeln beim ersten Start eines Orts und nach dem ersten Sieg); Texte aus `src/world-story.js`, leicht umformuliert in ihre Stimme.
- **Texte:** alle neuen Texte von Anfang an in einer Textdatei statt fest im Code, als Vorbereitung für Englisch.

## Erfolg
- Ein neuer Spieler setzt in unter 30 Sekunden ohne Lesen seinen ersten Turm.
- Er gewinnt die Wiese beim ersten Versuch.
- Prüfung: Spieltest des Menschen mit einer fremden Person.
- Kleinste Version: Alva mit Sprachbox plus die drei geführten Schritte auf der Wiese. Momente und Story-Stimme kommen später.

## Offene Fragen
- Bestehende Spielstände: Vorschlag ist, die Führung nur zu zeigen, wenn die Wiese noch nie gewonnen wurde.

## Nächster Schritt
Geführter Einstieg auf der Wiese nach `docs/design/elemente/Overlay-Einstieg-Sprachbox.md` (Bauvorlage für die Sprachbox liegt vor). Figur mit drei Ausdrücken liegt in `docs/design/export/erzaehlerin/`; die Wiese ist leichter und hat 12 Wellen (PR #369, #371).
