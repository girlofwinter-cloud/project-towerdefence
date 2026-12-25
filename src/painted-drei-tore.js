// Drei Tore, eine Prophezeiung (Akt III; Bauvorlage docs/design/export/drei-tore/r2/ und r4/): Hundeköpfe mit mahlenden Kiefern,
// stiller Weg im Nebel, Rauch-Prophezeiung aus der Quelle und die Siegel über der gemalten Szene
// (src/scenes/drei-tore-scene.js), dazu das Quellenvolk (Akteure, src/actors.js). Nur Zeichnen. Koordinaten intern in Rahmen-px; ctx steht beim Aufruf im Feld.
import { FRAME_MARGIN } from './config.js';
import { withAlpha } from './svg-figure.js';
import { figureSet, shownIn, TWO_PI, lerp, clamp01, wrap, swing01 } from './figure-sprites.js';
import { drawEnemyIcon } from './render-enemies.js';
import { createActors, marked, MARKED_FADE } from './actors.js';
import dreiTore, { GATE, shownGates } from './maps/drei-tore.js';
import { DREI_TORE_SCENE, DREI_TORE_FIGURES, DREI_TORE_POSITIONS as POS } from './scenes/drei-tore-scene.js';

// Bewegung aus drei-tore-motion.json (s, Rahmen-px)
export const MOTION = {
  maul: { shut: 0.6, open: 0.7, bounce: 3, bounceFor: 0.2, side: { upper: 20, lower: -22 }, top: { upper: 30, lowerFrom: 14, lowerTo: -14 } },
  dust: { duration: 0.9, scale: [0.6, 1.5], at: [[-26, 30], [30, 24], [4, -26]] },
  blast: { duration: 1.1, scale: [0.3, 5.2] },
  thread: { widths: [9, 3.4], colors: ['#2f9c98', '#a9f0e4'], alpha: [0.3, 0.95], pearls: 9, speed: 1.6, grow: 0.5 },
  still: { breathe: 3.2, alpha: [0.65, 0.95], run: 0.8 },
  cloud: { scale: 0.74, alpha: 0.95, icon: [44, 34, 30], step: 6, wide: 3.4, fade: 0.4, font: 'bold 12px sans-serif', ink: '#2b1a10', paper: '#fff6e0' },
  fog: { way: 40, period: 18, alpha: 0.85 },
  ripple: { period: 3.2, scale: [0.45, 1.35] },
  arc: { period: 4, sy: [0.92, 1.08], alpha: [0.7, 1] },
  smoke: { period: 7, rise: 90, alpha: 0.55 },
  spark: { period: 2.6, rise: 46, count: 9, spread: 56 },
  flame: { period: 0.7, sy: [0.86, 1.12] },
  glint: { period: 3.6, offset: 0.23, alpha: [0.25, 1], scale: [0.6, 1.25] },
  motes: { period: 8, way: 14 },
  seal: { pulse: 1.6, scale: [0.94, 1.1], radius: 23, width: 5, color: '#a9f0e4' },
  sprite: { step: 0.5, max: 3 },
};
const KEYS = ['links', 'oben', 'rechts'];
const set = figureSet(DREI_TORE_FIGURES, MOTION.sprite);
export const dreiToreFigures = set.figures;
const folk = createActors(set, marked(POS.leben), { fade: MARKED_FADE });

// Wie weit ist das Maul von Tor g zu (0..1)?
export function jawState(ext, g, time, reduced = false) {
  const M = MOTION.maul;
  if (ext.closed === g) {
    const age = time - ext.closedAt;
    if (reduced || age >= M.shut) {
      const after = age - M.shut;
      return { z: 1, bounce: !reduced && after < M.bounceFor ? M.bounce * Math.sin((Math.PI * after) / M.bounceFor) : 0 };
    }
    return { z: clamp01(age / M.shut) ** 2.2, bounce: 0 };
  }
  if (!reduced && ext.opened === g && time - ext.openedAt < M.open) return { z: 1 - clamp01((time - ext.openedAt) / M.open), bounce: 0 };
  return { z: 0, bounce: 0 };
}

const AT_REST = { closed: null, opened: null, openedAt: 0, closedAt: 0, readyAt: 0, plan: null, prophecyFrom: 0, prophecyUntil: 0 };

function heads(ctx, ext, time, reduced, shown, keys = KEYS) {
  const M = MOTION.maul;
  KEYS.forEach((key, g) => {
    if (!keys.includes(key)) return;
    const { z, bounce } = jawState(ext, g, time, reduced);
    const layer = (name, dy = 0, alpha = 1) => set.draw(ctx, `kopf-${key}-${name}`, 0, dy, { alpha }, shown);
    layer('fels');
    layer('hinten');
    if (key === 'oben') {
      layer('unter', lerp(M.top.lowerFrom, M.top.lowerTo, z) - bounce, clamp01(z * 2));
      layer('ober', M.top.upper * z + bounce);
    } else {
      layer('unter', M.side.lower * z - bounce);
      layer('ober', M.side.upper * z + bounce);
    }
    layer(z >= 0.5 ? 'auge-zu' : 'auge');
  });
}

// Gegner kommen aus dem Maul: was noch dahinter steckt (Rahmen-px [x, y, w, h]), verdeckt der Kopf
export const EMERGE = { links: [-340, 0, 406, 260], oben: [390, -10, 160, 114], rechts: [834, 0, 406, 260] };
export const insideMouth = (key, e) => {
  const [x, y, w, h] = EMERGE[key], ex = e.x + FRAME_MARGIN, ey = e.y + FRAME_MARGIN;
  return ex >= x && ex <= x + w && ey >= y && ey <= y + h;
};
function emerge(ctx, state, reduced) {
  for (const key of KEYS) {
    if (!state.enemies.some((e) => insideMouth(key, e))) continue;
    ctx.save();
    ctx.beginPath();
    ctx.rect(...EMERGE[key]);
    ctx.clip();
    heads(ctx, state.ext, state.time, reduced, () => true, [key]);
    ctx.restore();
  }
}

// Stimmung hinter den Gegnern: Nebel, Glitzer, Motten (auch im Rand)
function mood(ctx, t, { reduced, compact }, shown) {
  const tt = reduced ? 0 : t;
  POS.nebel.forEach(([name, x, y, s], i) => {
    const dx = reduced ? 0 : (MOTION.fog.way / 2) * Math.sin((TWO_PI * tt) / MOTION.fog.period + i);
    set.draw(ctx, name, x + dx, y, { s, alpha: MOTION.fog.alpha }, shown);
  });
  const G = MOTION.glint;
  POS.glanz.forEach(([x, y, name, k], i) => {
    if (compact && i % 2) return;
    const u = reduced ? 1 : swing01(tt + i * G.offset, G.period);
    set.draw(ctx, name, x, y, { s: k * lerp(...G.scale, u), alpha: lerp(...G.alpha, u) }, shown);
  });
  POS.motten.forEach(([x, y], i) => {
    if (compact && i % 2) return;
    const a = (TWO_PI * tt) / MOTION.motes.period + i * 1.7;
    set.draw(ctx, 'punkt', x + (reduced ? 0 : MOTION.motes.way * Math.sin(a)), y + (reduced ? 0 : MOTION.motes.way * 0.6 * Math.cos(a * 1.3)), {}, shown);
  });
}

// Quelle, Feuerschalen und Funken in den offenen Mäulern
function fires(ctx, ext, t, reduced, shown) {
  const [qx, qy] = POS.quelle;
  const tt = reduced ? 0 : t;
  const { ripple, arc, smoke, flame, spark } = MOTION;
  if (!reduced) {
    const u = wrap(tt / ripple.period, 1);
    set.draw(ctx, 'welle', qx, qy + 4, { s: lerp(...ripple.scale, u), alpha: 1 - u }, shown);
  }
  const a = reduced ? 1 : swing01(tt, arc.period);
  set.draw(ctx, 'lichtbogen', qx, qy, { sx: 1, sy: lerp(...arc.sy, a), alpha: lerp(...arc.alpha, a) }, shown);
  if (!reduced) {
    for (let i = 0; i < 3; i++) {
      const u = wrap(tt / smoke.period + i / 3, 1);
      set.draw(ctx, 'rauch', qx + 14 * Math.sin(u * 5 + i), qy - 30 - smoke.rise * u, { s: 0.6 + 0.6 * u, alpha: smoke.alpha * (1 - u) }, shown);
    }
  }
  POS.flammen.forEach(([x, y], i) => {
    set.draw(ctx, 'flamme', x, y, { sy: lerp(...flame.sy, reduced ? 0.5 : swing01(tt + i * 0.3, flame.period)), sx: 1 }, shown);
  });
  if (reduced) return;
  KEYS.forEach((key, g) => {
    if (jawState(ext, g, t).z > 0) return;
    const [mx, my] = POS.maul[key];
    for (let i = 0; i < spark.count; i++) {
      const u = wrap(tt / spark.period + i * 0.37, 1);
      set.draw(ctx, 'funke', mx + (wrap(i * 0.618, 1) - 0.5) * spark.spread + 5 * Math.sin(u * 7 + i), my + 14 - spark.rise * u, { s: 1 - 0.5 * u, alpha: 1 - u }, shown);
    }
  });
}

// Weg hinter einem geschlossenen Tor: liegt still im violetten Nebel
function stillPath(ctx, ext, time, t, reduced, shown) {
  const g = ext.closed;
  if (g === null) return;
  const S = MOTION.still;
  const points = POS.aeste[KEYS[g]];
  const run = reduced ? 1 : clamp01((time - ext.closedAt) / S.run);
  const alpha = lerp(...S.alpha, reduced ? 1 : swing01(t, S.breathe));
  points.slice(0, Math.ceil(points.length * run)).forEach(([x, y]) => set.draw(ctx, 'still', x, y, { alpha }, shown));
}

// Lichtfaden von der Quelle zum Maul, share 0..1 = schon gewachsener Teil, mit wandernden Perlen
function thread(ctx, g, share, t, reduced, alpha = 1) {
  const T = MOTION.thread;
  const points = POS.faeden[KEYS[g]];
  const n = Math.max(2, Math.ceil(points.length * share));
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  T.widths.forEach((width, i) => {
    ctx.strokeStyle = withAlpha(T.colors[i], T.alpha[i] * alpha);
    ctx.lineWidth = width;
    ctx.beginPath();
    points.slice(0, n).forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  });
  ctx.restore();
  for (let i = 0; i < T.pearls; i++) {
    const u = wrap(i / T.pearls + (reduced ? 0 : t / (T.speed * T.pearls)), 1);
    const k = u * (points.length - 1), a = Math.floor(k), b = Math.min(points.length - 1, a + 1);
    if (b >= n) continue;
    set.draw(ctx, 'punkt', lerp(points[a][0], points[b][0], k - a), lerp(points[a][1], points[b][1], k - a), { alpha }, () => true);
  }
}

// Staub an den Kiefern, Lichtring und Faden beim Schließen
function shutEffects(ctx, ext, time, t) {
  const { dust, blast, thread: T, maul } = MOTION;
  const puffs = (g, age) => {
    if (g === null || !(age >= 0 && age < dust.duration)) return;
    const u = age / dust.duration;
    const [mx, my] = POS.maul[KEYS[g]];
    for (const [dx, dy] of dust.at) set.draw(ctx, 'staub', mx + dx, my + dy, { s: lerp(...dust.scale, u), alpha: 1 - u }, () => true);
  };
  if (ext.closed !== null) {
    const age = time - ext.closedAt;
    if (age < blast.duration) {
      const u = age / blast.duration;
      set.draw(ctx, 'stoss', POS.quelle[0], POS.quelle[1], { s: lerp(...blast.scale, u), alpha: 1 - u }, () => true);
      thread(ctx, ext.closed, clamp01(age / T.grow), t, false, 1 - u * u);
    }
    puffs(ext.closed, age - maul.shut * 0.8);
  }
  puffs(ext.opened, time - ext.openedAt);
}

// Mitte des Rauchbilds je Tor: auf halbem Weg seines Fadens
export const cloudAt = (g) => POS.faeden[KEYS[g]][9];

// Arten eines Tors fürs Rauchbild (höchstens fünf, häufigste zuerst)
export const cloudRows = (counts) => Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);

function prophecy(ctx, state, t, reduced) {
  const ext = state.ext;
  const left = ext.prophecyUntil - state.time;
  if (!ext.plan || state.status !== 'playing' || !(left > 0)) return;
  const C = MOTION.cloud;
  const age = state.time - ext.prophecyFrom;
  const alpha = reduced ? 1 : Math.min(clamp01(left / C.fade), clamp01(0.25 + age / C.fade));
  const gates = shownGates(ext.plan, ext.closed);
  const open = [0, 1, 2].filter((g) => ext.closed !== g);
  for (const g of open) thread(ctx, g, reduced ? 1 : clamp01(age / MOTION.thread.grow), t, reduced, alpha);
  for (const g of open) {
    const rows = cloudRows(gates[g]);
    const [x, y] = cloudAt(g);
    set.draw(ctx, 'wolke-bild', x, y, { sx: C.scale * Math.max(1, rows.length / C.wide), sy: C.scale, alpha: C.alpha * alpha }, () => true);
    const size = C.icon[rows.length > 3 ? 2 : rows.length > 2 ? 1 : 0];
    let cx = x - (rows.length * size + (rows.length - 1) * C.step) / 2;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.font = C.font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 3;
    ctx.strokeStyle = C.paper;
    ctx.fillStyle = C.ink;
    for (const [type, count] of rows) {
      ctx.save();
      ctx.translate(cx, y - size * 0.72);
      drawEnemyIcon(ctx, dreiTore.map.looks[type] ?? type, size);
      ctx.restore();
      ctx.strokeText?.(`×${count}`, cx + size / 2, y + size * 0.28 + 8);
      ctx.fillText?.(`×${count}`, cx + size / 2, y + size * 0.28 + 8);
      cx += size + C.step;
    }
    ctx.restore();
  }
}

// Siegel: bereit = leuchtend, gewählt = leuchtend (die anderen grau), danach grau mit füllendem Ring
export function sealState(ext, g, time) {
  if (ext.closed !== null) return ext.closed === g ? 'ready' : 'off';
  return time < ext.readyAt ? 'load' : 'ready';
}

function seals(ctx, ext, time, t, reduced) {
  const S = MOTION.seal;
  KEYS.forEach((key, g) => {
    const [x, y] = POS.siegel[key];
    const mode = sealState(ext, g, time);
    if (mode === 'ready') {
      const s = reduced ? 1 : lerp(...S.scale, swing01(t, S.pulse));
      set.draw(ctx, 'siegel-ring', x, y, { s }, () => true);
      set.draw(ctx, 'siegel', x, y, { s }, () => true);
      return;
    }
    set.draw(ctx, 'siegel-leer', x, y, {}, () => true);
    if (mode !== 'load') return;
    ctx.strokeStyle = S.color;
    ctx.lineWidth = S.width;
    ctx.beginPath();
    ctx.arc(x, y, S.radius, -Math.PI / 2, -Math.PI / 2 + TWO_PI * clamp01(1 - (ext.readyAt - time) / GATE.load));
    ctx.stroke();
  });
}

function inFrame(ctx, fn) {
  set.setResolution(ctx);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  fn();
  ctx.restore();
}

export default {
  scene: DREI_TORE_SCENE,
  still: (ctx) => inFrame(ctx, () => {
    const shown = shownIn(false);
    heads(ctx, AT_REST, 0, true, shown);
    mood(ctx, 0, { reduced: true }, shown);
    fires(ctx, AT_REST, 0, true, shown);
    for (const air of [false, true]) folk.draw(ctx, 0, { air, reduced: true }, shown);
    seals(ctx, AT_REST, 0, 0, true);
  }),
  below: (ctx, state, view) => inFrame(ctx, () => {
    const ext = state.ext ?? AT_REST, shown = shownIn(false);
    stillPath(ctx, ext, state.time, view.t, view.reduced, shown);
    heads(ctx, ext, state.time, view.reduced, shown);
    mood(ctx, view.t, view, shown);
    fires(ctx, ext, view.t, view.reduced, shown);
    folk.draw(ctx, view.t, { ...view, air: false, busy: state.waveActive }, shown);
  }),
  above: (ctx, state, view) => inFrame(ctx, () => {
    const ext = state.ext;
    if (!ext) return;
    emerge(ctx, state, view.reduced);
    folk.draw(ctx, view.t, { ...view, air: true, busy: state.waveActive }, shownIn(false));
    if (!view.reduced) shutEffects(ctx, ext, state.time, view.t);
    prophecy(ctx, state, view.t, view.reduced);
    seals(ctx, ext, state.time, view.t, view.reduced);
  }),
  side: (ctx, state, view) => inFrame(ctx, () => {
    const shown = shownIn(true);
    heads(ctx, state.ext ?? AT_REST, state.time, view.reduced, shown);
    mood(ctx, view.t, view, shown);
    for (const air of [false, true]) folk.draw(ctx, view.t, { ...view, air, busy: state.waveActive }, shown);
  }),
};
