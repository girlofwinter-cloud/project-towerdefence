// Außenrand und Dorf Frostmark, Bodenmalerei und Bewegung (Rahmen-px, Feld ab (50,50), Kachel 40)
import { MODE, FIRE, C, INK, f, rng, P, shadow, haube, zapfen, sparkle, prop, tanne, fels, kristall, anim, halo, person, wimpel, at } from './lib.mjs';
import { haus, fass, kiste, fisch, robbe, hund, schlitten, eisblock, pfosten } from './teile.mjs';
import { SEA_D, LEAD_D, BAY_D, OBST, blockedSet, pathSet } from './boden.mjs';

// ---- Hilfen: Polygon aus Bézier-Pfad, Abstand zum Weg ----
function poly(d) {
  const t = d.match(/[MCLZ]|-?\d+\.?\d*/g); const pts = []; let i = 0, cur = [0, 0];
  while (i < t.length) {
    const c = t[i++];
    if (c === 'M' || c === 'L') { cur = [+t[i++], +t[i++]]; pts.push(cur); }
    else if (c === 'C') { while (/^-?\d/.test(t[i] || '')) { const a = [+t[i++], +t[i++]], b = [+t[i++], +t[i++]], e = [+t[i++], +t[i++]]; for (let k = 1; k <= 12; k++) { const s = k / 12, u = 1 - s; pts.push([u * u * u * cur[0] + 3 * u * u * s * a[0] + 3 * u * s * s * b[0] + s * s * s * e[0], u * u * u * cur[1] + 3 * u * u * s * a[1] + 3 * u * s * s * b[1] + s * s * s * e[1]]); } cur = e; } }
  }
  return pts;
}
const inPoly = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const SEA = poly(SEA_D), BAY = poly(BAY_D), LEAD = poly(LEAD_D);
export const inSea = (x, y) => inPoly(SEA, x, y) || inPoly(LEAD, x, y);
export const inBay = (x, y) => inPoly(BAY, x, y);
const inField = (x, y, m = 6) => x > 50 - m && x < 850 + m && y > 50 - m && y < 610 + m;
export const OBSTACLE_BOXES = [[38, 196, 142, 300], [84, -10, 182, 176], [286, 150, 376, 252], [482, 166, 574, 256], [646, 236, 740, 300], [488, 400, 606, 452], [286, 470, 414, 574], [408, 526, 456, 574], [686, 526, 746, 574], [806, 40, 862, 214], [806, 246, 866, 296]];
const inObst = (x, y, m = 8) => OBSTACLE_BOXES.some(([a, b, c, d]) => x > a - m && x < c + m && y > b - m && y < d + m);

// ---- gemalte Kleinteile des Rands ----
function schneemann(S, x, y, s = 1) {
  S.ell(x + 3 * s, y + 1, 14 * s, 3.4 * s, C.shade);
  S.circ(x, y - 7 * s, 9 * s, C.s0, { stroke: INK, sw: 2 }); S.circ(x, y - 20 * s, 7 * s, C.s0, { stroke: INK, sw: 2 }); S.circ(x, y - 30 * s, 5.4 * s, C.s0, { stroke: INK, sw: 2 });
  S.path(`M${f(x - 7 * s)} ${f(y - 17 * s)} Q${f(x)} ${f(y - 14 * s)} ${f(x + 7 * s)} ${f(y - 17 * s)}`, null, { stroke: C.red, sw: 3 * s });
  S.path(`M${f(x + 4 * s)} ${f(y - 16 * s)} l${f(3 * s)} ${f(8 * s)}`, null, { stroke: C.red, sw: 2.4 * s });
  S.path(`M${f(x)} ${f(y - 30 * s)} l${f(8 * s)} ${f(1.4 * s)} l${f(-8 * s)} ${f(1.6 * s)} Z`, '#ee8a2a', { sw: 1 });
  S.circ(x - 2 * s, y - 32 * s, 0.9, INK); S.circ(x + 2 * s, y - 32 * s, 0.9, INK);
  [[-1, -9], [1, -6], [-1, -3]].forEach(([dx, dy]) => S.circ(x + dx * s, y + dy * s - 3, 0.9, INK));
  S.path(`M${f(x - 8 * s)} ${f(y - 21 * s)} l${f(-9 * s)} ${f(-6 * s)} M${f(x + 8 * s)} ${f(y - 21 * s)} l${f(9 * s)} ${f(-8 * s)}`, null, { stroke: INK, sw: 2.4 }); S.path(`M${f(x - 8 * s)} ${f(y - 21 * s)} l${f(-9 * s)} ${f(-6 * s)} M${f(x + 8 * s)} ${f(y - 21 * s)} l${f(9 * s)} ${f(-8 * s)}`, null, { stroke: C.woodL, sw: 1.2 });
}
function trockengestell(S, x, y, s = 1, n = 5) {
  S.ell(x + 3, y + 1, 22 * s, 3.4 * s, C.shade);
  P(`M${f(x - 20 * s)} ${f(y)} L${f(x - 14 * s)} ${f(y - 30 * s)} M${f(x + 20 * s)} ${f(y)} L${f(x + 14 * s)} ${f(y - 30 * s)} M${f(x - 18 * s)} ${f(y - 26 * s)} H${f(x + 18 * s)}`, S, null, { stroke: INK, sw: 4.4 });
  P(`M${f(x - 20 * s)} ${f(y)} L${f(x - 14 * s)} ${f(y - 30 * s)} M${f(x + 20 * s)} ${f(y)} L${f(x + 14 * s)} ${f(y - 30 * s)} M${f(x - 18 * s)} ${f(y - 26 * s)} H${f(x + 18 * s)}`, S, null, { stroke: C.woodL, sw: 2.2 });
  for (let k = 0; k < n; k++) { const fx = x - 14 * s + k * 28 * s / (n - 1); P(`M${f(fx)} ${f(y - 26 * s)} V${f(y - 22 * s)}`, S, null, { stroke: INK, sw: 0.8 }); fisch(S, fx, y - 14 * s, Math.PI / 2, 0.8 * s, k % 2 ? C.fish : '#b9c8d4'); }
  haube(S, x - 18 * s, x + 18 * s, y - 27 * s, 2.6 * s);
}
function boot(S, x, y, s = 1, dir = 1, kopf = false) { // Fischerboot, auf dem Eis liegend
  S.ell(x + 2, y + 1, 26 * s, 4.4 * s, C.shade);
  const X = (v) => f(x + v * s * dir), Y = (v) => f(y + v * s);
  P(`M${X(-24)} ${Y(-9)} Q${X(-20)} ${Y(2)} ${X(0)} ${Y(3)} Q${X(20)} ${Y(2)} ${X(27)} ${Y(-11)} Q${X(10)} ${Y(-6)} ${X(-24)} ${Y(-9)} Z`, S, C.blue, { sw: 2.2 });
  P(`M${X(-22)} ${Y(-6)} Q${X(0)} ${Y(-3)} ${X(25)} ${Y(-8)}`, S, null, { stroke: C.cream, sw: 1.6 });
  P(`M${X(-16)} ${Y(-9)} Q${X(0)} ${Y(-5)} ${X(18)} ${Y(-10)} L${X(14)} ${Y(-13)} Q${X(0)} ${Y(-9)} ${X(-18)} ${Y(-12)} Z`, S, C.woodL, { sw: 1.4 });
  haube(S, x - 20 * s, x + 20 * s, y - 12 * s, 3);
}
function pelz(S, x, y, s = 1, dir = 1) { S.ell(x, y, 6 * s, 3.4 * s, C.fur, { stroke: INK, sw: 1.4 }); S.path(`M${f(x - 5 * s)} ${f(y - 1)} q${f(2 * s)} ${f(-3.4 * s)} ${f(5 * s)} ${f(-3.2 * s)} q${f(4 * s)} ${f(0.2 * s)} ${f(5 * s)} ${f(3 * s)}`, C.fur, { sw: 1.2 }); }
function dorfler(S, x, y, o = {}) { person(S, x, y, { shirt: o.shirt ?? C.blue, pants: C.woodD, hat: null, hair: '#6e4d2a', pose: o.pose ?? 'stand', dir: o.dir ?? 1, s: o.s ?? 0.95, scarf: o.scarf ?? C.red, tool: o.tool }); pelz(S, x, y - 30 * (o.s ?? 0.95), o.s ?? 0.95); }
function steg(S) { // Landungssteg Frostmark: Planken auf Pfählen ins Hafenbecken
  const x0 = 940, x1 = 980, y0 = 440, y1 = 548;
  S.ell(962, y1 + 3, 26, 4, C.shade);
  P(`M${x0} ${y0} L${x1} ${y0 + 2} L${x1 + 2} ${y1} L${x0 - 2} ${y1 - 2} Z`, S, C.plank, { sw: 2.6 });
  for (let y = y0 + 8; y < y1 - 2; y += 9) P(`M${x0 - 1} ${y} L${x1 + 1} ${y + 1}`, S, null, { stroke: C.woodD, sw: 1.1, op: 0.9 });
  [[x0 - 4, y0 + 20], [x1 + 4, y0 + 20], [x0 - 4, y0 + 62], [x1 + 4, y0 + 62], [x0 - 4, y1 - 4], [x1 + 4, y1 - 4]].forEach(([x, y]) => { P(`M${x} ${y} V${y - 10}`, S, null, { stroke: INK, sw: 5.4 }); P(`M${x} ${y} V${y - 10}`, S, null, { stroke: C.woodD, sw: 3 }); S.ell(x, y - 10, 3, 1.6, C.woodL, { stroke: INK, sw: 1 }); haube(S, x - 3.4, x + 3.4, y - 11, 2.4); });
  fass(S, 952, 470, 0.8); kiste(S, 968, 494, 0.8, C.plank, true);
  halo(S, 986, 436, 10, C.lightD, 0.9); P('M986 450 V434', S, null, { stroke: INK, sw: 2 }); S.circ(986, 432, 3, C.light, { stroke: INK, sw: 1.2 });
}
function tor(S) { // Frostmark-Tor: zwei geschnitzte Pfosten mit Wellenband, Wimpelkette darüber (nicht über dem Weg)
  [[880, 202], [880, 264]].forEach(([x, y], i) => {
    S.ell(x + 3, y + 1, 12, 3.4, C.shade);
    P(`M${x - 6} ${y} Q${x - 7} ${y - 30} ${x - 5} ${y - 62} L${x + 5} ${y - 62} Q${x + 7} ${y - 30} ${x + 6} ${y} Q${x} ${y + 2} ${x - 6} ${y} Z`, S, C.woodL, { sw: 2.4 });
    P(`M${x + 1} ${y - 60} Q${x + 3} ${y - 30} ${x + 4} ${y - 2}`, S, null, { stroke: C.woodD, sw: 2.4, op: 0.6 });
    for (let k = 0; k < 3; k++) P(`M${x - 5} ${y - 14 - k * 11} q2.5 -3 5 0 q2.5 3 5 0`, S, null, { stroke: C.blue, sw: 1.8 });
    S.circ(x, y - 66, 5.6, C.cream, { stroke: INK, sw: 2 }); S.circ(x - 1.8, y - 67, 0.9, INK); S.circ(x + 1.8, y - 67, 0.9, INK); P(`M${x - 2} ${y - 63.6} q2 1.4 4 0`, S, null, { stroke: INK, sw: 0.9 });
    haube(S, x - 7, x + 7, y - 62, 3);
  });
  P('M880 138 Q880 150 880 156', S, null, { stroke: INK, sw: 0 });
  wimpel(S, [[880, 142], [890, 150], [906, 156], [922, 150], [938, 142]], { sag: 6, gap: 12, colors: [C.red, C.blueL, C.cream, C.ochreL], size: 5 });
  // Wegweiser mit Fischsymbol
  P('M866 272 V244', S, null, { stroke: INK, sw: 4 }); P('M866 272 V244', S, null, { stroke: C.woodL, sw: 2 });
  P('M860 250 L884 247 L888 254 L884 260 L860 262 Z', S, C.plank, { sw: 1.8 }); fisch(S, 872, 254, 0, 0.62, C.fish);
}

// ---- Bodenmalerei (flach, höchstens r 2,5 px) ----
export function bodenDetail(S, cl) {
  const r = rng(404), blk = blockedSet(), ps = pathSet();
  const near = (x, y, d) => cl.some((p) => Math.abs(p.x - x) < d && Math.abs(p.y - y) < d && Math.hypot(p.x - x, p.y - y) < d);
  let n = 0;
  for (let i = 0; i < 900 && n < 330; i++) {
    const x = -330 + r() * 1580, y = r() * 660;
    if (inObst(x, y, 4) || near(x, y, 24) || inSea(x, y) || inBay(x, y) || (x > 40 && x < 860 && y > 40 && y < 620 && blk.has(Math.floor((x - 50) / 40) + ',' + Math.floor((y - 50) / 40))) || (x > 870 && x < 1240 && y > 100 && y < 450)) continue;
    n++; const k = r();
    if (k < 0.24) { // Schneekristall (Sechsstern)
      for (let a = 0; a < 3; a++) { const an = a * Math.PI / 3 + 0.3; S.path(`M${f(x - Math.cos(an) * 3)} ${f(y - Math.sin(an) * 3)} L${f(x + Math.cos(an) * 3)} ${f(y + Math.sin(an) * 3)}`, null, { stroke: '#ffffff', sw: 1.1 }); }
    } else if (k < 0.42) { // Pfotenspur
      const a = r() * 6.28; for (let m = 0; m < 4; m++) S.ell(x + Math.cos(a) * m * 6 + (m % 2) * 2, y + Math.sin(a) * m * 6 + (m % 2 ? 2 : -2), 1.5, 1.1, C.s3, { op: 0.9 });
    } else if (k < 0.62) { // Grashalme, die aus dem Schnee ragen
      S.path(`M${f(x)} ${f(y)} q${f(-1)} ${f(-5)} ${f(-3)} ${f(-6)} M${f(x + 1)} ${f(y)} q${f(1)} ${f(-6)} ${f(3)} ${f(-7)} M${f(x + 2)} ${f(y)} q${f(3)} ${f(-3)} ${f(6)} ${f(-3)}`, null, { stroke: '#b3a47a', sw: 1.2 });
      S.ell(x + 1, y + 1, 5, 1.6, C.s3, { op: 0.6 });
    } else if (k < 0.78) { S.ell(x, y, 2.3, 1.7, C.s4, { stroke: INK, sw: 0.8 }); S.ell(x - 0.5, y - 0.6, 1, 0.6, C.s0); }
    else { S.path(`M${f(x - 8)} ${f(y)} q8 -4 16 0`, null, { stroke: C.s3, sw: 1.6, op: 0.8 }); S.path(`M${f(x - 5)} ${f(y + 3)} q6 -3 11 0`, null, { stroke: C.s3, sw: 1.2, op: 0.7 }); }
  }
  // Glatteis-Pfützen: flache, glasige Eisflecken (nur Zeichnung, bebaubar)
  [[250, 96], [560, 92], [706, 384], [304, 424], [160, 316], [548, 330], [786, 426], [484, 548], [420, 112], [236, 220], [800, 330]].forEach(([x, y], i) => { const rx = 20 + (i % 3) * 6; S.ell(x + 1, y + 2, rx + 2, 8, C.s3, { op: 0.5 }); S.ell(x, y, rx, 8.4, C.i0, { stroke: INK, sw: 1.6 }); S.ell(x - 3, y - 1.4, rx * 0.6, 3.4, '#ffffff', { op: 0.85 }); S.path(`M${f(x - rx * 0.5)} ${f(y + 3)} l${f(rx * 0.4)} ${f(-2)}`, null, { stroke: C.i2, sw: 1.2 }); });
}

export function rand(S, cl) {
  bodenDetail(S, cl);
  const r = rng(77), items = [], put = (y, fn) => items.push({ y, fn });
  const ok = (x, y, d = 30) => !inField(x, y) && !near(x, y, d) && !inSea(x, y) && !inBay(x, y) && !items.some((t) => Math.hypot(t.x - x, (t.y - y) * 1.5) < t.d && t.tree);
  const near = (x, y, d) => cl.some((p) => Math.hypot(p.x - x, p.y - y) < d);
  const nearT = (x, y) => items.some((t) => t.tree && Math.hypot(t.x - x, (t.y - y) * 1.6) < 26);
  const tree = (x, y, s, kind = 't') => { items.push({ x, y, d: 26, tree: true, y2: y, fn: () => (kind === 't' ? tanne(S, x, y, s) : fels(S, x, y, s)) }); };
  const dorfX = (x, y) => x > 858 && x < 1250 && y > 90 && y < 470;
  // Nordwand-Eisklippen (oberer Rand): Fuß bei y ~ 40, nur unteres Stück sichtbar
  for (let x = -330; x < 1240; x += 40 + r() * 36) {
    if ((x > 60 && x < 200) || (x > 790 && x < 870)) continue;
    const w = 54 + r() * 50, h = 36 + r() * 26, y = 38 + r() * 8;
    items.push({ y, x, fn: () => {
      S.ell(x + w * 0.1, y + 2, w * 0.62, 5, C.shade);
      const L = x - w / 2, R = x + w / 2;
      P(`M${f(L)} ${f(y)} Q${f(L - 3)} ${f(y - h * 0.5)} ${f(L + w * 0.18)} ${f(y - h * 0.8)} L${f(x - w * 0.06)} ${f(y - h)} L${f(x + w * 0.2)} ${f(y - h * 0.7)} L${f(R - w * 0.1)} ${f(y - h * 0.5)} Q${f(R + 3)} ${f(y - h * 0.2)} ${f(R)} ${f(y)} Q${f(x)} ${f(y + 3)} ${f(L)} ${f(y)} Z`, S, C.i1, { sw: 2.6 });
      P(`M${f(x + w * 0.02)} ${f(y - h * 0.95)} L${f(x + w * 0.2)} ${f(y - h * 0.7)} L${f(R - w * 0.1)} ${f(y - h * 0.5)} Q${f(R + 3)} ${f(y - h * 0.2)} ${f(R)} ${f(y)} Q${f(x + w * 0.2)} ${f(y + 2)} ${f(x - w * 0.1)} ${f(y)} Z`, S, C.i2, { stroke: null });
      P(`M${f(x - w * 0.2)} ${f(y)} L${f(x - w * 0.1)} ${f(y - h * 0.6)} M${f(x + w * 0.1)} ${f(y)} L${f(x + w * 0.04)} ${f(y - h * 0.5)}`, S, null, { stroke: '#ffffff', sw: 2.6, op: 0.8 });
      haube(S, L + 3, R - 3, y - h * 0.62, 4); zapfen(S, L + 3, R - 3, y, Math.round(w / 12), 6, Math.round(x));
    } });
  }
  // Küstenwald links oben, Wald rechts, Randbäume oben/unten
  for (let i = 0; i < 520; i++) {
    const x = -330 + r() * 1580, y = -4 + r() * 660;
    const left = x < 40 && y < 330, right = x > 1050, top = y < 52 && !(x > 60 && x < 200) && !(x > 800 && x < 870), bot = y > 612 && x > 180 && x < 700;
    if (!(left || right || top || bot)) continue;
    if (!ok(x, y, 32) || nearT(x, y) || dorfX(x, y) || (x > 38 && x < 146 && y > 190 && y < 310) || inObst(x, y, 10)) continue;
    const dens = left ? 1 : right ? 0.9 : 0.8; if (r() > dens) continue;
    if (r() < 0.12) tree(x, y, 0.8 + r() * 0.3, 'f'); else tree(x, y, 0.72 + r() * 0.5);
    if (bot) items[items.length - 1].fn = () => {}; // unterer Rand ohne Bäume (Mensch 11.12.): Platz bleibt reserviert, damit die übrigen Bäume gleich bleiben
  }
  // Eisberge im Meereis (links), Packeis, Schneeinseln
  const berg = (x, y, s) => items.push({ y, x, fn: () => {
    S.ell(x + 6 * s, y + 3, 46 * s, 8 * s, C.shade);
    P(`M${f(x - 46 * s)} ${f(y)} Q${f(x - 50 * s)} ${f(y - 22 * s)} ${f(x - 30 * s)} ${f(y - 34 * s)} L${f(x - 18 * s)} ${f(y - 58 * s)} L${f(x - 4 * s)} ${f(y - 40 * s)} L${f(x + 12 * s)} ${f(y - 64 * s)} L${f(x + 26 * s)} ${f(y - 32 * s)} Q${f(x + 48 * s)} ${f(y - 22 * s)} ${f(x + 46 * s)} ${f(y)} Q${f(x)} ${f(y + 5 * s)} ${f(x - 46 * s)} ${f(y)} Z`, S, C.i1, { sw: 2.8 });
    P(`M${f(x + 12 * s)} ${f(y - 64 * s)} L${f(x + 26 * s)} ${f(y - 32 * s)} Q${f(x + 48 * s)} ${f(y - 22 * s)} ${f(x + 46 * s)} ${f(y)} Q${f(x + 20 * s)} ${f(y + 3)} ${f(x + 4 * s)} ${f(y)} L${f(x + 8 * s)} ${f(y - 40 * s)} Z`, S, C.i2, { stroke: null });
    P(`M${f(x - 18 * s)} ${f(y - 58 * s)} L${f(x - 14 * s)} ${f(y - 8 * s)} M${f(x - 34 * s)} ${f(y - 30 * s)} L${f(x - 40 * s)} ${f(y - 6 * s)}`, S, null, { stroke: '#ffffff', sw: 2.8 * s, op: 0.85 });
    haube(S, x - 22 * s, x - 2 * s, y - 52 * s, 4 * s); haube(S, x + 6 * s, x + 24 * s, y - 58 * s, 4 * s);
  } });
  berg(-200, 470, 1.1); berg(-90, 400, 0.8); berg(-290, 560, 0.9); berg(-250, 640, 0.5);
  [[-250, 400, 0.8], [-150, 470, 0.7], [-20, 470, 0.5], [-330, 500, 0.7], [-60, 440, 0.4]].forEach(([x, y, s]) => items.push({ y, x, fn: () => S.add(prop('eisscholle', x, y, s)) }));
  items.push({ y: 430, x: -310, fn: () => S.add(prop('schneeinsel', -310, 430, 1.1)) });
  items.push({ y: 610, x: -170, fn: () => S.add(prop('schneeinsel', -170, 604, 0.7)) });
  // Wrack "Eisvogel" im Packeis (Prop eisschiff), steckt schräg im Eis
  items.push({ y: 556, x: -260, fn: () => { S.ell(-256, 558, 60, 9, C.shade); S.add(prop('eisschiff', -260, 556, 0.9)); } });
  // Eingang: Eisstraßen-Pfosten, Warnschild, umgestürzter Schlitten und verstreuter Fang, Fischer auf der Flucht
  [-330, -250, -170, -100, -30].forEach((x, i) => items.push({ y: 586, x, fn: () => pfosten(S, x, 584 + (i % 2) * 2, 1, i % 2 ? C.red : C.ochre) }));
  items.push({ y: 530, x: -55, fn: () => { // Warnschild: gesprungenes Eis
    P('M-62 536 V506 M-48 536 V502', S, null, { stroke: INK, sw: 5.4 }); P('M-62 536 V506 M-48 536 V502', S, null, { stroke: C.woodL, sw: 3 });
    P('M-70 510 L-42 504 L-40 480 L-68 484 Z', S, C.cream, { sw: 2.2 });
    P('M-62 498 L-56 490 L-52 498 L-48 492', S, null, { stroke: C.i4, sw: 2 }); S.circ(-54, 504, 1.4, C.red);
    P('M-58 484 l3 -4 M-48 482 l3 -4', S, null, { stroke: INK, sw: 1.6 }); } });
  items.push({ y: 598, x: -20, fn: () => { // umgekippter Schlitten (neben dem Weg auf dem Meereis)
    S.ell(-20, 604, 28, 4.4, C.shade);
    P('M-42 598 H2 Q10 598 8 588', S, null, { stroke: INK, sw: 4.4 }); P('M-42 598 H2 Q10 598 8 588', S, null, { stroke: C.gray, sw: 2.2 });
    P('M-36 596 L-32 576 L4 582 L2 596 Z', S, C.plank, { sw: 2 }); P('M-34 588 L2 589', S, null, { stroke: C.woodD, sw: 1.2 });
    [[-52, 590, 0.3], [-66, 596, -0.5], [-24, 612, 0.1], [20, 600, 2.4], [-80, 604, 0.2], [30, 586, 0.5], [-40, 574, 1.2]].forEach(([x, y, a], i) => fisch(S, x, y, a, 0.9, i % 2 ? C.fish : '#b9c8d4'));
    kiste(S, 14, 580, 0.8, C.plank, true); } });
  if (!MODE.nm) items.push({ y: 538, x: -6, fn: () => dorfler(S, -6, 538, { shirt: C.ochre, pose: 'run', dir: 1, s: 0.95 }) });
  // Steine, Schneewehen im Norden des Meereises
  [[-280, 305, 1], [-180, 300, 0.8], [-60, 292, 0.9]].forEach(([x, y, s]) => items.push({ y, x, fn: () => fels(S, x, y, s) }));

  // ---- Dorf Frostmark (rechts): Tor, Häuser, Gestelle, Boote, Dorfbewohner ----
  tor(S);
  const H = [[930, 178, 50, 32, C.woodL, C.red, {}], [1004, 162, 58, 36, '#d6a15a', C.blue, { roofD: C.blueD, roofL: C.blueL, shutter: C.red }], [1086, 186, 54, 34, C.woodL, C.ochre, { roofD: C.ochreD, roofL: C.ochreL }],
    [928, 312, 52, 32, '#c78a4c', C.blue, { roofD: C.blueD, roofL: C.blueL, shutter: C.red }], [1008, 322, 60, 36, C.woodL, C.red, {}], [1090, 330, 54, 32, '#d6a15a', C.ochre, { roofD: C.ochreD, roofL: C.ochreL, shutter: C.blue }],
    [1180, 200, 54, 34, C.woodL, C.red, {}], [1186, 336, 52, 32, '#d6a15a', C.blue, { roofD: C.blueD, roofL: C.blueL }]];
  H.forEach(([x, y, w, h, wall, roof, o], i) => items.push({ y, x, fn: () => { haus(S, x, y, w, h, wall, roof, { lit: !MODE.nm || i % 3 === 0, roofH: w * 0.5, doorX: i % 2 ? w * 0.22 : -w * 0.24, winX: i % 2 ? -w * 0.28 : w * 0.3, chX: i % 2 ? -w * 0.28 : w * 0.3, ...o }); if (!MODE.nm || i % 3 === 0) anim(S, MODE.nm ? 'rauch-faden-nacht' : 'rauch-faden', x + (i % 2 ? -w * 0.28 : w * 0.3), y - h - w * 0.5 * 0.55 - 10, 'rise', { phase_s: -(i * 1.3) % 6, scale: 0.7 }); } }));
  items.push({ y: 266, x: 910, fn: () => trockengestell(S, 912, 292, 1, 5) }); items.push({ y: 148, x: 960, fn: () => trockengestell(S, 962, 142, 0.9, 4) });
  items.push({ y: 376, x: 1050, fn: () => boot(S, 1040, 392, 1, 1) }); items.push({ y: 396, x: 1150, fn: () => boot(S, 1150, 404, 0.9, -1) });
  items.push({ y: 266, x: 980, fn: () => schlitten(S, 986, 276, 0.9) });
  items.push({ y: 250, x: 1060, fn: () => schneemann(S, 1062, 280, 1) });
  items.push({ y: 280, x: 1040, fn: () => { fass(S, 1048, 292, 0.85); fass(S, 1062, 296, 0.8, '#b98048'); } });
  items.push({ y: 160, x: 1048, fn: () => { kiste(S, 1048, 168, 0.9, C.plank, true); kiste(S, 1062, 170, 0.8); } });
  if (!MODE.nm) items.push({ y: 255, x: 902, fn: () => dorfler(S, 896, 276, { shirt: C.red, pose: 'cheer', dir: -1 }) });
  if (!MODE.nm) items.push({ y: 160, x: 952, fn: () => dorfler(S, 950, 214, { shirt: C.teal, pose: 'wave', dir: -1, s: 0.9 }) });
  if (!MODE.nm) items.push({ y: 270, x: 1000, fn: () => dorfler(S, 1020, 292, { shirt: C.blueL, pose: 'korb', dir: 1, s: 0.88 }) });
  if (!MODE.nm) items.push({ y: 300, x: 1075, fn: () => person(S, 1078, 292, { shirt: C.ochre, pants: C.woodD, hat: null, hair: '#6e4d2a', pose: 'stand', dir: -1, s: 0.62, scarf: C.red }) });
  items.push({ y: 560, x: 1000, fn: () => steg(S) });
  // Laternen am Platz (kleine Stimmungslichter)
  [[922, 210], [978, 264], [1044, 204]].forEach(([x, y]) => items.push({ y, x, fn: () => { halo(S, x, y - 34, 11, C.lightD, 1); S.add(prop('laterne', x, y, 0.62, null)); (S.lights.laternen ||= []).push({ x, y: y - 40, r: 7 }); } }));
  // Hafenbecken: Frostmark-Schiff "Eisvogel II" und Fischerboote im Eis
  items.push({ y: 584, x: 1180, fn: () => { S.ell(1184, 590, 60, 9, C.shade); S.add(prop('eisschiff', 1180, 586, 1.1)); } });
  items.push({ y: 540, x: 1060, fn: () => boot(S, 1060, 560, 0.9, 1) });
  // Walskelett? nein: gefrorene Bucht, Möwen kommen als Figuren
  // Rand-Wald rechts hinter dem Dorf, Klippen oben rechts
  items.sort((a, b) => a.y - b.y).forEach((t) => t.fn());
  // Eisfelder im Hafen/unten rechts mit Funkeln stehen in bewegung()
}

export function bewegung(S) {
  const r = rng(808);
  // Flamme des Frostfeuers, Fahnen
  anim(S, 'fahne-frost', 880, 138, 'wave', { phase_s: -0.7 });
  anim(S, 'fahne-frost', 884, 190, 'wave', { phase_s: -0.2, scale: 0.7 });
  anim(S, MODE.nm ? 'rauch-faden-nacht' : 'rauch-faden', 548, 190, 'rise', { phase_s: -2.5, scale: 0.8 });
  // Orcas in der Hafenbucht und in der Rinne
  anim(S, 'orca', 880, 600, 'tauchen', { phase_s: -2 }); anim(S, 'orca', 1230, 600, 'tauchen', { phase_s: -6, scale: 0.9 }); anim(S, 'orca', -210, 668, 'tauchen', { phase_s: -4, scale: 1.1 });
  // Möwen und Schneeeulen: gleiten über dem Hafen
  [[900, 90, -1], [1080, 410, -4], [560, 20, -7], [-200, 380, -2.5]].forEach(([x, y, ph]) => anim(S, 'moewe', x, y, 'gull', { phase_s: ph }));
  // Wasserglanz in der Bucht und der Rinne, Eisfunkeln auf Meereis, Weg und Schnee
  for (let i = 0; i < 24; i++) { const x = 740 + r() * 500, y = 510 + r() * 150; if (inBay(x, y)) anim(S, 'eisglitzer', x, y, 'glitzer', { phase_s: -r() * 3, scale: 0.8 + r() * 0.5 }); }
  for (let i = 0; i < 22; i++) { const x = -660 + r() * 780, y = 350 + r() * 300; if (inSea(x, y)) anim(S, 'eisglitzer', x, y, 'glitzer', { phase_s: -r() * 3, scale: 0.8 + r() * 0.5 }); }
  const blk = blockedSet();
  for (let i = 0; i < 40; i++) { const x = 60 + r() * 780, y = 56 + r() * 548, c = Math.floor((x - 50) / 40), rw = Math.floor((y - 50) / 40); if (blk.has(c + ',' + rw) || inBay(x, y)) continue; anim(S, 'eisglitzer', x, y, 'glitzer', { phase_s: -r() * 3, scale: 0.5 + r() * 0.3, tau: true }); }
  for (let i = 0; i < 22; i++) { const x = r() < 0.5 ? -330 + r() * 360 : 870 + r() * 330, y = 20 + r() * 300; anim(S, 'eisglitzer', x, y, 'glitzer', { phase_s: -r() * 3, scale: 0.6 + r() * 0.3, tau: true }); }
  // Funkeln an Eiskristallen der Grotte
  [[78, 270], [100, 268], [90, 280]].forEach(([x, y], i) => anim(S, 'eisglitzer', x, y, 'glitzer', { phase_s: -i * 1, scale: 0.7 }));
}
