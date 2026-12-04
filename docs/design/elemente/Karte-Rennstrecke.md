# Karte-Rennstrecke: neue Karte `race`, Grand-Prix-Ring: Asphaltstrecke mit Curbs, Startaufstellung und Zielbogen auf dem Wiesenboden, Tribünen, Boxen und Rennleitung im Rand
Fläche: Entwurf in Claude Design: https://claude.ai/artifact/MsrukN6qYghLUk4TcZ2Kqj (Fassung „Grand-Prix-Ring“, nur Tag; nicht im Repo, nicht lesen), keine eigene Bibliotheksfläche. Backlog: B-266 bis B-269. Stand: agent/rennstrecke@a1087f8.

Der Entwurf liegt NICHT auf dem Kachelraster. Verbindlich sind die Werte dieser Vorlage, nicht die Lage im Entwurf. Aus dem Entwurf entfallen: Service-Straße und Hubschrauber im Feld (wandern in den Rand), Bäume und Streckenposten im Feld, Ideallinie, Abendrennen (Tweak, nicht Teil der Umsetzung).

## Maße
- Feld 20x14 Kacheln, TILE 40 Spiel-px, Entwurf 57 Entwurfs-px je Kachel (`PAINTED_STYLE.unit`), Umrechnung Entwurfs-px → Spiel-px ×40/57 (0,7018). Rand `FRAME_MARGIN` 50 Spiel-px = `MU` 71,25 Entwurfs-px. Alle Lagen unten in Entwurfs-px mit Feld-Nullpunkt oben links (wie `render-painted.js`), Bewegungs-Lagen in Spiel-px mit Feld-Nullpunkt (wie `nm-maps/<id>.js`).
- Weg (`MAPS.race.waypoints`), Länge 55, 54 Feldkacheln, rechtwinklig, keine Kachel doppelt:
  `[[-1,2],[5,2],[5,5],[11,5],[11,2],[17,2],[17,10],[12,10],[12,8],[6,8],[6,11],[-1,11]]`
  ```
  ....................
  ....................
  ######.....#######..   START (Zeile 2, links rein)
  .....#.....#.....#..
  .....#.....#.....#..
  .....#######.....#..   BOGEN (5,2)-(5,5)-(11,5)-(11,2)
  .................#..
  .................#..   HAARNADEL (17,2)-(17,10)-(12,10)-(12,8)
  ......#######....#..
  ......#.....#....#..   SERPENTINE (12,8)-(6,8)-(6,11)
  ......#.....######..
  #######.............   ZIEL (Zeile 11, links raus)
  ....................
  ....................
  ```
- Ein- und Ausgang liegen beide links, sind aber durch Zeile und Ausstattung eindeutig: Eingang Zeile 2 mit Startampel, Fahne und Startaufstellung; Ausgang Zeile 11 mit Karo-Zielbogen und Burg (Burg wie heute aus `landmark('castle', …)`, linke Seite, Fuß `edge.y + 30`).
- Hindernisse (2, Reifenstapel, je auf einer ganzen Kachel, außen an einer Kurve): `obstacles: [[18,1],[11,11]]` (Auslauf außen an (17,2); außen an (12,10)). Beide sind keine Wegkacheln (geprüft).
- Wellenfahne: `flagTiles: [[0,3]]` (Eingang Zeile 2 wie Wiese, Fahne unter dem Weg, weil oben `flagTopGap` nicht reicht; Wert aus `flagTilesOf` bestätigen, Test).
- Bauplätze: 280 − 54 Weg − 2 Hindernisse − 1 Fahne = **223**.
- Kein Fluss, kein See, keine Brücken, keine Lava, keine Nebenwege.
- Handy 844x390 quer und 390x844: gleicher Rasterweg, ganze Karte sichtbar; Beschriftungen auf dem Asphalt sind dort reine Zier (keine Mindestgröße).

### Weg-Geometrie (Asphalt)
- Ecken abgerundet: Mittellinie des Wegs als Polylinie, an jeder Ecke P mit Einlaufrichtung d1 und Auslaufrichtung d2: `L P−d1·R  Q P  P+d2·R`, **R = 38** Entwurfs-px (0,67 Kachel). Kürzester Abschnitt (12,10)–(12,8) = 114 px ≥ 2R. Enden: Ein- und Ausgang laufen gerade über den Feldrand durch den Rand bis an den Bildrand und weiter (`extendEnds`, auch in den Seitenzonen), **keine runde Endkappe, kein Abschluss im Bild**, kein Abdunkeln. Startampel, Startaufstellung, Startlinie, Ziellinie und Zielbogen sitzen auf diesem durchlaufenden Stück.
- Schichten (Strichbreite Entwurfs-px, alle mit derselben gerundeten Linie, `stroke-linejoin="round"`, kein Versatz wie beim Erdweg):
  1. Grasschatten 86, `path-groove`
  2. Kontur 82, `ink` (Ring 9 Entwurfs-px ≈ 6 Spiel-px; Angleichung an den Entwurf 30.11.)
  3. Randlinie 64, `race-line` (ergibt 5 px weiße Kante auf den Geraden)
  4. Curbs 74, nur Kurvenstücke (s. u.): Grund `race-line`, darüber `flag-red` mit `stroke-dasharray="12 12"`, `stroke-linecap="butt"`
  5. Asphalt 54, `race-asphalt`
  6. Fahrbahnmitte 22, `race-asphalt-light`, Deckkraft 0,3
  7. Körnung: wie `p-grain` (Deckkraft 0,35), nur auf der Asphaltfläche (Filter mit `feComposite operator="in"`)
- **Beide Kanten gleich**: Alle Schichten 1–7 liegen exakt auf derselben Mittellinie, ohne `transform`/Versatz (der Erdweg der Wiese versetzt Fläche und Mitte um (0,−3) bzw. (−2,−4); das darf der Asphalt NICHT übernehmen, sonst fehlt an einer Kante Kontur und Randlinie). Ergebnis an jeder Kante, oben wie unten, links wie rechts: auf Geraden 9 px `ink`, 5 px `race-line`, dann Asphalt; in Kurven 4 px `ink`, 10 px Curb. Ein Schatten (Schicht 1) liegt darunter und verdeckt die Kontur nie.
- Asphaltfläche = Mittellinie ± 27 Entwurfs-px (± 19 Spiel-px). **Markierungszone** = ± 21 Entwurfs-px (± 15 Spiel-px, also ≥ 4 Spiel-px Abstand zur Asphaltkante).
- Curbs (nur Kurven und Kurvenausgänge, nie auf Geraden): je Ecke ein Teilpfad von `P − d1·52` (Kurveneingang) über die gerundete Ecke bis `P + d2·71` (Kurvenausgang). Sichtbar 10 px Band auf beiden Seiten. 10 Ecken → 10 Curb-Stücke. Am Ein- und Ausgang (Rand) keine Curbs.
- Mittellinie: `race-line`, 3 px, `stroke-dasharray="14 14"`, Deckkraft 0,8, genau auf der gerundeten Mittellinie. Ausgespart: Startgerade von x −71 bis x 260 (Startaufstellung, Startlinie, START) und je 60 px vor und nach jedem Schriftzug.
- Bremsspuren: je Ecke 2 gerade Streifen auf dem Einlauf, von `P − d1·100` bis `P − d1·46`, seitlich versetzt um −8 und +8 px, `race-rubber`, 3 px, `stroke-linecap="round"`. Sie liegen damit vollständig in der Markierungszone und enden vor der Rundung.
- Rasen: Boden der Wiese mit Mähmuster `mow: [0.07, 0.05]` (Kachel-Schachfelder `race-mow-light`/`race-mow-dark`, Feld und Rand). Keine Randbäume (`treeChance` 0, `sideChance` 0) und keine Klippen (`noCliffs`), Mensch 30.11.

### Markierungen (alle in der Markierungszone, ≥ 40 Spiel-px Abstand zu jeder Ecke P)
| Teil | Lage (Entwurfs-px) | Maß | Farbe |
|---|---|---|---|
| Startlinie (Karo) | x 108–120, y 121–164 (Kachelkante 1/2, Zeile 2) | Karo 6×6 | `race-line` / `race-karo-dark` |
| Startplatz 1 | geschlossener Kasten x 67–104, y 122–148 (vor der Startlinie), Ziffer „1“ mittig | 37 × 26 (26 × 18 Spiel-px), Strich 4, Ziffer 17 px | `race-line` |
| Startplatz 2 | x 25–62, y 137–163 (unten) | wie 1 | `race-line` |
| Startplatz 3 | x −17–20, y 122–148 (oben) | wie 1 | `race-line` |
| „START“ | Mitte x 185, Grundlinie 151, Breite 21 je Zeichen | 28 px (20 Spiel-px), Sperrung 1,5, Kontur `ink` 5 (paint-order stroke) | `race-line` |
| „BOGEN“ | (484, 322) auf Zeile 5 | wie START | `race-line` |
| „HAARNADEL“ | (1006, 370), um −90° gedreht, Spalte 17 | wie START | `race-line` |
| „SERPENTINE“ | (541, 493) auf Zeile 8 | wie START | `race-line` |
| „ZIEL“ | (200, 664) auf Zeile 11 | wie START | `race-line` |
| Ziellinie (Karo) | x −14 bis −2 (Rand), y 634–677 | Karo 6×6 | `race-line` / `race-karo-dark` |
- Schrift im gerasterten SVG: `font-family="Arial Black, Arial, sans-serif"`, `font-weight="900"` (Webfonts stehen im SVG-Bild nicht zur Verfügung; gleiche Wahl wie die Zahl auf der Wellenfahne prüfen).
- Regeln: keine Ideallinie, keine Linie läuft über die Kontur (Schicht 2) hinaus; Bremsspuren nur auf dem Einlauf; Reifenstapel nur als Hindernis auf ganzer Kachel oder im Rand an einer Leitplanke.

### Rand-Deko (Entwurfs-px, Fuß = unten Mitte, Überhang ins Feld ≤ `maxOverhang` 0,3 Kachel = 17 px)
Angleichung an den Entwurf des Menschen (30.11.): Großes links und rechts, oben und unten nur Kleinteile; Fankurve und Service-Straße entfallen.
| Teil | Lage | Maß | Hinweis |
|---|---|---|---|
| Haupttribüne | links, senkrecht, x −114…−40, y 196…536 | 5 Spalten Köpfe (x −102…−54, Abstand 12, Reihen 13, Spalten versetzt 6) | Dachkante außen links 7 px `ink` + 3 px `flag-red` Strich 14/14; auf dem Handy rechts der Fähigkeiten-Knöpfe sichtbar |
| Werbebanden | senkrecht vor der Tribüne, x −38…−26 | 5 Felder je 12 × 68, Schrift senkrecht 9 px `cream` | Texte und Farben s. Tokens |
| Leitplanke Tribüne | x −21, y 196…536 | 6 px `ink`, 3 px `race-steel` | |
| Haupttribüne oben | y −54…−14, Banden y −13…−1, x −2000…3140 (ganze Breite inkl. Seitenzonen) | Publikum als Muster, 5 Banden je 140 fortlaufend | teils hinter der HUD-Leiste, sichtbar in den Lücken (Mensch 30.11.); 10 der 24 springenden Köpfe und 3 Fähnchen oben |
| Startampel | links neben der Wellenfahne, Kasten x −146…−110, y 2…88; Mast bis y 97 | 36 × 86, 5 Lampen r 7 senkrecht bei y 15, 30, 45, 60, 75 (x −128) | Lampe aus `race-lamp-off`, an `race-lamp-red` (Bewegung, r 4,9 Spiel-px) |
| Wellenfahne | wie heute (`flagAt`), Tuch Karo statt Rot | Form `FLAG`, Tuch-Fläche `url(#p-karo)` | Wellenzahl bleibt (Kreis `ink`, Zahl `cream`) |
| Zielbogen | links an der Ausfahrt: Pfosten x −7, Fuß y 618 und 698; Banner x −20…6, y 560…640 | Banner Karo mit Schild `ink` 14 × 36, „ZIEL“ senkrecht 11 px `cream`; 3 Herzwimpel `heart` r 5 auf y 552 | 6 px Überhang in Kachel (0,10) |
| Hubschrauber-Landeplatz | links unten, Mitte (−98, 768) | Platz r 40 `race-pad`, Ring r 34 `race-line` Strich 9/7 | Hubschrauber Maßstab 0,85 bei (−86, 764); Rotor (Bewegung) |
| Grill | links, (−150, 590) | 16 × 10 | Rauch (Bewegung) |
| Rennleitung (Turm) | rechts, Mitte x 1220, Fuß y 330 | Sockel 84 × 58 (`race-concrete`, Streifen `level-3`, 2 Fenster `race-glass`, Tür `sell-b`), Schaft 34 × 136 (`level-3`, 2 Fenster, Karo-Band 14 unten), Glaskanzel 68 × 40, Dach `flag-red` 88 → 48 breit, 18 hoch, Mast mit Karo-Fahne bis y 22 | Rotlicht (1238, 72); Aufschrift „RENNLEITUNG“ 11 px `cream`, Kontur `ink` 3, bei y 348 |
| Garagen | rechts, x 1196…1256, 6 Stück ab y 362, je 60 × 60, Abstand 6 | Dachstreifen Teamfarbe 9 px, offenes Tor `race-pit-dark` 28 × 40 mit Rennwagen von vorn in Teamfarbe (Scheibe `race-glass`, Räder `race-tire`), Nummernschild r 12 `cream`, Nummer 14 px `ink` | Nummern 7, 13, 3, 22, 9, 1; Farben `level-3`, `hp-good`, `gold`, `ab-freeze-a`, `race-team-violet`, `heart` |
| Boxengasse | vor den Garagen, x 1168, y 356…790 | Breite 32 (`ink`), Asphalt 24, Pfeile 10 px alle 110 nach unten, „BOXENGASSE“ senkrecht 9 px | |
| Streckenposten (4) | links (−152, 300) grün, (−152, 470) gelb; rechts (1158, 250) blau; unten (300, 846) gelb | 18 × 44, Fahne 14 × 10 | Weste `level-3`; Fahne in der Bewegungsschicht |
| Reifenstapel im Rand | (−24, 852), (930, 852), (1300, 852), (1300, 300) | wie Hindernis-Form, Maßstab 1,19 | |
| Leitplanken | Tribüne x −21; oben y −2 (x 300–1000); rechts x 1143 (y 0–340); unten y 802 (x 380–860) | 6 px `ink`, 3 px `race-steel` | |
- Alle Rechtecke oben als `dayReserve` in `src/nm-maps/race.js`. Bewegung: 8 Fähnchen im Publikum der Tribüne, Köpfe springen (24/8), Summe weiter 42/20.

## Tokens
Boden, Rand, Bäume, Fels, Tupfen, Licht: unverändert von der Wiese.
| Teil | Token | Wert |
|---|---|---|
| Boden 1..3 | `map-meadow-1..3` | #9bd25a / #6aa83f / #3f7a35 |
| Weg groove (Grasschatten) | `path-groove` | #3a6a2c |
| Weg Kontur | `ink` | #2b1a10 |
| Weg edge (Randlinie, Markierungen, Curb-Weiß) | neu `race-line` | #f6f1e4 |
| Weg earth (Asphalt) | neu `race-asphalt` | #5a5e68 (Schiefer) |
| Weg mid (Fahrbahnmitte, α 0,3) | neu `race-asphalt-light` | #6c707a |
| Curb rot | `flag-red` | #c4452f |
| Bremsspur | neu `race-rubber` | rgba(24,22,26,0.32) |
| Karo dunkel | neu `race-karo-dark` | #1e1c20 |
| Reifen / Reifen oben | neu `race-tire` / `race-tire-hi` | #2a2626 / #5a5454 |
| Beton (Garagen, Häuschen) | neu `race-concrete` | #ddd5c4 |
| Stahl (Leitplanke, Masten) | neu `race-steel` | #9aa3ad |
| Glas | `sky-a` | #8fd0e8 (Verlauf von #cdeefa) |
| Tribünen-Grund / Sitzreihen | neu `race-stand` / `race-stand-line` | #4a4a52 / #6a6a74 |
| Garagentor innen | neu `race-pit-dark` | #2e2b2b |
| Landeplatz | neu `race-pad` | #6a6c72 |
| Ampel aus / rot | neu `race-lamp-off` / `race-lamp-red` | #5a2a26 / #ff4a3a |
| Teamfarben | `level-3`, `hp-good`, `gold`, `ab-freeze-a`, neu `race-team-violet`, `heart` | #ff8a3d, #74d048, #f2c14e, #8fd8f2, #a98ae0, #e0393e |
| Werbebanden (Grund) | neu `race-ad-green`, `sell-b`, `gold-dark`, `ice-deep`, neu `race-ad-violet` | #2e7a3a, #a8412c, #b9851d, #1f5d96, #6a4a9a |
| Publikum Hemden | `heart`, `gold`, `hp-good`, `ab-freeze-a`, `level-3`, `race-team-violet`, `cream`, `ice-deep` | |
| Publikum Köpfe | neu `race-skin-1..4` | #f0c9a0 / #d9a477 / #a86f48 / #7fbf6a (Goblin) |
| Schatten | wie Wiese | rgba(20,30,10,0.35) |
| Vignette | entfällt (Regel: Rand ohne Abdunkeln) | |
- neu: `race-line` = #f6f1e4, `race-asphalt` = #6a6c73, `race-asphalt-light` = #80828a, `race-rubber` = rgba(24,22,26,0.32), `race-karo-dark` = #1e1c20, `race-tire` = #2a2626, `race-tire-hi` = #5a5454, `race-concrete` = #ddd5c4, `race-steel` = #9aa3ad, `race-stand` = #4a4a52, `race-stand-line` = #6a6a74, `race-pit-dark` = #2e2b2b, `race-pad` = #6a6c72, `race-lamp-off` = #5a2a26, `race-lamp-red` = #ff4a3a, `race-team-violet` = #a98ae0, `race-ad-green` = #2e7a3a, `race-ad-violet` = #6a4a9a, `race-skin-1..4` wie Tabelle.
- Werbebanden-Texte (erfunden, keine echten Marken): GOBLIN-GRIP REIFEN (`race-ad-green`), OGERKRAFT ÖL (`sell-b`), FUNKENBRÄU (`gold-dark`), TROLLHAMMER BREMSEN (`ice-deep`), KOBOLD-KOLBEN (`race-ad-violet`).
- Kontrast: Asphalt #6a6c73 (L 0,150) zu Boden-2 #6aa83f (L 0,315): 1,83:1 (Ziel ≥ 1,5:1). Helligkeit Asphalt 0,42 / Mitte 0,51 gegen `ink` 0,12: Abstand ≥ 0,30 (Test `fx.test.js` „Kontur gegen Weg“ verlangt ≥ 0,25; #5a5c63 aus dem Entwurf hätte nur 0,24, darum heller). `race-line` auf `race-asphalt`: 4,9:1. `cream` auf Bandengründen: ≥ 4,5:1 außer `gold-dark` (2,9:1, Zier, keine Information).
- Kartenkarte im Startbildschirm: Name „Grand-Prix-Ring“ (Mensch, 30.11.); Freischalten nach dem Nachtfriedhof (MAP_ORDER, Test-Erweiterung vom Menschen freigegeben), Vorschau wie die anderen Karten aus dem gemalten Bild. Musik: Vorschlag `music-meadow` (eigener Titel offen, Mensch entscheidet). Herausforderung: `noAbilities` wie alle Karten.

## Formen/SVG
Box in Entwurfs-px, Fuß unten Mitte, Kontur `ink`.
- Weg-Schichten: `<path d="${d}" stroke=… stroke-width=…/>` je Schicht 1–7 OHNE `transform`, `stroke-linecap="butt"` (Enden liegen außerhalb des Bilds), `stroke-linejoin="round"`; nur der Grasschatten (Schicht 1) darf weich/versetzt sein und liegt zuunterst. Kontur und Randlinie sind auf beiden Seiten gleich breit.
```js
// Gerundeter Weg (painted-race.js): pts = Wegpunkte in Entwurfs-px (Kachelmitten), R = 38
function roundedPath(pts, R) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [p, a, b] = [pts[i], pts[i - 1], pts[i + 1]];
    const u = (q, r) => { const dx = r[0] - q[0], dy = r[1] - q[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
    const d1 = u(a, p), d2 = u(p, b);
    d += ` L${p[0] - d1[0] * R} ${p[1] - d1[1] * R} Q${p[0]} ${p[1]} ${p[0] + d2[0] * R} ${p[1] + d2[1] * R}`;
  }
  return d + ` L${pts.at(-1)[0]} ${pts.at(-1)[1]}`;
}
// Curb-Stück je Ecke: M P−d1·52  L P−d1·R  Q P  P+d2·R  L P+d2·71
```
```html
<!-- Karo-Muster (für Start-/Ziellinie, Zielbogen, Wellenfahne, Rennleitung) -->
<pattern id="p-karo" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#f6f1e4"/><rect width="6" height="6" fill="#1e1c20"/><rect x="6" y="6" width="6" height="6" fill="#1e1c20"/></pattern>
<!-- Reifenstapel (Hindernis), Box 46 × 46, Fuß (23,46); ein Stapel = 3–4 Reifen 18 × 8, rx 3,5 -->
<g><rect x="-9" y="-7" width="18" height="8" rx="3.5" fill="#2a2626" stroke="#2b1a10" stroke-width="1.8"/><!-- je Reifen 7 px höher -->
<ellipse cx="0" cy="-21" rx="9" ry="3.5" fill="#5a5454" stroke="#2b1a10" stroke-width="1.8"/><ellipse cx="0" cy="-21" rx="4" ry="1.6" fill="#1a1818"/>
<path d="M-9 -10 h18" stroke="#c4452f" stroke-width="2.5"/></g>
<!-- 3 Stapel: (-10,10) 3 Reifen Band flag-red, (10,12) 3 Reifen Band race-line, (0,20) 4 Reifen Band flag-red; Maßstab 1,19 (Entwurf 48 → 57) -->
<!-- Streckenposten, Box 18 × 44, Fuß (0,0) -->
<g><ellipse cx="0" cy="0" rx="7" ry="2.5" fill="rgba(0,0,0,.25)"/><path d="M-4 0 V-10 M4 0 V-10" stroke="#2b1a10" stroke-width="3" stroke-linecap="round"/><rect x="-6" y="-22" width="12" height="13" rx="4" fill="#ff8a3d" stroke="#2b1a10" stroke-width="2"/><circle cx="0" cy="-27" r="5" fill="#f0c9a0" stroke="#2b1a10" stroke-width="2"/><path d="M5 -18 L12 -38" stroke="#2b1a10" stroke-width="2.5" stroke-linecap="round"/></g>
<!-- Fahne des Postens (Bewegungsschicht, Drehpunkt (12,-36)): M12 -38 L26 -34 L23 -27 L11 -30 Z, Kontur 2 -->
<!-- Hubschrauber (Maßstab 0,55, Mitte Rumpf (0,0)): Rumpf -->
<path d="M-24 -4 q0 -18 22 -18 h6 q14 2 14 18 q0 10 -14 10 h-14 q-14 0 -14 -10 z" fill="#c4452f" stroke="#2b1a10" stroke-width="3"/>
<!-- Rotor (Bewegungsschicht): M-40 -32 L40 -28, Strich 5 ink + 2 #8a8c92 -->
```
- Rennleitung, Garagen, Tribünen, Zielbogen, Startampel: Formen nach der Tabelle oben und STILREGELN.md (Entwurfs-HTML nicht lesen).
- Code-Ort: neue Datei `src/painted-race.js` (wie `painted-graveyard.js`): `raceScene(map)` liefert Markierungs-Rechtecke und Deko-Lagen, `raceSvg(scene, c)` das SVG. In `render-painted.js` Zweig `pal.pathKind === 'asphalt'` statt der Erdweg-Schichten.

## Zustände
- normal (Tag): wie oben. Kein Abendrennen.
- Bewegung (Weg aus B-261: Tagesliste `day` in `src/nm-maps/race.js`, gezeichnet von `drawNightmareMotion` in `src/render-nightmare.js` über dem gerasterten Bild; neue Arten in `NM_MOTION` in `config.js`). Bewegte Teile werden NICHT ins Rasterbild gemalt (nur Mast, Rumpf, Kasten). Lagen in Spiel-px, Feld-Nullpunkt:
| Art (neu/alt) | Wo | Bewegung | Periode | Ausschlag | Anzahl Desktop/Handy |
|---|---|---|---|---|---|
| `flutter` (neu) | Fahnen der 4 Posten: Fuß (126,−4), (772,−4), (825,246), (253,594); Drehpunkt Fuß + (8,−25) | Tuch scherung skewY 0 → −7° → 0 (Sinus), Drehpunkt am Mast | 1,6 s | Tuchspitze ±1,2 Spiel-px | 4 / 4 |
| `flutter` | Karo-Fahne der Rennleitung, Mast oben (835, 67) | wie oben, Tuch 20 × 13 | 1,6 s | ±1,6 px | 1 / 1 |
| `flutter` | Fähnchen im Publikum: 8 Punkte auf Tribünen (oben 5, links 2, unten 1) | wie oben, Tuch 6 × 4 | 1,6 s, Phase zufällig | ±0,5 px | 8 / 3 |
| `spin` (neu) | Rotor, Nabe (825, 566) | scaleX 1 → −1 → 1 (linear) | 0,5 s | Blattlänge 34 px | 1 / 1 |
| `lamp` (neu) | Startampel, Lampen (−25, 21/30/38/46/55) r 4,2 | Startfolge: alle 0,6 s eine Lampe mehr `race-lamp-red`, nach 5 Lampen 0,6 s halten, dann 1,2 s alle aus | 4,8 s | an/aus | 1 / 1 |
| `beacon` (neu) | Rotlicht Rennleitung (826, 79) r 2,5 | an 60 %, dann Deckkraft 0,2 (Stufen) | 1,2 s | – | 1 / 1 |
| `cheer` (neu) | Köpfe auf Tribünen (Marken `crowd`, 24 bzw. 8 gewählt) | Kopf r 2,2 springt: dy = −2 · max(0, sin) | 0,9 s, Phase zufällig | 2 Spiel-px | 24 / 8 |
| `smoke` (alt) | Grill (597, 594) | Wölkchen steigt, wächst 0,6 → 1,6, verblasst; neu: `lift` je Eintrag | 3 s | lift 13 px, r 3 | 2 / 1 |
  Summe 42 / 20 (Grenze `NM_MOTION.maxDesktop` 60, `maxCompact` 28). Köpfe, die springen, fehlen im Rasterbild (Marken `crowd` liefern beide Listen aus demselben Zufall).
- reduced motion: alles steht (`drawNightmareMotion` mit T = 0): Fahnen gerade, Rotor quer (scaleX 1), Ampel mit 3 roten Lampen (fester Zustand wie im Entwurf), Rotlicht an, Köpfe in Ruhelage, kein Rauch.
- Hindernis: Reifenstapel ohne Zustände.
- Handy: gleiche Lagen, weniger Teilchen (Spalte Handy).
- Barrierefreiheit: Start und Ziel nicht nur über Farbe: Ampel + Fahne + Schrift „START“ am Eingang, Karo-Bogen + Burg + „ZIEL“ am Ausgang.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | `MAPS.race` (name, waypoints, obstacles, flagTiles, theme.painted: `pathKind: 'asphalt'`, `path: [path-groove, ink, race-line, race-asphalt, race-asphalt-light]`, `race: {…}` Farben, `obstacleShapes: { '18,1': ['tires', 1.19], '11,11': ['tires', 1.19] }`, `treeChance: 0.5`, `noVignette: true`); `MUSIC`/Herausforderung-Eintrag `race`; `NM_MOTION` neue Arten `flutter`, `spin`, `lamp`, `beacon`, `cheer`, `smoke.lift` je Eintrag |
| `src/painted-race.js` (neu) | Markierungen, Curbs, Schrift, Rand-Deko als SVG (nur Zeichnen) |
| `src/render-painted.js` | Zweig `asphalt` im Weg, Karo-Tuch der Fahne, Form `tires` für `obstacleShapes`, Aufruf `raceSvg` |
| `src/nm-maps/race.js` (neu) + `src/nm-maps/index.js` | nur `day` (Bewegung), `dayReserve` (Deko-Rechtecke), `dayMarks` (`crowd`); kein Albtraum-Inhalt |
| `src/render-nightmare.js` | Zeichnen der neuen Arten |
| `src/progress.js` | keine Codeänderung (MAP_ORDER aus MAPS: Rennstrecke wird nach Nachtfriedhof freigeschaltet) |
| `docs/design/system/tokens.json` → `TOKENS.md` | neue `race-*` Tokens |
- Albtraum: nicht Teil. Albtraum-Knopf auf `race` aus (Mensch, 30.11.).

## Tests
- Bestehend, unverändert grün: `tests/render.test.js`, `tests/decor.test.js`, `tests/painted.test.js` (Schleifen über alle MAPS), `tests/fx.test.js` „Kontur gegen Weg“ (verlangt Abstand ≥ 0,25, mit `race-asphalt` 0,30).
- Ändern (Mensch entscheidet, Fortschritt/Freischalten ist Logik): `tests/progress.test.js` `MAP_ORDER` und „Freischalten: Reihenfolge …“ um `race` nach `graveyard` ergänzen. `tests/painted.test.js` „Bauplatzzahl je Karte“: `race: 223` ergänzen.
- Neu `tests/game.test.js`: `MAPS.race` Weg rechtwinklig, Länge 55, keine Kachel doppelt; Hindernisse und `flagTiles` nicht auf Wegkacheln; `flagTiles` = `flagTilesOf` der Szene.
- Neu `tests/decor.test.js`: keine Deko und kein Hindernis auf Wegkacheln von `race`; jede Rand-Deko höchstens `maxOverhang` 0,3 Kacheln im Feld.
- Neu `tests/render.test.js` „Rennstrecke: beide Wegkanten gleich“: im SVG des Asphaltwegs hat keine der Schichten 2–7 ein `transform`-Attribut, alle verwenden dieselbe `d`.
- Neu `tests/render.test.js` „Rennstrecke: Markierungen auf dem Asphalt“: `raceScene(MAPS.race).marks` (Rechtecke in Spiel-px: Startplätze, Schriftzüge, Start-/Ziellinie, Bremsspuren) – jede Ecke jedes Rechtecks liegt in einer Wegkachel (oder im Rand auf dem verlängerten Weg) und höchstens 15 Spiel-px von der Weg-Mittellinie entfernt; Abstand zu jeder Ecke P ≥ 40 Spiel-px (außer Curbs). Curb-Stücke: genau 10, jedes beginnt ≤ 37 und endet ≤ 50 Spiel-px von seiner Ecke.
- Neu `tests/render.test.js`: Bewegungsliste `race` hat 42/20 Teilchen, reduced → alle Arten an Startlage (Ampel 3 Lampen an).
- Balancing: `npm run test:balance` mit starker Strategie (goldSearch) auch für `race`; Welle 20 ohne Lebensverlust möglich (perfektes Spiel); Ziel „recht schwer“ (der Weg ist 15 länger als die Wiese, Wellenstärke ggf. über Karten-Modifikator, Mensch entscheidet).

## Messbare Abnahme
- `buildableOf(createGame({ mapId: 'race' })).length` = 223.
- Screenshot `#game` 1280x800 und 390x844 (quer 844x390): Weg mit Curbs nur an den 10 Ecken (Pixelprobe Mitte der Geraden (8,2): kein `flag-red` im Randband), Start mit Ampel/Fahne/START oben links, Ziel mit Karo-Bogen und Burg unten links.
- Beide Kanten gleich: Screenshot-Ausschnitt quer über die waagrechte Gerade bei Spalte 14, Zeile 2 und über die senkrechte Gerade bei Spalte 17, Zeile 6 (1280x800): Von der Mitte nach außen folgen auf BEIDEN Seiten Asphalt → `race-line` (4–6 CSS-px) → `ink` (3–5 CSS-px) → Gras; Breiten beider Seiten weichen höchstens 1 CSS-px ab.
- Keine Streckenenden im Bild: an Ein- und Ausgang reicht der Asphalt bis an den Canvas-Rand (Pixelprobe x = 0 bei Zeile 2 und Zeile 11 ist `race-asphalt`), keine runde Kappe.
- Pixelprobe Asphalt (Mitte (14,2)) gegen Boden-2 (Mitte (14,4)): Kontrast ≥ 1,5:1.
- Keine Markierung außerhalb der Markierungszone (Test oben), keine Ideallinie (kein `race-line`-Pixel zwischen Weg-Kontur und Gras, Pixelprobe an den 10 Ecken außen).
- reduced motion: zwei Screenshots im Abstand von 1 s sind gleich (Pixelvergleich Ausschnitt Rand).
- Bildrate bei laufender Welle nicht unter der der Wiese (e2e-Messung).
- `npm test`, `npm run test:e2e`, `npm run test:balance` grün, Konsole ohne Fehler.

## Backlog-Schritte (je eine Sitzung)
1. **Rennstrecke spielbar (schlichte Optik) + Balancing**. Aufwand M. `MAPS.race` mit Weg, Hindernissen (Standard-Fels), `flagTiles`, Boden wie Wiese, Erdweg wie Wiese; Freischalten nach Nachtfriedhof, Musik/Herausforderung. Abnahme: Tests Weg/Hindernis/Fahne grün; 223 Bauplätze; test:balance mit goldSearch: Welle 20 ohne Lebensverlust möglich, „recht schwer“ gemessen (Mensch entscheidet Zahlen); progress-Test-Anpassung vom Menschen freigegeben.
2. **Asphaltweg mit Curbs, Markierungen und Reifenstapel**. Aufwand M. `pathKind: 'asphalt'`, gerundete Ecken, Curbs nur an Kurven, Mittellinie, Bremsspuren, Startaufstellung, Start-/Ziellinie, Schriftzüge, Reifenstapel-Form, neue Tokens. Abnahme: beide Wegkanten gleich (Test + Screenshot-Ausschnitte), Weg ohne Endkappe bis an den Bildrand, Markierungs-Test grün, Kontrast-Tests grün, Screenshot ohne Curbs auf Geraden.
3. **Rand-Deko**. Aufwand M–L. Haupttribüne mit Banden, Startampel (aus), Kurventribüne, Zielbogen, Karo-Fahne, Rennleitung, Garagen, Boxengasse (Seitenzone), Fankurve, Grill, Landeplatz mit Hubschrauber, Streckenposten, Reifenstapel und Leitplanken im Rand; `dayReserve`. Abnahme: Überhang-Test grün, keine Deko auf Bauplätzen, Screenshot 1280x800 und 844x390.
4. **Animationen der Rennstrecke**. Aufwand M. Arten `flutter`, `spin`, `lamp`, `beacon`, `cheer`, `smoke.lift` in `NM_MOTION`/`render-nightmare.js`, Tagesliste in `nm-maps/race.js`. Abnahme: 42/20 Teilchen, reduced motion steht still (Test + Screenshot-Vergleich), Bildrate wie Wiese.
