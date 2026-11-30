# Start-EndlosHintergrund (B-264): eigener Hintergrund der Kartenauswahl im Modus Endlos (Abenddämmerung zum Horizont)
Fläche: https://claude.ai/artifact/KdsE2eFUsZ6ypxBohGYa2m#artboard-Main (Variante V1, vom Menschen gewählt 30.11.). Backlog: B-264. Stand: main@5ecdcb7.

## Fassung A: Weg über Hügelketten (B-265, ersetzt Hügel, Weg, Steine, Fahne, Sonne von unten)
Fläche: https://claude.ai/artifact/KdsE2eFUsZ6ypxBohGYa2m#artboard-Weg-A (vom Menschen gewählt 30.11.). Kritik am ersten Stand: Weg endete auf dem Hügel, ging nicht ins Unendliche.
- Ein SVG-Streifen, viewBox `0 0 1920 380`, unverzerrt (`preserveAspectRatio='xMidYMax meet'` bzw. Hintergrundgröße `100% auto`), unten bündig. Darin liegen Sonne, alle Hügelketten, Wegstücke, Steine und Fahne, damit sie beim Skalieren am Weg bleiben. Bäume bleiben eigene Ebenen wie unten.
- Koordinaten unten sind in der 1920 × 1080-Fläche; im Streifen y − 700, Flächen mit `V390 H-10 Z` schließen.
- Reihenfolge (hinten → vorn): Sonne, dann je Kette: Fläche, Wegstück (per `clipPath` auf die eigene Kette beschnitten), Kuppenlinie der Kette nochmals in `ink` darüber. Die nächstnähere Kette verdeckt so den Fuß jedes Wegstücks: der Weg verschwindet hinter jeder Kuppe und taucht schmaler wieder auf.
- Sonne: wie unten (Hof, Scheibe, 2 Streifen), 240er-Kasten oben links bei (1540, 712).
1. Kette 1 `endless-hill-haze` (#e49a80), Umriss `ink` 2: `M-10 856 Q260 826 560 850 Q980 876 1360 848 Q1560 834 1660 854 Q1800 866 1930 846`
   Weg `endless-path-far` (#f3d6a0), Umriss 1,5: `M1530 880 C1570 870 1618 860 1650 846 L1668 846 C1640 862 1594 874 1556 884 Z`
   Glanz: Ellipse (1660, 853) rx 44 ry 6, `cream`, Deckkraft 0,85.
2. Kette 2 `endless-hill-far` (#c9707a), Umriss 2,5: `M-10 890 Q320 852 700 880 Q1100 906 1500 874 Q1720 858 1930 882`
   Weg `path-mid` (#e8c185), Umriss 2: `M1350 928 C1392 906 1442 888 1490 866 L1516 864 C1480 886 1432 910 1404 930 Z`; Mittelstreifen `cream` 1,6, Strich 5 5.
3. Kette 3 `endless-hill-mid` (#8a4f6e), Umriss 3: `M-10 942 Q360 902 760 932 Q1040 952 1300 918 Q1560 886 1930 926`
   Weg `path-earth` (#d5a566), Umriss 3: `M1060 978 C1120 956 1196 932 1262 906 L1324 902 C1270 932 1204 960 1162 982 Z`; Mittelstreifen `path-mid` 3,5, Strich 10 8.
4. Kette 4 `endless-hill-near` (#4e3656), Umriss 4: `M-10 1002 Q260 972 560 990 Q820 1004 1060 970 Q1240 946 1500 962 Q1720 976 1930 960`
   Weg `path-earth`, Umriss 4: `M1230 1090 C1190 1040 1100 1000 1040 952 L1180 942 C1260 990 1480 1030 1660 1090 Z`; Mittelstreifen `M1445 1090 C1350 1040 1190 992 1110 948`, `path-mid` 7, Strich 26 18.
- Lagen (Fläche, oben links, B × H): Stein 25 (1420, 915) 64 × 100; Stein 50 (1262, 895) 35 × 55; Stein 75 (1470, 862) 22 × 34; Fahne (1196, 885) 30 × 40 (steht an Kuppe 3, Weg läuft weiter: kein „Ende“). Formen von Stein/Fahne wie unten.
- Bäume wie bisher (170 × 230, links/rechts −40 px, bottom 90 px).
- Fußzeile: unter `.start-hint`/`.start-keys` darf nur `endless-hill-near` liegen (Tastenzeile endet bei jeder Breite um x 1055). Unter 1920 px Breite (`max-width: 1919.98px`, gilt auch am Handy) das nahe Wegstück (Kette 4) per Media Query nach rechts verschieben, sodass es hinter/neben den runden Knöpfen unten rechts ausläuft (Kette-4-Wegstück +400 nach rechts, Stein 25 +50; Streifen als Variable `--endless-strip`, die Media Query tauscht nur die Variable).
- Handy quer: derselbe Streifen unverzerrt, Höhe `calc(100vw * 380 / 1920)` (ca. 167 px bei 844); Abweichung von der früheren 120-px-Regel ist gewollt.
- Abnahme zusätzlich: Weg in 4 Stücken sichtbar, jedes schmaler als das davor; Fahne nicht am Wegende; unter der Fußzeile bei 1280, 1366, 1920 kein heller Weg; Handy-Hügel unverzerrt.
- Die Abschnitte unten beschreiben den ersten Stand (B-264); wo sie widersprechen, gilt dieser Abschnitt.

## Maße
- Ebene `#start-screen::after`, gebaut wie das Albtraum-`::before` (style.css ab Zeile 476): `content:''; position:fixed; inset:0; z-index:-1; opacity:0; transition:opacity .45s; pointer-events:none`; sichtbar mit `#start-screen.endless::after { opacity:1 }`.
- CSS-Hintergrundebenen, oben zuerst:
  1. Baum links 170 × 230 bei `left -40px bottom 90px`; Baum rechts gespiegelt bei `right -40px bottom 90px` (Busch auf der Außenseite: links cx 36, rechts cx 134).
  2. Meilensteine (SVG 64 × 100): „25“ 51 × 80 bei `left 54vw bottom 70px` (rechts neben dem Weg, frei von der Tastenzeile); „50“ 40 × 62 bei `left 58.5vw bottom 108px`; „75“ 26 × 40 bei `left 63.5vw bottom 165px`.
  3. Fahne 36 × 48 bei `left 71.2vw bottom 192px`.
  4. Hügel mit Weg: `left bottom / 100% 300px` (viewBox 0 0 1280 300, `preserveAspectRatio='none'`).
  5. Sonne 240 × 240 bei `right 140px bottom 60px`.
  6. Sterne: 5 × `radial-gradient(circle at X Y, bolt 0 1.5px, transparent 2.5px)` bei 6% 8%, 15% 22%, 91% 6%, 96% 24%, 3% 34%.
  7. Himmel: linearer Verlauf (siehe Tokens).
- Handy quer (bestehende Media-Query des Handy-Starts, style.css ca. Zeile 1033): Hügel `100% 120px`; Bäume, Steine, Fahne ×0,45 (Bodenabstände ×0,4: Bäume 36, Steine 5/43/66, Fahne 77); Sonne 92 × 92 bei `right 30px bottom 26px`.

## Tokens
- Himmel: `linear-gradient(endless-sky-a 0%, endless-sky-b 34%, endless-sky-c 62%, endless-sky-d 82%, gold-btn-a 100%)` = #3f2f6b, #7e4486, #d9707e, #f6a65e, #ffd45a.
- Hügel fern `endless-hill-far` (#c9707a), mitte `endless-hill-mid` (#8a4f6e), nah `endless-hill-near` (#4e3656); Umriss `ink` (#2b1a10) 4 px.
- Weg `path-earth` (#d5a566), Mittellinie `path-mid` (#e8c185) 5 px gestrichelt 14/12.
- Sonne: Hof `gold-light` (#ffe27a) Deckkraft 0,35, Scheibe `gold-light` mit `ink` 4 px, zwei Streifen `gold-btn-b` (#e08a1c) 6 px.
- Stein `stone-a` (#e3d2b0), Kante `stone-b` (#b9a283), Zahl `ink` in `display`-Schrift 22.
- Medaillen (radial 35 %/30 %, r 70 %): 25 `badge-bronze-a`→`badge-bronze-b` (#f0b47a→#8a4f24), 50 `badge-silver-a`→`badge-silver-b` (#ffffff→#8f9aa6), 75 `gold-light`→`gold-btn-b`.
- Fahne `gold-btn-a` (#ffd45a) mit ∞-Schleife in `ink`.
- Bäume: Stamm `wood-fig-b` (#8a5326), Krone `endless-leaf-a` (#7a6a3a), Busch `endless-leaf-b` (#4e4a2c), Lichtkante `endless-sky-d` 5 px.
- Sterne `bolt` (#fff6a8).
- Alle neuen Tokens (`endless-*`) sind schon in `docs/design/system/` eingetragen.

## Formen/SVG
SVGs als data-URI wie die bestehenden Hügel/Bäume (style.css Zeile 462ff.), Hex-Werte dort wie oben.
- Hügel fern: `M-10 118 Q180 70 400 104 T860 92 T1290 100 V310 H-10 Z`
- Hügel mitte: `M-10 172 Q300 112 640 160 T1290 140 V310 H-10 Z`
- Hügel nah: `M-10 196 Q260 160 520 192 T1290 182 V310 H-10 Z`
- Weg (Fläche): `M430 310 C470 252 560 232 640 202 S822 140 906 102 L918 102 C866 150 770 192 724 214 S630 268 660 310 Z`
- Weg-Mittellinie: `M545 310 C566 262 624 236 684 208 S834 148 912 104` (fill none)
- Alle Hügel-/Weg-Pfade mit `vector-effect='non-scaling-stroke'`.
- Sonne (viewBox 240): `circle 120,120 r118` Hof; `circle 120,120 r88` Scheibe; Streifen `M60 140 Q120 150 180 140` und `M74 166 Q120 174 166 166`, round caps.
- Baum (viewBox 170 × 230): `rect x76 y130 w18 h100 rx4`; Krone `circle 85,98 r58`; Busch `circle cx,170 r32`; Lichtkante `M58 70 Q70 52 92 50` round.
- Stein (viewBox 64 × 100): `M8 96 V34 Q8 12 32 12 Q56 12 56 34 V96 Z` (stone-a, ink 4); Kante `M14 92 V40` (stone-b 5, round); Medaille `circle 32,30 r15` (Verlauf, ink 3,5); Zahl `text x32 y72 text-anchor middle`.
- Fahne (viewBox 60 × 80): Mast `M14 78 V6` (ink 5, round); Tuch `M16 8 H56 L48 22 L56 36 H16 Z` (gold-btn-a, ink 3,5); ∞ `M27 22 C27 15 35 15 36 22 C37 29 45 29 45 22 C45 15 37 15 36 22 C35 29 27 29 27 22 Z` (none, ink 3).

## Zustände
- Nur im Modus Endlos sichtbar (`#start-screen.endless`); Wechsel blendet 0,45 s über, bei `prefers-reduced-motion` ohne Überblendung (bestehende Regel um `::after` erweitern).
- Fußzeile (`.start-hint`, `.start-keys`) im Endlos-Modus wie im Albtraum: `muted` mit ink-Schatten (bestehende Albtraum-Regel style.css ca. Zeile 727 um `.endless` erweitern). Kontrast auf `endless-hill-near` ca. 7:1.
- Keine Vignette, kein Abdunkeln am Rand.

## Betroffene Dateien
- `style.css`: neuer Block direkt nach dem Albtraum-`::before`, Handy-Werte in der bestehenden Handy-Media-Query.
- `src/`, `index.html`: keine Änderung (Klasse `.endless` setzt `src/screens.js:479` schon).

## Tests
- Neu in `tests/e2e/`: Startbildschirm im Modus Endlos → `getComputedStyle(#start-screen, '::after').opacity` ist `1`; bei Normal und Albtraum `0`.
- Bestehende e2e-Tests zum Startbildschirm bleiben unverändert grün.

## Messbare Abnahme
- 1920 × 1080: Sonne, sichtbarer Weg und Stein „25“ liegen außerhalb der Rechtecke von Kartenbuch und Reitern (Screenshot).
- 1280 × 720 und 844 × 390: Tastenzeile unten lesbar (Screenshot).
- Normal und Albtraum sehen unverändert aus.
- `npm test` und `npm run test:e2e` grün.
