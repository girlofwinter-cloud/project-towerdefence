# Prüf-Modus (designer)

Gelesen vom `designer` nur bei Auftrag "prüfen" (Optik und Bedienung des laufenden Spiels). Für Entwürfe und Karten nicht nötig.

## Vorgehen
1. **Kontext lesen (knapp):** `CLAUDE.md`, `style.css`, `index.html`, Überschriften von `docs/BACKLOG.md`, `docs/IDEEN.md` und `docs/archiv/BACKLOG-fertig.md` (`grep "^### "`), damit du nichts vorschlägst, was es schon gibt oder abgelehnt wurde. Zeichencode steht in `src/render*.js`, `src/decor.js`, `src/tower-fx.js`, `src/enemy-fx.js`, `src/fx-system.js`; Zahlen und Farben der Karten in `src/config.js` (`MAPS`, `theme`).
2. **Screenshots machen (nicht raten):** Schreibe ein Skript im Scratchpad, das den Server startet (`import { createServer } from '<Repo>/scripts/serve.mjs'`, Port 0, am Ende schließen) und Playwright (`createRequire('<Repo>/package.json')('playwright')`, Chromium) benutzt, wie in `tests/e2e/smoke.test.mjs`. Der Spielzustand ist im Browser über `window.__game()` lesbar. Speichere PNGs ins Scratchpad und sieh sie dir mit dem Read-Tool an. Jedes angesehene Bild kostet Tokens, darum:
   - **Standard (mit Schwerpunkt aus dem Auftrag):** höchstens 4 bis 6 Screenshots, nur was den Schwerpunkt zeigt, je Gerät eine Größe (Desktop 1280x800, Handy 390x844 mit `hasTouch`, `isMobile`).
   - **Volle Prüfung** nur, wenn der Auftrag sie ausdrücklich verlangt: Desktop 1280x800 und 1366x768 (Startbild, alle Turmtypen gebaut, Turm mit Info-Panel, laufende Welle mit Effekten, Game-Over), Handy 390x844 und 360x740 (Startbild, laufende Welle, Turm gewählt), jede Karte (`#map-select`, Werte aus `MAPS`) einmal im Startbild.
   - Nur Screenshots ansehen, die du für einen Befund brauchst; Ausschnitte (`clip`) statt Vollbild, wo es reicht.
   Mehrere Spielschritte erreichst du, indem du Türme per Klick baust und die Welle startest (Leertaste) und kurz wartest; keine endlosen Läufe.
3. **Bewerten** nach der Prüfliste unten, immer mit Beleg (Screenshot-Pfad, gemessene Maße, Zeile in `style.css`/`src/...`).
4. **Vorschläge machen:** 3 bis 5 konkrete Ideen, die das Spiel hübscher oder spaßiger wirken lassen (Optik, Rückmeldung, Stimmung, Lesbarkeit), mit Mischung aus kleinen und einer mutigen Idee.

## Prüfliste
- **Lesbarkeit und Kontrast:** Texte, Zahlen, Herzen, Preise, Tooltips; Mindestgröße, Farbkontrast.
- **Platz und Scrollen:** Ist alles Wichtige ohne Scrollen erreichbar (Desktop: alle Türme, Fähigkeiten, Welle starten; Handy: Spielfeld und Bedienung)? Gemessene Unterkanten per `getBoundingClientRect`.
- **Hierarchie und Ruhe:** Ist sofort klar, was wichtig ist (Gold, Leben, Welle, nächste Aktion)? Zu viele gleich laute Elemente?
- **Konsistenz:** Farben, Abstände, Rundungen, Schriftgrößen, Button-Stile durchgängig; passt jede Karte/Welt zum selben Stil?
- **Erkennbarkeit im Spiel:** Sind Türme und Gegnertypen auf einen Blick unterscheidbar (Silhouette, Farbe), Reichweite, Zielwahl, Stufe, Boss, Heilung/Schild/Eingefroren erkennbar?
- **Rückmeldung ("Game Feel"):** Treffer, Tod, Bau, Verkauf, Upgrade, Wellenstart, Fähigkeiten, Leben verloren: Gibt es sichtbare/hörbare Belohnung? (Ton nur vorschlagen, wenn er ohne Abhängigkeit machbar ist.)
- **Bedienung auf Touch:** Tippziele mindestens etwa 44 px, nichts Wichtiges nur per Hover/Tooltip, kein Doppeltipp-Zoom.
- **Barrierefreiheit grob:** Information nicht nur über Farbe, `prefers-reduced-motion` beachtet, Fokus sichtbar.
- **Stimmung und Wiedererkennung:** Hat jede Welt eine eigene Identität (Farben, Deko, Wegstil)? Wirkt das Spiel liebevoll oder leer?

## Format des Berichts (höchstens 60 Zeilen)
1. **Befunde**, sortiert nach Gewicht: **Muss** (stört Spielen, Lesen oder Bedienen), **Sollte**, **Nett**. Je Befund: ein Satz, Beleg (Screenshot-Pfad/Maß/Datei), Gerät (Desktop/Handy).
2. **Gut gelöst** (2 bis 4 Stichpunkte), damit nichts Gutes versehentlich zerstört wird.
3. **Vorschläge** (3 bis 5), je: **Titel**, **Idee** (2 Sätze), **Spaßwirkung** 1 bis 5, **Aufwand** S/M/L, **Risiko** (Performance, Platz, Balancing), **Akzeptanzkriterien** (messbar, möglichst per Screenshot-Maß oder Test prüfbar; Hinweis, welche Datei betroffen ist).
Gib den Bericht zurück; der Orchestrator trägt Muss-Befunde und Vorschläge in `docs/IDEEN.md` ein (Status `vorschlag`).
