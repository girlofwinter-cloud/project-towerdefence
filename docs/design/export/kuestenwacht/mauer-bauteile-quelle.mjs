import { INK, C, rect, circ, ell, path, stroke, poly, line, shadow, f } from './lib2.mjs';
const DARK = '#3a2a3a';
const crenRow = (x1, x2, y, w = 9, h = 9, gap = 7, col = C.stA) => { let s = ''; for (let x = x1; x + w <= x2 + 0.1; x += w + gap) s += rect(x, y - h, w, h + 1, col, { sw: 1.9 }); return s; };

// ---- Mauern ----
// schlanke Sandstein-Stadtmauer in Draufsicht: niedrige Zinnenzähne auf beiden Kanten
const teethV = (xe, y1, y2, dir, col = C.stA) => { let s = ''; for (let y = y1 + 2; y + 6 <= y2 - 1; y += 11) s += rect(dir < 0 ? xe - 4.5 : xe, y, 4.5, 6, col, { sw: 2 }); return s; };
export function wallV(x, y1, y2) {
  const w = 16, len = y2 - y1, W = '#e6cfb4';
  let s = rect(x + 5, y1 + 4, w + 4, len, INK, { ns: 1, op: 0.2 });
  s += teethV(x, y1, y2, -1) + teethV(x + w, y1, y2, 1);
  s += rect(x, y1, w, len, W, { sw: 2.6 });
  s += rect(x + 1.3, y1 + 1.3, 4, len - 2.6, C.stA, { ns: 1, op: 0.8 }) + rect(x + w - 5.3, y1 + 1.3, 4, len - 2.6, C.stC, { ns: 1, op: 0.4 });
  for (let y = y1 + 12; y < y2 - 3; y += 14) s += stroke(`M${x + 1.5} ${y}H${x + w - 1.5}`, C.stLine, 1, { op: 0.3 });
  return s;
}
export function gateBlock(gy) {
  const x0 = 849, x1 = 881, hh = 22;
  let s = rect(x0 + 5, gy - hh + 4, x1 - x0 + 4, hh * 2, INK, { ns: 1, op: 0.2 });
  s += teethV(x0, gy - hh, gy + hh, -1) + teethV(x1, gy - hh, gy + hh, 1);
  s += rect(x0, gy - hh, x1 - x0, hh * 2, '#ead6bd', { sw: 2.6 }) + rect(x0 + 1.3, gy - hh + 1.3, 6, hh * 2 - 2.6, C.stA, { ns: 1, op: 0.7 }) + rect(x1 - 7.3, gy - hh + 1.3, 6, hh * 2 - 2.6, C.stC, { ns: 1, op: 0.4 });
  s += path(`M${x0} ${gy - 15}Q${x0 + 15} ${gy - 15} ${x0 + 15} ${gy}Q${x0 + 15} ${gy + 15} ${x0} ${gy + 15}Z`, DARK, { sw: 2.4 });
  for (let k = 0; k < 4; k++) s += stroke(`M${x0 + 1.5} ${gy - 10 + k * 6.6}H${x0 + 12}`, '#8a9298', 1.4);
  for (let k = 0; k < 3; k++) s += stroke(`M${x0 + 4 + k * 4} ${gy - 12}V${gy + 12}`, '#6f787e', 1.5);
  s += path(`M${x1} ${gy - 12}A7 12 0 0 1 ${x1} ${gy + 12}Z`, DARK, { sw: 2.2 });
  return s;
}
// waagrechte Mauer (x1..x2, Fußpunkt y, Höhe 24)
export function wallH(x1, x2, y, o = {}) {
  const h = o.h ?? 24;
  let s = shadow((x1 + x2) / 2 + 6, y + 3, (x2 - x1) / 2 + 4, 4);
  s += rect(x1, y - h, x2 - x1, h, C.stB, { sw: 2.6 }) + rect(x1 + 1, y - h + 1, x2 - x1 - 2, 7, C.stA, { ns: 1, op: 0.85 }) + rect(x1 + 1, y - 6, x2 - x1 - 2, 5, C.stC, { ns: 1, op: 0.6 });
  s += crenRow(x1 + 2, x2 - 8, y - h + 0.5);
  for (let x = x1 + 10; x < x2 - 6; x += 17) s += stroke(`M${x} ${y - h + 8}V${y - 3}`, C.stLine, 1, { op: 0.35 });
  if (o.arches) for (let x = o.arches[0]; x < o.arches[1] - 12; x += 22) s += path(`M${x} ${y - 2}V${y - 12}Q${x + 6} ${y - 20} ${x + 12} ${y - 12}V${y - 2}Z`, DARK, { sw: 1.6 });
  for (let x = x1 + 40; x < x2 - 20; x += 64) s += rect(x - 6, y - h - 2, 12, h + 6, C.stB, { sw: 2.2 }) + rect(x - 6, y - h - 2, 4.5, h + 6, C.stA, { ns: 1, op: 0.8 }) + poly([[x - 7, y - h - 2], [x, y - h - 9], [x + 7, y - h - 2]], C.stA, { sw: 1.8 });
  return s;
}
// ---- Türme (verschiedene Typen) ----
export function squareTower(x, y, w, h, o = {}) {
  let s = shadow(x + 5, y + 2, w * 0.8, 4);
  s += rect(x - w / 2, y - h, w, h, o.wall || C.stB, { sw: 2.6 }) + rect(x - w / 2 + 1, y - h + 1, w * 0.32, h - 2, C.stA, { ns: 1, op: 0.85 }) + rect(x + w * 0.2, y - h + 1, w * 0.3 - 1, h - 2, C.stC, { ns: 1, op: 0.75 });
  for (let yy = y - h + 12; yy < y - 4; yy += 13) s += stroke(`M${x - w / 2 + 2} ${yy}H${x + w / 2 - 2}`, C.stLine, 1.1, { op: 0.4 });
  for (let k = 0; k < (o.slits ?? 2); k++) s += rect(x - 2 + (k - ((o.slits ?? 2) - 1) / 2) * 11, y - h * 0.6 + k * 14, 4, 10, DARK, { sw: 1.3, rx: 1.6 }) + rect(x - 1.2 + (k - ((o.slits ?? 2) - 1) / 2) * 11, y - h * 0.6 + k * 14 + 2, 2.4, 5, C.win, { ns: 1 });
  if (o.roof === 'pyr') {
    s += poly([[x - w / 2 - 3, y - h], [x, y - h - (o.rh ?? w * 0.9)], [x + w / 2 + 3, y - h]], o.roofC || C.red, { sw: 2.6 }) + poly([[x - w / 2 - 3, y - h], [x, y - h - (o.rh ?? w * 0.9)], [x - w * 0.1, y - h]], o.roofL || '#d9604a', { ns: 1, op: 0.9 });
  } else {
    s += rect(x - w / 2 - 3, y - h - 4, w + 6, 6, C.stA, { sw: 2.2 }) + crenRow(x - w / 2 - 2, x + w / 2 + 2, y - h - 3.5, 7, 7, Math.max(4, (w + 4 - 21) / 2));
  }
  if (o.corners) for (const dx of [-w / 2 - 1, w / 2 + 1]) s += rect(dx + x - 5, y - h - 18, 10, 20, C.stB, { sw: 2.2 }) + poly([[dx + x - 6.5, y - h - 18], [dx + x, y - h - 28], [dx + x + 6.5, y - h - 18]], o.cornerRoof || C.slate, { sw: 2 });
  if (o.flag !== false) s += rect(x - 1.2, y - h - (o.roof === 'pyr' ? (o.rh ?? w * 0.9) : 6) - 15, 2.4, 16, C.woodB, { sw: 1.3 });
  return s;
}
export function bellTower(x, y) { // Glockenturm: schlank, Schallöffnung, Kupferdach
  let s = shadow(x + 4, y + 2, 16, 3.6);
  s += rect(x - 10, y - 66, 20, 66, '#f1dfc4', { sw: 2.4 }) + rect(x - 9, y - 65, 6, 64, C.stA, { ns: 1, op: 0.7 }) + rect(x + 3, y - 65, 6, 64, C.stC, { ns: 1, op: 0.6 });
  s += stroke(`M${x - 10} ${y - 40}H${x + 10}`, C.stLine, 1.2, { op: 0.6 }) + rect(x - 3, y - 30, 6, 12, DARK, { sw: 1.4, rx: 3 });
  s += path(`M${x - 6} ${y - 62}V${y - 78}Q${x} ${y - 86} ${x + 6} ${y - 78}V${y - 62}Z`, DARK, { sw: 2 }) + circ(x, y - 72, 3, C.gold, { sw: 1.2 });
  s += rect(x - 12, y - 66, 24, 5, C.stB, { sw: 2 }) + poly([[x - 13, y - 82], [x, y - 108], [x + 13, y - 82]], '#5f9a8a', { sw: 2.4 }) + poly([[x - 13, y - 82], [x, y - 108], [x - 3, y - 82]], '#8fc4b0', { ns: 1, op: 0.9 }) + stroke(`M${x} ${y - 108}V${y - 118}M${x - 3.4} ${y - 114}H${x + 3.4}`, INK, 2.2);
  return s;
}
export function watchTower(x, y) { // schlanker Wachturm mit offener Plattform und Laterne
  let s = shadow(x + 3, y + 2, 12, 3);
  s += path(`M${x - 8} ${y}L${x - 6} ${y - 52}H${x + 6}L${x + 8} ${y}Z`, '#e7cdb4', { sw: 2.4 }) + path(`M${x + 1} ${y}L${x + 2} ${y - 52}H${x + 6}L${x + 8} ${y}Z`, C.stC, { ns: 1, op: 0.7 });
  s += rect(x - 2, y - 36, 4, 9, DARK, { sw: 1.3, rx: 1.6 });
  s += poly([[x - 10, y - 52], [x + 10, y - 52], [x + 13, y - 57], [x - 13, y - 57]], C.woodA, { sw: 2.2 });
  s += stroke(`M${x - 11} ${y - 57}V${y - 66}M${x + 11} ${y - 57}V${y - 66}M${x - 11} ${y - 62}H${x + 11}`, C.woodB, 2);
  s += rect(x - 5, y - 70, 10, 9, C.win, { sw: 1.8, rx: 2 }) + poly([[x - 12, y - 70], [x, y - 82], [x + 12, y - 70]], C.terra, { sw: 2.2 });
  return s;
}
export function powderTower(x, y) { // Pulverturm: breit, niedrig, dunkel, Eisenbänder, kurzes Dach
  let s = shadow(x + 5, y + 2, 28);
  s += path(`M${x - 20} ${y - 34}V${y}A20 8 0 0 0 ${x + 20} ${y}V${y - 34}Z`, '#b59fa4', { sw: 2.6 }) + path(`M${x + 4} ${y - 34}V${y + 8}A20 8 0 0 0 ${x + 20} ${y}V${y - 34}Z`, '#7f6a74', { ns: 1, op: 0.8 }) + path(`M${x - 20} ${y - 34}V${y}A20 8 0 0 0 ${x - 8} ${y + 7}V${y - 34}Z`, '#d6c3c4', { ns: 1, op: 0.7 });
  for (const yy of [-24, -10]) s += stroke(`M${x - 20} ${y + yy}Q${x} ${y + yy + 8} ${x + 20} ${y + yy}`, INK, 3) + stroke(`M${x - 20} ${y + yy}Q${x} ${y + yy + 8} ${x + 20} ${y + yy}`, '#6f787e', 1.4);
  s += rect(x - 3, y - 20, 6, 9, DARK, { sw: 1.3, rx: 3 });
  s += poly([[x - 23, y - 34], [x, y - 54], [x + 23, y - 34]], C.slateD, { sw: 2.6 }) + poly([[x - 23, y - 34], [x, y - 54], [x - 6, y - 34]], '#7a6a8a', { ns: 1, op: 0.9 });
  s += rect(x + 6, y - 58, 5, 12, C.stC, { sw: 1.8 });
  return s;
}
export function roundTower(x, y, r, h, o = {}) { // wie props.tower, aber Farben wählbar
  let s = shadow(x + 5, y + 2, r * 1.5);
  s += path(`M${x - r} ${y - h}V${y}A${r} ${r * 0.42} 0 0 0 ${x + r} ${y}V${y - h}Z`, o.wall || C.stB, { sw: 2.6 }) + path(`M${x + r * 0.2} ${y - h}V${y + r * 0.4}A${r} ${r * 0.42} 0 0 0 ${x + r} ${y}V${y - h}Z`, C.stC, { ns: 1, op: 0.85 }) + path(`M${x - r} ${y - h}V${y}A${r} ${r * 0.42} 0 0 0 ${x - r * 0.45} ${y + r * 0.36}V${y - h}Z`, C.stA, { ns: 1, op: 0.8 });
  for (let k = 1; k < h / 12; k++) s += stroke(`M${x - r + 1.5} ${y - h + k * 12}Q${x} ${y - h + k * 12 + r * 0.32} ${x + r - 1.5} ${y - h + k * 12}`, C.stLine, 1.1, { op: 0.4 });
  s += rect(x - 2, y - h * 0.5, 4, 10, DARK, { sw: 1.4, rx: 1.6 }) + rect(x - 1.2, y - h * 0.5 + 2, 2.4, 5, C.win, { ns: 1 });
  s += ell(x, y - h, r + 3.4, (r + 3.4) * 0.42, C.stA, { sw: 2.4 });
  s += poly([[x - r - 2, y - h], [x, y - h - r * (o.k ?? 2)], [x + r + 2, y - h]], o.roof || C.red, { sw: 2.6 }) + poly([[x - r - 2, y - h], [x, y - h - r * (o.k ?? 2)], [x - r * 0.3, y - h]], o.roofL || '#d9604a', { ns: 1, op: 0.9 }) + poly([[x + r * 0.2, y - h], [x, y - h - r * (o.k ?? 2)], [x + r + 2, y - h]], INK, { ns: 1, op: 0.18 });
  if (o.flag !== false) s += rect(x - 1.2, y - h - r * (o.k ?? 2) - 16, 2.4, 17, C.woodB, { sw: 1.3 });
  return s;
}
export const gateTurretsA = (gy) => squareTower(870, gy - 28, 34, 40, { roof: 'pyr', rh: 24, slits: 1, flag: true }) + squareTower(870, gy + 68, 34, 42, { roof: 'flat', slits: 1, flag: true });
export const gateTurretsB = (gy) => roundTower(870, gy - 28, 18, 54, { roof: C.slate, roofL: '#8a7a98', k: 2.1 }) + squareTower(870, gy + 62, 38, 34, { roof: 'flat', slits: 2, flag: false, wall: '#d6c3b2' });

// ---- Häuser, Varianten ----
export function house2(x, y, w, h, o = {}) {
  const wall = o.wall || C.plaster, shade = o.shade || '#d6b88e', roof = o.roof || C.red, roofL = o.roofL || '#d9604a', ov = 3.5;
  let s = shadow(x + 4, y + 1, w * 0.68);
  s += rect(x - w / 2, y - h, w, h, wall, { sw: 2.4 }) + rect(x + w * 0.14, y - h + 1.2, w * 0.36 - 1.2, h - 2.4, shade, { ns: 1, op: 0.85 });
  if (o.timber) s += stroke(`M${x - w / 2} ${y - h * 0.5}H${x + w / 2}M${x - w * 0.18} ${y - h}V${y}M${x + w * 0.2} ${y - h}V${y - h * 0.5}`, C.woodD, 2);
  if (o.stone) s += stroke(`M${x - w / 2 + 2} ${y - h * 0.62}H${x + w / 2 - 2}M${x - w / 2 + 2} ${y - h * 0.3}H${x + w / 2 - 2}M${x - w * 0.2} ${y - h * 0.62}V${y - h * 0.3}M${x + w * 0.15} ${y - h * 0.3}V${y}`, C.stLine, 1.2, { op: 0.5 });
  const rh = o.rh ?? h * 0.8;
  if (o.kind === 'gable') { // Giebel zur Straße
    s += poly([[x - w / 2 - ov, y - h + 1], [x, y - h - rh], [x + w / 2 + ov, y - h + 1]], roof, { sw: 2.4 }) + poly([[x - w / 2 - ov, y - h + 1], [x, y - h - rh], [x - w * 0.08, y - h + 1]], roofL, { ns: 1, op: 0.9 });
    s += circ(x, y - h - rh * 0.35, 2.4, C.win, { sw: 1.3 });
  } else if (o.kind === 'tall') { // schmal, Treppengiebel
    s += poly([[x - w / 2 - 2, y - h + 1], [x - w / 2 - 2, y - h - rh * 0.4], [x - w * 0.2, y - h - rh * 0.4], [x - w * 0.2, y - h - rh * 0.75], [x + w * 0.1, y - h - rh * 0.75], [x + w * 0.1, y - h - rh], [x + w / 2 + 2, y - h - rh * 0.55], [x + w / 2 + 2, y - h + 1]], roof, { sw: 2.4 });
    s += rect(x - w / 2 + 4, y - h * 0.62, 6, 7, C.win, { sw: 1.5, rx: 1 });
  } else { // Walmdach, flach vom Betrachter
    s += poly([[x - w / 2 - ov, y - h + 1], [x - w * 0.22, y - h - rh], [x + w * 0.22, y - h - rh], [x + w / 2 + ov, y - h + 1]], roof, { sw: 2.4 }) + poly([[x - w / 2 - ov, y - h + 1], [x - w * 0.22, y - h - rh], [x - w * 0.04, y - h - rh], [x - w * 0.2, y - h + 1]], roofL, { ns: 1, op: 0.9 });
    s += stroke(`M${x - w * 0.36} ${y - h - rh * 0.5}H${x + w * 0.36}M${x - w * 0.46} ${y - h - rh * 0.12}H${x + w * 0.46}`, INK, 1.2, { op: 0.35 });
  }
  if (o.dormer) s += rect(x - 5, y - h - rh * 0.62, 10, 9, wall, { sw: 1.8 }) + poly([[x - 7, y - h - rh * 0.62], [x, y - h - rh * 0.62 - 7], [x + 7, y - h - rh * 0.62]], roof, { sw: 1.8 }) + rect(x - 2, y - h - rh * 0.62 + 2, 4, 5, C.win, { ns: 1 });
  s += path(`M${x - 4.2} ${y}V${y - 8}Q${x} ${y - 14} ${x + 4.2} ${y - 8}V${y}Z`, C.woodB, { sw: 1.8 });
  if (!o.noWin) { s += rect(x - w / 2 + 4.5, y - h + 6, 6.5, 7, C.win, { sw: 1.7, rx: 1 }); if (w > 28) s += rect(x + w / 2 - 11, y - h + 6, 6.5, 7, C.win, { sw: 1.7, rx: 1 }); }
  if (o.chim) s += rect(x + w * 0.24, y - h - rh * 0.9, 6, 11, C.stB, { sw: 1.9 }) + rect(x + w * 0.24 - 1.5, y - h - rh * 0.9 - 2.5, 9, 3.4, C.stA, { sw: 1.6 });
  if (o.awning) s += poly([[x - 10, y - 11], [x + 10, y - 11], [x + 12, y - 5], [x - 12, y - 5]], o.awning, { sw: 1.4 });
  return s;
}
export function hall(x, y, w = 50, h = 22, o = {}) { // langes Lagerhaus / Halle mit zwei Toren
  let s = house2(x, y, w, h, { ...o, kind: 'hip', noWin: true, rh: h * 0.6 });
  s += rect(x - w * 0.3 - 5, y - 15, 10, 15, C.woodB, { sw: 1.8 }) + rect(x + w * 0.3 - 5, y - 15, 10, 15, C.woodB, { sw: 1.8 }) + stroke(`M${x - w * 0.3} ${y - 15}V${y}M${x + w * 0.3} ${y - 15}V${y}`, INK, 1.2);
  return s;
}
