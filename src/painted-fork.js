// Zangenangriff "Erntefest" (Bauvorlagen docs/design/elemente/Karte-Zangenangriff-Erntefest.md und ...-Albtraum.md): bewegte
// Figuren über der gemalten Szene (src/scenes/fork-scene.js bzw. fork-nightmare-scene.js, die Szene selbst rastert
// painted-pirates.js): Mühlenflügel, Rauch, Fahnen, Lampions, Flammen, Krähen/Möwen, zwei Dörfler. Die Klassen (wave, spin, rise,
// flick, curl, gull, walk) sind die der Küstenwache (coastPose, Werte COAST_MOTION). Nur Zeichnen, keine Spiel-Logik.
// Koordinaten: Rahmen-px; ctx steht im Feld (0,0 = Feldecke). reduced: alles in Anfangslage.
import { FRAME_MARGIN, COAST_MOTION as M } from './config.js';
import { parseFigure, drawElements, boxOf } from './svg-figure.js';
import { coastPose } from './painted-coast.js';
import { FORK_FIGURES, FORK_POSITIONS } from './scenes/fork-scene.js';
import { FORK_NM_FIGURES, FORK_NM_POSITIONS } from './scenes/fork-nightmare-scene.js';

const parsedBy = { false: null, true: null };
function figures(night) {
  if (!parsedBy[night]) {
    const parsed = { els: {}, box: {} };
    for (const [name, svg] of Object.entries(night ? FORK_NM_FIGURES : FORK_FIGURES)) {
      const els = parseFigure(svg).all;
      parsed.els[name] = els;
      parsed.box[name] = els.length ? boxOf(els) : [0, 0, 0, 0];
    }
    parsedBy[night] = parsed;
  }
  return parsedBy[night];
}

// Alle Figuren in der Reihenfolge der Liste; t in s, reduced: Anfangslage; night: Albtraum "Fest verwüstet"
export function drawForkMotion(ctx, t, reduced = false, night = false) {
  const f = figures(!!night);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const [name, x, y, klass, phase, scale, period] of night ? FORK_NM_POSITIONS : FORK_POSITIONS) {
    const els = f.els[name];
    if (!els) continue;
    // eigene Periode (Mühlenflügel im Albtraum 18 s statt 6 s): Zeit entsprechend dehnen
    const tt = (t - phase) * (klass === 'spin' && period ? M.spin.period / period : 1);
    const P = coastPose(klass, tt, reduced);
    if (!P || !(P.alpha > 0)) continue;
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
