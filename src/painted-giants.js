// Straße der Riesen (Akt III, Karte 2; Bauvorlage docs/design/export/strasse-der-riesen/v1/vorlagen/): bewegte Figuren,
// Goldstaub, leichter Sandnebel und Sandtreiben über der gemalten Szene (src/scenes/giants-scene.js, die Szene selbst rastert
// painted-pirates.js). Nur Zeichnen, keine Spiel-Logik. Ebenen von unten: Szene, Figuren (Reihenfolge GIANTS_POSITIONS),
// Goldstaub, Nebel, Sandtreiben; danach Türme und Gegner. Koordinaten: Rahmen-px; ctx steht im Feld (0,0 = Feldecke).
// reduced: Figuren in Grundstellung, Rauch, Funken, Goldstaub, Nebel und Sand entfallen.
// Handy und Tablet zeigen Goldstaub, Nebel und Sand wie der Desktop (Mensch 24.12.).
import { FRAME_MARGIN, VIEW_WIDTH, VIEW_HEIGHT, GIANTS_MOTION as M } from './config.js';
import { parseFigure, drawElements } from './svg-figure.js';
import { makeGrains, drawGrains, drawBlob, rng } from './painted-caravan.js';
import { GIANTS_FIGURES, GIANTS_POSITIONS } from './scenes/giants-scene.js';

const TWO_PI = 2 * Math.PI;
const lerp = (a, b, k) => a + (b - a) * k;
const wrap = (v, n) => ((v % n) + n) % n;
const swing01 = (t, period) => (1 - Math.cos((TWO_PI * t) / period)) / 2; // 0 -> 1 -> 0 je Periode

// Lage einer Figur der Klasse klass zur Zeit t (s, schon um die Phase verschoben); null = unsichtbar
export function giantsPose(klass, t, reduced = false) {
  const P = { dx: 0, dy: 0, sx: 1, sy: 1, alpha: 1, rot: 0, skew: 0, pivot: [0, 0] };
  if (reduced && (klass === 'rauch' || klass === 'funke')) return null;
  const tt = reduced ? 0 : t;
  switch (klass) {
    case 'flackern': { const k = swing01(tt, M.flackern.period); P.sx = lerp(1, M.flackern.sx, k); P.sy = lerp(1, M.flackern.sy, k); break; }
    case 'wimpel': { const k = swing01(tt, M.wimpel.period); P.sx = lerp(1, M.wimpel.sx, k); P.skew = M.wimpel.skew * k; P.pivot = M.wimpel.pivot; break; }
    case 'glut': {
      if (reduced) break; // konstant hell, Maßstab 1
      const k = swing01(tt, M.glut.period);
      P.alpha = lerp(M.glut.alpha[0], M.glut.alpha[1], k); P.sx = P.sy = lerp(M.glut.scale[0], M.glut.scale[1], k); break;
    }
    case 'rauch': {
      const u = wrap(tt / M.rauch.period, 1);
      P.dx = M.rauch.dx * u; P.dy = M.rauch.dy * u; P.sx = P.sy = lerp(M.rauch.scale[0], M.rauch.scale[1], u);
      P.alpha = M.rauch.alpha * Math.sin(Math.PI * u); break;
    }
    case 'funke': {
      const u = wrap(tt / M.funke.period, 1) / M.funke.visible;
      if (u >= 1) return null;
      P.sx = P.sy = lerp(M.funke.scale[0], M.funke.scale[1], u); P.alpha = Math.sin(Math.PI * u); break;
    }
    case 'kreisen': {
      const a = (TWO_PI * tt) / M.kreisen.period;
      P.dx = M.kreisen.rx * Math.cos(a); P.dy = M.kreisen.ry * Math.sin(a); P.sy = lerp(1, M.kreisen.wingSy, swing01(tt, M.kreisen.wingPeriod)); break;
    }
    case 'wiegen': P.rot = M.wiegen.deg * Math.sin((TWO_PI * tt) / M.wiegen.period); break;
    default: break;
  }
  return P;
}

let cache = null;
function figures() {
  return (cache ??= Object.fromEntries(Object.entries(GIANTS_FIGURES).map(([name, svg]) => [name, parseFigure(svg).all])));
}

// Goldstaub: wenige runde Punkte, die langsam treiben, auf- und abblenden und nach life s an neuer Stelle wieder erscheinen
export function drawDust(ctx, t) {
  const D = M.dust, [x0, y0, w, h] = D.area;
  ctx.save();
  ctx.fillStyle = D.color;
  for (let i = 0; i < D.n; i++) {
    const age = t / D.life + i / D.n, u = wrap(age, 1);
    const r = rng(5000 + i + D.n * Math.floor(age));
    const x = x0 + r() * w + D.speed[0] * u * D.life, y = y0 + r() * h + D.speed[1] * u * D.life;
    ctx.globalAlpha = D.alpha * Math.sin(Math.PI * u);
    ctx.beginPath();
    ctx.arc(x - FRAME_MARGIN, y - FRAME_MARGIN, lerp(D.radius[0], D.radius[1], r()), 0, TWO_PI);
    ctx.fill();
  }
  ctx.restore();
}

// Sandtreiben: Körner wie auf der Karawanenrast, ohne Sturm; Dichte 1 links von fade[0], linear auf 0 bei fade[1]
export const sandDensity = (x) => Math.max(0, Math.min(1, (M.sand.fade[1] - x) / (M.sand.fade[1] - M.sand.fade[0])));
let sandCache = null;
const sandGrains = () => (sandCache ??= makeGrains(M.sand.layers, 388, true));

// Sandnebel: wenige weiche Schwaden wie auf der Karawanenrast, schwächer; ziehen nach rechts durch area [x, Breite]
export function drawMist(ctx, t, vis = [0, VIEW_WIDTH]) {
  const H = M.mist, [x0, w] = H.area;
  ctx.save();
  for (let i = 0; i < H.n; i++) {
    const r = rng(1300 + i), rad = lerp(H.radius[0], H.radius[1], r()), y = r() * VIEW_HEIGHT, phase = r() * TWO_PI;
    const x = x0 - rad + wrap(r() * (w + 2 * rad) + H.speed * t, w + 2 * rad);
    if (x + rad < vis[0] || x - rad > vis[1]) continue;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rad);
    g.addColorStop(0, `rgba(${H.color}, ${H.alpha * (0.7 + 0.3 * Math.sin((TWO_PI * t) / H.breathe + phase))})`);
    g.addColorStop(1, `rgba(${H.color}, 0)`);
    drawBlob(ctx, x, y, rad, H.flat, g);
  }
  ctx.restore();
}

// Alles pro Frame; t in s; ext = Seitenzonen in Rahmen-px (breite Fenster)
export function drawGiantsMotion(ctx, t, reduced = false, ext = null) {
  const figs = figures();
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const [name, x, y, klass, phase, scale] of GIANTS_POSITIONS) {
    const P = giantsPose(klass, t + phase, reduced);
    if (!P || !(P.alpha > 0)) continue;
    ctx.save();
    ctx.translate(x + P.dx, y + P.dy);
    if (scale !== 1) ctx.scale(scale, scale);
    if (P.rot) ctx.rotate((P.rot * Math.PI) / 180);
    if (P.sx !== 1 || P.sy !== 1 || P.skew) {
      ctx.translate(P.pivot[0], P.pivot[1]);
      ctx.transform(P.sx, 0, Math.tan((P.skew * Math.PI) / 180), P.sy, 0, 0);
      ctx.translate(-P.pivot[0], -P.pivot[1]);
    }
    if (P.alpha < 1) ctx.globalAlpha *= P.alpha;
    drawElements(ctx, figs[name]);
    ctx.restore();
  }
  ctx.restore();
  if (reduced) return;
  const vis = [-(ext?.l || 0), VIEW_WIDTH + (ext?.r || 0)];
  drawDust(ctx, t);
  drawMist(ctx, t, vis);
  drawGrains(ctx, t, M.sand, sandGrains(), { vis, density: sandDensity });
}
