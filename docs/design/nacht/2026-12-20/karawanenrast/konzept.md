# Konzept A: Karawanenrast "Die Oase der letzten Kamele"
Nachtlauf 20.12.2026 · Status: Vorschlag, wartet auf Wahl des Menschen

**Identität:** Eine Wüstenkarte im Glutabend: eine Karawane rastet an der einzigen Oase, und der Weg schlängelt sich in weiten Dünenbögen durch den Sand.

## Geschichte
Die Händlerin Samira führt seit Wochen eine Karawane durch das Sandmeer östlich des Lindenreichs. Die Horde hat ihre Spur gefunden und folgt dem Geruch von Gewürzen. Alva hat per Laterne gewarnt: Die Oase ist der einzige Ort, an dem die Karawane Wasser bekommt. Fällt sie, verdurstet auch das nächste Dorf. Die Händler stellen die Zelte um die Oase und bitten dich, die Dünenwege zu halten, bis der Mond aufgeht.

## Tageszeit und Licht
Später Nachmittag bis Sonnenuntergang, tiefes Orange von links unten, lange Schatten nach rechts oben. Lichtquellen sichtbar: Lagerfeuer, Ampeln an den Zelten, Sonnenscheibe am Rand.

## Palette
Basis `map-dusk-sand`, `map-dusk-sand-light`, `map-dusk-sun`, `map-dusk-sun-core`, `map-dusk-streak` (grep TOKENS.md). Neu: `neu: dune-shadow` (warmes Violettbraun für Dünenschatten), `neu: oasis-water` (Türkis, bewusst kühl als Gegenpunkt), `neu: tent-red` (ausgeblichenes Zeltrot).

## Große Elemente im Feld (Hindernisse)
- Oase mit Palmen und Teich: Kacheln (9,11) (10,11) (11,11) (9,12) (10,12), Wasser bleibt unbebaubar.
- Halb versunkene Sandstein-Ruine mit Sphinxkopf: (14,7) (15,7) (14,8) (15,8).
- Karawanenlager mit Großzelt und Kamelen: (0,5) (1,5) (0,6) (1,6).
- Felsbogen: (5,4) (5,5). Obelisk, schief: (19,8) (19,9).
Spielwert: Hindernisse sind nicht bebaubar, schaffen aber Engstellen neben dem Weg.

## Deko
Dünenkämme mit Wellenmuster (keine geraden Linien), Kakteen, Skelett eines Riesenkrebses, Amphoren, Windfahnen, Fußspuren im Sand, Kamelkarawane klein im Hintergrund.

## Bewegung
Treibender Sand in zwei Tiefen, flackerndes Lagerfeuer, Palmenwedeln, Zeltstoff weht, Kamel kaut und schwänzelt, Wasserglanz im Teich, Dunstflimmern über dem Sand.

## Außenrand
Düne setzt sich nach allen Seiten fort; links unten ein Stück Sonnenuntergang am Horizont, rechts oben aufsteigende Sterne. Nur wenige Kakteen und Felsen, keine Häufung (bis 2560x1440).

## Wiederverwendet (Index-ID)
Lagerfeuer (2d `lagerfeuer`), Wassermühle-Prinzip nicht nötig, Laternen (`props.js`), `nebel-band` als Dunstband (2c), Fußspuren (Küstenwacht-Sand). Neu zu zeichnen: Dünen, Zelte, Kamele, Palmen, Sandstein-Ruine, Sphinx.

## Mechanik-Idee (nur Vorschlag, entscheidet der Mensch)
Sandwehen: auf der Karte ziehen kurz Sandschwaden über einen Wegabschnitt und verlangsamen dort die Gegner. Braucht /grillme; Karte funktioniert ohne.

## Bauplätze
214 (280 minus 49 Wegkacheln minus 17 Hindernisse). Weg `weg.json` / `weg.svg`: weite Bögen, Start links unten, Ziel unten.

## Musik-Stimmung (Auswahl macht der Mensch)
Ruhig, orientalisch angehaucht, warme Saiten, langsamer Puls.

**Empfehlung:** Mutig zeigen, weil die Karte eine komplett neue Farbwelt (Wüste, Türkis gegen Orange) bringt, die es im Spiel noch nicht gibt.
**Risiko:** Viel neu zu zeichnen (Zelte, Kamele, Palmen), Aufwand höher als bei Karten mit vielen Altteilen.
