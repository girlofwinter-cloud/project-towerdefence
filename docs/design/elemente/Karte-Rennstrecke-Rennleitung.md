# Karte-Rennstrecke-Rennleitung: Rennleitung im rechten Rand des Grand-Prix-Rings neu gezeichnet; Leitplanken rechts und unten entfallen
Fläche: https://claude.ai/artifact/2kHMFEc5NyivL1u7vFdp5h („Grand-Prix-Ring: Rennleitung neu“, Variante A). Stand: main@fd21b04.
**Gewählt: Variante A (Kanzelturm)**, Mensch 05.12.

## Maße
- Alle Werte in Entwurfs-px (Kachel 57, Feld 0..1140 x 0..798; Umrechnung ins Spiel mit K = TILE/57 wie bisher).
- Freier Streifen im rechten Rand: x 1140 (Feldrand) bis 1211 (Canvas-Kante) = 71 px. **Neue Mitte x 1177** statt 1186 (Mitte des Streifens). Mit 1186 dürfte nichts breiter als 50 px sein (1186 + 25 = 1211), dann bliebe der Turm schmal. Fuß bleibt y 330.
- Heute ragen Dach (1142..1230), Sockel (1148..1224) und Schrift (bis ca. 1222) über die Kante 1211 hinaus: bei 1920x1080 sieht man nur „RENNLEITU“ (Screenshot `shots/1920-race-rechts.png`).
- Variante A: breitestes Teil Dach 65,5 (1144..1209,5, mit Kontur 3 bis 1211); Höhe Fuß bis Dach 159 (heute 252), bis Mastspitze 206 (heute 308).
- Streckenposten `RACE_DECO.marshals[2]` von [1158, 250] nach **[1160, 410]** (stand sonst vor dem Turm, Box 1151..1169 x 366..413, frei bis Landeplatz y 568).
- Handy/andere Größen: keine eigene Anpassung, die Form liegt im Rasterbild; wichtig ist nur x ≤ 1211.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10, Hauptformen 3, Fenster/Band 2 |
| Sockel, Schaft, Balkon | `race-concrete` | #ddd5c4 (`C.concrete`) |
| Streifen am Schaft, Band am Sockel | `level-3` | #ff8a3d (`C.teams[0]`) |
| Glas (Kanzel, Fenster) | `race-glass-light` → `sky-a` | #cdeefa → #8fd0e8 (`url(#p-race-glass)`, `C.glass`) |
| Glanzstrich Kanzel | `cream` | #fff3d2, Deckkraft 0,8 |
| Dach | `flag-red` | #c4452f (`C.red`) |
| Karo-Band | `race-line` / `race-karo-dark` | `url(#p-karo)` |
| Tür | `sell-b` | #a8412c (`C.ads[1]`) |
| Mast | `ink` 5 + `race-steel` 2 | #9aa3ad |
| Schrift | `cream` auf `ink`-Umriss 3 | 10 px, textLength 62 |
| Nacht: Fenster, Schein | `nm-warm-light` | #ffe2a0 (`N.warm`) |
| Nacht: Köpfe | `race-night-figure` | #3a3044 (`N.figure`) |
| Lichtkante Beton | `race-concrete-light` (neu) | #f3ecdc |
| Schattenkante, Fugen, Flecken Beton | `race-concrete-dark` (neu) | #b0a58e |
| Lichtkante / Schattenkante Orange | `race-orange-light` / `race-orange-dark` (neu) | #ffb070 / #c8622a |
| Lichtkante Dach, Türkante | `race-red-light` (neu) | #e2785c |
| Schattenkante Dach | `flag-red-dark` | #8f2e20 |
| Lichtkante / Schattenkante Stahl (C) | `race-steel-light` / `race-steel-dark` (neu) | #c9d0d8 / #6b737d |
| Grasbüschel am Fuß | `path-groove` Wiese | #3a6a2c |
| Weicher Schatten | `ink` Deckkraft 0,12 (außen) und 0,2 (innen) | |
- neu: `race-glass-light` = #cdeefa, heller Glasverlauf oben (steht schon als `c.race.glass[0]` im Code, fehlt in TOKENS.md).
- neu: `race-concrete-light` #f3ecdc, `race-concrete-dark` #b0a58e, `race-orange-light` #ffb070, `race-orange-dark` #c8622a, `race-red-light` #e2785c, `race-steel-light` #c9d0d8, `race-steel-dark` #6b737d: Licht- und Schattenkanten der Rennleitung (gemalter Stil wie Bergwerk `rock` hell/dunkel). Im Code als neue Schlüssel in `c.race` (z. B. `concreteTone: [hell, dunkel]`, `orangeTone`, `redLight`, `steelTone`).

## Formen/SVG
**Stil (Mensch, 05.12.): gemalt wie die anderen Karten, keine lineal-geraden Rechtecke.** Vorbild `src/painted-mine.js` (`boulder` Z. 139-145, `gateFace` Z. 193-203). Regeln, die alle Teile befolgen:
- Wände als `wall()`: Seiten als Q-Kurve um 1,2-1,6 px nach außen gebaucht, Oberkante 1 px gewölbt, Wände oben 1-2 px schmaler als unten; ink 3, `stroke-linejoin="round"`.
- Lichtkante (helle Farbe) als eigener Strich innen links und oben (2,5 breit, Deckkraft 0,9), Schattenkante (dunkle Farbe) innen rechts und unten (2,5, Deckkraft 0,8), beide `stroke-linecap="round"`.
- Fenster: Ecken als Q-Kurven (r 2,2), Glasverlauf, 1-2 Spiegelstriche `cream` schräg (Deckkraft 0,85/0,7).
- Beton: 1-2 Fugen (`race-concrete-dark`, 1,5) und 2 Flecken (Ellipse, Deckkraft 0,45).
- Dach: Traufe als Bogen nach oben, Enden geschwungen, Überstand 1-3 px über die Wand; Lichtkante oben (`race-red-light`), Schattenkante unter der Traufe (`flag-red-dark`).
- Schatten: zwei weiche Ellipsen (ink 0,12 groß, ink 0,2 klein), um 2-3 px nach rechts versetzt; 2-3 Grasbüschel am Fuß.
- Alle Werte absolut in Entwurfs-px (X = 1177, Fuß 330); im Code als Helfer `wall`, `win`, `roof`, `door`, `mast`, `karoBand` in `painted-race.js` nachbauen (Generator mit genau diesen Formeln: Scratchpad `gen2.mjs`, Funktionen ab „Gemalter Stil“) oder die Strings unten 1:1 als Template übernehmen und Zahlen relativ zu `X`/`foot` schreiben.

### Config `src/config.js`
```js
// RACE_DECO
control: { x: 1177, foot: 330, base: [60, 40], shaft: [36, 60], stripe: 8, karoH: 10, deck: [62, 6], glass: [50, 62, 34],
  roof: [65.5, 52, 11], mastTop: 124, beacon: [1203, 163], font: 10, textY: 348, maxW: 62, text: 'RENNLEITUNG' },
// glass = [Breite unten, Breite oben, Höhe] (Kanzel schräg nach außen), roof = [Breite unten, oben, Höhe]
rails: [[-21, 196, -21, 536], [300, -2, 1000, -2]],   // rails[2] (rechts) und rails[3] (unten) LÖSCHEN
marshals: [[-152, 300], [-152, 470], [1160, 410], [300, 846]],
// RACE_NIGHT
control: { glow: [22, 18, 0.7], inset: 3, glass: 0.9, heads: [[-10, -12], [14, -11]], headR: 3.4, beaconR: 3.5 },
```
`controlFlag` bleibt (Fahne hängt an [x, mastTop] = [1177, 124], reicht bis x 1148,5). `beacon` neu [1203, 163] (rechte Dachecke).

### Ableitung (A)
`by = foot - base[1]` (290), `sy = by - shaft[1]` (230), `ky = sy - karoH` (220), `cb = ky - deck[1]` (214 = Kanzel unten), `gy = cb - glass[2]` (181), `ry = gy - roof[2]` (171). Box für `raceDecoParts`: `[X - roof[0]/2 - 2, mastTop - 2, X + roof[0]/2 + 2, textY + 3]` = [1142.25, 122, 1211.75, 351].

### A Kanzelturm, Tag (Reihenfolge = Zeichenreihenfolge; ersetzt `raceDecoSvg` Z. 363-379)
Farben im String als Hex; Zuordnung siehe Tokens. `url(#p-race-glass)` und `url(#p-karo)` gibt es schon.
```svg
<ellipse cx="1180" cy="331" rx="36" ry="6.5" fill="#2b1a10" opacity="0.12"/>
<ellipse cx="1179" cy="330" rx="32" ry="4.5" fill="#2b1a10" opacity="0.2"/>
<path d="M1144 331 Q1144 327 1142 324 M1148 331 Q1148 326 1149 322 M1152 331 Q1152 327 1154 325" fill="none" stroke="#3a6a2c" stroke-width="2" stroke-linecap="round"/>
<path d="M1202 331 Q1202 327 1200 324 M1206 331 Q1206 326 1207 322 M1210 331 Q1210 327 1212 325" fill="none" stroke="#3a6a2c" stroke-width="2" stroke-linecap="round"/>
<path d="M1177 172 V124" stroke="#2b1a10" stroke-width="5" stroke-linecap="round"/>
<path d="M1177 172 V124" stroke="#9aa3ad" stroke-width="2" stroke-linecap="round"/>
<path d="M1176.4 169 V127" stroke="#c9d0d8" stroke-width="0.9" stroke-linecap="round"/>
<ellipse cx="1177" cy="124" rx="2.4" ry="2" fill="#9aa3ad" stroke="#2b1a10" stroke-width="1.5"/>
<path d="M1203 172 V166" stroke="#2b1a10" stroke-width="3" stroke-linecap="round"/>
<path d="M1158 291 Q1157.8 260 1160 229 Q1177 228.16 1194 229 Q1196.2 260 1196 291 Q1177 291.8 1158 291 Z" fill="#ddd5c4" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1161.1 285.9 Q1160.9 260 1163.1 232.1 Q1170.2 231.5 1178.7 231.38" fill="none" stroke="#f3ecdc" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>
<path d="M1190.9 234.1 Q1193.1 260 1192.9 287.9 Q1184.6 288.5 1177 288.4" fill="none" stroke="#b0a58e" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
<path d="M1158.4 290 Q1158 260 1160.3 230 L1167.5 229.8 Q1166.3 260 1166.8 290 Z" fill="#ff8a3d" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1161.6 286 Q1161.3 260 1163 233" fill="none" stroke="#ffb070" stroke-width="1.8" stroke-linecap="round"/>
<path d="M1169 260 Q1180 259 1192 260.5" fill="none" stroke="#b0a58e" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="1190" cy="284" rx="3" ry="1.65" fill="#b0a58e" opacity="0.45"/>
<ellipse cx="1170" cy="236" rx="2" ry="1.1" fill="#b0a58e" opacity="0.45"/>
<path d="M1175.2 239 Q1180 238.2 1184.8 239 Q1187 239 1187 241.2 Q1187.6 247 1187 252.8 Q1187 255 1184.8 255 Q1180 255.6 1175.2 255 Q1173 255 1173 252.8 Q1172.4 247 1173 241.2 Q1173 239 1175.2 239 Z" fill="url(#p-race-glass)" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1175.5 252.5 L1179.72 241.5" stroke="#fff3d2" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<path d="M1180 252.5 L1182.52 246.2" stroke="#fff3d2" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
<path d="M1175.2 265 Q1180 264.2 1184.8 265 Q1187 265 1187 267.2 Q1187.6 273 1187 278.8 Q1187 281 1184.8 281 Q1180 281.6 1175.2 281 Q1173 281 1173 278.8 Q1172.4 273 1173 267.2 Q1173 265 1175.2 265 Z" fill="url(#p-race-glass)" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1175.5 278.5 L1179.72 267.5" stroke="#fff3d2" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<path d="M1180 278.5 L1182.52 272.2" stroke="#fff3d2" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
<path d="M1159 220 Q1177 218.8 1195 220 L1195.4 230 Q1177 229 1158.6 230 Z" fill="url(#p-karo)" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1147 330 Q1146.4 310 1149 290 Q1177 288.88 1205 290 Q1207.6 310 1207 330 Q1177 330.8 1147 330 Z" fill="#ddd5c4" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1150.1 324.9 Q1149.5 310 1152.1 293.1 Q1165.8 292.3 1179.8 292.14" fill="none" stroke="#f3ecdc" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>
<path d="M1201.9 295.1 Q1204.5 310 1203.9 326.9 Q1189 327.5 1177 327.4" fill="none" stroke="#b0a58e" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
<path d="M1149 290 Q1177 287.8 1205 290 L1205.5 296.5 Q1177 294.8 1148.6 296.5 Z" fill="#ff8a3d" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1152 291.8 Q1170 290.3 1186 291" fill="none" stroke="#ffb070" stroke-width="1.6" stroke-linecap="round"/>
<path d="M1153.2 303 Q1158 302.2 1162.8 303 Q1165 303 1165 305.2 Q1165.6 309 1165 312.8 Q1165 315 1162.8 315 Q1158 315.6 1153.2 315 Q1151 315 1151 312.8 Q1150.4 309 1151 305.2 Q1151 303 1153.2 303 Z" fill="url(#p-race-glass)" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1153.5 312.5 L1157.72 305.5" stroke="#fff3d2" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M1158 312.5 L1160.52 308.4" stroke="#fff3d2" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
<path d="M1191.2 303 Q1196 302.2 1200.8 303 Q1203 303 1203 305.2 Q1203.6 309 1203 312.8 Q1203 315 1200.8 315 Q1196 315.6 1191.2 315 Q1189 315 1189 312.8 Q1188.4 309 1189 305.2 Q1189 303 1191.2 303 Z" fill="url(#p-race-glass)" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1191.5 312.5 L1195.72 305.5" stroke="#fff3d2" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M1196 312.5 L1198.52 308.4" stroke="#fff3d2" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
<path d="M1170 330 V310 Q1170 305 1177 305 Q1184 305 1184 310 V330 Z" fill="#a8412c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1172.5 328 V310 Q1172.5 307.5 1176 307.3" fill="none" stroke="#e2785c" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="1181" cy="320.5" r="1.1" fill="#2b1a10"/>
<path d="M1152 321 H1163 M1191 321 H1202" fill="none" stroke="#b0a58e" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="1158" cy="326" rx="3.5" ry="1.93" fill="#b0a58e" opacity="0.45"/>
<ellipse cx="1199" cy="299" rx="2.5" ry="1.38" fill="#b0a58e" opacity="0.45"/>
<path d="M1147 214 Q1177 212.6 1207 214 Q1209.5 217 1207 220.5 Q1177 219.8 1147 220.5 Q1144.5 217 1147 214 Z" fill="#ddd5c4" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M1149 215.6 Q1177 214.4 1203 215.6" fill="none" stroke="#f3ecdc" stroke-width="1.6" stroke-linecap="round"/>
<path d="M1152 214 Q1148 198 1146.5 181.5 Q1177 179 1207.5 181.5 Q1206 198 1202 214 Q1177 215.5 1152 214 Z" fill="url(#p-race-glass)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1167 214 Q1165 197 1164.5 180.5 M1187 214 Q1189 197 1189.5 180.5" fill="none" stroke="#2b1a10" stroke-width="2"/>
<path d="M1153.5 208 L1159 186 M1158.5 209 L1162.5 194" stroke="#fff3d2" stroke-width="2.3" stroke-linecap="round" opacity="0.85"/>
<path d="M1172 209 L1176.5 187" stroke="#fff3d2" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
<path d="M1192 209 L1195.5 193" stroke="#fff3d2" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
<path d="M1150 212 Q1177 213 1203.5 212" fill="none" stroke="#8fd0e8" stroke-width="2" opacity="0.9"/>
<path d="M1144 182 Q1145 176 1151 171 Q1176.75 168.5 1203 171 Q1208.5 176 1209.5 182 Q1176.75 179.2 1144 182 Z" fill="#c4452f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1153.5 173.3 Q1176.75 170.7 1199 173.2" fill="none" stroke="#e2785c" stroke-width="2.4" stroke-linecap="round"/>
<path d="M1148 179.8 Q1176.75 177.4 1205.5 179.8" fill="none" stroke="#8f2e20" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
<text x="1177" y="348" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="10" fill="#fff3d2" textLength="62" lengthAdjust="spacingAndGlyphs" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" paint-order="stroke">RENNLEITUNG</text>
```
### A Kanzelturm, Nacht (`nightControlSvg`, ersetzt Z. 619-632; Rotlicht `race-beacon` wie heute an `beacon`)
Schein: Mitte (1177, 197), rx = glass[1]/2 + glow[0] = 53, ry = glass[2]/2 + glow[1] = 35. Kanzel warm als eingerücktes Trapez (inset 3), Köpfe relativ zu `cb` (214).
```svg
<ellipse cx="1177" cy="197" rx="53" ry="35" fill="url(#p-rn-window)"/>
<path d="M1155.6 211 Q1152.4 198 1151 184.4 Q1177 182.4 1203 184.4 Q1201.6 198 1198.4 211 Q1177 212.2 1155.6 211 Z" fill="#ffe2a0" opacity="0.9"/>
<circle cx="1167" cy="202" r="3.4" fill="#3a3044"/>
<circle cx="1191" cy="203" r="3.4" fill="#3a3044"/>
<path d="M1167 214 Q1165 197 1164.5 180.5 M1187 214 Q1189 197 1189.5 180.5" fill="none" stroke="#2b1a10" stroke-width="2"/>
<path d="M1175.2 239 Q1180 238.2 1184.8 239 Q1187 239 1187 241.2 Q1187.6 247 1187 252.8 Q1187 255 1184.8 255 Q1180 255.6 1175.2 255 Q1173 255 1173 252.8 Q1172.4 247 1173 241.2 Q1173 239 1175.2 239 Z" fill="#ffe2a0" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1175.2 265 Q1180 264.2 1184.8 265 Q1187 265 1187 267.2 Q1187.6 273 1187 278.8 Q1187 281 1184.8 281 Q1180 281.6 1175.2 281 Q1173 281 1173 278.8 Q1172.4 273 1173 267.2 Q1173 265 1175.2 265 Z" fill="#ffe2a0" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1153.2 303 Q1158 302.2 1162.8 303 Q1165 303 1165 305.2 Q1165.6 309 1165 312.8 Q1165 315 1162.8 315 Q1158 315.6 1153.2 315 Q1151 315 1151 312.8 Q1150.4 309 1151 305.2 Q1151 303 1153.2 303 Z" fill="#ffe2a0" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1191.2 303 Q1196 302.2 1200.8 303 Q1203 303 1203 305.2 Q1203.6 309 1203 312.8 Q1203 315 1200.8 315 Q1196 315.6 1191.2 315 Q1189 315 1189 312.8 Q1188.4 309 1189 305.2 Q1189 303 1191.2 303 Z" fill="#ffe2a0" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<text x="1177" y="348" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="10" fill="#fff3d2" textLength="62" lengthAdjust="spacingAndGlyphs" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" paint-order="stroke">RENNLEITUNG</text>
```

### B, C: verworfen (Mensch 05.12.: Variante A, Mitte x 1177 ok, Streckenposten nach [1160, 410] ok). Entwürfe auf der Fläche https://claude.ai/artifact/2kHMFEc5NyivL1u7vFdp5h

## Zustände
- Tag (Normal): wie oben; Karofahne (`controlFlag`, flutter) und Rotlicht (beacon) in der Bewegungsschicht wie heute, nur an neuen Punkten.
- Albtraum-Nacht: Tag-Form unter der Dunkelheit (`race-control`), darüber `race-control-lit` (Schein, warme Kanzel, Köpfe, warme Fenster, Schrift, Rotlicht).
- reduced motion: unverändert (Fahne still, Rotlicht an).
- Information nicht nur über Farbe: Schrift „RENNLEITUNG“ bleibt; cream auf ink-Umriss (Kontrast ca. 15:1).
- Tippziel: entfällt, reine Deko.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | Palette `c.race` um die neuen Licht-/Schattentöne ergänzen; `RACE_DECO.control` neu (s. o.), `rails` nur noch 2 Einträge, `marshals[2]` → [1160, 410], `RACE_NIGHT.control.glow` [22, 18, 0.7]; Kommentare Z. 1446-1448 anpassen |
| `src/painted-race.js` | Helfer `wall`, `win`, `roof`, `door`, `mast`, `karoBand`, `softShadow`, `tufts` (gemalter Stil, s. Formen); `raceDecoSvg` Rennleitung (Z. 363-379) neu nach Ableitung; `nightControlSvg` (Z. 619-632) Trapez-Kanzel, Köpfe relativ zu `cb`; `raceDecoParts` Box: `[X - roof[0]/2 - 2, mastTop - 2, X + roof[0]/2 + 2, textY + 3]` (heute rechts `base[0]/2 + 4`) |
| `src/nm-maps/race.js` | keine (CONTROL_FLAG und BEACON lesen `RD.control`) |
Klassen `race-control`, `race-control-lit`, `race-beacon` bleiben (Tests in `tests/painted.test.js` Z. 760-767).

## Tests
- Bleiben grün ohne Änderung: `tests/decor.test.js` „B-268 Rennstrecke: Rand-Deko nicht auf Wegkacheln …“ (Teile 19 → 17, Grenze ≥ 15), „dayReserve deckt alle Deko-Boxen“; `tests/painted.test.js` Nacht-Klassen und Reihenfolge (Z. 743-767).
- Neu in `tests/decor.test.js`: „Rennleitung liegt ganz im rechten Rand“: control-Box x0 ≥ 1140 und x1 ≤ 1212, Mastfahne `x - 28.5 ≥ 1140`, beacon x ≤ 1211.
- Neu in `tests/decor.test.js`: „keine Leitplanke rechts und unten“: kein Eintrag in `RACE_DECO.rails` mit x > 1100 oder y > 700.

## Messbare Abnahme
- Grand-Prix-Ring, 1920x1080, Screenshot rechter Rand: Dach, Kanzel und Schrift „RENNLEITUNG“ vollständig (nicht angeschnitten), keine senkrechte Leitplanke links neben dem Turm.
- 1280x800 und 2560x1440: Turm vollständig, Leitplanke unten (y 802) fehlt, Streckenposten unter der Schrift.
- Albtraum Grand-Prix-Ring 1920x1080: warmer Schein sitzt mittig auf der Kanzel (Abweichung ≤ 3 px), Rotlicht blinkt an der rechten Dachecke, Fahne am Mast.
- Optik entspricht `Main.dc.html` Variante A (Vergleichsbild im PR): keine lineal-geraden Wände, Licht- und Schattenkante an Schaft, Sockel und Dach sichtbar, Spiegelstriche in jedem Fenster.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
