// Eiswelt im Albtraum "Die Ewige Nacht von Frostmark" (Polarnacht, Bauvorlage docs/design/elemente/Karte-Eiswelt-Albtraum-Neu.md).
// Die Optik ist eine fertige Szene-SVG (src/scenes/ice-nightmare-scene.js) samt Figuren, gezeichnet in src/painted-ice.js und
// src/painted-pirates.js. Hier nur die Rückfall-Palette (Nachtgrade); keine Rand-Deko und keine Bewegung der allgemeinen
// Albtraum-Schicht (sonst doppelt über der fertigen Szene). Ersetzt den kalten Albtraum B-196 (Stand in der Git-Historie).
export default {
  // path wie PAINTED_PALETTE.path: [Schatten, Kontur, Rand, Füllung, Mitte]; Füllung hell genug für den Weg-Kontrast (B-201)
  painted: { ground: ['#7384ba', '#59689f', '#414f86'], path: ['#304c80', '#2b1a10', '#4d72a4', '#a4cdea', '#d8eefb'] },
  motion: [],
};
