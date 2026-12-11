// Animierte Einzelteile des Vulkans (Ursprung (0,0) = Anker/Gelenk, viewBox -70 -70 140 140). Aufruf: node figuren.mjs <ausgabeordner>
import fs from 'node:fs';
import { C, INK } from './lib.mjs';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const wrap = (name, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; ${name} -->\n${body}\n</svg>\n`;
const p = (d, fill, o = {}) => `<path d="${d}"${fill ? ` fill="${fill}"` : ' fill="none"'}${o.stroke === null ? '' : ` stroke="${o.stroke || INK}" stroke-width="${o.sw || 2}" stroke-linejoin="round" stroke-linecap="round"`}${o.op !== undefined ? ` opacity="${o.op}"` : ''}/>`;
const e = (cx, cy, rx, ry, fill, o = {}) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1.6}"` : ''}${o.op !== undefined ? ` opacity="${o.op}"` : ''}/>`;
const F = {};
F.flamme = p('M-8 0 C-12 -10 -4 -14 -2 -24 C0 -16 8 -18 6 -28 C14 -18 16 -8 8 0 Z', C.lvD, { sw: 1.8 }) + p('M-4 0 C-6 -8 -1 -10 0 -16 C3 -10 6 -8 4 0 Z', C.amber, { stroke: null });
F['gold-glanz'] = e(0, 0, 5, 5, '#ffe27a', { op: 0.3 }) + p('M-5 0 L0 -1.4 L5 0 L0 1.4 Z M0 -5 L1.4 0 L0 5 L-1.4 0 Z', '#fffbe0', { stroke: null });
F['glut-funke'] = e(0, 0, 3.4, 3.4, C.glow, { op: 0.35 }) + `<circle cx="0" cy="0" r="1.8" fill="${C.lvC}"/>`;
// Drache "Glimmer": Körper (Ursprung Körpermitte), Kopf (Ursprung Halsansatz), Schwanz (Wurzel), Flügel (Schulter)
F['drache-koerper'] =
  [[-22, -22], [-10, -25], [2, -26], [14, -24], [25, -18]].map(([x, y]) => p(`M${x - 5} ${y + 4} L${x} ${y - 9} L${x + 5} ${y + 4} Z`, C.skinD, { sw: 1.8 })).join('')
  + p('M-36 6 C-38 -14 -18 -26 4 -24 C26 -22 38 -8 36 8 C34 22 14 26 -6 26 C-24 26 -35 20 -36 6 Z', C.skin, { sw: 2.6 })
  + p('M-24 17 C-10 25 14 25 29 13 C25 24 6 28 -8 27 C-17 26 -23 22 -24 17 Z', C.belly, { stroke: null })
  + p('M-18 -14 C-8 -22 8 -22 20 -14', null, { stroke: C.skinL, sw: 3, op: 0.8 })
  + [[-12, -4], [0, 2], [12, -6], [-22, 6], [20, 6]].map(([x, y]) => p(`M${x - 4} ${y} q4 -4 8 0`, null, { stroke: C.skinD, sw: 1.4, op: 0.85 })).join('')
  + e(-20, 16, 13, 11, C.skin, { stroke: INK, sw: 2.4 }) + p('M-30 26 Q-22 31 -12 26 L-12 28 Q-22 33 -32 28 Z', C.skinD, { sw: 1.6 }) + [-28, -22, -16].map((x) => p(`M${x} 29 l0 3`, null, { stroke: C.bone, sw: 1.8 })).join('')
  + p('M14 14 C21 14 27 19 27 27 L12 28 C10 22 10 16 14 14 Z', C.skin, { sw: 2.2 }) + [14, 19, 24].map((x) => p(`M${x} 28 l0 3.4`, null, { stroke: C.bone, sw: 1.8 })).join('');
F['drache-kopf'] =
  p('M-8 6 C-8 -14 4 -28 18 -36 L36 -28 C28 -20 22 -4 14 8 Z', C.skin, { sw: 2.6 })
  + p('M-2 4 C0 -10 8 -20 16 -26 C14 -14 12 -4 8 6 Z', C.belly, { stroke: null, op: 0.7 })
  + p('M18 -44 C26 -54 46 -52 52 -42 L62 -40 C66 -38 66 -32 62 -30 L48 -28 C42 -22 26 -24 18 -32 Z', C.skin, { sw: 2.6 })
  + p('M26 -28 L58 -31 L52 -25 Q40 -21 28 -26 Z', C.skinD, { sw: 1.8 })
  + p('M44 -30 l2 3.4 l2.4 -3.2 M52 -31 l2 3.4 l2 -3.4', C.cream, { sw: 1 })
  + p('M24 -50 L16 -66 L34 -54 Z', C.bone, { sw: 2.2 }) + p('M34 -50 L32 -64 L44 -50 Z', C.boneD, { sw: 2 })
  + e(57, -40, 1.8, 1.4, INK) + e(36, -42, 4.6, 4.2, '#ffffff', { stroke: INK, sw: 1.8 }) + e(37.4, -41.6, 2.2, 2.4, INK)
  + p('M30 -47 Q36 -51 42 -47', null, { stroke: INK, sw: 1.6 });
F['drache-schwanz'] =
  p('M0 -8 C-14 -10 -30 -4 -42 8 C-52 18 -62 12 -64 2 C-62 8 -56 8 -54 4 C-52 20 -42 28 -28 24 C-14 22 -6 14 0 10 Z', C.skin, { sw: 2.6 })
  + p('M-62 2 L-70 -4 L-66 8 Z', C.skinD, { sw: 1.8 })
  + [[-14, -8], [-28, -3], [-42, 6]].map(([x, y]) => p(`M${x - 3} ${y + 1} L${x} ${y - 7} L${x + 3} ${y + 1} Z`, C.skinD, { sw: 1.4 })).join('');
F['drache-fluegel'] =
  p('M0 0 L-8 -30 L-24 -52 L-28 -40 L-38 -54 L-40 -38 L-52 -46 L-46 -22 L-32 -8 Q-14 4 0 0 Z', C.skinL, { sw: 2.6 })
  + p('M0 0 L-24 -52 M0 0 L-38 -54 M0 0 L-52 -46', null, { stroke: C.skinD, sw: 2.2 })
  + e(0, 0, 4, 4, C.skin, { stroke: INK, sw: 1.8 });
// Feuerstoß: Ursprung = Mund, Flamme zeigt nach +x (wird per rot gedreht)
F['feuer-stoss'] =
  p('M0 -3 C14 -15 34 -17 50 -11 C58 -8 66 -3 70 0 C66 4 58 9 50 13 C34 19 14 15 0 4 Z', C.lvD, { sw: 1.8 })
  + p('M2 -2 C16 -10 32 -11 46 -6 C54 -3 60 -1 62 0 C58 3 52 6 46 8 C32 12 16 10 2 3 Z', C.lv, { stroke: null })
  + p('M4 -1 C16 -6 30 -6 42 -3 C46 -1 48 0 48 0 C46 2 42 4 38 5 C28 7 16 6 4 2 Z', C.lvC, { stroke: null })
  + p('M6 0 C16 -2 26 -2 32 0 C26 2 16 2 6 1 Z', C.lvH, { stroke: null });
F['rauch-puff'] = e(0, 0, 5, 4, '#8a7c78', { stroke: INK, sw: 1.4 }) + e(4, -7, 6.4, 5.4, '#9a8c88', { stroke: INK, sw: 1.4 }) + e(0, -15, 8, 6.6, '#aa9c98', { stroke: INK, sw: 1.4 });
F['glut-ring'] = `<ellipse cx="0" cy="0" rx="14" ry="6" fill="none" stroke="${C.lvH}" stroke-width="1.6"/>`;
for (const [n, b] of Object.entries(F)) fs.writeFileSync(`${out}/${n}.svg`, wrap(n, b));
const K = new URL('../../kuestenwacht/figures/', import.meta.url).pathname;
fs.copyFileSync(`${K}rauch-faden.svg`, `${out}/rauch-faden.svg`);
console.log('ok', fs.readdirSync(out).length);
