// Verschiebt alles, was fn() zeichnet, um (dx, dy): absolute Pfad-Befehle und cx/cy/x/y, ohne transform
import { f1 } from './lib.mjs';
export function shift(s, dx, dy, fn) {
  const n = s.o.length; fn();
  for (let i = n; i < s.o.length; i++) s.o[i] = s.o[i]
    .replace(/\b(cx|x)="([^"]*)"/g, (_, k, v) => `${k}="${f1(+v + dx)}"`).replace(/\b(cy|y)="([^"]*)"/g, (_, k, v) => `${k}="${f1(+v + dy)}"`)
    .replace(/ d="([^"]*)"/, (_, d) => ` d="${d.replace(/([MLQCTSHVAmlqcthvaZz])([^A-Za-z]*)/g, (m, c, a) => {
      if (c === 'a' || c === 'l' || c === 'q' || c === 'c' || c === 'h' || c === 'v' || c === 't' || c === 'm' || c === 'Z' || c === 'z') return m;
      const v = (a.match(/-?\d*\.?\d+/g) || []).map(Number);
      if (c === 'H') return c + v.map((x) => f1(x + dx)).join(' ');
      if (c === 'V') return c + v.map((y) => f1(y + dy)).join(' ');
      if (c === 'A') return c + v.map((x, j) => f1(j % 7 === 5 ? x + dx : j % 7 === 6 ? x + dy : x)).join(' ');
      return c + v.map((x, j) => f1(x + (j % 2 ? dy : dx))).join(' ');
    })}"`);
}
