import fs from 'fs';
import { S, C, f1 } from './lib.mjs';
import { motion, positions } from './figuren.mjs';
import { KACHELN } from './kacheln.mjs';
export const REPO = process.env.REPO || process.cwd() + '/';
export const { chromium } = await import(REPO + 'node_modules/playwright/index.mjs');
export const D = new URL('../', import.meta.url).pathname;
export const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
const F = (n, x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">${inner(D + `figures/${n}.svg`)}</g>`;
export function bowlSvg(key, charge = 1, pour = false, ui = false) {
  const b = motion.schalen[key], W = motion.schalen.wasser, G = motion.schalen.fuellsteine;
  if (pour) return F(`schale-${b.figur}-kipp`, b.x, b.y) + F(`guss-${b.figur}`, b.x, b.y);
  const lerp = (a, z) => a + (z - a) * charge;
  const ring = new S(); if (charge >= 1) { const g = motion.schalen.voll.ring; ring.ell(0, g.cyPx, g.rxPx, g.ryPx, null, { stroke: C.ink, sw: 7 }); ring.ell(0, g.cyPx, g.rxPx, g.ryPx, null, { stroke: b.farbe, sw: 4 }); ring.ell(0, g.cyPx, g.rxPx, g.ryPx, null, { stroke: '#fffbe0', sw: 1.4 }); }
  const w = new S(); const y = lerp(W.leer.y, W.voll.y), rx = lerp(W.leer.rx, W.voll.rx), ry = lerp(W.leer.ry, W.voll.ry);
  w.ell(0, y, rx, ry, '#59cfc6', { stroke: C.ink, sw: 1.6 }); w.line(`M${f1(-rx * 0.6)} ${f1(y - ry * 0.3)}Q0 ${f1(y - ry * 0.9)} ${f1(rx * 0.45)} ${f1(y - ry * 0.45)}`, C.foam, 2.4);
  const g = new S(); G.orte.forEach(([x, gy], i) => { const on = i < Math.floor(charge * 6 + 1e-6); const col = on ? b.farbe : G.aus; const r = G.radiusPx; if (b.form === 'Raute') g.path(`M${x} ${f1(gy - r - 0.8)}L${f1(x + r)} ${gy}L${x} ${f1(gy + r + 0.8)}L${f1(x - r)} ${gy}Z`, col, { sw: 1.6 }); else g.circ(x, gy, r, col, { stroke: C.ink, sw: 1.6 }); if (on) g.circ(x - 1.2, gy - 1.2, 1.3, '#fff6d8'); });
  if (ui) return `<g transform="translate(${b.x} ${b.y})">${g}${ring}</g>`;
  let extra = '';
  if (charge >= 1) extra = F('tropfen', 0, b.figur === 'oben' ? 40 : -34) + motion.schalen.voll.glitzer.orte.map(([x, gy]) => F('glitzer', x, gy, 0.8)).join('');
  return `<g transform="translate(${b.x} ${b.y})">${inner(D + `figures/schale-${b.figur}.svg`)}${w}${inner(D + `figures/schale-${b.figur}-vorn.svg`)}${g}${ring}${extra}</g>`;
}
export function figuren(skip = []) {
  let o = '';
  for (const [k, list] of Object.entries(positions)) { if (k === '_info' || skip.includes(k)) continue; for (const [n, x, y, cls, , sc = 1] of list) o += F(n, x + (cls === 'kreisen' ? 36 : 0), y, sc); }
  return o;
}
export const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })();
export function compose({ ui = true, over = '', grid = false, top = 1, bottom = 0.5, pour = null } = {}) {
  let o = inner(D + 'versunkene-hallen-scene.svg') + figuren() + bowlSvg('oben', top, pour === 'oben') + bowlSvg('unten', bottom, pour === 'unten') + over + (ui ? (pour === 'oben' ? '' : bowlSvg('oben', top, false, true)) + (pour === 'unten' ? '' : bowlSvg('unten', bottom, false, true)) : '');
  if (grid) o += `<path d="${GRID}" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
export async function shots(jobs) {
  const b = await chromium.launch(), p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await b.close();
}
