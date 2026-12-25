# Lebens-Liste (Muster Drei Tore, auf andere Karten übertragbar)

## Rezept in Reihenfolge
1. Farbe: ein warmes Licht (links unten, Orange) gegen kühlen Schatten (rechts oben, Blauviolett); Grün in Flecken über die Geländelinien, die durchlaufen; ein Streifen Himmel oder Meer mit kräftiger Farbe.
2. Wasser: Bach mit Becken in beiden Rändern, kleine Brücken, Glitzern, Fließstriche, Fisch, Seerosen (`bach`, `becken` in quelle/scene.mjs).
3. Volk: Häuser im Rand, Gewerbe auf den Hindernissen (was das Hindernis schon ist, bekommt jemanden, der dort arbeitet), Zuschauer hinter den großen Bauten, Trägerinnen auf einem Gang im unteren Rand.
4. Tiere und Stoff: Ziegen, Katze, auffliegende Vögel, Falter, Vogelschwarm, Wimpel, Wäsche, Laternen, Rauch.
5. Ruhe: Zwischen den Gruppen bleibt Fläche frei. Auf Bauplätzen nur Flaches (Gras, Blumen).

## Regeln für Figuren
Menschen 20 bis 23 px (Gegner 40 bis 60 px), nie auf dem Weg, nur auf Hindernissen oder im Rand; Atmen 2,6 bis 3,8 s. Eine Akteur-Liste und eine Funktion `pose(a,t)` je Karte (quelle/leben.mjs); 159 Akteure kosten 0,5 ms je Bild.

## Bewegungsarten
atmen, huepfen, wiegen, wehen, nicken, gehen, kreisen, treiben, steigen (Rauch), flackern, fliessen, glitzern, ring, flattern, wehtfort, aufflug, schwarm.

## Völker (Brief akt-3-voelker.md)
- Quellenvolk (Orakel, gebaut): Weinrot, Terrakotta, Türkis; breiter Scheibenhut mit Türkisband; Flachdachhäuser mit gestreiften Sonnensegeln, Krüge, Töpferofen, Webrahmen, Ziegen.
- Steinlauscher (Runenhain): Moosgrün und Petrol; spitze Kapuze mit großem Ohrenschal (andere Silhouette als der Scheibenhut); runde Steinhütten mit Grasdach, Schafe, Meißel und Seile; sie knien am Stein und legen das Ohr an, Bewegung langsam (nicken, Meißelschlag).
- Wolkenhirten (Götterberg): Flieder, Gold, Weiß; hohe runde Fellmütze und wehender langer Schal; Zelte an Seilen, Gebetsfahnen-Leinen, Bergziegen, Seilzüge über Wolken; alles wiegt und weht im Wind.
- Gleich bleiben: Größe, Kontur, Akteur-System. Verschieden: Kopfform (auch als Schattenriss lesbar), Dachform, Tier, Haupttätigkeit.

## Baukasten in figures/
Menschen: steht-/sitzt-/jubelt-{wein,terra,tuerkis}, traegerin, traeger, pilger, hirte, deuterin, kind, toepfer, weberin. Tiere: ziege, ziege-frisst, zicklein, katze, vogel, vogel-flug, fisch, falter-*, moewe. Geräte und Bauten: bau-haus, bau-haus-klein, bau-stand-obst, bau-stand-kruege, bau-kruege, bau-leine, bau-herd, bau-ofen, krug. Stoff und Licht: wimpel-*, tuch-*, laterne, herdfeuer, rauch-warm, boot.
