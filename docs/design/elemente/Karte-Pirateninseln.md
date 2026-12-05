# Karte-Pirateninseln (B-289): gemalter Look der Karte Pirateninseln, Stil A "Comic, verspielt" (Meer, runde Sandinseln, Seilbrücken, Hai, Strudel, Schiff, Schatz)
Fläche: Claude Design, Fläche "Pirateninseln" → `Karte-Pirateninseln.dc.html` ("Kartenentwurf – Comic (Runde 1)"), Tweaks `showGrid`, `showShot`, `gefahr` (ruhig/aktiv). Backlog: B-289 (Optik als Folge-Eintrag). Stand: agent/b289-piraten-weg@1a4c3cd. Generator der Küsten (Wegwerf-Skript des designers) ist hier vollständig durch die fertigen Pfade ersetzt.

**Koordinaten.** Alle Werte und SVG unten in **Entwurfs-px**: Kachel 50, Feld x 300–1300, y 50–750, Kachel (c,r) = (300+50c, 50+50r). Umrechnung als Ganzes:
- Spiel-px (Kachel 40): `matrix(0.8 0 0 0.8 -240 -40)`; Rahmen-px (`FRAME_MARGIN` 50): `<g transform="matrix(0.8 0 0 0.8 -190 10)">…</g>`.
- Die SVG-Blöcke sind so geschrieben, dass sie wörtlich in diese Gruppe passen (Muster `src/painted-mine.js`: Szene als SVG-String, einmal gerastert).

## Maße

### Weg (freigegeben, unverändert)
- Wegpunkte (-1,3)→(4,3)→(4,6)→(2,6)→(2,10)→(10,10)→(10,7)→(16,7)→(16,11)→(18,11)→(18,3)→(20,3). Gezeichnete Linie: `M262 225 … L1340 225` (Start am Schiffsrumpf x 262 = Kachel −0,76; Ende an der Truhe x 1340 = Kachel 20,8).
- Schichten wie die Wiese (`path-*`), Breiten in Kachel: Schatten 1,12 (ink, Deckkraft .18), Kontur 0,92 `ink`, Rand 0,80 `path-edge`, Sand 0,68 `path-earth`, Mitte 0,32 `path-mid` (.8), dazu **rote Schatzspur**: 0,09 Kachel `flag-red`, Strich 0,24 / Lücke 0,20 Kachel, runde Enden. Helle Wegpunkte `path-dot` r 2.
- Brücken quer auf dem Weg (Weg ist an allen drei Stellen waagrecht): Steg x 258–356 (Kachel −0,84…1,12, Zeile 3), Brücke x 644–756 (Kacheln 6,88…9,12, Zeile 10), Brücke x 944–1006 (12,88…14,12, Zeile 7). Höhe 58 (1,16 Kachel), Planken senkrecht alle 12 px, Seile durchhängend (Durchhang 9), 4 Pfosten 12×22 je Brücke an den Enden.

### Inseln (Optik vor Kachelform, Vorgaben des Menschen 05.12.: runde Comic-Inseln wie Konzept A, große Bögen, Strand 0,6–0,8 Kachel, Gras als große Fläche innen)
- **Küste** je Insel als durchgehende große Bögen um die freigegebenen Inselkacheln: konvexe Ecken r 125 (2,5 Kacheln), konkave r 40, je höchstens halbe Kantenlänge; Ausnahme Ecke (13,6) der Mittelinsel r 55 (sonst bliebe Kachel (12,6) zu wenig Land). Gerade Stücke bis 12 px nach außen gewölbt, weiche Wellung ±6 px über 300 px plus ±2 px über 110 px. Fertige Pfade unter Formen/SVG (`c-west`, `c-mid`, `c-gold`) – wörtlich übernehmen, nicht neu berechnen.
- **Kachelregel** (eingebaut): Die Küste schneidet keinen Kreis r 21 um eine Insel-Kachelmitte und keinen Kreis r 22 um eine Wasser-Kachelmitte im Feld. **Buchten für Hai und Strudel**: Küste hält Abstand r 46 um (714,626) und r 42 um (975,327); Hai und Strudel samt Wellen liegen ganz im Wasser, zwischen Figur und Sand bleibt sichtbar Flachwasser (≥ 12 px).
- Inseln, die aus dem Bild laufen: Mitte-Süd unten (Spalten 9–11, bis Zeile 15), Schatzinsel rechts (Spalten 20–26, Zeilen 2–15; Ecke oben rechts Spalten 22–26 ab Zeile −2) und unten (Spalten 17–19). Zugrunde liegende Kachel-Umrisse (Ecken, Uhrzeigersinn):
- west: [[1,2],[2,2],[2,1],[6,1],[6,3],[7,3],[7,11],[6,11],[6,13],[2,13],[2,12],[1,12]]
- mid: [[9,6],[13,6],[13,13],[12,13],[12,16],[9,16]]
- gold: [[14,2],[15,2],[15,1],[19,1],[19,2],[22,2],[22,-2],[27,-2],[27,16],[17,16],[17,13],[15,13],[15,11],[14,11]]
- **Schichten** von außen: Schaumkante `water-glint` (Strich 36, gestrichelt 11/9, nur äußerer Rand sichtbar) → Flachwasser-Saum `map-pirate-shallow` (Strich 29, also 14,5 px vor der Küste) → **Strand** `water-sand`, Kontur `ink` 4,5 → **Gras** `map-meadow-2` mit Kontur `ink` 3: Parallelkurve der Küste 35 px (0,7 Kachel) nach innen, ±4 px über 140 px gewellt → Strand 0,6–0,8 Kachel ringsum, Gras als große Fläche innen → helle Grasflecken `map-meadow-1` Deckkraft .45 (Clip auf Gras). Sand und Gras sind beide bebaubar.
- **Prüfung Land/Wasser je Kachel** (10×10 Stichproben, Wegkacheln ausgenommen): jede Inselkachel ≥ 68 % Land, jede Wasserkachel ≤ 31 % Land; Hai-Kachel (8,11) und Strudel-Kachel (13,5) 0 % Land. Kacheln, die nur teilweise Land zeigen:
  - Inselkacheln (bebaubar) mit Wasseranteil: (1,2) 87 %, (1,11) 84 %, (2,12) 91 %, (5,1) 79 %, (5,11) 93 %, (5,12) 82 %, (6,10) 92 %, (9,6) 68 %, (9,11) 89 %, (10,6) 95 %, (11,6) 90 %, (12,6) 80 %, (14,5) 83 %, (14,10) 82 %, (15,1) 83 %, (15,12) 93 %, (17,13) 96 %
  - Wasserkacheln (nicht bebaubar) mit Strandanteil: (0,2) 6 %, (0,4) 14 %, (0,5) 12 %, (0,6) 10 %, (0,7) 15 %, (0,8) 18 %, (0,9) 17 %, (0,10) 8 %, (1,1) 9 %, (2,0) 9 %, (2,13) 7 %, (3,0) 14 %, (3,13) 14 %, (4,0) 7 %, (4,13) 12 %, (6,2) 9 %, (7,3) 10 %, (7,4) 10 %, (7,5) 11 %, (7,6) 10 %, (7,7) 12 %, (7,8) 14 %, (7,9) 14 %, (8,8) 13 %, (8,9) 14 %, (8,12) 11 %, (8,13) 12 %, (12,13) 18 %, (13,3) 6 %, (13,4) 4 %, (13,6) 11 %, (13,8) 31 %, (13,9) 18 %, (13,10) 12 %, (14,11) 5 %, (14,12) 5 %, (16,0) 6 %, (16,13) 14 %, (17,0) 14 %, (18,0) 9 %, (19,1) 11 %
  - Deutlich gerundete Ecken (< 85 % Land): (9,6) 68 %, (5,1) 79 %, (12,6) 80 %, (5,12) 82 %, (14,10) 82 %, (14,5) 83 %, (15,1) 83 %, (1,11) 84 %. Wasserkachel mit meistem Strand: (13,8) 31 % (unter der Brücke (13,7)).
- Bauen auf Strand einer Wasserkachel meldet wie heute "nicht bebaubar"; die Bau-Vorschau zeigt die echte Kachel.

### Meer
- Fläche: senkrechter Verlauf `map-pirate-sea-1` → `map-pirate-sea-2` über das ganze Bild (auch Außenrand, kein Abdunkeln zu den Rändern).
- Weiche Lichtflecken `water-glint` Deckkraft .16: Ellipsen (900,150,160,70) (150,420,130,80) (700,760,180,50) (1350,80,90,50) (975,620,40,90).
- Wellen-Kringel (`#cu`, 28×11, `water-glint`, Strich 2,6) an festen Stellen (linke obere Ecke x,y): [[430,767],[855,26],[647,169],[507,785],[588,758],[310,333],[853,242],[1018,28],[383,17],[230,412],[1089,49],[675,447],[687,372],[1203,27],[668,290],[1346,115],[1276,19],[927,123],[1073,745],[1002,654],[954,702],[520,6],[721,15],[992,739],[283,463],[754,321],[618,634],[422,63],[633,92],[783,122],[923,251],[79,434]]. Nie näher als 40 px an der Wegmitte, nicht an Schiff/Ungeheuer/Hai/Strudel. Bewegung: drei Gruppen (Index mod 3) schwingen 5 px waagrecht, 3,2 s, versetzt −1,1/−2,2 s.

### Hai (8,11) und Strudel (13,5)
- Hai: Anker (714,630) im linken Teil von (8,11), Figur 0,6-fach aus der Konzeptform, Breite ≈ 55 px (x 687–742), Rückenflosse bis y 603 (Brückenkante 604). Wellenring rx 21 ry 5 gestrichelt. Wippt 4 px, 2,6 s. Ganz im Wasser (Bucht r 46).
- Strudel: Anker (975,327), Körper rx 22 ry 15 `map-pirate-whirl` mit `ink` 3,5, Innenring `map-pirate-sea-1` gestrichelt, zwei Kringel-Augen (`#sp`, 15 px, `cream`) drehen 6 s, Grinsen `cream`. Außenring rx 25 ry 19 `water-glint` gestrichelt. Passt in 1 Kachel (±0,1), ganz im Wasser (Bucht r 42).

### Palmen auf den Inseln (Vorgabe Mensch: 3–5 je Insel)
- Klein: Palme 32×40 (0,64 × 0,8 Kachel), Fußpunkt = (x+15, y+38) der `<use>`-Box. Stehen auf Strand bzw. Randkacheln mit Teil-Land, nie auf Weg.
- Fußpunkte (Kachel): West (572,114) auf (5,1), (640,262) auf (6,4), (362,612) auf (1,11), (586,690) auf (5,12); Mitte (766,370) auf (9,6), (936,684) auf (12,12), (762,712) auf (9,13); Schatzinsel (1062,110) auf (15,1), (1012,562) auf (14,10), (1286,152) auf (19,2), (1196,708) auf (17,13). Dazu Palmengruppen auf den Hinderniskacheln (siehe unten).
- **Bauen**: Diese Palmen sind Deko auf bebaubaren Kacheln. Sie werden **nicht** ins Hintergrundbild gerastert, sondern als eigene Figuren gezeichnet und **entfallen, sobald auf ihrer Kachel ein Turm steht** (beim Verkauf kehren sie zurück). Bauen bleibt dort erlaubt (keine `obstacles`). Ein Turm auf der Kachel ist dadurch immer frei lesbar.

### Hindernisse
- (1,8) Palmengruppe: zwei Palmen (40×52 bei (348,438), 32×42 bei (366,452)) und Stein (24×15 bei (351,482)); Kronen ragen höchstens 12 px in (1,7) (Laub, kein Sockel).
- (19,9) Fels mit Palme: Palme 34×42 bei (1262,494), großer Stein 44×32 bei (1253,512), kleiner 22×15 bei (1250,530), Krebs `pirate-crab` bei (1280,531). Krone ragt höchstens 8 px in (19,8).

### Wasser-Deko (nur freie Wasserkacheln, nicht auf dem Weg)
- (11,2) Felsinselchen mit kleiner Palme, (9,4) treibendes Fass (wippt), (7,6) Flaschenpost (wippt), Steine (0,8) und (12,13).

### Außenrand (Rand gehört zum Entwurf)
- **Links (Meer)**: Piratenschiff x 30–270, y 22–326 (Kachel −5,4…−0,6 / −0,6…5,5), Bug am Steg (Zeile 3), wippt 4 px; Rumpf liegt über dem Wegbeginn, Gegner kommen "vom Deck". Wellenfahne des Spiels bleibt auf (0,1) als Fahne an einer Boje (`flagTiles` unverändert). Palmeninselchen x −20…152, y 352–462. Seeungeheuer (Konzept A, gespiegelt) x 0–296, y 490–704, ohne Banner und ohne Schriftzug (Mensch, Runde 2); darunter Meer mit 4 Wellen-Kringeln bei (40,724) (150,744) (236,716) (96,770). Möwen, Ruderboot oben (598–658, 22–44).
- **Rechts (Schatzinsel läuft weiter)**: X (`flag-red` mit `ink`, 68×68) und Schatztruhe Mitte (1340,225) am Wegende; Goldmünzen (Sprite) bei (1366,240); Fass (1392,186) und Kiste (1382,246); Piratenflagge am Mast x 1420, y 140–232 (weht); Zelt (1436–1544, 246–352); Palmen (x,y,b,h): (1440,−46,80,98) (1520,−28,88,108) (1540,238,80,98) (1318,296,66,82) (1428,388,80,98) (1528,416,84,104) (1326,470,70,86) (1318,590,64,78) (1528,560,78,96); Kompassrose Mitte (1460,632) r 54 auf `pirate-parchment`. Keine Palmkrone links von x 1305.
- **Unten**: Büsche (`#bu`) auf den auslaufenden Inseln bei (790,778) (858,784) (1196,778) (1270,772) (1345,770) (1430,776) (1560,730); nichts ragt über y 755 ins Feld.
- **Je Fensterbreite** (gemessen im grauen Bau): 1280x800: Seitenrand ≈ 3,2 Kacheln, oben/unten 1,25 (großteils unter den Leisten) → sichtbar: Schiffsbug, Steg, Ungeheuer-Schwanz, Truhe, Flagge, Zelt-Spitze, Kompass zu ⅔. 1920x1080 und 2560x1440: ≈ 4,7 Kacheln je Seite → ganzes Schiff außer Heck, Seeungeheuer, Zelt, Kompass, Palmenhain. Entwurf deckt 6 Kacheln seitlich und 1 oben/unten; darüber hinaus (`extentOf`, sehr breite oder hohe Fenster) Meer-Verlauf und Kringel links/oben/unten fortsetzen, rechts Schatzinsel-Gras mit Palmen im Raster wie `sideTrees` (Palmen statt Bäume, `hash01`), Küstenpfad läuft schon bis Spalte 27/Zeile 16. 844x390: Feld füllt die Höhe, Rand ≈ 5,1 Kacheln je Seite, davon von den HUD-Spalten verdeckt außen ≈ 3,8 → frei sichtbar links Spalte −1,3…0 (Steg, Bug), rechts 20…21,2 (X und Truhe ganz sichtbar, deshalb Truhe auf 20,8 und nicht weiter außen).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Meer oben / unten | `map-pirate-sea-1` → `map-pirate-sea-2` | #6fdbe0 → #2aa5b8 |
| Flachwasser-Saum, Rand des Strudel-Innenrings | `map-pirate-shallow` | #a8ece6 |
| Kringel, Schaum, Lichtflecken, Glanz | `water-glint` | #e8fbff |
| Sand, Seil-Strichel | `water-sand` | #e8d18a |
| Heller Sandfleck | `map-pirate-sand-light` (neu) | #f3e3a6 |
| Gras, Flecken | `map-meadow-2`, `map-meadow-1` | #6aa83f, #9bd25a |
| Büschel | `map-meadow-3` | #3f7a35 |
| Konturen überall | `ink` | #2b1a10 |
| Weg | `path-edge`, `path-earth`, `path-mid`, `path-dot` | #8f5f34, #d5a566, #e8c185, #fff2c8 |
| Schatzspur, X, Fahnen, Segelstreifen | `flag-red` | #c4452f |
| Planken / Fugen / Pfosten / Kanten-Licht | `wood-fig-a` / `wood-fig-b` / `wood-a` / `map-pirate-plank-light` (neu) | #c88a4c / #8a5326 / #a4672f / #e7b77a |
| Mast, Fahnenmast | `wood-b`, `wood-fig-c` | #7a4520, #a9703d |
| Truhe-Beschläge, Münzen | `gold`, Funkeln `gold-light`, Fenster `gold-btn-a` | #f2c14e, #ffe27a, #ffd45a |
| Segel, Augen, Zähne | `cream` | #fff3d2 |
| Strudel | `map-pirate-whirl` | #1d7f9a |
| Hai | `pirate-shark` | #7d93a8 |
| Seeungeheuer | `pirate-monster` | #5fb06a |
| Pergament (Kompass) | `pirate-parchment` | #f0dcae |
| Kanonenrohr-Mündung | `race-asphalt` | #5a5e68 |
- neu: `map-pirate-sea-1` = #6fdbe0, Meer oben
- neu: `map-pirate-sea-2` = #2aa5b8, Meer unten
- neu: `map-pirate-shallow` = #a8ece6, Flachwasser-Saum an den Küsten
- neu: `map-pirate-whirl` = #1d7f9a, Strudel-Körper
- neu: `map-pirate-sand-light` = #f3e3a6, helle Sandflecken
- neu: `map-pirate-plank-light` = #e7b77a, Lichtkante der Brückenplanken
- neu: `pirate-shark` = #7d93a8, Hai
- neu: `pirate-monster` = #5fb06a, Seeungeheuer
- neu: `pirate-parchment` = #f0dcae, Kompass
- neu: `pirate-rock` = #9aa3a8, `pirate-rock-dark` = #6f787e, Felsen
- neu: `pirate-crab` = #e0603a, Krebs; `pirate-shell` = #f7c9c0, Muschel; `pirate-star` = #ff9a5a, Seestern; `pirate-bottle` = #9fd8c4, Flaschenpost; `pirate-flower` = #ffd36a, Blüte

**Palette (Checkliste Neue Karte)**: Boden 3 Stufen = Gras `map-meadow-1..3` (auf Sand `water-sand`); Weg = `path-*` der Wiese + `flag-red`-Spur; Tupfen `dotKind: 'flower'` (`cream`, `pirate-flower`) im Gras, Muscheln/Seesterne im Sand; Bäume = Palme (eine Art); Fels `pirate-rock`/`-dark`; Klippe entfällt (Sandufer); Vignette keine; Licht: keines (Meer-Verlauf); Wasser `map-pirate-*`.
**Kontrast** (gemessen): `path-earth` zu `map-meadow-2` 1,3:1 und zu `water-sand` 1,5:1 – wie auf der Wiese trennt die `ink`-Kontur (0,92 Kachel) den Weg; Gras zu Sand 1,9:1 plus `ink`-Linie; `ink`-Küste zu `map-pirate-sea-1` 10,2:1; Türme (`stone-a`-Sockel mit `ink`) auf Gras wie Wiese, auf Sand 1,1:1 nur über Kontur und Schatten → Abnahme per Screenshot.

## Formen/SVG
Alle Blöcke im Entwurfs-Koordinatensystem (siehe oben), Reihenfolge = Zeichenreihenfolge.

### Symbole (defs)
```svg
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fdbe0"/><stop offset="1" stop-color="#2aa5b8"/></linearGradient>
<pattern id="plank" width="12" height="80" patternUnits="userSpaceOnUse"><rect width="12" height="80" fill="#c88a4c"/><path d="M12 0V80" stroke="#8a5326" stroke-width="2.5"/><circle cx="6" cy="6" r="1.3" fill="#8a5326"/></pattern>
<symbol id="cu" viewBox="0 0 30 12"><path d="M2 9 C6 1 13 1 15 6 C16 10 11 11 10 7" fill="none" stroke="#e8fbff" stroke-width="2.6" stroke-linecap="round"></path></symbol>
<symbol id="tf" viewBox="0 0 14 10"><path d="M3 10 l-2 -7 M6 10 l1 -9 M9 10 l4 -6" stroke="#3f7a35" stroke-width="2" stroke-linecap="round"></path></symbol>
<symbol id="sh" viewBox="0 0 12 12"><path d="M6 11 L1 5 C1 1 11 1 11 5Z" fill="#f7c9c0" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"></path><path d="M6 11 V3 M6 11 L3.5 3.5 M6 11 L8.5 3.5" stroke="#c4452f" stroke-width=".9"></path></symbol>
<symbol id="st" viewBox="0 0 12 12"><path d="M6 0.5 L7.4 4.4 L11.5 4.6 L8.2 7.1 L9.4 11.2 L6 8.8 L2.6 11.2 L3.8 7.1 L0.5 4.6 L4.6 4.4Z" fill="#ff9a5a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"></path></symbol>
<symbol id="palm" viewBox="0 0 84 104" overflow="visible"><ellipse cx="40" cy="98" rx="20" ry="5" fill="#2b1a10" opacity=".22"></ellipse><path d="M40 97 C43 72 36 52 44 30" fill="none" stroke="#2b1a10" stroke-width="12" stroke-linecap="round"></path><path d="M40 97 C43 72 36 52 44 30" fill="none" stroke="#a4672f" stroke-width="7" stroke-linecap="round"></path><path d="M38 80h7M39 64h7M40 48h6" stroke="#7a4520" stroke-width="2.5"></path><g fill="#6aa83f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"><path d="M44 30 C30 12 10 14 2 28 C18 22 30 25 44 30Z"></path><path d="M44 30 C58 10 78 14 84 27 C68 22 56 24 44 30Z"></path><path d="M44 30 C30 32 14 44 12 58 C24 45 33 38 44 30Z"></path><path d="M44 30 C60 33 72 45 72 59 C63 46 54 39 44 30Z"></path><path d="M44 30 C36 18 40 3 51 -2 C49 11 49 20 44 30Z" fill="#9bd25a"></path></g><circle cx="41" cy="35" r="4.5" fill="#7a4520" stroke="#2b1a10" stroke-width="2"></circle><circle cx="49" cy="34" r="4.5" fill="#7a4520" stroke="#2b1a10" stroke-width="2"></circle></symbol>
<symbol id="rock" viewBox="0 0 40 26" overflow="visible"><path d="M3 24 C2 12 10 3 20 3 C30 3 38 12 37 24Z" fill="#9aa3a8" stroke="#2b1a10" stroke-width="3"></path><path d="M25 7 C31 10 34 16 34 22 L37 24 C38 14 32 5 25 7Z" fill="#6f787e"></path><path d="M11 12 C14 8 18 7 21 8" fill="none" stroke="#e8fbff" stroke-width="2.5" stroke-linecap="round"></path></symbol>
<symbol id="bu" viewBox="0 0 44 28" overflow="visible"><path d="M3 26 C-1 16 8 8 15 11 C17 2 30 1 32 10 C40 8 46 18 41 26Z" fill="#6aa83f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"></path><path d="M12 17 C14 14 18 14 19 16 M27 14 C29 11 33 12 34 14" fill="none" stroke="#9bd25a" stroke-width="2.4" stroke-linecap="round"></path></symbol>
<symbol id="po" viewBox="0 0 12 22" overflow="visible"><rect width="12" height="22" rx="4" fill="#a4672f" stroke="#2b1a10" stroke-width="3"></rect><path d="M2,5h8" stroke="#2b1a10" stroke-width="2"></path></symbol>
<symbol id="sp" viewBox="-12 -12 24 24" overflow="visible"><path d="M0 0 a2 2 0 1 1 4 0 a4 4 0 1 1 -8 0 a6 6 0 1 1 12 0 a8 8 0 1 1 -16 0" fill="none" stroke="#fff3d2" stroke-width="2.6" stroke-linecap="round"></path></symbol>
```

### Küsten (Sand) und Gras
```svg
<path id="c-west" d="M354 175C362 166 380 161 387 151C394 140 388 121 396 112C404 103 419 98 434 95C448 93 466 96 481 96C497 96 512 96 527 98C541 99 556 100 568 105C579 111 590 118 595 130C601 141 593 164 598 175C603 186 616 190 625 197C635 204 649 207 655 217C660 227 656 244 657 257C657 270 657 283 657 297C657 310 657 322 657 337C656 352 655 370 654 384C653 398 652 411 653 423C654 436 657 447 658 460C660 474 661 490 661 503C662 517 663 529 661 543C659 557 657 576 649 586C640 596 617 591 608 600C599 610 599 627 596 642C593 657 598 680 590 690C582 700 563 701 550 704C537 707 523 709 510 709C497 709 485 704 470 703C456 703 436 709 425 703C414 697 413 678 405 668C397 659 384 655 375 646C367 637 358 628 353 617C349 605 348 591 347 577C346 563 347 547 346 532C345 518 341 504 339 492C338 479 336 469 337 456C337 443 342 428 343 413C345 398 346 382 346 368C347 354 347 342 347 328C346 315 344 302 343 288C342 275 342 261 341 247C341 234 337 219 339 207C341 195 346 185 354 175Z"/>
<path id="c-mid" d="M749 450C750 436 747 419 749 404C751 389 751 368 760 360C770 352 791 358 806 356C821 355 835 352 850 352C865 353 880 357 895 358C910 359 930 352 940 360C949 368 949 391 952 405C955 419 958 430 960 445C961 459 961 477 960 492C960 507 956 520 955 535C954 549 955 565 954 581C953 596 951 612 950 627C949 643 953 662 949 675C945 688 933 693 925 703C918 713 908 722 905 734C901 746 908 761 905 775C902 789 897 807 886 819C876 830 857 841 842 844C826 848 807 845 793 842C780 838 768 833 759 822C751 811 745 791 743 775C741 760 747 742 747 728C747 714 741 702 741 690C742 677 748 666 751 653C754 641 760 625 758 613C756 600 743 591 741 577C739 563 746 545 746 530C746 516 741 504 741 490C741 477 747 464 749 450Z"/>
<path id="c-gold" d="M997 175C1001 168 1016 160 1025 151C1035 143 1044 133 1054 125C1063 117 1070 109 1083 104C1096 100 1114 98 1130 96C1146 95 1163 96 1179 97C1195 97 1213 93 1225 97C1238 101 1246 109 1254 118C1262 127 1264 146 1275 151C1286 157 1306 152 1321 152C1337 152 1357 157 1370 153C1383 149 1397 139 1400 128C1404 118 1393 105 1393 88C1392 70 1394 43 1397 26C1401 9 1402 -1 1412 -12C1422 -23 1443 -35 1458 -40C1472 -45 1484 -42 1500 -43C1516 -44 1537 -49 1554 -47C1571 -46 1588 -41 1602 -34C1617 -27 1632 -19 1639 -5C1647 8 1647 30 1649 46C1650 62 1649 77 1649 91C1649 105 1648 118 1648 131C1648 145 1647 158 1649 171C1651 185 1656 198 1659 211C1661 225 1661 238 1662 252C1663 265 1665 278 1666 292C1666 305 1668 318 1667 332C1666 345 1661 359 1660 372C1658 385 1658 399 1657 412C1657 425 1657 439 1657 452C1657 466 1655 479 1656 492C1657 506 1662 519 1663 532C1664 546 1664 559 1664 573C1663 586 1661 599 1660 613C1659 626 1660 639 1658 653C1656 666 1650 676 1648 693C1645 710 1647 736 1644 754C1641 772 1637 786 1630 800C1623 813 1616 826 1603 836C1591 845 1571 852 1555 855C1540 858 1525 853 1509 853C1494 854 1478 857 1462 856C1446 856 1430 852 1414 853C1399 854 1383 859 1367 860C1351 861 1336 861 1320 861C1304 861 1288 863 1272 862C1257 861 1240 859 1225 855C1209 851 1192 848 1181 837C1169 827 1160 807 1156 792C1151 777 1158 762 1155 749C1153 735 1150 717 1141 709C1131 702 1113 707 1100 704C1086 701 1068 700 1059 691C1050 682 1046 664 1045 650C1043 636 1055 618 1049 608C1044 598 1020 602 1012 592C1005 583 1005 565 1002 551C1000 537 998 525 997 511C996 497 998 481 996 467C993 454 984 444 984 431C983 418 987 403 992 389C997 375 1009 360 1012 347C1015 333 1014 321 1012 309C1010 296 1000 284 998 271C995 258 996 244 997 231C997 218 999 200 999 191C999 182 993 181 997 175Z"/>
<path id="g-west" d="M388 191C391 183 388 188 394 182C400 175 419 160 425 151C431 142 423 132 428 127C433 123 444 128 456 127C467 126 482 120 496 122C509 124 523 138 535 141C547 143 562 130 567 137C572 143 562 165 564 179C567 194 574 214 583 224C591 233 609 234 616 236C623 238 624 229 624 235C624 241 619 259 618 272C618 285 618 299 618 312C619 325 622 338 622 352C623 366 624 381 623 393C622 406 617 416 616 428C615 441 615 456 618 468C620 481 629 491 630 503C631 514 625 527 623 537C622 547 626 557 620 563C615 569 600 567 591 574C583 580 574 592 569 603C564 614 565 629 562 640C559 651 561 663 553 668C545 674 527 673 514 672C500 672 485 665 471 665C458 664 441 674 435 672C429 669 440 659 436 649C432 640 421 623 411 616C401 609 380 609 376 607C372 605 385 611 385 605C386 599 377 582 377 569C377 556 385 541 384 530C383 518 375 509 373 498C371 486 371 471 372 459C374 448 381 439 382 428C384 416 384 401 383 388C383 376 381 365 379 352C377 339 373 324 374 310C375 297 385 284 385 270C385 257 375 243 376 229C377 216 385 199 388 191Z"/>
<path id="g-mid" d="M780 454C781 444 786 417 790 406C794 396 794 391 805 389C815 386 839 390 854 391C868 391 884 393 894 394C905 394 913 387 916 394C920 401 917 422 918 437C919 451 921 469 922 481C923 493 923 496 923 507C923 518 920 535 920 548C920 561 923 573 923 585C923 598 921 610 919 623C917 635 910 652 911 660C911 668 926 665 922 670C918 674 895 678 887 687C878 696 875 712 872 725C869 738 872 751 869 764C866 777 863 794 855 802C847 810 832 813 821 813C811 813 801 809 793 801C785 794 775 781 774 768C772 756 785 739 785 726C786 713 778 702 777 691C777 679 780 670 782 658C783 647 788 634 789 622C790 610 789 598 786 586C784 574 776 562 774 549C772 537 773 525 775 511C776 498 782 477 782 467C783 458 779 464 780 454Z"/>
<path id="g-gold" d="M1036 176C1039 176 1040 184 1048 180C1055 176 1076 158 1081 151C1086 144 1074 142 1080 140C1085 137 1101 141 1113 138C1124 135 1136 125 1148 123C1160 121 1174 127 1186 129C1199 130 1215 130 1222 133C1229 136 1222 139 1227 146C1231 153 1239 168 1250 175C1260 182 1275 185 1288 188C1301 191 1314 191 1329 191C1344 190 1362 189 1376 185C1391 181 1405 175 1415 164C1425 154 1433 135 1435 121C1438 107 1432 93 1431 79C1429 65 1425 50 1427 37C1430 24 1438 9 1447 2C1457 -5 1473 -3 1485 -6C1498 -9 1509 -15 1522 -15C1536 -15 1552 -10 1567 -5C1582 -1 1605 1 1612 10C1620 20 1612 41 1612 54C1612 67 1612 79 1612 91C1613 104 1616 117 1617 130C1617 142 1614 155 1614 167C1614 179 1615 191 1617 204C1619 217 1625 232 1628 246C1630 259 1633 273 1633 287C1634 301 1631 315 1629 328C1628 341 1624 354 1624 366C1623 379 1626 391 1626 404C1626 416 1625 429 1623 443C1622 456 1616 472 1616 486C1617 499 1622 509 1625 522C1628 535 1633 550 1633 563C1633 576 1625 589 1623 602C1621 615 1622 628 1622 641C1621 653 1622 665 1620 677C1618 689 1613 699 1610 714C1607 729 1608 751 1604 767C1600 782 1596 800 1586 809C1576 817 1558 815 1543 817C1529 820 1512 821 1499 822C1485 823 1475 825 1463 824C1450 822 1436 815 1423 814C1410 814 1398 816 1386 819C1373 822 1362 829 1349 830C1337 832 1325 827 1312 826C1300 825 1285 823 1272 823C1259 822 1247 827 1235 824C1223 822 1208 819 1200 810C1193 801 1195 784 1192 771C1190 758 1189 746 1186 733C1182 721 1179 706 1171 695C1162 684 1148 672 1136 668C1123 663 1105 670 1096 666C1086 662 1080 653 1079 644C1078 634 1091 621 1089 609C1086 596 1075 575 1065 567C1054 559 1032 563 1027 560C1022 557 1032 557 1034 549C1035 541 1034 524 1034 512C1034 499 1037 485 1033 473C1030 461 1017 451 1015 439C1012 427 1018 410 1021 399C1024 388 1030 382 1033 371C1035 360 1036 347 1037 335C1038 322 1039 306 1039 294C1038 282 1035 273 1034 262C1034 250 1035 238 1035 225C1034 212 1030 190 1030 182C1030 174 1033 176 1036 176Z"/>
```
Zeichnen: Schaum `<use href="#c-*" fill="#a8ece6" stroke="#e8fbff" stroke-width="36" stroke-dasharray="11 9" stroke-linejoin="round"/>`, dann Flachwasser (Strich 29 `#a8ece6`), Sand (`#e8d18a`, `ink` 4,5), Gras (`#6aa83f`, `ink` 3), Grasflecken im Clip `g-*`. Kleindeko (flach, je Feldkachel deterministisch): Büschel `#tf` 14×10 nur im Gras (Anteil 24 %), Blüten r 2,6 (14 %), Muscheln `#sh`/Seesterne `#st` 12×12 und helle Sandflecken (rx 9, ry 4) nur im Strandsaum, mindestens 8 px innerhalb der Küste .

### Weg
```svg
<!-- Weg: Schatten, Kontur, Rand, Sand, helle Mitte, rote Schatzspur -->
<g fill="none" stroke-linejoin="round"><path d="M262 225L525 225L525 375L425 375L425 575L825 575L825 425L1125 425L1125 625L1225 625L1225 225L1340 225" stroke="#2b1a10" stroke-width="56" opacity=".18"></path><path d="M262 225L525 225L525 375L425 375L425 575L825 575L825 425L1125 425L1125 625L1225 625L1225 225L1340 225" stroke="#2b1a10" stroke-width="46"></path><path d="M262 225L525 225L525 375L425 375L425 575L825 575L825 425L1125 425L1125 625L1225 625L1225 225L1340 225" stroke="#8f5f34" stroke-width="40"></path><path d="M262 225L525 225L525 375L425 375L425 575L825 575L825 425L1125 425L1125 625L1225 625L1225 225L1340 225" stroke="#d5a566" stroke-width="34"></path><path d="M262 225L525 225L525 375L425 375L425 575L825 575L825 425L1125 425L1125 625L1225 625L1225 225L1340 225" stroke="#e8c185" stroke-width="16" opacity=".8"></path><path d="M262 225L525 225L525 375L425 375L425 575L825 575L825 425L1125 425L1125 625L1225 625L1225 225L1340 225" stroke="#c4452f" stroke-width="4.5" stroke-dasharray="12 10" stroke-linecap="round"></path></g>
<g fill="#fff2c8"><circle cx="390" cy="212" r="2"></circle><circle cx="538" cy="300" r="2"></circle><circle cx="414" cy="520" r="2"></circle><circle cx="610" cy="586" r="2"></circle><circle cx="836" cy="480" r="2"></circle><circle cx="1060" cy="436" r="2"></circle><circle cx="1136" cy="560" r="2"></circle><circle cx="1212" cy="300" r="2"></circle></g>
```

### Brücken
```svg
<!-- Brücken: Steg (0,3), Brücke (7-8,10), Brücke (13,7) -->
<g><rect x="258" y="196" width="98" height="58" rx="5" fill="url(#plank)" stroke="#2b1a10" stroke-width="4"></rect><path d="M262,199 H352" stroke="#e7b77a" stroke-width="2" opacity=".7"></path><path d="M258,192 Q307,205 356,192 M258,252 Q307,265 356,252" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"></path><path d="M258,192 Q307,205 356,192 M258,252 Q307,265 356,252" fill="none" stroke="#e8d18a" stroke-width="2.4" stroke-dasharray="4 3"></path><use href="#po" x="252" y="184" width="12" height="22"></use><use href="#po" x="350" y="184" width="12" height="22"></use><use href="#po" x="252" y="244" width="12" height="22"></use><use href="#po" x="350" y="244" width="12" height="22"></use></g><g><rect x="644" y="546" width="112" height="58" rx="5" fill="url(#plank)" stroke="#2b1a10" stroke-width="4"></rect><path d="M648,549 H752" stroke="#e7b77a" stroke-width="2" opacity=".7"></path><path d="M644,542 Q700,555 756,542 M644,602 Q700,615 756,602" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"></path><path d="M644,542 Q700,555 756,542 M644,602 Q700,615 756,602" fill="none" stroke="#e8d18a" stroke-width="2.4" stroke-dasharray="4 3"></path><use href="#po" x="638" y="534" width="12" height="22"></use><use href="#po" x="750" y="534" width="12" height="22"></use><use href="#po" x="638" y="594" width="12" height="22"></use><use href="#po" x="750" y="594" width="12" height="22"></use></g><g><rect x="944" y="396" width="62" height="58" rx="5" fill="url(#plank)" stroke="#2b1a10" stroke-width="4"></rect><path d="M948,399 H1002" stroke="#e7b77a" stroke-width="2" opacity=".7"></path><path d="M944,392 Q975,405 1006,392 M944,452 Q975,465 1006,452" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"></path><path d="M944,392 Q975,405 1006,392 M944,452 Q975,465 1006,452" fill="none" stroke="#e8d18a" stroke-width="2.4" stroke-dasharray="4 3"></path><use href="#po" x="938" y="384" width="12" height="22"></use><use href="#po" x="1000" y="384" width="12" height="22"></use><use href="#po" x="938" y="444" width="12" height="22"></use><use href="#po" x="1000" y="444" width="12" height="22"></use></g>
```

### Wasser-Deko
```svg
<!-- Wasser-Deko auf freien Wasserkacheln: Felsinselchen (11,2), Fass (9,4), Flaschenpost (7,6), Steine (0,8) (12,13) -->
<g><ellipse cx="875" cy="190" rx="26" ry="10" fill="#e8d18a" stroke="#2b1a10" stroke-width="3.5"></ellipse><use href="#palm" x="855" y="136" width="40" height="52"></use><use href="#rock" x="866" y="176" width="24" height="16"></use></g>
<g class="bob"><ellipse cx="775" cy="292" rx="18" ry="4" fill="none" stroke="#e8fbff" stroke-width="2.5"></ellipse><rect x="762" y="258" width="26" height="32" rx="8" fill="#a4672f" stroke="#2b1a10" stroke-width="3.5"></rect><path d="M763,269 H787 M763,280 H787" stroke="#2b1a10" stroke-width="3"></path></g>
<g class="bob"><path d="M660,384 Q675,392 690,384" fill="none" stroke="#e8fbff" stroke-width="2.5" stroke-linecap="round"></path><g transform="rotate(-28 675 376)"><rect x="664" y="370" width="22" height="11" rx="5" fill="#9fd8c4" stroke="#2b1a10" stroke-width="2.5"></rect><rect x="685" y="372" width="7" height="7" rx="2" fill="#a4672f" stroke="#2b1a10" stroke-width="2"></rect><path d="M668,375 h12" stroke="#f0dcae" stroke-width="3"></path></g></g>
<use href="#rock" x="312" y="466" width="26" height="17"></use><use href="#rock" x="912" y="722" width="28" height="18"></use>
```

### Hai (beide Zustände; `sc-if` = Zustand ruhig/aktiv)
```svg
<!-- Hai (8,11) -->
<sc-if value="{{calm}}" hint-placeholder-val="{{true}}">
<g><ellipse cx="714" cy="640" rx="21" ry="5" fill="none" stroke="#e8fbff" stroke-width="2.5" stroke-dasharray="7 5"></ellipse>
<g class="bob"><g transform="translate(714 630) scale(.6) translate(-706 -650)">
<path d="M676,650 L690,606 C700,620 708,636 710,646Z" fill="#7d93a8" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"></path>
<path d="M660,670 C664,642 700,630 730,640 C746,647 752,660 750,670Z" fill="#7d93a8" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"></path>
<path d="M694,656 Q718,676 746,656 Q718,666 694,656Z" fill="#ffffff" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"></path>
<path d="M700,660 l4,4 l4,-3 l4,4 l4,-3 l4,4 l4,-3 l4,3 l4,-3 l4,2" fill="none" stroke="#2b1a10" stroke-width="1.6"></path>
<circle cx="722" cy="646" r="5" fill="#fff3d2" stroke="#2b1a10" stroke-width="2"></circle><circle cx="724" cy="647" r="2.2" fill="#2b1a10"></circle><path d="M714,639 l12,-4" stroke="#2b1a10" stroke-width="3" stroke-linecap="round"></path>
<path d="M662,670 H750" stroke="#e8fbff" stroke-width="4" stroke-linecap="round"></path></g></g></g>
</sc-if>
<sc-if value="{{active}}" hint-placeholder-val="{{false}}">
<g><ellipse cx="714" cy="640" rx="22" ry="6" fill="#e8fbff" opacity=".6"></ellipse>
<g transform="translate(712 620) rotate(-24) scale(.58) translate(-706 -650)">
<path d="M676,650 L690,606 C700,620 708,636 710,646Z" fill="#7d93a8" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"></path>
<path d="M660,680 C660,642 700,630 732,640 C750,646 756,664 752,680Z" fill="#7d93a8" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"></path>
<path d="M700,650 Q728,640 754,648 L752,676 Q726,684 702,668Z" fill="#c4452f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"></path>
<path d="M704,652 l5,7 l5,-6 l5,7 l5,-6 l5,7 l5,-6 l5,6 M704,666 l5,-6 l5,6 l5,-6 l5,6 l5,-6 l5,6" fill="#fff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"></path>
<circle cx="716" cy="640" r="5" fill="#fff3d2" stroke="#2b1a10" stroke-width="2"></circle><circle cx="718" cy="640" r="2.2" fill="#2b1a10"></circle></g>
<g fill="#e8fbff" stroke="#2b1a10" stroke-width="1.5"><circle cx="692" cy="628" r="3"></circle><circle cx="738" cy="626" r="3"></circle><circle cx="734" cy="612" r="2.2"></circle><circle cx="696" cy="612" r="2.2"></circle></g></g>
</sc-if>
```

### Strudel
```svg
<!-- Strudel (13,5) -->
<g><ellipse cx="975" cy="327" rx="25" ry="19" fill="none" stroke="#e8fbff" stroke-width="2.5" stroke-dasharray="6 6"></ellipse>
<ellipse cx="975" cy="327" rx="22" ry="15" fill="#1d7f9a" stroke="#2b1a10" stroke-width="3.5"></ellipse>
<ellipse cx="975" cy="327" rx="15" ry="9.5" fill="none" stroke="#6fdbe0" stroke-width="2" stroke-dasharray="7 4"></ellipse>
<g class="spin {{whirlFast}}"><use href="#sp" x="959" y="314" width="15" height="15"></use></g><g class="spin {{whirlFast}}"><use href="#sp" x="976" y="314" width="15" height="15"></use></g>
<path d="M968,334 Q975,338 983,333" fill="none" stroke="#fff3d2" stroke-width="2" stroke-linecap="round"></path></g>
<sc-if value="{{active}}" hint-placeholder-val="{{false}}"><g class="spin fast"><ellipse cx="975" cy="327" rx="30" ry="22" fill="none" stroke="#a8ece6" stroke-width="3" stroke-dasharray="14 10" stroke-linecap="round"></ellipse></g></sc-if>
<!-- Palmen auf Inseln (klein, Strandsaum/Randkacheln; verschwinden, wenn auf der Kachel gebaut wird) -->
<g><use href="#palm" x="557" y="76" width="32" height="40"></use><use href="#palm" x="625" y="224" width="32" height="40"></use><use href="#palm" x="347" y="574" width="32" height="40"></use><use href="#palm" x="571" y="652" width="32" height="40"></use><use href="#palm" x="751" y="332" width="32" height="40"></use><use href="#palm" x="921" y="646" width="32" height="40"></use><use href="#palm" x="747" y="674" width="32" height="40"></use><use href="#palm" x="1047" y="72" width="32" height="40"></use><use href="#palm" x="997" y="524" width="32" height="40"></use><use href="#palm" x="1271" y="114" width="32" height="40"></use><use href="#palm" x="1181" y="670" width="32" height="40"></use></g>
```

### Palmen auf Inseln und Hindernisse
```svg
<!-- Palmen auf Inseln (klein, Strandsaum/Randkacheln; verschwinden, wenn auf der Kachel gebaut wird) -->
<g><use href="#palm" x="557" y="76" width="32" height="40"></use><use href="#palm" x="625" y="224" width="32" height="40"></use><use href="#palm" x="347" y="574" width="32" height="40"></use><use href="#palm" x="571" y="652" width="32" height="40"></use><use href="#palm" x="751" y="332" width="32" height="40"></use><use href="#palm" x="921" y="646" width="32" height="40"></use><use href="#palm" x="747" y="674" width="32" height="40"></use><use href="#palm" x="1047" y="72" width="32" height="40"></use><use href="#palm" x="997" y="524" width="32" height="40"></use><use href="#palm" x="1271" y="114" width="32" height="40"></use><use href="#palm" x="1181" y="670" width="32" height="40"></use></g>
<!-- Hindernisse: Palmengruppe (1,8), Felsen mit Krebs (19,9) -->
<g><use href="#palm" x="348" y="438" width="40" height="52"></use><use href="#palm" x="366" y="452" width="32" height="42"></use><use href="#rock" x="351" y="482" width="24" height="15"></use></g>
<g><use href="#palm" x="1262" y="494" width="34" height="42"></use><use href="#rock" x="1253" y="512" width="44" height="32"></use><use href="#rock" x="1250" y="530" width="22" height="15"></use>
<g transform="translate(1280 531)"><ellipse cx="0" cy="0" rx="8" ry="5.5" fill="#e0603a" stroke="#2b1a10" stroke-width="2"></ellipse><path d="M-7,-2 q-6,-6 -2,-9 M7,-2 q6,-6 2,-9" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linecap="round"></path><circle cx="-3" cy="-6" r="1.8" fill="#2b1a10"></circle><circle cx="3" cy="-6" r="1.8" fill="#2b1a10"></circle></g></g>
```

### Rand links: Schiff, Wellenfahne
```svg
<!-- Rand links: Piratenschiff (Start, Steg Zeile 3) -->
<g transform="translate(0 -50)"><g class="bob">
<ellipse cx="152" cy="376" rx="128" ry="14" fill="#e8fbff" opacity=".55"></ellipse>
<rect x="146" y="78" width="11" height="214" fill="#7a4520" stroke="#2b1a10" stroke-width="3.5"></rect>
<g class="wave"><path d="M157,72 L204,80 L194,92 L206,104 L157,100Z" fill="#2b1a10" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"></path><circle cx="176" cy="88" r="5" fill="#fff3d2"></circle></g>
<rect x="128" y="104" width="46" height="16" rx="3" fill="#a4672f" stroke="#2b1a10" stroke-width="3.5"></rect>
<path d="M96,130 C130,120 176,120 210,130 C218,170 218,210 210,246 C176,238 130,238 96,246 C88,210 88,170 96,130Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="4.5" stroke-linejoin="round"></path>
<path d="M98,150 C130,142 176,142 212,150 M95,226 C130,218 176,218 213,226" fill="none" stroke="#c4452f" stroke-width="9"></path>
<circle cx="153" cy="186" r="22" fill="#2b1a10"></circle><circle cx="145" cy="183" r="5.5" fill="#fff3d2"></circle><circle cx="161" cy="183" r="5.5" fill="#fff3d2"></circle><rect x="144" y="196" width="18" height="9" rx="2" fill="#fff3d2"></rect>
<path d="M34,292 L270,292 C262,344 232,372 190,376 L96,376 C60,372 40,334 34,292Z" fill="#8a5326" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round"></path>
<path d="M40,316 H264" stroke="#c88a4c" stroke-width="7"></path><path d="M40,312 H264 M42,321 H262" stroke="#2b1a10" stroke-width="2"></path>
<rect x="30" y="246" width="70" height="48" rx="4" fill="#a4672f" stroke="#2b1a10" stroke-width="4.5"></rect><rect x="44" y="258" width="16" height="16" rx="3" fill="#ffd45a" stroke="#2b1a10" stroke-width="3"></rect><rect x="70" y="258" width="16" height="16" rx="3" fill="#ffd45a" stroke="#2b1a10" stroke-width="3"></rect>
<g fill="#2b1a10"><circle cx="110" cy="342" r="9"></circle><circle cx="155" cy="344" r="9"></circle><circle cx="200" cy="342" r="9"></circle></g><g fill="#5a5e68"><circle cx="110" cy="342" r="5"></circle><circle cx="155" cy="344" r="5"></circle><circle cx="200" cy="342" r="5"></circle></g>
<path d="M232,292 L268,272" stroke="#2b1a10" stroke-width="5" stroke-linecap="round"></path><path d="M232,292 L268,272" stroke="#c88a4c" stroke-width="2.5" stroke-linecap="round"></path>
</g></g>
<!-- Wellenfahne (0,1) wie im Spiel -->
<g><ellipse cx="318" cy="146" rx="12" ry="5" fill="#c4452f" stroke="#2b1a10" stroke-width="2.5"></ellipse><path d="M318,146 V96" stroke="#2b1a10" stroke-width="5" stroke-linecap="round"></path><path d="M318,146 V96" stroke="#a9703d" stroke-width="2.5"></path><path d="M320,98 L350,104 L342,113 L350,122 L320,126Z" fill="#c4452f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"></path><text x="331" y="120" text-anchor="middle" font-size="17" fill="#fff3d2" stroke="#2b1a10" stroke-width="3" paint-order="stroke">1</text></g>
```

### Rand links: Palmeninselchen
```svg
<!-- Rand links: Palmeninselchen -->
<g><path d="M-20,372 C40,352 120,362 140,400 C152,436 110,462 60,462 C20,460 -10,452 -20,442Z" fill="#a8ece6" stroke="#a8ece6" stroke-width="22" stroke-linejoin="round"></path><path d="M-20,372 C40,352 120,362 140,400 C152,436 110,462 60,462 C20,460 -10,452 -20,442Z" fill="#e8d18a" stroke="#2b1a10" stroke-width="4.5" stroke-linejoin="round"></path><use href="#palm" x="14" y="334" width="74" height="92"></use><use href="#palm" x="74" y="362" width="56" height="70"></use><use href="#st" x="104" y="436" width="12" height="12"></use><use href="#sh" x="30" y="440" width="12" height="12"></use></g>
```

### Rand links unten: Seeungeheuer
```svg
<!-- Rand links unten: Seeungeheuer (gespiegelt) -->
<g transform="translate(1600 0) scale(-1 1)">
<path d="M1352,640 C1360,600 1400,600 1408,640" fill="#5fb06a" stroke="#2b1a10" stroke-width="5"></path><path d="M1416,650 C1424,618 1452,618 1460,650" fill="#5fb06a" stroke="#2b1a10" stroke-width="5"></path><path d="M1342,642 H1470" stroke="#e8fbff" stroke-width="3" stroke-linecap="round"></path>
<g class="bob"><path d="M1478,650 C1470,560 1500,500 1546,492 C1590,486 1606,530 1600,560 L1600,650Z" fill="#5fb06a" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round"></path>
<g fill="#ffd45a" stroke="#2b1a10" stroke-width="3"><path d="M1494,560 l8,-14 l6,14Z"></path><path d="M1512,520 l10,-14 l5,16Z"></path></g>
<circle cx="1544" cy="530" r="16" fill="#fff3d2" stroke="#2b1a10" stroke-width="4"></circle><circle cx="1548" cy="534" r="7" fill="#2b1a10"></circle><circle cx="1551" cy="531" r="2.2" fill="#fff3d2"></circle>
<path d="M1566,520 C1576,516 1590,518 1600,524 L1600,548 C1588,548 1574,544 1566,520Z" fill="#2b1a10"></path><path d="M1530,512 L1600,526" stroke="#2b1a10" stroke-width="3"></path>
<path d="M1512,584 Q1550,612 1594,586 Q1552,598 1512,584Z" fill="#c4452f" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"></path><path d="M1524,588 l4,7 l4,-6 M1572,590 l4,7 l4,-6" fill="#fff" stroke="#2b1a10" stroke-width="2"></path></g>
<path d="M1474,640 C1450,690 1376,704 1352,682 C1338,668 1350,650 1362,660" fill="none" stroke="#2b1a10" stroke-width="18" stroke-linecap="round"></path><path d="M1474,640 C1450,690 1376,704 1352,682 C1338,668 1350,650 1362,660" fill="none" stroke="#5fb06a" stroke-width="11" stroke-linecap="round"></path>
<g fill="#ffd45a" stroke="#2b1a10" stroke-width="2"><circle cx="1420" cy="694" r="3"></circle><circle cx="1396" cy="699" r="3"></circle><circle cx="1374" cy="694" r="3"></circle></g>
</g>
<g class="drift d1"><use href="#cu" x="40" y="724" width="28" height="11"></use><use href="#cu" x="150" y="744" width="28" height="11"></use><use href="#cu" x="236" y="716" width="28" height="11"></use><use href="#cu" x="96" y="770" width="28" height="11"></use></g>
```

### Rand rechts: Palmen, Zelt, Flagge, Kisten, X, Truhe, Kompass
```svg
<!-- Rand rechts: Palmenhain, Lager, Schatz -->
<use href="#palm" x="1440" y="-46" width="80" height="98"></use><use href="#palm" x="1520" y="-28" width="88" height="108"></use><use href="#palm" x="1540" y="238" width="80" height="98"></use><use href="#palm" x="1318" y="296" width="66" height="82"></use><use href="#palm" x="1428" y="388" width="80" height="98"></use><use href="#palm" x="1528" y="416" width="84" height="104"></use><use href="#palm" x="1326" y="470" width="70" height="86"></use><use href="#palm" x="1318" y="590" width="64" height="78"></use><use href="#palm" x="1528" y="560" width="78" height="96"></use>
<g><path d="M1436,350 L1490,262 L1544,350Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"></path><path d="M1463,306 L1517,306 M1450,328 L1530,328" stroke="#c4452f" stroke-width="7"></path><path d="M1490,262 L1474,350 L1506,350Z" fill="#2b1a10"></path><path d="M1490,262 V246" stroke="#2b1a10" stroke-width="4" stroke-linecap="round"></path><ellipse cx="1490" cy="352" rx="58" ry="6" fill="#2b1a10" opacity=".2"></ellipse></g>
<g><path d="M1420,232 V140" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"></path><path d="M1420,232 V140" stroke="#a9703d" stroke-width="3"></path><g class="wave"><path d="M1422,142 L1464,146 L1456,160 L1466,174 L1422,172Z" fill="#c4452f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"></path><path d="M1432,150 L1450,166 M1450,150 L1432,166" stroke="#fff3d2" stroke-width="3" stroke-linecap="round"></path></g></g>
<g><rect x="1382" y="246" width="30" height="26" rx="3" fill="#c88a4c" stroke="#2b1a10" stroke-width="3"></rect><path d="M1382,259 H1412 M1397,246 V272" stroke="#8a5326" stroke-width="2.5"></path><rect x="1392" y="186" width="24" height="30" rx="8" fill="#a4672f" stroke="#2b1a10" stroke-width="3"></rect><path d="M1393,196 H1415 M1393,206 H1415" stroke="#2b1a10" stroke-width="2.5"></path></g>
<path d="M1306,192 L1374,260 M1374,192 L1306,260" stroke="#2b1a10" stroke-width="16" stroke-linecap="round"></path><path d="M1306,192 L1374,260 M1374,192 L1306,260" stroke="#c4452f" stroke-width="9" stroke-linecap="round"></path>
<g><rect x="1312" y="210" width="56" height="36" rx="4" fill="#c88a4c" stroke="#2b1a10" stroke-width="4"></rect><path d="M1312,212 C1312,186 1368,186 1368,212Z" fill="#a4672f" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"></path><path d="M1325,193 V246 M1355,193 V246" stroke="#f2c14e" stroke-width="6"></path><rect x="1333" y="212" width="14" height="13" rx="3" fill="#f2c14e" stroke="#2b1a10" stroke-width="3"></rect><path d="M1376,190 l3,-9 l3,9 l9,3 l-9,3 l-3,9 l-3,-9 l-9,-3Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2"></path></g>
<g><circle cx="1460" cy="632" r="54" fill="#f0dcae" stroke="#2b1a10" stroke-width="4.5"></circle><circle cx="1460" cy="632" r="42" fill="none" stroke="#8f5f34" stroke-width="2" stroke-dasharray="3 5"></circle><path d="M1460,596 L1467,625 L1496,632 L1467,639 L1460,668 L1453,639 L1424,632 L1453,625Z" fill="none" stroke="#2b1a10" stroke-width="2.5" transform="rotate(45 1460 632)"></path><path d="M1460,586 L1469,623 L1506,632 L1469,641 L1460,678 L1451,641 L1414,632 L1451,623Z" fill="#c4452f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"></path><path d="M1460,586 L1469,623 L1460,632Z M1506,632 L1469,641 L1460,632Z M1460,678 L1451,641 L1460,632Z M1414,632 L1451,623 L1460,632Z" fill="#fff3d2" opacity=".85"></path><circle cx="1460" cy="632" r="7" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.5"></circle><text x="1460" y="584" text-anchor="middle" font-size="17" fill="#2b1a10">N</text></g>
```

### Rand unten und oben
```svg
<!-- Rand unten: Büsche auf den auslaufenden Inseln, Möwen, Ruderboot oben -->
<use href="#bu" x="768" y="764" width="44" height="28"></use><use href="#bu" x="840.4" y="772.8" width="35.2" height="22.400000000000002"></use><use href="#bu" x="1174" y="764" width="44" height="28"></use><use href="#bu" x="1250.2" y="759.4" width="39.6" height="25.2"></use><use href="#bu" x="1323" y="756" width="44" height="28"></use><use href="#bu" x="1410.2" y="763.4" width="39.6" height="25.2"></use><use href="#bu" x="1538" y="716" width="44" height="28"></use>
<g fill="none" stroke="#2b1a10" stroke-width="3" stroke-linecap="round"><path d="M420,24 q8,-8 16,0 q8,-8 16,0"></path><path d="M980,30 q7,-7 14,0 q7,-7 14,0"></path><path d="M1210,18 q6,-6 12,0 q6,-6 12,0"></path><path d="M60,470 q6,-6 12,0 q6,-6 12,0"></path></g>
<g class="bob"><path d="M598,22 H650 C646,34 636,40 624,40 C612,40 602,34 598,22Z" fill="#a4672f" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"></path><path d="M604,28 H644" stroke="#7a4520" stroke-width="2.5"></path><path d="M612,30 L590,44 M636,30 L658,44" stroke="#2b1a10" stroke-width="3" stroke-linecap="round"></path></g>
```

### Wiederverwendet / neu
- Wiederverwendet: Wegschichtung und `pathPoints`/`visiblePieces` (`render-painted.js`), Strand mit `ink`-Kontur wie der Wiesensee (`#e8d18a` + `ink` 4), Brückenidee der Wiese (quer, eigene Kontur; Planken-Pattern `wood-fig-a/b`), Wasserglanz `water-glint`, Grasflecken/Büschel/Blüten wie `dotKind: 'flower'`, Palmen-Platzierung im Rand nach dem Muster `sideTrees`/`hash01`, Wellenfahne unverändert, Rastern der Szene einmal (wie Bergwerk), Animationen als einzelne Figuren über dem Bild.
- Neu (Begründung: kommt in keiner Karte vor): offenes Meer mit Kringeln, runde Inselküsten, Seilbrücken, Hai, Strudel, Schiff, Truhe/X, Lager, Kompass, Seeungeheuer, Palme. Die rote Schatzspur ist nur eine Strichlinie mehr auf dem bekannten Weg.

## Zustände
- **Hai ruhig** (heute, ohne Wirkung): Flosse/Kopf über Wasser, wippt 4 px / 2,6 s. **Hai aktiv** (später, beim Biss, Wirkung als eigener Eintrag): Sprung schräg (−24°) Richtung Brücke, Maul offen `flag-red` mit Zähnen, 4 Spritzer `water-glint`, Dauer 0,5 s, dann zurück. Hinweis nicht nur über Farbe: Form wechselt.
- **Strudel ruhig**: Kringel drehen 6 s. **Strudel aktiv** (Gegner gebremst): Kringel 1,6 s, zusätzlicher Ring rx 30 ry 22 `map-pirate-shallow` gestrichelt, dreht.
- Fahnen wehen (skewY ±6°, 1,6 s), Schiff/Fass/Flasche/Ungeheuerkopf/Ruderboot wippen, Kringel schwingen. **reduced motion**: alles stehend, aktiver Zustand nur als Standbild (Ring sichtbar, Hai im Sprung 0,5 s ohne Bewegung).
- Albtraum: entfällt (`noNightmare: true`). Endlos: entfällt.
- Handy quer: gleiches Bild skaliert, siehe Außenrand 844x390.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | `MAPS.pirates.theme.painted`: Palette (Tokens oben), Kennzeichen Szene `pirates`, `obstacleShapes` für (1,8) Palmen und (19,9) Felsen; `HAZARD_STYLE` bleibt für den Rückfall |
| `src/painted-pirates.js` (neu) | Szene und SVG: Meer, Küsten (Pfade oben wörtlich), Gras, Kleindeko, Brücken, Wasser-Deko, Schiff, Ungeheuer, Lager, Truhe, Kompass, Palmen im Rand (Muster `painted-mine.js`) |
| `src/render-painted.js` | Szene `pirates` einbinden (`buildPaintedScene`/`buildPaintedSvg`), Wegspur `flag-red` als Option, Brückenform "Seil" |
| `src/render.js` | Insel-Palmen als Figuren, ausgelassen auf Kacheln mit Turm; `drawIslandsGrey` entfällt für gemalte Szene; Hai und Strudel als animierte Figuren über dem Bild (Zustand ruhig; aktiv vorbereitet) statt `drawHazardMarks` |
| `docs/design/system/TOKENS.md` | neue Tokens (Orchestrator vorher) |
Keine IDs/Klassen in `index.html`/`style.css` betroffen.

## Tests
- Bleiben grün, unverändert: `tests/game.test.js` 'B-289 Pirateninseln: Weg …', 'Bauen nur auf Inseln …', 'Hai und Strudel nur als Position …'.
- `tests/render.test.js` 'B-289 Pirateninseln: Wasserkacheln und Hai/Strudel als graue Platzhalter …': Optik-Zähltest, darf auf "gemalte Figuren statt Platzhalter" umgestellt werden (Regel 2, im PR begründen); Prüfung "andere Karten ohne Hai/Strudel" bleibt.
- Neu `tests/painted.test.js`: (a) Land/Wasser je Kachel: Punkt-in-Pfad mit 10×10 Stichproben auf `c-west/c-mid/c-gold` → jede Inselkachel ≥ 60 % Land, jede Wasserkachel (ohne Weg) ≤ 40 %, Hai- und Strudelkachel 0 %; Gras-Pfade liegen ganz innerhalb der Küsten; (b) Hai- und Strudelanker liegen in Wasserkacheln und ≤ 1 Kachel von einer Brückenkachel; (b2) eine Insel-Palme wird nicht gezeichnet, wenn auf ihrer Kachel ein Turm steht, und wieder gezeichnet nach dem Verkauf; (c) kein Randobjekt (Schiff, Ungeheuer, Zelt, Truhe, Kompass, Palmen) schneidet das Feld außer Weg-Ende und Steg; (d) Szene `pirates` enthält keine Glow-/Abdunkel-Elemente.

## Messbare Abnahme
- Screenshot `#game` 1280x800, 1920x1080, 2560x1440, 844x390: Weg, drei Brücken, Hai, Strudel, Schiff (mind. Bug) und Truhe mit X sichtbar; bei 844x390 Truhe ganz sichtbar, nicht unter den HUD-Knöpfen.
- Land/Wasser-Test (a) grün; Bauversuch auf (9,6), (12,6), (5,1) gelingt, auf (8,11), (13,5) wird abgelehnt.
- Kein Randobjekt ragt über Rahmen-px x 50 / 850 bzw. y 50 / 610 ins Feld (außer Steg, Wegende, Laub der Palmengruppe auf (1,8) ≤ 10 Spiel-px).
- Kontrast: Wegkontur `ink` gegen Sand und Gras sichtbar; Gegner (Grunzer, Läufer, Panzer) auf `path-earth` erkennbar (Screenshot); Türme auf Sand mit Bodenschatten.
- Kein Abdunkeln am Rand (Eckpixel nicht dunkler als `map-pirate-sea-2`).
- Frame-Zeit nicht merklich höher als Bergwerk (Szene einmal gerastert, nur Hai, Strudel, Kringel-Gruppen, Fahnen, Schiff einzeln animiert).
- `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.

## Selbstprüfung gegen Referenz (Runde 1)
Kontur auf allen Kanten (Weg, Küste, Gras, Brücken, Figuren): ja. Wege laufen aus dem Bild: ja (Start am Schiff, Ende an der Truhe wie die Burg). Kein dunkler Rand: ja. Großes nur im Rand oder auf freien Wasserkacheln: ja. Detaildichte Rand: ja (Schiff, Inselchen, Ungeheuer, Zelt, Flagge, Kompass, Palmenhain, Büsche, Möwen, Boot). Feldmitte luftig: ja. Hindernisse 2, je eine Kachel: ja. Effekte wiederverwendet: ja (Liste oben).
Kartenkarte im Startbildschirm: Vorschaubild aus der gerasterten Szene wie andere Karten, Name "Pirateninseln"; Musik vorerst `music-old-tower-inn` (eigener Titel entscheidet der Mensch).
