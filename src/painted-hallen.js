// Versunkene Hallen (Akt III, Karte 3, "Die Mondwache"; Bauvorlage docs/design/export/versunkene-hallen/v2/vorlagen/):
// Wächter mit den Götterschalen, Guss samt geflutetem Steg, Spiegelbecken, Nebel, Funken und Runenleuchten über der
// gemalten Szene (src/scenes/hallen-scene.js, die Szene selbst rastert painted-pirates.js). Nur Zeichnen, keine
// Spiel-Logik: die Schalen werden aus state.bowls nur gelesen. Ebenen von unten: Spiegel, Ringe, Wächter, Nebel, Runen,
// Stegwasser, Guss, Kleinteile, Funken; danach Türme und Gegner; darüber (drawHallsOver) Perlen, Bereit-Ring, Zeiger.
// Koordinaten: Rahmen-px; ctx steht beim Aufruf im Feld (0,0 = Feldecke). t = Uhr in s, der Guss läuft in Spielzeit.
import { TILE, FRAME_MARGIN, VIEW_WIDTH, MAPS, HALLS_MOTION as M } from './config.js';
import { parseFigure, drawElements } from './svg-figure.js';
import { pointAt, distanceAt } from './path.js';
import { HALLS_FIGURES, HALLS_POSITIONS as POS } from './scenes/hallen-scene.js';

const TWO_PI = 2 * Math.PI;
const lerp = (a, b, k) => a + (b - a) * k;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const wrap = (v, n) => ((v % n) + n) % n;
const wave = (t, period, phase = 0) => Math.sin((TWO_PI * t) / period + phase);
const swing01 = (t, period) => (1 - Math.cos((TWO_PI * t) / period)) / 2; // 0 -> 1 -> 0 je Periode
const SIDES = ['oben', 'unten']; // Reihenfolge wie MAPS.hallen.bowls

// ---------- Figuren ----------
let parsed = null;
export function hallsFigures() {
  return (parsed ??= Object.fromEntries(Object.entries(HALLS_FIGURES).map(([name, svg]) => {
    const [x, y, w, h] = /viewBox="([^"]+)"/.exec(svg)[1].split(' ').map(Number);
    return [name, { els: parseFigure(svg).all, box: [x, y, w, h] }];
  })));
}

// Jede Figur einmal in Bildschirmauflösung vorrendern und je Frame nur noch als Bild legen (Handy: viele Pfade je Frame
// wären zu teuer). res = Geräte-px je Canvas-Einheit (Stufen), ohne document (Node) wird direkt gezeichnet.
const sprites = new Map(); // name -> { canvas, res }
let res = 1;
function setResolution(ctx) {
  const m = ctx.getTransform?.();
  const k = m ? Math.hypot(m.a, m.b) : 1;
  res = Math.min(M.sprite.max, Math.max(1, Math.ceil(k / M.sprite.step) * M.sprite.step));
}
function spriteOf(name) {
  if (typeof document === 'undefined') return null;
  let sp = sprites.get(name);
  if (!sp || sp.res !== res) {
    const { els, box: [x, y, w, h] } = hallsFigures()[name];
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(w * res);
    canvas.height = Math.ceil(h * res);
    const c = canvas.getContext('2d');
    c.scale(res, res);
    c.translate(-x, -y);
    drawElements(c, els);
    sprites.set(name, (sp = { canvas, res }));
  }
  return sp;
}

// Figur an (x, y) Rahmen-px; o: s bzw. sx/sy (Maßstab), rot (rad), alpha
function put(ctx, name, x, y, o = {}) {
  const { s = 1, sx = s, sy = s, rot = 0, alpha = 1 } = o;
  if (!(alpha > 0)) return;
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
  if (alpha < 1) ctx.globalAlpha *= alpha;
  const sp = spriteOf(name);
  if (sp) {
    const [bx, by] = hallsFigures()[name].box;
    ctx.drawImage(sp.canvas, bx, by, sp.canvas.width / sp.res, sp.canvas.height / sp.res);
  } else drawElements(ctx, hallsFigures()[name].els);
  ctx.restore();
}

// ---------- Merker je Schale (nur fürs Zeichnen): Beginn des Gusses (Nachlauf) und Aufwachen der Augen ----------
const memory = new WeakMap(); // bowl -> { pour, start, empty, wakeAt }
export function bowlMemory(bowl, time) {
  let m = memory.get(bowl);
  if (!m) memory.set(bowl, (m = { pour: null, start: null, empty: false, wakeAt: null }));
  if (bowl.pour && m.pour !== bowl.pour) { m.pour = bowl.pour; m.start = time - bowl.pour.t; }
  if (bowl.charge < 1) { m.empty = true; m.wakeAt = null; } else if (m.empty) { m.empty = false; m.wakeAt = time; }
  const age = m.start === null ? null : time - m.start;
  return {
    age: age !== null && age >= 0 && age < M.tip.hold + M.wet.after + M.jet.end ? age : null,
    wake: bowl.charge < 1 ? 0 : m.wakeAt === null ? 1 : clamp01((time - m.wakeAt) / M.wake),
  };
}

// Aussehen einer Schale zum Füllstand: Augen offen, Größe und Höhe des Wassers, Zahl leuchtender Perlen
export function hallsBowlLook(charge) {
  const W = M.water, c = clamp01(charge);
  return {
    open: c >= 1,
    waterScale: c > 0 ? lerp(W.scale[0], W.scale[1], c) * W.figureScale : 0,
    waterDy: (W.base - W.rise * c) * W.lift,
    pearls: Math.floor(c * M.pearls + 1e-9),
  };
}

// ---------- Wächter ----------
// Kippen 0..1 zum Alter age des Gusses (hin, halten, zurück)
export function tipAmount(age) {
  const T = M.tip;
  if (age === null || age >= T.hold + T.back) return 0;
  return age < T.hold ? clamp01(age / T.grow) : 1 - (age - T.hold) / T.back;
}
function drawGuard(ctx, i, { charge, wake, age }, t, reduced) {
  const side = SIDES[i], top = i === 0;
  const W = M.waechter;
  const dy = reduced ? 0 : W.dy * swing01(t + i * W.offset, W.period);
  const tip = reduced ? 0 : tipAmount(age);
  const [, hx, hy] = POS.kopf[i], [, bx, by] = POS.schalen[i];
  const look = hallsBowlLook(charge);
  const head = () => {
    if (wake < 1) put(ctx, `kopf-${side}`, hx, hy + dy);
    put(ctx, `kopf-${side}-wach`, hx, hy + dy, { alpha: wake });
  };
  const arms = () => put(ctx, `arme-${side}`, 0, dy + (top ? 1 : -1) * M.tip.arms * tip);
  if (top) { head(); arms(); } else { arms(); head(); }
  if (tip > 0 && age < M.tip.hold) { put(ctx, `schale-${side}-kipp`, bx, by + dy); return; }
  put(ctx, `schale-${side}`, bx, by + dy);
  if (look.waterScale) {
    const ripple = reduced ? 0 : M.water.ripple * wave(t, 1.6, i);
    put(ctx, 'schale-wasser', bx, by + dy + look.waterDy + ripple, { s: look.waterScale });
  }
  put(ctx, `schale-${side}-vorn`, bx, by + dy);
}

// ---------- Wasser auf dem Steg ----------
// Linie entlang des Wegs zwischen zwei Wegstrecken (px); ctx im Feld
export function strokeStretch(ctx, path, from, to) {
  ctx.beginPath();
  const start = pointAt(path, from);
  ctx.moveTo(start.x, start.y);
  for (const s of path.segments) if (s.start > from && s.start < to) ctx.lineTo(s.a.x, s.a.y);
  const end = pointAt(path, to);
  ctx.lineTo(end.x, end.y);
  ctx.stroke();
}
function aimDist(state, i) {
  const mid = (n) => (n + 0.5) * TILE;
  const def = MAPS[state.mapId].bowls[i], bowl = state.bowls[i];
  return distanceAt(state.paths[bowl.lane], mid(def.aim[0]), mid(def.aim[1])) ?? (bowl.from + bowl.to) / 2;
}
// Nasses Stück zum Alter age: [von, bis] des vollen Wassers, film = dünner Film vom Treffpunkt zum Zusammenfluss
export function wetStretch(bowl, aim, age, reduced = false) {
  const W = M.wet, duration = M.jet.end;
  if (age === null) return null;
  if (reduced) return age < M.stillPour ? { from: bowl.from, to: bowl.to, alpha: 1, width: 1, film: null } : null;
  if (age >= duration + W.after) return null;
  if (age >= duration) {
    const u = (age - duration) / W.after;
    return { from: bowl.from, to: bowl.to, alpha: 1 - u, width: lerp(W.afterWidth[0], W.afterWidth[1], u) / W.afterWidth[0], film: null };
  }
  const front = bowl.pour ? bowl.pour.front : bowl.from;
  return {
    from: age < W.from ? null : front, to: bowl.to, alpha: 1, width: 1,
    film: age < W.from + W.film ? [aim, lerp(aim, bowl.to, clamp01(age / W.film))] : null,
  };
}
function drawWet(ctx, state, i, age, reduced) {
  const bowl = state.bowls[i], path = state.paths[bowl.lane], aim = aimDist(state, i);
  const stretch = wetStretch(bowl, aim, age, reduced);
  if (!stretch) return;
  const W = M.wet;
  const layer = ([color, width, alpha], from, to, widthScale = 1) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width * widthScale;
    ctx.globalAlpha = alpha * stretch.alpha;
    strokeStretch(ctx, path, from, to);
  };
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (stretch.film) layer(W.layers.at(-1), stretch.film[0], stretch.film[1]);
  if (stretch.from !== null) {
    for (const l of W.layers) layer(l, stretch.from, stretch.to, stretch.width);
    // Glanzstriche fließen von der Einschlagstelle weg
    const G = W.glint, flow = reduced ? 0 : G.speed * age;
    ctx.strokeStyle = G.color;
    ctx.lineWidth = G.width;
    ctx.globalAlpha = 0.85 * stretch.alpha;
    ctx.setLineDash?.(G.dash);
    ctx.lineDashOffset = -flow;
    strokeStretch(ctx, path, Math.max(aim, stretch.from), stretch.to);
    if (stretch.from < aim) { ctx.lineDashOffset = flow; strokeStretch(ctx, path, stretch.from, aim); }
    ctx.setLineDash?.([]);
  }
  ctx.restore();
  // Kamm an der Spül-Front, Laufrichtung zur Gabelung
  if (!reduced && bowl.pour && stretch.from !== null && age < M.jet.end) {
    const C = M.crest, front = bowl.pour.front;
    const p = pointAt(path, front), a = pointAt(path, front + 4), b = pointAt(path, front - 4);
    put(ctx, 'schwall', p.x, p.y, { rot: Math.atan2(b.y - a.y, b.x - a.x), sy: lerp(C.scaleY[0], C.scaleY[1], swing01(age, C.period)) });
  }
}

// Strahl vom Ausguss zur Stegmitte: wächst, speist, reißt ab (ctx in Rahmen-px)
function drawJet(ctx, i, age, reduced) {
  const J = M.jet, side = SIDES[i];
  if (reduced || age === null || age >= J.end) return;
  const [ox, oy] = J[side].origin, [, ty] = J[side].target;
  const grow = clamp01(age / J.grow), tear = clamp01((age - J.hold) / (J.end - J.hold)), dir = Math.sign(ty - oy);
  ctx.save();
  if (tear > 0) {
    const y0 = lerp(oy, ty, tear), y1 = ty + dir * 40;
    ctx.beginPath();
    ctx.rect(ox - 50, Math.min(y0, y1), 100, Math.abs(y1 - y0));
    ctx.clip();
    ctx.globalAlpha *= 1 - tear;
  }
  put(ctx, `guss-${side}`, ox, oy, { sx: 1, sy: grow });
  const end = lerp(oy, ty, grow);
  ctx.strokeStyle = J.color;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.setLineDash?.(J.dash);
  ctx.lineDashOffset = -J.speed * age;
  for (const dx of [-6, 7]) { ctx.beginPath(); ctx.moveTo(ox + dx, oy); ctx.lineTo(ox + dx * 1.6, end); ctx.stroke(); }
  ctx.setLineDash?.([]);
  if (grow >= 1) { // Aufprall: Schaumkreise pulsen
    const k = lerp(J.foamScale[0], J.foamScale[1], swing01(age, J.foamPeriod));
    ctx.fillStyle = J.color;
    for (const [dx, r] of [[-22, 6], [-8, 9], [9, 8], [23, 5]]) {
      ctx.beginPath();
      ctx.arc(ox + dx * k, ty + dir * 4, r * k, 0, TWO_PI);
      ctx.fill();
    }
  }
  ctx.restore();
}

// ---------- Mystik ----------
function drawMirror(ctx, t, pourAge, reduced) {
  const R = M.mirror;
  if (reduced) { put(ctx, 'spiegel', 0, 0); return; }
  const broken = pourAge !== null && pourAge < R.broken.decay ? 1 - pourAge / R.broken.decay : 0;
  for (let i = 0; i < R.strips; i++) {
    const dx = R.rest.a * wave(t, R.rest.p, i * R.phase) + (broken ? (R.broken.a - R.rest.a) * broken * wave(pourAge, R.broken.p, i * R.phase) : 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(R.x[0], R.top + i * R.strip, R.x[1], R.strip);
    ctx.clip();
    put(ctx, 'spiegel', dx, 0);
    ctx.restore();
  }
}
function drawRipples(ctx, t, shown) {
  const R = M.ripple;
  POS.ring.forEach(([name, x, y], i) => {
    if (!shown(x, 50)) return;
    const u = wrap(t / R.period + i * R.offset, 1);
    put(ctx, name, x, y, { s: lerp(R.scale[0], R.scale[1], u), alpha: R.alpha * (1 - u) });
  });
}
function drawFog(ctx, t, reduced, compact, shown) {
  const F = M.fog;
  POS.nebel.slice(0, compact ? F.compact : undefined).forEach(([name, x, y], i) => {
    if (!shown(x, 190)) return;
    const phase = i * F.offset;
    const dx = reduced ? 0 : F.dx * wave(t, F.period[name], phase);
    const dy = reduced ? 0 : F.dy * wave(t, F.period[name] * 0.6, phase);
    const alpha = reduced ? 1 : lerp(F.alpha[0], F.alpha[1], swing01(t + phase, F.breathe));
    put(ctx, name, x + dx, y + dy, { alpha });
  });
}
function drawRunes(ctx, t, reduced, pourAge, shown) {
  const R = M.rune;
  const lit = !reduced && pourAge !== null && pourAge < R.pour;
  POS.rune.forEach(([name, x, y, s], i) => {
    if (!shown(x, 20)) return;
    const alpha = lit ? 1 : reduced ? R.still : lerp(R.alpha[0], R.alpha[1], swing01(t + i * R.offset, R.period));
    put(ctx, name, x, y, { s, alpha });
  });
}
// Geist auf dem leeren Thron, Flammen, Feuer, Schimmer, Glanz, Irrfunken, Fälle, Augen des Schläfers
function drawBits(ctx, t, reduced, shown) {
  const tt = reduced ? 0 : t;
  const each = (list, fn) => list.forEach((p, i) => { const [name, x, y] = p; if (shown(x, 40)) fn(name, x, y, i); });
  const G = M.ghost;
  each(POS.geist, (n, x, y) => {
    const k = reduced ? 1 : swing01(tt, G.period);
    put(ctx, n, x, y + G.dy * (reduced ? 0 : k), { alpha: lerp(G.alpha[0], G.alpha[1], k) });
  });
  each(POS.flamme, (n, x, y, i) => put(ctx, n, x, y, { s: lerp(M.flame.scale[0], M.flame.scale[1], swing01(tt + i * M.flame.offset, M.flame.period)) }));
  each(POS.feuer, (n, x, y, i) => {
    const k = swing01(tt + i * 0.13, M.fire.period);
    put(ctx, n, x, y, { sx: lerp(M.fire.sx[0], M.fire.sx[1], k), sy: lerp(M.fire.sy[0], M.fire.sy[1], k) });
  });
  each(POS.schimmer, (n, x, y, i) => put(ctx, n, x + (reduced ? 0 : M.mirror.shimmer.dx * wave(tt, M.mirror.shimmer.period, i)), y));
  if (reduced) return; // ohne Glanz, Irrfunken, Fälle
  each(POS.glanz, (n, x, y, i) => {
    const u = wrap(tt / M.glint.period + i * 0.31, 1) / M.glint.visible;
    if (u < 1) put(ctx, n, x, y, { s: lerp(M.glint.scale[0], M.glint.scale[1], Math.sin(Math.PI * u)), alpha: Math.sin(Math.PI * u) });
  });
  each(POS.irrfunke, (n, x, y, i) => {
    const a = (TWO_PI * tt) / M.wisp.period + i * 1.3;
    put(ctx, n, x + M.wisp.rx * Math.cos(a), y + M.wisp.ry * Math.sin(2 * a), { alpha: lerp(M.wisp.alpha[0], M.wisp.alpha[1], (1 + Math.sin(a)) / 2) });
  });
  each(POS.fall, (n, x, y, i) => {
    const u = wrap(tt / M.fall.period + i * 0.37, 1);
    put(ctx, n, x, y + M.fall.dy * u, { alpha: M.fall.alpha * Math.sin(Math.PI * u) });
  });
  each(POS.schlaefer, (n, x, y) => {
    const u = wrap(tt, M.sleeper.period) / M.sleeper.visible;
    if (u < 1) put(ctx, n, x, y, { alpha: Math.sin(Math.PI * u) });
  });
}
// Funken steigen aus Lotuslichtern, Becken, Schalen und Feuern
function drawSparks(ctx, t, compact, shown) {
  const S = M.spark, n = compact ? S.countCompact : S.count;
  POS.funken.forEach(([x, y], i) => {
    if (!shown(x, 20)) return;
    for (let j = 0; j < n; j++) {
      const u = wrap(t / S.life + i * 0.37 + j / n, 1);
      put(ctx, i % 2 ? 'funke-gold' : 'funke-tuerkis', x + S.wobble * Math.sin(TWO_PI * u + i + j), y - S.rise * u,
        { s: lerp(S.scale[0], S.scale[1], u), alpha: Math.sin(Math.PI * u) });
    }
  });
}

// Alles unter den Figuren. side: nur die Seitenzonen breiter Fenster (Wächter, Becken und Guss liegen im Canvas)
export function drawHallsMotion(ctx, state, t, reduced = false, compact = false, side = false) {
  setResolution(ctx);
  const bowls = state.bowls || [];
  const views = bowls.map((b) => ({ charge: b.charge, ...bowlMemory(b, state.time) }));
  const ages = views.map((v) => v.age).filter((a) => a !== null);
  const pourAge = ages.length ? Math.min(...ages) : null;
  const shown = side ? (x, r) => x - r < 0 || x + r > VIEW_WIDTH : () => true;
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  if (!side) drawMirror(ctx, t, pourAge, reduced);
  if (!reduced) drawRipples(ctx, t, shown);
  if (!side) views.forEach((v, i) => drawGuard(ctx, i, v, t, reduced));
  drawFog(ctx, t, reduced, compact, shown);
  drawRunes(ctx, t, reduced, pourAge, shown);
  if (!side) {
    ctx.save();
    ctx.translate(FRAME_MARGIN, FRAME_MARGIN); // Stegwasser läuft in Feld-px
    views.forEach((v, i) => drawWet(ctx, state, i, v.age, reduced));
    ctx.restore();
    views.forEach((v, i) => drawJet(ctx, i, v.age, reduced));
  }
  drawBits(ctx, t, reduced, shown);
  if (!reduced) drawSparks(ctx, t, compact, shown);
  ctx.restore();
}

// Füllstand als fünf Perlen an jeder Schale
function drawPearls(ctx, i, charge) {
  const side = SIDES[i], lit = hallsBowlLook(charge).pearls;
  POS.perlen[side].forEach(([x, y], j) => put(ctx, j < lit ? `perle-${side}` : 'perle-aus', x, y));
}

// Zeiger über einem Turm durchscheinend, damit er ihn nicht verdeckt (x, y in Rahmen-px; Türme ragen eine Kachel hoch)
export function pointerAlpha(towers, x, y) {
  const col = Math.floor((x - FRAME_MARGIN) / TILE), row = Math.floor((y - FRAME_MARGIN) / TILE);
  return towers.some((t) => t.col === col && (t.row === row || t.row === row + 1)) ? M.pointer.covered : M.pointer.alpha;
}

// Über Türmen und Gegnern: Perlen, Bereit-Ring, Zeiger zum eigenen Steg, Spritzer an erfassten Gegnern
export function drawHallsOver(ctx, state, t, reduced = false) {
  setResolution(ctx);
  const bowls = state.bowls;
  if (!bowls) return;
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  bowls.forEach((b, i) => {
    drawPearls(ctx, i, b.charge);
    if (b.charge < 1 || b.pour) return;
    if (!reduced) {
      const R = M.ring, u = wrap(t / R.period + i * 0.5, 1), [, x, y] = POS.schalen[i];
      put(ctx, 'ring', x, y, { s: lerp(R.scale[0], R.scale[1], u), alpha: R.alpha * (1 - u) });
    }
    const P = M.pointer, down = i === 0 ? 1 : -1;
    POS.tropfen[SIDES[i]].forEach(([x, y], j) => {
      const dy = reduced ? 0 : P.dy * swing01(t - j * P.offset, P.period);
      put(ctx, `zeiger-${SIDES[i]}`, x, y + down * dy, { s: down, alpha: pointerAlpha(state.towers, x, y) });
    });
  });
  ctx.restore();
  if (reduced) return;
  const C = M.crest;
  ctx.save();
  ctx.fillStyle = C.dropColor;
  for (const e of state.enemies) {
    if (!(e.wash > 0) || e.hidden) continue;
    const u = wrap(t * 3 + e.id * 0.17, 1);
    for (let k = 0; k < C.drops; k++) {
      const a = (TWO_PI * k) / C.drops;
      ctx.beginPath();
      ctx.arc(e.x + Math.cos(a) * (12 + 10 * u), e.y + Math.sin(a) * (7 + 7 * u) - 6 * Math.sin(Math.PI * u), C.dropRadius * (1 - u / 2), 0, TWO_PI);
      ctx.fill();
    }
  }
  ctx.restore();
}

// Vorschaubild (Startmenü, Testseite): Wächter wach mit vollen Schalen; ctx im Feld
export function drawHallsStill(ctx) {
  setResolution(ctx);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  put(ctx, 'spiegel', 0, 0);
  for (const i of [0, 1]) { drawGuard(ctx, i, { charge: 1, wake: 1, age: null }, 0, true); drawPearls(ctx, i, 1); }
  ctx.restore();
}
