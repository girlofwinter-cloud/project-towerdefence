// B-194: Bewegungsschicht der Albtraum-Karten (auch Nacht-Look B-185), B-261: auch im Normal-Look (Tagesliste day).
// Nur Zeichnen, keine Spiel-Logik.
// Lage aller Teilchen einmal je Karte (WeakMap je Weg, deterministisch aus mapId), je Frame nur Zeitversätze:
// keine Zufallszahlen, keine Gradienten. Weiche Flecken (Nebel, Hof) kommen aus einem kleinen Sprite je Farbe.
// Arten und Grundwerte: NM_MOTION (config.js); Anzahl und Farben je Karte: motion (Albtraum) bzw. day (Normal-Look)
// in src/nm-maps/<id>.js.
import { WIDTH, HEIGHT, TILE, NM_MOTION, NIGHT_STYLE, NM_WARM_LIGHT } from './config.js';
import { nightmareOf } from './nm-maps/index.js';
import { sprite, drawSprite, dprOf } from './sprites.js';
import { drawElements, boxOf } from './svg-figure.js';
import { rimFits } from './painted-mine.js';

const TAU = Math.PI * 2;
const INK = '#2b1a10'; // Kontur (ink)
const frac = (v) => ((v % 1) + 1) % 1;
const lerp = (a, b, v) => a + (b - a) * v;
const range = (v, r) => (Array.isArray(r) ? lerp(r[0], r[1], v) : r);

// Deterministischer Zufall je Karte und Eintrag
function seeded(mapId, salt) {
  let s = 7 + salt * 131;
  for (const ch of String(mapId)) s = (s * 31 + ch.charCodeAt(0)) % 2147483647;
  s = Math.max(1, s);
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// Arten, die feste Punkte (at oder on) brauchen
const FIXED_KINDS = new Set(['pulse', 'smoke', 'bob', 'flutter', 'spin', 'lamp', 'beacon', 'cheer', 'flicker', 'slide']);

// Feste Punkte eines Eintrags: at (Spiel-px) oder on = Name der Szenen-Marken (marks); n gleichmäßig verteilt gewählt
// B-280: Nebel mit festen Mitten nimmt die ersten n (Handy: die wichtigsten zuerst)
function pointsOf(m, marks) {
  const list = m.on ? marks[m.on] || [] : m.at || [];
  if (m.kind === 'fog') return (n) => list.slice(0, n);
  return (n) => Array.from({ length: Math.min(n, list.length) }, (_, i) => list[Math.floor(((i + 0.5) * list.length) / Math.min(n, list.length))]);
}

// Teilchen einer Karte (nach Wichtigkeit, compact: Handy-Anzahl), höchstens NM_MOTION.maxDesktop bzw. maxCompact.
// Nebelbänder zählen je 1, Augen je Paar 1, Glanzlinien und Wellenringe je 1, Puls-Gruppen je 1.
// eyes: Augenpaare der Szene [{ x, y }] in Spiel-px (Feld ab 0,0); marks: Marken der Szene { name: [[x, y], …] } (Spiel-px)
// look: 'nightmare' (Liste motion) oder 'normal' (B-261: Liste day)
export function motionParticles(mapId, compact = false, eyes = [], marks = {}, look = 'nightmare') {
  const list = nightmareOf(mapId)[look === 'normal' ? 'day' : 'motion'] || [];
  const max = compact ? NM_MOTION.maxCompact : NM_MOTION.maxDesktop;
  const out = [];
  list.forEach((m, k) => {
    const def = NM_MOTION[m.kind];
    if (!def) return;
    let n = Array.isArray(m.count) ? m.count[compact ? 1 : 0] : (m.count ?? 1);
    const rnd = seeded(mapId, k);
    const fixed = m.at || m.on ? pointsOf(m, marks)(m.kind === 'ripple' ? 0 : n) : null;
    if (m.kind === 'blink') n = Math.min(n, (m.at ? fixed : eyes).length);
    else if (fixed && m.kind !== 'ripple') n = fixed.length;
    else if (!fixed && FIXED_KINDS.has(m.kind)) n = 0; // brauchen feste Punkte
    // B-269: Publikum in Gruppen (Handy: weniger Gruppen, je Gruppe springt nur der erste Kopf, die anderen stehen),
    // so bleibt jeder Kopf genau einmal sichtbar
    let groups = null;
    if (m.kind === 'cheer') {
      const all = m.at || marks[m.on] || [], g = Math.ceil(all.length / Math.max(1, n));
      groups = [];
      for (let j = 0; j < all.length; j += g) groups.push(all.slice(j, j + g));
      n = groups.length;
    }
    for (let i = 0; i < n && out.length < max; i++) {
      const p = { kind: m.kind, color: m.color, phase: rnd() };
      const at = fixed?.[i], x = at ? at[0] : rnd() * WIDTH, y = at ? at[1] : rnd() * HEIGHT;
      if (m.kind === 'fog' && at) Object.assign(p, { x: at[0], y: at[1], rx: m.rx, ry: m.ry, alpha: range(rnd(), m.alpha ?? def.alpha) }); // B-280: Dunst an festen Mitten
      else if (m.kind === 'fog') Object.assign(p, { x: WIDTH / 2 + (rnd() - 0.5) * TILE * 4, y: HEIGHT * (i + 0.5) / n, alpha: range(rnd(), m.alpha ?? def.alpha) });
      else if (m.kind === 'fall' || m.kind === 'rise') {
        Object.assign(p, { x: rnd() * WIDTH, y: rnd() * HEIGHT, r: range(rnd(), m.r ?? def.r ?? def.core), alpha: m.alpha ?? 1, period: m.period ?? def.period, halo: m.halo, haloAlpha: m.haloAlpha ?? def.haloAlpha });
      } else if (m.kind === 'blink') {
        // B-287c: eigene Periode/Schließzeit, Glow um die Paarmitte, Handy: Augen und Glow × compactScale
        const k = compact ? m.compactScale ?? 1 : 1;
        Object.assign(p, m.at ? { x: at[0], y: at[1] } : eyes[i], m.rx ? { rx: m.rx * k, ry: m.ry * k, gap: m.gap } : {},
          m.period ? { period: m.period, closed: m.closed } : {}, m.glow ? { glow: m.glow * k, glowAlpha: m.glowAlpha, glowPeriod: m.glowPeriod } : {});
      }
      else if (m.kind === 'glint') Object.assign(p, { points: m.points || [], alpha: m.alpha ?? 1, speed: m.speed ?? def.speed, dash: m.dash ?? def.dash, width: m.width ?? def.width, shift: m.shift ?? 0 });
      else if (m.kind === 'ripple') Object.assign(p, { at: m.at || [0, 0, 0, 0], alpha: m.alpha ?? def.alpha });
      else if (m.kind === 'twinkle') Object.assign(p, { x, y, alpha: m.alpha ?? def.alpha, size: m.size ?? def.size, period: m.period ?? def.period });
      else if (m.kind === 'pulse') {
        // Gruppe (Liste von Punkten) oder ein Punkt; r: Halbachsen [rx, ry] oder Radius
        const pts = Array.isArray(at[0]) ? at : [at], r = m.r ?? def.r;
        Object.assign(p, { pts, rx: Array.isArray(r) ? r[0] : r, ry: Array.isArray(r) ? r[1] : r, base: m.base ?? 1, alpha: m.alpha ?? def.alpha, period: m.period ?? def.period });
      } else if (m.kind === 'smoke') Object.assign(p, { x, y, r: m.r ?? def.r, alpha: m.alpha ?? 1, period: m.period ?? def.period, lift: m.lift ?? def.lift, hide: !!m.hideStill });
      else if (m.kind === 'flutter') Object.assign(p, { x, y, w: m.w, h: m.h, shape: m.shape || 'rect', tip: m.tip ?? def.tip, pole: m.pole ?? 0, color: m.colors?.[i] ?? m.color, period: m.period ?? def.period });
      else if (m.kind === 'spin') Object.assign(p, { x, y, blade: m.blade ?? def.blade, period: m.period ?? def.period });
      else if (m.kind === 'lamp') Object.assign(p, { pts: Array.isArray(at[0]) ? at : [at], glow: m.glow ?? 0 });
      else if (m.kind === 'beacon') Object.assign(p, { x, y, r: m.r ?? def.r, glow: m.glow ?? 0, glowAlpha: m.glowAlpha ?? 1 });
      else if (m.kind === 'flicker') {
        // B-280: Funken je Einbruch und Funke: Startpunkt an der Bank-Unterkante (Anteil -1..1) und Seitwärtsdrift (-1..1)
        const sparks = def.dips.map(() => Array.from({ length: def.sparks }, () => [rnd() * 2 - 1, rnd() * 2 - 1]));
        Object.assign(p, { x, y, angle: m.angle ?? 0, bank: m.bank, spark: m.spark, cone: m.cone, scale: m.scale ?? 1, sparks });
      } else if (m.kind === 'car') Object.assign(p, { y: m.y ?? def.y, colors: m.colors });
      else if (m.kind === 'cheer') Object.assign(p, { heads: groups[i], period: m.period ?? def.period });
      else if (m.kind === 'slide') Object.assign(p, { x, y, fig: at[2], range: m.range ?? def.range, period: m.period ?? def.period, rope: m.rope ?? null, ghost: m.ghost ?? null });
      else if (m.kind === 'bob' && m.shape === 'figure') Object.assign(p, { x, y, shape: 'figure', fig: at[2], amp: m.amp ?? def.amp, period: m.period ?? def.period, swing: m.swing ?? null, ghost: m.ghost ?? null });
      else if (m.kind === 'bob') Object.assign(p, { x, y, shape: m.shape || 'floe', scale: m.scale ?? 1, core: m.core, halo: m.halo, rot: (i * 37 * Math.PI) / 180, amp: m.amp ?? def.amp, period: m.period ?? def.period });
      // B-287b/c: need[j] gehört zum Punkt at[j] (Außenrand: nur ganz im sichtbaren Rand, rimFits)
      if (m.need && at) { const nd = m.need[m.at.indexOf(at)]; if (nd) p.need = nd; }
      out.push(p);
    }
  });
  return out;
}

// Weicher Fleck je Farbe (Sprite, einmal gemalt); null ohne Canvas (Node), dann flache Kreise/Ellipsen
const sprites = new Map();
function soft(color) {
  if (sprites.has(color)) return sprites.get(color);
  let cv = null;
  const n = NM_MOTION.sprite;
  if (typeof document !== 'undefined') { cv = document.createElement('canvas'); cv.width = n; cv.height = n; }
  else if (typeof OffscreenCanvas !== 'undefined') cv = new OffscreenCanvas(n, n);
  if (cv) {
    const c = cv.getContext('2d');
    const g = c.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, n, n);
  }
  sprites.set(color, cv);
  return cv;
}
function spot(ctx, color, x, y, rx, ry) {
  const s = soft(color);
  if (s) { ctx.drawImage(s, x - rx, y - ry, 2 * rx, 2 * ry); return; }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  ctx.fill();
}

// Nebelband vorab auf Geräte-px vergrößert (gleiche Abtastung wie spot), je Frame nur ein ungeskalierter Ausschnitt
// innerhalb des Feldes (ersetzt das Clippen). false = gedrehte/schiefe Transformation oder ohne Canvas
const fogCache = new Map();
function fogBlit(ctx, m, color, x, y, rx = NM_MOTION.fog.rx, ry = NM_MOTION.fog.ry) {
  if (!m || m.b !== 0 || m.c !== 0 || !(m.a > 0) || !(m.d > 0)) return false;
  const F = { rx, ry }, sx = Math.round(m.a * 100) / 100, sy = Math.round(m.d * 100) / 100;
  const key = `${color}|${sx}|${sy}|${rx}|${ry}`;
  let cv = fogCache.get(key);
  if (cv === undefined) {
    const s = soft(color), w = Math.round(2 * F.rx * sx), h = Math.round(2 * F.ry * sy);
    cv = null;
    if (s) {
      cv = typeof document !== 'undefined' ? document.createElement('canvas') : new OffscreenCanvas(w, h);
      cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(s, 0, 0, w, h);
    }
    fogCache.set(key, cv);
  }
  if (!cv) return false;
  // Feld und Band in Geräte-px, Schnitt auf ganze px
  const fx0 = Math.round(m.e), fy0 = Math.round(m.f), fx1 = Math.round(m.e + WIDTH * m.a), fy1 = Math.round(m.f + HEIGHT * m.d);
  const bx = Math.round(m.e + (x - F.rx) * m.a), by = Math.round(m.f + (y - F.ry) * m.d);
  const x0 = Math.max(fx0, bx), y0 = Math.max(fy0, by), x1 = Math.min(fx1, bx + cv.width), y1 = Math.min(fy1, by + cv.height);
  if (x1 <= x0 || y1 <= y0) return true;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(cv, x0 - bx, y0 - by, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
  ctx.restore();
  return true;
}

const layoutCache = new WeakMap(); // Weg -> Map(Schlüssel -> Teilchen)
const emberCache = new WeakMap(); // Weg -> Glutpunkte
const marksKeys = new WeakMap(); // Marken-Objekt der Szene -> Schlüsselteil (einmal je Szene statt je Frame)
function marksKey(marks) {
  let k = marksKeys.get(marks);
  if (k === undefined) { k = Object.entries(marks).map(([n, l]) => `${n}${l.length}`).join(); marksKeys.set(marks, k); }
  return k;
}
function layoutFor(state, compact, eyes, marks, look) {
  const key = `${look}|${state.mapId}|${compact ? 1 : 0}|${eyes.length}|${marksKey(marks)}`;
  const host = state.path || state;
  if (!layoutCache.has(host)) layoutCache.set(host, new Map());
  const m = layoutCache.get(host);
  if (!m.has(key)) m.set(key, motionParticles(state.mapId, compact, eyes, marks, look));
  return m.get(key);
}

// Bewegung zeichnen (über dem Boden, unter den Figuren). t in Sekunden; reduced: alles steht an der Startlage (t = 0),
// Augen offen. compact: Handy-Anzahl. eyes/marks: Augenpaare und Marken aus der gemalten Szene (scene.eyes, scene.marks).
// look: 'nightmare' oder 'normal' (B-261: Tagesliste day, ohne Glut am Weg)
// B-287b/c: ext = Seitenzonen in Rahmen-px; Teilchen mit need (Außenrand) erscheinen nur ganz im sichtbaren Rand (rimFits)
export function drawNightmareMotion(ctx, state, t, reduced = false, compact = false, eyes = [], marks = {}, look = 'nightmare', ext = null) {
  const T = reduced ? 0 : t;
  const parts = layoutFor(state, compact, eyes, marks, look);
  const m = typeof ctx.getTransform === 'function' ? ctx.getTransform() : null;
  let clipped = false;
  ctx.save();
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (p.need && !rimFits(p.need, ext || {})) continue;
    if (p.kind === 'fog') {
      const F = NM_MOTION.fog;
      ctx.globalAlpha = p.alpha;
      const x = p.x + F.sway * Math.sin(TAU * (T / F.period + p.phase)), rx = p.rx ?? F.rx, ry = p.ry ?? F.ry;
      if (!fogBlit(ctx, m, p.color, x, p.y, rx, ry)) {
        if (!clipped) { // Nebel nur über dem Feld, nie am Rand (einmal clippen für alle Bänder)
          clipped = true;
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, WIDTH, HEIGHT);
          ctx.clip();
        }
        spot(ctx, p.color, x, p.y, rx, ry);
      }
      if (clipped && parts[i + 1]?.kind !== 'fog') { ctx.restore(); clipped = false; }
    } else if (p.kind === 'fall') {
      const F = NM_MOTION.fall;
      const v = frac(T / p.period + p.phase);
      const a = Math.min(1, v / F.fade, (1 - v) / F.fade);
      ctx.globalAlpha = p.alpha * a;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x + F.drift * Math.sin(TAU * v), p.y + F.drop * v - F.drop / 2, p.r, 0, TAU);
      ctx.fill();
    } else if (p.kind === 'rise') {
      const R = NM_MOTION.rise;
      const v = frac(T / p.period + p.phase);
      const s = lerp(1, R.shrink, v), x = p.x, y = p.y - R.lift * v + R.lift / 2;
      if (p.halo) { ctx.globalAlpha = p.haloAlpha; spot(ctx, p.halo, x, y, R.halo * s, R.halo * s); }
      ctx.globalAlpha = 1;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(x, y, p.r * s, 0, TAU);
      ctx.fill();
    } else if (p.kind === 'blink') {
      const B = NM_MOTION.blink, per = p.period ?? B.period;
      const shut = !reduced && frac(T / per + p.phase) < (p.closed ?? B.closed) / per;
      if (p.glow) { // B-287c: Glow um die Paarmitte, Deckkraft glowAlpha im Takt glowPeriod
        ctx.globalAlpha = lerp(p.glowAlpha[0], p.glowAlpha[1], wave(T, { period: p.glowPeriod, phase: p.phase }));
        spot(ctx, p.color, p.x, p.y, p.glow, p.glow);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = p.color;
      const rx = p.rx ?? B.rx, ry = p.ry ?? B.ry, gap = p.gap ?? B.gap;
      for (let j = -1; j <= 1; j += 2) {
        const dx = j * gap;
        ctx.beginPath();
        ctx.ellipse(p.x + dx, p.y, rx, shut ? ry * B.shut : ry, 0, 0, TAU);
        ctx.fill();
      }
    } else if (p.kind === 'glint' && p.points.length > 1) {
      ctx.globalAlpha = p.alpha;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.width;
      ctx.setLineDash(p.dash);
      // shift (Anteil eines Strich-Takts) versetzt parallele Linien (B-261: Strömung); Fließrichtung = Punktreihenfolge
      ctx.lineDashOffset = -T * p.speed - p.shift * (p.dash[0] + p.dash[1]);
      ctx.beginPath();
      // null im Punktzug = Lücke (z. B. Brücke über dem Fluss): neu ansetzen statt durchziehen
      p.points.forEach((q, i, a) => { if (q) (i && a[i - 1] ? ctx.lineTo(...q) : ctx.moveTo(...q)); });
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (p.kind === 'ripple') {
      const R = NM_MOTION.ripple;
      const [x, y, rx, ry] = p.at;
      ctx.globalAlpha = p.alpha;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = R.width;
      ctx.setLineDash(R.dash);
      ctx.lineDashOffset = -frac(T / R.period) * (R.dash[0] + R.dash[1]);
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (p.kind === 'twinkle') {
      // Vierzack-Stern, Deckkraft und Größe schwingen gemeinsam
      const W = NM_MOTION.twinkle, v = wave(T, p);
      const s = lerp(p.size[0], p.size[1], v), r = W.r * s, w = W.waist * s;
      ctx.globalAlpha = lerp(p.alpha[0], p.alpha[1], v);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      for (let i = 0; i < STAR.length; i++) {
        const [ar, aw, br, bw] = STAR[i], px = p.x + ar * r + aw * w, py = p.y + br * r + bw * w;
        if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    } else if (p.kind === 'pulse') {
      ctx.globalAlpha = p.base * lerp(p.alpha[0], p.alpha[1], wave(T, p));
      for (const [x, y, r] of p.pts) spot(ctx, p.color, x, y, r ?? p.rx, r ?? p.ry); // B-287b: dritter Wert = eigener Radius
    } else if (p.kind === 'smoke') {
      // Wölkchen steigt, wächst und verblasst, dann von vorn
      const S = NM_MOTION.smoke, v = frac(T / p.period + p.phase), r = p.r * lerp(S.grow[0], S.grow[1], v);
      if (reduced && p.hide) continue; // B-269: z. B. Grillrauch, bei reduced motion kein Rauch
      ctx.globalAlpha = p.alpha * Math.min(1, v / S.fade, (1 - v) / S.fade);
      spot(ctx, p.color, p.x, p.y - (p.lift ?? S.lift) * v, r, r);
    } else if (p.kind === 'flutter') {
      // Scherung skewY 0 -> -tip/|w| -> 0 (Sinus), Drehpunkt am Mast; reduced: gerade
      const v = reduced ? 0 : 0.5 - 0.5 * Math.cos(TAU * (T / p.period + p.phase));
      ctx.globalAlpha = 1;
      drawFlag(ctx, p, (-p.tip / Math.abs(p.w)) * v);
    } else if (p.kind === 'spin') {
      // Rotor: scaleX linear 1 -> -1 -> 1 (Dreieck), reduced: quer (1)
      const v = frac(T / p.period), k = 1 - 4 * Math.min(v, 1 - v);
      const S = NM_MOTION.spin, L = p.blade * k;
      ctx.globalAlpha = 1;
      ctx.lineCap = 'round';
      for (const [w, c] of [[S.width[0], INK], [S.width[1], p.color]]) {
        ctx.strokeStyle = c;
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(p.x - L, p.y - 1);
        ctx.lineTo(p.x + L, p.y + 1);
        ctx.stroke();
      }
    } else if (p.kind === 'lamp') {
      // Startampel: alle step s eine Lampe mehr, hold s alle an, dann aus; reduced: still Lampen an
      const L = NM_MOTION.lamp, u = T % L.period, lit = L.step * L.n + L.hold;
      const on = reduced ? L.still : u < lit ? Math.min(L.n, Math.floor(u / L.step)) : 0;
      ctx.globalAlpha = 1;
      if (p.glow) for (let j = 0; j < Math.min(on, p.pts.length); j++) spot(ctx, p.color, p.pts[j][0], p.pts[j][1], p.glow, p.glow); // B-280: Schein
      ctx.fillStyle = p.color;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      for (let j = 0; j < Math.min(on, p.pts.length); j++) {
        ctx.beginPath();
        ctx.arc(p.pts[j][0], p.pts[j][1], L.r, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
    } else if (p.kind === 'beacon') {
      // Rotlicht: an für den Anteil on, sonst schwach (Stufen); reduced: an
      const B = NM_MOTION.beacon, lit = reduced || frac(T / B.period + p.phase) < B.on ? 1 : B.off;
      if (p.glow) { ctx.globalAlpha = lit * p.glowAlpha; spot(ctx, p.color, p.x, p.y, p.glow, p.glow); } // B-280: Schein
      ctx.globalAlpha = lit;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, TAU);
      ctx.fill();
    } else if (p.kind === 'cheer') {
      // Köpfe [x, y, Hemd, Haut]: der erste der Gruppe springt (dy = -jump * max(0, sin)), reduced: Ruhelage
      const C = NM_MOTION.cheer;
      ctx.globalAlpha = 1;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.9;
      p.heads.forEach(([x, y, shirt, skin], j) => {
        const dy = reduced || j ? 0 : -C.jump * Math.max(0, Math.sin(TAU * (T / p.period + p.phase)));
        ctx.fillStyle = shirt;
        ctx.beginPath();
        ctx.ellipse(x, y + C.bodyDy + dy * 0.5, C.body[0], C.body[1], 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.arc(x, y + dy, C.r, 0, TAU);
        ctx.fill();
        ctx.stroke();
      });
    } else if (p.kind === 'bob') {
      // B-283: Figuren (Bergwerk-Zwerge) wippen nur nach oben und stehen bei reduced motion am Grundplatz; Schollen und
      // Flammen wie bisher
      const dy = p.shape === 'figure' ? (reduced ? 0 : hop(T, p.amp, p.period, p.phase)) : p.amp * Math.sin(TAU * (T / p.period + p.phase));
      ctx.globalAlpha = 1;
      if (p.shape === 'figure') drawFigures(ctx, p.fig, p.x, p.y + dy, T, p.phase, reduced, p.swing, p.ghost);
      else if (p.shape === 'flame') drawFlame(ctx, p, p.x, p.y + dy);
      else drawFloe(ctx, p, p.x, p.y + dy);
    } else if (p.kind === 'slide') {
      // B-283: Hin-und-her-Fahren (Lore, Seilbahn-Kübel): Versatz x von range[0] nach range[1] und zurück (Kosinus),
      // am Seil rope [x0, y0, Kontrollpunkt-y, x1] folgt die Höhe der Seilkurve; reduced: Grundplatz (Versatz 0)
      const v = 0.5 - 0.5 * Math.cos(TAU * (T / p.period + p.phase)), dx = reduced ? 0 : lerp(p.range[0], p.range[1], v);
      const dy = p.rope ? ropeAt(p.rope, p.x + dx) - ropeAt(p.rope, p.x) : 0;
      ctx.globalAlpha = 1;
      drawFigures(ctx, p.fig, p.x + dx, p.y + dy, T, p.phase, reduced, null, p.ghost);
    } else if (p.kind === 'flicker') drawFlicker(ctx, p, T, reduced);
    else if (p.kind === 'car') {
      const c = carState(T);
      if (reduced || !c) continue; // reduced motion: Wagen ausgeblendet
      ctx.globalAlpha = c.alpha;
      drawCar(ctx, p, c.x, p.y);
    }
  }
  ctx.restore();
  // Glut am Weg (B-184) nur auf Karten mit embers (Vulkan, Zangenangriff)
  if (look !== 'normal' && nightmareOf(state.mapId).embers && state.path) {
    if (!emberCache.has(state.path)) emberCache.set(state.path, emberPoints(state.path, NIGHT_STYLE, TILE));
    drawEmbers(ctx, emberCache.get(state.path), t, NIGHT_STYLE, reduced);
  }
}

// B-269: Fahnentuch am Drehpunkt (x, y): shape 'pennant' (Posten, Vorlage M12 -38 L26 -34 L23 -27 L11 -30 um den Drehpunkt),
// 'rect' (Fähnchen, Mast pole nach unten) oder 'karo' (Rennleitung, 4 x 3 Karos); w < 0: Tuch nach links. sk = Scherung
const PENNANT = [[0, -0.18], [1, 0.18], [0.79, 0.82], [-0.07, 0.55]];
function drawFlag(ctx, p, sk) {
  const at = (u, v) => [p.x + u * p.w, p.y + v * p.h + u * Math.abs(p.w) * sk];
  const poly = (pts) => { ctx.beginPath(); pts.forEach(([u, v], j) => (j ? ctx.lineTo(...at(u, v)) : ctx.moveTo(...at(u, v)))); ctx.closePath(); };
  if (p.pole) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x, p.y + p.pole);
    ctx.stroke();
  }
  ctx.lineJoin = 'round';
  ctx.strokeStyle = INK;
  ctx.lineWidth = p.shape === 'rect' ? 0.8 : 1.4;
  poly(p.shape === 'pennant' ? PENNANT : [[0, 0], [1, 0], [1, 1], [0, 1]]);
  ctx.fillStyle = p.shape === 'karo' ? p.color[0] : p.color;
  ctx.fill();
  if (p.shape === 'karo') {
    ctx.fillStyle = p.color[1];
    for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) if ((a + b) % 2 === 0) poly([[a / 4, b / 3], [(a + 1) / 4, b / 3], [(a + 1) / 4, (b + 1) / 3], [a / 4, (b + 1) / 3]]), ctx.fill();
    poly([[0, 0], [1, 0], [1, 1], [0, 1]]);
  }
  ctx.stroke();
}

// Vierzack-Stern: Ecken als Anteile [x von r, x von Taille, y von r, y von Taille] (einmal statt je Frame)
const STAR = [[0, 0, -1, 0], [0, 1, 0, -1], [1, 0, 0, 0], [0, 1, 0, 1], [0, 0, 1, 0], [0, -1, 0, 1], [-1, 0, 0, 0], [0, -1, 0, -1]];
// Schwingung 0..1 (Sinus) mit Phase des Teilchens
function wave(T, p) { return 0.5 + 0.5 * Math.sin(TAU * (T / p.period + p.phase)); }
// Eisscholle (Vorlage Eiswelt: Sechseck 22 x 13 Fläche-px, Kontur ink), Mitte x, y
const FLOE = [[-11, 0], [-6, -6.5], [6, -6.5], [11, 0], [6, 6.5], [-6, 6.5]];
function drawFloe(ctx, p, x, y) {
  const c = Math.cos(p.rot), s = Math.sin(p.rot), k = p.scale;
  ctx.fillStyle = p.color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2 * k;
  ctx.beginPath();
  FLOE.forEach(([a, b], i) => { const px = x + (a * c - b * s) * k, py = y + (a * s + b * c) * k; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}
// Seelenflamme (Vorlage Zwei Fronten: 20 x 30 Fläche-px, Fuß unten Mitte): Schein, Flamme, Kern
function drawFlame(ctx, p, x, y) {
  const k = p.scale, X = (v) => x + (v - 10) * k, Y = (v) => y + (v - 30) * k;
  if (p.halo) { ctx.globalAlpha = 0.35; spot(ctx, p.halo, X(10), Y(16), 12 * k, 14 * k); ctx.globalAlpha = 1; }
  const drop = (pts, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(X(pts[0]), Y(pts[1]));
    for (let i = 2; i < pts.length; i += 4) ctx.quadraticCurveTo(X(pts[i]), Y(pts[i + 1]), X(pts[i + 2]), Y(pts[i + 3]));
    ctx.closePath();
    ctx.fill();
  };
  drop([10, 0, 18, 12, 16, 20, 14, 30, 10, 30, 6, 30, 4, 20, 2, 12, 10, 0], p.color);
  if (p.core) drop([10, 12, 14, 19, 12, 24, 10, 28, 8, 24, 6, 19, 10, 12], p.core);
}

// B-283: Figuren aus SVG-Teilen (Bergwerk: Zwerge, Lore, Kübel). Neu, weil keine Art Figuren mit eigener Zeichnung
// bewegt (bob kennt nur Scholle und Flamme, car fährt nur in eine Richtung über das Feld). Teil f: { id, els, k, dx, dy,
// dir, tool, pivot, lamp [x, y, r, Farbe, Deckkraft], bob { amp, period } } in Figur-px (Fußpunkt 0,0, Maßstab k).
// Körper und Werkzeug je als Sprite; das Werkzeug schwingt um pivot zwischen swing.range Grad (Kosinus, swing.period s),
// reduced: Grundlage (0 Grad, kein Wippen)
// B-287c: ghost = { alpha } Geister (Bergwerk-Albtraum): ganze Figur mit Deckkraft alpha, hinter jedem Zwerg (Teil mit
// halo: true) ein Hof NM_MOTION.ghost.halo; die Geisterfarben stecken schon in den Teilen (Palette C_GHOST der Karte)
function drawFigures(ctx, parts, x, y, T, phase, reduced, swing, ghost = null) {
  const dpr = dprOf(ctx), a0 = ghost?.alpha ?? 1, G = NM_MOTION.ghost;
  for (const f of parts || []) {
    const by = f.bob && !reduced ? hop(T, f.bob.amp, f.bob.period, phase) : 0;
    ctx.save();
    ctx.translate(x + (f.dx ?? 0), y + (f.dy ?? 0) + by);
    ctx.scale(f.k ?? 1, f.k ?? 1);
    if (ghost && f.halo) {
      const [hx, hy, rx, ry] = G.halo;
      ctx.globalAlpha = G.haloAlpha;
      spot(ctx, G.haloColor, hx, hy, rx, ry);
    }
    ctx.globalAlpha = a0;
    figureEls(ctx, f.id, f.els, dpr * (f.k ?? 1));
    if (f.lamp) {
      const [lx, ly, r, color, a] = f.lamp;
      ctx.globalAlpha = a * a0;
      spot(ctx, color, lx, ly, r, r);
      ctx.globalAlpha = a0;
    }
    if (f.tool) {
      const v = 0.5 - 0.5 * Math.cos(TAU * (T / (swing?.period ?? 1) + phase));
      const deg = reduced || !swing ? 0 : lerp(swing.range[0], swing.range[1], v) * (f.dir ?? 1);
      const [px, py] = f.pivot;
      ctx.translate(px, py);
      ctx.rotate((deg * Math.PI) / 180);
      ctx.translate(-px, -py);
      figureEls(ctx, `${f.id}:tool`, f.tool, dpr * (f.k ?? 1));
    }
    ctx.restore();
  }
}
// Wippen einer Figur: nur nach oben (0 … -amp px, Kosinus), Fußpunkt bleibt im Rand; 0 = Grundplatz
function hop(T, amp, period, phase) { return -amp * (0.5 - 0.5 * Math.cos(TAU * (T / period + phase))); }
function figureEls(ctx, id, els, scale) {
  const b = boxOf(els), box = [b[0] - 1, b[1] - 1, b[2] + 1, b[3] + 1];
  const sp = sprite(`nm-fig:${id}:${scale}`, box, scale, (g) => drawElements(g, els));
  if (sp) drawSprite(ctx, sp);
  else drawElements(ctx, els);
}
// Höhe der Seilkurve (quadratisch, Kontrollpunkt mittig, gleich hohe Enden) an der Stelle x
function ropeAt([x0, y0, ym, x1], x) {
  const t = (x - x0) / (x1 - x0);
  return (1 - t) ** 2 * y0 + 2 * t * (1 - t) * ym + t * t * y0;
}

// B-194: warme Lichtinsel unter jedem Turm ("deine Türme sind die Lichter"), über dem Boden, unter den Figuren; steht still
export function drawWarmLights(ctx, towers, color = NM_WARM_LIGHT.color) { // B-291: color z. B. SNOW_LIGHT.color auf Schnee
  const W = NM_WARM_LIGHT;
  for (const t of towers) spot(ctx, color, t.x, t.y + W.dy * TILE, W.rx * TILE, W.ry * TILE);
}

// ---------- B-184: Glut am Weg (Albtraum) ----------
// Glutpunkte am Weg: N.glowCount Punkte gleichmäßig über die Weglänge, abwechselnd links/rechts der Wegmitte.
// path = { segments, length } aus buildPath; deterministisch (gleicher Weg = gleiche Punkte).
export function emberPoints(path, N = NIGHT_STYLE, tile = TILE) {
  const segs = path?.segments ?? [];
  if (!segs.length || !(path.length > 0)) return [];
  const pts = [];
  for (let i = 0; i < N.glowCount; i++) {
    const d = ((i + 0.5) / N.glowCount) * path.length;
    const s = segs.find((g) => d <= g.start + g.len) ?? segs[segs.length - 1];
    const t = s.len > 0 ? (d - s.start) / s.len : 0;
    const nx = s.len > 0 ? -(s.b.y - s.a.y) / s.len : 0, ny = s.len > 0 ? (s.b.x - s.a.x) / s.len : 0;
    const side = (i % 2 === 0 ? 1 : -1) * N.glowSide * tile;
    pts.push({ x: s.a.x + (s.b.x - s.a.x) * t + nx * side, y: s.a.y + (s.b.y - s.a.y) * t + ny * side });
  }
  return pts;
}

// Glut pro Frame (ohne Gradient): Hof lava, Kern lava-hot, pulsierend; reduced = statisch (s = 0,5).
export function drawEmbers(ctx, pts, t, N = NIGHT_STYLE, reduced = false) {
  pts.forEach((p, i) => {
    const ph = (((t / N.glowPeriod + i * N.glowPhaseStep) % 1) + 1) % 1;
    const s = reduced ? 0.5 : 0.5 - 0.5 * Math.cos(2 * Math.PI * ph);
    ctx.fillStyle = `rgba(${N.glowLava},${(0.2 + 0.3 * s).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, N.glowHalo * (0.8 + 0.5 * s), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(${N.glowHot},${(0.4 + 0.6 * s).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, N.glowCore, 0, Math.PI * 2);
    ctx.fill();
  });
}

// ---------- B-280: Grand-Prix-Ring im Albtraum (Bauvorlage Karte-GrandPrixRing-Albtraum, Teil B-280) ----------
// Neu (begründet, Wunsch Mensch): flicker (ein Flutlichtmast flackert kurz mit Funken) und car (Neon-Rennwagen im unteren
// Rand). Beide nutzen Sprites (einmal gebaut, Weichzeichnung nur beim Bauen), je Bild nur drawImage und wenige Kreise.
const hexA = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;

// Helligkeit des Flackermasts im Anteil u (0..1) der Periode: linear zwischen den Stützstellen
export function flickerAlpha(u) {
  const c = NM_MOTION.flicker.curve, v = frac(u);
  for (let i = 1; i < c.length; i++) if (v <= c[i][0]) return lerp(c[i - 1][1], c[i][1], (v - c[i - 1][0]) / (c[i][0] - c[i - 1][0]));
  return 1;
}

// Rennwagen zur Zeit T: Lage (linke Kante, Spiel-px) und Deckkraft; null = zwischen zwei Fahrten
export function carState(T) {
  const C = NM_MOTION.car, u = ((T % C.period) + C.period) % C.period;
  if (u > C.drive) return null;
  return { x: C.from + ((C.to - C.from) * u) / C.drive, y: C.y, alpha: Math.max(0, Math.min(1, u / C.fade, (C.drive - u) / C.fade)) };
}

function drawFlicker(ctx, p, T, reduced) {
  const F = NM_MOTION.flicker, u = frac(T / F.period), a = reduced ? 1 : flickerAlpha(u);
  // Lichtkegel als Sprite (screen), weichgezeichnet beim Bauen
  const c = p.cone;
  if (c) {
    const dpr = dprOf(ctx), xs = c.pts.map((q) => q[0]), ys = c.pts.map((q) => q[1]), pad = 3 * c.blur;
    const box = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) + pad, Math.max(...ys) + pad];
    const sp = sprite(`nm-flicker-cone:${dpr}`, box, dpr, (g) => {
      const gr = g.createLinearGradient(c.from[0], c.from[1], c.to[0], c.to[1]);
      for (const [o, al] of c.stops) gr.addColorStop(o, hexA(c.color, al));
      if ('filter' in g) g.filter = `blur(${c.blur * dpr}px)`;
      g.fillStyle = gr;
      g.beginPath();
      c.pts.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])));
      g.closePath();
      g.fill();
    });
    if (sp) {
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = F.coneAlpha * a;
      drawSprite(ctx, sp);
      ctx.globalCompositeOperation = 'source-over';
    }
  }
  ctx.globalAlpha = F.glowAlpha * a;
  spot(ctx, p.color, p.x, p.y, F.glow, F.glow);
  const k = p.scale, rad = (p.angle * Math.PI) / 180, cs = Math.cos(rad), sn = Math.sin(rad);
  if (a < 1) { // Lampen dunkel: Abdeckung race-night-bank über den 10 Lampen
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(rad);
    ctx.globalAlpha = F.cover * (1 - a);
    ctx.fillStyle = p.bank;
    ctx.fillRect(-30 * k, -11 * k, 60 * k, 20 * k);
    ctx.restore();
  }
  if (reduced) return;
  ctx.fillStyle = p.spark;
  F.dips.forEach((d, i) => {
    const age = (u - d) * F.period;
    if (age < 0 || age >= F.sparkLife) return;
    const v = age / F.sparkLife;
    ctx.globalAlpha = 1 - v;
    for (const [s0, drift] of p.sparks[i]) {
      const lx = s0 * 24 * k, ly = 13 * k; // Bank-Unterkante (Entwurf y 13, Lampen x -24..24)
      ctx.beginPath();
      ctx.arc(p.x + lx * cs - ly * sn + drift * F.sparkDrift * v, p.y + lx * sn + ly * cs + F.sparkFall * v, F.sparkR, 0, TAU);
      ctx.fill();
    }
  });
}

// Neon-Rennwagen (Box 36 x 14, Fahrtrichtung +x, Boden y 14) mit Rücklichtspur und Scheinwerfer, als Sprite
const poly = (g, pts) => { g.beginPath(); for (let i = 0; i < pts.length; i += 2) (i ? g.lineTo(pts[i], pts[i + 1]) : g.moveTo(pts[i], pts[i + 1])); g.closePath(); };
function paintCar(g, C, flat = false) {
  const a0 = g.globalAlpha ?? 1; // ohne Sprite direkt gezeichnet: Deckkraft der Fahrt beibehalten
  // Spur-Verlauf nur beim Bauen des Sprites; ohne Sprite (kein Canvas) flach, damit je Bild kein Verlauf entsteht
  let tr = hexA(C.red, 0.3);
  if (!flat) { tr = g.createLinearGradient(-42, 8, 1, 8); tr.addColorStop(0, hexA(C.red, 0)); tr.addColorStop(1, hexA(C.red, 0.55)); }
  g.lineCap = 'round';
  g.strokeStyle = tr;
  g.globalAlpha = a0 * 0.2; g.lineWidth = 8;
  g.beginPath(); g.moveTo(-42, 8); g.lineTo(1, 8); g.stroke();
  g.globalAlpha = a0; g.lineWidth = 3;
  g.beginPath(); g.moveTo(-42, 8); g.lineTo(1, 8); g.stroke();
  g.fillStyle = hexA(C.lamp, 0.3); poly(g, [36, 9, 58, 5, 58, 13]); g.fill();
  g.strokeStyle = INK;
  g.fillStyle = C.neon; g.lineWidth = 1.5; poly(g, [1, 11, 3, 7, 11, 6, 15, 2, 22, 2, 26, 6, 34, 8, 36, 11]); g.fill(); g.stroke();
  g.fillStyle = C.bank; g.lineWidth = 1; poly(g, [0, 3, 6, 3, 6, 6, 0, 6]); g.fill(); g.stroke();
  g.fillStyle = C.screen; poly(g, [16, 3.5, 21, 3.5, 23.5, 6, 14.5, 6]); g.fill();
  g.strokeStyle = C.cream; g.lineWidth = 1; g.beginPath(); g.moveTo(16, 3.5); g.lineTo(21, 3.5); g.stroke();
  g.strokeStyle = C.line; g.lineWidth = 1.5; g.beginPath(); g.moveTo(11, 8.5); g.lineTo(30, 8.5); g.stroke();
  g.strokeStyle = INK; g.fillStyle = C.tire;
  for (const wx of [8, 29]) { g.beginPath(); g.arc(wx, 11, 3, 0, TAU); g.fill(); g.stroke(); }
  g.fillStyle = C.red; g.fillRect(0.5, 7, 2, 2);
}
function drawCar(ctx, p, x, y) {
  const dpr = dprOf(ctx);
  ctx.save();
  ctx.translate(x, y - 7); // Spur y = Wagenmitte
  const sp = sprite(`nm-car:${dpr}`, [-44, 0, 60, 14], dpr, (g) => paintCar(g, p.colors));
  if (sp) drawSprite(ctx, sp);
  else paintCar(ctx, p.colors, true);
  ctx.restore();
}
