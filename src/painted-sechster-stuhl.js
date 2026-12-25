// Der sechste Stuhl (Akt III, B-399; Bauvorlage docs/design/export/sechster-stuhl/r2/): Sternenbahn, Feuer, Dampf,
// Wolken, die Zustände der sechs Stühle und das Finale mit Orogas über der gemalten Szene. Nur Zeichnen.
// Koordinaten: Rahmen-px; ctx steht beim Aufruf im Feld (0,0 = Feldecke). view.t = Uhr in s.
import { FRAME_MARGIN, TILE } from './config.js';
import { figureSet, shownIn, TWO_PI, lerp, clamp01, wrap, swing01 } from './figure-sprites.js';
import { SEATS, seatState } from './maps/sechster-stuhl.js';
import {
  SECHSTER_STUHL_SCENE, SECHSTER_STUHL_FIGURES, SECHSTER_STUHL_POSITIONS as POS, SECHSTER_STUHL_MOTION as M,
} from './scenes/sechster-stuhl-scene.js';
import { wolkenFolk } from './wolkenhirten.js';

const folk = wolkenFolk('sechster-stuhl');
const set = figureSet(SECHSTER_STUHL_FIGURES, { step: 0.5, max: 3 });
export const stuhlFigures = set.figures;
const center = (seat) => [FRAME_MARGIN + (seat.col + 0.5) * TILE, FRAME_MARGIN + (seat.row + 0.5) * TILE];
const GODS = SEATS.filter((s) => s.type);

// Finale: Beginn je Spielstand merken (die Spielzeit steht nach dem Sieg still, deshalb die Uhr)
const wonAt = new WeakMap();
function finaleAge(state, t, reduced) {
  if (state.status !== 'won') return null;
  if (!wonAt.has(state)) wonAt.set(state, t);
  return reduced ? Infinity : t - wonAt.get(state);
}

// ---------- Bildliste ----------
// Teile in Malreihenfolge: [name, x, y, { s, sx, sy, alpha }]
function collect() {
  const out = [];
  return { out, fig: (name, x, y, o = {}) => out.push([name, x, y, o]) };
}

// Wolken, Sterne, Dampf, Feuer und Sternschnuppe (auch im Rand)
function ambient(fig, t, reduced, compact) {
  const tt = reduced ? 0 : t;
  const each = (name, draw) => POS[name].forEach(([x, y, s, delay], i) => {
    if (!(compact && (name === 'stern' || name === 'funke') && i % 2)) draw(x, y, s, tt + delay);
  });
  for (const name of ['nebel', 'wolke']) {
    const cfg = M[name];
    each(name, (x, y, s, u) => {
      const k = reduced ? 0.5 : swing01(u, cfg.periodeS);
      fig(name, x + cfg.hubPx * (k - 0.5), y, { s, alpha: cfg.deckkraft ? lerp(...cfg.deckkraft, k) : 1 });
    });
  }
  each('stern', (x, y, s, u) => {
    const k = reduced ? 0.7 : swing01(u, M.stern.periodeS);
    fig('stern', x, y, { s: s * lerp(...M.stern.skala, k), alpha: lerp(...M.stern.deckkraft, k) });
  });
  if (!reduced) each('dampf', (x, y, s, u) => {
    const k = wrap(u / M.dampf.periodeS, 1);
    fig('dampf', x, y - M.dampf.hubPx * k, { s, alpha: M.dampf.deckkraft * Math.sin(Math.PI * k) });
  });
  each('flamme', (x, y, s, u) => {
    const k = reduced ? 0 : swing01(u, M.flamme.periodeS);
    fig('flamme', x, y, { sx: s * lerp(...M.flamme.skalaX, k), sy: s * lerp(...M.flamme.skalaY, k) });
  });
  if (reduced) return;
  each('funke', (x, y, s, u) => {
    const k = wrap(u / M.funke.periodeS, 1);
    fig('funke', x + M.funke.driftPx * Math.sin(TWO_PI * k), y - M.funke.hubPx * k, { s, alpha: 1 - k });
  });
  const S = M.sternschnuppe;
  each('sternschnuppe', (x, y, s, u) => {
    const k = wrap(u / S.periodeS, 1) / S.dauerAnteil;
    if (k < 1) fig('sternschnuppe', x + S.wegPx[0] * k, y + S.wegPx[1] * k, { s, alpha: Math.sin(Math.PI * k) });
  });
}

// Unter Gegnern und Türmen: Sternenbahn, Finale, Bodenringe, Stimmung, Lichtbahnen und Sternbild
export function stuhlBelowParts(state, t, { reduced = false, compact = false, age = null } = {}) {
  const { out, fig } = collect();
  const tt = reduced ? 0 : t;
  const B = M.sternenbahn;
  for (let i = 0; i < B.anzahl; i += compact ? 2 : 1) {
    const a = (i / B.anzahl + tt / B.umlaufS) * TWO_PI;
    const k = reduced ? 0.5 : swing01(tt + i * 0.31, B.funkelS);
    fig(B.figur, B.cx + Math.cos(a) * B.rx, B.cy + Math.sin(a) * B.ry, { s: (0.45 + 0.6 * Math.abs(Math.sin(i * 2.1))) * lerp(0.75, 1.15, k) });
  }

  const finale = age !== null;
  if (finale) {
    const F = M.finale, glow = clamp01(age / F.glanzEinblendenS), sit = clamp01(age / F.orogasEinblendenS);
    fig('glanz', ...POS.glanz, { alpha: glow });
    const [ox, oy] = POS.orogas;
    fig('orogas', ox, oy - 50 * (1 - sit) ** 2, { s: F.orogasSkala, alpha: sit });
    fig('tafel-vorn', 0, 0, { alpha: clamp01(age / F.glanzEinblendenS) });
  }

  for (const seat of SEATS) {
    if (seatState(state, seat) !== 'ok') continue;
    const [x, y] = center(seat);
    const k = reduced ? 0 : swing01(tt, M.stuhl.ringPulsS);
    fig(`ring-${seat.god}`, x, y + 4, { s: lerp(1, 1.08, k) });
  }

  ambient(fig, t, reduced, compact);

  const seated = GODS.filter((s) => seatState(state, s) === 'ok');
  seated.forEach((seat, i) => {
    const k = reduced ? 1 : swing01(tt - i * M.stuhl.gottNacheinanderS, M.stuhl.bahnPulsS);
    fig(`bahn-${seat.god}`, 0, 0, { alpha: lerp(0.6, 1, k) });
  });
  if (seated.length === GODS.length && !finale) {
    const [x, y, s] = POS.sternbild;
    const k = reduced ? 1 : swing01(tt, M.finale.sternbildPulsS);
    fig('sternbild', x, y, { s, alpha: lerp(0.65, 1, k) });
  }
  return out;
}

// Über den Türmen: Wirkung des Gottes, matter Turm, hüpfende Raute am freien Stuhl
export function stuhlAboveParts(state, t, { reduced = false, age = null } = {}) {
  const { out, fig } = collect();
  SEATS.forEach((seat, i) => {
    const [x, y] = center(seat);
    const z = seatState(state, seat);
    if (z === 'ok') {
      const k = reduced ? 0.5 : swing01(t + i * M.stuhl.gottNacheinanderS, M.stuhl.wirkungS);
      fig(`fx-${seat.god}`, x, y - 4 * (k - 0.5), { alpha: lerp(0.65, 1, k) });
    } else if (z === 'matt') fig('matt', x, y);
    else if (age === null) {
      const hop = reduced ? 0 : M.stuhl.zeigerHubPx * swing01(t + i * 0.2, M.stuhl.zeigerS);
      fig('frei-zeiger', x, y - (seat.row < 7 ? 60 : 14) - hop, { s: 0.85 });
    }
  });
  return out;
}

// actors: { t, airs, reduced, compact, busy } = Wolkenhirten über den Teilen
function paint(ctx, parts, side = false, actors = null) {
  set.setResolution(ctx);
  const shown = shownIn(side);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const [name, x, y, o] of parts) set.draw(ctx, name, x, y, o, shown);
  for (const air of actors?.airs ?? []) folk.draw(ctx, actors.t, { ...actors, air }, shown);
  ctx.restore();
}

export default {
  scene: SECHSTER_STUHL_SCENE,
  // Vorschaubild: freie Stühle in Ruhe
  still(ctx) {
    const state = { towers: [], status: 'playing' };
    paint(ctx, stuhlBelowParts(state, 0, { reduced: true }));
    paint(ctx, stuhlAboveParts(state, 0, { reduced: true }), false, { t: 0, airs: [false, true], reduced: true });
  },
  below(ctx, state, { t, reduced, compact }) {
    paint(ctx, stuhlBelowParts(state, t, { reduced, compact, age: finaleAge(state, t, reduced) }), false,
      { t, airs: [false], reduced, compact, busy: state.waveActive });
  },
  above(ctx, state, { t, reduced, compact }) {
    paint(ctx, stuhlAboveParts(state, t, { reduced, age: finaleAge(state, t, reduced) }), false,
      { t, airs: [true], reduced, compact, busy: state.waveActive });
  },
  // Seitenzonen breiter Fenster: nur die Stimmung
  side(ctx, state, { t, reduced, compact }) {
    const { out, fig } = collect();
    ambient(fig, t, !!reduced, !!compact);
    paint(ctx, out, true, { t, airs: [false, true], reduced, compact, busy: state.waveActive });
  },
};
