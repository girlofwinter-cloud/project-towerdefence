import { SZENE, KOEPFE, wrap, D } from './compose.mjs';
import { FIG, POS } from './figs.mjs';
import { rng, rr, stern4 } from './lib.mjs';
import { F as VF } from './volk.mjs';
import { A, pose } from './leben.mjs';
export const akteur = (a, t, welle) => { const q = pose(a, t, welle); if (q.al < .02) return ''; return `<g transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${q.rot.toFixed(1)}) scale(${(q.s * q.sx).toFixed(2)} ${(q.s * q.sy).toFixed(2)})"${q.al < 1 ? ` opacity="${q.al.toFixed(2)}"` : ''}>${VF[a.fig]}</g>`; };
export const leben = (t, luft, welle) => A.filter((a) => !!a.luft === luft).sort((a, b) => a.y - b.y).map((a) => akteur(a, t, welle)).join('');
export const at = (n, x, y, s = 1, op = 1, extra = '') => `<g transform="translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ''}"${op < 1 ? ` opacity="${op.toFixed(2)}"` : ''}${extra}>${FIG[n]}</g>`;
const linie = (pts) => 'M' + pts.map((p) => p.join(' ')).join('L');
export function faden(k, op = 1, n = 9, t = .5) { const l = POS.faeden[k]; let o = `<path d="${linie(l)}" fill="none" stroke="#2f9c98" stroke-width="9" stroke-linecap="round" opacity="${.3 * op}"/><path d="${linie(l)}" fill="none" stroke="#a9f0e4" stroke-width="3.4" stroke-linecap="round" opacity="${.95 * op}"/>`;
  for (let i = 0; i < n; i++) { const p = l[Math.floor(((i + t) / n) * (l.length - 1))]; o += at(i % 3 ? 'punkt' : 'glanz-blau', p[0], p[1], i % 3 ? 1.1 : .75, op); } return o; }
export const stillAst = (k, op = 1) => POS.aeste[k].map(([x, y], i) => at('still', x, y, i % 2 ? .95 : 1.1, op * .9)).join('') + POS.aeste[k].filter((_, i) => i % 5 === 2).map(([x, y], i) => at('punkt', x + (i % 2 ? 7 : -6), y - 4, .8, op * .8)).join('');
export function ambient({ t = .3, zu = {} } = {}) {
  let o = '';
  for (const [i, [n, x, y, k]] of POS.nebel.entries()) o += at(n, x + Math.sin(i * 2 + t) * 20, y, k, .85);
  const [qx, qy] = POS.quelle;
  for (let i = 0; i < 2; i++) { const p = (i / 2 + t * .4) % 1; o += at('welle', qx, qy + 4, +(.45 + .9 * p).toFixed(2), 1 - p); }
  o += at('lichtbogen', qx, qy, 1, .9);
  for (let i = 0; i < 5; i++) { const p = (i / 5 + t * .1) % 1; o += at('rauch', (qx + Math.sin(p * 7 + i) * 10).toFixed(0), (qy - 34 - p * 90).toFixed(0), +(.3 + .6 * p).toFixed(2), .55 * (1 - p)); }
  for (const [x, y] of POS.flammen) o += at('flamme', x, y, .85);
  for (const [k, [mx, my]] of Object.entries(POS.maul)) if (!zu[k]) { const q = rng(mx); for (let j = 0; j < 9; j++) { const p = (j * .13 + t) % 1; o += at('funke', (mx + rr(q, -30, 30) + (k === 'links' ? p * 26 : k === 'rechts' ? -p * 26 : 0)).toFixed(0), (my + 14 - p * 46).toFixed(0), +(1.1 - p * .6).toFixed(2), 1 - p * .5); } }
  for (const [x, y, n, k] of POS.glanz) o += at(n, x, y, k);
  const q = rng(4); for (const [x, y] of POS.motten) o += at('punkt', x, y, +rr(q, .5, 1).toFixed(2), rr(q, .5, 1), '');
  return o;
}
export function siegel(state = {}) { let o = ''; for (const [k, [x, y]] of Object.entries(POS.siegel)) { const st = state[k] || 'bereit'; o += at(st === 'leer' || st === 'laedt' ? 'siegel-leer' : 'siegel', x, y); if (st === 'bereit' || st === 'wirkt') o += at('siegel-ring', x, y); if (st === 'laedt') o += `<path d="M${x} ${y - 23}A23 23 0 1 1 ${x - 23} ${y}" fill="none" stroke="#a9f0e4" stroke-width="5" stroke-linecap="round"/>`; } return o; }
export function prophezeiung(offen, foes, names = ['hoplit', 'zyklop', 'zentaur']) {
  let o = offen.map((k) => faden(k)).join('');
  const [x, y] = POS.wolke; o += at('rauch', 526, 428, .9, .8) + at('rauch', 512, 412, 1.2, .85) + at('wolke-bild', x, y, 1);
  if (foes) names.forEach((n, i) => { const f = foes[n]; if (!f) return; const h = 54, w = f.w * h / f.h; o += `<svg x="${x - 50 + i * 50 - w / 2}" y="${y - 34}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible" opacity="0.85">${f.svg}</svg>`; });
  return o;
}
export function compose({ zu = {}, proph = null, seal = {}, stoss = 0, strahl = null, staubAn = null, t = .3, over = '', foes = null, gegner = '', grid = false, fx = true, zeit = 2.2 } = {}) {
  let o = SZENE;
  for (const k of Object.keys(zu)) if (zu[k] > .8) o += stillAst(k);
  o += KOEPFE(zu) + (fx ? ambient({ t, zu }) : '') + leben(zeit, false, !!gegner);
  if (strahl) o += faden(strahl, 1, 12);
  if (stoss) o += at('stoss', POS.quelle[0], POS.quelle[1], stoss, .9);
  if (staubAn) { const [x, y] = POS.maul[staubAn]; o += at('staub', x - 26, y + 30, 1.1) + at('staub', x + 30, y + 24, .9) + at('staub', x + 4, y - 26, .7, .8); }
  o += gegner + (proph ? prophezeiung(proph, foes) : '') + leben(zeit, true, !!gegner) + siegel(seal) + over;
  if (grid) { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; o += `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1"/>`; }
  return wrap(o);
}
