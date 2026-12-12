# Lokales Entwurfsbuch für Claude und Codex

Mit `npm start` starten und [Entwurfsbuch](http://localhost:8080/docs/design/prototypen/index.html) öffnen.
Wiese und Eiswelt zeigen den Wechsel zwischen vorhandenen SVG-Quellen.

1. Pro Variante einen Ordner mit `index.html` und relativen Assetpfaden anlegen.
   Die vorhandene Szene aus `../export/` relativ einbinden. Für Bewegung die zugehörige
   Motion-Datei verwenden. Das HTML enthält die vereinbarten Interaktionen.
2. In der Navigation einen Link mit `target="vorschau"` auf die neue HTML-Datei ergänzen.
   Bei zwei parallelen Entwürfen pflegt nur der Orchestrator die Navigation.
3. Umschalten, Tastenbedienung und Interaktionen prüfen. Für Screenshots die Einzelansicht
   bei 1280, 1920, 2560 und 844 Pixel Breite öffnen, damit die Navigation keinen Platz belegt.
4. Zum Vergleich die lokalen Links, die geprüften Bilder und die Bauvorlage liefern.
   Lokale Links setzen den laufenden Server im richtigen Branch voraus.
   Vorhandene externe Referenzen als solche kennzeichnen und keine Veröffentlichung behaupten.
