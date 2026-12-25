# Karte-Sechster-Stuhl (Akt III, Götterberg): Festsaal der Götter unter Sternen, sechs Stühle als Bauplätze, der sechste nimmt jeden Turm
Fläche: https://claude.ai/artifact/CEraA8FTvvJc9mL7fuBmj9. Backlog: offen. Stand: Entwurf 24.12.2026 (Variante 1, Runde 1).

## Maße
- Feld 20x14, Kachel 40, Feld ab (50,50); Szene viewBox -340 -10 1580 680 (deckt 844x390, 1280x800, 1920x1080, 2560x1440).
- Weg: (-1,3) (16,3) (16,11) (3,11) (3,7) (5,7); 44 Wegkacheln; Ziel (5,7) an der roten Matte vor dem Kopf der Tafel.
- Hindernisse: 103 Kacheln in 18 Gruppen, Liste `hindernisse.json` (1:1 als `obstacles` übernehmen). 133 freie Bauplätze inkl. 6 Stühle. Unter 150 mit Absicht (wie Pirateninseln 121, Küstenwache 130): große Bauten gliedern den Saal; die Bauplätze liegen im Ring um die Tafel und im Band über/unter dem Weg.
- Stühle (Kachel, Gott, passender Turm): (7,5) Anemor/arrow, (10,5) Pyrrheus/cannon, (13,5) Chionea/frost, (7,9) Selandra/sniper, (10,9) Brontar/lightning, (13,9) Orogas/jeder. Stuhlkacheln sind NICHT gesperrt.
- Gemalte Stuhlteile ragen über die Kachel (obere Lehne 28 px nach oben, untere 23 px nach unten, sechster 1,22-fach); Türme zeichnen darüber.
- Fußpunkte der Figuren: `sechster-stuhl-positions.json` (Ursprung der Figur = x,y; Maßstab im Eintrag).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Terrasse/Platten | neu: `map-chair-1..3` | #6d70a6 / #767ab0 / #67699d |
| Fuge | neu: `map-chair-joint` | #5c5e92 |
| Weg Kante/Erde/Flecken | neu: `map-chair-path-edge/-earth/-mid` | #caa471 / #ecd29a / #f5e2b4 |
| Himmel | neu: `map-chair-sky-1..3` | #26346e / #3b4f9c / #5a4a92 |
| Marmor hell/Schatten | neu: `map-chair-marble/-d` | #f0e2c4 / #cbb6a8 |
| Gold | neu: `map-chair-gold` | #f2c14e |
| Anemor | neu: `god-anemor` | #5fbd86 (hell #c4f0d2, dunkel #33704f) |
| Pyrrheus | neu: `god-pyrrheus` | #f07a2c (#ffc27a, #9c3c18) |
| Chionea | neu: `god-chionea` | #74c8f0 (#dff6ff, #2f6aa4) |
| Selandra | neu: `god-selandra` | #b094ee (#e8ddff, #5e449e) |
| Brontar | neu: `god-brontar` | #ffd23f (#fff2b0, #2f55c0) |
| Orogas | neu: `god-orogas` | #d9c9a0 (#f3ead0, #8d7f66) |

## Formen/SVG
- `sechster-stuhl-scene.svg`: alles Statische (Himmel, Terrasse, Weg, Bauten, Tafel, Stühle, Rand); 4212 Elemente, ohne Verluste mit `parseFigure` gelesen. Einmal in einen Offscreen-Canvas zeichnen.
- `figures/*.svg`: flamme-a/b/c, kerze-flamme, funke, dampf, wellenring, tropfen, note, motte, staubkorn, stern, sternschnuppe, sternbild-0..7, wolke, banner-<gott>, fuchs-lid, ring-<gott>, fx-<gott>, matt, frei-zeiger, strahlen, orogas.
- `sechster-stuhl-motion.json`: alle Perioden, Hübe, Deckkräfte; Ausführung wie in `quelle/flaeche.mjs` (CSS), im Spiel als Canvas-Schicht.
- Generator: `quelle/gen.mjs` (Szene, HIND), `quelle/fig.mjs`, `quelle/probe.mjs`.
- Props: keine aus `src/props.js`; neu: Feuerschale (`brazier`), Amphore, Riesenkelch, Obst/Trauben, Götterstuhl.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| frei | Stuhl ohne Turm | farbiges Kissen, Zeiger hüpft |
| passend | Turm des Gottes auf seinem Stuhl | Bodenring in Gottfarbe pulst, `fx-<gott>` (Wind, Flammen, Schnee, Mondlicht, Blitze) |
| falscher Turm | anderer Turm | `matt`: grauer Schleier + Kreuzmarke, keine Effekte |
| sechster frei | ohne Turm | staubig, Spinnweben, Staubkörner steigen |
| sechster besetzt | jeder Turm | goldener Ring, Sternfunken |
| Ende | Sieg nach letzter Welle | Turm weg, `strahlen` dreht (24 s), `orogas` blendet ein (1,6 s), Kerzenberg-Flammen 1,7-fach, Sternbild "Stuhl" pulst, keine Gegner |
| reduced motion | Systemeinstellung | alles steht; funke, dampf, note, staub, Sternschnuppe aus |
Nie nur Farbe: jeder Stuhl trägt sein Zeichen (Lehne), falscher Turm das Kreuz.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | neue Karte in `MAPS` (Weg, `obstacles`, `seats`: Kachel+Turmtyp). Reichweiten-Faktor des passenden Turms = Platzhalter, entscheidet der Mensch (Spiel-Logik) |
| `src/game.js` | Reichweitenbonus auf Stuhl, Ende-Ereignis (Spiel-Logik, Mensch) |
| `src/painted-sechster-stuhl.js`, `src/render-painted.js` | Szene, Figuren, Bewegung, Stuhlzustände |
| `src/render.js` | Stuhleffekte nach den Türmen zeichnen |

## Tests
- `tests/game.test.js` neu: 133 freie Bauplätze; 6 Stühle bebaubar; kein Hindernis auf dem Weg; Bonus nur bei passendem Turm, sechster Stuhl bei jedem.
- `tests/render.test.js` neu: Szene parst, jede Figur aus positions.json existiert, fx nur bei passendem Turm.

## Messbare Abnahme
- Screenshot `#game` 1280x800 und 844x390 gegen `vorschau-1280.png` / `vorschau-844.png` (abweichend nur Animation und Türme).
- Auf allen 6 Stuhlkacheln lässt sich ein Turm bauen; auf allen Kacheln aus hindernisse.json nicht.
- Zustände wie `mechanik.png`.
- Bildzeit mit 40 Türmen nicht messbar höher als auf der Wiese (Szene gecacht).
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
