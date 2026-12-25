// Teil 2: Erdweg, Quellbecken mit Mondspiegel, Mosaikreste, Kiesel und Kraut
import { P, L, E, Ci, f, R, blob, smooth, halo, star, K } from './lib.mjs';
import { pathData, distToPath } from './weg.mjs';
import { glyph } from './teil3.mjs';
export const PD = pathData();
export function weg() {
  let o = P(PD.groove, '#3b2620') + P(PD.edge, '#52362a') + P(PD.earth, '#6b4533') + P(PD.mid, '#80583f');
  const cl = PD.cl;
  for (let i = 0; i < 230; i++) {
    const k = Math.floor(R(0, cl.length - 1)), p = cl[k], n = PD.nrm[k], off = R(-11, 11), x = p[0] + n[0] * off, y = p[1] + n[1] * off, q = R(0, 1);
    if (q < .5) o += E(x, y, R(1.4, 2.8), R(1, 1.8), i % 2 ? '#b08a68' : '#4d3226', 0, { opacity: .8 });
    else if (q < .75) o += L(`M${f(x - 5)} ${f(y)}q5 -2.4 10 0`, '#a67c5c', 1.8, { opacity: .6 });
    else o += E(x, y, R(3, 5), R(1.6, 2.6), '#3b2620', 0, { opacity: .25 });
  }
  // Mondsaum: Kanten, die das Licht trifft
  for (let k = 3; k < cl.length - 3; k += 7) { const p = cl[k], n = PD.nrm[k], s = (n[0] + n[1] * 1.3) > 0 ? 1 : -1, x = p[0] + n[0] * 19.5 * s, y = p[1] + n[1] * 19.5 * s; if (Math.abs(n[0] + n[1]) < .2) continue; o += E(x, y, 2.6, 1.6, '#f3ead0', 0, { opacity: f(R(.35, .75)) }); }
  return o;
}
// Quelle wie auf der Weltkarte: runde Creme-Fassung, tuerkises Wasser, goldenes Siegel
export function quelle() {
  let o = E(456, 560, 68, 16, '#2f3550', 0, { opacity: .32 });
  o += E(450, 526, 47, 38, '#c7ad88', 3.2) + E(450, 521, 47, 36, '#f3e6c6', 3) + E(450, 522, 38, 28, '#3f686c', 2.6) + E(450, 525, 34, 23, '#4aa6a2', 0) + E(450, 528, 28, 17, '#64dcd0', 0) + E(445, 531, 15, 7, '#e9f7df', 0, { opacity: .85 });
  for (let a = 20; a < 360; a += 36) { const t = a * Math.PI / 180; o += L(`M${f(450 + Math.cos(t) * 39)} ${f(521 + Math.sin(t) * 29)}L${f(450 + Math.cos(t) * 46.5)} ${f(521 + Math.sin(t) * 35.5)}`, '#8f8076', 1.8); }
  // zwei Steinhoerner und Spiegelscheibe
  for (const s of [-1, 1]) o += P(`M${450 + s * 34} 512C${450 + s * 42} 488 ${450 + s * 36} 456 ${450 + s * 20} 440C${450 + s * 25} 458 ${450 + s * 25} 484 ${450 + s * 18} 506Z`, s < 0 ? '#e9dcbd' : '#bfa986', 2.8) + L(`M${450 + s * 31} 500C${450 + s * 36} 482 ${450 + s * 32} 462 ${450 + s * 24} 450`, '#fbf3dc', 2);
  o += P('M440 514L444 484H456L460 514Z', '#c7ad88', 2.6) + Ci(450, 462, 25, '#e3b552', 3) + Ci(450, 462, 18.5, '#cfeeea', 2.4) + P('M436 455A16 16 0 0 1 455 446Q440 452 436 455Z', '#ffffff') + P('M466 464A18 18 0 0 1 448 480Q464 474 466 464Z', '#8fc4c4');
  // tuerkiser Lichtbogen aus dem Wasser (Weltkarte)
  for (const s of [-1, 1]) o += L(`M${450 + s * 30} 524C${450 + s * 34} 470 ${450 + s * 22} 438 450 428`, '#64dcd0', 4.5, { opacity: .5 }) + L(`M${450 + s * 30} 524C${450 + s * 34} 470 ${450 + s * 22} 438 450 428`, '#e6fff6', 1.6, { opacity: .85 });
  o += halo(450, 426, 18, 18, '#a8f4e4', .14) + star(450, 426, 13, '#fff6a1') + Ci(437, 532, 3, '#ffffff') + Ci(465, 536, 2, '#ffffff');
  o += Ci(450, 566, 11, '#e3b552', 2.4) + Ci(450, 566, 7.4, '#3f686c', 1.4) + L('M445 567q3 -6 7 -3t-1 5q-3 1 -3 -2', '#fff6a1', 1.8);
  return o;
}
function mosaik(cx, cy, w, h, turn) {
  let o = '', g = 6.6, nx = Math.round(w / g), ny = Math.round(h / g); const c = Math.cos(turn), s = Math.sin(turn);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const u = (i + .5) / nx * 2 - 1, v = (j + .5) / ny * 2 - 1; if (Math.hypot(u, v) > 1.14 + R(0, .14) || R(0, 1) < .12) continue;
    const aus = i === 0 || j === 0 || i === nx - 1 || j === ny - 1, col = aus ? '#e9dcbd' : (i === 1 || j === 1 || i === nx - 2 || j === ny - 2) ? ((i + j) % 2 ? '#47696d' : '#cfa650') : Math.hypot(u, v) < .5 ? '#6fb8ae' : '#e9dcbd';
    const x = cx + (i * g - w / 2) * c - (j * g - h / 2) * s, y = cy + (i * g - w / 2) * s + (j * g - h / 2) * c, a = 2.7;
    o += P(`M${f(x - a * c + a * s)} ${f(y - a * s - a * c)}L${f(x + a * c + a * s)} ${f(y + a * s - a * c)}L${f(x + a * c - a * s)} ${f(y + a * s + a * c)}L${f(x - a * c - a * s)} ${f(y - a * s + a * c)}Z`, col, 0, { opacity: .62 });
  }
  return o;
}
export function boden(frei) {
  let o = mosaik(330, 130, 66, 48, -.14) + mosaik(636, 156, 70, 50, .18) + mosaik(372, 362, 58, 42, .08) + mosaik(652, 512, 62, 46, -.2) + mosaik(110, 436, 74, 52, .12);
  // Risse und Gesteinsstriche, Kiesel in Gruppen (nie auf dem Weg)
  for (const [cx, cy] of [[120, 130], [260, 250], [340, 170], [560, 120], [690, 260], [800, 130], [200, 370], [330, 450], [540, 380], [700, 440], [760, 600], [60, 540], [380, 590], [520, 590], [630, 330], [150, 600], [-180, 420], [-120, 560], [1000, 420], [1090, 560], [-250, 330], [1160, 330]]) {
    for (let i = 0; i < 6; i++) { const x = cx + R(-26, 26), y = cy + R(-12, 12); if (distToPath(PD.cl, x, y) < 27) continue; if (i < 2) o += L(`M${f(x)} ${f(y)}l${f(R(8, 15))} ${f(R(-3, 1))}l${f(R(4, 9))} ${f(R(2, 5))}`, '#6c5c4e', 1.7, { opacity: .7 }); else o += E(x, y, R(2, 4.4), R(1.5, 2.8), i % 2 ? '#c9b592' : '#8a7a66', 1) ; }
  }
  // karges Bergkraut (kahler Fels: nur wenige Buschel)
  for (const [x, y] of [[36, 180], [46, 188], [255, 140], [580, 250], [590, 258], [330, 262], [745, 590], [280, 600], [-60, 460], [-48, 470], [930, 470], [920, 600]]) { for (let i = -3; i <= 3; i++) o += L(`M${x + i * 2} ${y}q${f(i * .8)} -6 ${f(i * 2.4)} ${f(-R(9, 14) + Math.abs(i))}`, i % 2 ? '#56685c' : '#8b9a7e', 1.8); }
  return o;
}
