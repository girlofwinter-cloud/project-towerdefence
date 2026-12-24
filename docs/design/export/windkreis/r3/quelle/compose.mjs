// Ein Bild je Zustand: Szene + Figuren an positions.json
import { SCENE, GRUPPEN, BLOCK, FREI, SCHEIBE } from './scene.mjs';
import { FIG, WIND, along, malSchleier, laenge } from './figs.mjs';
import { STEINE, RUNDE } from './stones.mjs';
import { HALF, distToWeg } from './weg.mjs';
import { rng, rr } from './lib.mjs';
import { BAEUME } from './scene.mjs';
// Glitzer in Gruppen und Bahnen (fest gesaet, damit Bild und Flaeche gleich sind): [x, y, Figur, Massstab]
const glitzer = (() => { const q = rng(515), out = [];
  const add = (x, y, n, k, frei = 24) => { if (frei && distToWeg(x, y) < frei) return false; out.push([Math.round(x), Math.round(y), n, Math.round(k * 100) / 100]); return true; };
  // Bahnen am Scheibenrand
  for (const [a0, a1, n] of [[2.75, 3.4, 5], [5.95, 6.6, 5], [1.25, 1.9, 5]]) for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + q() * .5) / n, k = .45 + .75 * Math.sin(Math.PI * (i + .5) / n); add(450 + Math.cos(a) * (246 + rr(q, -9, 9)), 382 + Math.sin(a) * (192 + rr(q, -9, 9)), i % 3 ? 'glanz-gross' : 'glanz-gold', k * .9); }
  // an den kleinen Steinen
  for (const s of STEINE.slice(1)) for (const [dx, dy, k] of [[-31, -52, .9], [27, -24, .5]]) add(s.x + dx + rr(q, -4, 4), s.y + dy + rr(q, -4, 4), k > .6 ? 'glanz-gold' : 'tau', k + .1);
  // Tau an den Zypressen und Bueschen
  BAEUME.forEach(([t, x, y, k], i) => { if (i % 3) return; add(x + rr(q, -9, 4) * k, y - (t === 'z' ? rr(q, 38, 70) : rr(q, 16, 28)) * k, 'tau', rr(q, .8, 1.3)); });
  return out; })();
const lichter = (() => { const q = rng(929), out = []; for (const [cx, cy, n] of [[120, 448, 5], [862, 300, 6], [830, 566, 5], [-160, 150, 4], [-230, 500, 4], [1070, 330, 4]]) for (let i = 0; i < n; i++) out.push([Math.round(cx + rr(q, -52, 52)), Math.round(cy + rr(q, -34, 26))]); return out; })();
export const P = {
  steine: STEINE.map((s) => ({ id: s.id, x: s.x, y: s.y - s.hover, boden: s.y, phase: s.phase })),
  runde: RUNDE,
  stern: [450, 445], scheibe: [SCHEIBE.x, SCHEIBE.y + 6], zielplatte: [383, 347], antippen: { x: 394, y: 180, w: 112, h: 240 },
  pfeile: { a: [[190, 340, -90], [590, 362, 90]], b: [[190, 360, 90], [590, 338, -90]] },
  anemor: [96, 122], anemorMass: 1.15, fuchs: [44, 556],
  nebel: [[-120, 560, 1.3], [250, 34, 1], [690, 650, 1.1], [870, 236, 1], [-200, 300, 1.2], [1020, 400, 1.4]],
  lichtstaub: [[340, 420], [372, 286], [528, 300], [560, 408], [420, 440], [486, 444], [262, 440], [640, 434]],
  funkel: [[310, 140], [590, 142], [230, 262], [672, 262], [682, 410], [224, 440], [450, 570]],
  rauch: [[760, 410], [798, 434]],
  glitzer, lichter,
  kranz: [450, 362],
  // Bodennebel zieht ueber Scheibe und Hang: [x, y, Massstab, Deckkraft]
  boden: [[250, 420, 1.1, .75], [640, 280, 1, .55], [500, 540, 1.35, .75], [350, 200, .9, .45], [700, 470, 1.1, .65], [180, 270, .9, .6], [380, 448, .8, .4]],
};
const at = (n, x, y, rot = 0, sc = 1, op = 1) => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''}${sc !== 1 ? ` scale(${sc})` : ''}"${op < 1 ? ` opacity="${op}"` : ''}>${FIG[n]}</g>`;
export function compose({ wind = 'a', charge = 6, state = 'bereit', enemies = '', towers = '', extra = '' } = {}) {
  const ruht = wind === 'a' ? 'b' : 'a';
  let o = SCENE;
  if (state === 'bereit') o += at('bereit-ring', ...P.scheibe);
  const hoch = state === 'dreht';
  for (const [x, y, k, op] of P.boden) o += at('schwade-tief', x, hoch ? y - 24 : y, 0, hoch ? k * 1.12 : k, hoch ? op * .45 : op);
  if (hoch) o += at('runenbild', ...P.scheibe);
  o += at(`ruht-${ruht}`, 0, 0);
  if (state !== 'dreht') {
    o += at(`glanz-${wind}`, 0, 0);
    for (const [x, y, a, n] of WIND[wind].rand) o += at(n, x, y, a);
    
  }
  for (const [x, y, a] of P.pfeile[wind]) { o += at('pfeilplatte', x, y, state === 'dreht' ? a + 90 : a) + at('pfeilrune', x, y, state === 'dreht' ? a + 90 : a); }
  if (state === 'ansage') { o += at('anemor-pustet', ...P.anemor, 0, P.anemorMass); for (const [i, y] of [[0, -4], [1, 26]]) o += malSchleier([[P.anemor[0] + 60, P.anemor[1] + 30], [P.anemor[0] + 130, P.anemor[1] + 20 + y], [P.anemor[0] + 230, P.anemor[1] + 50 + y * 1.6]], 180, { len: 150, breite: 10 - i * 3, phase: i * 2 }); }
  if (state === 'dreht') o += at('anemor', ...P.anemor, 0, P.anemorMass);
  o += at(state === 'dreht' || state === 'ansage' ? 'fuchs-wach' : 'fuchs', ...P.fuchs);
  for (const s of [...P.steine].sort((a, b) => a.boden - b.boden)) {
    const lit = s.id === 'gross' || RUNDE.indexOf(s.id) < charge;
    if (state === 'dreht' || charge >= 6 || s.id === 'gross') o += at(`aura-${s.id}`, s.x, s.y, 0, 1, state === 'dreht' ? 1 : s.id === 'gross' ? .4 : .55);
    o += at('schwade-fuss', s.x, s.boden - 2, 0, s.id === 'gross' ? 1.8 : 1, hoch ? .5 : 1);
    if (s.id === 'gross') o += at('kranz-hinten', ...P.kranz);
    o += at(`stein-${s.id}`, s.x, s.y);
    if (s.id === 'gross') o += at('kranz-vorn', ...P.kranz);
    if (s.id !== 'gross' && lit) o += at(`rune-${s.id}`, s.x, s.y);
    if (state === 'dreht') o += at(`aura-${s.id}`, s.x, s.y, 0, 1, .55);
  }
  // Wind: Schleier ueber Weg und Steinfuss
  if (state === 'dreht') { for (const k of ['a', 'b']) HALF[k].forEach((l) => { const L = laenge(l); for (let d = 170; d < L; d += 190) o += malSchleier(l, d, { len: 180, breite: 16, rueck: k !== wind }); }); }
  else {
    for (const [li, d] of WIND[wind].fahnen) o += malSchleier(HALF[wind][li], d);
    if (state === 'ansage') for (const [li, d] of WIND[ruht].fahnen) { const l = HALF[ruht][li]; o += malSchleier(l, Math.min(laenge(l), laenge(l) - d + 140), { art: 'geist', rueck: true }); }
  }
  // Der Weg scheint vor dem grossen Stein durch
  o += '<path d="M424 230H476" fill="none" stroke="#c9a67c" stroke-width="34" stroke-linecap="round" opacity="0.24"/><path d="M420 230H480" fill="none" stroke="#e8cfa4" stroke-width="16" stroke-linecap="round" opacity="0.16"/>';
  if (state === 'bereit') o += at('stern', 450, 445, 0, .8);
  if (state === 'dreht') o += at('stern', 450, 445, 0, 1.8);
  if (hoch) o += at('spirale', ...P.scheibe);
  for (const [x, y, n, k] of P.glitzer) o += at(n, x, y, 0, k);
  for (const [x, y] of P.lichter) o += at('leuchtpunkt', x, y);
  for (const [x, y] of P.lichtstaub) o += at('lichtstaub', x, y);
  for (const [x, y] of P.funkel) o += at('funkel', x, y);
  for (const [x, y] of P.rauch) o += at('rauch', x, y);
  for (const [x, y, k] of P.nebel) o += at('nebelbank', x, y, 0, k);
  o += enemies + towers + extra;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
export const D = new URL('../', import.meta.url).pathname;
