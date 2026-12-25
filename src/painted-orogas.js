// Orogas klopft (Akt III, B-399; Bauvorlage docs/design/export/orogas-klopft/r3/vorlagen/): Lichttor mit Riegeln und
// Orogas, Strahlen, Wolken und Lichter über der gemalten Szene (src/scenes/orogas-scene.js, die Szene selbst rastert
// painted-pirates.js), darüber Goldstaub und die Druckwelle des Klopfens, dazu die Zeichen an stolpernden Gegnern.
// Nur Zeichnen: Riegel, Ladung und Welle werden aus dem Spielstand nur gelesen.
// Koordinaten: Rahmen-px; ctx steht beim Aufruf im Feld (0,0 = Feldecke). t = Uhr in s, das Klopfen läuft in Spielzeit.
import { FRAME_MARGIN, KNOCK, OROGAS_MOTION as M, mulberry32 } from './config.js';
import { withAlpha } from './svg-figure.js';
import { riegelFallen } from './game.js';
import { figureSet, shownIn, TWO_PI, lerp, clamp01, wrap, swing01, track } from './figure-sprites.js';
import { OROGAS_FIGURES, OROGAS_POSITIONS as POS } from './scenes/orogas-scene.js';
import { wolkenFolk } from './wolkenhirten.js';

const folk = wolkenFolk('orogas');
const set = figureSet(OROGAS_FIGURES, M.sprite);
export const orogasFigures = set.figures;
const rad = (deg) => (deg * Math.PI) / 180;

// Was zeigt das Tor gerade? riegel 0..5 (0 = offen), age = s seit dem letzten Klopfen (Infinity ohne),
// charge 0..1, reach = Reichweite der Welle (Rahmen-px)
export function orogasView(state) {
  const k = state.knock;
  return {
    riegel: KNOCK.riegel - riegelFallen(state),
    charge: k.charge,
    age: k.at === null ? Infinity : Math.max(0, state.time - k.at),
    reach: k.reach,
  };
}

// ---------- Bildliste ----------
// Teile in Malreihenfolge: ['fig', name, x, y, { s, sx, sy, rot, skew, alpha, pivot }], ['dot', x, y, r, Farbe, alpha, Rand],
// ['load', x, y, Anteil] und ['wave', Radius, alpha]
function collect() {
  const out = [];
  return { out, fig: (name, x, y, o) => out.push(['fig', name, x, y, o || {}]) };
}

// Unter Türmen und Gegnern: Strahlen, Tor mit Riegeln, Stimmung, Staub vom Tor, Bereit-Ring
export function orogasParts(view, t, { reduced = false, compact = false } = {}) {
  const { out, fig } = collect();
  const tt = reduced ? 0 : t;
  const { riegel, charge, age } = view;
  const knocking = !reduced && age < M.debris.duration;

  fig(`strahlen-${riegel}`, 0, 0, { alpha: reduced ? 1 : lerp(M.rays.alpha[0], M.rays.alpha[1], swing01(tt, M.rays.period)) });

  // Tor: beim Klopfen beult es nach außen, sonst zittert es leise
  const gate = { pivot: M.gate };
  let dx = 0, dy = 0;
  if (!reduced && age < M.bulge.duration) {
    const u = age / M.bulge.duration, b = M.bulge.shift;
    dx = track(u, [[0, 0], [0.14, -b], [0.3, b / 2], [0.46, -b * 0.55], [1, 0]]);
    gate.s = track(u, [[0, 1], [0.14, 1.035], [0.3, 0.99], [0.46, 1.015], [1, 1]]);
  } else if (!reduced) {
    const u = wrap(tt / M.tremble.period, 1), a = M.tremble.shift[riegel];
    dx = track(u, [[0, 0], [0.03, -a], [0.07, a ? 1 : 0], [0.1, -a * 0.7], [0.15, 0], [1, 0]]);
    dy = a ? track(u, [[0, 0], [0.03, 1], [0.07, 0], [1, 0]]) : 0;
  }
  const blink = !reduced && wrap(tt / M.blink.period, 1) > 1 - M.blink.duration / M.blink.period;
  for (const name of POS.reihenfolge[riegel]) {
    if (name.startsWith('strahlen')) continue;
    const o = { ...gate };
    if (name.startsWith('ritzen')) o.alpha = reduced ? 1 : lerp(M.cracks.alpha[0], M.cracks.alpha[1], swing01(tt, M.cracks.period));
    const loose = name.startsWith('liegt-'); // gefallene Riegel liegen auf der Treppe und zittern nicht mit
    fig(name, loose ? 0 : dx, loose ? 0 : dy, loose ? {} : o);
    if (blink && (name.startsWith('auge-') || name === 'gesicht')) fig(`lid-${name === 'gesicht' ? 0 : riegel}`, dx, dy, gate);
  }

  // Stimmung: Wimpel, schwebende Steine (hüpfen beim Klopfen), Funkeln, Wolken
  const hop = !reduced && age < M.stumble.duration ? M.float.hop * Math.sin(Math.PI * clamp01(age / M.stumble.duration)) : 0;
  POS.stimmung.forEach(([name, x, y, kind, delay, size], i) => {
    if (compact && kind === 'funkel' && i % 2) return;
    const u = tt + delay;
    if (kind === 'wimpel') {
      const k = reduced ? 0 : swing01(u, M.banner.period);
      fig(name, x, y, { sx: size * lerp(1, M.banner.squeeze, k), sy: size, skew: rad(M.banner.skew) * k });
    } else if (kind === 'schweben') {
      const k = reduced ? 0.5 : swing01(u, M.float.period);
      fig(name, x, y + M.float.lift * (0.5 - k) - hop, { s: size });
    } else if (kind === 'ziehen') {
      const k = reduced ? 0.5 : swing01(u, M.cloud.period);
      fig(name, x + M.cloud.way * (k - 0.5), y - M.cloud.lift * k, { s: size });
    } else if (!reduced) {
      const v = wrap(u / M.glint.period, 1);
      fig(name, x, y, {
        s: size * track(v, [[0, 0.4], [0.7, 0.4], [0.8, 1.2], [0.9, 0.8], [1, 0.4]]),
        alpha: track(v, [[0, 0], [0.7, 0], [0.8, 1], [0.9, 0.4], [1, 0]]),
      });
    }
  });
  POS.lampen.forEach(([x, y], i) => {
    const k = reduced ? 1 : lerp(M.lamp.alpha[0], M.lamp.alpha[1], swing01(tt + i * 0.3, M.lamp.period));
    for (const [r, color, alpha] of M.lamp.glows) out.push(['dot', x, y, r, color, alpha * k]);
  });

  // Staub und Kiesel vom Tor
  if (knocking) {
    POS.staubfall.forEach(([x, y], i) => {
      const u = (age - i * M.debris.delay) / M.debris.duration;
      if (u >= 0 && u < 1) fig('staubwolke', x - 16 * u, y + 10 + 34 * u, { s: 1.5, alpha: track(u, [[0, 0], [0.12, 1], [1, 0]]) });
      for (const [ox, oy, size, lag] of [[-8, 18, 1.6, 0.09], [12, 8, 1.2, 0.14]]) {
        const v = (age - i * lag) / M.debris.stone;
        if (v < 0 || v >= 1) continue;
        fig('kiesel', x + ox + track(v, [[0, 0], [0.7, -20], [0.82, -26], [1, -30]]), y + oy + track(v, [[0, 0], [0.7, 66], [0.82, 56], [1, 68]]),
          { s: size, alpha: track(v, [[0, 0], [0.08, 1], [0.7, 1], [1, 0]]) });
      }
    });
  } else if (!reduced && M.tremble.shift[riegel]) {
    const u = wrap(tt / M.tremble.period, 1);
    M.tremble.dust.forEach((j) => {
      const [x, y] = POS.staubfall[j];
      if (u < 0.35) fig('staubwolke', x - 8 * (u / 0.35), y + 6 + 16 * (u / 0.35), { s: 0.7, alpha: track(u, [[0, 0], [0.06, 0.85], [0.35, 0]]) });
      if (u < 0.34) fig('kiesel', x + 6 - 7 * (u / 0.34), y + 14 + 44 * Math.min(1, u / 0.28), { s: 1.1, alpha: track(u, [[0, 0], [0.04, 1], [0.28, 1], [0.34, 0]]) });
    });
  }

  // Giebelscheibe: bereit = Ring mit Stern, sonst dunkle Scheibe, deren Ring sich füllt
  const [sx, sy] = POS.schlussstein;
  if (charge >= 1) {
    const k = reduced ? 1 : swing01(tt, M.ready.period);
    const o = reduced ? {} : { s: lerp(M.ready.scale[0], M.ready.scale[1], k), alpha: lerp(M.ready.alpha[0], M.ready.alpha[1], k) };
    fig('bereit-ring', sx, sy, o);
    fig('klopfstern', sx, sy, o);
  } else out.push(['load', sx, sy, clamp01(charge)]);
  return out;
}

// Goldkiesel im Feld, die die Welle anhebt (einmal berechnet)
let spots = null;
export function pebbleSpots() {
  if (spots) return spots;
  const q = mulberry32(21);
  return (spots = Array.from({ length: M.pebbles.count }, () => [70 + q() * 760, 70 + q() * 520]));
}

// Über Türmen und Gegnern: Goldstaub, Druckwelle und hüpfende Kiesel
export function orogasOverParts(view, t, { reduced = false, compact = false } = {}) {
  const { out, fig } = collect();
  if (reduced) return out;
  const G = M.motes;
  POS.goldstaub.forEach(([x, y, r, delay], i) => {
    if (compact && i % 2) return;
    const u = wrap((t - delay) / G.life, 1);
    out.push(['dot', x + G.drift[0] * u, y + G.drift[1] * u, r, G.color, track(u, [[0, 0], [0.3, 0.9], [0.7, 0.6], [1, 0]]), G.edge]);
  });
  const { age, reach } = view;
  if (age < KNOCK.travel + M.wave.fade) {
    // dieselbe Front wie in der Spiel-Logik (knockStep)
    out.push(['wave', reach * Math.min(1, age / KNOCK.travel), 1 - clamp01((age - KNOCK.travel) / M.wave.fade)]);
  }
  if (age < KNOCK.travel + M.pebbles.duration) {
    const [gx, gy] = M.gate;
    for (const [x, y] of pebbleSpots()) {
      const d = Math.hypot(x - gx, y - gy);
      const u = (age - (d / reach) * KNOCK.travel) / M.pebbles.duration;
      if (d <= reach && u > 0 && u < 1) fig('kiesel', x, y - M.pebbles.hop * Math.sin(Math.PI * u), { s: M.pebbles.scale, alpha: track(u, [[0, 0], [0.1, 1], [0.8, 1], [1, 0]]) });
    }
  }
  return out;
}

// Breite, weiche Druckwelle in Bögen ums Tor: mehrere Längen übereinander, damit die Enden auslaufen
function drawWave(ctx, radius, alpha) {
  const [gx, gy] = M.gate, W = M.wave;
  ctx.save();
  ctx.lineCap = 'round';
  for (const span of W.spans) {
    const half = rad(W.half * span);
    for (const [offset, width, color, a] of W.bands) {
      const r = radius + offset;
      if (r <= 0) continue;
      ctx.strokeStyle = withAlpha(color, a * alpha);
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(gx, gy, r, Math.PI - half, Math.PI + half);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function draw(ctx, part, shown) {
  if (part[0] === 'fig') {
    const [, name, x, y, o] = part;
    set.draw(ctx, name, x, y, o, shown);
  } else if (part[0] === 'dot') {
    const [, x, y, r, color, alpha, edge] = part;
    if (!(alpha > 0) || !shown(x, r)) return;
    ctx.fillStyle = withAlpha(color, alpha);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TWO_PI);
    ctx.fill();
    if (!edge) return;
    ctx.strokeStyle = withAlpha(edge, alpha);
    ctx.lineWidth = M.motes.edgeWidth;
    ctx.stroke();
  } else if (part[0] === 'load') {
    const [, x, y, share] = part, L = M.load;
    if (!shown(x, L.radius + L.width)) return;
    ctx.fillStyle = withAlpha(...L.back);
    ctx.beginPath();
    ctx.arc(x, y, L.radius, 0, TWO_PI);
    ctx.fill();
    ctx.strokeStyle = L.color;
    ctx.lineWidth = L.width;
    ctx.beginPath();
    ctx.arc(x, y, L.radius, -Math.PI / 2, -Math.PI / 2 + TWO_PI * share);
    ctx.stroke();
  } else {
    drawWave(ctx, part[1], part[2]); // die Welle reicht vom Tor übers Feld; im Rand zeigt nur die Canvas-Ebene sie
  }
}

// actors: { t, airs, reduced, compact, busy, knockAge } = Wolkenhirten über den Teilen
function paint(ctx, parts, side = false, actors = null) {
  set.setResolution(ctx);
  const shown = shownIn(side);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const part of parts) draw(ctx, part, shown);
  for (const air of actors?.airs ?? []) folk.draw(ctx, actors.t, { ...actors, air }, shown);
  ctx.restore();
}

// side: nur die Seitenzonen breiter Fenster
export function drawOrogasMotion(ctx, state, t, reduced = false, compact = false, side = false) {
  if (!state.knock) return;
  const view = orogasView(state);
  paint(ctx, orogasParts(view, t, { reduced, compact }), side,
    { t, airs: side ? [false, true] : [false], reduced, compact, busy: state.waveActive, knockAge: view.age });
}

export function drawOrogasOver(ctx, state, t, reduced = false, compact = false) {
  if (!state.knock) return;
  const view = orogasView(state);
  paint(ctx, orogasOverParts(view, t, { reduced, compact }), false,
    { t, airs: [true], reduced, compact, busy: state.waveActive, knockAge: view.age });
}

// Vorschaubild: verriegeltes Tor in Ruhe
export function drawOrogasStill(ctx) {
  paint(ctx, orogasParts({ riegel: KNOCK.riegel, charge: 1, age: Infinity, reach: 0 }, 0, { reduced: true }), false,
    { t: 0, airs: [false, true], reduced: true });
}

// ---------- Stolpernde Gegner ----------
// Neigung (rad) und Hüpfer (Figur-px) zu Beginn des Stolperns; kurze Stolperer (Bosse) taumeln entsprechend schneller
export function stumblePose(e, time, reduced = false) {
  const u = (time - e.stumbleAt) / Math.min(M.stumble.duration, e.stumbleUntil - e.stumbleAt);
  if (reduced || !(u >= 0 && u < 1)) return { tilt: 0, hop: 0 };
  const { tilt, hop } = M.stumble;
  return { tilt: rad(track(u, [[0, 0], [0.2, -tilt], [0.45, tilt], [0.7, -10], [1, 0]])), hop: track(u, [[0, 0], [0.2, hop], [0.45, 0], [0.7, 3], [1, 0]]) };
}

// Sternchen über dem Lebensbalken (bar = [x, y, w]), solange der Gegner stolpert; raised: über den Eigenschafts-Zeichen
export function drawStumbleStars(ctx, e, [x, y, w], time, reduced = false, raised = false) {
  set.setResolution(ctx);
  const wobble = reduced ? 0 : Math.sin(TWO_PI * 2 * time + (e.id || 0));
  set.draw(ctx, 'taumel', x + w / 2 + 2 * wobble, y - M.stumble.starLift * (raised ? 2 : 1), { rot: rad(8 * wobble) }, () => true);
}
