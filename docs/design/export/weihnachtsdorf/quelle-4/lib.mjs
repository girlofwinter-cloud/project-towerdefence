// Bausteine für die Weihnachtsdorf-Szenen (nur flache Elemente: path, ellipse, circle, rect)
import { PROPS, propPalette, moveElements } from '../../../../../src/props.js';
export const INK = '#2b1a10';

export const C = {
  // Boden: Tannennacht (tiefes Fichtengrün-Schwarz), Schnee im kühlen Mondsilber; Wärme kommt nur aus Lichtquellen
  g0: '#17271f', g1: '#101c16', g2: '#1f352a', g3: '#26402f', gw: '#1c2f26', ripple: '#35574a',
  snow: '#c9dad2', snowD: '#6c8c80', snowW: '#e9e2cc', white: '#e8f1ec', whiteD: '#9bb2a8',
  // Weg: vom Mond beschienener, ausgetretener Strohsand, deutlich heller als der Boden (alle Gegner bleiben lesbar)
  path: '#c4b690', pathL: '#ddd0aa', pathD: '#7d7254', pathLit: '#f6e2a8',
  // Licht (Bernstein und Kerzengelb, bleibt vom Nachtton verschont)
  light: '#ffd166', lightD: '#ff9f2e', gold: '#ffe08a', sun: '#ffb347',
  red: '#d8484a', redL: '#ee7a78', redD: '#9c2f3a', green: '#2f8f5a', greenL: '#58b878', greenD: '#1f6a43',
  blue: '#4a74d6', blueL: '#8fbfe6', blueD: '#33529e', pink: '#ff9ab8', bulbR: '#ff5a4a', bulbG: '#7ae08a', bulbB: '#6ad0ff',
  wood: '#7a4d27', woodL: '#a8703a', trunk: '#6a4426', ginger: '#c88a4c', gingerD: '#8a5326', pine: '#2f8f5a', pineL: '#58b878',
  plum: '#8a4552', plumD: '#5e2e3a', teal: '#5f7a58', tealD: '#43593f', mustard: '#a8703a', mustD: '#7a4d27', rose: '#7a4a6a', roseD: '#563650',
  pist: '#4a7a5a', pistD: '#345a42', winOff: '#1c2420',
  dusk: '#1f352a', duskD: '#101c16',
};
// Bernstein-Licht und Lämpchen: vom Nacht-Farbton ausgenommen (siehe scene.mjs grade())
export const PROTECT = new Set(['#ffd166', '#ff9f2e', '#ffe08a', '#ffb347', '#ff5a4a', '#7ae08a', '#6ad0ff', '#ff9ab8', '#fff3b0', '#ffe27a', '#f4d27a', '#c4b690', '#ddd0aa', '#7d7254', '#f6e2a8', '#2b1a10', '#ff8a2a', '#fff8d0', '#fffbe0', '#fff6c0', '#fff3d2', '#ffcf70', '#ffffff']);
export const f = (n) => Math.round(n * 10) / 10;
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const tileX = (c) => 50 + 40 * c;
export const tileY = (r) => 50 + 40 * r;
export const tc = ([c, r]) => [tileX(c) + 20, tileY(r) + 20];

export class Scene {
  constructor() { this.out = []; this.lights = { fenster: [], ketten: [], laternen: [], kamine: [] }; }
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
  shadow(cx, cy, rx, ry = rx * 0.2) { return this.ell(cx - rx * 0.12, cy + ry * 0.35, rx * 1.15, ry * 1.1, 'rgba(4,10,8,.5)'); }
}
// Polyline in Pfad-d
export const pl = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('');

// ---- Props aus dem Index (tanne@schnee, fels@schnee, laterne, zaun) mit Eis-Palette der Karte ----
const ICE = { pine: ['#163d2e', '#1f5440', '#2e7358', '#cfe0d8'], rock: ['#6e8a86', '#cfe0dc'] };
const rnd1 = (t) => t.replace(/(\d+\.\d{2,})/g, (m) => String(Math.round(parseFloat(m) * 10) / 10));
export function prop(name, x, y, scale = 1, { variant = null, mode = 'nacht', flip = false, pre = '' } = {}) {
  const pal = { ...propPalette(mode, variant), ...(name === 'tanne' ? { pine: ICE.pine, trunk: ['#6b4524', '#7a4d27'] } : {}), ...(name === 'fels' ? { rock: ICE.rock } : {}) };
  let svg = PROPS[name].shape.svg(pal);
  if (pre) svg = pre + svg;
  const [fx, fy] = PROPS[name].foot;
  return rnd1(moveElements(svg, x - fx * scale, y - fy * scale, scale));
}
const zaunStripes = '<path d="M7.3 31 L12.7 27.6 M7.3 24 L12.7 20.6 M7.3 17 L12.7 13.6" stroke="#d6483a" stroke-width="2.6" fill="none"/><path d="M44.3 31 L49.7 27.6 M44.3 24 L49.7 20.6 M44.3 17 L49.7 13.6" stroke="#d6483a" stroke-width="2.6" fill="none"/>';
export function zaun(x, y, scale = 0.7) {
  const pal = propPalette('tag', null);
  let svg = PROPS.zaun.shape.svg(pal);
  // Zuckerstangen-Anstrich: gleiche Form, Latten rot und weiß, Pfosten weiß mit roten Streifen
  svg = svg.replace(/fill="#7a4d27"/, `fill="${C.red}"`).replace(/fill="#7a4d27"/, `fill="${C.white}"`).replaceAll('fill="#6b4524"', `fill="${C.white}"`) + zaunStripes;
  const [fx, fy] = PROPS.zaun.foot;
  return rnd1(moveElements(svg, x - fx * scale, y - fy * scale, scale));
}
// Laterne (Nacht-Farbsatz) mit Kranz als Aufsatz
export function laterne(S, x, y, scale = 0.8) {
  pool(S, x, y + 2, 46 * scale, 14 * scale, '#ffb347', 1.1);
  S.path(`M${f(x - 4 * scale)} ${f(y - 52 * scale)} L${f(x - 30 * scale)} ${f(y + 3)} L${f(x + 30 * scale)} ${f(y + 3)} L${f(x + 4 * scale)} ${f(y - 52 * scale)} Z`, '#ffcf70', { stroke: null, op: 0.09 });
  halo(S, x, y - 52 * scale, 22 * scale, '#ffb347', 1.6);
  S.add(prop('laterne', x, y, scale, { mode: 'nacht' }));
  const cy = y - 32 * scale, r = 7.5 * scale;
  S.ell(x, cy, r * 1.15, r * 0.9, 'none', { stroke: INK, sw: 5.6 * scale + 1 });
  S.ell(x, cy, r * 1.15, r * 0.9, 'none', { stroke: C.pine, sw: 3.4 * scale + 0.6 });
  S.circ(x - r * 0.7, cy - r * 0.2, 1.3, C.red); S.circ(x + r * 0.6, cy + r * 0.3, 1.3, C.red); S.circ(x + r * 0.1, cy - r * 0.75, 1.2, C.light);
  S.path(`M${f(x - 4)} ${f(cy + r * 0.75)} L${f(x)} ${f(cy + r * 0.4)} L${f(x + 4)} ${f(cy + r * 0.75)} L${f(x)} ${f(cy + r * 1.05)} Z`, C.red, { sw: 1.4 });
  S.lights.laternen.push({ x, y: f(y - 62 * scale), r: f(14 * scale) });
}

// ---- Lichterkette: Girlande durch Punkte, Lämpchen im Abstand ----
export function girlande(S, pts, { sag = 8, gap = 15, colors = [C.bulbR, C.light, C.bulbG, C.bulbB, C.pink], r = 2.7, wire = INK } = {}) {
  const bulbs = [];
  let d = '';
  for (let i = 0; i + 1 < pts.length; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + sag * Math.min(1, Math.hypot(x1 - x0, y1 - y0) / 60) * 1.2;
    d += `${i ? '' : `M${f(x0)} ${f(y0)}`}Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`;
    const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / gap));
    for (let k = 1; k < n; k++) { const t = k / n, u = 1 - t; bulbs.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]); }
  }
  S.path(d, null, { stroke: wire, sw: 1.7 });
  const outs = [];
  bulbs.forEach(([x, y], i) => { const c = colors[i % colors.length]; S.circ(x, y + 2.4, r * 2.6, c, { op: 0.17 }); S.circ(x, y + 2.4, r * 1.7, c, { op: 0.2 }); S.circ(x, y + 2.4, r, c, { stroke: INK, sw: 1.3 }); outs.push({ x: f(x), y: f(y + 2.4), c }); });
  S.lights.ketten.push(...outs);
}

// Schnee-Häufchen (kleine Bodenakzente)
export function tuft(S, x, y, s = 1, c = C.snowD) { S.path(`M${f(x)} ${f(y)} q${f(2 * s)} ${f(-4.5 * s)} ${f(4 * s)} 0 q${f(2 * s)} ${f(-5 * s)} ${f(4 * s)} 0 q${f(2 * s)} ${f(-4 * s)} ${f(4 * s)} 0`, null, { stroke: c, sw: 1.7 }); }

// Teil an anderer Stelle/Größe zeichnen (Wiederverwenden ohne <g>: Elemente und Lichtpunkte werden verschoben, Maßstab s)
import { moveElements as _mv } from '../../../../../src/props.js';
export function shifted(S, fn, dx, dy, s = 1) {
  const n0 = S.out.length, cnt = Object.fromEntries(Object.entries(S.lights).map(([k, v]) => [k, v.length]));
  fn(S);
  const part = S.out.splice(n0).join('\n');
  S.out.push(_mv(part, dx, dy, s));
  for (const [k, v] of Object.entries(S.lights)) for (let i = cnt[k] ?? 0; i < v.length; i++) { const q = v[i]; q.x = f(q.x * s + dx); q.y = f(q.y * s + dy); if (q.w) q.w = f(q.w * s); if (q.h) q.h = f(q.h * s); if (q.r) q.r = f(q.r * s); }
}

// Licht-Pfützen und Höfe (gestapelte Ellipsen mit Deckkraft, ohne Verläufe: svg-figure-tauglich)
export function pool(S, x, y, rx, ry, color = '#ffb347', k = 1) {
  [[1, 0.06], [0.72, 0.08], [0.48, 0.1], [0.26, 0.13]].forEach(([m, o]) => S.ell(x, y, rx * m, ry * m, color, { op: Math.min(0.5, o * k) }));
}
export function halo(S, x, y, r, color = '#ffb347', k = 1) {
  [[1, 0.07], [0.68, 0.1], [0.4, 0.16]].forEach(([m, o]) => S.circ(x, y, r * m, color, { op: Math.min(0.6, o * k) }));
}
