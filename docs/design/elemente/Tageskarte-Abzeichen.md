# Menue-Tageskarte-Abzeichen (B-366): Tageskarte "Heute" neu gefasst, vier gemalte Serien-Abzeichen (Laterne mit wachsendem Licht), gemaltes Tagessiegel, vier Kosmetik-Belohnungen
Fläche: https://claude.ai/artifact/79yuoHi9LTLH85W68RuJLd (Boards Main, Handy, Abzeichen, Belohnungen). Backlog: B-366. Stand: agent/sammel (Entwurf, noch nicht eingebaut).
Exportdateien liegen in `docs/design/export/tageskarte-abzeichen/` (Stand Runde 2): `daily-badge-art.mjs` (Zeichencode, direkt als Vorlage für `src/badge-art.js`), `svg/` (24 Abzeichen-SVGs 120/44 je Zustand, `siegel.svg`, `siegel-leer.svg`, 6 Szenen-Skizzen), `tageskarte-abzeichen-motion.json`, `gen.mjs`, `szenen.mjs`.

## Maße
- Abzeichen: Bezugsbox 100 x 100, Scheibe Kreis (50, 42) r 38, Band wie `badge-art.js` (`RIBBON`), Innenscheibe (Nacht) Kreis r 30. Laterne in der Innenscheibe: `translate(50 42) scale(1.15) translate(-50 -42)`; Henkel `M43 27 Q43 17 50 17 Q57 17 57 27`, Dach `M36 31 Q50 17 64 31 Z`, Glas `M40 31 L60 31 L62 54 L38 54 Z`, Fuß `M36 54 L64 54 L61 62 L39 62 Z`, Flamme `M50 35 C55 42 58 47 56 51 C55 54 52 55 50 55 C48 55 45 54 44 51 C42 47 45 42 50 35 Z` auf Fußpunkt (50, 54), Skalierung je Stufe 0,38 / 0,62 / 0,85 / 0,85.
- Größen: 120 (Hero der Karte Desktop 120, Handy 84), 64 (Pillen Desktop), 44 (Pillen Handy, Aussehen-Menü). Ab 56 px Funkeln/Glimmen; bei <= 44 kein Gitter, keine Strahlen, Linien x 1,5 (Parameter `sm`).
- Zustandsring "nächstes": Kreis (50, 42) r 41, Strich 2,5 Ziel-px, `nextRing` (gold-btn-a).
- Tageskarte Desktop (`#daily-card`, ab Breite > 700): Breite 460 (heute 300), Padding 18 22, Rand 4 `ink`, Radius 18. Aufbau von oben: Kopfzeile (Titel "Heute" 32 px Display, rechts Siegel 44 + "×N" 24 px); Hero-Zeile (Abzeichen 120 links, rechts "Tagesserie" 14 px, Zahl 56 px + "Tage" 26 px, Hinweiszeile 15 px "Noch N Tage bis zum Abzeichen X."); Pillen-Reihe (4 Zellen à 96 breit: Abzeichen 64, darunter "N Tage" 15 px Display, Name 12 px); Quest-Zeilen (Button, Höhe >= 44, Abstand 6, Haken-/Leerkreis 28 px, Fortschritt rechts 15 px Display `#8a2a1a`); Fuß (Abholen >= 150 x 48, Schließen, rechtsbündig). Höhe ca. 560, passt in 720 (max-height-Regel bleibt).
- Tageskarte Handy (667 x 375, Breite <= 700): Breite 610, Padding 12 16, zwei Spalten (links 228: Titel 26, Hero 84 + Zahl 40, Hinweis 13, Pillen 44 mit "N Tage" 13 px; rechts: 3 Quest-Zeilen à 44, darunter Siegel 40 + "×N" und Knöpfe Abholen >= 120 x 48, Schließen). Höhe ca. 260, kein Scrollen. 1366x768 wie Desktop.
- Aussehen-Menü: vier neue Zeilen im Block "Tagesserie" unter den Albtraum-Zeilen, Zeile 64 hoch, Abzeichen 44, Titel 20 px Display, Unterzeile 13 px, Schalter `.sw` 64 x 44 (bestehend), bei 14 Tage vor dem Schalter vier Farbknöpfe 44 x 44 rund (Rot, Blau, Grün, Gold), Auswahl mit 3 px Ring `gold-light`.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Band, Siegelwachs mittel | `flag-red` | #c4452f |
| Bronze | `badge-bronze-a` → `badge-bronze-b` | #f0b47a → #8a4f24 |
| Silber | `badge-silver-a` → `badge-silver-b` | #ffffff → #8f9aa6 |
| Gold | `gold-light` → `gold-btn-b` | #ffe27a → #e08a1c |
| Kartenblatt | `paper-a` → `paper-b`, Text `paper-text` | #f6e7c3 → #efdcae, #5a3a22 |
| Knopf Hauptknopf | `gold-btn-a` → `gold-btn-b` | #ffd45a → #e08a1c |
| Knopf Schließen | `wood-btn` → `wood-b` | #b97a3e → #7a4520 |
| Haken erfüllt | `message-info` | #4f8a34 |
| Flamme Funke / Flamme / Leuchtfeuer | `gold-btn-a`-nah | #ffb347 / #ff9a2a / #ffd45a |
| Hinweis "nächstes" Ring | `gold-btn-a` | #ffd45a |
- neu (exakte Liste, Name = Wert):
  - `badge-moon-a` = #f4f8ff, `badge-moon-b` = #7f93b8 (Mondsilber-Rand, Verlauf)
  - `badge-moon-night-a` = #2f3d63, `badge-moon-night-b` = #141c33 (Innenscheibe Stufe 4)
  - `badge-night-a` = #4a2e1c (Innenscheibe Stufe 1-3, Verlauf nach `ink`; Stufe 3 im Code #523117)
  - `badge-flame-1` = #ffb347, `badge-flame-2` = #ff9a2a, `badge-flame-3` = #ffd45a, `badge-flame-4` = #cfe6ff (Flamme und Schein je Stufe)
  - `badge-flame-core-1` = #fff3c0, `badge-flame-core-2` = #ffe27a, `badge-flame-core-3` = #fff6a8, `badge-flame-core-4` = #ffffff (Flammenkern je Stufe)
  - `badge-locked-metal` = #6f6050 (Metall im Zustand nächstes); Zustand nächstes Fläche Scheibe #6e5a45, Metall #9a8a76 (Einzelwerte im Code, ersatzweise `badge-locked-metal`)
  - `seal-wax-a` = #e8644a, `seal-wax-b` = #8a2a1a (Wachssiegel hell/dunkel; Mitte `flag-red`)
  - `quest-progress` = #8a2a1a (Fortschrittszahl auf Papier)
  - `pennant-blue` = #3f7fbf, `pennant-gold` = #e0a31c (Zierwimpel; Rot = `flag-red`, Grün = `message-info`)
Kontraste (gemessen aus den Hex-Werten): `paper-text` #5a3a22 auf `paper-a` 8,3:1; `ink` auf `gold-btn-a` 11,8:1; `cream` auf `wood-btn` 3,2:1 am oberen Rand des Verlaufs, 7,0:1 am unteren (Display-Schrift 20 px, wie bestehende `.wbtn`).

## Formen/SVG
Abzeichen sind gemalte SVG-Formen mit `ink`-Kontur, `stroke-linejoin="round"`, Glanzbogen und Licht aus der Mitte. Der Zeichencode `daily-badge-art.mjs` exportiert `dailyBadgeSvg(size, tier 1-4, state 'reached'|'next'|'locked', label)` und `sealSvg(size, filled)`; er ist als Funktion in `src/badge-art.js` zu übernehmen (neben `badgeSvg`, gleiche Zielgrößen-Logik `px()`), die Pfade stehen dort, nicht hier. Fertige Dateien: `svg/badge-<n>-<name>-<state>-<120|44>.svg` (n 1-4: funke, flamme, leuchtfeuer, mondlicht), `svg/siegel.svg`, `svg/siegel-leer.svg`. Klassen im SVG: `.dl-next` (Ring, pulsiert), `.dl-glow` (Licht), `.dl-flame`, `.dl-glim` (Funkeln, Stufe 3 und 4 ab 56 px).
Stufen im Einzelnen: 1 Funke (Bronze): Flamme 0,38, drei Funken außen, Licht r 17; 2 Flamme (Silber): Flamme 0,62, Licht r 23; 3 Leuchtfeuer (Gold): Flamme 0,85, zwölf Strahlen (r 21 bis 31, Strich 2,4), zwei Funkeln; 4 Mondlicht (Mondsilber): kalte Flamme, Mondsichel `M72 20 A8 8 0 1 0 77 33 A6.5 6.5 0 1 1 72 20 Z` + zwei Sterne, vier Funkeln, Glimmen.
Gesperrt: gestrichelter Ring (wie offen bei Albtraum) + klare Laterne in `ink` Alpha 0,6: Henkel Strich 4,6, Dach und Fuß gefüllt, Glaskörper als Rahmen (Strich 2,8, Füllung `cream` Alpha 0,14) mit zwei Streben, ohne Band; bei 44 px ohne Streben, Linien x 1,5. Nächstes: gleiche Laterne in `badge-locked-metal`, winzige Glut (Flamme 0,3), Goldring.
Siegel: 72-Punkt-Pfad r = 38 + 2,6·sin(11a) + 1,6·sin(5a+1), Mitte (50, 46), Verlauf `seal-wax-a` → `flag-red` → `seal-wax-b`, Innenring r 28, Laterne eingeprägt Skala 0,55. Leer: gleicher Umriss gestrichelt `#8a6a4a`.
Props: `gluehwuermchen` (Index 2f, Wiese-Albtraum, Schein/Pulsieren übernehmen), Alva `alva-freundlich.svg` (Index 2m). Neu: Zierwimpel (Stange + Fahne, Q-Kurve), siehe Skizze `svg/szene-wimpel-rot.svg`; Fußpunkt Zinne Turmmitte, Stange 24 px hoch, Fahne 22 x 16, Farbe je Wahl.
Belohnungen im Spiel:
- 3 Tage: Alva-Tageszeile beim Öffnen der Weltkarte (einmal je Tag, Sprechblase wie `talkLine`), Texte (Ihr/Euch): "Guten Morgen, Wächter. Das Lindenreich hat Euch vermisst." / "Die Laternen brennen heller, seit Ihr da seid." / "Heute spüre ich Meteore in der Luft." (Auswahl nach Datum, weitere Zeilen nach Bedarf).
- 7 Tage: Glühwürmchen, Werte in `tageskarte-abzeichen-motion.json` ("gluehwuermchen"); Zeichnen in `src/render*.js` (Türme) und Weltkarte, nicht über HUD und Knöpfen.
- 14 Tage: Zierwimpel an jedem Turm, Farbe wählbar (`rot|blau|gruen|gold`), Wehen laut Motion-Datei.
- 30 Tage: Weltkarte Mondlicht: kühle Tönung `badge-flame-moon` Alpha 0,12 über der Karte (kein Abdunkeln, keine Vignette), Laternen-Pools warm `#fff6a8` Alpha 0,85 r 22 (wie Skizze `svg/karte-mond.svg`), Mond-Abzeichen 44 mit Glimmen links vom Titel "Das Lindenreich".

## Zustände
- Abzeichen: erreicht, nächstes (pulsierender Ring, Label "nächstes Abzeichen"), gesperrt; Stufen 1-4; reduced motion: kein Pulsieren, kein Funkeln, kein Glimmen, Ring bleibt als Standbild.
- Karte: Abholen sichtbar/"Heute abgeholt"; Quest erfüllt (Haken grün `message-info`, Text fett, Fortschrittszahl weg) / offen (Leerkreis, Zahl rechts); Banner "Neues Abzeichen: <Name>!" (Pop 0,5 s) nach Abholen bei 3/7/14/30; alle Abzeichen erreicht: Hero zeigt Mondlicht-Laterne, Hinweis "Alle Abzeichen gesammelt. Euer Licht brennt."; Serie 0: alle vier gesperrt, erstes "nächstes".
- Tagessiegel: leer bei 0, sonst Siegel + "×N" (Information nie nur über Farbe: Zahl und Text stehen daneben).
- Aussehen-Zeilen: gesperrt (Abzeichen-Silhouette, "Gesperrt: N Tage Tagesserie", Schalter `disabled`), frei an (Standard, fehlender Eintrag = an), frei aus. Wimpelfarben `aria-pressed`.
- Zugänglich: Abzeichen `role="img"` mit Name und Zustand ("Funke, erreicht"), Quest-Zeilen sind Buttons nur im Entwurf; im Spiel bleiben sie `li`, Haken zusätzlich als Text "erledigt" für Screenreader (`aria-label`). Tippziele >= 44 px.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/badge-art.js` | `dailyBadgeSvg`, `sealSvg` (aus `daily-badge-art.mjs`); `badgeSvg` unverändert |
| `src/config.js` | `DAILY_BADGE_STYLE` (Farben, Flammenstufen, Glut), `DAILY_REWARDS` = `[{ at: 3, key: 'alva' }, { at: 7, key: 'fireflies' }, { at: 14, key: 'pennant' }, { at: 30, key: 'moonlight' }]`, Wimpelfarben, Motion-Werte, Alva-Tageszeilen (nur Texte und Zahlen hier) |
| `src/daily-card.js` | Markup neu: Hero, Pillen aus `dailyBadgeSvg`, Quest-Zeilen mit Haken, Siegel; Banner beim Erreichen; Logik (`MILESTONES`, `claimDaily`) unverändert |
| `style.css` | `#daily-card` Block: Breite 460, Handy-Zweispalter, `.dc-pill`, `.dc-quest .chk`, `.dl-next-wrap`, `.dl-moon`, `.dl-glim`, reduced motion; Quest-Zeilen min-height 44 |
| `src/cosmetics.js` | `isDailyRewardUnlocked(progress, key)` (aus `progress.daily.badges`), `dailyRewardChosen` (fehlt = an), `setDailyReward`, `pennantColor`; `activeCosmetics` liefert `daily: { alva, fireflies, pennant, moonlight }` |
| `src/screens.js`, `index.html` | Aussehen-Menü: vier Zeilen + Farbknöpfe (Muster `.cos-row`, `.sw`) |
| `src/alva-talk.js` | `dailyLine(progress, today)` |
| `src/render*.js`, `src/painted-*` | Glühwürmchen und Wimpel (Türme), Mondlicht und Laternen (Weltkarte, Weltkarten-Renderer) |
| `src/progress.js` | `cosmetics.daily` im Speicherformat (fehlend = an), lesen tolerant (B-365) |
Bleiben: `#daily-card`, `.dc-title`, `.dc-badges` (jetzt Pillen), `.dc-quests li.done`, `.dc-claim`, `.dc-close`, `.dc-done`, `.dc-seals`.

## Tests
- Bestehende Daily-Tests (`tests/daily*.test.js`, e2e `?tageskarte`): bleiben grün (Logik unverändert).
- Neu `tests/screens.test.js`: `dailyBadgeSvg(120, 4)` enthält `dl-glim`, `dailyBadgeSvg(44, 4)` nicht; Zustände geben unterschiedliche Klassen (`reached|next|locked`); keine `NaN`/`undefined` in der Ausgabe; `sealSvg` leer/voll.
- Neu `tests/cosmetics.test.js`: Freischaltung je Serie (3 → alva, 7 → fireflies, 14 → pennant, 30 → moonlight) aus `progress.daily.badges`; fehlender Eintrag = an; abgeschaltet bleibt aus; alter Spielstand ohne `cosmetics.daily` unverändert; nie Gold, Sterne, Schaden oder Kosten berührt.
- Neu `tests/render.test.js`: Glühwürmchen und Wimpel zeichnen nur bei aktiver Belohnung, bei reduced motion ohne Bewegung.

## Messbare Abnahme
- `#daily-card` Desktop 460 x <= 600 bei 1280x720, Handy 610 x <= 300 bei 667x375, `scrollHeight <= clientHeight` (kein Scrollen); `.dc-claim` >= 120 x 48, `.dc-close` >= 44 hoch.
- Pillen: vier Abzeichen 64 (Desktop) bzw. 44 (Handy) breit; ein Zustand je Pille: `nächstes` genau eine, bei Serie >= 30 keine.
- Quest erfüllt: Haken-Kreis 28 px sichtbar, `getComputedStyle` Füllung `#4f8a34`.
- Alle 24 Abzeichen-SVGs parsen mit `parseFigure` (`src/svg-figure.js`) ohne `NaN`.
- Aussehen: vier neue Zeilen, Standard an, Schalter 64 x 44, gesperrt bei fehlender Serie.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler; Screenshots Karte 1280x720 und 667x375 gegen Fläche vergleichen.
