# Brief: Gegnerbuch im Lindenreich
Stand: 2026-12-19 · Status: bestätigt für B-336

## Kern
Ein illustriertes Feldbuch macht Begegnungen im Lindenreich sammelbar und hält Alvas Rat für den nächsten Kampf griffbereit.

## Richtung
- Stimmungsbild: die warme Weltkarte „Das Lindenreich“ und die vorhandene Sprachbox von Alva. Helles Pergament, warmes seitliches Tageslicht, gut lesbare dunkle Schrift.
- Variante 1: nah am Spiel, mit einem deutlich gemalten Einband und gezeichneten Kanten. Buchobjekt und Details dürfen Charakter zeigen. Echte Gegnerporträts und bestehende UI-Tokens.
- Anordnung: links Porträtraster und Blättern, rechts ein großformatiger ausgewählter Eintrag. Der Einsatzort ist die vorhandene Weltkarte in beiden Akten.

## Spieler-Erlebnis
- Ein kleines Buchsymbol mit zugänglichem Namen „Gegnerbuch“ öffnet das Buch aus beiden Akten. Er liegt im unteren rechten Bereich der Weltkarte und lässt Spielorte und Bedienelemente frei.
- Links stehen gemalte Porträts bekannter Gegner und unbeschriftete Schattenrisse unbekannter Gegner. Rechts stehen bei bekannten Gegnern ein großes Porträt, Name, kurze Schwäche und ein konkreter Kontertipp in Alvas Ton.
- Bei weiteren Gegnertypen wächst das Buch durch zusätzliche Seiten.

## Umfang und Details
- Liste aus ENEMY_TYPES, Spielporträts aus render-enemies.js und Tipps auf Basis von Alvas vorhandenen Gegnertexten. Der Goblin erhält einen eigenen Tipp.
- Einträge werden beim ersten Auftauchen im Kampf freigeschaltet, unabhängig von Alvas Erklärungen und vom Akt. Für Bestandsprofile übernimmt der Buchfortschritt beim Laden die bisher von Alva erklärten Gegner. Alte Profile ohne gespeicherte Begegnungen starten mit Schattenrissen.
- Spielwerte, Alvas Gesprächsablauf und Gegnerregeln bleiben unverändert.

## Erfolg
- Übersicht, Auswahl, Blättern und Schließen funktionieren auf dem Desktop und bei 667 × 375 ohne Scrollen oder abgeschnittene Inhalte.
- Ein bislang unbekannter Gegnertyp wird beim ersten Auftauchen sichtbar und bleibt nach dem Laden sichtbar.
- Neue in ENEMY_TYPES definierte Typen erscheinen automatisch im Buch.

## Nächster Schritt
Eine klickbare Variante nah am Spiel für die Design-Abnahme erstellen. Anschließend B-336 nach der Bauvorlage umsetzen.
