// Zusammensetzen (Szene + Figuren in einem Zustand) und Rendern
import fs from 'fs';
import { FIG, POS, MOTION, C } from './gen.mjs';
const D = new URL('../', import.meta.url).pathname;
const REPO = '/Users/yuki/project-towerdefence/';
const { chromium } = await import(REPO + 'node_modules/playwright/index.mjs');
export const inner = () => fs.readFileSync(D + 'drei-tore-scene.svg', 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const put = (n, x, y, tf = '') => `<g transform="translate(${x} ${y})${tf}">${FIG[n]}</g>`;
export function heads(zu = {}) {
  let o = '';
  for (const [k, h] of Object.entries(POS.koepfe)) {
    const z = zu[k] || 0, sp = MOTION.maul.spalt[k === 'oben' ? 'oben' : 'seite'];
    const g = put(`kopf-${k}-hinten`, 0, 0) + put(`kopf-${k}-unter`, 0, sp.unter * z) + put(`kopf-${k}-ober`, 0, sp.ober * z) + put(`kopf-${k}-auge${z > .5 ? '-zu' : ''}`, 0, sp.ober * z);
    o += `<g transform="translate(${h.x} ${h.y})${h.sx < 0 ? ' scale(-1 1)' : ''}">${g}</g>`;
  }
  return o;
}
export const beasts = () => put('ruecken', ...POS.ruecken) + put('schwanz', ...POS.schwanz);
export const stillPath = (zu) => Object.keys(zu).filter((k) => zu[k]).map((k) => `<path d="${POS.aeste[k]}" fill="none" stroke="${MOTION.stillerWeg.farbe}" stroke-width="${MOTION.stillerWeg.breite}" stroke-linecap="round" stroke-linejoin="round" opacity="${MOTION.stillerWeg.alpha}"/>`).join('');
export const chainGlow = (zu) => Object.keys(zu).filter((k) => zu[k]).map((k) => `<path d="${POS.ketten[k]}" fill="none" stroke="${C.qL}" stroke-width="12" stroke-linecap="round" opacity=".3"/><path d="${POS.ketten[k]}" fill="none" stroke="${C.qLL}" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 12" opacity=".95"/>`).join('');
export function effects({ zu = {}, t = 0.3 } = {}) {
  let o = '';
  const Q = POS.quelle;
  for (let i = 0; i < 3; i++) { const p = (i / 3 + t * .2) % 1; o += `<g opacity="${(.9 * (1 - p)).toFixed(2)}">${put('welle', Q.x, Q.y, ` scale(${(.35 + 1.2 * p).toFixed(2)})`)}</g>`; }
  for (let i = 0; i < 7; i++) { const p = (i / 7 + t * .1) % 1; o += `<g opacity="${(.85 * (1 - p)).toFixed(2)}">${put(i % 3 === 2 ? 'rauch' : 'rauch-tuerkis', (Q.x + Math.sin(p * 7 + i) * 14).toFixed(0), (Q.y - 12 - p * 130).toFixed(0), ` scale(${(.45 + .8 * p).toFixed(2)})`)}</g>`; }
  for (const [x, y] of POS.flammen) o += put('flamme', x, y);
  for (const [x, y] of POS.runenschein) o += `<g opacity=".7">${put('runenschein', x, y)}</g>`;
  for (const [k, h] of Object.entries(POS.koepfe)) if (!zu[k]) for (let j = 0; j < 6; j++) { const p = (j * .17 + .1) % 1; const bx = k === 'oben' ? h.x - 18 + j * 7 : h.x + h.sx * (-30 + j * 14); o += put('glut', bx, (h.y + 6 - p * 30 + Math.sin(j * 3) * 8).toFixed(0), ` scale(${(1.1 - p * .6).toFixed(2)})`); }
  o += put('rabe-flug', 250, 30) + put('rabe-flug', 282, 18, ' scale(.7)');
  o += put('traum', ...POS.traum, ' scale(.8)') + put('traum', POS.traum[0] + 14, POS.traum[1] - 16, ' scale(1.1)');
  for (const [i, [x, y]] of POS.blaetter.entries()) o += put('blatt', x + i * 7, y + i * 9, ` rotate(${i * 50})`);
  return o;
}
export function prophecy(open) {
  let o = '';
  const P = POS.prophezeiung, F = MOTION.prophezeiung.faden;
  for (const [k, d] of Object.entries(P.faeden)) if (open.includes(k)) o += `<path d="${d}" fill="none" stroke="${C.qD}" stroke-width="8" stroke-linecap="round" opacity=".4"/><path d="${d}" fill="none" stroke="${F.farbe}" stroke-width="${F.breite}" stroke-linecap="round" opacity="${F.alpha}" stroke-dasharray="${F.strich.join(' ')}"/>`;
  for (const [x, y, k] of P.wolken) o += put('rauch', x, y, ` scale(${k})`);
  for (const [n, x, y, k] of P.bilder) o += put(n, x, y, ` scale(${k})`);
  return o;
}
export function siegel(state = {}) {
  let o = '';
  for (const [k, h] of Object.entries(POS.koepfe)) {
    const s = state[k] || 'bereit', [x, y] = h.siegel;
    o += put(s === 'leer' || s === 'laedt' ? 'siegel-leer' : 'siegel', x, y);
    if (s === 'bereit' || s === 'wirkt') o += put('siegel-ring', x, y);
    if (s === 'laedt') o += `<path d="M${x} ${y - 21}A21 21 0 1 1 ${x - 21} ${y}" fill="none" stroke="${C.qL}" stroke-width="5" stroke-linecap="round"/>`;
  }
  return o;
}
export function compose({ zu = {}, proph = null, seal = {}, fx = true, over = '', grid = false } = {}) {
  let body = inner() + stillPath(zu) + chainGlow(zu) + beasts() + (proph ? prophecy(proph) : '') + heads(zu) + (fx ? effects({ zu }) : '') + siegel(seal);
  if (grid) { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; body += `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1"/>`; }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${body + over}</svg>`;
}
export async function shots(jobs) {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    for (const j of jobs) {
      const [x, y, w, h] = j.clip || [-340, -10, 1580, 680], sc = j.scale || 1;
      await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
      await p.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
      await p.screenshot({ path: j.out });
    }
  } finally { await b.close(); }
}
export const view = (W, H) => { const k = H / 660, w = W / k; return { clip: [450 - w / 2, 0, w, 660], scale: k }; };
if (process.argv[1]?.endsWith('render.mjs')) {
  await shots([
    { svg: compose(), out: D + 'tmp/voll.png' },
    { svg: compose({ grid: true }), out: D + 'tmp/grid.png', clip: [-60, 0, 1020, 660], scale: 1.3 },
  ]);
}
