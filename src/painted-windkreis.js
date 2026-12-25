// Der Windkreis (Akt III, B-399; Bauvorlage docs/design/export/windkreis/r3/vorlagen/): schwebende Runensteine,
// Windschleier, Anemor, Nebel und Glitzer über der gemalten Szene (src/scenes/windkreis-scene.js, die Szene selbst
// rastert painted-pirates.js). Nur Zeichnen, keine Spiel-Logik: der Wind wird aus state.wind nur gelesen.
// Alles liegt unter Türmen und Gegnern. Koordinaten: Rahmen-px; ctx steht beim Aufruf im Feld (0,0 = Feldecke).
// t = Uhr in s, das Drehen läuft in Spielzeit (state.time).
import { FRAME_MARGIN, VIEW_WIDTH, WIND, WIND_MOTION as M, mulberry32 } from './config.js';
import { parseFigure, drawElements, boxOf, withAlpha } from './svg-figure.js';
import { windAnnounced, windLeft } from './game.js';
import { WIND_FIGURES, WIND_POSITIONS as POS } from './scenes/windkreis-scene.js';

const TWO_PI = 2 * Math.PI;
const lerp = (a, b, k) => a + (b - a) * k;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const wrap = (v, n) => ((v % n) + n) % n;
const swing01 = (t, period) => (1 - Math.cos((TWO_PI * t) / period)) / 2; // 0 -> 1 -> 0 je Periode
// Stützstellen [[u, Wert], ...] linear verbunden (u 0..1)
const track = (u, keys) => {
  let i = 1;
  while (i < keys.length - 1 && keys[i][0] < u) i++;
  const [a, va] = keys[i - 1], [b, vb] = keys[i];
  return lerp(va, vb, clamp01((u - a) / (b - a)));
};

// ---------- Figuren ----------
let parsed = null;
export function windFigures() {
  return (parsed ??= Object.fromEntries(Object.entries(WIND_FIGURES).map(([name, svg]) => {
    const els = parseFigure(svg).all;
    const [x0, y0, x1, y1] = boxOf(els);
    return [name, { els, box: [Math.floor(x0) - 2, Math.floor(y0) - 2, Math.ceil(x1 - x0) + 4, Math.ceil(y1 - y0) + 4] }];
  })));
}

// Jede Figur einmal in Bildschirmauflösung vorrendern und je Frame nur noch als Bild legen. res = Geräte-px je
// Canvas-Einheit (Stufen), ohne document (Node) wird direkt gezeichnet.
const sprites = new Map(); // name -> { canvas, res }
let res = 1;
function setResolution(ctx) {
  const m = ctx.getTransform?.();
  const k = m ? Math.hypot(m.a, m.b) : 1;
  res = Math.min(M.sprite.max, Math.max(1, Math.ceil(k / M.sprite.step) * M.sprite.step));
}
function spriteOf(name) {
  if (typeof document === 'undefined') return null;
  let sp = sprites.get(name);
  if (!sp || sp.res !== res) {
    const { els, box: [x, y, w, h] } = windFigures()[name];
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(w * res);
    canvas.height = Math.ceil(h * res);
    const c = canvas.getContext('2d');
    c.scale(res, res);
    c.translate(-x, -y);
    drawElements(c, els);
    sprites.set(name, (sp = { canvas, res }));
  }
  return sp;
}

// ---------- Windschleier (reine Funktion, aus quelle/schleier.mjs; Punktlisten statt Pfadtext) ----------
// Fließendes Band entlang der Punkte P (Bogenlängen L): d = Lage des Kopfs, Schweif hinten dünn, vorn dicht.
export function veil(P, L, d, len, width, phase) {
  const total = L[L.length - 1];
  const at = (s) => {
    s = Math.max(0, Math.min(total, s));
    let i = 1;
    while (i < L.length - 1 && L[i] < s) i++;
    const k = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1);
    return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)];
  };
  const N = 16, from = Math.max(0, d - len), to = Math.min(total, d);
  const line = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, s = from + (to - from) * u, p = at(s), a = at(s - 9), b = at(s + 9);
    const nx = -(b[1] - a[1]), ny = b[0] - a[0], m = Math.hypot(nx, ny) || 1;
    line.push([p[0], p[1], nx / m, ny / m, u]);
  }
  const profile = (u) => Math.pow(u, 1.5) * Math.sqrt(Math.max(0, 1 - Math.pow(u, 7)));
  const ripple = (u, v) => Math.sin(u * 4.6 + phase + v) * 4.2 * (1 - u * 0.6);
  const band = (w, shift, short, v) => {
    const A = [], B = [];
    for (const [x, y, nx, ny, u] of line) {
      if (u < short) continue;
      const q = (u - short) / (1 - short), h = profile(q) * w, o = ripple(u, v) + shift * (1 - q * 0.5);
      A.push([x + nx * (o + h), y + ny * (o + h)]);
      B.push([x + nx * (o - h), y + ny * (o - h)]);
    }
    return A.concat(B.reverse());
  };
  const thread = (shift, v) => line.filter((q) => q[4] > 0.12 && q[4] < 0.86)
    .map(([x, y, nx, ny, u]) => { const o = ripple(u, v) + shift; return [x + nx * o, y + ny * o]; });
  const dust = [];
  for (let i = 0; i < 9; i++) {
    const u = 0.38 + ((i * 0.618) % 1) * 0.66, s = from + (to - from) * Math.min(1.06, u), p = at(s), a = at(s - 9), b = at(s + 9);
    const m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, o = Math.sin(i * 2.4 + phase) * width * 1.25;
    dust.push([p[0] - ((b[1] - a[1]) / m) * o, p[1] + ((b[0] - a[0]) / m) * o, 0.8 + u * 1.3]);
  }
  return {
    outer: band(width, 0, 0, 0), mid: band(width * 0.6, 2.2, 0.14, 0.5), core: band(width * 0.3, -2, 0.42, 0.9),
    f1: thread(width * 0.95, 1.9), f2: thread(-width * 0.8, -1.3), dust, head: at(to - 5), headR: Math.round(width * 1.1),
  };
}

const lengths = (P) => { let s = 0; return P.map((p, i) => (s += i ? Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) : 0)); };
const piece = (P) => ({ P, L: lengths(P), back: null });
let halves = null;
export function windHalves() {
  return (halves ??= { a: POS.haelften.a.map(piece), b: POS.haelften.b.map(piece) });
}
const reversed = (h) => (h.back ??= piece([...h.P].reverse()));

function drawVeil(ctx, o) {
  let h = o.points ? piece(o.points) : windHalves()[o.half][o.piece]; // points: freier Schleier (Anemors Atem)
  if (o.rev) h = reversed(h);
  const v = veil(h.P, h.L, o.d, o.len, o.width, o.phase);
  const C = M.veil.colors[o.ghost ? 'ghost' : 'active'];
  const trace = (pts) => pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  const circles = (list) => { ctx.beginPath(); for (const [x, y, r] of list) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TWO_PI); } ctx.fill(); };
  ctx.fillStyle = withAlpha(...C.head);
  circles([[v.head[0], v.head[1], v.headR]]);
  for (const [layer, color] of [[v.outer, C.outer], [v.mid, C.mid], [v.core, C.core]]) {
    ctx.fillStyle = withAlpha(...color);
    ctx.beginPath();
    trace(layer);
    ctx.closePath();
    ctx.fill();
  }
  ctx.lineCap = 'round';
  for (const [pts, width, alpha] of [[v.f1, 1.3, C.thread[1]], [v.f2, 1, C.thread[1] * 0.7]]) {
    ctx.strokeStyle = withAlpha(C.thread[0], alpha);
    ctx.lineWidth = width;
    ctx.beginPath();
    trace(pts);
    ctx.stroke();
  }
  ctx.fillStyle = withAlpha(...C.dust);
  circles(v.dust);
}

// ---------- Zustand ----------
const memory = new WeakMap(); // state.wind -> Beginn der Ansage (Uhr), nur fürs Einblenden Anemors
// Was zeigt der Wind gerade? side/next 'a' | 'b', stage 0..6 (leuchtende Runen: füllen sich bis zum Dreh, ohne geplanten Dreh alle an), turn 0..1 beim Drehen (sonst null)
export function windView(state, reduced = false) {
  const w = state.wind;
  const side = w.side ? 'b' : 'a';
  const age = w.turnedAt === null ? Infinity : state.time - w.turnedAt;
  const left = windLeft(state);
  const charge = Number.isFinite(left) ? 1 - clamp01(left / WIND.fill) : 1;
  return {
    side, next: w.side ? 'a' : 'b',
    ready: charge >= 1,
    stage: Math.floor(clamp01(charge) * M.stages + 1e-9),
    turn: !reduced && age >= 0 && age < M.turn.duration ? age / M.turn.duration : null,
    announce: windAnnounced(state),
  };
}

// ---------- Bildliste ----------
// Alle Teile eines Bildes in Malreihenfolge: ['fig', name, x, y, { s, sx, sy, rot, alpha }], ['veil', {...}],
// ['dot', x, y, r, Farbe, alpha] und ['line', x1, x2, y, Farbe, Breite, alpha]. view = windView, since = Ansage-Alter (s).
export function windParts(view, t, { reduced = false, compact = false, since = Infinity } = {}) {
  const out = [];
  const fig = (name, x, y, o) => out.push(['fig', name, x, y, o || {}]);
  const tt = reduced ? 0 : t;
  const { side, next, ready, stage, turn, announce } = view;
  const turning = turn !== null;
  const u = turning ? turn : 0;
  const lift = turning ? Math.sin(Math.PI * u) : 0;
  const [dx0, dy0] = POS.scheibe;

  if (announce && !turning) { // Ring um die Scheibe: gleich dreht der Wind
    const R = M.ready, k = reduced ? 1 : swing01(tt, R.period);
    fig('bereit-ring', dx0, dy0, reduced ? {} : { s: lerp(R.scale[0], R.scale[1], k), alpha: lerp(R.alpha[0], R.alpha[1], k) });
  }
  POS.boden.forEach(([x, y, k, alpha], i) => {
    const F = M.fog.ground, p = reduced ? 0.5 : swing01(tt + i * 3.3, F.period);
    fig('schwade-tief', x + lerp(-M.fog.shift, M.fog.shift, p), y + lerp(F.lift, -F.lift, p) - M.turn.fogLift * lift,
      { s: k * (1 + 0.12 * lift), alpha: alpha * (1 - 0.55 * lift) });
  });
  if (turning) {
    fig('runenbild', dx0, dy0, { s: track(u, [[0, 0.6], [0.3, 1], [0.7, 1], [1, 1.04]]), alpha: track(u, [[0, 0], [0.3, 1], [0.7, 1], [1, 0]]) });
  }
  fig(`ruht-${next}`, 0, 0);
  if (!turning) {
    fig(`glanz-${side}`, 0, 0);
    POS.rand[side].forEach(([x, y, angle, name], i) => {
      const G = M.grass, sway = reduced ? 0 : G.tilt * Math.sin((TWO_PI * (tt + (i % 13) * G.offset)) / G.period);
      fig(name, x, y, { rot: ((angle + sway) * Math.PI) / 180 });
    });
  }
  POS.pfeile[side].forEach(([x, y, angle]) => {
    const rot = ((angle + (turning ? 90 : 0)) * Math.PI) / 180;
    const A = M.arrow;
    fig('pfeilplatte', x, y, { rot });
    fig('pfeilrune', x, y, { rot, alpha: reduced ? 1 : lerp(A.alpha[0], A.alpha[1], swing01(tt, A.period)) });
  });

  // Anemor: beim Ansagen (bläst) und beim Drehen
  const [ax, ay] = POS.anemor;
  const stay = announce && !turning && !(since < M.announce.stay) ? 0 : 1; // in der Pause bleibt er nur kurz, der Bauplatz wird frei
  if ((announce && stay) || turning) {
    const N = M.announce;
    const enter = reduced ? 1 : clamp01((turning && !announce ? u * M.turn.duration : since) / N.fadeIn);
    const bob = reduced ? 0 : N.bob * swing01(tt, N.bobPeriod);
    fig(turning ? 'anemor' : 'anemor-pustet', ax - 40 * (1 - enter), ay - bob, { s: POS.anemorMass, alpha: enter * (turning || reduced ? 1 : clamp01((N.stay - since) / N.fadeOut)) });
    if (!turning) {
      const p = reduced ? 0.35 : wrap(tt / N.puff, 1);
      const alpha = reduced ? 1 : track(p, [[0, 0], [0.35, 1], [1, 0]]);
      const shift = reduced ? 0 : lerp(N.puffShift[0], N.puffShift[1], p);
      [[0, -4], [1, 26]].forEach(([i, y]) => out.push(['veil', {
        points: [[ax + 60 + shift, ay + 30], [ax + 130 + shift, ay + 20 + y], [ax + 230 + shift, ay + 50 + y * 1.6]],
        d: 180, len: 150, width: 10 - i * 3, phase: i * 2, alpha,
      }]));
    }
  }
  const [fx, fy] = POS.fuchs;
  if (announce || turning) fig('fuchs-wach', fx, fy);
  else fig('fuchs', fx, fy, { sx: 1, sy: reduced ? 1 : lerp(1, M.fox.scale, swing01(tt, M.fox.period)) });

  // Steine von hinten nach vorn
  const S = M.stone, A = M.aura;
  [...POS.steine].sort((p, q) => p.boden - q.boden).forEach((s) => {
    const big = s.id === 'gross', r = POS.runde.indexOf(s.id);
    const k = reduced ? 0 : swing01(tt + (s.phase / TWO_PI) * S.period, S.period);
    const y = s.y - (big ? S.liftBig : S.lift) * k;
    const q = reduced ? 0.5 : swing01(tt + s.phase, M.fog.footPeriod);
    const size = big ? 1.8 : 1;
    fig('schwade-fuss', s.x, s.boden - 2, { sx: size * lerp(0.9, 1.14, q), sy: size * lerp(0.85, 1.12, q), alpha: turning ? 0.5 : 1 });
    if (big) swirl('hinten');
    // Wirbel: der große Stein dreht einmal um die senkrechte Achse
    const sx = big && turning ? Math.cos(TWO_PI * (u * u * (3 - 2 * u))) : 1;
    const breathe = reduced ? null : lerp(A.breathe[0], A.breathe[1], swing01(tt - (r + 1) * A.offset, A.period));
    if (!turning && (big || ready)) fig(`aura-${s.id}`, s.x, y, { alpha: breathe === null ? (big ? A.stillBig : A.still) : (big ? A.alphaBig : A.alpha) * breathe });
    const flare = () => {
      const age = u * M.turn.duration - (big ? 0 : (r + 1) * M.turn.runeStep);
      const v = clamp01(age / M.turn.duration);
      fig(`aura-${s.id}`, s.x, y, { sx, sy: 1, alpha: age < 0 ? 0 : track(v, [[0, 0], [0.25, 1], [1, 0.35]]) });
    };
    if (turning) flare();
    fig(`stein-${s.id}`, s.x, y, { sx, sy: 1 });
    if (big) swirl('vorn');
    if (!big && r < stage) fig(`rune-${s.id}`, s.x, y);
    if (turning) fig(`aura-${s.id}`, s.x, y, { sx, sy: 1, alpha: A.turning });
  });
  // Staubkranz um den großen Stein: Teilchen auf zwei Bahnen, je nach Winkel dahinter oder davor
  function swirl(layer) {
    const [cx, cy] = POS.kranz;
    if (reduced) { fig(`kranz-${layer}`, cx, cy); return; }
    const W = M.swirl;
    for (let i = 0; i < W.count; i++) {
      const outer = i % 3 !== 0 ? 0 : 1;
      const [rx, ry] = W.radii[outer];
      const a = ((i * TWO_PI) / W.count) * 2 + ((tt * TWO_PI) / W.lap[outer]) * (side === 'a' ? 1 : -1);
      const front = Math.sin(a) > 0;
      if (front !== (layer === 'vorn')) continue;
      const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry + Math.cos(a) * W.tilt;
      const alpha = front ? 1 : W.backAlpha;
      if (i % 5 === 0) fig('glanz-gold', x, y, { alpha });
      else if (i % 5 === 2) fig('tau', x, y, { alpha });
      else out.push(['dot', x, y, W.dot[i % 3 ? 1 : 0], W.colors[i % 2 ? 0 : 1], alpha]);
    }
  }

  // Windschleier: aktive Hälfte; beim Drehen beide, die ruhende rückwärts
  const V = M.veil, H = windHalves();
  if (turning) {
    const D = M.turn.veil;
    for (const half of ['a', 'b']) H[half].forEach((h, li) => {
      const total = h.L[h.L.length - 1];
      for (let d0 = 170; d0 < total; d0 += D.gap) {
        const d = 40 + wrap(d0 - 40 + u * M.turn.duration * D.speed, total - 40);
        out.push(['veil', { half, piece: li, d, len: D.len, width: D.width, phase: d * 0.05, rev: half !== side }]);
      }
    });
  } else {
    // Ruheplätze (positions.windfahnen), in Bewegung wandern sie mit dem Wind
    const place = (half, [li, d0]) => {
      const total = H[half][li].L[H[half][li].L.length - 1];
      return { half, piece: li, d: reduced ? Math.min(d0, total) : 20 + wrap(d0 - 20 + tt * V.speed, total - 40), len: V.len, width: V.width };
    };
    POS.windfahnen[side].forEach((w) => {
      const p = place(side, w);
      out.push(['veil', { ...p, phase: p.d * 0.05 - tt * V.waveSpeed }]);
    });
    if (announce) { // Geister-Schleier auf der künftigen Hälfte, pulsierend
      const N = M.announce;
      const alpha = reduced ? 1 : lerp(N.ghostAlpha[0], N.ghostAlpha[1], swing01(tt, N.blink));
      POS.windfahnen[next].forEach((w) => {
        const p = place(next, w);
        out.push(['veil', { ...p, phase: p.d * 0.05, rev: true, ghost: true, alpha }]);
      });
    }
  }
  for (const [x1, x2, y, color, width, alpha] of M.path) out.push(['line', x1, x2, y, color, width, alpha]); // Weg vor dem Stein

  const [sx0, sy0] = POS.stern, R = M.ready;
  if (turning) fig('stern', sx0, sy0, { s: track(u, [[0, M.turn.star[0]], [0.4, M.turn.star[1]], [1, R.starScale]]) });
  else if (ready) fig('stern', sx0, sy0, { s: reduced ? R.starScale : lerp(R.star[0], R.star[1], swing01(tt, R.period)) });
  if (turning) {
    const [s0, s1] = M.turn.spiralScale;
    fig('spirale', dx0, dy0, { s: lerp(s0, s1, u), rot: ((-60 + M.turn.spiralTurn * u) * Math.PI) / 180, alpha: track(u, [[0, 0], [0.35, 1], [1, 0]]) });
  }

  POS.glitzer.forEach(([x, y, name, k], i) => {
    if (reduced) { fig(name, x, y, { s: k }); return; }
    const G = M.glint, v = wrap((tt + i * G.offset) / G.period, 1);
    fig(name, x, y, { s: k * track(v, [[0, G.scale[0]], [0.14, G.scale[1]], [0.32, 1], [1, G.scale[0]]]),
      alpha: track(v, [[0, G.alpha[0]], [0.14, G.alpha[1]], [0.32, 0.6], [1, G.alpha[0]]]) });
  });
  POS.lichter.forEach(([x, y], i) => {
    if (reduced) { fig('leuchtpunkt', x, y); return; }
    const L = M.light, k = swing01(tt + i * 1.37, L.period);
    fig('leuchtpunkt', x + L.shift * k, y - L.shift * k, { alpha: lerp(L.alpha[0], L.alpha[1], k) });
  });
  if (!reduced) {
    POS.lichtstaub.forEach(([x, y], i) => {
      const v = wrap((tt + i * 0.7) / M.spark.period, 1);
      fig('lichtstaub', x, y - M.spark.rise * v, { alpha: track(v, [[0, 0], [0.3, 1], [1, 0]]) });
    });
    POS.funkel.forEach(([x, y], i) => {
      const k = swing01(tt + i * 0.47, M.twinkle.period);
      fig('funkel', x, y, { s: lerp(M.twinkle.scale[0], M.twinkle.scale[1], k), alpha: k });
    });
    POS.rauch.forEach(([x, y], i) => {
      const Q = M.smoke, v = wrap((tt + i * 2.1) / Q.period, 1);
      fig('rauch', x + Q.drift * v, y + 4 - (4 + Q.rise) * v, { alpha: track(v, [[0, 0], [0.35, Q.alpha], [1, 0]]) });
    });
    for (const leaf of windLeaves()) {
      const [cx, cy] = M.leaves.center;
      const a = TWO_PI * ((tt + leaf.delay) / leaf.lap) * (side === 'a' ? 1 : -1);
      const x = cx + Math.cos(a) * leaf.rx, y = cy + Math.sin(a) * leaf.ry;
      const dir = side === 'a' ? 1 : -1;
      fig(leaf.name, x, y, { rot: Math.atan2(Math.cos(a) * leaf.ry * dir, -Math.sin(a) * leaf.rx * dir) });
    }
  }
  POS.nebel.slice(0, compact ? 4 : undefined).forEach(([x, y, k], i) => {
    const F = M.fog, dx = reduced ? 0 : lerp(-F.shift / 2, F.shift / 2, swing01(tt + i * 3.1, F.period));
    fig('nebelbank', x + dx, y, { s: k });
  });
  return out;
}

let leafList = null;
function windLeaves() {
  if (leafList) return leafList;
  const L = M.leaves, q = mulberry32(9), rr = ([a, b]) => lerp(a, b, q());
  return (leafList = Array.from({ length: L.count }, (_, i) => {
    const rx = rr(L.radiusX), ry = rx * rr(L.flat), lap = rr(L.lap);
    return { rx, ry, lap, delay: q() * lap, name: i % 3 ? 'blatt' : 'blatt-gold' };
  }));
}

function draw(ctx, part, shown) {
  if (part[0] === 'fig') {
    const [, name, x, y, o] = part;
    const { s = 1, sx = s, sy = s, rot = 0, alpha = 1 } = o;
    const figure = windFigures()[name];
    const reach = Math.max(Math.abs(figure.box[0]), Math.abs(figure.box[0] + figure.box[2])) * Math.abs(sx); // ragt die Figur aus dem Canvas?
    if (!(alpha > 0) || !shown(x, reach)) return;
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
    if (alpha < 1) ctx.globalAlpha *= alpha;
    const sp = spriteOf(name);
    if (sp) ctx.drawImage(sp.canvas, figure.box[0], figure.box[1], sp.canvas.width / sp.res, sp.canvas.height / sp.res);
    else drawElements(ctx, figure.els);
    ctx.restore();
  } else if (part[0] === 'veil') {
    const o = part[1];
    if (!shown(450, o.points ? 450 : 0)) return; // Wind läuft nur im Feld, nur Anemors Atem reicht an den Rand
    ctx.save();
    if (o.alpha < 1) ctx.globalAlpha *= o.alpha;
    drawVeil(ctx, o);
    ctx.restore();
  } else if (part[0] === 'dot') {
    const [, x, y, r, color, alpha] = part;
    if (!shown(x, r)) return;
    ctx.fillStyle = withAlpha(color, alpha);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TWO_PI);
    ctx.fill();
  } else {
    const [, x1, x2, y, color, width, alpha] = part;
    if (!shown(x1, 0)) return;
    ctx.strokeStyle = withAlpha(color, alpha);
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
  }
}

function paint(ctx, parts, side = false) {
  setResolution(ctx);
  const shown = side ? (x, r) => x - r < 0 || x + r > VIEW_WIDTH : () => true;
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const part of parts) draw(ctx, part, shown);
  ctx.restore();
}

// Alles Bewegte, unter Türmen und Gegnern. side: nur die Seitenzonen breiter Fenster
export function drawWindMotion(ctx, state, t, reduced = false, compact = false, side = false) {
  if (!state.wind) return;
  const view = windView(state, reduced);
  let since = memory.get(state.wind);
  if (!view.announce) memory.delete(state.wind);
  else if (since === undefined) memory.set(state.wind, (since = t));
  paint(ctx, windParts(view, t, { reduced, compact, since: view.announce ? t - (since ?? t) : Infinity }), side);
}

// Vorschaubild (Testseite): Wind A bereit, in Ruhe
export function drawWindStill(ctx) {
  paint(ctx, windParts({ side: 'a', next: 'b', ready: true, stage: M.stages, turn: null, announce: false }, 0, { reduced: true }));
}
