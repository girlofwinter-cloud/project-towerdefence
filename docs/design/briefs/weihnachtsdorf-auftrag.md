# Designer-Auftrag: Weihnachtsdorf (zwei fertige Versionen + Skin-Satz)
Stand: 2026-12-08 (neu gefasst nach Runde 1) · Paket nach `docs/design/designer-paket.md` (B-302b) · für B-303a (zwei Versionen) und B-303b (gewählte Version vollständig). Du musst nichts nachfragen; was hier steht, gilt. Nur fertige Designs, keine Skizzen, höchstens eine Korrekturrunde.

## 1. Brief und Identität
Brief: `docs/design/briefs/weihnachtsdorf.md`. Identität: ein Weihnachtsmarkt bei Nacht, auf dem Gegner den Weihnachtsbaum klauen wollen. Stimmung wörtlich (Mensch 08.12.): Nacht, warme Lichter, bunt, Comic-Stil wie die Pirateninseln. Türme und Gegner bleiben trotz dunklem Grund hell lesbar. **Runde 1 ist verworfen** (zwei Versionen sahen gleich aus, hellrer Tag statt Nacht); die Skins aus Runde 1 sind gut und bleiben (`docs/design/export/weihnachtsdorf/weihnacht-skins.svg`, nur Mängel beheben: Rentiernase deckt die Stoßzähne, Oger-Mütze lässt die Ohrenspitze heraus) Dazu der erste Skin-Satz `weihnacht` (Gegner behalten ihre Figur, bekommen nur Aufsätze). Normal-Modus, kein Albtraum.

## 2. Fester Rahmen aus dem Spiel (nicht verhandelbar)
Quelle: `MAPS.xmas` in `src/config.js`. Raster 20x14, Kachel 40 px, Canvas 900x660 mit Feld ab (50,50) (Rahmenrand 50 px), Szene-viewBox wie die Pirateninseln `-190 -10 1280 680`; Außenrand für 2560x1440 mitentwerfen, Handy 844x390 (quer). Der Weg liegt fest (Form „Zwei Bögen um den Markt“, vom Menschen gewählt); du malst darum herum. Kacheln als [Spalte,Zeile], Spalte 0..19, Zeile 0..13.

**Weg A (Eingang links Zeile 2, Ausgang rechts Zeile 2):** Eckpunkte `-1,2 → 7,2 → 7,5 → 12,5 → 12,2 → 20,2` (Gerade zwischen den Ecken, Kacheln auf den Linien).
**Weg B (Eingang links Zeile 11, Ausgang rechts Zeile 11):** Eckpunkte `-1,11 → 7,11 → 7,8 → 12,8 → 12,11 → 20,11`.
Die Wege kreuzen sich **nie** und laufen nie zusammen: zwei Eingänge links, zwei Ausgänge rechts. Zusammen sehen sie wie zwei Bögen aus, die den Markt in der Mitte einrahmen (A oben, B unten, jeweils mit einer Beule zur Mitte). Ein- und Ausgänge laufen gerade über den Feldrand bis an den Bildrand, keine Endkappe.

- **Markt:** die freie Mitte zwischen den Bögen, etwa Spalten 8 bis 11, Zeilen 6 und 7 (zwischen Weg A auf Zeile 5 und Weg B auf Zeile 8). Hier stehen Weihnachtsbaum (Mittelpunkt der Karte, Fuß etwa an Kachel [10,6]/[10,7], höchstens 2 Kacheln breit/hoch plus Krone darüber) und Marktstände/Glühweinstand. Das ist **nur Optik**: der Markt ist Hintergrundbild, die Spielebene liegt darüber; alle Markt-Kacheln bleiben bebaubar, die Kacheln folgen der Zeichnung nicht. Stände dürfen nur so klein und so gesetzt sein, dass Türme dort noch lesbar bleiben.
- Wegfahnen (Wellenanzeige) an `flagTiles` [0,0] und [0,9]; diese beiden Kacheln und die Wegkacheln sind nicht bebaubar.
- Hindernisse (je eine ganze Kachel, 4 Stück): [3,5] Lebkuchenhaus, [16,5] Geschenkestapel, [3,8] Geschenkestapel, [16,8] Schneemann. Meldung im Spiel: „Hier steht ein Fels oder liegt ein Geschenkestapel“.
- Bauplätze: 222 (280 Kacheln minus 52 Wegkacheln im Feld, 4 Hindernisse, 2 Fahnenkacheln). Alle bleiben bebaubar und frei von Deko.

Kachelraster als Orientierung (`#` Weg, `H` Hindernis, `.` frei; Zeile 0 oben):
```
....................
....................
########.....#######
.......#.....#......
.......#.....#......
...H...#######..H...
....................
....................
...H...#######..H...
.......#.....#......
.......#.....#......
########.....#######
....................
....................
```
(Zeile 5 und 8: Weg von Spalte 7 bis 12; Hindernisse H in den Zeilen 5 und 8 sind je ein Hindernis. Rechne gegen die Eckpunkte oben, wenn etwas nicht passt: Eckpunkte gelten. Die Fahnenkacheln [0,0] und [0,9] sind frei im Raster, aber nicht bebaubar.)

## 3. Palette und Tageszeit (neu, Mensch 08.12.)
**Gilt nur für Version 1.** Version 2 hat KEINE vorgegebene Palette, keine Boden- und Pfadfarbe: sie wählt die Farbwelt frei und setzt sie bewusst weit von Version 1 ab (Runde 2a: beide designer nahmen indigoblauen Boden, sandfarbenen Pfad, goldenes Licht, weil das hier stand; Mensch 08.12.: das Problem). Nacht und Lesbarkeit von Türmen/Gegnern bleiben Pflicht.
**Nacht.** Boden dunkler Blau/Violett (z. B. Spanne `#2a2f55` bis `#4a4f7a`, nicht schwarz), darauf **warme Lichtinseln** unter Laternen, Ständen und Fenstern (`#ffe27a`, Token `gold-light`). Bunt: rote, grüne, gelbe, blaue Lichterketten, bunte Stände, Zuckerstangen, Geschenke. Kontur `ink` (`#2b1a10`) und flache Farben wie in `STILREGELN.md`. Weg als **Weg, nicht als Straße** (Mensch 08.12.): wie auf der Wiese (`docs/design/karten-referenz/wiese.jpg`), ausgetretener, unregelmäßiger Pfad aus gestampftem Schnee mit weichen, leicht wellenden Rändern, Fußspuren/Steinchen, keine Fahrbahn-Optik (keine gleichmäßige Breite, keine Mittelstreifen, kein Asphalt/Pflasterraster; die gestrichelte Mittelspur aus STILREGELN entfällt hier), heller als der Boden (z. B. `#a8927a`/`#d8c4a0`), damit Gegner darauf klar lesbar sind. Türme und Gegner sind hell/bunt und müssen auf dem dunklen Boden lesbar bleiben: **Pflicht-Test** mit Platzhaltern auf allen 222 Bauplätzen (Screenshot) und je ein Turm in der Mitte einer Lichtinsel und im Dunkel. Alle neuen Hex-Werte im Bericht nennen. Hindernisse und Bauplätze dürfen nicht im Dunkel „verschwinden“: die Bauflächen bleiben als Boden erkennbar (mittlere Helligkeit, keine fast schwarzen Flächen).

## 4. Lichtquellen und Bewegung
Sichtbar und später von `render` bewegt (alles andere ist statisch):
- Fensterlicht (`#ffe27a`), ruhig, höchstens ganz leicht flackernd; als Fenster-Form, kein Lichthof über den Boden.
- Laternen mit Kranz (Index `laterne`, Nacht: kleiner Lichthof erlaubt, wie dort).
- Lichterkette am Marktplatz und an 1 bis 2 Häuserfronten: blinkt sparsam (wenige Lämpchen, langsam).
- Leichter Schneefall (bestehende Bewegungsschicht, nicht in der SVG).
- Reduced motion stoppt Blinken, Flackern und Schnee (ein Standbild bleibt).

Verboten: Flächenlicht über Inhalt, Vignette, Abdunkeln am Rand, Leuchtflächen über Bauplätzen. Licht ist Stimmung, Leuchtpunkte sparsam.

## 5. Wiederverwendung (Pflicht) und Neues
Zuerst `docs/design/INDEX.md` (Abschnitte 1, 1c, 3) und `docs/design/system/props/README.md`. Erlaubt ist nur:

**Muss aus dem Index (IDs, Tokens `prop.<teil>.tag|nacht`, Eis-Gruppe):**
- `tanne@schnee` (Randbäume, Gruppen), `fels@schnee` (Rand, Hügel), `schneeinsel` nur wenn ein Platz-Inselchen gebraucht wird.
- `laterne` (Nacht-Farbsatz, mit Kranz als Aufsatz), `zaun` (als Zuckerstangen-Zaun mit rot-weißem Anstrich, gleiche Form).
- Schneefall und Wellenfahne als Bewegungs- und Fahnenschicht (nicht in die SVG zeichnen).
- Skin-Baukasten (Index 1c): `src/skins/<id>.js`, Format `{ id, name, parts: { <gegnertyp>: [{ svg, anchor, dx, dy, scale }] } }`, SVG um den Anker (0,0); Muster: `src/skins/test.js`.
- Weg, Kontur und Randregeln: `docs/design/karten-referenz/STILREGELN.md`.

**Version 1: Neu zu zeichnen (nur diese, im Bericht mit Namen):** Marktstände, Glühweinstand, Häuser (Fachwerk/Holz, schneebedeckte Dächer, Fenster), Lichterketten, Geschenkestapel, Schneemann, Weihnachtsbaum (Marktplatz), Lebkuchenhaus, dazu Kranz an der Laterne, Marktplatz-Pflaster. Alles andere ist verboten (kein stilles Neuzeichnen vorhandener Teile). **Version 2:** darf frei neu zeichnen, nennt aber im Bericht je Teil „Index-ID oder neu“ und warum.

## 6. Maßstab (Referenz) und Qualitätsabgleich
Niveau: **Pirateninseln** (Comic, fertig gemalt) und Küstenwache. Richtwert Szene: etwa 600 bis 2000 Elemente (Pirateninseln: 686 Zeilen/Elemente laut Zählung `grep -c "<" src/scenes/pirates-scene.js`), Dateigröße der Szene-SVG unter ca. 300 KB. Dazu `docs/design/karten-referenz/nachtfriedhof.jpg` (Nacht, Laternen), `wiese.jpg`, `STILREGELN.md`. Originalentwürfe nie lesen. Jedes Objekt: flache Farben, 1 Licht- und 1 Schattenton, dicke `ink`-Kontur, weiche Bodenschatten, keine Lineal-Formen. **Pflicht Qualitätsabgleich:** vor der Meldung Screenshot deiner Karte neben einem Screenshot der Pirateninseln bei 1280 und 1920 ansehen; wirkt deine Karte spärlicher oder flacher, nachbessern. Großes (Häuser, Tannen, Stände) steht im Rand oder in Ecken, angeschnitten; die Feldmitte bleibt luftig (Weg und Bauplätze).

## 7. Skins: Anker und Maße (aus dem Baukasten B-300)
Quelle: `ENEMY_ANCHORS` in `src/config.js` (Koordinaten im Figurenraum, Aufsatz-SVG um den Anker (0,0); Zeichenfläche = Figur, Breite etwa 2 x Anker-x; Goblin etwa 48 breit, Troll/Oger etwa 96). Der designer liefert die Skins als **fertig gezeichnete Aufsätze, die er direkt an den Gegnern zeigt**: jeder Gegnertyp mit aufgesetztem Skin (Details in Punkt 10). Gegner behalten Größe und Lesbarkeit; Aufsätze dürfen die Silhouette nur wenig erweitern. `behind` (hinter dem Körper) gibt es noch nicht.

| Gegnertyp | Anker (Hauptanker, Koordinate) | Zeichenfläche (ca.) | Aufsatz-Vorschlag (Brief) |
|---|---|---|---|
| grunt (Goblin) | head [24,5] | 48 breit | Zipfelmütze rot-weiß |
| runner (Flitzer) | neck [34,20] | 76 breit | Schal rot, wehendes Ende |
| tank (Panzer-Troll) | head [48,10] | 96 breit | Rentiergeweih, rote Nase (Nase am Kopf-Anker) |
| shielded (Schildträger) | hand [42,17] | 48 breit | Schild als Lebkuchen (Zuckerguss) |
| healer (Schamane) | head [24,5] | 48 breit | Mistelzweig im Haar |
| mage (Magier) | head [24,-5] | 48 breit | Sternenhut |
| boss (Oger-König) | head [48,-6]; Mantel am neck [48,42] | 96 breit | Weihnachtsmantel, Bart (am neck), Mütze statt Krone |
| skeleton | head [24,5] | 48 breit | Mütze |
| bat (Fledermaus) | neck [26,28] | 52 breit | Lichterkette (klein, skala 0.8) |

Weitere Anker (ohne Aufsatz im Brief, nur falls du sie brauchst): necro head [38,6], beetle head [28,8] (`beetle@0` [28,18]), digger head [26,1], ember/wisp/wail. Gegner ohne Eintrag bleiben unverändert. Eingefrorener Goblin: `gruntIced` head [27,9]. Pro Aufsatz Felder `anchor`, `dx`, `dy`, `scale`; Muster `src/skins/test.js`.

## 8. Abnahme-Checkliste (messbar, vor der Meldung selbst abhaken)
- Türme, Gegner, Balken und Reichweiten bleiben auf jedem Bauplatz hell und lesbar (Screenshot mit Platzhaltern auf allen Wegkacheln).
- Kein Abdunkeln am Rand; Außenrand bei 1280/1920/2560/844 gesehen und sparsam.
- Nur Teile aus der Wiederverwendungsliste plus die genannten neuen; jedes neue Teil mit Namen im Bericht.
- Keine Lineal-Formen: Häuser, Bäume, Deko gemalt (Kurven, schiefe Kanten).
- Skins: jeder Aufsatz sitzt am Anker, Gegner bleibt gleich groß und lesbar, auch eingefroren (`gruntIced`); Vorschau-Blatt zeigt jeden Gegner ohne und mit Skin.
- Karten-Screenshots zeigen mehrere geskinnte Gegner auf dem Weg (verschiedene Typen).
- Zeichnung gibt keine Logik vor: Kachelformen folgen der Zeichnung nicht, der Weg bleibt fest; 216 Bauplätze frei von Deko, 4 Hindernisse an den genannten Orten.
- Baum und Stände auf dem Markt verdecken keinen Bauplatz so, dass er nicht mehr lesbar ist (Turm-Platzhalter auf den Markt-Kacheln [8..11, 6..7]).
- Nacht-Lesbarkeit: Platzhalter-Türme auf allen 222 Bauplätzen hell lesbar (Screenshot), auch weit weg von Lichtinseln.
- Qualitätsabgleich gegen Pirateninseln bei 1280/1920 gemacht.

## 9. Die zwei Versionen (Mensch 08.12.)
**Gleich bleibt:** Weg, Kachellisten, Bauplätze, Hindernisorte, Weihnachtsbaum als Mittelpunkt des Markts, Kontur `ink`, Skin-Anker, Maßstab, Lesbarkeits-Pflichttest. Beide sind **Nacht** und beide müssen sich auf den ersten Blick voneinander unterscheiden (Gebäude-Lage, Farbwelt, Aufbau, Rand; nicht nur der Rand).

**Version 1 „Weihnachtsmarkt bei Nacht“ (Vorgabe des Menschen):** Weihnachtsmarkt bei Nacht, warme Lichter, bunt, Comic-Stil wie die Pirateninseln (rund, frech, übertriebene Formen, verspielt, grinsende Details, aber im warmen Stil des Spiels). Stände mit Zuckerdach, Glühweinstand mit dampfenden Tassen, Lebkuchenbude, bunte Lichterketten über dem Platz und an den Bogenkanten, Karussell oder Eisbahn nur wenn es als Optik in den Rand passt, Häuser mit schiefen Dächern und leuchtenden Fenstern im Rand, Schneemänner mit Gesicht. Niveau und Dichte: Pirateninseln (`src/scenes/pirates-scene.js`, nur per Screenshot ansehen, nie ganz lesen) und `STILREGELN.md`.

**Version 2 „Freie Exploration“ (Vorgabe des Menschen):** Du bist frei. Sie soll **anders aussehen und kreativ** sein, nicht eine zweite Variante von Version 1. Du wählst Welt, Stil und Farbwelt selbst, solange: Weihnachten bei Nacht, Weg und Raster wie festgelegt, Türme/Gegner lesbar, Palette im Bericht, Stil in ein bis zwei Sätzen begründet. Ideen zur Anregung (nicht Pflicht): Papier-Scherenschnitt-Theater mit Leuchtkasten, Lebkuchen-/Zuckerwelt, Nordlicht über stillem Fjorddorf, Spielzeugland im Schneeglobus. Erlaubt ist auch ein anderer Zeichenstil; ein Prüfpunkt gilt trotzdem: lässt sich die Szene als SVG liefern und animieren (Schnee, Lichter)?

Zwei fertige Versionen, nie drei ohne Wunsch.

## 10. Liefer-Format
- Szene-SVG je Version, gemalt, ohne Wellenfahne und ohne Schneefall: `docs/design/export/weihnachtsdorf/weihnachtsdorf-1-scene.svg`, `docs/design/export/weihnachtsdorf/weihnachtsdorf-2-scene.svg` (viewBox `-190 -10 1280 680` wie `src/scenes/pirates-scene.js`; Ablage wie `docs/design/export/kuestenwacht/`). Für den Außenrand bei breiten Fenstern der Szene soll die Zeichnung über den viewBox hinaus tragen (ruhig auslaufender Rand).
- Eine Skin-SVG-Sammlung: `docs/design/export/weihnachtsdorf/weihnacht-skins.svg` (alle Aufsätze als benannte Gruppen `id="skin-<gegnertyp>"`, je um den Anker (0,0)); der developer überträgt sie nach `src/skins/weihnacht.js`.
- **Skin-Vorschau-Blatt** (Bild oder SVG, z. B. `docs/design/export/weihnachtsdorf/weihnacht-skins-vorschau.svg`): alle Gegnertypen der Tabelle in Punkt 7, je Gegner **ohne und mit Skin** nebeneinander, in Spielgröße und vergrößert; eingefrorener Goblin (`gruntIced`) mit.
- Dazu Vorschau-Screenshots beider Karten (1280, 1920, 2560, 844) **mit mehreren geskinnten Gegnern auf dem Weg** (verschiedene Typen, beide Wege) und Platzhalter-Türmen.
- Bericht höchstens 30 Zeilen: je Teil „Index-ID oder neu“, Kürzungen/Abweichungen, Ergebnis der Selbstprüfung bei 1280/1920/2560/844 und Liste der Abnahme-Punkte (erfüllt/nicht).
- Skins: gut aus Runde 1, nur die zwei Mängel beheben und an die Nacht-Karte anpassen. Der Mensch wählt eine Version; nur diese geht in B-303b weiter, die andere bleibt als Entwurf im Archiv, nie live.

## Offene Fragen für den Menschen
- Hindernisorte ([3,5] Lebkuchenhaus, [16,5]/[3,8] Geschenke, [16,8] Schneemann) einverstanden? Palette Nacht: im Bericht, Mensch entscheidet nach dem Bild.
