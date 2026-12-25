// Das Echo: Stimmung über der gemalten Szene, Echo-Türme auf den Spiegelkacheln und der Schallweg über den Klangstein
// (Bauvorlage docs/design/export/echo/r2/ und r3/, Zeiten aus echo-motion.json). Nur Zeichnen: der Spielstand wird nur gelesen.
// Koordinaten: Rahmen-px; ctx steht beim Aufruf im Feld (0,0 = Feldecke). view.t = Uhr in s.
import { FRAME_MARGIN, TILE, TOWER_TYPES } from './config.js';
import { ECHO, echoOf, mirrorCol } from './maps/echo.js';
import { towerStats } from './game.js';
import { drawTowerFigure } from './render-towers.js';
import { createActors, marked, MARKED_FADE } from './actors.js';
import { figureSet, shownIn, TWO_PI, lerp, clamp01, wrap, swing01, track } from './figure-sprites.js';
import { ECHO_SCENE, ECHO_FIGURES, ECHO_POSITIONS as POS } from './scenes/echo-scene.js';

const set = figureSet(ECHO_FIGURES, { step: 0.5, max: 3 });
export const echoFigures = set.figures;
const folk = createActors(set, marked(POS.leben), { fade: MARKED_FADE }); // das Quellenvolk

// Echo-Turm: kräftiger als im Entwurf (dunkler Saum plus heller Außenrand, fast deckend), damit man ihn auf dem Sand sieht
const LOOK = {
  w: 96, h: 128, foot: [48, 96], res: 3, ton: '#2f9fd6', tonAlpha: 0.74, pale: '#dff5ff', saum: '#12507a', rim: '#ffffff',
  stripe: [5, 1.3], alpha: [0.93, 1], period: 2.4, appear: 0.5, vanish: 0.6, sockelY: 12, sockel: 1.15, aimSteps: 16,
};
const stone = [POS.klangstein[0] - FRAME_MARGIN, POS.klangstein[1] - FRAME_MARGIN]; // Feld-px

// Türme, die gerade ein Echo haben: [{ tower, echo }]
export function echoes(state) {
  return state.towers.map((tower) => ({ tower, echo: echoOf(state, tower) })).filter((e) => e.echo).sort((a, b) => a.echo.y - b.echo.y);
}

// ---------- Echo-Figur (je Turmart, Stufe und Blickrichtung einmal gerastert) ----------
const cache = new Map();
function canvasOf(w, h, res) {
  const c = document.createElement('canvas');
  c.width = w * res;
  c.height = h * res;
  const x = c.getContext('2d');
  x.scale(res, res);
  return [c, x];
}
function sprite(t, angle) {
  const step = Math.round((angle / TWO_PI) * LOOK.aimSteps);
  const key = `${t.type}:${t.level}:${t.branch ?? ''}:${wrap(step, LOOK.aimSteps)}`;
  if (cache.has(key)) return cache.get(key);
  const { w, h, res, foot } = LOOK;
  const [body, bx] = canvasOf(w, h, res);
  drawTowerFigure(bx, { type: t.type, level: t.level, branch: t.branch, x: foot[0], y: foot[1], angle: (step * TWO_PI) / LOOK.aimSteps }, 0, 0, true);
  const flat = (color) => {
    const [c, x] = canvasOf(w, h, res);
    x.drawImage(body, 0, 0, w, h);
    x.globalCompositeOperation = 'source-in';
    x.fillStyle = color;
    x.fillRect(0, 0, w, h);
    return c;
  };
  const [tint, tx] = canvasOf(w, h, res);
  tx.drawImage(body, 0, 0, w, h);
  tx.globalCompositeOperation = 'source-atop';
  tx.globalAlpha = LOOK.tonAlpha;
  tx.fillStyle = LOOK.ton;
  tx.fillRect(0, 0, w, h);
  tx.globalAlpha = 1;
  tx.fillStyle = LOOK.pale; // helle Streifen: Spiegelbild, auch ohne Farbe erkennbar
  for (let y = 0; y < h; y += LOOK.stripe[0]) tx.fillRect(0, y, w, LOOK.stripe[1]);
  const [out, ox] = canvasOf(w, h, res);
  for (const [color, d] of [[LOOK.rim, 3.4], [LOOK.saum, 1.9]]) {
    const edge = flat(color);
    for (let i = 0; i < 12; i++) ox.drawImage(edge, d * Math.cos((TWO_PI * i) / 12), d * Math.sin((TWO_PI * i) / 12), w, h);
  }
  ox.drawImage(tint, 0, 0, w, h);
  cache.set(key, out);
  return out;
}

// Ein Echo-Turm mit Sockelring; alpha/scale fürs Erscheinen und Verwehen
function drawEcho(ctx, echo, angle, alpha, scale = 1, lift = 0) {
  if (!(alpha > 0)) return;
  set.draw(ctx, 'echo-sockel', echo.x, echo.y + LOOK.sockelY, { s: LOOK.sockel * scale, alpha }, () => true);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(echo.x, echo.y - lift);
  if (scale !== 1) ctx.scale(scale, scale);
  if (typeof document === 'undefined') drawTowerFigure(ctx, { ...echo, x: 0, y: 0, angle }, 0, 0, true);
  else ctx.drawImage(sprite(echo, angle), -LOOK.foot[0], -LOOK.foot[1], LOOK.w, LOOK.h);
  ctx.restore();
}

// Erscheinen und Verwehen merkt sich nur die Zeichnung (je Spielstand)
const seen = new WeakMap();
function trackEchoes(state, list, t) {
  let m = seen.get(state);
  if (!m) seen.set(state, (m = { live: new Map(), gone: [] }));
  const ids = new Set(list.map((e) => e.tower.id));
  for (const [id, v] of m.live) if (!ids.has(id)) { m.gone.push({ ...v, at: t }); m.live.delete(id); }
  for (const { tower, echo } of list) m.live.set(tower.id, { echo, born: m.live.get(tower.id)?.born ?? t });
  m.gone = m.gone.filter((g) => t - g.at < LOOK.vanish);
  return m;
}

// Blickrichtung: letztes Ziel des Echos, sonst gespiegelt wie der echte Turm
const aimOf = (state, tower) => state.ext.aim[tower.id] ?? Math.PI - (tower.angle || -Math.PI / 4);

// ---------- Stimmung ----------
// Alles Bewegte der Szene (Rahmen-px); shown filtert die Rand-Ebene
function mood(ctx, t, reduced, compact, shown) {
  const tt = reduced ? 0 : t;
  const fig = (name, x, y, o = {}) => set.draw(ctx, name, x, y, o, shown);
  const [kx, ky] = POS.klangstein;

  POS.wolke.forEach(([x, y, s], i) => fig('wolke', x + (reduced ? 0 : 40 * (swing01(tt + i * 7, 40) - 0.5)), y, { s }));
  POS.stern.forEach(([x, y], i) => fig('stern', x, y, { alpha: reduced ? 1 : lerp(0.35, 1, swing01(tt + i * 0.7, 3)) }));
  fig('klangglimmen', kx, ky, { alpha: reduced ? 0.8 : lerp(0.3, 1, swing01(tt, 3.2)) });
  if (!reduced) {
    // leiser Ring alle 8 s, rechts ein zweiter, blasser und 0,6 s später (heil und verfallen)
    for (const [delay, dx, a] of [[0, -16, 1], [0.6, 16, 0.6]]) {
      const u = wrap(tt - delay, 8) / 3.4;
      if (u < 1) fig('welle-ring', kx + dx, ky + 20, { s: lerp(0.9, 5, u), alpha: a * 0.8 * (1 - u) });
    }
    const [qx, qy] = POS.quelle;
    for (let i = 0; i < 2; i++) {
      const u = wrap(tt / 2.8 + i / 2, 1);
      fig('kreis', qx, qy, { s: lerp(0.3, 1.3, u), alpha: 0.9 * (1 - u) });
    }
  }
  POS.glanz.forEach(([x, y], i) => fig('glanz', x, y, { s: reduced ? 0.8 : lerp(0.3, 1.15, swing01(tt + i * 0.8, 3)) }));
  POS.pollen.forEach(([x, y], i) => {
    if (compact && i % 2) return;
    const u = wrap(tt / 7 + i * 0.37, 1);
    fig('pollen', x, y - (reduced ? 0 : 34 * u), { alpha: reduced ? 1 : Math.sin(Math.PI * u) });
  });
  if (!reduced) {
    POS.flirren.forEach(([x, y], i) => {
      const u = wrap(tt / 2.6 + i * 0.23, 1);
      fig('flirren', x, y - 10 * u, { alpha: 0.8 * Math.sin(Math.PI * u) });
    });
    POS.falter.forEach(([x, y], i) => {
      const a = (TWO_PI * tt) / 7 + i * 1.7;
      fig('falter', x + 26 * Math.cos(a), y + 14 * Math.sin(2 * a), { sx: lerp(0.35, 1, swing01(tt, 0.25)), sy: 1 });
    });
  }
  // Tauben: rechts jede als blasses, verspätetes Spiegelbild
  POS.taube.forEach(([name, x, y], i) => {
    for (const [px, flip, delay, alpha] of [[x, 1, 0, 1], [900 - x, -1, 0.8, 0.4]]) {
      const u = wrap((tt - delay + i * 0.9) / 3.2, 1);
      const nod = reduced ? 0 : track(u, [[0, 0], [0.6, 0], [0.7, 0.38], [0.8, 0], [0.9, 0.38], [1, 0]]);
      fig(name, px, y, { sx: flip, sy: 1, rot: nod * flip, alpha });
    }
  });
  for (const [name, x, y] of [...POS.tuch, ...POS.tuchRechts]) {
    const k = reduced ? 0 : swing01(tt, 2.6);
    fig(name, x, y, { sx: lerp(1, 0.86, k), sy: 1, skew: (7 * Math.PI / 180) * k });
  }
}

// Flugtauben und Blätter über allem
function airborne(ctx, t, compact, shown) {
  const fig = (name, x, y, o = {}) => set.draw(ctx, name, x, y, o, shown);
  POS.flug.forEach(([x0, y0, x1, y1, period], i) => {
    const u = wrap(t / period + i * 0.4, 1);
    if (u > 0.6) return;
    const k = u / 0.6, x = lerp(x0, x1 + 700, k), y = lerp(y0, y1, k) - 30 * Math.sin(Math.PI * k);
    fig(wrap(t / 0.36, 1) < 0.5 ? 'taube-auf' : 'taube-ab', x, y, {});
  });
  POS.blatt.forEach(([x, y], i) => {
    if (compact && i % 2) return;
    const u = wrap(t / 9 + i * 0.31, 1);
    fig('blatt', x + 90 * u, y + 60 * u, { rot: 3 * Math.PI * u, alpha: Math.sin(Math.PI * u) });
  });
}

function inFrame(ctx, paint) {
  set.setResolution(ctx);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  paint();
  ctx.restore();
}

// ---------- Schallweg ----------
// Drei Lichtbögen von a nach b, u = 0..1
function arcs(ctx, a, b, u, alpha) {
  const rot = Math.atan2(b[1] - a[1], b[0] - a[0]);
  for (let i = 0; i < 2; i++) {
    const v = u - i * 0.18;
    if (v < 0 || v > 1) continue;
    set.draw(ctx, 'ruf-ring', lerp(a[0], b[0], v), lerp(a[1], b[1], v), { s: 0.55 + 0.4 * v - i * 0.08, rot, alpha }, () => true);
  }
}
function soundLine(ctx, tower, echo, alpha) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = LOOK.saum;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.setLineDash([3, 9]);
  ctx.beginPath();
  ctx.moveTo(tower.x, tower.y - 16);
  ctx.lineTo(stone[0], stone[1]);
  ctx.lineTo(echo.x, echo.y - 16);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}
// Reichweite des Echos als gestrichelter Kreis
function reach(ctx, state, tower, echo) {
  ctx.save();
  ctx.strokeStyle = LOOK.saum;
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 7]);
  ctx.beginPath();
  ctx.arc(echo.x, echo.y, towerStats(tower, state.modifiers).range * TILE, 0, TWO_PI);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

export default {
  scene: ECHO_SCENE,
  still(ctx) {
    set.setResolution(ctx);
    mood(ctx, 0, true, false, shownIn(false));
    for (const air of [false, true]) folk.draw(ctx, 0, { air, reduced: true }, shownIn(false));
  },
  below(ctx, state, { t, reduced, compact }) {
    if (!state.ext?.pending) return;
    inFrame(ctx, () => {
      mood(ctx, t, reduced, compact, shownIn(false));
      folk.draw(ctx, t, { air: false, reduced, compact, busy: state.waveActive }, shownIn(false)); // unter den Echo-Türmen
    });
    set.setResolution(ctx);
    const list = echoes(state);
    const m = trackEchoes(state, list, t);
    const breathe = reduced ? 1 : lerp(LOOK.alpha[0], LOOK.alpha[1], swing01(t, LOOK.period));
    for (const { tower, echo } of list) {
      const u = reduced ? 1 : clamp01((t - m.live.get(tower.id).born) / LOOK.appear);
      drawEcho(ctx, echo, aimOf(state, tower), breathe * u, lerp(1.4, 1, u));
    }
    if (!reduced) for (const g of m.gone) {
      const u = (t - g.at) / LOOK.vanish;
      drawEcho(ctx, g.echo, Math.PI * 1.25, 0.8 * (1 - u), 1 + 0.2 * u, 14 * u);
    }
  },
  above(ctx, state, { t, reduced, compact, ui }) {
    if (!state.ext?.pending) return;
    inFrame(ctx, () => folk.draw(ctx, t, { air: true, reduced, compact, busy: state.waveActive }, shownIn(false)));
    const list = echoes(state);
    if (reduced) for (const { tower, echo } of list) soundLine(ctx, tower, echo, 0.45);
    else {
      // Schall: erst vom Turm zum Klangstein, dann weiter zum Echo
      let drawn = compact ? 3 : 7;
      for (const p of state.ext.pending) {
        const tower = state.towers.find((x) => x.id === p.id), echo = tower && echoOf(state, tower);
        if (!echo || drawn-- <= 0) continue;
        const u = clamp01(1 - (p.at - state.time) / ECHO.delay);
        if (u < 0.55) arcs(ctx, [tower.x, tower.y - 16], stone, u / 0.55, 0.9);
        else arcs(ctx, stone, [echo.x, echo.y - 16], (u - 0.55) / 0.45, 0.9);
      }
      // großer Moment: zwei Ringe vom Klangstein, die Siegel leuchten
      const age = state.ext.boomAt === null ? Infinity : state.time - state.ext.boomAt;
      for (let i = 0; i < 2; i++) {
        const u = (age - i * 0.18) / 0.9;
        if (u >= 0 && u < 1) set.draw(ctx, 'welle-ring', stone[0], stone[1] + 10, { s: lerp(0.9, 5, u), alpha: 0.85 * (1 - u) }, () => true);
      }
      inFrame(ctx, () => {
        [...POS.siegel].reverse().forEach(([x, y], i) => {
          const u = (age - i * 0.09) / 0.9;
          if (u >= 0 && u < 1) set.draw(ctx, 'siegel-glimmen', x, y, { alpha: Math.sin(Math.PI * u) }, shownIn(false));
        });
        airborne(ctx, t, compact, shownIn(false));
      });
    }
    // Echo-Geschosse tragen Schallbögen
    for (const p of state.projectiles) {
      if (!p.ghost) continue;
      set.draw(ctx, 'echo-schuss', p.x, p.y, { rot: Math.atan2(p.ty - p.y, p.tx - p.x), s: 1.1 }, () => true);
    }
    const sel = list.find((e) => e.tower.id === ui?.selectedTowerId);
    if (sel) { reach(ctx, state, sel.tower, sel.echo); soundLine(ctx, sel.tower, sel.echo, 0.9); }
    // Bau-Vorschau: wo der Turm nachhallen würde
    const h = ui?.hover;
    if (ui?.buildType && Object.hasOwn(TOWER_TYPES, ui.buildType) && h?.ok && !state.towers.some((x) => x.row === h.row && (x.col === h.col || x.col === mirrorCol(h.col)))) {
      const col = mirrorCol(h.col);
      drawEcho(ctx, { type: ui.buildType, level: 1, col, row: h.row, x: (col + 0.5) * TILE, y: (h.row + 0.5) * TILE }, -Math.PI * 0.75, 0.55);
    }
  },
  side(ctx, state, { t, reduced, compact }) {
    inFrame(ctx, () => {
      mood(ctx, t, reduced, compact, shownIn(true));
      for (const air of [false, true]) folk.draw(ctx, t, { air, reduced, compact, busy: state.waveActive }, shownIn(true));
      if (!reduced) airborne(ctx, t, compact, shownIn(true));
    });
  },
};
