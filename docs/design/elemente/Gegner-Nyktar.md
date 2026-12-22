# Gegner-Nyktar (G8-6): Nyktar `nyktar`, Endboss (Götterberg), löscht einmal zum Schluss kurz das Licht eines Turms
Fläche: https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1#artboard-Nyktar (Entwurf Akt III, privat). Backlog: B-385. Stand: main@72fc366. Index-ID: neu.
SVG-Quelle (einzige Quelle, Entwurfs-px, `parseFigure`-tauglich): `docs/design/export/gegner-akt3/nyktar.svg und nyktarCast.svg`; Animationswerte: `docs/design/export/gegner-akt3/gegner-akt3-motion.json` (Abschnitt `nyktar`). Der developer übernimmt den SVG-Inhalt 1:1 nach `ENEMY_SVG`, keine Pfade nachzeichnen.
Runde 2 (Mensch: nicht nur dunkel): Mischung hell und dunkel. Dunkel (Nacht): Fußvolk, Läufer, Harpyie, Nyktar. Hell: Steinsoldat (Mondsilber, türkis) und Runengeist (Türkis, Sternengold). Gemeinsames Gefolge-Merkmal bleiben Sternfunken und leuchtende Augen.

## Maße
- SVG-Box 104 × 114 Entwurfs-px = 1,8 × 2,0 Kachel (8 px Luft rechts, damit Flamme und Lichthof nicht abgeschnitten werden), Maßstab 1,0 (`big`-Faktor neu `nyktarScale` = 1; Nekromantin 76 × 92 mal `necroScale`); Fußpunkt (48, 110). Desktop ≈ 73 × 80 px, Handy ≈ 35 × 38 px.
- Silhouette: Glockenmantel mit gezacktem Saum, Mondkrone mit zwei Mondhörnern, ein Arm hoch (Hand mit Licht), der andere offen; Sternfunken auf dem Mantel.
- Boss: eigene Lebensleiste (`HUD-Bossleiste`), Boden-Aura optional (nicht gezeichnet; Entscheidung beim Einbau).
- Licht löschen: Ziel ist ein Turm (Logik wählt), Dunkelkugel r 7 Spiel-px (Handy 6), Flug 0,6 s im flachen Bogen (-24 px) von der Hand zur Turmspitze; Plakette r 8 Spiel-px (Handy 7), Mitte 6 px über der Turm-Box (wie `Gegner-Klagegeist` Lähm-Zeichen), kollidiert nicht mit der Stufenmarke.

## Tokens
Konturen: `ink` (#2b1a10), `stroke-figure` (2,5; Körper 3); Bodenschatten `figure-shadow`.
| Teil | Token | Wert |
|---|---|---|
| Mantel | neu `enemy-nyktar-cloak` | #1b2160 |
| Mantel Licht | neu `enemy-nyktar-light` | #2f3a9e |
| Gewand/Kapuze innen | neu `enemy-nyktar-deep` | #0e1240 |
| Krone, Mondschärpe | `enemy-moon` | #f2d27a |
| Krone Glanz | neu `enemy-moon-light` | #fff0b8 |
| Augen, Hände | neu `enemy-nyktar-eye` | #e9e4ff |
| Flamme in der Hand | `gold-light` | #ffe27a (im Entwurf #ffd66b) |
| Dunkelkugel | `enemy-nyktar-deep` mit Rand #9aa0cf | – |
| Plakette | `ink` / `cream` | #2b1a10 / #fff3d2 |
- neu: `enemy-nyktar-cloak` #1b2160, `enemy-nyktar-light` #2f3a9e, `enemy-nyktar-deep` #0e1240, `enemy-moon-light` #fff0b8, `enemy-nyktar-eye` #e9e4ff; B-385.
- Kontrast (gemessen, WCAG): Kontur `ink` gegen Nachtweg #5b5384 2,4:1, gegen hellen Boden #d9c79c 10:1. Körperfläche gegen Nachtweg: 2,1:1 (dunkler Mantel auf Nachtweg, Kontur trägt; Mondkrone und Augen als Lichtpunkte 14:1); gegen hellen Boden 8,8:1. Augen/Sternfunken sind der hellste Punkt der Figur (Augen gegen Körper-Dunkel 14,4:1); Lesbarkeit trägt Kontur + Augen, nicht die Körperfarbe. Karten für Akt III: Weg gegen Boden wie üblich mindestens 1,5:1.
- Unterscheidbarkeit: einzige Glockenfigur mit Mondkrone und Mondhörnern, doppelt so hoch wie ein Turm-Zeiger; Nekromantin ist schmal, Kapuze und Stab; Oger-König massig ohne Mantel.

## Formen/SVG
Datei `docs/design/export/gegner-akt3/nyktar.svg und nyktarCast.svg` (Koordinaten = Entwurfs-px der Box oben, Fußpunkt unten mittig, viewBox 0 0 w h). Einbindung wie die übrigen Gegner:
~~~js
// src/figures.js, ENEMY_SVG
  nyktar: { w: 104, h: 114, big: 'nyktarScale', svg: `…nyktar.svg…` },
  // Hand zu: variantDef('nyktar', 1) = { w: 104, h: 114, big: 'nyktarScale', svg: `…nyktarCast.svg…` }
~~~
Props: keine. Wiederverwendet: Boss-Rahmen wie Nekromantin (`render-necro.js` Muster), Lähm-Plakette wie `Gegner-Klagegeist`, Standard-Rauchpartikel.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| Normal | – | Mantel atmet (scale 1,015, 2,2 s), Sternfunken blinken; Hand hält Flamme `gold-light` |
| Treffer | Schaden | Standard-Treffer-Blitz |
| Licht löschen: Ansatz | Fähigkeit auslösen (einmal, zum Schluss) | Figur wechselt auf `nyktarCast` (Hand zu, Rauchfaden) 0,3 s |
| Dunkelkugel | direkt danach | Kugel fliegt 0,6 s von der Hand zur Turmspitze |
| Turm gelöscht | Ankunft | Lampe/Zinne aus 0,2 s, Turm mit `enemy-nyktar-deep` α 0,45 überzogen, Mondplakette (Halbmond `cream` auf `ink`), Mündungsblitz aus, Turm schießt nicht (Logik); Rauchfaden steigt 14 px |
| Licht kehrt zurück | Zeit um (3 s, Platzhalter) | Plakette ploppt weg (scale 1 → 1,3, α → 0, 0,15 s), Lampe an 0,3 s; Hand öffnet sich, Flamme zurück |
| Phase/Boss-Aura | entfällt | keine Phasen im Entwurf |
| Tod / Versöhnung | Hp 0 | Story-Ende der Karte; nicht Teil dieser Vorlage |
| Albtraum | entfällt | Akt III hat keinen Albtraum |
| reduced motion | Einstellung | kein Atmen, Kugel erscheint am Turm (kein Flug); Plakette bleibt |
Barrierefreiheit: Gelöschter Turm über Form (Mondplakette, Rauch) + Überzug, nicht nur Farbe; Plakette ≥ 14 px Durchmesser am Handy.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | `ENEMY_SVG.nyktar` und Zusatzbild `nyktarCast` (Variante 1); `NM_EYES` nicht nötig (Augen schon leuchtend), `nmSvg`: Albtraum entfällt (Akt III hat keinen Albtraum-Modus) |
| `src/config.js` | `ENEMY_TYPES.nyktar` (Name, Werte, Radius 18 (Platzhalter, wie Nekromantin); Zahlen legt der Mensch im Spieltest fest), `ENEMY_STYLE.nyktar` mit den Animationswerten aus `docs/design/export/gegner-akt3/gegner-akt3-motion.json` Abschnitt `nyktar` |
| `src/render-enemies.js` | `nyktar` wie `necro`: Boss-Figur, Atmen, Variante Hand zu; Dunkelkugel-Flug; Turm-Überzug und Plakette in `render-towers.js` |
| `src/enemy-fx.js` / `src/render-fx.js` | Effekt `snuff {tx,ty}` (Kugel, Rauch, Plakette ploppt) |
| `docs/design/system/TOKENS.md` | neue Tokens oben |
| `src/texts*.js` (Alva-Erklärung) | getrennter Eintrag B-385, nicht Teil dieser Vorlage |
IDs und Klassen: keine neuen DOM-Elemente (Canvas); bestehende e2e-Tests bleiben unberührt.

## Tests
- `tests/fx.test.js` „Stil 1 Gegner: Größe …“: `ALL_ENEMIES` um `nyktar` ergänzen; bleibt grün (Optik-Zähltest, Anpassung erlaubt, im PR benennen).
- `tests/fx.test.js` „Stil 1 Gegner: Größe …“: `ALL_ENEMIES` um `nyktar` ergänzen.
- Neu `tests/render.test.js`: Turm mit `snuffed > 0` zeichnet Überzug + Plakette (Halbmond-Pfad), mit 0 nicht; Plakette ≥ 14 px (Handy).
- Neu `tests/fx.test.js`: `snuff` erzeugt Kugel mit Flugdauer 0,6 s.
- Spiel-Logik und Werte (Auslöser und Dauer von „Licht löschen“, Leben, Werte) sind Sache des Menschen/Spieltests; kein Balancing-Test.

## Messbare Abnahme
- Screenshot im Löschmoment (1280x800 und 844x390): Turm trägt Plakette, kein Mündungsblitz, Nyktar zeigt die geschlossene Hand.
- Nyktar neben einem Turm: Höhe 80 ± 3 px Desktop, ragt etwa eine halbe Kachel über die Türme.
- Kein Teil liegt über der Lebensleiste des Bosses.
- `npm test` grün, Konsole ohne Fehler; Entwurf und Spiel stimmen bei 1280x800 und 844x390 überein (Screenshot-Vergleich im PR).
