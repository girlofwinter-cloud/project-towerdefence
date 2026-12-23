// B-173/B-174: Optik der Stufe-3-Fähigkeiten und des Aufstiegs (nur Zeichnen, keine Spiel-Logik).
// Bauvorlagen: docs/design/elemente/Effekte-*.md. Werte in MASTER_FX (config.js). Liest state.grounds (Brand, Eis),
// state.effects ('ascend', 'storm', 'stormWarn', 'multiHit', 'shieldBreak'), Geschosse mit p.master, Markierung am Gegner.
// Alle Teilchen (Funken, Flämmchen, Glanz, Spuren) teilen sich je Bild MASTER_FX.maxParticles.
// Transparenz nur über globalAlpha innerhalb von save/restore.
import { MASTER_FX as M, TILE, TOWER_TYPES, ENEMY_TYPES, ENEMY_STYLE, FIGURE_STYLE as S, isBoss, POISON_FX } from './config.js';
import { enemyFigure, drawScaleOf } from './figures.js';
import { towerMuzzle, figurePoint, towerFootY, towerScaleOf, branchOf } from './render-towers.js';
import { enemyFootY } from './render-enemies.js';
import { takeBudget, trailTail, hash01, shownLevel } from './tower-fx.js';
import { fxBudget as budget, beginPoisonFx, drawHealBlocked, drawNetTorn, netTornAlpha } from './render-poison.js';
import { starPath } from './draw-utils.js';
import { drawShieldBreak, shieldBreakAge, drawArmorBroken } from './render-shieldbreak.js';

const TWO_PI = Math.PI * 2;
const U = TILE / S.unit;
const BF = M.branch, H = M.branch.hit, A = M.ascend, MS = M.multishot, ST = M.storm, SB = M.shieldBreak, BU = M.burn, IC = M.iceFloor, MK = M.mark, NT = M.net;
const pt = [0, 0];
const towerById = new Map();
const enemyById = new Map();
const iceCount = new Map();
const clamp01 = (v) => (v > 0 ? (v < 1 ? v : 1) : 0);
const ageOf = (e) => (Number.isFinite(e.max - e.ttl) ? Math.max(0, e.max - e.ttl) : 0);
const ok = (...v) => v.every(Number.isFinite);
const P_BLOCK_ABOVE = POISON_FX.block.above;
const P_DOSE_RING = POISON_FX.bubbles.r.length; // so viele Dosen zeigt der Bodenring; mehr (Pfad B) zeigen die Dosenpunkte
// 4-Spitzen-Stern der Bauvorlage: Spitzen r, Innenpunkte 0,25 r auf den Diagonalen
const star4 = (ctx, x, y, r) => starPath(ctx, x, y, r, r * 0.354, 4, -Math.PI / 2);

// Für Tests: verbleibende Teilchen in diesem Bild
export function masterBudgetLeft() {
  return budget.left;
}

// Einmal je Bild vor den Stufe-3-Effekten aufrufen
export function beginMasterFx(state) {
  beginPoisonFx(); // gemeinsame Teilchen-Obergrenze (auch Giftblasen) und Netz-Zähler
  towerById.clear();
  for (const t of state.towers || []) towerById.set(t.id, t);
  enemyById.clear();
  for (const e of state.enemies || []) if (e) enemyById.set(e.id, e);
}

// Angezeigte Stufe eines Turms (beim Aufstieg bis zum Figurwechsel noch Stufe 2)
export function displayLevel(state, t) {
  for (const e of state.effects || []) if (e && e.kind === 'ascend' && e.towerId === t.id) return shownLevel(t.level, ageOf(e), A.swapAt);
  return t.level;
}

// Lage eines Gegners für Marken: Kopfmitte, Oberkante Lebensbalken, Breite, Größenfaktor
const em = { head: 0, bar: 0, w: 0, big: 1, foot: 0, top: 0 };
function enemyMetrics(e) {
  const fig = e.look ?? (Object.hasOwn(ENEMY_TYPES, e.type) ? e.type : 'grunt');
  const f = enemyFigure(fig, false);
  if (!f) return null;
  const big = drawScaleOf(fig, f);
  const k = U * big;
  em.foot = enemyFootY(e);
  const top = em.foot + (f.box[1] - f.h) * k;
  em.top = top;
  em.head = top + (em.foot - top) * 0.3;
  em.bar = top - (S.hp.gap + S.hp.h) * U;
  em.w = f.w * k;
  em.big = big;
  return em;
}
const inside = (e, g) => Math.hypot(e.x - g.x, e.y - g.y) <= g.r;
// B-257: ein Flieger im Fangnetz gilt als Bodengegner (wie isFlying in game.js): Brand und Reif sichtbar
const flying = (e) => ENEMY_TYPES[e.type]?.flying === true && !e.netted;
const slowImmune = (e) => ENEMY_TYPES[e.type]?.slowImmune === true || e.frostproof === true;

// ---------- Unter den Figuren ----------
// Bodenflächen (Eis, Brand), Gewitter-Ankündigung, Rußfleck/Druckring des Einschlags, Bodenring des Aufstiegs, Reif.
export function drawMasterUnder(ctx, state, reduced = false) {
  const time = state.time || 0;
  const grounds = state.grounds || [];
  iceCount.clear();
  let fires = 0;
  for (let i = grounds.length - 1; i >= 0; i--) {
    const g = grounds[i];
    if (!g || !ok(g.x, g.y, g.r) || !(g.r > 0)) continue;
    if (g.kind === 'ice') {
      const n = iceCount.get(g.towerId) || 0;
      iceCount.set(g.towerId, n + 1);
      if (n < IC.maxPerTower) drawIceFloor(ctx, g, time, reduced);
    } else if (g.kind === 'fire' && fires < BU.maxPatches) {
      fires++;
      drawBurn(ctx, g, time, reduced);
    }
  }
  for (const e of state.enemies || []) if (!flying(e) && !slowImmune(e) && !(time < (e.frozenUntil || 0))) {
    for (const g of grounds) if (g && g.kind === 'ice' && inside(e, g)) { drawRime(ctx, e); break; }
  }
  let strikes = 0;
  for (const e of state.effects || []) {
    if (!e) continue;
    if (e.kind === 'stormWarn') drawStormWarn(ctx, e);
    else if (e.kind === 'storm' && strikes < ST.maxStrikes) { strikes++; drawStormGround(ctx, e, reduced); }
    else if (e.kind === 'ascend') drawAscendRing(ctx, e);
  }
}

// ---------- Über den Figuren ----------
// Gewitterwolke und Blitz, Aufstiegs-Säule, Treffer-Sterne, Zielstrahl, Marken und Flämmchen an Gegnern.
export function drawMasterOver(ctx, state, reduced = false) {
  const time = state.time || 0;
  let strikes = 0;
  breakMarks.clear();
  for (const e of state.effects || []) {
    if (!e) continue;
    if (e.kind === 'shieldBreak') drawBreak(ctx, e, reduced); // B-258
    else if (e.kind === 'storm' && strikes < ST.maxStrikes) { strikes++; drawStormSky(ctx, e, reduced); }
    else if (e.kind === 'multiHit' && !reduced) drawMultiHit(ctx, e);
    else if (e.kind === 'ascend') drawAscend(ctx, e, reduced);
    else if (e.kind === 'healBlocked' || e.kind === 'netTorn') drawEnemyMark(ctx, e, reduced); // B-257
    else if (e.kind === 'poisonCloud') drawPoisonCloud(ctx, e, reduced); // B-362 Pfad B
    else if (e.kind === 'iceCount') { if (e.cage) drawIceCage(ctx, e, reduced); drawIceCount(ctx, e); }
    else if (e.kind === 'knockRing') drawKnockRing(ctx, e, reduced);
    else if (e.kind === 'pierceBeam') drawPierceBeam(ctx, e, reduced);
    else if (e.kind === 'bolt' && e.branch === 'b') drawChainBolt(ctx, e, reduced);
  }
  for (const t of state.towers || []) if (t && t.type === 'arrow' && displayLevel(state, t) >= 3) drawNetCharge(ctx, t, time, reduced);
  drawAimBeams(ctx, state, reduced);
  const grounds = state.grounds || [];
  for (const e of state.enemies || []) {
    if (!(e.hp > 0)) continue;
    let burning = false;
    if (!flying(e)) for (const g of grounds) if (g && g.kind === 'fire' && inside(e, g)) { burning = true; break; }
    const marked = time < (e.markedUntil || 0);
    const broken = time < (e.armorBrokenUntil || 0); // B-258 Rüstung gebrochen
    const doses = e.poisonCap > P_DOSE_RING && e.poisonStacks > 0 && time < (e.poisonUntil || 0) ? Math.min(e.poisonStacks, H.poison.dots) : 0; // B-362: Pfad B bis 5 Dosen
    if (!burning && !marked && !broken && !doses) continue;
    const m = enemyMetrics(e);
    if (!m) continue;
    const above = marked ? MK.arrow[1] + MK.arrowGap : 0;
    if (doses) drawPoisonDots(ctx, e.x, m.bar - H.poison.dotAbove - above, doses);
    if (marked) drawMark(ctx, e, m, time, reduced);
    if (burning && takeBudget(budget, 1)) drawEnemyFlame(ctx, e.x, m.bar - BU.enemyFlame - above, time, reduced, e.id || 0);
    if (broken) drawArmorBroken(ctx, e.x + (burning ? SB.armorMark.size[0] : 0), m.bar - SB.armorMark.lift - above, e.armorBrokenUntil - time, reduced);
  }
}

// Spuren des Mehrfachschusses und Leuchtspur des Falkenauges (vor den Geschossen zeichnen)
export function drawMasterTrails(ctx, state, reduced = false) {
  let trails = 0;
  const ps = state.projectiles || [];
  if (!ps.some((p) => p && (p.master || p.net))) return;
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = ps.length - 1; i >= 0; i--) {
    const p = ps[i];
    if (!p || !(p.master || p.net) || !ok(p.x, p.y)) continue;
    const t = towerById.get(p.towerId);
    if (!t) continue;
    if (p.net) { // B-257: gepunktete Spur des Netzbündels von der Ballista-Spitze
      figurePoint(t, 3, NT.muzzle[0], NT.muzzle[1], pt);
      const tail = trailTail(pt[0], pt[1], p.x, p.y, p.tx, p.ty, NT.trailShare, NT.trailMin);
      if (!tail) continue;
      ctx.setLineDash(NT.trailDash);
      line(ctx, tail[0], tail[1], p.x, p.y, NT.rope, NT.trailW);
      ctx.setLineDash([]);
    } else if (p.master.multiTargets) {
      if (trails >= MS.maxTrails || !takeBudget(budget, 1)) continue;
      trails++;
      figurePoint(t, 3, MS.muzzle[0], MS.muzzle[1], pt);
      const tail = trailTail(pt[0], pt[1], p.x, p.y, p.tx, p.ty, MS.trailShare, MS.trailMin);
      if (!tail) continue;
      // B-257: ink-Unterlage (1 px breiter), Schein nur am Hauptziel, dann die Spur
      const w = p.side ? MS.w[2] : MS.w[0];
      line(ctx, tail[0], tail[1], p.x, p.y, MS.ink, w + 1);
      if (!p.side && !reduced) line(ctx, tail[0], tail[1], p.x, p.y, MS.glow, MS.w[1]);
      line(ctx, tail[0], tail[1], p.x, p.y, p.side ? MS.side : MS.main, w);
    } else if (p.poison && branchOf(t) === 'b') { // B-362: grüne Spur des Giftmeisters von der Ballista-Spitze
      towerMuzzle(t, 3, pt); // eigene Figur Pfad B: Spitze des Giftturms
      const tail = trailTail(pt[0], pt[1], p.x, p.y, p.tx, p.ty, MS.trailShare, MS.trailMin);
      if (!tail) continue;
      line(ctx, tail[0], tail[1], p.x, p.y, MS.ink, H.poison.trail.inkW);
      line(ctx, tail[0], tail[1], p.x, p.y, S.branch.colors.arrow, H.poison.trail.w);
    } else if (p.master.markDuration) {
      towerMuzzle(t, 3, pt);
      // B-259: roter Laser (Schein, kräftig rot, heller Kern)
      if (!reduced) line(ctx, pt[0], pt[1], p.x, p.y, MK.traceGlow, MK.traceGlowW);
      line(ctx, pt[0], pt[1], p.x, p.y, MK.traceRed, MK.traceRedW);
      line(ctx, pt[0], pt[1], p.x, p.y, MK.trace, MK.traceW);
    }
  }
  ctx.restore();
}

function line(ctx, x0, y0, x1, y1, color, w) {
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

// ---------- Eisboden ----------
function iceScale(age, rest, reduced) {
  let k = 1;
  if (age < IC.grow) {
    const u = age / IC.grow;
    k = reduced ? 0.2 + 0.8 * u : u < 0.7 ? 0.2 + (IC.overshoot - 0.2) * (u / 0.7) : IC.overshoot - (IC.overshoot - 1) * ((u - 0.7) / 0.3);
  }
  if (rest < IC.fadeOut) k *= IC.shrinkTo + (1 - IC.shrinkTo) * clamp01(rest / IC.fadeOut);
  return k;
}
function drawIceFloor(ctx, g, time, reduced) {
  const age = Math.max(0, time - (Number.isFinite(g.born) ? g.born : time));
  const rest = (Number.isFinite(g.until) ? g.until : time) - time;
  const k = iceScale(age, rest, reduced);
  const alpha = rest < IC.fadeOut ? clamp01(rest / IC.fadeOut) : 1;
  if (!(k > 0) || !(alpha > 0)) return;
  const rx = g.r * k, ry = rx * IC.ry;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.ellipse(g.x, g.y, rx, ry, 0, 0, TWO_PI);
  ctx.fillStyle = IC.fill;
  ctx.fill();
  ctx.strokeStyle = IC.edge;
  ctx.lineWidth = IC.edgeW;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(g.x - IC.innerShift, g.y - IC.innerShift * IC.ry, rx * IC.innerShare, ry * IC.innerShare, 0, 0, TWO_PI);
  ctx.fillStyle = IC.inner;
  ctx.fill();
  // Risse: je 2-3 Abschnitte, fest je Fläche
  ctx.beginPath();
  for (let c = 0; c < IC.cracks; c++) {
    const a = (c / IC.cracks) * TWO_PI + hash01(g.x + c, g.y) * 1.2;
    let x = g.x + Math.cos(a) * rx * 0.25, y = g.y + Math.sin(a) * ry * 0.25;
    ctx.moveTo(x, y);
    const segs = 2 + (hash01(c, g.x + g.y) > 0.5 ? 1 : 0);
    for (let s = 0; s < segs; s++) {
      const len = 8 + 6 * hash01(g.y + s, c);
      const b = a + (hash01(s, c + g.x) - 0.5) * 0.9;
      x += Math.cos(b) * len * k;
      y += Math.sin(b) * len * k * IC.ry;
      ctx.lineTo(x, y);
    }
  }
  ctx.strokeStyle = IC.edge;
  ctx.lineWidth = IC.crackW;
  ctx.stroke();
  // Glanzsterne funkeln versetzt
  const n = takeBudget(budget, IC.glints);
  ctx.fillStyle = IC.glint;
  for (let i = 0; i < n; i++) {
    const tw = reduced ? 1 : 0.5 + 0.5 * Math.sin((TWO_PI * (time + i * IC.twinkle / IC.glints)) / IC.twinkle);
    const r = (IC.glintR[0] + (IC.glintR[1] - IC.glintR[0]) * hash01(i, g.x)) * tw;
    if (!(r > 0.3)) continue;
    const a = hash01(g.x, i + g.y) * TWO_PI;
    ctx.beginPath();
    star4(ctx, g.x + Math.cos(a) * rx * 0.55, g.y + Math.sin(a) * ry * 0.55, r);
    ctx.fill();
  }
  ctx.restore();
}

// Reif an den Füßen eines Gegners auf dem Eisboden
function drawRime(ctx, e) {
  const m = enemyMetrics(e);
  if (!m) return;
  const rx = IC.rimeShare * m.w * 0.5;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(e.x, m.foot, rx, IC.rimeRy, 0, 0, TWO_PI);
  ctx.fillStyle = IC.rime;
  ctx.fill();
  ctx.beginPath();
  for (let i = 0; i < IC.rimeTicks; i++) {
    const x = e.x - rx * 0.6 + (i * rx * 1.2) / (IC.rimeTicks - 1);
    ctx.moveTo(x, m.foot);
    ctx.lineTo(x + (i - 1) * 1.5, m.foot - IC.rimeTick);
  }
  ctx.strokeStyle = IC.rimeLine;
  ctx.lineWidth = IC.crackW;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();
}

// ---------- Brandfläche ----------
function drawBurn(ctx, g, time, reduced) {
  const age = Math.max(0, time - (Number.isFinite(g.born) ? g.born : time));
  const rest = (Number.isFinite(g.until) ? g.until : time) - time;
  const alpha = clamp01(age / BU.fadeIn) * clamp01(rest / BU.fadeOut);
  if (!(alpha > 0)) return;
  const rx = g.r * 0.9, ry = rx * 0.35;
  ctx.save();
  ctx.globalAlpha = alpha;
  const glow = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, rx * 1.1);
  glow.addColorStop(0, BU.glow[0]);
  glow.addColorStop(1, BU.glow[1]);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.ellipse(g.x, g.y, rx * 1.1, ry * 1.1, 0, 0, TWO_PI);
  ctx.fill();
  ctx.fillStyle = BU.soot;
  ctx.beginPath();
  ctx.ellipse(g.x, g.y, rx, ry, 0, 0, TWO_PI);
  ctx.fill();
  // Ring der Explosion (Mörserfestung), kurz nach dem Einschlag
  if (age < BU.ring && !reduced) {
    const u = age / BU.ring;
    ctx.strokeStyle = BU.core;
    ctx.lineWidth = BU.ringW * (1 - u);
    ctx.beginPath();
    ctx.ellipse(g.x, g.y, g.r * (BU.ringFrom + (BU.ringTo - BU.ringFrom) * u), g.r * (BU.ringFrom + (BU.ringTo - BU.ringFrom) * u) * 0.35, 0, 0, TWO_PI);
    ctx.stroke();
  }
  const seed = (Number.isFinite(g.born) ? g.born : 0) * 7.3;
  const n = takeBudget(budget, BU.flames);
  for (let i = 0; i < n; i++) {
    const a = hash01(seed + i, g.x) * TWO_PI, d = Math.sqrt(hash01(g.y, seed + i));
    drawFlame(ctx, g.x + Math.cos(a) * rx * 0.75 * d, g.y + Math.sin(a) * ry * 0.75 * d, BU.flameH, reduced ? 1 : flick(time, i), 1);
  }
  if (!reduced) {
    const k = takeBudget(budget, BU.embers);
    ctx.fillStyle = BU.ember;
    for (let i = 0; i < k; i++) {
      const u = (age + i / BU.embers) % 1;
      const x = g.x + (hash01(i, seed) - 0.5) * rx;
      ctx.globalAlpha = alpha * (1 - u);
      ctx.beginPath();
      ctx.arc(x, g.y - u * BU.emberRise, BU.emberR, 0, TWO_PI);
      ctx.fill();
    }
  }
  ctx.restore();
}
const flick = (time, i) => {
  const p = BU.flicker[i % BU.flicker.length];
  return 1 - 0.3 * (0.5 + 0.5 * Math.sin((TWO_PI * time) / p + i));
};
// Flämmchen (Tropfen M0 0 Q-7 -6 0 -18 Q7 -6 0 0, Kern halb so groß), Fuß bei (x, y)
function drawFlame(ctx, x, y, h, sy, inkScale) {
  const k = h / 18;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k * sy);
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-7, -6, 0, -18);
  ctx.quadraticCurveTo(7, -6, 0, 0);
  ctx.closePath();
  ctx.fillStyle = BU.flame;
  ctx.fill();
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = (BU.inkW * inkScale) / k;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-3.5, -3, 0, -9);
  ctx.quadraticCurveTo(3.5, -3, 0, 0);
  ctx.closePath();
  ctx.fillStyle = BU.core;
  ctx.fill();
  ctx.restore();
}
function drawEnemyFlame(ctx, x, y, time, reduced, id) {
  drawFlame(ctx, x, y, BU.enemyFlameH, reduced ? 1 : flick(time, id), 1);
}

// ---------- Schutzbruch (B-258) ----------
// Folgt dem Gegner (ohne Gegner am Ereignisort, nur Zeichen). Je Gegner höchstens ein Zeichen je SB.minGap Sekunden:
// Effekte liegen nach Alter (älteste zuerst), jüngere im Abstand < minGap zeigen nur ihr Bruchstück.
const breakMarks = new Map();
const at = { x: 0, y: 0, head: 0, bar: 0, top: NaN, foot: NaN, wardR: NaN, plates: NaN };
function drawBreak(ctx, fx, reduced) {
  const age = shieldBreakAge(fx);
  if (!(age >= 0)) return;
  const e = enemyById.get(fx.enemyId);
  const m = e && ok(e.x, e.y) ? enemyMetrics(e) : null;
  if (m) {
    Object.assign(at, { x: e.x, y: e.y, head: m.head, bar: m.bar, top: m.top, foot: m.foot,
      wardR: (e.radius || 0) + ENEMY_STYLE.mage.wardPad, plates: (e.shell > 0 ? e.shell : 0) + 1 });
  } else {
    if (!ok(fx.x, fx.y)) return;
    Object.assign(at, { x: fx.x, y: fx.y, head: fx.y, bar: fx.y - SB.ring, top: NaN, foot: NaN, wardR: NaN, plates: NaN });
  }
  const last = breakMarks.get(fx.enemyId);
  const mark = last === undefined || last - age >= SB.minGap;
  if (mark) breakMarks.set(fx.enemyId, age);
  drawShieldBreak(ctx, fx, at, reduced, mark);
}

// ---------- Gewitter ----------
function drawStormWarn(ctx, e) {
  if (!ok(e.x, e.y, e.r) || !(e.r > 0)) return;
  ctx.save();
  ctx.globalAlpha = 0.6 + 0.4 * clamp01(ageOf(e) / ST.tele);
  ctx.setLineDash(ST.teleDash);
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = ST.teleW + 2;
  ctx.beginPath();
  ctx.ellipse(e.x, e.y, e.r, e.r * ST.flat, 0, 0, TWO_PI);
  ctx.stroke();
  ctx.strokeStyle = ST.teleColor;
  ctx.lineWidth = ST.teleW;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}
// Blitz sichtbar? Doppeltes Aufblitzen (an, Pause, an); reduced: ein Bild ohne Flackern
function boltOn(age, reduced) {
  if (reduced) return age < ST.reducedFlash;
  const [a, b, c] = ST.flicker;
  return age < a || (age >= a + b && age < a + b + c);
}
// B-258: Deckkraft des Umkreis-Rings: life Sekunden voll, dann in fade aus; reduced: nur life, ohne Ausblenden
export function stormAreaAlpha(age, reduced = false) {
  const AR = ST.area;
  if (!(age >= 0)) return 0;
  if (age < AR.life) return 1;
  if (reduced) return 0;
  return age < AR.life + AR.fade ? 1 - (age - AR.life) / AR.fade : 0;
}
function drawStormGround(ctx, e, reduced) {
  if (!ok(e.x, e.y, e.r) || !(e.r > 0)) return;
  const age = ageOf(e), R = e.r;
  ctx.save();
  if (age < ST.sootLife) {
    ctx.globalAlpha = ST.soot * (1 - age / ST.sootLife);
    ctx.fillStyle = BU.soot;
    ctx.beginPath();
    ctx.ellipse(e.x, e.y, R * ST.sootR, R * ST.sootR * ST.flat, 0, 0, TWO_PI);
    ctx.fill();
  }
  const lit = ST.flicker[0] + ST.flicker[1] + ST.flicker[2];
  if (age < lit * 1.6) {
    ctx.globalAlpha = 1 - age / (lit * 1.6);
    const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, R * ST.light);
    g.addColorStop(0, ST.bolt);
    g.addColorStop(1, 'rgba(255,246,168,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(e.x, e.y, R * ST.light, R * ST.light * ST.flat, 0, 0, TWO_PI);
    ctx.fill();
  }
  const area = stormAreaAlpha(age, reduced);
  if (area > 0) { // B-258: fester Ring genau um den Wirkradius (Kreis, nicht abgeflacht)
    const AR = ST.area;
    ctx.beginPath();
    ctx.arc(e.x, e.y, R, 0, TWO_PI);
    ctx.globalAlpha = area * AR.fillAlpha;
    ctx.fillStyle = ST.bolt;
    ctx.fill();
    ctx.globalAlpha = area * AR.inkAlpha;
    ctx.strokeStyle = M.ink;
    ctx.lineWidth = AR.inkW;
    ctx.stroke();
    ctx.globalAlpha = area;
    ctx.strokeStyle = ST.bolt;
    ctx.lineWidth = AR.w;
    ctx.stroke();
  }
  if (age < ST.ring) {
    const u = age / ST.ring;
    const k = reduced ? 1 : ST.ringFrom + (ST.ringTo - ST.ringFrom) * u;
    ctx.globalAlpha = 1 - u;
    ctx.strokeStyle = ST.bolt;
    ctx.lineWidth = ST.ringW;
    ctx.beginPath();
    ctx.ellipse(e.x, e.y, R * k, R * k * ST.flat, 0, 0, TWO_PI);
    ctx.stroke();
  }
  ctx.restore();
}
function drawStormSky(ctx, e, reduced) {
  if (!ok(e.x, e.y, e.r) || !(e.r > 0)) return;
  const age = ageOf(e);
  const cx = e.x, cy = e.y - ST.cloudLift;
  const fade = clamp01((ST.cloudLife - age) / 0.4);
  if (!(fade > 0)) return;
  ctx.save();
  // Funke Spule -> Wolke
  const t = towerById.get(e.towerId);
  if (t && age < ST.link) {
    towerMuzzle(t, 3, pt);
    ctx.setLineDash(ST.linkDash);
    line(ctx, pt[0], pt[1], cx, cy, ST.electric, ST.linkW);
    ctx.setLineDash([]);
  }
  ctx.globalAlpha = fade;
  // Wolke: drei Kreise, Unterkante gerade
  const bottom = cy + 8;
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - 60, cy - 60, 120, bottom - (cy - 60));
  ctx.clip();
  ctx.fillStyle = ST.cloud;
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = ST.cloudInk * 2;
  for (const [dx, dy, r] of ST.puffs) { ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, TWO_PI); ctx.stroke(); }
  for (const [dx, dy, r] of ST.puffs) { ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, TWO_PI); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = ST.cloudInk;
  ctx.beginPath();
  ctx.moveTo(cx - 28, bottom);
  ctx.lineTo(cx + 28, bottom);
  ctx.stroke();
  // Blitz von der Wolke zum Ziel mit Knicken und zwei Ästen
  if (boltOn(age, reduced)) {
    ctx.globalAlpha = 1;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, bottom);
    const n = ST.kinks + 1;
    for (let i = 1; i <= n; i++) {
      const y = bottom + ((e.y - bottom) * i) / n;
      const x = i === n ? e.x : e.x + (hash01(e.x + i, e.y) - 0.5) * 2 * ST.kinkAmp;
      ctx.lineTo(x, y);
      if (i === 2 || i === 4) {
        const dir = i === 2 ? -1 : 1;
        const len = ST.branchLen[0] + (ST.branchLen[1] - ST.branchLen[0]) * hash01(i, e.x);
        ctx.moveTo(x, y);
        ctx.lineTo(x + dir * len * 0.7, y + len * 0.7);
        ctx.moveTo(x, y);
      }
    }
    const cols = [M.ink, ST.bolt, '#ffffff'];
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = cols[k]; ctx.lineWidth = ST.boltW[k]; ctx.stroke(); }
  }
  ctx.restore();
}

// ---------- Mehrfachschuss ----------
function drawMultiHit(ctx, e) {
  if (!ok(e.x, e.y)) return;
  const u = clamp01(ageOf(e) / MS.starLife);
  const k = u < 0.5 ? 0.3 + 0.7 * (u / 0.5) : 1 + 0.5 * ((u - 0.5) / 0.5);
  const r = (e.main ? MS.star[0] : MS.star[1]) * k;
  ctx.save();
  ctx.globalAlpha = u < 0.5 ? 1 : 1 - (u - 0.5) / 0.5;
  ctx.beginPath();
  star4(ctx, e.x, e.y, r);
  ctx.fillStyle = e.main ? MS.starMain : MS.starSide;
  ctx.fill();
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
}

// ---------- Königsjäger (B-257) ----------
// Heilsperre über dem Lebensbalken, zerrissenes Netz auf dem Boss; folgt dem Gegner, ohne Gegner nichts
function drawEnemyMark(ctx, fx, reduced) {
  const e = enemyById.get(fx.enemyId);
  if (!e || !ok(e.x, e.y)) return;
  const m = enemyMetrics(e);
  if (!m) return;
  if (fx.kind === 'healBlocked') drawHealBlocked(ctx, e.x, m.bar - P_BLOCK_ABOVE, ageOf(fx), reduced);
  else drawNetTorn(ctx, e.x, m.foot, m.w, netTornAlpha(ageOf(fx)));
}

// Netz lädt (Punkte auf der Plattformfront) / bereit (Bündel an der Ballista-Spitze, Schimmer um die Netzrolle)
function drawNetCharge(ctx, t, time, reduced) {
  const C = NT.charge;
  const raw = Math.floor(t.netCharge);
  const n = raw > 0 ? Math.min(C.dots, raw) : 0;
  const ready = n >= C.dots;
  const k = towerScaleOf(t.type, 3, branchOf(t, 3) === 'b' ? 'b' : null);
  ctx.save();
  if (ready) {
    figurePoint(t, 3, C.glowAt[0], C.glowAt[1], pt);
    const [lo, hi] = C.glowAlpha;
    ctx.globalAlpha = reduced || !Number.isFinite(time) ? C.reducedAlpha : lo + (hi - lo) * (0.5 - 0.5 * Math.cos((TWO_PI * time) / C.period));
    ctx.fillStyle = C.glow;
    ctx.beginPath();
    ctx.arc(pt[0], pt[1], C.glowR * k, 0, TWO_PI);
    ctx.fill();
    ctx.globalAlpha = 1;
    figurePoint(t, 3, NT.muzzle[0], NT.muzzle[1], pt);
    const r = C.bundleR * k;
    ctx.beginPath();
    ctx.arc(pt[0], pt[1], r, 0, TWO_PI);
    ctx.fillStyle = NT.rope;
    ctx.fill();
    ctx.strokeStyle = NT.ink;
    ctx.lineWidth = C.bundleInkW * k;
    ctx.stroke();
    const c = r * Math.SQRT1_2;
    ctx.beginPath();
    ctx.moveTo(pt[0] - c, pt[1] - c); ctx.lineTo(pt[0] + c, pt[1] + c);
    ctx.moveTo(pt[0] + c, pt[1] - c); ctx.lineTo(pt[0] - c, pt[1] + c);
    ctx.strokeStyle = NT.cross;
    ctx.lineWidth = C.crossW * k;
    ctx.stroke();
  }
  ctx.strokeStyle = NT.ink;
  ctx.lineWidth = C.line * k;
  for (let i = 0; i < C.dots; i++) {
    figurePoint(t, 3, C.at[0] + (i - (C.dots - 1) / 2) * C.gap, C.at[1], pt);
    ctx.beginPath();
    ctx.arc(pt[0], pt[1], C.r * k, 0, TWO_PI);
    ctx.globalAlpha = ready || i < n ? 1 : C.openAlpha;
    ctx.fillStyle = ready ? C.ready : i < n ? C.done : C.open;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.stroke();
  }
  ctx.restore();
}

// ---------- Markierung (Falkenauge) ----------
function drawAimBeams(ctx, state, reduced) {
  const time = state.time || 0;
  for (const t of state.towers || []) {
    if (t.type !== 'sniper' || displayLevel(state, t) < 3 || !(t.cooldown > 0 && t.cooldown < MK.aim)) continue;
    const target = (state.enemies || []).find((e) => e.id === t.aimId && e.hp > 0);
    if (!target || !ok(target.x, target.y)) continue;
    towerMuzzle(t, 3, pt);
    ctx.save();
    // B-259: gestrichelter Zielstrahl über ink-Umriss, blinkt schnell (Entscheidung Mensch)
    const [base, amp, hz] = MK.aimBlink;
    ctx.globalAlpha = reduced ? 1 : base + amp * Math.sin(time * hz);
    ctx.setLineDash(MK.aimDash);
    line(ctx, pt[0], pt[1], target.x, target.y, M.ink, MK.aimW + 2);
    line(ctx, pt[0], pt[1], target.x, target.y, MK.aimColor, MK.aimW);
    line(ctx, pt[0], pt[1], target.x, target.y, MK.aimCore, MK.aimCoreW);
    ctx.setLineDash([]);
    ctx.restore();
  }
}
function drawMark(ctx, e, m, time, reduced) {
  const rest = e.markedUntil - time;
  const age = Number.isFinite(e.markedAt) ? Math.max(0, time - e.markedAt) : MK.pop;
  const pop = reduced ? 1 : age < MK.pop ? MK.popFrom + (1 - MK.popFrom) * (age / MK.pop) : 1;
  const alpha = rest < MK.fadeOut ? clamp01(rest / MK.fadeOut) : 1;
  const r = MK.ring * m.big * pop;
  const spin = reduced ? 0 : (time / MK.spin) * TWO_PI;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.arc(e.x, m.head, r, 0, TWO_PI);
  for (let i = 0; i < 4; i++) {
    const a = spin + (i * Math.PI) / 2;
    ctx.moveTo(e.x + Math.cos(a) * r, m.head + Math.sin(a) * r);
    ctx.lineTo(e.x + Math.cos(a) * (r + MK.tick), m.head + Math.sin(a) * (r + MK.tick));
  }
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = MK.inkW;
  ctx.stroke();
  ctx.strokeStyle = MK.color;
  ctx.lineWidth = MK.lineW;
  ctx.stroke();
  // Pfeil über dem Lebensbalken
  const [aw, ah] = MK.arrow;
  const ay = m.bar - MK.arrowGap;
  ctx.beginPath();
  ctx.moveTo(e.x - aw / 2, ay - ah);
  ctx.lineTo(e.x + aw / 2, ay - ah);
  ctx.lineTo(e.x, ay);
  ctx.closePath();
  ctx.fillStyle = MK.color;
  ctx.fill();
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = 2;
  ctx.stroke();
  // Schild "+25 %" beim ersten Markieren großer Gegner
  if (MK.tag && age < MK.tagLife && (isBoss(e) || MK.tagTypes.includes(e.type)) && Number.isFinite(e.markBonus)) {
    const [tw, th] = MK.tagSize;
    const tx = e.x - tw / 2, ty = ay - ah - 4 - th;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(tx, ty, tw, th, MK.tagR) : ctx.rect(tx, ty, tw, th);
    ctx.fillStyle = M.ink;
    ctx.fill();
    ctx.fillStyle = MK.tagText;
    ctx.font = MK.tagFont;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`+${Math.round(e.markBonus * 100)} %`, e.x, ty + th / 2);
  }
  ctx.restore();
}

// ---------- Aufstieg (Lichtsäule) ----------
// B-362: Pfadfarbe des Aufstiegs (nur Pfad B eines Turms mit Verzweigung); sonst null = heutiges Gold
const ascendColor = (t, e) => (e.branch === 'b' ? S.branch.colors[t.type] || null : null);
function drawAscendRing(ctx, e) {
  const t = towerById.get(e.towerId);
  if (!t) return;
  const age = ageOf(e);
  if (age >= A.ring) return;
  const u = age / A.ring;
  const k = 0.4 + (1.4 - 0.4) * u;
  const foot = towerFootY(t);
  ctx.save();
  ctx.globalAlpha = 1 - u;
  ctx.strokeStyle = ascendColor(t, e) || A.ringColor;
  ctx.lineWidth = A.ringW;
  ctx.beginPath();
  ctx.ellipse(t.x, foot, A.width * TILE * k, A.width * TILE * k * A.ringFlat, 0, 0, TWO_PI);
  ctx.stroke();
  ctx.restore();
}
function drawAscend(ctx, e, reduced) {
  const t = towerById.get(e.towerId);
  if (!t) return;
  const age = ageOf(e);
  const foot = towerFootY(t);
  ctx.save();
  if (!reduced) {
    const grow = clamp01(age / A.grow);
    const fade = age < A.fadeFrom ? 1 : clamp01((A.life - age) / (A.life - A.fadeFrom));
    const top = foot - foot * grow; // bis zum oberen Feldrand (y = 0)
    if (grow > 0 && fade > 0) {
      const w = A.width * TILE;
      const g = ctx.createLinearGradient(0, foot, 0, top);
      const bc = ascendColor(t, e);
      g.addColorStop(0, bc || A.colors[0]);
      g.addColorStop(0.5, A.colors[1]);
      g.addColorStop(1, A.colors[2]);
      ctx.globalAlpha = fade * 0.85;
      ctx.fillStyle = g;
      ctx.fillRect(t.x - w / 2, top, w, foot - top);
      ctx.globalAlpha = fade;
      ctx.fillStyle = A.coreColor;
      const cw = A.core * TILE;
      ctx.fillRect(t.x - cw / 2, top, cw, foot - top);
    }
    // Funkensterne steigen versetzt (Pfad B: eigene Teilchenform je Turm)
    if (ascendColor(t, e)) drawBranchBurst(ctx, e, t, age, foot);
    else if (e.branch === 'a' && TOWER_TYPES[t.type]?.branches) drawBranchBurstA(ctx, t, age, foot);
    else drawAscendSparks(ctx, t, age, foot);
  }
  if (age < A.textLife) {
    figurePoint(t, 3, 40, 0, pt);
    const u = age / A.textLife;
    const y = pt[1] - A.textLift * TILE + (reduced ? 0 : A.textRise * (1 - Math.min(1, u * 3)));
    ctx.globalAlpha = u < 0.7 ? 1 : 1 - (u - 0.7) / 0.3;
    ctx.font = A.font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = A.textInk;
    ctx.strokeStyle = M.ink;
    const txt = ascendText(t, e);
    ctx.strokeText(txt, t.x, Math.max(18, y));
    ctx.fillStyle = ascendColor(t, e) || A.ringColor;
    ctx.fillText(txt, t.x, Math.max(18, y));
  }
  ctx.restore();
}
// Text des Aufstiegs: Pfadname (B-362) statt "Stufe 3!"
function ascendText(t, e) {
  const def = TOWER_TYPES[t.type];
  const m = def?.branches ? (e.branch === 'b' ? def.branches.b : def.master) : null;
  return m ? BF.text(m.name) : A.text;
}
function drawAscendSparks(ctx, t, age, foot) {
  {
    const n = takeBudget(budget, A.sparks);
    ctx.fillStyle = A.ringColor;
    ctx.strokeStyle = M.ink;
    ctx.lineWidth = 1.5;
    for (let i = 0; i < n; i++) {
      const u = (age - (i / Math.max(1, A.sparks - 1)) * A.sparkSpread) / A.sparkLife;
      if (u < 0 || u > 1) continue;
      ctx.globalAlpha = 1 - u;
      ctx.beginPath();
      star4(ctx, t.x + (hash01(i, t.x) - 0.5) * A.width * TILE, foot - u * A.sparkRise, A.sparkR);
      ctx.fill();
      ctx.stroke();
    }
  }
}

// Pfad A: je Turm eigene Aufstiegs-Teilchen in goldener Linie (Säule und Ring bleiben Gold); Menge zählt gegen maxParticles
function drawBranchBurstA(ctx, t, age, foot) {
  const AA = BF.a, ink = M.ink;
  const n = takeBudget(budget, AA.particles[t.type] || 0);
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = ink;
  const fade = (u) => (u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4);
  if (t.type === 'arrow') { // Fangnetz spannt sich am Boden, goldene Pfeile/Federn steigen, Krone funkelt
    const c = AA.arrow, u = clamp01(age / c.life), k = Math.min(1, u * 3);
    ctx.globalAlpha = fade(u);
    ctx.strokeStyle = c.rope;
    for (let r = 1; r <= c.netRings; r++) { ctx.beginPath(); ctx.ellipse(t.x, foot, c.netRx * k * r / c.netRings, c.netRx * k * r / c.netRings * A.ringFlat, 0, 0, TWO_PI); ctx.stroke(); }
    for (let i = 0; i < c.netSpokes; i++) { const a = (i / c.netSpokes) * Math.PI; line(ctx, t.x - Math.cos(a) * c.netRx * k, foot - Math.sin(a) * c.netRx * k * A.ringFlat, t.x + Math.cos(a) * c.netRx * k, foot + Math.sin(a) * c.netRx * k * A.ringFlat, c.rope, 1.5); }
    ctx.strokeStyle = ink;
    for (let i = 0; i < n; i++) {
      const v = (age - i * 0.09) / c.life;
      if (v < 0 || v > 1) continue;
      const x = t.x + (i - (n - 1) / 2) * 12, y = foot - v * c.rise;
      ctx.globalAlpha = 1 - v;
      ctx.fillStyle = i % 2 ? c.feather : c.crown;
      ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.lineTo(x + 3.5, y); ctx.lineTo(x, y + 8); ctx.lineTo(x - 3.5, y); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    const tw = 0.5 + 0.5 * Math.sin(age * 14);
    ctx.globalAlpha = fade(u) * tw; ctx.fillStyle = c.crown;
    ctx.beginPath(); star4(ctx, t.x, foot - c.crownAt, 7); ctx.fill(); ctx.stroke();
  } else if (t.type === 'cannon') { // brennender Boden, aufsteigende Flammen/Funken, Rauchring
    const c = AA.cannon, u = clamp01(age / c.life);
    ctx.globalAlpha = 0.6 * fade(u);
    ctx.fillStyle = c.flame;
    ctx.beginPath(); ctx.ellipse(t.x, foot, c.glowRx, c.glowRx * A.ringFlat, 0, 0, TWO_PI); ctx.fill();
    ctx.globalAlpha = 0.7 * (1 - u); ctx.strokeStyle = c.smoke; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(t.x, foot, c.smokeRx * Math.min(1, u * 1.6), c.smokeRx * Math.min(1, u * 1.6) * A.ringFlat, 0, 0, TWO_PI); ctx.stroke();
    ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
    for (let i = 0; i < n; i++) {
      const v = (age - i * 0.06) / c.life;
      if (v < 0 || v > 1) continue;
      const x = t.x + (i - (n - 1) / 2) * 10 + Math.sin(age * 12 + i) * 2, h = c.flameH * (1 - v * 0.5);
      ctx.globalAlpha = 1 - v;
      if (i % 2) { ctx.fillStyle = c.ember; ctx.beginPath(); star4(ctx, x, foot - v * c.rise, 3.5); ctx.fill(); ctx.stroke(); } else {
        ctx.fillStyle = c.flame; ctx.beginPath(); ctx.moveTo(x - 5, foot - 2); ctx.quadraticCurveTo(x - 3, foot - h * 0.6 - v * 20, x, foot - h - v * 20); ctx.quadraticCurveTo(x + 3, foot - h * 0.6, x + 5, foot - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = c.core; ctx.beginPath(); ctx.arc(x, foot - 5 - v * 8, 2.2, 0, TWO_PI); ctx.fill();
      }
    }
  } else if (t.type === 'frost') { // Eisfläche breitet sich aus, Kristalle sprießen, Flocken fallen
    const c = AA.frost, u = clamp01(age / c.life), k = Math.min(1, age / 0.4);
    ctx.globalAlpha = 0.75 * fade(u);
    ctx.fillStyle = c.white; ctx.strokeStyle = c.edge; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(t.x, foot, c.floorRx * k, c.floorRx * k * A.ringFlat, 0, 0, TWO_PI); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
    const shards = Math.ceil(n / 2);
    for (let i = 0; i < shards; i++) {
      const a = -Math.PI * (0.1 + 0.8 * (i / Math.max(1, shards - 1))), h = (c.shard[0] + (c.shard[1] - c.shard[0]) * hash01(i, t.x)) * k;
      const x = t.x + Math.cos(a) * c.floorRx * 0.6 * k, y = foot + Math.sin(a) * c.floorRx * 0.2;
      ctx.globalAlpha = fade(u); ctx.fillStyle = c.ice;
      ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x, y - h); ctx.lineTo(x + 4, y); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = c.white;
    for (let i = shards; i < n; i++) {
      const v = (age - (i - shards) * 0.1) / c.life;
      if (v < 0 || v > 1) continue;
      ctx.globalAlpha = 1 - v;
      ctx.beginPath(); star4(ctx, t.x + (hash01(i, t.y) - 0.5) * 70 + Math.sin(age * 4 + i) * 4, foot - 60 + v * c.fall, c.flakeR); ctx.fill(); ctx.stroke();
    }
  } else if (t.type === 'sniper') { // Fadenkreuz-Auge blinkt, Markierungsring, Falkenfedern
    const c = AA.sniper, u = clamp01(age / c.life), cy = foot - TILE * 1.1;
    const blink = Math.floor(age * 8) % 2 === 0 ? 1 : 0.45;
    ctx.globalAlpha = fade(u) * blink; ctx.strokeStyle = c.ring; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(t.x, cy, c.reticleR, 0, TWO_PI); ctx.stroke();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) line(ctx, t.x + dx * (c.reticleR - c.tick), cy + dy * (c.reticleR - c.tick), t.x + dx * (c.reticleR + c.tick), cy + dy * (c.reticleR + c.tick), c.ring, 2.5);
    ctx.fillStyle = c.mark; ctx.beginPath(); ctx.arc(t.x, cy, 3, 0, TWO_PI); ctx.fill();
    ctx.globalAlpha = 1 - u; ctx.strokeStyle = c.mark; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(t.x, foot, c.ringR * (0.4 + u), c.ringR * (0.4 + u) * A.ringFlat, 0, 0, TWO_PI); ctx.stroke();
    ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.fillStyle = c.feather;
    for (let i = 0; i < n; i++) {
      const v = (age - i * 0.1) / c.life;
      if (v < 0 || v > 1) continue;
      const x = t.x + (i - (n - 1) / 2) * 16 + v * 10 * (i % 2 ? 1 : -1), y = cy - 20 + v * c.drift;
      ctx.globalAlpha = 1 - v;
      ctx.beginPath(); ctx.ellipse(x, y, 3, 8, 0.6 * (i % 2 ? 1 : -1) + v * 2, 0, TWO_PI); ctx.fill(); ctx.stroke();
    }
  } else if (t.type === 'lightning') { // Gewitterwolke über dem Turm, Blitze schlagen ein, Funken
    const c = AA.lightning, u = clamp01(age / c.life), cy = foot - c.cloudLift;
    ctx.globalAlpha = fade(u); ctx.fillStyle = c.cloud; ctx.lineWidth = 2;
    for (const [dx, dy, r] of [[-18, 0, 13], [0, -6, 17], [18, 0, 12]]) { ctx.beginPath(); ctx.arc(t.x + dx, cy + dy, r, 0, TWO_PI); ctx.fill(); ctx.stroke(); }
    const seed = Math.floor(age * 20);
    for (let b = 0; b < Math.min(2, n); b++) {
      const bx = t.x + (b ? 14 : -14);
      const path = () => { ctx.beginPath(); ctx.moveTo(bx, cy + 10); for (let k = 1; k <= c.kinks; k++) ctx.lineTo(bx + (k % 2 ? 1 : -1) * c.amp * hash01(k, b + seed), cy + 10 + (c.boltLen * k) / c.kinks); };
      ctx.globalAlpha = (0.5 + 0.5 * hash01(seed, b)) * (1 - u);
      ctx.strokeStyle = ink; ctx.lineWidth = 5; path(); ctx.stroke();
      ctx.strokeStyle = c.bolt; ctx.lineWidth = 2.5; path(); ctx.stroke();
    }
    ctx.fillStyle = c.spark; ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
    for (let i = 0; i < n; i++) {
      const v = (age - 0.1 - i * 0.12) / c.life;
      if (v < 0 || v > 1) continue;
      ctx.globalAlpha = 1 - v;
      ctx.beginPath(); star4(ctx, t.x + (i - 1) * 18, foot - 10 - v * 40, 4.5); ctx.fill(); ctx.stroke();
    }
  }
  ctx.lineCap = 'butt';
}

// B-362: Teilchen des Pfad-B-Aufstiegs, je Turm eigene Form (Tuerme-Pfadmerkmal.md); Menge zählt gegen maxParticles
function drawBranchBurst(ctx, e, t, age, foot) {
  const col = ascendColor(t, e);
  const n = takeBudget(budget, BF.particles[t.type] || 0);
  const ink = M.ink;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = ink;
  ctx.fillStyle = col;
  if (t.type === 'arrow') { // Giftdrop steigen, Pfütze am Boden
    const c = BF.arrow, u0 = clamp01(age / c.life);
    ctx.globalAlpha = 0.55 * (1 - u0);
    ctx.beginPath(); ctx.ellipse(t.x, foot, c.puddleRx * Math.min(1, u0 * 3), c.puddleRx * Math.min(1, u0 * 3) * A.ringFlat, 0, 0, TWO_PI); ctx.fill();
    for (let i = 0; i < n; i++) {
      const u = (age - i * 0.08) / c.life;
      if (u < 0 || u > 1) continue;
      ctx.globalAlpha = 1 - u;
      ctx.beginPath(); ctx.arc(t.x + (i - (n - 1) / 2) * 9, foot - u * c.rise, c.r * (1 - u * 0.4), 0, TWO_PI); ctx.fill(); ctx.stroke();
    }
  } else if (t.type === 'cannon') { // Eisensplitter fliegen, Staubring
    const c = BF.cannon, u0 = clamp01(age / c.life);
    ctx.globalAlpha = 0.6 * (1 - u0);
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(t.x, foot, c.dustRx * u0, c.dustRx * u0 * A.ringFlat, 0, 0, TWO_PI); ctx.stroke();
    ctx.lineWidth = 2;
    for (let i = 0; i < n; i++) {
      const u = age / c.life;
      if (u > 1) break;
      const a = -Math.PI * (0.15 + 0.7 * (i / Math.max(1, n - 1)));
      const d = (c.dist[0] + (c.dist[1] - c.dist[0]) * hash01(i, t.x)) * Math.min(1, u * 2.2);
      ctx.globalAlpha = 1 - u;
      ctx.save(); ctx.translate(t.x + Math.cos(a) * d, foot - 10 + Math.sin(a) * d); ctx.rotate(u * 5 + i);
      ctx.beginPath(); ctx.rect(-c.w / 2, -c.h / 2, c.w, c.h); ctx.fill(); ctx.stroke(); ctx.restore();
    }
  } else if (t.type === 'frost') { // Eisspitzen wachsen aus dem Boden
    const c = BF.frost;
    for (let i = 0; i < n; i++) {
      const u = age / c.life;
      if (u > 1) break;
      const h = (c.h[0] + (c.h[1] - c.h[0]) * hash01(i, t.y)) * clamp01((age - i * 0.04) / c.grow);
      const x = t.x + (i - (n - 1) / 2) * 11, y = foot - 2 + (i % 2) * 4;
      ctx.globalAlpha = u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4;
      ctx.beginPath(); ctx.moveTo(x - c.w / 2, y); ctx.lineTo(x, y - h); ctx.lineTo(x + c.w / 2, y); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (t.type === 'sniper') { // Strahl quer durch das Feld, Ringe
    const c = BF.sniper, by = foot - TILE * 0.8;
    const u = clamp01(age / c.beamLife), len = c.beamLen * u;
    ctx.globalAlpha = 1 - u * u;
    ctx.lineCap = 'round';
    ctx.strokeStyle = ink; ctx.lineWidth = c.beamW + 3;
    ctx.beginPath(); ctx.moveTo(t.x - len / 2, by); ctx.lineTo(t.x + len / 2, by); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = c.beamW;
    ctx.beginPath(); ctx.moveTo(t.x - len / 2, by); ctx.lineTo(t.x + len / 2, by); ctx.stroke();
    ctx.lineWidth = 2.5;
    for (let i = 0; i < n; i++) {
      const v = (age - i * 0.1) / c.ringLife;
      if (v < 0 || v > 1) continue;
      ctx.globalAlpha = 1 - v;
      ctx.beginPath(); ctx.ellipse(t.x, by, c.ringR * (1 + v * 2), c.ringR * (1 + v * 2) * 0.5, 0, 0, TWO_PI); ctx.stroke();
    }
  } else if (t.type === 'lightning') { // zwei Zickzack-Ketten um den Turm, Sterne an den Knoten
    const c = BF.lightning, u = age / c.life;
    if (u <= 1) {
      const cy = foot - TILE * 1.1;
      ctx.globalAlpha = (0.5 + 0.5 * hash01(Math.floor(age * 30), t.x)) * (1 - u);
      ctx.lineCap = 'round';
      for (let ch = 0; ch < n; ch++) {
        const path = () => {
          ctx.beginPath();
          for (let k = 0; k <= c.kinks; k++) {
            const a = (k / c.kinks) * Math.PI * (ch ? 1 : -1) + Math.PI * 0.05;
            const r = c.reach + (k % 2 ? c.amp : -c.amp) * (0.6 + hash01(k, ch + Math.floor(age * 30)));
            const px = t.x + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.9;
            if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py);
          }
        };
        ctx.strokeStyle = ink; ctx.lineWidth = 5; path(); ctx.stroke();
        ctx.strokeStyle = col; ctx.lineWidth = 2.5; path(); ctx.stroke();
      }
      ctx.fillStyle = '#fff6a8';
      for (let k = 0; k < 3; k++) { ctx.lineWidth = 1.5; ctx.strokeStyle = ink; ctx.beginPath(); star4(ctx, t.x + (k - 1) * c.reach * 0.9, cy - Math.abs(k - 1) * 12, c.starR); ctx.fill(); ctx.stroke(); }
    }
  }
  ctx.lineCap = 'butt';
}

// ---------- B-362: Schuss/Treffer-Spuren Pfad B (Tuerme-Pfadmerkmal.md, pfad-motion.json "treffer") ----------
// Dosenpunkte über dem Lebensbalken: bis 5 Kreise, gefüllt je Dosis
function drawPoisonDots(ctx, x, y, n) {
  const c = H.poison;
  if (!ok(x, y)) return;
  ctx.save();
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = c.dotInkW;
  for (let i = 0; i < c.dots; i++) {
    const px = x + (i - (c.dots - 1) / 2) * c.dotGap;
    ctx.beginPath();
    ctx.arc(px, y, c.dotR, 0, TWO_PI);
    ctx.fillStyle = S.branch.colors.arrow;
    ctx.globalAlpha = i < n ? 1 : 0.25;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.stroke();
  }
  ctx.restore();
}
// Giftwolke: vier Kreise wachsen, steigen leicht und verblassen
function drawPoisonCloud(ctx, e, reduced) {
  if (!ok(e.x, e.y)) return;
  const c = H.poison, u = clamp01(ageOf(e) / c.life);
  const n = takeBudget(budget, c.puffs.length);
  ctx.save();
  ctx.fillStyle = S.branch.colors.arrow;
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = c.alpha * (1 - u);
  for (let i = 0; i < n; i++) {
    const [dx, dy, r] = c.puffs[i];
    const g = reduced ? 1 : 0.5 + 0.5 * clamp01(u / c.grow);
    ctx.beginPath();
    ctx.arc(e.x + dx, e.y + dy - (reduced ? 0 : u * 8), r * g, 0, TWO_PI);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
// Eiskäfig: fünf Spitzen vor dem Ziel, wachsen in kurzer Zeit, verschwinden mit dem Einfrieren
function drawIceCage(ctx, e, reduced) {
  if (!ok(e.x, e.y)) return;
  const c = H.cage, age = ageOf(e), u = clamp01(age / e.max);
  const foot = e.y + S.enemyFoot * U;
  ctx.save();
  ctx.fillStyle = '#bfeaf8';
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = c.inkW;
  ctx.lineJoin = 'round';
  ctx.globalAlpha = u < 0.85 ? 1 : 1 - (u - 0.85) / 0.15;
  for (let i = 0; i < c.spikes; i++) {
    const h = (c.h[0] + (c.h[1] - c.h[0]) * hash01(i, 7)) * (reduced ? 1 : clamp01((age - i * 0.03) / c.grow));
    const x = e.x + (i - (c.spikes - 1) / 2) * (c.w + 3), y = foot + (i % 2 ? 3 : -2);
    ctx.beginPath();
    ctx.moveTo(x - c.w / 2, y);
    ctx.lineTo(x + (i - 2) * 1.2, y - h);
    ctx.lineTo(x + c.w / 2, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
// Zähl-Rauten über dem Ziel: gefüllt = Treffer seit dem letzten Einfrieren
function drawIceCount(ctx, e) {
  if (!ok(e.x, e.y)) return;
  const c = H.cage, u = clamp01(ageOf(e) / e.max);
  ctx.save();
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = c.inkW;
  ctx.lineJoin = 'round';
  ctx.globalAlpha = u < 0.7 ? 1 : 1 - (u - 0.7) / 0.3;
  for (let i = 0; i < e.of; i++) {
    const x = e.x + (i - (e.of - 1) / 2) * c.diamondGap, y = e.y - c.diamondLift, r = c.diamondR;
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.75, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.75, y); ctx.closePath();
    ctx.fillStyle = S.branch.colors.frost;
    ctx.save();
    ctx.globalAlpha *= i < e.n ? 1 : 0.3;
    ctx.fill();
    ctx.restore();
    ctx.stroke();
  }
  ctx.restore();
}
// Stoßring der Belagerungskanone am Einschlag, zwei Pfeilspitzen in Stoßrichtung
function drawKnockRing(ctx, e, reduced) {
  if (!ok(e.x, e.y, e.toX, e.toY)) return;
  const c = H.knock, u = clamp01(ageOf(e) / c.life);
  const foot = e.y + S.enemyFoot * U;
  ctx.save();
  ctx.globalAlpha = 1 - u;
  const k = reduced ? 1 : 0.4 + 0.6 * clamp01(u / c.fade);
  ctx.beginPath();
  ctx.ellipse(e.x, foot, c.rx * k, c.ry * k, 0, 0, TWO_PI);
  ctx.strokeStyle = M.ink;
  ctx.lineWidth = c.inkW;
  ctx.stroke();
  ctx.strokeStyle = S.branch.colors.cannon;
  ctx.lineWidth = c.ringW;
  ctx.stroke();
  const dx = e.toX - e.x, dy = e.toY - e.y, len = Math.hypot(dx, dy);
  if (len > 1 && u < c.fade) {
    const ux = dx / len, uy = dy / len, a = c.chevron / 2;
    ctx.globalAlpha = 1 - u / c.fade;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const col of [[M.ink, c.chevronW + 2], [S.branch.colors.cannon, c.chevronW]]) {
      ctx.strokeStyle = col[0];
      ctx.lineWidth = col[1];
      for (let i = 0; i < 2; i++) {
        const cx = e.x + ux * (c.chevronGap * (i + 1) + (reduced ? 0 : u * 18)), cy = e.y + uy * (c.chevronGap * (i + 1) + (reduced ? 0 : u * 18));
        ctx.beginPath();
        ctx.moveTo(cx - ux * a - uy * a, cy - uy * a + ux * a);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx - ux * a + uy * a, cy - uy * a - ux * a);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}
// Laser: Strahl vom Turm bis ans Linienende, Ring je Treffer (versetzt)
function drawPierceBeam(ctx, e, reduced) {
  const t = towerById.get(e.towerId);
  if (!t || !ok(e.x, e.y, e.endX, e.endY)) return;
  const c = H.pierce, age = ageOf(e);
  const col = S.branch.colors.sniper;
  ctx.save();
  if (age < c.beamLife) {
    towerMuzzle(t, 3, pt);
    const x1 = e.endX + e.dirX * c.ext, y1 = e.endY + e.dirY * c.ext;
    ctx.globalAlpha = 1 - (reduced ? 0 : (age / c.beamLife) * 0.6);
    ctx.lineCap = 'round';
    for (const [color, w] of [[M.ink, c.inkW], [col, c.beamW], [c.core, c.coreW]]) line(ctx, pt[0], pt[1], x1, y1, color, w);
  }
  const n = takeBudget(budget, e.hits.length);
  for (let i = 0; i < n; i++) {
    const v = (age - i * c.ringStagger) / c.ringLife;
    if (v < 0 || v > 1) continue;
    const r = c.ringR * (reduced ? 1 : 0.5 + v * 0.8);
    ctx.globalAlpha = 1 - v;
    ctx.beginPath();
    ctx.arc(e.hits[i].x, e.hits[i].y, r, 0, TWO_PI);
    ctx.strokeStyle = M.ink;
    ctx.lineWidth = c.ringW + 2.5;
    ctx.stroke();
    ctx.strokeStyle = col;
    ctx.lineWidth = c.ringW;
    ctx.stroke();
  }
  ctx.restore();
}
// Kettenblitz: weiße Zickzackkette mit rosa Schein über alle Ziele, Stern je Knoten
function drawChainBolt(ctx, e, reduced) {
  const pts = e.points;
  if (!Array.isArray(pts) || pts.length < 2) return;
  const c = H.chain, a = clamp01(e.ttl / e.max / c.hold); // bleibt voll sichtbar, blendet erst am Ende aus
  const step = reduced ? 0 : Math.floor((e.ttl || 0) * c.flicker);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = a;
  const path = () => {
    ctx.beginPath();
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1], q = pts[i];
      if (!ok(p.x, p.y, q.x, q.y)) continue;
      const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy) || 1;
      ctx.moveTo(p.x, p.y);
      for (let k = 1; k < c.kinks; k++) {
        const off = (k % 2 ? 1 : -1) * c.amp * (0.5 + 0.5 * hash01(i * 7 + k, step));
        ctx.lineTo(p.x + (dx * k) / c.kinks - (dy / len) * off, p.y + (dy * k) / c.kinks + (dx / len) * off);
      }
      ctx.lineTo(q.x, q.y);
    }
  };
  path(); ctx.strokeStyle = c.glow; ctx.lineWidth = c.inkW + 4; ctx.globalAlpha = a * c.glowAlpha; ctx.stroke();
  ctx.globalAlpha = a;
  path(); ctx.strokeStyle = M.ink; ctx.lineWidth = c.inkW; ctx.stroke();
  path(); ctx.strokeStyle = c.color; ctx.lineWidth = c.w; ctx.stroke();
  ctx.fillStyle = c.node;
  ctx.lineWidth = c.nodeInkW;
  const n = takeBudget(budget, pts.length - 1);
  for (let i = 1; i <= n; i++) {
    if (!ok(pts[i].x, pts[i].y)) continue;
    ctx.beginPath();
    star4(ctx, pts[i].x, pts[i].y, c.starR);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
