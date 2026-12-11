// Animierte Einzelteile der Eiswelt (Ursprung (0,0) = Anker, viewBox -70 -70 140 140). Aufruf: node figuren.mjs <ausgabeordner>
import fs from 'node:fs';
import { C, INK, f } from './lib.mjs';
import { PROPS, propPalette } from '../../../../../src/props.js';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const wrap = (name, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; ${name} -->\n${body}\n</svg>\n`;
const p = (d, fill, o = {}) => `<path d="${d}"${fill ? ` fill="${fill}"` : ' fill="none"'}${o.stroke === null ? '' : ` stroke="${o.stroke || INK}" stroke-width="${o.sw || 2}" stroke-linejoin="round" stroke-linecap="round"`}${o.op !== undefined ? ` opacity="${o.op}"` : ''}/>`;
const F = {};
// Flamme des Frostfeuers: Ursprung = Fuß der Flamme in der Schale, 24 px hoch
F.flamme = p('M-8 0 C-12 -10 -4 -14 -2 -24 C0 -16 8 -18 6 -28 C14 -18 16 -8 8 0 Z', C.lightD, { sw: 1.8 }) + p('M-4 0 C-6 -8 -1 -10 0 -16 C3 -10 6 -8 4 0 Z', C.light, { stroke: null });
// Wimpel des Frostmark-Tors: Ursprung = Mastspitze, blau mit weißer Flocke
F['fahne-frost'] = p('M0 0 L20 1.8 L15 6.4 L20 11.4 L0 13 Z', C.blueL, { sw: 2 }) + p('M7 6.5 h6 M10 3.5 v6 M8 4.5 l4 4 M12 4.5 l-4 4', null, { stroke: '#ffffff', sw: 1.1 });
// Eisglitzer: vierzackiger weißer Stern mit blassblauem Hof (statt des warmen Küstenwacht-Glitzers)
F.eisglitzer = `<circle cx="0" cy="0" r="5" fill="#bff0ff" opacity="0.35"/>` + p('M-5 0 L0 -1.4 L5 0 L0 1.4 Z M0 -5 L1.4 0 L0 5 L-1.4 0 Z', '#ffffff', { stroke: null });
// Albtraum-Figuren
F['flamme-kalt'] = p('M-8 0 C-12 -10 -4 -14 -2 -24 C0 -16 8 -18 6 -28 C14 -18 16 -8 8 0 Z', '#4fc8f0', { sw: 1.8 }) + p('M-4 0 C-6 -8 -1 -10 0 -16 C3 -10 6 -8 4 0 Z', '#d8f8ff', { stroke: null });
F['augenpaar-eis'] = `<circle cx="0" cy="0" r="9" fill="#8fe8ff" opacity="0.18"/>` + p('M-1.6 -1.6 L-7 0.6 L-5.6 3.6 L-2 2.6 Z', '#bff0ff', { sw: 1 }) + p('M1.6 -1.6 L7 0.6 L5.6 3.6 L2 2.6 Z', '#bff0ff', { sw: 1 });
F.eisgeist = `<ellipse cx="0" cy="0" rx="11" ry="13" fill="#8fe8ff" opacity="0.16"/>` + p('M-7 6 C-9 -4 -6 -12 0 -12 C6 -12 9 -4 7 6 L4 3 L2 8 L0 3 L-2 8 L-4 3 Z', '#c6efff', { sw: 1.6, op: 0.85 }) + `<circle cx="-2.6" cy="-5" r="1.4" fill="#16294f"/><circle cx="2.6" cy="-5" r="1.4" fill="#16294f"/>`;
F.frostfunke = `<circle cx="0" cy="0" r="6" fill="#8fe8ff" opacity="0.25"/>` + p('M-4 0 L0 -1.2 L4 0 L0 1.2 Z M0 -4 L1.2 0 L0 4 L-1.2 0 Z', '#e8fbff', { stroke: null });
F['fledermaus-eis'] = p('M0 0 Q-6 -8 -14 -4 Q-10 -2 -9 3 Q-5 0 -2 4 Q0 1 2 4 Q5 0 9 3 Q10 -2 14 -4 Q6 -8 0 0 Z', '#2c3a68', { sw: 1.6 }) + `<circle cx="-1.6" cy="-1.4" r="0.8" fill="#bff0ff"/><circle cx="1.6" cy="-1.4" r="0.8" fill="#bff0ff"/>`;
F['nebel-band-eis'] = `<g class="atem"><ellipse cx="0" cy="0" rx="150" ry="15" fill="#c6dcff" opacity="0.074"/><ellipse cx="-34" cy="-4" rx="104" ry="11" fill="#b4cdf8" opacity="0.081"/><ellipse cx="46" cy="4" rx="88" ry="10" fill="#c6dcff" opacity="0.074"/><ellipse cx="-6" cy="1" rx="58" ry="7" fill="#dde9ff" opacity="0.066"/></g>`;
// Orca (aus Prop orca, Rückenflosse und Rücken über Wasser): Ursprung = Anker des Props
const pal = propPalette('tag', null); F.orca = PROPS.orca.shape.svg(pal);
const NM_ONLY = ['flamme-kalt', 'augenpaar-eis', 'eisgeist', 'frostfunke', 'fledermaus-eis', 'nebel-band-eis'];
const dirN = `${out}/eiswelt-figures`, dirA = `${out}/eiswelt-albtraum-figures`; fs.mkdirSync(dirN, { recursive: true }); fs.mkdirSync(dirA, { recursive: true });
for (const [n, b] of Object.entries(F)) { if (!NM_ONLY.includes(n)) fs.writeFileSync(`${dirN}/${n}.svg`, wrap(n, b)); if (NM_ONLY.includes(n) || ['orca', 'moewe', 'eisglitzer', 'fahne-frost', 'flamme'].includes(n)) fs.writeFileSync(`${dirA}/${n}.svg`, wrap(n, b)); }
const K = new URL('../../kuestenwacht/figures/', import.meta.url).pathname;
for (const n of ['rauch-faden', 'moewe']) { fs.copyFileSync(`${K}${n}.svg`, `${dirN}/${n}.svg`); fs.copyFileSync(`${K}${n}.svg`, `${dirA}/${n}.svg`); }
fs.copyFileSync(new URL('../../wiese-albtraum/wiese-albtraum-figures/rauch-faden-nacht.svg', import.meta.url).pathname, `${dirA}/rauch-faden-nacht.svg`);
console.log('ok', fs.readdirSync(dirN).length, fs.readdirSync(dirA).length);
