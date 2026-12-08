# Karten-Weihnachtsdorf-Tannennacht (V4): Nacht-Look der Karte xmas als gemalte Szene (SVG) plus CSS-Ebene

Gewählt vom Menschen. Entwurf: https://claude.ai/artifact/MTiWug5jwXhwGaA8fcAAbN. Spiel-Logik, Weg (Zwei Bögen um den Markt), Hindernisse [3,5],[16,5],[3,8],[16,8] und Raster 20x14 bleiben unverändert.

## Maße
- Kachel 40 px, Feldursprung (50,50), Kachel x=50+40c, y=50+40r. SVG viewBox "-190 -10 1280 680" (Inhalt darüber hinaus gemalt, Breitfenster bis x -330..1230).
- Weg 52 Kacheln, verdeckt + Hindernisse 53, Bauplätze 175 (mindestens 150). Verdeckung: `weihnachtsdorf-4-verdeckt.json` (Lebkuchenhaus, Karussell, Lagerfeuer [14,7],[15,7], Eisbahn, Riesenbaum, Schlitten, Schneemann).
- Kein Abdunkeln am Rand (keine Vignette); statische SVG nur path/ellipse/circle/rect, kein `<g>`/`<use>`.

## Tokens
- Boden Nachtboden `#17271f`, Mondmoos `#1f352a`, Mondlicht-Flecken `#9fc2b8` (op .07); Pfad Mondsand `#c4b690`, Pfadrand `#7d7254`; Kerzengold `#ffd166`, Glut `#ff9f2e`, Lagerfeuer `#ff7a1f`/`#ffb02e`/`#fff0a0`; Eisblau `#8fdcf5`; Nebel `#cfe6e0`; Schnee `#eef6f2`, Schneeschatten `#9fb8ae`; Kontur INK `#2b1a10`.
- Quelle der Werte: `quelle-4/lib.mjs` (Palette `C`, `PROTECT`).

## Formen/SVG
- Szene: `weihnachtsdorf-4-scene.svg` (aus `quelle-4/scene.mjs`, `node quelle-4/scene.mjs weihnachtsdorf-4-scene.svg`). Einbau als gemalter Hintergrund wie die anderen Karten (svg-figure), siehe `werkzeug/shoot.mjs` für Testeinbau.
- Neue Teile: `lagerfeuer` (big.mjs, neu), `pool`/`halo` (lib.mjs, neu, gestapelte Glow-Ellipsen), `grade` (scene.mjs, neu, Nachtfärbung), `shifted` (lib.mjs, aus V3), Schneehauben am Riesenbaum (big.mjs `riesenBaum`, neu: runde Wulst-Haufen, Licht oben links, Schatten unten). Nebelband: Index 2c `nebel-band` (übernommen, Skala 1,6). Übrige Teile aus Index 1c/V1/V3 übernommen.
- Lichter für die CSS-Ebene: `weihnachtsdorf-4-lichter.json` (fenster, ketten, laternen, kamine, baum, feuer).

## Zustände
- Animation (CSS, `prefers-reduced-motion` stoppt): driftender Nebel (drift/atem 9 s), Funken (fly), Glut und Rauch am Feuer (ember 2,4 s, rise), Sternringe (ring 3,6 s), Flackern der Fenster (flick), blinkende Ketten, Eisfunkeln, Schneetreiben in drei Tiefen (2 / 3,5 / 6,5 px, 34/26/9 Flocken). Nebel nur im Rand, nie über Weg oder Bauplätzen.

## Betroffene Dateien
- Neu: `src/painted-weihnacht.js` (analog zu den anderen painted-Karten), `assets/` SVG; `src/config.js` Eintrag `theme.painted` der Karte xmas; CSS-Ebene für die Animation analog zu den vorhandenen Overlays. Gegner-Skin-Satz weihnacht unverändert.

## Tests
- `tests/render`: Szene hat keine `<g>`/`<use>`; Bauplätze der Karte xmas >= 150 und kein Bauplatz auf dem Weg (`verdeckt.json` gegen `config.js`).
- e2e Smoke: Karte xmas startet, Welle läuft, kein Konsolenfehler.

## Messbare Abnahme
- Screenshots bei 1280, 1920, 2560, 844 (`vorschau-4/`): Pfad, Türme, Gegner (alle Typen, `typen-4-1920.png`), HP-Balken lesbar; Nebel/Licht verdeckt keinen Weg.
- 175 Bauplätze, Hindernisse unverändert, keine Vignette am Rand.

## INDEX-Eintrag (Vorschlag, nicht im Hauptordner)
- Karten: "Weihnachtsdorf V4 Tannennacht" (Bauvorlage, Export `export/weihnachtsdorf/`, Artefakt-Link oben).
- Teile neu: `lagerfeuer`, `pool`/`halo`, `grade`, `shifted` (Quelle `quelle-4/`); Schneehauben `riesenBaum` (V3 und V4); übernommen: Index 2c `nebel-band`.
