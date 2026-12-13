# Overlay-Einstieg-Sprachbox (B-329): Alvas Sprachbox und die geführten drei Schritte auf der Wiese
Fläche: https://claude.ai/artifact/6Frkt6HCvBEGFn8wqBEzc4 (Main klickbar). Backlog: B-329. Stand: main@084c524.
Quelle der Werte (1:1 übernehmen, Ordner `docs/design/export/einstieg/`): `einstieg.css` (gesamtes CSS), `zeigepfeil.svg`, `einstieg-motion.json`, `einstieg-texte.json`.
Index: Sprachbox, Namensschild, Zeigepfeil, Zielwelle, Sperr-Optik = neu; Holzknopf `.wbtn`/`.wbtn-gold`, Plakette, Ringmenü, Wellenknopf, Geistturm (`ui.ringPreview`) = vorhanden.

## Maße
Zwei Lagen derselben Box: `fuehrung` (klein, Spiel läuft weiter, kein Weiter) und `gespraech` (groß, Spiel wartet).
Desktop-Faktor `--a = clamp(1px, min(.125vh, .078125vw), 1.35px)`, Handy quer (max-height 519,98) `--a = 1px`.

| Gemessen (x,y Breite x Höhe) | 1280x800 | 1920x1080 | 844x390 | 667x375 |
|---|---|---|---|---|
| Box fuehrung | 20,624 500x100 | 27,842 675x135 | 8,305 360x77 | 8,290 334x77 |
| Figur fuehrung | 32,360 261x300 | 43,486 352x405 | 12,154 149x172 | 12,145 143x165 |
| Überspringen | 378,603 125x44 | 560,821 125x44 | 251,278 106x44 | 225,263 106x44 |
| Box gespraech | 80,632 1120x152 | 204,871 1512x187 | 8,257 828x125 | 8,220 651x147 |
| Figur gespraech | 96,192 434x500 | 226,277 586x675 | 120,72 183x211 | 120,42 176x203 |

- Figur: `<img>` `alva-<ausdruck>.svg` unverändert, Seitenverhältnis 660/760, `z-index:-1` hinter der Box, Unterkante 12 % der Figurhöhe unter der Box-Oberkante (Hände bleiben sichtbar).
- Namensschild: über der Box-Oberkante (top -21 / -18), links = Figur-Einzug + 0,80 x Figurhöhe, -2 Grad, Höhe 38 / 32.
- Text: Desktop 20 x a, Zeilenhöhe 1,4; Handy 16 px, 1,35. Höchstens 200 Zeichen (bei 667x375 drei Zeilen).
- Weiter: rechts unten in der Box, 140x46 (Handy 120x44). Überspringen: oben rechts auf der Kante, 44 hoch. In `fuehrung` immer; in `gespraech` nur bei mehrseitigen Gesprächen und im Einstieg.
- z-index: Zielring 17, Box 18, Pfeil 19, Spielende-Overlay 20 bleibt darüber.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Box-Fläche | `paper-a` → `paper-b` | #f6e7c3 → #efdcae |
| Box-Rand, Ecken | `stroke-ui` `ink`, `radius-banner` (Handy `radius-plaque`) | 3px #2b1a10, 18 / 14 |
| Box-Innenring | 2 px `gold` | #f2c14e |
| Box-Schatten | hart, 0 6px 0 | rgba(30,15,5,.45) |
| Namensschild | `wood-a` → `wood-b`, Lilita 22 (Handy 18) `cream` mit `text-outline` | #a4672f → #7a4520 |
| Text | `font-body`, `ink` (auf paper-b ca. 12:1) | #2b1a10 |
| Weiter | `.wbtn .wbtn-gold` | gold-btn-a/-b |
| Überspringen | `ink`-Pille, `cream` Lilita 15 (13), 2 px `gold` außen (cream auf ink 15,1:1) | |
| Zielring | 4 px `hl`, innen und außen 3 px `ink` | #ffe266 |
- neu: `alva-figure-h` = 300 x a (fuehrung), 500 x a (gespraech), Handy 44vh bzw. 54vh; Figur-Einzug Handy gespraech 112 px (rechts neben dem HUD).

## Formen/SVG
`zeigepfeil.svg` (52x62, Handy 40x48), Spitze 6 px über dem Ziel. Handy quer beim Wellenknopf: Klasse `from-left` (90 Grad, Pfeil zeigt von links), damit Home und Auto-Start frei bleiben.
Markup (DOM in `#app`, Lage rein per CSS aus `einstieg.css`):
```html
<div class="alva" data-mode="fuehrung|gespraech">
  <img class="alva-fig" alt="Alva" src="…">
  <div class="alva-box"><span class="alva-name">Alva</span>
    <button class="alva-skip">Überspringen</button>
    <p class="alva-text" aria-live="polite">…</p>
    <div class="alva-actions"><button class="wbtn wbtn-gold alva-next">Weiter</button></div>
  </div>
</div>
```
`.alva-skip` ohne Klasse `wbtn` (eigener Stil). Die drei SVGs beim Start der Wiese vorladen; Ausdruckwechsel überblenden (0,15 s).

## Zustände (Ablauf)
Auslöser: Wiese, Normalmodus, Wiese noch nie gewonnen, Einstieg nicht erledigt/übersprungen. Zielkachel `[12, 5]` (Zahl nach `config.js`): am Weg, Ring und Box überdecken sie bei allen vier Größen nicht.

| Schritt | Ausdruck | Ziel | Erlaubt (außer Menü, Ton, Vollbild, Tempo, Pause, Überspringen) | Weiter durch |
|---|---|---|---|---|
| 1a | freundlich | Kachel 12,5: Zielring (Kreis, max(44 px; 1,35 Kacheln)), Geistturm Pfeilturm mit Reichweite (Deckkraft 0,85 statt 0,55), Pfeil bei Kachelmitte − 1,3 Kacheln | nur Kachel 12,5 (Trefferzone mind. 44 px) | Ring offen |
| 1b | freundlich | Ringknopf Pfeilturm | nur dieser Knopf, andere vier `tut-locked`; Daneben-Tippen schließt nicht | Turm steht |
| 2 | besorgt | `#start-wave` | nur Wellenknopf (auch Leertaste) | Welle läuft |
| Welle 1 | – | Alva, Pfeil, Ring weg | nichts bauen, keine Fähigkeiten | Welle zu Ende, 0,6 s Pause |
| 3a | freundlich | Turm auf 12,5 (Zielring, Pfeil) | nur diese Kachel | Turm-Ring offen |
| 3b | freundlich | `#upgrade` | nur Verbessern; `#target-mode`, `#sell`, `#ti-close` `tut-locked` | Stufe 2 |
| fertig | jubelnd | Gespräch, `Weiter` | – | Sperren weg, normales Spiel |

- Kein Willkommens-Dialog vor 1a: ein Tipp auf die Kachel, einer auf den Turm (unter 30 s ohne Lesen).
- Gesperrt (`.tut-locked`): grayscale .85, brightness .82, ohne Puls und Schatten. Kein Abdunkeln, keine Vignette, Spielfeld und Rand bleiben voll hell. Tipp auf Gesperrtes oder eine falsche Kachel: keine Meldung, das Ziel stupst einmal (0,4 s, Skala 1,25).
- Während `body.tut-aktiv`: `.ring-info`, `#message` und der B-313-Hinweis (`ui.towerHint`) aus; Handy quer `#abilities` ausgeblendet, solange `.alva` sichtbar ist.
- Auto-Start: im Einstieg immer aus, ohne die gespeicherte Wahl zu ändern und ohne den Knopf als „aus“ zu zeigen; danach Wahl wiederherstellen (ohne das startet Welle 2 in Schritt 3).
- Während laufender Wellen ist `.alva` nicht im DOM bzw. `display:none`.
- Überspringen (auch Taste Esc): alle Sperren und Marken sofort weg, als erledigt speichern.
- Tastatur: Fokus liegt auf dem Ziel (bei 1a Kachelcursor auf 12,5), Enter löst aus; `Weiter` per Enter/Leertaste, Leertaste startet dabei keine Welle.
- Neuladen mitten im Einstieg: beginnt bei 1a (neues Spiel).
- Reduced motion: nur Ein-/Ausblenden 0,15 s, Pfeil steht, keine Zielwelle, kein Stupsen (stattdessen nichts).
- Bewegung: Werte in `einstieg-motion.json` (Box 0,22 s nach 0,06 s aus 16 px; Figur 0,28 s aus -24 px; aus 0,18 s; Pfeil 9 px / 0,9 s; Welle 1,4 s bis 1,6).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| neu `src/tutorial.js` | Schrittfolge als reine Logik (Zustand, was erlaubt ist), in Node testbar |
| neu `src/texts.js` | Texte aus `einstieg-texte.json` |
| `src/main.js` | Verdrahtung: Box, Marken (Lage wie `placeRing`), Sperren an Klick, Taste, Ring |
| `src/config.js` | Zielkachel, Zeiten; `TOWER_HINT` bleibt |
| `src/render.js` | Geistturm auf der Zielkachel ohne offenes Ringmenü |
| `src/progress.js` | `tutorialDone` speichern und laden |
| `style.css` | `einstieg.css`; neue Variablen keine |
| `assets/` oder `docs/design/export/erzaehlerin/` | drei SVGs dort ausliefern, wo `serve.mjs` und Deploy sie erreichen (Deploy prüfen) |

IDs, die bleiben: `#start-wave`, `#shop .tower-btn[data-type]`, `#upgrade`, `#target-mode`, `#sell`, `#ti-close`.

## Tests
- Fast alle e2e starten die Wiese mit leerem Speicher und würden durch die Sperren brechen. Vorschlag nach dem Muster `?vollbild` (main.js:799): bei `navigator.webdriver` ist der Einstieg aus, außer mit `?fuehrung`; Testseite ebenfalls aus. Dann bleiben die Tests unverändert (auch `erststart.test.mjs`, B-313).
- Neu `tests/tutorial.test.js`: Schrittfolge, erlaubte Aktionen je Schritt, Überspringen, gewonnene Wiese ohne Einstieg, Auto-Start-Wahl bleibt.
- Neu `tests/e2e/einstieg.test.mjs` (`?fuehrung`): 1a bis fertig bei 1280x800 und 844x390, Konsole ohne Fehler.

## Messbare Abnahme
- Maße der Tabelle ±2 px (`getBoundingClientRect`) bei allen vier Größen.
- In keinem Schritt überschneiden Box, Figur, Namensschild oder Überspringen das Ziel-Rechteck (im Entwurf bei allen vier Größen geprüft).
- Vom sichtbaren Spielfeld bis zum gebauten Turm genau 2 Tipps.
- Während `waveActive` im Einstieg ist keine `.alva` sichtbar.
- Jedes Tippziel mind. 44x44; kein Scrollen bei 844x390 und 667x375.
- Gold nach Welle 1 reicht: 95 Rest + Welle = mind. 134, Ausbau kostet 41 (im Browser gemessen).
- `npm test` und `npm run test:e2e` grün.
