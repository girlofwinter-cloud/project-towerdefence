import { SCENE, TORE, torFuss, SCH } from './scene.mjs';
import { FIG, STEINE } from './figs.mjs';
import { distToWeg } from './weg.mjs';
import { ATEM } from './riese.mjs';
import { rng, rr, tc, taper } from './lib.mjs';
export const at = (n, x, y, sc = 1, op = 1, extra = '') => `<g transform="translate(${x} ${y})${sc !== 1 ? ` scale(${sc})` : ''}"${op < 1 ? ` opacity="${op}"` : ''}${extra}>${FIG[n]}</g>`;
const torPos = Object.fromEntries(TORE.map((t) => { const [x, y] = tc(...t.t); return [t.id, [x, y]]; }));
// Sprungbahnen (quadratisch): Start, Scheitel, Ziel
const G = (id, dy = -8) => [torPos[id][0], torPos[id][1] + dy];
export const BAHNEN = {
  a: [G('a-ein'), [(torPos['a-ein'][0] + torPos['a-aus'][0]) / 2, 62], G('a-aus')],
  b: [G('b-ein'), [648, 250], G('b-aus')],
  um: [G('b-ein'), [352, 370], G('a-aus')],
};
export const bahn = ([p0, p1, p2], t) => [0, 1].map((j) => (1 - t) ** 2 * p0[j] + 2 * (1 - t) * t * p1[j] + t * t * p2[j]);
// weiches, spitz auslaufendes Lichtband entlang der Bahn
function band(id, col, k = 1) { const P = Array.from({ length: 9 }, (_, i) => bahn(BAHNEN[id], i / 8)); return [[9, .1], [4.5, .16], [1.4, .55]].map(([w, op]) => `<path d="${taper(P, w * k, w * k, .8)}" fill="${col}" opacity="${Math.min(.9, op * k)}"/>`).join(''); }
function punkte(id, n, fig, gross, phase = 0) { let o = ''; for (let i = 0; i < n; i++) { const t = ((i + .5 + phase) / n) % 1, [x, y] = bahn(BAHNEN[id], t), e = Math.sin(Math.PI * t), q = rng(i * 7 + n); const big = gross && i % 4 === 2; o += at(big ? (fig === 'punkt' ? 'funke' : 'funke-gold') : fig, Math.round(x + rr(q, -3, 3)), Math.round(y + rr(q, -4, 4)), +(.5 + e * .5).toFixed(2), +(.35 + .65 * e).toFixed(2)); } return o; }
export const glitzer = (() => { const q = rng(515), out = [];
  const add = (x, y, n, k, frei = 22) => { if (distToWeg(x, y) < frei) return; out.push([Math.round(x), Math.round(y), n, Math.round(k * 100) / 100]); };
  for (const [a0, a1, n] of [[3.25, 4.0, 7], [5.3, 5.9, 5], [1.0, 1.5, 5], [2.3, 2.75, 4]]) for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + q() * .6) / n, k = .35 + .7 * Math.sin(Math.PI * (i + .5) / n); add(SCH.x + Math.cos(a) * SCH.rx * .92 + rr(q, -8, 8), SCH.y + Math.sin(a) * SCH.ry * .92 + rr(q, -8, 8), i % 3 ? 'glanz' : 'glanz-gold', k); }
  for (const s of STEINE) for (const [dx, dy, k] of [[-.65, -.72, .95], [.7, -.3, .6], [-.5, -.08, .5]]) add(s.x + dx * s.w + rr(q, -4, 4), s.y + dy * s.h + rr(q, -5, 5), k > .7 ? 'glanz-gold' : 'tau', k, 0);
  for (const [cx, cy] of [[46, 80], [30, 320], [724, 400], [884, 356], [870, 540]]) for (let i = 0; i < 4; i++) add(cx + rr(q, -26, 26), cy + rr(q, -30, 30), 'tau', rr(q, .8, 1.3), 0);
  return out; })();
export const P = {
  atem: ATEM,
  steine: STEINE.map((s, i) => ({ id: s.id, x: s.x, y: s.y, phase: +(i * .83 % 6).toFixed(2) })),
  tore: TORE.map((t) => ({ id: t.id, x: torPos[t.id][0], y: torPos[t.id][1] })),
  tippTor: 'b-ein', tippflaeche: [torPos['b-ein'][0] - 38, torPos['b-ein'][1] - 58, 76, 112],
  bahnen: BAHNEN,
  wolken: [[-230, 250, 1, 'wolke'], [-160, 640, 1.2, 'wolke'], [1150, 70, .7, 'wolke'], [1060, 590, 1.1, 'wolke'], [312, 640, .8, 'wolke-klein'], [630, 650, .9, 'wolke-klein']],
  schleier: [[312, 118, .72], [312, 338, .6], [630, 178, .66], [630, 512, .7], [150, 640, 1.3], [700, 646, 1.2], [-180, 450, 1.1], [1090, 300, 1]],
  voegel: [[-120, 190], [-96, 206], [1120, 170]],
  glitzer,
};
export function compose({ tor = 'laedt', ladung = 5, enemies = '', towers = '', extra = '' } = {}) {
  let o = SCENE;
  for (const [x, y, k] of P.schleier) o += at('schleier', x, y, k);
  for (const [x, y, k, n] of P.wolken) o += at(n, x, y, k);
  const um = tor === 'um' || tor === 'runde';
  for (const s of [...STEINE].sort((a, b) => a.y - b.y)) o += at('stein-' + s.id, s.x, s.y);
  for (const t of [...P.tore].sort((a, b) => a.y - b.y)) {
    const tipp = t.id === P.tippTor, umg = um && tipp, ziel = um && t.id === 'a-aus';
    const fig = umg || ziel ? 'film-um' : tipp && tor === 'laedt' ? 'film-matt' : 'film';
    if (tipp) { if (tor === 'geladen') o += at('ring-geladen', t.x, t.y); o += at('ladung-' + (tor === 'laedt' ? ladung : tor === 'runde' ? 0 : 8), t.x, t.y); }
    o += at(`tor-${t.id}-hinten`, t.x, t.y) + at(fig, t.x, t.y) + at(umg ? 'wirbel-um' : 'wirbel', t.x, t.y - 6, umg || ziel ? 1.15 : 1, fig === 'film-matt' ? .55 : .9) + at(`tor-${t.id}-vorn`, t.x, t.y);
    if (tor === 'runde' && (tipp || ziel)) { const q = rng(t.x); for (let i = 0; i < 9; i++) o += at('funke-gold', t.x + Math.round(rr(q, -40, 40)), t.y + Math.round(rr(q, -58, 30)), +rr(q, .6, 1.2).toFixed(2)); }
  }
  // Sprungbahnen: Lichtband mit wandernden Funken
  o += band('a', '#3fe0d0') + punkte('a', 9, 'punkt', true);
  if (!um) o += band('b', '#3fe0d0') + punkte('b', 13, 'punkt', tor === 'geladen'); else o += '<g opacity=".3">' + punkte('b', 9, 'punkt', false) + '</g>' + band('um', '#ffbf4d', tor === 'runde' ? 1.8 : 1.1) + punkte('um', tor === 'runde' ? 22 : 13, 'punkt-gold', true);
  o += at('atem', ...P.atem, .9);
  for (const [x, y] of P.voegel) o += at('vogel', x, y);
  for (const [x, y, n, k] of P.glitzer) o += at(n, x, y, k);
  o += enemies + towers + extra;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
export const D = new URL('../', import.meta.url).pathname;
