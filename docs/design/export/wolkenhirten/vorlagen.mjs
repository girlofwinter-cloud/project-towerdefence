import fs from 'fs';
const D = '/private/tmp/claude-501/s/470520097575/scratchpad/designs/';
const M = [
  ['pruefung-der-fuenf-r5', 'pruefung-der-fuenf', 'Karte-Pruefung-der-Fuenf-Wolkenhirten', 'https://claude.ai/artifact/DH3Vu7Kp3bMT5pPSYCKEjy', 'src/painted-pruefung-der-fuenf.js', 'pruefung-der-fuenf/r4', 'in drawFuenfBelow nach figures(...) das Volk malen; in drawFuenfSide ebenfalls (Seitenzonen)', 'Horizont und Farben unverändert.'],
  ['sechster-stuhl-r3', 'sechster-stuhl', 'Karte-Sechster-Stuhl-Wolkenhirten', 'https://claude.ai/artifact/YbEWC7JDgUFbDzNGNUKwTe', 'src/painted-sechster-stuhl.js', 'sechster-stuhl/r2', 'below: Volk als erstes Teil der Liste nach ambient(); side: dieselbe Akteurliste mit Seiten-Filter', 'Horizont beruhigt: 13 Himmelsbänder in der Szene-SVG auf dunstige Töne (#48527a bis #847898).'],
  ['orogas-klopft-r4', 'orogas-klopft', 'Karte-Orogas-Wolkenhirten', 'https://claude.ai/artifact/3Mwkbt1PbdE796irSe41CU', 'src/painted-orogas.js', 'orogas-klopft/r3', 'in drawOrogasMotion (beide Durchgänge) nach den Teilen das Volk malen; knockAge = orogasView(state).age', 'Horizont beruhigt (#9a9cb6, #aea6c2, #c6b5cc, #d2c5d2). Die Szene wird als src/scenes/orogas-scene.js eingebunden.'],
];
for (const [out, name, v, link, datei, alt, wo, hz] of M) {
  const pos = JSON.parse(fs.readFileSync(D + out + '/' + name + '-positions.json')).leben;
  const n = fs.readdirSync(D + out + '/figures').length;
  fs.writeFileSync(D + out + '/vorlagen/' + v + '.md', `# ${v}: die Wolkenhirten beleben die Karte
Fläche: ${link}. Backlog: offen. Stand: Export docs/design/export/${alt} plus dieser Ordner.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), viewBox -340 -10 1580 680. Menschen 22 px (Gegner 40-60), Ziegen 25 px, Zelte 34-48 px breit.
- ${pos.length} Akteure (${pos.filter((a) => a.hide).length} mit hide), ${n} Figuren figures/volk-*.svg um (0,0). Liste in Malreihenfolge: ${name}-positions.json.
- Weg, Hindernis-Kacheln, Mechanik und freie Bauplätze unverändert (hindernisse.json = bisherige Datei). Akteure stehen nur auf Hindernissen oder neben dem Feld (geprüft).

## Tokens
entfällt: Farben stecken in den SVGs (Flieder #7a3fb0, Gold #eca81c, Weiß #fff7ec, Akzent #e8455c und #2790d4, Kontur ink #2b1a10).

## Formen/SVG
- ${name}-scene.svg ersetzt die bisherige Szene (Zelte, Seile, Brücken, Schollen sind angehängt). ${hz}
- figures/volk-*.svg in die FIGURES der Szene aufnehmen; eigene figureSet-Instanz (step .5, max 4).
- Neu gemeinsam für alle drei Karten: src/painted-volk.js mit pose(a, t, knockAge) und drawVolk(ctx, set, liste, { t, reduced, wave, knockAge, shown }), 1:1 aus quelle/akteure.mjs. set.draw(ctx, q.fig, q.x, q.y, { sx: q.s*q.sx, sy: q.s*q.sy, rot: q.rot*PI/180, alpha: q.al }).
- ${datei}: ${wo}. Unter Türmen und Gegnern.

## Zustände
- Zwischen den Wellen: alle sichtbar. Welle läuft (state.waveActive): Akteure mit hide blenden in 0,8 s aus, 1 s nach Wellenende in 1,2 s ein.
${out.startsWith('orogas') ? '- Klopfen (orogasView(state).age < 1,1 s): Wache tauscht auf schreck-Figur, hüpft 6 px, "ausruf" erscheint. Wache hat hide: false.\n' : ''}- reduced motion: pose(a, 0), Rückzug ohne Blende, kein Hüpfen.
- Handy (compact): jede zweite Fahne/Laterne/Rauch auslassen.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| src/scenes/${name === 'orogas-klopft' ? 'orogas' : name}-scene.js | neue Szene, Figuren, Akteurliste |
| src/painted-volk.js | neu (gemeinsam) |
| ${datei} | Aufruf drawVolk |

## Tests
- npm test unverändert; neu tests/render.test.js: drawVolk zeichnet bei waveActive keine hide-Akteure.

## Messbare Abnahme
- Screenshot 1280x800 entspricht vorschau-1280.png (bis auf Bewegung), 844x390 vorschau-844.png.
- Während einer Welle ist kein Bewohner sichtbar${out.startsWith('orogas') ? ' außer der Wache' : ''}; Konsole ohne Fehler.
`);
}
