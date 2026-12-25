# Akt III: Schnittstelle der Kartenmodule
Je Karte nur diese Dateien (Platzhalter füllen, Registrierungen sind schon eingetragen und bleiben unberührt):
`src/maps/<id>.js` (Logik, Daten, Zahlen; importiert nur `config.js`/`path.js`), `src/painted-<id>.js` (Zeichnen),
`src/scenes/<id>-scene.js`, `tests/<id>.test.js`. Die Karte erscheint auf `/test.html`, sobald das Modul nicht mehr `null` ist.

## Logik: `export default { map, ...Haken }` (alle Haken optional, `api` = letztes Argument)
- `map`: wie `OROGAS` in `config.js`; `theme.painted.scene` = `<id>`. Mehrere Wege: `extraPaths`. Sprünge (Tore):
  `jumps: [i]` / `extraJumps` (Abschnitt i..i+1 ohne Länge und Kacheln); in Tests `pathTiles(waypoints, jumps)`.
- `create(state, api)` -> `state.ext` (ganzer Kartenzustand); `update(state, dt, api)` je Schritt, vor der Bewegung.
- `hit(state, p)` -> bool und `tap(state, p, api)` -> `{ ok, reason }` oder nichts; `p = { x, y, col, row }`, auch im Rand.
  Für Enter muss die Fläche eine nicht bebaubare Feldkachel überdecken. Pause/Spielende prüft das Gerüst.
- `waveStart(state, wave, entries, api)` -> neue Einträge (`type, at, lane`) oder nichts; `waveEnd(state, wave, api)`
  (auch beim Frühstart); `won(state, api)`; Vorschau: `api.waveList(state, wave)`.
- Gegner: `spawn(state, e, api)`, `speed(state, e)` -> Faktor (0 = Halt), `moved(state, e, from, api)` (Sprung/Wegwechsel:
  `e.dist`/`e.lane` setzen, dann `api.place(state, e)`), `damageFactor(state, e, p)`; direkt: `e.slowUntil/slowFactor`, `e.stumbleUntil`.
- Türme: `tower.buff = { damage, range, rate }` (Faktoren, rate = Intervall), neu setzen in `towersChanged(state, api)`
  (Bau, Ausbau, Verkauf) oder `update`; `tower.stunned` lähmt; `fired(state, tower, stats, target, api)` nach jedem Schuss,
  Echo: `api.fire(state, scheinturm, stats, target, faktor, true)`.
- Bauplätze: `canBuild(state, col, row)` -> Grund (Text) oder null. HUD: `notice(state)` -> Text (bei Änderung gezeigt).
- `api`: spawnEnemy, enemyPath, place, isFlying, isBoss, damage(state, e, menge, direkt), fire, pickTarget, towerStats, towerAt, waveList.

## Zeichnen: `export default { scene, still, below, above, side }` (nur lesen)
- `scene`: SVG-Text aus `src/scenes/<id>-scene.js`; `still(ctx)`: Vorschaubild in Ruhe.
- `below(ctx, state, view)` über der Szene, unter Türmen und Gegnern; `above(...)` über allem; `side(...)` Rand-Ebene
  außerhalb des Canvas. `view = { t, reduced, compact, ui }`; 0,0 = Feldecke. Figuren: `figure-sprites.js` wie Orogas.

## Minimalbeispiel
```js
// src/maps/echo.js
export default {
  map: { name: 'Das Echo', waypoints: [...], obstacles: [...], theme: { painted: { scene: 'echo', noCastle: true, noFlag: true } } },
  create: () => ({ rings: 0 }),
  hit: (state, p) => p.row === 6 && (p.col === 9 || p.col === 10),
  tap: (state) => { state.ext.rings++; return { ok: true }; },
};
// src/painted-echo.js
import { ECHO_SCENE } from './scenes/echo-scene.js';
export default { scene: ECHO_SCENE, above: (ctx, state, view) => {} };
```

## Akteure (belebte Teile: Bewohner, Tiere, Stoff, Wasser): `src/actors.js`, nur Zeichnen
- `createActors(set, list)`: `set` = `figureSet(...)` der Karte (Sprites werden mitbenutzt), `list` = Akteure aus dem Export (`positions.leben`).
- `.draw(ctx, t, { air, reduced, compact }, shown)` zeichnet in Rahmen-px; `air: false` in `below`, `air: true` in `above`, beide in `side` (`shownIn(true)`) und `still`.
- Akteur: `{ fig, x, y, art, p, ph, amp, rx, ry, pts, v, s, sx, luft, hide }`; `luft: true` = über den Türmen.
- `busy: state.waveActive` mitgeben: `hide`-Akteure blenden in 0,8 s aus und danach wieder ein. Ohne Angabe: Figuren und Tiere im Spielfeld ja, Rauch, Wasser, Stoff, Licht, Blüten und alles im Rand nein.
- `art`: still, atmen, huepfen, wiegen, wehen, nicken, gehen, kreisen, treiben, steigen, flackern, fliessen, glitzern, ring, schlagen, flattern, wehtfort, aufflug(-flug), schwarm, zug (Vogelzug ab x, y), klopf (Ausruf nach einem Klopfen).
- Dazu: `z` (Malreihenfolge vor y), `tilt` (wehen), `pendel` (gehen), `schreck` (Ersatzfigur bei `opts.knockAge` < 1,1 s); `createActors(set, list, { delay, back })` für die Rückkehr. Gemeinsames Volk mehrerer Karten: eigener Satz wie `src/wolkenhirten.js`.
- `pose(a, t)` (rein) liefert x, y, sx, sy, s, rot (Grad), al. `reduced`: Stand t = 0 ohne Flug/Schwarm; `compact`: nur jeder zweite fliessen/flattern/wehtfort.
- `marked(list)` + `createActors(set, ..., { fade: MARKED_FADE })`: nur `hide: true` zieht sich zurück (1,2 s, Quellenvolk).
- Bodenfiguren nur auf Hindernissen oder im Rand, nie auf Weg- oder freien Bauplatz-Kacheln (Test wie in `tests/drei-tore.test.js`).
