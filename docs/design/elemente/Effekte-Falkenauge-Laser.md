# Effekte-Falkenauge-Laser (B-259): roter Laser des Falkenauges (Scharfschütze Stufe 3): Zielstrahl und Schuss, Breite „mittel“
Fläche: https://claude.ai/artifact/4xqpggtFS2Cp3CoQ6DKZom#artboard-Laser. Backlog: B-259 (gebaut in PR #168, diese Vorlage hält den Zielstand „mittel“ und die Restabweichungen fest). Stand: agent/design-turmrollen@e76eda1.

## Maße
Spiel-px (Kachel 40). Nur Stufe 3 (`displayLevel >= 3`); Stufe 1–2 bleiben gelb (`FX_STYLE.sniper`: Spur 2 px, gestrichelt 14/5, 90 px, unverändert).
- Zielstrahl (0,6 s vor dem Schuss, `MASTER_FX.mark.aim`), Mündung → Ziel, **durchgehend** (heute gestrichelt 4/4):
  - Schein `laser-glow` 7 px (heute keiner), Rot `laser` 3 px (= heute `aimW`), Kern `laser-core` 1,2 px (= heute). ink-Unterlage 5 px α 0,5 (heute 5 px voll, gestrichelt).
  - Glimmen α 0,75 ↔ 1, 2 Hz (heute `0,65 + 0,35·sin(40 t)` ≈ 6 Hz Flackern; zu schnell, Anfallsrisiko → ändern).
  - Fadenkreuz am Ziel: bestehende Markierung (Effekte-Markierung.md), unverändert.
- Schuss-Spur (0,2 s, `traceLife`), ganze Strecke: Schein `laser-glow` 10 px, Rot `laser` 4,5 px, Kern `laser-core` 2 px (= heute, entspricht „mittel“ 12/5/2 Prototyp-px × 0,625 ≈ 8/3/1,3, gerundet auf die gebauten, gut lesbaren Werte).
- Geschoss: Kugel `laser-core` r 3,5 mit ink 1,5 ohne Strichelspur (`shotBullet`); die Bahn zeigt der durchgehende Laser.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Rot | `laser` | #ff2a3a |
| Kern, Kugel | `laser-core` | #ffd6dc |
| Schein | `laser-glow` | rgba(255,42,58,0.4) |
| Unterlage | `ink` | #2b1a10, α 0,5 |
| Stufe 1–2 Spur | bestehend `FX_STYLE.sniper.beam` | rgba(255,246,168,0.85) |
- neu: keine (Laser-Tokens seit PR #168 in TOKENS.md:67–69)

## Formen/SVG
`src/config.js`, `MASTER_FX.mark` ergänzen/ändern (nur Optik):
~~~js
    aimDash: [], aimGlowW: 7, aimInkAlpha: 0.5, aimPulse: [0.75, 1], aimHz: 2, // B-259 „mittel“: durchgehend, Schein, ruhiges Glimmen
~~~
`src/render-master.js` `drawAimBeams`: `globalAlpha = reduced ? 1 : lerp(aimPulse, 0.5 + 0.5·sin(time·2π·aimHz))`; Reihenfolge ink (aimW + 2, α aimInkAlpha), Schein (`traceGlow`, aimGlowW, nur ohne reduced), `aimColor` aimW, `aimCore` aimCoreW. Keine Strichelung.

## Zustände
- Zielen (0,6 s): durchgehender Strahl, glimmt; Markierung am Ziel.
- Schuss: Spur 0,2 s in voller Länge, dann weg.
- Ziel stirbt beim Zielen: Strahl sofort weg (wie heute).
- reduced motion: kein Glimmen (α 1), kein Schein, Strahl und Spur bleiben.
- Lesbarkeit ohne Farbe: Laser durchgehend und breit, gelbe Spur kurz und gestrichelt.
- Albtraum: gleiche Farben (Rot bleibt auf dunklem Boden lesbar durch Kern).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/render-master.js` | `drawAimBeams`: Strich durchgehend, Schein, ruhiges Glimmen |
| `src/config.js` | `MASTER_FX.mark` Werte oben |
Keine IDs betroffen, keine Logik.

## Tests
- Bestehend: `tests/fx.test.js`/`tests/render.test.js` zum Zielstrahl; prüft ein Test die Strichelung (`setLineDash([4,4])`), ist das ein Optik-Test (Regel 2) und darf auf `[]` angepasst werden, im PR nennen.
- Neu (`tests/fx.test.js`): Zielstrahl Stufe 3 ohne Strichelung, Alpha bleibt in 0,75–1; reduced motion α 1 ohne Schein; Stufe 1 zeichnet weiter `FX_STYLE.sniper.beam`.

## Messbare Abnahme
- Screenshot `#game` 1280x800 mit Falkenauge (zielen + Schuss) und Scharfschütze Stufe 1 gegen Fläche Laser (Strahl „mittel“).
- Glimmfrequenz ≤ 3 Hz (Wert aus config im Test).
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
