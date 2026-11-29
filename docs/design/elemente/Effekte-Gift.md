# Effekte-Gift (B-257): Giftpfeil mit Spur, Giftzeichen am Gegner (1–3 Dosen), Heilsperre
Fläche: https://claude.ai/artifact/4xqpggtFS2Cp3CoQ6DKZom#artboard-Main (Handy: #artboard-Handy). Backlog: B-257. Stand: agent/design-turmrollen@e76eda1.

## Maße
Spiel-px (Kachel 40); Prototyp-px × 0,625.
- Giftpfeil: Form wie `FX_STYLE.arrow` heute (Schaft, Federn), nur Spitze `poison`. Spur hinter dem Pfeil: 14 % der Flugstrecke, mindestens 16 px, gestrichelt 4/3, 2 px, Deckkraft 0 am Ende → 0,9 an der Spitze. Gilt für alle Pfeilschüsse (Stufe 1–3).
- Gifttropfen: 7 × 10 px (Pfad unten), rechts neben dem Lebensbalken, Abstand 2 px zum Balken und untereinander, Unterkante bündig mit dem Balken. Anzahl = Dosen (1–3).
- Bodenring: Ellipse um den Fußpunkt (`enemyFootY`), rx = 0,48 Kachel × Figurmaßstab (19 px), ry = rx × 0,3. In 3 Drittel geteilt (je 0,9 Drittel Strich, 0,1 Lücke); gefüllt sind so viele Drittel wie Dosen, beginnend oben links, im Uhrzeigersinn.
- Blasen: je Dosis 1 Blase r 2,2 / 1,9 / 1,6, steigen 14 px in 1,6 s vom Bauch auf, versetzt um 0,5 s.
- Heilsperre-Zeichen: Kreis Ø 18 px über dem Kopf (Mitte 10 px über dem Lebensbalken), 0,6 s, Pop scale 1,3 → 1 in 0,12 s.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Spitze, Tropfen, Ring, Blasen | neu `poison` | #a6e22e |
| Umriss aller Giftteile | `ink` | #2b1a10 (Tropfen 1,5, Ring-Unterlage 4 px α 0,55) |
| Tropfen-Glanz | `cream` | #fff3d2 α 0,8 |
| Heilsperre: Grund | `ink` | #2b1a10 |
| Heilsperre: Plus | neu `heal` | #78f0aa, 3 px |
| Heilsperre: Strich | `bad` über `ink` | #ff6b5a 2,2 px über ink 4 px |
- neu: `poison` = #a6e22e (siehe Tuerme-Koenigsjaeger.md), `poison-light` = #c8f27a
- neu: `heal` = #78f0aa, Heilung (heute rgba-Literal `HEAL_AURA_RING` in render-enemies.js:22)
Kontrast: `poison` auf hellem Wiesenboden nur 1,2:1 → jedes Giftteil hat `ink`-Umriss (poison auf ink 10,8:1). `poison-light` auf ink 13,1:1 (Text im Turm-Info).

## Formen/SVG
Werte in `src/config.js`, neuer Block `POISON_FX` (nur Optik):
~~~js
export const POISON_FX = {
  head: '#a6e22e', trail: '#a6e22e', trailShare: 0.14, trailMin: 16, trailW: 2, trailDash: [4, 3], trailAlpha: 0.9,
  drop: [7, 10], dropGap: 2, ring: { rx: 0.48, flat: 0.3, w: 2.5, inkW: 4, inkAlpha: 0.55, seg: 0.9 },
  bubbles: { r: [2.2, 1.9, 1.6], rise: 14, life: 1.6, stagger: 0.5 },
  block: { r: 9, plus: '#78f0aa', plusW: 3, slash: '#ff6b5a', slashW: 2.2, slashInkW: 4, life: 0.6, pop: [1.3, 0.12] },
  ink: '#2b1a10',
};
~~~
Tropfen, Bezugsbox 12 × 17 (auf 7 × 10 skalieren), Spitze oben:
~~~js
const DROP = new Path2D('M6 0 C6 0 0 8 0 11.5 A6 6 0 0 0 12 11.5 C12 8 6 0 6 0Z');
~~~
Bodenring: `ctx.ellipse` 3× als Bogen (Startwinkel −150°, je 108° Strich, 12° Lücke); erst alle 3 als ink-Unterlage, dann die gefüllten in `poison`.
Heilsperre (Box 30 × 30, auf 18 skalieren): Kreis r 13 ink; Plus `M15 7 V23 M7 15 H23`; Strich `M6.5 23.5 L23.5 6.5`.

## Zustände
- 0 Dosen: nichts. 1/2/3 Dosen: 1/2/3 Tropfen und Drittel, 1/2/3 Blasen. Information über Anzahl, nicht Farbe.
- Gift läuft ab: Tropfen und Drittel verschwinden ohne Animation (Dose für Dose).
- Außerhalb der Reichweite: unverändert sichtbar (Gift tickt weiter).
- Heilsperre: Zeichen erscheint, wenn eine Heilung (Schamanen-Aura, Elite-Regeneration) am vergifteten Gegner geblockt wird; höchstens einmal je 1 s je Gegner.
- Eingefroren: Giftzeichen bleiben über dem Eis sichtbar.
- Flieger: Ring am Boden unter dem Schatten (`drawBatShadow`), Tropfen am Balken wie sonst.
- reduced motion: keine Blasen, kein Pop; Spur ohne Verlauf (feste α 0,7).
- Viele Gegner: Blasen zählen gegen das Teilchen-Budget (`MASTER_FX.maxParticles`-Art), bei Mangel entfallen Blasen zuerst.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/render-fx.js` | `drawArrow`: Spitze `POISON_FX.head` statt `FX_STYLE.arrow.head`, Spur dahinter |
| `src/render-enemies.js` | Tropfen neben `drawHpBar`, Bodenring vor der Figur, Blasen nach der Figur |
| `src/render-fx.js` | Effekt-Typ `healBlocked` (Ereignis aus der Logik B-257) |
| `src/config.js` | `POISON_FX` |
Logik (Dosen am Gegner, Ereignis `healBlocked`) kommt aus B-257; hier nur Zeichnen. Keine IDs betroffen.

## Tests
- Bestehend: `tests/render.test.js`, `tests/fx.test.js` bleiben grün (Pfeil-Formtests nur bei Zählung anpassen, Regel 2).
- Neu (`tests/render.test.js`): Gegner mit 1/2/3 Dosen zeichnet 1/2/3 Tropfen und gefüllte Ringbögen; 0 Dosen zeichnet nichts; kaputte Werte (NaN, 7) werden auf 0–3 begrenzt.
- Neu (`tests/fx.test.js`): `healBlocked` zeichnet ausgewogen (save/restore), lebt 0,6 s.

## Messbare Abnahme
- Screenshot `#game` 1280x800 auf Wiese und Vulkan: Gegner mit 1, 2, 3 Dosen klar unterscheidbar auch in Graustufen (Anzahl Tropfen/Drittel), Vergleich mit Fläche Main.
- Tropfen 6–8 × 9–11 Spiel-px, Ring rx 17–21 Spiel-px (Messung im Test).
- Mit 60 vergifteten Gegnern bleibt die Bildrate im Handy-Testprofil stabil.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
