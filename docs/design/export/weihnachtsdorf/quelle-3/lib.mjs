// Bausteine für die Weihnachtsdorf-Szenen (nur flache Elemente: path, ellipse, circle, rect)
import { PROPS, propPalette, moveElements } from '../../../../../src/props.js';
export const INK = '#2b1a10';

export const C = {
  // Boden: Zuckerguss-Morgen. Puderzucker-Schnee mit rosa-fliederfarbenen Schatten, kein Blau (V1) und kein Fjord (V2)
  g0: '#f1dfdc', g1: '#e2c4cd', g2: '#f9ece4', g3: '#ead0dc', gw: '#f3d8d6', ripple: '#d2a9bd',
  snow: '#fffaf4', snowD: '#e3bccb', snowW: '#fff0dc', white: '#ffffff', whiteD: '#ecd7e0',
  // Weg: ausgetretener Zimtpfad, deutlich dunkler als der helle Schnee; Marktplatz: Zuckerplatten
  path: '#c99a6c', pathL: '#e3bc90', pathD: '#9a6a45', pathLit: '#f7dcae',
  // Licht (Fenster noch an, Sonne tief)
  light: '#ffe27a', lightD: '#f2b43e', gold: '#ffe27a', sun: '#ffd2a0',
  // bunte Lämpchen
  red: '#dd4a52', redL: '#f07a82', redD: '#a8323f', green: '#2f8f5a', greenL: '#58b878', greenD: '#1f6a43',
  blue: '#4a74d6', blueL: '#8fbfe6', blueD: '#33529e', pink: '#ff8ac0', bulbR: '#ff5a5a', bulbG: '#6adf7a', bulbB: '#5ab4ff',
  // Holz, Lebkuchen
  wood: '#7a4d27', woodL: '#a8703a', trunk: '#7a4d27', ginger: '#c88a4c', gingerD: '#8a5326', pine: '#2f8f5a', pineL: '#58b878',
  // Wandfarben der Häuser (Lebkuchen, Sahne, Pistazie, Himbeere, Honig, Minze)
  plum: '#f7e4c4', plumD: '#dcc096', teal: '#9ad8be', tealD: '#67b095', mustard: '#eaa851', mustD: '#b97b2c', rose: '#dc5b78', roseD: '#a83a56',
  pist: '#b5d672', pistD: '#86a840', winOff: '#8a6a82',
  dusk: '#e9cfd6', duskD: '#d2adbb',
};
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
  shadow(cx, cy, rx, ry = rx * 0.2) { return this.ell(cx - rx * 0.5, cy + ry * 0.35, rx * 1.5, ry * 1.2, 'rgba(120,60,112,.34)'); }
}
// Polyline in Pfad-d
export const pl = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('');

// ---- Props aus dem Index (tanne@schnee, fels@schnee, laterne, zaun) mit Eis-Palette der Karte ----
const ICE = { pine: ['#2a6e48', '#3a8c58', '#5eae6c', '#fff3ee'], rock: ['#b79aa8', '#f2dfe6'] };
const rnd1 = (t) => t.replace(/(\d+\.\d{2,})/g, (m) => String(Math.round(parseFloat(m) * 10) / 10));
export function prop(name, x, y, scale = 1, { variant = null, mode = 'tag', flip = false, pre = '' } = {}) {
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
  S.add(prop('laterne', x, y, scale, { mode: 'tag' }));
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
  bulbs.forEach(([x, y], i) => { const c = colors[i % colors.length]; S.circ(x, y + 2.4, r, c, { stroke: INK, sw: 1.3 }); outs.push({ x: f(x), y: f(y + 2.4), c }); });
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
