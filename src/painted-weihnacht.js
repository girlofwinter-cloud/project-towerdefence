// B-303b Weihnachtsdorf V4 "Tannennacht im Lichterschein" (Bauvorlage docs/design/export/weihnachtsdorf/vorlagen/
// Karten-Weihnachtsdorf-Tannennacht.md): die Szene kommt als fertige SVG (src/scenes/xmas-scene.js, gerastert von
// painted-pirates.js); pro Frame kommen nur Lichter und Wetter dazu: flackernde Fenster, blinkende Ketten, Laternenhöfe,
// Schornsteinrauch, Sternringe, Feuerschein mit Funken, Eisfunkeln, driftender Nebel im Rand und Schneetreiben in drei Tiefen.
// Nur Zeichnen, keine Spiel-Logik. Licht dosiert (Stimmung, kein Flächenlicht über Weg und Bauplätzen). Werte: XMAS_MOTION
// (config.js). Koordinaten: Rahmen-px; ctx steht im Feld (0,0 = Feldecke) wie bei drawCoastMotion. reduced: Anfangslage.
import { FRAME_MARGIN, XMAS_MOTION as M } from './config.js';
import { XMAS_WINDOWS, XMAS_BULBS, XMAS_LAMPS, XMAS_CHIMNEYS, XMAS_TREE_STAR, XMAS_FIRE } from './scenes/xmas-scene.js';

const TWO_PI = 2 * Math.PI;
const frac = (v) => ((v % 1) + 1) % 1;
const lerp = (a, b, k) => a + (b - a) * k;
// Hub 0 -> 1 -> 0 (Kosinus) zur Zeit t in s mit voller Periode period
export const swing01 = (t, period) => (1 - Math.cos((TWO_PI * t) / period)) / 2;
// Dreieck 0 -> 1 -> 0 mit Spitze bei peak (Anteil), linear
const tri = (u, peak) => (u < peak ? u / peak : (1 - u) / (1 - peak));

// Zufallsquelle mit Startwert (Mulberry32): Flocken stehen in jedem Lauf gleich
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// Flocken [x, y, Ebene, Phase] einmal berechnen
let flakes = null;
export function snowFlakes() {
  if (!flakes) {
    const S = M.snow, rand = rng(S.seed), [wx, wy, ww, wh] = S.wrap;
    flakes = S.layers.flatMap((L, i) => Array.from({ length: L.count }, () => [wx + rand() * ww, wy + rand() * wh, i, rand()]));
  }
  return flakes;
}
// Lage einer Flocke zur Zeit t (Rahmen-px): fällt mit der Geschwindigkeit der Ebene, pendelt seitlich, läuft im Rahmen wrap um; reduced: Startlage
export function flakePos([x, y, layer, ph], t, reduced = false) {
  const S = M.snow, L = S.layers[layer], [wx, wy, ww, wh] = S.wrap;
  if (reduced) return [x, y];
  const sway = S.sway.amp * Math.sin(TWO_PI * (t / S.sway.period + ph));
  return [x + sway, wy + (((y - wy + L.speed * t) % wh) + wh) % wh];
}

// Ellipse füllen (Farbe, Deckkraft)
function ell(ctx, x, y, rx, ry, color, alpha) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TWO_PI);
  ctx.fill();
}

function drawWindows(ctx, t, reduced) {
  const W = M.window;
  ctx.fillStyle = W.color;
  XMAS_WINDOWS.forEach(([x, y, w, h], i) => {
    ctx.globalAlpha = lerp(W.alpha[0], W.alpha[1], reduced ? 0.5 : swing01(t - i * W.phase, W.period));
    ctx.fillRect(x, y, w, h);
  });
}

function drawBulbs(ctx, t, reduced) {
  const B = M.bulb;
  XMAS_BULBS.forEach(([x, y, c], i) => {
    const k = reduced ? B.still : lerp(B.alpha[0], B.alpha[1], swing01(t - (i % 3) * B.phase, B.period));
    ctx.fillStyle = c;
    ctx.globalAlpha = k * B.glowAlpha;
    ctx.beginPath();
    ctx.arc(x, y, B.glowR, 0, TWO_PI);
    ctx.fill();
    ctx.globalAlpha = k;
    ctx.beginPath();
    ctx.arc(x, y, B.r, 0, TWO_PI);
    ctx.fill();
  });
}

// Lichthöfe der Laternen: gestapelte Kreise, die Deckkraft atmet
function drawLamps(ctx, t, reduced) {
  const L = M.lamp, k = reduced ? 1 : lerp(L.alpha[0], L.alpha[1], swing01(t, L.period));
  ctx.fillStyle = L.color;
  for (const [x, y, r] of XMAS_LAMPS) {
    for (const [m, a] of L.rings) {
      ctx.globalAlpha = a * k;
      ctx.beginPath();
      ctx.arc(x, y + L.dy, r * m, 0, TWO_PI);
      ctx.fill();
    }
  }
}

// Rauch: je Schornstein mehrere Wölkchen, die aufsteigen, wachsen und verwehen (ohne reduced nicht sichtbar)
function drawSmoke(ctx, t) {
  const S = M.smoke;
  ctx.fillStyle = S.color;
  XMAS_CHIMNEYS.forEach(([x, y], ci) => {
    for (let p = 0; p < S.puffs; p++) {
      const u = frac((t + ci * 0.7) / S.period + p / S.puffs);
      ctx.globalAlpha = S.alpha * tri(u, S.peak);
      ctx.beginPath();
      ctx.arc(x + S.drift * u, y - S.rise * u, lerp(S.r[0], S.r[1], u), 0, TWO_PI);
      ctx.fill();
    }
  });
}

// Sternringe am Tannenbaum: Ringe weiten sich und verblassen, dazu ein leises Glimmen des Sterns
function drawStar(ctx, t, reduced) {
  const S = M.star, [x, y] = XMAS_TREE_STAR;
  ctx.fillStyle = S.glow.color;
  ctx.globalAlpha = lerp(S.glow.alpha[0], S.glow.alpha[1], reduced ? 0.5 : swing01(t, S.period / 2));
  ctx.beginPath();
  ctx.arc(x, y, S.glow.r, 0, TWO_PI);
  ctx.fill();
  if (reduced) return;
  ctx.strokeStyle = S.color;
  ctx.lineWidth = S.width;
  for (let i = 0; i < S.rings; i++) {
    const u = frac(t / S.period + i / S.rings), e = 1 - (1 - u) * (1 - u); // ease-out
    ctx.globalAlpha = S.alpha * (1 - e);
    ctx.beginPath();
    ctx.arc(x, y, S.r * lerp(S.scale[0], S.scale[1], e), 0, TWO_PI);
    ctx.stroke();
  }
}

// Lagerfeuer: Feuerschein flackert, Funken steigen auf (ohne reduced keine Funken)
function drawFire(ctx, t, reduced) {
  const F = M.fire, [x, y] = XMAS_FIRE, k = reduced ? 0.5 : swing01(t, F.period);
  ctx.fillStyle = F.color;
  for (const [r, a] of F.glow) {
    ctx.globalAlpha = a * (0.6 + 0.8 * k);
    ctx.beginPath();
    ctx.arc(x, y + F.dy, r, 0, TWO_PI);
    ctx.fill();
  }
  if (reduced) return;
  const P = F.sparks;
  for (let i = 0; i < P.count; i++) {
    const u = frac(t / P.period + i / P.count);
    ctx.fillStyle = P.colors[i % P.colors.length];
    ctx.globalAlpha = tri(u, P.peak);
    ctx.beginPath();
    ctx.arc(x + P.sway * Math.sin(TWO_PI * (u + i * 0.37)) + (i - P.count / 2) * 2, y + F.dy - P.rise * u, P.r, 0, TWO_PI);
    ctx.fill();
  }
}

// Eisfunkeln auf der Eisbahn: kleine Lichtpunkte, die zu verschiedenen Zeiten aufblitzen
function drawIce(ctx, t, reduced) {
  const I = M.ice;
  ctx.fillStyle = I.color;
  I.spots.forEach(([x, y], i) => {
    ctx.globalAlpha = lerp(I.alpha[0], I.alpha[1], reduced ? 0.5 : swing01(t - i * 0.6, I.period));
    ctx.beginPath();
    ctx.arc(x, y, I.r, 0, TWO_PI);
    ctx.fill();
  });
}

// Nebel nur im Außenrand: vier gestapelte Ellipsen je Band driften und atmen
function drawFog(ctx, t, reduced) {
  const F = M.fog, sk = F.scale;
  const drift = reduced ? 0 : swing01(t, F.period);
  const atem = reduced ? F.atem.still : lerp(F.atem.alpha[0], F.atem.alpha[1], swing01(t, F.atem.period));
  F.bands.forEach(([bx, by], bi) => {
    const dir = bi % 2 ? -1 : 1; // Nachbarn driften gegenläufig
    const ox = dir * F.shift[0] * drift, oy = dir * F.shift[1] * drift;
    for (const [dx, dy, rx, ry, o] of F.parts) ell(ctx, bx + dx * sk + ox, by + dy * sk + oy, rx * sk, ry * sk, F.color, o * atem);
  });
}

// Schneetreiben: Flocken als Kreise in drei Größen
function drawSnow(ctx, t, reduced) {
  const S = M.snow;
  ctx.fillStyle = S.color;
  for (const fl of snowFlakes()) {
    const [x, y] = flakePos(fl, t, reduced), L = S.layers[fl[2]];
    ctx.globalAlpha = L.alpha;
    ctx.beginPath();
    ctx.arc(x, y, L.size / 2, 0, TWO_PI);
    ctx.fill();
  }
}

// Alles pro Frame; ctx steht im Feld (0,0 = Feldecke), t in s, reduced: prefers-reduced-motion (Anfangslage)
export function drawXmasMotion(ctx, t, reduced = false) {
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  const before = ctx.globalAlpha;
  drawFog(ctx, t, reduced);
  drawLamps(ctx, t, reduced);
  drawWindows(ctx, t, reduced);
  drawFire(ctx, t, reduced);
  drawIce(ctx, t, reduced);
  drawBulbs(ctx, t, reduced);
  drawStar(ctx, t, reduced);
  if (!reduced) drawSmoke(ctx, t);
  drawSnow(ctx, t, reduced);
  ctx.globalAlpha = before;
  ctx.restore();
}
