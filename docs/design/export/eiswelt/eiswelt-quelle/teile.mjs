// Wiederverwendbare gemalte Einzelteile der Eiswelt: Haus, Fass, Kiste, Fisch, Robbe, Hund, Schlitten, Eisblock, Pfahl
import { C, INK, f, rng, P, shadow, haube, zapfen, sparkle, prop, person, halo } from './lib.mjs';

// Holzhaus mit steilem Schneedach. (x, y) = Mitte der Fußlinie.
export function haus(S, x, y, w, h, wall, roof, o = {}) {
  const hw = w / 2, rh = o.roofH ?? w * 0.62, top = y - h, rD = o.roofD ?? C.redD, rL = o.roofL ?? C.redL, ov = 5;
  S.ell(x + hw * 0.25, y + 1.5, w * 0.72, 5, C.shade);
  // Fundament
  P(`M${f(x - hw - 1)} ${f(y + 1)} Q${f(x)} ${f(y + 3.4)} ${f(x + hw + 1)} ${f(y + 1)} L${f(x + hw)} ${f(y - 4)} L${f(x - hw)} ${f(y - 4)} Z`, S, C.stone, { sw: 1.8 });
  // Wand
  P(`M${f(x - hw)} ${f(y - 3)} Q${f(x - hw - 0.8)} ${f(y - h * 0.5)} ${f(x - hw + 0.4)} ${f(top)} L${f(x + hw - 0.4)} ${f(top)} Q${f(x + hw + 0.8)} ${f(y - h * 0.5)} ${f(x + hw)} ${f(y - 3)} Z`, S, wall, { sw: 2.2 });
  const n = Math.max(2, Math.round((h - 6) / 6));
  for (let k = 1; k < n; k++) { const yy = top + (h - 6) * k / n; P(`M${f(x - hw + 1)} ${f(yy)} Q${f(x)} ${f(yy + 0.8)} ${f(x + hw - 1)} ${f(yy)}`, S, null, { stroke: o.plankLine ?? 'rgba(60,30,10,.35)', sw: 0.9 }); }
  P(`M${f(x + hw - 4)} ${f(top + 1)} V${f(y - 4)}`, S, null, { stroke: 'rgba(40,20,10,.28)', sw: 4, cap: 'butt' });
  // Tür
  const dx = x + (o.doorX ?? -hw * 0.28), dw = o.doorW ?? w * 0.2, dh = Math.min(h * 0.62, 17);
  P(`M${f(dx - dw / 2)} ${f(y - 3)} V${f(y - 3 - dh + 4)} Q${f(dx)} ${f(y - 3 - dh - 2)} ${f(dx + dw / 2)} ${f(y - 3 - dh + 4)} V${f(y - 3)} Z`, S, o.door ?? C.woodD, { sw: 1.8 });
  S.circ(dx + dw * 0.22, y - 3 - dh * 0.45, 0.9, C.light, { stroke: INK, sw: 0.6 });
  // Fenster (warm, klein)
  const fx = x + (o.winX ?? hw * 0.38), fy = y - h * 0.55, fs = o.winS ?? Math.min(w * 0.17, 8);
  if (o.window !== false) {
    if (o.lit !== false) S.circ(fx, fy, fs * 1.9, C.light, { op: 0.18 });
    S.rect(fx - fs / 2, fy - fs / 2, fs, fs * 1.15, 1, o.lit === false ? C.i3 : C.light, { stroke: INK, sw: 1.5 });
    P(`M${f(fx)} ${f(fy - fs / 2)} V${f(fy + fs * 0.65)} M${f(fx - fs / 2)} ${f(fy + 0.1)} H${f(fx + fs / 2)}`, S, null, { stroke: INK, sw: 0.9 });
    S.path(`M${f(fx - fs * 0.8)} ${f(fy - fs * 0.5)} h${f(fs * 0.3)} v${f(fs * 1.2)} h${f(-fs * 0.3)} Z M${f(fx + fs * 0.5)} ${f(fy - fs * 0.5)} h${f(fs * 0.3)} v${f(fs * 1.2)} h${f(-fs * 0.3)} Z`, o.shutter ?? C.blue, { sw: 1.2 });
    if (o.lit !== false) S.lights.fenster.push({ x: f(fx), y: f(fy), r: f(fs) });
  }
  // Schornstein
  if (o.chimney !== false) { const cx = x + (o.chX ?? hw * 0.45), cb = top - rh * 0.55; P(`M${f(cx - 3.4)} ${f(cb + 2)} V${f(cb - 9)} H${f(cx + 3.4)} V${f(cb + 2)}`, S, C.stoneD, { sw: 1.8 }); haube(S, cx - 4, cx + 4, cb - 9, 3, C.s0); }
  // Dach (leicht bauchig) mit Schneehaube
  const px = x + (o.peakX ?? 0), py = top - rh;
  P(`M${f(x - hw - ov)} ${f(top + 3)} Q${f((x - hw + px) / 2 - 2)} ${f((top + py) / 2 + 1)} ${f(px)} ${f(py)} Q${f((x + hw + px) / 2 + 2)} ${f((top + py) / 2 + 1)} ${f(x + hw + ov)} ${f(top + 3)} Q${f(x)} ${f(top + 6.4)} ${f(x - hw - ov)} ${f(top + 3)} Z`, S, roof, { sw: 2.4 });
  // Dachziegel-Linien
  for (let k = 1; k <= 2; k++) { const t = k / 3, yy = top + 3 + (py - top - 3) * t, hh = (hw + ov) * (1 - t); P(`M${f(x - hh)} ${f(yy + 1)} Q${f(x)} ${f(yy + 2.6)} ${f(x + hh)} ${f(yy + 1)}`, S, null, { stroke: rD, sw: 1, op: 0.8 }); }
  P(`M${f(x - hw - ov + 3)} ${f(top + 1)} Q${f((x - hw + px) / 2)} ${f((top + py) / 2 - 1)} ${f(px - 2)} ${f(py + 3)}`, S, null, { stroke: rL, sw: 1.6, op: 0.7 });
  // Schnee auf dem Dach
  const sx0 = x - hw - ov - 1, sx1 = x + hw + ov + 1;
  P(`M${f(sx0)} ${f(top + 4)} Q${f((x - hw + px) / 2 - 3)} ${f((top + py) / 2 - 1)} ${f(px)} ${f(py - 2.4)} Q${f((x + hw + px) / 2 + 3)} ${f((top + py) / 2 - 1)} ${f(sx1)} ${f(top + 4)} q${f(-3)} ${f(5)} ${f(-7)} ${f(0.6)} q${f(-4)} ${f(4)} ${f(-8)} ${f(-0.4)} Q${f(x + hw * 0.3)} ${f((top + py) / 2 + 6)} ${f(px + hw * 0.18)} ${f(py + 11)} Q${f(px)} ${f(py + 13)} ${f(px - hw * 0.18)} ${f(py + 11)} Q${f(x - hw * 0.3)} ${f((top + py) / 2 + 6)} ${f(sx0 + 9)} ${f(top + 4.4)} q${f(-3)} ${f(5)} ${f(-6)} ${f(-0.4)} Z`, S, C.s0, { sw: 1.8 });
  zapfen(S, x - hw - 2, x + hw + 2, top + 5.4, Math.max(4, Math.round(w / 7)), 5, Math.round(x));
}
export function fass(S, x, y, s = 1, col = C.woodL) {
  S.ell(x + 2 * s, y + 0.5, 8 * s, 2.4 * s, C.shade);
  P(`M${f(x - 6.5 * s)} ${f(y)} Q${f(x - 8 * s)} ${f(y - 8 * s)} ${f(x - 6.5 * s)} ${f(y - 16 * s)} H${f(x + 6.5 * s)} Q${f(x + 8 * s)} ${f(y - 8 * s)} ${f(x + 6.5 * s)} ${f(y)} Q${f(x)} ${f(y + 2 * s)} ${f(x - 6.5 * s)} ${f(y)} Z`, S, col, { sw: 1.8 });
  S.ell(x, y - 16 * s, 6.5 * s, 2.2 * s, C.woodD, { stroke: INK, sw: 1.4 });
  for (const yy of [-12, -4]) P(`M${f(x - 7 * s)} ${f(y + yy * s)} Q${f(x)} ${f(y + (yy + 2.4) * s)} ${f(x + 7 * s)} ${f(y + yy * s)}`, S, null, { stroke: C.gray, sw: 1.7 * s });
  P(`M${f(x - 2.4 * s)} ${f(y - 15 * s)} V${f(y - 1 * s)}`, S, null, { stroke: C.woodD, sw: 0.9, op: 0.5 });
}
export function kiste(S, x, y, s = 1, col = C.plank, fish = false) {
  S.ell(x + 2 * s, y + 0.5, 11 * s, 2.6 * s, C.shade);
  P(`M${f(x - 9 * s)} ${f(y)} L${f(x - 9.4 * s)} ${f(y - 10 * s)} L${f(x + 9.4 * s)} ${f(y - 10 * s)} L${f(x + 9 * s)} ${f(y)} Q${f(x)} ${f(y + 1.6 * s)} ${f(x - 9 * s)} ${f(y)} Z`, S, col, { sw: 1.8 });
  P(`M${f(x - 9.2 * s)} ${f(y - 5 * s)} H${f(x + 9.2 * s)}`, S, null, { stroke: C.woodD, sw: 1 });
  P(`M${f(x - 5 * s)} ${f(y)} V${f(y - 10 * s)} M${f(x + 5 * s)} ${f(y)} V${f(y - 10 * s)}`, S, null, { stroke: C.woodD, sw: 1, op: 0.7 });
  if (fish) { fisch(S, x - 3 * s, y - 11 * s, 0.2, 0.7 * s); fisch(S, x + 3 * s, y - 11.4 * s, -0.25, 0.65 * s); }
}
// Fisch (waagerecht, Kopf rechts), rot = Drehwinkel
export function fisch(S, x, y, rot = 0, s = 1, col = C.fish) {
  const ca = Math.cos(rot), sa = Math.sin(rot), p = (u, v) => `${f(x + (u * ca - v * sa) * s)} ${f(y + (u * sa + v * ca) * s)}`;
  S.path(`M${p(-7, 0)} L${p(-11, -3.4)} L${p(-10, 0)} L${p(-11, 3.4)} Z`, C.fishD, { sw: 1.1 });
  S.path(`M${p(-8, 0)} Q${p(-2, -4.6)} ${p(6, -1.6)} Q${p(9, 0)} ${p(6, 1.6)} Q${p(-2, 4.6)} ${p(-8, 0)} Z`, col, { sw: 1.4 });
  S.path(`M${p(-2, -1.6)} Q${p(2, -3)} ${p(5, -1.4)}`, null, { stroke: '#ffffff', sw: 0.9, op: 0.8 });
  S.circ(x + (6 * ca - -0.7 * sa) * s, y + (6 * sa - 0.7 * ca) * s, 0.7 * s, INK);
}
// Robbe (liegend, Kopf rechts, dir = -1 spiegelt)
export function robbe(S, x, y, s = 1, dir = 1, col = '#8d8a8a', colL = '#c4c0bd') {
  const X = (v) => f(x + v * s * dir), Y = (v) => f(y + v * s);
  S.ell(x + 2, y + 1, 13 * s, 3 * s, C.shade);
  P(`M${X(-12)} ${Y(0)} Q${X(-13)} ${Y(-7)} ${X(-5)} ${Y(-8)} Q${X(3)} ${Y(-10)} ${X(8)} ${Y(-9)} Q${X(13)} ${Y(-11)} ${X(14)} ${Y(-6)} Q${X(15)} ${Y(-3)} ${X(10)} ${Y(-1)} Q${X(0)} ${Y(2)} ${X(-12)} ${Y(0)} Z`, S, col, { sw: 1.8 });
  P(`M${X(-9)} ${Y(-2)} Q${X(0)} ${Y(-5)} ${X(10)} ${Y(-3)} Q${X(4)} ${Y(0)} ${X(-9)} ${Y(-2)} Z`, S, colL, { stroke: null, op: 0.9 });
  P(`M${X(-12)} ${Y(-1)} Q${X(-17)} ${Y(-5)} ${X(-15)} ${Y(1)} Q${X(-14)} ${Y(-1)} ${X(-12)} ${Y(-1)} Z`, S, col, { sw: 1.3 });
  S.circ(x + 11 * s * dir, y - 7.4 * s, 0.9 * s, INK); S.circ(x + 14.6 * s * dir, y - 6.2 * s, 1 * s, INK);
  P(`M${X(14)} ${Y(-5)} l${f(4 * dir * s)} ${f(-1)} M${X(14)} ${Y(-4)} l${f(4 * dir * s)} ${f(1)}`, S, null, { stroke: INK, sw: 0.7 });
  P(`M${X(-2)} ${Y(-1)} q${f(2 * dir * s)} ${f(4 * s)} ${f(6 * dir * s)} ${f(2 * s)}`, S, null, { stroke: INK, sw: 1.2 });
}
// Schlittenhund (Husky, sitzend oder stehend), dir = Blickrichtung
export function hund(S, x, y, s = 1, dir = 1, col = '#8a96a3', pose = 'steht') {
  const X = (v) => f(x + v * s * dir), Y = (v) => f(y + v * s);
  S.ell(x + 1, y + 0.6, 9 * s, 2.2 * s, C.shade);
  if (pose === 'sitzt') {
    P(`M${X(-6)} ${Y(0)} Q${X(-8)} ${Y(-8)} ${X(-2)} ${Y(-11)} Q${X(2)} ${Y(-14)} ${X(3)} ${Y(-16)} L${X(7)} ${Y(-17)} Q${X(9)} ${Y(-15)} ${X(9)} ${Y(-13)} L${X(5)} ${Y(-11)} Q${X(5)} ${Y(-5)} ${X(6)} ${Y(0)} Z`, S, col, { sw: 1.5 });
    P(`M${X(3)} ${Y(-16)} L${X(2)} ${Y(-21)} L${X(5)} ${Y(-17)} M${X(7)} ${Y(-17)} L${X(8.4)} ${Y(-21)} L${X(8.6)} ${Y(-16)}`, S, col, { sw: 1.2 });
    P(`M${X(4)} ${Y(-10)} Q${X(7)} ${Y(-9)} ${X(8)} ${Y(-13)} Q${X(5.6)} ${Y(-13)} ${X(4)} ${Y(-10)} Z`, S, '#f2f0ec', { stroke: null });
    S.circ(x + 7 * s * dir, y - 15 * s, 0.7, INK); S.circ(x + 9.4 * s * dir, y - 13.6 * s, 0.9, INK);
    P(`M${X(-6)} ${Y(-1)} Q${X(-12)} ${Y(-4)} ${X(-10)} ${Y(-10)}`, S, null, { stroke: INK, sw: 4 }); P(`M${X(-6)} ${Y(-1)} Q${X(-12)} ${Y(-4)} ${X(-10)} ${Y(-10)}`, S, null, { stroke: col, sw: 2 });
    return;
  }
  P(`M${X(-8)} ${Y(-6)} Q${X(-7)} ${Y(-12)} ${X(0)} ${Y(-12)} Q${X(5)} ${Y(-12)} ${X(8)} ${Y(-10)} L${X(11)} ${Y(-13)} L${X(15)} ${Y(-12)} Q${X(17)} ${Y(-10)} ${X(16)} ${Y(-8)} L${X(11)} ${Y(-7)} L${X(8)} ${Y(-5)} L${X(8)} ${Y(0)} H${X(5)} L${X(5)} ${Y(-4)} L${X(-4)} ${Y(-4)} L${X(-4)} ${Y(0)} H${X(-7)} Q${X(-9)} ${Y(-3)} ${X(-8)} ${Y(-6)} Z`, S, col, { sw: 1.5 });
  P(`M${X(7)} ${Y(-6)} L${X(10)} ${Y(-7)} L${X(15)} ${Y(-8)} L${X(12)} ${Y(-5)} Z`, S, '#f2f0ec', { stroke: null });
  P(`M${X(11)} ${Y(-13)} L${X(11)} ${Y(-17)} L${X(13.6)} ${Y(-13)}`, S, col, { sw: 1.1 });
  S.circ(x + 12.4 * s * dir, y - 10.4 * s, 0.7, INK); S.circ(x + 16 * s * dir, y - 9.6 * s, 0.9, INK);
  P(`M${X(-8)} ${Y(-8)} Q${X(-13)} ${Y(-13)} ${X(-11)} ${Y(-18)}`, S, null, { stroke: INK, sw: 4 }); P(`M${X(-8)} ${Y(-8)} Q${X(-13)} ${Y(-13)} ${X(-11)} ${Y(-18)}`, S, null, { stroke: col, sw: 2 });
}
// Schlitten (Seitenansicht, Kufe vorn rechts hochgebogen)
export function schlitten(S, x, y, s = 1, fracht = true) {
  S.ell(x + 2, y + 1, 22 * s, 3.4 * s, C.shade);
  P(`M${f(x - 20 * s)} ${f(y)} H${f(x + 20 * s)} Q${f(x + 27 * s)} ${f(y)} ${f(x + 26 * s)} ${f(y - 8 * s)}`, S, null, { stroke: INK, sw: 4.4 }); P(`M${f(x - 20 * s)} ${f(y)} H${f(x + 20 * s)} Q${f(x + 27 * s)} ${f(y)} ${f(x + 26 * s)} ${f(y - 8 * s)}`, S, null, { stroke: C.gray, sw: 2.2 });
  P(`M${f(x - 14 * s)} ${f(y - 1)} V${f(y - 6 * s)} M${f(x + 12 * s)} ${f(y - 1)} V${f(y - 6 * s)}`, S, null, { stroke: C.woodD, sw: 2.2 });
  P(`M${f(x - 20 * s)} ${f(y - 6 * s)} H${f(x + 20 * s)} V${f(y - 10 * s)} H${f(x - 20 * s)} Z`, S, C.plank, { sw: 1.8 });
  if (fracht) {
    P(`M${f(x - 16 * s)} ${f(y - 10 * s)} Q${f(x - 15 * s)} ${f(y - 19 * s)} ${f(x - 6 * s)} ${f(y - 19 * s)} Q${f(x + 2 * s)} ${f(y - 19 * s)} ${f(x + 3 * s)} ${f(y - 10 * s)} Z`, S, C.blueL, { sw: 1.8 });
    P(`M${f(x - 16 * s)} ${f(y - 14 * s)} H${f(x + 3 * s)}`, S, null, { stroke: C.blueD, sw: 1.1 });
    P(`M${f(x - 6 * s)} ${f(y - 19 * s)} V${f(y - 10 * s)}`, S, null, { stroke: C.woodD, sw: 1.2 });
    fass(S, x + 12 * s, y - 9 * s, 0.7 * s);
  }
}
// Eisblock (Quader mit Deckfläche), Kantenlänge b
export function eisblock(S, x, y, b = 12, tint = C.i1) {
  S.ell(x + 2, y + 1, b * 0.85, b * 0.2, C.shade);
  P(`M${f(x - b / 2)} ${f(y)} L${f(x - b / 2)} ${f(y - b * 0.7)} L${f(x + b / 2)} ${f(y - b * 0.7)} L${f(x + b / 2 + 0.6)} ${f(y)} Q${f(x)} ${f(y + 1.4)} ${f(x - b / 2)} ${f(y)} Z`, S, tint, { sw: 1.8 });
  P(`M${f(x - b / 2)} ${f(y - b * 0.7)} L${f(x - b / 2 + 3)} ${f(y - b * 0.95)} L${f(x + b / 2 + 2)} ${f(y - b * 0.95)} L${f(x + b / 2)} ${f(y - b * 0.7)} Z`, S, C.i0, { sw: 1.6 });
  P(`M${f(x - b / 2 + 2)} ${f(y - 2)} L${f(x - b / 2 + 2)} ${f(y - b * 0.55)}`, S, null, { stroke: '#ffffff', sw: 1.4, op: 0.9 });
}
// Eisstraßen-Pfosten: Stange mit Tannenreisig-Bündel und rotem Wimpel (kleine Wegmarke)
export function pfosten(S, x, y, s = 1, flag = C.red) {
  S.ell(x + 2, y + 1, 7 * s, 2 * s, C.shade);
  P(`M${f(x)} ${f(y)} V${f(y - 30 * s)}`, S, null, { stroke: INK, sw: 4.2 }); P(`M${f(x)} ${f(y)} V${f(y - 30 * s)}`, S, null, { stroke: C.woodL, sw: 2 });
  P(`M${f(x - 5 * s)} ${f(y - 14 * s)} L${f(x)} ${f(y - 28 * s)} L${f(x + 5 * s)} ${f(y - 14 * s)} Q${f(x)} ${f(y - 11 * s)} ${f(x - 5 * s)} ${f(y - 14 * s)} Z`, S, C.pine, { sw: 1.5 });
  P(`M${f(x - 3.4 * s)} ${f(y - 14 * s)} L${f(x)} ${f(y - 23 * s)} L${f(x + 3.4 * s)} ${f(y - 14 * s)}`, S, null, { stroke: C.pineL, sw: 1.3 });
  P(`M${f(x)} ${f(y - 30 * s)} l${f(9 * s)} ${f(2 * s)} l${f(-1 * s)} ${f(5 * s)} l${f(-8 * s)} ${f(-1 * s)} Z`, S, flag, { sw: 1.3 });
  haube(S, x - 4.4 * s, x + 4.4 * s, y - 15 * s, 2.4 * s);
}
export { person, halo };
