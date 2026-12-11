// Vulkan im Albtraum "Der Drache ist erwacht" (Verbrannte Erde und Asche, Bauvorlage docs/design/elemente/Karte-Vulkan-Albtraum-Neu.md).
// Die Optik ist eine fertige Szene-SVG (src/scenes/volcano-nightmare-scene.js) samt Figuren, gezeichnet in src/painted-volcano.js und
// src/painted-pirates.js. Hier nur die Rückfall-Palette (Glutnacht); keine Rand-Deko, keine Risse und keine Bewegung der allgemeinen
// Albtraum-Schicht (sonst doppelt über der fertigen Szene). Ersetzt den Albtraum B-199 (Stand in der Git-Historie).
export default {
  // path wie PAINTED_PALETTE.path: [Schatten, Kontur, Rand, Füllung, Mitte]; Füllung hell genug für den Weg-Kontrast (B-201)
  painted: { ground: ['#46343a', '#38282e', '#2a1d22'], path: ['#170e12', '#0f0709', '#44302d', '#a58b82', '#c4aaa0'] },
  motion: [],
};
