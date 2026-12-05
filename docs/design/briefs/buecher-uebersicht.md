# Brief: Bücher-Übersicht im Startmenü
Stand: 05.12.2026 · Status: freigegeben

## Kern
Das Startmenü zeigt alle Karten auf einen Blick, geordnet in Kapitel-Bücher. Ein Klick auf ein Buch öffnet das heutige Kartenblatt (B-253) nur mit den Karten dieses Buchs. · Stimmung: gemütlicher Holztisch mit Büchern · Warum: Mit 8 Karten verliert man im einen Buch mit Reitern den Überblick, neue Karten sollen sichtbar sein.

## Spieler-Erlebnis
- Sofort sehen: alle Kapitel, ihre Karten und die eigenen Sterne.
- Die Reihenfolge der Kapitel zeigt, wo man anfängt (Einstieg, Mittel, Schwer/Besonderes).

## Umfang
- Dazu: Regal-Ansicht vor dem Kartenblatt; Zurück-Knopf im Kartenblatt zum Regal; Zuordnung der Karten zu Büchern.
- Nicht dazu: Freischalten von Büchern (alles bleibt offen, `ALL_MAPS_OPEN`); Moduswahl im Regal; eigenes Albtraum-Buch.
- Bleibt: Kartenblatt (B-253) mit Reitern, Goldknopf „Spielen“, Tastatur-Bedienung; Normal, Albtraum und Endlos wählt man weiter im Buch; Handy quer ohne Scrollen; Design-System „Gemalt und warm“.
- Entfällt: Blätterleisten ab 7 Karten aus B-253 (die Bücher lösen das).

## Details
- Gruppierung: Kapitel nach Fortschritt, 3 bis 4 Karten je Buch; ist ein Buch voll, beginnt ein neues.
  - Kapitel 1: Wiese, Eiswelt, Vulkan
  - Kapitel 2: Nachtfriedhof, Zwei Fronten, Zangenangriff
  - Kapitel 3: Grand-Prix-Ring, Zwergenmine (früher Bergwerk; neue Karten kommen hier dazu)
  - Reihenfolge der Karten im Buch wie hier (Mensch 05.12.); weicht von der heutigen MAP_ORDER ab.
- Optik: Bücher liegen nebeneinander auf Holz, Deckel sichtbar, je Buch eine eigene Farbe; unter jedem Buch die Kartennamen mit Sternen bzw. Medaille.
- Klick auf Buch: Kartenblatt mit den Karten dieses Buchs, erste Karte gewählt. Klick auf Kartennamen: Kartenblatt mit dieser Karte gewählt. Gestartet wird wie heute erst mit „Spielen“.
- Einstieg: nach dem Laden das Regal; nach einer Partie das Buch der gespielten Karte.

## Erfolg
- Alle 8 Karten mit Sternen auf einem Bildschirm sichtbar: Desktop 1280x800, Handy 844x390 und 667x375, ohne Scrollen, Titel nicht abgeschnitten.
- Von jeder Karte höchstens 2 Klicks bis „Spielen“.
- Kleinste Version: Regal vor dem bestehenden Kartenblatt, sonst nichts geändert.

## Offene Fragen
- Regal im Albtraum-Look (dunkel wie B-191?) bzw. wenn man aus einer Albtraum-Partie zurückkommt.

## Entscheidung (05.12.)
- Zielbild: Variante B „Regal mit Lesezeichen“ (https://claude.ai/artifact/Uh2YkNuN4ssmcECnhdtD4J); Variante A (Bücher liegend, https://claude.ai/artifact/8XK8QLPycQnvWX4tWsc3qv) verworfen.
- Kapiteltitel: 1 „Aufbruch“, 2 „Umzingelt“, 3 „Wunderwerke“.
- Aufgeschlagenes Buch im Atlas-Look (nur Karten des Kapitels) ersetzt das Kartenblatt im Aussehen.
- Moduswahl wandert ins Regal: Umschalter Normal | Albtraum (Endlos ausgegraut); Albtraum zeigt Regal und Buch dunkel. Ersetzt „Moduswahl im Buch“ oben.
- Bauvorlage: `docs/design/elemente/Start-Buecherregal.md`.

## Nächster Schritt
B-284 im Backlog (freigegeben 05.12.). Vor dem Bau neue Tokens ins Design-System, dann Pipeline.
