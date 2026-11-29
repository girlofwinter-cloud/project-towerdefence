# Startbildschirm-Kartenreihe (C5c): eine Reihe mit 5 großen Kartenkarten je Seite, Blätter-Pfeile und Seitenpunkte; ein Klick startet

> **Ersetzt** durch `Startbildschirm-Kartenblatt.md` (B-253). Nur noch zur Info.

Fläche: Entwurf `canvas-kartentisch/project/VarianteC.dc.html` (Variante C, vom Menschen freigegeben; keine Fläche in der Bauteil-Bibliothek beauftragt). Backlog: B-neu (vergibt der Orchestrator). Stand: main@f164735.

Ersetzt den Kartentisch aus PR #152 (B-211, Bauvorlage `Startbildschirm-Kartenauswahl-6.md`): Raster in zwei Reihen, Detailtafel `.map-detail`
und Zwei-Klick-Wahl entfallen. Bedienung wieder wie vor #152 (Stand c729fcda): **ein Klick/Tipp auf eine Karte startet sie.**
Damit erledigt bzw. gegenstandslos: IDEEN B-240 bis B-244 (alle zum Kartentisch). Kopf `.start-head`, Fuß, „Aussehen“, Ton/Hilfe bleiben unverändert.

## Maße
Aufbau (oben nach unten): Kopf · Kartenreihe (`.map-viewport`, Pfeile links/rechts daneben) · Seitenpunkte · Lernzeile/Lockplakette · Fuß.
Je Seite immer **5 Karten** (`SCREENS.pageSize = 5`), auf allen Geräten. Seitenzahl = `ceil(n / 5)`; heute 6 Karten = 2 Seiten (5 + 1).
Seite mit weniger als 5 Karten: Karten waagerecht mittig (nicht links angeschlagen).
Kartenbreite `--card-w` (Formel unten), Kartenhöhe aus der Breite: Vorschau hat immer 344:240 (`SCREENS.thumb`).

### Desktop 1280x800 (Formel gilt ab 760 px Breite und 520 px Höhe; 1366x768 identische Karten)
| Teil | Lage/Maß (CSS-px) |
|---|---|
| Kopf `.start-head` | unverändert 1200 x 80, y 24 bis 104 |
| `--card-w` | `min(208px, (100vw - 240px) / 5)`: 1280 → 208, 1366 → 208, 1100 → 172, 1024 → 156,8 |
| Karte `.map-card` | 208 x 300; Höhe allgemein `calc((var(--card-w) - 12px) * 240 / 344 + 163px)` (1024 → 156,8 x 264) |
| Reihe (5 Karten) | 5 x 208 + 4 x 16 = 1104 breit, waagerecht mittig: 1280 → x 88 bis 1192, 1366 → x 131 bis 1235 |
| Karten-y | 136 bis 436 (gewählt: 6 nach oben, 130 bis 430) |
| `.map-viewport` | Reihe + 8 links/rechts, oben 16, unten 16 Innenrand (Platz für Anheben, Ring, Schatten); 1280: x 80 bis 1200, y 120 bis 452, `margin-top` 16 |
| Karte innen | Innenrand 6 oben/seitlich, 0 unten. Vorschau 196 x 136 (y +6) · Name 24/28, Abstand 5 · Sterne 28, Lücke 6, Abstand 6 · `.map-best` 15/18 (bis 2 Zeilen), Abstand 14 · Albtraum-Pille 24 hoch, Abstand 8 |
| Pfeil links `.map-prev` | rund 56 x 56, `left: max(16px, env(safe-area-inset-left))`, senkrecht mittig zur Karte: 1280x800 y 258 bis 314 |
| Pfeil rechts `.map-next` | 56 x 56, `right: max(16px, env(safe-area-inset-right))`, 1280: x 1208 bis 1264 |
| Abstand Pfeil zu Karte | 1280: 16 (72 → 88 und 1192 → 1208) |
| Seitenpunkte `.map-dots` | Reihe von Tippzielen 44 x 44 ohne Lücke, waagerecht mittig, y 456 bis 500 (`margin-top` 4) |
| Punkt `.dot` | 14 x 14 (Rand 2), aktiv 34 x 14, mittig im 44er Tippziel |
| Lockplakette `.nm-teaser` (Normal) | 680 x 84, `margin-top` 16 (heute 46): y 516 bis 600 |
| Lernzeile `.nm-learn` (Albtraum) | 1200 x 132, `margin-top` 16: y 516 bis 648; Regel „nur ab 790 px Höhe“ bleibt (1366x768 aus) |
| Fuß, „Aussehen“, Ton/Hilfe | unverändert (y 718 bis 770 bei 800; 686 bis 738 bei 768) |

### Fenster unter 1100 px (Desktop, z. B. 1024x768, 800x600)
- Dieselbe Formel: 1024 → Karte 156,8 x 264, Reihe 848 (x 88 bis 936); 800 → Karte 112 x 233, Reihe 624.
- Name 20/24 (`max-width:100%`, `text-overflow: ellipsis`), Sterne 24, `.map-best` 13/16, Albtraum-Pille aus. Pfeile bleiben 56, Abstand zum Rand 16.

### Handy quer 844x390 (`@media (orientation: landscape) and (max-height: 519.98px)`, auch 667x375, 740x360, 932x430)
| Teil | Lage/Maß |
|---|---|
| Kopf | unverändert 828 x 56, y 8 bis 64 |
| `--card-w` | `min(136px, (100vw - var(--safe-l) - var(--safe-r) - 144px) / 5, (100vh - 301px) * 344 / 240 + 8px)` |
| Werte | 844x390 → 136; 932x430 → 136; 667x375 → 101; 740x360 → 92,6 (ohne Safe-Area; mit Notch 47 links/rechts: 844 → 121) |
| Karte | Höhe `calc((var(--card-w) - 8px) * 240 / 344 + 87px)`: 844x390 → 136 x 176; 667x375 → 101 x 152; 740x360 → 92,6 x 146 |
| Karte innen | Innenrand 4 oben/seitlich. Vorschau 128 x 88 (Rand 2,5 → `stroke-ui` 3 erlaubt) · Name `clamp(13px, var(--card-w) * .118, 16px)`/18, Abstand 4, ellipsis · Sterne 16, Lücke 3, Abstand 4 · `.map-best` 12/14 (1 Zeile, ellipsis), Abstand 6; Albtraum-Pille aus |
| Reihe | Lücke 10: 5 x 136 + 40 = 720, waagerecht mittig (844: x 62 bis 782) |
| `.map-viewport` | y 64 bis 262: Innenrand oben 16 (Karten ab y 80), unten 6; Karten y 80 bis 256 |
| Pfeile | rund 44 x 44, `left: var(--safe-l)` / `right: var(--safe-r)` (je mind. 8), senkrecht mittig zur Karte (844x390: y 146 bis 190) |
| Seitenpunkte | y 262 bis 306 (Tippziel 44), Punkte 14 / aktiv 34 x 14 wie Desktop |
| Fuß | „Aussehen“ 170 x 48 unten links (y 328 bis 376), Ton/Vollbild unten rechts, unverändert; zwischen Punkten und Fuß mind. 16 frei |
| Lern-/Lockplakette, Untertitel, Tastenhinweis | aus (wie heute) |

### Hochkant 390x844
entfällt als Ziel (Drehhinweis `#rotate-hint`). Notfall-Regel `@media (max-width: 759.98px) and (orientation: portrait)`: `--card-w: calc((100vw - 40px) / 3)`, Seite umbricht (flex-wrap), Pfeile/Punkte bleiben, Scrollen erlaubt.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Karte Fläche | `wood-a` → `wood-b` (Albtraum `night-card-a` → `night-card-b`) | #a4672f → #7a4520 (#4a3550 → #2a1d30) |
| Karte Rand | `stroke-ui` `ink` (Handy 2,5 → 3 erlaubt) | 3px #2b1a10 |
| Karte Ecken | `radius-banner` (Handy `radius-plaque`) | 18px (14px) |
| Vorschau Rand/Ecken | `stroke-ui` `ink`, `radius-thumb` (Handy 8) | 3px, 10px |
| Karte gewählt/fokussiert | `shadow-card-current` + 6 px nach oben (Albtraum zusätzlich `0 0 30px rgba(255,90,42,.5)` wie heute) | 0 0 0 4px #ffe266, 0 10px 0 rgba(30,15,5,.45) |
| Name | `map-name`-Stil: `cream`, Umriss `ink` 2 (Handy 1,5) | #fff3d2 |
| Name gesperrt | `map-locked` | #c9b89a |
| Nebenzeile `.map-best` | `muted` | #e8d3a8 |
| Sterne | `gold` / `star-empty`, Kontur `ink` 2 | |
| Pfeil Fläche | `btn-a` → `btn-b` radial bei 35 % 30 % (Albtraum `nm-btn-a` → `night-card-b`) | #d79a52 → #8a5224 |
| Pfeil Rand, Schatten | `stroke-ui` `ink`; `inset 0 2px 0 rgba(255,235,190,.6), 0 3px 0 rgba(30,15,5,.5)` | |
| Pfeil Zeichen | Winkel 32er Box, Kontur `ink` 10 unter `cream` 5 | |
| Pfeil am Ende | `opacity .35`, kein Schatten | |
| Punkt inaktiv | `ink` (Albtraum `night-b`), Rand 2 `cream`, `opacity .45` | |
| Punkt aktiv | `gold-btn-a` → `gold-btn-b` (Albtraum `gold-light` → `gold-btn-b`), Rand 2 `ink`, `opacity 1` | |
| Tippziel | `size-touch-min` | 44px |
| Lücke Kartenreihe | `space-tile` (Desktop 16, Handy quer 10) | |
- neu: `size-round-lg` = 56px, runder Blätter-Pfeil Desktop (Handy `size-touch-min` 44).
- neu: `size-page-dot` = 14px, Seitenpunkt (Rand 2); `size-page-dot-active` = 34px x 14px, aktiver Seitenpunkt.
- neu: `nm-btn-a` = #6a4f78, Licht des runden Knopfs im Albtraum (Blätter-Pfeil), Verlauf nach `night-card-b`.
- neu: `motion-page` = 220ms ease-out, Blätter-Übergang der Kartenreihe.
- ändern: `size-map-card` = 208px x 300px (Desktop, Handy 136 x 176), Kartenkarte der Kartenreihe; `size-map-thumb` = 196px x 136px (Handy 128 x 88).
- ändern: `space-tile` Zweck „Lücke der Kartenreihe, Desktop 16, Handy quer 10“.
- streichen: `size-map-tile`, `size-map-detail` (Kartentisch entfällt).
- Zahlen ohne Optik in `src/config.js` `SCREENS`: `pageSize: 5`, `swipeMin: 40` (px, waagerechter Wischweg).

## Formen/SVG
```html
<!-- ersetzt .map-table / .map-detail in index.html -->
<div class="map-row">
  <button type="button" class="map-arrow map-prev" aria-label="Vorherige Seite"><svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
    <path d="M20 6 L10 16 L20 26" fill="none" stroke="var(--ink)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M20 6 L10 16 L20 26" fill="none" stroke="var(--cream)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <div class="map-viewport">
    <div class="map-track" style="--page:0">          <!-- screens.js: je Seite ein .map-page, nicht aktive Seiten inert -->
      <div class="map-page" role="list" aria-label="Seite 1 von 2">
        <div class="map-slot" role="listitem"><button class="map-card plq current" data-map="meadow" aria-label="…">…</button></div>
      </div>
    </div>
  </div>
  <button type="button" class="map-arrow map-next" aria-label="Nächste Seite"><!-- Pfad gespiegelt: M12 6 L22 16 L12 26 --></button>
</div>
<div class="map-dots"><button type="button" class="map-dot" aria-label="Seite 1 von 2" aria-current="true"><span class="dot"></span></button>…</div>
```
Karte (wie vor #152, `mapSlotHtml` aus c729fcda als Vorlage): `<button class="map-card plq" data-map>` mit `.map-thumb-wrap` (Canvas `thumbFor`, Schloss, im Albtraum `.map-style`-Schild), `.map-name`, `.map-stars` (Albtraum: 3 Abzeichen statt Sternen), `.map-best`, Normal-Desktop `.map-nm-open`/`.map-nm-locked`.
```css
.map-row { position: relative; width: 100%; flex: none; margin-top: 16px; }
.map-viewport { margin: 0 auto; width: calc(5 * var(--card-w) + 4 * var(--gap) + 16px); padding: 16px 0; overflow: clip; touch-action: pan-y; }
.map-track { display: flex; transform: translateX(calc(var(--page) * -100%)); transition: transform 220ms ease-out; } /* motion-page */
.map-page { flex: 0 0 100%; display: flex; justify-content: center; gap: var(--gap); }
.map-card { width: var(--card-w); height: calc((var(--card-w) - 12px) * 240 / 344 + 163px); box-sizing: border-box; padding: 6px 6px 0;
  border-radius: var(--radius-banner); display: flex; flex-direction: column; align-items: center; transition: transform .12s ease-out; }
.map-thumb { width: 100%; height: auto; aspect-ratio: 344 / 240; object-fit: cover; }
.map-arrow { position: absolute; top: calc(16px + (var(--card-h) - 56px) / 2); width: 56px; height: 56px; border-radius: 50%;
  border: 3px solid var(--ink); background: radial-gradient(circle at 35% 30%, var(--btn-a), var(--btn-b)); display: grid; place-items: center; padding: 0; }
.map-prev { left: max(16px, env(safe-area-inset-left)); } .map-next { right: max(16px, env(safe-area-inset-right)); }
.map-arrow:disabled { opacity: .35; box-shadow: none; cursor: default; }
.map-row.single .map-arrow, .map-dots.single { display: none; }   /* nur eine Seite */
.map-dots { display: flex; justify-content: center; margin-top: 4px; }
.map-dot { width: 44px; height: 44px; border: 0; padding: 0; background: none; display: grid; place-items: center; cursor: pointer; }
.map-dot .dot { width: 14px; height: 14px; border-radius: 7px; box-sizing: border-box; border: 2px solid var(--cream); background: var(--ink); opacity: .45; transition: width 220ms ease-out; }
.map-dot[aria-current="true"] .dot { width: 34px; opacity: 1; border-color: var(--ink); background: linear-gradient(var(--gold-btn-a), var(--gold-btn-b)); }
@media (prefers-reduced-motion: reduce) { .map-track, .map-dot .dot, .map-card { transition: none; } }
```
`--card-h` setzt dieselbe Formel wie die Kartenhöhe. Kein neuer Canvas-Code: Vorschau bleibt `paintThumb(cv, id, {night})` (`src/screens.js` Z. 210).

## Zustände
- normal: Holz, Hover `brightness(1.08)`. Klick/Tipp/Enter auf eine spielbare Karte **startet sofort** (Normal: `onPick(id,'normal')`, Albtraum: `'nightmare'`, Endlos: wie heute `pick`, setzt einen gespeicherten Lauf fort).
- gewählt/fokussiert (`.current` = zuletzt gespielte bzw. per Pfeil gewählte, `:focus-visible`): Ring `hl` 4 + 6 nach oben. Nur Markierung, kein Zwischenschritt.
- gesperrt Normal (`disabled`, wie heute): Vorschau grau `grayscale(1) brightness(.45)`, Schloss 44 (Handy 32) mittig auf der Vorschau, Name `map-locked`, Zeile „Gewinne erst …“; Klick tut nichts.
- Albtraum: Fläche `night-card`, Vorschau mit Nacht-Tönung und `.map-style`-Schild oben links, statt Sternen **3 Abzeichen** (Desktop 28, Handy 16; Stufe in Farbe, fehlend gestrichelt, wie heute `badgeSvg`), Zeile „Beste Welle x / 20“ bzw. „Noch nicht gespielt“. Desktop: Hover/Fokus schreibt die Bedingungen der Karte in `.start-hint .badge-hint` (heutiges `showBadgeHint`).
- Albtraum gesperrt: `aria-disabled="true"`, Schloss, Zeile `NM_NEED` „3 Sterne nötig“ in `map-locked`; Klick tut nichts, Pfeiltasten überspringen sie.
- Endlos gesperrt: wie Albtraum gesperrt, Zeile `ENDLESS_LOCKED_SHORT`. Endlos mit gespeichertem Lauf: Zeile „Weiter ab Welle n“, Klick setzt fort; zusätzlich Knopf `.map-run.new` (rund 44, `btn-a`→`btn-b`, Zeichen Kreispfeil `cream`, `aria-label` „<Karte>: neuen Endlos-Lauf starten“) als Geschwister der Karte im `.map-slot`, oben rechts auf der Vorschau (Abstand 10 zum Kartenrand, Handy 6).
- Blättern: Pfeil, Punkt, Wischen (Handy: `pointerType touch`, |dx| ≥ `SCREENS.swipeMin` 40 und |dx| > |dy|; danach den Klick unterdrücken, also kein Start durch Wischen), Tastatur. Übergang: `.map-track` gleitet 220 ms (`motion-page`); Punkt wächst 220 ms. Seitenwechsel startet nie eine Karte.
- Pfeil am Ende (Seite 1 links, letzte Seite rechts): `disabled`, `opacity .35`. Nur eine Seite (≤ 5 Karten): Pfeile und Punkte ausgeblendet (`hidden`/`.single`).
- Tastatur: ←/→ springt zur vorigen/nächsten **spielbaren** Karte über alle Seiten (`moveFocus`); liegt sie auf einer anderen Seite, blättert die Reihe dorthin, Fokus mit `preventScroll`. Enter/Leertaste startet die fokussierte Karte. ↑/↓ ohne Wirkung (verbraucht). Tab: Pfeile, Karten der sichtbaren Seite, Punkte; Karten anderer Seiten `inert`.
- Öffnen: Seite = `floor(index(gewählte) / 5)`; gewählte = `currentMap()` (zuletzt gespielte, `progress.lastMap`); im Albtraum/Endlos, wenn dort gesperrt, die erste spielbare. Beim Öffnen kein Gleiten (Übergang erst nach dem ersten Bild).
- Moduswechsel Normal/Albtraum/Endlos: Seite der gewählten Karte, ohne Gleiten; Hintergrund blendet .45 s wie heute.
- reduced motion: kein Gleiten, kein Wachsen des Punkts, kein Anheben-Übergang (Seite springt sofort).
- Barrierefreiheit: gewählt = Ring + Anheben, nicht nur Farbe; aktive Seite = breiter Punkt + `aria-current`, nicht nur Farbe; Pfeile 56/44, Punkte 44, Karten ≥ 92 breit. Kontrast: `cream` auf `wood-b` 7,0:1; `muted` auf `wood-b` 5,3:1, auf `night-card-b` 10,9:1; `cream` auf `btn-b` 5,7:1; `map-locked` auf `wood-b` 4,0:1 (Name groß 24, plus Schloss).

### Entfällt gegenüber dem Kartentisch (#152)
Detailtafel `.map-detail` mit Vorschau groß, Knopf „Spielen“ `.map-play`, „Albtraum spielen“ `.map-nightmare`, Abzeichen-Knopf `.map-badges`, Bedingungskasten `.map-cond`, Endlos-Knöpfe in der Tafel (`.map-runs`); Zwei-Klick-Wahl (`tileTap` 'select'), Raster in zwei Reihen (`tableCols`, `--cols`), Pfeil hoch/runter (`moveFocusRow`), Hinweis „Klick wählt, zweiter Klick startet“.
Neuer Hinweis `.start-hint`: „Klick auf eine Karte startet sie“ / touch „Tipp auf eine Karte startet sie · Wischen blättert“; `.start-keys`: `←` `→` „Karte wählen und blättern“ · `Enter` „starten“ · Rest wie heute.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `index.html` | `.map-table` (Z. 208-211) durch `.map-row` (Pfeile, `.map-viewport > .map-track`) und `.map-dots` ersetzen; Hinweistexte Z. 216-217 |
| `style.css` | Kartentisch Z. 515-579 und Z. 693, 696-697, 926-945 (Handy) durch die Regeln oben ersetzen; `.nm-teaser` `margin-top` 16; Endlos-Graufilter Z. 510 ohne `.map-detail` |
| `src/screens.js` | `detailHtml`, `endlessDetailHtml`, `tableCols`, `moveFocusRow`, `select`/Tafel entfernen; `tileHtml` um Sterne/Abzeichen groß und Albtraum-Pille erweitern; neu rein und testbar: `pageCount(n)`, `pageOf(i)`, `cardTap(card, view)` → 'start' \| 'none', `swipeDir(dx, dy)` → -1/0/1; `mountStartScreen`: Seiten bauen, `setPage(p, {animate})`, Pfeile/Punkte/Wischen, Klick startet, ←/→ blättert mit |
| `src/config.js` | `SCREENS.pageSize = 5`, `SCREENS.swipeMin = 40` |
| `docs/design/system/komponenten/MapCard/README.md`, `TOKENS.md` | auf Kartenreihe umschreiben, Tokens oben; `docs/design/elemente/Startbildschirm-Kartenauswahl-6.md` als ersetzt markieren |
IDs/Klassen, die bleiben müssen: `#start-screen`, `.map-slot`, `.map-card[data-map]`, `.current`, `.map-name`, `.map-best`, `.map-stars`, `.map-lock`, `.map-style`, `.map-run[data-run="new"]`, `.nm-learn`, `.nm-teaser`, `.start-mode`, `.badge-count`, `.start-hint`, `#map-select` (Testmodus).

## Tests
- Bleiben grün: `menue-knopf.test.mjs` (klickt `.map-card.current`, startet), `kosmetik.test.mjs`, `handy.test.mjs` B-137 (Spielfeld).
- Ändern (Eingabe-/Layout-Tests, entscheidet der Mensch, Grund: Kartentisch wird ersetzt):
  - `tests/screens.test.js` „B-211 tableCols“, „B-211 tileTap“, `moveFocusRow`, „B-235 Kartentisch Endlos“ (`detailHtml`) → ersetzen durch Tests der neuen reinen Funktionen.
  - `tests/e2e/screens.test.mjs` „C5 Start 1280x800 … alle Karten“ (nur Karten der Seite 1 sichtbar), „C5 Start: Tastatur …“, „B-211 Kartentisch 1280x800 und 844x390“, „B-211 Klick wählt nur …“, „B-211 Pfeil runter/hoch“ → ersetzen (siehe Abnahme).
  - `tests/e2e/albtraum.test.mjs` B-184 (Z. 47, 85, 109), B-191 Z. 206, Tester Z. 313: statt `.map-nightmare[data-map=LAST]` erst `.map-next`, dann `.map-card[data-map=LAST]` klicken; Sollmaße 196/400 → 208 x 300.
  - `tests/e2e/endlos.test.mjs` B-235 Z. 50, 115: statt Tafel Karte (Fortsetzen) und `.map-slot .map-run[data-run="new"]`.
  - `tests/e2e/handy.test.mjs` Z. 216 „alle Karten ohne Scrollen“ → „Seite ohne Scrollen, 5 Karten der Seite im Fenster“.
- Neu `tests/screens.test.js`: `pageCount` (5→1, 6→2, 15→3), `pageOf` (0..4→0, 5→1), `cardTap` (offen 'start', gesperrt/Albtraum gesperrt 'none'), `swipeDir` (dx -60/dy 10 → +1, dx 30 → 0, dx 50/dy 80 → 0).
- Neu `tests/e2e/screens.test.mjs`: Maße und Bedienung aus der Abnahme; 15 Karten per Attrappe (Slots klonen wie heute `fakeEight`) für 3 Seiten.

## Messbare Abnahme
- 1280x800 und 1366x768 (Normal, alle gewonnen): Seite 1 zeigt 5 `.map-card` je 208 x 300 (±1), Lücke 16 (±1), alle mit gleicher Oberkante (±7 wegen Anheben), keine Überlappung; `.map-prev`/`.map-next` 56 x 56 (±1), 1280: links x 16, rechts x 1208 (±1), Abstand zur nächsten Karte ≥ 8; `.map-dot` 44 x 44, aktiver `.dot` 34 x 14, inaktiver 14 x 14 (±1); `#start-screen` scrollWidth ≤ Fensterbreite, scrollHeight ≤ Fensterhöhe.
- 1280x800 Albtraum: `.nm-learn` Unterkante ≤ 700, keine Überlappung mit Punkten, `.start-foot`, „Aussehen“. 1366x768: `.nm-learn` unsichtbar.
- 1024x768: Karte 156–157 breit, Pfeile 56, kein Scrollen, keine Überlappung Pfeil/Karte.
- 844x390: Karten 136 x 176 (±1), Pfeile 44 x 44 bei x ≥ 8 und rechts ≤ 836, Punkte-Tippziel 44, Punkte-Unterkante ≤ 312 und über „Aussehen“ (Oberkante 328); scrollWidth ≤ 844, scrollHeight ≤ 390; alle sichtbaren Knöpfe ≥ 44.
- 667x375 und 740x360: kein Scrollen, 5 Karten der Seite ganz im Fenster, keine Überlappung von Karten, Pfeilen, Punkten und Fuß; Karte ≥ 92 breit.
- Bedienung (1280x800): ein Klick auf eine offene Karte startet (`#start-screen` hidden, `__game().mapId` = Karte); Klick auf gesperrte Karte: Start bleibt offen; Klick auf `.map-next` wechselt `--page` 0 → 1, `aria-current` auf Punkt 2, startet nichts; Punkt 1 springt zurück.
- Tastatur: auf der letzten spielbaren Karte von Seite 1 blättert `→` auf Seite 2 und fokussiert deren erste spielbare Karte; `Enter` startet sie. `←` zurück auf Seite 1.
- Öffnen: mit `progress.lastMap` = 6. Karte zeigt die Kartenwahl Seite 2, diese Karte `.current`; Einstieg ohne Übergang (Transform sofort am Ziel).
- Handy 844x390 (`hasTouch`): Wischen dx -80 auf `.map-viewport` blättert auf Seite 2 und startet keine Karte; dx +80 zurück.
- Nur eine Seite (5 Karten per Attrappe entfernt): `.map-prev`, `.map-next`, `.map-dots` nicht sichtbar.
- `prefers-reduced-motion: reduce` (`page.emulateMedia`): berechnete `transition-duration` von `.map-track` = 0s.
- Endlos mit gespeichertem Lauf: Klick auf Karte setzt fort; `.map-run[data-run="new"]` 44 x 44 startet neu.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
