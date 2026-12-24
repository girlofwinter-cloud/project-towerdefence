// B-257: Optik von Gift und Fangnetz (nur Zeichnen, keine Spiel-Logik).
// Bauvorlagen: docs/design/elemente/Effekte-Gift.md und Effekte-Netz.md. Werte in POISON_FX und MASTER_FX.net (config.js).
// Gegner: Giftdosen (Tropfen, Bodenring, Blasen), Fangnetz (Kuppel, Restzeit-Ring). Geschoss: Netzbündel.
// Effekte: Heilsperre-Zeichen, zerrissenes Netz am Boss. Transparenz nur über globalAlpha innerhalb von save/restore.
import { POISON_FX as P, MASTER_FX, TILE } from './config.js';
import { createBudget, resetBudget, takeBudget } from './tower-fx.js';
import { parsePathD, tracePath } from './svg-figure.js';

const TWO_PI = Math.PI * 2;
const N = MASTER_FX.net;
const MAX_DOSES = P.bubbles.r.length; // 3 Dosen = 3 Drittel des Rings
const RING_START = (-150 * Math.PI) / 180;

// Gemeinsame Teilchen-Obergrenze je Bild (Stufe-3-Effekte und Giftblasen, MASTER_FX.maxParticles).
// Blasen lassen den Spuren des Mehrfachschusses immer maxTrails übrig (bei Mangel entfallen Blasen zuerst).
export const fxBudget = createBudget(MASTER_FX.maxParticles);
let nets = 0;
// Einmal je Bild vor den Figuren aufrufen (über beginMasterFx)
export function beginPoisonFx() {
  resetBudget(fxBudget);
  nets = 0;
}

// Formen der Bauvorlagen (Bezugsboxen: Tropfen 12 x 17, Heilsperre 30 x 30, Netz 92 x 73,6)
const DROP = parsePathD('M6 0 C6 0 0 8 0 11.5 A6 6 0 0 0 12 11.5 C12 8 6 0 6 0Z');
const DROP_BOX = [12, 17];
const BLOCK_BOX = P.block.box;
const BLOCK_PLUS = parsePathD('M15 7 V23 M7 15 H23');
const BLOCK_SLASH = parsePathD('M6.5 23.5 L23.5 6.5');
const DOME_W = 92;
const DOME_H = 73.6;
const NET_DOME = parsePathD('M4 73.6 Q46 -40.5 88 73.6 M16.6 73.6 Q46 -7.4 75.4 73.6 M7.4 40.5 Q46 25.8 84.6 40.5 M4.6 58.9 Q46 47.8 87.4 58.9 M27.6 8.8 Q23 44.2 27.6 73.6 M46 1.5 V73.6 M64.4 8.8 Q69 44.2 64.4 73.6');
const NET_KNOTS = [[0.3, 0.45], [0.5, 0.38], [0.7, 0.45], [0.3, 0.72], [0.5, 0.68], [0.7, 0.72]]; // Anteile von w, h
const NET_FEET = [[4, DOME_H], [88, DOME_H]];
const NET_TORN = parsePathD('M4 73.6 Q27.6 11 42.3 22 M88 73.6 Q73.6 36.8 57 30.9 M18.4 73.6 Q23 44.2 33.1 36.8');

const clamp01 = (v) => (v > 0 ? (v < 1 ? v : 1) : 0);
const fin = (...v) => v.every(Number.isFinite);

// ---------- Gift ----------
// Anzahl sichtbarer Dosen 0..3 (kaputte Werte: 0; abgelaufenes Gift: 0)
export function poisonDoses(e, time) {
  const n = Math.floor(e?.poisonStacks);
  if (!(n > 0)) return 0;
  if (Number.isFinite(time) && Number.isFinite(e.poisonUntil) && !(time < e.poisonUntil)) return 0;
  return Math.min(MAX_DOSES, n);
}

// Bodenring um den Fußpunkt, 3 Drittel (je seg Anteil Strich); gefüllt so viele wie Dosen, oben links beginnend
export function drawPoisonRing(ctx, x, foot, n, big = 1) {
  if (!(n > 0) || !fin(x, foot)) return;
  const R = P.ring;
  const rx = R.rx * TILE * (big > 0 ? big : 1);
  const ry = rx * R.flat;
  const third = TWO_PI / MAX_DOSES;
  ctx.save();
  ctx.lineCap = 'butt';
  ctx.globalAlpha = R.inkAlpha;
  ctx.strokeStyle = P.ink;
  ctx.lineWidth = R.inkW;
  for (let i = 0; i < MAX_DOSES; i++) {
    ctx.beginPath();
    ctx.ellipse(x, foot, rx, ry, 0, RING_START + i * third, RING_START + (i + R.seg) * third);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = P.head;
  ctx.lineWidth = R.w;
  for (let i = 0; i < Math.min(n, MAX_DOSES); i++) {
    ctx.beginPath();
    ctx.ellipse(x, foot, rx, ry, 0, RING_START + i * third, RING_START + (i + R.seg) * third);
    ctx.stroke();
  }
  ctx.restore();
}

// Tropfen rechts neben dem Lebensbalken, einer je Dosis (bis dropMax, ab dropRow in einer Reihe darüber):
// left = rechte Balkenkante + Abstand, bottom = Unterkante des Balkens
export function drawPoisonDrops(ctx, left, bottom, n) {
  if (!(n > 0) || !fin(left, bottom)) return;
  const [w, h] = P.drop;
  const sx = w / DROP_BOX[0], sy = h / DROP_BOX[1];
  ctx.save();
  ctx.fillStyle = P.head;
  ctx.strokeStyle = P.ink;
  ctx.lineJoin = 'round';
  for (let i = 0; i < Math.min(n, P.dropMax); i++) {
    ctx.save();
    ctx.translate(left + (i % P.dropRow) * (w + P.dropGap), bottom - h - Math.floor(i / P.dropRow) * (h + P.dropGap));
    ctx.scale(sx, sy);
    ctx.beginPath();
    tracePath(ctx, DROP);
    ctx.fillStyle = P.head;
    ctx.fill();
    ctx.lineWidth = P.dropInkW / Math.min(sx, sy);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(4, 12, 2, 0, TWO_PI); // Glanzpunkt
    ctx.fillStyle = P.gloss;
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// Blasen steigen vom Bauch auf (je Dosis eine, versetzt); reduced: keine
export function drawPoisonBubbles(ctx, x, foot, figH, n, time, id = 0, reduced = false) {
  if (reduced || !(n > 0) || !fin(x, foot, figH, time)) return;
  const B = P.bubbles;
  ctx.save();
  ctx.fillStyle = P.head;
  ctx.strokeStyle = P.ink;
  ctx.lineWidth = B.inkW;
  for (let i = 0; i < Math.min(n, MAX_DOSES); i++) {
    if (fxBudget.left <= MASTER_FX.multishot.maxTrails || !takeBudget(fxBudget, 1)) break;
    const t = time + i * B.stagger + (Number.isFinite(id) ? id : 0) * 0.37;
    const age = t - Math.floor(t / B.life) * B.life;
    const u = age / B.life;
    ctx.globalAlpha = 1 - u;
    ctx.beginPath();
    ctx.arc(x + (i - 1) * B.r[0] * 2, foot - B.belly * figH - u * B.rise, B.r[i], 0, TWO_PI);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

// Heilsperre: ink-Kreis, Plus in heal, roter Strich; Pop scale 1,3 -> 1 (reduced: kein Pop)
export function drawHealBlocked(ctx, x, y, age, reduced = false) {
  if (!fin(x, y)) return;
  const C = P.block;
  const a = Number.isFinite(age) && age > 0 ? age : 0;
  const pop = reduced || a >= C.pop[1] ? 1 : C.pop[0] - (C.pop[0] - 1) * (a / C.pop[1]);
  const s = ((2 * C.r) / BLOCK_BOX) * pop;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(-BLOCK_BOX / 2, -BLOCK_BOX / 2);
  ctx.beginPath();
  ctx.arc(BLOCK_BOX / 2, BLOCK_BOX / 2, BLOCK_BOX / 2 - 2, 0, TWO_PI); // Kreis r 13 der Bezugsbox
  ctx.fillStyle = P.ink;
  ctx.fill();
  ctx.lineCap = 'round';
  ctx.beginPath();
  tracePath(ctx, BLOCK_PLUS);
  ctx.strokeStyle = C.plus;
  ctx.lineWidth = C.plusW / s;
  ctx.stroke();
  ctx.beginPath();
  tracePath(ctx, BLOCK_SLASH);
  ctx.strokeStyle = P.ink;
  ctx.lineWidth = C.slashInkW / s;
  ctx.stroke();
  ctx.strokeStyle = C.slash;
  ctx.lineWidth = C.slashW / s;
  ctx.stroke();
  ctx.restore();
}

// ---------- Fangnetz ----------
// Restzeit-Anteil 0..1 eines gefangenen Gegners (nicht gefangen oder kaputte Zeiten: 0)
export function netRest(e, time) {
  if (!e || !e.netted || !Number.isFinite(time)) return 0;
  const left = e.netUntil - time;
  if (!(left > 0) || !(e.netTotal > 0)) return 0;
  return Math.min(1, left / e.netTotal);
}

// Deckkraft des Netzes: verschwindet in den letzten fade Sekunden
export function netAlpha(e, time) {
  return clamp01((e.netUntil - time) / N.fade);
}

// Bodenring: Bogen = Restzeit, beginnt oben, läuft gegen den Uhrzeigersinn ab; Glutling in lava
export function drawNetRing(ctx, x, foot, rest, big = 1, ember = false) {
  const r = clamp01(rest);
  if (!(r > 0) || !fin(x, foot)) return;
  const R = N.ring;
  const rx = R.rx * TILE * (big > 0 ? big : 1);
  const ry = rx * R.flat;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.globalAlpha = R.inkAlpha;
  ctx.strokeStyle = N.ink;
  ctx.lineWidth = R.inkW;
  ctx.beginPath();
  ctx.ellipse(x, foot, rx, ry, 0, 0, TWO_PI);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = ember ? N.ember.ring : R.color;
  ctx.lineWidth = R.w;
  ctx.beginPath();
  ctx.ellipse(x, foot, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 - r * TWO_PI, true);
  ctx.stroke();
  ctx.restore();
}

// Kuppel über dem Gefangenen (Breite dome[0] x Figurbreite, Fuß auf foot); höchstens maxNets je Bild.
// Rückgabe: true, wenn gezeichnet
export function drawNetDome(ctx, x, foot, figW, alpha = 1, ember = false, time = 0, reduced = false) {
  if (!fin(x, foot, figW) || !(figW > 0) || !(alpha > 0) || nets >= N.maxNets) return false;
  nets++;
  const w = N.dome[0] * figW;
  const k = w / DOME_W;
  const E = N.ember;
  const flicker = ember && !reduced && Number.isFinite(time) ? E.flicker[0] + (E.flicker[1] - E.flicker[0]) * (0.5 + 0.5 * Math.cos((TWO_PI * time) / E.period)) : 1;
  ctx.save();
  ctx.globalAlpha = clamp01(alpha) * flicker;
  ctx.translate(x - w / 2, foot - DOME_H * k);
  ctx.scale(k, k);
  strokeRope(ctx, NET_DOME, k, ember ? E.rope : N.rope);
  ctx.strokeStyle = N.ink;
  ctx.lineWidth = N.weightInkW / k;
  ctx.fillStyle = ember ? E.rope : N.rope;
  for (const [fx, fy] of NET_KNOTS) {
    ctx.beginPath();
    ctx.arc(fx * DOME_W, fy * DOME_H, N.knotR / k, 0, TWO_PI);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = N.weight;
  for (const [fx, fy] of NET_FEET) {
    ctx.beginPath();
    ctx.arc(fx, fy, N.footWeightR / k, 0, TWO_PI);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
  return true;
}

// Boss zerreißt das Netz: 3 lose Seilstücke auf der Figur (Deckkraft vom Aufrufer)
export function drawNetTorn(ctx, x, foot, figW, alpha = 1) {
  if (!fin(x, foot, figW) || !(figW > 0) || !(alpha > 0)) return;
  const w = N.dome[0] * figW;
  const k = w / DOME_W;
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.translate(x - w / 2, foot - DOME_H * k);
  ctx.scale(k, k);
  strokeRope(ctx, NET_TORN, k, N.rope);
  ctx.restore();
}

// Deckkraft des zerrissenen Netzes nach Alter: life sichtbar, dann in fade ausblenden
export function netTornAlpha(age) {
  const T = N.torn;
  if (!Number.isFinite(age) || age < 0) return 0;
  return age < T.life ? 1 : clamp01(1 - (age - T.life) / T.fade);
}

function strokeRope(ctx, cmds, k, rope) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  tracePath(ctx, cmds);
  ctx.strokeStyle = N.ink;
  ctx.lineWidth = N.inkW / k;
  ctx.stroke();
  ctx.strokeStyle = rope;
  ctx.lineWidth = N.ropeW / k;
  ctx.stroke();
}

// Netzbündel im Flug (Mitte x, y; angle: Drehung, reduced: 0). Gewichte auf den Diagonalen, Seil-Kreuz.
export function drawNetBundle(ctx, x, y, angle = 0) {
  if (!fin(x, y)) return;
  const o = N.weightOff;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Number.isFinite(angle) ? angle : 0);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-o, -o); ctx.lineTo(o, o);
  ctx.moveTo(o, -o); ctx.lineTo(-o, o);
  ctx.strokeStyle = N.ink;
  ctx.lineWidth = N.inkW;
  ctx.stroke();
  ctx.strokeStyle = N.rope;
  ctx.lineWidth = N.ropeW;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, N.bundleR, 0, TWO_PI);
  ctx.fillStyle = N.rope;
  ctx.fill();
  ctx.strokeStyle = N.ink;
  ctx.lineWidth = N.ropeW;
  ctx.stroke();
  const c = N.bundleR * Math.SQRT1_2;
  ctx.beginPath();
  ctx.moveTo(-c, -c); ctx.lineTo(c, c);
  ctx.moveTo(c, -c); ctx.lineTo(-c, c);
  ctx.strokeStyle = N.cross;
  ctx.lineWidth = N.charge.crossW;
  ctx.stroke();
  ctx.fillStyle = N.weight;
  ctx.strokeStyle = N.ink;
  ctx.lineWidth = N.weightInkW;
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    ctx.beginPath();
    ctx.arc(sx * o, sy * o, N.weightR, 0, TWO_PI);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
