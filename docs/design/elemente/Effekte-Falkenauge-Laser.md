# Effekte-Falkenauge-Laser (B-259): roter Laser des Falkenauges (Scharfschütze Stufe 3): Zielstrahl und Schuss, Breite „mittel“
Fläche: https://claude.ai/artifact/4xqpggtFS2Cp3CoQ6DKZom#artboard-Laser. Backlog: B-259 (gebaut in PR #168, diese Vorlage hält den Zielstand „mittel“ und die Restabweichungen fest). Stand: agent/design-turmrollen@e76eda1.

## Maße
Spiel-px (Kachel 40). Nur Stufe 3 (`displayLevel >= 3`); Stufe 1–2 bleiben gelb (`FX_STYLE.sniper`: Spur 2 px, gestrichelt 14/5, 90 px, unverändert).
- Zielstrahl (0,6 s vor dem Schuss, `MASTER_FX.mark.aim`), Mündung → Ziel, **gestrichelt 4/4** (`aimDash`; Entscheidung Mensch 29.11.: wieder wie nach PR #168):
  - Lagen: ink-Umriss `ink` 5 px (`aimW + 2`), Rot `laser` 3 px (`aimW`), Kern `laser-core` 1,2 px (`aimCoreW`). Kein Schein.
  - Schnelles Blinken α `0,65 + 0,35·sin(40 t)` (`aimBlink: [0.65, 0.35, 40]`); reduced motion α 1.
  - Fadenkreuz am Ziel und leuchtende Linse an der Mündung entfallen (Entscheidung Mensch 29.11.); die Markierung am Ziel (Effekte-Markierung.md) bleibt unverändert.
- Schuss-Spur (0,2 s, `traceLife`), ganze Strecke: Schein `laser-glow` 10 px, Rot `laser` 4,5 px, Kern `laser-core` 2 px (= heute, entspricht „mittel“ 12/5/2 Prototyp-px × 0,625 ≈ 8/3/1,3, gerundet auf die gebauten, gut lesbaren Werte).
- Geschoss: Kugel `laser-core` r 3,5 mit ink 1,5 ohne Strichelspur (`shotBullet`); die Bahn zeigt der durchgehende Laser.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Rot | `laser` | #ff2a3a |
| Kern, Kugel | `laser-core` | #ffd6dc |
| Schein (Schuss-Spur, Blitz) | `laser-glow` | rgba(255,42,58,0.4) |
| Umriss Zielstrahl | `ink` | #2b1a10 |
| Stufe 1–2 Spur | bestehend `FX_STYLE.sniper.beam` | rgba(255,246,168,0.85) |
- neu: keine (Laser-Tokens seit PR #168 in TOKENS.md:67–69)

## Formen/SVG
`src/config.js`, `MASTER_FX.mark` (nur Optik):
~~~js
    aimW: 3, aimDash: [4, 4], aimBlink: [0.65, 0.35, 40], // B-259: gestrichelt, schnelles Blinken (Entscheidung Mensch 29.11.)
~~~
`src/render-master.js` `drawAimBeams`: `globalAlpha = reduced ? 1 : aimBlink[0] + aimBlink[1]·sin(time·aimBlink[2])`; `setLineDash(aimDash)`; Reihenfolge ink (aimW + 2), `aimColor` aimW, `aimCore` aimCoreW; danach `setLineDash([])`. Kein Schein, kein Fadenkreuz, keine Linse.

## Zustände
- Zielen (0,6 s): gestrichelter Strahl, blinkt schnell; Markierung am Ziel.
- Schuss: Spur 0,2 s in voller Länge, dann weg.
- Ziel stirbt beim Zielen: Strahl sofort weg (wie heute).
- reduced motion: kein Blinken (α 1), kein Schein an der Spur, Strahl und Spur bleiben.
- Lesbarkeit ohne Farbe: Zielstrahl gestrichelt mit ink-Umriss, Schuss-Spur durchgehend und breit; gelbe Spur (Stufe 1–2) kurz und gestrichelt.
- Albtraum: gleiche Farben (Rot bleibt auf dunklem Boden lesbar durch Kern).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/render-master.js` | `drawAimBeams`: gestrichelt, ink-Umriss, Rot, Kern, schnelles Blinken |
| `src/config.js` | `MASTER_FX.mark` Werte oben |
Keine IDs betroffen, keine Logik.

## Tests
- `tests/fx.test.js`: Zielstrahl Stufe 3 gestrichelt (`aimDash`), Lagen ink/Rot/Kern, Alpha nach `aimBlink`, reduced motion α 1, kein Fadenkreuz, keine Linse; Stufe 1–2 kein Zielstrahl.

## Messbare Abnahme
- Screenshot `#game` 1280x800 mit Falkenauge (zielen + Schuss) und Scharfschütze Stufe 1.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
