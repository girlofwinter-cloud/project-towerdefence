// Backt alle <g transform> in die Koordinaten ein (der Spiel-Parser kennt weder rotate, Spiegelung noch verschachtelte g).
import { parsePathD } from '/Users/yuki/project-towerdefence/src/svg-figure.js';
const f = (n) => Math.round(n * 10) / 10;
const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
function matrix(t) {
  let m = [1, 0, 0, 1, 0, 0];
  for (const [, n, args] of t.matchAll(/(translate|scale|rotate)\(([^)]*)\)/g)) {
    const v = args.trim().split(/[\s,]+/).map(Number);
    if (n === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
    else if (n === 'scale') m = mul(m, [v[0], 0, 0, v[1] ?? v[0], 0, 0]);
    else { const a = v[0] * Math.PI / 180; m = mul(m, [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]); }
  }
  return m;
}
const K4 = .5523;
const ellipsePath = (x, y, rx, ry) => [['M', x + rx, y], ['C', x + rx, y + ry * K4, x + rx * K4, y + ry, x, y + ry], ['C', x - rx * K4, y + ry, x - rx, y + ry * K4, x - rx, y], ['C', x - rx, y - ry * K4, x - rx * K4, y - ry, x, y - ry], ['C', x + rx * K4, y - ry, x + rx, y - ry * K4, x + rx, y], ['Z']];
export function flatten(svg) {
  const stack = [[[1, 0, 0, 1, 0, 0], 1]]; let out = '';
  for (const [, close, tag, rest] of svg.matchAll(/<(\/?)(\w+)([^>]*?)\/?>/g)) {
    const a = Object.fromEntries([...rest.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
    const [M, op] = stack.at(-1);
    if (tag === 'g') { if (close) stack.pop(); else stack.push([mul(M, matrix(a.transform || '')), op * +(a.opacity ?? 1)]); continue; }
    if (close) continue;
    let cmds;
    if (tag === 'path') cmds = parsePathD(a.d);
    else if (tag === 'ellipse') cmds = ellipsePath(+a.cx, +a.cy, +a.rx, +a.ry);
    else if (tag === 'circle') cmds = ellipsePath(+a.cx, +a.cy, +a.r, +a.r);
    else if (tag === 'rect') cmds = [['M', +a.x, +a.y], ['L', +a.x + +a.width, +a.y], ['L', +a.x + +a.width, +a.y + +a.height], ['L', +a.x, +a.y + +a.height], ['Z']];
    else continue;
    const s = Math.sqrt(Math.abs(M[0] * M[3] - M[1] * M[2]));
    const d = cmds.map((c) => { let r = c[0]; const n = []; for (let i = 1; i < c.length; i += 2) n.push(f(M[0] * c[i] + M[2] * c[i + 1] + M[4]), f(M[1] * c[i] + M[3] * c[i + 1] + M[5])); return r + n.join(' '); }).join('');
    for (const k of ['d', 'cx', 'cy', 'rx', 'ry', 'r', 'x', 'y', 'width', 'height']) delete a[k];
    if (a['stroke-width']) a['stroke-width'] = f(a['stroke-width'] * s);
    if (op < 1) a.opacity = f((+(a.opacity ?? 1)) * op * 100) / 100;
    out += `<path d="${d}"${Object.entries(a).map(([k, v]) => ` ${k}="${v}"`).join('')}/>`;
  }
  return out;
}
