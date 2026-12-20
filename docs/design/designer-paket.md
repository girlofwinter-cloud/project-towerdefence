# Designer-Paket (Vorbereitung vor jedem designer-Auftrag)

Zweck: Der designer ist der teuerste Schritt. Alles, was sich vorher klären, messen oder wiederverwenden lässt, steht im Paket, damit er **in einer Runde fertig** liefert. Der Orchestrator stellt das Paket zusammen (billig, per `grep`/Skript) und prüft das Ergebnis mit denselben Kriterien. Gilt für jede neue Karte, jedes Thema, jeden Skin-Satz.

## Pflichtinhalt (der Auftrag nennt jeden Punkt, der designer fragt nicht nach)
1. **Brief** (Pfad) und die Identität in einem Satz; **Theme/Story** (Pflicht, der designer darf Erzählendes dazudesignen); Tageszeit und Stimmung wörtlich.
2. **Fester Rahmen aus dem Spiel, nicht verhandelbar:** Raster 20x14, Weg als Kachelliste plus Rasterbild (`node tools/raster-weg.mjs`), Bauplätze, Hindernisse mit Ort, Start und Ziel; Außenrand 2560x1440 mitentwerfen; Handy 844x390. Der Weg liegt fest (grauer Weg, freigegeben), der designer malt darum herum.
3. **Palette vorab entschieden:** je Karte 6 bis 8 Farben (Boden, Weg, Wasser/Schnee, Licht, Schatten, Kontur `ink`), aus Tokens plus Farbvorschau (`tools/farbvorschau.mjs`). Der Mensch sieht sie vorher, am besten schon im `/grillme` (Abschnitt "Richtung"), nicht erst im Entwurf.
4. **Lichtquellen und Bewegung vorab:** Liste der sichtbaren Lichter und Animationen (nur das, was `render` danach animiert), Verbote (kein Flächenlicht, keine Vignette).
5. **Wiederverwendungsliste:** aus `docs/design/INDEX.md` die Teile, die genutzt werden **müssen** (IDs), und die Liste dessen, was neu gemalt wird. Alles andere ist verboten (kein stilles Neuzeichnen).
6. **Maßstab:** 2 bis 3 aktuelle Bildreferenzen aus [GESCHMACK §11](GESCHMACK.md#11-aktuelle-bildreferenzen-für-karten-und-weltkarte-20122026) mit Dateipfad und dem jeweils zu übernehmenden Gestaltungsmerkmal. Für Weltkarten den aktuellen Spielstand auf Desktop und Handy heranziehen.
7. **Anker und Maße für Skins:** Tabelle je Gegnertyp (Anker, Größe, Zeichenfläche), erzeugt aus dem Baukasten (B-300), nicht vom designer erfunden.
8. **Abnahmeliste mit messbaren Punkten** (Checkliste unten); der designer prüft sie selbst, bevor er meldet.
9. **Variante im Auftrag:** jeder Auftrag nennt, welche Variante er baut (GESCHMACK §6): Variante 1 nach Brief, aber mutig und kreativ (Standard), Variante 2 frei und mutig von einem zweiten designer (nur wenn der Mensch sie wollte). Für Variante 2 nennt der Auftrag nur, was **fest** bleibt (Weg/Raster, Spiel-Logik, Lesbarkeit); alles andere ist frei.
10. **Liefer-Format:** eine Szene-SVG plus `-motion.json` je Version (einzige Quelle, die Fläche bindet sie ein) plus eine Skin-SVG; Ziel, Dateinamen, Kürzungen im Bericht (höchstens 30 Zeilen).

## Abnahme-Checkliste (messbar, vom designer vor der Meldung abgehakt, vom Orchestrator stichprobenartig gegengeprüft)
- Türme, Gegner, Balken, Reichweiten bleiben auf jedem Bauplatz hell und lesbar (Screenshot mit Platzhaltern auf allen Wegkacheln).
- Kein Abdunkeln am Rand; Außenrand bei 1280/1920/2560/844 gesehen, sparsam.
- Nur Teile aus der Wiederverwendungsliste plus die genannten neuen; jedes neue Teil mit Namen im Bericht.
- Keine Lineal-Formen: Bauten und Deko gemalt (Kurven, schiefe Kanten).
- Skins: jeder Aufsatz sitzt am Anker, Gegner bleibt in Größe und Lesbarkeit gleich.
- Zeichnung gibt keine Logik vor: Kachelformen folgen der Zeichnung nicht, der Weg bleibt fest.

## Tokenvorgabe für Kartenentwürfe

- **200.000 Tokens pro fertiger Variante** als Richtwert. Zwei Varianten ergeben ein Planungsbudget von **400.000 Tokens**. Frische Eingabe und Ausgabe zählen zusammen. Gecachte Eingabe separat erfassen. Der Orchestrator nennt den Richtwert vor dem Start im Auftrag.
- **Bei 150.000 Tokens** prüft der Orchestrator, ob Szene und Hauptanimationen stehen und welche Arbeiten bis zur Abnahme fehlen.
- **Bei absehbar mehr als 250.000 Tokens** meldet der Orchestrator vor der nächsten größeren Überarbeitung, was noch fehlt und weshalb sich der Mehraufwand lohnt. Die Schwelle dient der Meldung. Konzept, Animationen und Sichtprüfung gehören zur Abnahme.

## Kontext und Sichtprüfung

- Jeden Designer mit einem frischen Kontext starten. Der Auftrag enthält den bestätigten Brief, das Wegbild, die passenden Referenzen, die Abnahmekriterien und die jüngsten Korrekturen des Menschen. Für eine freie Variante gelten die vereinbarten Leitplanken. Szene und Bewegung bleiben Gestaltungsaufgaben des jeweiligen Designers.
- Alle vorgesehenen Ansichten rendern. Für den Vergleich im Modellkontext die Bilder auf einem Kontaktbogen bündeln. Tore, Weganschlüsse und Lesbarkeit zusätzlich in Originalgröße prüfen. Das private Design Studio zeigt weiterhin das Kartenkonzept und die vollständige animierte Vorschau.
- Die nächste Karte gegen die Salzterrassen messen. Frische Eingabe, gecachte Eingabe und Ausgabe pro Designer-Lauf getrennt erfassen. Ausgangswerte aus den Codex-Sitzungsprotokollen vom 13.12.2026.

| Variante | Frische Eingabe | Gecachte Eingabe | Ausgabe |
|---|---:|---:|---:|
| Die letzte Salzernte | 246.150 | 8.776.704 | 42.342 |
| Windsaline | 131.076 | 7.042.944 | 44.484 |

## Wer macht was (billig zuerst)
Orchestrator: Paket, Farbvorschau, Wiederverwendungsliste per `grep` im Index. developer: grauer Weg und Baukasten vor dem designer. designer: nur das, was nur er kann, in einer Runde. Runden nach `GESCHMACK.md` §6; Fehler stehen dann als Liste (Punkt, Ort, Soll), kein „sieht nicht gut aus".
