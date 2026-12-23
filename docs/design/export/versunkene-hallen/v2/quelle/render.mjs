import fs from 'fs';
import { FIG, POS, wrap, VB, STEG } from './gen.mjs';
const D = new URL('../', import.meta.url).pathname;
const REPO = '/Users/yuki/project-towerdefence/';
const { chromium } = await import(REPO + 'node_modules/playwright/index.mjs');
const inner = () => fs.readFileSync(D + 'hallen-v2-scene.svg', 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const put = (n, x, y, tf = '') => `<g transform="translate(${x} ${y})${tf}">${FIG[n]}</g>`;
// u = Stand der Spuel-Front beim Guss (0 = Treffpunkt, 1 = Gabelung)
export function still({ charge = [1, 0.6], pour = null, u = 0.62 } = {}) {
  let o = put('spiegel', 0, 0);
  POS.ring.forEach(([n, x, y]) => o += put(n, x, y));
  if (pour !== null) o += band(pour, u);
  for (const [i, k] of ['oben', 'unten'].entries()) {
    const full = charge[i] >= 1, [, hx, hy] = POS.kopf[i], [, bx, by] = POS.schalen[i];
    const head = put(`kopf-${k}${full ? '-wach' : ''}`, hx, hy);
    o += i ? put('arme-unten', 0, 0) + head : head + put('arme-oben', 0, 0);
    if (pour === i) { o += put(`schale-${k}-kipp`, bx, by); const [n, gx, gy] = POS.guss[i]; o += put(n, gx, gy); }
    else {
      o += put(`schale-${k}`, bx, by);
      if (charge[i] > 0) { const c = charge[i]; o += put('schale-wasser', bx, by + (9 - 8 * c) * .9, ` scale(${(0.45 + 0.55 * c) * .9})`); }
      o += put(`schale-${k}-vorn`, bx, by);
    }
    POS.perlen[k].forEach(([x, y], j) => o += put(charge[i] >= (j + 1) / 5 ? 'perle-' + k : 'perle-aus', x, y));
    if (full && pour !== i) POS.tropfen[k].forEach(([x, y, a]) => o += put('zeiger-' + k, x, y, a ? ' scale(-1)' : ''));
  }
  POS.nebel.forEach(([n, x, y]) => o += put(n, x, y));
  POS.rune.forEach(([n, x, y, k]) => o += `<g opacity=".6">${put(n, x, y, ` scale(${k})`)}</g>`);
  for (const k of ['geist', 'flamme', 'feuer', 'schimmer', 'glanz', 'irrfunke', 'fall']) POS[k].forEach(([n, x, y]) => o += put(n, x, y));
  POS.funken.forEach(([x, y], i) => { for (let j = 0; j < 3; j++) { const p = ((i * .37 + j / 3) % 1); o += put(i % 2 ? 'funke-gold' : 'funke-tuerkis', x + Math.sin(i + j * 2) * 9, y - p * 56, ` scale(${(1.15 - p * .6).toFixed(2)})`); } });
  return o;
}
export function band(i, u) {
  const { d, len, pts } = STEG[i], L = len * u;
  let acc = 0, front = pts[0], ang = 180;
  for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (acc + l >= L) { const t = (L - acc) / (l || 1); front = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; break; } acc += l; }
  const dash = `stroke-dasharray="${L.toFixed(0)} ${(len + 50).toFixed(0)}"`;
  return [['#1b5a6b', 29, .9], ['#2fc3bb', 25, .93], ['#8ff0dc', 11, .85]].map(([c, w, op]) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none" opacity="${op}" ${dash}/>`).join('')
    + `<path d="${d}" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".85" stroke-dasharray="${Array.from({ length: Math.floor(L / 34) }, () => '14 20').join(' ')} 0 ${(len + 50).toFixed(0)}"/>`
    + `<g transform="translate(${front[0]} ${front[1]}) rotate(${ang.toFixed(0)}) ">${FIG.schwall}</g>`;
}
export const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })();
export const compose = ({ over = '', grid = false, ...o } = {}) => wrap(inner() + still(o) + (grid ? `<path d="${GRID}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="1"/>` : '') + over);
export async function shots(jobs) {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || VB, sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await b.close();
}
// Spiel-Ausschnitt: wie das Canvas, Hoehe 660 Rahmen-px sichtbar
export const view = (W, H) => { const k = H / 660, w = W / k; return { clip: [450 - w / 2, 0, w, 660], scale: k }; };
if (process.argv[1]?.endsWith('render.mjs')) {
  const V = D + 'vorschau/';
  await shots([
    { svg: compose(), out: V + 'voll.png', scale: 1 },
    { svg: compose(), out: V + 'v1280.png', ...view(1280, 800) },
    { svg: compose(), out: V + 'v1920.png', ...view(1920, 1080) },
    { svg: compose(), out: V + 'v2560.png', ...view(2560, 1440) },
    { svg: compose(), out: V + 'v844.png', ...view(844, 390) },
  ]);
}
