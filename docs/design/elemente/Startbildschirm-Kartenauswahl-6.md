# Start-Kartenwahl-6 (C5b): Kartentisch mit Kacheln in zwei Reihen und Detailtafel, für 6 bis 8 Karten (Normal und Albtraum)
> Ersetzt durch `Startbildschirm-Kartenreihe.md` (B-245).
Fläche: entfällt (keine Fläche beauftragt; Ist-Screenshots shots-kartenwahl/desk-nm.png, handy-nm.png). Backlog: B-211 (Folge). Stand: agent/karte-friedhof@b6c17f1.

Idee: links ein Raster kleiner Kartenkacheln (`.map-slot > .map-card`, Spalten = ceil(n/2), also 6 → 3x2, 7-8 → 4x2), rechts eine
feste Detailtafel `.map-detail` für die gewählte Karte (`.current`). Alles, was heute je Karte unten auf der hohen Karte steht
(Bestwert groß, Albtraum-Hinweis, Abzeichen-Slots, Bedingung, „Albtraum spielen“), steht nur noch einmal in der Tafel.
Ersetzt die Einreihe mit 224 x 420 (B-191) und das Provisorium aus b6c17f1 (`width: min(224px, calc((100vw - 160px) / 6))`).

## Maße
Gemeinsam: Gruppe `.map-table` = Raster + Lücke + Tafel, waagerecht zentriert, Breite höchstens Kopfbreite `min(1200px, 100vw - 16px)`.
Variable `--cols` setzt `screens.js` (`Math.ceil(n / 2)`, mindestens 3). Lücke zwischen Kacheln `--tile-gap`, zwischen Raster und Tafel `space-section` (24).

### Desktop 1280x800 (gilt ab 1100 px Breite, auch 1366x768)
| Teil | Lage/Maß (CSS-px) |
|---|---|
| Kopf `.start-head` | unverändert 1200 x 80 bei y 24 |
| `.map-table` | y 124, Höhe 408; bei 6 Karten 1044 breit (x 118 bis 1162) |
| Kachel `.map-card` | `size-map-card` 196 x 196; bei 4 Spalten: `min(196px, (min(1200px,100vw-16px) - 424px - 3*16px) / 4)` = 182 x 182 (Höhe = Breite) |
| Kachel innen | Innenrand 6; Vorschau 184 x 128 (Seitenverh. 344:240 aus `SCREENS.thumb`, `object-fit: cover`), Name 22/26, `.map-best` 13/16 |
| Sterne | auf der Vorschau unten mittig, Pille `ink` 76 x 24, Sterne 18 (Albtraum: 3 Mini-Abzeichen 20 statt Sternen) |
| Raster `.map-cards` | 3 x 196 + 2 x 16 = 620 breit, 2 x 196 + 16 = 408 hoch |
| Tafel `.map-detail.plq` | 400 x 408, Innenrand 12, Innenfläche 376 x 384 |
| Tafel Normal | Vorschau 376 x 180 (y 0) · Name `map-name` 32/36 (y 192) · Sterne 28, Lücke 6 (y 234) · `.map-best` 15/18 (y 270) · Albtraum-Zeile 13 (y 294) · Knopf „Spielen“ 376 x 56 (y 328) |
| Tafel Albtraum | Vorschau 376 x 150 mit `.map-style`-Schild · Zeile Name 28/32 links + Sterne 22 rechts (y 158) · `.map-badges` 376 x 52, 3 Abzeichen 44 (y 200) · `.map-cond` 376 x 44 (y 260) · `.map-nightmare` 376 x 56 (y 328) |
| Lernzeile `.nm-learn` (Albtraum) | unverändert, y 552 bis 682; Regel „nur bei genug Höhe“ bleibt (1366x768 aus) |
| Fuß `.start-foot`, „Aussehen“ | unverändert (y 718 bis 770) |
Abstand Kachelreihe 2 Unterkante (532) zu Lernzeile 20, Lernzeile zu Fuß 36.

### Desktop 1024x768 (unter 1100 px)
Gruppe 1008 breit: Tafel 360 x 384 (Vorschau 336 x 160), Raster 1008 - 360 - 24 = 624 → 3 Spalten je 196, 4 Spalten je 144.

### Handy quer 844x390 (gilt für `@media (orientation: landscape) and (max-height: 500px)`, auch 932x430, 740x360, 667x375)
| Teil | Lage/Maß |
|---|---|
| Kopf | unverändert 828 x 56 bei y 8 |
| Platz | y 70 bis `100vh - 70` (Fuß „Aussehen“ 48 hoch, 14 unten, 8 Luft): bei 844x390 genau 250 hoch |
| Kachelhöhe `--tile-h` | `min(121px, (100vh - 140px - 8px) / 2)`: 844x390 = 121, 740x360 = 106, 667x375 = 113, 932x430 = 121 |
| Kachel | Breite = `--tile-h` + 20 (844x390: 141 x 121), Innenrand 4, Vorschau 133 x 93 (Sterne 14 auf Pille 56 x 18 darauf), Name 16/18, `.map-best` aus |
| Raster | Lücke 8; 6 Karten: 3 x 141 + 16 = 439 x 250; 8 Karten: 4 x 141 + 24 = 588, Tafel 232 |
| Tafel `.map-detail` | Rest der Kopfbreite: `min(828px, 100vw - 16px) - Raster - 8`; 844x390: 381 x 250; Mindestbreite 210 (740x360: 322, 667x375: 227) |
| Tafel Normal | Innenrand 8; oben Vorschau 170 x 118 links, rechts davon Name 22/24, Sterne 18, `.map-best` 12/15, Albtraum-Zeile 12 · unten Knopf „Spielen“ volle Breite x 48 |
| Tafel Albtraum | oben Vorschau 150 x 104 + Name/Sterne rechts · `.map-badges` volle Breite x 40 (Abzeichen 36) · `.map-nightmare` volle Breite x 48; `.map-cond` aus (wie heute) |
| unter 300 Tafelbreite | Vorschau in der Tafel aus, Name/Sterne/Knopf bleiben |

### Hochkant 390x844
entfällt als Ziel (Drehhinweis `#rotate-hint`); Notfall-Regel: Raster 3 Spalten volle Breite, Tafel darunter, Scrollen erlaubt.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kachel, Tafel Fläche | `wood-a` → `wood-b` (Albtraum `night-card-a` → `night-card-b`) | #a4672f → #7a4520 (#4a3550 → #2a1d30) |
| Kachel Ecken | `radius-banner` | 18px (Handy 14) |
| Tafel Ecken | `radius-card` | 22px |
| Vorschau Rand/Ecken | `stroke-ui` `ink`, `radius-thumb` | 3px #2b1a10, 10px |
| Kachel gewählt | `shadow-card-current` + 6 px nach oben | 0 0 0 4px #ffe266, 0 10px 0 rgba(30,15,5,.45) |
| Name | `map-name`, `cream` mit Umriss `ink` | 24px (Kachel 22, Tafel 32) |
| Name gesperrt | `map-locked` | #c9b89a |
| Sterne-Pille | `ink`, Sterne `gold` / `star-empty` | |
| Knopf „Spielen“ | `gold-btn-a` → `gold-btn-b`, Schrift `ink`, `font-display` 24 | #ffd45a → #e08a1c |
| Knopf „Albtraum spielen“ | `nightmare-btn-a` → `nightmare-btn-b`, `cream` | wie heute |
| Knopf „Gesperrt“ | `darkwood-b`, Schrift `map-locked` | #3a2414 |
| Tippziel | `size-touch-min` | 44px |
- neu: `size-map-tile` = 196px, Kachel Desktop (Breite = Höhe), ersetzt die Rolle von `size-map-card` 224 im Start.
- neu: `size-map-detail` = 400px x 408px, Detailtafel Desktop (unter 1100: 360 x 384).
- neu: `space-tile` = 16px, Lücke im Kachelraster Desktop (Handy 8).
- `size-map-card`/`size-map-thumb` in TOKENS.md auf die Kachel umschreiben (heute 196/172 mit veralteter Höhe 290).

## Formen/SVG
```html
<div class="map-table" style="--cols:3">
  <div class="map-cards">  <!-- je Karte -->
    <div class="map-slot"><button class="map-card plq current" data-map="meadow" aria-label="…" aria-pressed="true">
      <span class="map-thumb-wrap"><canvas class="map-thumb" width="344" height="240"></canvas><span class="map-stars">…</span></span>
      <span class="map-name">Wiese</span><span class="map-best">Beste Welle 20</span></button></div>
  </div>
  <section class="map-detail plq" aria-live="polite"><!-- Inhalt per detailHtml(card, view, progress) --></section>
</div>
```
```css
.map-table { display: flex; gap: 24px; margin-top: 20px; justify-content: center; }  /* 24 = space-section */
.map-cards { display: grid; grid-template-columns: repeat(var(--cols), var(--tile-w)); grid-auto-rows: var(--tile-h); gap: var(--tile-gap); }
.map-card { width: 100%; height: 100%; }                       /* feste Breite/Höhe der alten Karte entfallen */
.map-thumb { width: 100%; height: auto; aspect-ratio: 344 / 240; object-fit: cover; }
.map-card .map-stars { position: absolute; left: 50%; bottom: 4px; transform: translateX(-50%); padding: 3px 8px; border-radius: 12px; background: var(--ink); }
.map-detail { flex: none; width: var(--detail-w); height: calc(2 * var(--tile-h) + var(--tile-gap)); display: flex; flex-direction: column; }
.map-detail .map-play, .map-detail .map-nightmare { margin-top: auto; width: 100%; } /* Knopf immer unten */
```
Kein Canvas-Code neu: Vorschaubild der Tafel ist dieselbe `thumbFor(mapId, night)`-Grafik (`src/screens.js` Z. 165), nur größer.

## Zustände
- normal: Kachel Holz, Hover `brightness(1.08)`.
- gewählt (`.current`, `aria-pressed="true"`): Rahmen `hl` 4, 6 px angehoben; Tafel zeigt diese Karte. Pfeiltasten links/rechts wie heute, neu oben/unten springen um `--cols`.
- Klick/Tipp auf nicht gewählte Kachel: nur wählen. Klick/Tipp auf gewählte Kachel, Enter, Knopf „Spielen“: starten (Normal) bzw. Albtraum starten. (Eingabe-Änderung, siehe Tests.)
- gesperrt (`disabled`, wie heute): Vorschau grau/dunkel, Schloss 44 auf der Vorschau, Name `map-locked`, `.map-best` „Gewinne erst …“; nicht wählbar (Tafel bleibt bei der gewählten).
- Albtraum offen: Kachel `night-card`-Verlauf, statt Sternen 3 Mini-Abzeichen 20 (Stufe in Farbe, fehlend gestrichelt); Tafel mit Slots, Bedingung, „Albtraum spielen“.
- Albtraum gesperrt: Kachel wie gesperrt mit Schloss, aber wählbar (`aria-disabled` statt `disabled` nur in Albtraum, wie heute `.map-nightmare.locked`), Tafel zeigt `.map-need` „3 Sterne nötig / Hol den 3. Stern im Normalmodus“ und Knopf „Gesperrt“ (`aria-disabled`).
- Moduswechsel: Raster bleibt stehen, nur Flächen/Inhalte tauschen (Übergang .45 s wie `#start-screen::before`).
- reduced motion: ohne Anheben-Übergang.
- Barrierefreiheit: gewählt = Rahmen + Anheben + `aria-pressed`, nicht nur Farbe; Kachel >= 106 hoch, Knöpfe 48-56; cream mit Umriss auf wood-b 7,0:1, auf night-card-b 12:1; map-locked auf wood-b 4,0:1 plus Schloss.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `index.html` | `.map-cards` in `.map-table` packen, `<section class="map-detail plq">` daneben |
| `style.css` | Z. 506-560 (Karten, Albtraum-Teile), Z. 659 (unter 1100), Z. 751 (hochkant), Z. 886-905 (Handy quer) auf Raster + Tafel umstellen; absolute Lage von `.map-badges/.map-cond/.map-nightmare` (bottom 144/90/30) entfällt |
| `src/screens.js` | `mapSlotHtml` teilen: `tileHtml(card, view)` (Kachel) und `detailHtml(card, view, progress)` (Tafel); `--cols` setzen; Klick = wählen, zweiter Klick = starten; `focusCard` aktualisiert die Tafel; Pfeil hoch/runter |
| `src/config.js` | nichts (SCREENS.thumb bleibt 344x240) |
IDs/Klassen, die bleiben müssen: `#start-screen`, `.map-slot`, `.map-card[data-map]`, `.current`, `.map-best`, `.map-name`, `.map-stars`, `.map-badges .badge`, `.map-nightmare[data-map]` (in der Tafel, `data-map` = gewählte Karte), `.map-nightmare.locked`, `.nm-learn`, `.start-mode`, `.badge-count`, `#map-select` (Testmodus).

## Tests
- `tests/e2e/screens.test.mjs` „C5 Start 1280x800: alle Karten ohne Scrollen …“: bleibt grün (`.map-best` steht in der Kachel).
- `tests/e2e/handy.test.mjs` „Startbildschirm 844x390/932x430/740x360: alle Karten ohne Scrollen“: bleibt grün.
- `tests/e2e/menue-knopf.test.mjs` (klickt `.map-card.current`): bleibt grün, weil Klick auf die gewählte Kachel startet.
- `tests/e2e/albtraum.test.mjs` B-191 Z. 197-202: Sollmaß ändern von „224 x 420, Lücke 20“ auf „Kacheln 196 x 196, Lücke 16, 2 Reihen; Tafel 400 x 408“. Optik-Maß, Mensch bestätigt.
- `albtraum.test.mjs` B-184 1280x800 Z. 48: `.map-nightmare` 160 x 44 → 376 x 56.
- `albtraum.test.mjs` B-184 844x390/667x375 und Tester-Test (klicken `.map-nightmare[data-map=LAST]`): vorher `.map-card[data-map=LAST]` anklicken, damit die Tafel LAST zeigt. Eingabe-Änderung, entscheidet der Mensch.
- Neu `tests/e2e/screens.test.mjs`: (a) 1280x800 mit 6 und mit 8 Karten (MAPS im Test ergänzt oder Attrappen-Kacheln per `--cols=4`): Raster 2 Reihen, keine Überlappung, Gruppe innerhalb 1200; (b) Klick auf Kachel 2 startet nicht, wechselt `.current` und Tafel-Name; zweiter Klick startet; (c) Pfeil runter springt um `--cols`.
- Neu `tests/screens.test.js` (Unit): `detailHtml` Normal/Albtraum/gesperrt enthält die richtigen Klassen und Texte.

## Änderung MapCard-README (docs/design/system/komponenten/MapCard/README.md)
- **Wann:** `.map-table` mit Raster `.map-cards` (Spalten ceil(n/2), Lücke `space-tile` 16, Handy 8) und Detailtafel `.map-detail` rechts.
- **Maße:** Kachel `size-map-tile` 196 x 196 (4 Spalten 182; unter 1100 px 196/144; Handy quer Höhe `min(121, (100vh-148)/2)`, Breite +20), Vorschau 344:240 cover, Sterne auf Pille auf der Vorschau. Tafel `size-map-detail` 400 x 408 (unter 1100: 360 x 384; Handy Restbreite, mind. 210).
- **Zustände:** Klick wählt, Klick auf gewählte Kachel/Enter/„Spielen“ startet; Pfeile auch hoch/runter; Rest wie bisher.
- Satz „224 × 420 / Normal 300“ und „290“ streichen; Bauvorlage-Verweis auf `docs/design/elemente/Start-Kartenwahl-6.md`.

## Messbare Abnahme
- 1280x800 Normal und Albtraum: 6 `.map-card` je 196 x 196 (±1), Lücke 16, 2 Reihen; `.map-detail` 400 x 408; alles x >= 40 und rechts <= 1240; `#start-screen` scrollHeight <= 800 und scrollWidth <= 1280.
- 1280x800 Albtraum: `.nm-learn` Unterkante <= 700, kein Rechteck überlappt `.start-foot` oder „Aussehen“.
- 844x390 Handy: Kacheln 141 x 121 (±1), Tafel 381 x 250 (±2), scrollWidth <= 844 (heute 848!) und scrollHeight <= 390; alle sichtbaren Knöpfe >= 44 hoch; keine Überlappung (Test `visibleBoxes`/`noOverlap`).
- 740x360 und 667x375: scrollWidth/scrollHeight <= Fenster, Tafel >= 210 breit, „Spielen“ >= 44 hoch.
- Mit 8 Karten (Attrappe): 1280x800 Kacheln 182 x 182, 844x390 Kacheln 141 x 121 und Tafel >= 210 breit, beides ohne Scrollen.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
