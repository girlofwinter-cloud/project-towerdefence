import fs from 'fs';
const D = '/Users/yuki/project-towerdefence/docs/design/export/kuestenwacht/';
const scene = fs.readFileSync(D + 'kuestenwacht-scene.svg', 'utf8').trim();
if (/[`]|\$\{|\\/.test(scene)) throw new Error('Sonderzeichen in Szene');
const figs = {};
for (const f of fs.readdirSync(D + 'figures').sort()) {
  const s = fs.readFileSync(D + 'figures/' + f, 'utf8').trim();
  if (/[`]|\$\{|\\/.test(s)) throw new Error('Sonderzeichen ' + f);
  figs[f.replace('.svg', '')] = s.replace(/<!--[^>]*-->/g, '');
}
const pos = JSON.parse(fs.readFileSync(D + 'positions.json', 'utf8')).filter((p) => p.x >= -190 && p.x <= 1090 && p.y >= -10 && p.y <= 670); // zwei Schaum-Striche liegen außerhalb der Szene (nicht sichtbar)
const line = JSON.parse(fs.readFileSync(D + 'kuestenlinie.json', 'utf8')).punkte;
const r = (n) => Math.round(n * 100) / 100;
let out = `// B-298 Küstenwacht: gemalte Szene und bewegte Figuren als SVG, vom designer erzeugt (Bauvorlage
// docs/design/elemente/Karte-Kuestenwacht.md, Export docs/design/export/kuestenwacht/), wörtlich übernommen. Reines Datenmodul, keine Logik.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js).

// ganze statische Szene (viewBox -190 -10 1280 680), Meer als erstes Element mit Verlauf coast-sea
export const COAST_SCENE = \`${scene}\`;

// bewegte Teile: Name -> SVG (viewBox -70 -70 140 140, Ursprung (0,0) = Anker; Boote und Kielwasser: Fußpunkt des Gegners)
export const COAST_FIGURES = {
`;
for (const [k, v] of Object.entries(figs)) out += `  '${k}': \`${v}\`,\n`;
out += `};

// Platzierung je Figur: [Figur, x, y, Klasse, Phase (s, negativ = Vorlauf), Drehung (Grad), spiegeln (1), Skala]
export const COAST_POSITIONS = [
`;
for (const p of pos) out += `  ['${p.figur}', ${r(p.x)}, ${r(p.y)}, '${p.klasse}', ${p.phase_s ?? 0}, ${p.rot ?? 0}, ${p.spiegeln ? 1 : 0}, ${p.skala ?? 1}],\n`;
out += `];

// Küsten-Polygon der Hauptküste (Rahmen-px, Land rechts der Laufrichtung) für den Kachel-Test
export const COAST_LINE = ${JSON.stringify(line.map(([x, y]) => [r(x), r(y)]))};
`;
fs.writeFileSync('/Users/yuki/project-towerdefence/src/scenes/coast-scene.js', out);
console.log(out.length);
