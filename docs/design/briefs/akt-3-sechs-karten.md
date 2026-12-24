# Brief: Neun Karten für Runenhain, Orakel und Götterberg (Akt III)
Stand: 24.12.2026 · Status: vorschlag (Mensch 24.12.: Ideen gefallen, mehrere Karten pro Ort, alle neun Vorschläge gleichzeitig ausarbeiten lassen) · ergänzt `akt-3.md`, `akt-3-pruefung.md`, `akt-3-story.md`

Mensch wörtlich: "Die designer können auch frei hindernisse hinzufügen - wichtig ist dass es gut aussieht und auch effekte hat."
Welche davon ins Spiel kommen, wählt der Mensch nach den Entwürfen. Graue Wege zum Antippen: https://claude.ai/artifact/G5UReBXitaxnAnFnivcXDh

## Gilt für alle neun (im Auftrag auch "Gilt für alle sechs")
- **Richtung:** Stil "Gemalt und warm", antike Welt im Riesenmaß (`akt-3.md`, Leitidee) · Mut: mutig · Versionen: 1 je Karte · Farben: Grundstimmung fest (Tabelle), Ausarbeitung frei.
- **Fest:** Raster 20x14, Weg aus `docs/design/export/<ordner>/weg.json` (Bild `weg.png`), Ort und Größe des Mechanik-Bauteils, Lesbarkeit von Weg, Türmen und Gegnern.
- **Frei:** weitere Hindernisse (auch groß), Verschieben oder Weglassen der namenlosen Blöcke aus `weg.json`, Deko, Erzählendes, Rand, Effekte. Danach mindestens 140 freie Bauplätze (Mensch 25.12.).
- **Eingang nicht zu bequem** (Mensch 24.12. zu den Versunkenen Hallen: Bauen am Eingang reichte zum Sieg): auf den ersten etwa 6 Wegkacheln stehen beiderseits große Bauten, dort bleiben nur wenige Bauplätze.
- **Passt zur Insel:** Miniatur `assets/welten/alte-welt/orte/<ort>.svg` ist Pflichtvorlage für das Wahrzeichen (Form, Zustand, Größe). Die Karten eines Orts zeigen denselben Ort von einer anderen Seite.
- **Effekte sind Pflicht:** mindestens sechs lebendige Stimmungseffekte, dazu die Mechanik mit allen Zuständen (bereit, lädt, wirkt, Nachklang). Bei reduzierter Bewegung steht alles.
- **Nicht dazu:** neue Türme, Vignette, Verdunkeln am Rand, Fachwerk, Burgen, Laternen, Schrift in der Szene, Durchgangslinien auf dem Weg.
- Zahlen der Mechanik sind Platzhalter; Werte und Spiel-Logik entscheidet der Mensch im Spieltest.

## Die neun Karten
| Ordner | Karte | Ort (Miniatur) | Tageszeit und Farben | Wetter/Lebendiges |
|---|---|---|---|---|
| `windkreis` | Der Windkreis | Runenhain (`runenhain`) | früher Morgen, Mintgrün, Petrolstein, Runengold | Wind, Nebelfetzen, Blätter, wogendes Gras |
| `runentore` | Die Runentore | Runenhain (`runenhain`) | Morgenrot über einem Wolkenmeer, Rosa, Flieder, grün leuchtende Tore | schwebende Brocken, ziehende Wolken, schlafender Riese |
| `mondspiegel` | Der Mondspiegel | Orakel (`orakel`) | sternklare Nacht, Indigo und warmer Marmor, Silberlicht | Sternschnuppen, Mondstaub, Öllichter (anders als das Türkis der Versunkenen Hallen) |
| `drei-tore` | Drei Tore, eine Prophezeiung | Orakel (`orakel`) | Abenddämmerung, Terrakotta, Weinrot, türkise Quelle | Rauch aus der Quelle, Glut in den Toren, Raben |
| `pruefung-der-fuenf` | Die Prüfung der Fünf | Götterberg (`goetterberg`) | heller Tag über den Wolken, weißer Marmor, Gold, Himmelblau | je Gott ein eigener Platz mit eigenem Wetter |
| `orogas-klopft` | Orogas klopft | Götterberg (`goetterberg`) | letztes Abendlicht, Kupfer und Violett, goldenes Licht durch die Ritzen des Tors | Staub und Steinchen bei jedem Klopfen, Fahnen |
| `singende-steine` | Die singenden Steine | Runenhain (`runenhain`) | warmer Nachmittag im Blütenhain, Grün, Blütenweiß, Honiggold | Klangringe, Blütenblätter, Schmetterlinge, Lichtflecken |
| `echo` | Das Echo | Orakel (`orakel`) | heller Mittag, sonnengebleichter Sandstein, Himmelblau, Mohnrot | Schallwellen, Tauben, wehende Tücher, flirrendes Licht |
| `sechster-stuhl` | Der sechste Stuhl | Götterberg (`goetterberg`) | Festabend, Sternenhimmel und viele warme Feuerschalen, Nachtblau und Gold | Feuerschalen, Funken, dampfende Speisen, Sternbilder |

### Der Windkreis
- **Kern:** Anemor dreht den Wind, und die Horde läuft andersherum durch zwei Ringe um den großen Runenstein.
- **Weg:** zwei Fassungen. Wind A: außen oben, innen unten. Wind B: außen unten, innen oben. Ziel in der Mitte am Stein ([8,7]).
- **Mechanik-Bauteil:** Windstein [9..10, 6..8], sechs kleinere Steine im Kreis. Antippen dreht den Wind, danach lädt er neu. Manchmal dreht Anemor selbst, mit Ansage vor der Welle.
- **Sichtbar:** Auf der aktiven Hälfte strömt Wind über den Weg, die ruhende Hälfte bleibt als Weg erkennbar, wirkt aber still. Beim Drehen läuft ein Windstoß um beide Ringe, Runen springen nacheinander an.
- **Entschieden (Mensch 25.12., nach dem ersten Spielen):** Das Spiel dreht den Wind selbst, der Spieler nicht (sonst baut man nur eine Seite aus). Man muss beide Wege verteidigen. Ersetzt das Antippen oben.
- **Story:** Anemor ist verspielt, hat gewettet und mogelt gern.

### Die Runentore
- **Kern:** Drei schwebende Terrassen ohne Brücke; die Horde springt durch Runentore, und Ihr schickt eine Gruppe auf eine Ehrenrunde.
- **Weg:** drei Wegstücke in `weg.json` (Terrasse 1, 2, 3). Tore an [5,2] nach [8,3] und [12,11] nach [15,2]. Spalten 6 und 14 sind Abgrund. Der Umriss der Terrassen darf unregelmäßig sein, verlorene Kacheln zählen als Hindernis.
- **Mechanik-Bauteil:** Tor an [12,11]. Antippen, wenn es geladen ist: Die nächste Gruppe kommt wieder bei [8,3] heraus statt bei [15,2].
- **Sichtbar:** Gegner lösen sich im Tor in Runenlicht auf und setzen sich drüben zusammen; umgestelltes Tor hat eine andere Farbe und Drehrichtung.
- **Story:** Hinter den Wolken liegt ein Berg wie ein schlafender Riese (Orogas), der im Takt des Klopfens atmet.

### Der Mondspiegel
- **Kern:** Ein Mondstrahl aus der Quelle, den Ihr zu einem von fünf steinernen Zuschauern schwenkt.
- **Weg:** äußeres Halbrund hin, inneres zurück zur Quelle. Sitzreihen folgen den Bögen.
- **Mechanik-Bauteile:** Quelle mit Spiegel [9..10, 10..12]; Zuschauer [0..1, 9..10], [2..3, 1..2], [9..10, 3..4], [16..17, 1..2], [18..19, 9..10] (Lage fest). Der Strahl scheint dauerhaft; im Strahl sind Gegner langsamer und verletzlicher.
- **Sichtbar:** Der Strahl ist weich und durchscheinend und deckt nichts zu. Der angestrahlte Zuschauer hebt den Kopf, seine Augen leuchten; im Strahl erscheinen Schattenbilder der alten Geschichte (sechs am Tisch, ein Tor, das zugeht).
- **Story:** Selandra zeigt die Wahrheit über Orogas.

### Drei Tore, eine Prophezeiung
- **Kern:** Drei Eingänge wie Zerberus' drei Köpfe; Ihr verschließt je Welle einen.
- **Weg:** Eingänge links [0,2], oben [10,0], rechts [19,2]; alle treffen sich bei [10,6] und laufen gemeinsam zur Quelle [11..12, 9..10].
- **Mechanik-Bauteile:** drei Tore am Rand, je ein steinerner Hundekopf, dessen offenes Maul der Eingang ist (Kopf darf über Rand und Nachbarkacheln ragen, der Weg bleibt frei). Antippen schließt das Maul.
- **Sichtbar:** Die Quelle zeigt vor der Welle ein Bild der Gegner in Rauch und Wasser, dazu Lichtfäden zu den Toren, die sich öffnen. Geschlossenes Tor: Maul zu, Augen aus, Weg still.
- **Story:** Ein Orakel, das jeder fragen will und keiner aushält; Opfergaben, Schrifttafeln mit Runen, die fünf Zuschauer im Rand.

### Die Prüfung der Fünf
- **Kern:** Der Weg steigt an fünf Göttern vorbei zum Tempel. Jeder stört vier Wellen lang, danach hilft er Euch.
- **Weg:** unten links hinein, oben am Tempel [10..14, 0..1] ans Ziel.
- **Mechanik-Bauteile (Lage fest, darf größer werden):** Anemor [4..5, 11..12], Pyrrheus [9..10, 9..10], Chionea [14..15, 10..11], Selandra [13..14, 5..6], Brontar [2..3, 4..5]. Störung: Nebel, Hitze, Frost, blendendes Mondlicht, Blitz.
- **Sichtbar:** Götter als riesige lebendige Statuen, Aussehen nach `docs/design/export/sprecher/akt-3-entwurf/`, Farben nach ihrem Bereich. Drei Zustände: wartet (Stein), prüft (erwacht, sein Wetter wirkt), Freund (warmes Gold, antippbar, eigener Hilfseffekt je Gott).
- **Story:** Einer nach dem anderen gibt nach, Brontar zuletzt.

### Orogas klopft
- **Kern:** Hinter einem riesigen Tor mit fünf Riegeln klopft Orogas; sein Klopfen wirft die Horde aus dem Tritt.
- **Weg:** vom Tempel oben links hinab, Ziel ist das Tor [18..19, 3..9]. Die Horde will die Riegel wieder vorschieben.
- **Mechanik-Bauteil:** das Tor. Alle vier Wellen fällt ein Riegel (je einer in der Farbe eines Gottes), das Klopfen wird stärker. Antippen: ein großes Klopfen, danach lädt es neu.
- **Sichtbar:** Tor beult sich, Staub fällt, eine Welle läuft über den Boden, Gegner stolpern. Mit jedem Riegel geht das Tor weiter auf: erst Licht in den Ritzen, dann ein Auge, dann Finger um die Kante, am Ende das freundliche Gesicht (Aussehen nach dem Orogas-Porträt). Nie bedrohlich.
- **Entschieden (Mensch 25.12.):** Das Klopfen bleibt wie oben beschrieben, "mehr ein Gimmick"; keine Riegelträger, kein Klopfen von selbst. Damit die Karte nicht zu leicht wird (längster Weg des Akts, 54 Kacheln, 13 Kurven), sind die Gegner hier etwas schneller; der Spieler erfährt das vorher und muss das Klopfen ausnutzen. Umsetzung über das vorhandene `modifiers.enemySpeed`, Startwert Vorschlag 1,2 (Spieltest entscheidet), Hinweis in der Kartenbeschreibung.
- **Startwerte Klopfen (Vorschlag, ungetestet):** Stolpern 1 s, je Riegel länger bis 2 s; Reichweite halbes Feld bis ganze Karte; Ladezeit 30 s; Bosse ein Viertel der Zeit; Flieger unberührt; kein Schaden.
- **Story:** Das Klopfen aus dem ganzen Akt wird zur Hilfe. Der leere sechste Stuhl steht bereit.

### Die singenden Steine
- **Kern:** Sieben Runensteine am Weg; drei singen und stärken die Türme in ihrem Kreis, das Lied wandert.
- **Weg:** Schlangenweg von links nach oben rechts hinaus.
- **Mechanik-Bauteile (Lage fest, Reihenfolge = Wanderung):** Steine [3, 3..4], [8, 1..2], [4, 8..9], [7, 7..8], [11, 6..7], [15, 6..7], [15, 11..12]. Kreis etwa 2,6 Kacheln. Nach jeder Welle wandert das Lied einen Stein weiter; Antippen hält es bei diesem Stein fest, erneutes Antippen löst es.
- **Sichtbar:** still, singt (Rune leuchtet, Klangringe, zarter Bodenkreis), festgehalten (eigenes Zeichen), als Nächstes dran (leises Glimmen). Türme im Kreis bekommen einen kleinen Schein.
- **Story:** Die Runen sind Anemors alte Lieder; unter ihnen hört man das Klopfen.

### Das Echo
- **Kern:** Ein genau gespiegeltes Theater; jeder Turm schießt schwächer auch auf der anderen Seite.
- **Weg:** gemeinsamer Eingang oben Mitte [9..10, 0..2], zwei gespiegelte Wege, Ziel ist die Quelle [9..10, 11..13]. Spiegelachse zwischen Spalte 9 und 10.
- **Mechanik-Bauteil:** Bühne [9..10, 6..7] als Klangstein. Hindernisse müssen genau gespiegelt liegen (Kachel [s, z] und [19-s, z]), sonst geht das Echo nicht auf. Die Malerei darf sich links und rechts in Einzelheiten unterscheiden.
- **Sichtbar:** Beim Schuss läuft eine Schallwelle zur Bühne und kommt auf der anderen Seite als durchscheinender Schuss an; beim Bauen erscheint drüben ein durchscheinender Turm-Umriss auf der Spiegelkachel (sie bleibt bebaubar).
- **Story:** In diesem Theater hört man jedes Flüstern, deshalb konnten die Götter ihr Geheimnis hier nie besprechen.

### Der sechste Stuhl
- **Kern:** Die Horde läuft um die Tafel der Götter und will auf den leeren Stuhl; Eure Türme nehmen Platz.
- **Weg:** links oben hinein, einmal außen herum, Ziel am Kopf der Tafel [5,7].
- **Mechanik-Bauteile (Lage fest):** Tafel [6..13, 6..8]. Sechs Stühle als Bauplätze, je eine Kachel: [7,5] Anemor/Pfeilturm, [10,5] Pyrrheus/Kanone, [13,5] Chionea/Frostturm, [7,9] Selandra/Scharfschütze, [10,9] Brontar/Blitzturm, [13,9] leer/jeder Turm. Lehnen und Sockel dürfen über die Kachel ragen, wenn die Kachel erkennbar bebaubar bleibt. Der passende Turm auf dem Stuhl reicht weiter.
- **Sichtbar:** Stuhl frei, passender Turm sitzt (Stuhl leuchtet in der Farbe des Gottes, Effekt des Gottes), falscher Turm (bleibt matt). Der sechste Stuhl ist größer und staubig und strahlt am Ende.
- **Story:** Am Ende räumt Ihr Euren Turm weg, und Orogas setzt sich.

## Erfolg
- Jede Karte ist auf den ersten Blick ein eigener Ort, auch am Handy (844x390), und sofort Akt III.
- Ohne Erklärung ist klar, was man antippen kann und was dann passiert.
- Keine zwei der neun lassen sich verwechseln.

## Offene Fragen
- Welche und wie viele Karten je Ort ins Spiel kommen, Reihenfolge auf der Insel, Story-Tafeln für die zusätzlichen Karten.
- Alle Werte; ob Harpyien beim Windkreis abkürzen.
- Spielbarkeit der Wege: bisher nur als graues Bild, noch nicht im Spiel getestet.

## Nächster Schritt
Neun designer gleichzeitig (Variante 1), Durchsicht durch den Menschen, danach Einbau je Karte auf dem Testserver.
