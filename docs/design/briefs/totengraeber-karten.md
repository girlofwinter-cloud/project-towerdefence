# Brief: Totengräber auf mehr Karten
Stand: 2026-12-19 · Status: vorschlag

## Kern
Der Totengräber (`digger`) kommt auf Bergwerk, Eiswelt, Vulkan und Piraten/Erntefest vor, jede Karte mit eigener gemalter Grabstelle im Karten-Thema · Stimmung: gleiche Gefahr, neue Welt · Warum: Er gräbt bisher nur auf dem Friedhof (`NEW_ENEMY_WAVES.digger.maps`); der Klagegeist läuft seit PR #424 auf allen Karten außer der Wiese.

## Richtung (nur Optik)
Stimmungsbild: bestehende Karten-Optik je Karte (Bergwerk Schutt, Eiswelt Schnee, Vulkan Asche, Piraten Schatzkiste, Erntefest Maulwurfshügel) · Tageszeit/Licht: wie die Karte · Mut: Standard · Farben: aus der Karte · Versionen: 1

## Theme/Story
Jede Karte deutet die Grabstelle in ihrer Welt: Was dort vergraben liegt, ist aus der Karte erzählt (Zwerge verschüttet, im Eis eingefroren, Vulkanasche, Piratenschatz, Maulwurf auf dem Feld). Der designer darf das dazudesignen.

## Spieler-Erlebnis
- Gleiche Entscheidung wie auf dem Friedhof: Totengräber vor dem Hügel erwischen, sonst steigen 3 Skelette auf. Neu ist der Ort auf jeder Karte.

## Umfang
- Dazu: gemalte Grabstelle je Karte (2 bis 3 Stellen neben dem Weg), `graveMounds` als allgemeiner Name, Karten in `NEW_ENEMY_WAVES.digger.maps`, Einbau in Albtraum-Fassungen mit Albtraum-Look (Annahme).
- Nicht dazu: neue Gegnertypen, neue Totengräber-Figur, Balancing-Tests.
- Bleibt: Figur unverändert, immer 3 Skelette, Regel (2 s graben, `digCount` 3), Friedhof wie bisher, Spielfeld 20x14.

## Details
- Dosierung wie auf dem Friedhof (ab Welle 7, bis 3 je Welle); nichts im Voraus gemessen, Spieltest des Menschen entscheidet.
- Lieferung: alle vier Karten in einem Durchlauf (designer: Grabstellen und Platzierung als Bauvorlage; developer: Einbau; nur Testserver).
- Hügel liegen neben dem Weg und kosten keine Bauplätze.

## Erfolg
- Auf jeder der vier Karten sind die Grabstellen auf den ersten Blick als Teil der Karte lesbar (1280x800 und 844x390).
- Totengräber hält an, gräbt, Skelette steigen aus der jeweiligen Stelle auf (Test in Node).
- Kleinste Version: eine Karte (Bergwerk) mit Mechanik und Optik.

## Offene Fragen
- Hügel und Bauplätze: falls eine Stelle einen Bauplatz kostet, entscheidet der Mensch.
- Passen Skelette auf Eis und Vulkan? Zeigt der Spieltest.
- Albtraum-Look der Stellen.

## Nächster Schritt
`/design` mit diesem Brief, danach Einbau durch den developer (nur Testserver).
