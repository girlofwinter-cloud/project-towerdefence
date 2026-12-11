// Albtraum-Delta "Die Ewige Nacht von Frostmark": nur Zusätze in Albtraum-Farben (werden nicht umgefärbt)
import { C, INK, f, rng, P, shadow, sparkle, anim, halo, person } from './lib.mjs';
import { inSea, inBay, OBSTACLE_BOXES } from './rand.mjs';
import { blockedSet } from './boden.mjs';
export const G = { ice: '#8fe8ff', iceD: '#3f9ad0', rune: '#7fe0ff', vio: '#8a4aff', eye: '#bff0ff', block: '#9fc6ee', blockL: '#d6efff', blockD: '#4f78b4', dark: '#141c3c', wine: '#5a2c4a' };
// Eingefrorener Mensch: Figur im Eisblock, Augen glimmen
export function statue(S, x, y, o = {}) {
  const s = o.s ?? 1;
  S.ell(x + 3, y + 1, 15 * s, 4 * s, 'rgba(14,20,60,.4)');
  person(S, x, y, { shirt: o.shirt ?? '#4a5a8c', pants: '#3a3a5c', hat: null, hair: '#2b3a5c', pose: o.pose ?? 'stand', dir: o.dir ?? 1, s, scarf: '#6a4a7c' });
  S.path(`M${f(x - 11 * s)} ${f(y + 1)} L${f(x - 12 * s)} ${f(y - 34 * s)} Q${f(x)} ${f(y - 38 * s)} ${f(x + 12 * s)} ${f(y - 34 * s)} L${f(x + 11 * s)} ${f(y + 1)} Q${f(x)} ${f(y + 3.4 * s)} ${f(x - 11 * s)} ${f(y + 1)} Z`, G.block, { sw: 2.4, op: 0.62 });
  S.path(`M${f(x - 8 * s)} ${f(y - 4 * s)} L${f(x - 9 * s)} ${f(y - 30 * s)}`, null, { stroke: '#ffffff', sw: 2.2 * s, op: 0.8 });
  S.path(`M${f(x - 11 * s)} ${f(y - 34 * s)} L${f(x - 7 * s)} ${f(y - 38 * s)} L${f(x + 8 * s)} ${f(y - 38 * s)} L${f(x + 12 * s)} ${f(y - 34 * s)}`, G.blockL, { sw: 1.8 });
  S.circ(x - 1.6 * s, y - 26 * s, 1.3 * s, G.eye); S.circ(x + 2.4 * s, y - 26 * s, 1.3 * s, G.eye);
  halo(S, x, y - 26 * s, 9 * s, G.ice, 0.8);
}
// leuchtende Eisrisse (flach)
function riss(S, x, y, n, r, col = G.rune) {
  let d = `M${f(x)} ${f(y)}`, px = x, py = y, ang = r() * 6.28;
  for (let k = 0; k < n; k++) { ang += (r() - 0.5) * 1.6; px += Math.cos(ang) * (10 + r() * 14); py += Math.sin(ang) * (8 + r() * 10); d += ` L${f(px)} ${f(py)}`; if (r() < 0.3) d += ` M${f(px)} ${f(py)}`; }
  S.path(d, null, { stroke: col, sw: 3.4, op: 0.18 }); S.path(d, null, { stroke: col, sw: 1.3, op: 0.8 });
}
// Runenring (Boden, flach, dezent)
function runenring(S, x, y, rr) {
  S.ell(x, y, rr, rr * 0.5, 'none', { stroke: G.rune, sw: 1.4, op: 0.75 }); S.ell(x, y, rr * 0.62, rr * 0.31, 'none', { stroke: G.vio, sw: 1.1, op: 0.7 });
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.4; S.path(`M${f(x + Math.cos(a) * rr * 0.62)} ${f(y + Math.sin(a) * rr * 0.31)} L${f(x + Math.cos(a + 0.5) * rr)} ${f(y + Math.sin(a + 0.5) * rr * 0.5)}`, null, { stroke: G.rune, sw: 1.2, op: 0.8 }); }
}
// Delta, Teil 1: auf den Boden (vor den Hindernissen gezeichnet)
export function bodenDelta(S, cl) {
  const r = rng(909), blk = blockedSet();
  const near = (x, y, d) => cl.some((p) => Math.hypot(p.x - x, p.y - y) < d);
  const inObst = (x, y) => OBSTACLE_BOXES.some(([a, b, c, d]) => x > a - 6 && x < c + 6 && y > b - 6 && y < d + 6);
  let n = 0;
  for (let i = 0; i < 400 && n < 16; i++) { const x = -330 + r() * 1580, y = r() * 660; if (near(x, y, 30) || inObst(x, y) || inBay(x, y) || (x > 870 && y > 90 && y < 460)) continue; if (x > 40 && x < 860 && y > 40 && y < 620 && blk.has(Math.floor((x - 50) / 40) + ',' + Math.floor((y - 50) / 40))) continue; n++; riss(S, x, y, 3 + Math.floor(r() * 4), r); }
  [[250, 96], [560, 92], [706, 384], [304, 424], [160, 316], [548, 330], [786, 426]].forEach(([x, y]) => runenring(S, x, y, 20));
  [[-250, 470], [-300, 380]].forEach(([x, y]) => runenring(S, x, y, 30));
}
// Eisdorn: Kristallspitze (Albtraum-Eis, Violett-Schein), Fuß bei (x, y)
export function dorn(S, x, y, s = 1, tilt = 0) {
  S.ell(x + 2, y + 1, 7 * s, 2 * s, 'rgba(14,20,60,.4)');
  const t = tilt * s;
  S.path(`M${f(x - 6 * s)} ${f(y)} L${f(x - 3 * s + t)} ${f(y - 30 * s)} L${f(x + t * 1.3)} ${f(y - 40 * s)} L${f(x + 4 * s + t)} ${f(y - 28 * s)} L${f(x + 7 * s)} ${f(y)} Z`, G.block, { sw: 2.2 });
  S.path(`M${f(x + t * 1.3)} ${f(y - 40 * s)} L${f(x + 4 * s + t)} ${f(y - 28 * s)} L${f(x + 7 * s)} ${f(y)} L${f(x + 1)} ${f(y)} Z`, G.blockD, { stroke: null, op: 0.8 });
  S.path(`M${f(x - 2 * s)} ${f(y - 4)} L${f(x - 1 * s + t * 0.6)} ${f(y - 26 * s)}`, null, { stroke: '#ffffff', sw: 1.6, op: 0.9 });
}
// Frostportal am Eingang: Runenring aus Eisdornen auf dem Meereis, hier kommen die Eiskobolde her
function portal(S) {
  const x = -112, y = 470;
  S.ell(x, y, 46, 18, G.dark, { op: 0.55 }); S.ell(x, y, 46, 18, 'none', { stroke: INK, sw: 3 }); S.ell(x, y, 46, 18, 'none', { stroke: G.rune, sw: 1.6, op: 0.9 });
  S.ell(x, y, 30, 11, G.vio, { op: 0.32 }); S.ell(x, y, 16, 6, G.eye, { op: 0.45 });
  runenring(S, x, y, 40);
  [[-48, -4, 1.1, -3], [-30, -16, 0.9, -2], [0, -22, 1.2, 0], [34, -14, 1.0, 3], [50, 2, 1.1, 4], [30, 16, 0.85, 3], [-34, 14, 0.9, -3]].sort((a, b) => a[1] - b[1]).forEach(([dx, dy, s, t]) => dorn(S, x + dx, y + dy, s, t));
  halo(S, x, y - 8, 30, G.vio, 1.2);
}
// Delta, Teil 2: obenauf (nach allen Bauten)
export function objektDelta(S) {
  portal(S);
  [[-60, 612], [300, 626]].forEach(([x, y]) => dorn(S, x, y, 0.8, 2));
  // Der Alte Berg: ein kaltes Augenpaar im Eis
  halo(S, 150, 70, 14, G.ice, 0.9); anim(S, 'augenpaar-eis', 150, 70, 'blink', { phase_s: -1, scale: 1.5 });
  // Eiszapfen-Eisfeld: Frostbrecher: Laterne brennt kalt, Mannschaft im Eis
  halo(S, 386, 519, 12, G.ice, 1.3); S.circ(386, 519, 3, G.eye, { stroke: INK, sw: 1.3 });
  anim(S, 'augenpaar-eis', 340, 546, 'blink', { phase_s: -2.2, scale: 0.9 }); anim(S, 'augenpaar-eis', 362, 546, 'blink', { phase_s: -3.4, scale: 0.9 });
  // Käptns Loch: Eisloch leuchtet, ein Fischer ist festgefroren
  halo(S, 556, 236, 12, G.ice, 1.3); S.ell(556, 236, 6, 3, G.eye, { op: 0.9 });
  statue(S, 504, 250, { s: 0.9, pose: 'korb' });
  // Kristallgrotte: Violett pulsiert (Schein), Augen im Dunkel
  halo(S, 90, 270, 22, G.vio, 1.2); anim(S, 'augenpaar-eis', 90, 262, 'blink', { phase_s: -0.5, scale: 1 });
  // Frostmark: festgefrorene Dorfbewohner am Tor und am Platz
  statue(S, 902, 262, { dir: -1, pose: 'cheer' }); statue(S, 952, 212, { dir: -1, pose: 'wave', s: 0.9 }); statue(S, 1022, 292, { pose: 'korb', s: 0.9 }); statue(S, 1078, 292, { s: 0.7, dir: -1 });
  statue(S, -6, 538, { pose: 'run', s: 0.95 });
  // Eishände und Geisterlichter in Rinne und Hafen
  [[-420, 650], [-120, 640], [60, 636]].forEach(([x, y]) => { S.path(`M${x} ${y} q-2 -8 0 -12 M${x + 3} ${y} q2 -9 5 -13 M${x - 3} ${y} q-4 -6 -6 -9`, null, { stroke: G.blockL, sw: 2.2 }); S.ell(x, y + 1, 7, 2.4, G.block, { stroke: INK, sw: 1.2 }); });
}
export function nmBewegung(S) {
  const r = rng(321);
  [[220, 120], [620, 80], [380, 380], [200, 440], [760, 380], [540, 560], [930, 240], [-200, 300]].forEach(([x, y], i) => anim(S, 'eisgeist', x, y, 'bob', { phase_s: -i * 0.9, scale: 1 }));
  [[-300, 120, -1], [300, 14, -4], [900, 60, -7], [1100, 300, -2.5]].forEach(([x, y, ph]) => anim(S, 'fledermaus-eis', x, y, 'gull', { phase_s: ph, scale: 1.3 }));
  [[-60, 20], [250, 640], [680, 14], [960, 640], [1100, 100], [-280, 600]].forEach(([x, y], i) => anim(S, 'nebel-band-eis', x, y, i % 2 ? 'drift2' : 'drift', { phase_s: -i * 3, scale: 1.4 }));
  [[90, 276], [78, 292], [102, 292], [880, 60], [120, 232]].forEach(([x, y], i) => anim(S, 'frostfunke', x, y, 'glitzer', { phase_s: -i * 0.7, scale: 1 }));
}
