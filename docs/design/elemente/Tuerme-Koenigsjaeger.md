# Tuerme-Koenigsjaeger (B-257): Pfeilturm als „Jäger“: Stufe 1–2 mit Giftköcher, Höchststufe „Königsjäger“ (neue Figur statt Adlerhorst, Mehrfachschuss bleibt)
Fläche: https://claude.ai/artifact/4xqpggtFS2Cp3CoQ6DKZom#artboard-Netz (Variante D · Prunk), Stufe 1–2: #artboard-Main. Backlog: B-257. Stand: agent/design-turmrollen@e76eda1.

## Maße
- Stufe 1–2: Box bleibt `TOWER_SVG.arrow` 68 × 90 Entwurfs-px, `towerScale.arrow` 1.15. Neu: Köcher rechts am Körper, Box 14,4 × 22,4 bei (52, 46); Fläschchen links an der Zinne, Box 12,6 × 16,2 bei (4, 48). Stufe 2: zweites Fläschchen × 0,8 bei (14, 54). Lage im Entwurf prüfen, Köcher darf 0–4 px über den Körperrand ragen.
- Stufe 3 „Königsjäger“: Box `TOWER_SVG3.arrow` 80 × 140 (wie Adlerhorst), `towerScale3.arrow` 1. Inhalt aus der Prototyp-Fläche (160er-Raster) mit `translate(-10 44) scale(0.6)`: belegt x 3–75, y 35–135. Körper 48 px breit (≤ 74), Zinnen 60, nur Ballista-Spitze bis 75.
- Fußpunkt: Schattenmitte (38, 134,6) auf `towerFoot` wie heute.
- Kein drehender Teil (Ballista zeigt nach rechts oben, wie Adlerhorst die Armbrust). Mündung für Giftpfeil-Salve (Mehrfachschuss, bis 3 Pfeile) und Netz: Ballista-Spitze, Box-Koordinaten (72, 68) → `MASTER_FX.multishot.muzzle` von [40, 48] auf [72, 68].
- Desktop 1280x800 (Kachel 48,5 px): etwa 68 × 119 px wie Adlerhorst; Handy quer (Kachel 31,3 px): 44 × 77 px.
- 40-px-Lesbarkeit (Turmknopf, Handy): Erkennung über Silhouette (hoher Bannermast links), Banner `card-icon-bg`, Gold und grünen Punkt des Fläschchen-Regals (Schein r 15 im 160er-Raster = 9 Box-px).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink`, `stroke-figure` | #2b1a10, im 160er-Raster 4 → Box 2,4 |
| Marmor | `marble-a` / `marble-b` / `marble-c` | #fbf7ef / #e2d9c8 / #b8ab95 |
| Goldkanten, Band, Wappen, Beschläge | `gold`, `gold-dark`, `gold-light` | #f2c14e, #b9851d, #ffe27a |
| Banner | `card-icon-bg`, Saum `ab-repair-b` | #5fae48, #3a8a3c |
| Konsolen, Ballista, Regal | `wood-fig-a`, `wood-fig-c`, `wood-fig-b` | #c88a4c, #a9703d, #8a5326 |
| Netzrolle | `path-mid` | #e8c185 |
| Feder | `flag-red`, Kiel `gold-light` | #c4452f, #ffe27a |
| Gesicht, Kappe | `skin`, `card-icon-bg` | #f2c9a0, #5fae48 |
| Fläschchen | `ice-a` (Glas), neu `poison` | #e8fbff, #a6e22e |
| Stufenzeichen | `level-3` | #ff8a3d (im SVG; entfällt, falls FIGURE_STYLE.badge es schon zeichnet) |
- neu: `poison` = #a6e22e, Gift (Pfeilspitzen, Fläschchen, Ring, Tropfen)
- neu: `poison-dark` = #4e7d12, Gift Schatten/Kontrastlinie
- neu: `poison-light` = #c8f27a, Gift-Text auf ink (Kontrast 13,1:1)

## Formen/SVG
`src/figures.js`, `TOWER_SVG3.arrow.svg` ersetzen (Box 80 × 140, `trim: []`). Das Banner ist `data-part="banners"`, Ruhe-Animation wie heute; in `FIGURE_STYLE.idle.arrow` `top` von 62 auf 39 (Aufhängung am Mast).
Stufenmarke: Das `<circle cx="120" cy="138">`/`<text>` am Ende weglassen, wenn `FIGURE_STYLE.badge` die Stufe schon zeichnet.
~~~html
<g transform="translate(-10 44) scale(0.6)">
<ellipse cx="80" cy="151" rx="54" ry="8" fill="rgba(20,30,40,.4)"/>
<g data-part="banners">
<path d="M36 54 V-14" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"/><path d="M36 54 V-12" stroke="#b9851d" stroke-width="2.5"/><circle cx="36" cy="-16" r="5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.5"/>
<path d="M38 -8 H70 Q66 2 70 12 Q66 22 70 32 L54 26 L38 32 Z" fill="#5fae48" stroke="#2b1a10" stroke-linejoin="round" stroke-width="3.5"/>
<path d="M41 -5 H65 Q62 2 65 11 Q62 20 65 28 L54 23 L41 28 Z" fill="none" stroke="#f2c14e" stroke-width="2"/><path d="M40 -6 V30" stroke="#3a8a3c" stroke-width="3"/>
<path d="M45 18 L60 3" stroke="#2b1a10" stroke-width="4.5" stroke-linecap="round"/><path d="M45 18 L60 3" stroke="#ffe27a" stroke-width="2" stroke-linecap="round"/><path d="M55 2 L63 0 L61 8 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M43 16 L44 22 L48 21 M46 13 L47 19" fill="none" stroke="#ffe27a" stroke-width="1.6" stroke-linecap="round"/>
</g>
<path d="M40 150 L48 86 H112 L120 150 Z" fill="#e2d9c8" stroke="#2b1a10" stroke-linejoin="round" stroke-width="4"/>
<path d="M50 88 L44 148 H56 L60 88 Z" fill="#fbf7ef"/><path d="M100 88 L104 148 H116 L110 88 Z" fill="#b8ab95" opacity=".7"/>
<path d="M44 106 H116 M43 128 H117 M66 88 V106 M94 88 V106 M58 106 V128 M80 106 V116 M102 106 V128 M70 128 V150 M92 128 V150" stroke="#b8ab95" stroke-width="1.8"/>
<path d="M46 148 L53 88 M114 148 L107 88" stroke="#f2c14e" stroke-width="2.5" stroke-linecap="round"/>
<path d="M40 150 L48 86 H112 L120 150 Z" fill="none" stroke="#2b1a10" stroke-linejoin="round" stroke-width="4"/>
<path d="M45 98 H115 L116 106 H44 Z" fill="#f2c14e" stroke="#2b1a10" stroke-linejoin="round" stroke-width="3"/><circle cx="52" cy="102" r="2" fill="#e3d2b0" stroke="#2b1a10" stroke-width="1"/><circle cx="66" cy="102" r="2" fill="#e3d2b0" stroke="#2b1a10" stroke-width="1"/><circle cx="80" cy="102" r="2" fill="#e3d2b0" stroke="#2b1a10" stroke-width="1"/><circle cx="94" cy="102" r="2" fill="#e3d2b0" stroke="#2b1a10" stroke-width="1"/><circle cx="108" cy="102" r="2" fill="#e3d2b0" stroke="#2b1a10" stroke-width="1"/>
<path d="M70 150 V132 Q80 120 90 132 V150 Z" fill="#8a5326" stroke="#2b1a10" stroke-linejoin="round" stroke-width="3"/><path d="M68 150 V131 Q80 116 92 131 V150" fill="none" stroke="#f2c14e" stroke-width="2.5"/><path d="M80 124 V150 M72 138 H77 M83 138 H88" stroke="#2b1a10" stroke-width="2"/>
<path d="M72 110 H88 V117 Q88 124 80 127 Q72 124 72 117 Z" fill="#f2c14e" stroke="#2b1a10" stroke-linejoin="round" stroke-width="2.5"/><path d="M76 123 L84 113 M81 112 L85 112 L85 116" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
<g><circle cx="38" cy="124" r="15" fill="#a6e22e" opacity=".35"/>
<path d="M24 133 H56" stroke="#2b1a10" stroke-width="7" stroke-linecap="round"/><path d="M24 133 H56" stroke="#c88a4c" stroke-width="3.5" stroke-linecap="round"/><path d="M28 135 Q30 142 36 140 M52 135 Q50 142 44 140" fill="none" stroke="#2b1a10" stroke-width="2.5"/>
<g stroke="#2b1a10" stroke-width="2"><rect x="28.5" y="113" width="5" height="4" rx="1.5" fill="#c88a4c"/><circle cx="31" cy="124" r="7" fill="#e8fbff"/><rect x="38.5" y="111" width="5" height="4" rx="1.5" fill="#c88a4c"/><circle cx="41" cy="122" r="8" fill="#e8fbff"/><rect x="48.5" y="113" width="5" height="4" rx="1.5" fill="#c88a4c"/><circle cx="51" cy="124" r="7" fill="#e8fbff"/></g>
<path d="M24.5 125 A6.5 6.5 0 0 0 37.5 125 Z M33.5 123 A7.5 7.5 0 0 0 48.5 123 Z M44.5 125 A6.5 6.5 0 0 0 57.5 125 Z" fill="#a6e22e"/><circle cx="38.5" cy="119" r="1.8" fill="#fff"/></g>
<circle cx="64" cy="46" r="12.5" fill="#f2c9a0" stroke="#2b1a10" stroke-linejoin="round" stroke-width="3.5"/>
<path d="M57 43 L62 45 M71 43 L66 45" stroke="#2b1a10" stroke-width="2.4" stroke-linecap="round"/><circle cx="60" cy="47.5" r="1.8" fill="#2b1a10"/><circle cx="68" cy="47.5" r="1.8" fill="#2b1a10"/><path d="M60 53 Q64 55.5 68 53" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linecap="round"/>
<path d="M72 34 Q86 6 108 -6 Q104 14 78 38 Z" fill="#c4452f" stroke="#2b1a10" stroke-linejoin="round" stroke-width="2.8"/><path d="M75 36 Q90 14 106 -4" fill="none" stroke="#ffe27a" stroke-width="2"/><path d="M84 24 L92 26 M90 16 L98 18" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M50 42 Q50 28 64 28 Q80 28 82 40 L90 42 Q78 46 50 42 Z" fill="#5fae48" stroke="#2b1a10" stroke-linejoin="round" stroke-width="3.5"/><path d="M52 40 Q66 43 82 40" fill="none" stroke="#f2c14e" stroke-width="2.2"/><circle cx="76" cy="37" r="2.6" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.3"/>
<g transform="translate(98 50) rotate(-14)">
<path d="M-6 10 L-2 20 M10 10 L6 20" stroke="#2b1a10" stroke-width="5" stroke-linecap="round"/>
<rect x="-16" y="-5" width="50" height="11" rx="3" fill="#c88a4c" stroke="#2b1a10" stroke-linejoin="round" stroke-width="3.5"/><path d="M-8 -5 V6 M4 -5 V6 M16 -5 V6" stroke="#f2c14e" stroke-width="2.5"/>
<path d="M28 -22 Q42 0 28 22" fill="none" stroke="#2b1a10" stroke-width="10" stroke-linecap="round"/><path d="M28 -22 Q42 0 28 22" fill="none" stroke="#a9703d" stroke-width="5" stroke-linecap="round"/>
<circle cx="28" cy="-22" r="4.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2"/><circle cx="28" cy="22" r="4.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2"/><circle cx="35" cy="0" r="2.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M28 -20 L12 0 L28 20" fill="none" stroke="#fff3d2" stroke-width="1.6"/>
<!-- Netzbündel an der Spitze: dynamisch (Zustand „bereit“), nicht im Sprite --></g>
<rect x="30" y="64" width="100" height="20" rx="4" fill="#fbf7ef" stroke="#2b1a10" stroke-linejoin="round" stroke-width="4"/><path d="M34 67 H126" stroke="#f2c14e" stroke-width="3"/><path d="M34 80 H126" stroke="#b8ab95" stroke-width="2"/>
<path d="M30 64 V50 H44 V64 M116 64 V50 H130 V64" fill="#e2d9c8" stroke="#2b1a10" stroke-linejoin="round" stroke-width="3.5"/><path d="M30 50 H44 M116 50 H130" stroke="#f2c14e" stroke-width="4"/><path d="M30 50 H44 M116 50 H130" fill="none" stroke="#2b1a10" stroke-width="1" transform="translate(0 -2.5)"/>
<g fill="#c88a4c" stroke="#2b1a10" stroke-width="2.2"><path d="M40 84 Q40 93 48 93 Q46 88 50 84 Z"/><path d="M62 84 Q62 93 70 93 Q68 88 72 84 Z"/><path d="M88 84 Q88 93 96 93 Q94 88 98 84 Z"/><path d="M110 84 Q110 93 118 93 Q116 88 120 84 Z"/></g>
<circle cx="56" cy="74" r="3" fill="#5fae48" stroke="#2b1a10" stroke-width="1.5"/><circle cx="80" cy="74" r="3" fill="#5fae48" stroke="#2b1a10" stroke-width="1.5"/><circle cx="104" cy="74" r="3" fill="#5fae48" stroke="#2b1a10" stroke-width="1.5"/>
<g><rect x="96" y="49" width="20" height="15" rx="7" fill="#e8c185" stroke="#2b1a10" stroke-linejoin="round" stroke-width="3"/><path d="M100 50 L104 63 M106 50 L110 63 M100 63 L104 50 M106 63 L110 50" stroke="#8a5326" stroke-width="1.5"/><ellipse cx="96" cy="56.5" rx="3.5" ry="7.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2"/><ellipse cx="116" cy="56.5" rx="3.5" ry="7.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2"/><path d="M106 49 V64" stroke="#5fae48" stroke-width="3"/></g>
<circle cx="120" cy="138" r="9" fill="#ff8a3d" stroke="#2b1a10" stroke-width="2.5"/><text x="120" y="142.5" text-anchor="middle" font-size="12" font-weight="700" fill="#2b1a10" font-family="Trebuchet MS,sans-serif">3</text>
</g>
~~~
Stufe 1–2, Zusätze in `TOWER_SVG.arrow.svg` (Stufe 2: Fläschchen doppelt, über `trim`-Logik oder eigenes `l2`-Teil):
~~~html
<g transform="translate(52 46) scale(0.4)"><g stroke="#2b1a10" stroke-linecap="round"><path d="M12 16 L9 3 M18 16 L18 1 M24 16 L27 3" stroke-width="5"/><path d="M12 16 L9 3 M18 16 L18 1 M24 16 L27 3" stroke="#e8c185" stroke-width="2.5"/></g>
<path d="M5 3 L9 -4 L13 3 Z M14 1 L18 -6 L22 1 Z M23 3 L27 -4 L31 3 Z" fill="#a6e22e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" transform="translate(0 4)"/>
<path d="M7 15 L29 15 L26 53 L10 53 Z" fill="#8a5326" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M8 24 H28 M9 42 H27" stroke="#c88a4c" stroke-width="2.5"/><path d="M14 30 Q18 36 22 30" fill="none" stroke="#a6e22e" stroke-width="2.5" stroke-linecap="round"/></g>
<g transform="translate(4 48) scale(0.45)"><path d="M14 0 V6" stroke="#2b1a10" stroke-width="2"/><rect x="10" y="5" width="8" height="6" rx="2" fill="#c88a4c" stroke="#2b1a10" stroke-width="2.5"/>
<path d="M11 11 V15 A11 11 0 1 0 17 15 V11 Z" fill="#e8fbff" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M4.5 22 A10 10 0 0 0 23.5 22 Z" fill="#a6e22e"/><path d="M4.5 22 H23.5" stroke="#a6e22e" stroke-width="1"/>
<circle cx="10" cy="26" r="1.8" fill="#fff3d2"/><circle cx="17" cy="28" r="1.3" fill="#fff3d2" opacity=".8"/>
<path d="M8 17 Q7 20 8 22" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>
~~~

## Zustände
- Stufe 1: Köcher + 1 Fläschchen. Stufe 2: + Goldbänder (`trim`, wie heute) + 2. Fläschchen. Stufe 3: Königsjäger.
- **Netz lädt / Netz bereit (Mechanik Mensch 29.11.):** Mehrfachschuss bleibt (je Salve bis 3 Giftpfeile, siehe Effekte-Mehrfachschuss.md). Nach 4 Salven ist das Netz geladen (zusätzlicher Schuss) und wartet, bis ein Netz-Ziel (Flieger, Irrlicht, Glutling, Boss) in Reichweite ist; bis dahin weiter Giftpfeil-Salven. Zustand aus der Logik, z. B. `t.netCharge` 0–4 (4 = bereit).
  - **lädt (0–3 von 4 Salven), dezent:** 4 Punkte auf der Plattformfront, Box-Mitte (54, 89), Abstand 5 px, r 1,6; abgegebene Salven `cream` (#fff3d2), offene `ink` α 0,35; Umriss `ink` 1 px. Netzbündel an der Ballista-Spitze fehlt (Spitze leer).
  - **bereit (4):** Netzbündel an der Ballista-Spitze sichtbar (Kreis r 4,8 Box-px bei (72, 68), `path-mid` + `ink` 1,8, Kreuzlinien `wood-fig-b` 1); Schimmer um die Netzrolle: Kreis r 9 Box-px bei (54, 78), `gold-light` (#ffe27a) α 0,55 ↔ 0,85, Periode 1,2 s; 4 Punkte alle `gold` (#f2c14e). Bei 40 px bleibt ein goldener Fleck ≈ 4–5 px plus Bündel-Punkt an der Spitze: erkennbar.
  - Schuss mit Netz: Schimmer und Bündel verschwinden sofort, Punkte zurück auf 0.
  - reduced motion: Schimmer fest α 0,7, kein Puls.
  - Gezeichnet über der Figur in `src/render-master.js` (`drawMasterOver`, neben den anderen Stufe-3-Zusätzen), nicht im Sprite (Zustand wechselt pro Schuss).
- Gewählt: Ring `hl` wie alle Türme. Eingefroren/Gesperrt: wie bestehende Türme, keine Sonderform.
- Ruhe: Banner schwingt (skewX 0 ↔ 3°, Periode 2 s); reduced motion: steht still.
- Albtraum: gleiche Figur, Dunkelung wie andere Stufe-3-Türme (`render-nightmare.js`), keine eigene Variante.
- Turmknopf/Ringmenü-Icon: `FIGURE_STYLE.icon.arrow` neu einmessen, damit der Bannermast nicht abgeschnitten wird.
- Name im UI: „Königsjäger“ (`TOWER_TYPES.arrow.master.name`; Text in `MASTER_TEXT`: Mehrfachschuss mit Giftpfeilen + Fangnetz; Logik/Text Teil B-257).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | `TOWER_SVG3.arrow` ersetzen, Köcher/Fläschchen in `TOWER_SVG.arrow` |
| `src/config.js` | `MASTER_FX.multishot.muzzle` [72, 68], `FIGURE_STYLE.idle.arrow.top` 39, `FIGURE_STYLE.icon.arrow` neu; Name/Text (B-257 Logik) |
| `src/render-master.js` | `multishot`-Spuren in Giftgrün (Effekte-Mehrfachschuss.md), Mündung neu; Netz lädt/bereit über der Figur |
| `docs/design/system/tokens.json` → TOKENS.md | `poison`, `poison-dark`, `poison-light` |
Keine IDs betroffen.

## Tests
- Bestehend: `tests/render.test.js` (Figur-Boxen, Turmgrößen) bleibt grün, solange die Box 80 × 140 bleibt. Optik-Zähltests zu Teilen/Formen dürfen angepasst werden (Regel 2), im PR nennen.
- Neu (`tests/render.test.js` oder `fx`): `netCharge` 0–3 zeichnet 4 Punkte ohne Schimmer, 4 zeichnet Schimmer + Bündel; kaputte Werte (NaN, 9) werden begrenzt.
- Neu (`tests/render.test.js`): Stufe-3-Pfeilfigur enthält `data-part="banners"`, ihre Bounding-Box liegt in 0–80 × 0–140.

## Messbare Abnahme
- Screenshot `#game` 1280x800 mit Pfeil Stufe 1, 2, 3 nebeneinander gegen Fläche Netz (D) und Main; Turm Stufe 3 ist 60–75 × 110–125 px.
- Netz bereit gegen lädt im Screenshot 1280x800 und Handy quer unterscheidbar (goldener Schimmer sichtbar), Vergleich mit Fläche Netz.
- Turmknopf/Ringmenü-Icon (40–60 px): Bannermast und grüner Regal-Punkt sichtbar, nichts abgeschnitten (Screenshot).
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
