// B-333: Pirateninseln im Albtraum („Die Nacht der Entführung“, Bauvorlage docs/design/elemente/Karte-Pirateninseln-Akt2.md).
// Die Optik ist eine fertige Szene-SVG (src/scenes/pirates-nightmare-scene.js), gezeichnet samt bewegten Figuren in
// src/painted-pirates.js. Hier nur die Nacht-Palette (map-pirate-ghost-land, -mott) für gebaute Teile; keine Rand-Deko
// und keine Bewegung der allgemeinen Albtraum-Schicht (sonst doppelt über der fertigen Szene).
export default {
  painted: { ground: ['#263341', '#1e2a34', '#17222c'] },
  motion: [],
};
