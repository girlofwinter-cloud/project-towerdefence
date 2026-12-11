// Animierte Einzelteile der Variante B (eigener Ursprung (0,0) = Anker). Aufruf: node figuren.mjs <ausgabeordner>
// Wiederverwendet (Index 2, Küstenwacht-Export figures/): rauch-faden, fahne-2, flamme, moewe, wanderer-1, wanderer-2 -> unverändert kopiert.
import fs from 'node:fs';
import { C, INK, f } from './lib-b.mjs';
const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const wrap = (name, body, box = 140) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-box / 2} ${-box / 2} ${box} ${box}" width="${box}" height="${box}"><!-- Ursprung (0,0) = Anker; ${name} -->\n${body}\n</svg>\n`;
// Windmühlenflügel: vier Arme, Lattensegel, Nabe
function fluegel() {
  const rot = (a, u, v) => [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)];
  const pt = (a, u, v) => { const [x, y] = rot(a, u, v); return `${f(x)} ${f(y)}`; };
  let s = '';
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2 + 0.35;
    s += `<path d="M${pt(a, 4, 0)} L${pt(a, 41, 0)}" fill="none" stroke="${INK}" stroke-width="5.2" stroke-linecap="round"/><path d="M${pt(a, 4, 0)} L${pt(a, 41, 0)}" fill="none" stroke="${C.woodD}" stroke-width="2.6" stroke-linecap="round"/>`;
    s += `<path d="M${pt(a, 11, 1.6)} L${pt(a, 38, 1.6)} L${pt(a, 38, 10.4)} L${pt(a, 11, 8.4)} Z" fill="#f6e9c6" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
    for (let u = 17; u < 38; u += 7) s += `<path d="M${pt(a, u, 1.6)} L${pt(a, u, 9.6)}" fill="none" stroke="${C.wood}" stroke-width="1.2"/>`;
    s += `<path d="M${pt(a, 11, 5)} L${pt(a, 38, 6)}" fill="none" stroke="${C.wood}" stroke-width="1.2"/>`;
  }
  s += `<circle cx="0" cy="0" r="5.2" fill="${C.woodD}" stroke="${INK}" stroke-width="2"/><circle cx="0" cy="0" r="1.9" fill="${C.gelb}"/>`;
  return s;
}
// Lampion: hängt an einer Schnur, Ursprung = Aufhängung
function lampion() {
  return `<path d="M0 0 V4" fill="none" stroke="${INK}" stroke-width="1.4"/><path d="M-4.2 4 H4.2 L5.2 11 Q0 14.4 -5.2 11 Z" fill="${C.redL}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-1.6 4.4 L-2.2 12.4 M1.6 4.4 L2.2 12.4" fill="none" stroke="${C.gelb}" stroke-width="1" opacity="0.9"/><circle cx="0" cy="8.6" r="2" fill="#ffe27a" opacity="0.9"/><path d="M-1.8 13.6 L-2.6 17 M1.8 13.6 L2.6 17" fill="none" stroke="${C.gelb}" stroke-width="1.2" stroke-linecap="round"/>`;
}
fs.writeFileSync(`${out}/muehlenfluegel.svg`, wrap('muehlenfluegel', fluegel()));
fs.writeFileSync(`${out}/lampion.svg`, wrap('lampion', lampion()));
const K = '/Users/yuki/project-towerdefence/docs/design/export/kuestenwacht/figures/';
for (const n of ['rauch-faden', 'fahne-2', 'flamme', 'moewe', 'wanderer-1', 'wanderer-2']) fs.copyFileSync(`${K}${n}.svg`, `${out}/${n}.svg`);
console.log('ok');
