# Konzept B: Regenmühle "Die Mühle am grauen Bach"
Nachtlauf 21.12.2026 · Status: Vorschlag, wartet auf Wahl des Menschen

**Identität:** Eine Regenkarte im kühlen Abendlicht: ein Mühlbach, ein großes Wasserrad, nasse Wege voller Pfützen und im Fenster der Mühle ein warmes Licht.

## Geschichte
Der Müller Brom hat drei Tage kein Mehl gemahlen, denn die Horde zieht durchs Tal. Das Wasserrad dreht sich weiter und gibt der Mühle ein Herzschlagen, das man bis ins Dorf hört. Brom bittet dich, den Bach zu halten, bis der Regen nachlässt. Alva sagt, Regen sei das Versprechen einer Ernte. Gemütlich statt düster: warmes Lampenlicht gegen graues Wetter.

## Tageszeit und Licht
Später Nachmittag im Dauerregen, kühles Grau-Blau, weiche Wolkenschatten, warmes Gelb nur aus Fenstern und Laternen.

## Palette
Basis `map-graveyard-2` (gedämpftes Grün, per `grep`), Wasser `water-a`, `water-b`, Stein `stone-a`, `stone-b`, Holz `darkwood-a`, `darkwood-b`, Licht `gold-light`. Neu: `neu: rain-slate` (Wolkenblau-Grau), `neu: wet-moss` (nasses Moosgrün), `neu: lamp-glow` (warmes Fensterlicht).

## Große Elemente im Feld (Hindernisse)
- Wassermühle mit Rad: (13,3) (14,3) (15,3) (13,4) (14,4) (15,4).
- Mühlteich mit Schilf: (0,8) (1,8) (2,8) (0,9) (1,9) (2,9) (0,10) (1,10).
- Heuwagen unter Plane: (6,9) (7,9).
- Viehweide mit Unterstand: (18,4) (19,4) (18,5) (19,5).
- Fischerhütte am Bach: (5,11) (6,11) (5,12) (6,12).
Spielwert: Hindernisse nicht bebaubar, Weg frei, 211 Bauplätze.

## Deko
Pfützen mit Ringen, Regenschirm am Zaun, Trockengestell, Schilf, Entenfamilie, Trittsteine, Laternen, Mehlsäcke, Weidenzaun.

## Bewegung
Regenfäden und Ringe in Pfützen, Wasserrad dreht, Rauch aus dem Schornstein, Schilf wippt, Laternen flackern, Enten schwimmen.

## Außenrand
Nasser Wald und Weidenreihen setzen sich fort, rechts oben Hügel im Regendunst. Sparsam (bis 2560x1440).

## Wiederverwendet (Index-ID)
Laternen (`props.js`), Wasser und Brücke der Wiese, Nebelband (`nebel-band`, 2c), Rauch der Weihnachtsdorf-Häuser. Neu: Wasserrad, Regenschicht, Pfützen, Heuwagen.

## Mechanik-Idee (nur Vorschlag)
Nasser Boden verlangsamt Gegner im Regen leicht: braucht /grillme; Karte steht ohne.

## Bauplätze
211 (280 minus 45 Wegkacheln minus 24 Hindernisse). Weg `weg.json` / `weg.svg`: Start oben links, Rückwärtsbogen zur Mitte, Ziel rechts unten.

## Musik-Stimmung (Auswahl macht der Mensch)
Ruhig, Regen, Klavier und Cello.

**Empfehlung:** Zweite Wahl; Wetter ist neu, aber Regen ist im Spiel bisher nur als Wert vorgesehen und braucht eine saubere Regenschicht.
**Risiko:** Lesbarkeit der Türme im grauen Licht; Kontrast der Türme zum Boden prüfen.
