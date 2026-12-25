// Die singenden Steine (Akt III, B-399; Bauvorlage docs/design/export/singende-steine/r3/): schwebende Steine, Klangkreise,
// Rillen, wanderndes Lied und die klopfende Riesenhand über der gemalten Szene. Nur Zeichnen, der Spielstand wird gelesen.
// Koordinaten: Rahmen-px; ctx steht beim Aufruf im Feld (0,0 = Feldecke). t = Uhr in s, das Wandern läuft in Spielzeit.
import { FRAME_MARGIN } from './config.js';
import { createActors } from './actors.js';
import { figureSet, shownIn, TWO_PI, lerp, clamp01, wrap, swing01, track } from './figure-sprites.js';
import { singers, nextStones, inSong, stoneRadius } from './maps/singende-steine.js';
import { SONG_SCENE, SONG_FIGURES, SONG_POSITIONS as POS, SONG_LIFE_FIGURES } from './scenes/singende-steine-scene.js';

// Bewegung aus singende-steine-motion.json (s, Rahmen-px, Grad)
const M = {
  float: { period: 3.6, lift: 3, offset: 0.5 },
  sing: { lift: 8, rise: 0.4, period: 1.7, rune: [0.7, 1], aura: [0.55, 1] },
  circle: { radius: 104, fade: 0.4, alpha: [0.75, 1] },
  ring: { period: 2.4, scale: [0.2, 1.02], alpha: [0.95, 0], drop: 3 },
  shard: { period: 2.4, lift: 30, offset: 0.8 },
  glim: { period: 2.2, aura: [0.15, 0.55], spark: [0.6, 1.2] },
  hold: { period: 1.6, lift: 4, above: 18 },
  wander: { duration: 1.6, sparks: 11, offset: 0.05, arc: 150 },
  groove: { step: 0.14, duration: 0.8, count: 6 },
  wave: { duration: 1.4, scale: [1, 3.2], alpha: [0.9, 0] },
  knock: { period: 6.7, duration: 0.8, finger: 17, scale: [0.9, 1.6] },
  glow: { period: 1.7, alpha: [0.6, 1], drop: 13 },
  pollen: { period: 7, way: [8, -14], alpha: [0.3, 1] },
  glint: { period: 3.4, alpha: [0.2, 1], scale: [0.6, 1.25] },
  moth: { period: 9, radius: [30, 16], wing: 0.3 },
  leaf: { period: 9, fall: 120, drift: 50, turn: 300 },
  haze: { period: 18, way: 40 },
};
const rad = (deg) => (deg * Math.PI) / 180;
const set = figureSet(SONG_FIGURES, { step: 0.5, max: 3 });
export const songFigures = set.figures;
// Steinlauscher und Tiere: nur wer im Export hide trägt, zieht sich während der Welle zurück
const lifeSet = figureSet(SONG_LIFE_FIGURES, { step: 0.5, max: 3 });
export const songLife = lifeSet.figures;
const folk = createActors(lifeSet, POS.leben.map((a) => ({ hide: false, ...a })));
const pulse = ([a, b], t, period) => lerp(a, b, swing01(t, period));

// Zustand je Stein: 'still' | 'next' | 'singt' | 'fest'; moved: laufende Wanderung (age in s) oder null
export function songView(state) {
  const ext = state.ext, on = singers(ext), next = nextStones(ext);
  return {
    stones: POS.steine.map((_, i) => (i === ext.hold ? 'fest' : on.includes(i) ? 'singt' : next.includes(i) ? 'next' : 'still')),
    moved: ext.moved ? { ...ext.moved, age: Math.max(0, state.time - ext.moved.at) } : null,
    glows: state.towers.filter((t) => inSong(ext, t.x, t.y)).map((t) => [t.x + FRAME_MARGIN, t.y + FRAME_MARGIN]),
  };
}
const RESTING = { stones: ['singt', 'singt', 'singt', 'next', 'still', 'still', 'still'], moved: null, glows: [] };

// ---------- Bildliste: [Figur, x, y, { s, rot, alpha }] in Malreihenfolge ----------
// Unter Türmen und Gegnern: Rillen, Kreise, Turm-Schein, Mutterstein, Finger, Steine
export function songParts(view, t, { reduced = false } = {}) {
  const out = [];
  const fig = (name, x, y, o = {}) => out.push([name, x, y, o]);
  const tt = reduced ? 0 : t;
  const moved = reduced ? null : view.moved;
  const k = reduced ? M.knock.period : wrap(tt, M.knock.period);
  const knocking = !reduced && k < M.knock.duration ? k / M.knock.duration : null;
  // frisch hinzugekommene Steine heben sich und blenden ihren Kreis erst ein
  const risen = (i) => (moved?.to.includes(i) ? clamp01(moved.age / M.sing.rise) : 1);

  if (moved) {
    for (let i = 0; i < M.groove.count; i++) {
      const u = (moved.age - i * M.groove.step) / M.groove.duration;
      if (u > 0 && u < 1) fig(`rille-${i}`, 0, 0, { alpha: Math.sin(Math.PI * u) });
    }
  }
  const sings = (i) => view.stones[i] === 'singt' || view.stones[i] === 'fest';
  POS.steine.forEach((st, i) => {
    if (!sings(i)) return;
    const size = stoneRadius(i) / M.circle.radius, held = view.stones[i] === 'fest';
    const alpha = reduced ? 1 : pulse(M.circle.alpha, tt, M.sing.period) * (moved?.to.includes(i) ? clamp01(moved.age / M.circle.fade) : 1);
    fig(held ? 'kreis-fest' : 'kreis', st.mitte[0], st.mitte[1], { s: size, alpha });
    for (const offset of [0, 0.5]) {
      const u = reduced ? 0.2 + offset * 0.3 : wrap(tt / M.ring.period + offset, 1);
      fig('klangring', st.x, st.y + M.ring.drop, { s: lerp(M.ring.scale[0], M.ring.scale[1], u), alpha: lerp(M.ring.alpha[0], M.ring.alpha[1], u) });
    }
  });
  for (const [x, y] of view.glows) fig('turm-schein', x, y + M.glow.drop, { alpha: reduced ? 1 : pulse(M.glow.alpha, tt, M.glow.period) });

  const mother = POS.mutter;
  fig('mutter-glanz', mother.x, mother.tip);
  if (moved && moved.age < M.wave.duration) {
    const u = moved.age / M.wave.duration;
    fig('mutter-welle', mother.x, mother.y + 10, { s: lerp(M.wave.scale[0], M.wave.scale[1], u), alpha: lerp(M.wave.alpha[0], M.wave.alpha[1], u) });
  }
  if (knocking !== null) {
    fig('mutter-welle', mother.x, mother.y + 12, { s: lerp(M.knock.scale[0], M.knock.scale[1], knocking), alpha: 0.7 * (1 - knocking) });
    for (const st of POS.steine) fig('klopf', st.x, st.y + 8, { alpha: 1 - knocking });
  }
  fig('finger', POS.finger[0], POS.finger[1], { rot: knocking === null ? 0 : rad(track(knocking, [[0, 0], [0.45, M.knock.finger], [0.7, 0], [1, 0]])) });

  POS.steine.forEach((st, i) => {
    const float = reduced ? 0 : M.float.lift * (0.5 - swing01(tt + i * M.float.offset, M.float.period));
    const up = sings(i) ? M.sing.lift * risen(i) : moved?.from.includes(i) ? M.sing.lift * (1 - clamp01(moved.age / M.sing.rise)) : 0;
    const y = st.tip - up + float;
    const glim = reduced ? M.glim.aura[1] : pulse(M.glim.aura, tt, M.glim.period);
    if (sings(i)) fig(`aura-${st.nr}`, st.x, y, { alpha: (reduced ? 1 : pulse(M.sing.aura, tt, M.sing.period)) * risen(i) });
    else if (view.stones[i] === 'next') fig(`aura-${st.nr}`, st.x, y, { alpha: glim });
    fig(`stein-${st.nr}`, st.x, y);
    if (sings(i)) fig(`rune-${st.nr}`, st.x, y, { alpha: (reduced ? 1 : pulse(M.sing.rune, tt, M.sing.period)) * risen(i) });
    else if (view.stones[i] === 'next') fig(`rune-${st.nr}`, st.x, y, { alpha: glim });
  });
  return out;
}

// Über Türmen und Gegnern: Klangsplitter, Funke, Siegel, wanderndes Lied und die Luft
export function songOverParts(view, t, { reduced = false, compact = false } = {}) {
  const out = [];
  const fig = (name, x, y, o = {}) => out.push([name, x, y, o]);
  const tt = reduced ? 0 : t;
  const moved = reduced ? null : view.moved;
  POS.steine.forEach((st, i) => {
    const state = view.stones[i], sings = state === 'singt' || state === 'fest';
    const top = st.tip - (sings ? M.sing.lift : 0);
    if (sings) {
      [[-30, -st.hoehe + 8], [28, -st.hoehe - 4], [8, -st.hoehe - 24]].forEach(([dx, dy], g) => {
        const u = reduced ? 0.5 : wrap((tt + g * M.shard.offset) / M.shard.period, 1);
        fig(`splitter-${g}`, st.x + dx, Math.max(14, top + dy + M.shard.lift * (0.5 - u)), { alpha: Math.sin(Math.PI * u) });
      });
    }
    if (state === 'next') fig('funke', st.x, Math.max(16, top - st.hoehe - 10), { s: reduced ? 1 : pulse(M.glim.spark, tt, M.glim.period) });
    if (state === 'fest') {
      fig('halte-reif', st.x, st.y - 2);
      const bob = reduced ? 0 : M.hold.lift * (0.5 - swing01(tt, M.hold.period));
      fig('siegel', st.x, Math.max(20, top - st.hoehe - M.hold.above + bob));
    }
  });
  if (moved && moved.age < M.wander.duration) {
    moved.to.forEach((target, n) => {
      const a = POS.steine[moved.from[n] ?? moved.from[0]], b = POS.steine[target];
      if (!a) return;
      const cx = (a.x + b.x) / 2, cy = Math.min(a.y, b.y) - M.wander.arc;
      const flight = M.wander.duration - (M.wander.sparks - 1) * M.wander.offset;
      for (let k = 0; k < M.wander.sparks; k++) {
        const u = (moved.age - k * M.wander.offset) / flight, v = 1 - u;
        if (u <= 0 || u >= 1) continue;
        fig('lied-funke', v * v * a.x + 2 * v * u * cx + u * u * b.x, v * v * (a.y - 46) + 2 * v * u * cy + u * u * (b.y - 46), { s: 0.55 + k * 0.07 });
      }
    });
  }

  // Luft
  fig('strahl', 1010, -30);
  POS.dunst.forEach(([x, y, s], i) => fig('dunst', x + (reduced ? 0 : M.haze.way * (swing01(tt + i * 3, M.haze.period) - 0.5)), y, { s }));
  POS.glitzer.forEach(([x, y, name, s], i) => {
    if (compact && i % 2) return;
    if (name === 'glanz') {
      const u = reduced ? 0.6 : swing01(tt + i * 0.7, M.glint.period);
      fig(name, x, y, { s: s * lerp(M.glint.scale[0], M.glint.scale[1], u), alpha: lerp(M.glint.alpha[0], M.glint.alpha[1], u) });
    } else fig(name, x, y, { s, alpha: reduced ? 1 : pulse(M.pollen.alpha, tt + i * 0.4, M.pollen.period) });
  });
  POS.pollen.forEach(([x, y, s], i) => {
    if (compact && i % 2) return;
    const u = reduced ? 0 : swing01(tt + i * 0.9, M.pollen.period);
    fig('pollen', x + M.pollen.way[0] * u, y + M.pollen.way[1] * u, { s, alpha: reduced ? 1 : pulse(M.pollen.alpha, tt + i, M.pollen.period) });
  });
  POS.falter.forEach(([x, y], i) => {
    if (compact && i % 2) return;
    const a = reduced ? 0 : TWO_PI * (tt / M.moth.period + i * 0.2);
    const wing = reduced ? 1 : lerp(0.45, 1, swing01(tt + i * 0.1, M.moth.wing));
    fig('falter', x + (reduced ? 0 : M.moth.radius[0] * Math.cos(a)), y + (reduced ? 0 : M.moth.radius[1] * Math.sin(a)), { sx: (i % 2 ? 0.8 : 1) * wing, sy: i % 2 ? 0.8 : 1, rot: rad(i * 23 - 30) });
  });
  POS.blatt.forEach(([x, y], i) => {
    if (compact && i % 2) return;
    const u = reduced ? 0 : wrap(tt / M.leaf.period + i * 0.13, 1);
    fig('blatt', x + M.leaf.drift * u, y + M.leaf.fall * u, { rot: rad(i * 47 + M.leaf.turn * u), alpha: reduced ? 0.95 : Math.min(0.95, 4 * u, 4 * (1 - u)) });
  });
  return out;
}

function paint(ctx, parts, side = false) {
  set.setResolution(ctx);
  const shown = shownIn(side);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const [name, x, y, o] of parts) set.draw(ctx, name, x, y, o, shown);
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
  scene: SONG_SCENE,
  still(ctx) {
    paint(ctx, [...songParts(RESTING, 0, { reduced: true }), ...songOverParts(RESTING, 0, { reduced: true })]);
    for (const air of [false, true]) actors(ctx, null, { reduced: true }, air);
  },
  below(ctx, state, view) {
    if (state.ext?.pos !== undefined) paint(ctx, songParts(songView(state), view.t, view));
    actors(ctx, state, view, false);
  },
  above(ctx, state, view) {
    actors(ctx, state, view, true);
    if (state.ext?.pos !== undefined) paint(ctx, songOverParts(songView(state), view.t, view));
  },
  // Seitenzonen breiter Fenster: nur die Luft, die aus dem Canvas ragt
  side(ctx, state, view) {
    if (state.ext?.pos !== undefined) paint(ctx, songOverParts(songView(state), view.t, view), true);
    for (const air of [false, true]) actors(ctx, state, view, air, true);
  },
};
