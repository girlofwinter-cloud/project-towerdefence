// Bausteine Zangenangriff-Erntefest (nur flache Elemente: path, ellipse, circle, rect)
import { PROPS, propPalette, moveElements } from '/Users/yuki/project-towerdefence/src/props.js';
export const INK = '#2b1a10';
export const C = {
  // Boden (Herbstwiese, goldener Nachmittag)
  g0: '#aea84c', gL: '#bcb858', gD: '#8a8a3a', ochre: '#d9a94e', ochreD: '#c08a3c', rust: '#8a5a2b',
  sun: '#ffe2a8', sunD: '#ffc870',
  // Weg
  path: '#e8c88e', pathD: '#d6ab70', pathRim: '#7d5632', pathEdge: '#666529',
  // Laub
  leafR: '#c9562f', leafO: '#e0803a', leafY: '#e8a93a', leafL: '#f6c27a', pine: ['#4e6a30', '#5f7a3a', '#71904a', '#b5c97a'],
  // Fest
  pump: '#f08a24', pumpD: '#c9561c', pumpL: '#ffb44e', stem: '#5f7a3a',
  cream: '#f3e1b8', creamD: '#d9bf8a', timber: '#7a4d27', timberL: '#a8703a', wood: '#8a5a2b', woodD: '#6e4d2a',
  roofR: '#b6502f', roofRD: '#8a3a22', roofRL: '#d9744a', thatch: '#d9b25a', thatchD: '#b08a3a', thatchL: '#ecd078',
  red: '#c4452f', redD: '#8f2f22', blue: '#3b6ea8', blueD: '#2a4f80', green: '#5f8a3a', greenD: '#44662a', yellow: '#f2c14e', plum: '#8a4552', teal: '#4f8a80',
  stone: '#8b8c94', stoneL: '#b0b1b8', stoneD: '#5e5f68', hay: '#e8c25a', hayD: '#c4973a', hayL: '#f6dc84',
  skin: '#f1c9a0', skinD: '#d9a678', light: '#ffd166', glow: '#ffb347', white: '#fff3d2', cloth: '#f7ecd2', clothD: '#d9c9a0',
};
export const f = (n) => Math.round(n * 10) / 10;
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const tileX = (c) => 50 + 40 * c;
export const tileY = (r) => 50 + 40 * r;
export const tc = ([c, r]) => [tileX(c) + 20, tileY(r) + 20];

export class Scene {
  constructor() { this.out = []; this.anim = []; }
  add(s) { this.out.push(s); return this; }
  path(d, fill, o = {}) {
    const { stroke = INK, sw = 2.5, op, join = 'round', cap = 'round', dash } = o;
    return this.add(`<path d="${d}"${fill ? ` fill="${fill}"` : ' fill="none"'}${stroke ? ` stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="${join}"${/Z\s*$/.test(d) ? '' : ` stroke-linecap="${cap}"`}` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}${op !== undefined ? ` opacity="${op}"` : ''}/>`);
  }
  ell(cx, cy, rx, ry, fill, o = {}) {
    const { stroke, sw = 2.5, op } = o;
    return this.add(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${op !== undefined ? ` opacity="${op}"` : ''}/>`);
  }
  circ(cx, cy, r, fill, o = {}) {
    const { stroke, sw = 2.5, op } = o;
    return this.add(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${op !== undefined ? ` opacity="${op}"` : ''}/>`);
  }
  rect(x, y, w, h, rx, fill, o = {}) {
    const { stroke, sw = 2.5, op } = o;
    return this.add(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${rx ? ` rx="${f(rx)}"` : ''} fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"` : ''}${op !== undefined ? ` opacity="${op}"` : ''}/>`);
  }
  // weicher Bodenschatten (Licht von links oben: Schatten leicht nach rechts unten)
  shadow(cx, cy, rx, ry = rx * 0.22) { return this.ell(cx + rx * 0.14, cy + ry * 0.3, rx * 1.1, ry, 'rgba(70,40,12,.30)'); }
  // Verlauf: Teil mit eigener Animationsklasse (steht NICHT in der statischen Szene)
  mark(fig, x, y, klasse, extra = {}) { this.anim.push({ figur: fig, x: f(x), y: f(y), klasse, ...extra }); }
}
export const pl = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('');
const rnd1 = (t) => t.replace(/(\d+\.\d{2,})/g, (m) => String(Math.round(parseFloat(m) * 10) / 10));

// ---- Props aus dem Index (laubbaum, tanne, fels, busch, zaun, laterne) mit Herbst-Farbsatz ----
const LEAF = { red: ['#b3482a', '#c9562f', '#f0884e'], orange: ['#d4702c', '#e0803a', '#f6c27a'], gold: ['#d19a30', '#e8a93a', '#f8dc84'], green: ['#6a8a38', '#84a448', '#b5c97a'] };
export function prop(name, x, y, scale = 1, { leaf = 'orange', over = {} } = {}) {
  const pal = { ...propPalette('tag', null), round: LEAF[leaf], fruit: '#f2c14e', trunk: ['#6e4d2a', '#7a5530'], rock: ['#8b8c94', '#b8b9c0'], pine: C.pine, ...over };
  const svg = PROPS[name].shape.svg(pal);
  const [fx, fy] = PROPS[name].foot;
  return rnd1(moveElements(svg, x - fx * scale, y - fy * scale, scale));
}
export const baum = (S, x, y, s = 0.8, leaf = 'orange') => S.add(prop('laubbaum', x, y, s, { leaf }));
export const tanne = (S, x, y, s = 0.8) => S.add(prop('tanne', x, y, s));
export const fels = (S, x, y, s = 1) => S.add(prop('fels', x, y, s));
export const busch = (S, x, y, s = 0.8, leaf = 'green') => S.add(prop('busch', x, y, s, { leaf, over: { round: LEAF[leaf], pine: C.pine } }));

export function tuft(S, x, y, s = 1, c = C.gD) { S.path(`M${f(x)} ${f(y)} q${f(2 * s)} ${f(-6 * s)} ${f(3 * s)} 0 q${f(1.5 * s)} ${f(-7 * s)} ${f(3 * s)} 0 q${f(1.5 * s)} ${f(-5 * s)} ${f(3 * s)} 0`, null, { stroke: c, sw: 1.7 }); }
export function leafDot(S, x, y, k) { const c = [C.leafO, C.leafR, C.leafY][k % 3]; S.path(`M${f(x - 3)} ${f(y)} Q${f(x)} ${f(y - 4.2)} ${f(x + 3.2)} ${f(y - 0.4)} Q${f(x)} ${f(y + 3)} ${f(x - 3)} ${f(y)} Z`, c, { stroke: 'rgba(43,26,16,.55)', sw: 1 }); }
export function pool(S, x, y, rx, ry, color = '#ffb347', k = 1) { [[1, 0.06], [0.72, 0.08], [0.48, 0.1], [0.26, 0.13]].forEach(([m, o]) => S.ell(x, y, rx * m, ry * m, color, { op: Math.min(0.5, o * k) })); }
export function halo(S, x, y, r, color = '#ffb347', k = 1) { [[1, 0.07], [0.68, 0.1], [0.4, 0.16]].forEach(([m, o]) => S.circ(x, y, r * m, color, { op: Math.min(0.6, o * k) })); }

// ---- Wimpelkette: Girlande aus Fähnchen (Dreiecke) an einer durchhängenden Leine ----
const FEST = ['#c4452f', '#f2c14e', '#5f8a3a', '#3b6ea8', '#e0803a', '#fff3d2'];
export function wimpel(S, pts, { sag = 9, gap = 13, size = 5.2, colors = FEST } = {}) {
  let d = '', i = 0;
  const flags = [];
  for (let k = 0; k + 1 < pts.length; k++) {
    const [x0, y0] = pts[k], [x1, y1] = pts[k + 1];
    const len = Math.hypot(x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + sag * Math.min(1.3, len / 70);
    d += `${k ? '' : `M${f(x0)} ${f(y0)}`}Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`;
    const n = Math.max(2, Math.round(len / gap));
    for (let j = 1; j < n; j++) { const t = j / n, u = 1 - t; flags.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1, 0]); }
  }
  S.path(d, null, { stroke: INK, sw: 1.5 });
  flags.forEach(([x, y], j) => S.path(`M${f(x - size * 0.62)} ${f(y)} L${f(x + size * 0.62)} ${f(y)} L${f(x + (j % 2 ? 0.5 : -0.5))} ${f(y + size * 1.55)} Z`, colors[j % colors.length], { stroke: INK, sw: 1.2 }));
}
// Laterne (Kürbis- oder Papierlaterne) an einem Punkt, kleine Quelle
export function lampion(S, x, y, s = 1, c = C.pump) {
  if (x > -330 && x < 1230) S.mark('licht-lampion', x, y + s, 'glitzer', { phase_s: -f(((x * 7 + y * 3) % 30) / 10) });
  S.circ(x, y, 9 * s, C.glow, { op: 0.18 });
  S.path(`M${f(x)} ${f(y - 5.6 * s)} V${f(y - 3.6 * s)}`, null, { stroke: INK, sw: 1.4 });
  S.path(`M${f(x - 3.8 * s)} ${f(y - 3 * s)} Q${f(x)} ${f(y - 5.6 * s)} ${f(x + 3.8 * s)} ${f(y - 3 * s)} Q${f(x + 5.2 * s)} ${f(y + 2 * s)} ${f(x + 3.8 * s)} ${f(y + 5 * s)} Q${f(x)} ${f(y + 7 * s)} ${f(x - 3.8 * s)} ${f(y + 5 * s)} Q${f(x - 5.2 * s)} ${f(y + 2 * s)} ${f(x - 3.8 * s)} ${f(y - 3 * s)} Z`, c, { sw: 1.5 });
  S.ell(x, y + 1 * s, 2.3 * s, 3 * s, C.light, { op: 0.9 });
}
// Pfosten mit Fähnchen-Anker (Mast), Fuß bei (x, y), Höhe h
export function mast(S, x, y, h, w = 4.4) {
  S.shadow(x, y + 1, 7, 2);
  S.path(`M${f(x - w / 2)} ${f(y)} L${f(x - w / 2 + 0.3)} ${f(y - h)} L${f(x + w / 2 - 0.3)} ${f(y - h)} L${f(x + w / 2)} ${f(y)} Z`, C.wood, { sw: 2.2 });
  S.path(`M${f(x + 0.6)} ${f(y - 1)} L${f(x + w / 2 - 0.5)} ${f(y - 1)} L${f(x + w / 2 - 0.9)} ${f(y - h + 1)} L${f(x + 0.6)} ${f(y - h + 1)} Z`, C.woodD, { stroke: null, op: 0.7 });
  S.circ(x, y - h - 1.4, 2.6, C.yellow, { stroke: INK, sw: 1.6 });
}

// ---- Kürbis (Fuß bei (x, y), Breite 2*r) ----
export function kuerbis(S, x, y, r = 7, c = C.pump, cd = C.pumpD) {
  S.shadow(x + 1, y + 1, r * 1.1, r * 0.28);
  S.path(`M${f(x - r * 0.6)} ${f(y - r * 1.5)} Q${f(x)} ${f(y - r * 1.9)} ${f(x + r * 0.6)} ${f(y - r * 1.5)}`, null, { stroke: C.stem, sw: 2.2 });
  S.ell(x - r * 0.52, y - r * 0.82, r * 0.62, r * 0.82, cd, { stroke: INK, sw: 1.7 });
  S.ell(x + r * 0.52, y - r * 0.82, r * 0.62, r * 0.82, cd, { stroke: INK, sw: 1.7 });
  S.ell(x, y - r * 0.85, r * 0.7, r * 0.88, c, { stroke: INK, sw: 1.9 });
  S.path(`M${f(x - r * 0.18)} ${f(y - r * 1.66)} Q${f(x - r * 0.3)} ${f(y - r * 0.85)} ${f(x - r * 0.16)} ${f(y - r * 0.06)} M${f(x + r * 0.25)} ${f(y - r * 1.6)} Q${f(x + r * 0.36)} ${f(y - r * 0.85)} ${f(x + r * 0.22)} ${f(y - r * 0.08)}`, null, { stroke: cd, sw: 1.2 });
  S.path(`M${f(x - r * 0.34)} ${f(y - r * 1.4)} Q${f(x - r * 0.52)} ${f(y - r * 1.05)} ${f(x - r * 0.4)} ${f(y - r * 0.7)}`, null, { stroke: C.pumpL, sw: 1.6, op: 0.9 });
  S.path(`M${f(x - 0.8)} ${f(y - r * 1.62)} q${f(r * 0.1)} ${f(-r * 0.5)} ${f(r * 0.35)} ${f(-r * 0.62)}`, null, { stroke: C.stem, sw: 2.6 });
}
export function apfel(S, x, y, r = 3.2) { S.circ(x, y - r, r, C.red, { stroke: INK, sw: 1.3 }); S.circ(x - r * 0.35, y - r * 1.3, r * 0.3, '#ffd0b0', { op: 0.8 }); }

// ---- Strohballen: runder Ballen, Fuß (x, y), Radius r ----
export function ballen(S, x, y, r = 11) {
  S.shadow(x + 1, y + 1, r * 1.1, r * 0.3);
  S.ell(x, y - r * 0.85, r, r * 0.88, C.hay, { stroke: INK, sw: 2.3 });
  S.path(`M${f(x + r * 0.15)} ${f(y - r * 1.7)} Q${f(x + r)} ${f(y - r * 1.3)} ${f(x + r * 0.95)} ${f(y - r * 0.5)} Q${f(x + r * 0.5)} ${f(y - r * 0.05)} ${f(x - r * 0.2)} ${f(y - r * 0.02)} Q${f(x + r * 0.55)} ${f(y - r * 0.5)} ${f(x + r * 0.15)} ${f(y - r * 1.7)} Z`, C.hayD, { stroke: null, op: 0.6 });
  S.ell(x, y - r * 0.85, r * 0.55, r * 0.5, 'none', { stroke: C.hayD, sw: 1.4 });
  S.ell(x, y - r * 0.85, r * 0.22, r * 0.2, 'none', { stroke: C.hayD, sw: 1.3 });
  S.path(`M${f(x - r * 0.6)} ${f(y - r * 1.45)} Q${f(x - r * 0.95)} ${f(y - r * 0.9)} ${f(x - r * 0.7)} ${f(y - r * 0.35)}`, null, { stroke: C.hayL, sw: 2, op: 0.9 });
}
export function fass(S, x, y, s = 1, band = C.timberL) {
  S.shadow(x + 1, y + 1, 10 * s, 2.6 * s);
  S.rect(x - 8 * s, y - 16 * s, 16 * s, 16 * s, 5 * s, C.wood, { stroke: INK, sw: 2.2 });
  S.path(`M${f(x - 7.4 * s)} ${f(y - 11 * s)} H${f(x + 7.4 * s)} M${f(x - 7.4 * s)} ${f(y - 5 * s)} H${f(x + 7.4 * s)}`, null, { stroke: INK, sw: 1.7 });
  S.ell(x, y - 15.5 * s, 6.6 * s, 2 * s, band, { stroke: INK, sw: 1.4 });
}
export function kiste(S, x, y, w = 24, h = 12, fill = null) {
  S.shadow(x + 2, y + 1, w * 0.55, 3);
  S.rect(x - w / 2, y - h, w, h, 1.5, C.timberL, { stroke: INK, sw: 2.2 });
  S.path(`M${f(x - w / 2 + 1)} ${f(y - h * 0.5)} H${f(x + w / 2 - 1)}`, null, { stroke: 'rgba(43,26,16,.45)', sw: 1.4 });
  if (fill) fill(x, y - h);
}

// ---- Menschen: Fuß (x, y), Größe s (1 = 27 px), dir = -1 links / +1 rechts, Posen: stand run carry fork play dance sit ----
export function mensch(S, x, y, { s = 1, dir = 1, coat = C.red, pants = '#5a4630', hair = '#4a2e1a', hat = null, pose = 'stand', skin = C.skin, apron = false, item = null } = {}) {
  const k = s, h = (v) => x + dir * v * k, Y = (v) => y - v * k;
  S.ell(x + 1.5 * k, y + 0.6 * k, 7.5 * k, 2 * k, 'rgba(70,40,12,.30)');
  const run = pose === 'run', sit = pose === 'sit';
  // Beine
  if (sit) { S.path(`M${f(x - 2.6 * k)} ${f(Y(9))} L${f(h(7))} ${f(Y(8))} L${f(h(7.5))} ${f(Y(1))}`, null, { stroke: INK, sw: 5.2 * k }); S.path(`M${f(x - 2.6 * k)} ${f(Y(9))} L${f(h(7))} ${f(Y(8))} L${f(h(7.5))} ${f(Y(1))}`, null, { stroke: pants, sw: 3 * k }); }
  else if (run) { [[-5, 0], [5.5, -1.5]].forEach(([dx, dy]) => { S.path(`M${f(x)} ${f(Y(10))} L${f(h(dx * 0.6))} ${f(Y(5 + dy))} L${f(h(dx))} ${f(Y(0.5))}`, null, { stroke: INK, sw: 5 * k }); S.path(`M${f(x)} ${f(Y(10))} L${f(h(dx * 0.6))} ${f(Y(5 + dy))} L${f(h(dx))} ${f(Y(0.5))}`, null, { stroke: pants, sw: 2.8 * k }); }); }
  else { [-2.2, 2.2].forEach((dx) => { S.path(`M${f(x + dx * k)} ${f(Y(10))} V${f(Y(0.5))}`, null, { stroke: INK, sw: 4.8 * k }); S.path(`M${f(x + dx * k)} ${f(Y(10))} V${f(Y(0.5))}`, null, { stroke: pants, sw: 2.6 * k }); }); }
  // Körper (Kittel), leicht nach vorn geneigt beim Laufen
  const lean = run ? dir * 2.2 * k : 0;
  const bx = x + lean * 0.3;
  S.path(`M${f(bx - 5 * k)} ${f(Y(9.5))} Q${f(bx - 5.6 * k)} ${f(Y(15))} ${f(x + lean - 3.6 * k)} ${f(Y(19.2))} L${f(x + lean + 3.6 * k)} ${f(Y(19.2))} Q${f(bx + 5.6 * k)} ${f(Y(15))} ${f(bx + 5 * k)} ${f(Y(9.5))} Q${f(bx)} ${f(Y(8.4))} ${f(bx - 5 * k)} ${f(Y(9.5))} Z`, coat, { sw: 2 });
  if (apron) S.path(`M${f(bx - 3.4 * k)} ${f(Y(9.6))} L${f(bx - 3 * k)} ${f(Y(15.5))} L${f(bx + 3 * k)} ${f(Y(15.5))} L${f(bx + 3.4 * k)} ${f(Y(9.6))} Z`, C.cloth, { stroke: INK, sw: 1.1 });
  // Arme
  const sx = x + lean, sy = Y(17.4);
  const arm = (ex, ey, front = true) => { S.path(`M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)}`, null, { stroke: INK, sw: 4.4 * k }); S.path(`M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)}`, null, { stroke: coat, sw: 2.4 * k }); S.circ(ex, ey, 1.7 * k, skin, { stroke: INK, sw: 1 }); };
  if (pose === 'carry') { arm(sx + dir * 4 * k, Y(23.5)); arm(sx - dir * 3 * k, Y(23)); }
  else if (pose === 'dance') { arm(sx + dir * 5.5 * k, Y(25)); arm(sx - dir * 5.5 * k, Y(23.5)); }
  else if (pose === 'run') { arm(sx + dir * 6 * k, Y(21)); arm(sx - dir * 5.2 * k, Y(13.5)); }
  else if (pose === 'fork') { arm(sx + dir * 5 * k, Y(14.5)); }
  else if (pose === 'play') { arm(sx + dir * 5 * k, Y(16.5)); arm(sx + dir * 2 * k, Y(12.5)); }
  else if (pose === 'sit') { arm(sx + dir * 5 * k, Y(13.5)); }
  else { arm(sx + dir * 4.6 * k, Y(11.5)); arm(sx - dir * 4.6 * k, Y(11.8)); }
  // Kopf
  const hx = x + lean * 1.1, hy = Y(24);
  S.circ(hx, hy, 4.6 * k, skin, { stroke: INK, sw: 1.7 });
  S.circ(hx + dir * 1.6 * k, hy - 0.4 * k, 0.8 * k, INK);
  S.path(`M${f(hx - 4.8 * k)} ${f(hy - 0.8 * k)} Q${f(hx - 4.4 * k)} ${f(hy - 6.6 * k)} ${f(hx + 0.4 * k)} ${f(hy - 5.6 * k)} Q${f(hx + 4.8 * k)} ${f(hy - 5.4 * k)} ${f(hx + 4.4 * k)} ${f(hy - 1.6 * k)} Q${f(hx + 2 * k)} ${f(hy - 3.4 * k)} ${f(hx - dir * 1 * k)} ${f(hy - 2.4 * k)} Z`, hair, { stroke: INK, sw: 1.2 });
  if (hat === 'strohhut') { S.ell(hx, hy - 3.8 * k, 7.4 * k, 2.2 * k, C.hay, { stroke: INK, sw: 1.5 }); S.path(`M${f(hx - 3.2 * k)} ${f(hy - 4.4 * k)} Q${f(hx)} ${f(hy - 9.6 * k)} ${f(hx + 3.2 * k)} ${f(hy - 4.4 * k)} Z`, C.hay, { stroke: INK, sw: 1.4 }); S.path(`M${f(hx - 3.1 * k)} ${f(hy - 5.2 * k)} H${f(hx + 3.1 * k)}`, null, { stroke: C.red, sw: 1.6 }); }
  else if (hat === 'haube') { S.path(`M${f(hx - 4.7 * k)} ${f(hy - 1 * k)} Q${f(hx - 4.5 * k)} ${f(hy - 7 * k)} ${f(hx)} ${f(hy - 6.4 * k)} Q${f(hx + 4.7 * k)} ${f(hy - 6.6 * k)} ${f(hx + 4.6 * k)} ${f(hy - 1 * k)} Q${f(hx)} ${f(hy - 3.4 * k)} ${f(hx - 4.7 * k)} ${f(hy - 1 * k)} Z`, C.cloth, { stroke: INK, sw: 1.3 }); }
  else if (hat === 'huet') { S.path(`M${f(hx - 3.6 * k)} ${f(hy - 4 * k)} L${f(hx - 2.2 * k)} ${f(hy - 10 * k)} L${f(hx + 2.4 * k)} ${f(hy - 10 * k)} L${f(hx + 3.6 * k)} ${f(hy - 4 * k)} Z`, '#4a5a30', { stroke: INK, sw: 1.4 }); S.path(`M${f(hx - 5.4 * k)} ${f(hy - 3.8 * k)} H${f(hx + 5.4 * k)}`, null, { stroke: INK, sw: 2 }); S.circ(hx + dir * 2.4 * k, hy - 8.4 * k, 1.2 * k, C.red); }
  else if (hat === 'kopftuch') { S.path(`M${f(hx - 4.8 * k)} ${f(hy)} Q${f(hx - 5 * k)} ${f(hy - 6.4 * k)} ${f(hx)} ${f(hy - 6 * k)} Q${f(hx + 5 * k)} ${f(hy - 6.4 * k)} ${f(hx + 4.8 * k)} ${f(hy)} L${f(hx - dir * 6.8 * k)} ${f(hy + 1.6 * k)} Z`, C.yellow, { stroke: INK, sw: 1.3 }); }
  if (item === 'kuerbis') kuerbisHeld(S, sx + dir * 0.5 * k, Y(24.6), 4.4 * k);
  if (item === 'gabel') { const gx = x + dir * 8.5 * k; S.path(`M${f(gx)} ${f(y + 0.5)} V${f(Y(34))}`, null, { stroke: INK, sw: 3.4 * k }); S.path(`M${f(gx)} ${f(y + 0.5)} V${f(Y(34))}`, null, { stroke: C.timberL, sw: 1.8 * k }); S.path(`M${f(gx - 3 * k)} ${f(Y(38.6))} V${f(Y(34))} H${f(gx + 3 * k)} V${f(Y(38.6))} M${f(gx)} ${f(Y(34))} V${f(Y(39.4))}`, null, { stroke: INK, sw: 2.1 * k }); }
  if (item === 'krug') { S.rect(x + dir * 5 * k - 2.2 * k, Y(16.2), 4.4 * k, 5.2 * k, 1, '#d6a45a', { stroke: INK, sw: 1.2 }); S.ell(x + dir * 5 * k, Y(16.6), 2.2 * k, 0.9 * k, C.cloth, { stroke: INK, sw: 0.9 }); }
  if (item === 'korb') { S.path(`M${f(x + dir * 4 * k - 4.6 * k)} ${f(Y(11.5))} H${f(x + dir * 4 * k + 4.6 * k)} L${f(x + dir * 4 * k + 3.6 * k)} ${f(Y(5))} H${f(x + dir * 4 * k - 3.6 * k)} Z`, C.timberL, { sw: 1.4 }); S.circ(x + dir * 4 * k - 1.4 * k, Y(12.4), 1.8 * k, C.red, { stroke: INK, sw: 0.9 }); S.circ(x + dir * 4 * k + 1.4 * k, Y(12.6), 1.8 * k, C.pump, { stroke: INK, sw: 0.9 }); }
  if (item === 'fiedel') { const fx = x + dir * 5.4 * k; S.ell(fx, Y(15.6), 3.6 * k, 2.6 * k, '#b0702c', { stroke: INK, sw: 1.4 }); S.path(`M${f(fx - dir * 3 * k)} ${f(Y(15.6))} L${f(fx + dir * 7.6 * k)} ${f(Y(18.6))}`, null, { stroke: INK, sw: 1.7 }); }
}
function kuerbisHeld(S, x, y, r) { S.ell(x, y - r * 0.7, r * 1.1, r * 0.95, C.pump, { stroke: INK, sw: 1.4 }); S.path(`M${f(x)} ${f(y - r * 1.55)} v${f(-r * 0.4)}`, null, { stroke: C.stem, sw: 1.8 }); }
