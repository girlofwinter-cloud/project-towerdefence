import { INK, C, rect, circ, ell, path, stroke, poly, shadow, rng } from './lib2.mjs';
// Backsteinmauer, mittelalterlich, Draufsicht (Abendrot-Töne)
export const B = { a: '#c8643c', b: '#a84a2e', c: '#d98450', d: '#8a3a26', e: '#b8754a', mortar: '#e8c9a0', mortarD: '#b08a68', sand: '#f0d6a8', sandD: '#c9a574', moss: '#6f8a3a', iron: '#4a4650', ironL: '#8a9298', dark: '#3a2a3a' };
const tones = [B.a, B.b, B.c, B.d, B.e, B.a, B.b];
const brickArea = (x, y1, y2, w, seed, o = {}) => {
  const R = rng(seed); let s = rect(x, y1, w, y2 - y1, B.mortar, { ns: 1 });
  let k = 0;
  for (let y = y1 + 0.6; y < y2 - 1; y += 6, k++) {
    let xx = x + 0.6 - (k % 2) * (3 + R() * 2);
    const h = Math.min(5.2, y2 - y - 0.6);
    while (xx < x + w - 0.6) {
      const bw = 7 + R() * 3.4, x0 = Math.max(xx, x + 0.6), x1 = Math.min(xx + bw - 0.8, x + w - 0.6);
      if (x1 - x0 > 1.5) s += rect(x0, y + (R() - 0.5) * 0.5, x1 - x0, h, tones[Math.floor(R() * tones.length)], { ns: 1, op: 0.96 });
      xx += bw;
    }
  }
  if (o.shade) s += rect(x + w * 0.64, y1, w * 0.36, y2 - y1, INK, { ns: 1, op: 0.16 });
  return s;
};
// Verwitterung: Moos, Risse, Ausbesserung (hellere Flicken), Balkenreste
const weather = (x, y1, y2, w, seed) => {
  const R = rng(seed + 7); let s = '';
  const n = Math.max(1, Math.round((y2 - y1) / 70));
  for (let i = 0; i < n; i++) {
    const y = y1 + 14 + R() * (y2 - y1 - 28), kind = i % 3;
    if (kind === 0) s += ell(x + 3 + R() * (w - 6), y, 6 + R() * 3, 3, B.moss, { ns: 1, op: 0.75 }) + ell(x + 5 + R() * (w - 10), y + 3, 3, 1.6, '#9fb04c', { ns: 1, op: 0.8 });
    else if (kind === 1) s += stroke(`M${x + 6 + R() * 6} ${y}l4 5l-3 5l4 6`, INK, 1.2, { op: 0.65 });
    else s += rect(x + 4 + R() * 6, y, 14, 9, B.sand, { sw: 1.2, op: 0.95 }) + stroke(`M${x + 4} ${y + 4.5}H${x + 22}`, B.sandD, 0.9, { op: 0.8 });
  }
  return s;
};
const merlons = (xe, y1, y2, dir) => { let s = ''; for (let y = y1 + 3; y + 9 <= y2 - 1; y += 15) s += rect(dir < 0 ? xe - 7 : xe, y, 7, 9, B.a, { sw: 2.4 }) + rect(dir < 0 ? xe - 5 : xe + 4, y + 2.5, 1.8, 4.2, B.dark, { ns: 1 }) + rect(dir < 0 ? xe - 6.4 : xe + 0.6, y + 0.6, 5.8, 2, B.c, { ns: 1, op: 0.8 }); return s; };
export function brickWallV(x, y1, y2, o = {}) {
  const w = 30;
  let s = rect(x + 7, y1 + 6, w + 7, y2 - y1, INK, { ns: 1, op: 0.24 });
  s += merlons(x, y1, y2, -1) + merlons(x + w, y1, y2, 1);
  s += rect(x, y1, w, y2 - y1, B.mortar, { sw: 3.6 });
  s += brickArea(x + 1, y1 + 1.8, y2 - 1.8, w - 2, y1 * 3 + 11, { shade: true });
  s += weather(x, y1, y2, w, y1);
  // Balkenrest / Gerüstbrett quer über der Mauer
  for (const yy of o.beams || []) s += rect(x - 4, yy, w + 8, 5.5, B.woodA, { sw: 2 }) + stroke(`M${x - 2} ${yy + 2.7}H${x + w + 2}`, B.woodL, 1, { op: 0.8 }) + circ(x - 1, yy + 2.8, 1.1, B.dark, { ns: 1 }) + circ(x + w + 1, yy + 2.8, 1.1, B.dark, { ns: 1 });
  return s;
}
// Torhaus: breiter als die Mauer, Sandstein-Einfassung, Holztor mit Eisenbändern, Fallgitter, Wappen
export function brickGate(gy) {
  const x0 = 842, x1 = 898, hh = 32;
  let s = rect(x0 + 7, gy - hh + 6, x1 - x0 + 7, hh * 2, INK, { ns: 1, op: 0.24 });
  s += merlons(x0, gy - hh, gy + hh, -1) + merlons(x1, gy - hh, gy + hh, 1);
  s += rect(x0, gy - hh, x1 - x0, hh * 2, B.mortar, { sw: 3.6 }) + brickArea(x0 + 1, gy - hh + 1.8, gy + hh - 1.8, x1 - x0 - 2, gy + 5, { shade: true });
  // Sandstein-Quader an den Ecken
  for (const yy of [gy - hh + 2, gy + hh - 8]) s += rect(x0 + 2, yy, 9, 6, B.sand, { sw: 1.4 }) + rect(x1 - 11, yy, 9, 6, B.sand, { sw: 1.4 });
  // Torbogen West: Einfassung, Holztor, Eisenbänder, Fallgitter
  s += path(`M${x0 - 1} ${gy - 25}Q${x0 + 31} ${gy - 25} ${x0 + 31} ${gy}Q${x0 + 31} ${gy + 25} ${x0 - 1} ${gy + 25}Z`, B.sand, { sw: 3 });
  s += path(`M${x0} ${gy - 20}Q${x0 + 25} ${gy - 20} ${x0 + 25} ${gy}Q${x0 + 25} ${gy + 20} ${x0} ${gy + 20}Z`, B.woodB, { sw: 2.4 });
  s += stroke(`M${x0 + 2} ${gy - 11}H${x0 + 22}M${x0 + 2} ${gy + 11}H${x0 + 22}`, B.iron, 2.8, { cap: 'butt' }) + circ(x0 + 8, gy - 11, 1.3, B.ironL, { ns: 1 }) + circ(x0 + 8, gy + 11, 1.3, B.ironL, { ns: 1 }) + circ(x0 + 16, gy - 11, 1.3, B.ironL, { ns: 1 }) + circ(x0 + 16, gy + 11, 1.3, B.ironL, { ns: 1 });
  for (let k = 0; k < 4; k++) s += stroke(`M${x0 + 4 + k * 5} ${gy - 17}V${gy + 17}`, B.ironL, 1.8, { op: 0.95 });
  s += stroke(`M${x0 + 2} ${gy - 5}H${x0 + 22}M${x0 + 2} ${gy + 5}H${x0 + 22}`, B.ironL, 1.4, { op: 0.9 });
  s += poly([[x0 + 4, gy + 17], [x0 + 6.5, gy + 22], [x0 + 9, gy + 17], [x0 + 11.5, gy + 22], [x0 + 14, gy + 17], [x0 + 16.5, gy + 22], [x0 + 19, gy + 17]], B.ironL, { sw: 1.1 });
  // Ostmündung mit Sandsteinrahmen
  s += path(`M${x1 + 1} ${gy - 23}A12 23 0 0 1 ${x1 + 1} ${gy + 23}Z`, B.sand, { sw: 2.6 }) + path(`M${x1} ${gy - 18}A9 18 0 0 1 ${x1} ${gy + 18}Z`, B.dark, { sw: 2.4 });
  // Wappenschild über dem Tor
  s += path(`M${x0 + 33} ${gy - 27}H${x0 + 45}V${gy - 19}Q${x0 + 39} ${gy - 13} ${x0 + 33} ${gy - 19}Z`, C.red, { sw: 1.6 }) + stroke(`M${x0 + 39} ${gy - 27}V${gy - 15}`, C.gold, 1.6);
  return s;
}
// Eckturm rund, leicht schräg: Backsteinkörper, Zinnenkranz, Kegeldach, Holzhurde
export function brickRound(x, y, r, h) {
  const R = rng(5); let s = shadow(x + 6, y + 3, r * 1.1, 6);
  s += path(`M${x - r} ${y - h}V${y}A${r} ${r * 0.34} 0 0 0 ${x + r} ${y}V${y - h}Z`, B.mortar, { sw: 3.2 });
  for (let yy = y - h + 5, k = 0; yy < y + 2; yy += 6, k++) for (let xx = x - r + 1 - (k % 2) * 4; xx < x + r - 1; xx += 9) { const x0 = Math.max(xx, x - r + 1), x1 = Math.min(xx + 8, x + r - 1); s += rect(x0, yy, x1 - x0, 5, tones[Math.floor(R() * 7)], { ns: 1 }); }
  s += path(`M${x + r * 0.35} ${y - h}V${y + r * 0.3}A${r} ${r * 0.34} 0 0 0 ${x + r} ${y}V${y - h}Z`, INK, { ns: 1, op: 0.18 });
  s += stroke(`M${x - r} ${y}A${r} ${r * 0.34} 0 0 0 ${x + r} ${y}`, INK, 3.2);
  s += rect(x - 2, y - h * 0.55, 4, 11, B.dark, { sw: 1.2, rx: 1.4 }) + stroke(`M${x - 11} ${y - h * 0.3}l5 5l-3 6`, INK, 1.2, { op: 0.6 }) + ell(x + 10, y - 3, 6, 2.4, B.moss, { ns: 1, op: 0.75 });
  // Holzhurde: Galerie mit Auslegern unter dem Dach
  s += ell(x, y - h + 2, r + 7, 8, B.woodB, { sw: 2.6 }) + ell(x, y - h + 1, r + 3, 5, B.woodA, { ns: 1 });
  for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; s += rect(x + Math.cos(a) * (r + 5) - 1.6, y - h + 2 + Math.sin(a) * 6.5 - 1, 3.2, 8, B.woodL, { sw: 1.4 }); }
  s += poly([[x - r - 5, y - h], [x, y - h - r * 1.5], [x + r + 5, y - h]], C.terra, { sw: 3 }) + poly([[x - r - 5, y - h], [x, y - h - r * 1.5], [x - r * 0.25, y - h]], '#e4895a', { ns: 1, op: 0.9 }) + poly([[x + r * 0.3, y - h], [x, y - h - r * 1.5], [x + r + 5, y - h]], INK, { ns: 1, op: 0.14 });
  for (const dx of [-r * 0.5, r * 0.2]) s += stroke(`M${x + dx} ${y - h}L${x + dx * 0.3} ${y - h - r * 1.1}`, '#8a3a1e', 1.2, { op: 0.7 });
  s += rect(x - 1.2, y - h - r * 1.5 - 14, 2.4, 16, B.woodB, { sw: 1.3 });
  return s;
}
// Eckturm quadratisch, Pyramidendach, Holzhurde
export function brickSquare(x, y, w, h) {
  const R = rng(9); let s = shadow(x + 6, y + 3, w * 0.8, 6);
  s += rect(x - w / 2, y - h, w, h, B.mortar, { sw: 3.2 });
  for (let yy = y - h + 1, k = 0; yy < y - 4; yy += 6, k++) for (let xx = x - w / 2 + 1 - (k % 2) * 4; xx < x + w / 2 - 1; xx += 9) { const x0 = Math.max(xx, x - w / 2 + 1), x1 = Math.min(xx + 8, x + w / 2 - 1); s += rect(x0, yy, x1 - x0, 5, tones[Math.floor(R() * 7)], { ns: 1 }); }
  s += rect(x + w * 0.2, y - h + 1, w * 0.3 - 1, h - 2, INK, { ns: 1, op: 0.18 });
  s += rect(x - 2, y - h * 0.6, 4, 11, B.dark, { sw: 1.2, rx: 1.4 }) + stroke(`M${x + 8} ${y - 12}l-4 5l4 5`, INK, 1.2, { op: 0.6 });
  s += rect(x - w / 2 - 6, y - h - 3, w + 12, 9, B.woodB, { sw: 2.6 }) + rect(x - w / 2 - 3, y - h - 1.4, w + 6, 4.6, B.woodA, { ns: 1 });
  for (let i = 0; i < 7; i++) s += rect(x - w / 2 - 5 + i * ((w + 8) / 6), y - h + 4, 3.2, 8, B.woodL, { sw: 1.4 });
  s += poly([[x - w / 2 - 7, y - h - 3], [x, y - h - 30], [x + w / 2 + 7, y - h - 3]], C.slate, { sw: 3 }) + poly([[x - w / 2 - 7, y - h - 3], [x, y - h - 30], [x - w * 0.1, y - h - 3]], '#8a7a98', { ns: 1, op: 0.9 }) + poly([[x + w * 0.1, y - h - 3], [x, y - h - 30], [x + w / 2 + 7, y - h - 3]], INK, { ns: 1, op: 0.16 });
  return s;
}
