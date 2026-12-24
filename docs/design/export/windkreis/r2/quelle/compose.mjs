// Ein Bild je Zustand: Szene + Figuren an positions.json
import { SCENE, GRUPPEN, BLOCK, FREI, SCHEIBE } from './scene.mjs';
import { FIG, WIND, along } from './figs.mjs';
import { STEINE, RUNDE } from './stones.mjs';
import { HALF, distToWeg } from './weg.mjs';
import { rng, rr } from './lib.mjs';
import { BAEUME } from './scene.mjs';
// Glitzer in Gruppen und Bahnen (fest gesaet, damit Bild und Flaeche gleich sind): [x, y, Figur, Massstab]
const glitzer = (() => { const q = rng(515), out = [];
  const add = (x, y, n, k, frei = 24) => { if (frei && distToWeg(x, y) < frei) return false; out.push([Math.round(x), Math.round(y), n, Math.round(k * 100) / 100]); return true; };
  // Bahnen am Scheibenrand
  for (const [a0, a1, n] of [[2.75, 3.5, 7], [5.9, 6.7, 7], [1.15, 2.0, 7], [4.25, 4.75, 5]]) for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + q() * .5) / n, k = .45 + .75 * Math.sin(Math.PI * (i + .5) / n); add(450 + Math.cos(a) * (246 + rr(q, -9, 9)), 382 + Math.sin(a) * (192 + rr(q, -9, 9)), i % 3 ? 'glanz-gross' : 'glanz-gold', k * .9); }
  // an den kleinen Steinen
  for (const s of STEINE.slice(1)) for (const [dx, dy, k] of [[-31, -52, .9], [28, -22, .55], [20, -76, .45]]) add(s.x + dx + rr(q, -4, 4), s.y + dy + rr(q, -4, 4), k > .6 ? 'glanz-gold' : 'tau', k + .1);
  // Tau an den Zypressen und Bueschen
  BAEUME.forEach(([t, x, y, k], i) => { if (i % 2) return; add(x + rr(q, -9, 4) * k, y - (t === 'z' ? rr(q, 38, 70) : rr(q, 16, 28)) * k, 'tau', rr(q, .8, 1.3)); });
  // Tau im Gras
  for (const [cx, cy] of [[130, 560], [250, 250], [650, 250], [780, 300], [40, 270], [680, 560]]) for (let i = 0; i < 4; i++) add(cx + rr(q, -26, 26), cy + rr(q, -16, 16), 'tau', rr(q, .5, 1.1), 26);
  return out; })();
const lichter = (() => { const q = rng(929), out = []; for (const [cx, cy, n] of [[120, 444, 7], [860, 300, 8], [830, 560, 7], [-160, 150, 6], [860, 110, 5], [-230, 500, 6], [1070, 330, 6]]) for (let i = 0; i < n; i++) out.push([Math.round(cx + rr(q, -52, 52)), Math.round(cy + rr(q, -34, 26))]); return out; })();
export const P = {
  steine: STEINE.map((s) => ({ id: s.id, x: s.x, y: s.y - s.hover, boden: s.y, phase: s.phase })),
  runde: RUNDE,
  stern: [450, 427], scheibe: [SCHEIBE.x, SCHEIBE.y + 6], zielplatte: [383, 347], antippen: { x: 396, y: 232, w: 108, h: 200 },
  pfeile: { a: [[190, 340, -90], [590, 362, 90]], b: [[190, 360, 90], [590, 338, -90]] },
  anemor: [108, 140], fuchs: [44, 556],
  nebel: [[-120, 560, 1.3], [250, 34, 1], [690, 650, 1.1], [870, 236, 1], [-200, 300, 1.2], [1020, 400, 1.4]],
  lichtstaub: [[340, 420], [372, 286], [528, 300], [560, 408], [420, 440], [486, 444], [262, 440], [640, 434]],
  funkel: [[310, 140], [590, 142], [230, 262], [672, 262], [682, 410], [224, 440], [450, 570]],
  rauch: [[760, 410], [798, 434]],
  glitzer, lichter,
  kranz: [450, 340],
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
    for (const [, , x, y, a, n, k] of WIND[wind].fahnen) o += at(n, x, y, a, k);
  } else {
    for (const k of ['a', 'b']) for (const l of HALF[k]) { const sel = k === wind ? l : [...l].reverse(); for (let d = 120; d < 900; d += 150) { const [x, y, a] = along(sel, d); if (d < 900 && !(d > 0 && a === 0 && x === sel.at(-1)[0] && y === sel.at(-1)[1])) o += at('stoss', x, y, Math.round(a), .8); } }
  }
  for (const [x, y, a] of P.pfeile[wind]) { o += at('pfeilplatte', x, y, state === 'dreht' ? a + 90 : a) + at('pfeilrune', x, y, state === 'dreht' ? a + 90 : a); }
  if (state === 'ansage') { for (const [, , x, y, a] of WIND[ruht].fahnen) o += at('windfahne-geist', x, y, a); o += at('anemor-pustet', ...P.anemor, 0, 1.2); o += at('stoss', P.anemor[0] + 150, P.anemor[1] + 26, 10, .8); }
  if (state === 'dreht') o += at('anemor', ...P.anemor, 0, 1.2);
  o += at(state === 'dreht' || state === 'ansage' ? 'fuchs-wach' : 'fuchs', ...P.fuchs);
  for (const s of [...P.steine].sort((a, b) => a.boden - b.boden)) {
    const lit = s.id === 'gross' || RUNDE.indexOf(s.id) < charge;
    if (state === 'dreht' || charge >= 6 || s.id === 'gross') o += at(`aura-${s.id}`, s.x, s.y, 0, 1, state === 'dreht' ? 1 : s.id === 'gross' ? .4 : .55);
    o += at('schwade-fuss', s.x, s.boden - 2, 0, s.id === 'gross' ? 1.55 : 1, hoch ? .5 : 1);
    if (s.id === 'gross') o += at('kranz-hinten', ...P.kranz);
    o += at(`stein-${s.id}`, s.x, s.y);
    if (s.id === 'gross') o += at('kranz-vorn', ...P.kranz);
    if (s.id !== 'gross' && lit) o += at(`rune-${s.id}`, s.x, s.y);
    if (state === 'dreht') o += at(`aura-${s.id}`, s.x, s.y, 0, 1, .55);
  }
  if (state === 'bereit') o += at('stern', ...P.stern, 0, .8);
  if (state === 'dreht') o += at('stern', ...P.stern, 0, 1.8);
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
