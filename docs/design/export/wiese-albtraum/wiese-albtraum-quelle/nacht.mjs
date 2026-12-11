// Neue und übernommene Teile des Albtraums "Der Fluch von Lindenbach": Spukbäume, Augenbüsche, Leuchtpilze, Farn (Formen aus dem alten Wiese-Albtraum, src/nm-maps/meadow.js),
// Augenpaare, Spinnweben, Lichtquellen. Nur path, ellipse, circle, rect über die Scene S.
import fs from 'node:fs';
import { C, INK, LIGHT, f, rng, P, shadow, halo, moveElements } from './lib.mjs';

// ---- Formen des alten Albtraums (Fläche-px der Bauvorlage Karte-Wiese-Albtraum.md), 1:1 aus src/nm-maps/meadow.js gelesen ----
const NM_SRC = fs.readFileSync(new URL('../../../../../src/nm-maps/meadow.js', import.meta.url), 'utf8');
const RAW = new Function('return ' + NM_SRC.slice(NM_SRC.indexOf('const RAW = ') + 12, NM_SRC.indexOf('\n};', NM_SRC.indexOf('const RAW = ')) + 2))();
const flat = (svg) => svg.replace(/url\(#nm-bark\)/g, '#4e4060'); // Verlauf Rinde -> flache Mitte (Szene hat keine defs)
// lite: für kleine Randbäume ohne die vier kleinen Seitenäste, Moos und Lichtstreifen (halbiert die Dateigröße; Silhouette bleibt)
const LITE_DROP = ['M20 78 C12 80', 'M100 76 C110', 'M58 46 C48', 'M60 64 C70', 'stroke="#8aa890"', 'stroke="#8a7aa0"'];
export function nm(S, name, x, y, scale = 1, lite = false) {
  const sh = RAW[name], [fx, fy] = sh.foot;
  let svg = flat(sh.svg({}));
  if (lite) svg = svg.replace(/<(?:path|ellipse|circle|rect)\b[^>]*\/>/g, (t) => (LITE_DROP.some((k) => t.includes(k)) ? '' : t));
  S.add(moveElements(svg, x - fx * scale, y - fy * scale, scale).replace(/(\d+\.\d{2,})/g, (m) => String(Math.round(parseFloat(m) * 10) / 10)));
}
export const NM_SIZE = Object.fromEntries(Object.entries(RAW).map(([k, v]) => [k, [v.w, v.h]]));

// ---- Augenpaar (Giftgrün, schräg, mit schwachem Schein) ----
export function augen(S, x, y, s = 1, o = {}) {
  const { glow = 1, col = LIGHT.glow } = o;
  S.circ(x, y, 7 * s, col, { op: 0.16 * glow });
  [-1, 1].forEach((d) => P(`M${f(x + d * 1.4 * s)} ${f(y - 1.4 * s)} L${f(x + d * 6.2 * s)} ${f(y + 0.5 * s)} L${f(x + d * 5 * s)} ${f(y + 3.2 * s)} L${f(x + d * 1.8 * s)} ${f(y + 2.4 * s)} Z`, S, col, { stroke: INK, sw: 0.9 * s }));
}
// ---- Leuchtpilz-Gruppe (Pilz #9effd9, kleiner Schein) ----
export function pilz(S, x, y, s = 1, o = {}) {
  const { glow = 1 } = o;
  S.ell(x, y + 1, 5.4 * s, 1.5 * s, C.shade);
  S.ell(x, y - 6 * s, 9 * s, 5.6 * s, LIGHT.shroom, { op: 0.2 * glow });
  P(`M${f(x - 1.5 * s)} ${f(y)} Q${f(x - 1 * s)} ${f(y - 4 * s)} ${f(x - 1.1 * s)} ${f(y - 6 * s)} H${f(x + 1.1 * s)} Q${f(x + 1 * s)} ${f(y - 4 * s)} ${f(x + 1.5 * s)} ${f(y)} Z`, S, '#d8d0c0', { sw: 1.1 });
  P(`M${f(x - 5.4 * s)} ${f(y - 5 * s)} Q${f(x - 5 * s)} ${f(y - 11.6 * s)} ${f(x)} ${f(y - 11.6 * s)} Q${f(x + 5 * s)} ${f(y - 11.6 * s)} ${f(x + 5.4 * s)} ${f(y - 5 * s)} Q${f(x)} ${f(y - 3.4 * s)} ${f(x - 5.4 * s)} ${f(y - 5 * s)} Z`, S, LIGHT.shroom, { sw: 1.5 });
  S.circ(x - 1.8 * s, y - 8 * s, 0.9 * s, '#fff'); S.circ(x + 2 * s, y - 7 * s, 0.8 * s, '#fff');
}
export function pilzGruppe(S, x, y, s = 1, n = 3) {
  const k = [[0, 0, 1], [8, 2, 0.74], [-7, 3, 0.66], [14, -1, 0.5]];
  for (let i = 0; i < n; i++) pilz(S, x + k[i][0] * s, y + k[i][1] * s, s * k[i][2], { glow: i === 0 ? 1 : 0.6 });
}
// ---- Busch ohne/mit Augen, Farn, Fels, Spukbaum in Wiesen-Größe ----
export function spukBaum(S, x, y, s = 0.55, eyes = false, lite = true) { nm(S, eyes ? 'twistedTreeEyes' : 'twistedTree', x, y, s, lite); if (eyes) augen(S, x - 1 * s, y - 44 * s, 0.9 * s + 0.2); }
export function busch(S, x, y, s = 0.8, eyes = false) { nm(S, eyes ? 'bushEyes' : 'bush', x, y, s * 0.8); }
export function farn(S, x, y, s = 0.8) { nm(S, 'fern', x, y, s); }
export function fels(S, x, y, s = 1) { nm(S, 'rock', x, y, s * 0.9); }

// ---- Spinnennetz (Ecke oder hängend), op gedämpft ----
export function netz(S, x, y, r = 12, ang = 0, o = {}) {
  const { op = 0.75, sw = 1 } = o, n = 5;
  const pts = Array.from({ length: n }, (_, i) => { const a = ang + i * (Math.PI / 2) / (n - 1); return [Math.cos(a) * r, Math.sin(a) * r]; });
  pts.forEach(([dx, dy]) => P(`M${f(x)} ${f(y)} L${f(x + dx)} ${f(y + dy)}`, S, null, { stroke: C.web, sw, op }));
  [0.4, 0.7].forEach((k) => P('M' + pts.map(([dx, dy], i) => `${i ? 'Q' : ''}${i ? `${f(x + (pts[i - 1][0] + dx) * k * 0.62)} ${f(y + (pts[i - 1][1] + dy) * k * 0.62)} ` : ''}${f(x + dx * k)} ${f(y + dy * k)}`).join(''), S, null, { stroke: C.web, sw: sw * 0.8, op: op * 0.8 }));
}
// ---- Lichtinsel (sichtbare Quelle): kleiner Hof + Bodenpfütze, dosiert ----
export function insel(S, x, y, r = 14, col = LIGHT.glow, k = 1) {
  halo(S, x, y, r, col, k * 0.7);
  [[1, 0.04], [0.62, 0.05]].forEach(([m, o]) => S.ell(x, y + r * 0.85, r * 1.5 * m, r * 0.4 * m, col, { op: Math.min(0.16, o * k) }));
}
// ---- Moosfäden (hängend) ----
export function moosFaden(S, x, y, n = 3, len = 12) { for (let i = 0; i < n; i++) { const dx = (i - (n - 1) / 2) * 3.4; P(`M${f(x + dx)} ${f(y)} q${f(i % 2 ? 2 : -2)} ${f(len * 0.5)} ${f(i % 2 ? -1 : 1)} ${f(len - (i % 2) * 3)}`, S, null, { stroke: C.moss, sw: 1.8, op: 0.9 }); } }
// ---- Laterne (leuchtet giftgrün), hängt an Aufhängung (x, y) ----
export function laterneGeist(S, x, y, s = 1) {
  insel(S, x, y + 8 * s, 11 * s, LIGHT.glow, 1.3);
  P(`M${x} ${y} V${f(y + 3 * s)}`, S, null, { stroke: INK, sw: 1.6 });
  P(`M${f(x - 3.4 * s)} ${f(y + 3 * s)} H${f(x + 3.4 * s)} L${f(x + 3 * s)} ${f(y + 12 * s)} H${f(x - 3 * s)} Z`, S, LIGHT.glow, { sw: 1.4 });
  P(`M${f(x - 4.4 * s)} ${f(y + 3 * s)} L${x} ${f(y - 1 * s)} L${f(x + 4.4 * s)} ${f(y + 3 * s)} Z`, S, C.woodD, { sw: 1.3 });
  S.ell(x, y + 8 * s, 1.6 * s, 2.6 * s, LIGHT.core);
}
