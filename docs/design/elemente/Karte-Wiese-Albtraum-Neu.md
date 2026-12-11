# Karte-Wiese-Albtraum-Neu: Wiese im Albtraum "Der Fluch von Lindenbach" (Mondnacht im Nebelmoor), Delta auf Wiese neu V1
Brief: `docs/design/briefs/wiese-albtraum-neu.md`. Fläche: https://claude.ai/artifact/8KK54G2m4TJ84E4NYb815h (Board "Albtraum", Schalter "Referenz Normal"). Basis: `Karte-Wiese-Neu.md` (Weg, Fluss, See, Brücke [1,2], Wellenfahne [0,3], 17 Hindernis-Kacheln, 211 Bauplätze unverändert). Ersetzt `Karte-Wiese-Albtraum.md` (B-195, alter Albtraum). Stand: Branch agent/brief-wiese-albtraum-neu, Runde 1.

## Maße
- Alles wie Normal: Rahmen-px Feldursprung (50,50), Kachel 40, Szene viewBox "-340 -10 1580 680" (Boden -700..1600 / y -320..1000), sichtbar 1280x800 x -78..978, 1920x1080 und 2560x1440 x -137..1037, 844x390 x -264..1164, y 0..660. Eingang links bei y=150, Ziel Dorfplatz (958,510), Gegner verlassen das Feld bei x=850.
- Hindernis-Kacheln unverändert (Quelle `OBST` in `quelle/boden.mjs`, Feld `hindernisse` in `-motion.json`). Fußpunkte und Footprints wie Normal; Aufbauten ragen nur nach oben in den Rand (Lindenmutter bis y -54, Torturm bis y 332).
- Zuordnung Normal -> Albtraum (gleiche Stelle):

| Normal | Albtraum | Kacheln |
|---|---|---|
| Findling mit Wegweiser | Findling, Moos, Schild mit Auge, Koboldzeichen glimmt, Schild am Boden, Pilze | [8,1] |
| Lindenbach-Wassermühle | Mühle verfallen: Dach mit Loch, Wand eingebrochen, Fenster grün, Rad kaputt und fast still, Spinnweben | [2,0] [3,0] [2,1] [3,1] |
| Lindenmutter (grüne Linde, Schaukel) | Spuklinde: verdrehter Stamm, Augen in der Höhle, welke Herzblätter, alte Schaukel, Bank morsch, Krähen | [14,0] [15,0] [14,1] [15,1] |
| Bienenstand | Körbe aufgebrochen, ein Korb leuchtet im Flugloch, Geisterbienen | [18,6] |
| Kirschbaum in Blüte | toter Kirschbaum mit fahlvioletten Geisterblüten, Blütenblätter fallen | [12,12] |
| Schafkoppel | leer: Zaun gebrochen, Wolle in Fetzen, Hufspuren, zwei blinzelnde Augenpaare im Gras | [7,12] [8,12] [7,13] [8,13] |
| Torturm (Lindentor Nord) | Torturm düster: Tür vernagelt, Dach schief mit Loch, Zinnen angeschlagen, Fahne zerfetzt, grünes Leuchtfeuer an der Spitze | [19,10] |
| Wachhaus (Lindentor Süd) | Dach eingesackt, Tür schief, Laterne mit Grünlicht | [19,12] |

- Bauplätze: **211** (wie Normal). Keine neuen Hindernisse.
- Erzählstücke im Rand: Koboldsteine glimmen (2), Warntafel mit Augen, Leuchtpilz-Koboldring, umgekippter Bäckerkarren mit schimmeligen Brötchen, nur die Mütze des Bäckerjungen am Weg, zwei verhexte Hasen; Dorf Lindenbach verlassen (3 Häuser, je ein grünes Fenster, kein Rauch, Netze), Vogelscheuche mit Augen, Karawane steht verlassen (Planen zerrissen, Ochsen fort, Ochsenschädel auf Pfahl), Brunnen leuchtet türkis, Bäckerstand zerfetzt, Hut und Heugabel am Boden; morscher Steg mit gesunkenem Boot, Angelrute ohne Angler, welke Seerosen, Seeaugen.
- Handy 844x390: gleiche Szene, HUD links verdeckt Teile des Eingangs (bekannt, wie Normal).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Boden | `nm-lindenbach-g0` / `-gl` / `-gll` / `-gd` / `-gdd` | #4d7468 / #6e927c / #8cb69f / #3a5f56 / #2c4a46 |
| Weg | `nm-lindenbach-path` / `-pathl` / `-pathd` / `-rim` | #c9bc98 (Mitte, Plaza #d0c39e) / #d8cca8 / #8e8268 / #5a4e4a; Kontur `ink` #2b1a10 |
| Wasser (Fluss, See) | `nm-lindenbach-water` / `-l` / `-d` / `-dd` | #3fb0a4 / #8cf0d4 / #1f6f7c / #164e62; Ufer #7e8478 / #565c52 |
| Rinde Spukbaum | `nm-bark` / `-d` / `-l` | #4e4060 / #2e2538 / #8a7aa0 (wie alter Wiese-Albtraum) |
| Busch, Moos | `nm-bush` / `-light` / `nm-moss-strand` / `nm-moss-deep` | #1e1a2c / #3c3254 / #8aa890 / #2e4a44 |
| Giftgrün (Augen, Fenster, Leuchtfeuer) | `nm-eye-moss` / Fenster `nm-lindenbach-win` | #d8ff5a / #c4ff7a; Kern #efffc8 |
| Pilz | `nm-shroom` | #9effd9 |
| Holz | `nm-lindenbach-wood` / `-woodl` / `-woodd` | #6a5864 / #8c7684 / #463848 |
| Putz, Stein | `nm-lindenbach-putz` / `-stone` / `-stonel` / `-stoned` | #8f98a4 / #7a7488 / #a8a2b8 / #4e4860 |
| Dach | `nm-lindenbach-roof` / `-blueroof` | #6c3a52 (hell #8e5470, dunkel #4a2640) / #3f4c80 |
| Geisterblüte, Blatt | `nm-lindenbach-pink` / `-pinkl` / `-pinkd` | #b48ad8 / #d9c0f0 / #7c58a8; welke Linde #6c5a8a |
| Nebel | `nm-fog` | #c8d4f0 (Bänder #d8fff0 α <= 0,03 je Schicht) |
- neu: alle Zeilen `nm-lindenbach-*` (Namen nach Konvention, Werte aus `quelle/lib.mjs` Objekt `C`); `nm-bark*`, `nm-bush*`, `nm-eye-moss`, `nm-shroom`, `nm-moss-*`, `nm-fog` bestehen schon aus `Karte-Wiese-Albtraum.md`. Kontur überall `ink` (#2b1a10).
- Kernfarben (8): Moorgrün-Teal #4d7468, Weg #c9bc98, Wasser #3fb0a4, Rinde #4e4060, Weinrot-Dach #6c3a52, Giftgrün #d8ff5a, Pilz #9effd9, `ink`.
- Kontrast gemessen (WCAG-Formel): Weg `#d0c39e` zu Boden `#4d7468` 2,99:1, Weg `#c9bc98` zu `#4d7468` 2,77:1, zu `#3a5f56` 3,77:1 (Pflicht >= 1,5:1). Türme, Gegner, Balken, Reichweiten bleiben in Originalfarben hell auf dem Boden (Prüfbild: `node quelle/shoot.mjs <svg> <prefix>`, `MODE=all SPAWN=1`).
- Kein Abdunkeln am Rand, keine Vignette: Mittelwert-Leuchtdichte der äußeren 50 px / Feld = **0,81** (Normal 0,79; Messweg siehe Abnahme). Die dunklen Spukbäume allein ergäben 0,67; dagegen stehen hellere Moosflecken im Rand zwischen den Bäumen (`boden.mjs`, Ellipsen `gLL` α 0,28 bis 0,30).
- Kein Flächenlicht: Lichthöfe sind kleine Ellipsen (r 10 bis 18 px, α höchstens 0,21) an sichtbaren Quellen (Halo `halo`, Index 2e); Nebel nur als dünner Hauch im Außenrand und über Wasser (9 Bänder, 7 davon `nebel-band-duenn`, Deckkraft je Schicht 0,024 bis 0,029, die 2 normalen Bänder mit Faktor `deckkraft` 0,4 = 0,03 je Schicht), nie über Weg, Bauplätzen, Hindernissen oder Gegnern; vorher 12 Bänder, 7 normale mit 0,066 bis 0,081 je Schicht, drei davon über Hindernis-Kacheln.

## Formen/SVG
- Quelle der Wahrheit: `docs/design/export/wiese-albtraum/wiese-albtraum-scene.svg` (statisch, 572 KB, 4202 Elemente path/ellipse/circle/rect, kein `<g>`/`<use>`; `parseFigure` liest alle ohne NaN/undefined), `wiese-albtraum-motion.json` (Klassen, 15 Figuren, 95 Positionen), `wiese-albtraum-figures/*.svg` (viewBox -70 -70 140 140, Anker (0,0); Nebelbänder 300 px breit bei scale 1), Generator `wiese-albtraum-quelle/` (`node scene.mjs <svg> <anims.json>`, `figuren.mjs`, `motion.mjs`, `grade.mjs` = Nachtton für übernommenen Tag-Code). Der developer codet nur Bewegung und Logik (Muster `painted-fork.js`, Eintrag `theme.painted.scene`/`nightmare.painted.scene` in `MAPS.meadow`, Szene unter `src/scenes/meadow-nightmare-scene.js`).
- Szene-Eigenschaften: Fluss, See, Brücke, Hindernisse, Bäume, Burg und Fahne zeichnet das Spiel bei dieser Szene NICHT selbst (wie Normal: `noCastle`); die Wellenfahne [0,3] bleibt Spiel-Overlay.
- Wiederverwendet (Index): Spukbaum, Spukbaum mit Augen, Augenbusch, Busch, Leuchtpilz, Farn, Fels = alter Wiese-Albtraum (Index 3 / `nm-maps/meadow.js`, 1:1 über `quelle/nacht.mjs` gelesen, Rinden-Verlauf flach `#4e4060`; Teilsatz "lite" ohne vier Nebenäste bei Randbäumen); Nebelband, Nebelband dünn, Irrlicht, Fledermaus = Index 2c; Krähe, Rauch-Faden Nacht = Index 2e; Glitzer = Index 2; `haus()`, `wimpel()`, `halo()`, `centerline()/edges()`, `Scene` = Index 2e/2d (wie Wiese neu); Wassermühle, Linde, Bienenstand, Koppel, Torturm, Wachhaus, Findling, Planwagen, Brunnen, Stand: Geometrie aus `wiese-v1-quelle/objekte.mjs` und `rand.mjs` (Index 2f), verfluchte Fassung neu gezeichnet.
- Neu: `muehlrad-kaputt`, `schaukel-alt`, `fahne-zerfetzt`, `biene-geist`, `blatt-geist`, `augenpaar`, `gluehwuermchen`, `pilzschein` (Figuren) und im Szenenbild die verfluchten Hindernisse, Ochsenschädel, Vogelscheuche mit Augen, Netze, Moosfäden, Laterne mit Grünlicht (`laterneGeist`).
- Wegband: Halbbreite 19 +/- 3 px, `ink`-Kontur 3,6 px, Rand `#5a4e4a`, Füllung `#c9bc98`/`#d0c39e`, Fußspuren (`claw2`), schimmelige Brötchen am Wegrand.

## Zustände
- Albtraum (einziger Look dieser Vorlage); Normal bleibt `Karte-Wiese-Neu.md`.
- Bewegung (Klassen aus `wiese-albtraum-motion.json`, 95 Positionen): `spin` Mühlrad kaputt 40 s; `swing` alte Schaukel 3,2 s (+-9 Grad); `wave` Torfahne zerfetzt 1,2 s; `rise` Rauch-Faden am Mühlen-Schornstein 6 s; `blink` 8 Augenpaare 5,5 s (Koppel, See, Rand, je phasenversetzt); `summ` Geisterbienen (3) 1,6 s; `bob` Irrlichter (4) 2,6 s; `blatt` Geisterblätter (9) 7 s; `atem` Pilzschein (6) 2,6 s; `drift`/`drift2` Nebelbänder (9, Feld `deckkraft`) 9 s/16 s; `atem` der Bänder wächst nie über die Figur-Deckkraft; `gull` Krähen (3) und Fledermäuse (6) 9 s; `glitzer` Wasserglanz (15) 3 s; `ember` Glühwürmchen (28) 4,5 s. Neue Klasse `blink` in der motion-Datei beschrieben.
- Handy 844: Glühwürmchen halbieren (28 -> 14), Glitzer 15 -> 8, Nebelbänder 9 -> 4, Pilzschein 6 -> 3, Blätter 9 -> 5 (Performance, Vorschlag); Rest unverändert.
- `prefers-reduced-motion`: alle Figuren stehen in der Anfangslage (Augen offen), Glühwürmchen, Blätter, Glitzer, Fledermäuse entfallen, Nebelbänder stehen (Deckkraft 0,85).
- Türme/Gegner/Balken liegen über der Szene; Tür des Torturms vernagelt ist nur Deko.
- Barrierefreiheit: Leuchtfarben sind Stimmung, keine Information; Gegner/Türme bleiben über Silhouette und Kontur `ink` erkennbar. Text im Bild: keiner.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/meadow-nightmare-scene.js` | neu: `MEADOW_NM_SCENE` (SVG-String aus `wiese-albtraum-scene.svg`) |
| `src/painted-pirates.js` (oder `painted-meadow.js`) | `SCENES.meadowNm`, Figuren aus `wiese-albtraum-motion.json` animieren |
| `src/config.js` | `MAPS.meadow.nightmare`: `painted.scene = 'meadowNm'`, `noCastle`, Bewegungswerte `MEADOW_NM_MOTION`; alter `frame`/`obstacle`/`motion`-Block entfällt, Rückfall-Palette bleibt |
| `src/nm-maps/meadow.js` | nur noch Rückfall-Palette (wie `nm-maps/fork.js`) |
| `src/render-painted.js`, `src/render-nightmare.js` | Wasser/Brücke/Burg/Fahne bei Szene nicht doppelt zeichnen, Bewegungsschicht |
| `tests/` | siehe Tests |
IDs, die bleiben: `#game`, Karten-ID `meadow`, `flagTilesOf` [[0,3]], `MAPS.meadow.waypoints`, `river`, `lake`, `bridges`, `water`, `obstacles` (17 Kacheln wie Normal).

## Tests
- Bleiben unverändert grün: B-103 und Hindernis-Größe (`tests/game.test.js`), Weg- und Wasser-Tests, `test:balance` (Optik ändert keine Zahlen).
- Mensch entscheidet: alles an Spiel-Logik und Balancing (hier nichts geändert).
- Neu: `tests/render.test.js`: `parseFigure(MEADOW_NM_SCENE)` >= 4000 Elemente, kein NaN; `tests/painted.test.js`: Positionen der motion-Datei liegen im viewBox, Figurnamen existieren, Albtraum-Szene unterscheidet sich vom Normal-String; veraltete B-195-Tests (Formen `twistedTree` im Rahmen, 56 Teilchen) auf den neuen Stand anpassen (Optik-Zähltests, Regel 2) und im PR nennen.

## Messbare Abnahme
- 17 Hindernis-Kacheln wie Normal, keine auf Weg/Wasser/[0,3]; freie Bauplätze **211** (Skript `quelle/shoot.mjs` meldet "Bauplätze 211").
- Screenshots 1280x800, 1920x1080, 2560x1440, 844x390 mit Türmen auf allen Wegnachbarn und Gegnern: Türme, Balken, Reichweiten sichtbar (Beispiele im Entwurfs-Lauf geprüft).
- Weg gegen Boden >= 1,5:1 (gemessen 2,77:1 bis 3,77:1), `ink`-Kontur beidseitig; Eingang (Koboldsteine, Warntafel, Wellenfahne) und Ziel (Leuchtfeuer am Torturm, Karawane) auf den ersten Blick erkennbar.
- Randhelligkeit: Mittel der äußeren 50 px >= 0,75 x Mittel des Feldes (gemessen 0,81; Messskript: Szene als PNG, lineare Leuchtdichte nach WCAG; Normal 0,79).
- Dateigröße Szene <= 600 KB (572 KB), Zeichenzeit je Frame gegenüber heutigem Albtraum höchstens +2 ms (Szene wird einmal je Größe gerastert).
- `npm test` grün, Konsole ohne Fehler.
