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

## Codex liefert Entwürfe im privaten Design Studio

Claude verwendet weiterhin Claude Artifacts. Codex zeichnet die Entwürfe selbst und
prüft sie im lokalen Entwurfsbuch. Für die Abnahme dient die bestehende ChatGPT Site
**TowerDefence Design Studio** (Slug `towerdefence-design-studio`).

- Codex-Kartenentwürfe erscheinen in der privaten Studio-Galerie mit dem Kartenkonzept, der animierten Vorschau und Direktlinks zu den Varianten.
- Der Designer liefert die Varianten, Interaktionen und geprüften Bilder. Der
  Orchestrator stellt sie gesammelt bereit. Die Spielquellen bleiben im Projekt.
- Vor jedem Upload in Sites die bestehende Site und ihre Zugriffsrechte prüfen.
  Ausschließlich das Eigentümerkonto darf Zugriff haben. Bei weiteren Nutzern,
  Gruppen oder unklaren Rechten lokal bleiben und den Grund melden.
- Im separaten Sites-Repository vom aktuellen Stand ausgehen. Nur die benötigten
  HTML-, SVG-, Bewegungs- und Grafikdateien samt erforderlichen Lizenzen übernehmen.
  Vorhandene Entwürfe und Direktlinks erhalten. Keine Zugangsdaten, Protokolle oder
  Projektkopien hochladen. Private Varianten außerhalb des öffentlichen Spiel-Repos halten.
- In der Galerie verlinken, lokal bauen und Handy, Desktop, Variantenwechsel und
  Direktlinks prüfen. Die bestehende Site nur privat aktualisieren. Nach erfolgreicher
  Bereitstellung Zugriff erneut prüfen und den direkten Variantenlink mitteilen.
  Bei Ausfall lokale Vorschau und Screenshots anbieten.
