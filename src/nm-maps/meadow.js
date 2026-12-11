// Wiese im Albtraum "Der Fluch von Lindenbach" (Mondnacht im Nebelmoor, Bauvorlage docs/design/elemente/Karte-Wiese-Albtraum-Neu.md).
// Die Optik ist eine fertige Szene-SVG (src/scenes/meadow-nightmare-scene.js) samt Figuren, gezeichnet in src/painted-meadow.js und
// src/painted-pirates.js. Hier nur die Rückfall-Palette (Moorgrün); keine Rand-Deko und keine Bewegung der allgemeinen
// Albtraum-Schicht (sonst doppelt über der fertigen Szene). Ersetzt den verfluchten Wald (B-195, Stand in der Git-Historie).
export default {
  // path wie PAINTED_PALETTE.path: [Schatten, Kontur, Rand, Füllung, Mitte]; Füllung hell genug für den Weg-Kontrast (B-201)
  painted: { ground: ['#4d7468', '#3a5f56', '#2c4a46'], path: ['#1f302c', '#2b1a10', '#5a4e4a', '#c9bc98', '#d0c39e'] },
  motion: [],
};
