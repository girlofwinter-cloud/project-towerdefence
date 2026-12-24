// statisches Bild eines Zustands: Szene + Figuren (+ Türme/Gegner darüber)
import fs from 'fs';
import { FIG, PFEILE, LADUNG, AMB } from './figs.mjs';
import { SCENE } from './scene.mjs';
import { rng, rr, f } from './lib.mjs';
import { HALF } from './weg.mjs';
export const D = new URL('../', import.meta.url).pathname;
export const put = (n, x, y, rot = 0, k = 1, op = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"${op < 1 ? ` opacity="${op}"` : ''}>${FIG[n].body}</g>`;
const full = (n) => `<g>${FIG[n].body}</g>`;
export function compose({ wind = 'a', charge = 5, state = '', towers = '', enemies = '', extra = '' } = {}) {
  const other = wind === 'a' ? 'b' : 'a', sg = wind === 'a' ? 1 : -1, turning = state === 'drehen';
  let o = SCENE + '\n' + full(`halb-${other}-ruht`) + full(`halb-${wind}-aktiv`) + full(`strom-${wind}1`) + full(`strom-${wind}2`);
  PFEILE[wind].forEach(([x, y, a], i) => o += put('pfeil', x, y, a, 1, i % 3 === 2 ? .55 : 1));
  AMB.weichen.forEach(([x, y], i) => { const up = (i === 0) === (wind === 'a'); o += put('weiche', x, y, turning ? 90 : up ? 0 : 180); });
  if (turning) { for (const k of ['a', 'b']) for (const l of HALF[k]) o += `<path d="M${l.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}" fill="none" stroke="#f8fffb" stroke-width="9" stroke-dasharray="110 90" stroke-linecap="round" opacity="0.8"/>`; }
  AMB.wimpel.forEach(([, x, y, a]) => o += put('wimpel', x, y, a + 90 * sg));
  o += put('schwebewiese', ...AMB.schwebewiese) + put('seilgoblin', ...AMB.seilgoblin, 8) + put('flugschaf', ...AMB.flugschaf, -8) + put('brocken', ...AMB.brocken, 0, 1.12);
  o += put('windrad', ...AMB.windrad, wind === 'a' ? 10 : 70);
  if (charge >= 5) o += put('bereit', ...AMB.bereit);
  LADUNG.forEach(([x, y], i) => o += put(i < charge ? 'ladung-an' : 'ladung-aus', x, y));
  const r = rng(wind === 'a' ? 3 : 4);
  for (let i = 0; i < 34; i++) { const t = i / 34 * 6.283 + rr(r, -.15, .15), rx = rr(r, 150, 520), ry = rx * .6; o += put(i % 4 ? 'blatt' : 'blatt2', f(450 + Math.cos(t) * rx), f(368 + Math.sin(t) * ry), f(t * 57 + 90 * sg), 1); }
  for (let i = 0; i < 12; i++) { const t = i / 12 * 6.283 + .25, rx = 190 + (i % 3) * 130, ry = rx * .66; const x = 450 + Math.cos(t) * rx, y = 368 + Math.sin(t) * ry; const ang = Math.atan2(Math.cos(t) * ry * sg, -Math.sin(t) * rx * sg) * 180 / Math.PI; o += put('windschnoerkel', f(x), f(y), f(ang), 1, .65); }
  AMB.nebel.forEach(([x, y]) => o += put('nebel', x, y, 0, 1, .9));
  AMB.pfeifen.forEach(([x, y], i) => { if (i % 2 === 0) o += put('pfeifenhauch', x + 6 * sg, y - 16 - i * 3, 0, 1); else o += put('note', x, y - 24); });
  AMB.wellen.forEach(([x, y]) => o += put('welle', x, y));
  AMB.funken.forEach(([x, y]) => o += put('funke', x, y));
  if (turning) AMB.funken.forEach(([x, y]) => o += put('glimmen', x, y + 24, 0, 1.6));
  if (state === 'ansage') { PFEILE[other].forEach(([x, y, a]) => o += put('pfeil-geist', x, y, a)); o += put('atem', AMB.anemor[0] - 26, AMB.anemor[1] + 30, -22, 1.3) + put('anemor-pustet', ...AMB.anemor); }
  else o += put('anemor', ...AMB.anemor, 0, .85);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}${enemies}${towers}${extra}</svg>`;
}
