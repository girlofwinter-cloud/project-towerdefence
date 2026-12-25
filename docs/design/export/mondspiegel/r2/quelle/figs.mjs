// Bewegliche Figuren, positions.json, motion.json
import fs from 'fs';
import { P, L, E, Ci, f, R, blob, smooth, star, halo, wrap, K } from './lib.mjs';
import { zuschauer, zelt } from './teil3.mjs';
import { bogen, mond } from './teil1.mjs';
import { schwade, weich } from './teil4.mjs';
const D = new URL('../', import.meta.url).pathname;
export const STAT = [[90, 490], [170, 170], [450, 250], [730, 170], [810, 490]];
export const SK = 1.08;
export const POS = {
  zuschauer: STAT, spiegel: [450, 462], ziel: STAT.map(([x, y]) => [x, y - 66]), vision: [450, 458],
  sternbild: [[118, 62], [232, 24], [392, 38], [604, 20], [748, 46]], mond: [318, 34],
  flamme: [[590, 414, .9], [361, 534, .9], [619, 537, .7]], dampf: [[690, 422]], kringel: [[440, 530], [462, 524]],
  funkel: [[318, 262], [640, 330], [136, 146], [552, 566], [372, 584], [700, 116], [874, 420], [-70, 384], [952, 214], [452, 96], [232, 424], [770, 560], [66, 250], [520, 440], [330, 404]],
  nebel: [[-200, 646, 1], [150, 668, .9], [560, 672, .8], [930, 658, 1.1], [-240, 250, .9], [1120, 262, .9], [60, 106, .7], [840, 118, .7]],
  motte: [[590, 398], [361, 518]], rauch: [[574, 516]], schnuppe: [[60, 6], [690, 4]],
  nabel: [330, 444],
};
export const BILDNAMEN = ['Sechs am Tisch', 'Das Tor, das zugeht', 'Der sechste Stuhl bleibt leer', 'Die Schale zerbricht', 'Es klopft von drinnen'];
const SI = '#dcfbf2', SI2 = '#8fe6d6', GO = '#ffe6a6';
const mensch = (x, y, k, c = SI) => E(x, y - 11 * k, 3.6 * k, 4.4 * k, c, 0) + P(`M${f(x - 6 * k)} ${f(y + 3 * k)}Q${f(x - 4 * k)} ${f(y - 8 * k)} ${x} ${f(y - 8 * k)}Q${f(x + 4 * k)} ${f(y - 8 * k)} ${f(x + 6 * k)} ${f(y + 3 * k)}Z`, c);
function scheibe() { return Ci(0, 0, 46, '#8fe6d6', 0, { opacity: .16 }) + Ci(0, 0, 40, '#163e4c', 0, { opacity: .9 }) + Ci(0, 0, 40, 'none', 0, { stroke: '#cfeee6', 'stroke-width': 2.2, opacity: .9 }) + E(0, 18, 30, 8, 'none', 0, { stroke: SI2, 'stroke-width': 1.2, opacity: .45 }) + E(0, 24, 20, 5, 'none', 0, { stroke: SI2, 'stroke-width': 1.2, opacity: .35 }) + L('M-32 -14Q-24 -32 -4 -35', '#f4fffb', 2, { opacity: .7 }); }
const BILD = [
  () => [[-22, -6], [-8, -12], [8, -12], [22, -6]].map(([x, y]) => mensch(x, y, 1, SI2)).join('') + E(0, 3, 27, 9, '#b48a5a') + E(0, 0, 27, 9, GO) + mensch(-18, 18, 1.1) + mensch(18, 18, 1.1) + star(0, -1, 4, '#fff'),
  () => P('M-22 22V-10Q0 -38 22 -10V22Z', '#fff2bf') + P('M-18 22V-9Q-11 -18 -5 -20V22Z', '#c7ad88', 1.6) + P('M18 22V-9Q11 -18 5 -20V22Z', '#a8957c', 1.6) + L('M-22 22V-10Q0 -38 22 -10V22', '#e9dbbb', 4) + Ci(-8, 4, 2, GO) + Ci(8, 4, 2, GO) + L('M-28 25H28', SI, 2.4) + mensch(-30, 20, .7, SI2),
  () => [-27, -16, -5, 6, 17].map((x, i) => P(`M${x - 4} 10V${-9 - (i === 2 ? 5 : 0)}Q${x} ${-15 - (i === 2 ? 5 : 0)} ${x + 4} ${-9 - (i === 2 ? 5 : 0)}V10Z`, '#8aa9a4') + mensch(x, 7, .62)).join('') + halo(30, -2, 12, 17, GO, .25) + P('M25 12V-9Q30 -17 35 -9V12Z', GO) + L('M-33 13H37', SI, 2.4),
  () => P('M-22 -4L-2 -4L-7 4L0 10L-5 18Q-18 14 -22 -4Z', GO) + P('M3 -5L22 -7Q18 14 2 18L6 9L-1 3Z', '#d9b45f') + L('M-22 -4H-2M3 -5L22 -7', '#fff', 2) + [[-4, -16], [8, -22], [-14, -23], [2, 26], [14, 24]].map(([x, y]) => P(`M${x} ${y - 5}Q${x + 4} ${y + 1} ${x} ${y + 3}Q${x - 4} ${y + 1} ${x} ${y - 5}Z`, SI2)).join(''),
  () => P('M-20 22V-10Q0 -34 20 -10V22Z', '#9bb8b0') + L('M0 -24V22', '#163e4c', 2) + L('M-2 -20L5 -9L-4 -1L7 9L1 22', GO, 3) + L('M5 -9L13 -12M-4 -1L-13 -4M7 9L15 8', GO, 1.8) + L('M-28 -8Q-33 0 -28 10M28 -8Q33 0 28 10', SI, 2.2) + [[-28, 22], [26, 23], [31, 15]].map(([x, y]) => P(`M${x - 4} ${y + 2}l2 -6h6l2 5Z`, SI)).join(''),
];
export const figs = {};
for (let i = 0; i < 5; i++) { figs[`zuschauer-${i + 1}`] = zuschauer(i, false); figs[`zuschauer-${i + 1}-wach`] = zuschauer(i, true); figs[`bild-${i + 1}`] = scheibe() + BILD[i](); }
for (let k = 0; k < 8; k++) figs[`welle-${k}`] = L(bogen(k, 1), '#8fe6d6', 13, { opacity: .2 }) + L(bogen(k, 2), '#e6fff6', 3.4, { opacity: .85 });
figs.ring = E(0, -2, 56, 17, '#64dcd0', 0, { opacity: .16 }) + E(0, -2, 50, 14, 'none', 0, { stroke: '#a8f4e4', 'stroke-width': 2.4, opacity: .8 }) + [[-50, -2], [34, -12], [30, 9]].map(([x, y]) => star(x, y, 5, '#e6fff6')).join('');
figs.stern = halo(0, 0, 14, 14, '#fff6a1', .12) + star(0, 0, 9, '#fff9d8');
figs.sternhell = halo(0, 0, 44, 44, '#fff6a1', .14) + star(0, 0, 20, '#fffbe6') + star(0, 0, 9, '#ffffff') + L('M-30 0H-22M22 0H30M0 -30V-24M0 24V30', '#fff6a1', 1.6, { opacity: .7 });
figs.aufgang = (() => { let o = weich(0, -10, 96, 80, '#8fe6d6', .34, 9) + weich(0, -20, 54, 58, '#e6fff6', .28); for (let i = 0; i < 26; i++) { const x = Math.sin(i * 2.4) * (18 + (i % 5) * 11), y = 30 - ((i * .618) % 1) * 120; o += i % 4 === 0 ? star(x, y, 6, '#ffffff') : Ci(x, y, 1.2 + (i % 3) * .6, i % 2 ? '#fff6c8' : '#e6fff6', 0, { opacity: .85 }); } return o; })();
figs.funkel = star(0, 0, 7, '#fff6d8') + Ci(10, 6, 1.6, '#a8f4e4') + Ci(-8, -7, 1.2, '#fff6d8');
figs.mondschein = halo(0, 0, 90, 72, '#cfeee6', .07);
figs.flamme = halo(0, -6, 34, 26, '#ffb24a', .1) + P('M0 -22C7 -13 10 -7 8 -2Q6 4 0 4Q-7 4 -9 -2C-10 -8 -4 -11 0 -22Z', '#ff8a2a', 1.8) + P('M0 -13C4 -8 6 -4 4 0Q2 3 -1 3Q-5 2 -5 -2C-5 -6 -2 -8 0 -13Z', '#ffd469') + E(0, 0, 2.2, 3, '#fff6c8');
figs.dampf = P('M-4 0C-22 -14 8 -26 -6 -42C-14 -52 -4 -62 4 -64C-6 -54 4 -48 8 -40C18 -24 -8 -16 6 0Z', '#a8f4e4', 0, { opacity: .3 }) + P('M2 -6C-8 -18 12 -28 2 -40C12 -34 16 -26 10 -18C6 -12 4 -10 2 -6Z', '#e6fff6', 0, { opacity: .35 }) + Ci(-10, -34, 2, '#e6fff6') + Ci(12, -52, 1.6, '#e6fff6');
figs.kringel = E(0, 0, 12, 6, 'none', 0, { stroke: '#f0fff8', 'stroke-width': 1.8, opacity: .8 });
figs.nebel = schwade(0, 0, 340, 38, .7);
figs.motte = P('M0 0Q-6 -7 -8 -1Q-4 3 0 0Q6 -7 8 -1Q4 3 0 0Z', '#f6e8cd', 1);
figs.rauch = E(0, 0, 8, 6, '#cfd8d8', 0, { opacity: .35 }) + E(5, -4, 6, 5, '#cfd8d8', 0, { opacity: .3 });
figs.schnuppe = L('M-46 -18L0 0', '#fff6d8', 1, { opacity: .35 }) + L('M-24 -9L0 0', '#fff6d8', 2, { opacity: .7 }) + star(0, 0, 5, '#ffffff');
figs.staubkorn = Ci(0, 0, 2, '#fff6d8') ;
figs.nabelring = E(0, 30, 44, 15, 'none', 0, { stroke: '#a8f4e4', 'stroke-width': 1.8, opacity: .6 });
export const M = {
  strahl: { farbe: '#dcfff4', farbeAussen: '#8fe6d6', start: 10, ende: 40, lagen: [[1.45, .07], [1.15, .085], [.9, .095], [.66, .1], [.44, .115], [.22, .15]], endfleck: { rx: 62, ry: 50, alpha: .34 }, staub: { anzahl: 40, tempoPxS: 30, r: [.8, 2.4], alpha: [.35, .95] }, atmenS: 4, atmen: [.88, 1] },
  schwenk: { dauerS: 1.2, ease: 'easeInOutCubic', breite: .5, deckkraft: .7, wirktAb: .75 },
  welle: { dauerS: 1.5, versatzS: .11, reihen: 8, verlauf: '0 -> 1 -> 0', nurBeimAnkommen: true },
  aufgang: { dauerS: 1.6, hubPx: 18, beiStatue: true },
  sternFlare: { dauerS: 1.4, skala: [.4, 1.25] },
  vision: { radius: 46, einS: .7, gesamtS: 4.5, ausS: 1.2, atmenSkala: [1, 1.04], periodeS: 2.6 },
  laden: { dauerS: 6, ringR: 33, breite: 4.5, farbe: '#ffe6a6', spur: '#1c3a52' },
  gegnerImStrahl: { ring: { rx: 16, ry: 6, farbe: '#e6fff6', breite: 2.2 }, aufhellen: .3 },
  stern: { periodeS: 3.2 }, funkel: { periodeS: 2.6 }, mondschein: { periodeS: 5, skala: [.92, 1.08] }, flamme: { periodeS: .7 }, dampf: { periodeS: 4.5, hubPx: 26 }, kringel: { periodeS: 2.8 }, nebel: { periodeS: 16, weg: 44 }, motte: { periodeS: 3.4 }, rauch: { periodeS: 4, hubPx: 54 }, schnuppe: { alleS: 11, dauerS: .9, weg: [150, 58] }, staubBahn: { jeBahn: 6, periodeS: 7 }, nabelring: { periodeS: 3.6, skala: [.6, 1.25] }, tippRing: { periodeS: 2.2, skala: [.92, 1.06] },
};
fs.mkdirSync(D + 'figures', { recursive: true });
for (const [n, b] of Object.entries(figs)) fs.writeFileSync(D + `figures/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-700 -340 1600 1100" width="1600" height="1100">\n${b}\n</svg>\n`.replace('viewBox="-700 -340 1600 1100" width="1600" height="1100"', /^welle/.test(n) ? 'viewBox="-340 -10 1580 680" width="1580" height="680"' : 'viewBox="-190 -150 380 190" width="380" height="190"'));
fs.writeFileSync(D + 'mondspiegel-positions.json', JSON.stringify(POS, null, 1)); fs.writeFileSync(D + 'mondspiegel-motion.json', JSON.stringify(M, null, 1));
