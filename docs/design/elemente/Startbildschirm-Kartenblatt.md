# Startbildschirm-Kartenblatt (C5d): Kartenwahl als aufgeschlagenes Buch mit Kartenreitern; Reiter wählt, „Spielen“ im Buch startet
Fläche: Entwurf `canvas-kartentisch/project/Kartenblatt.dc.html` („Kartenblatt – fertig“, 14 Bildschirme) und `KartenblattMehr.dc.html` („Kartenblatt – mehr Karten“). Keine Fläche in der Bauteil-Bibliothek. Backlog: B-neu (vergibt der Orchestrator). Stand: main@3fb9410.

Ersetzt als Ziel `Startbildschirm-Kartenreihe.md` (B-245). Entfällt: Kartenreihe mit 5 Karten je Seite, Blätter-Pfeile links/rechts, Seitenpunkte, Wischen, „Klick startet sofort“, `.nm-learn`, `.nm-teaser` (ihr Inhalt wandert ins Buch). Kopf `.start-head` bleibt (ohne `.start-sub`), Fuß bleibt.
Bedienung: **zwei Schritte.** Reiter (Klick, Tipp, ↑/↓) wählt eine Karte, auch eine gesperrte; das Buch zeigt sie. Der Goldknopf im Buch startet bzw. führt zum nächsten Schritt. Doppelklick/Doppeltipp auf einen offenen Reiter startet direkt (Abkürzung für Kenner).

## Maße
Aufbau: Kopf · Buch (links) + Reiterspalte (rechts) · Fuß (nur Desktop).

### Desktop 1280x800 (gilt ab 1024 x 700; 1366x768: alles 32 px höher gerückt, Buch 538 hoch, Reiter 76)
| Teil | Lage/Maß (CSS-px) |
|---|---|
| Kopf `.start-head` | 1200 x 80, x 40, y 24 (wie heute). Inhalt: Fahne 40 x 48 · Titel `start-title` 32 px (flex 1) · Umschalter 3 x 150 x 48 (Rand 4) · Zähler 48 hoch. `.start-sub` aus |
| Buchdeckel `.book` | x 40, y 124, 820 x 570, Innenrand 10 |
| Seiten `.book-pages` | 794 x 544 (Rand 3); linke Seite `.page-l` / rechte `.page-r` je 50 % |
| linke Seite | Innenrand 18 20 18 18 (oben rechts unten links). Vorschau 356 x 240 (`radius-thumb`, `rotate(-1deg)`, 2 Klebestreifen 46 x 16 an den oberen Ecken), Beschreibung 15/21 (`body`), Abstand 20; Merkmale 3 Zeilen 14/22 fett, Lücke 10, Abstand 16; Band `.book-ribbon` 58 hoch unten (`margin-top: auto`) |
| rechte Seite | Innenrand 16 20 18 24. „Karte n von m“ 13 fett, Großschrift · Name `display` 42/46 · Bewertung 132 x 40 (3 Sterne bzw. 3 Medaillen à 40) · Status 16/20 fett · Kasten „Als Nächstes“ (Abstand 20, Innenrand 10 14, 17/22, Nebenzeile 14/19) · Ziele (Abstand 20, Überschrift `display` 18, 3 Zeilen 32 hoch) bzw. Endlos-Leiste 74 hoch · Goldknopf unten (`margin-top: auto`) |
| Goldknopf `.book-play` | 356 x 74, `radius-banner`, Schrift `display` 30, Symbol 24 x 26. Endlos mit Lauf: darunter `.book-new` 356 x 48, Lücke 10 |
| Lesezeichen `.book-mark` | rechte Seite, rechts 26, oben -3, 30 x 74, unten V-Kerbe (`clip-path: polygon(0 0,100% 0,100% 100%,50% 78%,0 100%)`) |
| Reiterspalte `.map-tabs` | x 884, y 124, 356 x 570 |
| Reiter `.map-tab` | 356 x 80, Lücke 18 (6 Reiter = 570), Ecken `0 16 16 0`, Innenrand 0 12 0 8, Lücke 12. Miniatur 104 x 70 (`radius-thumb` 8), Name `map-name` 21/24, Nebenzeile 13/16 `muted`, Bewertung 62 x 19 rechts |
| Reiter gewählt | `margin-left: -24px`, Breite 380, Innenrand links 32: steckt am Buchdeckel (x 860) |
| Fuß | y 718–770: „Aussehen“ 196 x 52 · Hinweis `hint` · Hilfe/Ton/Vollbild rund 48 (`size-round`), Lücke 8 |

### Handy quer 844x390 (`@media (orientation: landscape) and (max-height: 519.98px)`, ab 740 px Breite)
| Teil | Lage/Maß |
|---|---|
| Kopf | x 8, y 8, 828 x 56. Titel 22 px (nie abschneiden: `white-space: nowrap`, `flex: 1`, `min-width: max-content`), Umschalter Normal 84 / Albtraum 98 / Endlos 48 („∞“, `aria-label` „Endlos“) x 44, Rand 3; Zähler 44 hoch; Aussehen, Ton, Vollbild rund 44 im Kopf (Fuß entfällt) |
| Buch | x 8, y 72, 700 x 310, Innenrand 6; zwei Seiten à 341 |
| linke Seite | Innenrand 8 10 8 9. Vorschau 322 x 150 · Beschreibung 12/15 höchstens 2 Zeilen (`line-clamp: 2`) · 2 Merkmal-Chips 11 px · Band 46 hoch unten (Knopf 40 hoch in 46er Tippziel) |
| rechte Seite | Innenrand 8 10 8 14. „Karte n von m“ aus · Name 24/28 · Bewertung 72 x 22 + Status 12 in einer Zeile · Kasten 13/16 (Nebenzeile 11) · Ziele 3 Zeilen 12/17 ohne Überschrift · Goldknopf volle Breite x 52 (`radius-plaque`, 21 px) |
| Reiterspalte | x 720, y 72, 116 x 310; Reiter 116 x 46, Lücke 6: nur Miniatur 68 x 38 + Bewertung senkrecht 13 x 42, kein Name (steht im `aria-label`) |
| Reiter gewählt | `margin-left: -12px`, Breite 128 |
| Endlos-Knöpfe | in einer Reihe: „Weiter (N)“ flex 1 x 52, „Neu“ 84 x 52, Lücke 8 |

### Handy quer 667x375 (und alles unter 740 px Breite)
- Kopf 651 x 56, Zähler aus (passt nicht neben Titel + Umschalter + 3 runde Knöpfe).
- Buch einseitig: x 8, y 72, 523 x 295; Seite als Raster `grid-template-columns: 196px 1fr`, Bereiche `"pv name" "pv rs" "pv desc" "next next" "goals goals" "act act"`, Innenrand 10 12 10 20 (Falz links 14 px Verlauf).
- Vorschau 196 x 118; Kasten einzeilig (Nebenzeile aus, ellipsis); Ziele als Chips 22 hoch („Sieg“, „5 Leben“, „0 verloren“ bzw. „Bronze“, „Silber“, „Gold“); Merkmale, Band, „Karte n von m“ aus.
- Reiterspalte x 543, y 72, 116 x 295: Reiter 116 x 44, Lücke 6.
- 740x360: wie 667, Reiter 44, Lücke 4.

### Mehr als 6 Karten (Regel: Variante 1, vom Menschen gewählt 29.11.2026)
- Bis 6 Karten: alle Reiter, keine Leisten (Maße oben).
- Ab 7 Karten: oben und unten je eine Blätterleiste `.tabs-up` / `.tabs-down` (Desktop 356 x 44, `radius-pill-l`; Handy 116 x 44, `radius-plaque`), dazwischen ein Fenster mit `overflow-y: auto; scroll-snap-type: y mandatory`. Je Fenster: Desktop 5 Reiter (80, Lücke 18), Handy 4 Reiter (46/44, Lücke 6). Tokens: `size-tabs-bar`, `size-tabs-window`, `size-tabs-new`.
- Leiste blättert um eine Fensterlänge, Ende geklemmt (`off = clamp(k * per, 0, n - per)`); Text Desktop „Karten 1–5“ / „Karten 6–10“, am Ende „Anfang“/„Ende“ und `disabled`; Handy nur „1–4“, „9–10“. Mausrad und Wischen scrollen nativ (snap).
- Öffnen und Wahl per ↑/↓: gewählter Reiter wird per `scrollIntoView({block:'nearest'})` ins Fenster geholt.
- Liegt eine neu freigeschaltete, ungespielte Karte unterhalb des Fensters: Marke „neu“ (gold, 13 px) an `.tabs-down`.
- Verworfen (29.11.2026), nur zur Info – Variante 2: erster Reiter „Alle n Karten“ schlägt im Buch ein Inhaltsverzeichnis auf (2 Seiten à 5 Zeilen: Nummer, Miniatur 84 x 56, Name, Punktlinie, Sterne bzw. „nach …“); die Spalte zeigt die Fünfergruppe der gewählten Karte.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Buchdeckel | `wood-a` → `wood-b` (Albtraum `night-card-a` → `night-card-b`), Rand `stroke-ui` `ink`, Ecken `radius-plaque` | #a4672f → #7a4520, 3px, 14px |
| Buchschatten | `0 8px 0 rgba(30,15,5,.4)`; Albtraum dazu `0 0 30px rgba(255,90,42,.25)` | |
| Seiten | `paper-a` · `paper-b` · Falz `paper-fold` (Verlauf 0 / 46 / 50 / 54 / 100 %), Rand `stroke-ui`, Seitenstapel `4px 4px 0 -1px paper-fold` | neu |
| Seiten Albtraum | `nm-paper-a` · `nm-paper-b` · `nm-paper-fold` | neu |
| Text auf Papier | Name `ink`, Fließtext `paper-text`; Albtraum Name `cream`, Text `muted` | #2b1a10, #5a3a22 |
| Kasten „Als Nächstes“ | Fläche `paper-shade` (Albtraum `nm-paper-shade`), Strich links 6 `hl`, Überschrift `wood-b` (Albtraum `gold-light`), Ecken `radius-thumb` | |
| Goldknopf | `gold-btn-a` → `gold-btn-b`, Text `ink`, Schatten `shadow-gold` + Bereit-Puls wie `shadow-gold-ready`; Albtraum zusätzlich `0 0 26px rgba(255,90,42,.55)` | |
| Zweitknopf („Neuer Lauf“) | `wood-btn` → `wood-b`, Text `cream`, `shadow-round` | |
| Band links | Normal: `nm-btn-a` → `night-card-b` (lockt in den Albtraum); Albtraum: `wood-a` → `wood-b`; Endlos: `wood-a` → `wood-b` mit 3 Medaillen 22 | |
| Lesezeichen | Normal `flag-red`, Albtraum `nm-btn-a`, Endlos `gold-btn-b` | |
| Reiter | wie Kartenkarte: `wood-a` → `wood-b` waagerecht (Albtraum `night-card-*`); gewählt `wood-btn` → `wood-b` + `shadow-card-current` (Albtraum `nm-btn-a` → `night-card-b` + Glut wie heute) | |
| Reiter gesperrt | Miniatur `grayscale(1) brightness(.45)` + Schloss 28 (Handy 20), Name `map-locked`, Bewertung aus | |
| Sterne / Medaillen | `gold` / `star-empty`; Medaillen `badge-bronze-*`, `badge-silver-*`, `gold-light`/`gold-btn-b`, offen gestrichelt `map-locked` | |
| Haken der Ziele | neu `ok-green` = `map-meadow-3` (#3f7a35); Albtraum `gold-light` | 3,8:1 (Grafik) |
| Endlos-Leiste | Rand `stroke-ui`, Fläche `paper-shade`, Füllung `gold-btn-a` → `gold-btn-b`, Marken bei 25/50/75 (Medaille 26, Handy 18) | |
| Blätterleisten | wie runder Knopf: `btn-a` → `btn-b` radial, `shadow-round`, Zeichen Winkel `cream` über `ink` | |
- neu: `paper-a` = #f6e7c3, `paper-b` = #efdcae, `paper-fold` = #c9a86c (Buchseiten, Falz); `paper-text` = #5a3a22 (Text auf Papier, 7,5:1 auf paper-b); `paper-shade` = rgba(43,26,16,.08) (Kasten, Chips auf Papier).
- neu: `nm-paper-a` = #3b2f4a, `nm-paper-b` = #33283f, `nm-paper-fold` = #1a1420, `nm-paper-shade` = rgba(255,243,210,.08) (Buch im Albtraum).
- neu: `ok-green` = #3f7a35 (Wert von `map-meadow-3`), Haken „erreicht“.
- neu: `size-book` = 820 x 570 (Desktop; Handy 844: 700 x 310, 667: 523 x 295); `size-map-tab` = 356 x 80 (Handy 116 x 46 bzw. 44); `size-play-h` = 74 (Handy 52); `size-book-preview` = 356 x 240 (Handy 322 x 150, 196 x 118).
- streichen (wenn Kartenreihe entfällt): `size-round-lg`, `size-page-dot`, `size-page-dot-active`, `motion-page`, `size-map-card`, `size-map-thumb`; `space-tile` Zweck auf „Lücke der Reiter“ ändern (18 / 6).

## Formen/SVG
```html
<div class="map-book" data-mode="normal">              <!-- ersetzt .map-row, .map-dots, .nm-learn, .nm-teaser -->
  <div class="book-pages">
    <section class="page-l">
      <div class="book-thumb"><canvas class="map-thumb"></canvas><span class="tape a"></span><span class="tape b"></span><!-- LOCK_SVG wenn gesperrt --></div>
      <p class="book-desc">…</p><ul class="book-facts"><li>…</li></ul>
      <div class="book-ribbon"><span>Albtraum offen auf 6 Karten</span><button type="button" class="wbtn" data-mode-to="nightmare">Umschalten</button></div>
    </section>
    <section class="page-r">
      <span class="book-mark" aria-hidden="true"></span><p class="book-no">Karte 6 von 6</p>
      <h2 class="book-name">Nachtfriedhof</h2>
      <div class="book-rating"><!-- starSvg(…, 40) x 3 bzw. badgeSvg(40, tier) x 3 --><span class="book-status">Beste Welle 20 / 20 · alle 3 Sterne</span></div>
      <div class="book-next"><b>Als Nächstes:</b> <span>Albtraum-Bronze holen</span><span class="ns">Welle 20 im Albtraum schaffen.</span></div>
      <ul class="book-goals">…</ul>                     <!-- Endlos: <div class="book-track"> -->
      <div class="book-act"><button type="button" class="book-play">Spielen</button></div>
    </section>
  </div>
</div>
<div class="map-tabs" role="listbox" aria-label="Karten">  <!-- bei > 6: .tabs-up, .tabs-window, .tabs-down -->
  <button type="button" class="map-tab plq" role="option" aria-selected="true" data-map="graveyard" aria-label="Nachtfriedhof, Beste Welle 20 / 20, 3 Sterne">…</button>
</div>
```
Symbole (24er Box): Spielen `M3 2 L18 11 L3 20Z` (Füllung `currentColor`, Rand `ink` 2); Weiter-Pfeil `M2 11 H16 M10 4 L17 11 L10 18` (Strich 3,5, rund); Haken `M3 10 L8 15 L17 4` (Strich 3,5); Merkmal-Fähnchen `M6 3 V20` + `M7 4 L18 8 L7 12Z` (`flag-red`). Schloss: `LOCK_SVG` (`src/screens.js` Z. 191). Medaille klein (20er Box): Band `M5 1 L8 8 L12 8 L15 1Z` `flag-red`, Kreis r 6,5 Fläche Stufe-b, innen r 3 Stufe-a; groß weiter `badgeSvg`.
```css
.map-book { position: relative; flex: none; width: 820px; height: 570px; padding: 10px; box-sizing: border-box; border: 3px solid var(--ink); border-radius: var(--radius-plaque);
  background: linear-gradient(var(--wood-a), var(--wood-b)); box-shadow: inset 0 2px 0 rgba(255,220,160,.45), 0 8px 0 rgba(30,15,5,.4); }
.book-pages { position: relative; height: 100%; border: 3px solid var(--ink); border-radius: 8px; color: var(--paper-text);
  background: linear-gradient(90deg, var(--paper-a) 0%, var(--paper-b) 46%, var(--paper-fold) 50%, var(--paper-b) 54%, var(--paper-a) 100%);
  box-shadow: 4px 4px 0 -1px var(--paper-fold), inset 0 0 0 4px rgba(164,103,47,.18); }
.page-l, .page-r { position: absolute; top: 0; bottom: 0; width: 50%; box-sizing: border-box; display: flex; flex-direction: column; }
.page-l { left: 0; padding: 18px 20px 18px 18px; } .page-r { left: 50%; padding: 16px 20px 18px 24px; }
.book-ribbon, .book-act { margin-top: auto; }
.map-tab.current { margin-left: -24px; width: 380px; padding-left: 32px; box-shadow: var(--shadow-card-current); }
@media (prefers-reduced-motion: reduce) { .book-play { animation: none; } .map-tab, .book-pages > * { transition: none; } }
```
Lage im Startbild: Buch und Spalte stehen in einem neuen Rahmen `.start-body` (1200 breit, mittig wie `.start-head`, `display: flex; gap: 24px`); die px-Lagen oben gelten bei 1280 Breite.
Vorschau: `paintThumb(cv, id, { night })` (`src/screens.js` Z. 210) auf ein Canvas 356 x 240 (Handy kleiner, gleiches Verhältnis `cover`). „Vorschau lebt“ (B-244, laufende Gegner) ist eine eigene spätere Aufgabe; bis dahin Standbild ohne Chip.

## Zustände
- Normal, offen, gewonnen: Sterne, Status „Beste Welle B / 20 · alle 3 Sterne“ bzw. „· n von 3 Sternen“, Kasten nach Sternen: 0 „Welle 20 schaffen / Ein Sieg öffnet <nächste>“, 1 „2. Stern: mit 5 Leben gewinnen“, 2 „3. Stern: ohne Lebensverlust / Öffnet den Albtraum“, 3 „Albtraum-Bronze holen“. Ziele: 3 Zeilen (Welle 20 schaffen; mit mindestens 5 von 10 Leben; ohne ein Leben zu verlieren, aus `STAR_LIVES_SHARE`), erreicht mit Haken, offen blasser. Goldknopf „Spielen“.
- Normal, gesperrt (`!isUnlocked`): Reiter wählbar, Vorschau grau + Schloss 72 (Handy 48/40), Name mit Schloss 34, Sterne leer, Status „Noch gesperrt“, Kasten „So öffnest du sie: Gewinne <Vorgänger> / Dort ist deine beste Welle x / 20.“, Hinweis kursiv 13 „Spielen geht nach dem Sieg auf <Vorgänger>.“, Goldknopf „→ Zu <Vorgänger>“ wählt den Vorgänger (startet nicht).
- Albtraum offen: Buch und Reiter nachtfarben, 3 Medaillen, Status „Beste Welle x / 20 · Silber erreicht“, Kasten nächste Stufe („Gold-Abzeichen / Ohne Lebensverlust und ohne Frostturm.“, `badgeConditions`), Ziele = 3 Abzeichen mit Bedingung (ersetzt Hover-Hinweis `showBadgeHint`, damit auf Touch lesbar). Goldknopf „Albtraum spielen“ mit Glut.
- Albtraum gesperrt (`!isNightmareUnlocked`): wie Normal gesperrt; Status „Albtraum gesperrt“, Kasten „So öffnest du ihn: 3 Sterne im Normalmodus / Du hast n von 3 Sternen auf <Karte>.“ (`NM_NEED`), Goldknopf „→ Zu Normal wechseln“ (Modus Normal, Karte bleibt gewählt).
- Endlos offen: Medaillen der Meilensteine, Status „Rekord Welle N · Bronze“, Kasten „Silber-Abzeichen bei Welle 50 / Noch k Wellen über deinem Rekord.“ (`nextEndlessMilestone`), Leiste 0–75 mit Marken 25/50/75. Mit gespeichertem Lauf: „Fortsetzen (Welle N)“ + „Neuer Lauf“ (Handy „Weiter (N)“ + „Neu“); ohne: „Endlos starten“. Reiter-Nebenzeile „Rekord Welle N“ / „Noch nicht gespielt“.
- Endlos gesperrt (`!endlessUnlocked`): Nebenzeile und Kasten „Erst Normal gewinnen“ (ersetzt `ENDLESS_LOCKED_SHORT`), Goldknopf „→ Zu Normal wechseln“.
- Band links: Normal „Albtraum offen auf n Karten · Umschalten“ (n = 0: „Albtraum öffnet mit 3 Sternen“, ohne Knopf); Albtraum „Endlos offen auf n Karten · Umschalten“; Endlos „Meilensteine 25 · 50 · 75“ mit Medaillen.
- Reiter: normal, Hover `brightness(1.08)`, gewählt (Ring `hl` 4 + steckt im Buch, `aria-selected`), Fokus = gewählt, gesperrt (grau, Schloss, wählbar). Moduswechsel behält die gewählte Karte; Hintergrund blendet .45 s wie heute.
- Tastatur: ↑/↓ wählt vorigen/nächsten Reiter (auch gesperrte), Enter/Leertaste löst den Goldknopf aus, ←/→ wechselt den Modus, Tab: Kopf, Buch-Knöpfe, Reiter. Öffnen: gewählt = `currentMap()`.
- Wechsel der gewählten Karte: Buchinhalt blendet 120 ms (opacity), reduced motion sofort. Goldknopf Bereit-Puls 2,4 s, reduced motion aus.
- Barrierefreiheit: Gewählt = Ring + Versatz, gesperrt = Schloss + Text, Sterne/Medaillen zusätzlich als Status-Text; Tippziele ≥ 44 (Reiter 46/44, Knöpfe 44–74). Kontrast: `paper-text` auf `paper-b` 7,5:1, `ink` auf `paper-b` 12,3:1, `wood-b` auf Kasten 5,2:1, `muted` auf `nm-paper-b` 9,4:1, `cream` auf `nm-paper-a` 11,2:1, `ink` auf `gold-btn-b` 6,2:1, `cream` auf `wood-b` 7,0:1, `map-locked` auf `wood-b` 4,0:1 (Name 21 groß, plus Schloss).

### Aus der Kartenreihe wiederverwendet
`mapCards`, `endlessCards`, `nightmareCardInfo`, `badgeSlots`, `badgeConditions`, `starSvg`, `badgeSvg`, `LOCK_SVG`, `paintThumb`/`thumbFor`, `startHeadView`, `starCounterText`/`badgeCounterText`/`endlessCounterText`, `moveFocus` (jetzt ↑/↓), Modus-Umschalter `.start-mode`, Kopf, Fuß, Hintergründe (Tag/Albtraum), Seitenlogik `pageCount`/`pageOf` mit `SCREENS.pageSize` für die Blätterleisten (Wert je Gerät: neu `SCREENS.tabsPerPage = { desktop: 5, phone: 4 }`, `SCREENS.tabsMax = 6`). Entfallen: `swipeDir`, `swipeMin`, `cardTap` 'start' (wird 'select'), Punkte, `.map-track`.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `index.html` | Z. 207–218 (`.map-row`, `.map-dots`, `.nm-learn`, `.nm-teaser`) durch `.map-book` + `.map-tabs` ersetzen; `.start-hint` Text „Reiter wählt die Karte, „Spielen“ startet“; `.start-keys` „↑ ↓ Karte · ← → Modus · Enter spielen“ |
| `style.css` | Kartenreihe-Regeln (B-245) durch Buch/Reiter ersetzen; Handy-Blöcke 844/667 neu; Tokens oben als `--paper-*` usw. |
| `src/screens.js` | neu rein und testbar: `bookView(card, view, progress)` → { name, status, next, nextSub, goals[], primary{kind:'play'\|'goto'\|'mode', text, short, target}, second?, ribbon }; `tabView(card, view)`; `tabWindow(n, sel, per)` → { off, up, down }; `MAP_INFO` (Beschreibung, 2 Merkmale je Karte); `mountStartScreen`: Reiter wählt, Goldknopf, ↑/↓, Doppelklick |
| `src/config.js` | `SCREENS.tabsPerPage`, `SCREENS.tabsMax`; `pageSize`/`swipeMin` streichen |
| `docs/design/system/TOKENS.md`, `komponenten/MapCard/README.md` | neue Tokens, Komponente „Kartenblatt“; `Startbildschirm-Kartenreihe.md` als ersetzt markieren |
IDs/Klassen, die bleiben müssen: `#start-screen`, `.start-mode`, `.badge-count`, `.start-hint`, `#map-select` (Testmodus), `.map-lock`, `.map-style`, `[data-map]` (jetzt an `.map-tab`), `.current` (gewählter Reiter), `.map-run[data-run="new"]` (jetzt `.book-new`, Attribut behalten).

## Tests
- Bleiben grün: `kosmetik.test.mjs`, `handy.test.mjs` B-137 (Spielfeld).
- Ändern (Eingabe/Layout, entscheidet der Mensch; Grund: Kartenreihe wird ersetzt, ein Klick startet nicht mehr):
  - `tests/e2e/screens.test.mjs` alle „B-245 …“ (Z. 141, 157, 183, 211, 235, 261, 292, 319) und „C5/B-245 Start …“ (Z. 43), „C5 Start: Tastatur“ (Z. 73) → durch die Abnahme unten ersetzen.
  - `menue-knopf.test.mjs`, `albtraum.test.mjs`, `endlos.test.mjs`, `tests/e2e/tile.mjs`: statt Klick auf `.map-card` erst `.map-tab[data-map]`, dann `.book-play`.
  - `tests/screens.test.js`: `cardTap`, `swipeDir`, Seiten-Tests anpassen.
- Neu `tests/screens.test.js`: `bookView` für alle 6 Fälle (Normal offen 0–3 Sterne, Normal gesperrt → primary.kind 'goto' auf Vorgänger, Albtraum offen/gesperrt → 'mode', Endlos mit/ohne Lauf → Texte „Fortsetzen (Welle 31)“/„Weiter (31)“, Endlos gesperrt „Erst Normal gewinnen“); `tabWindow` (6 → kein Fenster; 10, per 5, sel 7 → off 5; per 4, sel 9 → off 6; down.neu).
- Neu e2e: Maße und Bedienung aus der Abnahme; 10 Karten per Attrappe wie `fakeEight`.

## Messbare Abnahme
- 1280x800: `.map-book` 820 x 570 bei x 40, y 124 (±1); 6 `.map-tab` je 356 x 80, Lücke 18, gewählter x 860 und 380 breit; `.book-play` 356 x 74, Unterkante ≤ 680; kein Element der Seiten ragt über `.book-pages` hinaus; `#start-screen` scrollHeight ≤ 800. 1366x768 dasselbe ohne Scrollen.
- `.book-play` ist das einzige Element mit Goldverlauf außerhalb des Umschalters (berechneter `background-image` enthält `rgb(255, 212, 90)` nur dort).
- 844x390: Titel `scrollWidth ≤ clientWidth`; Reiter 116 x 46 (gewählter 128), Buch 700 x 310, `.book-play` Höhe 52 und ganz im Fenster; scrollWidth ≤ 844, scrollHeight ≤ 390; alle Knöpfe ≥ 44 x 44.
- 667x375 und 740x360: Buch einseitig (`.page-r` hat keine eigene Fläche, Grid), Titel nicht abgeschnitten, Zähler unsichtbar, kein Scrollen, Reiter ≥ 44 hoch.
- Bedienung: Klick auf `.map-tab[data-map="ice"]` startet nicht, setzt `.current` und `.book-name` = „Eiswelt“; Klick auf `.book-play` startet (`__game().mapId` = 'ice'). Gesperrte Karte: `.book-play` Text „Zu …“, Klick wählt den Vorgänger, Startbild bleibt offen. Albtraum gesperrt: Klick → Modus Normal, gleiche Karte gewählt. Doppelklick auf offenen Reiter startet.
- Tastatur: ↓ wählt nächsten Reiter, Enter startet; → wechselt zu Albtraum.
- Endlos mit Lauf: `.book-play` „Fortsetzen (Welle N)“ setzt fort, `.book-new` startet neu; Handy-Text „Weiter (N)“ / „Neu“.
- 10 Karten (Attrappe): `.tabs-up`/`.tabs-down` sichtbar, 5 (Handy 4) Reiter im Fenster, Klick `.tabs-down` zeigt 6–10, gewählte 8. Karte beim Öffnen sichtbar; 6 Karten: Leisten unsichtbar.
- `prefers-reduced-motion: reduce`: `.book-play` `animation-name` none.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
