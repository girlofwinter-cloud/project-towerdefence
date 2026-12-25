import { SCENE, FLECKEN, BAEUME, RILLEN, ringPunkte, FINGER } from './scene.mjs';
import { FIG } from './figs.mjs';
import { SIEBEN, MUTTER } from './stones.mjs';
import { distToWeg } from './weg.mjs';
import { rng, rr, f } from './lib.mjs';
export const D = new URL('../', import.meta.url).pathname;
const glitzer = (() => { const q = rng(515), out = [];
  for (const [i, a0, a1, n] of [[1, .5, 1.4, 6], [2, 1.8, 2.7, 7], [3, .2, 1.0, 6], [4, 1.8, 2.6, 7], [5, .6, 1.0, 4], [2, -.05, .5, 5]]) for (let k = 0; k < n; k++) { const [x, y] = ringPunkte(i, a0 + (a1 - a0) * (k + q() * .5) / n, 0, 1)[0]; out.push([Math.round(x + rr(q, -8, 8)), Math.round(y + rr(q, -14, 4)), 'pollen', f(.7 + Math.sin(Math.PI * (k + .5) / n))]); }
  for (const [x, y] of [[-40, -108], [30, -70], [-28, -22]]) out.push([530 + x, 164 + y, 'glanz', .9]);
  for (const st of SIEBEN) { out.push([st.x - 26, st.y - 62, 'glanz', .6]); out.push([st.x + 24, st.y - 30, 'pollen', 1]); }
  return out; })();
const pollen = (() => { const q = rng(929), out = []; for (const [cx, cy, n] of [[150, 160, 8], [330, 320, 7], [760, 230, 9], [560, 500, 8], [210, 520, 6], [920, 300, 7], [-100, 380, 7], [700, 130, 5], [1060, 520, 5]]) for (let i = 0; i < n; i++) out.push([Math.round(cx + rr(q, -60, 60)), Math.round(cy + rr(q, -40, 34)), f(rr(q, .6, 1.3))]); return out; })();
export const P = {
  steine: SIEBEN.map((s) => ({ nr: s.nr, x: s.x, y: s.y, tip: s.tip, hover: s.hover, mitte: s.mitte, hoehe: s.H, kacheln: [[s.c, s.r], [s.c, s.r + 1]] })),
  mutter: { x: MUTTER.x, y: MUTTER.y, tip: MUTTER.tip }, finger: [FINGER[0] - 2, 544], glitzer, pollen,
  dunst: [[220, 62, 1.2], [700, 66, 1.1], [-160, 90, 1.2], [1040, 90, 1.3], [-200, 620, 1.3], [960, 560, 1.1]],
  falter: [[150, 300], [556, 330], [826, 290], [380, 540], [-60, 520]],
  blatt: [[120, 60], [330, 40], [760, 70], [860, 240], [600, 260], [250, 360], [-80, 160], [990, 80]],
};
export const at = (n, x, y, sc = 1, op = 1, rot = 0) => `<g transform="translate(${f(x)} ${f(y)})${rot ? ` rotate(${rot})` : ''}${sc !== 1 ? ` scale(${sc})` : ''}"${op < 1 ? ` opacity="${op}"` : ''}>${FIG[n]}</g>`;
export const START = ['singt', 'singt', 'singt', 'next', 'still', 'still', 'still'];
export function compose({ states = START, enemies = '', towers = '', extra = '', welle = 0, lied = null, klopf = false } = {}) {
  let o = SCENE;
  if (welle) { for (let i = 0; i < RILLEN.length; i++) o += at(`rille-${i}`, 0, 0, 1, Math.max(.15, 1 - Math.abs(i - welle) * .35)); }
  // Wirkkreise am Boden
  SIEBEN.forEach((st, i) => { const z = states[i]; if (z === 'singt' || z === 'fest') { o += at(z === 'fest' ? 'kreis-fest' : 'kreis', ...st.mitte); o += at('klangring', st.x, st.y + 3, .38, .9) + at('klangring', st.x, st.y + 3, .58, .45); } });
  o += at('mutter-glanz', MUTTER.x, MUTTER.tip);
  if (welle) o += at('mutter-welle', MUTTER.x, 176, 1.5, .9) + at('mutter-welle', MUTTER.x, 176, 2.5, .5);
  if (klopf) o += at('mutter-welle', MUTTER.x, 178, 1.2, .7) + SIEBEN.map((s) => at('klopf', s.x, s.y + 8)).join('') + at('finger', ...P.finger, 1, 1, 17);
  else o += at('finger', ...P.finger);
  SIEBEN.forEach((st, i) => { const z = states[i], singt = z === 'singt' || z === 'fest', lift = singt ? 8 : 0, y = st.tip - lift;
    if (singt) o += at(`aura-${st.nr}`, st.x, y); if (z === 'next') o += at(`aura-${st.nr}`, st.x, y, 1, .45);
    o += at(`stein-${st.nr}`, st.x, y);
    if (singt) { o += at(`rune-${st.nr}`, st.x, y); [[-30, -st.H + 8, 0, .95], [28, -st.H - 4, 1, 1.05], [8, -st.H - 24, 2, .8]].forEach(([dx, dy, g, op]) => o += at(`splitter-${g}`, st.x + dx, Math.max(14, y + dy), 1, op)); }
    if (z === 'next') o += at(`rune-${st.nr}`, st.x, y, 1, .45) + at('funke', st.x, Math.max(16, y - st.H - 10));
    if (z === 'fest') o += at('halte-reif', st.x, st.y - 2) + at('siegel', st.x, Math.max(20, y - st.H - 18));
  });
  if (lied) { const [a, b] = lied.map((i) => SIEBEN[i]), c = [(a.x + b.x) / 2, Math.min(a.y, b.y) - 150]; for (let k = 0; k < 11; k++) { const t = .06 + k * .088, m = 1 - t; o += at('lied-funke', m * m * a.x + 2 * m * t * c[0] + t * t * b.x, m * m * (a.y - 46) + 2 * m * t * c[1] + t * t * (b.y - 46), .55 + k * .07, .5 + k * .05); } }
  o += at('strahl', 1010, -30);
  o += enemies + towers + extra;
  for (const [x, y, k] of P.dunst) o += at('dunst', x, y, k);
  for (const [x, y, n, k] of P.glitzer) o += at(n, x, y, k);
  for (const [x, y, k] of P.pollen) o += at('pollen', x, y, k);
  P.falter.forEach(([x, y], i) => o += at('falter', x, y, i % 2 ? .8 : 1, 1, i * 23 - 30));
  P.blatt.forEach(([x, y], i) => o += at('blatt', x, y, 1, .95, i * 47));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
export const view = (W, H) => { const k = Math.min(H / 640, W / 920); return { clip: [450 - W / k / 2, Math.max(-10, 330 - H / k / 2), W / k, H / k], scale: k }; };
