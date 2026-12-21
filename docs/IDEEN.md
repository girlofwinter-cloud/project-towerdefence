# Ideen (noch nicht freigegeben)

Einträge mit Status `vorschlag` aus Design-Prüfungen, Ideator und Reviews. Format wie in `docs/BACKLOG.md`.
Freigabe durch den Menschen: Eintrag nach `docs/BACKLOG.md` verschieben und Status `offen` setzen.
Neue Vorschläge unten anhängen (`cat >> docs/IDEEN.md`); Überblick: `grep "^### " docs/IDEEN.md`.

---

### B-160: src/theme.js als einzige Quelle der Optik-Werte
- Status: vorschlag
- Aufwand: M
- Idee: Grundlage für alle weiteren Design-Umbauten (neue Karten, Gegner, Bauteile). Neue Datei `src/theme.js` (kein DOM, in Node importierbar) mit allen Tokens aus `docs/design/system/tokens.json`: Farben, Karten-Paletten, Schrift, Konturen, Rundungen, Schatten, Abstände, Größen (camelCase, z. B. `THEME.woodB`, `THEME.maps.ice.ground`). Ab dann ist `theme.js` die Quelle; `scripts/design-tokens.mjs` wird umgedreht und erzeugt aus `theme.js` die Dateien `docs/design/system/tokens.json`, `TOKENS.md`, `tokens.css` und den `:root`-Block in `style.css` (Kommentar "erzeugt, nicht von Hand ändern"). Bestehende CSS-Variablen (`--ink`, `--cream` …) behalten ihre Namen. Noch kein Umbau der Nutzer (das ist B-161). Konzept: `docs/design/token-einfuehrung.md`.
- Akzeptanzkriterien:
  - `node scripts/design-tokens.mjs` erzeugt alle vier Ziele aus `src/theme.js`; ein zweiter Lauf ändert nichts.
  - Neuer Test in `tests/render.test.js`: die erzeugten Dateien und der `:root`-Block entsprechen `theme.js` (schlägt fehl, wenn jemand nur eine Seite ändert).
  - Inhalt von `tokens.json` vorher/nachher gleich (113 Farben, Stand main@0110569); Spiel pixelgleich, `npm test` grün.

### B-164: Styleguide-Seite mit allen Bauteilen
- Status: vorschlag
- Aufwand: M
- Idee: Nach B-160. Testseite `styleguide.html` zeigt alle Türme in allen Stufen, alle Gegner (normal, eingefroren, beschädigt, Sonderzustand), Effekte zu fünf festen Zeitpunkten, alle HTML-Bauteile in allen Zuständen (HUD, Knöpfe, Ringmenü, Kartenkarten, Spielende) und alle Karten, mit dem echten Zeichencode und eingefrorener Zeit. Zellen kommen aus `styleguideCatalog()` (liest `config.js`), neue Karten und Gegner erscheinen von selbst. Werkzeug für alle späteren Design-Umbauten: der designer prüft per Screenshot dieser Seite, jeder Optik-PR hängt Vorher/Nachher an. Bauvorlage: `docs/design/elemente/Seite-Styleguide.md`.
- Akzeptanzkriterien:
  - Alle Punkte unter "Messbare Abnahme" der Bauvorlage (u. a. 15 Turm-Zellen, ≥ 40 Gegner-Zellen, alle Karten, deterministische Screenshots mit `?t=0.5`).
  - Neue Tests: Katalog-Test in `tests/render.test.js`, `tests/e2e/styleguide.test.mjs`.

### B-161: Alle Farbwerte auf Tokens umstellen
- Status: vorschlag
- Aufwand: M
- Idee: Nach B-160 und B-164 (die Styleguide-Seite liefert den Vorher/Nachher-Vergleich). Alle Farbliterale der Stil-1-Optik durch Tokens ersetzen: `style.css` → `var(--…)`, `src/figures.js` (Kontur 84×), `src/svg-figure.js`, `src/render-painted.js`, `src/screens.js`, `src/config.js` Stil-1-Blöcke (`FIGURE_STYLE`, `PAINTED_PALETTE`, `MAPS.*.theme.painted`, `LAVA_STYLE`, `RING_MENU`) über `THEME`, `index.html` und `src/main.js` (Inline-SVG über Klassen bzw. `style="fill:var(--…)"`). Bestand je Datei: `docs/design/token-einfuehrung.md`. Reine Optik, darf in zwei Blöcken laufen (CSS/HTML, dann Canvas/SVG).
- Akzeptanzkriterien:
  - Screenshots der Styleguide-Seite und von `#game` je Karte vorher/nachher pixelgleich.
  - Nach dem Umbau greift der Wächter-Test aus B-165 ohne Ausnahmeliste für die umgestellten Dateien.
  - `npm test` und `npm run test:e2e` grün.

### B-165: Wächter-Tests für das Design-System
- Status: vorschlag
- Aufwand: S
- Idee: Nach B-161. Damit tester und reviewer Optik-Regeln nicht von Hand prüfen müssen: (1) kein Farbliteral (`#rgb`, `#rrggbb`, `rgb(a)(`) in `src/` außer `src/theme.js` und in `style.css` außerhalb des erzeugten Blocks; Ausnahmen nur über eine kurze, kommentierte Liste im Test. (2) Kontrast: für eine Liste von Paaren in `theme.js` (`contrastPairs`, z. B. `cream` auf `woodB`, `goldLight` auf `ink`) mindestens 4,5:1 bzw. 3:1 bei großer Schrift. Danach in `tester.md` und `reviewer.md` den Verweis aufs Design-System durch "Design-Regeln prüfen die Tests in `tests/render.test.js`" ersetzen (Änderung an `.claude/`, Mensch).
- Akzeptanzkriterien:
  - Beide Tests in `tests/render.test.js`, grün auf main; ein absichtlich eingefügtes `#123456` in `src/render.js` lässt den Test fehlschlagen.

### B-166: Claude Design per Skript aus theme.js befüllen
- Status: vorschlag
- Aufwand: S
- Idee: Nach B-160. `scripts/design-artifact.mjs` baut aus `docs/design/system/` den Ordner für das Design-System in Claude Design (`project/tokens.json`, `README.md`, `components/…`) im Scratchpad; der Orchestrator veröffentlicht ihn mit einem Artifact-Aufruf. Im design-Skill wird Schritt 7 (Abgleich) zu: Skript laufen lassen, einmal veröffentlichen. Damit kein Abgleich von Hand mehr nötig ist.
- Akzeptanzkriterien:
  - Ein Lauf erzeugt einen Ordner, dessen `project/tokens.json` mit `docs/design/system/tokens.json` übereinstimmt; Veröffentlichung im selben PR wie die Token-Änderung.

### B-162: Alte Stile vor Stil 1 entfernen und Doppelwerte vereinheitlichen
- Status: vorschlag
- Aufwand: M
- Idee: Nach B-161. Prüfen, welche Blöcke in `src/config.js` nach Stil 1 nicht mehr gelesen werden (`STYLE`, `ICON`, `PATH_STYLE`, `GROUND_STYLE`, `DECOR_STYLE`, `TREE_FRAME`, `ACCENT_STYLE`, `WATER_STYLE`, `SHOP_CARD`, `MAPS.*.theme.decor/path/grass`, Konstanten in `src/render.js` wie `GRASS_COLORS`, `GATE_WOOD`) und mit ihrem Zeichencode entfernen. Doppelte Schreibweisen einer Rolle (Gold `#f2c14e`/`#f4c542`, Holz `#c88a4c`/`#c58f55`/`#b97a3e`) auf einen Token bringen; wo sich dadurch sichtbar etwas ändert, dem Menschen Vorher/Nachher von der Styleguide-Seite vorlegen. Macht jede neue Karte billiger, weil nur noch eine Palette pro Karte gepflegt wird (`theme.painted`).
- Akzeptanzkriterien:
  - Kein entfernter Block wird noch importiert; Tests, die nur alte Stile prüfen, sind mit dem Menschen abgestimmt (Teständerung).
  - Verschiedene Hexwerte in `src/config.js` sinken von 319 auf höchstens 200.
  - `npm test` und `npm run test:e2e` grün.

### B-163: Kontrast der Info-Meldung
- Status: vorschlag
- Aufwand: S
- Idee: Die grüne Meldung (`#message.info`, cream auf `#4f8a34`) erreicht 3,8:1, unter 4,5:1 für Text. Vorschlag: Fläche auf `#3f7a2c` (ca. 5,0:1) abdunkeln oder Schrift mit `text-shadow 0 2px 0 ink` wie im Pause-Banner. Kann jederzeit laufen; nach B-165 als Paar in `contrastPairs` aufnehmen.
- Akzeptanzkriterien:
  - Kontrast cream zu Meldungsfläche ≥ 4,5:1 (gemessen), Token `message-info` im Design-System nachgezogen.

### B-128: Magier stärker machen
- Status: vorschlag
- Aufwand: M
- Idee: Der Magier-Schild aus B-126 steht nur auf `wardShare` 0,05, weil bei 0,25 bestehende Strategie-Tests (Eiswelt, Zwei Fronten, Pfeil-Mix vor Welle 15) kippen. Für spürbare Wirkung den Schild auf etwa 0,15 bis 0,25 anheben und die betroffenen Strategie-Grenzen neu bewerten (Teständerung, nur mit dem Menschen). Nebenbei: Deckkraft der Schild-Blase (`0.35 + 0.65 * frac` in `src/render-enemies.js`) nach `ENEMY_STYLE.mage`.
- Akzeptanzkriterien:
  - Schild im Spiel klar spürbar; perfektes Spiel bleibt auf allen Karten möglich.

### B-105: Statistik je Turm im Panel
- Status: vorschlag
- Aufwand: S
- Idee: Jeder Turm zählt verursachten Schaden und Kills; das Turm-Panel zeigt beides, die Endübersicht nennt den „MVP-Turm“. Kein Balancing-Einfluss, liefert aber Daten, welcher Turm wirklich trägt. (Ideator, Spaß 3/5, Empfehlung zuerst)
- Akzeptanzkriterien:
  - `tower.damageDealt` und `tower.kills` in `game.js`; Splash- und Kettenschaden zählen beim auslösenden Turm; Test: Summe gegen verlorene HP.
  - Werte verschwinden beim Verkauf; Panel auf Desktop und Handy lesbar (Screenshot).

### B-106: Neuer Gegner „Saboteur“
- Status: vorschlag
- Aufwand: M
- Idee: Mittelschneller Gegner, der einen Turm in seiner Nähe für ein paar Sekunden lahmlegt (ein Turm gleichzeitig, mit Abklingzeit). Bestraft Klumpenbau, macht das Spiel schwerer. Kommt erst ab etwa Welle 8. Risiko: Balancing, perfektes Spiel muss auf allen 5 Karten möglich bleiben. (Ideator, Spaß 4/5, Empfehlung zuerst)
- Akzeptanzkriterien:
  - `ENEMY_TYPES.saboteur` mit `jamRadius`, `jamTime`, `jamCooldown` in `config.js`; Test: lahmgelegter Turm schießt in der Zeit nicht; Boss-Türme/Boss unbeeinflusst.
  - Test „perfektes Spiel möglich“ bleibt auf allen Karten grün; Standard-Strategien per Simulation gemessen.

### B-107: Bau rückgängig in der Bauphase
- Status: vorschlag
- Aufwand: S
- Idee: Türme, die seit dem letzten Wellenstart gebaut oder aufgerüstet wurden, lassen sich zu 100 % statt zu `SELL_RATIO` (70 %) zurücknehmen. Gegen Frust bei Fehlklicks; während einer Welle gilt weiter 70 %, also kein Exploit. (Ideator, Spaß 3/5)
- Akzeptanzkriterien:
  - Volle Erstattung nur ohne laufende Welle und für Türme/Upgrades derselben Bauphase (Test).
  - Während einer laufenden Welle nur `SELL_RATIO` (Test).

### B-108: Alle Reichweiten anzeigen (Taste R halten)
- Status: vorschlag
- Aufwand: S
- Idee: Solange R gedrückt ist bzw. ein Handy-Knopf aktiv ist, zeichnet das Spiel die Reichweiten aller Türme halbtransparent. Zeigt Lücken in der Abdeckung; reine Anzeige. (Ideator, Spaß 2/5)
- Akzeptanzkriterien:
  - Zustand in `main.js`, ausgewertet nur in `render.js`; `game.js` unverändert.
  - Render-Test: N Kreise bei N Türmen; auf dem Handy per Knopf erreichbar (Screenshot).

### B-109: Herausforderungen je Karte (Abzeichen)
- Status: ersetzt durch Paket „Albtraum“ (B-182 bis B-186, im Backlog)
- Aufwand: M
- Idee: Je Karte 2 bis 3 optionale Bedingungen mit Abzeichen, z. B. „ohne Fähigkeiten“, „höchstens 2 Turmtypen“, „ohne Verkaufen“; gespeichert im Fortschritt. Wiederspielwert ohne neue Inhalte, macht nichts leichter. Risiko: jede Herausforderung per Simulation als schaffbar belegen. (Ideator, Spaß 4/5)
- Akzeptanzkriterien:
  - `CHALLENGES` in `config.js`; reiner Prüfer `checkChallenge(state, id)` in Node getestet (erfüllt/verletzt).
  - Abzeichen im Fortschritt gespeichert und in der Kartenauswahl sichtbar; alte Speicherstände laden (Test).

### B-110: Tagesherausforderung mit Zufalls-Modifikatoren
- Status: ersetzt durch Paket „Albtraum“ (B-182 bis B-186, im Backlog)
- Aufwand: M
- Idee: Ein Seed aus dem Datum wählt Karte und 1 bis 2 Erschwernisse (z. B. Gegner +10 % Tempo, Kanone −15 %, Start-Gold −20), dazu ein lokaler Tagesrekord. Nur Erschwernisse, also nie leichter. Risiko: unschaffbare Kombinationen, daher feste, per Simulation geprüfte Liste. (Ideator, Spaß 4/5)
- Akzeptanzkriterien:
  - `dailySetup(dateString)` deterministisch (Test: gleiches Datum gleich, anderes Datum anders).
  - Modifikatoren über den vorhandenen `modifiers`-Mechanismus; Rekord je Datum gespeichert.

### B-111: Held-Einheit
- Status: vorschlag
- Aufwand: L
- Idee: Ein steuerbarer Held neben dem Weg, per Klick/Tippen versetzbar (mit Laufzeit), kämpft im Nahkampf, hält Gegner kurz auf und steigt pro Welle auf. Neue Mechanik mit großem Risiko für Balancing (stopft Lücken) und Handy-Bedienung; Ausgleich z. B. über Gold-Abzug pro Welle. (Ideator, Spaß 5/5)
- Akzeptanzkriterien:
  - Reine Logik in `game.js`: Bewegung, Blocken (max. 1 Gegner, Boss nicht blockbar), Tod und Wiederbelebung nach `respawnTime`, getestet.
  - Simulation: Bestrategie mit Held nicht leichter als ohne (Gold- und Lebensbilanz je Karte).

### B-100: Seitenhinweis für feste Gegner-Seiten
- Status: vorschlag
- Aufwand: S
- Idee: Auf Zangenangriff und Zwei Fronten kommen Flitzer immer oben, Troll/Schildträger/Schamane immer unten (B-099). Die Wellenvorschau zeigt das noch nicht. Kleines Symbol je Eingang (z. B. Flitzer-Icon oben, Troll-Icon unten) vor Wellenstart, damit man es ohne Ausprobieren erfährt.
- Akzeptanzkriterien:
  - Vor jeder Welle ist je Eingang sichtbar, welche Gegnertypen dort kommen (aus `MAPS.<id>.lanes` und `waveSummary`).
  - Keine Änderung an der Spiel-Logik; Desktop und Handy lesbar (Screenshot).

### B-007: Fallen-Turm auf dem Weg
- Status: vorschlag
- Aufwand: L
- Idee: Neuer Turm "Fallensteller" wird auf dem Weg platziert, legt Minen, die Gegner stoppen und beschädigen. Begrenzte Ladungen, Nachfüllen kostet Gold. Bricht die Annahme "Weg-Kacheln sind nie bebaut" – nur nach Freigabe durch einen Menschen.
- Akzeptanzkriterien:
  - `TOWER_TYPES.trap` hat `buildOnPath: true`, `charges`, `trapDamage`, `stunTime`, `refillCost`.
  - `canBuild` erlaubt `trap` nur auf Weg-Kacheln, alle anderen Türme weiterhin nur daneben.
  - Test: Gegner über Falle mit Ladung bekommt Schaden und ist `stunTime` Sekunden festgesetzt; Ladung sinkt um 1.
  - Test: Falle ohne Ladung löst nicht aus.
  - Test: Nachfüllen kostet `refillCost` und scheitert bei zu wenig Gold.
  - Bestehende `canBuild`-Tests laufen unverändert.
  - Boss-Gegner sind gegen Betäubung immun.

### B-014: Grafik-Feinschliff Gelände (nach Sichtprüfung im Browser)
- Status: vorschlag
- Aufwand: S
- Idee: Nach B-009 sollte ein Mensch das Spielfeld im Browser ansehen. Bekannte Kandidaten: Das Schachbrett-Raster geht stellenweise in der Gras-Variation unter (`GRASS_SHIFT` in `src/render.js` von 0,07 auf etwa 0,025 senken oder die Grundtöne weiter spreizen), Tor- und Burg-Pfosten ragen ca. 6 px quer in Nachbarkacheln (Pfosten kürzen oder Nachbarkacheln von Dekoration freihalten), Cache-Schlüssel `path.points` müsste auch `state.blocked` berücksichtigen, falls dort später Türme landen.
- Akzeptanzkriterien:
  - Nur Zahlen und Zeichnung in `src/render.js` und `src/decor.js`.
  - Raster bleibt für alle Nachbarpaare erkennbar (Helligkeit kehrt sich nie um), per Test belegt.
  - `npm test` bleibt grün.

### B-015: Grafik-Feinschliff Türme (nach Sichtprüfung im Browser)
- Status: vorschlag
- Aufwand: S
- Idee: Kleinigkeiten aus dem Review von B-010. Rückstoß-Anteil aus der Level-Rate statt `def.rate` ableiten (kleiner reiner Helfer `levelRate(type, level)` in `game.js`, damit pro Frame kein Objekt entsteht), Fallback für unbekannte Turmtypen (`RECOIL_PX[t.type] ?? 3`, kein stilles Fallen in den Scharfschützen-Zweig), Drehpunkt-Tabelle `HEAD_PIVOT_Y` statt if/else-Kette, größere Stufen-Punkte (Radius 1,8 ist klein), Turm-Zeichnung in eine eigene Datei auslagern (`src/render-towers.js`), falls `render.js` weiter wächst.
- Akzeptanzkriterien:
  - Nur `src/render.js`, `src/tower-fx.js` und ggf. neue Render-Dateien; der Helfer `levelRate` bekommt einen Test.
  - Nach einer Sichtprüfung im Browser entscheiden, ob Stufen, Rückstoß und Auswahlrahmen so lesbar sind.
  - `npm test` bleibt grün.

### B-016: Grafik-Feinschliff Gegner (nach Sichtprüfung im Browser)
- Status: vorschlag
- Aufwand: S
- Idee: Hinweise aus dem Review von B-011. (1) Neigung an den Wegecken glätten: neue reine Funktion `tiltAt(path, dist)` in `src/enemy-fx.js`, die innerhalb von etwa 8 px vor der Ecke per Smoothstep auf die Neigung des nächsten Segments überblendet (heute springt sie um 0,3 rad). (2) Gemeinsame Zeichen-Helfer `rect`/`tri`/`disc` aus `render.js`, `render-enemies.js` (und den Turm-Helfern) in `src/draw-utils.js` zusammenlegen, Argumentreihenfolge vereinheitlichen. (3) Kommentar zur Keule des Oger-Königs korrigieren oder die Keule über die Lauf-Phase schwingen lassen. (4) HP-Anteil mit `Math.min(1, ...)` begrenzen. (5) Phasensprung der Lauf-Animation beim Wechsel in oder aus Slow: bräuchte pro Gegner einen aufsummierten Phasenwert in `game.js`, eigener Eintrag, nur falls es im Browser stört.
- Akzeptanzkriterien:
  - Neigung ist über jede Wegecke stetig (Differenz bei dist ± 0,5 px kleiner als ein kleines Epsilon), per Test belegt.
  - Nach Zusammenlegen der Helfer bleiben alle Render-Tests grün.
  - Erst nach einer Sichtprüfung im Browser angehen, ob (1) und (5) überhaupt stören.

### B-017: Render-Tests reihenfolgeunabhängig machen
- Status: vorschlag
- Aufwand: S
- Idee: Der Test `Render: Tuerme aller Typen zeichnen, Cache ungestoert, Alpha und save/restore unveraendert` (aus B-010) schlägt isoliert und bei umgekehrter Reihenfolge fehl, weil er vom Modulzustand `bgCanvas` in `src/render.js` abhängt, den frühere Tests füllen. Den Test auf ein frisches Modul umstellen (`import('../src/render.js?<eigener-name>')`) und mit Grundlinie statt absoluten Zahlen zählen, wie in B-012 beim Shake-Test.
- Akzeptanzkriterien:
  - Jeder Render-Test ist einzeln (`node --test --test-name-pattern="^<Name>$"`) und bei umgekehrter Reihenfolge grün.
  - Keine Prüfung wird abgeschwächt.

### B-018: Feinschliff Effekte (nach Sichtprüfung im Browser)
- Status: vorschlag
- Aufwand: S
- Idee: Hinweise aus dem Review von B-012. Der Shake friert ein, wenn die Spielzeit steht (Spielende innerhalb von 0,3 s nach einer Explosion lässt das Bild bis 3 px verschoben). Während des Shakes wird der Hintergrund zweimal gezeichnet; die Randstreifen zu füllen reicht. `SHAKE_COOLDOWN` (1,2 s) nach Sichtprüfung mit mehreren Kanonen ggf. anheben. Treffer-Funken an der endgültigen Zielposition statt der aus dem Vorframe. Bei niedriger Bildrate und Tempo ×3 altern Partikel durch `MAX_STEP` langsamer als das Spiel.
- Akzeptanzkriterien:
  - Nur `src/fx-system.js`, `src/render-fx.js`, `src/render.js`.
  - Bei Spielende ist der Shake-Versatz 0, per Test belegt.
  - `npm test` bleibt grün.

### B-020: Spätphase: Gold-Überschuss und Mittelphase (nach Sichtprüfung im Browser)
- Status: vorschlag
- Aufwand: M
- Idee: Hinweise aus dem Review von B-013. (1) In den Wellen 14 bis 20 verlieren gute Strategien weiter keine Leben; am Ende bleiben rund 1300 Gold ungenutzt, weil zusätzliche Gegner mehr Belohnung bringen. Mehr Druck braucht eine Gold-Senke oder gedeckelte Belohnungen in der Spätphase statt nur mehr Gegner. (2) Schildträger-HP 90 und Anzahl `1 + floor((w-9)/2)` wirken schon ab Welle 9: die schwächere Strategie A>A>C>F verliert jetzt bei dt 1/60 in Welle 10 und bei dt 1/30 in Welle 16 (vorher Sieg mit 1 Leben). Die Spitze um Welle 8 bis 10 wird dadurch weiter verstärkt. (3) a>c>c>f erreicht bei dt 1/120 nur 1 Welle über 76 % Wegfortschritt: der Druck-Effekt hängt vom Zeitschritt ab.
- Akzeptanzkriterien:
  - Erst nach einer Sichtprüfung im Browser entscheiden, ob die Punkte stören.
  - Nur Zahlen in `src/config.js`; beide robusten Strategien gewinnen Welle 20 weiter mit mindestens 2 Leben bei dt 1/30 und 1/60.
  - Test-Aufräumen nebenbei: `playTracked` und `playDt` zusammenführen (`playDt = (mix, dt) => playTracked(mix, dt).state`), den Kommentar "höchstens 75 %" korrigieren (richtig: vorher höchstens 1 Welle über 76 %), den Healer-Assert in Welle 13 auf `healer.at > letzter tank.at` umstellen.

### B-021: Tastatur: Groß-/Kleinschreibung und Wellenstart in der Pause
- Status: vorschlag
- Teilweise erledigt (agent/aufraeumen): Punkt (1) Tasten mit `toLowerCase()`. Offen: Punkt (2) Wellenstart in der Pause.
- Aufwand: S
- Idee: Hinweise aus dem Review von B-002. (1) Tasten `p`, `u`, `s`, `f` reagieren nicht bei Caps Lock oder Shift; in `src/main.js` einheitlich `ev.key.toLowerCase()` verwenden. (2) `doStartWave` funktioniert in der Pause, die Welle beginnt erst nach dem Fortsetzen; Starten in der Pause sperren oder die Pause dabei aufheben.
- Akzeptanzkriterien:
  - Alle Tastenkürzel funktionieren unabhängig von Groß-/Kleinschreibung.
  - Verhalten des Wellenstarts in der Pause ist festgelegt und dokumentiert.
  - `npm test` bleibt grün.

### B-022: stepGame härten und Tests präzisieren
- Status: vorschlag
- Teilweise erledigt (agent/aufraeumen): Punkte (3) Absicherung gegen nicht endliches `dt`, (4) `MAX_SUBSTEP` in `main.js`, und für (1) ein zusätzlicher Test mit identischen Teilschritten. Offen: der fragile dt=1/60-Test bleibt unverändert bestehen (Regel 2), (2) Teilschrittlänge direkt prüfen.
- Aufwand: S
- Idee: Hinweise aus Review und Test von B-003. (1) Der Test "dt=1/60 ergibt bei x1 und x2 gleiche Zeit und Ergebnis" vergleicht 1/60- mit 1/30-Schritten und ist nur beim Pfeilturm zufällig grün (bei Pfeil/Kanone mit je 3 Türmen weichen Kills und Gold ab); auf dt=0,05 umstellen oder nur die Zeit exakt und Kills/Gold mit Toleranz prüfen. (2) Teilschrittlänge direkt prüfen (Anzahl `update`-Aufrufe zählen). (3) `stepGame(state, Infinity, 1)` hängt; Obergrenze für die Schrittzahl. (4) `Math.min(0.05, …)` in `src/main.js` `frame()` durch `MAX_SUBSTEP` ersetzen.
- Akzeptanzkriterien:
  - Kein Test hängt von einer zufällig passenden Schrittfolge ab.
  - `stepGame` terminiert für jedes `dt`.
  - `npm test` bleibt grün.

### B-023: Zielmodus: Feinschliff
- Status: vorschlag
- Teilweise erledigt (agent/aufraeumen): Punkt (1) `TARGET_MODES[0]`. Offen: (2) Integrationstest über `update()`, (3) Render-Symbol.
- Aufwand: S
- Idee: Hinweise aus dem Review von B-004. (1) Startwert in `buildTower` als `TARGET_MODES[0]` statt hart codiertem `'first'`. (2) Test über `update()`, dass ein Turm im laufenden Spiel wirklich nach seinem `targetMode` schießt (heute ist nur `pickTarget` direkt getestet). (3) Zielmodus im Render (kleines Symbol am ausgewählten Turm) erst nach Sichtprüfung im Browser entscheiden.
- Akzeptanzkriterien:
  - Integrationstest: zwei Gegner in Reichweite, Modus `strong` trifft den stärkeren zuerst.
  - `npm test` bleibt grün.

### B-024: Eigene Konstante für die maximale Frame-Dauer
- Status: vorschlag
- Aufwand: S
- Idee: Hinweis aus dem Review von agent/aufraeumen. In `src/main.js` `frame()` begrenzt `MAX_SUBSTEP` die Frame-Dauer. Das ist ein anderes Konzept (Teilschritt der Simulation) als die Obergrenze für ein Frame, nur zufällig derselbe Wert. Eigene Konstante `MAX_FRAME_DT = 0.05` in `src/config.js`.
- Akzeptanzkriterien:
  - Verhalten unverändert, `npm test` bleibt grün.

### B-025: HUD-Feinschliff (nach Sichtprüfung im Browser)
- Status: vorschlag
- Aufwand: S
- Idee: Hinweise aus Review und Test von agent/hud-sichtbar. (1) Leere Herzen 🖤 sind auf dunklem Grund kaum sichtbar; 🤍 oder ein anderes Symbol nehmen. (2) Warn-Pulsieren: `@media (prefers-reduced-motion: reduce)` ohne Animation, Deckkraft nicht unter 0,6. (3) Pause-Banner bei schmalem Spielfeld: `width: max-content; max-width: 90%`. (4) Screenreader: `#hearts` mit `aria-hidden="true"`, Container mit `aria-label`. (5) `livesText` bei nicht endlichem `lives` auf 0 setzen, Tests für NaN und `max = 0`. (6) Pause-Button nach dem Klick den Fokus abgeben, damit die Leertaste nicht doppelt auslöst.
- Akzeptanzkriterien:
  - Alle Punkte erst nach Sichtprüfung im Browser bewerten.
  - `npm test` bleibt grün.

### B-026: Mobil-Feinschliff (Rest aus UI/UX-Check, Review und Test von agent/mobil-bauen-zoom)
- Status: vorschlag
- Aufwand: M (in Teilen S)
- Idee: (1) Querformat-Layout (`@media (max-height: 500px) and (orientation: landscape)`: Feld und Leiste nebeneinander, Canvas höchstens Viewport-Höhe). (2) Tastenkürzel ("(Leertaste)", "(P)", "(F)", "(T)") und "P drücken" im Pause-Banner auf Touch-Geräten ausblenden (`@media (hover: none)` oder `matchMedia`). (3) `canvas#game, button { touch-action: manipulation; }` und `body { overscroll-behavior-y: contain; }` gegen Doppeltipp-Zoom und Pull-to-Refresh. (4) Tippziele mobil mindestens 44 px (`min-height`). (5) Turm-Info mobil kompakter (Verbessern/Verkaufen nebeneinander, Verkaufen rötlich). (6) Zu teure Türme abblenden (`.tower-btn.poor { opacity: .7 }`). (7) Wellenvorschau mobil 15 px. (8) Safe-Area (`viewport-fit=cover`, nur zusammen mit 1). Aus Review/Test: (9) Stift (`pen`) wie Maus behandeln (`touch = lastPointerType === 'touch'`, `pointerleave` nur bei Touch ignorieren). (10) Beim Bauen die grüne Meldung "Nochmal tippen zum Bauen" sofort löschen (bleibt bis zu 2 s stehen). (11) E2E-Touch-Test: Rastergröße aus `config.js` statt fest 800/40. (12) Zoom: Game-Over-Overlay im gezoomten Zustand prüfen.
- Akzeptanzkriterien:
  - Je Punkt einzeln bewertbar, nur CSS/UI, keine Spiel-Logik.
  - `npm test` und `npm run test:e2e` bleiben grün.

### B-031: Welt Wüste (Sandsturm)
- Status: vorschlag
- Aufwand: M
- Idee: Zeitweise Sandstürme verkürzen die Reichweite aller Türme (Warnung im HUD vor Beginn). Hängt von B-027 ab.
- Akzeptanzkriterien:
  - `STORM_*`-Werte in `src/config.js` (Dauer, Abstand, Reichweiten-Faktor).
  - Test: Während des Sturms ist die effektive Reichweite reduziert, danach wieder normal.
  - HUD-Hinweis vor und während des Sturms.

### B-032: Weggabelungen und Schleifen
- Status: vorschlag
- Aufwand: L
- Idee: Weg teilt sich oder läuft zweimal an derselben Stelle vorbei. Bricht die Annahme eines einzelnen Wegs in `path.js`; Gegner wählen eine Abzweigung (abwechselnd oder je Gegner fest). Hängt von B-027 ab.
- Akzeptanzkriterien:
  - Map-Format erlaubt mehrere Wegabschnitte mit Verzweigung.
  - Test: Gegner verteilen sich gemäß Regel auf beide Zweige, beide erreichen das Ziel.
  - Zielwahl der Türme (`first`/`last`) bleibt sinnvoll definiert.

### B-035: Unterstützungsturm (Banner)
- Status: vorschlag
- Aufwand: M
- Idee: Turm ohne eigenen Angriff, der Türme im Umkreis schneller schießen lässt. Macht Turmgruppen sinnvoll. Mehrere Banner wirken nicht kumulativ.
- Akzeptanzkriterien:
  - `TOWER_TYPES.banner` mit `auraRange` und `rateBonus`.
  - Test: Turm im Radius schießt schneller, außerhalb unverändert, zwei Banner stapeln nicht.

### B-036: Fliegende Gegner
- Status: vorschlag
- Aufwand: L
- Idee: Flieger ignorieren den Weg und fliegen in gerader Linie zum Ziel. Nur Pfeilturm, Scharfschütze und Blitzturm treffen sie. Bricht die Annahme "alle Gegner folgen dem Weg" in `game.js`.
- Akzeptanzkriterien:
  - `ENEMY_TYPES.flyer` mit `flying: true`; Türme haben `canHitAir`.
  - Test: Kanone und Frostturm ignorieren Flieger, Pfeilturm trifft sie, Flieger verliert Leben am Ziel.
  - Wellen ab etwa Welle 8 enthalten Flieger, Balancing-Tests bleiben grün.

### B-037: Splitter- und Tarn-Gegner
- Status: vorschlag
- Aufwand: M
- Idee: Splitter zerfällt beim Tod in zwei kleine Gegner. Tarn-Gegner sind erst im Nahbereich eines Turms zielbar.
- Akzeptanzkriterien:
  - Neue Typen in `ENEMY_TYPES` mit `splitInto` bzw. `stealth`.
  - Test: Splitter erzeugt Kinder an gleicher Wegposition; Tarn-Gegner ist außerhalb des Radius nicht zielbar.

### B-039: Verzweigte Upgrades auf Stufe 3
- Status: vorschlag
- Aufwand: L
- Idee: Bei Stufe 3 wählt der Spieler einen Pfad, z. B. Kanone → Brandbombe (Brennschaden) oder Streubombe (größerer Radius). Verbindet Türme mit echten Entscheidungen.
- Akzeptanzkriterien:
  - `branches` je Turmtyp in `src/config.js`.
  - Test: Pfadwahl ändert Werte, ist endgültig, Verkaufswert berücksichtigt die Kosten.
  - Turm-Info zeigt die Wahl verständlich an.

### B-040: Bonus-Auswahl zwischen den Wellen
- Status: vorschlag
- Aufwand: M
- Idee: Nach jeder zweiten Welle drei zufällige Boni zur Auswahl (+Reichweite, +Gold, +Schaden für einen Turmtyp), wie bei einem Roguelike. Zufall über einen Seed, damit Tests deterministisch bleiben.
- Akzeptanzkriterien:
  - `BONUS_POOL` in `src/config.js`, Auswahl über Seed-Zufall.
  - Test: Gleiche Seeds ergeben gleiche Angebote; gewählter Bonus wirkt genau einmal.

### B-041: Endlos-Modus nach Welle 20
- Status: ersetzt durch B-230 bis B-239 (Endlos-Modus, Konzept vom 28.11.2026)

### B-042: Map-Auswahl: Feinschliff
- Status: vorschlag
- Teilweise erledigt (agent/aufraeumen-2): Punkte (1) und (5) (der Test existiert schon); (3) entfällt (Schlucht entfernt). Offen: (2) Kartenwahl in `localStorage` und (4) Weglängen-Test.
- Aufwand: S
- Idee: Hinweise aus dem Review von B-027. (1) `let mapId = undefined;` in `src/main.js` zu `let mapId;`. (2) Kartenwahl in `localStorage` merken (mit try/catch), damit sie nach dem Neuladen bleibt. (3) Im Schlucht-Test die Magic Number `7` und den Text "mindestens 5 Kurven" angleichen. (4) Test, dass die Weglänge jeder Karte höchstens ±40 % von der Wiese abweicht. (5) Alter Aufruf `createGame` mit `path`/`blocked`-Overrides hat keinen eigenen Test.
- Akzeptanzkriterien:
  - `npm test` bleibt grün, kein Test abgeschwächt.


### B-047: Zwei Eingänge: Feinschliff und Balancing
- Status: vorschlag
- Teilweise erledigt (agent/aufraeumen-2): Punkte (1) und (2); (3) Balancing-Test für `fork` kam mit B-046. Offen: (4) doppelt gezeichneter Ausgang (harmlos).
- Aufwand: S
- Idee: Hinweise aus dem Review von B-033. (1) `render.js` dupliziert die Logik von `enemyPath` (`state.paths[e.lane||0] || state.path`); `drawEnemy` bekommt den Weg schon aufgelöst oder `enemyPath` wird genutzt. (2) Im Test der Karte "Zangenangriff" ist die Schleife zum Kurvenzählen unnötig kompliziert. (3) Balancing der Karte `fork` ist nicht gemessen: Strategie-Test wie bei der Eiswelt (robuste Strategien gewinnen Welle 20, nur Pfeile verlieren früh); beide Ströme treffen gleichzeitig im Zusammenlauf ein. Zusammen mit B-046 angehen. (4) Ausgang wird auf `fork` doppelt an derselben Stelle gezeichnet (harmlos).
- Akzeptanzkriterien:
  - `npm test` bleibt grün, kein Test abgeschwächt.

### B-048: Turm-Fähigkeiten: Feinschliff
- Status: vorschlag
- Teilweise erledigt (agent/aufraeumen-2): Punkt (1) mit B-046, (2) `knockBack` lesbarer (nicht: `p.special`-Bündelung, Diff zu groß), (3) Test zu Slow/Heilung bei eingefrorenen Gegnern. Offen: `p.special`-Bündelung am Projektil und (4) bläulicher Effekt für eingefrorene Gegner.
- Aufwand: S
- Idee: Hinweise aus dem Review von B-045. (1) Config-Texte (`special.text`) enthalten feste Zahlen wie "12 %" und "50 %"; aus den Werten bauen oder per Test absichern. (2) `knockBack` wird in der Splash-Schleife mit `e === target` aufgerufen; klarer nach der Schleife. Das Projektil trägt sieben Spezialfelder, ein `p.special`-Verweis wäre kompakter. (3) Kein Test, dass Slow und Heilung bei eingefrorenen Gegnern weiterlaufen. (4) Optional bläulicher Effekt für eingefrorene Gegner im Render.
- Akzeptanzkriterien:
  - `npm test` bleibt grün, kein Test abgeschwächt.

### B-050: Restpunkte aus B-049
- Status: vorschlag
- Teilweise erledigt (agent/aufraeumen-2): Punkte (2) und (3). Offen: (1) a>c>c>f endet überall mit 10 Leben, Entscheidung nötig (Balancing).
- Aufwand: S
- Idee: (1) Die Strategie a>c>c>f (Pfeilturm zuerst) endet auf allen Karten mit 10 Leben; prüfen, ob das gewollt ist oder ob mehr Gold-Senke nötig ist (Logikänderung in `game.js`). (2) `ENEMY_TYPES[target.type]` in der Sniper-Schwelle crasht bei Hand-Gegnern ohne `type`; Fallback nur, falls ein Test das braucht. (3) Der Test-Helfer `iceRun` in `tests/game.test.js` bedient jetzt alle Karten; umbenennen in `mapRun`.
- Akzeptanzkriterien:
  - `npm test` bleibt grün, kein Test abgeschwächt.

### B-051: Blitzturm: Spieltest und Feinschliff
- Status: vorschlag
- Teilweise erledigt (agent/aufraeumen-2): Punkt (2). Punkt (1) und (4) erledigt mit B-053 (Blitzturm aufgewertet, Blitz-Mix in den Strategie-Läufen). Offen: (3) Boss-Test.
- Aufwand: S
- Idee: Hinweise aus dem Review von B-034. (1) Nach einem Spieltest prüfen, ob die Flitzer jetzt zu leicht werden: `chainRange` 1,6 Kacheln ist eher großzügig und der Hauptregler; grobe Rechnung: Einzelziel ca. 12,7 DPS (Pfeil 20 DPS bei halbem Preis), ein voller Blitz auf 4 Gegner ca. 32 DPS Gesamtschaden. (2) `COIL_BLUE` und `BOLT_GLOW` in `src/render.js` stehen zwischen den Eis-Farben (ICE_LIGHT/ICE_DARK); sortieren. (3) Boss-Test prüft nur `frozenUntil`, nicht ausdrücklich "kein Boss-Rückstoß"; für den Blitzturm irrelevant. (4) Optional eigener Strategie-Test mit Blitzturm, falls er in Balancing-Läufe aufgenommen wird.
- Akzeptanzkriterien:
  - Nur Zahlen in `src/config.js` und Render-Kosmetik; `npm test` bleibt grün, kein Test abgeschwächt.

### B-052: Fähigkeiten: Feinschliff
- Status: vorschlag
- Teilweise erledigt (agent/aufraeumen-2): Punkte (1) und (2). Offen: (3) Touch-Vorschau, (4) Verhalten Kälteschock/Frost per Test festhalten, (5) Spieltest der Zahlen.
- Aufwand: S
- Idee: Hinweise aus Tester und Review von B-038. (1) `doAbility` in `src/main.js`: Q bei Status 'won'/'lost' schaltet `ui.aiming` an, die Fehlermeldung kommt erst beim Klick; früh abbrechen (`if (state.status !== 'playing') return;`). (2) Zielmodus bleibt bei Pause oder Ablauf der Abklingzeit aktiv (unkritisch, Meldung beim Klick); optional beenden. (3) Touch: Tippen löst sofort ohne Vorschau aus, weil `hoverPx` erst durch `pointermove` gesetzt wird; optional zweistufig wie beim Bauen. (4) Kälteschock verlängert das Ende eines stärkeren aktiven Slows auf die Schockdauer; ein späterer Frostturm-Treffer überschreibt den Faktor wie bisher. Beides nicht getestet, Verhalten entscheiden und per Test festhalten. (5) Spieltest: Sind die Zahlen (Meteor 150 Schaden/50 s, Kälteschock 70 %/4 s/60 s, Reparatur 2 Nutzungen/120 s) passend?
- Akzeptanzkriterien:
  - `npm test` und `npm run test:e2e` bleiben grün, kein Test abgeschwächt.

### B-054: Shop-Karten: Barrierefreiheit
- Status: vorschlag
- Aufwand: S
- Idee: Hinweis aus dem Review von agent/shop-kompakt. Der Fähigkeiten-Text steht im `title`-Tooltip der Shop-Karte; für Touch und Screenreader hilft das nur bedingt (das Turm-Info-Panel `#ti-special` deckt es nach der Turmwahl ab). Optional `aria-describedby` oder `aria-label` auf der Karte.
- Akzeptanzkriterien:
  - Nur Markup in `src/main.js`; `npm test` und `npm run test:e2e` bleiben grün.

### B-055: Blitzturm-Tests robuster machen
- Status: vorschlag
- Aufwand: S
- Idee: Hinweise aus dem Review von B-053. (1) Der Vergleich "Blitz-Mix hat nicht mehr Leben als der Kanonen-Mix" (`lives <= MIX_CANNON`, in `tests/game.test.js` bei den Blitz-Strategie-Tests) mit ±1 Leben Toleranz versehen oder nur auf "gewonnen" prüfen; auf der Wiese bleiben nur 4 Leben Reserve, eine Abweichung um ein Leben kippt sonst den Test (Flackerrisiko bei dt-Änderungen). (2) Die `description` des Blitzturms ist statischer Text ohne Zahlen; ein Test, dass sie die Rolle (schnelle Gegner/Schwärme) nennt, ist nicht nötig, aber bei geänderten Werten die Aussage "verfehlt nie, ideal gegen Schwärme" gegen die Messung prüfen. (3) Bei einer späteren Änderung der Zeitschritte zuerst die beiden Blitz-Strategie-Tests ansehen.
- Akzeptanzkriterien:
  - `npm test` bleibt grün, keine Prüfung abgeschwächt (nur Toleranz, wo die Reserve knapp ist).


### B-060: Wellen-Vorschau mit Symbolen und Fortschritt am Start-Knopf (Sollte, Design-Prüfung)
- Status: vorschlag
- Aufwand: S
- Idee: Vorschau "Kommt: 12x Goblin" ist klein und versteckt. Gegner-Symbole statt Fließtext, direkt unter dem Start-Knopf; der Knopf zeigt während der Welle einen Fortschrittsbalken statt grauem "Welle läuft...". Shop-Beschreibungen (`.t-desc`, 0,74 rem) sind klein und auf dem Handy ganz ausgeblendet; bei der Umsetzung mitprüfen (siehe B-054).
- Akzeptanzkriterien:
  - Die Vorschau ist bei 360x740 ohne Scrollen sichtbar, Schrift mindestens 0,85 rem.
  - Während einer Welle zeigt der Start-Knopf den Fortschritt (z. B. besiegte/gespawnte Gegner).
  - Fortschrittsberechnung als reine Funktion in `src/game.js` mit Test.

### B-061: Design-Prüfung: Lücken nachholen
- Status: vorschlag
- Aufwand: S
- Idee: Die erste Prüfung zeigte keine laufende Welle mit vielen Gegnern und Effekten (Treffer, Explosion, Blitz, Frost), kein Game-Over-Overlay, keinen Boss und keine Zustände Heilung/Schild/Eingefroren. Von Hand spielen oder ein Skript mit schwächerer Verteidigung (nicht Gold 3000) bauen und diese Zustände prüfen. Kleinigkeiten: Herzen im Leerlauf grau, Kartenauswahl auf dem Handy gleich laut obwohl nur vor Spielbeginn änderbar.
- Akzeptanzkriterien:
  - Screenshots von Welle mit Effekten, Boss, Game Over liegen vor und sind bewertet.
  - Befunde sind als Einträge oder Hinweise im Backlog.

## Design-Overhaul (Flat-Pop nach `docs/STIL.md`, Stil B gewählt)
Reihenfolge ist Abhängigkeit: B-062 und B-063 zuerst, dann gemeinsame Sichtprüfung mit dem Menschen, erst danach B-064 bis B-075. Keine Logik- oder Balancing-Änderungen in dieser Reihe. Jeder Eintrag endet mit Screenshot-Prüfung (Desktop 1280x800, Handy 390x844) und grünem `npm test`.


### B-083: Feste Bauplätze wie im Referenzbild (Spiel-Änderung, nur nach Freigabe)
- Status: vorschlag
- Aufwand: L
- Idee: Im Referenzbild gibt es feste Bauplätze, bei uns ist jede Nicht-Weg-Kachel bebaubar. Feste Plätze brauchen eine Config-Liste `buildSpots` je Karte, Prüfung in `canBuild`, Eingabe/Hover, neue Tests und Balancing (weniger Standorte, andere Strategie, Strategie-Tests neu). Bricht Annahmen der bisherigen Spielmechanik, daher nur nach ausdrücklicher Freigabe durch einen Menschen. Optik der Inseln siehe B-082.
- Akzeptanzkriterien:
  - Pro Karte `buildSpots` in `src/config.js`; `canBuild` erlaubt nur dort.
  - Alle Strategie-Läufe (Welle 20) auf allen Karten weiter gewinnbar; Zahlen im Ledger.
  - Test: Bauen außerhalb der Plätze scheitert; Hover zeigt freie/belegte Plätze.


### B-074: Vulkan und Wüste (Design-Overhaul)
- Status: vorschlag
- Aufwand: L
- Idee: Vulkan hat mit B-030 schon seinen Flat-Pop-Stil. Offen: Wüste (B-031) mit Dünen und Kakteen.
- Akzeptanzkriterien:
  - Eigene Palette gemäß `docs/STIL.md`, Spielbarkeit unverändert.

### B-075: Politur und Performance (Design-Overhaul)
- Status: vorschlag
- Aufwand: S
- Idee: Sprite-Caches für Türme und Gegner, Weißblitz bei Treffer, Bau-Animation.
- Akzeptanzkriterien:
  - Zeichenzeit pro Frame mit 40 Gegnern und 20 Türmen nicht höher als vor dem Overhaul (Messung per `performance.now`).

### B-076: Stil-Helfer: Feinschliff (Hinweise aus dem Review von B-062)
- Status: vorschlag
- Aufwand: S
- Idee: (1) `parseHex` in `src/draw-utils.js` kennt nur `#rrggbb`; Kurzformen (`#fff`) oder `rgb()` ergeben NaN. Kommentar oder Prüfung ergänzen. (2) In `part()` ist die Basisfläche um 0,3 * `band` gegenüber dem Licht versetzt, der Schattenstreifen ist dadurch nur ca. 1,4 px statt 2 px breit und nicht in `STYLE` einstellbar; `band` skaliert nicht mit der Teilgröße. Bei der Sichtprüfung von B-063 ansehen und ggf. in `STYLE` auslagern.
- Akzeptanzkriterien:
  - Ungültige Hexwerte werden abgefangen oder dokumentiert (Test).
  - Schattenbreite ist in `STYLE` einstellbar, Screenshot-Vergleich bei 1x und 0,75x.

### B-084: Pfeilturm: Aufräumen (Hinweise aus dem Review von B-063)
- Status: vorschlag
- Aufwand: S
- Idee: (1) Tote alte `arrow`-Zweige in `drawTowerBody` und `drawTowerHead` (`src/render.js`) entfernen; der Early-Return in `drawTower` umgeht sie. `RECOIL_PX.arrow` bleibt. (2) Titel des Grenz-Tests in `tests/render.test.js` ("oben max. 3,5 px Ueberstand") nennt für den Pfeil `ARROW_TOP`; `ARROW_TOP = 28` hat nur ca. 2 px Luft. (3) Viele Geometriezahlen (Sockel, Fugen, Banner, Wimpel) stehen direkt in `src/render-arrow.js`, nur Eckwerte in `ARROW_TOWER`; streng gelesen gegen "alle Zahlen in config.js". Bei der Umstellung der anderen Türme (B-064) einheitlich entscheiden. (4) Stufe NaN, undefined oder 1.5 ergibt NaN-Koordinaten ohne Absturz (echte Türme haben Stufe 1 bis 3); mit `Math.round` oder `|| 1` abfangen. (5) Zeichenzeit Faktor ca. 24 (ca. 20 µs je Turm); Sprite-Cache siehe B-075.
- Akzeptanzkriterien:
  - Tote Zweige entfernt, `npm test` grün.
  - Testtitel stimmt mit der Prüfung überein.

### B-085: Gegner-Lesbarkeit auf hellem Weg (Hinweise aus dem Review von B-071)
- Status: vorschlag
- Aufwand: S
- Idee: Gegner-Körperfarben erreichen auf der hellen Wegmitte der Wiese (`#ecd5a0`, Helligkeit 0,84) nicht die geforderten 25 % Abstand: Flitzer 0,07, Goblin 0,19, Schamane 0,21 (Schildträger 0,32, Troll 0,44, Oger 0,57). B-071 prüft stattdessen die dunkle Gegner-Kontur (`outlineOf`, Abstand mindestens 0,49). Am schwächsten ist der gelbe Flitzer. Mit den Gegner-Einträgen (B-065/B-066) dunklerer Körperton oder stärkere Kontur für Flitzer und Goblin. Außerdem: Der Dekor-Test zählt `arc`/`ellipse` als Dekoration, der Weg zeichnet Kreise deshalb mit `ctx.roundRect`; langfristig den Dekor-Test auf den Frame-Pfad eingrenzen. Der Saum ist nur Kreise, die Grasbüschel des Entwurfs fehlen (optional, B-079).
- Akzeptanzkriterien:
  - Flitzer und Goblin sind auf der Wegmitte der Wiese im Screenshot klar lesbar; Körperfarbe oder Kontur so, dass der Abstand mindestens 0,25 (Helligkeit) beträgt, `ENEMY_TYPES`-Farben und HP-Anzeige bleiben konsistent.

### B-086: Baumrahmen: Feinschliff (Hinweise aus dem Review von B-077)
- Status: vorschlag
- Aufwand: S
- Idee: (1) Der Test "Dekoration verlässt ihre Kachel nicht" läuft seit B-077 auf `fork`; der Tester hat einen zusätzlichen Wiesen-Test ergänzt (Busch, Fels, Blume, Tuft, Kiesel). Ungeprüft bleiben nur nicht verdeckte Einzelbäume der Wiese (Eck-Tannen). (2) Die Ecken des Rahmens sind leicht unruhig (links oben abgeschnittene Tannen). (3) Kronen sind etwas kleiner und gleichförmiger als im Zielbild; mehr Größenvarianz und Stämme/Schatten zur Mitte hin sind optional. (4) Rahmen für Eis über `theme.treeFrame: true` folgt mit B-073.
- Akzeptanzkriterien:
  - Ecken im Screenshot ohne abgeschnittene Einzelbäume.

### B-087: Wiesen-Boden: Feinschliff (Hinweise aus dem Review von B-078)
- Status: vorschlag
- Aufwand: S
- Idee: (1) Plateaus werden nicht gegeneinander geprüft und überlappen teils (links unten, Mitte unten); Mindestabstand `plateauGap` in `GROUND_STYLE`. (2) Gegenüber dem Zielbild sind die Plateaus flacher und gleichförmiger; es fehlen Kiesel-/Blumengruppen und gelbe Variation (passt zu B-079). (3) Magic Numbers in `src/decor.js` (`groundPatches`/`blobShape`: 0.3, 0.76, 0.42) und `src/render-ground.js` (lineWidth 1.2, Skalen 1.02/0.92) nach `config.js` ziehen.
- Akzeptanzkriterien:
  - Plateaus überlappen höchstens leicht; Test mit Mindestabstand.
  - Keine Magic Numbers mehr in `decor.js` und `render-ground.js` für diese Funktionen.

### B-088: Wiesen-Deko: Feinschliff (Hinweise aus dem Review von B-079)
- Status: vorschlag
- Aufwand: S
- Idee: (1) Fässer (12 px hoch) wirken wie Hindernisse, sind aber bebaubar; niedriger oder seltener machen (`scatterKinds` in `src/config.js`, `barrel` 0,1). (2) Der Tester hat den Grenztest für die Streu-Deko ergänzt, aber als eigene Datei `tests/scatter-bounds.test.js`; laut CLAUDE.md gehört er nach `tests/decor.test.js` bzw. `tests/render.test.js`. Verschieben. Außerdem: `scatterFor` mit undefined/unbekannter `mapId` ist nur im Code gelesen, nicht per Test belegt; in `drawTuft` ist eine überflüssige Zeile `ctx.strokeStyle = outlineOf(...)` mit falschem Kommentar. (3) Pilze und Wegweiser sind im Screenshot kaum sichtbar; Größe oder Häufigkeit prüfen. (4) Der Test "Einzel-Deko verlässt ihre Kachel nicht" erkennt Grasbüschel nur über die Halmfarbe `#5da654`; langfristig robuster machen.
- Akzeptanzkriterien:
  - Fässer verwirren im Screenshot nicht als Hindernis (niedriger/seltener), Grenztest liegt in `tests/decor.test.js` oder `tests/render.test.js`, `npm test` grün.

### B-089: Deko-Test robuster machen (Hinweise aus den Reviews von B-071 bis B-080)
- Status: vorschlag
- Aufwand: S
- Idee: Der Test "Dekoration verlässt ihre Kachel nicht" (`tests/render.test.js`, ca. Zeilen 104 bis 140) zählt jedes `arc`/`ellipse` außerhalb von Wegkacheln als Kleindeko. Deshalb zeichnen Weg (B-071), Baumrahmen (B-077), Deko (B-079) und Akzente (B-080) ihre Kreise mit `roundRect` oder Bezier-Kurven und das Büschel mit einem Halm in `#5da654`. Die Reviews bewerteten das jeweils als vertretbar, aber es ist eine Umgehung mit Folgekosten. Besser: Den Test auf die Deko-Funktionen selbst (`decorFor`-Ergebnisse) beziehen oder die Bereiche der Hintergrund-Elemente (Kronen, Akzente, Plateaus, Weg) ausfiltern. Kleinigkeiten: Der Teich ragt ca. 36 px in die unterste Kachelreihe (nur optisch, Türme zeichnen darüber); Kommentar in `tests/render.test.js:122`; Mauer ist kleiner als im Zielbild (`ACCENT_STYLE.wall`).
- Akzeptanzkriterien:
  - Alle Hintergrund-Elemente dürfen wieder `arc`/`ellipse` nutzen, ohne dass der Test reißt; der Test prüft weiterhin die Kachelgrenzen der Kleindeko.
  - Keine Abschwächung: dieselben Fälle (Kachelgrenzen, nie auf Weg) bleiben abgedeckt.

### B-090: Wiesen-Licht und Inseln: Feinschliff (Hinweise aus dem Block-Review B-081/B-082)
- Status: vorschlag
- Aufwand: S
- Idee: (1) Lichtstreifen sind sehr dezent (`LIGHT_STYLE.beamAlpha` 0,045, im Screenshot kaum sichtbar); auf ca. 0,07 anheben, die Gesamt-Aufhellung ist per Test bei 0,3 gedeckelt. (2) Der kräftigere Reichweiten-Ring (Alpha 0,75, 2 px) und die Fläche 0,08 gelten auf allen Karten und für den Meteor-Kreis; Lesbarkeit auf den hellen Wegen von Eis/Fork/Zwei Fronten per Screenshot prüfen. (3) Baumschatten per `roundRect` mit `ellipse`-Fallback: nach B-089 zurück auf `ellipse`. (4) Inseln sind 60 px breit (`ISLAND_STYLE`), bei direkt benachbarten Türmen überlappen sie leicht. (5) Tests: Der Eis/Fork-Insel-Test ist grob (weniger als 20 zusätzliche Ellipsen); Reichweitenkreis mit r=0/NaN, Kartenwechsel mit Inseln und ungültiger `ui.buildType` in `drawHover` (wirft schon vor B-082) sind ungetestet; die frühere Fläche 0,15/0,12 ist in `RANGE_STYLE` zu 0,08 zusammengefallen.
- Akzeptanzkriterien:
  - Lichtstreifen im Screenshot sichtbar, mittlere Helligkeit des Feldes mindestens 85 % von heute.
  - Reichweitenkreis auf Eis, Fork und Zwei Fronten im Screenshot lesbar.

### B-091: Welten: Feinschliff (Hinweise aus dem Block-Review B-072/B-073)
- Status: vorschlag
- Aufwand: S
- Idee: (1) Test mit synthetischer Karte ohne `theme.ground`, damit der Schachbrett-Zweig (alte Zeichnung) nicht ungetestet bleibt: Alle vier Karten haben jetzt `theme.ground`. (2) Der Fork-Test in `tests/render.test.js` ("Dekoration verlässt ihre Kachel nicht") entfernt `MAPS.fork.theme` per `delete` und `createGame` vor dem `try`; beides in den `try`-Block verschieben, damit das Theme bei einem Fehler zurückgesetzt wird. (3) `path.edge` in `config.js` ist ein toter Wert (nur im Test geprüft, nicht gezeichnet); entfernen oder nutzen. (4) Der orange Saum auf Fork (`#e0803a`) ist laut, Deckkraft als Parameter. (5) Das Eis-Theme enthält noch die alten Felder `grass` und `blade`. (6) Der Fork-Test löscht `MAPS.fork.theme` und prüft damit den Pfad ohne Theme, nicht mehr die echte Fork-Deko (Tester: "leichte Schwächung", die echte Deko deckt `tests/scatter-bounds.test.js`); eine Prüfung der echten Fork-Deko gegen die Kachelgrenzen ergänzen. Test-Titel nennen noch "Wiese", obwohl sie alle Karten prüfen. (7) Fork hat noch keine `islands` und `accents` (Mauer, Teich, Brunnen), Eis auch nicht.
- Akzeptanzkriterien:
  - Schachbrett-Zweig getestet, Fork-Test räumt auch bei Fehlern auf, toter Wert entfernt, `npm test` grün.

### B-092: Türme und Gegner: Feinschliff (Hinweise aus dem Block-Review B-064 bis B-066)
- Status: vorschlag
- Aufwand: S
- Idee: (1) `TOP_ALLOWED` in `tests/render.test.js` auf den gemessenen Maximalüberstand plus kleine Reserve setzen und im Kommentar nennen; Scharfschütze (3,5 auf 20 px) ist am großzügigsten, Kanone im Weltkoordinaten-Test (vorher 0, jetzt 4) prüfen. (2) Zeichen-Geometriezahlen in `src/render-towers.js` und `src/render-enemies-flat.js` schrittweise in die Style-Tabellen in `config.js` ziehen. (3) Mit B-067 den Vergleich Boss gegen andere Typen in `tests/fx.test.js` wieder ergänzen.
- Akzeptanzkriterien:
  - Grenzen belegt, Zahlen in `config.js`, `npm test` grün.

### B-102: Feinschliff aus dem Block-Review B-095 bis B-097 und B-101
- Status: vorschlag
- Aufwand: S
- Idee: (1) Gravitation und Dämpfung des Boss-Staubs (`src/fx-system.js`, -10 und 3) als `dustGravity`/`dustDrag` nach `BOSS_ENTRY`. (2) Bei 200 % Schrift läuft auf dem Handy die rechte Spalte des Shop-Rasters aus dem Bild („Scharfschü…“ abgeschnitten; bestand schon vorher).
- Akzeptanzkriterien:
  - (3) `startMap` gegen unsanitisierte Eingabe ohne `maps` härten (wirft heute TypeError; in der Praxis nicht erreichbar).
  - Keine festen Zahlen im Staub-Code; Shop bei 390x844 und 200 % Schrift ohne horizontales Abschneiden; `npm test` grün.

## Vollbild-Layout (Zielbild vom designer, 2026-11-26)
Zielbilder: `docs/design/vollbild-desktop.png`, `vollbild-ring.png`, `vollbild-start.png`, `vollbild-handy-quer.png`, `vollbild-handy-hoch.png`. Empfehlung des designers: Plaketten und Knöpfe wie Variante A (Holz, ruhig), Ringmenü als Donut wie Variante B, Leuchten der Fähigkeitsknöpfe aus B. Freies Bauraster bleibt (feste Bauplätze abgelehnt). B-129 bis B-132 hängen zusammen und laufen als ein Block, sonst ist das Spiel dazwischen unbedienbar. B-133 bis B-137 einzeln. Keine Spiel-Logik außer B-140.

### B-140: Welle früher rufen während der Welle (Spiel-Logik, nur nach Freigabe)
- Status: vorschlag
- Aufwand: S
- Idee: Die Fahne bzw. ein "Früher!"-Knopf ruft die nächste Welle, während die aktuelle noch läuft (in den Handy-Zielbildern zu sehen). Das ist eine Mechanik-Änderung, ein Bonus wäre Balancing. Abgrenzung zum vorhandenen Frühstart-Bonus (B-123) klären.
- Akzeptanzkriterien:
  - Vom Menschen freigegeben, Regel "perfektes Spiel bis Welle 20" auf allen Karten weiter erfüllt.

## Stil-Exploration (designer in Claude Design, 2026-11-26)
Fläche mit vier Stilen für dieselbe Szene (Wiese, Welle 8): https://claude.ai/artifact/DDKsUvgQVD4SJu2VnSqE3W (privat). Kingdom Rush nur als Niveau-Referenz, keine Nachbauten. Empfehlung des designers: Stil 1 "Gemalt und warm" als Hauptrichtung (ca. 70 % des Kingdom-Rush-Niveaus), Stil 2 "Papier-Diorama" als Zweitwahl oder eigene Welt, Stil 4 "Mondnacht" als Nachtkarte, aus Stil 3 "Miniatur-Spielbrett" nur die Team-Sockel. Alle Einträge sind nur Zeichnen, außer wo vermerkt.

### B-146: Nachtkarte "Mondnacht" (neue Welt, Idee)
- Status: vorschlag
- Aufwand: M
- Idee: Eigene Karte oder Nacht-Stimmung nach Stil 4: Blaugrün mit Mondlicht, Laternen am Weg mit warmen Lichtkegeln, erleuchtete Turmfenster, leuchtende Gegneraugen. Lichtkegel per `globalCompositeOperation='lighter'` mit vorgerenderten Sprites. Neue Karte = neue Wege und Balancing (Entscheidung des Menschen).
- Akzeptanzkriterien:
  - Weg-Kontur und Gegner im Screenshot klar lesbar (Helligkeitsabstand Gegner/Weg mindestens 25 %).
  - Frame-Zeit mit 20 Lichtkegeln höchstens +1 ms, "perfektes Spiel bis Welle 20" erfüllt.

## Stil 1 komplett übernehmen (Plan des designers, 2026-11-26)
Der Mensch hat entschieden, das Zielbild `docs/design/stil1-ziel.png` komplett zu übernehmen. Plan mit Zeilenverweisen in den Entwurf: `docs/design/stil1-plan.md`, Entwurfscode `docs/design/stil1-entwurf.dc.html`. B-138, B-144 und B-145 gehen in B-150, B-151 und B-153 auf. Abnahme jeweils per Screenshot neben dem Zielbild. Nur Zeichnen, außer wo vermerkt. Blöcke: A = B-142, B-143, B-148, B-149, B-147; B = B-150, B-151, B-152; C = B-129, B-130, B-133, B-134, B-135, B-139, B-141, B-153; D = B-131, B-132, B-136; E = B-154, B-137.

## Designprüfung Albtraum-Karten (designer, 2026-11-28)

### B-201: Albtraum Zangenangriff: Weg-Kontrast anheben
- Status: freigegeben (BACKLOG)
- Aufwand: S
- Idee: Weg (`path.main #d6ab70`) hebt sich kaum vom hellbraunen Boden ab (Muss-Befund). Weg heller/kühler (Richtung `#ecdcb8`) oder Boden ca. 15 % dunkler, nur Theme-Farben in `src/config.js`.
- Akzeptanzkriterien:
  - Luminanzabstand Weg-Mitte zu Boden mindestens 25 % (Pixelprobe im Screenshot).

### B-202: Albtraum Zwei Fronten: Weg aufhellen
- Status: freigegeben (BACKLOG)
- Aufwand: S
- Idee: Weg und Boden beide lila-grau, nur die Kanten tragen die Lesbarkeit. Weg heller (cremig-lila), Boden etwas dunkler.
- Akzeptanzkriterien:
  - Luminanzabstand Weg-Mitte zu Boden mindestens 25 %.

### B-203: Albtraum Vulkan: Bodenrisse beruhigen, Weg wärmer
- Status: freigegeben (BACKLOG)
- Aufwand: S
- Idee: Leuchtende Bodenrisse sind so laut wie die Lava, Feld wirkt unruhig. Risse ca. 50 % weniger Dichte/Deckkraft, volles Leuchten nur für Lavaflüsse. Weg-Mitte `#8b7468` wärmer setzen.
- Akzeptanzkriterien:
  - Höchstens halb so viele Rissstriche pro Fläche, Lavaflüsse unverändert.

### B-204: Albtraum Zangenangriff: Glut-Deko vom Weg nehmen
- Status: freigegeben (BACKLOG)
- Aufwand: S
- Idee: Orange Glut-Schnörkel und Glimmpunkte liegen auf dem Weg und sind mit Effekten verwechselbar. Nur neben den Weg legen.
- Akzeptanzkriterien:
  - Kein Deko-Element überlappt Wegkacheln, Test in `tests/decor`.

### B-205: Albtraum-Signatur: leises Weg-Glühen in Weltfarbe (mutig)
- Status: vorschlag
- Aufwand: M
- Idee: Einheitlicher, statischer, leiser Glüh-Strich am Wegrand in der Weltfarbe auf allen Albtraum-Karten. Stärkt Einheitlichkeit und Lesbarkeit. Neues Token je Welt im Design-System.
- Akzeptanzkriterien:
  - Wegrand auf allen 5 Karten sichtbar, Frame-Zeit unverändert, Token in `docs/design/system/`.

### B-206: Albtraum-Wiese: mehr Baum- und Buschaugen
- Status: freigegeben (BACKLOG)
- Aufwand: S
- Idee: Jeder 2.-3. Randbaum (oben/rechts) bekommt ein Augenpaar im Astloch (`twistedTreeEyes` öfter), dazu 2-3 Büsche unten mit selten blinzelnden Augen (period ~8 s). Teilchen-Budget: `blink` 10 -> 14, `rise` 24 -> 18. Nur Rand, mind. 1 Kachel Abstand zum Weg, Handy höchstens halb so viele, Augen höchstens 6 px.
- Akzeptanzkriterien:
  - Mindestens 8 sichtbare Augenpaare im Rand (Desktop 1280x800).
  - Test: kein neues Element auf Weg-Kacheln; Teilchensumme unter `maxDesktop`/`maxCompact`.

### B-207: Albtraum-Augen folgen dem Geschehen
- Status: vorschlag
- Aufwand: M
- Idee: Pupillen aller Albtraum-Augen verschieben sich um höchstens 1 px Richtung Mauszeiger oder nächsten Gegner. Gemeinsames Merkmal aller Albtraum-Karten, in `src/render-nightmare.js`.
- Akzeptanzkriterien:
  - Test prüft Pupillenversatz <= 1 px und Richtung; bei `prefers-reduced-motion` statisch.

### B-208: Albtraum-Wiese: Schattenhand und Irrlichter
- Status: vorschlag
- Aufwand: M
- Idee: Alle 20-30 s taucht kurz (1,5 s) eine dunkle Hand am Seeufer auf; statt einzelner `rise`-Funken 2 langsam pendelnde türkise Irrlichter mit Halo.
- Akzeptanzkriterien:
  - Höchstens 1 Hand gleichzeitig, nie auf dem Weg; Teilchenzahl nicht höher als heute.

### B-209: Kleine Gruselelemente auf den übrigen Albtraum-Karten
- Status: freigegeben (BACKLOG)
- Aufwand: M (je Karte S)
- Idee: Je Karte zuerst ein S-Element: Eis – schwache Augen hinter Eisblöcken (alpha 0,5) oder Atemwölkchen aus dem Tannendickicht; Zangenangriff – Glutaugen in verkohlten Baumstümpfen; Zwei Fronten – Augen in den Gruftfenstern blinzeln echt, Geisterschleier zwischen Grabsteinen; Vulkan – Augenpaare mit Lid in Basaltspalten. Später (M): Gesicht unter dem Eis, Krähen, Grabhand, Lava-Schlitzauge.
- Akzeptanzkriterien:
  - Je Karte sichtbar im Screenshot, nicht auf dem Weg (Test), Teilchenbudget eingehalten, Augen nicht mit Glutpunkten/Gegnern verwechselbar.

### B-218: Handy: Gold-Schild verdeckt Eingangsweg (Albtraum Nachtfriedhof)
- Status: vorschlag
- Aufwand: S
- Idee: Bei 844x390 liegt das Schild "Gold: ohne Pfeilturm" über Reihe 1 (Spalten 5-9), genau auf dem Eingangsweg. Schild höher setzen oder nach Wellenstart ausblenden. Nett dazu: Rand-Tannen ragen in Reihe 13 über den unteren Nebenweg.
- Akzeptanzkriterien:
  - Bei 844x390 schneidet das Schild keine Wegkachel oder blendet nach Wellenstart aus (Screenshot).

## Endlos-Modus (Konzept 28.11.2026, ersetzt B-041)
Freigegeben am 28.11.2026: B-230 bis B-239 stehen in `docs/BACKLOG.md`. B-040 (Bonus-Wahl) für den Endlos-Modus durch B-236 ersetzt.

## Endlos-Modus: Design-Kleinkram (designer, 28.11.2026)
Freigegeben am 28.11.2026: als B-249 bis B-252 in `docs/BACKLOG.md` (umnummeriert, B-245 bis B-248 waren auf main schon vergeben). Desktop-Kurztext "Erst Normal gewinnen" geht in B-249 mit.

### B-219: Totengräber: Grabhügel bei Wellenstart nicht zuschütten, solange gegraben wird
- Status: vorschlag
- Aufwand: S
- Idee: Reviewer-Befund zu B-213. `startWave` setzt alle Grabhügel auf zu, auch wenn ein Totengräber aus der Vorwelle dort noch gräbt (Frühstart, Auto-Welle). Ein zweiter Gräber kann denselben Hügel belegen: 2x3 Skelette, `by` zeigt auf den falschen.
- Akzeptanzkriterien:
  - Hügel im Zustand `digging` bleiben beim Wellenstart unverändert; Test dazu in `tests/game-digger.test.js`.

### B-220: Nachtfriedhof nach Spielgefühl nachstellen (ohne Luftgegner leicht)
- Status: vorschlag
- Aufwand: S
- Idee: Nach B-217 schafft "nur Kanone + Frost" Welle 20 mit 9 Leben, weil Fledermäuse rotiert sind. Mensch entschied: erst spielen, dann nachstellen. Optionen: Totengräber stärker (hp 240, Werte-Test anpassen), wenige Fledermäuse zurück, oder Trupps (GRAVEYARD) dichter. Dazu: Simulation "ohne Türme an den Nebenwegen" fehlt.
- Akzeptanzkriterien:
  - Kanone + Frost verliert auf graveyard klar Leben.

### B-240: Kartentisch: gewählte Kachel ohne Anheben
- Status: überholt (B-245 Kartenreihe ersetzt den Kartentisch)
- Aufwand: S
- Idee: Designer-Prüfung Kartentisch (2026-11-28). `.map-card.current { transform: translateY(-6px) }` bricht die Rasterlinie (Desktop neben der Tafel wie ein Layoutfehler) und stößt auf dem Handy an den Kopf. Kennzeichnung nur über Rahmen `hl` und Schatten; Anheben nur bei Hover (-3 px). Entscheidung über die Fläche in Claude Design: https://claude.ai/artifact/UVZiBkQK3u7KWvzs9zRoc7
- Akzeptanzkriterien:
  - 1280x800 und 844x390: Oberkante der gewählten Kachel gleich der Reihennachbarn (±0,5); auf dem Handy nicht über `.start-head`.
  - Bauvorlage und MapCard-README angepasst.

### B-241: Kartentisch: Handy-Tafel ohne leeres Mittelfeld
- Status: überholt (B-245 Kartenreihe ersetzt den Kartentisch)
- Aufwand: S bis M
- Idee: Im Normalmodus bleibt die 1fr-Reihe der Tafel leer (~100 px auf 844x390, ~80 px auf 667x375). Füllen mit gedimmter Albtraum-Vorschauzeile (3 Abzeichen-Slots), Vorschau breiter; schmale Tafel (<300) Inhalt senkrecht mittig.
- Akzeptanzkriterien:
  - 844x390 und 667x375 normal: Abstand letzter Inhalt bis `.map-play` höchstens 24 px; kein Scrollen; "Spielen" mindestens 48 hoch.

### B-242: Kartentisch: Kopftitel auf 667x375 nicht abschneiden
- Status: überholt (B-245 Kartenreihe ersetzt den Kartentisch)
- Aufwand: S
- Idee: "Wähle de…" auf 667x375. Unter 700 px Breite kürzerer Titel oder kleinere Schrift; Sternezähler ohne das Wort "Sterne".
- Akzeptanzkriterien:
  - 667x375 und 740x360: `.start-title` ohne Abschneiden; Kopf bleibt 56 hoch.

### B-243: Kartentisch: Tafel einheitlich ausrichten, nächste Bedingung zuerst
- Status: überholt (B-245 Kartenreihe ersetzt den Kartentisch)
- Aufwand: S
- Idee: Name/Sterne in der Tafel in Normal und Albtraum gleich ausgerichtet; Handy `.map-need` linksbündig; in `.map-cond` zuerst die nächste Abzeichen-Stufe, Gold danach.
- Akzeptanzkriterien:
  - 1280x800: `.map-name` in beiden Modi gleiche x-Lage (±2); 844x390 Albtraum gesperrt: `.map-need` links an `.map-name` (±4).

### B-244: Kartentisch lebt: bewegte Vorschau in der Tafel (mutig)
- Status: vorschlag
- Aufwand: M
- Idee: Große Tafelvorschau zeigt 2 bis 3 Punkte in Weltfarbe, die den Weg der Karte entlangziehen (Nachtfriedhof: Irrlichter); Kartenwechsel blendet 150 ms über. Nur Canvas auf `thumbFor` plus Pfaddaten.
- Akzeptanzkriterien:
  - Läuft nur bei sichtbarem `#start-screen`; bei `prefers-reduced-motion` Standbild; Startbildschirm hält mindestens 55 fps.

### B-248: Kartenreihe: Feinschliff nach Prüfung
- Status: vorschlag
- Aufwand: S
- Idee: Befunde aus Designer- und Reviewer-Prüfung von B-245 (2026-11-28). Endlos-Karte "Noch nicht gespielt" hat ~90 px leere Holzfläche; Handy 667: "Beste Welle 2…" abgeschnitten, kürzer "Welle 20/20"; ohne lastMap bei allem gewonnen öffnet Seite 2 mit nur einer Karte (lieber Seite 1); `swiped` nach Wisch ohne Klick zurücksetzen (Klick ohne Pointer würde verschluckt); Albtraum-Bedingungen auf Touch nicht erreichbar (z. B. langes Drücken); e2e-Hover-Test prüft Text des Abzeichen-Hinweises.
- Akzeptanzkriterien:
  - 667x375: Wellenzahl vollständig lesbar; Öffnen ohne lastMap auf Seite 1.
  - Unit-Test: `swiped` ist nach pointerup ohne Klick wieder false.

### B-254: Endlos: Kleinkram aus dem Review von PR #164
- Status: vorschlag
- Aufwand: S
- Idee: (1) Speicherstand-Prüfung: Summe der Bonus-Stapel höchstens floor(Welle / 5) (src/endless-save.js, manipulierte Stände). (2) Zinsen nur einmal anzeigen (Münz-Effekt am Weg oder Meldung, nicht beides; src/game.js / src/main.js). (3) Bonus-Karte als Bauteil ins Design-System. (4) Lauf ab Welle 25 mit „neuer Lauf“ verworfen: Karte zeigt Abzeichen zusammen mit „Noch nicht gespielt“ (Rekord erst am Laufende).
- Akzeptanzkriterien: je Punkt ein Unit-Test bzw. Bauteil-Eintrag.

### B-263: Gewitter: Irrlichter nicht als Einschlagziel zählen
- Status: vorschlag
- Aufwand: S
- Idee: Aus dem Test von B-258: `stormCenter` zählt Irrlichter mit (mit Schild sogar mit protectWeight), `stormStep` filtert sie aber heraus (sie weichen Flächenschaden aus). Steht ein Irrlicht allein, ist der Einschlag verschenkt. Irrlichter in der Zielwahl auslassen.

### B-271: Grand-Prix-Ring: Bremstafeln 3-2-1 vor Kurve (17,10)
- Status: verworfen (Mensch 04.12.: nur Kiesbett B-270 gebaut)
- Aufwand: S
- Idee: Drei Bremstafeln 3-2-1 im rechten Rand neben der Geraden vor K6 (x 1136 Entwurfs-px, Zeile 6,6–8,6), Skizze im Artboard „Weitere Ideen“. Kein Bauplatz betroffen.
- Akzeptanzkriterien:
  - Tafeln ganz im Rand, nicht auf Feldkacheln; Test decor (dayReserve deckt die Box).

### B-272: Grand-Prix-Ring: gemähtes Karo im leeren Innenfeld
- Status: verworfen (Mensch 04.12.: nur Kiesbett B-270 gebaut)
- Aufwand: S
- Idee: Flaches Karo-Mähmuster im Innenfeld Spalte 13–16, Zeile 4–7, Deckkraft höchstens 0,14, bleibt bebaubar (Skizze „Weitere Ideen“).
- Akzeptanzkriterien:
  - Türme und Bauvorschau auf dem Karo klar lesbar (Screenshot); nur Optik.

### B-273: Grand-Prix-Ring: Siegerpodest mit Pokal beim ZIEL
- Status: verworfen (Mensch 04.12.: nur Kiesbett B-270 gebaut)
- Aufwand: S
- Idee: Siegerpodest mit Pokal im linken Rand unten beim ZIEL (x 18–138, y 660–740 Entwurfs-px), Gegenstück zur Startampel. Achtung: muss im Canvas-Rand liegen, wenn es sich bewegen soll (links außerhalb des Canvas steht alles still).
- Akzeptanzkriterien:
  - Liegt im Rand, verdeckt Ziel-Bogen und Weg nicht; Test decor.

### B-274: Grand-Prix-Ring: Kies-Spritzer schneller Gegner in den Auslaufzonen
- Status: verworfen (Mensch 04.12.: nur Kiesbett B-270 gebaut)
- Aufwand: M
- Idee: Schnelle Gegner werfen in den Zonen K1, K5, K6, K7 3–5 Kieskörner auf (macht Tempo sichtbar). Nur Zeichnen, entfällt bei reduzierter Bewegung. Setzt B-270 voraus.
- Akzeptanzkriterien:
  - Teilchen gedeckelt (Desktop/Handy), keine bei reduced motion; Test fx.

### B-275: Grand-Prix-Ring: Posten und Tribüne reagieren auf das Spiel
- Status: verworfen (Mensch 04.12.: nur Kiesbett B-270 gebaut)
- Aufwand: M
- Idee: Boss auf der Strecke → Streckenposten zeigen gelbe Flaggen; geschaffte Welle → Karo-Flagge schwenken, Tribüne macht La-Ola. Liest nur den Spielzustand, keine Änderung der Spiel-Logik. Hinweis: Tribüne und linke Posten liegen außerhalb des Canvas und bewegen sich heute gar nicht (siehe Befund Bewegung außerhalb des Canvas) – vorher lösen.
- Akzeptanzkriterien:
  - Zustand nur gelesen (kein Eingriff in `game.js`); Test render für Flaggenfarbe je Zustand; reduced motion: still.

### B-287: Bergwerk im Albtraum (Verlassene Mine)
- Status: aufgeteilt in B-287a–c (BACKLOG, 2026-12-05)
- Aufwand: L
- Idee: Das Bergwerk bekommt eine Albtraum-Fassung als nächtliche, verlassene Zwergenmine mit Geister-Zwergen, Augen in den Stollen und glühenden Kristallen. Brief: `docs/design/briefs/bergwerk-albtraum.md`.
- Akzeptanzkriterien:
  - Albtraum auf dem Bergwerk wählbar (`noNightmare` entfällt), nur Testserver bis Freigabe.
  - Perfektes Spiel bis Welle 20 möglich (Leitplanke), nicht leichter als Normal auf dem Bergwerk.
  - Alle Einheiten auf 1280x800 und 844x390 auch im Dunkeln lesbar.

### B-288: Pirateninseln (Schatzkarten-Karte)
- Status: vorschlag
- Aufwand: L
- Idee: Eine Piratenkarte im Look einer Schatzkarte. Gebaut wird nur auf 3 bis 4 Inseln, und die Gegner ziehen vom Schiff über Inseln und Brücken zum Schatz-X. Ein Hai und ein Strudel helfen ein wenig. Zwei Zielbilder: gemalt mit Schatzkarten-Details, und eine freie Pergament-Version. Brief: `docs/design/briefs/piraten.md`.
- Akzeptanzkriterien:
  - Auf den ersten Blick als Piraten-Schatzkarte erkennbar (1280x800 und 844x390); Bauen nur auf Inseln (~35–45 % des Felds).
  - Hai und Strudel sichtbar, mit kleiner Wirkung, Zahlen in `config.js`; die Karte ist nicht leichter als der Vulkan.
  - Perfektes Spiel bis Welle 20 möglich (Leitplanke); nur Testserver bis zur Freigabe.

### B-290: Regal ab 4 Kapiteln: 3-Deckel-Fenster plus Buchrücken
- Status: vorschlag
- Aufwand: M
- Idee: Erst nötig, wenn Kapitel 4 kommt. Höchstens 3 Buchdeckel sind sichtbar: das nächste gesperrte Kapitel und die zwei davor. Ältere und fernere Kapitel stehen als schmale Buchrücken mit Nummer und Stern bzw. Schloss daneben, auf dem Desktop mit senkrechtem Namen. Das Fenster wandert mit dem Fortschritt. Ab 8 Kapiteln braucht das Regal Pfeile zum Blättern (noch nicht entworfen). Entwurf: Flächen „Regal-5-Kapitel“ und „Handy-5-Kapitel“ (https://claude.ai/artifact/M9RbQekDb2F4ynniG5onoX).
- Akzeptanzkriterien:
  - Bei 5 Kapiteln sind die Deckel auf dem Desktop etwa 330 px breit und die Rücken 64 px; bei 667 sind es 168 px und 34 px. Nichts läuft über den Rand.
  - Neue Tokens `book-4-a/b`, `book-5-a/b` und `size-chapter-spine` im Design-System.
  - Ein Buchrücken öffnet sein Kapitel und ist per Tastatur erreichbar.

### B-291: Pirateninseln im Albtraum (Seeschlacht im Abendrot oder Eisige Nordsee)
- Status: freigegeben (Variante B, siehe BACKLOG)
- Aufwand: L
- Idee: Die Pirateninseln bekommen eine Albtraum-Fassung ohne Grusel. Der designer zeichnet zwei mutige Zielbilder (Seeschlacht im Abendrot, Eisige Nordsee), der Mensch wählt eines. Nur Optik; der Hai wirkt gleich, bekommt aber einen neuen Look. Brief: `docs/design/briefs/piraten-albtraum.md`.
- Akzeptanzkriterien:
  - Albtraum auf den Pirateninseln wählbar; perfektes Spiel bis Welle 20 möglich (Leitplanke), nicht leichter als Normal.
  - Desktop (1280x800) und Handy (844x390) gut lesbar, auch zwischen Rauch und Effekten; bebaubare Inseln sofort erkennbar.
  - Nur Testserver bis zur Freigabe.

### B-298: Karte „Küstenwacht“ (Hafenstadt, Angriff übers Meer)
- Status: vorschlag
- Aufwand: L
- Idee: Eine Hafenstadt wird vom Meer angegriffen. Gegner fahren auf Booten über zwei Wasserwege, im Wasser trifft sie nur der Scharfschütze (Meteor und Kälteschock nicht), an zwei Anlegestellen landen sie und laufen auf zwei Landwegen zu zwei Toren. Brief: `docs/design/briefs/kuestenwacht.md`.
- Akzeptanzkriterien:
  - Im Wasserabschnitt trifft nur Reichweite ab Schwellwert (Scharfschütze), an Land alle Türme; Test belegt es.
  - Zwei Landungen, zwei Tore; perfektes Spiel bis Welle 20 möglich (Leitplanke).
  - Desktop (1280x800) und Handy (844x390) gut lesbar.
  - Neue Mechanik: nur Testserver, Mensch entscheidet über Live.

### I-Küstenwache-Geisterflotte: Albtraum der Küstenwache als Geisterflotte (Vorschlag)
- Status: vorschlag (Mensch 06.12. „ja“ zum Anlegen; Bauen erst nach Freigabe, nur Testserver, kein Selbst-Merge)
- Idee: Mondnacht, grüne Irrlichter, Geisterschiffe, Stadt warm beleuchtet. Entwurf: `docs/design/export/kuestenwacht-geisterflotte/` (Szene, positions.json, animationen.json, figures/), Bauvorlage `docs/design/elemente/Karte-Kuestenwacht-Geisterflotte.md`, Artefakt https://claude.ai/artifact/5h4tFvMUuTtHzXz3uxYWbQ. Brief: `docs/design/briefs/kuestenwache-albtraum.md`.
- Für den developer: (1) Verlauf `coast-sea-ghost` in `src/svg-figure.js` (Stops `[[0,'#0d3440'],[0.55,'#082436'],[1,'#040f22']]`); (2) vier Hindernisse in `config.js` `obstacles` für den Albtraum: Geisterwrack (9,5), Grabstein (5,9), Anker (13,10), Irrlichtfels (9,12), **Hindernisse und Wirkung entscheidet der Mensch**; (3) Animationen aus `animationen.json`; (4) Szene und Außenrand einbauen; nur Testserver.
- Grenzen: keine Änderung am Weg, kein Balancing ohne den Menschen.

#### Übergabe an den developer: Küstenwache-Geisterflotte (Stand 06.12.)
- **Zwei Figuren-Ordner:** 20 Figuren aus `positions.json` liegen nur im Normal-Export `docs/design/export/kuestenwacht/figures/` (fahne-1..5, flamme..flamme-5, glut, glut-2, glut-5, funke, glocke, rauch-faden, rauch-faden-2, wanderer-1..3). Beim Laden beide Ordner durchsuchen (Geister-Ordner zuerst); keine Figur fehlt (geprüft, 150 Einträge).
- **Verlauf:** `coast-sea-ghost` fehlt noch in `src/svg-figure.js` (Stops siehe oben); die Szene verweist darauf.
- **Animationsklassen:** `positions.json` nutzt 19 Klassen (ball, bob, curl, drift, drift2, ember, flash, flick, glitzer, gull, puffa, ring, rise, schaum, splash, static, swing, walk, wave). Gegen `animationen.json` und den Normal-Code der Küstenwache abgleichen; fehlende Klassen melden, nicht erfinden.
- **Ungeprüft:** Außenrand (1920 und breiter) gegen den Normal-Einbau; Szene hat keinen Text (kein Schiffsname). Nebel-Bänder liegen über der Szene, `nebel-band-duenn.svg` wird nicht mehr verwendet.
- **Zum Ansehen:** Artefakt https://claude.ai/artifact/5h4tFvMUuTtHzXz3uxYWbQ (Normal als Referenz plus Geisterflotte).

### B-307: Zangenangriff neu malen als Erntefest-Dorf (Theme/Story)
- Status: vorschlag
- Idee: Zangenangriff komplett neu gemalt, Qualität wie Küstenwache/Weihnachtsdorf; Theme: Erntefest im Herbstdorf, Monster brechen aus zwei Richtungen ein. Zwei Varianten: A logik-gleich, B mutig mit neuen Hindernissen im Feld. Neue Karten haben künftig immer Theme/Story. Brief: `docs/design/briefs/zangenangriff-erntefest.md`.
- Akzeptanz: Dorf und Fest auf den ersten Blick; Qualität wie Küstenwache; geprüft bei 1280/1920/2560/844; bei B Welle 20 ohne Lebensverlust möglich, Mensch entscheidet nach Spieltest.
- Albtraum (11.12., /entwurf): "Fest verwüstet" als Mondnacht mit Kürbislaternen, Delta auf Normal-B, fertig als Entwurf (Szene, Bewegung, Fläche); Bauvorlage `docs/design/elemente/Karte-Zangenangriff-Erntefest-Albtraum.md`, Brief `docs/design/briefs/zangenangriff-erntefest-albtraum.md`. Einbau erst nach Wahl und Logik-Freigabe von Normal-B, nur Testserver.

### B-308: Wiese neu malen mit Theme (erste Karte)
- Status: vorschlag
- Idee: Wiese (`meadow`, Startkarte) komplett neu gemalt, Qualität wie Küstenwache/Erntefest; heller Frühlingsmorgen, Weg/Fluss/See/Brücken logisch gleich, neue Hindernisse im Feld erlaubt, Story erfindet der designer. Eine Variante, Albtraum später. Brief: `docs/design/briefs/wiese-neu.md`.
- Akzeptanz: Eingang, Ziel und Weg auf den ersten Blick klar; Qualität wie Küstenwache; geprüft bei 1280/1920/2560/844; Welle 20 ohne Lebensverlust möglich, Mensch entscheidet nach Spieltest.

### B-309: Eiswelt neu malen mit Theme (Normal + Albtraum)
- Status: vorschlag
- Idee: Eiswelt (`ice`) komplett neu gemalt, Stimmung Pirateninseln "Eisige Nordsee", kalter Tag, mutig; Weg/Bauplätze/Balancing bleiben, Story vom designer, Albtraum frei als schwerere Version. Brief: `docs/design/briefs/eiswelt-neu.md`.
- Akzeptanz: Eingang, Ziel und Weg auf den ersten Blick klar; Qualität wie Wiese neu; geprüft bei 1280/1920/2560/844; Welle 20 ohne Lebensverlust möglich, Mensch entscheidet nach Spieltest.
- Tests: keine (nur Doku/Export).

### B-310: Vulkan neu malen mit Theme (Normal + Albtraum)
- Status: vorschlag
- Idee: Vulkan (`volcano`) komplett neu gemalt, Thema Feuerdrachen, Lava und Schatz, Stimmung wie heutiger Vulkan, Licht designer frei, mutig; Weg/Bauplätze/Balancing bleiben, Story vom designer, Albtraum frei als schwerere Version. Brief: `docs/design/briefs/vulkan-neu.md`.
- Akzeptanz: Eingang, Ziel und Weg auf den ersten Blick klar; Qualität wie Eiswelt neu; geprüft bei 1280/1920/2560/844; Welle 20 ohne Lebensverlust möglich, Mensch entscheidet nach Spieltest.
- Tests: keine (nur Doku/Export).

### B-311: Weltkarte mit Kampagne statt Bücherregal
- Status: freigegeben, ins Backlog (B-311a bis B-311f, 12.12.)
- Idee: Gemalte Pergament-Landkarte eines Reichs ersetzt das Bücherregal; Weg Ort für Ort freigeschaltet (Wiese Start), kurze Story-Tafeln (rote Linie „Fluch breitet sich aus“), Event-Ort abseits, Albtraum als Akt 2. Brief: `docs/design/briefs/weltkarte-kampagne.md`.
- Akzeptanz: alle Orte ohne Scrollen bei 1280x800/844x390/667x375; höchstens 2 Klicks bis „Spielen“; alte Spielstände laden, gewonnene Orte offen (Test); kleinste Version Akt 1 komplett.
- Tests: Freischaltung und Spielstand-Übernahme in Node (progress), Layout per e2e.

### B-316: Eigene Horde je Karte (Pilot: Eiswelt und Vulkan)
- Status: freigegeben, ins Backlog (13.12.)
- Idee: Jede Karte bekommt einen deutlichen Gegner-Schwerpunkt und 3 bis 4 angekündigte Sonderwellen aus vorhandenen Gegnern, auch im Albtraum. Brief: `docs/design/briefs/karten-horden.md`.
- Akzeptanz: gewohnter Aufbau verliert auf den Pilotkarten Leben, mit angepasstem Aufbau Welle 20 schaffbar; beide Karten spielen sich klar verschieden (Spieltest); übrige Karten unverändert.
- Tests: Unit-Tests für die Wellen je Karte (Sonderwellen an den festen Stellen, Vorschau passt zu den Spawns); keine Balancing-Tests.

### B-320: Salzterrassen am Südabzweig
- Status: vorschlag
- Idee: Pflichtstation zwischen Zangenangriff und Zwergenmine. Die Horde kommt durch einen Eingang und nimmt in abwechselnden Gruppen einen der beiden Dämme zum Salzlager oder zum Verladetor. Zwei Bauinseln erreichen beide Dämme. Die Arbeiter verladen ihre letzte Salzernte im Abendlicht. Zwei Designvarianten mit mindestens 150 Bauplätzen. [Design-Brief und Wegbild](design/briefs/salzterrassen.md).
- Aufwand (ungemessene Schätzung): M. Zwei feste Routen mit gemeinsamem Eingang. Der graue Spieltest zeigt, ob die Inseln und der Eingang mehrere sinnvolle Aufbauten erlauben.
- Akzeptanz: Beide Ausgänge werden in der Welle genutzt. Bauflächen, Gabelung und Tore sind auf Handy quer klar ablesbar. Der Mensch prüft Schwierigkeit und Bauentscheidungen im Spieltest.

### B-321: Glockengießerei am Westabzweig
- Status: vorschlag
- Idee: Die neue Glocke hängt noch am hölzernen Kran, als die Horde durch den Werkhof zieht. Ein Weg führt erst an der offenen Gießhalle entlang, dann auf der Rückseite wieder vorbei. Die Halle nimmt das Zentrum ein. Breite Bauflächen an beiden Enden geben die Wahl zwischen einem ersten Ausbau am Werkstor und einem Schwerpunkt an der Rückkehr zur Glocke. Braucht /grillme.
- Aufwand (ungemessene Schätzung): M. Ein Weg, feste Bauhindernisse und wenige große Motive. Risiko: Das Hallendach kann Weg und Randkacheln optisch verdecken.
- Akzeptanz: Der Weg bleibt rund um die Halle auf Handy quer erkennbar. Im menschlichen Spieltest lohnen sich Bauplätze an beiden Hallenenden zu unterschiedlichen Zeitpunkten.

### B-322: Sternwarte am Ostabzweig
- Status: vorschlag
- Idee: Das Himmelsfernrohr verfolgt in der blauen Stunde eine Spur des Fluchs. Die Horde kommt auf zwei getrennten Wegen: kurz über die steile Treppe und lang um die niedrige Außenmauer. Beide treffen erst vor der Kuppel zusammen. Der Spieler entscheidet, wie viel Verteidigung der kurze Zugang sofort braucht und wie viel er am gemeinsamen Ende bündeln kann. Braucht /grillme.
- Aufwand (ungemessene Schätzung): L. Zwei feste Wege mit gemeinsamem letzten Abschnitt auf 20×14 Feldern. Risiko: Ein zu starker Sammelpunkt macht die getrennte Verteidigung überflüssig.
- Akzeptanz: Beide Eingänge, ihr gemeinsamer Zielabschnitt und der kürzere Zugang sind auf Handy quer ablesbar. Im menschlichen Spieltest verändert ein früher Turm am kurzen Weg den Verlauf gegenüber einem Aufbau nur am Treffpunkt.

### B-326: Manta Bay im Albtraum (Nachtrennen an der Bucht)
- Status: vorschlag
- Idee: Nachtrennen am Meer mit Neon, Leuchten und Gala-Glamour, ohne Grusel. Brief: `docs/design/briefs/manta-bay-albtraum.md`.
- Akzeptanz: Albtraum auf Manta Bay wählbar; auf den ersten Blick ein Nachtrennen am Meer; Einheiten auf Desktop und Handy quer gut lesbar; Schwierigkeit per menschlichem Spieltest.

### B-328: Manta Bay, Fahrerlager links oben (Normal und Albtraum)
- Status: vorschlag
- Idee: Transporter, zwei Zelte und Vorführ-Rund auf der leeren Wiese links oben, Schildkröte ins Wasser. Bauvorlage `docs/design/elemente/Karte-Manta-Bay-Albtraum.md`.
- Entschieden 13.12. (Mensch): 8 Kacheln gesperrt; Fahrerlager Normal gebaut (`src/painted-manta-lager.js`).
- Akzeptanz: Fläche links oben gefüllt; keine Türme auf Zelten oder Transporter, falls gesperrt.

### B-329: Alva als Erzählerin und geführter Einstieg (Wiese)
- Status: vorschlag
- Aufwand: L
- Idee: Alva, eine junge Kastellanin, begleitet den Spieler durchs ganze Spiel und bringt ihm in den ersten Runden auf der Wiese das Spielen bei, ohne Erklärtexte. Figur gewählt (13.12.): `docs/design/export/erzaehlerin/`. Brief: `docs/design/briefs/kastellan-einstieg.md`.
- Akzeptanzkriterien:
  - Ein neuer Spieler setzt in unter 30 Sekunden ohne Lesen seinen ersten Turm.
  - Er gewinnt die Wiese beim ersten Versuch (Spieltest mit einer fremden Person).
  - Kleinste Version: Alva mit Sprachbox und die drei geführten Schritte (setzen, Welle, ausbauen) auf der Wiese.
  - Neue Texte stehen in einer Textdatei (Vorbereitung Englisch).

### B-330: Kampagnenübergang vor Akt II (Konkretisierung von B-311e)
- Status: vorschlag
- Aufwand: L
- Idee: Akt II beginnt nach allen Hauptsiegen in Akt I mit dem Dialog der Nekromantin. Danach öffnet der Albtraum Ort für Ort. Details im Brief `docs/design/briefs/akt-2-freischaltung.md`.
- Akzeptanzkriterien: Akt II bleibt bis zum Übergang verborgen und gesperrt. Der Dialog erscheint bei alten abgeschlossenen Spielständen beim nächsten Weltkartenbesuch. Albtraum-Ergebnisse bleiben gespeichert. Bonuskarten öffnen nach dem Dialog, sofern sie in Akt I offen sind.

### B-333: Akt II: Pirateninseln als Nacht der Entführung
- Status: Entwurf abgenommen 14.12., Einbau siehe BACKLOG
- Idee: Die Akt-II-Fassung der Pirateninseln ersetzt die "Eisige Nordsee": Nacht und Geister im Stil der Geisterflotte, ein Geisterschiff trägt Alvas Licht fort. Brief: `docs/design/briefs/piraten-akt2.md`.
- Akzeptanzkriterien: Wendung auf den ersten Blick spürbar; Wegverlauf und Akt I unverändert; 3 bis 4 neue Hindernisse nur in Akt II; lesbar bei 1280/1920/2560/844; nicht mit der Küstenwache zu verwechseln; Schwierigkeit entscheidet der Spieltest.

### B-335: Goldkobold (Bonus-Gegner, der flieht)
- Status: vorschlag (braucht /grillme, neuer Gegnertyp mit eigener Regel)
- Aufwand: M
- Spaß: hoch
- Idee: Ab und zu läuft ein schneller Kobold mit Goldsack über den Weg. Er macht keinen Schaden; bei Treffern verliert er Münzen, kommt er durch, ist das Gold weg. Ein Jagd-Moment, bei dem Fähigkeiten und Zielmodus zählen.
- Gibt es schon: Sonderwellen (B-318, `WAVE_EXTRAS`), Horden je Karte (B-316, `HORDE`), `COIN_BURST`. Kein Beute-Gegner.
- Akzeptanzkriterien:
  - Neuer Eintrag in `ENEMY_TYPES`, alle Werte aus config.js, Lebensschaden 0.
  - Test: kommt er durch, bleiben die Leben gleich; besiegt, steigt das Gold um den config-Betrag.
  - Höchstens einmal je Karte und Welle (Vorrat wie B-318).
  - Skin im Stil "Gemalt und warm", Sound-Eintrag in `sound-events.js`.

### B-336: Gegner-Buch (Bestiarium) im Menü
- Status: freigegeben (nach BACKLOG, 19.12.)
- Aufwand: M
- Spaß: mittel
- Idee: Ein Buchrücken im Menü zeigt jeden schon getroffenen Gegner als gemaltes Kärtchen mit Namen, Schwäche und Tipp; nicht gesehene als Schattenriss. Nachschlagen plus Sammelspaß, ohne Schwierigkeitsänderung.
- Gibt es schon: Alvas Gegner-Erklärungen beim ersten Auftreten (B-329), Regal/Bücher (`SHELF`, `MAP_BOOKS`), `progress.js`. Zum Nachschlagen nichts.
- Akzeptanzkriterien:
  - `progress.js` merkt sich gesehene Gegnertypen (Test Speichern/Laden).
  - Liste aus `ENEMY_TYPES` und Texten, neue Gegner erscheinen ohne weiteren Code.
  - Desktop und 667x375 ohne Scrollen und Abschneiden (e2e).
  - Alte Spielstände bleiben gültig (fehlendes Feld = leer).

### B-337: Schadenszahlen und Wellen-Kurzbericht (Option)
- Status: vorschlag
- Aufwand: S
- Spaß: mittel
- Idee: Einstellung "Zahlen" blendet kleine gemalte Schadenszahlen ein (Kritisch/Gift goldener). Nach jeder Welle 3 Sekunden "Beste Turmart: Kanone, 40 %". Macht Wirkung spürbar.
- Gibt es schon: B-105 (Statistik je Turm, Vorschlag in IDEEN.md) verwandt; Treffer-Effekte in `FX_STYLE`. Schadenszahlen/Wellenbericht nicht.
- Akzeptanzkriterien:
  - Standard AUS, gespeichert wie `AUTO_WAVE_SETTING`.
  - Höchstens 30 Zahlen gleichzeitig, Test auf die Obergrenze in `fx`.
  - Zählung je Turm in `game.js`, ohne DOM testbar.
  - Bericht verdeckt weder Vorschau noch Start-Knopf.

### B-338: Englisch als zweite Sprache (Text-Schicht)
- Status: vorschlag (braucht /grillme für den Umfang, Steam-Grundlage 1)
- Aufwand: L
- Spaß: niedrig (kommerziell Pflicht)
- Idee: UI-Texte, Alva-Sätze, Gegner- und Turmnamen wandern in `src/texts.js` mit `de`/`en`, Sprachschalter im Menü, Standard nach `navigator.language`. Erst Menü, HUD, Turm-Panel, Einstieg; Story-Tafeln danach.
- Gibt es schon: nichts gefunden; Texte verstreut, auch in config.js (`TOWER_TYPES`-Namen, `TARGET_MODE_NAMES`).
- Akzeptanzkriterien:
  - `t('key')` mit Rückfall auf Deutsch; Test: `de` und `en` haben dieselben Schlüssel.
  - Wächter-Test meldet neue deutsche Literale in Schicht 1 (Menü, HUD, Panel).
  - Sprachschalter gespeichert, Wechsel ohne Neuladen.
  - Englische Texte auf 667x375 nicht abgeschnitten (e2e).

### B-339: Lehrling-Hilfe für die erste Karte (Option)
- Status: vorschlag (Spiel-Logik und Balancing, entscheidet der Mensch)
- Aufwand: M
- Spaß: mittel
- Idee: Nach zwei Niederlagen auf derselben Karte bietet Alva einmal "Lehrling-Hilfe" an: mehr Start-Leben, keine Sterne, kein Abzeichen. Normal und Albtraum bleiben "recht schwer", Einsteiger scheitern nicht an Karte 1 (Steam-Grundlage "leichte erste Karte").
- Gibt es schon: geführter Einstieg (B-329), Erststart-Hinweis (B-313), Sterne über `STAR_LIVES_SHARE`. Kein Hilfe-Schalter.
- Akzeptanzkriterien:
  - Wert aus `config.js`; Test: mit Hilfe ist `START_LIVES` höher, ohne unverändert.
  - Mit Hilfe kein Stern, kein Abzeichen (Test in `progress`).
  - Angebot nur auf Karte 1, einmal je Spielstand.
  - Kein Einfluss auf Albtraum-Karten.

### B-340: Neue Karte "Irrlichtmoor" (Sumpf in der Dämmerung)
- Status: vorschlag (neue Karte: erst `/grillme` und Brief, dann grauer Weg, dann designer; nur Testserver)
- Aufwand: L
- Spaß: hoch
- Idee: Sumpf in der Dämmerung, Nebelbänke, Holzstege, Glühwürmchen und Irrlichter. Der Weg läuft auf Land und Stegen, nie durch Wasser. Kleine Geschichte: Alva warnt vor den Lichtern, die vom Pfad locken. Albtraum später als eigener Brief.
- Gibt es schon: Gräberallee mit Moorpfad (B-246, `src/painted-graveyard.js`), Gegner `wisp` und `wail` in `ENEMY_TYPES`, Karten-Referenz Runde 2. Kein Sumpf-Thema in Karten und Briefs (grep 19.12.).
- Fehlt: Brief, Weg (Raster 20x14, ca. 150 Bauplätze oder mehr), Entwurf mit Rand, Story-Text in `src/world-story.js`.
- Nacht-geeignet: nein (Idee und Brief erst mit dem Menschen; danach Nachtlauf-Schicht Design möglich)

### B-341: Neue Karte "Jahrmarkt: Das Fest der letzten Lichter"
- Status: vorschlag (Brief fertig: `docs/design/briefs/jahrmarkt.md`; als Nächstes grauer Weg, dann designer; nur Testserver)
- Aufwand: L
- Spaß: hoch
- Idee: Freundlichste Karte, Abend mit Lichterketten, Riesenrad als großes Feldelement, Zelte und Karussell als Hindernisse. Gegenpol zu Friedhof und Mine. Geschichte: das letzte Fest vor dem Winter, die Gegner stören die Lichter. Albtraum später: verlassener Rummel.
- Gibt es schon: Erntefest (Fest-Stimmung, `docs/design/export/zangenangriff/`), Lichter und Laternen in `src/props.js`, Weihnachtsdorf (Lichterketten). Kein Jahrmarkt in Karten und Briefs (grep 19.12.).
- Fehlt: Brief, Weg, Entwurf (Riesenrad, Zelte, Karussell mit Bewegung), Story-Text.
- Idee (geschärft 19.12.): Jahrmarkt als Falle der Gegner, Abenddämmerung, Weg als Schleife um das Riesenrad, mutiges Feld, nur Optik und Story. Details im Brief.
- Akzeptanzkriterien: Riesenrad und Lichterketten auf den ersten Blick; ca. 150+ Bauplätze; Abnahme bei 1280/1920/2560/844.
- Nacht-geeignet: nein (grauer Weg und Entwurf nach Freigabe; Karten-Schichten nie selbst mergen)

### B-342: Turm-Skins (Jahreszeiten) im Menü "Aussehen"
- Status: vorschlag (Optik und Kosmetik, Aufwand je nach Zuschnitt)
- Aufwand: M
- Spaß: mittel
- Idee: Zusätzlich zu den goldenen Türmen Jahreszeiten-Skins für die fünf Turmtypen (Frühlingsblüten, Herbstlaub, Schnee). Freischaltung wie die Gegner-Skins als Belohnung im Zeitfenster. Reine Optik, keine Werte.
- Gibt es schon: goldene Türme (B-185, `src/cosmetics.js`, `GOLD_OPT` in `src/render.js`), Gegner-Skin-Baukasten (B-300, `src/skins.js`, `src/skins/`), Skin-Schalter und Zeitfenster (B-301, B-305). Kein Turm-Skin-Baukasten (grep 19.12.).
- Fehlt: Daten-Satz je Skin für Türme, Schalter im Menü, Render-Weg neben `GOLD_OPT`.
- Akzeptanzkriterien:
  - Skin-Satz als Daten (wie `src/skins/`), `config.js` für Werte; Test in `tests/render` und `tests/progress`.
  - Alle 5 Typen und Stufe 1 bis 3 an der Silhouette unterscheidbar, Desktop und Handy.
  - Gold und Skin schließen sich aus oder haben eine klare Reihenfolge (Mensch entscheidet).
- Nacht-geeignet: nein (Optik-Entwurf zuerst durch designer, Freischalt-Logik entscheidet der Mensch)

### B-343: Postkarten nach dem Sieg (Sammelalbum)
- Status: vorschlag (Optik, Kosmetik)
- Aufwand: M
- Spaß: mittel
- Idee: Nach einem Sieg entsteht eine Postkarte: Schnappschuss der Karte mit Rahmen, Kartenname, Datum und einer Alva-Zeile. Sie landet in einem kleinen Album im Menü und lässt sich als Bild speichern.
- Gibt es schon: Sterne und Abzeichen (`src/progress.js`), Sieg-Bildschirm mit Alva (B-329), Canvas-Rendering in `src/render.js`. Keine Screenshot- oder Albumfunktion für Spieler (grep 19.12.; `toDataURL` nur für Icons in `src/main.js`).
- Fehlt: Bild aus dem Canvas beim Sieg, Speicherort (localStorage, Größe begrenzen), Album-Ansicht in `src/screens.js`, Rahmen-Design.
- Akzeptanzkriterien:
  - Postkarte je Karte höchstens eine (die letzte oder beste); Speichergröße begrenzt, Test in `tests/progress`.
  - Album zeigt nur gewonnene Karten; Handy-Layout ohne Scrollen der Karte.
  - Rahmen als SVG vom designer, Texte auf Deutsch.
- Nacht-geeignet: nein (Rahmen-Design zuerst)

### B-362: Stufe 3 mit Pfadwahl (konkretisiert B-039)
- Status: fertig (B-362, PR #421)
- Aufwand: L
- Nacht: nein
- Idee: Beim Aufrüsten auf Stufe 3 wählt der Spieler zwischen heutiger Fähigkeit (Pfad A) und einem neuen Pfad B, endgültig, für alle fünf Türme. Brief: `docs/design/briefs/stufe3-verzweigung.md`.
- Gibt es schon: feste Stufe-3-Fähigkeiten (`master` in `config.js`, B-175/B-176/B-257/B-258). Fehlt: `branches`, Auswahl-UI, Pfad-Optik, Pfad B.
- Akzeptanzkriterien:
  - Pfadwahl je Turm in Node getestet (ändert Werte, endgültig, Verkaufswert); alte Spielstände laden.
  - Zwei Knöpfe im Turm-Menü, Pfad am Turm sichtbar, Desktop und Handy lesbar (Screenshot).

### B-367: Totengräber auf Bergwerk, Eiswelt, Vulkan, Piraten/Erntefest
- Status: eingebaut (Branch agent/totengraeber-einbau, nur Testserver, Mensch entscheidet Live)
- Idee: Der Totengräber gräbt nicht nur auf dem Friedhof, sondern auf vier weiteren Karten an eigenen gemalten Grabstellen im Karten-Thema (immer 3 Skelette, Figur unverändert, Dosierung wie Friedhof). Brief: `docs/design/briefs/totengraeber-karten.md`. Neue Mechanik, nur Testserver; Mensch entscheidet Live.
- Akzeptanzkriterien:
  - Grabstellen je Karte als gemalte Form in der Bauvorlage, lesbar auf Desktop und Handy.
  - Totengräber gräbt dort, Skelette steigen aus der Stelle auf (Node-Test); Friedhof unverändert.

### B-376: Weltkarte: Tafel hebt das nächste Stern-Ziel hervor (Nachtlauf 20.12.)
- Status: freigegeben (Mensch 20.12., nach BACKLOG)
- Aufwand: S
- Idee: In `worldCardHtml` trägt das erste noch nicht erreichte Stern-Ziel die Klasse `wc-next` (goldener Pfeil), damit man auf dem Handy nicht suchen muss.
- Akzeptanzkriterien:
  - Karte mit 1 von 3 Sternen: genau ein Listenpunkt mit `wc-next`, der zweite Stern; bei 3 Sternen keiner (`tests/screens.test.js`)
  - Darstellung bei Desktop und 667x375 lesbar (Mensch prüft)
- Gibt es schon: Stern-Ziele mit Haken `src/screens.js` (`starGoals`, `worldCardHtml`), Sterne am Ort (`wp-stars`) / Fehlt: Markierung `wc-next` (grep in `src/`, `style.css` ohne Treffer)
- Nacht-geeignet: nein (braucht Änderung an `style.css`)
- Nacht-Vorschlag: entschieden

### B-377: Weltkarte: Klickton am Ort, dumpfer Ton bei gesperrtem Ort (Nachtlauf 20.12.)
- Status: freigegeben (Mensch 20.12., nach BACKLOG)
- Aufwand: S
- Idee: Klick auf einen offenen Ort spielt `worldPick`, auf einen gesperrten `worldLocked`; die Tafel nennt weiter `chapterNeed`.
- Akzeptanzkriterien:
  - Offener Ort löst genau ein Ereignis `worldPick` aus, gesperrter genau `worldLocked` ohne Spielstart (`tests/screens.test.js`)
  - Ereignisse in `src/sound-events.js` eingetragen, vorhandene Töne aus `assets/` wiederverwendet (kein neuer Ton ohne Lizenzfrage)
- Gibt es schon: `chapterNeed` und Ortsklick in `src/screens.js`, Ereignisliste `src/sound-events.js` / Fehlt: `worldPick`, `worldLocked` (grep in `src/` ohne Treffer)
- Nacht-geeignet: ja (kein Risiko-File; Prüfung beim Freigeben: `src/main.js` nicht nötig)
- Nacht-Vorschlag: entschieden

### B-378: Testseite: Weltkarte-Zustand per Knopf setzen (Nachtlauf 20.12.)
- Status: freigegeben (Mensch 20.12., nach BACKLOG)
- Aufwand: S
- Idee: Knöpfe "Alles offen", "Nur Anfang", "Akt II frei" an der Testseite erzeugen den passenden Fortschritt für die Weltkarte.
- Akzeptanzkriterien:
  - Helfer "Nur Anfang": `mapCards` meldet genau eine offene Karte; "Alles offen": alle offen (`tests/screens.test.js`)
  - Knöpfe in `src/test-page.js`, Logik als reine Funktion in `src/test-tools.js`
- Gibt es schon: Schalter "Alles offen" (`allOpen`, `src/test-page.js` Zeile 18, `src/screens.js` `mapCards`) / Fehlt: Stufen "Nur Anfang" und "Akt II frei"
- Nacht-geeignet: ja
- Nacht-Vorschlag: entschieden

### B-379: Akt III "Die Alte Welt" (Brief)
- Status: vorschlag
- Aufwand: L
- Idee: Neuer Akt mit 6 Karten in Etappen (Karawanenrast, Straße der Riesen, Versunkene Hallen, Runenhain, Orakel, Götterberg): antike Welt im Riesenmaß, vergessene Götter und ein freundlicher Titan. Nur Karten und Story, keine neue Mechanik. Brief: `docs/design/briefs/akt-3.md`.
- Akzeptanzkriterien:
  - Akt III als neues Gebiet auf der Weltkarte, frei nach dem Sieg am Vulkan
  - Erste Karte (Karawanenrast) spielbar, eine Story-Tafel nimmt das Klopfen auf
  - Architektur klar anders als im Lindenreich; je Karte mindestens ein Riesenelement, neben dem Türme winzig wirken
- Nacht-geeignet: nein (neue Karten, Design-Brief)

### B-380: Weltebenen: Hierarchie auf der Weltkarte, Welten-Ebene ab Akt 3 (Brief)
- Status: vorschlag
- Aufwand: L
- Idee: Schritt 1: heutige Insel bekommt Hierarchie (kleine Marker, vier Ortszustände, Weiterspielen-Knopf, ein Fortschrittsschild, feste Leiste unten, Gebietsnamen im Land). Schritt 2 mit Akt 3: Welten-Ebene mit mehreren Landmassen. Brief: `docs/design/briefs/weltebenen.md`.
- Akzeptanzkriterien:
  - Alle Ansichten ohne Scrollen (1280x800, 1920x1080, 844x390, 667x375), nichts verdeckt
  - Nächstes Ziel auf den ersten Blick erkennbar; Weiterspielen: 1 Klick (auch bei allem geschafft)
  - Alte Spielstände laden; nur Testserver, Mensch entscheidet Live
- Nacht-geeignet: nein (Design-Brief, neue Ansicht)


### B-384: Akt III: Nyktar und sein Gefolge (5 neue Gegner, Endboss, Story)
- Status: vorschlag
- Aufwand: L
- Idee: Der vergessene Gott der Nacht weckt die Wesen der Alten Welt; je Karte ein neuer Gegner mit kleiner Fähigkeit, Endboss Nyktar, Bote Hermion, versöhnliches Ende. Brief: `docs/design/briefs/akt-3-nyktar.md`.
- Akzeptanzkriterien:
  - Alva erklärt jeden neuen Gegner beim ersten Auftritt
  - Ab Karawanenrast nur Nyktars Gefolge (Schatten-Fußvolk, Schattenläufer)
  - Nur Testserver, Mensch entscheidet Live und Werte
- Nacht-geeignet: nein (neue Mechanik)

### B-385: Neue Gegner Akt III (Nyktars Gefolge)
- Status: vorschlag
- Idee: Schattenläufer (Licht), Steinsoldat (Stein), Runengeist (Sprung), Nachtharpyie (Last), Schatten-Fußvolk. Brief: `docs/design/briefs/gegner-akt-3.md`
- Akzeptanz: Fähigkeiten nach Alvas Erklärung erkennbar; kleinste Version Karawanenrast mit Schattenläufer auf Testserver.

### B-388: Tempo-Wahl merken (Nachtlauf 21.12.)
- Status: vorschlag
- Aufwand: S
- Idee: Der Tempo-Knopf startet jede Karte mit x1 (`src/main.js`, `SPEED_STEPS[0]`). Die Wahl wird als Spieler-Option gespeichert (Muster `loadAlvaOn`/`saveAlvaOn` in `src/alva-talk.js`). Standard bleibt x1.
- Akzeptanzkriterien:
  - `loadSpeed(storage)` liefert x1 ohne Eintrag, bei kaputtem Wert und bei Wert außerhalb `SPEED_STEPS`; Rundlauf mit `saveSpeed`; werfender Speicher bricht nichts (`tests/progress.test.js`)
- Gibt es schon: `toggleSpeed`, `SPEED_STEPS`, `#speed` in `src/main.js` / Fehlt: Speichern und Laden der Tempo-Wahl (grep in `src/`, Backlog, Archiv ohne Treffer)
- Nacht-geeignet: nein (`src/main.js` ist Risiko-Datei)
- Nacht-Vorschlag: offen

### B-389: Alva spricht beim Kartenstart einen Satz zum Ort (Nachtlauf 21.12.)
- Status: vorschlag
- Aufwand: M
- Idee: Beim Start einer Karte sagt Alva einen kurzen Satz zum Ort, beim zweiten Besuch einen anderen. Texte in `src/texts.js`, Funktion `mapLine(progress, mapId)` in `src/alva-talk.js`.
- Akzeptanzkriterien:
  - Jede Karte in `MAP_ORDER` hat einen nicht leeren Satz; erster Besuch Satz A, späterer Satz B; bei `alvaAway` oder ausgeschaltetem Alva `null` (`tests/story-talk.test.js`)
- Gibt es schon: `endLine`, `dailyLine` in `src/alva-talk.js`, Story-Tafeln in `src/story-talk.js` / Fehlt: Einstiegszeile je Karte außerhalb der Story-Momente (grep `mapLine` ohne Treffer)
- Nacht-geeignet: nein (Anzeige im Spiel braucht `src/main.js`; Texte nach GESCHMACK prüfen)
- Nacht-Vorschlag: offen

### B-390: Spielstand als Text sichern und zurückholen (Nachtlauf 21.12.)
- Status: vorschlag
- Aufwand: M
- Idee: Menüknöpfe "Spielstand sichern" (kopiert Text) und "Spielstand einlesen"; Import läuft zwingend durch `sanitizeProgress`.
- Akzeptanzkriterien:
  - `exportProgress`/`importProgress` Rundlauf gleich `sanitizeProgress(p)`; leerer, abgeschnittener, fremder oder zu großer Text liefert `null`, alter Stand bleibt (`tests/progress.test.js`)
- Gibt es schon: `sanitizeProgress`, `loadProgress`, `saveProgress` in `src/progress.js`; B-365 prüft nur das Laden / Fehlt: Export und Import (grep `exportProgress` ohne Treffer)
- Nacht-geeignet: nein (überschreibt Fortschritt, `src/main.js`, Entscheidung Mensch)
- Nacht-Vorschlag: offen

### B-391: Sterne-Summe je Akt auf der Weltkarte (Nachtlauf 21.12.)
- Status: vorschlag
- Aufwand: S
- Idee: Reine Funktion `starTotals(progress, act)` liefert `{got, max}`; Anzeige "Sterne x von y" in `src/world-view.js`, Text in `src/texts.js`.
- Akzeptanzkriterien:
  - Leerer Stand: `got` 0, `max` = 3 mal Kartenzahl; unbekannte Karte zählt 0 ohne Wurf; 3 Sterne mehr = `got` plus 3; `noNightmare`-Albtraumkarten zählen nicht (`tests/progress.test.js`)
- Gibt es schon: `mapProgress`, `nightmareProgress` in `src/progress.js`, Weltkarte `src/world-view.js` / Fehlt: Summe je Akt (grep `starTotals` ohne Treffer)
- Nacht-geeignet: ja (kein Risiko-File; Anzeige wird vom Menschen geprüft)
- Nacht-Vorschlag: offen

### B-392: Testseite: Alva-Texte und Klang-Ereignisse auflisten (Nachtlauf 21.12.)
- Status: vorschlag
- Aufwand: S
- Idee: Abschnitt auf der Testseite listet alle Texte und Klang-Ereignisse mit Namen, mit Hör-Knopf. Reine Funktionen `listTexts()`, `listSounds()` in `src/test-tools.js`.
- Akzeptanzkriterien:
  - Keine ID doppelt; jedes Ereignis aus `src/sound-events.js` steht drin; kein Text leer oder `undefined` (`tests/test-tools.test.js`)
- Gibt es schon: `src/test-page.js`, `src/test-tools.js`, `src/sound-events.js`, `src/texts.js` / Fehlt: Text- und Tonliste (grep `listTexts` ohne Treffer)
- Nacht-geeignet: ja
- Nacht-Vorschlag: offen
