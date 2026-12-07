// Bausteine für die Weihnachtsdorf-Szenen (nur flache Elemente: path, ellipse, circle, rect)
import { PROPS, propPalette, moveElements } from '/Users/yuki/towerdefence-weihnacht/src/props.js';
export const INK = '#2b1a10';
export const C = {
  snow: '#eef6fb', snow2: '#cfe1ee', shade: '#a9c6dc', path: '#a8927a', pathL: '#c9b59d', pathD: '#8a7560', light: '#ffe27a', lightD: '#f2c14e',
  dusk: '#4f6682', duskL: '#6a84a3', duskD: '#3a4d66', red: '#d6483a', redL: '#ec7365', redD: '#a8362d', pine: '#285f52', pineL: '#3d8270', white: '#ffffff', whiteD: '#d9e4ee',
  wood: '#6b4524', woodL: '#8a5326', gold: '#ffe27a', ginger: '#c88a4c', gingerD: '#8a5326', trunk: '#6b4524',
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
    return this.add(`<path d="${d}"${fill ? ` fill="${fill}"` : ' fill="none"'}${stroke ? ` stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="${join}" stroke-linecap="${cap}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}${op !== undefined ? ` opacity="${op}"` : ''}/>`);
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
  shadow(cx, cy, rx, ry = rx * 0.2) { return this.ell(cx, cy, rx, ry, 'rgba(20,30,40,.30)'); }
}
// Polyline in Pfad-d
export const pl = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('');

// ---- Props aus dem Index (tanne@schnee, fels@schnee, laterne, zaun) mit Eis-Palette der Karte ----
const ICE = { pine: ['#285f52', '#2f6f5f', '#3d8270', '#9fd0c0'], rock: ['#8aa6bd', '#c9d8e6'] };
export function prop(name, x, y, scale = 1, { variant = null, mode = 'nacht', flip = false, pre = '' } = {}) {
  const pal = { ...propPalette(mode, variant), ...(name === 'tanne' ? { pine: ICE.pine, trunk: ['#6b4524', '#7a4d27'] } : {}), ...(name === 'fels' ? { rock: ICE.rock } : {}) };
  let svg = PROPS[name].shape.svg(pal);
  if (pre) svg = pre + svg;
  const [fx, fy] = PROPS[name].foot;
  return moveElements(svg, x - fx * scale, y - fy * scale, scale);
}
const zaunStripes = '<path d="M7.3 31 L12.7 27.6 M7.3 24 L12.7 20.6 M7.3 17 L12.7 13.6" stroke="#d6483a" stroke-width="2.6" fill="none"/><path d="M44.3 31 L49.7 27.6 M44.3 24 L49.7 20.6 M44.3 17 L49.7 13.6" stroke="#d6483a" stroke-width="2.6" fill="none"/>';
export function zaun(x, y, scale = 0.7) {
  const pal = propPalette('tag', null);
  let svg = PROPS.zaun.shape.svg(pal);
  // Zuckerstangen-Anstrich: gleiche Form, Latten rot und weiß, Pfosten weiß mit roten Streifen
  svg = svg.replace(/fill="#7a4d27"/, `fill="${C.red}"`).replace(/fill="#7a4d27"/, `fill="${C.white}"`).replaceAll('fill="#6b4524"', `fill="${C.white}"`) + zaunStripes;
  const [fx, fy] = PROPS.zaun.foot;
  return moveElements(svg, x - fx * scale, y - fy * scale, scale);
}
// Laterne (Nacht-Farbsatz) mit Kranz als Aufsatz
export function laterne(S, x, y, scale = 0.8) {
  S.add(prop('laterne', x, y, scale, { mode: 'nacht' }));
  const cy = y - 32 * scale, r = 7.5 * scale;
  S.ell(x, cy, r * 1.15, r * 0.9, 'none', { stroke: INK, sw: 5.6 * scale + 1 });
  S.ell(x, cy, r * 1.15, r * 0.9, 'none', { stroke: C.pine, sw: 3.4 * scale + 0.6 });
  S.circ(x - r * 0.7, cy - r * 0.2, 1.3, C.red); S.circ(x + r * 0.6, cy + r * 0.3, 1.3, C.red); S.circ(x + r * 0.1, cy - r * 0.75, 1.2, C.light);
  S.path(`M${f(x - 4)} ${f(cy + r * 0.75)} L${f(x)} ${f(cy + r * 0.4)} L${f(x + 4)} ${f(cy + r * 0.75)} L${f(x)} ${f(cy + r * 1.05)} Z`, C.red, { sw: 1.4 });
  S.lights.laternen.push({ x, y: f(y - 62 * scale), r: f(14 * scale) });
}

// ---- Lichterkette: Girlande durch Punkte, Lämpchen im Abstand ----
export function girlande(S, pts, { sag = 8, gap = 15, colors = [C.red, C.light, C.pine, C.white], r = 2.7, wire = INK } = {}) {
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

// ---- Haus ----
// o: x,y = Fußpunkt Mitte; w, H (Wand), R (Dach), roof: 'rot'|'blau', floors, door, chimney, smoke, lit (Anteil beleuchteter Fenster), shutters, wreath, flip
export function house(S, o, rnd) {
  const { x, y, w, H, R, roof = 'rot', floors = 1, door = true, chimney = true, wreath = false, lit = 1, smoke = false, droop = 0 } = o;
  const lod = x < -200 || x > 1100 || y < -20 || y > 690; // außerhalb des Bildes: einfacher gezeichnet
  const shutters = lod ? false : (o.shutters ?? true);
  const xl = x - w / 2, xr = x + w / 2, yt = y - H;
  const rc = roof === 'rot' ? [C.red, C.redD, C.redL] : [C.dusk, C.duskD, C.duskL];
  S.shadow(x + 6, y + 1, w * 0.62, 4);
  // Schornstein zuerst (Dach überdeckt den Fuß)
  const ex = 7; // Dachüberstand
  const ax = x + droop, ay = yt - R;
  if (chimney) {
    const cx = x + w * 0.24, slopeY = yt - R * (1 - (cx - x) / (w / 2 + ex) * 0.0) ; void slopeY;
    const cw = 10, ctop = yt - R * 0.78 - 8;
    S.rect(cx - cw / 2, ctop, cw, R * 0.78 * 0.62 + 8, 1.5, C.redD, { stroke: INK, sw: 2.3 });
    S.ell(cx, ctop, cw / 2 + 2.2, 3, C.white, { stroke: INK, sw: 1.8 });
    if (smoke) { S.lights.kamine.push({ x: f(cx), y: f(ctop - 4) }); }
    o._chim = [cx, ctop];
  }
  // Wand mit leicht schiefen Kanten
  const j = (a) => (rnd() - 0.5) * a;
  S.path(`M${f(xl)} ${f(y)} Q${f(xl - 1.5 + j(1))} ${f(y - H / 2)} ${f(xl + 0.6)} ${f(yt)} L${f(xr - 0.6)} ${f(yt)} Q${f(xr + 1.5 + j(1))} ${f(y - H / 2)} ${f(xr)} ${f(y)} Z`, C.path, { sw: 3 });
  S.path(`M${f(x + w * 0.2)} ${f(y - 1.5)} L${f(xr - 1.8)} ${f(y - 1.5)} Q${f(xr + 0.2)} ${f(y - H / 2)} ${f(xr - 1.2)} ${f(yt + 1)} L${f(x + w * 0.2)} ${f(yt + 1)} Z`, C.pathD, { stroke: null });
  // Fachwerk
  const fh = H / floors;
  const beams = [];
  for (let k = 1; k < floors; k++) beams.push(`M${f(xl + 1)} ${f(y - fh * k)} H${f(xr - 1)}`);
  const posts = Math.max(2, Math.round(w / 34));
  for (let k = 0; k <= posts; k++) { const px = xl + 3 + (w - 6) * k / posts; beams.push(`M${f(px)} ${f(y - 2)} V${f(yt + 1)}`); }
  S.path(beams.join(''), null, { stroke: C.wood, sw: 2.8, cap: 'butt' });
  // Fenster und Tür
  const winW = 13, winH = Math.min(17, fh * 0.42);
  const cols = Math.max(1, Math.round(w / 30));
  for (let fl = 0; fl < floors; fl++) {
    const fy = y - fh * fl; // Unterkante der Etage
    for (let c = 0; c < cols; c++) {
      const cx = xl + w * (c + 0.5) / cols;
      if (fl === 0 && door && c === Math.floor(cols / 2) && cols % 2 === 1) {
        // Tür
        const dw = 14, dh = Math.min(26, fh * 0.62);
        S.path(`M${f(cx - dw / 2)} ${f(y)} V${f(y - dh + 6)} Q${f(cx - dw / 2)} ${f(y - dh)} ${f(cx)} ${f(y - dh)} Q${f(cx + dw / 2)} ${f(y - dh)} ${f(cx + dw / 2)} ${f(y - dh + 6)} V${f(y)} Z`, C.red, { sw: 2.5 });
        S.circ(cx + 3.6, y - dh * 0.42, 1.4, C.light);
        S.ell(cx, y + 0.5, dw * 0.8, 2, C.white, { stroke: INK, sw: 1.4 });
        if (wreath) { S.ell(cx, y - dh * 0.62, 4.6, 4.2, 'none', { stroke: INK, sw: 5.6 }); S.ell(cx, y - dh * 0.62, 4.6, 4.2, 'none', { stroke: C.pine, sw: 3.2 }); S.circ(cx, y - dh * 0.62 + 4.2, 1.8, C.light, { stroke: INK, sw: 1 }); }
        continue;
      }
      const isLit = rnd() < lit;
      const wy = fy - fh * 0.5 - winH / 2 + (fl === 0 ? 0 : 0), wx = cx - winW / 2;
      if (shutters) { S.rect(wx - 5.5, wy, 4.4, winH, 1, C.pine, { stroke: INK, sw: 1.6 }); S.rect(wx + winW + 1.1, wy, 4.4, winH, 1, C.pine, { stroke: INK, sw: 1.6 }); }
      S.rect(wx, wy, winW, winH, 2.2, isLit ? C.light : C.dusk, { stroke: INK, sw: 2.3 });
      if (isLit) S.rect(wx + 1.2, wy + winH * 0.55, winW - 2.4, winH * 0.45 - 1.2, 1.2, C.lightD, { op: 0.8 });
      S.path(`M${f(cx)} ${f(wy + 1)} V${f(wy + winH - 1)} M${f(wx + 1)} ${f(wy + winH * 0.45)} H${f(wx + winW - 1)}`, null, { stroke: INK, sw: 1.5, cap: 'butt' });
      if (!lod) S.ell(cx, wy - 0.5, winW * 0.62, 2.2, C.white, { stroke: INK, sw: 1.3 });
      if (isLit) S.lights.fenster.push({ x: f(cx), y: f(wy + winH / 2), w: winW, h: f(winH) });
    }
  }
  // Dach: Kegel mit überstehenden, leicht geschwungenen Kanten
  const lx = xl - ex, rx = xr + ex, ey = yt + 3;
  const roofD = `M${f(lx)} ${f(ey)} Q${f((lx + ax) / 2 - 3)} ${f((ey + ay) / 2 - 2)} ${f(ax)} ${f(ay)} Q${f((rx + ax) / 2 + 3)} ${f((ey + ay) / 2 - 2)} ${f(rx)} ${f(ey)} Q${f(x)} ${f(ey + 5)} ${f(lx)} ${f(ey)} Z`;
  S.path(roofD, rc[0], { sw: 3 });
  S.path(`M${f(ax)} ${f(ay + 1)} Q${f((rx + ax) / 2 + 2)} ${f((ey + ay) / 2 - 1)} ${f(rx - 1.5)} ${f(ey - 0.5)} Q${f(x + 4)} ${f(ey + 3)} ${f(ax)} ${f(ey + 2)} Z`, rc[1], { stroke: null });
  // Ziegelreihen
  const rows = Math.max(1, Math.floor(R / 12));
  let tiles = ''; for (let k = 1; k <= (lod ? 0 : rows); k++) { const t = k / (rows + 1); const y0 = ay + (ey - ay) * t; const hw = (w / 2 + ex) * t; tiles += `M${f(ax - hw + 3)} ${f(y0 + 1)} Q${f(ax)} ${f(y0 + 5)} ${f(ax + hw - 3)} ${f(y0 + 1)}`; }
  S.path(tiles, null, { stroke: 'rgba(43,26,16,.32)', sw: 1.3 });
  // Schneehaube: Band entlang der Firste, Unterkante in Wellen
  const t0 = 0.58, pL = [ax + (lx - ax) * t0, ay + (ey - ay) * t0], pR = [ax + (rx - ax) * t0, ay + (ey - ay) * t0];
  const mid = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const cap = `M${f(ax)} ${f(ay - 1.5)} L${f(pL[0])} ${f(pL[1])} Q${f(mid(pL, [ax - 2, ay + (ey - ay) * t0 + 6], 0.3)[0])} ${f(pL[1] + 7)} ${f(ax - (ax - pL[0]) * 0.45)} ${f(pL[1] + 2.5)} Q${f(ax - 4)} ${f(pL[1] + 9)} ${f(ax + 4)} ${f(pR[1] + 3)} Q${f(ax + (pR[0] - ax) * 0.6)} ${f(pR[1] + 9)} ${f(ax + (pR[0] - ax) * 0.8)} ${f(pR[1] + 2.5)} Q${f(pR[0] + 1)} ${f(pR[1] + 6)} ${f(pR[0])} ${f(pR[1])} Z`;
  S.path(cap, C.white, { sw: 2.3 });
  // Traufkanten-Schnee
  S.ell(lx + 5, ey - 0.5, 6, 3, C.white, { stroke: INK, sw: 1.6 }); S.ell(rx - 5, ey - 0.5, 6, 3, C.white, { stroke: INK, sw: 1.6 });
  if (!lod) { S.ell(x - w * 0.18, ey + 2, 5, 2.4, C.white, { stroke: INK, sw: 1.3 }); S.ell(x + w * 0.2, ey + 2.4, 4.6, 2.2, C.white, { stroke: INK, sw: 1.3 }); }
  return { lx, rx, ey, ax, ay, xl, xr, y, yt };
}
// Schnee-Häufchen und Funkeln (kleine Bodenakzente)
export function tuft(S, x, y, s = 1, c = C.shade) { S.path(`M${f(x)} ${f(y)} q${f(2 * s)} ${f(-4.5 * s)} ${f(4 * s)} 0 q${f(2 * s)} ${f(-5 * s)} ${f(4 * s)} 0 q${f(2 * s)} ${f(-4 * s)} ${f(4 * s)} 0`, null, { stroke: c, sw: 1.7 }); }
