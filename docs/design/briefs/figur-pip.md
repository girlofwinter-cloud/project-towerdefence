# Brief: Neue Figur "Pip, das Wolkenhirten-Kind"
Stand: 26.12.2026 · Status: Entwurf (Nachtlauf), nur Text, keine Zeichnung, kein Code · Angebot, nichts davon ist im Spiel

## Kern
Pip ist ein kleines Kind der Wolkenhirten, die unter dem Götterberg in Zelten an Seilen leben (`akt-3-voelker.md`). Pip klopft jeden Abend zurück, wenn es oben am Tor klopft, und hat damit als Einzige in der Alten Welt Orogas schon "gekannt", bevor irgendein Gott darüber sprach. · Warum: Die Story trägt das Zurückklopfen schon als Nebensatz (Ione: "Ihre Kinder klopfen manchmal zurück", Orogas: "hat manchmal jemand zurückgeklopft"). Pip gibt der Wendung ein Gesicht und macht den Schluss persönlicher: Alva öffnet das Tor nicht gegen die Götter, sondern für jemanden, mit dem schon ein Kind gesprochen hat.

## Rolle in der Geschichte
- Erscheint erst am Götterberg, als letzte neue Stimme. Zuvor nur als Klopfzeichen (zwei kurze, ein langes), das Alva ab Orakel gelegentlich hört.
- Fragt Brontar nichts, sondern Alva: "Darf der Große jetzt rein? Er klopft immer so höflich."
- Beim Abschluss ist Pip das Kind, das den neuen Nachbarn zuerst begrüßt (Ione: "Und die Kinder haben einen neuen Nachbarn").

## Stimme
Hell, neugierig, ohne Angst, kurze Fragen. Sagt "der Große" statt "Orogas" und spricht von ihm wie von einem Nachbarn. Nie niedlich auf Kommando; das Kind wirkt klug, weil es zugehört hat (wundersam, nicht auf Witz getrimmt, Mensch 23.12.). Unterscheidet sich von Ione (erklärend, ruhig) und Sabia (langsam, trocken).

## Aussehen (Vorschlag für den designer)
- Silhouette: kleines Kind mit zu großem Hirtenmantel in Flieder, Kapuze mit Wollbommel, in der Hand ein flacher Klopfstein.
- Wiedererkennung auf kleiner Fläche (Handy 844x390): der Bommel und der helle Stein. Farben aus dem Volk der Wolkenhirten (Flieder, Gold, Weiß); Tokens per `grep` in `docs/design/system/TOKENS.md`, `neu:` nur falls nichts passt.
- Stil "Gemalt und warm", ein Porträt wie bei den Alva-Porträts, kein Sprite im Feld.

## Möglicher Platz im Spiel (Vorschläge, Mensch entscheidet)
1. Sprecher der Tafel "Götterberg, vorher" an Stelle von Ione (je Tafel eine Stimme, `story-stimmen.md`).
2. Kurzer Auftritt auf der Abschlusstafel, statt Iones Satz über den neuen Nachbarn.
3. Klopfzeichen als Ton bei der Weltkarte ab Orakel (nur Ton, gehört zu `src/sound-events.js`).

Tafel-Vorschlag (höchstens 200 Zeichen): "Ich klopfe jeden Abend zurück. Der Große klopft immer zweimal kurz und einmal lang. Das heißt, glaube ich: Ist da jemand? Darf er jetzt rein?"

## Nicht dabei
Keine Werte, keine Fähigkeit, kein Turm, kein Gegner. Pip ist reine Erzählfigur. Eine Spielwirkung (z. B. Klopfrätsel) wäre Mechanik und braucht `/grillme`. Kein bestehender Text wird geändert.

## Nächster Schritt (wenn gewünscht)
Entscheidung in `docs/NACHT.md`: `- figur-pip: ausarbeiten` (designer zeichnet Porträt) oder `verwerfen`.
