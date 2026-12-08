# Start-Weihnachts-Regal (B-306, Event 01.12.–06.01.): Weihnachts-Deko am Start-Regal plus Promo für Weihnachtsdorf, zwei fertige Varianten A und B
Fläche: https://claude.ai/artifact/AAzG1vpxAUczoxwWqVYP73 (A: #Main, #A-Regal-Handy; B: #B-Regal-Desktop, #B-Regal-Handy; Zustand per Tweak „vor Sieg / freigeschaltet“). Backlog: B-306 (neu, vorschlagen). Stand: agent/lizenz-wintery@ee28308 (nur Entwurf).
Mensch wählt A oder B. Deko-Satz (Abschnitt Deko) ist in beiden gleich bis auf die Lichterkette. Quellen: SVG `docs/design/export/weihnachtsdorf/start-promo/*.svg`, Werte `start-promo-motion.json`. Basis-Layout: `Start-Buecherregal.md` und `Start-Regal-Normal-Deko.md`, nichts daran ändert sich außerhalb der Event-Zeit.

## Zeitfenster und Logik (nur beschrieben, kein Entwurf der Logik)
- Anzeige nur wenn `inSkinWindow('weihnacht')` (config `SKIN_WINDOWS.weihnacht` 12-01 bis 01-06, `src/skin-switch.js`) und Modus Normal (Albtraum/Endlos: unverändert). Außerhalb: normales Regal, keine Spur von Deko oder Promo (Pflanze und Sanduhr kehren zurück).
- Zustand „freigeschaltet“ = `unlockedSkins(progress)` enthält `weihnacht`.
- Promo und Deko sind `pointer-events:none`, `aria-hidden="true"`, ausgenommen die Bedienelemente (A: Schild-Knopf, Handy-Siegel).
- Lesezeichen Weihnachtsdorf: ersetzt die Überlauf-Karte „+N Karten“ im Fach von Kapitel 3 (rechte, oberste Karte); die übrigen Karten erreicht man im Buch. Name „Weihnachts&shy;dorf“ (`BM_NAME.xmas`), 3 Sterne wie andere Lesezeichen.
- Texte (Deutsch): siehe unten je Variante; keine neuen Spielwerte.

## Maße
D = 1280x800, Q = 844x390 (K 667x375: Q-Werte, Deko-Skalen wie Q). Alle Lagen in CSS-px, Fuß y = `board.y + 4`.
### Deko-Satz (beide Varianten)
| Teil | Index-ID | D | Q | Lage |
|---|---|---|---|---|
| Schneehaube auf jedem der 3 Bücher | neu `schneehaube.svg` | Breite Buch − 28, Tiefe 13 | Buch − 24, Tiefe 9 | Oberkante Buch (D y 295, Q y 189), x Buch+14; liegt vor den Lesezeichen-Enden, nicht über deren Inhalt (Thumbs enden hinter dem Buch) |
| Kerze mit Tannenzweig (ersetzt Pflanze, Lücke 1) | neu `kerze.svg`; Lücke und Fuß aus Start-Regal-Normal-Deko | 26 x 48 | Skala 0,6 | x-Mitte Lücke 1 (D 461, Q 302), Fuß y D 644, Q 358 |
| Schneekugel (ersetzt Sanduhr, Lücke 2) | neu `schneekugel.svg` | 26 x 40 | Skala 0,56 | Lücke 2 (D 903, Q 599) |
| Mützchen auf der Titelplakette | neu `muetzchen.svg` | 48 x 40, Skala 0,9, Drehung −14° | Skala 0,62 | Brempe-Mitte D (452, 36), Q (320, 18): linke obere Ecke der Plakette |
| Geschenkstapel am rechten Brettende | neu `geschenkstapel.svg` | 36 breit, 2 Pakete | entfällt (kein Platz) | x-Mitte 1262, Fuß 646 |
| Tannenzweig | neu `tannenzweig.svg` | (Teil der Kerze, in Variante A auch am Schild) | — | — |
| Lichterkette | neu `gluehbirne-kette-kachel.svg` (Draht + Birnen, Länge 160) | Abstand Birnen 36–38, Skala 1 / 0,9 | 22–30, Skala 0,75 / 0,55 | A: oben an der Wand (Anker x 0, 320, 640, 960, 1280; Draht y 3, Durchhang 7). B: vorn am Brett (Draht y D 666, Q 365, Durchhang 6/3) und über dem Deckel von Kapitel 3 (D y 305 x 936–1238, Durchhang 6; Q y 197 x 621–822, Durchhang 4) |
- Bücher, Lesezeichen und Schrift bleiben unverdeckt: Lichterkette A höchstens bis y 24 (Plakettenoberkanten 20–28 berührt sie nur am Draht); Kette B liegt auf dem Brett (y 640–684) bzw. auf dem Deckelrand.
- Schein nur von Kerze und Schneekugel (Ø ≤ 48 / 29), Rest ist Bulbenschein Ø 26.
### Lesezeichen Weihnachtsdorf (Teil beider Varianten)
| Wert | D | Q |
|---|---|---|
| Karte | 156 breit, Drehung +6°, Drehpunkt unten Mitte (1172, 296) | 104 breit, +4°, Drehpunkt (785, 190) |
| Aufbau | wie Lesezeichen (Band 7/5, Namensfeld 62/50, Thumb 138x93 / 92x62, Name 17/12) | |
| Aufsatz | A: goldene Medaille mit rotem Stern Ø 34, links oben (Q Skala 0,55). B: goldener Vierzack-Funke 34 rechts oben | |
| Vorschau | Bild `paintThumb(cv,'xmas')` (wie Kartenvorschau) | |
Abgeschnitten unterhalb der Buchoberkante (D y 296, Q y 190).

## Variante A „Lichterband und Wandschild“ (Wand-Deko, Promo unten Mitte)
- D: Schild `schild-vor.svg` / `schild-nach.svg` 470 x 84 bei (485, 700), zwischen „Zurück zum Spiel“ (endet x 448) und „?“ (x 968). Text: Zeile 1 „Weihnachtsdorf“ 28 (`cream`, Umriss `ink`), Zeile 2 14,5 `gold-light`: vor „Gewinne die Karte, hol den Skin!“, nach „Weihnachts-Skin freigeschaltet“. Rechts Goldknopf 108 x 44 (Textknopf `wbtn-gold`): „Ansehen“ (vor) / „Spielen“ (nach), darunter „bis 6. Jan.“ 12 (Datum aus `SKIN_WINDOWS.to`). Knopf öffnet Kapitel 3 mit Weihnachtsdorf gewählt (nach: startet die Karte).
- Stern links (Ø 44) pulsiert; nach Freischaltung grüner Haken-Kreis Ø 48.
- Q: kein Platz für das Schild: Event-Siegel `siegel.svg` Ø 56 bei (589, 33) zwischen Titelplakette und rechten Knöpfen mit Band „Event“ (12; nach: „Frei“ grün), Tippziel 56 ≥ 44, öffnet wie der Knopf. `aria-label` „Weihnachtsdorf, Event: Karte gewinnen und Weihnachts-Skin freischalten“.
## Variante B „Geschenk am Buch“ (Promo an Kapitel 3, keine Wandfläche)
- D: Geschenk `geschenk-gross.svg` (54 x 44, Schnee, Schleife) auf dem Brett bei x-Mitte 978, Fuß 644; daran Anhänger `etikett-vor/nach.svg` 220 x 60 bei (1006, 566) (Schnur von (978, 600) zu (1020, 596)). Text: „Weihnachtsdorf“ 19 `ink`, darunter 13,5 `flag-red-dark`: vor „Sieg = Weihnachts-Skin“; nach „Weihnachts-Skin“ / „freigeschaltet“ (Streifen oben grün).
- Q: Geschenk 30 x 25 bei x 640, Fuß 358; Anhänger 166 x 30 bei (656, 320), Text 11,5 „Sieg = Weihnachts-Skin“ / nach „Weihnachts-Skin frei“.
- Der Anhänger ist Teil des Buchdeckels (Klick öffnet Kapitel 3 wie das Buch), kein eigener Knopf.
- Unterschied zu A: ruhiger, keine Wandfläche; fällt weniger auf (Mensch wägt Aufmerksamkeit gegen Ruhe ab).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur aller Teile | `ink` / `stroke-ui` | #2b1a10, 1,4–4 px je Größe (Schild 4, Medaille 3,5, Deko 1,2–2,4) |
| Schild, Siegel-Innenfeld | `xmas-fir-a` → `xmas-fir-b` | #2f6b45 → #1f4a30 |
| Gold | `gold`, `gold-light`, `gold-btn-a`/`-b` | #f2c14e, #ffe27a, #ffd45a, #e08a1c |
| Rot Band, Kerze, Geschenk | `flag-red` → `flag-red-dark` | #c4452f → #8f2e20 |
| Schnee | `xmas-snow`, Schatten `xmas-snow-shade` | #f4fbff, #cfe3f2 |
| Grün Haken | `message-info` → `xmas-ok-dark` | #4f8a34 → #2f5a26 |
| Lesezeichen, Anhänger | `paper-a` → `paper-b` | #f6e7c3 → #efdcae |
| Birnen | `flag-red`-nah, `gold-btn-a`, grün, `ice-a` | #e0483a, #ffd45a, #5dbb63, #8fd8f2 (`xmas-bulb-1..4`) |
| Kerzenschein | `lamp-glow` | #ffe2a0 |
- neu: `xmas-fir-a` = #2f6b45, `xmas-fir-b` = #1f4a30 (Tannengrün Schild, Zweige)
- neu: `xmas-snow` = #f4fbff, `xmas-snow-shade` = #cfe3f2
- neu: `xmas-ok-dark` = #2f5a26 (= `book-1-b`-nah, dunkles Grün Haken, Text auf Grün-Tint)
- neu: `xmas-bulb-1..4` = #e0483a, #ffd45a, #5dbb63, #8fd8f2
- Verläufe: `gFir`, `gRed`, `gOk`, `gGold`, `gPaper` (zwei Haltepunkte, in jeder SVG als `<defs>` mitgeliefert; im Spiel Inline-SVG im DOM, nicht `parseFigure`).
- Kontrast gemessen/gerechnet: `cream` auf `xmas-fir-b` ≈ 9:1, `gold-light` auf `xmas-fir-b` ≈ 8:1, `ink` auf Gold-Knopf ≈ 9:1, `cream` auf `flag-red-dark` ≈ 6:1 (Band), Anhänger-Text `ink` auf `paper-b` ≈ 12:1, 13,5 `flag-red-dark` auf `paper-b` ≈ 6,7:1.

## Formen/SVG
Alle Formen sind fertige, gemalte SVGs (Kurven, schiefe Kanten, Licht-/Schattenkante, `ink`-Kontur mit `stroke-linejoin:round`), Ordner `docs/design/export/weihnachtsdorf/start-promo/`: `schneehaube`, `tannenzweig`, `kerze`, `schneekugel`, `muetzchen`, `geschenkstapel`, `geschenk-gross`, `gluehbirne-kette-kachel`, `schild-vor/-nach`, `siegel`, `stempel`, `etikett-vor/-nach`, `band-*`, `pille-*`, `geschenk-symbol-*`. Ursprung je Datei: Fuß-Mitte (Kerze, Kugel, Geschenke, Mütze Krempenmitte), sonst links oben. Zeichenreihenfolge im Regal: Lesezeichen Weihnachtsdorf, Deko (Hauben, Kerze, Kugel, Mütze, Geschenke, Kette), Promo. Text wird in HTML gesetzt (nicht in der SVG), Schrift `font-display` (Lilita One).
Index-IDs: wiederverwendet `Start-Buecherregal` (Lesezeichen, Brett, Lücken), `Start-Regal-Normal-Deko` (Lücken, Fußlinie, Lampenschein-Regel), `Startbildschirm-Kartenblatt`; Glow-Technik (gestapelte Ellipsen) aus Index 2d `pool/halo`; Herkunft Birnen/Haken aus Weihnachtsdorf V4 (Ketten) nur als Idee, alles übrige neu.

## Zustände
- vor Sieg (Event läuft): Deko + Promo „Karte gewinnen“. freigeschaltet: Schild/Anhänger/Siegel grün mit Haken, Text „freigeschaltet“; Knopf „Spielen“ (A). Außerhalb des Fensters: nichts (bereits freigeschaltete Skins bleiben im Menü Aussehen).
- Hover/Fokus Schildknopf (A) und Siegel: `hl`-Umriss 3 px, Abstand 3, Helligkeit +8 %. Gedrückt: 2 px nach unten.
- Handy: A Siegel, B Anhänger; kein Scrollen. reduced motion: alle Animationen aus, Kette und Kerze statisch (Schein ruht bei 0,6).
- Modus Albtraum/Endlos: Deko und Promo weg (Albtraum-Regal unverändert).
- Information nie nur über Farbe: Haken und Wort „freigeschaltet“.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `index.html` | Promo-Hülle `<div class="xmas-promo" hidden>` im Regal (`.shelf-view`), Siegel-Knopf Q |
| `style.css` | `.xmas-promo`, Animationen (Kette, Flamme, Stern), Q-Skalen |
| `src/screens.js` | `shelfHtml`/`shelfMood`: Event-Zweig; Lesezeichen `xmas` auf Überlauf-Slot; Knopf öffnet Kapitel 3 + Karte `xmas` |
| `src/config.js` | Deko-Maße (Tabelle oben) als `XMAS_SHELF`; Texte; keine Spielwerte |
| `src/skin-switch.js` | nur lesen: `inSkinWindow`, `unlockedSkins` |
Bleiben müssen: `.shelf-view`, `.shelf-book[data-book]`, `.shelf-bm[data-map]`, `.shelf-board`, `.start-mode`, `.cos-open`, `#start-screen`.

## Tests
- Bestehend: `tests/screens.test.js` (shelfHtml), `tests/e2e/` Start-Tests bleiben grün (Event-Zweig nur im Fenster; Datum in Tests per `now` auf Außerhalb setzen oder mocken).
- Neu `tests/screens.test.js`: `shelfHtml` mit `now` 08.12. enthält `.xmas-promo` und Lesezeichen `data-map="xmas"`; mit `now` 07.01. weder noch (Pflanze und Sanduhr vorhanden). Zustand freigeschaltet zeigt „freigeschaltet“.
- Neu e2e: 1280x800 und 844x390 im Event: Promo sichtbar, Seite scrollt nicht, kein Promo-Teil überlappt ein `.shelf-bm`-Namensfeld oder `.sb-content`.

## Messbare Abnahme
- A, 1280x800: Schild 470 ± 2 x 84 ± 2 bei x 485 ± 2, y 700 ± 2; Knopf ≥ 44 hoch; Schild liegt nicht über „Zurück zum Spiel“ und „?“ (Rechteck-Abstand ≥ 8).
- A/B, 844x390: Siegel- bzw. Anhänger-Tippziel ≥ 44; kein horizontales Scrollen.
- Kein Dekoteil liegt über `.sb-content` (Kapitel-Text) oder `.bm-label`.
- Außerhalb 01.12.–06.01. ist `.xmas-promo` nicht im DOM und Pflanze/Sanduhr sichtbar.
- Screenshots 1280x800, 1920x1080, 2560x1440, 844x390 im Event; `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.
