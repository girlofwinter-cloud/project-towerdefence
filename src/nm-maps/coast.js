// B-299: Küstenwache im Albtraum („Geisterflotte“, Bauvorlage docs/design/elemente/Karte-Kuestenwacht-Geisterflotte.md).
// Die Optik ist eine fertige Szene-SVG (src/scenes/coast-ghost-scene.js) samt Figuren, gezeichnet in src/painted-coast.js und
// src/painted-pirates.js. Hier nur die Rückfall-Palette (Geister-Grün, map-ghost-grass); keine Rand-Deko und keine
// Bewegung der allgemeinen Albtraum-Schicht (sonst doppelt über der fertigen Szene).
export default {
  painted: { ground: ['#375245', '#273e34', '#172521'] },
  motion: [],
};
