# Start-Weihnachts-Kartenhinweis (B-306, Event 01.12.–06.01.): Hinweis „Gewinne diese Karte und schalte den Weihnachts-Skin frei“ am Weihnachtsdorf im offenen Buch, Zustände vor Sieg und freigeschaltet, zwei Varianten A und B
Fläche: https://claude.ai/artifact/AAzG1vpxAUczoxwWqVYP73 (A: #A-Buch-Desktop-vor/-nach, #A-Buch-Handy-vor/-nach; B: #B-Buch-Desktop-vor/-nach, #B-Buch-Handy-vor/-nach). Backlog: B-306 (neu, vorschlagen). Stand: agent/lizenz-wintery@ee28308 (nur Entwurf).
Basis: `Start-Buecherregal.md` (Buch offen), `Startbildschirm-Kartenblatt.md`. Gilt nur für Karte `xmas` im Modus Normal, nur im Zeitfenster `SKIN_WINDOWS.weihnacht`. Die Karte selbst läuft immer mit dem Weihnachts-Skin (`MAP_SKINS`), der Hinweis betrifft nur die Freischaltung für alle Karten (`SKIN_UNLOCKS`, Menü Aussehen).

## Maße (D 1280x800, Q 844x390; Werte aus gemessenem Layout: Thumb D 704,114,420x283, Q 434,74,150x101; Zeilen D 132,462,468x56 aktuell, Q 26,309,384x46)
### Zeile (linke Seite, beide Varianten, Reiter der Karte)
- A: Pille `pille-vor.svg` 70 x 24 (D) bei (322, 478), Stern + „Event“ 14 `cream` auf `flag-red`; nach: `pille-nach.svg` 92 x 24, Haken + „Skin frei“ auf Grün. Q: 50 x 20 bei (160, 323), Text 11,5 („Event“ / „Frei“).
- B: `geschenk-symbol-vor/-nach.svg` 28 (D) bei (322, 476), Q 22 bei (160, 321); nach mit grünem Haken-Punkt. Beide Orte liegen zwischen Name und Punktlinie, Sterne rechts bleiben unberührt.
### Hinweis auf der Seite (rechte Seite)
**A „Band am Bild“:** Band `band-vor.svg` / `band-nach.svg` 404 x 48 bei (712, 354) über dem unteren Rand des Vorschaubilds (liegt 8 px über der Unterkante, 4 px aus dem Bild nach unten; Name y 412 bleibt frei). Text 17 `cream` Umriss `ink`, mittig: vor „Sieg schaltet den Weihnachts-Skin frei“, nach „Weihnachts-Skin freigeschaltet“. Symbol links: Stern (vor) / Haken-Kreis (nach). Q: Band 224 x 26 bei (596, 163) unter der Beschreibung, Text 12,5: vor „Sieg = Weihnachts-Skin“, nach „Weihnachts-Skin frei“. Ziele und „Spielen“ unverändert.
**B „Belohnung als Ziel“:** Stempel `stempel.svg` Ø 64 (Q 38) links oben auf dem Bild, Drehung −10°, Mitte D (724, 138), Q (446, 86), Text „Event“ 17 (Q 11). Ziele-Liste enger: Zeilen D bei y-Mitte 548 / 576 / 604 (statt 558 / 594 / 630), Q 195 / 218 / 241 (statt 199 / 227 / 255); vierte Zeile (Belohnung) als Kasten D x 704, y 622, 420 x 38 (Q 434, 252, 382 x 28), Radius 10 (Q 8), Rahmen 2,5: vor `flag-red` mit Füllung `flag-red` α 0,14, Geschenk-Symbol 26 (Q 20) + „Belohnung: Weihnachts-Skin“ 19 (Q 14,5) `flag-red-dark`; nach Rahmen `message-info`, Füllung α 0,2, Symbol mit Haken, Text „Weihnachts-Skin freigeschaltet“ `xmas-ok-dark`. „Spielen“ bleibt bei y 674 (Q 312), Abstand Kasten–Knopf D 14 px.
- Breite des Vorschau-/Text-Bereichs, Name, Beschreibung unverändert.
- Unterschied: A fällt am Bild auf und kostet keinen Platz; B reiht sich in die Ziele ein und liest sich als Spielziel, braucht 36 px Platz (D) bzw. 28 px (Q), die Ziel-Zeilen rücken enger.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Band vor / nach | `flag-red` → `flag-red-dark` / `message-info` → `xmas-ok-dark` | #c4452f → #8f2e20 / #4f8a34 → #2f5a26 |
| Kontur | `ink`, `stroke-ui` 3,5 (Band), 2,4 (Pille), 2,6 (Stempel) | #2b1a10 |
| Stern, Stempel | `gold-btn-a` → `gold-btn-b` | #ffd45a → #e08a1c |
| Ziel-Text B | `paper-text` (bestehende Zielfarbe, gesperrt α 0,62) | #5a3a22 |
| Haken | `cream` auf Grün | #fff3d2 |
- neu: `xmas-ok-dark` = #2f5a26, siehe `Start-Weihnachts-Regal.md`. Kontrast: `cream` auf `flag-red-dark` ≈ 6:1; `cream` auf `xmas-ok-dark` ≈ 8:1; Belohnungstext `flag-red-dark` auf Kasten (über `paper-b`) ≈ 6,3:1; `xmas-ok-dark` auf Grün-Tint ≈ 6:1.

## Formen/SVG
Fertige gemalte Teile in `docs/design/export/weihnachtsdorf/start-promo/`: `band-vor/-nach`, `pille-vor/-nach`, `geschenk-symbol-vor/-nach`, `stempel` (Ursprung Mitte), Verläufe als `<defs>` (`gRed`, `gOk`, `gGold`). Texte als HTML in `font-display`. Index-ID: Band neu (Form angelehnt an `end-ribbon-band` im Sieg-Overlay, Index `Overlay-Spielende`); Zeile/Ziele-Liste wiederverwendet `Startbildschirm-Kartenblatt` (`.ob-row`, `.book-goals`); Stern und Haken wie Albtraum-Abzeichen-Stil; sonst neu.

## Zustände
- vor Sieg: Event-Pille/Geschenk, Band rot bzw. Kasten rot. Nach Freischaltung (`unlockedSkins` enthält `weihnacht`): grün, Haken, „freigeschaltet“. Außerhalb des Fensters und nicht freigeschaltet: kein Hinweis. Außerhalb des Fensters, aber freigeschaltet: Haken-Variante darf bleiben (Entscheidung Mensch, Vorschlag: nein, Hinweis weg).
- Zeile gewählt (`.current`): Pille bleibt, `hl`-Grund darunter. Hover/Fokus: unverändert (die Zeile ist der Knopf).
- Handy Q und reduced motion: statisch, keine Animation nötig.
- Gesperrt (Karte noch nicht erreichbar): gilt nicht, `xmas` ist ohne Freischaltung wählbar.
- Information nicht nur über Farbe: Wort und Symbol (Stern/Haken, Geschenk/Haken).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/screens.js` | `rowHtml` (Pille/Symbol), `mountBook`/Detailtafel: Band bzw. Belohnungszeile, nur für `SKIN_UNLOCKS`-Karte im Fenster; Zustand aus `unlockedSkins` |
| `style.css` | `.ob-event`, `.book-reward` (B) bzw. `.book-ribbon-xmas` (A), Q-Werte |
| `src/config.js` | Texte in `XMAS_PROMO_TEXT` (Deutsch, Tabelle oben) |
Bleiben müssen: `.map-tab`, `.ob-row`, `.book-goals`, `.book-play`, `.book-thumb`. Der bestehende Block `.book-ribbon` (nur Vorleser) wird nicht verwendet.

## Tests
- Bestehend: `tests/screens.test.js` (rowHtml, bookHtml) bleiben grün.
- Neu `tests/screens.test.js`: Zeile `xmas` im Fenster enthält Pille/Symbol; außerhalb nicht; mit freigeschaltetem Skin steht „freigeschaltet“; andere Karten ohne Hinweis.
- Neu e2e: Karte Weihnachtsdorf wählen bei 1280x800 und 844x390: Hinweis sichtbar, „Spielen“ im Bild, kein Scrollen.

## Messbare Abnahme
- A D: Band 404 ± 2 x 48 ± 2, Mitte x = Mitte Vorschaubild ± 4; Name (`.book-name`) unverdeckt (Band-Unterkante ≤ y 406).
- B D: Belohnungskasten 420 ± 2 x 38 ± 2; Abstand zu `.book-play` ≥ 12 px; Q: ≥ 8 px.
- Zeile: Pille/Symbol liegt zwischen Namensende und Sternen, überlappt keinen Text.
- Texte höchstens 1 Zeile, nirgends abgeschnitten (`scrollWidth ≤ clientWidth`).
- `npm test`, `npm run test:e2e` grün; Screenshots 1280x800 und 844x390 vor und nach Freischaltung.
