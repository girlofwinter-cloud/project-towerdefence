# Designer-Paket (Vorbereitung vor jedem designer-Auftrag)

Zweck: Der designer ist der teuerste Schritt. Alles, was sich vorher klären, messen oder wiederverwenden lässt, steht im Paket, damit er **in einer Runde fertig** liefert. Der Orchestrator stellt das Paket zusammen (billig, per `grep`/Skript) und prüft das Ergebnis mit denselben Kriterien. Gilt für jede neue Karte, jedes Thema, jeden Skin-Satz.

## Pflichtinhalt (der Auftrag nennt jeden Punkt, der designer fragt nicht nach)
1. **Brief** (Pfad) und die Identität in einem Satz; **Theme/Story** (Pflicht, der designer darf Erzählendes dazudesignen); Tageszeit und Stimmung wörtlich.
2. **Fester Rahmen aus dem Spiel, nicht verhandelbar:** Raster 20x14, Weg als Kachelliste plus Rasterbild (`node tools/raster-weg.mjs`), Bauplätze, Hindernisse mit Ort, Start und Ziel; Außenrand 2560x1440 mitentwerfen; Handy 844x390. Der Weg liegt fest (grauer Weg, freigegeben), der designer malt darum herum.
3. **Palette vorab entschieden:** je Karte 6 bis 8 Farben (Boden, Weg, Wasser/Schnee, Licht, Schatten, Kontur `ink`), aus Tokens plus Farbvorschau (`tools/farbvorschau.mjs`). Der Mensch sieht sie vorher, am besten schon im `/grillme` (Abschnitt "Richtung"), nicht erst im Entwurf.
4. **Lichtquellen und Bewegung vorab:** Liste der sichtbaren Lichter und Animationen (nur das, was `render` danach animiert), Verbote (kein Flächenlicht, keine Vignette).
5. **Wiederverwendungsliste:** aus `docs/design/INDEX.md` die Teile, die genutzt werden **müssen** (IDs), und die Liste dessen, was neu gemalt wird. Alles andere ist verboten (kein stilles Neuzeichnen).
6. **Maßstab:** 2 bis 3 lokale Referenzbilder nach `docs/design/karten-referenz/STILREGELN.md` mit Pfad und Aufgabe (Weg, Material, Licht oder Detaildichte). Für eine bestehende Karte gehört ein aktueller Spiel-Screenshot des betroffenen Modus dazu. Bei einer neuen Karte nimm Lindenbach als Grundmaßstab und ergänze die passende Themenreferenz aus dem Index. Nenne außerdem den lokalen Export und je wiederverwendetem Teil die konkrete Quelldatei oder den Prop-Namen.
7. **Anker und Maße für Skins:** Tabelle je Gegnertyp (Anker, Größe, Zeichenfläche), erzeugt aus dem Baukasten (B-300), nicht vom designer erfunden.
8. **Abnahmeliste mit messbaren Punkten** (Checkliste unten); der designer prüft sie selbst, bevor er meldet.
9. **Variante im Auftrag:** jeder Auftrag nennt, welche Variante er baut (GESCHMACK §6): Variante 1 nach Brief, aber mutig und kreativ (Standard), Variante 2 frei und mutig von einem zweiten designer (nur wenn der Mensch sie wollte). Für Variante 2 nennt der Auftrag nur, was **fest** bleibt (Weg/Raster, Spiel-Logik, Lesbarkeit); alles andere ist frei.
10. **Liefer-Format:** eine Szene-SVG plus `-motion.json` je Version (einzige Quelle, die Fläche bindet sie ein) plus eine Skin-SVG; Ziel, Dateinamen, Kürzungen im Bericht (höchstens 30 Zeilen).

## Kartenstil aus der Vorlage übernehmen

Der designer öffnet die Referenzbilder vor dem Zeichnen und übernimmt passende Formen aus dem Export oder aus `src/props.js`. Für neue Formen nennt er das konkrete Vorbild für Außenkontur, Perspektive, Bodenschatten und Material. Im Lindenbach-Export zeigt `wiese-v1-quelle/boden.mjs` den Weg und die Bodenflächen, `wiese-v1-quelle/objekte.mjs` zeigt Bauten und Deko. Erntefest B zeigt mit `zangenangriff-b-quelle/lib-b.mjs` unter anderem den unregelmäßigen Pfadrand und wiederverwendete Props. Palette, Motiv und Szenenaufbau folgen dem Brief.

## Abnahme-Checkliste (messbar, vom designer vor der Meldung abgehakt, vom Orchestrator stichprobenartig gegengeprüft)
- Karte und Referenz bei gleicher Anzeigegröße nebeneinander ansehen. Bei 1280 und 844 Breite Weg, einen typischen Bau und eine Randgruppe vergleichen: Kontur auf beiden Wegkanten, Form und Material der Bauten, Fußpunkt und Bodenschatten, Detaildichte und freie Bauflächen. Vergleichsbilder im Bericht verlinken und sichtbare Abweichungen vor Abgabe korrigieren.
- Türme, Gegner, Balken, Reichweiten bleiben auf jedem Bauplatz hell und lesbar (Screenshot mit Platzhaltern auf allen Wegkacheln).
- **Turmprobe bei großen Bauten im Feld:** Bauten mindestens zwei Kacheln tief anlegen und belegte Kacheln angeben. Screenshot mit Raster und echten Türmen aus dem Spiel um jeden Bau, auch auf freien Kacheln in der Reihe darunter. Ein Turm ist ungefähr eine Kachel breit und bis zu 1,8 Kacheln hoch. Der Bau bleibt erkennbar. Bei Überdeckung die betroffenen Kacheln und die Zahl verbleibender Bauplätze im Bericht angeben.
- Kein Abdunkeln am Rand; Außenrand bei 1280/1920/2560/844 gesehen, sparsam.
- Nur Teile aus der Wiederverwendungsliste plus die genannten neuen; jedes neue Teil mit Namen im Bericht.
- Keine Lineal-Formen: Bauten und Deko gemalt (Kurven, schiefe Kanten).
- Skins: jeder Aufsatz sitzt am Anker, Gegner bleibt in Größe und Lesbarkeit gleich.
- Zeichnung gibt keine Logik vor: Kachelformen folgen der Zeichnung nicht, der Weg bleibt fest.

## Wer macht was (billig zuerst)
Orchestrator: Paket, Farbvorschau, Wiederverwendungsliste per `grep` im Index. developer: grauer Weg und Baukasten vor dem designer. designer: nur das, was nur er kann, in einer Runde. Runden nach `GESCHMACK.md` §6; Fehler stehen dann als Liste (Punkt, Ort, Soll), kein „sieht nicht gut aus".
