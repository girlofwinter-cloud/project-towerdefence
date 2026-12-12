// Hilfen für die Weltkarte (Scratchpad, nicht im Repo)
import { propSvg, moveElements, PROPS } from '/Users/yuki/project-towerdefence/src/props.js';
export const INK = '#2b1a10';
export const f = (n) => Math.round(n * 10) / 10;
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const R = rng(20261212);
export const rr = (a, b) => a + (b - a) * R();
// Catmull-Rom -> Bezier
export function smooth(pts, closed = false) {
  const n = pts.length; const P = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
export function sample(pts, closed = false, per = 8) {
  const n = pts.length; const P = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  const out = []; const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      const c = (a, b, c2, d) => 0.5 * ((2 * b) + (-a + c2) * t + (2 * a - 5 * b + 4 * c2 - d) * t2 + (-a + 3 * b - 3 * c2 + d) * t3);
      out.push([c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}
export function inside(poly, x, y) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
export function distSeg(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay; const l = dx * dx + dy * dy || 1; let t = ((px - ax) * dx + (py - ay) * dy) / l; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - ax - t * dx, py - ay - t * dy); }
export function distPoly(poly, x, y) { let m = 1e9; for (let i = 0; i < poly.length - 1; i++) m = Math.min(m, distSeg(x, y, poly[i][0], poly[i][1], poly[i + 1][0], poly[i + 1][1])); return m; }
// Sutherland-Hodgman: Subjekt (beliebig) gegen konvexen Clip
export function clip(subject, clipPoly) {
  let out = subject;
  for (let i = 0; i < clipPoly.length; i++) {
    const a = clipPoly[i], b = clipPoly[(i + 1) % clipPoly.length]; const inp = out; out = [];
    const side = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= 0;
    const isect = (p, q) => { const x1 = p[0], y1 = p[1], x2 = q[0], y2 = q[1], x3 = a[0], y3 = a[1], x4 = b[0], y4 = b[1]; const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4) || 1e-9; const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den; return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)]; };
    for (let j = 0; j < inp.length; j++) { const p = inp[j], q = inp[(j + 1) % inp.length]; const sp = side(p), sq = side(q); if (sp && sq) out.push(q); else if (sp && !sq) out.push(isect(p, q)); else if (!sp && sq) { out.push(isect(p, q)); out.push(q); } }
    if (!out.length) break;
  }
  return out;
}
export const ellPoly = (cx, cy, rx, ry, n = 40) => Array.from({ length: n }, (_, i) => [cx + rx * Math.cos(i / n * 6.2832), cy + ry * Math.sin(i / n * 6.2832)]);
export const polyD = (p) => 'M' + p.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z';
// Elemente
const at = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => `${k}="${v}"`).join(' ');
export const path = (d, fill, o = {}) => `<path d="${d}" ${at({ fill: fill ?? 'none', ...o })}/>`;
export const ink = (d, fill, sw = 3, o = {}) => path(d, fill, { stroke: INK, 'stroke-width': sw, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...o });
export const ell = (cx, cy, rx, ry, fill, o = {}) => `<ellipse ${at({ cx: f(cx), cy: f(cy), rx: f(rx), ry: f(ry), fill, ...o })}/>`;
export const circ = (cx, cy, r, fill, o = {}) => `<circle ${at({ cx: f(cx), cy: f(cy), r: f(r), fill, ...o })}/>`;
export const inkE = (cx, cy, rx, ry, fill, sw = 3, o = {}) => ell(cx, cy, rx, ry, fill, { stroke: INK, 'stroke-width': sw, ...o });
export const rect = (x, y, w, h, fill, o = {}) => `<rect ${at({ x: f(x), y: f(y), width: f(w), height: f(h), fill, ...o })}/>`;
export const shadow = (cx, cy, rx, ry, a = 0.28) => ell(cx, cy, rx, ry, '#2b1a10', { opacity: a });
// Prop setzen (Fußpunkt auf x,y)
export function prop(name, x, y, s = 0.5, { mode = 'tag', variant = null } = {}) {
  const [fx, fy] = PROPS[name].foot;
  return moveElements(propSvg(name, { mode, variant }), x - fx * s, y - fy * s, s);
}
// Blob (leicht unregelmäßig)
export function blobPts(cx, cy, rx, ry, n = 14, j = 0.12) { return Array.from({ length: n }, (_, i) => { const a = i / n * 6.2832; const k = 1 + (R() - 0.5) * 2 * j; return [cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]; }); }
export const blob = (cx, cy, rx, ry, n, j) => smooth(blobPts(cx, cy, rx, ry, n, j), true);
