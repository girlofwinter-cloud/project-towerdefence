// Wiese neu (Bauvorlagen docs/design/elemente/Karte-Wiese-Neu.md und Karte-Wiese-Albtraum-Neu.md): bewegte Figuren über der gemalten
// Szene (src/scenes/meadow-scene.js bzw. meadow-nightmare-scene.js, die Szene selbst rastert painted-pirates.js): Mühlrad, Schaukel,
// Torfahne, Rauch, Enten, Schmetterlinge, Bienen, Blütenblätter, Glitzer (Albtraum: Augen, Glühwürmchen, Irrlichter, Nebelhauch,
// Pilzschein, Geisterblätter, Fledermäuse). Die Klassen wave, spin, rise, drift, drift2, glitzer, gull, bob, ember sind die der
// Küstenwache (coastPose, Werte COAST_MOTION); neu sind swing, summ, blatt, blink (MEADOW_MOTION). Nur Zeichnen, keine Spiel-Logik.
// Koordinaten: Rahmen-px; ctx steht im Feld (0,0 = Feldecke). reduced: alles in Anfangslage, hideReduced-Figuren entfallen.
import { FRAME_MARGIN, COAST_MOTION as C, MEADOW_MOTION as M, MEADOW_NM_MOTION as MN, CURSE_FOG } from './config.js';
import { parseFigure, drawElements, boxOf } from './svg-figure.js';
import { coastPose } from './painted-coast.js';
import { MEADOW_FIGURES, MEADOW_POSITIONS } from './scenes/meadow-scene.js';
import { MEADOW_NM_FIGURES, MEADOW_NM_POSITIONS } from './scenes/meadow-nightmare-scene.js';

const TWO_PI = 2 * Math.PI;
const frac = (v) => ((v % 1) + 1) % 1;
const swing01 = (t, period) => (1 - Math.cos((TWO_PI * t) / period)) / 2;
const lerp = (a, b, k) => a + (b - a) * k;
// Grundperiode der Klassen, deren Periode je Position überschrieben werden kann (periode_s)
const BASE = { spin: C.spin.period, ember: C.ember.period, atem: C.atem.period };

// Lage einer Figur der Klasse klass zur Zeit tt (s, schon um die Phase verschoben und auf die Periode gedehnt); null = unsichtbar
export function meadowPose(klass, tt, reduced = false) {
  const t = reduced ? 0 : tt;
  const P = { dx: 0, dy: 0, sx: 1, sy: 1, alpha: 1, rot: 0 };
  switch (klass) {
    case 'swing': P.rot = reduced ? 0 : -M.swing.deg + 2 * M.swing.deg * swing01(t, M.swing.period); return P;
    case 'summ': {
      if (reduced) return P;
      const a = (TWO_PI * t) / M.summ.period;
      P.dx = M.summ.rx * Math.sin(a); P.dy = M.summ.ry * Math.cos(2 * a);
      return P;
    }
    case 'blatt': {
      if (reduced) return null;
      const u = frac(t / M.blatt.period);
      P.dx = M.blatt.shift[0] * u; P.dy = M.blatt.shift[1] * u; P.rot = M.blatt.rot * u;
      P.alpha = M.blatt.alpha * (u < M.blatt.peak ? u / M.blatt.peak : (1 - u) / (1 - M.blatt.peak));
      return P;
    }
    case 'blink': {
      const u = frac(t / M.blink.period), { from, to, min } = M.blink;
      if (!reduced && u > from && u < to) { const k = (u - from) / (to - from); P.sy = lerp(1, min, 1 - Math.abs(2 * k - 1)); }
      return P;
    }
    case 'atem': P.alpha = reduced ? C.atem.still : lerp(C.atem.alpha[0], C.atem.alpha[1], swing01(t, C.atem.period)); return P;
    default: return coastPose(klass, tt, reduced);
  }
}

const byLook = { false: null, true: null };
// Figuren je Look einmal lesen; Positionen auch in der Handy-Auswahl (compact) einmal berechnen
function dataFor(night, compact) {
  if (!byLook[night]) {
    const figs = night ? MEADOW_NM_FIGURES : MEADOW_FIGURES;
    const parsed = { els: {}, box: {} };
    for (const [name, svg] of Object.entries(figs)) {
      const els = parseFigure(svg).all;
      parsed.els[name] = els;
      parsed.box[name] = els.length ? boxOf(els) : [0, 0, 0, 0];
    }
    byLook[night] = { parsed, positions: { false: night ? MEADOW_NM_POSITIONS : MEADOW_POSITIONS, true: null } };
  }
  const d = byLook[night];
  if (compact && !d.positions.true) d.positions.true = compactPositions(d.positions.false, (night ? MN : M).compact);
  return { parsed: d.parsed, positions: d.positions[compact ? 'true' : 'false'] };
}
// Je Gruppe nur keep Figuren, gleichmäßig über die Liste verteilt (Reihenfolge der Liste bleibt)
export function compactPositions(list, rules) {
  const drop = new Set();
  for (const { names, keep } of rules) {
    const idx = list.map((p, i) => (names.includes(p[0]) ? i : -1)).filter((i) => i >= 0);
    if (idx.length <= keep) continue;
    const kept = new Set(Array.from({ length: keep }, (_, k) => idx[Math.floor((k * idx.length) / keep)]));
    for (const i of idx) if (!kept.has(i)) drop.add(i);
  }
  return list.filter((_, i) => !drop.has(i));
}

// Alle Figuren in der Reihenfolge der Liste (Nebel vor den Figuren, wie in der Bauvorlage); t in s; night: Albtraum;
// compact: Handy (weniger Figuren)
export function drawMeadowMotion(ctx, t, reduced = false, night = false, compact = false) {
  const { parsed: f, positions } = dataFor(!!night, !!compact);
  const hide = (night ? MN : M).hideReduced;
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const [name, x, y, klass, phase, scale, period, opacity] of positions) {
    const els = f.els[name];
    if (!els || (reduced && hide.includes(name))) continue;
    const tt = (t - phase) * (period && BASE[klass] ? BASE[klass] / period : 1);
    const P = meadowPose(klass, tt, reduced);
    if (!P) continue;
    if (name.startsWith('nebel-band')) P.alpha *= meadowPose('atem', t - phase, reduced).alpha; // Nebelbänder atmen
    P.alpha *= opacity;
    if (!(P.alpha > 0)) continue;
    let pivot = [0, 0];
    if (klass === 'wave') { const b = f.box[name]; pivot = [b[0], (b[1] + b[3]) / 2]; } // Fahnentuch: linke Kante, Mitte der Höhe
    ctx.save();
    ctx.translate(x + P.dx, y + P.dy);
    if (scale !== 1) ctx.scale(scale, scale);
    if (P.rot) { ctx.translate(pivot[0], pivot[1]); ctx.rotate((P.rot * Math.PI) / 180); ctx.translate(-pivot[0], -pivot[1]); }
    if (P.sx !== 1 || P.sy !== 1) { ctx.translate(pivot[0], pivot[1]); ctx.scale(P.sx, P.sy); ctx.translate(-pivot[0], -pivot[1]); }
    if (P.alpha < 1) ctx.globalAlpha *= P.alpha;
    drawElements(ctx, els);
    ctx.restore();
  }
  ctx.restore();
}

// B-394: Fluch Nebel: treibende, atmende Bänder über Boden und Figuren der Szene, unter Türmen und Gegnern
export function drawCurseFog(ctx, t, reduced = false, compact = false) {
  const { parsed } = dataFor(true, false);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  CURSE_FOG.bands.forEach(([name, x, y, klass, phase, scale], i) => {
    if (compact && i % CURSE_FOG.compactEvery) return;
    const P = meadowPose(klass, t - phase, reduced);
    if (!P) return;
    ctx.save();
    ctx.translate(x + P.dx, y + P.dy);
    ctx.scale(scale, scale);
    ctx.globalAlpha *= P.alpha * meadowPose('atem', t - phase, reduced).alpha;
    for (let k = 0; k < CURSE_FOG.layers; k++) drawElements(ctx, parsed.els[name]);
    ctx.restore();
  });
  ctx.restore();
}
