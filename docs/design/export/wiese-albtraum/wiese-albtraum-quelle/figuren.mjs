// Animierte Einzelteile der Wiese im Albtraum (Ursprung (0,0) = Anker, viewBox -70 -70 140 140). Aufruf: node figuren.mjs <ausgabeordner>
import fs from 'node:fs';
import { C, INK, LIGHT, f } from './lib.mjs';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const wrap = (name, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; ${name} -->\n${body}\n</svg>\n`;
const p = (d, fill, o = {}) => `<path d="${d}"${fill ? ` fill="${fill}"` : ' fill="none"'}${o.stroke === null ? '' : ` stroke="${o.stroke || INK}" stroke-width="${o.sw || 2}" stroke-linejoin="round" stroke-linecap="round"`}${o.op !== undefined ? ` opacity="${o.op}"` : ''}/>`;
const circ = (x, y, r, fill, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1.6}"` : ''}${o.op !== undefined ? ` opacity="${o.op}"` : ''}/>`;
const ell = (x, y, rx, ry, fill, o = {}) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1.6}"` : ''}${o.op !== undefined ? ` opacity="${o.op}"` : ''}/>`;
// Mühlrad, kaputt: Ursprung = Nabe, Radius 22; drei Schaufeln fehlen, eine Speiche gebrochen, Moos am Kranz, dreht sehr langsam (40 s)
function muehlradKaputt() {
  let s = circ(0, 0, 22, 'none', { stroke: INK, sw: 6 }) + circ(0, 0, 22, 'none', { stroke: C.woodL, sw: 3.4 });
  s += p('M-20 -9 Q-10 -21 4 -22', null, { stroke: C.mossD, sw: 3.2, op: 0.95 });
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4 + 0.2, ca = Math.cos(a), sa = Math.sin(a), q = (u, v) => `${f(u * ca - v * sa)} ${f(u * sa + v * ca)}`;
    const len = k === 5 ? 11 : 22;
    s += p(`M${q(2, 0)} L${q(len, 0)}`, null, { sw: 5.4 }) + p(`M${q(2, 0)} L${q(len, 0)}`, null, { stroke: C.woodD, sw: 2.6 });
    if (k !== 1 && k !== 4 && k !== 6) s += p(`M${q(19, -5)} L${q(27, -5)} L${q(27, 5)} L${q(19, 5)} Z`, C.plank, { sw: 1.8 });
    else if (k === 4) s += p(`M${q(19, -5)} L${q(24, -4)} L${q(22, 0)} L${q(26, 5)} L${q(19, 5)} Z`, C.plank, { sw: 1.8 }); // zersplittert
  }
  s += circ(0, 0, 21, 'none', { stroke: C.woodD, sw: 1.2 }) + circ(0, 0, 5, C.woodD, { stroke: INK, sw: 2 }) + circ(0, 0, 1.8, C.eye);
  return s;
}
// Schaukel, alt: Ursprung = Aufhängung am Ast; ein Seil ist länger, das Brett hängt schief, faseriges Seilende
function schaukelAlt() {
  return p('M-7 0 V25 M7 0 V30', null, { sw: 3.2 }) + p('M-7 0 V25 M7 0 V30', null, { stroke: '#a89c88', sw: 1.4 })
    + p('M-11 25.4 L11 31.6 L10 36.4 L-12 30.2 Z', C.woodL, { sw: 1.8 }) + p('M-11 27.4 L10.6 33.4', null, { stroke: C.woodD, sw: 1 })
    + p('M7 -2 l1.6 -3 M7 -1 l-1.8 -3.4', null, { stroke: '#a89c88', sw: 1.1 });
}
function fahneZerfetzt() { // Torbanner-Fahne am Leuchtfeuer-Mast: verblasst, Zackenkante, welkes Lindenblatt
  return p('M0 0 L18 1.6 L13 4.4 L17.4 6.6 L11.6 8.8 L15 12.6 L0 12 Z', '#8a8ea0', { sw: 2 }) + p('M5 3 Q11 4 11 7.4 Q8 10.2 5 9.6 Q3.6 6.4 5 3 Z', '#6c5a8a', { sw: 1 });
}
function bieneGeist() { return circ(0, 0, 7, LIGHT.glow, { op: 0.18 }) + ell(0, 0, 3.2, 2.2, '#c9e86a', { stroke: INK, sw: 1.2 }) + p('M-0.8 -2 V2 M1.2 -2 V2', null, { sw: 1 }) + ell(-1, -3.4, 2.2, 1.4, '#e9ffd0', { stroke: INK, sw: 0.6, op: 0.9 }) + circ(2.2, -0.4, 0.7, INK); }
function blattGeist() { return circ(0, 0, 6, C.pinkL, { op: 0.16 }) + p('M0 -5 Q4 -2 0 5 Q-4 -2 0 -5 Z', C.pinkL, { sw: 1 }); }
function augenpaar() { // zwei schräge Augen, offen (Klasse blink schließt sie kurz)
  let s = circ(0, 0, 9, LIGHT.glow, { op: 0.16 });
  [-1, 1].forEach((d) => { s += p(`M${f(d * 1.6)} -1.6 L${f(d * 7)} 0.6 L${f(d * 5.6)} 3.6 L${f(d * 2)} 2.6 Z`, C.eye, { sw: 1 }); });
  return s;
}
function gluehwuermchen() { return circ(0, 0, 5.2, '#d8ff9a', { op: 0.25 }) + circ(0, 0, 2.4, '#efffc8'); }
function pilzschein() { return circ(0, 0, 13, LIGHT.shroom, { op: 0.14 }) + circ(0, 0, 7, LIGHT.shroom, { op: 0.18 }); }
const F = { 'muehlrad-kaputt': muehlradKaputt(), 'schaukel-alt': schaukelAlt(), 'fahne-zerfetzt': fahneZerfetzt(), 'biene-geist': bieneGeist(), 'blatt-geist': blattGeist(), augenpaar: augenpaar(), gluehwuermchen: gluehwuermchen(), pilzschein: pilzschein() };
for (const [n, b] of Object.entries(F)) fs.writeFileSync(`${out}/${n}.svg`, wrap(n, b));
// übernommen, unverändert (siehe motion.mjs, Herkunft je Teil)
const E = new URL('../../', import.meta.url).pathname;
const ZB = E + 'zangenangriff/zangenangriff-b-albtraum-figures/', GF = E + 'kuestenwacht-geisterflotte/figures/', KW = E + 'kuestenwacht/figures/';
for (const [src, n] of [[ZB, 'rauch-faden-nacht'], [ZB, 'kraehe'], [GF, 'irrlicht'], [GF, 'fledermaus'], [GF, 'nebel-band'], [GF, 'nebel-band-duenn'], [KW, 'glitzer']]) fs.copyFileSync(`${src}${n}.svg`, `${out}/${n}.svg`);
console.log('ok', Object.keys(F).length + 7);
