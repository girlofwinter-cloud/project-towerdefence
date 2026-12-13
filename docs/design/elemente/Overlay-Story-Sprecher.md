# Overlay-Story-Sprecher: Oger-König und Nekromantin sprechen in der Sprachbox der Story-Tafeln
Fläche: https://claude.ai/artifact/QppomRJs5rwr5tcmgBR2VM. Brief: `docs/design/briefs/story-stimmen.md`. Stand: agent/sprecher-portraets@ac813a2.
Index: Sprachbox, Namensschild, Knöpfe = vorhanden (`UI-Sprachbox`, unverändert); Halbfiguren Oger-König und Nekromantin = neu (Malweise 2m Alva, Formen aus den Gegnerfiguren).

## Maße
Unverändert zur Sprachbox `gespraech` (`.alva`, `.alva-fig` in style.css). Kein neues CSS nötig. Gemessen in der Probe (x, y, Breite x Höhe):

| | 1280x800 | 844x390 |
|---|---|---|
| Figur | 96, 192 oder 220, 434x500 | 120, 72 oder 93, 183x211 |
| Box | 80, 632 oder 660, 1120x152 oder 124 | 8, 257 oder 278, 828x125 oder 104 |
| Namensschild "Nekromantin" / "Oger-König" | 167x44 / 155x43 | 132x37 / 123x36 |

(y und Boxhöhe hängen an ein- oder zweizeiligem Text.) viewBox 660x760, sichtbar sind die oberen 88 % (bis y 669).

## Tokens
Keine neuen. Figurfarben sind die der Gegnerfiguren (Oger #b5663e / #c6744a, Eisen #7d8896, Krone #f2c14e, Stein #d6483a, Augen #ffe266; Nekromantin #2a1c40 / #5b3d8a / #3d2a5c, Leuchten #7dff9a, Phase 2 #ff5fd0).

## Formen/SVG
`docs/design/export/sprecher/*.svg`, unverändert nach `assets/sprecher/` kopieren. Fertige Bilder, keine Animation.

## Zustände
| Ort, Anlass (`world-story.js`) | Sprecher | Datei |
|---|---|---|
| ice, before | Oger-König | `oger-gemuetlich` |
| mine, after | Oger-König | `oger-boese` |
| graveyard, before | Nekromantin | `nekromantin-hoeflich` |
| coast, after; pirates, before | Nekromantin | `nekromantin-hoeflich` (Vorschlag: noch höflich) |
| Wende "Der Fluch erwacht" | Nekromantin | `nekromantin-bedrohlich` |

(Karten-IDs beim Einbau gegen `WORLD_STORY` prüfen.) Ausdruckwechsel und Ein-/Ausblenden wie bei Alva (`TUTORIAL.swapMs`), reduced motion unverändert. `img.alt` und Namensschild = Sprechername (nie "Alva"). Information nie nur über Farbe: böse/bedrohlich unterscheiden sich durch Augen- und Brauenform, Mund bzw. Maul, Handhaltung und bei der Nekromantin kreisende Schädel.
Offen (nicht Teil dieser Vorlage): "Alva aus" und die anderen Stimmen; Porträts der übrigen Sprecher.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `assets/sprecher/` (neu) | vier SVG |
| `src/world-story.js` | Texte aus dem Brief mit Sprecher je Tafel |
| `src/story-talk.js` | `storyLine` liefert Sprecher und Ausdruck; `read` wechselt je Seite |
| `src/tutorial-view.js` | `figureSrc`, `img.alt`, Namensschild je Sprecher (Standard Alva); Vorladen nach Ordner |
Klassen `.alva*` und IDs bleiben (e2e-Tests hängen daran).

## Tests
`tests/` zu Story-Tafeln (Seiten, Ausdruck je Anlass): neue Felder `speaker`; Alva-Fälle bleiben unverändert. Neu: je Tafel genau ein Sprecher und vorhandene Bilddatei. Bestehende e2e unverändert.

## Messbare Abnahme
- Jede Tafel der Tabelle zeigt bei 1280x800 und 844x390 das genannte Bild (`.alva-fig` `src`), Namensschild mit Sprechernamen, Maße ±2 px.
- Wechsel zwischen zwei Ausdrücken derselben Figur verschiebt die Figur um 0 px.
- Alva-Tafeln, Einstieg und Ergebniskarte sehen aus wie vorher.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
