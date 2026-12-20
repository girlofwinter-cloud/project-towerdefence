# Konzept B: Tempelteich "Der Garten der schlafenden Glocke"
Nachtlauf 20.12.2026 · Status: Vorschlag, wartet auf Wahl des Menschen

**Identität:** Ein stiller Tempelgarten im Morgennebel, Kirschblüten fallen auf Steinwege, und eine große Glocke darf nicht läuten.

## Geschichte
Im Garten der Mönche hängt eine Bronzeglocke, die seit hundert Jahren schläft. Sagt man, ein Läuten würde alles Ungeheuer der Gegend wecken. Die Horde zieht schon heran, und jeder Treffer an der Glocke wäre Beginn der Katastrophe. Die junge Mönchin Mio bittet dich, den Garten zu halten. Alva meint, die Glocke habe einmal dem Siegel gedient; ein Zusammenhang für spätere Akte.

## Tageszeit und Licht
Früher Morgen, kühles Rosa und Hellgrün, tiefstehende Sonne rechts, Nebel über dem Teich. Lichtquellen: Papierlaternen (noch brennend), Sonne.

## Palette
Basis `map-dusk-grass-light`, `map-dusk-grass`, `map-dusk-shallow` (grep TOKENS.md), Wasser `water-a`/`water-b`. Neu: `neu: blossom-pink` (zartes Kirschrosa), `neu: temple-red` (Lack, gedeckt), `neu: mist-lilac` (Nebel mit Lila-Stich).

## Große Elemente im Feld (Hindernisse)
- Pagode mit Glocke: (10,4) (11,4) (10,5) (11,5).
- Lotusteich mit Steininsel: (16,2) (17,2) (18,2) (16,3) (17,3) (18,3) (17,4).
- Großer Kirschbaum: (0,8) (1,8) (0,9) (1,9).
- Glockenhaus-Nebengebäude: (16,10) (17,10) (16,11) (17,11).
- Steinlaterne: (6,8).
Spielwert: Hindernisse nicht bebaubar; der Teich ist reine Optik-Sperre, kein Wasserweg.

## Deko
Fallende Blütenblätter, Moosstein, Bambusrand, Trittsteine, Koi im Teich, Papierlaternen, Gebetsbänder, Harke im Sandgarten (Zen-Muster, gebogen, nicht gerade).

## Bewegung
Blütenblätter treiben, Nebelbänder ziehen, Koi schwimmen, Lotus wippt, Laternen flackern, Glocke schwingt unmerklich, Libelle am Teich.

## Außenrand
Bambus und Kirschbäume setzen sich nach außen fort, rechts oben ferne Berge im Dunst. Sparsam (bis 2560x1440).

## Wiederverwendet (Index-ID)
`nebel-band` (2c), Laternen (`props.js`), Funkeln/Wasserglanz (Eiswelt `eisglitzer` als Vorbild), Holzbrücke (Wiese). Neu: Pagode, Kirschbaum, Lotus, Koi, Zen-Sand.

## Mechanik-Idee (nur Vorschlag)
Glocke: wer die Glocke trifft (Streuschaden) lässt sie klingen und weckt Gegner schneller. Braucht /grillme; Karte steht ohne.

## Bauplätze
217 (280 minus 43 Wegkacheln minus 20 Hindernisse). Weg `weg.json` / `weg.svg`: Start links oben, Rückwärtsbogen in der Mitte, Ziel rechts.

## Musik-Stimmung (Auswahl macht der Mensch)
Sanft, Flöte und Koto, Wassertropfen.

**Empfehlung:** Zweite Wahl nach A, weil hell und freundlich gut zum Spielgefühl passt und Rosa im Spiel fehlt.
**Risiko:** Asiatische Motive müssen respektvoll und ohne Klischee gemalt werden; Pagode ist ein großes neues Bauwerk.
