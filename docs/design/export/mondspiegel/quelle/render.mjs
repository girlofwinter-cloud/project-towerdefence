// Zusammensetzen: Szene + Zustaende (Zuschauer, Strahl, Schattenbild, Effekte) und PNGs
import fs from 'fs';
import { SCENE, FIG, POS, MOTION, BILDER } from './gen.mjs';
import { wrap, f, E, L } from './lib.mjs';
const D = new URL('../', import.meta.url).pathname;
const WT = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
export const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
export const put = (n, x, y, tf = '', op = 1) => `<g transform="translate(${x} ${y})${tf}"${op < 1 ? ` opacity="${op}"` : ''}>${FIG[n]}</g>`;
const S = MOTION.strahl;
export const zielPol = (i) => { const dx = POS.ziel[i][0] - POS.spiegel[0], dy = POS.ziel[i][1] - POS.spiegel[1]; return [Math.atan2(dy, dx), Math.hypot(dx, dy)]; };
// Strahl als einfache Flaechen (so auch im Canvas nachbaubar)
export function beam(ang, len, { wf = 1, af = 1, t = 0.3 } = {}) {
  const [ox, oy] = POS.spiegel, ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
  const pt = (d, w) => `${f(ox + ux * d + nx * w)} ${f(oy + uy * d + ny * w)}`;
  const w0 = S.halbBreiteStart, w1 = S.halbBreiteEnde * wf;
  const shape = (k) => `M${pt(20, w0 * k)}L${pt(len, w1 * k)}Q${pt(len + 34 * k, 0)} ${pt(len, -w1 * k)}L${pt(20, -w0 * k)}Z`;
  let s = S.lagen.map(([k, a]) => `<path d="${shape(k)}" fill="${S.farbe}" opacity="${f(a * af * 100) / 100}"/>`).join('');
  for (const k of [1, -1]) s += L(`M${pt(22, w0 * k)}L${pt(len, w1 * k)}`, S.farbe, S.rand.breite, { opacity: S.rand.alpha });
  s += E(ox + ux * len, oy + uy * len, S.endfleck.rx * wf, S.endfleck.ry * wf, S.farbe, 0, { opacity: S.endfleck.alpha });
  for (let i = 0; i < S.staub.anzahl; i++) {
    const p = ((i * 0.618 + t * S.staub.tempoPxS / len) % 1), d = 26 + p * (len - 26), w = (w0 + (w1 - w0) * p) * (((i * 0.377) % 1) * 1.7 - 0.85);
    const r = S.staub.r[0] + ((i * 0.271) % 1) * (S.staub.r[1] - S.staub.r[0]);
    const [x, y] = pt(d, w).split(' ').map(Number);
    s += E(x, y, r, r, '#ffffff', 0, { opacity: f((S.staub.alpha[0] + ((i * 0.53) % 1) * (S.staub.alpha[1] - S.staub.alpha[0])) * Math.sin(p * 3.1) * 10) / 10 });
  }
  return s;
}
export function bild(i, a = MOTION.bild.alpha, ang, len) {
  const [g, l] = zielPol(i); const A = ang ?? g, L_ = len ?? l, q = MOTION.bild.anteilAufStrahl;
  const x = POS.spiegel[0] + Math.cos(A) * L_ * q, y = POS.spiegel[1] + Math.sin(A) * L_ * q;
  return put(`bild-${i + 1}`, f(x), f(y), ` scale(${MOTION.bild.skala})`, a);
}
export const statues = (wach) => POS.zuschauer.map(([x, y], i) => put(`zuschauer-${i + 1}${wach === i ? '-wach' : ''}`, x, y)).join('');
export function effects(t = 0.3) {
  let s = put('theatermond', ...POS.theatermond);
  POS.flamme.forEach(([x, y, k], i) => s += put('flamme', x, y, ` scale(${f(k * (0.95 + 0.12 * ((i * 7) % 3) / 2))})`));
  for (const [x, y] of POS.stern) s += put('stern', x, y, ' scale(.8)');
  POS.glanz.slice(0, 1).forEach(([x, y]) => s += put('glanz', x, y, ' scale(.7)'));
  for (const [x, y] of POS.kringel) s += put('kringel', x, y, '', .8);
  for (const [x, y] of POS.motte) s += put('motte', x + 9, y - 6);
  for (const [x, y] of POS.nebel) s += put('nebel', x, y);
  s += put('schnuppe', ...POS.schnuppe[1]) + put('rauch', POS.rauch[0][0], POS.rauch[0][1] - 24) + put('zzz', POS.zzz[0][0] + 6, POS.zzz[0][1] - 10);
  for (let i = 0; i < 46; i++) s += E(-200 + (i * 397) % 1300, (i * 211) % 640, 0.8 + (i % 3) * 0.45, 0.8 + (i % 3) * 0.45, '#dfe8ff', 0, { opacity: f(0.25 + (i % 5) * 0.1) });
  return s;
}
export function compose({ aktiv = 2, wach = aktiv, strahl = true, schatten = null, under = '', units = '', grid = false, sweep = null, t = 0.3 } = {}) {
  let o = SCENE + statues(wach);
  if (strahl) { const [a, l] = sweep || zielPol(aktiv); o += beam(a, l, { wf: sweep ? S.schwenkBreiteFaktor : 1, t }); }
  if (schatten !== null) o += bild(aktiv, schatten);
  o += under + units + effects(t);
  if (grid) { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; o += `<path d="${d}" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="1"/>`; }
  return wrap(o);
}
export const view = (W, H) => { const k = H / 660, w = W / k; return { clip: [450 - w / 2, 0, w, 660], scale: k }; };
export async function shots(jobs) {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || [-340, -10, 1580, 680], sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="-340 -10 1580 680" width="1580" height="680"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await b.close();
}
if (process.argv[1]?.endsWith('render.mjs')) {
  const V = D + 'vorschau/';
  await shots([
    { svg: compose({ aktiv: 1, schatten: .55 }), out: V + 'voll.png' },
    { svg: compose({ aktiv: 1, schatten: .55 }), out: D + 'vorschau-1280.png', ...view(1280, 800) },
    { svg: compose({ aktiv: 2 }), out: D + 'vorschau-844.png', ...view(844, 390) },
    { svg: compose({ aktiv: 2 }), out: V + 'v1920.png', ...view(1920, 1080) },
    { svg: compose({ aktiv: 4 }), out: V + 'v2560.png', ...view(2560, 1440) },
  ]);
}
