// Eckige Runen der Weltkarte (assets/welten/alte-welt/orte/runenhain.svg) und Sternrune (orogas-klopft/r3/figures/klopfstern.svg)
import { S } from './lib.mjs';
import { dreh } from './dreh.mjs';
const P = [ // die beiden eckigen Spiralrunen: lesen sich weder als Buchstabe noch als Ziffer
  'M-80.879 -98.298L-75.36 -101.748L-65.011 -96.228L-67.08 -85.879L-72.6 -88.639L-71.91 -94.159L-78.809 -90.019L-76.739 -83.81',
  'M-113.846 -141.893L-105.764 -148.82L-91.909 -140.739L-97.682 -132.657L-108.073 -134.966L-109.228 -119.956L-102.3 -115.339L-90.754 -124.574M-115.001 -131.502L-113.846 -128.038',
];
const DREH = [0, 0, 180];
export function runen(s, pts, h, col, op = 1) {
  pts.forEach(([x, y], i) => {
    const d = P[i % 3 % 2], n = d.match(/-?\d+\.?\d*/g).map(Number);
    const xs = n.filter((_, j) => j % 2 === 0), ys = n.filter((_, j) => j % 2);
    const c = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], k = h / (Math.max(...ys) - Math.min(...ys));
    const loc = new S(); loc.line(d, col, 1.6 / Math.max(k, 0.8), { op });
    // dreh skaliert die Strichstaerke mit max(0.8, k)
    dreh(loc, c, [x, y], DREH[i % 3], k).forEach((e) => s.add(e.replace(/stroke-width="[\d.]+"/, 'stroke-width="1.5"')));
  });
}
export function sternrune(s, x, y, k) {
  const loc = new S(); loc.path('M0 -15L4 -5L15 0L4 5L0 15L-4 5L-15 0L-4 -5Z', '#fff0b0', { stroke: '#b98526', sw: 1.8 });
  dreh(loc, [0, 0], [x, y], 0, k).forEach((e) => s.add(e));
}
