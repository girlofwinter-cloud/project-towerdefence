import fs from 'fs';
import { szene } from './scene.mjs';
import { figs, POS, M, STAT, SK } from './figs.mjs';
import { E, L, f, wrap } from './lib.mjs';
import { leben } from './volk/gemein.mjs';
import { A, FIG } from './dorf.mjs';
export const D = new URL('../', import.meta.url).pathname;
export const SCENE = process.env.RUNEN ? fs.readFileSync(D + 'mondspiegel-scene.svg', 'utf8').replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '') : szene();
export const put = (n, x, y, sc = 1, op = 1) => `<g transform="translate(${f(x)} ${f(y)})${sc !== 1 ? ` scale(${sc})` : ''}"${op < 1 ? ` opacity="${op}"` : ''}>${figs[n]}</g>`;
export const zielPol = (i) => { const [ox, oy] = POS.spiegel, [x, y] = POS.ziel[i]; return [Math.atan2(y - oy, x - ox), Math.hypot(x - ox, y - oy)]; };
export function beam(ang, len, { wf = 1, af = 1, t = .3 } = {}) {
  const S = M.strahl, [ox, oy] = POS.spiegel, ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, pt = (d, w) => `${f(ox + ux * d + nx * w)} ${f(oy + uy * d + ny * w)}`;
  let s = '';
  S.lagen.forEach(([k, a], j) => { const w0 = S.start * k, w1 = S.ende * k * wf, l = len + (1 - k) * 18; s += `<path d="M${pt(20, w0)}C${pt(l * .4, w0 + (w1 - w0) * .45)} ${pt(l * .75, w1)} ${pt(l, w1)}C${pt(l + 30 * k, w1)} ${pt(l + 30 * k, -w1)} ${pt(l, -w1)}C${pt(l * .75, -w1)} ${pt(l * .4, -(w0 + (w1 - w0) * .45))} ${pt(20, -w0)}Q${pt(8, 0)} ${pt(20, w0)}Z" fill="${j < 3 ? S.farbeAussen : S.farbe}" opacity="${f(a * af * 100) / 100}"/>`; });
  const ex = ox + ux * len, ey = oy + uy * len;
  for (let j = 0; j < 7; j++) { const k = 1 - j * .12; s += E(ex, ey, S.endfleck.rx * k * wf, S.endfleck.ry * k * wf, S.farbeAussen, 0, { opacity: f(S.endfleck.alpha / 7 * af * 1.3 * 100) / 100 }); }
  for (let i = 0; i < S.staub.anzahl; i++) {
    const p = (i * .618 + t * S.staub.tempoPxS / len) % 1, d = 26 + p * (len - 20), w = (S.start + (S.ende * wf - S.start) * p) * (((i * .377) % 1) * 1.9 - .95), r = S.staub.r[0] + ((i * .271) % 1) * (S.staub.r[1] - S.staub.r[0]);
    const [x, y] = pt(d, w).split(' ').map(Number);
    s += E(x, y, r, r, '#ffffff', 0, { opacity: f((S.staub.alpha[0] + ((i * .53) % 1) * (S.staub.alpha[1] - S.staub.alpha[0])) * Math.min(1, Math.sin(p * 3.14) * 2) * 10) / 10 });
  }
  return s;
}
export const statuen = (wach) => STAT.map(([x, y], i) => put(`zuschauer-${i + 1}${wach === i ? '-wach' : ''}`, x, y, SK)).join('');
export function effekte() {
  let s = put('mondschein', ...POS.mond);
  for (const [x, y] of POS.sternbild) s += put('stern', x, y, .7);
  POS.funkel.forEach(([x, y], i) => s += put('funkel', x, y, [1, .7, .85][i % 3]));
  for (const [x, y, k] of POS.nebel) s += put('nebel', x, y, k);
  for (const [x, y, k] of POS.flamme) s += put('flamme', x, y, k);
  s += put('dampf', ...POS.dampf[0]) + put('kringel', ...POS.kringel[0]) + put('kringel', POS.kringel[1][0], POS.kringel[1][1], .6) + put('rauch', POS.rauch[0][0] + 4, POS.rauch[0][1] - 18) + put('motte', POS.motte[0][0] + 16, POS.motte[0][1]) + put('motte', POS.motte[1][0] - 14, POS.motte[1][1], .8) + put('schnuppe', POS.schnuppe[1][0] + 80, POS.schnuppe[1][1] + 30) + put('nabelring', ...POS.nabel);
  return s;
}
export const welle = (bis = 7, op = 1) => Array.from({ length: 8 }, (_, k) => put(`welle-${k}`, 0, 0, 1, f(op * (.35 + .65 * (1 - Math.abs(k - bis) / 8)) * 100) / 100)).join('');
export const laderinge = (p) => { const [x, y] = POS.spiegel, a = -1.5708 + p * 6.283, r = M.laden.ringR; return E(x, y, r, r, 'none', 0, { stroke: M.laden.spur, 'stroke-width': 6 }) + L(`M${x} ${y - r}A${r} ${r} 0 ${p > .5 ? 1 : 0} 1 ${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}`, M.laden.farbe, M.laden.breite); };
export const ringe = (ohne) => STAT.map(([x, y], i) => i === ohne ? '' : put('ring', x, y, SK)).join('');
export function compose({ aktiv = 1, wach = aktiv, sweep = null, vision = 0, under = '', units = '', grid = false, over = '', wave = null, strahl = true, t = .3 } = {}) {
  let o = SCENE;
  if (wave) o += welle(...wave);
  o += statuen(wach);
  if (strahl) { const [a, l] = sweep || zielPol(aktiv); o += beam(a, l, { wf: sweep ? M.schwenk.breite : 1, af: sweep ? M.schwenk.deckkraft : 1, t }); }
  if (wach >= 0) o += put('sternhell', ...POS.sternbild[wach], .8);
  if (wave) o += put('aufgang', ...POS.ziel[aktiv], 1, .9);
  o += leben(A, 2.2, false, FIG, !!units) + under + units + effekte() + leben(A, 2.2, true, FIG, !!units) + over;
  if (vision) o += put(`bild-${aktiv + 1}`, ...POS.vision, 1, vision);
  if (grid) { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; o += `<path d="${d}" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="1"/>`; }
  return wrap(o);
}
export const view = (W, H) => { const k = H / 660, w = W / k; return { clip: [450 - w / 2, 0, w, 660], scale: k }; };
