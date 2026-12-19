// B-213: Totengräber und Grabhügel zeichnen (nur Darstellung, Zustände kommen aus game.js).
// Bauvorlage docs/design/elemente/Gegner-Totengraeber.md. Maße in ENEMY_STYLE.digger.
import { ENEMY_TYPES, ENEMY_STYLE, FIGURE_STYLE as S, TILE, NM_ENEMY_STYLE } from './config.js';
import { drawElements, parseFigure } from './svg-figure.js';
import { GRAVE_SVG } from './grave-figures.js';
import { enemyFigure } from './figures.js';

const C = ENEMY_STYLE.digger;
const DEG = Math.PI / 180;
const U = TILE / S.unit; // Entwurfs-px -> Spiel-px
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.max(0, Math.min(1, v));

// Geräte-Skalierung des Kontexts (für Mindeststärken in Bildschirm-px), ohne getTransform 1
function screenScale(ctx) {
  const m = typeof ctx.getTransform === 'function' ? ctx.getTransform() : null;
  const s = m ? Math.hypot(m.a, m.b) : 0;
  return s > 0 ? s : 1;
}

// Phase im aktuellen Stich (0..1) aus der Grabzeit
const strokePhase = (digT) => ((digT % C.strokeTime) + C.strokeTime) % C.strokeTime / C.strokeTime;

// Schaufelwinkel in Grad. Graben: Stich 0 -> shovelDig -> shovelThrow -> 0; reduced: fest reducedAngle.
// Laufen: ±walkSwing im Schritt-Takt (walk = sin der Schrittphase), still (Frost, reduced): 0.
export function diggerShovelAngle(e, walk = 0, still = false, reduced = false) {
  if (e && e.digT != null) {
    if (reduced) return C.reducedAngle;
    if (still) return 0;
    const p = strokePhase(e.digT), a = C.digShare, b = a + C.throwShare;
    if (p < a) return lerp(0, C.shovelDig, p / a);
    if (p < b) return lerp(C.shovelDig, C.shovelThrow, (p - a) / C.throwShare);
    return lerp(C.shovelThrow, 0, (p - b) / (1 - b));
  }
  return still || reduced ? 0 : C.walkSwing * walk;
}

// Neigung des Oberkörpers beim Graben in Grad (folgt dem Stich), sonst 0
export function diggerLean(e, still = false, reduced = false) {
  if (!e || e.digT == null || still || reduced) return 0;
  return C.lean * Math.max(0, diggerShovelAngle(e)) / C.shovelDig;
}

// Grab-Uhr: Bogen in Grad, 0 -> 360 über digTime
export function digClockAngle(digT) {
  const T = ENEMY_TYPES.digger.digTime;
  return 360 * clamp01((digT || 0) / T);
}

// Grab-Uhr um den Fußpunkt (Weltkoordinaten), unter der Figur
export function drawDigClock(ctx, e, footY) {
  if (e.digT == null) return;
  const end = digClockAngle(e.digT) * DEG;
  if (!(end > 0)) return;
  const k = screenScale(ctx);
  const rx = C.clockRx * TILE, ry = C.clockRy * TILE, a0 = -Math.PI / 2;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.ellipse(e.x, footY, rx, ry, 0, a0, a0 + end);
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = Math.max(C.clockInk, (C.clockMinPx + 1.5) / k);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(e.x, footY, rx, ry, 0, a0, a0 + end);
  ctx.globalAlpha = C.clockAlpha;
  ctx.strokeStyle = C.cream;
  ctx.lineWidth = Math.max(C.clockLine, C.clockMinPx / k);
  ctx.stroke();
  ctx.restore();
}

// Schaufel live um die Hand drehen (Figur-Koordinaten, Entwurfs-px)
export function drawShovel(ctx, f, angle) {
  if (!f.shovel) return;
  const [px, py] = C.pivot;
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(angle * DEG);
  ctx.translate(-px, -py);
  drawElements(ctx, f.shovel);
  ctx.restore();
}

// Erdklumpen beim Wurf (Figur-Koordinaten): fliegt im Wurf-Teil des Stichs clodArc nach hinten
export function drawDigClod(ctx, e) {
  if (e.digT == null) return;
  const p = strokePhase(e.digT);
  if (p < C.digShare) return;
  const t = (p - C.digShare) / (1 - C.digShare);
  const [bx, by] = C.blade;
  ctx.beginPath();
  ctx.arc(bx - C.clodArc * t, by - C.clodLift * Math.sin(Math.PI * t) - C.clodArc * 0.5 * t, Math.max(C.clodR[1], C.clodMinPx / (U * screenScale(ctx))), 0, Math.PI * 2);
  ctx.fillStyle = C.soilLight;
  ctx.fill();
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = 1;
  ctx.stroke();
}

// Blickrichtung beim Graben: zur Hügelseite (links/rechts), sonst unverändert
export function digFlip(e, flip) {
  if (e.digT == null) return flip;
  return e.digSide === 'left' ? -1 : e.digSide === 'right' ? 1 : flip;
}

// Aufsteigen ausgegrabener Gegner: 0 = noch in der Grube, 1 = ganz oben; ohne riseAt (oder reduced) 1
export function riseProgress(e, time, reduced = false) {
  if (reduced || e.riseAt == null || !Number.isFinite(time)) return 1;
  return clamp01((time - e.riseAt - (e.riseIdx || 0) * C.riseGap) / C.riseTime);
}

// ---------- Grabhügel ----------
const SIDE_ROT = { up: 0, right: 90, down: 180, left: -90 };
const SIDE_DIR = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };

function moundShape(ctx) { // M2 20 Q6 6 20 5 Q34 6 38 20 Q20 24 2 20 Z
  ctx.beginPath();
  ctx.moveTo(2, 20);
  ctx.quadraticCurveTo(6, 6, 20, 5);
  ctx.quadraticCurveTo(34, 6, 38, 20);
  ctx.quadraticCurveTo(20, 24, 2, 20);
  ctx.closePath();
}
function pitShape(ctx) { // M8 17 Q20 11 32 17 Q20 21 8 17 Z
  ctx.beginPath();
  ctx.moveTo(8, 17);
  ctx.quadraticCurveTo(20, 11, 32, 17);
  ctx.quadraticCurveTo(20, 21, 8, 17);
  ctx.closePath();
}
function heapShape(ctx) { // M26 20 Q30 9 38 11 Q42 16 40 21 Z
  ctx.beginPath();
  ctx.moveTo(26, 20);
  ctx.quadraticCurveTo(30, 9, 38, 11);
  ctx.quadraticCurveTo(42, 16, 40, 21);
  ctx.closePath();
}
function line(ctx, pts, color, width) {
  ctx.beginPath();
  for (const [x0, y0, x1, y1] of pts) { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

// Lage des Hügels in Weltkoordinaten: Fuß moundOut Kacheln von der Wegmitte zur Seite
export function moundPlace(m) {
  const side = Object.hasOwn(SIDE_DIR, m.side) ? m.side : 'up';
  const [dx, dy] = SIDE_DIR[side];
  return { x: m.x + dx * C.moundOut * TILE, y: m.y + dy * C.moundOut * TILE, rot: SIDE_ROT[side] * DEG };
}

// B-367: gemalte Grabstellen der Karten (Gruppen closed/digging/open), einmal beim Laden gelesen
const GRAVE_FIGURES = Object.fromEntries(Object.entries(GRAVE_SVG).map(([id, looks]) => [id,
  Object.fromEntries(Object.entries(looks).map(([look, svg]) => [look, parseFigure(svg)]))]));
const graveGroup = (fig, name) => fig.groups.find((g) => g.name === name);

// Ein Hügel: zu ('closed', 'digging'), offen ('open': Grube + Aushub), Schaufel steckt ('stuck').
// nm: Albtraum-Stil (Grube glimmt innen)
export function drawGraveMound(ctx, m, nm = null, mapId = null) {
  const { x, y, rot } = moundPlace(m);
  const open = m.state === 'open';
  const fig = mapId && Object.hasOwn(GRAVE_FIGURES, mapId) ? GRAVE_FIGURES[mapId][nm ? 'nightmare' : 'normal'] : null;
  if (fig) { drawMapMound(ctx, m, fig, x, y, rot, nm); return; }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(U, U);
  ctx.translate(-C.moundW / 2, -C.moundH);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  line(ctx, [[19, 6, 19, -10], [13, -5, 25, -5]], C.ink, C.crossInk); // Holzkreuz
  line(ctx, [[19, 6, 19, -10], [13, -5, 25, -5]], C.wood, C.crossLine);
  moundShape(ctx);
  ctx.fillStyle = C.soil;
  ctx.fill();
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = C.moundLine;
  ctx.stroke();
  if (!open) {
    ctx.beginPath(); // M9 13 Q14 8 21 8
    ctx.moveTo(9, 13);
    ctx.quadraticCurveTo(14, 8, 21, 8);
    ctx.strokeStyle = C.soilLight;
    ctx.lineWidth = C.moundLine;
    ctx.stroke();
  } else {
    pitShape(ctx);
    ctx.fillStyle = C.pit;
    ctx.fill();
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = C.pitLine;
    ctx.stroke();
    if (nm && Object.hasOwn(NM_ENEMY_STYLE, nm)) {
      ctx.globalAlpha = C.pitGlowAlpha;
      ctx.fillStyle = NM_ENEMY_STYLE[nm].eye;
      pitShape(ctx);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    heapShape(ctx);
    ctx.fillStyle = C.soilLight;
    ctx.fill();
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = C.pitLine;
    ctx.stroke();
  }
  if (m.state === 'stuck') { // Schaufel steckt schräg im Hügel (Gräber erwischt)
    const f = enemyFigure('digger', false, 0, nm);
    if (f && f.shovel) {
      ctx.translate(C.moundW / 2, C.moundH * 0.6);
      ctx.rotate(C.stuckAngle * DEG);
      ctx.translate(-C.blade[0], -C.blade[1]);
      drawElements(ctx, f.shovel);
    }
  }
  ctx.restore();
}

// B-367: Hügel der Karte aus der gemalten Figur; Schaufel steckt = Gruppe closed plus Schaufel wie auf dem Friedhof
function drawMapMound(ctx, m, fig, x, y, rot, nm) {
  const g = graveGroup(fig, m.state === 'open' ? 'open' : m.state === 'digging' ? 'digging' : 'closed') || graveGroup(fig, 'closed');
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(U, U);
  ctx.translate(-C.moundW / 2, -C.moundH);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (g) drawElements(ctx, g.els);
  if (m.state === 'stuck') {
    const f = enemyFigure('digger', false, 0, nm);
    if (f && f.shovel) {
      ctx.translate(C.moundW / 2, C.moundH * 0.6);
      ctx.rotate(C.stuckAngle * DEG);
      ctx.translate(-C.blade[0], -C.blade[1]);
      drawElements(ctx, f.shovel);
    }
  }
  ctx.restore();
}

// Erdklumpen beim Aufsteigen der Skelette: je Skelett clodsPerRise Klumpen aus der Grube (Weltkoordinaten)
export function drawRiseClods(ctx, m, time, reduced = false, mapId = null, nm = null) {
  if (reduced || m.state !== 'open' || m.openedAt == null || !Number.isFinite(time)) return;
  const { x, y } = moundPlace(m);
  const cl = mapId && Object.hasOwn(C.mounds, mapId) ? C.mounds[mapId][nm ? 'clodNm' : 'clod'] : [C.soilLight, C.earth];
  const n = ENEMY_TYPES.digger.digCount, r = Math.max(C.clodR[0] * U, C.clodMinPx / screenScale(ctx));
  for (let k = 0; k < n; k++) {
    const t = (time - m.openedAt - k * C.riseGap) / C.riseTime;
    if (!(t >= 0 && t < 1)) continue;
    for (let j = 0; j < C.clodsPerRise; j++) {
      const dir = (j - (C.clodsPerRise - 1) / 2) * 0.9 + k * 0.3;
      ctx.beginPath();
      ctx.arc(x + Math.sin(dir) * C.clodArc * U * t, y - C.moundH * 0.5 * U - C.clodLift * U * Math.sin(Math.PI * t), r, 0, Math.PI * 2);
      ctx.fillStyle = j % 2 ? cl[1] : cl[0];
      ctx.fill();
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
}

// Alle Grabhügel der Karte (über dem Weg, unter den Figuren)
export function drawGraveMounds(ctx, state, reduced = false, nm = null) {
  for (const m of state.graveMounds || []) {
    drawGraveMound(ctx, m, nm, state.mapId);
    drawRiseClods(ctx, m, state.time, reduced, state.mapId, nm);
  }
}
