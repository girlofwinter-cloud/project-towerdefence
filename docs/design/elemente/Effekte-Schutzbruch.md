# Effekte-Schutzbruch (B-258): Kettenblitz bricht Schutz: Magier-Blase, Käferschale, Elite-Schild; gemeinsames Zeichen „Schutz gebrochen“
Fläche: https://claude.ai/artifact/4xqpggtFS2Cp3CoQ6DKZom#artboard-Blitz. Backlog: B-258. Stand: agent/design-turmrollen@e76eda1.

## Maße
Spiel-px (Kachel 40); Prototyp-px × 0,625.
- Gemeinsames Zeichen (an jedem Gegner, dessen Schutz der Blitz bricht oder schwächt), Mitte = Kopfmitte:
  - Ring r 14, 0,45 s, scale 0,3 → 1,25, α 1 → 0 ab 70 %.
  - 6 Scherben (Raute 4 × 8, Spitze nach außen), Winkel 15° + i·60°, fliegen von r 6 nach r 20 mit dem Ring.
  - Schild mit Riss: 12 × 14, 10 px über dem Lebensbalken, Pop 1,3 → 1 in 0,12 s, steht 0,6 s, dann α → 0 in 0,15 s.
- Magier-Blase (`ward`): zerfällt in 4 Bögen (je 50°, Lücken 40°) auf dem Blasenradius, fliegen 8 px nach außen, 0,35 s, α → 0.
- Käferschale (`shell`): die entfernte Platte (rechte, 4 × 3 wie `drawShellPips`) fliegt als 3 Splitter (Dreiecke 3–4 px) nach rechts oben 10 px, 0,35 s; leerer Platz wird 0,6 s als gestrichelter Rahmen gezeigt.
- Elite-Schild (`ward` der Elite, Bogen aus render-elite.js): Bogen bricht in 2 Stücke (obere/untere Hälfte, Lücke 20°), fliegen 6 px nach außen, 0,35 s.
- Schildträger-Rüstung (`armor`, Nachtrag 30.11.): beim frischen Bruch nur Ring + Schild-Glyphe (kein Bruchstück). Danach Dauerzeichen, solange die Rüstung gebrochen ist (3 s): derselbe Riss-Schild klein 9 × 10,5, Mitte 9 px über dem Lebensbalken; über einer Falkenauge-Markierung um deren Pfeilhöhe nach oben, bei Brandflämmchen um 9 px nach rechts versetzt; letzte 0,4 s α → 0 (reduced motion: ohne Ausblenden). Verlängern zeigt kein neues Zeichen.
- Ohne Schutz: kein Zeichen, nur der normale Treffer.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Ring, Scherben | `bolt` | #fff6a8; Ring 2 px über ink 3,5 α 0,5; Scherben Umriss ink 1 |
| Schild-Glyphe | `boss-shield`, Riss `ink` | #bff6ff, Umriss ink 1,8, Riss 1,6 |
| Blasen-Bögen | bestehend `ENEMY_STYLE.mage.wardRing` | rgba(190,235,255,0.9), 2 px |
| Käfer-Splitter | bestehend `ENEMY_STYLE.beetle.fill` | #9aa6b2, ink 1 |
| Elite-Bogen | `boss-shield` über `ink` | #bff6ff 3 px über ink 5 px |
- neu: `ward-ring` = rgba(190,235,255,0.9), Magier-Schildblase Ring (heute Literal in config.js ENEMY_STYLE.mage)
- neu: `ward-fill` = rgba(120,200,255,0.28), Magier-Schildblase Fläche
- neu: `shell-plate` = #9aa6b2, Platte der Käferschale (ENEMY_STYLE.beetle.fill)

## Formen/SVG
`src/config.js`, `MASTER_FX.shieldBreak` (nur Optik; gilt für Blitz Stufe 1–3 und Gewitter):
~~~js
  shieldBreak: { ring: 14, ringFrom: 0.3, ringTo: 1.25, life: 0.45, ringW: 2, inkW: 3.5, color: '#fff6a8', shards: 6, shardSize: [4, 8], shardFrom: 6, shardTo: 20,
    glyph: [12, 14], glyphLift: 10, glyphLife: 0.6, glyphFade: 0.15, pop: [1.3, 0.12], glyphFill: '#bff6ff',
    piece: { life: 0.35, ward: 8, elite: 6, shell: 10 }, maxActive: 12,
    armorMark: { lift: 9, size: [9, 10.5], fadeOut: 0.4 } }, // Dauerzeichen Rüstung gebrochen (Farben wie Glyphe)
~~~
Schild-Glyphe (Bezugsbox 24 × 28, Mitte (12, 14); auf 12 × 14 skalieren):
~~~js
const SHIELD_GLYPH = new Path2D('M12 0 L24 4 Q24 20 12 28 Q0 20 0 4 Z');
const SHIELD_CRACK = new Path2D('M13 1 L9 10 L15 14 L10 27');
const SHARD = new Path2D('M0 -4 L2 0 L0 4 L-2 0 Z'); // Spitze nach außen drehen
~~~

## Zustände
- Blase/Elite-Schild komplett weg, Käfer eine Platte weniger: Zeichen + passendes Bruchstück.
- Mehrere Kettensprünge in einem Bild: je Gegner höchstens 1 Zeichen je 0,3 s.
- Boss mit Schild (Oger-König/Nekromantin Phase): gleiches Zeichen × Figurmaßstab.
- reduced motion: keine fliegenden Teile, Ring statisch 0,2 s, Glyphe ohne Pop.
- Grenze: höchstens `maxActive` 12 Zeichen gleichzeitig, älteste fallen weg.
- Information nicht nur Farbe: Glyphe mit Riss + Zustand am Gegner (Blase weg, Platte weg).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/render-fx.js` (oder `render-master.js`) | Effekt-Typ `shieldBreak` mit `kind: 'ward' | 'shell' | 'elite'` |
| `src/render-enemies.js` | gestrichelter Leerplatz der Käferplatte 0,6 s (`drawShellPips`) |
| `src/config.js` | `MASTER_FX.shieldBreak` |
Logik (Blitz bricht Schutz, Ereignis mit Gegner-Id und Art) aus B-258; hier nur Zeichnen. Keine IDs betroffen.

## Tests
- Bestehend: `tests/fx.test.js`, `tests/render.test.js` bleiben unverändert grün.
- Neu (`tests/fx.test.js`): `shieldBreak` je Art zeichnet ausgewogen, Lebensdauer 0,6 s + 0,15 s, Obergrenze 12, reduced motion ohne Splitter; kaputte Werte (unbekannte Art, NaN) zeichnen nichts.

## Messbare Abnahme
- Screenshot `#game` 1280x800 mit Magier, Käfer, Elite in einer Kette gegen Fläche Blitz (Phase Treffer/Nachher).
- Glyphe 11–13 × 13–15 Spiel-px; Ring max. r 17–18 Spiel-px (Test).
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
