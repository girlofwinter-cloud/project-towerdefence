// Der Mondspiegel (Akt III, B-399; Bauvorlage docs/design/export/mondspiegel/r2/): Zuschauer, Mondstrahl, Lichtwelle über
// die Ränge, Story-Bilder im Spiegel und Stimmung über der gemalten Szene. Nur Zeichnen, der Spielstand wird nur gelesen.
// Koordinaten: Rahmen-px; ctx steht beim Aufruf im Feld (0,0 = Feldecke). Zeiten und Deckkraft aus motion.json.
import { FRAME_MARGIN } from './config.js';
import { withAlpha, drawElements } from './svg-figure.js';
import { figureSet, shownIn, TWO_PI, lerp, clamp01, wrap, swing01, track } from './figure-sprites.js';
import { MIRROR, WATCHERS, beamPolar, beamAge, inBeam } from './maps/mondspiegel.js';
import { MONDSPIEGEL_SCENE, MONDSPIEGEL_FIGURES, MONDSPIEGEL_POSITIONS as POS } from './scenes/mondspiegel-scene.js';

export const MOTION = {
  sprite: { step: 0.5, max: 3 },
  statue: 1.08,
  beam: {
    color: '#dcfff4', outer: '#8fe6d6', dust: '#ffffff',
    layers: [[1.45, 0.07], [1.15, 0.085], [0.9, 0.095], [0.66, 0.1], [0.44, 0.115], [0.22, 0.15]], // [Breite, Deckkraft]
    spot: { rx: 62, ry: 50, alpha: 0.34, rings: 7 },
    motes: { count: 40, speed: 30, r: [0.8, 2.4], alpha: [0.35, 0.95] },
    breathe: 4,
  },
  swing: { width: 0.5, alpha: 0.7, wakeBefore: 0.3 },
  wave: { duration: 0.9, delay: 0.11, rows: 8 },
  rise: { duration: 1.6, lift: 18 },
  flare: { duration: 1.4 },
  vision: { in: 0.7, total: 4.5, out: 1.2, period: 2.6 },
  load: { radius: 33, width: 4.5, color: '#ffe6a6', track: '#1c3a52', trackWidth: 6 },
  hit: { rx: 16, ry: 6, foot: 12, color: '#e6fff6', width: 2.2, glow: 0.18 },
  ring: { period: 2.2, scale: [0.92, 1.06] },
  star: 3.2, glint: 2.6, moon: 5, flame: 0.7, steam: { period: 4.5, lift: 26 }, ripple: 2.8, fog: { period: 16, way: 44 },
  moth: 3.4, smoke: { period: 4, lift: 54 }, comet: { every: 11, duration: 0.9, way: [150, 58] }, navel: 3.6,
  trail: { per: 6, period: 7, r: 1.8, color: '#fff6c8' },
};
const M = MOTION;
// Glitzerbahnen vom Sternbild zu den Zuschauern [Stern, Stützpunkt, Ende]
const TRAILS = [[[118, 62], [66, 200], [78, 370]], [[232, 24], [206, 48], [176, 66]], [[392, 38], [428, 80], [448, 122]], [[604, 20], [690, 36], [726, 62]], [[748, 46], [872, 180], [818, 372]]];

const set = figureSet(MONDSPIEGEL_FIGURES, M.sprite);
export const mondspiegelFigures = set.figures;
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);

// Wo steht der Strahl? age = s seit dem Schwenk (Infinity ohne), arrived = s seit der Ankunft (negativ: schwenkt noch)
export function mirrorView(state, reduced = false) {
  const { ziel, von } = state.ext;
  const real = beamAge(state);
  const age = reduced && real < Infinity ? real + MIRROR.swing : real; // ohne Bewegung springt der Strahl
  const swinging = age < MIRROR.swing;
  const k = ease(clamp01(age / MIRROR.swing));
  const a = beamPolar(von), b = beamPolar(ziel);
  return {
    ziel, age: real, swinging,
    arrived: age - MIRROR.swing,
    charge: clamp01(real / MIRROR.charge),
    angle: lerp(a.angle, b.angle, k),
    length: lerp(a.length, b.length, k),
    end: lerp(WATCHERS[von].end, WATCHERS[ziel].end, k) * (swinging ? M.swing.width : 1),
  };
}

// Teile: ['fig', name, x, y, o], ['dot', x, y, r, Farbe, alpha], ['beam', view, alpha], ['oval', x, y, rx, ry, Farbe, alpha, Linie],
// ['load', Anteil]
function collect() {
  const out = [];
  return { out, fig: (name, x, y, o = {}) => out.push(['fig', name, x, y, o]) };
}

// Unter Türmen und Gegnern: Lichtwelle, Zuschauer, Strahl, Sternflamme, Dinge am Boden
export function mirrorBelow(view, t, { reduced = false, compact = false, enemies = [] } = {}) {
  const { out, fig } = collect();
  const tt = reduced ? 0 : t;
  const { ziel, arrived, swinging, charge } = view;

  if (!reduced) {
    for (let k = 0; k < M.wave.rows; k++) {
      const q = (arrived - k * M.wave.delay) / M.wave.duration;
      if (q > 0 && q < 1) fig(`welle-${k}`, 0, 0, { alpha: Math.sin(q * Math.PI) * (1 - k * 0.07) });
    }
  }

  WATCHERS.forEach(({ foot: [x, y] }, i) => {
    const awake = i === ziel && arrived >= -M.swing.wakeBefore;
    if (i !== ziel && charge >= 1) {
      const k = reduced ? 1 : swing01(tt, M.ring.period);
      fig('ring', x, y, { s: M.statue * lerp(M.ring.scale[0], M.ring.scale[1], k), alpha: lerp(0.6, 1, k) });
    }
    fig(`zuschauer-${i + 1}${awake ? '-wach' : ''}`, x, y, { s: M.statue });
  });

  // Flammen, Dampf, Quellringe, Motten, Zeltrauch, Nabelstein
  POS.flamme.forEach(([x, y, k], i) => {
    const u = reduced ? 0.5 : swing01(tt + i * 0.23, M.flame);
    fig('flamme', x, y, { sx: k * lerp(1, 0.94, u), sy: k * lerp(0.9, 1.14, u) });
  });
  if (!reduced) {
    for (let i = 0; i < 3; i++) {
      const u = wrap((tt + i * 1.5) / M.steam.period, 1);
      fig('dampf', POS.dampf[0][0] + 6 * u, POS.dampf[0][1] + 4 - (M.steam.lift + 4) * u, { alpha: track(u, [[0, 0], [0.3, 1], [1, 0]]) });
    }
    POS.kringel.forEach(([x, y], i) => {
      const u = wrap((tt + i * 1.4) / M.ripple, 1);
      fig('kringel', x, y, { s: lerp(0.3, 1.5, u), alpha: 0.9 * (1 - u) });
    });
    for (let i = 0; i < 4; i++) {
      const u = wrap((tt + i) / M.smoke.period, 1);
      fig('rauch', POS.rauch[0][0] + 14 * u, POS.rauch[0][1] - 14 - M.smoke.lift * u, { alpha: track(u, [[0, 0], [0.2, 1], [1, 0]]) });
    }
    for (let i = 0; i < 3; i++) {
      const u = wrap((tt + i * 1.2) / M.navel, 1);
      fig('nabelring', POS.nabel[0], POS.nabel[1], { s: lerp(0.6, 1.25, u), alpha: 0.9 * (1 - u), pivot: [0, 30] });
    }
  }
  POS.motte.forEach(([x, y], i) => {
    const a = (TWO_PI * (tt + i * 0.9)) / M.moth;
    fig('motte', x + (reduced ? 0 : 18 * Math.cos(a)), y + (reduced ? 0 : 9 * Math.sin(a)));
  });

  // Strahl: weich, keine Randlinien
  const alpha = (swinging ? M.swing.alpha : 1) * (0.94 + 0.06 * Math.sin((tt * TWO_PI) / M.beam.breathe));
  out.push(['beam', view, alpha]);
  const [ox, oy] = MIRROR.origin;
  const ux = Math.cos(view.angle), uy = Math.sin(view.angle);
  const spot = M.beam.spot;
  for (let j = 0; j < spot.rings; j++) {
    const k = 1 - j * 0.12;
    out.push(['oval', ox + ux * view.length, oy + uy * view.length, spot.rx * k, spot.ry * k, M.beam.outer, (spot.alpha / spot.rings) * 1.3 * alpha]);
  }
  const P = M.beam.motes;
  for (let i = 0; i < P.count; i += compact ? 2 : 1) {
    const q = wrap(i * 0.618 + (tt * P.speed) / view.length, 1);
    const along = 26 + q * (view.length - 20);
    const side = (MIRROR.start + (view.end - MIRROR.start) * q) * (((i * 0.377) % 1) * 1.9 - 0.95);
    const shine = lerp(P.alpha[0], P.alpha[1], (i * 0.53) % 1) * Math.min(1, Math.sin(q * Math.PI) * 2);
    out.push(['dot', ox + ux * along - uy * side, oy + uy * along + ux * side, lerp(P.r[0], P.r[1], (i * 0.271) % 1), M.beam.dust, shine]);
  }

  // Stern über dem Zuschauer flammt auf, Licht steigt an ihm hoch
  if (arrived >= 0) {
    const fl = arrived / M.flare.duration;
    const [sx, sy] = POS.sternbild[ziel];
    const flaring = !reduced && fl < 1;
    fig('sternhell', sx, sy, { alpha: flaring ? Math.min(1, fl * 4) : 0.85, s: flaring ? 0.4 + Math.sin(fl * Math.PI) * 0.85 + fl * 0.4 : 0.8 });
    const up = arrived / M.rise.duration;
    if (!reduced && up < 1) {
      const [x, y] = POS.ziel[ziel];
      fig('aufgang', x, y - M.rise.lift * up, { alpha: Math.sin(up * Math.PI) });
    }
  }

  // Ring unter Gegnern im Strahl (enemies = Positionen in Spiel-px)
  const H = M.hit;
  for (const e of enemies) out.push(['oval', e.x + FRAME_MARGIN, e.y + FRAME_MARGIN + H.foot, H.rx, H.ry, H.color, 1, H.width]);
  return out;
}

// Über allem: Himmel (Mond, Sterne, Funkeln, Glitzerbahnen, Schnuppe, Nebel), Schein an Gegnern, Bild im Spiegel, Ladering
export function mirrorAbove(view, t, { reduced = false, compact = false, enemies = [] } = {}) {
  const { out, fig } = collect();
  const tt = reduced ? 0 : t;
  const H = M.hit;
  for (const e of enemies) out.push(['oval', e.x + FRAME_MARGIN, e.y + FRAME_MARGIN - 4, 11, 16, H.color, H.glow]);

  const moon = reduced ? 1 : swing01(tt, M.moon);
  fig('mondschein', POS.mond[0], POS.mond[1], { s: lerp(0.92, 1.08, moon), alpha: lerp(0.7, 1, moon) });
  POS.sternbild.forEach(([x, y], i) => {
    const k = reduced ? 1 : swing01(tt + i * 0.63, M.star);
    fig('stern', x, y, { s: 0.7 * lerp(0.7, 1.1, k), alpha: lerp(0.45, 1, k) });
  });
  POS.nebel.forEach(([x, y, size], i) => {
    const k = reduced ? 0.5 : swing01(tt + i * 3.1, M.fog.period);
    fig('nebel', x + M.fog.way * (2 * k - 1), y, { s: size, alpha: lerp(0.6, 1, k) });
  });
  if (!reduced) {
    POS.funkel.forEach(([x, y], i) => {
      if (compact && i % 2) return;
      const k = swing01(tt + i * 0.47, M.glint);
      fig('funkel', x, y, { s: [1, 0.7, 0.85][i % 3] * lerp(0.3, 1.1, k), alpha: k });
    });
    const T = M.trail;
    TRAILS.forEach(([p, q, r], j) => {
      for (let i = 0; i < T.per; i += compact ? 2 : 1) {
        const u = wrap((tt + (i * T.period) / T.per + j * 0.4) / T.period, 1);
        const at = (n) => (1 - u) ** 2 * p[n] + 2 * (1 - u) * u * q[n] + u * u * r[n];
        out.push(['dot', at(0), at(1), T.r, T.color, track(u, [[0, 0], [0.15, 0.95], [0.85, 0.9], [1, 0]])]);
      }
    });
    const C = M.comet;
    POS.schnuppe.forEach(([x, y], i) => {
      const u = wrap(tt + i * 5.5, C.every) / C.duration;
      if (u < 1) fig('schnuppe', x + C.way[0] * u, y + C.way[1] * u, { alpha: track(u, [[0, 0], [0.2, 1], [1, 0]]) });
    });
  }

  const V = M.vision, seen = view.arrived;
  if (seen >= 0 && seen < V.total) {
    const s = 1.02 + 0.02 * Math.sin((tt * TWO_PI) / V.period);
    fig(`bild-${view.ziel + 1}`, POS.vision[0], POS.vision[1], { s, alpha: clamp01(Math.min(reduced ? 1 : seen / V.in, (V.total - seen) / V.out)) });
  }
  if (!view.swinging && view.charge < 1) out.push(['load', view.charge]);
  return out;
}

// Der Strahl als Keule mit runder Spitze, Lage für Lage schmaler
function drawBeam(ctx, view, alpha) {
  const [ox, oy] = MIRROR.origin;
  const ux = Math.cos(view.angle), uy = Math.sin(view.angle);
  const pt = (d, w) => [ox + ux * d - uy * w, oy + uy * d + ux * w];
  M.beam.layers.forEach(([q, a], j) => {
    const w0 = MIRROR.start * q, w1 = view.end * q;
    const l = view.length + (1 - q) * 18, mid = w0 + (w1 - w0) * 0.45;
    ctx.fillStyle = withAlpha(j < 3 ? M.beam.outer : M.beam.color, a * alpha);
    ctx.beginPath();
    ctx.moveTo(...pt(20, w0));
    ctx.bezierCurveTo(...pt(l * 0.4, mid), ...pt(l * 0.75, w1), ...pt(l, w1));
    ctx.bezierCurveTo(...pt(l + 30 * q, w1), ...pt(l + 30 * q, -w1), ...pt(l, -w1));
    ctx.bezierCurveTo(...pt(l * 0.75, -w1), ...pt(l * 0.4, -mid), ...pt(20, -w0));
    ctx.quadraticCurveTo(...pt(8, 0), ...pt(20, w0));
    ctx.fill();
  });
}

function draw(ctx, part, shown) {
  const [kind] = part;
  if (kind === 'fig') {
    const [, name, x, y, o] = part;
    if (!name.startsWith('welle-')) return set.draw(ctx, name, x, y, o, shown);
    // die Lichtwelle ist feldgroß: direkt zeichnen statt je Reihe ein großes Bild zu halten (sie reicht auch in den Rand)
    ctx.save();
    ctx.globalAlpha *= o.alpha;
    drawElements(ctx, set.figures()[name].els);
    ctx.restore();
  } else if (kind === 'dot' || kind === 'oval') {
    const [, x, y, rx] = part;
    const [ry, color, alpha, line] = kind === 'dot' ? [rx, part[4], part[5]] : part.slice(4);
    if (!(alpha > 0) || !shown(x, rx)) return;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TWO_PI);
    if (line) {
      ctx.strokeStyle = withAlpha(color, alpha);
      ctx.lineWidth = line;
      ctx.stroke();
    } else {
      ctx.fillStyle = withAlpha(color, alpha);
      ctx.fill();
    }
  } else if (kind === 'beam') {
    if (shown === ALL) drawBeam(ctx, part[1], part[2]); // der Strahl bleibt im Feld
  } else {
    const L = M.load, [x, y] = POS.spiegel;
    if (!shown(x, L.radius + L.width)) return;
    for (const [color, width, share] of [[L.track, L.trackWidth, 1], [L.color, L.width, part[1]]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(x, y, L.radius, -Math.PI / 2, -Math.PI / 2 + TWO_PI * share);
      ctx.stroke();
    }
  }
}

const ALL = shownIn(false);
function paint(ctx, parts, side = false) {
  set.setResolution(ctx);
  const shown = side ? shownIn(true) : ALL;
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const part of parts) draw(ctx, part, shown);
  ctx.restore();
}

const lit = (state) => (state.enemies ?? []).filter((e) => inBeam(state, e));
const parts = (build, state, view) => build(mirrorView(state, view.reduced), view.t, { ...view, enemies: lit(state) });

export default {
  scene: MONDSPIEGEL_SCENE,
  // Vorschaubild: Strahl in Ruhe
  still: (ctx) => paint(ctx, mirrorBelow(mirrorView({ time: 0, ext: { ziel: MIRROR.first, von: MIRROR.first, at: null } }, true), 0, { reduced: true })),
  below: (ctx, state, view) => state.ext && paint(ctx, parts(mirrorBelow, state, view)),
  above: (ctx, state, view) => state.ext && paint(ctx, parts(mirrorAbove, state, view)),
  // Rand breiter Fenster: Lichtwelle, Nebel, Funkeln
  side: (ctx, state, view) => {
    if (!state.ext) return;
    paint(ctx, parts(mirrorBelow, state, view), true);
    paint(ctx, parts(mirrorAbove, state, view), true);
  },
};
