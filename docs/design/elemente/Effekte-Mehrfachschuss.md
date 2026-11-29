# Effekte-Mehrfachschuss (B-175, angepasst B-257): Salve des Königsjägers (Pfeil Stufe 3): bis zu drei Giftpfeile gleichzeitig
Fläche: https://claude.ai/artifact/4xqpggtFS2Cp3CoQ6DKZom#artboard-Main (Giftpfeil) und #artboard-Netz (Turm). Ursprung: https://claude.ai/artifact/Sh1JhJ3E4h97wTMLVNEkDs#Effekte-Mehrfachschuss. Backlog: B-175 (Logik), B-173 (Optik), B-257 (Gift). Stand: agent/design-turmrollen@e76eda1.

## Maße
Spiel-px (Kachel 40).
- Mechanik (Mensch 29.11.): je Salve bis 3 Giftpfeile auf verschiedene Gegner (Nebenziele 60 % Schaden), jeder Pfeil vergiftet. Nach 4 Salven lädt das Netz (Effekte-Netz.md, zusätzlicher Schuss).
- Spur von der Mündung (Ballista-Spitze, neu 72/68 in der l3-Box, vorher 40/48) zum Treffpunkt (Gegnermitte), gleichzeitige Abschüsse.
- Spurlänge 14 % der Strecke, mindestens 18 Spiel-px; wandert mit dem Geschoss.
- Pfeilspitze aller drei Pfeile `poison` (wie Effekte-Gift.md).
- Treffer: 4-Spitzen-Stern r 11 (Hauptziel) / 8 (Nebenziel) Spiel-px, 0,25 s, scale 0,3 → 1 → 1,5. Danach Giftzeichen nach Effekte-Gift.md.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Spur Hauptziel | neu `poison` | #a6e22e, 4 px (vorher gold-light) |
| Schein Hauptziel | `poison-light` α 0,35 | rgba(200,242,122,0.35), 9 px (vorher cream) |
| Spur Nebenziele | `poison-light` | #c8f27a, 2,5 px (vorher cream) |
| Umriss der Spuren | `ink` α 0,5 | 1 px breiter als die Spur (Lesbarkeit auf hellem Boden, poison auf Wiese 1,2:1) |
| Stern Haupt / Neben | `poison-light` / `cream` | #c8f27a / #fff3d2, Umriss ink 1,5 |
- neu: `poison`, `poison-light` (siehe Effekte-Gift.md)

## Formen/SVG
`src/config.js`, `MASTER_FX.multishot` ändern (nur Optik):
~~~js
  multishot: { main: '#a6e22e', glow: 'rgba(200,242,122,0.35)', side: '#c8f27a', ink: 'rgba(43,26,16,0.5)', w: [4, 9, 2.5], trailShare: 0.14, trailMin: 18, star: [11, 8], starMain: '#c8f27a', starSide: '#fff3d2', starLife: 0.25, maxTrails: 24, muzzle: [72, 68] },
~~~
Reihenfolge je Spur: ink (w + 1), Schein (nur Hauptziel), Spur. Stern wie bisher `star(x, y, r)`: Punkte (0,−r) (0,25r,−0,25r) (r,0) (0,25r,0,25r) (0,r) (−0,25r,0,25r) (−r,0) (−0,25r,−0,25r).

## Zustände
- Hauptziel vs. Nebenziel: Breite und Stern-Größe, nicht nur Farbe.
- Flieger getroffen: gleicher Stern.
- Netz-Schuss (Netz bereit und Netz-Ziel in Reichweite): kein Mehrfachschuss-Effekt, eigenes Bündel (Effekte-Netz.md).
- reduced motion: Spur ohne Schein, kein Stern.
- Viele Königsjäger: höchstens 24 Spuren gleichzeitig (`maxTrails`), älteste fallen weg.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/render-master.js` | `drawMasterTrails` (multishot-Zweig): ink-Unterlage ergänzen; `drawMultiHit`: Sternfarben aus `starMain`/`starSide` |
| `src/render-fx.js` | Pfeilspitze `poison` (gemeinsam mit Effekte-Gift.md) |
| `src/config.js` | `MASTER_FX.multishot` wie oben |
Logik unverändert aus B-175 (Gift je Pfeil aus B-257). Keine IDs betroffen.

## Tests
- Bestehend: `tests/fx.test.js` bleibt grün; Tests, die Farben der Spur/Sterne zählen oder vergleichen, sind Optik-Tests (Regel 2) und dürfen angepasst werden, im PR nennen.
- Neu (`tests/fx.test.js`): Spuren für 3 Ziele mit ink-Unterlage, Farben aus `MASTER_FX.multishot`, Obergrenze greift, reduced motion ohne Schein.

## Messbare Abnahme
- Screenshot `#game` 1280x800 Wiese, Eiswelt, Vulkan: drei grüne Spuren gut sichtbar (auch auf hellem Wiesenboden durch ink-Umriss), Spuren beginnen an der Ballista-Spitze.
- Mit 20 Königsjägern und voller Welle bleibt die Bildrate im Handy-Testprofil stabil; nie mehr als `MASTER_FX.maxParticles` Teilchen.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
