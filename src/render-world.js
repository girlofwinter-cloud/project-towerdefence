// B-311c: Weltkarte zeichnen (nur Zeichnen, keine Logik). Ebenen unten nach oben: Meer, Szene, Miniaturen (nach y),
// darüber je Frame: Bewegung, Reiseweg, Fahnen, Planwagen, Wolkenbänke, Dunst, Drachenschatten. Plaketten sind HTML.
import { WORLD_VIEW, WORLD_INSEL } from './config.js';
import { drawMoonlight, drawWorldFireflies } from './render-daily.js';
import { parseFigure, drawElements, boxOf, withAlpha } from './svg-figure.js';
import { INSEL_MARKER, INSEL_RAHMEN } from './scenes/insel-art.js';
import { WORLD_SCENE, WORLD_PLACES, WORLD_CLOUDS, WORLD_HAZE, WORLD_MIST_ISLE, WORLD_FIGURES, WORLD_NIGHT, WORLD_WAYS, WORLD_ANIMS } from './scenes/world-scene.js';

export const WORLD_SEA = '#a6c9bd';   // world-sea
export const WORLD_ROUTE_RED = '#d8362b'; // world-route
export const WORLD_SEA_NIGHT = '#4b5878'; // world-sea-night
export const WORLD_ROUTE_NM = '#c080ff'; // world-route-nm
const INK = '#2b1a10';

let art = null;
// SVG-Ausschnitte einmal lesen
export function worldArt() {
  if (art) return art;
  const els = (svg) => parseFigure(svg).all;
  const map = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, els(v)]));
  const shadow = els(WORLD_FIGURES.drache).map((e) => ({ ...e, fill: e.fill || e.grad ? '#000' : null, grad: null, stroke: e.stroke ? '#000' : null }));
  art = {
    scene: els(WORLD_SCENE), places: map(WORLD_PLACES), clouds: map(WORLD_CLOUDS), haze: map(WORLD_HAZE), mist: els(WORLD_MIST_ISLE),
    marker: map(INSEL_MARKER), frame: els(INSEL_RAHMEN.inhalt),
    flag: els(WORLD_FIGURES.siegesfahne), wagon: els(WORLD_FIGURES.wagen), shadow,
    anims: WORLD_ANIMS.map((a) => ({ ...a, els: els(a.parts.map((p) => `<path d="${p.d}" fill="${p.f}" stroke="${p.s}" stroke-width="${p.w}" opacity="${p.o}" stroke-linejoin="round" stroke-linecap="round"/>`).join('')) })),
    ways: WORLD_WAYS.map((w) => ({ ...w, path: parseFigure(`<path d="${w.d}" fill="none" stroke="#000"/>`).all })),
    dragon: els(WORLD_FIGURES.drache),
    night: { delta: els(WORLD_NIGHT.delta), places: map(WORLD_NIGHT.places), clouds: map(WORLD_NIGHT.clouds), haze: map(WORLD_NIGHT.haze), mist: els(WORLD_NIGHT.mist), fire: els(WORLD_NIGHT.fire), beacon: els(WORLD_NIGHT.beacon) },
    torch: els(`<circle cx="0" cy="-24" r="18" fill="#ffb347" fill-opacity="0.22"/><path d="M0 2V-20" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/><path d="M0 2V-20" fill="none" stroke="#a8703a" stroke-width="1.8" stroke-linecap="round"/>`),
    flame: els(`<path d="M0 0Q-7 -6 -2 -17Q0 -10 5 -12Q8 -4 0 0Z" fill="#ff8a2a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M0 -1Q-3 -4 -1 -9Q1 -6 3 -7Q3 -2 0 -1Z" fill="#ffd45a"/>`),
  };
  return art;
}

// Szene-Koordinaten auf den Kontext legen (dpr = Geräte-px je CSS-px)
function place(ctx, L, dpr) {
  ctx.setTransform(L.s * dpr, 0, 0, L.s * dpr, L.tx * dpr, (L.ty + WORLD_VIEW.yOff * L.s) * dpr);
}
function stamp(ctx, els, x, y, scale = 1, extra = null) {
  ctx.save();
  ctx.translate(x, y);
  if (scale !== 1) ctx.scale(scale, scale);
  extra?.();
  drawElements(ctx, els);
  ctx.restore();
}

// B-315: dünner Schleier über nie gespielten Orten. Die weichen Ellipsen liegen deckend auf einer eigenen Ebene, die als
// Ganzes schwach aufgetragen wird (keine doppelte Deckung, keine Kanten); gespielte Orte werden daraus freigeräumt.
// makeCanvas fehlt (Node ohne document): kein Schleier.
function drawVeil(ctx, L, view, dpr, makeCanvas) {
  if (!makeCanvas || !view.places.some((p) => p.veil)) return;
  const V = WORLD_VIEW.veil;
  const layer = makeCanvas();
  layer.width = Math.ceil(L.w * dpr);
  layer.height = Math.ceil(L.h * dpr);
  const g = layer.getContext('2d');
  if (!g) return;
  place(g, L, dpr);
  const blob = (p, size) => {
    g.save();
    g.translate(p.at[0], p.at[1] + V.dy);
    g.scale(V.rx * p.scale * size, V.ry * p.scale * size);
    const grad = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    grad.addColorStop(0, V.color);
    grad.addColorStop(V.core, V.color);
    grad.addColorStop(1, withAlpha(V.color, 0));
    g.fillStyle = grad;
    g.fillRect(-1, -1, 2, 2);
    g.restore();
  };
  for (const p of view.places) if (p.veil) blob(p, 1);
  g.globalCompositeOperation = 'destination-out';
  for (const p of view.places) if (!p.veil) blob(p, V.clear);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = V.alpha;
  ctx.drawImage(layer, 0, 0);
  ctx.restore();
}

const domCanvas = typeof document === 'undefined' ? null : () => document.createElement('canvas');

// Standbild: Meer, Szene, Schleier und Miniaturen (Orte und freie Plätze, nach y sortiert)
export function drawWorldBase(ctx, L, view, dpr = 1, makeCanvas = domCanvas) {
  const a = worldArt();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const night = view.act === 2;
  ctx.fillStyle = night ? WORLD_SEA_NIGHT : WORLD_SEA;
  ctx.fillRect(0, 0, Math.ceil(L.w * dpr), Math.ceil(L.h * dpr));
  place(ctx, L, dpr);
  drawElements(ctx, a.scene);
  drawVeil(ctx, L, view, dpr, makeCanvas); // unter den Miniaturen, Plaketten (HTML) und Wolken bleiben klar
  const minis = [
    ...view.places.map((p) => ({ els: a.places[p.id], at: p.at, scale: p.scale, tint: !night && p.type === 'route' && p.state === 'unerreicht' })),
    ...view.free.map((f) => ({ els: a.places['frei-insel'], at: f.at, scale: f.scale })),
  ].filter((m) => m.els).sort((p, q) => p.at[1] - q.at[1]);
  // B-381b: noch nicht erreichte Orte als Sepia-Miniatur (ohne ctx.filter bleibt die Miniatur in Farbe)
  const canTint = typeof ctx.filter === 'string';
  for (const m of minis) {
    if (m.tint && canTint) ctx.filter = WORLD_INSEL.unreachedFilter;
    stamp(ctx, m.els, m.at[0], m.at[1], m.scale);
    if (m.tint && canTint) ctx.filter = 'none';
  }
  if (night) {
    drawElements(ctx, a.night.delta);
    for (const p of [...view.places].sort((q, r) => q.at[1] - r.at[1])) if (a.night.places[p.id]) stamp(ctx, a.night.places[p.id], p.at[0], p.at[1], p.scale);
  }
  drawMarkers(ctx, a, view);
  drawNames(ctx, L);
}

// B-381b: Marker-Art eines Orts (geschafft: Siegesfahne bzw. Leuchtfeuer in drawWorldFx, kein Marker hier)
export function markerKind(p) {
  if (p.type === 'event') return 'event';
  if (p.type === 'special') return 'bonus';
  return p.state === 'naechstes-ziel' ? 'ziel' : p.state === 'sterne-sammeln' ? 'sammeln' : p.state === 'unerreicht' ? 'unerreicht' : null;
}
function drawMarkers(ctx, a, view) {
  for (const p of view.places) {
    const kind = markerKind(p);
    const off = WORLD_INSEL.marker[p.id];
    if (!kind || !off || !a.marker[kind]) continue;
    stamp(ctx, a.marker[kind], p.at[0] + off[0], p.at[1] + off[1], WORLD_INSEL.markerScale[kind]);
  }
}

// B-381b: Gebietsnamen als gemalte Schrift: Zeichen entlang einer Quad-Kurve durch (cx, cy), Cremefüllung mit Tintenrand
function drawNames(ctx, L) {
  const N = WORLD_INSEL.names;
  const minPx = L.compact ? N.minPxPhone : N.minPx;
  for (const n of N.list) {
    const size = Math.max(n.size, minPx / L.s);
    ctx.save();
    ctx.translate(n.cx, n.cy);
    ctx.rotate((n.rot * Math.PI) / 180);
    ctx.font = `${size}px '${N.font}', 'Trebuchet MS', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = size * N.strokeWidth;
    ctx.strokeStyle = N.stroke;
    ctx.fillStyle = N.fill;
    const chars = [...n.text];
    const widths = chars.map((c) => { const w = ctx.measureText?.(c)?.width; return Number.isFinite(w) ? w : size * 0.55; });
    const total = widths.reduce((x, y) => x + y, 0);
    let run = 0;
    chars.forEach((c, i) => {
      const t = (run + widths[i] / 2) / total;
      run += widths[i];
      const x = (t - 0.5) * total;
      const y = -2 * n.bend * 2 * t * (1 - t); // Quad-Kurve, Mitte um bend angehoben
      const slope = -2 * n.bend * 2 * (1 - 2 * t) / total;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.atan(slope));
      ctx.strokeText(c, 0, 0);
      ctx.fillText(c, 0, 0);
      ctx.restore();
    });
    ctx.restore();
  }
}

// B-381b: Pergamentrahmen aus den gemalten Kachelteilen (Ecke, Kante h/v) rund um das Fenster; Handy zeichnet nichts (4-px-Rand in CSS).
// night: Akt II dunkelt den Rahmen ein.
export function drawWorldFrame(ctx, L, dpr = 1, night = false) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, Math.ceil(L.w * dpr), Math.ceil(L.h * dpr));
  if (L.compact) return;
  const a = worldArt();
  const T = WORLD_INSEL.frameTile;
  const f = L.frame.rahmen / T.kante;
  const R = INSEL_RAHMEN;
  const tile = (vb, x, y, fx, fy) => { // eine Kachel (viewBox vb) mit Ursprung (x, y), Maßstab f
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(f, f);
    ctx.translate(-vb[0], -vb[1]); // erst verschieben, dann klippen: sonst sitzt der Ausschnitt der Kanten-Kacheln um vb[0] daneben (Lücke hinter der Ecke)
    ctx.beginPath();
    ctx.rect(vb[0] - 0.5, vb[1] - 0.5, vb[2] + 1, vb[3] + 1);
    ctx.clip();
    drawElements(ctx, a.frame);
    ctx.restore();
  };
  const E = T.ecke * f;
  // wie die Karte der Welten: der Rahmen umschließt nur die Karte, darunter läuft die Leiste über die volle Breite
  const H = L.h - L.frame.leiste - L.frame.luecke;
  const side = [[1, 1, 0, 0], [-1, 1, L.w, 0], [1, -1, 0, H], [-1, -1, L.w, H]];
  for (const [sx, sy, ox, oy] of side) {
    ctx.save();
    ctx.setTransform(sx * dpr, 0, 0, sy * dpr, ox * dpr, oy * dpr);
    tile(R.ecke, 0, 0);
    const step = (R.kanteH[2]) * f;
    for (let x = E; x < L.w / 2 + step; x += step) tile(R.kanteH, x, 0);
    const stepV = R.kanteV[3] * f;
    for (let y = E; y < H / 2 + stepV; y += stepV) tile(R.kanteV, 0, y);
    ctx.restore();
  }
  if (night) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = WORLD_INSEL.nightTint;
    ctx.fillRect(0, 0, Math.ceil(L.w * dpr), Math.ceil(L.h * dpr));
    ctx.restore();
  }
}

const frac = (v) => v - Math.floor(v);
const swing = (t) => Math.sin(t * Math.PI * 2); // -1..1
// Schlüsselbilder [[Anteil, Wert]] linear
function keys(p, list) {
  for (let i = 1; i < list.length; i++) {
    const [b, v] = list[i], [a, u] = list[i - 1];
    if (p <= b) return u + ((v - u) * (p - a)) / (b - a);
  }
  return list.at(-1)[1];
}

function drawAnim(ctx, a, t) {
  const p = frac((t - a.delay) / a.dur);
  ctx.save();
  ctx.translate(a.x, a.y);
  ctx.scale(a.s, a.s);
  if (a.kind === 'spin') ctx.rotate(p * Math.PI * 2);
  else if (a.kind === 'rise') {
    ctx.globalAlpha = keys(p, [[0, 0], [0.15, 0.9], [1, 0]]);
    ctx.translate(6 * p, -40 * p);
    ctx.scale(0.6 + p, 0.6 + p);
  } else if (a.kind === 'flame') ctx.scale(keys(p, [[0, 1], [0.33, 0.85], [0.66, 1.1], [1, 1]]), keys(p, [[0, 1], [0.33, 1.2], [0.66, 0.9], [1, 1]]));
  else if (a.kind === 'flag') ctx.scale(keys(p, [[0, 1], [0.5, 0.88], [1, 1]]), keys(p, [[0, 1], [0.5, 1.12], [1, 1]]));
  else if (a.kind === 'bob') {
    const u = (1 - Math.cos(p * Math.PI * 2)) / 2;
    ctx.translate(0, 4 * u);
    ctx.rotate(((-2 + 4 * u) * Math.PI) / 180);
  } else if (a.kind === 'cloud') ctx.translate(-60 * Math.cos((Math.PI * (t - a.delay)) / a.dur), 0); // hin und zurück
  drawElements(ctx, a.els);
  ctx.restore();
}

// Reiseweg über dem Sandweg der Szene: fertig/nächster Abschnitt rot gestrichelt (nächster läuft), gesperrt blass
function drawRoute(ctx, ways, segments, t, night = false, back = false) {
  const M = WORLD_VIEW.march;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  segments.forEach((state, i) => {
    const way = ways[i];
    if (!way) return;
    const stroke = (color, width, dash, off) => {
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.lineDashOffset = off;
      ctx.beginPath();
      for (const c of way.path[0].cmds) {
        if (c[0] === 'M') ctx.moveTo(c[1], c[2]);
        else if (c[0] === 'L') ctx.lineTo(c[1], c[2]);
        else if (c[0] === 'Q') ctx.quadraticCurveTo(c[1], c[2], c[3], c[4]);
        else if (c[0] === 'C') ctx.bezierCurveTo(c[1], c[2], c[3], c[4], c[5], c[6]);
      }
      ctx.stroke();
    };
    if (state === 'locked') { ctx.globalAlpha = 0.5; stroke(night ? '#d8b8ff' : '#fff3d2', 4, [4, 12], 0); ctx.globalAlpha = 1; return; }
    const move = state === 'open' ? (back ? M.step : -M.step) * frac(t / M.period) : 0;
    stroke(night ? '#12081e' : INK, 11, [20, 7], move);
    stroke(night ? WORLD_ROUTE_NM : WORLD_ROUTE_RED, 6, [16, 11], move - 2);
  });
  ctx.setLineDash([]);
  ctx.lineDashOffset = 0;
  ctx.restore();
}

// Wolkenbank einmal als Bild zwischenspeichern (ohne makeCanvas: direkt zeichnen)
function drawBank(ctx, els, dx, dy, res, cache, key, makeCanvas, scale = 1) {
  let c = cache?.get(key);
  if (!c && makeCanvas && cache) {
    const [x0, y0, x1, y1] = boxOf(els);
    const cv = makeCanvas();
    cv.width = Math.max(1, Math.ceil((x1 - x0 + 4) * res));
    cv.height = Math.max(1, Math.ceil((y1 - y0 + 4) * res));
    const g = cv.getContext('2d');
    g.setTransform(res, 0, 0, res, (2 - x0) * res, (2 - y0) * res);
    drawElements(g, els);
    c = { cv, x: x0 - 2, y: y0 - 2, w: cv.width / res, h: cv.height / res };
    cache.set(key, c);
  }
  if (c) { ctx.drawImage(c.cv, c.x * scale + dx, c.y * scale + dy, c.w * scale, c.h * scale); return; }
  stamp(ctx, els, dx, dy, scale);
}

// Bewegte Ebene. t in Sekunden; reduced: alles steht, kein Schatten; dissolve: Map Ort -> Startzeit (Wolke löst sich auf).
export function drawWorldFx(ctx, L, view, t, { dpr = 1, reduced = false, dissolve = null, cache = null, makeCanvas = null, daily = null } = {}) {
  const a = worldArt();
  const V = WORLD_VIEW;
  const time = reduced ? 0 : t;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, Math.ceil(L.w * dpr), Math.ceil(L.h * dpr));
  place(ctx, L, dpr);
  const night = view.act === 2;
  for (const anim of a.anims) if (!night || anim.kind !== 'cloud') drawAnim(ctx, anim, time);
  drawRoute(ctx, a.ways, view.segments, time, night, view.back);
  if (night) { drawNightFx(ctx, a, view, t, { dpr, reduced, cache, makeCanvas, L }); return; }
  for (const p of view.places) {
    if (p.type !== 'route' || p.status !== 'done') continue;
    stamp(ctx, a.flag, p.at[0] + V.flag.dx, p.at[1] + V.flag.dy, V.flag.scale, () => ctx.rotate((V.flag.deg * Math.PI * swing(time / V.flag.period)) / 180));
  }
  const way = a.ways.find((w) => w.to === view.next);
  if (way) stamp(ctx, a.wagon, way.wagon[0], way.wagon[1] - (V.wagon.lift * (1 - Math.cos((time / V.wagon.period) * Math.PI * 2))) / 2, V.wagon.scale);
  const C = V.cloud;
  const res = L.s * dpr;
  const drift = (delay) => (reduced ? 0 : -C.drift * Math.cos(((time + delay) / C.period) * Math.PI * 2));
  view.places.filter((p) => p.type === 'route').forEach((p, i) => {
    const els = a.clouds[p.id];
    if (!els) return;
    let fade = 0;
    if (p.status !== 'locked') {
      const start = dissolve?.get(p.id);
      if (start === undefined || reduced || t - start >= C.dissolve) return;
      fade = Math.max(0, (t - start) / C.dissolve);
    }
    ctx.globalAlpha = 1 - fade;
    drawBank(ctx, els, drift(i * C.stagger), -C.rise * fade, res, cache, `cloud:${p.id}`, makeCanvas);
    ctx.globalAlpha = 1;
  });
  view.free.filter((f) => f.haze).forEach((f, i) => stamp(ctx, a.haze[f.id], f.at[0] + drift(i * 3.4 + 1), f.at[1]));
  for (const p of view.places) if (p.type === 'special' && p.status === 'locked') stamp(ctx, a.mist, p.at[0] + drift(5), p.at[1]);
  if (!reduced) {
    const S = V.shadow;
    const q = frac(t / S.period);
    ctx.save();
    ctx.translate(S.from + (S.to - S.from) * q, S.y);
    ctx.globalAlpha = S.alpha * Math.max(0, Math.min(1, q / S.fade, (1 - q) / S.fade));
    drawBank(ctx, a.shadow, 0, 0, res * S.scale, cache && makeCanvas ? cache : null, 'shadow', makeCanvas, S.scale);
    ctx.restore();
  }
  if (daily?.moonlight || daily?.fireflies) drawDailyFx(ctx, L, view, t, dpr, reduced, daily); // B-366b
}

// B-366b: Belohnungen der Tagesserie auf der Karte von Akt I (nur Optik): Mondlicht-Tönung mit Laternen, Glühwürmchen
function drawDailyFx(ctx, L, view, t, dpr, reduced, daily) {
  const spots = view.places.filter((p) => p.status !== 'locked').map((p) => p.at);
  if (daily.moonlight) drawMoonlight(ctx, ctx.canvas?.width ?? Math.ceil(L.w * dpr), ctx.canvas?.height ?? Math.ceil(L.h * dpr), spots, t, reduced);
  if (daily.fireflies) drawWorldFireflies(ctx, spots, t, { reduced, compact: !!daily.compact });
}

// Akt II: Fackelweg, Leuchtfeuer an befreiten Orten, Fluchwolken über verdeckten Orten, Drache mit Feuer
function drawNightFx(ctx, a, view, t, { dpr, reduced, cache, makeCanvas, L }) {
  const V = WORLD_VIEW;
  const time = reduced ? 0 : t;
  view.segments.forEach((state, i) => {
    if (state === 'locked') return;
    (a.ways[i]?.torches ?? []).forEach(([x, y], n) => {
      stamp(ctx, a.torch, x, y);
      const p = frac((time + (((i + n) % 4) * 0.2)) / V.torch.flicker);
      ctx.save();
      ctx.translate(x, y - 20);
      ctx.scale(keys(p, [[0, 1], [0.33, 0.85], [0.66, 1.1], [1, 1]]), keys(p, [[0, 1], [0.33, 1.2], [0.66, 0.9], [1, 1]]));
      drawElements(ctx, a.flame);
      ctx.restore();
    });
  });
  for (const p of view.places) if (p.status === 'done') stamp(ctx, a.night.beacon, p.at[0] + V.beacon.dx, p.at[1] + V.beacon.dy, V.beacon.scale);
  const C = V.cloud;
  const res = L.s * dpr;
  const drift = (delay) => (reduced ? 0 : -C.drift * Math.cos(((time + delay) / C.period) * Math.PI * 2));
  const spare = view.places.find((p) => p.id === 'ice'); // Wolke der Eiswelt für Orte ohne eigene Fluchwolke
  view.places.forEach((p, i) => {
    if (p.status !== 'locked') return;
    if (p.type === 'special') { stamp(ctx, a.night.mist, p.at[0] + drift(5), p.at[1]); return; }
    const own = a.night.clouds[p.id];
    const els = own ?? a.night.clouds.ice;
    const [dx, dy] = own || !spare ? [0, 0] : [p.at[0] - spare.at[0], p.at[1] - spare.at[1]];
    drawBank(ctx, els, dx + drift(i * C.stagger), dy, res, cache, `fluch:${own ? p.id : 'ice'}`, makeCanvas);
  });
  view.free.filter((f) => f.haze).forEach((f, i) => stamp(ctx, a.night.haze[f.id], f.at[0] + drift(i * 3.4 + 1), f.at[1]));
  drawDragon(ctx, a, t, reduced);
}

function drawDragon(ctx, a, t, reduced) {
  const D = WORLD_VIEW.dragon;
  const half = D.period / 2;
  const x = reduced ? D.x : D.x - D.rx * Math.cos((Math.PI * t) / half);
  const y = reduced ? D.y : D.y - D.ry * Math.sin((Math.PI * t) / half) + D.bob * Math.sin((t / D.bobPeriod) * Math.PI * 2);
  const dir = !reduced && frac(t / D.period) >= 0.5 ? -1 : 1; // zweite Hälfte: er fliegt nach links
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * D.scale, D.scale);
  drawElements(ctx, a.dragon);
  ctx.restore();
  if (reduced) return;
  const p = frac(t / D.takt);
  const alpha = keys(p, D.keys.map(([at, o]) => [at, o]));
  if (alpha <= 0) return;
  const size = keys(p, D.keys.map(([at, , s]) => [at, s]));
  ctx.save();
  ctx.translate(x + dir * D.mouth[0] * D.scale, y + D.mouth[1] * D.scale);
  ctx.scale(dir, 1);
  ctx.globalAlpha = alpha;
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, D.glow);
  glow.addColorStop(0, 'rgba(255,170,60,.55)');
  glow.addColorStop(0.7, 'rgba(255,120,30,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, D.glow, 0, Math.PI * 2);
  ctx.fill();
  ctx.scale(size * D.fireScale, size * D.fireScale);
  drawElements(ctx, a.night.fire);
  ctx.restore();
}
