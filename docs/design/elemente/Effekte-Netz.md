# Effekte-Netz (B-257): Fangnetz des Königsjägers: Netzbündel im Flug, Gefangene am Boden (Flieger, Irrlicht, Glutling), Boss reißt das Netz
Fläche: https://claude.ai/artifact/4xqpggtFS2Cp3CoQ6DKZom#artboard-Netz. Backlog: B-257. Stand: agent/design-turmrollen@e76eda1. Zusätzlich zum Mehrfachschuss (Effekte-Mehrfachschuss.md bleibt, jetzt mit Giftpfeilen).

## Maße
Spiel-px (Kachel 40).
- Mechanik (Mensch 29.11.): Netz lädt nach 4 Salven (Mehrfachschuss) und wartet; es ist ein zusätzlicher Schuss; es fliegt nur auf Netz-Ziele (Flieger, Irrlicht, Glutling, Boss) in Reichweite. Normale Gegner bekommen nie ein Netz. Turm-Zustand „lädt/bereit“ siehe Tuerme-Koenigsjaeger.md.
- Netzbündel: Kreis r 5,5, 4 Gewichte r 1,8 auf ±7,5/±7,5, Seil-Kreuzlinien. Dreht 1 Umdrehung/s. Start an der Mündung (Ballista-Spitze, Box 72, 68), Ziel Gegnermitte. Spur: gepunktet 2/4, 1 px, letzte 14 % der Strecke (mindestens 14 px).
- Gefangen (Flieger, Irrlicht): Figur auf Bodenhöhe (`lift` 0), Netz-Kuppel darüber: Breite 0,9 × Figurbreite, Höhe 0,8 × Breite, Fuß auf `enemyFootY`. 7 Seile (2 Bögen, 2 Querbögen, 3 Senkrechte), 6 Knoten r 1,5, 2 Gewichte r 3 an den Fußenden.
- Bodenring (statt Uhr/Zahl, Entscheidung Orchestrator): Ellipse rx 0,5 Kachel × Figurmaßstab (20 px), ry = rx × 0,32, Bogen = Restzeit/Gesamtzeit, beginnt oben, läuft gegen den Uhrzeigersinn ab.
- Glutling: gleiche Kuppel, Seil `lava-core`, Ring `lava`; Netz flackert α 0,65 ↔ 1 (0,35 s).
- Boss: Netz reißt sofort: 3 lose Seilstücke (Pfade unten) auf der Figur, 0,45 s sichtbar, dann α → 0 in 0,15 s. Kein Ring.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Seil, Bündel | `path-mid` | #e8c185, 1,5 px über `ink` 3 px |
| Kreuzlinien im Bündel | `wood-fig-b` | #8a5326, 1 px |
| Gewichte | `stone-c`, Umriss `ink` | #8a7560, 1,2 px |
| Bodenring gefangen | `hl` über `ink` | #ffe266 2,5 px über ink 4 px α 0,55 |
| Glutling-Netz / Ring | `lava-core` / `lava` | #ffc23a / #ff7a1f |
| Irrlicht im Netz: Lichthof | bestehend `ENEMY_STYLE.wisp` | Deckkraft × 0,4 (gedämpft) |
| Schatten Gefangener | `figure-shadow` | rgba(20,30,40,0.4), direkt unter dem Fuß |
- neu: `net-rope` = {path-mid} #e8c185, Seil des Fangnetzes
- neu: `net-weight` = {stone-c} #8a7560, Gewichte am Netz

## Formen/SVG
Werte in `src/config.js`, neuer Eintrag `MASTER_FX.net` neben `MASTER_FX.multishot` (nur Optik):
~~~js
  net: { rope: '#e8c185', ink: '#2b1a10', ropeW: 1.5, inkW: 3, cross: '#8a5326', weight: '#8a7560', bundleR: 5.5, weightR: 1.8, weightOff: 7.5, spin: 1,
    trailShare: 0.14, trailMin: 14, trailDash: [2, 4], dome: [0.9, 0.8], knotR: 1.5, footWeightR: 3,
    ring: { rx: 0.5, flat: 0.32, w: 2.5, inkW: 4, inkAlpha: 0.55, color: '#ffe266' },
    ember: { rope: '#ffc23a', ring: '#ff7a1f', flicker: [0.65, 1], period: 0.35 },
    wispDim: 0.4, torn: { life: 0.45, fade: 0.15 }, muzzle: [72, 68], maxNets: 16 },
~~~
Kuppel, Bezugsbox w × h (h = 0,8 w), Ursprung links oben, Fußlinie y = h (Pfade für w = 92, h = 73,6, mit w/92 skalieren):
~~~js
const NET_DOME = new Path2D('M4 73.6 Q46 -40.5 88 73.6 M16.6 73.6 Q46 -7.4 75.4 73.6 M7.4 40.5 Q46 25.8 84.6 40.5 M4.6 58.9 Q46 47.8 87.4 58.9 M27.6 8.8 Q23 44.2 27.6 73.6 M46 1.5 V73.6 M64.4 8.8 Q69 44.2 64.4 73.6');
const NET_KNOTS = [[0.3, 0.45], [0.5, 0.38], [0.7, 0.45], [0.3, 0.72], [0.5, 0.68], [0.7, 0.72]]; // Anteile von w, h
const NET_TORN = new Path2D('M4 73.6 Q27.6 11 42.3 22 M88 73.6 Q73.6 36.8 57 30.9 M18.4 73.6 Q23 44.2 33.1 36.8'); // Boss
~~~
Erst `NET_DOME` mit `ink` (inkW), dann mit `rope` (ropeW) strichen; Knoten als Kreise `rope` mit ink-Rand.

## Zustände
- Im Flug: Bündel dreht; reduced motion: dreht nicht.
- Flieger (Fledermaus) gefangen 3 s: auf dem Boden, Schatten direkt darunter (`drawBatShadow` mit lift 0), Kuppel + Ring. Kanone und Frost dürfen treffen (Logik).
- Irrlicht gefangen 3 s, kein Ausweichen: auf dem Boden, Kuppel + Ring, Lichthof gedämpft (× `wispDim`), Flackern bleibt (reduced: fest).
- Glutling gefangen 1 s: Kuppel in `lava-core`, flackert, Ring `lava`; reduced motion: kein Flackern (α 1).
- Boss: nur `NET_TORN` 0,45 s, kurze Bremse ohne eigenes Zeichen.
- Normale Gegner: nie ein Netz (Logik); kein Zeichen.
- Ende des Fangs: Netz verschwindet in 0,15 s (α), Figur steigt wieder auf (Flieger/Irrlicht wie heute).
- Eingefroren und gefangen: Eis-Überzug unter dem Netz, Netz bleibt oben.
- Ring zeigt Restzeit nur als Bogenlänge (keine Zahl); Form Kuppel + Ring trägt die Information, nicht die Farbe.
- Viele Netze: höchstens `maxNets` 16 gleichzeitig gezeichnet.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/render-fx.js` | Geschoss-Typ Netzbündel (neben `drawArrow`) |
| `src/render-enemies.js` | Gefangen-Zustand: lift 0, Kuppel nach der Figur, Ring vor der Figur; Irrlicht-Lichthof × wispDim |
| `src/render-master.js` | in `drawMasterTrails` neuer Zweig für Netz-Spur (neben `multishot`); Effekt `netTorn` |
| `src/config.js` | `MASTER_FX.net` (neu) |
Logik (Netz-Ladung, Ziele, Fangzeit, `e.netUntil`/`e.netTotal`) aus B-257; hier nur Zeichnen. Keine IDs betroffen.

## Tests
- Bestehend: `tests/fx.test.js` und `tests/render.test.js` (inkl. Mehrfachschuss) bleiben unverändert grün.
- Neu (`tests/render.test.js`): gefangener Flieger/Irrlicht wird mit lift 0 gezeichnet, Ringbogen proportional zur Restzeit (0,5 → halber Bogen), Glutling-Netz in `lava-core`, Boss zeichnet nur `NET_TORN`; kaputte Zeiten (NaN, negativ) zeichnen nichts.
- Neu (`tests/fx.test.js`): Netzbündel-Geschoss zeichnet ausgewogen, reduced motion ohne Drehung.

## Messbare Abnahme
- Screenshot `#game` 1280x800 mit gefangener Fledermaus, Irrlicht, Glutling und Boss gegen Fläche Netz: Gefangene klar am Boden (Schatten direkt unter der Figur), Ring sichtbar.
- Kuppel-Breite 0,85–0,95 × Figurbreite, Ring rx 18–22 Spiel-px (Messung im Test).
- 16 Königsjäger mit voller Fliegerwelle: Bildrate im Handy-Testprofil stabil.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
