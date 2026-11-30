// B-261: Strömung im Normal-Look aus der Art glint: zwei bis drei parallele Linien mit versetzten Strichen.
// Zahlen: NM_FLOW (config.js). Fließrichtung = Reihenfolge der Punkte; null im Punktzug = Lücke (Brücke).
import { NM_FLOW } from '../config.js';

const r1 = (v) => Math.round(v * 10) / 10;

// Polylinie quer um d verschieben (Normale je Punkt aus den Nachbarn), null bleibt Lücke
export function offsetLine(pts, d) {
  return pts.map((q, i) => {
    if (!q) return null;
    const a = pts[i - 1] || q, b = pts[i + 1] || q;
    const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [r1(q[0] - ((b[1] - a[1]) / n) * d), r1(q[1] + ((b[0] - a[0]) / n) * d)];
  });
}

// Einträge der Tagesliste: je Linie ein glint mit Stil style ('water' | 'lava'); counts je Linie [desktop, handy]
export function flowLines(style, lines, color, counts = [[1, 1], [1, 1], [1, 0]]) {
  const S = NM_FLOW[style];
  return lines.map((points, i) => ({
    kind: 'glint', count: counts[i] ?? [1, 0], color, points,
    alpha: S.alpha, speed: S.speed, dash: S.dash, width: S.width, shift: NM_FLOW.shift[i % NM_FLOW.shift.length],
  }));
}

// Punkte der geglätteten Linie (gleiche Kurve wie openCurve/smoothOpen: Bögen über die Mitten), n Punkte je Bogen
export function smoothLine(pts, n = 6) {
  if (pts.length < 3) return pts.map((q) => [r1(q[0]), r1(q[1])]);
  const out = [pts[0]];
  let a = pts[0];
  for (let i = 1; i < pts.length - 1; i++) {
    const c = pts[i], b = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
    for (let k = 1; k <= n; k++) {
      const t = k / n, u = 1 - t;
      out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]);
    }
    a = b;
  }
  out.push(pts[pts.length - 1]);
  return out.map((q) => [r1(q[0]), r1(q[1])]);
}
