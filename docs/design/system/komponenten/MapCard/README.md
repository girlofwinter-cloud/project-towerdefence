# Kartenkarte

## Karte der Welten und Insel (B-381/B-382)

Beim Laden öffnet sich die Karte der Welten. Eine gemeinsame Holzleiste unter der Karte enthält Bedienknöpfe, Akt-Schalter, Fortschrittsschild und Hauptaktion. Beim Wechsel der Ebene bleibt dieselbe Leiste stehen. „Karte wählen“ öffnet eine spielbare Ortstafel.

- Knöpfe im kompakten Layout sind mindestens `size-touch-min` (44 px) hoch und breit. Die Leiste erhält bei wenig Breite zwei Zeilen à 44 px. Die Werkzeuge stehen oben, Akt-Schalter, Fortschrittsschild (36 px hoch) und Hauptaktion (15 px Schrift, 8 px seitlicher Innenabstand) unten.
- Das zweizeilige Layout gilt bei kompaktem Kartenlayout bis 640 px Breite und sonst bis 759 px. Hochformat bis 520 px Breite verwendet ebenfalls das kompakte Kartenlayout. Der Atlas zeigt seine Sonderinseln dann in zwei Zeilen unter der Szene, mit mindestens 44 px hohen Tippzielen und 4 px Abstand. Die Welt-Siegel rücken vom Kartenrand nach innen.

Bauvorlage: `docs/design/elemente/Start-Weltebenen.md`.

## Kartenblatt (B-253, früherer Startbildschirm)

Aufbau: Kopf `.start-head` · aufgeschlagenes Buch `.map-book` (links, in `.map-book-wrap`) + Reiterspalte `.map-tabs` (rechts, `role="tablist"`) · Fuß (nur Desktop). Bedienung in zwei Schritten: Reiter `.map-tab` (Klick, Tipp, ↑/↓) wählt eine Karte, auch gesperrte (`.locked`); der gewählte Reiter (`.current`) steckt 24 px im Buchrand. Der Goldknopf `.book-play` im Buch startet bzw. führt zum nächsten Schritt; Doppelklick auf einen offenen Reiter startet direkt.

**Klassen:** Seiten `.book-pages` (links Vorschau `.book-preview`/`.book-thumb`, `.book-desc`, `.book-facts`, Band `.book-ribbon`; rechts `.book-no`, `.book-name`, `.book-rating`, `.book-status`, Kasten `.book-next`, Ziele `.book-goals` bzw. Endlos-Leiste `.book-track`, `.book-act` mit `.book-play` und `.book-new`), Lesezeichen `.book-mark`.

**Tokens:** Papier `paper-a`, `paper-b`, `paper-fold`, `paper-text`, `paper-shade`; im Albtraum `nm-paper-a`, `nm-paper-b`, `nm-paper-fold`, `nm-paper-shade`; Haken `ok-green`; Maße `size-book` (820 x 570), `size-map-tab` (356 x 80), `size-play-h` (74), `size-book-preview` (356 x 240), Handy-Werte jeweils im Token.

Bauvorlage: `docs/design/elemente/Startbildschirm-Kartenblatt.md` (Desktop ab 1024 x 700, Handy quer).

## Kartenreihe (B-245, durch das Kartenblatt ersetzt)

Die Kartenkarte zeigt eine Karte auf dem Startbildschirm in der Kartenreihe: Vorschaubild, Name, Sterne (Albtraum: Abzeichen) und beste Welle. Ein Klick oder Tipp auf eine spielbare Karte startet sie.

**Wann:** nur auf dem Startbildschirm (`#start-screen`). `.map-row` mit Blätter-Pfeilen `.map-prev`/`.map-next` und `.map-viewport > .map-track`, darin je Seite eine `.map-page` mit höchstens 5 Karten (`SCREENS.pageSize`), waagerecht mittig, Lücke `space-tile` 16 (Handy quer 10); darunter Seitenpunkte `.map-dots`. Eine Karte je Eintrag in `MAPS`, Reihenfolge `MAP_ORDER`; heute 6 Karten = 2 Seiten. Nicht sichtbare Seiten sind `inert`. Nur eine Seite: Pfeile und Punkte ausgeblendet. Der Startbildschirm erscheint bei jedem Laden.

**Maße:** Karte `.map-card.plq` `size-map-card` 208 × 300 (Breite `min(208, (100vw - 240) / 5)`, Höhe `(Breite - 12) * 240 / 344 + 163`; Handy quer 136 × 176, siehe Token), Innenrand 6 oben/seitlich (Handy 4), Ecken `radius-banner` (Handy `radius-plaque`). Vorschau 344:240 cover (`size-map-thumb` 196 × 136, Handy 128 × 88; der gemalte Hintergrund der Karte, `src/screens.js`), Ecken `radius-thumb`, Rand `stroke-ui` `ink`. Name `map-name` 24/28 in `cream` mit Umriss (unter 1100 px 20/24, Handy 13 bis 16), Sterne 28 (unter 1100 px 24, Handy 16), Zeile `.map-best` 15/18 in `muted` (Handy 12/14, einzeilig), Normal-Desktop Albtraum-Pille 24 hoch. Pfeile rund `size-round-lg` 56 (Handy 44), `btn-a` → `btn-b` (Albtraum `nm-btn-a` → `night-card-b`). Punkte `size-page-dot` 14, aktiv `size-page-dot-active` 34 × 14, Tippziel 44. Endlos mit gespeichertem Lauf: runder Knopf `.map-run.new` 44 oben rechts auf der Vorschau.

**Zustände:** normal · Hover (brightness 1.08) · gewählt/fokussiert (`.current` = zuletzt gespielte bzw. per Pfeiltaste gewählte, `:focus-visible`; 6 px nach oben, `shadow-card-current`) · Klick, Tipp oder Enter startet sofort · ←/→ springt zur vorigen/nächsten spielbaren Karte über alle Seiten und blättert mit, ↑/↓ ohne Wirkung · Blättern per Pfeil, Punkt oder Wischen (`SCREENS.swipeMin` 40), Übergang `motion-page` 220 ms; Seitenwechsel startet nie eine Karte · gesperrt (Normal `disabled`, Albtraum/Endlos `aria-disabled`; Bild grau und dunkel, Name `map-locked`, Schloss 44, Handy 32, Zeile „Gewinne erst …“, „3 Sterne nötig“ bzw. „Normal-Sieg nötig“): Klick tut nichts · Albtraum: Stil-Schild auf der Vorschau, 3 Abzeichen statt Sternen, Hover/Fokus schreibt die Bedingungen in den Hinweis · reduced motion: kein Gleiten, kein Wachsen, kein Anheben-Übergang.

**Kontrast:** cream mit Umriss auf wood-b 7,0:1, auf night-card-b 12:1; muted auf wood-b 5,3:1; cream auf btn-b 5,7:1; map-locked auf wood-b 4,0:1 (gesperrt, zusätzlich Schloss und Text).

Bauvorlage: `docs/design/elemente/Startbildschirm-Kartenreihe.md` (vorher `Startbildschirm-Kartenauswahl-6.md`, Kartentisch, ersetzt).
