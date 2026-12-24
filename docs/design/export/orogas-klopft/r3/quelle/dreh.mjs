// Dreht/skaliert die Elemente eines S zahlenmaessig (parseFigure kennt kein rotate).
import { f1 } from './lib.mjs';
export function dreh(local, [fx, fy], [tx, ty], deg = 0, k = 1) {
  const a = deg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  const P = (x, y) => `${f1(tx + ((x - fx) * ca - (y - fy) * sa) * k)} ${f1(ty + ((x - fx) * sa + (y - fy) * ca) * k)}`;
  const D = (d) => {
    const t = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g); let i = 0, cmd = '', cx = 0, cy = 0, sx = 0, sy = 0, o = '';
    const num = () => +t[i++];
    while (i < t.length) {
      if (/[a-zA-Z]/.test(t[i])) cmd = t[i++];
      const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase(), bx = rel ? cx : 0, by = rel ? cy : 0;
      if (C === 'Z') { o += 'Z'; cx = sx; cy = sy; continue; }
      if (C === 'M' || C === 'L') { cx = bx + num(); cy = by + num(); o += C + P(cx, cy); if (C === 'M') { sx = cx; sy = cy; cmd = rel ? 'l' : 'L'; } }
      else if (C === 'H') { cx = bx + num(); o += 'L' + P(cx, cy); }
      else if (C === 'V') { cy = by + num(); o += 'L' + P(cx, cy); }
      else if (C === 'Q' || C === 'C') { const n = C === 'Q' ? 2 : 3; const pts = []; for (let j = 0; j < n; j++) pts.push([bx + num(), by + num()]); o += C + pts.map(([x, y]) => P(x, y)).join(' '); [cx, cy] = pts[n - 1]; }
      else if (C === 'A') { const rx = num(), ry = num(), rot = num(), l = num(), sw = num(); cx = bx + num(); cy = by + num(); o += `A${f1(rx * k)} ${f1(ry * k)} ${f1(rot + deg)} ${l} ${sw} ${P(cx, cy)}`; }
      else throw new Error('Pfadbefehl ' + cmd);
    }
    return o;
  };
  const ellD = (cx, cy, rx, ry) => { const K = 0.5523; return `M${cx - rx} ${cy}C${cx - rx} ${cy - ry * K} ${cx - rx * K} ${cy - ry} ${cx} ${cy - ry}C${cx + rx * K} ${cy - ry} ${cx + rx} ${cy - ry * K} ${cx + rx} ${cy}C${cx + rx} ${cy + ry * K} ${cx + rx * K} ${cy + ry} ${cx} ${cy + ry}C${cx - rx * K} ${cy + ry} ${cx - rx} ${cy + ry * K} ${cx - rx} ${cy}Z`; };
  return local.o.map((el) => {
    const g = (n) => { const m = el.match(new RegExp(`\\s${n}="([^"]*)"`)); return m ? +m[1] : 0; };
    let d;
    if (el.startsWith('<path')) d = el.match(/ d="([^"]*)"/)[1];
    else if (el.startsWith('<ellipse')) d = ellD(g('cx'), g('cy'), g('rx'), g('ry'));
    else if (el.startsWith('<circle')) d = ellD(g('cx'), g('cy'), g('r'), g('r'));
    else if (el.startsWith('<rect')) { const x = g('x'), y = g('y'), w = g('width'), h = g('height'); d = `M${x} ${y}H${x + w}V${y + h}H${x}Z`; }
    else throw new Error(el);
    const attrs = el.replace(/^<\w+/, '').replace(/\/>$/, '').replace(/\s(d|cx|cy|rx|ry|r|x|y|width|height)="[^"]*"/g, '').replace(/stroke-width="([\d.]+)"/, (m, w) => `stroke-width="${f1(w * Math.max(0.8, k))}"`);
    return `<path d="${D(d)}"${attrs}/>`;
  });
}
