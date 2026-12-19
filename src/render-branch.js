// B-362: Aufsatz und Dauer-Effekt des Pfads B an der Stufe-3-Figur (Bauvorlage docs/design/elemente/Tuerme-Pfadmerkmal.md,
// Formen docs/design/export/pfadwahl/aufsatz-<turm>-b.svg). Nur Zeichnen, keine Spiel-Logik.
// Koordinaten im Turmbild 88 x 128 (Spiel-px, Fußpunkt y 107,4, Turmmitte x 44); Zeiten und Lagen in MASTER_FX.branch.over.
// Teilchen (Blasen, Tropfen, Dampf, Splitter, Bögen) zählen gegen MASTER_FX.maxParticles, der Aufsatz selbst nicht.
// Reduced motion und gelähmte Türme: stehendes Endbild, der Aufsatz bleibt.
import { MASTER_FX, FIGURE_STYLE as S } from './config.js';
import { parseFigure, drawElements } from './svg-figure.js';
import { takeBudget } from './tower-fx.js';
import { fxBudget } from './render-poison.js';

const TWO_PI = Math.PI * 2;
const O = MASTER_FX.branch.over;
const INK = '#2b1a10';
// Mitte des Turmbilds 88 x 128 und Fußpunkt darin
const CX = 44, CY = 107.4;

// Statische Formen, gemalt wie die Figuren (SVG aus der Bauvorlage, ohne die Animationsteile)
const STATIC = {
  arrow: `<line x1="62" y1="52" x2="72" y2="44" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><line x1="62" y1="52" x2="72" y2="44" stroke="#a4672f" stroke-width="2.4" stroke-linecap="round"/>
<g transform="translate(75 34)"><path d="M-3.5 -12 H3.5 V-6 L10 6 Q11 13 4 13 H-4 Q-11 13 -10 6 L-3.5 -6Z" fill="#e4f6d8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M-8 4 H8 L10 7 Q11 13 4 13 H-4 Q-11 13 -10 7Z" fill="#8bd22f"/><rect x="-4.5" y="-15" width="9" height="4" rx="1.5" fill="#a4672f" stroke="${INK}" stroke-width="1.6"/><path d="M-5 2 Q-4 8 -6 10" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".8"/></g>`,
  cannonCollar: `<rect x="27" y="20" width="34" height="8" rx="3" fill="#6b717f" stroke="${INK}" stroke-width="2"/><rect x="27" y="20" width="34" height="3" rx="1.5" fill="#a7adb9"/>
<circle cx="32" cy="25" r="1.4" fill="${INK}"/><circle cx="40" cy="25" r="1.4" fill="${INK}"/><circle cx="48" cy="25" r="1.4" fill="${INK}"/><circle cx="56" cy="25" r="1.4" fill="${INK}"/>`,
  cannonWedges: `<path d="M12 107 L30 107 L30 90 Z" fill="#6b717f" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M76 107 L58 107 L58 90 Z" fill="#6b717f" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
<path d="M17 105 L28 105 L28 95Z" fill="#ff6a4a" opacity=".85"/><path d="M71 105 L60 105 L60 95Z" fill="#ff6a4a" opacity=".85"/>`,
  sniper: '',
  frost: '',
  lightning: `<line x1="31" y1="58" x2="16" y2="47" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><line x1="31" y1="58" x2="16" y2="47" stroke="#8a5a3a" stroke-width="2.4" stroke-linecap="round"/><circle cx="15" cy="45" r="5.5" fill="#ffb3ec" stroke="${INK}" stroke-width="2"/><circle cx="13.4" cy="43.4" r="1.8" fill="#fff"/><line x1="57" y1="58" x2="72" y2="47" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><line x1="57" y1="58" x2="72" y2="47" stroke="#8a5a3a" stroke-width="2.4" stroke-linecap="round"/><circle cx="73" cy="45" r="5.5" fill="#ffb3ec" stroke="${INK}" stroke-width="2"/><circle cx="71.4" cy="43.4" r="1.8" fill="#fff"/>`,
};
// Kristallherz (Mitte 0/0 im Teilbild) und drei Splitter, getrennt wegen Puls und Umlauf
const FROST_HEART = `<path d="M0 13 C-15 3 -15 -10 -7 -10 C-3.5 -10 -1 -8 0 -5.5 C1 -8 3.5 -10 7 -10 C15 -10 15 3 0 13Z" fill="#4fb6ff" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-8 -3 Q-7 -7 -3 -6.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M0 9 L0 -2 M-4 3 L4 3" stroke="#e8fbff" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>`;
const FROST_SHARDS = `<path d="M-20 -2 L-17 -9 L-14 -2 L-17 5Z" fill="#bfeaf8" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><path d="M20 4 L17 11 L14 4 L17 -3Z" fill="#bfeaf8" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><path d="M-4 -22 L0 -27 L4 -22 L0 -17Z" fill="#fff" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`;
const SNIPER_RING_RX = [8, 6.6, 5.2];
const RING_FLAT = 0.34;

const els = {};
for (const [k, v] of Object.entries(STATIC)) els[k] = v ? parseFigure(v).all : [];
const heartEls = parseFigure(FROST_HEART).all;
const shardEls = parseFigure(FROST_SHARDS).all;

// Hat der Turmtyp einen Aufsatz für Pfad B?
export const hasBranchPart = (type) => ['arrow', 'cannon', 'frost', 'sniper', 'lightning'].includes(type);

// Verlauf 0..1 einer wiederkehrenden Animation mit Versatz (Sekunden)
const phase = (time, life, delay = 0) => {
  const v = ((time - delay) / life) % 1;
  return v < 0 ? v + 1 : v;
};
// Aufsteigendes Teilchen: Deckkraft 0 -> 1 (bei fade) -> 0, wie keyframes.css riseS/rise
const riseAlpha = (u, fade) => (u < fade ? u / fade : 1 - (u - fade) / (1 - fade));

function dot(ctx, x, y, r, fill, inkW, alpha) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TWO_PI);
  ctx.fill();
  ctx.stroke();
}

// Zeichnet den Aufsatz Pfad B von t (Stufe 3) über die Figur. static: Endbild ohne Bewegung (reduced motion, gelähmt).
// turn (nur Kanone): { px, py, tilt, rec } = Drehpunkt des Rohrs (Spiel-px zum Fußpunkt), Neigung (rad), Rückstoß (px)
export function drawBranchPart(ctx, t, footY, time, still, turn = null) {
  const type = t.type;
  if (!hasBranchPart(type)) return;
  const col = S.branch.colors[type];
  const tm = Number.isFinite(time) ? time : 0;
  const share = O.staticShare;
  ctx.save();
  ctx.translate(t.x - CX, footY - CY);
  ctx.lineJoin = 'round';
  if (type === 'arrow') {
    drawElements(ctx, els.arrow);
    const B = O.arrow.bubbles, D = O.arrow.drop;
    B.at.forEach(([x, y], i) => {
      const u = still ? share : phase(tm, B.life, B.delays[i]);
      if (!still && !takeBudget(fxBudget, 1)) return;
      dot(ctx, x, y - u * B.rise, B.r[i], col, B.inkW, still ? 0.8 : Math.max(0, riseAlpha(u, B.fade)));
    });
    if (still || takeBudget(fxBudget, 1)) {
      const u = still ? share : phase(tm, D.life);
      const y = D.at[1] + D.from + u * (D.fall - D.from);
      ctx.globalAlpha = still ? 0.9 : Math.max(0, riseAlpha(u, D.fade));
      ctx.fillStyle = col;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(D.at[0], y - 3);
      ctx.bezierCurveTo(D.at[0], y - 3, D.at[0] - 2.5, y, D.at[0] - 2.5, y + 1.4);
      ctx.arc(D.at[0], y + 1.4, 2.5, Math.PI, 0, true);
      ctx.bezierCurveTo(D.at[0] + 2.5, y, D.at[0], y - 3, D.at[0], y - 3);
      ctx.fill();
      ctx.stroke();
    }
  } else if (type === 'cannon') {
    const G = O.cannon.glow, ST = O.cannon.steam;
    ctx.save();
    if (turn) { // Kragen, Glut und Dampf folgen dem Rohr (Drehpunkt in Turmbild-Lage)
      ctx.translate(CX + turn.px, CY + turn.py);
      ctx.rotate(turn.tilt);
      ctx.translate(0, turn.rec);
      ctx.translate(-(CX + turn.px), -(CY + turn.py));
    }
    const w = still ? 0.5 : 1 - Math.abs(2 * phase(tm, G.life) - 1); // Dreieckswelle 0 -> 1 -> 0
    const a = G.alpha[0] + (G.alpha[1] - G.alpha[0]) * w;
    ctx.globalAlpha = a;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(G.at[0], G.at[1], G.rx, G.ry, 0, 0, TWO_PI);
    ctx.fill();
    ctx.globalAlpha = 1;
    drawElements(ctx, els.cannonCollar);
    // Glühender Kragen: Pfadfarbe als Überzug der Kragenform
    ctx.globalAlpha = a * G.tint;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(27, 20, 34, 8, 3) : ctx.rect(27, 20, 34, 8);
    ctx.fill();
    ST.at.forEach(([x, y], i) => {
      const u = still ? share : phase(tm, ST.life, ST.delays[i]);
      if (!still && !takeBudget(fxBudget, 1)) return;
      dot(ctx, x, y - u * ST.rise, ST.r[i], ST.color, ST.inkW, still ? 0.7 : Math.max(0, riseAlpha(u, ST.fade)));
    });
    ctx.restore();
    drawElements(ctx, els.cannonWedges); // Stützkeile am Sockel drehen nicht mit
  } else if (type === 'frost') {
    const P = O.frost.pulse, R = O.frost.orbit;
    const n = still ? 0 : takeBudget(fxBudget, 3);
    // Splitter umkreisen das Herz; ohne Teilchen-Budget bleiben sie in Grundstellung
    ctx.save();
    ctx.translate(P.at[0], P.at[1]);
    ctx.translate(R.center[0], R.center[1]);
    ctx.rotate(still || n < 3 ? 0 : phase(tm, R.life) * TWO_PI);
    ctx.translate(-R.center[0], -R.center[1]);
    drawElements(ctx, shardEls);
    ctx.restore();
    const w = still ? 0 : 1 - Math.abs(2 * phase(tm, P.life) - 1);
    const sc = 1 + (P.scale - 1) * w;
    ctx.save();
    ctx.translate(P.at[0] + P.center[0], P.at[1] + P.center[1]);
    ctx.scale(sc, sc);
    ctx.translate(-P.center[0], -P.center[1]);
    drawElements(ctx, heartEls);
    ctx.restore();
  } else if (type === 'sniper') {
    const R = O.sniper.rings;
    R.at.forEach(([x, y], i) => {
      const u = still ? 0 : phase(tm, R.life, R.delays[i]);
      if (!still && !takeBudget(fxBudget, 1)) return;
      const rx = SNIPER_RING_RX[i];
      ctx.globalAlpha = still ? 1 : Math.max(0, riseAlpha(u, R.fade));
      ctx.beginPath();
      ctx.ellipse(x, y - u * R.rise, rx, rx * RING_FLAT, 0, 0, TWO_PI);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.4;
      ctx.stroke();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    });
  } else if (type === 'lightning') {
    drawElements(ctx, els.lightning);
    const A = O.lightning.arcs;
    const arcs = [[[20, 45], [26, 41], [31, 44], [36, 38], [39, 36]], [[68, 45], [62, 41], [57, 44], [52, 38], [49, 36]]];
    arcs.forEach((pts, i) => {
      let a = 1;
      if (!still) {
        if (!takeBudget(fxBudget, 1)) return;
        const u = phase(tm, A.life, A.delays[i]);
        // Flackern wie keyframes.css flick: 1 -> .15 (30 %) -> .9 (55 %) -> .1 (75 %) -> 1
        const k = [[0, 1], [0.3, A.alpha[0]], [0.55, 0.9], [0.75, 0.1], [1, 1]];
        for (let j = 1; j < k.length; j++) if (u <= k[j][0]) { a = k[j - 1][1] + (k[j][1] - k[j - 1][1]) * ((u - k[j - 1][0]) / (k[j][0] - k[j - 1][0])); break; }
      }
      ctx.globalAlpha = a;
      ctx.lineCap = 'round';
      ctx.beginPath();
      pts.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.6;
      ctx.stroke();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    });
  }
  ctx.restore();
}
