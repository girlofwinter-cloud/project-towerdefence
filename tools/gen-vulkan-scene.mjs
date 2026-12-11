// Vulkan neu: baut src/scenes/volcano-scene.js und volcano-nightmare-scene.js aus den Exporten des designers
// (docs/design/export/vulkan/ und vulkan-albtraum/). Aufruf: node tools/gen-vulkan-scene.mjs
import fs from 'fs';
const ROOT = new URL('..', import.meta.url).pathname;
const r = (n) => Math.round(n * 100) / 100;
const clean = (s, what) => { if (/[`]|\$\{|\\/.test(s)) throw new Error('Sonderzeichen in ' + what); return s.trim(); };

function build({ dir, prefix, name, outFile, label, kopf }) {
  const D = `${ROOT}docs/design/export/${dir}/`;
  const m = JSON.parse(fs.readFileSync(`${D}${prefix}-motion.json`, 'utf8'));
  const scene = clean(fs.readFileSync(`${D}${prefix}-scene.svg`, 'utf8'), 'Szene');
  const bridge = clean(fs.readFileSync(`${D}${prefix}-bruecke.svg`, 'utf8'), 'Brücke');
  const figs = {};
  for (const f of fs.readdirSync(`${D}${prefix}-figures`).sort()) figs[f.replace('.svg', '')] = clean(fs.readFileSync(`${D}${prefix}-figures/${f}`, 'utf8'), f).replace(/<!--[^>]*-->/g, '');
  let out = `// ${label}\n${kopf}\n// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.\n`;
  out += `// Erzeugt mit tools/gen-vulkan-scene.mjs, nicht von Hand ändern.\n`;
  out += `export const ${name}_SCENE = \`${scene}\`;\n\n// Brücke [13,11] als eigene Ebene über der Fließanimation der Lava\nexport const ${name}_BRIDGE = \`${bridge}\`;\n\n`;
  out += `export const ${name}_FIGURES = {\n`;
  for (const [k, v] of Object.entries(figs)) out += `  '${k}': \`${v}\`,\n`;
  out += `};\n\n// [Figur, x, y, Klasse, Phase in s (Zeit + Phase), Periode in s, Maßstab, Drehung in Grad], Rahmen-px\nexport const ${name}_POSITIONS = [\n`;
  for (const p of m.positionen) out += `  ["${p.figur}",${r(p.x)},${r(p.y)},"${p.klasse}",${p.phase_s ?? 0},${p.periode_s},${p.scale ?? 1},${p.rot ?? 0}],\n`;
  out += `];\n\n`;
  const L = m.effekte.lavaGlint;
  const pts = (a) => a.map(([x, y]) => [r(x), r(y)]);
  out += `// Fließanimation der Lava (Pfade in Rahmen-px): gestrichelte Strähnen und wandernde Bänder, Einlauf des Stroms in den Glutsee\nexport const ${name}_GLINT = ${JSON.stringify({
    streaks: L.straehnen.map((s) => ({ points: pts(s.punkte), width: s.breite, dash: s.strich, speed: s.tempo_px_s, color: s.farbe, alpha: s.deckkraft })),
    bands: L.lavaBaender.map((s) => ({ points: pts(s.punkte), length: s.laenge_px, gap: s.abstand_px, speed: s.tempo_px_s, width: s.breite_px, color: s.farbe, alpha: s.deckkraft })),
    inlet: L.einlauf.mitte,
  })};\n`;
  out += `\nexport const ${name}_HIDE_REDUCED = ${JSON.stringify(m.hideReduced)};\n`;
  fs.writeFileSync(`${ROOT}src/scenes/${outFile}`, out);
  console.log(outFile, out.length, 'Positionen', m.positionen.length, 'Figuren', Object.keys(figs).length);
}
build({ dir: 'vulkan', prefix: 'vulkan', name: 'VOLCANO', outFile: 'volcano-scene.js', label: 'Vulkan "Der Drachenhort von Glutfels" (Bauvorlage docs/design/elemente/Karte-Vulkan-Neu.md): gemalte Szene (SVG) und bewegte Figuren vom designer,',
  kopf: '// Quelle docs/design/export/vulkan/ (vulkan-scene.svg, -bruecke.svg, -motion.json, -figures/). Reines Datenmodul, keine Logik.' });
build({ dir: 'vulkan-albtraum', prefix: 'vulkan-albtraum', name: 'VOLCANO_NM', outFile: 'volcano-nightmare-scene.js', label: 'Vulkan im Albtraum "Der Drache ist erwacht" (Bauvorlage docs/design/elemente/Karte-Vulkan-Albtraum-Neu.md): gemalte Szene (SVG) und bewegte Figuren,',
  kopf: '// Quelle docs/design/export/vulkan-albtraum/ (vulkan-albtraum-scene.svg, -bruecke.svg, -motion.json, -figures/). Reines Datenmodul, keine Logik.' });
