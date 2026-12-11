// Zangenangriff im Albtraum "Fest verwüstet" (Mondnacht, Bauvorlage docs/design/elemente/Karte-Zangenangriff-Erntefest-Albtraum.md).
// Die Optik ist eine fertige Szene-SVG (src/scenes/fork-nightmare-scene.js) samt Figuren, gezeichnet in src/painted-fork.js und
// src/painted-pirates.js. Hier nur die Rückfall-Palette (Nachtblau); keine Rand-Deko und keine Bewegung der allgemeinen
// Albtraum-Schicht (sonst doppelt über der fertigen Szene). Ersetzt die verbrannte Steppe (B-197, Stand in der Git-Historie).
export default {
  // path wie PAINTED_PALETTE.path: [Schatten, Kontur, Rand, Füllung, Mitte]; Füllung hell genug für den Weg-Kontrast (B-201)
  painted: { ground: ['#232d63', '#1d2655', '#141b42'], path: ['#2c2a45', '#2b1a10', '#5f6078', '#a3a1c0', '#b4b2d0'] },
  motion: [],
};
