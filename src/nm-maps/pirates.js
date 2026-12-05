// B-291: Pirateninseln im Albtraum („Eisige Nordsee“, Bauvorlage docs/design/elemente/Karte-Pirateninseln-Albtraum.md).
// Die Optik ist eine fertige Szene-SVG (src/scenes/pirates-nightmare-scene.js), gezeichnet samt Polarlicht, Schnee, Orca und
// Eisloch in src/painted-pirates.js. Hier nur die Schnee-Palette (map-pirate-nm-snow, -snow-shadow, -tuft) für gebaute
// Teile; keine Rand-Deko und keine Bewegung der allgemeinen Albtraum-Schicht (sonst doppelt über der fertigen Szene).
export default {
  painted: { ground: ['#f5f8fc', '#d2e2ef', '#7f9bb3'] },
  motion: [],
};
