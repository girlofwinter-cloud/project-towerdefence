# Kartenkarte

Die Kartenkarte zeigt eine Karte auf dem Startbildschirm als Kachel im Kartentisch: Vorschaubild, Sterne, Name und beste Welle; die gewählte Karte steht groß in der Detailtafel daneben.

**Wann:** nur auf dem Startbildschirm (`#start-screen`). `.map-table` mit Raster `.map-cards` (Spalten ceil(n/2), mindestens 3, also 2 Reihen; Lücke `space-tile` 16, Handy 8) und Detailtafel `.map-detail` rechts (Lücke `space-section` 24, Handy 8). Eine Kachel je Eintrag in `MAPS`, Reihenfolge `MAP_ORDER`. Der Startbildschirm erscheint bei jedem Laden.

**Maße:** Kachel `.map-card.plq` `size-map-tile` 196 × 196 (4 Spalten 182; unter 1100 px 196/144; Handy quer Höhe `min(121, (100vh - 148) / 2)`, Breite + 20), Innenrand 6 (Handy 4), Ecken `radius-banner`. Vorschau 344:240 cover (`size-map-thumb` 184 × 128; im Spiel der gemalte Hintergrund der Karte, `src/screens.js`), Ecken `radius-thumb`, Rand `stroke-ui` `ink`; Sterne 18 auf einer `ink`-Pille unten mittig auf der Vorschau (Albtraum: 3 Mini-Abzeichen 20). Name `map-name` 22 in `cream` mit Umriss, Zeile `.map-best` 13 in `muted` (Handy aus). Tafel `size-map-detail` 400 × 408 (unter 1100: 360 × 384; Handy Restbreite, mind. 210), Ecken `radius-card`, Innenrand 12: Vorschau, Name 32, Sterne 28, Bestwert, Albtraum-Zeile, Knopf „Spielen“ 376 × 56 (`gold-btn-a` → `gold-btn-b`); Albtraum: Slots 44, Bedingung, „Albtraum spielen“ 376 × 56.

**Zustände:** normal · Hover (brightness 1.08) · gewählt (`.current`, `aria-pressed`, 6 px nach oben, `shadow-card-current`) · Klick wählt, Klick auf die gewählte Kachel, Enter oder „Spielen“ startet; Pfeile links/rechts und hoch/runter (um eine Reihe) · gesperrt (Normal `disabled`, Albtraum `aria-disabled`; Bild grau und dunkel, Name `map-locked`, Schloss 44 px, Zeile „Gewinne erst …“ bzw. „3 Sterne nötig“): wählbar zur Info, Tafel mit Knopf „Gesperrt“ (`darkwood-b`), nicht startbar · reduced motion: ohne Anheben-Übergang.

**Kontrast:** cream mit Umriss auf wood-b 7,0:1, auf night-card-b 12:1; map-locked auf wood-b 4,0:1 (gesperrt, zusätzlich Schloss und Text).

Bauvorlage: `docs/design/elemente/Startbildschirm-Kartenauswahl-6.md` (vorher `docs/design/elemente/Start-Kartenwahl.md`).
