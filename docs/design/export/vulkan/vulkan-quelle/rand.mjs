// Außenrand des Vulkans (Rahmen-px): Nordwand mit Lavafall, Aschenöde links mit Fackel-Tor, Felsen unten,
// rechts der Feuerberg mit dem Drachenhort-Tor (Weg endet im Tor), Goldspur und Glutsee.
import { C, INK, f, rng, P, anim, blob, brocken, baum, kristall, muenzen, gem, kiste, tuft, prop, sparkle, rpoly, at } from './lib.mjs';
import { edgesN } from './boden.mjs';
import { poly } from './lib.mjs';

const wallBottom = (x) => 40 + 4 * Math.sin(x * 0.045) + 3 * Math.sin(x * 0.13 + 1);
// Nordwand: Felsband über dem oberen Feldrand (Fuß y 36..46), Lücke für den Lavafall bei x 590
function nordwand(S) {
  const r = rng(31);
  for (const [x0, x1] of [[-700, 566], [614, 1000]]) {
    const top = -80; let d = `M${x0} ${top} L${x1} ${top} L${x1} ${f(wallBottom(x1))}`;
    for (let x = x1; x >= x0; x -= 12) d += `L${x} ${f(wallBottom(x) + (r() - 0.5) * 3)}`;
    d += 'Z';
    S.path(d, C.rockD, { sw: 3 });
  }
  // Felsrippen und Lichtkanten
  for (let x = -690; x < 960; x += 14 + r() * 22) {
    if (x > 556 && x < 626) continue;
    const y0 = -10 - r() * 20, h = wallBottom(x) - y0 - 5;
    S.path(`M${f(x)} ${f(y0)} q${f((r() - 0.5) * 6)} ${f(h / 2)} ${f((r() - 0.5) * 4)} ${f(h)}`, null, { stroke: r() < 0.5 ? C.rockDD : C.rockL, sw: 1.8 + r() * 1.4, op: 0.5 });
  }
  for (let x = -700; x < 960; x += 60 + r() * 80) { if (x > 520 && x < 650) continue; S.ell(x, wallBottom(x) - 4, 30 + r() * 26, 4.6, C.rockD, { stroke: null, op: 0.55 }); }
  // Felsbrocken am Wandfuß
  for (let x = -660; x < 960; x += 54 + r() * 70) { if (x > 540 && x < 640) continue; brocken(S, x, wallBottom(x) + 5, 9 + r() * 8, 7 + r() * 5, Math.round(x) + 300); }
}
export function wasserfall(S) {
  // Lavafall in der Lücke: Fluss (unter der Wand gezeichnet) fällt von oben; Schaumkrone und Spritzer am Fuß
  S.path(`M566 -20 L566 ${f(wallBottom(566))} Q590 ${f(wallBottom(590) + 8)} 614 ${f(wallBottom(614))} L614 -20 Z`, null, { stroke: INK, sw: 3 });
  for (const x of [578, 590, 602]) S.path(`M${x} -6 Q${x + 2} 18 ${x - 1} 40`, null, { stroke: C.lvH, sw: 2, op: 0.55 });
  S.ell(590, 46, 22, 5, C.lvC, { op: 0.9 }); S.ell(590, 47, 14, 3, C.lvH, { op: 0.95 });
  for (const [x, y, r] of [[572, 42, 2.4], [607, 43, 2.2], [598, 38, 1.6], [581, 40, 1.6]]) S.circ(x, y, r, C.lvH, { stroke: C.lvD, sw: 0.9 });
  // Felsbrocken beidseits des Falls
  brocken(S, 556, 44, 10, 8, 331); brocken(S, 626, 44, 10, 8, 332);
}

// Rand hinten (nach dem Weg, vor der Lava): Feuerberg mit Tor, Glutsee, Boden-Details
export function hinten(S, cl) {
  nordwand(S);
  feuerberg(S);
  glutsee(S);
  strom(S);
}
// Lavastrom vom Krater die rechte Flanke hinab in den Glutsee (nur Rand, x > 850, berührt keine Feldkachel)
export const stromCl = () => rpoly([[990, 30], [1014, 74], [978, 124], [1010, 178], [1040, 232], [1008, 292], [976, 342], [1008, 392], [974, 442], [944, 484], [950, 530], [952, 566]], 20, 5);
// Breite entlang des Stroms: schmal am Krater, wechselnd, zum See hin Delta
const stromW = (s, L) => 3.2 + 1.6 * Math.sin(s * 0.032) + 1.1 * Math.sin(s * 0.09 + 1);
const stromBand = (pts, ex, L = pts[pts.length - 1].s) => { const A = [], B = []; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], tl = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / tl, ny = (b.x - a.x) / tl, w = Math.max(0.8, stromW(pts[i].s, L) + ex); A.push([pts[i].x + nx * w, pts[i].y + ny * w]); B.push([pts[i].x - nx * w, pts[i].y - ny * w]); } return poly(A, B); };
function feuerberg(S) {
  const by = 336;
  S.ell(1000, by + 6, 270, 12, C.shade);
  const body = `M868 ${by} L872 200 L874 150 C880 110 905 62 930 30 L938 22 Q970 12 1004 22 L1010 26 C1040 64 1100 120 1172 188 C1212 226 1252 262 1264 330 L1264 ${by + 36} Q1000 ${by + 50} 868 ${by} Z`;
  S.path(body, C.basalt, { sw: 3.4 });
  S.path(`M872 200 L874 150 C880 110 905 62 930 30 L938 22 L962 22 C940 70 918 120 914 160 L914 222 L872 226 Z`, C.basaltL, { stroke: null });
  S.path(`M1010 26 C1040 64 1100 120 1172 188 C1212 226 1252 262 1264 330 L1264 ${by + 20} L1190 ${by + 10} C1190 250 1120 150 1050 68 Z`, C.rockDD, { stroke: null, op: 0.7 });
  // Schichten, Rippen
  const r = rng(77);
  for (let i = 0; i < 9; i++) { const y = 70 + i * 28, x0 = 884 + i * 9 + r() * 14, x1 = 1000 + i * 24; S.path(`M${f(x0)} ${y} Q${f((x0 + x1) / 2)} ${f(y - 8 + r() * 6)} ${f(x1)} ${f(y + 4)}`, null, { stroke: C.rockDD, sw: 1.8, op: 0.6 }); }
  for (const [x, y, x2, y2] of [[944, 50, 930, 120], [980, 36, 976, 110], [1030, 56, 1050, 128], [1070, 92, 1100, 170], [1130, 150, 1160, 230]]) S.path(`M${x} ${y} Q${(x + x2) / 2 + 4} ${(y + y2) / 2} ${x2} ${y2}`, null, { stroke: C.rockL, sw: 1.8, op: 0.35 });
  // Krater
  const cx = 972, cy = 20;
  S.ell(cx, cy + 2, 40, 11, C.rock, { stroke: INK, sw: 3 });
  S.ell(cx, cy + 3.6, 34, 8.4, C.crust, { stroke: INK, sw: 2 });
  S.ell(cx, cy + 4.8, 29, 6.2, C.lvD, { stroke: null }); S.ell(cx - 1, cy + 5, 23, 4.8, C.lv, { stroke: null }); S.ell(cx - 2, cy + 5, 14, 3, C.lvC, { stroke: null }); S.ell(cx - 3, cy + 5, 6, 1.4, C.lvH, { stroke: null });
  S.path(`M${cx - 40} ${cy + 1} Q${cx - 33} ${cy - 6} ${cx - 20} ${cy - 7}`, null, { stroke: C.rockL, sw: 2.4, op: 0.8 });
  anim(S, 'rauch-faden', cx - 10, cy - 2, 'rise', { phase_s: 0.6, periode_s: 6, scale: 1.3 }); anim(S, 'rauch-faden', cx + 8, cy - 2, 'rise', { phase_s: 3.6, periode_s: 6, scale: 1.3 });
  S.lights.lava.push({ x: cx, y: cy + 5, r: 36, was: 'Krater Feuerberg' });
  // Tor: Drachenmaul im Fels, Weg läuft hinein
  const gx = 898;
  S.path(`M858 224 L858 170 Q858 128 ${gx} 128 Q938 128 938 170 L938 224 Z`, C.stone, { sw: 3.4 });
  S.path(`M858 224 L858 170 Q858 128 ${gx} 128 L${gx} 146 Q872 150 872 176 L872 224 Z`, C.stoneL, { stroke: null, op: 0.8 });
  S.path(`M${gx + 8} 130 Q938 130 938 170 L938 224 L924 224 L924 176 Q924 152 ${gx + 8} 146 Z`, C.stoneD, { stroke: null, op: 0.7 });
  for (let a = 0; a < 7; a++) { const t = Math.PI + (a / 6) * Math.PI, x = gx + Math.cos(t) * 38, y = 170 + Math.sin(t) * 42; S.path(`M${f(x)} ${f(y)} L${f(gx + Math.cos(t) * 32)} ${f(170 + Math.sin(t) * 36)}`, null, { stroke: C.stoneDD, sw: 1.4, op: 0.6 }); }
  S.path(`M872 224 L872 176 Q872 150 ${gx} 150 Q924 150 924 176 L924 224 Z`, '#1f100d', { sw: 2.8 });
  // Tunnelboden (Weg) und Schatzglanz im Berg
  S.path(`M872 190 L924 190 L924 212 L872 212 Z`, '#2a1814', { stroke: null });
  S.ell(906, 198, 22, 12, C.goldDD, { op: 0.35 }); S.ell(908, 198, 14, 8, C.gold, { op: 0.35 });
  muenzen(S, 908, 214, 15, 20);
  gem(S, 904, 204, 2.4); gem(S, 914, 207, 2, '#3fa0d8', '#9ee0ff');
  anim(S, 'gold-glanz', 906, 196, 'glitzer', { phase_s: 0.3, periode_s: 2.4 }); anim(S, 'gold-glanz', 916, 204, 'glitzer', { phase_s: 1.5, periode_s: 2.9 });
  S.lights.glanz.push({ x: 906, y: 200, r: 24, was: 'Drachenhort-Tor, Schatz im Berg' });
  // Zähne oben, Hörner
  for (let i = 0; i < 5; i++) { const x = 880 + i * 10; S.path(`M${x - 4} 152 L${x} ${160 + (i % 2) * 3} L${x + 4} 152 Z`, C.bone, { sw: 1.6 }); }
  S.path(`M862 140 Q850 124 856 104 Q866 118 874 130 Z`, C.bone, { sw: 2.4 }); S.path(`M934 140 Q946 124 940 104 Q930 118 922 130 Z`, C.bone, { sw: 2.4 });
  S.path(`M858 224 H938`, null, { stroke: INK, sw: 0 });
  // Steinschwelle
  S.path(`M852 226 Q898 232 944 226 L944 232 Q898 238 852 232 Z`, C.stoneD, { sw: 2.4 });
  // Geröll am Fuß
  brocken(S, 862, by + 8, 14, 11, 401); brocken(S, 1060, by + 14, 20, 14, 402); brocken(S, 1180, by + 20, 18, 13, 403); brocken(S, 950, by + 12, 9, 7, 404);
}
function strom(S) {
  const all = stromCl(), LL = all[all.length - 1].s, pts = all.filter((p) => p.y <= 522);
  // Rinne im Fels/Boden, Glühen, Krustenrand, Lava mit hellem Kern
  S.path(stromBand(pts, 6, LL), C.rockDD, { stroke: null, op: 0.4 });
  S.path(stromBand(pts, 4.6, LL), C.glow, { stroke: null, op: 0.1 });
  S.path(stromBand(pts, 2.6, LL), INK, { stroke: null }); S.path(stromBand(pts, 1.4, LL), C.plate, { stroke: null }); S.path(stromBand(pts, 0, LL), C.lvD, { stroke: null });
  S.path(stromBand(pts, -1.2, LL), C.lv, { stroke: null }); S.path(stromBand(pts, -2.6, LL), C.lvC, { stroke: null, op: 0.9 });
  // Einlauf: gleich breiter Flicken in Seefarben durchbricht Kruste und Steinring und geht in die Seefläche über (keine Spitze, kein Rand im See)
  const patch = all.filter((p) => p.y >= 470 && p.y <= 556), wE = 3.7;
  const cb = (w, ps) => { const A = [], B = []; ps.forEach((p, i) => { const a = ps[Math.max(0, i - 1)], b = ps[Math.min(ps.length - 1, i + 1)], tl = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / tl, ny = (b.x - a.x) / tl; A.push([p.x + nx * w, p.y + ny * w]); B.push([p.x - nx * w, p.y - ny * w]); }); return poly(A, B); };
  S.path(cb(wE + 0.4, patch.filter((p) => p.y <= 546)), C.lvD, { stroke: null }); S.path(cb(wE - 1.2, patch), C.lv, { stroke: null }); S.path(cb(wE - 2.6, patch.filter((p) => p.y <= 536)), C.lvC, { stroke: null, op: 0.9 });
  for (const [rx, ry, op] of [[14, 5.6, 0.7], [24, 9.4, 0.45], [35, 13.6, 0.25]]) S.ell(951, 556, rx, ry, 'none', { stroke: C.lvH, sw: 1.4, op });
  // Seitenarme (dünn, enden in kleinen Lachen)
  for (const [i0, dx, dy, dx2, dy2] of [[34, 44, 22, 18, 40], [72, 34, 16, 18, 34]]) {
    const p0 = pts[Math.min(i0, pts.length - 1)], arm = rpoly([[p0.x, p0.y], [p0.x + dx, p0.y + dy], [p0.x + dx + dx2, p0.y + dy + dy2]], 12, 5);
    const band = (w) => { const A = [], B = []; arm.forEach((p, i) => { const a = arm[Math.max(0, i - 1)], b = arm[Math.min(arm.length - 1, i + 1)], tl = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / tl, ny = (b.x - a.x) / tl, ww = Math.max(0.5, w * (1 - 0.6 * i / arm.length)); A.push([p.x + nx * ww, p.y + ny * ww]); B.push([p.x - nx * ww, p.y - ny * ww]); }); return poly(A, B); };
    S.path(band(4.4), INK, { stroke: null }); S.path(band(3.2), C.plate, { stroke: null }); S.path(band(2), C.lv, { stroke: null }); S.path(band(0.9), C.lvC, { stroke: null });
    const e = arm[arm.length - 1]; S.ell(e.x, e.y, 5, 3.4, INK); S.ell(e.x, e.y, 3.6, 2.2, C.lv); S.ell(e.x, e.y, 1.8, 1, C.lvC);
  }
  // Krustenplatten, Blasen, Spritzer entlang des Stroms
  const rr = rng(19);
  for (let s = 18; s < LL - 50; s += 20 + rr() * 22) {
    const p = at(all, s), q = rr();
    if (p.y > 505) continue;
    const sd = rr() < 0.5 ? -1 : 1, a2 = p.ang + Math.PI / 2, off = stromW(s, LL) + 3.2 + rr() * 2;
    const qx = p.x + Math.cos(a2) * off * sd, qy = p.y + Math.sin(a2) * off * sd;
    if (q < 0.6) S.path(blob(qx, qy, 2.2 + rr() * 1.4, 1.3 + rr() * 0.6, Math.round(s), 6, 0.2), C.plate, { sw: 1 });
    else S.circ(qx, qy, 1.2 + rr() * 0.8, C.lv, { stroke: INK, sw: 0.8 });
  }
}
function glutsee(S) {
  // Hindernis-See im Feld rechts unten ([18..19,11], [17..19,12..13]); keine Spiel-Lava. Ruhiger als der Fluss, mit Steinring und Goldglanz am Ufer.
  const cx = 852, cy = 576, rx = 128, ry = 68;
  S.path(blob(cx, cy, rx + 36, ry + 30, 41, 12, 0.05), C.glow, { stroke: null, op: 0.08 });
  S.path(blob(cx, cy, rx + 18, ry + 14, 41, 12, 0.05), C.glow, { stroke: null, op: 0.1 });
  S.path(blob(cx, cy, rx + 3, ry + 3, 41, 12, 0.05), C.plate, { sw: 3 });
  S.path(blob(cx, cy, rx - 4, ry - 4, 41, 12, 0.05), C.lvD, { stroke: null });
  S.path(blob(cx, cy, rx - 10, ry - 9, 41, 12, 0.05), C.lv, { stroke: null });
  S.path(blob(cx + 4, cy - 2, rx * 0.72, ry * 0.62, 42, 11, 0.1), C.lvC, { stroke: null, op: 0.9 });
  S.path(blob(cx + 10, cy - 4, rx * 0.38, ry * 0.3, 43, 9, 0.14), C.lvH, { stroke: null, op: 0.85 });
  const r = rng(61);
  for (const [x, y, w, h] of [[800, 560, 11, 5], [880, 590, 13, 5.4], [850, 548, 8, 4], [826, 600, 9, 4.4]]) S.path(blob(x, y, w, h, Math.round(x), 7, 0.2), C.plate, { sw: 1.6 });
  for (let i = 0; i < 6; i++) S.circ(780 + r() * 150, 545 + r() * 55, 1.8 + r() * 1.6, C.lvH, { stroke: C.lvD, sw: 1.1 });
  // Steinring am Ufer (unterscheidet den See von der Spiel-Lava)
  for (let a = 0; a < 26; a++) {
    const t = (a / 26) * Math.PI * 2, x = cx + Math.cos(t) * (rx + 4), y = cy + Math.sin(t) * (ry + 5);
    if (x < 745 || (y > 625) || Math.hypot(x - 950, y - 528) < 34) continue;
    brocken(S, x, y + 3, 7 + (a % 3) * 2, 5 + (a % 2) * 2, 700 + a, C.rock, C.rockL, C.rockD);
  }
  for (const ph of [0, 1, 2]) anim(S, 'glut-ring', 951, 558, 'ringe', { phase_s: ph, periode_s: 3 });
  // Goldglanz am Ufer: Münzen, Funkeln
  for (const [x, y] of [[760, 506], [770, 516], [748, 524], [906, 506], [930, 530]]) S.ell(x, y, 2.8, 1.7, C.goldL, { stroke: C.goldDD, sw: 0.9 });
  anim(S, 'gold-glanz', 764, 512, 'glitzer', { phase_s: 0.7, periode_s: 3.1 }); anim(S, 'gold-glanz', 920, 516, 'glitzer', { phase_s: 1.9, periode_s: 2.7 });
  S.lights.lava.push({ x: cx, y: cy, r: 90, was: 'Glutsee (Hindernis-See)' });
}

// Rand vorn (nach den Hindernissen): linke Aschenöde, Fackel-Tor, unten Felsen, Goldspur
export function vorn(S, cl) {
  const r = rng(91);
  // --- links: Aschenöde ---
  for (const [x, y, s] of [[-40, 130, 1], [-104, 96, 1.1], [-20, 250, 0.92], [-96, 210, 1.05], [-130, 316, 1.0], [-50, 346, 0.9], [-126, 420, 0.95], [-28, 400, 0.78]]) { S.ell(x + 6, y + 1, 18 * s, 4.4 * s, C.shade); baum(S, x, y, s * 1.05); }
  for (const [x, y, w, h] of [[-92, 170, 18, 13], [-60, 290, 14, 10], [-120, 260, 20, 15], [-28, 330, 11, 8], [-80, 372, 13, 9], [-110, 150, 12, 9], [-18, 70, 14, 10], [-70, 40, 22, 16], [-130, 40, 16, 12], [-24, 452, 10, 7]]) brocken(S, x, y, w, h, Math.round(x * 3 + y));
  // Eingang: zwei geborstene Steinpfosten (Rest eines alten Tores)
  for (const [x, y, h] of [[-26, 478, 30], [-26, 544, 20]]) {
    S.ell(x + 3, y + 3, 15, 4, C.shade);
    S.path(`M${x - 8} ${y + 2} L${x - 6} ${y - h} L${x - 2} ${y - h - 5} L${x + 2} ${y - h + 2} L${x + 6} ${y - h - 3} L${x + 8} ${y + 2} Q${x} ${y + 6} ${x - 8} ${y + 2} Z`, C.stone, { sw: 2.6 });
    S.path(`M${x - 8} ${y + 2} L${x - 6} ${y - h} L${x - 2} ${y - h - 5} L${x - 2} ${y + 4} Z`, C.stoneL, { stroke: null, op: 0.8 });
    S.path(`M${x - 6} ${y - 12} H${x + 6}`, null, { stroke: C.stoneDD, sw: 1.2, op: 0.6 });
    brocken(S, x + 12, y + 4, 5, 4, Math.round(y), C.stone, C.stoneL, C.stoneD);
  }
  // Karren, umgekippt, Kohle verstreut
  S.ell(-88, 584, 30, 6, C.shade);
  S.path(`M-110 572 L-70 560 L-62 580 L-102 592 Z`, C.wood, { sw: 2.8 }); S.path(`M-106 576 L-72 566 M-102 584 L-68 573`, null, { stroke: C.woodD, sw: 1.4 });
  S.circ(-66, 586, 11, C.woodD, { stroke: INK, sw: 2.8 }); S.circ(-66, 586, 5, C.wood, { stroke: INK, sw: 1.8 }); S.path(`M-66 575 V597 M-77 586 H-55`, null, { stroke: INK, sw: 1.6 });
  S.path(`M-118 570 L-136 556`, null, { stroke: INK, sw: 4 }); S.path(`M-118 570 L-136 556`, null, { stroke: C.woodL, sw: 2 });
  for (const [x, y] of [[-48, 598], [-38, 604], [-56, 606], [-30, 596]]) S.ell(x, y, 3.6, 2.4, '#2f2322', { stroke: INK, sw: 1.2 });
  for (const [x, y] of [[-140, 500], [-120, 470], [-150, 566], [-100, 620]]) brocken(S, x, y, 11, 8, Math.round(-x + y));
  baum(S, -112, 520, 0.9); baum(S, -150, 436, 0.9); baum(S, -150, 610, 0.85);
  // --- unten ---
  for (let x = -330; x < 900; x += 42 + r() * 60) { if (x > 560 && x < 620) continue; if (x > 20 && x < 140) continue; const q = r(); if (q < 0.55) brocken(S, x, 628 + r() * 18, 9 + r() * 10, 7 + r() * 6, Math.round(x) + 500); else if (q < 0.8) baum(S, x, 654 + r() * 6, 0.46 + r() * 0.1); else tuft(S, x, 640 + r() * 16, 1, C.gDD); }
  for (let x = -330; x < 880; x += 260 + r() * 200) { if (x > 540 && x < 640) continue; S.add(prop('kristall', x, 650, 0.5)); }
  // --- unten rechts und rechts ---
  for (const [x, y, w, h] of [[884, 410, 16, 12], [920, 470, 12, 9], [1000, 560, 18, 13], [1000, 640, 14, 10], [1080, 600, 10, 8]]) brocken(S, x, y, w, h, Math.round(x + y));
  baum(S, 1030, 600, 0.85); baum(S, 1070, 520, 0.8); baum(S, 880, 456, 0.74);
  // Goldspur vom Tor: verstreute Münzen, Kisten, Becher
  drache(S);
  muenzen(S, 1130, 300, 22, 18); kiste(S, 952, 330, 0.8, true); kiste(S, 1118, 262, 0.8, false);
  for (const [x, y] of [[858, 196], [842, 190], [826, 186], [868, 188], [880, 232], [966, 230], [940, 250], [1100, 300], [930, 312], [850, 330]]) S.ell(x, y, 2.8, 1.7, C.goldL, { stroke: C.goldDD, sw: 0.9 });
  gem(S, 1116, 296, 2.6); gem(S, 1102, 308, 2.2, '#3fa0d8', '#9ee0ff'); gem(S, 876, 258, 2, '#4ac86a', '#b8ffc8');
  for (const [x, y, ph] of [[1126, 288, 0.2], [940, 312, 1.3], [1142, 296, 2.1], [1104, 322, 0.9]]) anim(S, 'gold-glanz', x, y, 'glitzer', { phase_s: ph, periode_s: 2.8 });
  S.lights.glanz.push({ x: 960, y: 300, r: 40, was: 'Goldhaufen am Tor' });
  // Funken über Lava (nur Positionen: Quelle für Glut-Funken)
  S.funken = [[590, 40], [590, 200], [550, 330], [590, 470], [590, 600], [231, 318], [428, 384], [751, 342], [972, 18], [330, 8], [1130, 540], [1010, 560]];
  for (const [x, y] of S.funken) for (let k = 0; k < 2; k++) anim(S, 'glut-funke', x + (k ? 6 : -5), y, 'funke', { phase_s: Math.round((x + y + k * 7) % 5 * 0.9 * 10) / 10, periode_s: 4 + (k ? 1 : 0) });
}

// Lebendiger Drache "Glimmer": liegt auf seinem Goldhaufen neben dem Tor (Rand, kein Bauplatz). Teile sind Figuren (figuren.mjs), hier nur Haufen und Schatten.
export const DRACHE = { koerper: [867, 298], kopf: [887, 284], schwanz: [837, 302], fluegel: [862, 282], mund: [947, 249] };
function drache(S) {
  muenzen(S, 868, 328, 58, 24);
  S.ell(870, 326, 46, 6, C.shade);
  anim(S, 'drache-schwanz', ...DRACHE.schwanz, 'schwanz', { phase_s: 0, periode_s: 3.4 });
  anim(S, 'drache-fluegel', ...DRACHE.fluegel, 'fluegel', { phase_s: 0.5, periode_s: 5 });
  anim(S, 'drache-koerper', ...DRACHE.koerper, 'atmen', { phase_s: 0, periode_s: 3.6 });
  anim(S, 'drache-kopf', ...DRACHE.kopf, 'kopf', { phase_s: 0, periode_s: 10 });
  anim(S, 'feuer-stoss', ...DRACHE.mund, 'feuerstoss', { phase_s: 0, periode_s: 10, rot: -80, scale: 0.8 });
  anim(S, 'rauch-puff', 942, 245, 'puff', { phase_s: 0, periode_s: 10 });
  anim(S, 'rauch-puff', 942, 245, 'puff', { phase_s: 4.5, periode_s: 10, scale: 0.8 });
  S.lights.feuer = [{ x: 947, y: 249, r: 20, was: 'Mund des Drachen, nur waehrend des Feuerstosses (Klasse feuerstoss)' }];
}
