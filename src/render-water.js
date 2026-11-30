// Geometrie von Fluss und See (B-104), genutzt vom gemalten Hintergrund (render-painted.js) und der Lava (render-lava.js).
// Kacheln kommen aus MAPS.<id> (river, lake, bridges), Maße aus WATER_STYLE (config.js). Deterministisch (tileRand).
import { TILE, WATER_STYLE as W } from './config.js';
import { tileRand } from './decor.js';

const center = ([c, r]) => [(c + 0.5) * TILE, (r + 0.5) * TILE];
const same = (a, b) => a[0] === b[0] && a[1] === b[1];

// Mittellinie eines Flusses aus einer Kachelkette (auch Lavafluss, B-030): Kachelmitten mit deterministischem Schwung
// quer zur Laufrichtung (höchstens wiggle px); an der Brücke gerade, direkt daneben halb.
export function riverLine(tiles, bridges, wiggle) {
  return tiles.map(([c, r], i, list) => {
    const [x, y] = center([c, r]);
    const near = bridges.some((b) => Math.abs(b[0] - c) + Math.abs(b[1] - r) <= 1);
    const onBridge = bridges.some((b) => same(b, [c, r]));
    const k = onBridge ? 0 : near ? 0.5 : 1;
    const wig = (tileRand(c, r, 120) - 0.5) * 2 * wiggle * k;
    const vertical = list.length < 2 || list[Math.min(i + 1, list.length - 1)][0] === list[Math.max(i - 1, 0)][0];
    return vertical ? [x + wig, y] : [x, y + wig];
  });
}

// Brücken mit Laufrichtung aus den Nachbar-Wegkacheln: [{ x, y, horizontal }]
export function bridgeList(bridges, blocked) {
  return bridges.map(([c, r]) => {
    const [x, y] = center([c, r]);
    const horizontal = !blocked || blocked.has(`${c - 1},${r}`) || blocked.has(`${c + 1},${r}`);
    return { x, y, horizontal };
  });
}

// Abstand der Hülle der Kreise (Radius R) um die Kachelmitten von der Seemitte in Richtung a
function hullRadius(lake, R, a) {
  const ux = Math.cos(a), uy = Math.sin(a);
  let t = R * 0.6;
  for (const [x, y] of lake.discs) {
    const dx = x - lake.cx, dy = y - lake.cy, b = dx * ux + dy * uy, q = R * R - (dx * dx + dy * dy - b * b);
    if (q >= 0) t = Math.max(t, b + Math.sqrt(q));
  }
  return t;
}

const HULL_SAMPLES = 72; // Abtastung der Hülle für die Glättung

// Ufer-Radius als Funktion des Winkels: Hülle geglättet auf die Harmonischen bis W.lakeHarmonics
// (Ordnung 2 ergibt ein schräges Oval ohne Zipfel), mal W.lakeScale.
export function lakeShape(lake, R) {
  if (lake.ellipse) { // Ellipse (gemalte Form), je Lage um R - lakeRadius größer
    const ex = lake.ellipse[0] + R - W.lakeRadius, ey = lake.ellipse[1] + R - W.lakeRadius;
    return (ang) => 1 / Math.hypot(Math.cos(ang) / ex, Math.sin(ang) / ey);
  }
  const H = W.lakeHarmonics, co = [];
  const r = Array.from({ length: HULL_SAMPLES }, (_, i) => hullRadius(lake, R, (i / HULL_SAMPLES) * Math.PI * 2));
  for (let k = 0; k <= H; k++) {
    let a = 0, b = 0;
    r.forEach((v, i) => { const t = (i / HULL_SAMPLES) * Math.PI * 2 * k; a += v * Math.cos(t); b += v * Math.sin(t); });
    co.push([(a / HULL_SAMPLES) * (k ? 2 : 1), (b / HULL_SAMPLES) * 2]);
  }
  return (ang) => co.reduce((s, [a, b], k) => s + a * Math.cos(k * ang) + (k ? b * Math.sin(k * ang) : 0), 0) * W.lakeScale;
}

// Umriss des Sees: geglättete Form (lakeShape), von der Seemitte aus in n Richtungen abgetastet.
export function lakeOutline(lake, R, n = W.lakePoints) {
  const rad = lakeShape(lake, R);
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [lake.cx + Math.cos(a) * rad(a), lake.cy + Math.sin(a) * rad(a)];
  });
}
