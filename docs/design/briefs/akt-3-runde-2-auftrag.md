# Auftrag Runde 2: die sieben übrigen Karten für Akt III
Stand: 25.12.2026 · Status: freigegeben (Mensch 25.12.: "überarbeitung von den restlichen maps mit den neuen anmerkungen", Start 03:51) · Vorbilder: Windkreis (`export/windkreis/r3/`) und Orogas klopft (`export/orogas-klopft/r3/`), beide abgenommen

## Warum
Mensch zu Runde 1: "dann fehlt mir irgendwie was authentische, das was sich durchzieht. ich habe das gefühl ich schaue mir maps an von einem anderen spiel" · "die maps sollten sich orientieren wie es auf der weltkarte aussieht" · zum Windkreis: "karte soll mystisch aussehen, wundersam, nebeleffekte, glitzern helfen".

## Für alle
- **Zuerst lesen und ansehen:** `docs/design/AKT-3-HANDSCHRIFT.md` (verbindlich, Abschnitt 0 Weltkarte geht vor allem), Ortsansicht `export/alte-welt/orte-ansicht/<ort>.jpg`, Wahrzeichen `assets/welten/alte-welt/orte/<ort>.svg`, Vorschau und `quelle/` der beiden Vorbilder, dann der Abschnitt der Karte in `akt-3-sechs-karten.md`. Runde 1 nur als Ideensammlung, nicht als Grundlage der Szene.
- **Bleibt:** Weg aus `weg.json`, Kern und Bauteile der Mechanik, Story.
- **Neu zeichnen:** Ort der Weltkarte von Nahem. Ein Riesending, wenige ruhige Bauten, Erdweg, gemeinsamer Stein und gemeinsame Bausteine, eine Lichtrichtung.
- **Wundersam:** Nebel oder Dunst in weichen Schichten, Glitzern in Gruppen und Bahnen, Licht, das von den Wahrzeichen auf Boden und Kanten fällt, ein großer Moment, wenn die Mechanik wirkt. Weg, Gegner und Türme bleiben klar lesbar, auch bei 844.
- **Gleicher Ort, andere Karte:** Tageszeit und Blickwinkel unterscheiden Karten eines Orts deutlich, die Ortsfarben bleiben.
- **Fehler der letzten Runden vermeiden:** Lichtstreifen oder Farbflächen mit harten Enden, Wind oder Wellen, die wie Blitze oder Risse aussehen, grauer Betonweg, Zeichen, die wie Buchstaben wirken, Konturen quer über Bäume, zweimal dasselbe Bauteil, Wahrzeichen bei 1280 abgeschnitten, Gesichter auf Gegenständen, Alltagsgags, Comicfiguren statt Götter (Porträts beachten), gleichmäßig gestreute Büschel und Blümchen.
- **Nicht zu einfach (Mensch 25.12.: "die maps sollen nicht zu einfach werden, hindernisse schon einsetzen"):** Hindernisse gezielt gegen die besten Bauplätze setzen, nicht nur an den Rand. Große Bauten stehen in den Innenseiten der Kurven und Schleifen und dort, wo ein Turm zwei Wegstücke zugleich träfe; möglichst die Hälfte dieser Plätze ist gesperrt. Die ersten etwa 6 Wegkacheln haben beiderseits fast keinen Bauplatz. **Mindestens 140 freie Bauplätze (Mensch 25.12.), Ziel 140 bis 150.** Schwer wird die Karte also durch die Lage der Hindernisse, nicht durch ihre Menge: Gesperrt werden starke Plätze an Kurven und zwischen zwei Wegstücken, frei bleiben eher Plätze mit wenig Weg in Reichweite. Trotzdem bleiben an jedem Wegabschnitt ein paar Plätze, damit man überall etwas entscheiden kann. Im Bericht: freie Plätze gesamt, freie Plätze direkt am Weg, die fünf stärksten verbliebenen Plätze. Ausnahme Echo: Hindernisse genau gespiegelt.
- **Freiheit:** Welche Bauten das sind und wie sie aussehen, bestimmst Du frei, keins auf dem Weg. Eigene, bessere Ideen sind ausdrücklich erwünscht, ebenso ein Versteck, das zur Welt gehört.
- **Mechanik mitdenken (Lehre aus dem Windkreis):** Kurz im Bericht: Was entscheidet der Spieler wirklich, und gibt es eine immer beste Wahl? Nur melden, nicht ändern.

## Liefern (Ordner `<ordner>-r2`)
`<ordner>-scene.svg`, `-motion.json`, `-positions.json`, `figures/`, `quelle/`, `hindernisse.json`, `vorlagen/Karte-<Name>.md`, `turm-probe.png`, `gegner-probe.png`, `mechanik.png`, `vorschau-1280.png`, `vorschau-1920.png`, `vorschau-2560.png`, `vorschau-844.png`, dazu:
- `vergleich-ort.png`: Ortsansicht links, neue Karte rechts
- `vergleich.png`: Karawanenrast, neue Karte, Windkreis, Orogas klopft, gleich gerendert
- Zeichenzeit je Bild; neue private Fläche "Akt III: <Kartenname> (Runde 2)" mit laufenden Gegnern und bedienbarer Mechanik, alte Fläche nicht ändern

**Reihenfolge:** erst Boden, Licht, Weg, Wahrzeichen; `vergleich-ort.png` ehrlich ansehen: Erkennt man den Ort sofort? Dann Bauten, Stimmung, Mechanik, Proben, Fläche.
Richtwert 280.000 Tokens, eine Runde. Höchstens ein Browser zurzeit, eigene Prozesse beenden, Prüfskripte unter einer Minute, kein git. Bericht höchstens 25 Zeilen mit ehrlichen Restschwächen.

## Je Karte
| Welle | Ordner | Ort | Richtung |
|---|---|---|---|
| 1 | `runentore` | Runenhain | Derselbe graugrüne Hang, aber zerrissen: drei Bergterrassen des Runenhains über dem Nebelmeer. Die Runentore sind aus den kantigen Petrolsteinen der Weltkarte (Paar mit türkisem Licht dazwischen), kein bonbonrosa Himmel. Erstes Morgenlicht, ferner Berg wie ein schlafender Riese (Orogas) nur als Bergform. Unterschied zum Windkreis: Höhe, Abgrund, Wolken |
| 1 | `mondspiegel` | Orakel | Das steile Halbrund im kahlen Fels mit den fünf schlichten Steinfiguren und der türkisen Quelle. Mondnacht, aber Sand und Creme bleiben erkennbar, kein einheitliches Violett. Sternbild der Weltkarte am Himmel. Mondstrahl weich, mit Staub. Keine Theatermasken und Bühnentechnik |
| 1 | `drei-tore` | Orakel | Dämmerung am Fuß des Halbrunds: graubeiger Fels, türkise Quelle in der Mitte, Sitzreihen und Zuschauer im Rand. Zerberus als drei uralte, in den Fels gehauene Hundeköpfe, deren Mäuler die Eingänge sind; Glut in den Augen. Keine rote Erde, keine bunten Halsbänder |
| 1 | `pruefung-der-fuenf` | Götterberg | Heller Tag auf dem fliederfarbenen Berg über Wolken, der Tempel groß oben. Fünf Götterstatuen aus dem Cremestein der Weltkarte, würdevoll nach den Porträts, erwachen einer nach dem anderen; ihr Wetter liegt als zarter Schleier um sie. Orogas klopft ist Abend, diese Karte ist Tag |
| 2 | `singende-steine` | Runenhain | Warmer Nachmittag im Hain, Hang und Petrolsteine wie auf der Weltkarte, dichte Zypressen und runde Büsche. Die sieben Steine schweben und klingen durch Licht, Runen und Klangringe, ohne Gesichter, Leier und Schildkröte. Pollen und Lichtflecken statt Nebelmeer |
| 2 | `echo` | Orakel | Heller Mittag im Orakel, das ganze Halbrund gespiegelt im Bild statt nur am Rand. Hindernisse exakt gespiegelt. Schallwellen als weiche Lichtringe. Eine Hälfte unversehrt, die andere verfallen; keine lachenden Köpfe |
| 2 | `sechster-stuhl` | Götterberg | Die Riesentafel der Weltkarte von Nahem: Cremestein, fünf Stühle in Götterfarben, der leere sechste. Festabend auf dem fliederfarbenen Fels vor dem Tempel, Feuerschalen und Sterne, Wolken ringsum. Ruhige, erhabene Tafel; kein Kerzenberg, kein Gegnergewimmel, kein durchgehendes Nachtblau |
