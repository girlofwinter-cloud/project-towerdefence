# Designer-Auftrag: Weihnachtsdorf (zwei fertige Versionen + Skin-Satz)
Stand: 2026-12-07 · Paket nach `docs/design/designer-paket.md` (B-302b) · für B-303a (zwei Versionen) und B-303b (gewählte Version vollständig). Du musst nichts nachfragen; was hier steht, gilt. Nur fertige Designs, keine Skizzen, höchstens eine Korrekturrunde.

## 1. Brief und Identität
Brief: `docs/design/briefs/weihnachtsdorf.md`. Identität: ein verschneites Dorf bei Nacht, in dem Gegner den Weihnachtsbaum auf dem Marktplatz klauen wollen. Stimmung wörtlich: „warm, schön, gemütlich“, Nacht mit warmem Fensterlicht; Türme und Gegner bleiben hell lesbar. Dazu der erste Skin-Satz `weihnacht` (Gegner behalten ihre Figur, bekommen nur Aufsätze). Normal-Modus, kein Albtraum.

## 2. Fester Rahmen aus dem Spiel (nicht verhandelbar)
Quelle: `MAPS.xmas` in `src/config.js`. Raster 20x14, Kachel 40 px, Canvas 900x660 mit Feld ab (50,50) (Rahmenrand 50 px), Szene-viewBox wie die Pirateninseln `-190 -10 1280 680`; Außenrand für 2560x1440 mitentwerfen, Handy 844x390 (quer). Der Weg ist freigegeben und liegt fest; du malst darum herum. Kacheln als [Spalte,Zeile], Spalte 0..19, Zeile 0..13.

**Weg A (Eingang oben links, Ausgang rechts Zeile 11):**
`-1,2 0,2 1,2 2,2 3,2 3,3 3,4 3,5 3,6 4,6 5,6 6,6 7,6 8,6 9,6 10,6 11,6 12,6 13,6 14,6 15,6 15,7 15,8 15,9 16,9 17,9 18,9 18,10 18,11 19,11 20,11`

**Weg B (Eingang unten links, Ausgang rechts Zeile 3):**
`-1,11 0,11 1,11 2,11 3,11 4,11 5,11 6,11 7,11 8,11 9,11 9,10 9,9 9,8 9,7 9,6 9,5 9,4 9,3 9,2 10,2 11,2 12,2 13,2 14,2 15,2 16,2 16,3 17,3 18,3 19,3 20,3`

- Eingänge: links bei (-1,2) und (-1,11); Ausgänge: rechts bei (20,11) und (20,3). Ein- und Ausgänge laufen gerade über den Feldrand bis an den Bildrand, keine Endkappe.
- Kreuzung beider Wege bei **[9,6] = Marktplatz**. Der Weihnachtsbaum steht auf dem Marktplatz, bei der Kreuzung (Fuß an der Ecke von [10,5], höchstens 2 Kacheln breit und hoch). Das ist **nur Optik**: Der Baum ist Hintergrundbild, die Spielebene (Türme, Gegner) liegt darüber; Bauplätze und Weg ändern sich nicht, die Kacheln folgen der Zeichnung nicht.
- Wegfahnen (Wellenanzeige) an `flagTiles` [0,0] und [0,9]; diese beiden Kacheln und die Wegkacheln sind nicht bebaubar.
- Hindernisse (je eine ganze Kachel, 4 Stück): [6,4] Geschenkestapel, [17,4] Geschenkestapel, [12,8] Schneemann, [2,9] Lebkuchenhaus. (Reihenfolge laut Karten-Kommentar in config; die Zuordnung Form zu Ort ist hier festgelegt, sie ändert die Logik nicht.) Meldung im Spiel: „Hier steht ein Fels oder liegt ein Geschenkestapel“.
- Bauplätze: 216 (280 Kacheln minus 58 Wegkacheln im Feld, 4 Hindernisse, 2 Fahnenkacheln). Alle bleiben bebaubar und frei von Deko.
- Rechenprobe der Wegkacheln im Feld: 58 (Kreuzung nur einmal gezählt).

Kachelraster als Orientierung (`#` Weg, `H` Hindernis, `.` frei; Zeile 0 oben):
```
....................
....................
####.....########...
...#.....#......####
...#..H..#.......H..
...#.....#..........
...#############....
.........#.....#....
.........#..H..#....
..H......#.....####.
.........#........#.
##########........##
....................
....................
```
(Die Fahnenkacheln [0,0] und [0,9] sind frei im Raster, aber nicht bebaubar.)

## 3. Palette (vorab entschieden)
Der Mensch sieht die Farbkacheln vorher (Farbfelder-HTML aus B-302b, nicht im Repo). Kontur `ink` aus `docs/design/system/TOKENS.md`. Alle Hex sind verbindlich, nichts dazuerfinden; Abstufungen (heller/dunkler Ton) nur als 1 Licht- und 1 Schattenton je Fläche, wie in `STILREGELN.md`.

| Rolle | Hex | Quelle |
|---|---|---|
| Boden Schnee hell | `#eef6fb` | `ICE_PAINTED.ground[0]` |
| Schneeschatten, Mulden | `#a9c6dc` | `ICE_PAINTED.ground[2]` |
| Weg (gestampfter Schnee, warmes Pflaster) | `#a8927a` | neu vorgeschlagen (Mensch sieht sie) |
| Licht Fensterwarm, Laternen | `#ffe27a` | Token `gold-light` / `lampLight` |
| Schatten, Dämmerblau (Rand, Dächer im Schatten) | `#4f6682` | `ICE_PAINTED.path[2]` |
| Kontur | `#2b1a10` | Token `ink` |
| Weihnachtsrot (Mützen, Schleifen, Dächer) | `#d6483a` | Testsatz `src/skins/test.js` |
| Tannengrün | `#285f52` | `ICE_PAINTED.pine[0]` |

Nachtstimmung: warm durch Fenster und Laternen, nicht durch Abdunkeln. Der Boden bleibt hell (`#eef6fb`), damit Türme und Gegner hell lesbar sind. Weg und Rand folgen `STILREGELN.md`: dicke `ink`-Kontur auf beiden Wegkanten, Belag innerhalb der Kontur, gestrichelte Mittelspur.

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

**Neu zu zeichnen (nur diese, im Bericht mit Namen):** Häuser (Fachwerk/Holz, schneebedeckte Dächer, Fenster), Lichterketten, Geschenkestapel, Schneemann, Weihnachtsbaum (Marktplatz), Lebkuchenhaus, dazu Kranz an der Laterne, Marktplatz-Pflaster. Alles andere ist verboten (kein stilles Neuzeichnen vorhandener Teile).

## 6. Maßstab (Referenz)
Niveau und Machart: `docs/design/karten-referenz/nachtfriedhof.jpg` (Nacht, Laternen, Rand dicht und gruppiert), `docs/design/karten-referenz/wiese.jpg` (Weg-Kontur, Bauplätze frei), `docs/design/karten-referenz/wiese-albtraum.jpg` (Randdichte). Dazu `docs/design/karten-referenz/STILREGELN.md`. Originalentwürfe nie lesen. Jedes Objekt: flache Farben, 1 Licht- und 1 Schattenton, dicke `ink`-Kontur, weiche Bodenschatten, keine Lineal-Formen (Kurven, schiefe Kanten). Großes (Häuser, Tannen) steht im Rand oder in Ecken, angeschnitten; die Feldmitte bleibt luftig.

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
- Baum auf dem Marktplatz verdeckt keinen Bauplatz so, dass er nicht mehr lesbar ist (Turm-Platzhalter auf [10,4], [10,5], [8,5]).

## 9. Unterschied der zwei Versionen
**Gleich bleibt:** Weg und Kachellisten, Bauplätze, Hindernisorte, Marktplatz-Kreuzung bei [9,6] mit Weihnachtsbaum, Palette-Grundton (Tabelle oben), Kontur `ink`, Bausteine aus Index, Skin-Anker, Maßstab der Referenz.

**Version A „Dorfplatz bei Nacht“:** dicht und warm. Dichte Häuserzeilen im Rand (oben und unten), viele beleuchtete Fenster, Marktplatz mittig mit Lichterkette zwischen Häusern, Laternen entlang des Wegs, Zuckerstangen-Zaun, Himmel/Rand in Dämmerblau (`#4f6682`) mit Schnee. Wenige Tannen.

**Version B „Verschneiter Hang mit Hütten“:** lockerer. Mehr `tanne@schnee`-Gruppen und `fels@schnee`, Hütten einzeln verstreut im Rand (wenige Fenster, ein Kamin mit Rauch als Optik), Marktplatz kleiner und offener, Lichterkette nur am Baum, blauere Dämmerung (Dämmerblau flächiger im Rand, Boden bleibt hell), Mond statt Straßenlicht.

Zwei fertige Versionen, nie drei ohne Wunsch.

## 10. Liefer-Format
- Szene-SVG je Version, gemalt, ohne Wellenfahne und ohne Schneefall: `docs/design/export/weihnachtsdorf/weihnachtsdorf-a-scene.svg`, `docs/design/export/weihnachtsdorf/weihnachtsdorf-b-scene.svg` (viewBox `-190 -10 1280 680` wie `src/scenes/pirates-scene.js`; Ablage wie `docs/design/export/kuestenwacht/`). Für den Außenrand bei breiten Fenstern der Szene soll die Zeichnung über den viewBox hinaus tragen (ruhig auslaufender Rand).
- Eine Skin-SVG-Sammlung: `docs/design/export/weihnachtsdorf/weihnacht-skins.svg` (alle Aufsätze als benannte Gruppen `id="skin-<gegnertyp>"`, je um den Anker (0,0)); der developer überträgt sie nach `src/skins/weihnacht.js`.
- **Skin-Vorschau-Blatt** (Bild oder SVG, z. B. `docs/design/export/weihnachtsdorf/weihnacht-skins-vorschau.svg`): alle Gegnertypen der Tabelle in Punkt 7, je Gegner **ohne und mit Skin** nebeneinander, in Spielgröße und vergrößert; eingefrorener Goblin (`gruntIced`) mit.
- Dazu Vorschau-Screenshots beider Karten (1280, 1920, 2560, 844) **mit mehreren geskinnten Gegnern auf dem Weg** (verschiedene Typen, beide Wege) und Platzhalter-Türmen.
- Bericht höchstens 30 Zeilen: je Teil „Index-ID oder neu“, Kürzungen/Abweichungen, Ergebnis der Selbstprüfung bei 1280/1920/2560/844 und Liste der Abnahme-Punkte (erfüllt/nicht).
- Der Mensch wählt eine Version; nur diese geht in B-303b weiter, die andere bleibt als Entwurf im Archiv, nie live.

## Offene Fragen für den Menschen
- Palette gesehen und freigegeben? (Weg `#a8927a` ist die einzige neu vorgeschlagene Farbe.)
- Namen der Versionen („Dorfplatz bei Nacht“, „Verschneiter Hang mit Hütten“) in Ordnung?
- Zuordnung der Hindernisse zu Orten ([6,4]/[17,4] Geschenke, [12,8] Schneemann, [2,9] Lebkuchenhaus) einverstanden?
- Aufsatz-Liste und Oger-König-Mantel: so bestätigen oder ändern (Brief nennt sie als Vorschlag).
