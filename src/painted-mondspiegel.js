// Der Mondspiegel (Akt III, B-399; Bauvorlage docs/design/export/mondspiegel/r2/ und r3/): Zuschauer, Mondstrahl, Lichtwelle über
// die Ränge, Story-Bilder im Spiegel und Stimmung über der gemalten Szene. Nur Zeichnen, der Spielstand wird nur gelesen.
// Koordinaten: Rahmen-px; ctx steht beim Aufruf im Feld (0,0 = Feldecke). Zeiten und Deckkraft aus motion.json.
import { FRAME_MARGIN, TILE } from './config.js';
import { buildPath, pointAt } from './path.js';
import { withAlpha, drawElements } from './svg-figure.js';
import { figureSet, shownIn, TWO_PI, lerp, clamp01, wrap, swing01, track } from './figure-sprites.js';
import { createActors, marked, MARKED_FADE } from './actors.js';
import mirrorMap, { MIRROR, WATCHERS, beamPolar, beamAge, inCone, inBeam, watcherAt } from './maps/mondspiegel.js';
import { MONDSPIEGEL_SCENE, MONDSPIEGEL_FIGURES, MONDSPIEGEL_POSITIONS as POS } from './scenes/mondspiegel-scene.js';

export const MOTION = {
  sprite: { step: 0.5, max: 3 },
  statue: 1.08,
  beam: {
    color: '#dcfff4', outer: '#8fe6d6', dust: '#ffffff',
    layers: [[1.45, 0.07], [1.15, 0.085], [0.9, 0.095], [0.66, 0.1], [0.44, 0.115], [0.22, 0.15]], // [Breite, Deckkraft]
    spot: { rx: 62, ry: 50, alpha: 0.34, rings: 7 },
    motes: { count: 40, speed: 30, r: [0.8, 2.4], alpha: [0.35, 0.95] },
    breathe: 4,
  },
  swing: { width: 0.5, alpha: 0.7, wakeBefore: 0.3 },
  wave: { duration: 0.9, delay: 0.11, rows: 8 },
  rise: { duration: 1.6, lift: 18 },
  flare: { duration: 1.4 },
  vision: { in: 0.7, total: 4.5, out: 1.2, period: 2.6 },
  load: { radius: 33, width: 4.5, color: '#ffe6a6', track: '#1c3a52', trackWidth: 6 },
  // Lichtfleck: Kante, Füllung und beleuchtete Wegstücke; preview = Vorschau unter Maus oder Tastatur
  zone: { fill: '#fff6c8', fillAlpha: 0.16, edge: '#fff3b0', edgeWidth: 3, ink: '#2b1a10', inkWidth: 6, path: 30, pathAlpha: 0.42, dash: [10, 8] },
  // Schleier (Farbe und Deckkraft der Figur), Dunst dahinter, Aufblitzen beim Eintritt ins Licht
  // fog: schwarze Nebelwolke um verschleierte Gegner (Mensch 25.12.: Schatten sichtbarer); n = Ballen, orbit = Weite
  smog: { color: '6,4,18', back: { n: 7, r: 20, orbit: 19, alpha: 0.78 }, front: { n: 3, r: 13, orbit: 16, alpha: 0.4 } },
  veil: { tint: '#2a1a5c', mix: 0.82, alpha: 0.78, smoke: '#8f74e6', smokeAlpha: 0.4, rim: '#d9ccff', flash: 0.4, flashColor: '#fffbe0' },
  pill: { w: 84, h: 26, dy: -12, font: 17, text: 'Antippen' },
  sign: { y: 582, w: 640, font: 18, line: 22, back: '#111f34', edge: '#ffe6a6', ink: '#fff6e0' },
  ring: { period: 2.2, scale: [0.92, 1.06] },
  star: 3.2, glint: 2.6, moon: 5, flame: 0.7, steam: { period: 4.5, lift: 26 }, ripple: 2.8, fog: { period: 16, way: 44 },
  moth: 3.4, smoke: { period: 4, lift: 54 }, comet: { every: 11, duration: 0.9, way: [150, 58] }, navel: 3.6,
  trail: { per: 6, period: 7, r: 1.8, color: '#fff6c8' },
};
const M = MOTION;
// Glitzerbahnen vom Sternbild zu den Zuschauern [Stern, Stützpunkt, Ende]
const TRAILS = [[[118, 62], [66, 200], [78, 370]], [[232, 24], [206, 48], [176, 66]], [[392, 38], [428, 80], [448, 122]], [[604, 20], [690, 36], [726, 62]], [[748, 46], [872, 180], [818, 372]]];

export const RULE = ['Gegner im Schatten sind verschleiert: Nur im Mondlicht treffen Eure Türme voll.', 'Tippt eine Steinfigur an, um den Strahl zu lenken.'];
export const HINT = ['Nur im Mondlicht treffen Eure Türme voll. Steinfigur antippen lenkt den Strahl.'];

const set = figureSet(MONDSPIEGEL_FIGURES, M.sprite);
export const mondspiegelFigures = set.figures;
const folk = createActors(set, marked(POS.leben), { fade: MARKED_FADE }); // das Quellenvolk bei Fackeln
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);

// Wo steht der Strahl? age = s seit dem Schwenk (Infinity ohne), arrived = s seit der Ankunft (negativ: schwenkt noch)
export function mirrorView(state, reduced = false) {
  const { ziel, von } = state.ext;
  const real = beamAge(state);
  const age = reduced && real < Infinity ? real + MIRROR.swing : real; // ohne Bewegung springt der Strahl
  const swinging = age < MIRROR.swing;
  const k = ease(clamp01(age / MIRROR.swing));
  const a = beamPolar(von), b = beamPolar(ziel);
  return {
    ziel, age: real, swinging,
    arrived: age - MIRROR.swing,
    charge: clamp01(real / MIRROR.charge),
    angle: lerp(a.angle, b.angle, k),
    length: lerp(a.length, b.length, k),
    end: lerp(WATCHERS[von].end, WATCHERS[ziel].end, k) * (swinging ? M.swing.width : 1),
  };
}

// Beleuchtete Fläche auf Zuschauer i (Rahmen-px), genau wie inCone: [x, y] ringsum
export function zoneOf(i) {
  const { angle, length } = beamPolar(i);
  const [ox, oy] = MIRROR.origin;
  const ux = Math.cos(angle), uy = Math.sin(angle);
  const far = length + MIRROR.past;
  const half = (d) => MIRROR.start + ((WATCHERS[i].end - MIRROR.start) * d) / length + MIRROR.margin;
  const pt = (d, w) => [ox + ux * d - uy * w, oy + uy * d + ux * w];
  return [pt(MIRROR.near, half(MIRROR.near)), pt(far, half(far)), pt(far, -half(far)), pt(MIRROR.near, -half(MIRROR.near))];
}

// Wegstücke im Licht von Zuschauer i (Rahmen-px), einmal berechnet
const stretches = [];
export function litPath(i) {
  if (stretches[i]) return stretches[i];
  const path = buildPath(mirrorMap.map.waypoints, TILE);
  const out = [];
  let run = null;
  for (let d = 0; d <= path.length; d += 4) {
    const p = pointAt(path, d);
    if (!inCone(i, p.x, p.y)) { run = null; continue; }
    if (!run) out.push((run = []));
    run.push([p.x + FRAME_MARGIN, p.y + FRAME_MARGIN]);
  }
  return (stretches[i] = out);
}

// Teile: ['fig', name, x, y, o], ['dot', x, y, r, Farbe, alpha], ['beam', view, alpha], ['oval', x, y, rx, ry, Farbe, alpha, Linie], ['smog', x, y, r, alpha],
// ['load', Anteil], ['zone', Zuschauer, alpha, Vorschau], ['pill', x, y, Text, alpha], ['sign', Zeilen], ['folk', t, Optionen]
function collect() {
  const out = [];
  return { out, fig: (name, x, y, o = {}) => out.push(['fig', name, x, y, o]) };
}

// Ballen kreisen und atmen um den Gegner
function fogAround(out, F, e, i, t) {
  const x = e.x + FRAME_MARGIN, y = e.y + FRAME_MARGIN - 4;
  for (let j = 0; j < F.n; j++) {
    const a = (j / F.n) * Math.PI * 2 + t * (j % 2 ? 0.9 : -0.7) + i * 1.7;
    const r = F.r * (1 + 0.18 * Math.sin(t * 2.3 + j * 2 + i));
    out.push(['smog', x + Math.cos(a) * F.orbit, y + Math.sin(a) * F.orbit * 0.6, r, F.alpha]);
  }
}

// Unter Türmen und Gegnern: Lichtwelle, Zuschauer, Strahl, Sternflamme, Dinge am Boden
export function mirrorBelow(view, t, { reduced = false, compact = false, veiled = [], aim = -1, rule = HINT, busy = false } = {}) {
  const { out, fig } = collect();
  const tt = reduced ? 0 : t;
  const { ziel, arrived, swinging, charge } = view;

  if (!reduced) {
    for (let k = 0; k < M.wave.rows; k++) {
      const q = (arrived - k * M.wave.delay) / M.wave.duration;
      if (q > 0 && q < 1) fig(`welle-${k}`, 0, 0, { alpha: Math.sin(q * Math.PI) * (1 - k * 0.07) });
    }
  }

  WATCHERS.forEach(({ foot: [x, y] }, i) => {
    const awake = i === ziel && arrived >= -M.swing.wakeBefore;
    if (i !== ziel && charge >= 1) {
      const k = reduced ? 1 : swing01(tt, M.ring.period);
      fig('ring', x, y, { s: M.statue * lerp(M.ring.scale[0], M.ring.scale[1], k), alpha: lerp(0.6, 1, k) });
    }
    fig(`zuschauer-${i + 1}${awake ? '-wach' : ''}`, x, y, { s: M.statue });
  });

  // Flammen, Dampf, Quellringe, Motten, Zeltrauch, Nabelstein
  POS.flamme.forEach(([x, y, k], i) => {
    const u = reduced ? 0.5 : swing01(tt + i * 0.23, M.flame);
    fig('flamme', x, y, { sx: k * lerp(1, 0.94, u), sy: k * lerp(0.9, 1.14, u) });
  });
  if (!reduced) {
    for (let i = 0; i < 3; i++) {
      const u = wrap((tt + i * 1.5) / M.steam.period, 1);
      fig('dampf', POS.dampf[0][0] + 6 * u, POS.dampf[0][1] + 4 - (M.steam.lift + 4) * u, { alpha: track(u, [[0, 0], [0.3, 1], [1, 0]]) });
    }
    POS.kringel.forEach(([x, y], i) => {
      const u = wrap((tt + i * 1.4) / M.ripple, 1);
      fig('kringel', x, y, { s: lerp(0.3, 1.5, u), alpha: 0.9 * (1 - u) });
    });
    for (let i = 0; i < 4; i++) {
      const u = wrap((tt + i) / M.smoke.period, 1);
      fig('rauch', POS.rauch[0][0] + 14 * u, POS.rauch[0][1] - 14 - M.smoke.lift * u, { alpha: track(u, [[0, 0], [0.2, 1], [1, 0]]) });
    }
    for (let i = 0; i < 3; i++) {
      const u = wrap((tt + i * 1.2) / M.navel, 1);
      fig('nabelring', POS.nabel[0], POS.nabel[1], { s: lerp(0.6, 1.25, u), alpha: 0.9 * (1 - u), pivot: [0, 30] });
    }
  }
  POS.motte.forEach(([x, y], i) => {
    const a = (TWO_PI * (tt + i * 0.9)) / M.moth;
    fig('motte', x + (reduced ? 0 : 18 * Math.cos(a)), y + (reduced ? 0 : 9 * Math.sin(a)));
  });

  out.push(['folk', t, { air: false, reduced, compact, busy }]); // unter Strahl, Lichtfleck und Schildern

  // Strahl: weich, keine Randlinien
  const alpha = (swinging ? M.swing.alpha : 1) * (0.94 + 0.06 * Math.sin((tt * TWO_PI) / M.beam.breathe));
  out.push(['beam', view, alpha]);
  const [ox, oy] = MIRROR.origin;
  const ux = Math.cos(view.angle), uy = Math.sin(view.angle);
  const spot = M.beam.spot;
  for (let j = 0; j < spot.rings; j++) {
    const k = 1 - j * 0.12;
    out.push(['oval', ox + ux * view.length, oy + uy * view.length, spot.rx * k, spot.ry * k, M.beam.outer, (spot.alpha / spot.rings) * 1.3 * alpha]);
  }
  const P = M.beam.motes;
  for (let i = 0; i < P.count; i += compact ? 2 : 1) {
    const q = wrap(i * 0.618 + (tt * P.speed) / view.length, 1);
    const along = 26 + q * (view.length - 20);
    const side = (MIRROR.start + (view.end - MIRROR.start) * q) * (((i * 0.377) % 1) * 1.9 - 0.95);
    const shine = lerp(P.alpha[0], P.alpha[1], (i * 0.53) % 1) * Math.min(1, Math.sin(q * Math.PI) * 2);
    out.push(['dot', ox + ux * along - uy * side, oy + uy * along + ux * side, lerp(P.r[0], P.r[1], (i * 0.271) % 1), M.beam.dust, shine]);
  }

  // Lichtfleck mit Kante (ab Wirkung), dazu die Vorschau des angezielten Zuschauers
  if (!swinging || arrived >= -MIRROR.swing * (1 - MIRROR.actsFrom)) out.push(['zone', ziel, 1, false]);
  if (aim >= 0 && aim !== ziel) out.push(['zone', aim, 0.85, true]);

  // Stern über dem Zuschauer flammt auf, Licht steigt an ihm hoch
  if (arrived >= 0) {
    const fl = arrived / M.flare.duration;
    const [sx, sy] = POS.sternbild[ziel];
    const flaring = !reduced && fl < 1;
    fig('sternhell', sx, sy, { alpha: flaring ? Math.min(1, fl * 4) : 0.85, s: flaring ? 0.4 + Math.sin(fl * Math.PI) * 0.85 + fl * 0.4 : 0.8 });
    const up = arrived / M.rise.duration;
    if (!reduced && up < 1) {
      const [x, y] = POS.ziel[ziel];
      fig('aufgang', x, y - M.rise.lift * up, { alpha: Math.sin(up * Math.PI) });
    }
  }

  // Dunst hinter verschleierten Gegnern (veiled = Positionen in Spiel-px)
  veiled.forEach((e, i) => {
    fogAround(out, M.smog.back, e, i, tt);
  });
  out.push(['sign', rule]);
  return out;
}

// Über allem: Himmel (Mond, Sterne, Funkeln, Glitzerbahnen, Schnuppe, Nebel), Schein an Gegnern, Bild im Spiegel, Ladering
export function mirrorAbove(view, t, { reduced = false, compact = false, veiled = [], flashes = [], busy = false } = {}) {
  const { out, fig } = collect();
  const tt = reduced ? 0 : t;
  veiled.forEach((e, i) => fogAround(out, M.smog.front, e, i + 3, tt)); // dünne Schwaden davor
  // Aufblitzen: der Schleier fällt (u = 0..1)
  for (const { x, y, u } of flashes) {
    out.push(['oval', x + FRAME_MARGIN, y + FRAME_MARGIN - 6, 10 + 18 * u, 12 + 20 * u, M.veil.flashColor, 1 - u, 3]);
    if (u < 0.5) out.push(['oval', x + FRAME_MARGIN, y + FRAME_MARGIN - 6, 12, 16, M.veil.flashColor, 0.7 * (1 - 2 * u)]);
  }

  const moon = reduced ? 1 : swing01(tt, M.moon);
  fig('mondschein', POS.mond[0], POS.mond[1], { s: lerp(0.92, 1.08, moon), alpha: lerp(0.7, 1, moon) });
  POS.sternbild.forEach(([x, y], i) => {
    const k = reduced ? 1 : swing01(tt + i * 0.63, M.star);
    fig('stern', x, y, { s: 0.7 * lerp(0.7, 1.1, k), alpha: lerp(0.45, 1, k) });
  });
  POS.nebel.forEach(([x, y, size], i) => {
    const k = reduced ? 0.5 : swing01(tt + i * 3.1, M.fog.period);
    fig('nebel', x + M.fog.way * (2 * k - 1), y, { s: size, alpha: lerp(0.6, 1, k) });
  });
  if (!reduced) {
    POS.funkel.forEach(([x, y], i) => {
      if (compact && i % 2) return;
      const k = swing01(tt + i * 0.47, M.glint);
      fig('funkel', x, y, { s: [1, 0.7, 0.85][i % 3] * lerp(0.3, 1.1, k), alpha: k });
    });
    const T = M.trail;
    TRAILS.forEach(([p, q, r], j) => {
      for (let i = 0; i < T.per; i += compact ? 2 : 1) {
        const u = wrap((tt + (i * T.period) / T.per + j * 0.4) / T.period, 1);
        const at = (n) => (1 - u) ** 2 * p[n] + 2 * (1 - u) * u * q[n] + u * u * r[n];
        out.push(['dot', at(0), at(1), T.r, T.color, track(u, [[0, 0], [0.15, 0.95], [0.85, 0.9], [1, 0]])]);
      }
    });
    const C = M.comet;
    POS.schnuppe.forEach(([x, y], i) => {
      const u = wrap(tt + i * 5.5, C.every) / C.duration;
      if (u < 1) fig('schnuppe', x + C.way[0] * u, y + C.way[1] * u, { alpha: track(u, [[0, 0], [0.2, 1], [1, 0]]) });
    });
  }

  out.push(['folk', t, { air: true, reduced, compact, busy }]); // Glühwürmchen, Himmelslampen, Vögel

  const V = M.vision, seen = view.arrived;
  if (seen >= 0 && seen < V.total) {
    const s = 1.02 + 0.02 * Math.sin((tt * TWO_PI) / V.period);
    fig(`bild-${view.ziel + 1}`, POS.vision[0], POS.vision[1], { s, alpha: clamp01(Math.min(reduced ? 1 : seen / V.in, (V.total - seen) / V.out)) });
  }
  if (!view.swinging && view.charge < 1) out.push(['load', view.charge]);
  // Aufforderung an den antippbaren Zuschauern, solange der Spiegel geladen ist
  if (view.charge >= 1) {
    const k = reduced ? 1 : swing01(tt, M.ring.period);
    WATCHERS.forEach(({ foot: [x, y] }, i) => {
      if (i !== view.ziel) out.push(['pill', x, y + M.pill.dy - 4 * k, M.pill.text, 1]);
    });
  }
  return out;
}

// Der Strahl als Keule mit runder Spitze, Lage für Lage schmaler
function drawBeam(ctx, view, alpha) {
  const [ox, oy] = MIRROR.origin;
  const ux = Math.cos(view.angle), uy = Math.sin(view.angle);
  const pt = (d, w) => [ox + ux * d - uy * w, oy + uy * d + ux * w];
  M.beam.layers.forEach(([q, a], j) => {
    const w0 = MIRROR.start * q, w1 = view.end * q;
    const l = view.length + (1 - q) * 18, mid = w0 + (w1 - w0) * 0.45;
    ctx.fillStyle = withAlpha(j < 3 ? M.beam.outer : M.beam.color, a * alpha);
    ctx.beginPath();
    ctx.moveTo(...pt(20, w0));
    ctx.bezierCurveTo(...pt(l * 0.4, mid), ...pt(l * 0.75, w1), ...pt(l, w1));
    ctx.bezierCurveTo(...pt(l + 30 * q, w1), ...pt(l + 30 * q, -w1), ...pt(l, -w1));
    ctx.bezierCurveTo(...pt(l * 0.75, -w1), ...pt(l * 0.4, -mid), ...pt(20, -w0));
    ctx.quadraticCurveTo(...pt(8, 0), ...pt(20, w0));
    ctx.fill();
  });
}

function draw(ctx, part, shown) {
  const [kind] = part;
  if (kind === 'fig') {
    const [, name, x, y, o] = part;
    if (!name.startsWith('welle-')) return set.draw(ctx, name, x, y, o, shown);
    // die Lichtwelle ist feldgroß: direkt zeichnen statt je Reihe ein großes Bild zu halten (sie reicht auch in den Rand)
    ctx.save();
    ctx.globalAlpha *= o.alpha;
    drawElements(ctx, set.figures()[name].els);
    ctx.restore();
  } else if (kind === 'folk') {
    folk.draw(ctx, part[1], part[2], shown);
  } else if (kind === 'smog') {
    const [, x, y, r, alpha] = part;
    ctx.save();
    ctx.globalAlpha *= alpha;
    const fill = ctx.createRadialGradient(x, y, 0, x, y, r);
    fill.addColorStop(0, `rgba(${M.smog.color},1)`);
    fill.addColorStop(0.55, `rgba(${M.smog.color},0.7)`);
    fill.addColorStop(1, `rgba(${M.smog.color},0)`);
    ctx.fillStyle = fill;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
  } else if (kind === 'dot' || kind === 'oval') {
    const [, x, y, rx] = part;
    const [ry, color, alpha, line] = kind === 'dot' ? [rx, part[4], part[5]] : part.slice(4);
    if (!(alpha > 0) || !shown(x, rx)) return;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TWO_PI);
    if (line) {
      ctx.strokeStyle = withAlpha(color, alpha);
      ctx.lineWidth = line;
      ctx.stroke();
    } else {
      ctx.fillStyle = withAlpha(color, alpha);
      ctx.fill();
    }
  } else if (kind === 'beam') {
    if (shown === ALL) drawBeam(ctx, part[1], part[2]); // der Strahl bleibt im Feld
  } else if (kind === 'zone') {
    if (shown === ALL) drawZone(ctx, part[1], part[2], part[3]);
  } else if (kind === 'pill') {
    const [, x, y, text] = part, P = M.pill;
    if (!shown(x, P.w / 2)) return;
    plate(ctx, x, y, P.w, P.h);
    label(ctx, text, x, y, P.font);
  } else if (kind === 'sign') {
    const lines = part[1], S = M.sign, h = lines.length * S.line + 10;
    if (shown !== ALL) return;
    const y = S.y + (S.line * 2 + 10 - h) / 2;
    plate(ctx, 450, y, S.w, h);
    lines.forEach((text, i) => label(ctx, text, 450, y + (i - (lines.length - 1) / 2) * S.line, S.font));
  } else {
    const L = M.load, [x, y] = POS.spiegel;
    if (!shown(x, L.radius + L.width)) return;
    for (const [color, width, share] of [[L.track, L.trackWidth, 1], [L.color, L.width, part[1]]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(x, y, L.radius, -Math.PI / 2, -Math.PI / 2 + TWO_PI * share);
      ctx.stroke();
    }
  }
}

function trace(ctx, points, close) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (close) ctx.closePath();
}
function drawZone(ctx, i, alpha, preview) {
  const Z = M.zone;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (preview) ctx.setLineDash(Z.dash);
  const area = zoneOf(i);
  trace(ctx, area, true);
  if (!preview) {
    ctx.fillStyle = withAlpha(Z.fill, Z.fillAlpha * alpha);
    ctx.fill();
  }
  for (const stretch of litPath(i)) {
    trace(ctx, stretch);
    ctx.strokeStyle = withAlpha(Z.fill, Z.pathAlpha * alpha * (preview ? 0.7 : 1));
    ctx.lineWidth = Z.path;
    ctx.stroke();
  }
  trace(ctx, area, true);
  ctx.strokeStyle = withAlpha(Z.ink, 0.55 * alpha);
  ctx.lineWidth = Z.inkWidth;
  ctx.stroke();
  ctx.strokeStyle = withAlpha(Z.edge, alpha);
  ctx.lineWidth = Z.edgeWidth;
  ctx.stroke();
  ctx.restore();
}
// dunkles Schild mit hellem Rand und Schrift
function plate(ctx, x, y, w, h) {
  const S = M.sign, r = h / 2;
  ctx.beginPath();
  ctx.moveTo(x - w / 2 + r, y - r);
  ctx.lineTo(x + w / 2 - r, y - r);
  ctx.arc(x + w / 2 - r, y, r, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(x - w / 2 + r, y + r);
  ctx.arc(x - w / 2 + r, y, r, Math.PI / 2, 1.5 * Math.PI);
  ctx.closePath();
  ctx.fillStyle = withAlpha(S.back, 0.92);
  ctx.fill();
  ctx.strokeStyle = S.edge;
  ctx.lineWidth = 2;
  ctx.stroke();
}
function label(ctx, text, x, y, size) {
  ctx.font = `${size}px "Lilita One", "Trebuchet MS", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = M.sign.ink;
  ctx.fillText(text, x, y + 1);
}

const ALL = shownIn(false);
function paint(ctx, parts, side = false) {
  set.setResolution(ctx);
  const shown = side ? shownIn(true) : ALL;
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  for (const part of parts) draw(ctx, part, shown);
  ctx.restore();
}

// Was der Spielstand fürs Zeichnen hergibt: verschleierte Gegner, frisch enthüllte, angezielter Zuschauer, Text
export function sceneState(state, ui) {
  const enemies = (state.enemies ?? []).filter((e) => !e.hidden);
  const flashes = enemies
    .filter((e) => e.unveiledAt !== undefined && state.time - e.unveiledAt < M.veil.flash && inBeam(state, e))
    .map((e) => ({ x: e.x, y: e.y, u: (state.time - e.unveiledAt) / M.veil.flash }));
  return {
    veiled: enemies.filter((e) => !inBeam(state, e)),
    flashes,
    aim: ui?.hover ? watcherAt(ui.hover.col, ui.hover.row) : -1,
    rule: state.wave === 0 ? RULE : HINT,
    busy: !!state.waveActive,
  };
}
const parts = (build, state, view) => build(mirrorView(state, view.reduced), view.t, { ...view, ...sceneState(state, view.ui) });
const VEIL_LOOK = { tint: M.veil.tint, mix: M.veil.mix, alpha: M.veil.alpha };

export default {
  scene: MONDSPIEGEL_SCENE,
  // Aussehen verschleierter Gegner (render-enemies.js), im Licht null
  veil: (state, e) => (state.ext && !inBeam(state, e) ? VEIL_LOOK : null),
  // Vorschaubild: Strahl in Ruhe
  still: (ctx) => paint(ctx, [
    ...mirrorBelow(mirrorView({ time: 0, ext: { ziel: MIRROR.first, von: MIRROR.first, at: null } }, true), 0, { reduced: true }),
    ['folk', 0, { air: true, reduced: true }],
  ]),
  below: (ctx, state, view) => state.ext && paint(ctx, parts(mirrorBelow, state, view)),
  above: (ctx, state, view) => state.ext && paint(ctx, parts(mirrorAbove, state, view)),
  // Rand breiter Fenster: Lichtwelle, Nebel, Funkeln
  side: (ctx, state, view) => {
    if (!state.ext) return;
    paint(ctx, parts(mirrorBelow, state, view), true);
    paint(ctx, parts(mirrorAbove, state, view), true);
  },
};
