// Lava des Vulkans (B-030): Geometrie (Fluss, Tümpel, Brücken) für den gemalten Hintergrund (render-painted.js) und
// das leichte Glühen über dem gemalten Bild (lavaGlowSpots/drawLavaGlow, je Frame).
// Kacheln kommen aus MAPS.<id> (lavaRiver, lavaPools, bridges), Maße aus LAVA_STYLE (config.js).
// Die Flusslinie teilt sich die Lava mit dem Wasser (render-water.js). Deterministisch.
import { TILE, HEIGHT, MAPS, LAVA_STYLE as L } from './config.js';
import { riverLine, bridgeList } from './render-water.js';

const center = ([c, r]) => [(c + 0.5) * TILE, (r + 0.5) * TILE];

// Tümpel: zusammenhängende Gruppen der Tümpelkacheln (4er-Nachbarschaft) als { cx, cy, discs, k, hx, hy };
// k = Radiusfaktor, hx/hy = halbe Ausdehnung der Kachelmitten (für das Oval), die ganze Gruppe rückt um poolShift
// vom angrenzenden Weg weg.
function poolGroups(tiles, blocked) {
  const groups = [];
  for (const t of tiles) {
    const near = groups.filter((g) => g.some(([c, r]) => Math.abs(c - t[0]) + Math.abs(r - t[1]) === 1));
    const merged = [t, ...near.flat()];
    for (const g of near) groups.splice(groups.indexOf(g), 1);
    groups.push(merged);
  }
  return groups.map((g) => {
    let dx = 0, dy = 0;
    for (const [c, r] of g) for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (blocked && blocked.has(`${c + ox},${r + oy}`)) { dx -= ox; dy -= oy; }
    }
    const n = Math.hypot(dx, dy) || 1;
    const discs = g.map(center).map(([x, y]) => [x + (dx / n) * L.poolShift, y + (dy / n) * L.poolShift]);
    const xs = discs.map((d) => d[0]), ys = discs.map((d) => d[1]);
    const hx = (Math.max(...xs) - Math.min(...xs)) / 2, hy = (Math.max(...ys) - Math.min(...ys)) / 2;
    return { cx: Math.min(...xs) + hx, cy: Math.min(...ys) + hy, discs, k: g.length > 1 ? L.poolJoin : 1, hx, hy };
  });
}

// Geometrie aus den Kacheln einer Karte; null ohne Lava.
// river: Punkte der Flusslinie (Enden über den Feldrand hinaus verlängert), pools: Tümpel, bridges: [{ x, y, horizontal }].
export function lavaGeometry(mapId, blocked) {
  const m = MAPS[mapId];
  if (!m?.lava?.length) return null;
  const bridges = m.bridges || [];
  const tiles = m.lavaRiver || [];
  const river = riverLine(tiles, bridges, L.riverWiggle);
  if (river.length) {
    if (tiles[0][1] === 0) river.unshift([river[0][0], -L.edgePad]);
    if (tiles[tiles.length - 1][1] === Math.round(HEIGHT / TILE) - 1) river.push([river[river.length - 1][0], HEIGHT + L.edgePad]);
  }
  return { river, pools: poolGroups(m.lavaPools || [], blocked), bridges: bridgeList(bridges, blocked) };
}

// Umriss eines Tümpels als ruhiges Oval (Lage mit Radius R): Halbachsen = halbe Kachel-Ausdehnung mal poolSpan plus R mal k.
// Ein Tümpel aus einer Kachel ist ein Kreis mit Radius R.
export function poolOutline(p, R) {
  const rx = p.hx * L.poolSpan + R * p.k, ry = p.hy * L.poolSpan + R * p.k;
  return Array.from({ length: L.poolPoints }, (_, i) => {
    const a = (i / L.poolPoints) * Math.PI * 2;
    return [p.cx + Math.cos(a) * rx, p.cy + Math.sin(a) * ry];
  });
}

// Eine Lage von Fluss und Tümpeln: Fluss als Linie der Breite w, Tümpel als Umriss mit Radius R (optional zur Mitte um k verkleinert).

// ---------- Glühen über dem gemalten Hintergrund (je Frame) ----------
// Flecken einmal je Karte: Mitten zwischen benachbarten Flusspunkten (liegen auf der geglätteten Linie) im Feld,
// nicht auf der Brücke, dazu die Tümpelkacheln. phase wächst den Fluss hinab (Puls läuft mit der Strömung).
export function lavaGlowSpots(g) {
  if (!g) return [];
  const P = L.pulse;
  const spots = [];
  for (let i = 0; i + 1 < g.river.length; i++) {
    const [a, b] = [g.river[i], g.river[i + 1]];
    const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
    if (y < 0 || y > HEIGHT) continue;
    if (g.bridges.some((br) => Math.hypot(br.x - x, br.y - y) < P.bridgeGap)) continue;
    spots.push({ x, y, r: P.radius, phase: i * P.phaseStep });
  }
  g.pools.forEach((p, j) => p.discs.forEach(([x, y], k) => spots.push({ x, y, r: P.radius * 0.8, phase: (j * 3 + k) * 1.3 })));
  return spots;
}

// Deckkraft je Flecken zur Zeit t (s): pulsiert zwischen alpha[0] und alpha[1]
export function lavaGlowAlpha(spot, t) {
  const [lo, hi] = L.pulse.alpha;
  return lo + (hi - lo) * (0.5 + 0.5 * Math.sin(t * L.pulse.speed - spot.phase));
}

// Weicher Lichtfleck als Bild (einmal), danach je Flecken nur drawImage
let glowSprite = null;
function sprite() {
  if (glowSprite || typeof document === 'undefined') return glowSprite;
  const R = 32;
  const c = document.createElement('canvas');
  c.width = c.height = 2 * R;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(R, R, 0, R, R, R);
  gr.addColorStop(0, `rgba(${L.pulse.color},1)`);
  gr.addColorStop(0.5, `rgba(${L.pulse.color},0.45)`);
  gr.addColorStop(1, `rgba(${L.pulse.color},0)`);
  x.fillStyle = gr;
  x.fillRect(0, 0, 2 * R, 2 * R);
  return (glowSprite = c);
}

// Zeichnet das Glühen (additiv). Ohne DOM (Node) nichts.
export function drawLavaGlow(ctx, spots, t) {
  const img = sprite();
  if (!img || !spots.length) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const s of spots) {
    ctx.globalAlpha = lavaGlowAlpha(s, t);
    ctx.drawImage(img, s.x - s.r, s.y - s.r, 2 * s.r, 2 * s.r);
  }
  ctx.restore();
}
