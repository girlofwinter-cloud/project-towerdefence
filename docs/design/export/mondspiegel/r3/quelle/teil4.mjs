// Teil 4: Orchestra, Mondlicht, Quellschein, Glitzerbahnen, Nebel, Vordergrund
import { P, L, E, Ci, f, R, blob, smooth, star, K } from './lib.mjs';
import { MX, MY, bogen, rx, ry } from './teil1.mjs';
import { distToPath } from './weg.mjs';
import { PD } from './teil2.mjs';
// weicher Fleck: viele duenne Lagen, keine sichtbare Kante
export const weich = (x, y, a, b, c, op, n = 7) => Array.from({ length: n }, (_, i) => { const k = 1 - i * .12; return E(x, y, a * k, b * k, c, 0, { opacity: f(op / n * 1.5 * 100) / 100 }); }).join('');
export function orchestra() {
  // gepflasterter Quellplatz wie auf der Weltkarte + Buehnenkante unten
  let o = '';
  for (const [a, b, c, s] of [[104, 64, '#b9a582', 2.2], [78, 49, '#c9b692', 1.6]]) o += E(450, 530, a, b, c, 0, { opacity: .55 }) + E(450, 530, a, b, 'none', 0, { stroke: '#e9dbbb', 'stroke-width': s, opacity: .7 });
  for (let w = 8; w < 360; w += 22) { const t = w * Math.PI / 180; o += L(`M${f(450 + Math.cos(t) * 79)} ${f(530 + Math.sin(t) * 49.5)}L${f(450 + Math.cos(t) * 103)} ${f(530 + Math.sin(t) * 63)}`, '#7a6452', 1.5, { opacity: .5 }); }
  return o;
}
export function randfels() {
  let o = '';
  for (const [x, y, w, h] of [[-290, 500, 220, 150], [-110, 652, 96, 58], [1200, 460, 230, 164], [1056, 636, 130, 70]]) {
    o += E(x + w * .25, y + 2, w * .55, 14, '#2f3550', 0, { opacity: .3 });
    o += P(`M${x - w / 2} ${y}C${x - w * .34} ${y - h * .3} ${x - w * .2} ${y - h} ${x - 2} ${y - h}C${x + w * .2} ${y - h} ${x + w * .3} ${y - h * .35} ${x + w / 2} ${y - 2}Q${x} ${y + 10} ${x - w / 2} ${y}Z`, '#918980', 3) + P(`M${x + 2} ${y - h + 3}C${x + w * .18} ${y - h + 5} ${x + w * .28} ${y - h * .35} ${x + w * .47} ${y - 3}L${x + w * .12} ${y + 2}C${x + w * .2} ${y - h * .45} ${x + w * .1} ${y - h * .72} ${x + 2} ${y - h + 3}Z`, '#646370') + P(`M${x - w * .16} ${y - h * .72}C${x - w * .1} ${y - h * .97} ${x - w * .04} ${y - h + 2} ${x} ${y - h + 3}C${x - w * .08} ${y - h * .75} ${x - w * .14} ${y - h * .45} ${x - w * .3} ${y - h * .18}Z`, '#c2b7a0');
  }
  return o;
}
export function vordergrund() {
  // Abbruchkante unten: helle Lippe, Felswand, darunter Nebelmeer
  const kante = []; for (let x = -350; x <= 1250; x += 55) kante.push([x, 636 + R(-6, 8) + (x > 120 && x < 780 ? 6 : -4)]);
  const d = smooth(kante, false);
  let o = P(d + 'V690H-350Z', '#5d5862', 3);
  for (let x = -330; x < 1240; x += R(34, 70)) o += P(`M${f(x)} ${f(646 + R(-2, 6))}l${f(R(8, 20))} 4l-4 30h-12Z`, '#76707a', 0, { opacity: .8 });
  o += L(d, '#e9dbbb', 5, { opacity: .9 }) + L(smooth(kante.map(([x, y]) => [x, y - 9]), false), '#6c5c4e', 1.6, { opacity: .45 });
  return o;
}
export function licht() {
  let o = '';
  // Mondlicht: warm-creme von oben links
  o += weich(250, 210, 300, 170, '#ffdc98', .26) + weich(130, 380, 200, 140, '#ffdc98', .2) + weich(560, 130, 220, 80, '#f4eed2', .13) + weich(420, 330, 240, 130, '#fff0c8', .08);
  // kuehle Gegenseite
  o += weich(880, 580, 330, 230, '#1f3558', .3, 9) + weich(-60, 630, 300, 160, '#1f3558', .28, 9) + weich(1100, 330, 250, 220, '#1f3558', .3, 9);
  // Quellschein
  o += weich(450, 525, 190, 130, '#64dcd0', .2, 9) + weich(450, 505, 90, 70, '#c8fff0', .2);
  for (const [k, op] of [[0, .6], [1, .42], [2, .24]]) o += L(bogen(k, 2), '#a8f4e4', 3, { opacity: op });
  return o;
}
// Glitzern in Bahnen: vom Stern zum Zuschauer
export const BAHNEN = [[[118, 62], [66, 200], [78, 370]], [[232, 24], [206, 48], [176, 66]], [[392, 38], [428, 80], [448, 122]], [[604, 20], [690, 36], [726, 62]], [[748, 46], [872, 180], [818, 372]]];
export const bez = ([a, b, c], t) => [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]];
export function glitzern() {
  let o = '';
  for (const B of BAHNEN) for (let i = 1; i < 22; i++) { const [x, y] = bez(B, i / 22 + R(-.02, .02)); const px = x + R(-10, 10), py = y + R(-7, 7); if (distToPath(PD.cl, px, py) < 24) continue; o += i % 4 === 0 ? star(px, py, R(4, 6.5), '#fff6c8', R(.6, .9)) : Ci(px, py, R(.8, 1.7), i % 3 ? '#fff6d8' : '#a8f4e4', 0, { opacity: f(R(.4, .85)) }); }
  for (const [cx, cy] of [[300, 270], [620, 320], [130, 140], [560, 560], [360, 590], [690, 120], [880, 420], [-60, 380], [960, 220]]) for (let i = 0; i < 5; i++) { const x = cx + R(-30, 30), y = cy + R(-18, 18); if (distToPath(PD.cl, x, y) < 24) continue; o += i === 0 ? star(x, y, 5, '#fff6d8', .75) : Ci(x, y, R(.7, 1.5), '#fff6d8', 0, { opacity: f(R(.3, .75)) }); }
  return o;
}
// Nebelschwaden: lange weiche Linsen
export function schwade(x, y, w, h, op = .3, c = '#cfe4e0') {
  let o = '';
  for (let i = 0; i < 9; i++) { const u = (i * .618 + .1) % 1 - .5, q = 1 - Math.abs(u) * 1.3, X = x + u * w * .55, Y = y + Math.sin(i * 2.4) * h * .08; for (const k of [1, .8, .6]) o += E(X, Y, w * .27 * (q * .5 + .5) * k, h * .42 * (q * .5 + .5) * k, c, 0, { opacity: f(op * .055 * 1000) / 1000 }); }
  return o;
}
export function nebelUnten() {
  let o = '';
  for (const [x, y, w, h, op] of [[-190, 420, 280, 46, .5], [1100, 470, 300, 46, .5], [-60, 560, 260, 34, .35], [930, 590, 300, 36, .35], [-200, 662, 380, 44, .8], [60, 676, 420, 40, .6], [420, 672, 380, 34, .45], [760, 668, 400, 44, .7], [1080, 656, 380, 50, .85], [-240, 250, 340, 40, .45], [1130, 262, 340, 36, .45], [40, 108, 280, 30, .4], [860, 116, 300, 30, .4]]) o += schwade(x, y, w, h, op);
  return o;
}
