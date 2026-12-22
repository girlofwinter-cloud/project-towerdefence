# Brief: Story Akt III "Die Alte Welt"

> **Ersetzt (23.12.)** durch [akt-3-pruefung.md](akt-3-pruefung.md).
Stand: 20.12.2026 · Status: Texte zur Freigabe (Entwurf des Orchestrators, neu nach `akt-3-nyktar.md`)

Ergänzt [akt-3.md](akt-3.md) (Welt, Karten, Insel), [akt-3-nyktar.md](akt-3-nyktar.md) (Nyktar, Hermion, neue Gegner) und [story-stimmen.md](story-stimmen.md) (Sprecher). Anrede auf den Tafeln wie in Akt II: du.

## Kern
**Die fünf Lichtgötter haben Nyktar, den Gott der Nacht, ausgesperrt und vergessen. Jetzt weckt er die Wesen der Alten Welt und will das Licht löschen. Der Bote Hermion führt Alva zum Götterberg; am Ende war er Nyktars Bote, und Nyktar bekommt seinen Platz am Tisch zurück.** Schlicht, warm, staunend; vom Glutabend zum Götterlicht, am Ende gehören Abend und Licht zusammen.

## Sprecher
- **Alva:** führt, staunt, erklärt jeden neuen Gegner beim ersten Auftritt.
- **Hermion:** geflügelter Götterbote, erzählt die Spuren der Götter; Wendung am Götterberg.
- **Nyktar:** spricht nur am Götterberg (vorher nur Schatten).
- **Orogas:** freundlicher Titan, spricht im Finale.
- Oger-König und Karawanenführerin: in Akt III nicht auf den Tafeln (Oger-König ist Freund, kein Gegner mehr).

## Ablauf
| Ort | Wendepunkt | Neuer Gegner |
|---|---|---|
| Karawanenrast | Hinter dem Berg wartet Hermion; Schatten kommen aus den Ruinen | Schatten-Fußvolk, Schattenläufer |
| Straße der Riesen | Die Riesen sind zu Stein erstarrt, und die Statuen bewegen sich | Steinsoldat |
| Versunkene Hallen | Das Spiegelbild zeigt sechs Throne, nicht fünf | Runengeist |
| Runenhain | Ein Name ist aus dem Stein gekratzt: Nyktar | Nachtharpyie |
| Orakel | Das Orakel: Die Götter haben die Nacht ausgesperrt | alle gemischt |
| Götterberg | Nyktar löscht das Licht; Hermion steht zu ihm; Versöhnung | Endboss Nyktar |

## Texte
Je Tafel eine Stimme, höchstens 3 Sätze, höchstens 200 Zeichen je Seite (`ALVA.story.pageMax`).

| Ort | Wann | Sprecher | Text |
|---|---|---|---|
| Karawanenrast | vorher | Hermion | Willkommen in der Alten Welt! Ich bin Hermion, Bote der Götter. Halte die Lichter an, die Schatten werden heute Nacht mutig. |
| Karawanenrast | nachher | Alva | Die Schatten haben Füße und laufen wie wir. Wer schickt sie? Hermion schaut weg, als wüsste er es. |
| Straße der Riesen | vorher | Hermion | Hier gingen einst Riesen. Jetzt sind sie Stein, aber der Stein ist wieder wach geworden. |
| Straße der Riesen | nachher | Alva | Die Soldaten zerfallen zu Kies, ganz leise, fast traurig. Sie wollten nicht kämpfen, glaube ich. Jemand hat sie geweckt. |
| Versunkene Hallen | vorher | Hermion | Unter dem Wasser liegen die Hallen der Götter. Bleib auf den Stegen, Runen springen gern. |
| Versunkene Hallen | nachher | Alva | Im Spiegelbild stehen sechs Throne, oben stehen nur fünf. Hermion, wer saß auf dem sechsten? |
| Runenhain | vorher | Hermion | Die Steine singen hier die Namen der Götter. Fünf Namen. Hör nicht auf das sechste Lied. |
| Runenhain | nachher | Alva | Ein Name ist aus dem Stein gekratzt, aber ich kann ihn noch fühlen: Nyktar. Er war der Gott der Nacht. |
| Orakel | vorher | Hermion | Das Orakel sagt immer die Wahrheit. Darum fragt es keiner mehr. |
| Orakel | nachher | Alva | Die Quelle hat gesprochen: Die fünf wollten nur Licht und haben die Nacht ausgesperrt. Seitdem ist Nyktar allein. |
| Götterberg | vorher | Nyktar | Tausend Jahre ohne Namen, ohne Stuhl. Wenn ich nicht ans Licht darf, lösche ich es. Alle Lichter, eins nach dem anderen. |
| Götterberg | nachher | Hermion | Verzeih, Alva. Ich war immer sein Bote, ich wollte, dass jemand ihn findet. Und du hast ihn gefunden. |
| Abschluss | | Orogas | Mmh … sechs Stühle, sechs Freunde. Der Abend und das Licht an einem Tisch. Jetzt darf die Nacht auch schön sein. |

## Gegner-Erklärungen (Alva, erster Auftritt)
| Gegner | Text |
|---|---|
| Schatten-Fußvolk | Schatten mit Füßen! Sie sind nicht stark, aber es sind viele. |
| Schattenläufer | Den siehst du nur im Licht deiner Türme. Bau so, dass kein Weg ganz dunkel bleibt. |
| Steinsoldat | Wird er getroffen, erstarrt er kurz zu Stein und hält viel aus. Triff ihn, wenn er wieder weich ist. |
| Runengeist | Er springt ein Stück den Weg vor. Stell Türme auch weiter hinten hin. |
| Nachtharpyie | Sie fliegt und trägt einen Kleinen mit. Fällt sie, läuft der Kleine weiter. |
| Nyktar | Er löscht das Licht deiner Türme, dann schießen sie kurz nicht. Verteil sie gut. |

## Alvas Porträts im Olivenhain-Outfit

Für Akt III gewählt am 22.12. Die sechs Halbfiguren liegen mit transparentem Hintergrund in `assets/alva/`. Die Ausdrücke sind unter `SPEAKERS.alva.figures` in `src/world-story.js` verfügbar.

| Ausdruck | Einsatz auf den Tafeln |
|---|---|
| `olivenhain-freundlich` | Standard für Alvas Story-Tafeln in Akt III und für ihre Gegner-Erklärungen. Auf der Karawanenrast auch vor dem Start |
| `olivenhain-staunend` | Für die Entdeckung des sechsten Throns in den Versunkenen Hallen |
| `olivenhain-besorgt` | Niederlage auf der Karawanenrast. Später auch für die Tafel über die Schatten und Hermions Ausweichen |
| `olivenhain-nachdenklich` | Die spielbare Karawanenrast nach dem Sieg. Später auch auf der Straße der Riesen, im Runenhain und am Orakel |
| `olivenhain-erleichtert` | Für ein ruhiges Aufatmen am Götterberg |
| `olivenhain-jubelnd` | Sieg auf der Karawanenrast. Später auch für Alvas ausgelassene Freude im Finale, wenn Nyktar seinen Platz am Tisch wiederhat |

## Nicht dazu
Werte der Gegner (Spieltest des Menschen), weitere Sprecherporträts (designer nach Freigabe).

## Offene Fragen
- Texte freigeben oder ändern.
- Porträts für Hermion, Nyktar und Orogas (designer).

## Nächster Schritt
Nach Freigabe: `/design` für die neuen Gegner und Porträts; Einbau mit der ersten spielbaren Karte (Karawanenrast).
