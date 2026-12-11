# Brief: Zangenangriff als Erntefest-Dorf (Neu malen mit Theme)
Stand: 2026-12-11 · Status: vorschlag

## Kern
Zangenangriff wird komplett neu gemalt, Qualität wie Küstenwache und Weihnachtsdorf. Ein Herbstdorf feiert sein Erntefest, mitten im Fest brechen Monster aus zwei Richtungen ein (die Zange). · Stimmung: gemalt, warm, goldener Nachmittag · Warum: Die Karte ist nur Weg mit Anfang und Ende; sie braucht Welt und Geschichte.

## Theme/Story (Pflicht für jede neue Karte)
Fest mitten im Angriff: Tische mit Essen, Girlanden, Laternen, Musikanten, Heuwagen, Kürbisse, Erntekranz. Dorfbewohner flüchten oder helfen sichtbar. Obere Seite (schneller Schwarm) und untere Seite (schwere Kolonne) kommen aus unterschiedlichem Gelände. Der designer darf erzählende Elemente selbst dazudesignen.

## Richtung
Stimmungsbild: Küstenwache (Tag, gemalt) und Weihnachtsdorf (Dorf, Erzählung) · Licht: goldener Nachmittag, kein Flächenlicht, Laternen nur Deko · Mut: A zurückhaltend, B mutig · Weg: unverändert (`fork` in `src/config.js`) · Farben: Herbstpalette aus `docs/STIL.md` als Ausgang, frei erweiterbar · Versionen: 2

## Spieler-Erlebnis
- Spielablauf wie bisher; neu ist die erzählte Welt, die man beim Spielen entdeckt.

## Umfang
- Dazu: neues Normal-Aussehen der Karte als SVG-Szene mit Animation (Fest, Dorf, Gegnerspuren), Außenrand für breite Fenster. Danach Albtraum-Gegenstück ("Fest verwüstet"), erst nach Wahl der Normal-Variante.
- Nicht dazu: neue Türme oder Gegner, Wegänderung.
- Bleibt: Spielfeld 20x14, freies Raster, Handy quer mit ganzer Karte, keine Vignette, Optik "Gemalt und warm", Szene als SVG vom designer.

## Details
- **Variante A:** Weg, Lanes und alle Hindernis-Kacheln logisch unverändert; die 4 Hindernisse (Baum, Fels, Baum, Baum, `[10,1] [11,2] [15,11] [1,6]`) werden zu erzählenden Dingen umgedeutet (z. B. Festbaum, Heuwagen, Brunnen). Große Story im Außenrand und an den Seiten.
- **Variante B:** Mutiger. Der designer darf die Hindernisse neu wählen und sich kreativ austoben (Festplatz, Pavillon, Scheune, Mühle, Bühne im Feld). Zusätzliche blockierte Kacheln sind erlaubt, abseits des Wegs, mit Wegfreiheit, Anzahl und Lage zeigt der designer in der Bauvorlage. Das ändert die Logik: developer setzt sie, Sims nur als Leitplanke, Welle 20 ohne Lebensverlust muss mit optimalem Spiel gehen; der Mensch entscheidet nach dem Spieltest.
- Weg-Kontrast, Lesbarkeit der Bauplätze und Gegner auf Desktop und Handy haben Vorrang vor Dekor.

## Erfolg
- Auf den ersten Blick sieht man Dorf und Fest; Qualität hält mit Küstenwache und Weihnachtsdorf mit.
- Vor PR selbst geprüft bei 1280, 1920, 2560 und 844 Breite, keine Nachbesserungsrunden.
- Kleinste Version: Variante A als Normal-Szene.

## Offene Fragen
- Welche Variante gewinnt (Mensch wählt nach Ansicht).
- Albtraum-Gegenstück: eigener Auftrag nach der Wahl.

## Nächster Schritt
`/design` mit diesem Brief, zwei fertige Varianten in Claude Design. Bei B danach Logik-Freigabe durch den Menschen.
