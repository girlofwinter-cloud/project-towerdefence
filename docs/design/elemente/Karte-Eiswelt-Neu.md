# Karte-Eiswelt-Neu: Eiswelt als kalter, klarer Tag im "Eishafen Frostmark", Variante 1
Brief: `docs/design/briefs/eiswelt-neu.md` (B-309). Fläche: https://claude.ai/artifact/2bbaxss4U98PBuFCGfh3eZ (Board "Eiswelt neu", Board "Albtraum" mit Schalter Referenz Normal). Weg (`MAPS.ice.waypoints`), Fahnenkachel [0,10], Modifikatoren unverändert. Albtraum: `Karte-Eiswelt-Albtraum-Neu.md`. Stand: Branch agent/design-eiswelt-neu, Runde 1. Ersetzt beim Einbau die Normal-Optik von `MAPS.ice` (heute `ICE_PAINTED` ohne Szene).

## Story (Theme)
Eishafen Frostmark: Der Winter hat die Bucht zugefroren, die **Frostbrecher** steckt im Packeis fest, die Fischer laden den Fang auf Schlitten. Über die **Eisstraße** (der Weg, gepresstes Glatteis mit Kufenspuren) rutschen Eiskobolde aus dem weißen Westen heran; das Glatteis macht sie schneller (`enemySpeed` 1,14). Ein umgekippter Schlitten, verstreuter Fang, ein Warnschild "gesprungenes Eis" und der fliehende Fischer zeigen den Eingang. Wer das **Frostmark-Tor** hält und das **Frostfeuer** (Leuchtfeuer-Turm) am Brennen hält, rettet Fang und Flotte. Gleitende Gegner: Weg und Meereis sind glasiges Glatteis (Glanzstriche, Kufenspuren), Eingang liegt auf Meereis.
Erzählend dazugezeichnet (mit Namen): Frostbrecher, Käptns Loch, Der Alte Berg, Robbenfelsen, Hundeschlitten-Station, Fasslager, Eisernte-Stapel, Frostfeuer, Wachhütte der Frostwacht, Frostmark-Tor mit geschnitzten Pfosten und Fisch-Wegweiser, Eisstraßen-Pfosten, Warnschild, umgekippter Schlitten, fliehender Fischer, Dorf Frostmark (8 Häuser, Trockengestelle, Boote, Schneemann, Steg).

## Maße
- Rahmen-px wie Wiese neu: Feldursprung (50,50), Kachel 40, Kachel (c,r) liegt bei x=50+40c, y=50+40r. Szene-SVG viewBox "-340 -10 1580 680" (Boden -700..1600 / -320..1000). Sichtbar: 1280x800 x -78..978, 1920x1080 und 2560x1440 x -137..1037, 844x390 x -264..1164, immer y 0..660. (Der Auftrag nannte "Kachel 64 px / 1280x896"; im Spiel gilt `TILE` 40, 800x560 plus Rand; die Zeichnung folgt dem Spiel.)
- Eingang: Eisstraße läuft links bei y=550 (Zeile 12) aus dem Bild (Szene bis x -700) über das Meereis; Küste schneidet bei x ca. 150 den Weg, danach Land. Fahnenkachel [0,10] liegt auf dem Meereis (frei von Deko).
- Ziel: Weg biegt bei [17,4] nach rechts, die Gegner verlassen das Feld bei x=850; Frostmark-Tor bei x 880 (Pfosten y 202 und 264, Wimpelkette darüber, nicht über dem Weg), Weg endet auf dem Dorfplatz (Ellipse Mitte 952/230, 46x34).
- Wegband: Halbbreite 19 +/- 3 px (`centerline`/`edges` aus Zangenangriff lib-b), `ink`-Kontur 3,6 px, Füllung `#8fbbd8`, Randstreifen `#3f6a92`, Kufenspuren zwei Linien +-6 px (`#5f8fb4`), Glanzstriche weiß; kein Mittelstreifen, kein Pflaster.
- **Hindernis-Kacheln (Spalte, Zeile), 38 Stück** (heute 3: [2,2], [9,12], [16,12]); Quelle `OBST` in `eiswelt-quelle/boden.mjs`, Feld `hindernisse` in `eiswelt-motion.json`. Vorschlag `obstacleGroups` wie Weihnachtsdorf, `obstacles` = Vereinigung. **Die Logik entscheidet der Mensch nach dem Spieltest.**

| Gruppe | Kacheln | Fußpunkt (Rahmen-px) | Aufbau / Überhang |
|---|---|---|---|
| Der Alte Berg (Gletscherzunge) | [1,0] [2,0] [1,1] [2,1] [2,2] | (130,176) | bis y -4, links bis x 70 (0,5 Kachel über [0,2]) |
| Kristallgrotte | [0,4] [1,4] [0,5] [1,5] | Hügel x 34..140, Boden y 300 | Mund (90,270), bis y 196, links 16 px über die Feldkante |
| Tannenhain | [6,3] [7,3] [6,4] | 5 Tannen (300,206) (322,248) (346,196) (366,214) (338,232) | Kronen bis y 130 |
| Käptns Loch (Eisfischer-Hütte) | [11,3] [12,3] [11,4] [12,4] | Hütte (522,230), Eisfläche Mitte (530,216) 58x36 | Dach bis y 168, Fischloch (556,236) |
| Robbenfelsen | [15,5] [16,5] | Scholle (690,290) 44x11 | Fels bis y 240, 4 Robben |
| Hundeschlitten-Station | [11,9] [12,9] | Schlitten (522,438), Hunde (558,444) (546,450) (494,447) | Pfosten x 566 bis y 404 |
| Eisschiff "Frostbrecher" | [6,11] [7,11] [8,11] [6,12] [7,12] [8,12] | Prop `eisschiff` Fuß (350,566) Maßstab 1,5 | Mast bis y 434 |
| Fasslager | [9,12] | Fässer (420,556) (438,560) (430,546), Kiste (444,548) | bis y 530 |
| Eisernte-Stapel | [16,12] | Blöcke (700,562) (721,563) (710,548) (702,535), Säge | bis y 520 |
| Hafenbucht (offenes Wasser) | [18,11] [19,11] [17,12] [18,12] [19,12] [17,13] [18,13] [19,13] | Fläche `BAY_D` (`boden.mjs`) | läuft rechts und unten aus dem Bild; Wasser, nicht bebaubar |
| Frostfeuer (Leuchtfeuer-Turm) | [19,3] | (834,208) | Turm bis y 36, Fahne bis y 22, Flamme (834,86) |
| Wachhütte der Frostwacht | [19,5] | (832,288) | Dach bis y 250 |
- Keine Hindernis-Kachel liegt auf Weg oder [0,10]. **Bauplätze: 280 - 44 Weg - 38 Hindernisse - 1 Fahne = 197** (vorher 232; Richtwert 150 eingehalten). Alle freien Kacheln tragen nur flache Bodenmalerei (Tupfer r <= 2,5 px, Wehen, Kristalle, Pfotenspuren, 11 glasige Eis-Pfützen), die Türme nicht verdeckt.
- Bodenzeichnung im Feld ohne Logik: Meereis auf [0..3, 9..13] ist flach und bebaubar (gefrorenes Meer trägt), nur die Hafenbucht ist Wasser.
- Handy 844x390: gleiche Szene, HUD links verdeckt Teile des Eingangs (wie bei allen Karten, bekannte Schwäche).

## Tokens
Palette (8 Kernfarben): Schnee `#e6f2f9`, Eis-Weg `#8fbbd8`, Tiefeis `#5a9ccb`, Meereis `#c3e6ee`, Tanne `#2f6f5f`, Holz `#a8703a`, Dachrot `#c8553d`, Licht `#ffd166`, Kontur `ink` #2b1a10.

| Teil | Token | Wert |
|---|---|---|
| Boden 3 Stufen | `map-ice-1/-2/-3` (vorhanden, `ICE_PAINTED.ground`) | #eef6fb / #cfe1ee / #a9c6dc; Szene malt #e6f2f9 mit Licht #f6fbfe, Schatten #d2e4f0 / #b4cfe2 / #8fb2cc |
| Weg | `map-ice-path-*` (neu, Werte rechts) | Füllung #8fbbd8, hell #bddcee, Rand #5f8fb4, Randstreifen #3f6a92, Kontur `ink` |
| Meereis | `map-ice-sea-*` (neu) | #c3e6ee / hell #e6f7f8 / tief #9ccfdc |
| Wasser (Bucht, Rinne) | `map-ice-water-*` (neu) | #3f86b8 / tief #2c648f / Glanz #8fcdee |
| Eis (Berg, Schollen, Blöcke) | `map-ice-berg-*` (neu) | #e0f4fd #b4e0f3 #86c4e6 #5a9ccb #376d9e |
| Tanne (4) | `theme.painted.pine` (vorhanden) | #285f52 #2f6f5f #3d8270 #9fd0c0, Schneekappe `snow` |
| Fels | `theme.painted.rock` | #8aa6bd / #c9d8e6, Schneekappe |
| Holz, Häuser | `frostmark-*` (neu) | Holz #a8703a #c88a4c #7a4d27; Dachrot #c8553d #e27a5a #8e3a2a; Dachblau #4f7fb0 #7fa8d2 #34567e; Ocker #d9a441 |
| Licht (Fenster, Laterne) | `light` | #ffd166, #fff0b0, #ff9f2e |
| Schatten | `shade` | rgba(52,96,148,.26) |
- neu: Tokens der Zeilen "neu" tragen die genannten Hex-Werte ein (Namen nach `map-<karte>-<teil>`); Palette im Code: `C` in `eiswelt-quelle/lib.mjs`.
- Kontrast gemessen (WCAG-Formel): Wegfläche #8fbbd8 zu Boden #e6f2f9 = 1,80:1, zu Schnee-Licht #f6fbfe 1,96:1, zu Meereis #c3e6ee 1,55:1 (Pflicht >= 1,5); dazu `ink`-Kontur beidseitig. Türme, Gegner, Lebensbalken, Reichweiten im Spiel mit allen Wegnachbarn bestückt lesbar (Prüfbilder `eiswelt-vorschau/`: Türme auf jeder freien Wegnachbar-Kachel, 10 Gegner).
- Kein Abdunkeln am Rand, keine Vignette, kein Flächenlicht (nur kleine Höfe an Fenstern, Laternen, Frostfeuer-Flamme, Schiffslaterne).

## Formen/SVG
- Quelle der Wahrheit: `docs/design/export/eiswelt/eiswelt-scene.svg` (statisch, 526 KB, 3906 Elemente path/ellipse/circle/rect, kein `<g>`/`<use>`/Filter, `parseFigure` liest alle 3906 ohne Verlust, kein NaN/undefined), `eiswelt-motion.json` (Klassen, 6 Figuren, 123 Positionen, Lichter, Effekte, Hindernisse), `eiswelt-figures/*.svg` (6 Teile, viewBox -70 -70 140 140, Anker (0,0)), Generator `eiswelt-quelle/` (`node export.mjs <ordner>` baut Normal und Albtraum, `node build-dc.mjs <ordner>` die Fläche; Prüfbilder `shoot.mjs`, `comp.mjs`, `snap.mjs`).
- Spiel zeichnet bei dieser Szene Boden, Weg, Küste, Hindernisse, Bäume, Gebäude, Tor NICHT selbst (`noCastle`, Szene malt Ziel); Wellenfahne [0,10] bleibt Spiel-Overlay. Muster: `meadow` (`src/scenes/meadow-scene.js`, `painted-meadow.js`).
- Props (Index 1): `tanne@schnee`, `fels@schnee`, `kristall`, `schneeinsel`, `eisscholle`, `eisschiff` (Frostbrecher, Wrack "Eisvogel", Schiff im Hafen), `orca` (Figur), `laterne` (Laternen am Platz, Tag-Farbsatz). `eisloch` kommt nur im Albtraum vor (Normal hat ein eigenes gemaltes Fischloch).
- Wiederverwendet: Index 2 `rauch-faden`, `moewe` (Küstenwacht figures); 2d `Scene`/`halo` (Weihnachtsdorf quelle-4 lib.mjs); 2e `person()`, `wimpel()`, `centerline()/edges()/poly()/at()` (Zangenangriff lib-b.mjs); 2f Struktur Wiese neu (Generator, shoot/comp/snap, dc-template); Klassen `wave`, `rise`, `drift`, `glitzer`, `gull` aus Küstenwacht `animationen.json`.
- **Neu (alles "neu", Quelle `eiswelt-quelle/`):** Hindernisse `alterBerg`, `grotte`, `hain`, `fischerhuette`, `robbenfelsen`, `hundestation`, `frostbrecher` (Prop + Aufbauten), `fasslager`, `eisernte`, `bucht`, `frostfeuer`, `wachhuette` (objekte.mjs); Kleinteile `haus` (Holzhaus mit Schneedach), `fass`, `kiste`, `fisch`, `robbe`, `hund`, `schlitten`, `eisblock`, `pfosten` (teile.mjs); Rand `tor`, `steg`, `trockengestell`, `boot`, `schneemann`, Pelzmütze, Eisklippen oben, Küstenwald, Eisberge, Meereis mit Rinne (boden.mjs/rand.mjs); Figuren `flamme`, `fahne-frost`, `eisglitzer`, `orca`.
- Außenrand: oben Nordwand-Eisklippen (Fuß y 38..46) und Tannen; links oben Küstenwald, links unten Meereis mit Eisbergen, Schollen, Schneeinseln, Wrack "Eisvogel", Eisstraßen-Pfosten, Warnschild, Schlitten, Fischer; unten Tannen und Schnee, rechts unten die Hafenbucht mit Steg, Schiff, Schollen; rechts Dorf Frostmark (x 880..1230) mit Wald ab x 1050 oben/unten. Nichts Hohes auf Bauplätzen außer den Hindernis-Gruppen.

## Zustände
- Normal; Bewegung (Klassen in `eiswelt-motion.json`): `flacker` Flamme 0,55 s, `wave` Fahnen 1,2 s, `rise` Rauch 6 s, `tauchen` Orcas 12 s (neue Klasse), `gull` Möwen 9 s, `glitzer` Wasserglanz, Meereis, Schnee 3 s; dazu aus `XMAS_MOTION` wiederverwendet: Fenster-Flackern (`window`) an den 10 Fenstern der Liste `lichter.fenster`, Lampen-Atmen (`lamp`) an `lichter.laternen`, optional wenig Schneetreiben in Blaugrau (`effekte.schnee`, weiß wäre auf Schnee unsichtbar).
- `prefers-reduced-motion`: Figuren stehen in der Anfangslage; Glitzer, Schnee entfallen. Handy 844: Glitzer jede zweite Position.
- Eingefroren/Frost-Turm: Türme und Gegner liegen über der Szene, kein eigener Zustand der Karte. Kontrast Text: entfällt (kein Text).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/ice-scene.js` | neu: `ICE_SCENE` (SVG-String aus `eiswelt-scene.svg`), `ICE_NM_SCENE` aus der Albtraum-Datei |
| `src/painted-pirates.js` | `SCENES.ice` und `ice-nm` eintragen (`sceneFor`) |
| `src/painted-ice.js` (neu, Muster `painted-meadow.js`) | Figuren aus der motion.json animieren, `ICE_MOTION` in `src/config.js` (Klassen `flacker`, `tauchen` neu, übrige wie `COAST_MOTION`) |
| `src/config.js` | `MAPS.ice.theme.painted`: `{ ...ICE_PAINTED, scene: 'ice', noCastle: true }`; `obstacles`/`obstacleGroups` nach Mensch-Entscheid (Vorschlag 38 Kacheln); `obstacleReason` "Hier steht ein Gebäude, ein Fels oder ein Eisberg" |
| `src/nm-maps/ice.js` | Albtraum-Optik ersetzen, siehe `Karte-Eiswelt-Albtraum-Neu.md` |
IDs und Klassen, die bleiben müssen: `#tp-map` Wert `ice`, Kartenwahl im Startbildschirm. Keine Änderung in `game.js`/`path.js`.

## Tests
- Bestehende Tests: `tests/render.test.js` ("Kartenwechsel ice -> meadow ohne Theme-Reste" nutzt `paletteFor('ice').ground[1]`, Rückfallpalette bleibt), `tests/painted.test.js`, `tests/game.test.js` (Karte ice, Wellen), `tests/albtraum-randfaelle.test.js` und `tests/nm-maps-k2.test.js` (Albtraum-Hindernisse): bleiben grün, solange `obstacles` nicht geändert wird; mit den 38 Kacheln ändern sich Bauplatz-Zählungen, das entscheidet der Mensch (Logik).
- Neu (Vorschlag): `tests/render.test.js`: `ICE_SCENE` parst mit `parseFigure` ohne Verlust (3906 Elemente) und ohne NaN; keine Hindernis-Kachel auf `flagTiles` oder Weg; Bauplätze >= 150; jede Figur der motion.json existiert als Datei; Positionen liegen im viewBox.

## Messbare Abnahme
- Screenshot `#game` bei 1280x800, 1920x1080, 2560x1440, 844x390: Eingang (Fahne [0,10], Eisstraße auf Meereis), Ziel (Frostmark-Tor, Frostfeuer, Weg endet auf dem Platz) und alle Weg-Ecken ohne Lücke in der Wegkontur; kein dunkler Rand.
- Auf jeder Wegnachbar-Kachel ein Turm: Turm, Reichweite und Lebensbalken eines Gegners sind lesbar (Gegnerfarben auf Weg #8fbbd8 sichtbar, Konturen `ink`).
- Weg zu Boden >= 1,5:1 (gemessen 1,55 bis 1,96).
- `eiswelt-scene.svg` hat 3906 Elemente und `parseFigure` liefert 3906; `grep -c "NaN\|undefined"` = 0.
- 197 freie Bauplätze (Zählung wie `shoot.mjs`); Welle 20 ohne Lebensverlust: Spieltest des Menschen.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler; Fensterlichter nur an den 10 gelisteten Stellen.
- Kartenkarte im Startbildschirm: Name "Eiswelt", Vorschaubild aus der neuen Szene; Musik/Welt-Zuordnung unverändert.
- Selbstprüfung gegen Referenz (Wiese neu, Küstenwache, `zangenangriff-b.png`): Detaildichte ja (3906 Elemente, 8 Häuser, 12 Hindernisgruppen), Außenrand ja (oben, links, rechts, unten gefüllt, Bäume/Dorf statt Dunkelheit), vorhandene Effekte wiederverwendet ja, Kontrast ja.
