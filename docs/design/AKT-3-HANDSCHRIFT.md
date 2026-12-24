# Handschrift Akt III "Die Alte Welt" (gilt für jede Karte des Akts)
Stand: 24.12.2026 · Status: in Erprobung an "Orogas klopft" (Mensch 24.12.: neun Entwürfe wirkten "wie Maps von einem anderen Spiel"; Diagnose und Vorschlag bestätigt)

**Maßstab:** Karawanenrast (`export/karawanenrast/`), dazu Straße der Riesen (`export/strasse-der-riesen/v1/`). Eine neue Karte liegt neben beiden und wirkt wie der nächste Ort derselben Reise. Eigen ist sie durch Landschaft, Tageszeit und Mechanik, nicht durch einen anderen Malstil.

**Gefühl:** Hier haben Riesen gewohnt, und wir sind winzig. Uralt, still, geheimnisvoll, warm.

## 0. Zuerst die Weltkarte (Mensch 24.12., geht allen anderen Regeln vor)
Die Spielkarte ist der Ort, den man auf der Insel antippt, nur von Nahem. **Wahrzeichen, Landschaft, Bodenfarbe und Steinfarbe kommen von der Weltkarte.** Gemeinsam für den Akt bleiben Strich, Licht, Wegbau, Ruhe und Ton (Abschnitte 1 bis 7).
Vorlagen: Ansicht mit Umgebung in `export/alte-welt/orte-ansicht/<ort>.jpg`, Wahrzeichen als SVG in `assets/welten/alte-welt/orte/<ort>.svg`.

| Ort | Wahrzeichen (muss groß im Bild sein) | Landschaft und Boden | Stein und Akzente |
|---|---|---|---|
| Runenhain | schwebende, kantige Runensteine im Halbkreis über dunkler Steinscheibe mit türkisem Lichtrand, großer Stein in der Mitte | graugrüner Hang mit Nebelbändern, Berg dahinter, dunkle Zypressen und runde Büsche am Rand | Petrol #567378/#739b95, Runen blassgelb #fff6a1, goldene Winkel #f2c14e, Türkis #64dcd0 |
| Orakel | steiles Halbrund aus Sitzreihen, oben fünf schlichte steinerne Zuschauer, unten rund gefasste Quelle mit türkisem Licht | kahler, graubeiger Fels zwischen drei Gipfeln, Sternbild darüber | Sand und Creme #f6e8cd/#c7ad88/#917868, Türkis #64dcd0, wenig Gold |
| Götterberg | Tempel mit petrolfarbener Kuppel und goldenen Flügeln, Lichttor in der Mitte, Riesentafel mit fünf besetzten Stühlen und dem leeren sechsten, lange Treppe | fliederfarbener, heller Fels über einem Wolkenband | Creme #f6e8cd, Gold #f2c14e, Petrol #50777a |

- Mehrere Karten eines Orts teilen Wahrzeichen, Boden und Stein. Sie unterscheiden sich durch Blickwinkel, Tageszeit und Mechanik.
- Die Tageszeit tönt die Ortsfarben, ersetzt sie aber nicht: Am Götterberg bleibt der Fels auch abends fliederfarben und wird nicht zu orangem Wüstensand.
- Widerspricht eine Idee der Weltkarte, entscheidet der Mensch.

## 1. Aufbau
- **Ein Riesending** beherrscht das Bild und wird vom Rand angeschnitten oder steckt im Boden. Es ist mindestens doppelt so hoch wie alles andere.
- Dazu höchstens **fünf bis sieben ruhige Bauten**, deutlich kleiner, in Gruppen und nicht gleichmäßig verteilt. Dazwischen weite, leere Landschaft (mindestens ein zusammenhängendes ruhiges Stück von etwa 5x4 Kacheln).
- Alles sieht aus, als stünde es seit Jahrhunderten dort: halb versunken, von Sand, Erde oder Gras angeweht, gebrochen. Nichts steht wie hingestellt.
- **Winzige Menschen als Maßstab:** rot-creme gestreifte Reisezelte, Krüge, kleine Leitern (wie Karawanenrast und Straße der Riesen).

## 2. Licht
- Eine tiefe, sichtbare oder klar spürbare Lichtquelle mit **einer** Richtung. Alle Bauten werfen lange, flache Schatten in dieselbe Richtung, auch über den Weg (Rezept `shadowPoly` in `karawanenrast/quelle/objekte.mjs`, Farbe #7a4472, Deckkraft 0,14 bis 0,32).
- Der Boden hat einen großen Farbverlauf aus weichen Flächen: warm zur Lichtquelle, violett auf der Gegenseite, immer auf der Bodenfarbe des Orts (Abschnitt 0). Kein Abdunkeln am Rand.

## 3. Boden
- Weite Landschaft mit langen, geschwungenen Geländelinien über das ganze Bild (Dünen, Kämme, Terrassen). Keine gleichmäßig gestreuten Büschel und Steinchen, keine einfarbige Fläche.
- Kräftige Farbe, soweit der Ort es zulässt (Runenhain und Götterberg sind auf der Weltkarte zarter): mittlere Sättigung des Bildes etwa 0,45 bis 0,6 (Karawanenrast 0,60, Straße der Riesen 0,49).

## 4. Weg
- Dunkler, eingetretener Erdweg in fünf Lagen: #46261a, #64361f, #80452a, #985734, Kiesel #b57648 (`karawanenrast/quelle/weg.mjs`, `scene.mjs`); in grüner Landschaft wie Straße der Riesen mit etwas mehr Steinen. Weiche, wellige Ränder, keine harte schwarze Kontur.
- Heller Steinweg nur, wenn der Ort daraus besteht (Versunkene Hallen).

## 5. Material und Schrift
- **Ein Stein** (außer der Ort hat in Abschnitt 0 einen eigenen, z. B. Petrol im Runenhain): #f6e8cd, Schatten #c7ad88 und #a78a86, Linien #7a5f66, Licht #fff6e0. Verwittert, mit Rissen. Bauten der Riesen sind immer aus diesem Stein, mit wenig Gold (#f2c14e) und Ton (#c9733a) als Akzent.
- **Eine Runenschrift:** die Glyphen aus `karawanenrast/quelle/objekte.mjs`, in Rostrot oder verwittertem Violett. Keine Mäander, Zierleisten oder neuen Zeichen. Zeichen der Götter nur an Mechanik-Bauteilen.
- Kontur #2b1a10, 3,2 px an großen Bauten, 2 bis 2,6 px an kleinen, im Inneren dünne Linien in #7a5f66. Runde, etwas ungelenke Formen, wenige Schattierungsstufen (Licht, Grund, Schatten).

## 5b. Gemeinsame Bausteine (Mensch 24.12.: Referenzen für Bäume, Mauern und alte Fliesen gibt es schon)
Diese Teile übernehmen und nur in Größe, Bruch und Licht anpassen, nicht neu erfinden. SdR = `export/strasse-der-riesen`.

| Teil | Quelle |
|---|---|
| Olivenbaum, Zypresse, Busch, Stein, Grasbüschel | SdR `v1/quelle/objekte.mjs`: `olive`, `zypresse`, `busch`, `stein`, `tuft` |
| Alte Fliesen (Mosaikreste, flach, bebaubar) | SdR `v1/quelle/scene.mjs`: `mosaik` |
| Olivenhain mit Trockenmauer | SdR `v2/quelle/objekte.mjs`: `hain` |
| Stehende und liegende Säule, Riesentreppe | SdR `v1/quelle/objekte.mjs`: `saeuleSteht`, `saeuleLiegt`, `treppe` |
| Tempelsockel, Bogen, Brunnen | SdR `v1/quelle/rand.mjs`: `tempel`, `bogen`, `brunnen` |
| Zelt, Krug, Leiter, Reisende | SdR `v1/quelle/objekte.mjs`: `zelt`, `amphore`, `leiter`, `reisender` |
| Runen, Dünen, lange Schatten, Steinhand | `export/karawanenrast/quelle/objekte.mjs`, `scene.mjs` |

Mosaikreste und Mauerstücke tauchen auf jeder Karte irgendwo auf, je nach Ort anders erhalten: Sie sind der rote Faden des Akts.

## 6. Ton
- Erhaben und ruhig. Höchstens **ein** kleines Versteck je Karte, das zur Welt gehört. Keine Alltagsgags, keine modernen Dinge, keine Gesichter auf Gegenständen, keine Schildchen-Optik.

## 7. Effekte
- Wenige, große, langsame Bewegungen (treibender Sand oder Staub, Licht, Tücher). Die Mechanik ist das Einzige, was laut sein darf.

## Abnahme
**Erstes Bild:** Ortsansicht der Weltkarte neben der neuen Szene. Frage: Erkennt man den Ort sofort wieder? Danach das zweite Bild:

Vergleichsbild: die neue Szene bei 1280x800 direkt neben Karawanenrast und Straße der Riesen, dazu alle drei stark verkleinert (320 px). Frage: Würde jemand die neue Karte als fremd herauspicken? Wenn ja, ist sie nicht fertig.
