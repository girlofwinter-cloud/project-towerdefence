# Spielstände und Einstellungen

Geprüft mit künstlichen Speicherinhalten. Ist der Browser-Speicher nicht verfügbar oder wirft er beim Lesen, startet das Spiel mit den jeweiligen Standardwerten. Das Laden allein überschreibt einen beschädigten Fortschrittsstand nicht.

| Schlüssel | Verhalten beim Laden |
|---|---|
| `td-progress-v1` | Kartenfortschritt, Albtraum- und Endlos-Rekorde, Kosmetik, Skins und weitere Fortschrittsfelder. Fehlender Wert, ungültiger JSON-Typ oder kaputtes bzw. abgeschnittenes JSON ergeben leeren Fortschritt. Alte Kartenstände ohne neuere Felder laden weiter. Bei gültigem JSON bleiben bekannte, gültige Einträge neben ungültigen oder unbekannten Einträgen in der Regel erhalten. Unbekannte Felder entfallen beim nächsten Speichern. |
| `td-endless-v1` | Lauf je Karte. Fehlender oder unlesbarer Speicher ergibt keinen Lauf. Ein ungültiger Lauf oder eine unbekannte Schnappschussversion sperrt nur den betroffenen Lauf, sofern das JSON lesbar ist. Ältere Schnappschüsse derselben Version unterstützen unter anderem fehlende Boni und fehlende Netzladung. Beim Fortsetzen einer schon gestarteten Welle wird der Lauf als Wiederholung gespeichert. |
| `td-sound`, `td-auto-wave`, `td-alva` | `0` und `1` speichern aus bzw. an. Andere und fehlende Werte ergeben den jeweiligen Standard. |
| `td-volume` | Musik und Effekte werden einzeln gelesen und auf 0 bis 100 Prozent begrenzt. Ungültige oder fehlende Werte ergeben je 100 Prozent. Vollständig unlesbares JSON setzt beide Kanäle auf den Standard. |
| `td-secret-v1`, `td-skin-v1` | Nur `1` aktiviert die Sonderfreischaltung. Ein Skin wird nur gewählt, wenn der gespeicherte Satz verfügbar ist. Sonst gilt jeweils die Ausgangseinstellung. |

## Offene Lücken

- Fehlt in `td-progress-v1` das Feld `maps` oder hat es einen ungültigen Typ (zum Beispiel `"maps": null`), überspringt der Lader die gesamten Bereiche `nightmare`, `endless`, `cosmetics` und `skins`. Gültige Daten in diesen Bereichen fehlen dann auch beim nächsten Speichern.
- Steht in `cosmetics.daily.pennantColor` ein Objekt wie `{"toString":null}`, bricht die Bereinigung ab. Der Lader liefert dann selbst bei gültigen Karteneinträgen leeren Fortschritt. Ein Array wie `["blau"]` kann durch dieselbe Typumwandlung als gültige Farbe durchgehen.
- Unbekannte Zusatzfelder an Endlos-Bodenflächen und Geschossen können einen sonst gültigen Lauf ungültig machen. Ein Zusatzfeld mit Textwert an einer Feuerfläche reicht dafür. Andere Kartenläufe bleiben ladbar.
- Bei abgeschnittenem JSON gibt es keine Teilwiederherstellung. Ein späterer Speichervorgang kann den ursprünglichen Inhalt ersetzen.
