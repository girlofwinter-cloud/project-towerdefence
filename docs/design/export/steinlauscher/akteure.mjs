// Liste der Akteure aufbauen (je Karte eine), SVG-Standbild zeichnen.
import { rng, rr } from './s.mjs';
import { pose } from './pose.mjs';
import { F } from './volk.mjs';
export function liste(seed) {
  const A = [], Q = rng(seed);
  const ph = () => Math.round(Q() * 628) / 100, per = (a, b) => Math.round(rr(Q, a, b) * 100) / 100;
  const add = (fig, x, y, art = 'still', o = {}) => { if (!F[fig]) throw new Error('Figur fehlt ' + fig); A.push({ fig, x, y, art, ...o }); };
  const mensch = (fig, x, y, o = {}) => add(fig, x, y, 'atmen', { p: per(2.8, 4), ph: ph(), amp: .05, ...o });
  // Lauschende: kniet am Stein, Klangboegen laufen vom Stein zum Ohr. dir 1 = Stein rechts
  const lauscht = (t, x, y, dir = 1, o = {}) => { add('lauscht-' + t, x, y, 'atmen', { p: per(4, 5.5), ph: ph(), amp: .04, sx: dir, ...o }); add('klang', x + dir * 22, y - 16, 'ring', { p: 2.8, ph: per(0, 1), sx: dir, al: .95, s: .8, hide: o.hide }); };
  const meissel = (x, y, dir = 1, o = {}) => { mensch('meissler', x, y, { sx: dir, amp: .03, ...o }); add('arm-meissel', x + dir * 1, y - 10, 'schlagen', { p: per(1.5, 2), ph: per(0, 1), amp: 55, sx: dir, ...o }); };
  const rauch = (x, y, n = 3, o = {}) => { for (let i = 0; i < n; i++) add('rauch', x, y, 'steigen', { p: 6, ph: i / n, h: 46, drift: 14, al: .7, s: .7, ...o }); };
  const gang = (fig, pts, v, ph0, o = {}) => add(fig, 0, 0, 'gehen', { pts, v, ph: ph0, ...o });
  // Schafe schauen nach links
  const schaf = (fig, x, y, o = {}) => fig === 'lamm' ? add(fig, x, y, 'huepfen', { p: per(2.2, 3.4), ph: ph(), amp: 5, ...o }) : add(fig, x, y, fig.includes('frisst') || fig.includes('dunkel') ? 'nicken' : 'atmen', { p: per(3.6, 6), ph: ph(), amp: fig.includes('frisst') || fig.includes('dunkel') ? 7 : .04, ...o });
  return { A, add, mensch, lauscht, meissel, rauch, gang, schaf, ph, per };
}
export const figAt = (a, t = 0) => { const q = pose(a, t); if (q.al <= 0) return ''; const r = (n) => Math.round(n * 100) / 100;
  return `<g transform="translate(${r(q.x)} ${r(q.y)}) rotate(${r(q.rot)}) scale(${r(q.s * q.sx)} ${r(q.s * q.sy)})"${q.al < 1 ? ` opacity="${r(q.al)}"` : ''}>${F[a.fig]}</g>`; };
export const boden = (A, t = 0) => A.filter((a) => !a.luft).sort((a, b) => (a.pts ? a.pts[0][1] : a.y) - (b.pts ? b.pts[0][1] : b.y)).map((a) => figAt(a, t)).join('');
export const luft = (A, t = 0) => A.filter((a) => a.luft).map((a) => figAt(a, t)).join('');
