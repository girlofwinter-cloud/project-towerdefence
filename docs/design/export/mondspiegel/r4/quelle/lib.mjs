// Mal-Helfer (aus Versunkene Hallen uebernommen, angepasst)
export const K = '#2b1a10';
let seed = 77; export const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
export const R = (a, b) => a + (b - a) * rnd();
export const f = (n) => Math.round(n * 10) / 10;
const at = (o) => { let s = ''; for (const [k, v] of Object.entries(o)) if (v !== undefined) s += ` ${k}="${v}"`; return s; };
const st = (sw, stroke = K) => (sw ? { stroke, 'stroke-width': sw, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } : {});
export const P = (d, fill = 'none', sw = 0, o = {}) => `<path d="${d}"${at({ fill, ...st(sw), ...o })}/>`;
export const L = (d, stroke, sw, o = {}) => `<path d="${d}"${at({ fill: 'none', stroke, 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o })}/>`;
export const E = (x, y, rx, ry, fill, sw = 0, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"${at({ fill, ...st(sw), ...o })}/>`;
export const Ci = (x, y, r, fill, sw = 0, o = {}) => E(x, y, r, r, fill, sw, o);
export const poly = (pts) => 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z';
export const line = (pts) => 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L');
export function smooth(pts, closed = true) {
  const n = pts.length, Q = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = Q(i - 1), b = Q(i), c = Q(i + 1), e = Q(i + 2);
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
export const blob = (x, y, rx, ry, n = 9, j = 0.14) => smooth(Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, k = 1 + R(-j, j); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }));
export const halo = (x, y, rx, ry, c, op = 0.1) => [1, 0.72, 0.46].map((k) => E(x, y, rx * k, ry * k, c, 0, { opacity: op })).join('');
export const star = (x, y, r, c = '#eef2ff', op = 1) => P(`M${f(x)} ${f(y - r)}Q${f(x + r * .14)} ${f(y - r * .14)} ${f(x + r * .7)} ${f(y)}Q${f(x + r * .14)} ${f(y + r * .14)} ${f(x)} ${f(y + r)}Q${f(x - r * .14)} ${f(y + r * .14)} ${f(x - r * .7)} ${f(y)}Q${f(x - r * .14)} ${f(y - r * .14)} ${f(x)} ${f(y - r)}Z`, c, 0, { opacity: op });
export const wrap = (body, vb = '-340 -10 1580 680', w = 1580, h = 680) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">\n${body}\n</svg>\n`;
export const C = {};
export const tc = (c, r) => [50 + 40 * c + 20, 50 + 40 * r + 20];
export const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const f1 = (n) => (Math.round(n * 10) / 10).toString();
