// Wege der Akt-III-Szenen an den Boden anpassen (Mensch 25.12.: „zu abgehoben“): die vier Wegschichten (Rand, Kante,
// Bahn, Mitte) bekommen Bodentöne statt Dunkelbraun, der Rand wird durchscheinend. Ersetzt nur lange Wegflächen der
// Szene, die Bauvorlagen bleiben unverändert. Reine Text-Umformung, ohne DOM.
const BRAUN = ['#46261a', '#64361f', '#80452a', '#985734'];
const LILA = ['#4a2a2a', '#68402f', '#83543f', '#99694f'];
const set = (von, nach, randAlpha) => ({ von, nach, randAlpha });
const SAND = set(BRAUN, ['#8a6c55', '#ad8e70', '#bd9e7e', '#c9ac8b'], 0.55);
export const PATH_STYLE = {
  'drei-tore': SAND,
  echo: SAND,
  caravan: set(BRAUN, ['#a2652f', '#c1834a', '#d0955a', '#dca56a'], 0.5),
  mondspiegel: set(['#3b2620', '#52362a', '#6b4533', '#80583f'], ['#262b40', '#474a60', '#55586c', '#646677'], 0.7),
  runentore: set(['#46301f', '#654327', '#8a6340'], ['#5c6b3f', '#8f8355', '#b3a26f'], 0.7),
  'singende-steine': set(['#46291a', '#66401f', '#8a5830', '#a87240', '#c4925a'], ['#5c6b3f', '#8f8355', '#a89a68', '#b9aa76', '#c4b381'], 0.7),
  'pruefung-der-fuenf': set(['#2b1a10', '#a9713f', '#cf9b5c', '#dcae6c'], ['#9a8468', '#c2ab88', '#d2bd9b', '#dbc9a9'], 0.55),
  'sechster-stuhl': set(LILA, ['#5b4a78', '#9c87a6', '#ab97b1', '#b7a5ba'], 0.65),
  orogas: set(LILA, ['#7a6693', '#a8929f', '#b7a3ac', '#c3b0b6'], 0.6),
  giants: set(['#4f3222', '#6e472f', '#8d6041', '#a3764f'], ['#7d6a34', '#a88f52', '#b9a062', '#c6ae70'], 0.6),
  windkreis: set(['#402e2a', '#593e31', '#765746', '#8d6c57', '#9f8069'], ['#27434a', '#46605d', '#57716a', '#668077', '#728c80'], 0.7),
};
// Wegflächen sind lange gefüllte Pfade ohne Kontur; kleine Teile gleicher Farbe (Figuren, Steine) bleiben
const LANG = 1200;

export function restylePaths(name, svg) {
  const style = PATH_STYLE[name];
  if (!style) return svg;
  return svg.replace(/<path [^>]*\/>/g, (tag) => {
    const d = /\bd="([^"]*)"/.exec(tag)?.[1] ?? '';
    const fill = /\bfill="(#[0-9a-f]{6})"/i.exec(tag)?.[1];
    const i = fill ? style.von.indexOf(fill.toLowerCase()) : -1;
    if (d.length < LANG || i < 0 || tag.includes('stroke=')) return tag;
    const out = tag.replace(`fill="${fill}"`, `fill="${style.nach[i]}"`);
    return i === 0 && !tag.includes('opacity=') ? out.replace('<path ', `<path opacity="${style.randAlpha}" `) : out;
  });
}
