// Animierte Einzelteile der Wiese (Ursprung (0,0) = Anker, viewBox -70 -70 140 140). Aufruf: node figuren.mjs <ausgabeordner>
import fs from 'node:fs';
import { C, INK, f } from './lib.mjs';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const wrap = (name, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; ${name} -->\n${body}\n</svg>\n`;
const p = (d, fill, o = {}) => `<path d="${d}"${fill ? ` fill="${fill}"` : ' fill="none"'}${o.stroke === null ? '' : ` stroke="${o.stroke || INK}" stroke-width="${o.sw || 2}" stroke-linejoin="round" stroke-linecap="round"`}${o.op !== undefined ? ` opacity="${o.op}"` : ''}/>`;
const circ = (x, y, r, fill, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1.6}"` : ''}/>`;
// Mühlrad: Ursprung = Nabe, Radius 22, 8 Schaufeln
function muehlrad() {
  let s = circ(0, 0, 22, 'none', { stroke: INK, sw: 6 }) + circ(0, 0, 22, 'none', { stroke: C.woodL, sw: 3.4 });
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4 + 0.2, ca = Math.cos(a), sa = Math.sin(a), q = (u, v) => `${f(u * ca - v * sa)} ${f(u * sa + v * ca)}`;
    s += p(`M${q(2, 0)} L${q(22, 0)}`, null, { sw: 5.4 }) + p(`M${q(2, 0)} L${q(22, 0)}`, null, { stroke: C.woodD, sw: 2.6 });
    s += p(`M${q(19, -5)} L${q(27, -5)} L${q(27, 5)} L${q(19, 5)} Z`, C.plank, { sw: 1.8 });
  }
  s += circ(0, 0, 21, 'none', { stroke: C.woodD, sw: 1.2 }) + circ(0, 0, 5, C.woodD, { stroke: INK, sw: 2 }) + circ(0, 0, 1.8, C.gelb);
  return s;
}
// Schaukel: Ursprung = Aufhängung am Ast, hängt 30 px nach unten
function schaukel() {
  return p('M-7 0 V28 M7 0 V28', null, { sw: 3.2 }) + p('M-7 0 V28 M7 0 V28', null, { stroke: '#d8b878', sw: 1.4 }) + p('M-11 28 H11 V33 H-11 Z', C.woodL, { sw: 1.8 }) + p('M-11 30.4 H11', null, { stroke: C.woodD, sw: 1 });
}
function fahneLinde() {
  return p('M0 0 L18 1.6 L14 6 L18 10.6 L0 12 Z', C.cream, { sw: 2 }) + p('M5 3 Q11 4 11 7.4 Q8 10.2 5 9.6 Q3.6 6.4 5 3 Z', C.leaf, { sw: 1 });
}
function ente() { // Stockente, schwimmt nach rechts
  return `<ellipse cx="0" cy="3" rx="11" ry="2.4" fill="#ffffff" opacity="0.6"/>` + p('M-9 0 Q-11 -6 -4 -7 Q4 -7 9 -3 Q9 3 0 4 Q-8 4 -9 0 Z', '#c9a46a', { sw: 1.8 }) + p('M-9 0 Q-13 -4 -10 -8 Q-7 -5 -5 -3 Z', '#8a6a3c', { sw: 1.4 })
    + circ(8, -8, 4, '#2f8a62', { stroke: INK, sw: 1.6 }) + p('M7.4 -11 Q8 -12 9 -11.6', null, { stroke: C.cream, sw: 1.2 }) + p('M11.4 -8.4 L16 -7 L11.6 -5.6 Z', C.gelb, { sw: 1.3 }) + circ(8.6, -9, 0.8, INK)
    + p('M-5 -3 Q0 -6 4 -3', null, { stroke: '#e9d3a2', sw: 1.4 });
}
function schmetterling(c1, c2) {
  return p('M0 0 Q-9 -10 -10 -3 Q-9 4 0 1 Z', c1, { sw: 1.4 }) + p('M0 0 Q9 -10 10 -3 Q9 4 0 1 Z', c1, { sw: 1.4 }) + p('M0 1 Q-6 8 -3 8 Q0 6 0 1 Z', c2, { sw: 1.2 }) + p('M0 1 Q6 8 3 8 Q0 6 0 1 Z', c2, { sw: 1.2 }) + p('M0 -4 V6', null, { sw: 1.6 }) + p('M0 -4 l-2 -4 M0 -4 l2 -4', null, { sw: 1 });
}
function biene() { return `<ellipse cx="0" cy="0" rx="3.2" ry="2.2" fill="#f2c14e" stroke="${INK}" stroke-width="1.2"/><path d="M-0.8 -2 V2 M1.2 -2 V2" fill="none" stroke="${INK}" stroke-width="1"/><ellipse cx="-1" cy="-3.4" rx="2.2" ry="1.4" fill="#d4f4fb" opacity="0.9" stroke="${INK}" stroke-width="0.6"/>`; }
function blatt() { return p('M0 -5 Q4 -2 0 5 Q-4 -2 0 -5 Z', C.pinkL, { sw: 1 }); }
function libelle() { return p('M-10 0 H8', null, { sw: 2.6 }) + p('M-10 0 H8', null, { stroke: C.teal, sw: 1.2 }) + circ(9, 0, 2.2, C.teal, { stroke: INK, sw: 1.2 }) + `<ellipse cx="-1" cy="-4" rx="6" ry="2" fill="#d4f4fb" opacity="0.85" stroke="${INK}" stroke-width="0.8"/><ellipse cx="-1" cy="4" rx="6" ry="2" fill="#d4f4fb" opacity="0.85" stroke="${INK}" stroke-width="0.8"/>`; }
const F = { muehlrad: muehlrad(), schaukel: schaukel(), 'fahne-linde': fahneLinde(), ente: ente(), 'schmetterling-rosa': schmetterling(C.pink, C.pinkL), 'schmetterling-gelb': schmetterling(C.gelb, C.gelbL), biene: biene(), blatt: blatt(), libelle: libelle() };
for (const [n, b] of Object.entries(F)) fs.writeFileSync(`${out}/${n}.svg`, wrap(n, b));
const K = '/Users/yuki/td-wiese/docs/design/export/kuestenwacht/figures/';
for (const n of ['rauch-faden', 'moewe', 'glitzer']) fs.copyFileSync(`${K}${n}.svg`, `${out}/${n}.svg`);
console.log('ok', Object.keys(F).length + 3);
