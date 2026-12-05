# Start-Buecherregal (B-284): Regal mit drei Kapitelbüchern, die Karten stecken als Lesezeichen im Fächer, vor dem Kartenblatt (B-253)
Fläche: https://claude.ai/artifact/Uh2YkNuN4ssmcECnhdtD4J#Main (Desktop), #HandyQuer, #HandyKlein. Backlog: B-284. Stand: agent/design-buecher@b98acb8.
Brief: `docs/design/briefs/buecher-uebersicht.md`. Kapiteltitel vom Menschen bestätigt (05.12.): 1 „Aufbruch“, 2 „Umzingelt“, 3 „Wunderwerke“.

## Maße
Alle Werte in CSS-px. Drei Stufen: **D** = Desktop 1280x800 (auch 1366x768, Inhalt mittig auf 1280 begrenzt), **Q** = Handy quer 844x390 (auch 740x360), **K** = Handy klein 667x375. Standard ist der Fächer (Tweak „Fächer“). „Gerade“ ist nur die Vergleichsvariante: alle Lesezeichen auf `cardTop + arc`, ohne Drehung.

### Grundraster
| Wert | D | Q | K | Bedeutung |
|---|---|---|---|---|
| Rand `m` | 28 | 10 | 8 | links/rechts |
| Spaltenlücke `gap` | 24 | 14 | 12 | zwischen Kapiteln |
| Spaltenbreite | 420 / 420 / 336 | 284 / 284 / 227 | 224 / 224 / 179 | Gewichte 3 : 3 : 2,4 von `W − 2m − 2gap` |
| Titelschild y / h / Schrift | 20 / 64 / 38 | 5 / 38 / 22 | 4 / 36 / 20 | mittig, Innenabstand 30 / 18 / 16 |
| Sternzähler h / Schrift / Stern | 48 / 22 / 24 | 38 / 16 / 17 | 36 / 14 / 15 | rechts bündig an `m`, senkrecht mittig zum Titel |
| Brett y / h | 640 / 44 | 344 / 24 | 332 / 24 | volle Breite |
| Hinweistext y | 720 | entfällt | entfällt | nur D |
| Konsolen unter dem Brett | 40x46, x 90 und rechts 90, y 682 | entfällt | entfällt | nur D |

### Buch (je Kapitel)
| Wert | D | Q | K |
|---|---|---|---|
| Buchbreite | Spalte × 0,94 = 395 / 395 / 316 | 267 / 267 / 214 | 210 / 210 / 168 |
| Buch x (K1/K2/K3) | 41 / 485 / 926 | 19 / 317 / 613 | 15 / 251 / 485 |
| Buch y (`bookTop`) / h | 296 / 344 | 180 / 164 | 167 / 165 |
| Rücken-Breite | 26 | 14 | 12 |
| Goldrahmen Abstand | 14 (links: Rücken + 10) | 7 (links: Rücken + 3) | 6 (links: Rücken + 2) |
| „Kapitel N“ / Titel / Wappen / Summe | 20 / 36 / 76 / 24 | 12 / 20 / 34 / 14 | 11 / 16 / 28 / 13 |
| Abstand im Inhalt / Innenabstand seitlich | 14 / 18 | 5 / 8 | 4 / 6 |
| Seitenschnitt über dem Buch | h 10 + 4, x Buch + Rücken/2, Breite Buch − Rücken/2 − 6 | h 6 + 4 | h 6 + 4 |

`bookTop = cardTop + arc + 3 + band + label + gapT + thumbH + 2`. Das Buch endet genau auf der Oberkante des Bretts.

### Lesezeichen (je Karte)
| Wert | D | Q | K |
|---|---|---|---|
| Breite `w` | 150 | 100 | 84 |
| Farbband / Namensfeld / Lücke zum Bild | 6 / 62 / 4 | 4 / 50 / 3 | 4 / 52 / 3 |
| Vorschaubild | 138 × 93 | 92 × 62 | 76 × 51 |
| Name / Sterne | 17 / 20 | 13 / 13 | 12 / 12 |
| `cardTop` / `arc` / Drehung außen / `tuck` | 112 / 14 / ±6° / 22 | 48 / 8 / ±4° / 6 | 44 / 8 / ±4° / 5 |
| Medaille Größe / Versatz | 30 / −10 | 22 / −7 | 20 / −6 |

- Fächer: `t = i/(n−1)·2 − 1` (−1 … 1). Daraus `y = cardTop + arc·t²` (die Mitte liegt höher) und `rot = maxRot·t`. Drehpunkt `transform-origin: 50% 100%`.
- Höhe eines Lesezeichens: `bookTop + tuck − y`. Das untere Ende steckt hinter dem Buch.
- Abstand der Karten: `off = min(w + 6, (spanMax − w)/(n − 1))` mit `spanMax = Buchbreite − 8` (D) bzw. `Spaltenbreite + 0,4·gap` (Q, K). Die Karten liegen mittig über dem Buch.
- Stapelung: Die rechte Karte liegt oben (`z = i + 1`), das Buch darüber (`z 10`), das Brett ganz oben (`z 12`).
- Rechter Innenabstand des Namensfelds = `7 + Überdeckung durch die rechte Nachbarkarte` (gemessen auf Höhe des Namensfelds, Drehung eingerechnet), links 5. Daraus folgt die freie Textbreite: D 117–132, Q 82, K 61–66.

Lage aus dem Entwurf (x, y, h), Fächer:
- D: K1 Wiese 45/126/192, Eiswelt 164/112/206, Vulkan 282/126/192 · K2 489, 608, 726 · K3 931/126, 1087/126
- Q: K1 8/56/130, 103/48/138, 197/56/130 · K2 306, 401, 495 · K3 617, 723
- K: K1 6/52/120, 78/44/128, 150/52/120 · K2 242, 314, 386 · K3 482, 572

Namen dürfen nur an weichen Trennstellen umbrechen, auf höchstens 2 Zeilen, Zeilenhöhe 1,02: `Nacht&shy;friedhof`, `Zangen&shy;angriff`, `Zwergen&shy;mine`; `Grand-Prix-Ring` bricht am Bindestrich.

### Daten (Kapitel-Zuordnung, gehört nach `src/config.js`)
```js
// Kapitel-Bücher im Startmenü (B-284); Reihenfolge der Karten wie hier, nicht MAP_ORDER
export const MAP_BOOKS = [
  { id: 'k1', title: 'Aufbruch',    maps: ['meadow', 'ice', 'volcano'],      emblem: 'leaf' },
  { id: 'k2', title: 'Umzingelt', maps: ['graveyard', 'twin', 'fork'],     emblem: 'arrows' },
  { id: 'k3', title: 'Wunderwerke', maps: ['race', 'mine'],                  emblem: 'pick' },
];
export const MAP_BOOK_MAX = 4; // ist ein Buch voll, beginnt ein neues
```

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur Buch, Schild, Brett | `stroke-ui-bold` / `ink` | 4px / #2b1a10 |
| Kontur Lesezeichen, Bild, Zähler, Zurück | `stroke-ui` / `ink` | 3px (Bild 2px) |
| Wand | `wood-b` / `wood-fig-b` mit Fugen `ink` | #7a4520 / #8a5326, Fugen 3px, Bretter 140–147px |
| Lichtschein Wand | `hl` mit Deckkraft 0,22 | Ellipse 60 % × 55 % oben mittig, kein dunkler Rand |
| Brett | `wood-fig-a` (oberste 24 %) → `wood-a` → `wood-b` | #c88a4c → #a4672f → #7a4520 |
| Brett-Schatten | — | `0 7px 0 rgba(30,15,5,.45)` |
| Titelschild, Zähler | `wood-a` → `wood-b`, `shadow-banner`, `radius-card`-nah 18 | #a4672f → #7a4520 |
| Lesezeichen-Papier | `paper-a` → `paper-b` | #f6e7c3 → #efdcae, Rundung 9, Schatten `0 4px 0 rgba(30,15,5,.45)` |
| Seitenschnitt | `paper-a` / `paper-fold` | Streifen 3 + 1px |
| Name auf Papier | `ink` | #2b1a10 |
| Stern voll / leer | `gold` / `star-empty` | #f2c14e / #5a3a22, Kontur `ink` 2,2 (viewBox 24) |
| Medaille | `gold-btn-b`, `gold-light` | #e08a1c, #ffe27a |
| „Kapitel N“ | `gold-light` + `text-outline` | #ffe27a |
| Buchtitel, Summe, Schildtext | `cream` + `text-outline` | #fff3d2 |
| Goldrahmen Buch | `gold` 3px, innen und außen 2px `ink` 55 % | #f2c14e |
| Bünde am Rücken | `gold`, 5px, Kontur `ink` 2px | bei 14 % und 86 % |
| Buchschatten | — | `inset 0 3px 0 rgba(255,220,160,.35), inset 0 -4px 0 rgba(0,0,0,.25), 7px 0 0 rgba(30,15,5,.35)` |
| Zurück-Knopf | `wood-btn` → `wood-b`, `shadow-round` | #b97a3e → #7a4520 |
| Fokus | `hl` | 3px Umriss, Abstand 3px |
- neu: `book-1-a` = #5f9a3c, Leder Kapitel 1 hell (Verlauf 160°)
- neu: `book-1-b` = #2f5a26, Leder Kapitel 1 dunkel
- neu: `book-2-a` = #5a4a7a, Leder Kapitel 2 hell
- neu: `book-2-b` = #2e2446, Leder Kapitel 2 dunkel
- neu: `book-3-a` = {flag-red} #c4452f, Leder Kapitel 3 hell
- neu: `book-3-b` = #7a2a1c, Leder Kapitel 3 dunkel
- neu: `shelf-bracket` = {stone-line} #6b5a48, Eisenkonsole unter dem Brett
- Das Farbband eines Lesezeichens ist `book-N-a` des eigenen Kapitels.

## Formen/SVG
Stern (viewBox 0 0 24 24, wie die Sterne heute):
```
M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z
```
Wappen (viewBox 0 0 48 48, Kontur `ink` 3, `stroke-linejoin: round`):
| Kapitel | Pfad | Füllung |
|---|---|---|
| leaf | `M22.5 24h3v19h-3z` | `wood-fig-a` |
| | `M24 29C14 29 7 22 7 11c10 0 17 7 17 18z` | `map-meadow-1` |
| | `M24 25c0-11 7-18 17-18 0 11-7 18-17 18z` | `map-meadow-2` |
| arrows (gekreuzte Pfeile) | `M9 41l-3-3L34 10l3 3z` (Schaft 1) | `wood-fig-a` |
| | `M30 7L42 6 41 18z` (Spitze 1) | `castle-icon-a` |
| | `M39 41l3-3L14 10l-3 3z` (Schaft 2, liegt oben) | `wood-fig-a` |
| | `M18 7L6 6 7 18z` (Spitze 2) | `castle-icon-a` |
| pick | `M22 12h4v32h-4z` | `wood-fig-a` |
| | `M5 18C14 7 34 7 43 18C34 13 14 13 5 18z` | `castle-icon-a` |

Medaille (viewBox 0 0 28 28, links oben am Lesezeichen, dreht sich mit):
```html
<circle cx="14" cy="14" r="11.5" fill="#e08a1c" stroke="#2b1a10" stroke-width="2.5"/>
<circle cx="14" cy="13" r="8" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.5"/>
<path d="M14 8.2l1.5 3 3.3.4-2.4 2.3.6 3.3L14 15.6l-3 1.6.6-3.3-2.4-2.3 3.3-.4z" fill="#e08a1c" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
```
Konsole (viewBox 0 0 40 46, rechte Konsole mit `scaleX(-1)`): `M2 2H38V10H14L10 44H2Z`, Füllung `shelf-bracket`, Kontur `ink` 3.
Zurück-Pfeil (viewBox 0 0 24 24, Strich `cream` 3,5, runde Enden): `M14 4L6 12l8 8M6 12h14`.

HTML-Gerüst (in `#start-screen`, vor `.map-book-wrap`; Position aller Teile per Inline-Stil oder CSS-Variablen aus der Tabelle):
```html
<div class="shelf-view" role="navigation" aria-label="Kapitel">
  <div class="shelf-board"></div>
  <!-- je Kapitel -->
  <div class="shelf-book-col" data-book="k1">
    <div class="shelf-pages"></div>
    <div class="shelf-bm-wrap" style="--x:45px;--y:126px;--h:192px;--rot:-6deg;--z:1">
      <button class="shelf-bm" data-map="meadow" aria-label="Wiese: 3 von 3 Sternen, Albtraum geschafft. Kartenblatt mit dieser Karte öffnen">
        <span class="bm-band"></span>
        <span class="bm-label"><span class="bm-name">Wiese</span><span class="bm-stars">…3 SVG…</span></span>
        <span class="bm-thumb"><!-- Vorschaubild wie in der Kartenkarte --></span>
      </button>
      <svg class="bm-medal">…</svg>
    </div>
    <button class="shelf-book" aria-label="Kapitel 1: Aufbruch, 6 von 9 Sternen. Kapitel aufschlagen">
      <span class="sb-spine"><span class="sb-ridge"></span><span class="sb-ridge"></span></span>
      <span class="sb-frame"></span>
      <span class="sb-content"><span class="sb-chap">Kapitel 1</span><span class="sb-title">Aufbruch</span><svg class="sb-emblem">…</svg><span class="sb-sum">★ 6 / 9</span></span>
    </button>
  </div>
</div>
```
CSS-Kern (Werte D; Q und K über die Medienabfragen, die heute für `.map-book-wrap` gelten):
```css
.shelf-bm-wrap { position:absolute; left:var(--x); top:var(--y); width:150px; height:var(--h); z-index:var(--z); transform:rotate(var(--rot)); transform-origin:50% 100%; }
.shelf-bm-wrap:hover { z-index:6; }
.shelf-bm { display:flex; flex-direction:column; align-items:center; width:100%; height:100%; padding:0; overflow:hidden; cursor:pointer;
  background:linear-gradient(180deg,var(--paper-a),var(--paper-b)); border:3px solid var(--ink); border-radius:9px;
  box-shadow:0 4px 0 rgba(30,15,5,.45); transition:transform .15s; font-family:var(--font-display); color:var(--ink); }
.shelf-bm:hover { transform:translateY(-10px); }
.shelf-bm:active { transform:translateY(-4px); }
.bm-band { height:6px; width:100%; border-bottom:2px solid var(--ink); background:var(--book-a); }
.bm-name { line-height:1.02; hyphens:manual; }
.shelf-book { position:absolute; z-index:10; border:4px solid var(--ink); border-radius:7px 16px 16px 7px;
  background:linear-gradient(160deg,var(--book-a),var(--book-b)); transition:transform .15s; }
.shelf-book:hover { transform:translateY(-4px); }
.shelf-view button:focus-visible { outline:3px solid var(--hl); outline-offset:3px; }
@media (prefers-reduced-motion: reduce) { .shelf-bm, .shelf-book { transition:none; } .shelf-bm:hover, .shelf-book:hover { transform:none; } }
```
Die Wand ersetzt im Regal den heutigen Hintergrund von `#start-screen`. Gradient-Quelle: Main.dc.html `.wall`.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| normal | Laden der Seite | Regal mit 3 Büchern, Fächer |
| Hover Lesezeichen | Maus | 10 px nach oben gezogen, über den Nachbarkarten (`z 6`), unter dem Buch |
| gedrückt Lesezeichen | Klick oder Tipp | −4 px |
| Hover / gedrückt Buch | Maus / Klick | −4 px / 0 |
| Fokus | Tab | 3 px `hl`-Umriss mit Abstand 3; Reihenfolge K1-Buch, seine Lesezeichen, K2 … |
| Klick Buch | — | Kartenblatt mit nur den Karten dieses Buchs, erste Karte gewählt |
| Klick Lesezeichen | — | Kartenblatt dieses Buchs mit dieser Karte gewählt (bis „Spielen“ höchstens 2 Klicks) |
| Zurück | Knopf „Zurück zum Regal“ im Kartenblatt (D 48 hoch, Q/K 44, Schrift 17/15/14), Esc | Regal, Fokus auf dem Buch, aus dem man kam |
| nach Partie | Spielende → „Karten“ | Kartenblatt des Buchs der gespielten Karte (Brief) |
| Sterne | Fortschritt | 0–3 Sterne `gold`/`star-empty`, dazu Summe am Buch und Gesamtzähler; die Zahl ist immer dabei (nicht nur Farbe) |
| Medaille | Albtraum geschafft | Medaille links oben, im `aria-label` „Albtraum geschafft“ |
| neue Karte | ein 4. Eintrag in `MAP_BOOKS` | Fächer mit 4 Karten passt bis `MAP_BOOK_MAX` 4 (off wird kleiner); das 5. öffnet ein neues Buch (erst klären, wie 4 Bücher auf K passen) |
| reduced motion | Systemeinstellung | kein Herausziehen, keine Übergänge |
| Albtraum (Vorschlag, offen im Brief) | Rückkehr aus einer Albtraum-Partie | Wand mit `nm-paper-b`-Schleier 40 %, Lesezeichen-Papier `nm-paper-a` → `nm-paper-b` mit Schrift `cream`; Leder bleibt. Der Mensch entscheidet. |
| Handy Q / K | Breite ≤ 900 bzw. ≤ 700 bei Querformat | Werte aus Spalte Q/K, kein Hinweistext, keine Konsolen |

Barrierefreiheit:
- Tippziele Handy: Lesezeichen mindestens 61 × 120 px sichtbar, Bücher mindestens 168 × 165, Zurück 44 hoch.
- Kontrast: Name `ink` auf `paper-a` ca. 14:1. Schrift `cream` mit `text-outline` gegen `ink` 15:1; auf `book-1-a` ohne Umriss nur ca. 3:1, darum der Umriss Pflicht.
- Jeder Knopf hat ein `aria-label` mit Sternzahl.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | `MAP_BOOKS`, `MAP_BOOK_MAX` (Daten oben); keine Balancing-Zahlen |
| `src/screens.js` | reine Funktionen: `shelfView(progress)` liefert je Buch Summe/Max, je Karte Sterne/Medaille; `shelfLayout(w, h)` liefert die Tabellenwerte (x, y, h, rot, padR); `bookMaps(bookId)` filtert die Reiter des Kartenblatts; Blätterleiste (B-266) entfällt |
| `index.html` | `.shelf-view` in `#start-screen` vor `.map-book-wrap`; Zurück-Knopf `#book-back` im Kartenblatt |
| `style.css` | Regeln `.shelf-*`, `.bm-*`, `.sb-*` wie oben; Tokens als Variablen `--book-1-a` … in `:root` |
| `src/main.js` | Umschalten Regal ↔ Kartenblatt, Esc, Einstieg nach Partie |
| `docs/design/system/tokens.json` | neue Tokens (Orchestrator, vor dem Bau) |
Bleiben müssen: `#start-screen`, `.map-book`, `.map-tab`, `.map-tab.current`, `.book-play`, `.book-name`, `.book-pages`, `.map-tabs`.

## Tests
Bestehend, `tests/e2e/screens.test.mjs`: Das Regal steht jetzt vor dem Kartenblatt. Darum braucht jeder Test, der direkt `.map-tab.current` erwartet (Helfer Zeile 39), vorher einen Klick auf ein Buch. Das ist eine Änderung an Eingabe- und Bedien-Tests, sie entscheidet der Mensch.
- `B-253 Start 1280x800 und 1366x768: Buch 820 x 570 …`: Maße gleich, Start über das Buch.
- `B-253 Bedienung: Reiter wählt nur, Goldknopf startet …`: Die Zahl der Reiter ist jetzt die des Buchs (3 bzw. 2).
- `B-253 Doppelklick …`, `B-253 Albtraum gesperrt …`, `B-253 Goldverlauf nur am Goldknopf`, `B-253 reduced motion …`: Einstieg über das Buch, sonst unverändert.
- `B-253 Tastatur: ↑/↓ wählt …`: ↑/↓ nur innerhalb des Buchs.
- `B-253 Öffnen: zuletzt gespielte 6. Karte …`: Gemeint ist jetzt das Buch der gespielten Karte (K2, Zangenangriff).
- `B-253 Handy 844x390 …` und `B-253 Handy 667x375 und 740x360 …`: Einstieg über das Buch.
- `C5 Spielende: Sieg … "Karten" öffnet die Kartenwahl`: Es öffnet das Buch der Karte.
- `B-266 … ab 7 Karten Blätterleisten …`: entfällt laut Brief. Ersetzen statt löschen entscheidet der Mensch.

Bestehend, `tests/screens.test.js` (`mapCards`, `tabView`, `pageCount`, `pageOf`): `pageCount`/`pageOf` werden bei entfallender Blätterleiste überflüssig, auch das entscheidet der Mensch.

Neu:
- `tests/screens.test.js`: `MAP_BOOKS` enthält jede Karte aus `MAPS` genau einmal und je Buch 1 bis `MAP_BOOK_MAX` Karten. `shelfView` summiert die Sterne (Beispiel Wiese 3, Eiswelt 2, Vulkan 1 → K1 6/9). `shelfLayout` hält bei D, Q und K: alle Lesezeichen innerhalb der Bildbreite und `padR ≥ 7 + Überdeckung`.
- `tests/e2e/screens.test.mjs`, „B-284 Regal …“:
  - je Größe 1280x800, 844x390, 667x375: 8 `.shelf-bm` sichtbar, `scrollHeight ≤ innerHeight`, `.bm-name` nicht abgeschnitten, Tippziele ≥ 44
  - Klick auf ein Buch: 3 Reiter, die erste Karte ist gewählt
  - Klick auf das Lesezeichen „Zangenangriff“: `.book-name` = Zangenangriff
  - `#book-back` führt zum Regal zurück

## Messbare Abnahme
- 1280x800: `.shelf-book` K1 = 395 × 344 bei x 41, y 296 (±2, `getBoundingClientRect`); Brett-Oberkante y 640; Unterkante aller Teile ≤ 800, `scrollHeight ≤ 800`.
- 844x390: Bücher 267 / 267 / 214 breit, y 180, h 164; Brett 344–368; alles ≤ 390.
- 667x375: Bücher 210 / 210 / 168 breit, y 167, h 165; Brett 332–356; alles ≤ 375.
- Alle 8 `.bm-name` ganz sichtbar: `scrollWidth ≤ clientWidth`, höchstens 2 Zeilen (Höhe ≤ 2 × Schriftgröße × 1,05); kein Name von der Nachbarkarte verdeckt (Rechteck des Textes gegen das rechte Nachbar-Lesezeichen).
- Handy: Jede `.shelf-bm` hat ≥ 44 × 44 px sichtbar außerhalb der Nachbarn, jede `.shelf-book` ≥ 44.
- Von jeder Karte höchstens 2 Klicks bis „Spielen“ (Lesezeichen → `.book-play`).
- Mit reduced motion ist `transform` von `.shelf-bm:hover` `none`.
- Screenshot bei 1280x800 gegen die Fläche Main (Fächer): gleiche Anordnung; Vergleichsbild im PR.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
