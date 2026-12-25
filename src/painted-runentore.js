// Die Runentore (Akt III; Bauvorlage docs/design/export/runentore/r3): schwebende Steine, vier Runentore, Sprungbahnen,
// Wolken, Dunst, Vögel, Glitzer und der Atem des Orogas über der gemalten Szene. Nur Zeichnen, der Torzustand wird
// aus state.ext gelesen. Koordinaten: Rahmen-px; ctx steht beim Aufruf im Feld (0,0 = Feldecke), t = Uhr in s.
import { FRAME_MARGIN } from './config.js';
import { createActors } from './actors.js';
import { figureSet, shownIn, TWO_PI, lerp, clamp01, wrap, swing01 } from './figure-sprites.js';
import { RUNENTORE_SCENE, RUNENTORE_FIGURES, RUNENTORE_POSITIONS as POS, RUNENTORE_LIFE_FIGURES } from './scenes/runentore-scene.js';
import { GATE } from './maps/runentore.js';

// Zeiten s, Strecken Rahmen-px (aus runentore-motion.json)
const MOTION = {
  stone: { period: 6, lift: 6, liftBig: 8 },
  film: { period: 2.4, scale: [0.96, 1.05] },
  swirl: { period: 3.2, turned: 2.2 },
  path: { count: { a: 9, b: 13, um: 13, round: 22 }, run: 3.4, runTurned: 2.2 },
  ring: { period: 1.2, scale: [1, 1.07] },
  cloud: { period: 46, way: 90 },
  veil: { period: 17, way: 26, alpha: [0.5, 1] },
  glint: { period: 3.4, alpha: [0.25, 1], scale: [0.7, 1.15], offset: 0.61 },
  bird: { period: 22, way: 160, lift: 12 },
  breath: { period: 6.5, way: [10, -8], scale: [0.55, 1.15], alpha: [0.15, 1] },
  shine: 2.5,
  sparks: 7,
  sprite: { step: 0.5, max: 3 },
};
const set = figureSet(RUNENTORE_FIGURES, MOTION.sprite);
export const runentoreFigures = set.figures;
// Steinlauscher und Tiere: nur wer im Export hide trägt, zieht sich während der Welle zurück
const lifeSet = figureSet(RUNENTORE_LIFE_FIGURES, MOTION.sprite);
export const runentoreLife = lifeSet.figures;
const folk = createActors(lifeSet, POS.leben.map((a) => ({ hide: false, ...a })));

// Torzustand: 'load' | 'ready' | 'turned' | 'round', dazu Ladung 0..1 und Alter der Ehrenrunde (s)
export function runentoreView(state) {
  const gate = state.ext;
  const mode = gate.groupUntil !== null ? 'round' : gate.turned ? 'turned' : gate.charge >= 1 ? 'ready' : 'load';
  return { mode, charge: gate.charge, age: gate.roundAt === null ? Infinity : state.time - gate.roundAt };
}

const bezier = ([p0, p1, p2], u) => [0, 1].map((j) => (1 - u) ** 2 * p0[j] + 2 * (1 - u) * u * p1[j] + u * u * p2[j]);

// Bildliste in Malreihenfolge: [Figur, x, y, Optionen]; Wirbel zusätzlich mit Stauchung (squash)
export function runentoreParts(view, t, { reduced = false, compact = false } = {}) {
  const out = [];
  const fig = (name, x, y, o = {}) => out.push([name, x, y, o]);
  const tt = reduced ? 0 : t;
  const { mode, charge, age } = view;
  const turned = mode === 'turned' || mode === 'round';
  const M = MOTION;

  POS.schleier.forEach(([x, y, s], i) => {
    const k = reduced ? 0.5 : swing01(tt + i * 2.3, M.veil.period);
    fig('schleier', x + M.veil.way * (k - 0.5), y, { s, alpha: reduced ? 1 : lerp(M.veil.alpha[0], M.veil.alpha[1], k) });
  });
  POS.wolken.forEach(([x, y, s, name], i) => {
    const k = reduced ? 0.5 : swing01(tt + i * 7.7, M.cloud.period);
    fig(name, x + M.cloud.way * (k - 0.5), y, { s });
  });

  for (const stone of [...POS.steine].sort((a, b) => a.y - b.y)) {
    const lift = stone.id === 'gross' ? M.stone.liftBig : M.stone.lift;
    const dy = reduced ? 0 : lift * (swing01(tt + stone.phase, M.stone.period) - 0.5);
    fig(stone.figur, stone.x, stone.y + dy);
    if (stone.id === 'gross' && age < M.shine) {
      const k = 1 - age / M.shine;
      fig('runenschein', stone.x, stone.y - 72 + dy, { s: 2.4, alpha: reduced ? 1 : k });
      fig('runenschein', stone.x, stone.y - 72 + dy, { s: 1.4, alpha: reduced ? 1 : k });
    }
  }

  for (const gate of [...POS.tore].sort((a, b) => a.y - b.y)) {
    const tip = gate.id === POS.tippTor, target = turned && gate.id === 'a-aus';
    const gold = (turned && tip) || target;
    if (tip) {
      if (mode === 'ready') {
        const s = reduced ? 1 : lerp(M.ring.scale[0], M.ring.scale[1], swing01(tt, M.ring.period));
        fig('ring-geladen', gate.x, gate.y, { s, pivot: [0, 18] });
      }
      fig(`ladung-${mode === 'load' ? Math.floor(clamp01(charge) * 8) : mode === 'round' ? 0 : 8}`, gate.x, gate.y);
    }
    fig(`tor-${gate.id}-hinten`, gate.x, gate.y);
    const dim = tip && mode === 'load';
    const pulse = reduced ? 1 : lerp(M.film.scale[0], M.film.scale[1], swing01(tt + gate.x, M.film.period));
    fig(gold ? 'film-um' : dim ? 'film-matt' : 'film', gate.x, gate.y, { s: pulse, pivot: [0, -8] });
    const spin = (TWO_PI * tt) / (gold ? M.swirl.turned : M.swirl.period);
    fig(gold ? 'wirbel-um' : 'wirbel', gate.x, gate.y - 6, {
      squash: 1.8, rot: gold ? -spin : spin, s: gold ? 1.15 : 1, alpha: dim ? 0.55 : 0.9,
    });
    fig(`tor-${gate.id}-vorn`, gate.x, gate.y);
  }

  // Sprungbahnen: Lichtband mit wandernden Funken
  const lane = (id, count, name, big, run, alpha = 1) => {
    for (let i = 0; i < count; i++) {
      if (compact && i % 2) continue;
      const u = wrap((i + 0.5) / count + tt / run, 1), e = Math.sin(Math.PI * u);
      const [x, y] = bezier(POS.bahnen[id], u);
      fig(big && i % 4 === 2 ? big : name, x, y, { s: 0.5 + e * 0.5, alpha: (0.35 + 0.65 * e) * alpha });
    }
  };
  fig('band-a', 0, 0);
  lane('a', M.path.count.a, 'punkt', 'funke', M.path.run);
  if (!turned) {
    fig('band-b', 0, 0);
    lane('b', M.path.count.b, 'punkt', mode === 'ready' ? 'funke' : null, M.path.run);
  } else {
    lane('b', M.path.count.a, 'punkt', null, M.path.run, 0.3);
    fig(mode === 'round' ? 'band-runde' : 'band-um', 0, 0);
    lane('um', mode === 'round' ? M.path.count.round : M.path.count.um, 'punkt-gold', 'funke-gold', M.path.runTurned);
  }

  // Atem des schlafenden Orogas
  const breath = reduced ? 0.6 : swing01(tt, M.breath.period);
  fig('atem', POS.atem[0], POS.atem[1] + lerp(M.breath.way[0], M.breath.way[1], breath), {
    s: lerp(M.breath.scale[0], M.breath.scale[1], breath), alpha: lerp(M.breath.alpha[0], M.breath.alpha[1], breath),
  });
  POS.voegel.forEach(([x, y], i) => {
    const k = reduced ? 0.5 : swing01(tt + i * 0.9, M.bird.period);
    fig('vogel', x + M.bird.way * (k - 0.5), y + (reduced ? 0 : M.bird.lift * (swing01(tt + i, M.bird.period / 4) - 0.5)));
  });
  POS.glitzer.forEach(([x, y, name, size], i) => {
    if (compact && i % 2) return;
    const k = reduced ? 0.8 : swing01(tt + wrap(i * M.glint.offset, M.glint.period), M.glint.period);
    fig(name, x, y, { s: size * lerp(M.glint.scale[0], M.glint.scale[1], k), alpha: lerp(M.glint.alpha[0], M.glint.alpha[1], k) });
  });
  return out;
}

// Auflösen und Zusammensetzen beim Sprung: Lichtfleck und Funken an beiden Toren
export function warpParts(warps, time, { reduced = false } = {}) {
  const out = [];
  if (reduced) return out;
  for (const w of warps) {
    const u = clamp01((time - w.at) / GATE.warp);
    for (const [[x, y], k] of [[w.from, u], [w.to, 1 - u]]) {
      const alpha = 1 - u;
      out.push([w.gold ? 'film-um' : 'film', x, y, { s: 0.35 + 0.5 * (1 - k), alpha: alpha * 0.85, pivot: [0, -8] }]);
      for (let i = 0; i < MOTION.sparks; i++) {
        const a = (TWO_PI * i) / MOTION.sparks + w.at;
        out.push([w.gold ? 'funke-gold' : 'funke', x + Math.cos(a) * (6 + 26 * k), y - 10 + Math.sin(a) * (8 + 34 * k), { s: 1 - 0.5 * k, alpha }]);
      }
    }
  }
  return out;
}

function paint(ctx, parts, side = false) {
  set.setResolution(ctx);
  const shown = shownIn(side);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const [name, x, y, o] of parts) {
    if (!o.squash) { set.draw(ctx, name, x, y, o, shown); continue; }
    if (side) continue; // die Tore stehen ganz im Canvas
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, o.squash);
    set.draw(ctx, name, 0, 0, { rot: o.rot, sx: o.s, sy: o.s * 0.55, alpha: o.alpha }, shown);
    ctx.restore();
  }
  ctx.restore();
}

function actors(ctx, state, view, air, side = false) {
  lifeSet.setResolution(ctx);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  folk.draw(ctx, view.t ?? 0, { ...view, air, busy: state?.waveActive }, shownIn(side));
  ctx.restore();
}

export default {
  scene: RUNENTORE_SCENE,
  still(ctx) {
    paint(ctx, runentoreParts({ mode: 'load', charge: 0.6, age: Infinity }, 0, { reduced: true }));
    for (const air of [false, true]) actors(ctx, null, { reduced: true }, air);
  },
  below(ctx, state, view) {
    paint(ctx, runentoreParts(runentoreView(state), view.t, view));
    actors(ctx, state, view, false);
  },
  above(ctx, state, view) {
    actors(ctx, state, view, true);
    paint(ctx, warpParts(state.ext.warps, state.time, view));
  },
  side(ctx, state, view) {
    paint(ctx, runentoreParts(runentoreView(state), view.t, view), true);
    for (const air of [false, true]) actors(ctx, state, view, air, true);
  },
};
