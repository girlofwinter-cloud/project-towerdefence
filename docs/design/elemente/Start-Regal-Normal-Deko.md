# Start-Regal-Normal-Deko (B-285): warmes Gegenstück zur Albtraum-Stimmung im Normal-Regal: Kleinkram in den Buchlücken, Messing und Goldprägung an den Büchern, Holzmaserung am Brett, warmer Lichtstrahl mit Lichtfleck und Staub
Fläche: Claude Design „Normal-Regal hübscher“ #Main (A Desktop), #A-Quer. Backlog: B-285. Stand: agent/buch-oeffnen@e17b934. Entscheidung Mensch 05.12.: Variante A, Lücke 2 = Sanduhr, dazu Lichtstrahl/Lichtfleck/Staub (unten, nicht auf der Fläche gezeichnet).

## Maße
Alle Werte aus `shelfLayout`/`shelfMood` (`src/screens.js` 485/559, `src/config.js` 1232). Größen D = 1280x800, Q = 844x390, K = 667x375. Nur Normalmodus (`view.mode !== 'nightmare'`); Albtraum bleibt unverändert.

| Teil | D | Q | K | Lage |
|---|---|---|---|---|
| Öllampe (Lücke 1) | 26 × 46 | 14 × 26 | 12 × 22 | x-Mitte = Mitte Lücke 1 (wie Kerze: D 461, Q 302, K 238), Fuß y = `board.y + 4` |
| Lampenschein | Ø 9 × Lampenbreite (D 234) | Ø 126 | Ø 108 | Mitte = Lampenmitte x, y = Lampe.y + 0,45 × h; z 11 (über Büchern, unter Lampe) |
| Sanduhr (Lücke 2) | 22 × 38 | 12 × 21 | 10 × 18 | x-Mitte Lücke 2 (D 903, Q 599, K 473), Fuß `board.y + 4` |
| Messingecken | 4 je Buch, 26 px | 16 | 14 | auf dem Deckel, nicht auf dem Rücken: links `x + 4 + spine`, rechts `x + w − 4 − c`, oben `y + 4`, unten `y + h − 4 − c`; tl 0°, tr 90°, br 180°, bl 270° |
| Goldprägung oben/unten | 96 × 18, Abstand 22 | 56 × 11, 10 | 48 × 9, 9 | mittig `left: calc(50% + var(--spine) / 2)` wie `.sb-rune`; unten mit `scaleY(-1)` |
| Messingkappen am Rücken | Breite `spine − 3`, h 10 | h 6 | h 5 | oben `top: 2px`, unten `bottom: 2px` (in `.sb-spine`), unten `scaleY(-1)` |
| Holzmaserung Brett | volle Breite | ebenso | ebenso | Vorderseite des Bretts (unter dem hellen 24-%-Streifen), `inset: calc(24% ) 0 0 0` in `.shelf-board` |

Freiraum: Lampe und Sanduhr halten zu beiden Büchern mindestens 9 px (D), 8 px (Q), 5 px (K) Abstand (Lücken D 49/46, Q 31/29). Nichts liegt über Text der Buchdeckel (Prägung D: Unterkante oben 340 < „Kapitel“ 368; unten Oberkante 596 > Summe 568).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur aller Teile | `ink` | #2b1a10 (Lampe/Sanduhr 1,6, Ecken 1,5, Raute 1) |
| Messing (kräftig, Standard) | `gold`, Licht `gold-light`, Niete `gold-btn-b` | #f2c14e, #ffe27a, #e08a1c |
| Messing (dezent, Alternative) | `gold-btn-b`, Licht `gold` | #e08a1c, #f2c14e |
| Prägung | Strich `gold` 2,2 + `drop-shadow(0 1px 0 ink α .75)` | — |
| Lampe Glas | `lamp-glow` α .75 (neu, s. u.) | #ffe2a0 |
| Lampe Flamme | `gold-btn-a`, Rand `gold-btn-b` | #ffd45a, #e08a1c |
| Lampe Tank / Fuß | `gold` + Glanzlinie `gold-light`; Fuß `wood-fig-b` | #f2c14e, #8a5326 |
| Lampenschein | radial `lamp-glow` α .30 → 0 | — |
| Sanduhr Gestell | `wood-fig-a` mit `ink`-Unterstrich 4,5; Platten `wood-fig-b` | #c88a4c, #8a5326 |
| Sanduhr Glas / Sand | `ice-a` α .55 / `gold` | #e8fbff, #f2c14e |
| Turmfigur (Tweak statt Sanduhr) | Körper `wood-fig-a`, Zinnen `wood-fig-c`, Sockel `wood-fig-b`, Fahne `flag-red`, Tür `ink` | #c88a4c, #a9703d, #8a5326, #c4452f |
| Maserung | Strich `wood-b` α .5, 1,5 px | #7a4520 |
- neu: `lamp-glow` = #ffe2a0 ({nm-warm-light}), warmes Lampenlicht im Normal-Regal (Glas, Schein); Alias, damit Normal-Code kein `nm-`-Token nutzt.

## Formen/SVG
Alle Teile als Inline-SVG im DOM (wie die Albtraum-Stimmung), `pointer-events: none`, `aria-hidden="true"`.
```html
<!-- Messingecke, viewBox 0 0 24 24, Drehpunkt Mitte -->
<path d="M2 2H22V7H11Q7 7 7 11V22H2Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M4 4H19M4 4V19" stroke="var(--gold-light)" stroke-width="1.2" stroke-linecap="round" fill="none"/>
<circle cx="5" cy="5" r="1.7" fill="var(--gold-btn-b)" stroke="var(--ink)" stroke-width=".8"/>
<!-- Goldprägung, viewBox 0 0 96 18 -->
<path d="M5 9H30M66 9H91M30 9C33 3 39 3 41 8M30 9C33 15 39 15 41 10M66 9C63 3 57 3 55 8M66 9C63 15 57 15 55 10" fill="none" stroke="var(--gold)" stroke-width="2.2" stroke-linecap="round"/>
<path d="M48 2L54 9L48 16L42 9Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="1"/>
<circle cx="3" cy="9" r="2" fill="var(--gold)"/><circle cx="93" cy="9" r="2" fill="var(--gold)"/>
<!-- Messingkappe Rücken, viewBox 0 0 26 10, preserveAspectRatio="none" -->
<path d="M1 1H25V7Q13 11 1 7Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
<!-- Öllampe, viewBox 0 0 26 46, Fuß unten Mitte -->
<path d="M9 7a4 4 0 0 1 8 0" fill="none" stroke="var(--ink)" stroke-width="2"/>
<path d="M6 8H20L18 13H8Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="1.6"/>
<path d="M8 13H18Q23 20 18 28H8Q3 20 8 13Z" fill="var(--lamp-glow)" fill-opacity=".75" stroke="var(--ink)" stroke-width="1.6"/>
<path class="lamp-flame" d="M13 16Q17 21 13 26Q9 21 13 16Z" fill="var(--gold-btn-a)" stroke="var(--gold-btn-b)" stroke-width="1"/>
<path d="M5 28H21L23 37Q13 41 3 37Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="1.6"/>
<path d="M6 31H18" stroke="var(--gold-light)" stroke-width="1.4" stroke-linecap="round"/>
<path d="M5 39H21V45H5Z" fill="var(--wood-fig-b)" stroke="var(--ink)" stroke-width="1.6"/>
<!-- Sanduhr, viewBox 0 0 22 38 -->
<path d="M3 5V33M19 5V33" stroke="var(--ink)" stroke-width="4.5"/><path d="M3 5V33M19 5V33" stroke="var(--wood-fig-a)" stroke-width="2"/>
<path d="M6 5H16Q16 13 12 19Q16 25 16 33H6Q6 25 10 19Q6 13 6 5Z" fill="var(--ice-a)" fill-opacity=".55" stroke="var(--ink)" stroke-width="1.4"/>
<path d="M7.5 9H14.5Q13.5 14 11 17.5Q8.5 14 7.5 9Z" fill="var(--gold)"/><path d="M11 18V30" stroke="var(--gold)" stroke-width="1"/>
<path d="M6.5 33Q11 26.5 15.5 33Z" fill="var(--gold)"/>
<path d="M1 1H21V5H1ZM1 33H21V37H1Z" fill="var(--wood-fig-b)" stroke="var(--ink)" stroke-width="1.6"/>
<!-- Turmfigur (Alternative), viewBox 0 0 24 40 -->
<path d="M12 7V0" stroke="var(--ink)" stroke-width="1.5"/><path d="M12 1H18L16 3L18 5H12Z" fill="var(--flag-red)" stroke="var(--ink)" stroke-width="1.2"/>
<path d="M6 14H18L19 34H5Z" fill="var(--wood-fig-a)" stroke="var(--ink)" stroke-width="1.5"/>
<path d="M4 7H8V10H10V7H14V10H16V7H20V14H4Z" fill="var(--wood-fig-c)" stroke="var(--ink)" stroke-width="1.5"/>
<path d="M10 34V29a2 2 0 0 1 4 0V34Z" fill="var(--ink)"/><path d="M2 34H22V39H2Z" fill="var(--wood-fig-b)" stroke="var(--ink)" stroke-width="1.5"/>
<!-- Maserung, viewBox 0 0 1280 30, preserveAspectRatio="none", alle Striche wood-b α .5, 1,5, non-scaling-stroke -->
<path d="M0 6C160 3 260 10 420 6S700 2 860 7 1120 9 1280 5"/>
<path d="M0 15C120 17 240 12 360 15Q420 17 470 13M520 14C700 18 880 11 1040 15S1200 13 1280 16"/>
<path d="M0 24C200 22 330 27 520 23S860 26 1000 22 1200 25 1280 23"/>
<ellipse cx="495" cy="14" rx="22" ry="5"/><ellipse cx="495" cy="14" rx="10" ry="2.5"/><ellipse cx="1110" cy="20" rx="16" ry="4"/>
```
CSS (Vorschlag, Klassen analog Albtraum):
```css
.shelf-lamp, .shelf-hourglass, .shelf-lampglow, .shelf-grain { position: absolute; pointer-events: none; }
.shelf-lamp, .shelf-hourglass { z-index: 13; } .shelf-lampglow { z-index: 11; border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--lamp-glow) 30%, transparent), transparent); animation: nm-glow 2.6s ease-in-out infinite; }
.lamp-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: nm-flicker 1.4s ease-in-out infinite; }
.shelf-view:not(.nm) .sb-orn { position: absolute; left: calc(50% + var(--spine) / 2); transform: translateX(-50%); filter: drop-shadow(0 1px 0 rgba(43,26,16,.75)); }
@media (prefers-reduced-motion: reduce) { .shelf-lampglow, .lamp-flame { animation: none; } }
```
Vorhandene Keyframes `nm-flicker` (Flamme) wiederverwenden; Schein-Puls α 1 → 0,78.

## Ergänzung: warmer Lichtstrahl, Lichtfleck, Staub (Entscheidung Mensch 05.12.)
**Später verworfen (Mensch 05.12.): kein Lichtstrahl und kein Lichtfleck, die Lampe soll die Stimmung tragen. Es bleibt nur der Staub (D 10 / Q 6 / K 4), fest im Lampenschein verteilt (obere Hälfte des Scheins, ganz über dem Brett).**
Gegenstück zu Mondstrahl/Mondfleck des Albtraums, gleiche Geometrie aus `shelfMood` (`beam`, `spot`), nur warm statt kühl.
| Teil | D | Q | K | Lage / Aussehen |
|---|---|---|---|---|
| Lichtstrahl `.shelf-sunbeam` | wie `beam` | wie `beam` | wie `beam` | `left: beam.x`, `top: 0`, `w: beam.w`, `h: board.y`, `skewX(-22deg)`, `transform-origin 0 0`, z 0 (hinter Büchern). Verlauf oben→unten `lamp-glow` α .22 → α .06; KEINE Fensterkreuz-Streifen (die sind Albtraum). |
| Lichtfleck `.shelf-sunspot` | wie `spot` (h 31) | h 17 | h 17 | radial `lamp-glow` α .45 → 0, z 13 auf dem Brett |
| Staubkörnchen `.shelf-dust` | 7 Stück, Ø 2–4 px | 4 Stück, Ø 2–3 | 3 Stück, Ø 2 | Lage innerhalb des Strahls (vor dem Skew gerechnet: x in beam, y in 10–90 % von board.y, fest verteilt, keine Zufallszahlen beim Rendern), Farbe `lamp-glow` α .7, z 14, `pointer-events: none` |
Nachbesserung Mensch 05.12. („zu dezent, Staub sieht man nicht“): Strahl über den Büchern (z 13, `mix-blend-mode: screen`, `lamp-glow` α .08 → .02 plus Querverlauf α .05, flimmert 5 s auf .75; Runden 2–4 „zu stark“ gedämpft), Fleck α .75, Lampenschein α .50 (Puls auf .55); Staub D 10 / Q 6 / K 4 Körner, Ø D 4–7, Q 3–5, K 3–4, volle Farbe mit Schein (`box-shadow 0 0 6px 2px`), 6–10 s, Weg ±16 px seitlich, −44 px hoch, Deckkraft .15 → 1. Ältere Werte unten gelten als ersetzt.
Bewegung: Staub schwebt langsam (Animation 9–14 s je Korn, versetzt; ±6 px seitlich, −18 px hoch, Deckkraft .2→.8→.2), Strahl und Fleck stehen still. `prefers-reduced-motion`: Staub steht still (sichtbar). Nichts davon liegt über Text der Buchdeckel mit Deckkraft > .3 (Strahl liegt hinter den Büchern).
Tests: `shelfMood`-Werte für Normal liefern zusätzlich `dust` (Anzahl D 7 / Q 4 / K 3, alle Punkte innerhalb des Strahls); e2e Normal: 1 `.shelf-sunbeam`, 1 `.shelf-sunspot`, 0 `.shelf-beam`/`.shelf-moonspot`; Albtraum: 0 `.shelf-sunbeam`.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| Normal | `view.mode === 'normal'` | alle Teile oben |
| Albtraum | Umschalter | keine Normal-Deko, Albtraum-Stimmung wie heute (Ecken/Prägung dürfen nicht doppelt erscheinen) |
| Hover Buch | `.shelf-book:hover` | Ecken, Prägung, Kappen liegen im Buch und heben sich mit (−4 px); Lampe/Sanduhr bleiben stehen |
| Fokus Buch | Tastatur | Fokusrahmen unverändert sichtbar; Ecken liegen innen, verdecken ihn nicht |
| Handy Q/K | Größe aus `shelfSize` | kleinere Maße (Tabelle), sonst gleich |
| reduced motion | `prefers-reduced-motion` | Flamme und Schein stehen still |
Barrierefreiheit: reine Deko, `aria-hidden`; kein Text neu; Lesbarkeit der Deckel unverändert, weil nichts über Text liegt (Schein α ≤ 0,30).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/screens.js` | `shelfMood(L)` liefert zusätzlich für Normal `lamp`/`hourglass` (gleiche Lückenrechnung wie `candles`, Maße je Größe als Konstante neben `CANDLE`); neue `normalDecoHtml(L)` in `shelfHtml` statt `moodHtml` wenn nicht `nm`; Ecken/Prägung/Kappen ins Buch-Markup, nur wenn nicht `nm` |
| `style.css` | Klassen oben, Größen je `data-size` wie `.shelf-view.nm[data-size=…]` (`--corner`, `--orn-w/-h/-off`, `--cap-h`) |
| `docs/design/system/TOKENS.md` + `style.css :root` | `lamp-glow` |
IDs/Klassen, die bleiben: `.shelf-book`, `.shelf-board`, `.shelf-candle` (nur Albtraum), `.shelf-view.nm`, `data-book`.

## Tests
- Bestehend `B-284 Teil C shelfMood …` (`tests/screens.test.js` 915) und e2e Kerzen-Zählung (`tests/e2e/screens.test.mjs` 646) bleiben unverändert grün (Kerzen weiter nur im Albtraum).
- Neu `tests/screens.test.js`: Normal-Deko für 1280x800, 844x390, 667x375: Lampe und Sanduhr überschneiden kein Buch, Fuß = `board.y + 4`, x-Mitten D [461, 903].
- Neu e2e: Normal hat 1 `.shelf-lamp`, 1 `.shelf-hourglass`, 12 Messingecken, 0 `.shelf-candle`; Albtraum 0 Lampen.

## Messbare Abnahme
- 1280x800 Normal: Lampe 26 × 46, Mitte x 461 ± 1, Unterkante 644; Sanduhr 22 × 38, Mitte x 903 ± 1 (`getBoundingClientRect`).
- 844x390: Lampe 14 × 26, Sanduhr 12 × 21; Abstand zu jedem `.shelf-book` ≥ 8 px.
- Keine Deko-Box überschneidet `.sb-chap`, `.sb-title`, `.sb-emblem`, `.sb-sum` (Rechteck-Test, D/Q/K).
- Albtraum-Screenshot pixelgleich zu vorher (außer Kantenglättung).
- reduced motion: `animation-name: none` an Flamme und Schein.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler; Vergleichsbild 1280x800 und 844x390 gegen Fläche Main/A-Quer im PR.

**Änderung Mensch 05.12. (agent/regal-sonnenstrahl):** Lampe und Lampenschein entfernt (zu auffällig). Lücke 1 = Topfpflanze (26 × 46 / 14 × 26 / 12 × 22, Topf `wood-fig-a`/`wood-fig-b`, Blätter `map-meadow-1/2/3`). Sonnenstrahl wie der Mondstrahl im Albtraum: gleiche Lage (`shelfMood().beam`, skewX −22°), z 0 hinter den Büchern, Fensterkreuz `wood-b` α .30, Licht `lamp-glow` α .34 → .06, keine Animation. Staub: D 4, Q 2, K 2 Körnchen (Ø wie vorher: D 5–7, Q 4–5, K 3–4) oben im Strahl, `lamp-glow` α .15–.7 mit leichtem Schein.
