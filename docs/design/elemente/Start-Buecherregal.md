# Start-Buecherregal (B-284): Regal mit drei Kapitelbüchern, die Karten stecken als Lesezeichen im Fächer, vor dem Kartenblatt (B-253)
Fläche: https://claude.ai/artifact/Uh2YkNuN4ssmcECnhdtD4J#Main (Desktop), #HandyQuer, #HandyKlein; Buch offen #BuchOffen, #BuchOffenQuer, #BuchOffenKlein; Albtraum #RegalAlbtraum, #BuchOffenAlbtraum, #RegalGesperrt. Backlog: B-284. Stand: agent/design-buecher@b98acb8.
Brief: `docs/design/briefs/buecher-uebersicht.md`. Kapiteltitel vom Menschen bestätigt (05.12.): 1 „Aufbruch“, 2 „Umzingelt“, 3 „Wunderwerke“.

## Maße
Alle Werte in CSS-px. Drei Stufen: **D** = Desktop 1280x800 (auch 1366x768, Inhalt mittig auf 1280 begrenzt), **Q** = Handy quer 844x390 (auch 740x360), **K** = Handy klein 667x375. Standard ist der Fächer (Tweak „Fächer“). „Gerade“ ist nur die Vergleichsvariante: alle Lesezeichen auf `cardTop + arc`, ohne Drehung.

### Grundraster
| Wert | D | Q | K | Bedeutung |
|---|---|---|---|---|
| Rand `m` | 28 | 10 | 8 | links/rechts |
| Spaltenlücke `gap` | 24 | 14 | 12 | zwischen Kapiteln |
| Spaltenbreite | 420 / 420 / 336 | 284 / 284 / 227 | 224 / 224 / 179 | Gewichte 3 : 3 : 2,4 von `W − 2m − 2gap` |
| Titelschild y / h / Schrift | 20 / 64 / 38 | 10 / 38 / 22 | 11 / 36 / 16 | mittig, Innenabstand 30 / 18 / 12 |
| Modus-Umschalter x / y / h | 28 / 24 / 56 | 10 / 4 / 50 | 8 / 4 / 50 | links; Knöpfe Normal / Albtraum / Endlos 120 / 150 / 56 (D), 84 / 108 / 46 (Q), 68 / 92 / 44 (K); Schrift 20 / 17 / 15; Lücke 4, Innenrand 3 |
| Sternzähler h / Schrift / Stern | 48 / 22 / 24 | 38 / 16 / 17 | 36 / 14 / 15 | rechts bündig an `m`, senkrecht mittig zum Titel |
| Brett y / h | 640 / 44 | 354 / 24 | 344 / 24 | volle Breite |
| Hinweistext y | 720 | entfällt | entfällt | nur D |
| Konsolen unter dem Brett | 40x46, x 90 und rechts 90, y 682 | entfällt | entfällt | nur D |

### Buch (je Kapitel)
| Wert | D | Q | K |
|---|---|---|---|
| Buchbreite | Spalte × 0,94 = 395 / 395 / 316 | 267 / 267 / 214 | 210 / 210 / 168 |
| Buch x (K1/K2/K3) | 41 / 485 / 926 | 19 / 317 / 613 | 15 / 251 / 485 |
| Buch y (`bookTop`) / h | 296 / 344 | 190 / 164 | 179 / 165 |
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
| `cardTop` / `arc` / Drehung außen / `tuck` | 112 / 14 / ±6° / 22 | 58 / 8 / ±4° / 6 | 56 / 8 / ±4° / 5 |
| Medaille Größe / Versatz | 30 / −10 | 22 / −7 | 20 / −6 |

- Fächer: `t = i/(n−1)·2 − 1` (−1 … 1). Daraus `y = cardTop + arc·t²` (die Mitte liegt höher) und `rot = maxRot·t`. Drehpunkt `transform-origin: 50% 100%`.
- Höhe eines Lesezeichens: `bookTop + tuck − y`. Das untere Ende steckt hinter dem Buch.
- Abstand der Karten: `off = min(w + 6, (spanMax − w)/(n − 1))` mit `spanMax = Buchbreite − 8` (D) bzw. `Spaltenbreite + 0,4·gap` (Q, K). Die Karten liegen mittig über dem Buch.
- Stapelung: Die rechte Karte liegt oben (`z = i + 1`), das Buch darüber (`z 10`), das Brett ganz oben (`z 12`).
- Rechter Innenabstand des Namensfelds = `7 + Überdeckung durch die rechte Nachbarkarte` (gemessen auf Höhe des Namensfelds, Drehung eingerechnet), links 5. Daraus folgt die freie Textbreite: D 117–132, Q 82, K 61–66.

Lage aus dem Entwurf (x, y, h), Fächer:
- D: K1 Wiese 45/126/192, Eiswelt 164/112/206, Vulkan 282/126/192 · K2 489, 608, 726 · K3 931/126, 1087/126
- Q: K1 8/66/130, 103/58/138, 197/66/130 · K2 306, 401, 495 · K3 617, 723
- K: K1 6/64/120, 78/56/128, 150/64/120 · K2 242, 314, 386 · K3 482, 572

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
| Klick Buch | — | Buch offen (Teil B) mit den Karten dieses Buchs, erste Karte gewählt |
| Klick Lesezeichen | — | Buch offen mit dieser Karte gewählt (bis „Spielen“ höchstens 2 Klicks) |
| Zurück | Knopf „Zurück zum Regal“ im Kartenblatt (D 48 hoch, Q/K 44, Schrift 17/15/14), Esc | Regal, Fokus auf dem Buch, aus dem man kam |
| nach Partie | Spielende → „Karten“ | Kartenblatt des Buchs der gespielten Karte (Brief) |
| Sterne | Fortschritt | 0–3 Sterne `gold`/`star-empty`, dazu Summe am Buch und Gesamtzähler; die Zahl ist immer dabei (nicht nur Farbe) |
| Medaille | Albtraum geschafft | Medaille links oben, im `aria-label` „Albtraum geschafft“ |
| neue Karte | ein 4. Eintrag in `MAP_BOOKS` | Fächer mit 4 Karten passt bis `MAP_BOOK_MAX` 4 (off wird kleiner); das 5. öffnet ein neues Buch (erst klären, wie 4 Bücher auf K passen) |
| reduced motion | Systemeinstellung | kein Herausziehen, keine Übergänge |
| Albtraum | Umschalter oder Rückkehr aus einer Albtraum-Partie | siehe Teil C |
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
- 844x390: Bücher 267 / 267 / 214 breit, y 190, h 164; Brett 354–378; alles ≤ 390.
- 667x375: Bücher 210 / 210 / 168 breit, y 179, h 165; Brett 344–368; alles ≤ 375.
- Umschalter und Titel überlappen nicht (K: Umschalter 8–226, Titel ab ca. 234; Rechtecke prüfen).
- Alle 8 `.bm-name` ganz sichtbar: `scrollWidth ≤ clientWidth`, höchstens 2 Zeilen (Höhe ≤ 2 × Schriftgröße × 1,05); kein Name von der Nachbarkarte verdeckt (Rechteck des Textes gegen das rechte Nachbar-Lesezeichen).
- Handy: Jede `.shelf-bm` hat ≥ 44 × 44 px sichtbar außerhalb der Nachbarn, jede `.shelf-book` ≥ 44.
- Von jeder Karte höchstens 2 Klicks bis „Spielen“ (Lesezeichen → `.book-play`).
- Mit reduced motion ist `transform` von `.shelf-bm:hover` `none`.
- Screenshot bei 1280x800 gegen die Fläche Main (Fächer): gleiche Anordnung; Vergleichsbild im PR.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.

---

## Teil B: Buch offen (ersetzt das Aussehen des Kartenblatts B-253)
Klick auf ein Buch oder Lesezeichen öffnet das Kapitel als aufgeschlagenes Buch auf einem Holztisch.
- Links stehen nur die Karten dieses Kapitels als Zeilen.
- Rechts stehen Vorschau, Beschreibung, Ziele und der Goldknopf „Spielen“.
- Keine Modusreiter in der Seitenliste. Umschalten geht im Buch über zwei Register Normal | Albtraum am oberen Einbandrand, rechts. Die gewählte Karte bleibt dabei gewählt, das Buch wechselt den Look. Erkennbar ist der Modus zusätzlich an „Kapitel N · Albtraum“.
- Kein Blättern.

### Maße
| Wert | D 1280x800 | Q 844x390 | K 667x375 |
|---|---|---|---|
| Zurück-Knopf x / y / h / Schrift | 28 / 16 / 48 / 17 | 10 / 8 / 44 / 15 | 8 / 8 / 44 / 14 |
| Einband x / y / w / h, Rundung 22 | 70 / 76 / 1140 / 708 | 4 / 56 / 836 / 330 | 2 / 54 / 663 / 318 |
| Seiten y / h | 90 / 676 | 62 / 318 | 60 / 306 |
| linke Seite x / w | 92 / 548 | 14 / 406 | 10 / 318 |
| rechte Seite x / w | 640 / 548 | 424 / 406 | 330 / 327 |
| Kopf: Abstand oben / „Kapitel N“ / Titel | 26 / 20 / 42 | 8 / 12 / 22 | 6 / 11 / 18 |
| Zeilen: Innenrand / Abstand Kopf / Höhe / Schrift / Symbol | 40 / 22 / 56 / 24 / 24 | 12 / 8 / 46 / 17 / 16 | 10 / 6 / 44 / 15 / 14 |
| Summe unten: Abstand / Schrift | 28 / 20 | 10 / 13 | 8 / 12 |
| Vorschau x / y / w / h (rechte Seite) | 64 / 24 / 420 / 283 | 12 / 12 / 150 / 101 | 10 / 10 / 118 / 80 |
| Name x / y / w / Schrift / Ausrichtung | 24 / 322 / 500 / 40 / mittig | 174 / 10 / 218 / 20 / links | 138 / 8 / 178 / 17 / links |
| Beschreibung x / y / w / Schrift (`font-body`, Zeilenhöhe 1,3) | 44 / 372 / 460 / 17 | 174 / 38 / 218 / 12 | 138 / 32 / 178 / 12 |
| Ziele x / y / w / Zeilenhöhe / Schrift / Symbol | 64 / 450 / 420 / 36 / 17 / 24 | 12 / 124 / 380 / 28 / 13 / 17 | 10 / 132 / 305 / 26 / 12 / 15 |
| Goldknopf x / y / w / h / Schrift | 144 / 584 / 260 / 58 / 26 | 93 / 250 / 220 / 52 / 20 | 63 / 244 / 200 / 48 / 18 |
| Lesebändchen x / y / w / h | 652 / 76 / 26 / 130 | entfällt | entfällt |
| Register y / h (4 px hinter dem Einband) | 22 / 58 | 4 / 56 | 2 / 56 |
| Register Normal x / w | 900 / 132 | 614 / 100 | 474 / 84 |
| Register Albtraum x / w | 1040 / 150 | 720 / 116 | 564 / 98 |
| Register Schrift / Symbol | 20 / 20 | 16 / 16 | 15 / 15 |
| sichtbare Höhe aktiv / inaktiv (inaktiv 6 px tiefer) | 54 / 48 | 52 / 46 | 52 / 46 |

- Zeile = `button`: Name, Punktlinie (`flex:1`, 3px gepunktet `paper-fold`), dann 3 Sterne bzw. 3 Abzeichen bzw. Schloss mit Text.
- Texte aus `MAP_INFO[id].desc`.
- Ziele wie heute `goalsHtml`, Normal: „Welle 20 schaffen“, „mit mindestens 5 von 10 Leben“, „ohne ein Leben zu verlieren“. Albtraum: „Bronze: Welle 20 im Albtraum“, „Silber: ohne Lebensverlust“, „Gold: “ + `GOLD_CONDITIONS[id].label`.
- Erreichte Ziele bekommen einen Haken (`map-meadow-3` Normal, `map-meadow-1` Albtraum), offene haben Deckkraft 0,6.
- Längste Beschreibung (Zwergenmine): D 3 Zeilen, Q 5, K 6 Zeilen. Der Platz bis zu den Zielen reicht in allen drei Größen.

### Tokens
| Teil | Token | Wert |
|---|---|---|
| Tisch | `wood-a` / `wood-fig-b`, Fugen `ink` | waagrechte Bretter 158 + 3 px |
| Einband | `book-N-a` → `book-N-b` (160°), `stroke-ui-bold` | Schatten `0 8px 0 rgba(30,15,5,.5)` |
| Seite links | `paper-a` → `paper-b` (92 %) → `paper-fold` (Falz) | Rundung 14 außen, 4 innen |
| Seite rechts | `paper-fold` → `paper-b` (8 %) → `paper-a` | gespiegelt |
| „Kapitel N“, Summe | `wood-b` | #7a4520 |
| Zeile gewählt | `hl` α 0,55 + innen 3px `ink` | Rundung 10 |
| Zeile Hover | `paper-fold` α 0,35 | — |
| Goldknopf | `gold-btn-a` → `gold-btn-b`, `shadow-gold`, Kontur 4 | Text `ink` |
| Lesebändchen | `flag-red` | #c4452f |
| Register inaktiv | `wood-btn` → `wood-b`, Text `cream`, Kontur 3 ohne Unterkante, Rundung 12 12 0 0 | — |
| Register Normal aktiv | `gold-btn-a` → `gold-btn-b`, Text `ink` | — |
| Register Albtraum aktiv | `nightmare-btn-a` → `nightmare-btn-b`, Text `cream`, Glühen `night-ember` α 0,6 | — |
| Register gesperrt | Deckkraft 0,45, Schloss, `aria-disabled` | — |

### Zustände
| Zustand | Sichtbar |
|---|---|
| Zeile gewählt | Markierung, `aria-pressed="true"`, rechte Seite zeigt diese Karte |
| Zeile Hover / Fokus | `paper-fold`-Schleier / 3px `hl`-Umriss |
| Spielen | startet wie heute `.book-play`; Enter auf gewählter Zeile startet auch (Tastatur wie B-253) |
| Albtraum, Karte gesperrt (unter 3 Sternen) | Zeile mit Schloss „3 Sterne nötig“, Vorschau entsättigt (`grayscale .7, brightness .55`), Goldknopf „Zu Normal wechseln“ ohne Dreieck, schaltet auf Normal und lässt die Karte gewählt |
| Albtraum, Karte ohne Albtraum (`noNightmare`, z. B. Zwergenmine) | Zeile „nur Normal“, sonst wie gesperrt |
| Register Albtraum | Tipp (offen) | gleiche Karte bleibt gewählt, Buch wechselt in den Albtraum-Look, Register Albtraum 6 px höher |
| Register Albtraum gesperrt | Tipp ohne 3 Sterne | Hinweis „Albtraum öffnet mit 3 Sternen auf einer Karte“ rechts neben dem Zurück-Knopf, Modus bleibt |
| Zurück / Esc | Regal im aktuellen Modus, Fokus auf dem Buch |
| reduced motion | keine Übergänge |

### Abnahme
- 1280x800: linke Seite 548 × 676 bei x 92, y 90; Goldknopf 260 × 58, Unterkante ≤ 766.
- 844x390: Goldknopf Unterkante ≤ 380; 667x375: ≤ 366.
- Alle Zeilen ≥ 44 hoch, kein Scrollen.
- Linke Seite hat genau so viele Zeilen wie das Buch Karten (3/3/2); Zeile n gewählt heißt, `.book-name` ist Karte n.
- Zwergenmine bei 667x375: `.ob-desc`-Unterkante < `.ob-goals`-Oberkante; jeder Name in einer Zeile.

### Tests (zusätzlich zu Teil A)
- `tests/e2e/screens.test.mjs`, B-253-Tests mit Reitern: Zeilen ersetzen die Reiter (`.map-tab` → Zeile im Buch; Klassen `.map-tab`/`.current` dürfen bleiben, damit Selektoren halten). Die Maß-Tests `Buch 820 x 570` und `Handy 844x390 … Buch 700 x 310` und `Handy 667x375 … Buch einseitig` brauchen neue Maße aus dieser Tabelle, das entscheidet der Mensch.
- `B-253 Albtraum gesperrt: Goldknopf „Zu Normal wechseln“ …`: Verhalten bleibt, Moduswechsel jetzt auch über den Regal-Umschalter.
- Neu: Register im Buch. Wiese Normal, Tipp auf Albtraum: `.book-name` bleibt Wiese, Look `.nm` ist da, `aria-checked` springt um. Jedes Register ist ≥ 44 sichtbar (Rechteck minus Einband).
- Neu: Je Größe misst der Test Buch offen, Zeilenzahl je Buch, Name und Beschreibung der gewählten Karte (aus `MAP_INFO`) sowie 2 Klicks von Lesezeichen bis Spielstart.

---

## Teil C: Albtraum-Regal
Der Umschalter oben links am Regal: „Normal | Albtraum | Endlos“. Endlos ist immer ausgegraut (`ENDLESS_RELEASED` false). Albtraum zeigt dasselbe Regal und dieselben Bücher bei Nacht, das Buch offen ebenso.

### Maße
Wie Teil A und B. Der Umschalter steht in Teil A (Grundraster); auf Q/K liegen dafür alle Lesezeichen 10 bzw. 12 px tiefer (schon in den Tabellen oben).

### Tokens
| Teil | Token | Wert |
|---|---|---|
| Umschalter Grund | `ink`, Text `muted` | #2b1a10, #e8d3a8 |
| Normal aktiv | `gold-btn-a` → `gold-btn-b`, Text `ink` | wie heute `.start-mode` |
| Albtraum aktiv | `nightmare-btn-a` → `nightmare-btn-b`, Text `cream`, Glühen `night-ember` α 0,6 (12px) | — |
| Gesperrt / Endlos | Deckkraft 0,45, Schloss (`gold` + Bügel `muted`) | `aria-disabled="true"` |
| Wand | Bretter `night-card-b` / `nm-wood-moss-b`, Fugen `night-b`, Schein oben `night-ember` α 0,16 | kein dunkler Rand |
| Brett | `nm-wood-moss-a` (24 %) → `night-card-a` → `night-card-b` | — |
| Titelschild, Zähler, Zurück | `night-card-a` → `night-card-b` | — |
| Abzeichen erreicht | Bronze `badge-bronze-a/b`, Silber `badge-silver-a/b`, Gold `gold-light` / `gold-btn-b` | Kreis r 10 + Innenkreis r 6,5 (viewBox 24) |
| Abzeichen offen | `nm-badge-empty-a` / `-b` | — |
- neu: `nm-badge-empty-a` = {nm-bark} #4e4060, leerer Abzeichen-Platz innen
- neu: `nm-badge-empty-b` = {nm-bark-b} #2e2538, leerer Abzeichen-Platz außen; auch Schrift „Kapitel N“/Summe auf Pergament (7:1)
- neu: `nm-wax-a` = #e8dcc0, Kerzenwachs Licht (Verlauf links → rechts)
- neu: `nm-wax-b` = #b8a88a, Kerzenwachs Schatten
- neu: `nm-parchment-a` = #cdb98c, vergilbte Seite hell (Buch offen im Albtraum)
- neu: `nm-parchment-b` = #bca679, vergilbte Seite dunkler (92 % bzw. 8 %)
- neu: `nm-parchment-edge` = #8a7550, Falz und Punktlinie auf Pergament
- neu: `nm-shade` = rgba(14,11,26,.38) ({night-b} α 0,38), Nachtschleier über Leder (Buchdeckel und Einband)

### Stimmung (nur Albtraum)
Alle Teile `pointer-events: none`; die Lesbarkeit bleibt wie im Normalmodus, weil kein Teil über Text liegt (Ausnahme: Kerzenschein, α ≤ 0,28).

| Teil | D | Q | K | Form / Tokens |
|---|---|---|---|---|
| Mondstrahl | x 717, w 358, h bis Brett (640), `skewX(-22°)`, Ursprung oben links, unter den Lesezeichen | x 473, w 236, h 354 | x 374, w 187, h 344 | Verlauf `nm-moon` α 0,20 → 0,05; Fenstergitter als Streifen `night-b` α 0,35 (senkrecht bei 22–25 %, waagrecht bei 38–40 %) |
| Mondfleck auf dem Brett | x 458, y 634, w 358, h 31 | x 330, y 348, w 236, h 17 | x 235, y 338, w 187, h 17 | Ellipse `nm-moon` α 0,4 → 0, `z` über dem Brett |
| Kerzen | zwei, je mittig in der Lücke zwischen den Büchern: x-Mitte 461 / 903, w 16, h 40, Fuß auf Brett + 4 | x-Mitte 302 / 599, w 9, h 22 | x-Mitte 238 / 473, w 8, h 20 | Wachs `nm-wax-a` → `nm-wax-b` (unterste 62 %), Tropfen-SVG darüber, Kontur `ink` 2; Flamme 70 % × 36 % der Kerze, radial `nm-warm-light` → `gold-light` → `night-ember`, Kontur `ink` 1,5 |
| Kerzenschein | Kreis Ø 9 × Kerzenbreite, über den Büchern (`z 11`) | ebenso | ebenso | radial `nm-warm-light` α 0,28 → 0 |
| Spinnweben | oben rechts 130 × 130; unter dem Brett an der linken Konsole 70 × 70 (gespiegelt) | oben rechts 64 | oben rechts 56 | Pfad unten, Strich `nm-fog` α 0,55, 1,2 px |
| Fledermäuse | zwei, hängen an der Brett-Unterkante bei x 330 und 1000, 26 × 35 | entfällt | entfällt | Körper `nm-bush`, Rand `nm-wood-moss-a` 1,6, Augen `nm-eye-red` |
| Irrlichter | zwei, 14 × 14, über den Buchlücken bei y 92 / 88 | entfällt | entfällt | radial `nm-soulflame-core` → `nm-soulflame`, Schein 14 px α 0,45 |
| Buchdeckel | Schleier `nm-shade`; Goldrahmen wird Runenrahmen `nm-rune` mit Schein α 0,6; Bünde `nm-iron`; „Kapitel N“ `nm-rune-core` | ebenso | ebenso | — |
| Eisenecken am Deckel | 4 × 26 px | 16 | 14 | Pfad `M2 2H22V8H8V22H2Z` (viewBox 24), `nm-iron`, Niete `ink` r 1,6; je Ecke 0/90/180/270° |
| Runenzeile | oben und unten mittig, 64 × 24, Abstand 22 | 40 × 15, 10 | 34 × 13, 9 | Strich `nm-rune` 2,2, Schein `drop-shadow(0 0 3px nm-rune α .9)` |
| Schloss-Spange | rechts mittig, 24 × 36, ragt 4 px heraus | 14 × 21 | 12 × 18 | Riemen `nm-iron-dark`, Schloss `nm-iron`, Schlüsselloch `nm-rune` |
| Lesezeichen | schwarzes Pergament `nm-paper-fold` → `night-b`, oben zerfetzt (clip-path unten), Schein `drop-shadow(0 0 3px nm-rune α .85)`, Innenleuchten `nm-rune` α 0,35, Farbband α 0,55 | ebenso | ebenso | Name `cream` auf `nm-paper-fold`: ca. 15:1 |
| Buch offen: Einband | `nm-shade` über Leder, 4 Eisenecken 40 px | 24 | 22 | wie oben |
| Buch offen: Seiten | vergilbt `nm-parchment-a` → `-b` → `-edge`, Text `ink` (ca. 8:1) | ebenso | ebenso | Tintenflecken als radiale Kreise `ink` α 0,22–0,30 (links: 80 %/78 % r 26, 86 %/72 % r 7, 12 %/90 % r 11; rechts: 90 %/94 % r 16, 84 %/97 % r 5), nie unter Text |
| Buch offen: Runenrand | Rahmen 10 px eingerückt, 2px `nm-rune-deep` α 0,75, Rundung 8, Schein `nm-rune` α 0,5 | 6 px | 6 px | — |
| Buch offen: Zeile gewählt | `nm-rune` α 0,35 + innen 3px `ink` | ebenso | ebenso | — |

Spinnweben-Pfad (viewBox 0 0 100 100, Ecke oben rechts):
```
M100 0L14 0 M100 0L22 34 M100 0L50 66 M100 0L84 84 M100 0L100 92 M70 0Q76 5 73 12Q82 14 82 23Q91 22 94 29Q98 25 100 32 M47 0Q58 9 52 21Q67 25 69 41Q83 38 90 52Q96 45 100 57 M23 0Q39 13 30 31Q53 37 55 59Q76 55 86 76Q94 65 100 83
```
Fledermaus (viewBox 0 0 24 32): `M12 0V5` (Faden), `M12 5C8 5 5 8 6 13L3 26Q7 23 9 27L12 31L15 27Q17 23 21 26L18 13C19 8 16 5 12 5Z`, Augen bei (10,20) und (14,20) r 1,4.
Kerzentropfen (viewBox 0 0 16 12): `M1 1H15V4Q14 9 12.5 4Q11 2 10 3V7Q9 10 8 7V3Q6 2 4 4Q3 11 2 4Z`.
Runenzeile (viewBox 0 0 64 24): `M4 3v18M4 9l7-6M4 9l7 6M22 3l6 9-6 9M38 3v18M38 3l8 6-8 6M54 3v18M50 9h8M50 15h8`.
Schloss-Spange (viewBox 0 0 24 36): Riemen `M0 8H14V28H0Z`, Bügel `M9 14V11a5 5 0 0 1 10 0v3`, Körper `M6 14H22V27H6Z`, Schlüsselloch Kreis (14,20) r 2.
Zerfetzte Oberkante Lesezeichen: `clip-path: polygon(0 5px,9% 0,17% 4px,28% 1px,39% 6px,50% 0,61% 5px,72% 1px,83% 6px,93% 0,100% 4px,100% 100%,0 100%)`.

Bewegung (aus bei `prefers-reduced-motion`): Flamme flackert 1,3 s (Skalierung 0,9–1,12, ±3°, Ursprung unten), Schein pulsiert α 1 → 0,75, Irrlichter schweben 3,2 s ±8 px, Fledermäuse pendeln 4 s ±4°.

### Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| Albtraum gesperrt | keine Karte mit 3 Sternen (`isNightmareUnlocked` überall false) | Knopf mit Schloss, α 0,45; Tipp zeigt Hinweis „Albtraum öffnet mit 3 Sternen auf einer Karte“ unter dem Umschalter (Papierschild, Rolle `status`) |
| Albtraum aktiv | Tipp auf Albtraum (Regal oder Register im Buch) | Regal nachts mit Stimmung (oben). Lesezeichen zeigen 3 Abzeichen-Plätze statt Sternen, Karten unter 3 Sternen „3 Sterne“ mit Schloss und entsättigtem Bild, Zwergenmine „nur Normal“. Bücher zeigen „Abzeichen x / y“ (nur Karten mit Albtraum), Zähler oben die Gesamtzahl (Beispiel 2 / 21) |
| Normal aktiv | Tipp auf Normal | Regal wie Teil A; Medaille am Lesezeichen = mindestens Bronze im Albtraum |
| Rückkehr aus Albtraum-Partie | Spielende → Karten | Buch offen der gespielten Karte im Albtraum-Look |
| Hinweistext unter dem Brett (nur D) | Albtraum | „Albtraum: Abzeichen Bronze, Silber, Gold · Karten mit Schloss brauchen erst 3 Sterne“ |

Barrierefreiheit:
- `role="radiogroup"`, Knöpfe `role="radio"` mit `aria-checked`.
- Abzeichen und Schloss haben immer Text im `aria-label`.
- Auch ohne Farbe sichtbar: Schloss, Text und Nacht-Hintergrund.

### Betroffene Dateien
| Datei | Änderung |
|---|---|
| `index.html` | `.start-mode` wandert aus dem Kartenblatt an das Regal (oben links), Inhalt gleich |
| `style.css` | `.shelf-view.nm`, `.bm.nm`, Buch-offen-Seiten `.nm`, Stimmung (`.shelf-beam`, `.shelf-candle`, `.shelf-web`, `.shelf-bat`, `.shelf-wisp`) und Register `.book-modetab` mit den Tokens oben; alles reines CSS/Inline-SVG im DOM, kein Canvas |
| `index.html` (Buch offen) | Register Normal/Albtraum als `role="radio"` am Einband; derselbe Modus-Zustand wie `.start-mode` |
| `src/screens.js` | `shelfView(progress, mode)` liefert Abzeichen, Schloss und Summen je Modus (vorhandene `badgeSlots`, `isNightmareUnlocked`, `NM_NEED` nutzen) |

### Tests
- Bestehend: `B-253 Albtraum gesperrt …` und `B-253 Tastatur: … →/← wechselt den Modus …`: Der Modus wechselt jetzt im Regal. Ob →/← im Regal bleibt, entscheidet der Mensch.
- Neu (`tests/screens.test.js`): `shelfView` im Albtraum zählt nur Karten ohne `noNightmare` (Beispiel K3 0 / 3) und sperrt Karten unter 3 Sternen.
- Neu (e2e): Umschalter gesperrt bei frischem Fortschritt; der Tipp zeigt den Hinweis und bleibt auf Normal. Mit 3 Sternen auf Wiese wechselt Albtraum den Look (`.shelf-view.nm` vorhanden) und Wiese zeigt Abzeichen.

### Abnahme
- Umschalter: jeder Knopf ≥ 44 hoch (D 50, Q/K 44), Endlos `aria-disabled="true"`.
- Albtraum gesperrt: Klick ändert `aria-checked` nicht.
- Albtraum: Name `cream` auf Lesezeichen ≥ 4,5:1 (ca. 15:1), Text `ink` auf `nm-parchment-a` ≥ 4,5:1 (ca. 8:1); kein Element mit `night-vignette`, kein Rand-Abdunkeln (Pixel der äußeren 20 px nicht dunkler als die Wandmitte); Brett und Bücher an denselben Stellen wie im Normalmodus (±0 px).
- Stimmung: 2 Kerzen in den Buchlücken (Rechteck überschneidet kein `.shelf-book`), Fledermäuse und Irrlichter nur bei Desktop; mit reduced motion `animation-name: none`.
- Screenshots 1280x800 Regal und Buch offen im Albtraum gegen die Flächen RegalAlbtraum und BuchOffenAlbtraum (Vergleichsbild im PR).
