// <g transform> aufloesen: parseFigure kann weder verschachtelte Gruppen noch rotate
const { parsePathD } = await import('/private/tmp/claude-501/s/470520097575/scratchpad/bau7/src/svg-figure.js');
const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
const mat = (t) => { let m = [1, 0, 0, 1, 0, 0]; for (const [, k, v] of t.matchAll(/(\w+)\(([^)]*)\)/g)) { const n = v.trim().split(/[\s,]+/).map(Number); if (k === 'translate') m = mul(m, [1, 0, 0, 1, n[0], n[1] || 0]); else if (k === 'scale') m = mul(m, [n[0], 0, 0, n[1] ?? n[0], 0, 0]); else if (k === 'rotate') { const a = n[0] * Math.PI / 180; m = mul(m, [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]); } } return m; };
const f = (n) => Math.round(n * 10) / 10;
export function flach(svg) {
  const stack = [[1, 0, 0, 1, 0, 0]]; let out = '';
  for (const m of svg.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>/g)) {
    const [tagText, close, tag, rest] = m;
    if (tag === 'g') { if (close) stack.pop(); else { const t = /transform="([^"]*)"/.exec(rest); stack.push(t ? mul(stack.at(-1), mat(t[1])) : stack.at(-1)); } continue; }
    const M = stack.at(-1); if (M === stack[0]) { out += tagText; continue; }
    const P = (x, y) => `${f(M[0] * x + M[2] * y + M[4])} ${f(M[1] * x + M[3] * y + M[5])}`, k = Math.sqrt(Math.abs(M[0] * M[3] - M[1] * M[2]));
    let a = rest.replace(/stroke-width="([^"]*)"/, (_, w) => `stroke-width="${f(w * k)}"`);
    if (tag === 'path') a = a.replace(/ d="([^"]*)"/, (_, d) => ' d="' + parsePathD(d).map((c) => c[0] + (c.length > 1 ? Array.from({ length: (c.length - 1) / 2 }, (_, i) => P(c[1 + i * 2], c[2 + i * 2])).join(' ') : '')).join('') + '"');
    else if (tag === 'ellipse') { const g = (n) => +new RegExp(` ${n}="([^"]*)"`).exec(a)[1], [cx, cy, rx, ry] = [g('cx'), g('cy'), g('rx'), g('ry')], q = .5523;
      const d = `M${P(cx + rx, cy)}C${P(cx + rx, cy + ry * q)} ${P(cx + rx * q, cy + ry)} ${P(cx, cy + ry)}C${P(cx - rx * q, cy + ry)} ${P(cx - rx, cy + ry * q)} ${P(cx - rx, cy)}C${P(cx - rx, cy - ry * q)} ${P(cx - rx * q, cy - ry)} ${P(cx, cy - ry)}C${P(cx + rx * q, cy - ry)} ${P(cx + rx, cy - ry * q)} ${P(cx + rx, cy)}Z`;
      out += `<path d="${d}"${a.replace(/ (cx|cy|rx|ry)="[^"]*"/g, '').replace(/\/$/, '')}/>`; continue; }
    out += `<path${a.replace(/\/$/, '')}/>`;
  }
  return out;
}
