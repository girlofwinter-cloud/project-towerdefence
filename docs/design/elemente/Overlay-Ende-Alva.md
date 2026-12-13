# Overlay-Ende-Alva (B-329): Alva mit Sprachbox neben der Ergebniskarte (Sieg und Niederlage, Normal und Albtraum)
Fläche: https://claude.ai/artifact/1GLmUAJ8er4594yiwDiQq9 (Fall wählbar, Schalter Alva an/aus; Bilder = echtes Spiel mit `ende.css`). Backlog: B-329. Stand: main@f70c277.
Werte (1:1 übernehmen, Ordner `docs/design/export/einstieg/`): `ende.css`, `ende-texte.json`. Figuren `assets/alva/alva-{jubelnd,besorgt}.svg` (vorhanden, unverändert).
Index: Figur 2m, `UI-Sprachbox` (Box, Namensschild) und Ergebniskarte (`Overlay-Spielende`, `Albtraum-Sieg`) = vorhanden; neu nur die Anordnung (`ende.css`).

## Maße
Gemessen mit `getBoundingClientRect` (x,y Breite x Höhe). "N" = Normal, "A" = Albtraum.

| | 1280x800 | 1920x1080 | 844x390 | 667x375 |
|---|---|---|---|---|
| Box N | 128,512 440x128 | 371,691 594x173 | 8,266 208x116 | 8,251 208x116 |
| Box A | 58,512 440x128 | 301,691 594x173 | 8,266 208x116 | 8,251 208x116 |
| Figur N | 140,160 347x400 | 387,216 469x540 | 12,81 183x211 | 12,73 176x203 |
| Figur A | 70,160 347x400 | 317,216 469x540 | 12,98 166x191 | 12,98 151x174 |
| Karte N x / Breite | 612 / 520 (heute 380) | 1009 / 520 | 296 / 520 | 244 / 395 |
| Karte A x / Breite | 592 / 560 (heute 360) | 989 / 560 | 224 / 600 (wie heute) | 224 / 423 (wie heute) |

- Desktop: Alva-Spalte `--end-w` 440 x `--a` (Faktor wie beim Einstieg), Abstand zum Band 24. Spalte und Karte sind zusammen waagrecht mittig; die Karte wird nur per `translate` verschoben, Höhe und Inhalt bleiben. Figur mit Box senkrecht mittig. Unterkante der Figur 12 % ihrer Höhe unter der Box-Oberkante, Hände bleiben sichtbar.
- Handy quer: Spalte 208 links unten (8 px Rand), Text 15 px, höchstens 4 Zeilen.
  - Normal: Karte rechtsbündig, Breite `min(520px, 100vw - 272px)`.
  - Albtraum: Karte unverändert; Medaille 76x76 bei x 8, `.end-band-text` 132x76 daneben (x 88), darunter Alva. Die Strahlen schrumpfen auf 200.
- Fenster 1000 bis 1279 breit: Spalte schrumpft (bei 1024x700: N 304, A 268), Text skaliert mit. Unter 1000 breit und höher als 519: kein Alva, Overlay wie heute.

## Tokens
entfällt: keine neuen. Box, Namensschild, Schrift und Schatten kommen aus `einstieg.css` (`paper-a/b`, `ink`, `gold`, `wood-a/b`, `cream`).

## Formen/SVG
```html
<!-- letztes Kind von #overlay; ohne data-mode, ohne Knöpfe -->
<div class="alva alva-end">
  <img class="alva-fig" alt="Alva" src="assets/alva/alva-jubelnd.svg">
  <div class="alva-box"><span class="alva-name">Alva</span><p class="alva-text" aria-live="polite">…</p></div>
</div>
```
Dazu Klasse `has-alva` auf `#overlay`. `ende.css` komplett hinter die Alva- und Overlay-Regeln in `style.css` hängen. Einblenden wie im Einstieg (`alva-box`, `alva-fig`, reduced motion `alva-fade`), kommt aus den vorhandenen Regeln.

## Zustände
| Zustand | Bedingung | Sichtbar |
|---|---|---|
| Sieg | `status === 'won'`, Alva an | `jubelnd`, Text nach Regel unten |
| Niederlage | `status === 'lost'`, Alva an | `besorgt`, Text nach Regel unten |
| Alva aus | Schalter `td-alva` | weder `.has-alva` noch `.alva-end` im DOM: Overlay wie heute |
| Endlos | `mode === 'endless'` | wie "Alva aus" |
| Spiel läuft / Neustart | Overlay versteckt | `.alva-end` aus dem DOM entfernen, nicht nur verstecken: `body:has(.alva) #abilities` blendet sonst auf dem Handy die Fähigkeiten aus |
| Automatisierter Browser | `navigator.webdriver` ohne `?fuehrung`, Testseite | wie "Alva aus" (dieselbe Bedingung wie `TALK_ALLOWED` in `main.js`) |

Textwahl (einmal je Spielende festlegen, nicht je Frame):
- Sieg: Albtraum → `albtraum`; sonst kein Leben verloren (`!(state.track?.livesLost > 0)`) → `makellos`; sonst Leben <= 3 → `knapp`; sonst `state.kills % 2 ? normalB : normalA`.
- Niederlage: Albtraum → `albtraum`; sonst Boss durchgekommen → `boss`; sonst `wave <= max/3` → `frueh`, `wave > 2*max/3` → `spaet`, sonst `mitte` (`max = maxWavesFor(mapId)`).
- Die Drittel-Grenzen sind ein Vorschlag (die Textdatei nennt keine Zahlen). Für `boss` muss die Logik merken, ob ein Boss Leben gekostet hat; ohne diese Marke entfällt `boss` und es gilt der Wellenstand.

Barrierefreiheit: Text `ink` auf `paper-b` ca. 12:1; Alva hat kein eigenes Tippziel, der Fokus bleibt auf `#restart`.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/texts.js` | `END_TEXTS` aus `ende-texte.json` |
| neu in `src/alva-talk.js` | reine Funktion `endLine(state, …)` → `{ mood, text }` |
| `src/main.js` | im Overlay-Block: Element anlegen/entfernen, `has-alva` setzen (nach `ui.alvaOn`, `TALK_ALLOWED` bzw. `FORCE_TUTORIAL`) |
| `src/config.js` | Schwellen (knapp 3, Drittel) |
| `style.css` | `ende.css` |
| `src/game.js` | nur für `boss`: Marke beim Durchkommen (Spiel-Logik, Entscheidung Orchestrator/Mensch) |

IDs, die bleiben: `#overlay`, `#end-badge`, `.end-card`, `.end-band-text`, `#restart`, `#to-maps`, `#end-look`.

## Tests
- Bestehende e2e (`albtraum.test.mjs`: Medaille 200 bzw. Lage auf dem Handy) bleiben unverändert grün, weil Alva im automatisierten Browser aus ist.
- Neu `tests/tutorial.test.js` oder eigene Datei: `endLine` für jeden der 10 Textschlüssel.
- Neu in `tests/e2e/einstieg.test.mjs` (`?fuehrung`): Albtraum-Sieg bei 1280x800 und 667x375, keine Überschneidung von `.alva-box`/`.alva-fig` mit `.end-card`, `#end-ribbon-band`, `#end-badge`, `.end-band-text`.

## Messbare Abnahme
- Maße der Tabelle ±3 px bei allen vier Größen.
- Box, Figur und Namensschild überschneiden weder Karte, Band, Medaille noch Titel; alle liegen im Fenster; `#overlay` scrollt nicht.
- Alle Knöpfe mind. 44x44 und im Fenster.
- Jeder der 10 Texte passt in die Mindesthöhe der Box (128 / 173 / 116).
- Alva aus: Screenshot identisch mit dem Stand vor dem Einbau.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
