// B-394: Aussehen der Flüche (nur Zeichnen). Der Nebel steht in painted-meadow.js (drawCurseFog); hier die anderen:
// Schwebeteilchen über Feld und Rand, dazu die betroffenen Stellen (Grabschein, Eisblock, Glut).
import { CURSE_FX, TILE, VIEW_WIDTH, VIEW_HEIGHT, FRAME_MARGIN } from './config.js';
import { drawCurseFog } from './painted-meadow.js';

const TWO_PI = Math.PI * 2;
// Fester Streuwert 0..1 je Teilchen (kein Zufall, damit reduced-motion stillsteht)
const spread = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const wrap = (v) => v - Math.floor(v);

function dot(ctx, x, y, r, color, alpha) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TWO_PI);
  ctx.fill();
}

// Sichtbarer Fluch über der ganzen Szene: je Fluch Farbe und Richtung (rise < 0 fällt wie Schnee)
export function drawCurseAir(ctx, curse, t, reduced = false, compact = false) {
  if (curse === 'fog') { drawCurseFog(ctx, t, reduced, compact); return; }
  const fx = CURSE_FX.air[curse];
  if (!fx) return;
  const time = reduced ? 0 : t;
  ctx.save();
  for (let i = 0; i < fx.count; i++) {
    if (compact && i % 2) continue;
    const phase = wrap(spread(i, 2) + (time * fx.rise) / VIEW_HEIGHT * (0.6 + spread(i, 3)));
    const x = spread(i, 1) * VIEW_WIDTH - FRAME_MARGIN + Math.sin(time * 0.8 + i) * fx.sway;
    const y = (1 - phase) * VIEW_HEIGHT - FRAME_MARGIN;
    const r = fx.size * (0.6 + spread(i, 4));
    dot(ctx, x, y, r * 2.4, fx.color, fx.alpha * 0.25); // weicher Hof
    dot(ctx, x, y, r, fx.color, fx.alpha);
  }
  ctx.restore();
}

// Unter Türmen und Gegnern: Grabschein der Gefallenen, die gleich aufstehen; Glutschein unter überhitzten Türmen
export function drawCurseUnder(ctx, state, reduced = false) {
  if (!state.curse) return;
  const G = CURSE_FX.grave, H = CURSE_FX.heat;
  ctx.save();
  for (const { e, at } of state.risers ?? []) {
    const left = Math.max(0, at - state.time);
    const pulse = reduced ? 1 : 1 + Math.sin(state.time * 9) * 0.12;
    ctx.globalAlpha = 0.75;
    ctx.fillStyle = G.glow;
    ctx.beginPath();
    ctx.ellipse(e.x, e.y + 6, e.radius * 1.5 * pulse, e.radius * 0.8 * pulse, 0, 0, TWO_PI);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = G.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Knochenkreuz und aufsteigender Funke: je näher die Wiederkehr, desto höher
    ctx.fillStyle = G.bone;
    ctx.fillRect(e.x - 2, e.y - 8, 4, 16);
    ctx.fillRect(e.x - 6, e.y - 4, 12, 4);
    ctx.strokeRect(e.x - 2, e.y - 8, 4, 16);
    dot(ctx, e.x, e.y - 12 - Math.max(0, 1 - left) * 10, 3, G.spark, 1);
  }
  if (state.curse === 'heat') {
    for (const t of state.towers) {
      if (!t.overheated) continue;
      const pulse = reduced ? 1 : 1 + Math.sin(state.time * 5 + t.id) * 0.08;
      dot(ctx, t.x, t.y + 6, TILE * 0.55 * pulse, H.glow, 0.45);
    }
  }
  ctx.restore();
}

// Über den Figuren: Eisblock um eingefrorene Türme, Glutfunken an überhitzten
export function drawCurseOver(ctx, state, reduced = false) {
  if (!state.curse) return;
  const I = CURSE_FX.ice, H = CURSE_FX.heat;
  ctx.save();
  for (const t of state.towers) {
    if (t.frosted && t.stunned > 0) {
      const w = TILE * 0.92, x = t.x - w / 2, y = t.y - w * 0.7;
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = I.fill;
      ctx.beginPath();
      ctx.roundRect(x, y, w, w * 1.1, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = I.edge;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 7, y + 16); ctx.lineTo(x + 16, y + 7);
      ctx.moveTo(x + 7, y + 25); ctx.lineTo(x + 25, y + 7);
      ctx.stroke();
    } else if (state.curse === 'heat' && t.overheated) {
      for (let i = 0; i < 3; i++) {
        const phase = wrap(spread(i + t.id, 5) + (reduced ? 0 : state.time * 0.9));
        dot(ctx, t.x - 10 + i * 10, t.y - 6 - phase * 18, 2.4, H.spark, 1 - phase);
      }
    }
  }
  ctx.restore();
}
