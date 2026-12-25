# Karte-singende-steine: Die singenden Steine, Runde 3 "Steinlauscher"
Fläche: https://claude.ai/artifact/SYhTiRK6ZgmadC6p5ncmns . Stand: Entwurf, Abnahme offen. Ersetzt nur die Optik von Runde 2; Weg, Hindernis-Kacheln, Mechanik und deren Figuren unverändert (dafür gilt docs/design/export/singende-steine/r2/vorlagen).
Goldener Abend, je ein Bach mit Becken und Brücke in den Rändern, Dorf links und rechts, Schafpferch.

## Dateien
singende-steine-scene.svg, singende-steine-motion.json, singende-steine-positions.json (neues Feld `leben`), figures/leben-*.svg und bau-*.svg, quelle/.
Gemeinsames Modul beider Karten: Ordner designs/steinlauscher/ (volk.mjs, pose.mjs, akteure.mjs, s.mjs) - beim Export neben die Kartenordner mitnehmen, die Importe in quelle/ zeigen dorthin.

## Maße und Farben
- Rahmen-px, Kachel 40, Feld ab (50,50). Menschen 20 bis 23 px (Gegner 40 bis 60 px), Hütten ca. 44 x 40 px.
- Tracht (neue Tokens map-runenhain-folk-petrol/-moss/-ochre/-coral): #1f7480 #6e9a2c #e09a2c #e2553a. Kennzeichen: spitze Kapuze, zwei runde Ohrklappen (Lauschschal).
- Wasser map-runenhain-water/-hi/-lo: #3aaeba #a6e8de #23708c. Horizont dunstig: #a9b0ba #a2a8b8 (Singende Steine), Ferne #a9bfd2 (Runentore).

## Akteure (Bauteil wie Drei Tore R3)
- Eintrag { fig, x, y, art, p, ph, amp, pts, v, s, sx, al, luft, hide }; Bewegung nach pose(a,t) in pose.mjs (neu gegenüber Drei Tore: art `schlagen`, Feld `al`, schwarm mit dx/dy).
- Zeichnen: figureSet.draw(ctx, fig, x, y, { sx: s*sx, sy: s*sy, rot: rot*PI/180, alpha: al }). Reihenfolge: Szene, Mechanik-Teile, Akteure ohne luft (nach y), Gegner, Türme, Akteure mit luft.
- hide: true: während einer laufenden Welle in 0,6 s ausblenden, danach in 0,6 s zurück (nur Zeichnen; Wellenstatus lesen, nicht ändern). Tiere (außer Schafe mit hide im Feld), Wasser und Feuer bleiben.
- reduced motion: pose(a,0), ohne art `schwarm`; hide ohne Überblendung. compact: jeden zweiten wasserstrich/falter weglassen.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| src/scenes/singende-steine-scene.js | Szene, Figuren, positions.leben neu |
| src/painted-singende-steine.js | Akteure zeichnen, hide je Wellenstatus |
| src/config.js, src/game.js, src/maps/ | unverändert |

## Tests
tests/render.test.js: Akteur-Figuren ohne Verlust; pose() liefert für t = 0, 1, 30 endliche Werte; kein Boden-Akteur näher als 24 px am Weg oder auf einem freien Bauplatz (wie quelle/probe.mjs).

## Abnahme
#game bei 1280x800, 1920x1080, 2560x1440, 844x390 wie vorschau-*.png; während der Welle sind keine hide-Akteure sichtbar; Gegner stechen wie in gegner-probe.png heraus; npm test grün.
