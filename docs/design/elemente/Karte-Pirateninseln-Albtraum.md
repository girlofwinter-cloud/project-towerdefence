# Karte-Pirateninseln-Albtraum (B-291): Pirateninseln im Albtraum, Variante B „Eisige Nordsee“, als fertige Szene-SVG plus bewegte Figuren
Fläche: Claude Design, Fläche „Karte-Pirateninseln-Albtraum“ → `NordseeDesktop.dc.html` (Desktop) und `NordseeHandy.dc.html` (844x390); Regler `polarlicht`, `schnee`. Vom Menschen gewählt am 05.12. (Variante B, verschneite Palmen bleiben). Brief: `docs/design/briefs/piraten-albtraum.md`. Backlog: B-291. Stand: agent/piraten-albtraum@cb860e6.

Weg wie B-289: Das Spiel liest die SVG-Dateien des designers mit `parseFigure` (`src/svg-figure.js`) und zeichnet sie mit `drawElements`. Logik (Weg, Inseln, Brücken, Hindernisse, Hai-Wirkung, Strudel) bleibt unverändert aus `MAPS.pirates`; nur die Optik im Look `nightmare` wechselt.

## Maße
- Koordinaten: **Rahmen-px** wie `PIRATES_SCENE`: Canvas 900×660, Feld ab (50,50), Kachel 40. Kachel (c,r) = x 50+40c, y 50+40r. Szene-viewBox `-190 -10 1280 680`.
- Geometrie identisch zur Normalfassung: Küsten, Flachwasser-Saum, Weg, Schatzspur, Brücken (0,3), (7–8,10), (13,7), Hindernisse (1,8), (3,5), (3,8), (5,2), (19,9), Palmen, Seeungeheuer, Schiff, Truhe, Zelt, Kompass. Nur Farben sind getauscht, dazu neue Deko.
- Neue statische Deko (alle Positionen Rahmen-px, nur Wasser oder Rand, keine Inselkachel):
  - Eisplatte um das Schiff: x −190…50, y 166…312; sie liegt in Wasserkachel-Spalte 0 und auf dem Steg-Ufer (keine Bauplätze).
  - Eisschollen (Mitte, Radius px): im Feld (545,92) 30, (600,150) 18, (500,230) 16, (356,262) 15, (392,330) 13, (352,410) 14, (596,430) 14, (590,600) 17, (360,640) 20, (455,650) 22, (740,650) 24. Dazu 18 Schollen im Rand. Freigehalten bleiben die Haikachel (8,11) und die Strudelkachel (13,5).
  - Eisberge: (−120,640) Maßstab 1, (1030,120) Maßstab 0,8.
  - Walrosse (−62,466) und (−150,518); Robben (552,88) und (−150,318); Papageitaucher (536,86), (−44,554), (−34,556), (1000,600).
  - Schneemann-Pirat (936,612); Iglu (1040,430).
  - Schnee und Eiszapfen auf Schiff, Segel, Kajüte und den drei Brücken; Schneemütze auf dem Seeungeheuer.
- Palmeninselchen links unter dem Schiff entfällt (Mensch 05.12.); im Spiel 27 Elemente weniger, Szene 917 statt 944 Elemente.
- Sichtbarkeit wie Normalfassung: 1280x800 zeigt Rahmen-x −78…978, Handy 844x390 ganze Karte quer, 1920/2560 bis −137…1037.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Konturen | `ink` | #2b1a10 |
| Holz Schiff/Brücken/Steg | `wood-a`, `wood-b` (wie B-289) | #a4672f, #7a4520 |
| Weg, Schatzspur, Truhe | `path-*`, `flag-red`, `gold` (unverändert) | wie B-289 |
| Segel, Strudel-Augen | `cream` | #fff3d2 |
| Wasserlinie, Gischt, Kringel, Fontäne | `water-glint` → hier reines Weiß, siehe neu | #ffffff |
| Seestern, Schnabel, Karottennase | `pirate-star` | #ff9a5a |
| Orca-Maul (Biss) | (wie Hai-Biss, ohne Token im Code) | #8a2430, #e0707a |
- neu: `map-pirate-nm-sea-1` = #4a90b8, Meer oben (Verlauf `pirate-sea-nm`)
- neu: `map-pirate-nm-sea-2` = #235a86, Meer unten
- neu: `map-pirate-nm-snow` = #f5f8fc, Schnee auf den Inseln (statt `map-meadow-2`), auch verschneite Palmen und Büsche, Orca-Fleck
- neu: `map-pirate-nm-snow-shadow` = #d2e2ef, Schneeschatten-Flecken (statt `map-meadow-1`)
- neu: `map-pirate-nm-tuft` = #7f9bb3, Halme/Palmwedel-Linien (statt `map-meadow-3`), Kontur der Schneeflocken
- neu: `map-pirate-nm-shore` = #9fadba, Kiesel-Ufer (statt `water-sand`); `map-pirate-nm-shore-light` = #c4ced8 (statt `map-pirate-sand-light`)
- neu: `map-pirate-nm-ice` = #eef8fd, Eis-Oberseite, Eissaum (statt `map-pirate-shallow`), Eiszapfen
- neu: `map-pirate-nm-ice-edge` = #8cc0da, Schollenkante/Dicke; `map-pirate-nm-ice-shade` = #a9d2e6, Risse, Schattenfacette
- neu: `map-pirate-nm-snow-ground-shadow` = #9ab8d0, Bodenschatten von Schneemann/Iglu
- neu: `map-pirate-nm-whirl` = #1c4a6e, Eisloch-Strudel, Iglu-Tür, Fahnentuch
- neu: `pirate-nm-monster` = #86bfd0, Seeungeheuer im Eis
- neu: `pirate-orca` = #1f2630, Orca und Papageitaucher
- neu: `pirate-walrus` = #a07a62, `pirate-walrus-light` = #c49a7c, `pirate-walrus-dark` = #7a5a46
- neu: `pirate-seal` = #8f9fae, `pirate-seal-dark` = #7a8a99
- neu: `map-pirate-nm-aurora-1` = #8effc0 (grün), `-2` = #d0a4ff (violett), `-3` = #6fe0d0 (türkis)
- neu: `range-ring-snow` = `ink` gestrichelt, siehe Zustände
- Kontrast (gemessen): Weg-Erde `path-earth` zu Schnee 2,1:1, Ufer zu Schnee 2,2:1, `ink` zu Schnee 15,7:1, `ink` zu Meer oben 4,7:1 und unten 2,3:1. Scholle zu Schnee 1,0:1, deshalb trennt der Ufer-Ring (Ufer zu Meer 1,5:1 plus `ink`-Kontur): **bebaubar = weiß mit grauem Kiesel-Ring**, Schollen = flach mit hellblauer Kante, ohne Ring.
- Palette (Checkliste Neue Karte):
  - Boden = Schnee 3 Stufen (snow, snow-shadow, tuft)
  - Weg = `path-*` unverändert
  - Tupfen = Muscheln/Seesterne unverändert
  - Bäume = verschneite Palme
  - Fels = `pirate-rock`
  - Klippe entfällt, keine Vignette, kein Flächenlicht (Polarlicht nur als Spiegelung im Wasser und Saum oben)
  - Wasser = `map-pirate-nm-*`

## Formen/SVG
Fertige Dateien im Scratchpad `piraten-albtraum/export/`, wörtlich übernehmen. Alle parsen mit `parseFigure` verlustfrei: Zahl der Elemente = Zahl der Tags, keine NaN-Box, kein `transform`, `class`, `style`, `use`, Filter, Text, `S`/`T`-Befehl.

| Datei | Inhalt | Elemente | Ursprung |
|---|---|---|---|
| `pirates-nightmare-sea.svg` | ein `rect` mit `url(#pirate-sea-nm)` | 1 | Rahmen-px |
| `pirates-nightmare-scene.svg` | ganze statische Szene **ohne Meerfläche** (Wasser transparent), Schollen, Eisplatte, Inseln, Weg, Brücken, Rand, Tiere, Schneemann, Iglu, Eiszapfen | 944 | Rahmen-px |
| `aurora-reflection.svg` | Polarlicht-Spiegelung: 5 Bänder + Kernlinien + 50 Glitzerpunkte | 60 | Rahmen-px |
| `aurora-sky.svg` | Polarlicht-Saum oben (y −10…60), Verläufe `pirate-aurora-sky`, `pirate-aurora-veil`, 34 Strahlen | 36 | Rahmen-px |
| `orca.svg` | Orca ruhig, Teil `spout` (Fontäne) | 10 | Hai-Anker |
| `orca-bite.svg` | Orca Biss-Pose (Maul offen) statt `PIRATES_SHARK_BITE` | 10 | Hai-Anker |
| `whirl-ice.svg` | Eisloch-Strudel, Teile `eye0`, `eye1`, Eisbrocken-Ring | 15 | Strudel-Anker |
| `curl.svg` | Kringel weiß; Stellen = `PIRATES_CURLS` | 1 | Mitte |
| `flag.svg` | Wellenfahne Nordsee (optional), Teil `cloth`, Eiszapfen | 9 | Fuß (70,128) |
| `flake.svg`, `flakes.json` | Schneeflocke; 40 Stellen `[x, y, Maßstab, Ebene]` | 1 | Mitte |
| `figures.json` | Anker, Perioden, Hub, Ebenen (Werte unten) | – | – |

Ablage im Repo (Vorschlag): `src/scenes/pirates-nightmare-scene.js` mit `PIRATES_NM_SEA`, `PIRATES_NM_SCENE`, `PIRATES_NM_AURORA`, `PIRATES_NM_AURORA_SKY`, `PIRATES_NM_ORCA`, `PIRATES_NM_ORCA_BITE`, `PIRATES_NM_WHIRL`, `PIRATES_NM_CURL`, `PIRATES_NM_FLAG`, `PIRATES_NM_FLAKE`, `PIRATES_NM_FLAKES`. Reines Datenmodul.

`GRADIENTS` in `src/svg-figure.js` ergänzen (Kommentar: Token-Namen):
```js
'pirate-sea-nm': { type: 'linear', x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, '#4a90b8'], [1, '#235a86']] },
'pirate-aurora-sky': { type: 'linear', x1: 0, y1: 1, x2: 0, y2: 0, stops: [[0, 'rgba(142,255,192,0.95)'], [0.5, 'rgba(111,224,208,0.45)'], [1, 'rgba(208,164,255,0)']] },
'pirate-aurora-veil': { type: 'linear', x1: 0, y1: 1, x2: 0, y2: 0, stops: [[0, 'rgba(208,164,255,0.9)'], [1, 'rgba(208,164,255,0)']] },
```

Zeichenreihenfolge (von unten nach oben):
1. Meer: `pirates-nightmare-sea.svg`, wie heute über die ganze Fläche geklemmt.
2. Polarlicht-Spiegelung, animiert: einmal in ein eigenes Offscreen-Canvas rastern, pro Frame `drawImage` mit Alpha und Versatz.
3. Szene: `pirates-nightmare-scene.svg`, einmal je Größe gerastert wie `rasterizeScene`. Das Meer liegt hier nicht drin; `drawSceneOn` darf für diese Szene nicht `els[0]` als Meer nehmen.
4. Kringel, Strudel, Orca, Fahne wie heute.
5. Polarlicht-Saum, animiert.
6. Schneefall.
7. Türme, Gegner, Reichweite, HUD.

Beim Testen gemessen (Szene+Figuren über `drawElements`): Canvas-Bild gleicht der Zeichenfläche.

## Zustände
- **Polarlicht** (Spiegelung, gesamte Ebene): Alpha 0,5 ↔ 1,0 und Versatz (0,0) ↔ (−26,+4) px, 9 s hin und zurück, Sinus.
- **Polarlicht** (Saum oben): Alpha 0,55 ↔ 1,0 und Versatz (0,0) ↔ (+30,0) px, 7 s hin und zurück, Sinus.
- **Schnee**, zwei Ebenen nach `flakes.json[i][3]`:
  - Ebene 0: 14 s, Ebene 1: 20 s je Durchlauf.
  - Versatz linear (0,0) → (+30,+680) px; y modulo 680 im Bereich −10…670, x modulo 1280 ab −190.
  - Flocke mit Maßstab `flakes[i][2]` (0,7–1,4).
- **Orca ruhig**: wippt 3,2 px, 2,6 s, Sinus (wie Hai). Ursprung, Anker (381.2, 526) und `scale` 1.4 aus `PIRATE_MOTION.shark` übernehmen.
- **Fontäne**: Teil `spout`, alle 3,4 s. Im Zyklus: 0 % unsichtbar mit Maßstab 0,3, 10 % voll sichtbar mit Maßstab 1, 35 % unsichtbar mit Maßstab 1,2/1,3. Drehpunkt (6,−8).
- **Orca Biss**: `orca-bite.svg` statt `PIRATES_SHARK_BITE`, gleiche Zeiten und Spritzer wie der Hai (Gischt weiß).
- **Strudel**: `eye0`/`eye1` drehen 360° in 6 s; Körper und Eisbrocken stehen.
- **Kringel**: ±2 px, 3,2 s, Phasen 0/−1,1/−2,2 s.
- **Fahne** (optional; sonst Standard-`FLAG` auf `flagTiles` (0,1)): `cloth` skaliert um (2,−32): x 1 ↔ 0,9, y 1 ↔ 1,08, 1,2 s.
- **reduced motion**: alles steht in Anfangslage, Fontäne unsichtbar, Schnee an Startposition, Polarlicht mit Alpha 0,75 ohne Versatz.
- **Reichweite auf Schnee (nur diese Karte im Albtraum)**:
  - Ring `ink` mit Alpha `RANGE_STYLE.ringAlpha` (0,75), Breite 2, gestrichelt `[6, 5]`; Füllung `ink` mit Alpha 0,06 statt Weiß 0,08.
  - Grund: Weißer Ring und weiße Füllung sind auf `map-pirate-nm-snow` nicht sichtbar (Kontrast weiß/Schnee 1,1:1, `ink`/Schnee 15,7:1).
  - Gilt für gewählten Turm und Bauvorschau. Meteor-Kreis bleibt rot.
- **Normal-Look**: unverändert (`PIRATES_SCENE`). Endlos entfällt (`noEndless`).
- **Handy quer**: gleiches Bild skaliert, keine eigene Fassung.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/pirates-nightmare-scene.js` (neu) | Datenmodul mit den SVG-Strings und `PIRATES_NM_FLAKES` |
| `src/svg-figure.js` | drei `GRADIENTS`-Einträge |
| `src/painted-pirates.js` | Look `nightmare`: Meer-, Polarlicht- und Szene-Raster wählen, Orca/Orca-Biss/Eisloch/weiße Kringel statt Hai/Strudel, Fontäne, Polarlicht, Schnee pro Frame; Vorschaubild Albtraum |
| `src/render.js` | `rangeCircle`: Farbe aus `RANGE_STYLE.snow`, wenn Karte `pirates` und Look `nightmare` |
| `src/config.js` | `noNightmare` bei `pirates` entfernen (Spiel-Logik, Mensch entschieden im Brief); `RANGE_STYLE.snow = { ring: '#2b1a10', fill: '#2b1a10', fillAlpha: 0.06, dash: [6, 5] }`; `PIRATE_MOTION.nm` (Werte aus `figures.json`) |
| `docs/design/system/TOKENS.md` | neue Tokens (Orchestrator) |

## Tests
- Grün bleiben: `tests/game.test.js` B-289 (Weg, Bauen nur auf Inseln, Hai/Strudel-Position), `tests/painted.test.js` B-289, `tests/render.test.js` Reichweite.
- `tests/render.test.js`, Test zur Obergrenze von `RANGE_STYLE` (`maxFillAlpha`): `fillAlpha` 0,06 liegt darunter.
- Neu `tests/painted.test.js`:
  - (a) `parseFigure(PIRATES_NM_SCENE)` liefert 944 Elemente, keines mit unbekanntem Verlauf, keine NaN-Box; analog Meer 1, Polarlicht 60/36, Orca 10 (Teil `spout`), Strudel 15 (Teile `eye0`, `eye1`), Flocke 1, Fahne 9.
  - (b) Die Szene hat kein flächiges Element über einer Wasserkachel des Felds mit Füllung = `map-pirate-nm-snow`: keine Scholle sieht wie Insel aus. Prüfweg: jede Box mit Füllung #f5f8fc schneidet nur Inselkacheln oder den Rand.
  - (c) Alle 40 Flocken liegen in −190…1090 × −10…670.
- Neu `tests/render.test.js`: Reichweite im Albtraum `pirates` wird mit `ink` und Strich `[6,5]` gezeichnet, im Normal-Look weiß.
- e2e wie bisher; kein Balancing-Test betroffen (nur Optik, `noNightmare` entfällt wie im Brief).

## Messbare Abnahme
- Screenshots `#game` bei 1280x800, 1920x1080, 2560x1440 und 844x390 (Albtraum Pirateninseln) gleichen `NordseeDesktop.dc.html` bzw. `NordseeHandy.dc.html`:
  - Schiff in der Eisplatte, Orca auf (8,11), Eisloch auf (13,5), Truhe und Weg bis zum Rand sichtbar.
  - Kein leerer oder dunkler Streifen am Rand, keine Vignette.
  - Bei 2560x1440: Eisberg rechts oben und Iglu sichtbar, keine abgeschnittene Kante der Szene.
- Polarlicht-Bänder sind nur im Wasser sichtbar: Pixel auf Inselmitte (5,6) zeigt `map-pirate-nm-snow` ±4 je Kanal, mit Polarlicht an.
- Reichweite eines gewählten Turms auf (3,9) ist als dunkler gestrichelter Ring sichtbar (Screenshot); im Normal-Look unverändert weiß.
- Bauen auf (9,6), (12,6), (5,1) gelingt; auf (8,11), (13,5), (13,8) wird abgelehnt.
- Frame-Zeit wie Normal-Pirateninseln + höchstens 2 `drawImage` (Polarlicht) und 40 Flocken.
- `prefers-reduced-motion`: zwei Screenshots im Abstand von 2 s sind gleich.
- `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.

## Selbstprüfung gegen Referenz
- Kontur auf allen Kanten: ja.
- Wege laufen aus dem Bild: ja (Steg am Schiff, Truhe).
- Kein dunkler Rand: ja.
- Großes nur im Rand: ja (Eisberge, Walrosse, Iglu, Schneemann; im Feld nur kleine Schollen im Wasser).
- Rand rundum belebt: ja.
- Feldmitte luftig: ja.
- Effekte wiederverwendet: ja (ganze B-289-Geometrie, Hai-Mechanik inklusive Biss, Strudel-Augen, Kringel, Fahne). Neu sind nur Polarlicht und Schnee.
