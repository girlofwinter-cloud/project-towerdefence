// Mondspiegel: erzeugt Szene-SVG, Figuren, positions.json, motion.json, hindernisse.json
import fs from 'fs';
import { K, rnd, R, f, P, L, E, Ci, poly, line, smooth, blob, halo, star, wrap } from './lib.mjs';
const D = new URL('../', import.meta.url).pathname;
const C = {
  sky: '#17183b', sky2: '#222454', cloud: '#34366c', mount: '#262858',
  g1: '#3a3763', g2: '#46406e', gd: '#2b2a50',
  row: ['#655989', '#7d6a8d'], riser: '#352d5c', rowL: '#d6bcb0', joint: '#4e4274',
  st: '#b9a7ae', stL: '#e9dccd', stD: '#83718f',
  m: '#d8c9c4', mL: '#f7ecdd', mD: '#9a88a6', mS: '#6d5f86',
  path: '#dbc6a4', pathL: '#efdfbf', pathE: '#a58a78',
  silver: '#dfe8ff', silver2: '#a9bbee', indigo: '#2c2f6e',
  gold: '#e8bd62', goldL: '#ffe6a6', goldD: '#a7762c',
  flame: '#ff9a3c', flameL: '#ffd36b', water: '#2b4a8c', waterL: '#7f9fe0',
  cyp: '#1f3b4a', cypL: '#33586a', olive: '#4a6a66', oliveL: '#8aa596', rock: '#55507a', rockL: '#7b74a0',
  wood: '#7a5348', woodL: '#a97862', woodD: '#553640', rope: '#d9c08a',
};
export const T = (c, r) => [70 + 40 * c, 70 + 40 * r];
export const WP = [[-1, 6], [2, 6], [2, 4], [5, 4], [5, 1], [14, 1], [14, 4], [17, 4], [17, 11], [14, 11], [14, 8], [12, 8], [12, 6], [7, 6], [7, 8], [5, 8], [5, 11], [8, 11]];
export const pathTiles = (() => { const s = new Set(); for (let i = 1; i < WP.length; i++) { let [c, r] = WP[i - 1]; const [c1, r1] = WP[i]; for (;;) { if (c >= 0) s.add(c + ',' + r); if (c === c1 && r === r1) break; c += Math.sign(c1 - c); r += Math.sign(r1 - r); } } return s; })();

// ---------- Hindernisse ----------
function rect(c, r, w, h) { const o = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) o.push([c + i, r + j]); return o; }
export const BLOCKS = [
  { name: 'Quelle mit Mondspiegel', tiles: rect(9, 9, 2, 4) },
  { name: 'Zuschauer 1 (Der Alte)', tiles: rect(0, 8, 2, 3) },
  { name: 'Zuschauer 2 (Die Schalentraegerin)', tiles: rect(2, 0, 2, 3) },
  { name: 'Zuschauer 3 (Die Lorbeerfrau)', tiles: rect(9, 2, 2, 3) },
  { name: 'Zuschauer 4 (Der Leierspieler)', tiles: rect(16, 0, 2, 3) },
  { name: 'Zuschauer 5 (Der Waechter)', tiles: rect(18, 8, 2, 3) },
  { name: 'Parodos-Tor Nord', tiles: rect(0, 3, 2, 3) },
  { name: 'Parodos-Mauer Sued', tiles: rect(0, 7, 3, 1) },
  { name: 'Gestuerzte Riesenmaske am Eingang', tiles: rect(3, 5, 2, 2) },
  { name: 'Saeulenpaar am Eingang', tiles: rect(2, 3, 2, 1) },
  { name: 'Tragoedienmaske', tiles: rect(7, 3, 2, 2) },
  { name: 'Komoedienmaske', tiles: rect(11, 3, 2, 2) },
  { name: 'Goettermaschine mit Theatermond', tiles: rect(14, 5, 3, 3) },
  { name: 'Uralter Olivenbaum in den Raengen', tiles: [...rect(0, 11, 3, 3), [3, 11], [3, 12], [3, 13]] },
  { name: 'Vergessene Riesensandale', tiles: rect(18, 12, 2, 2) },
  { name: 'Oelbecken', tiles: [[7, 12], [12, 12]] },
];

// Zuschauer: Fusspunkt = Unterkante Mitte der 2x2-Grundflaeche
export const SEATS = [[90, 490], [170, 170], [450, 250], [730, 170], [810, 490]];
export const MIRROR = [450, 462]; // Spiegelmitte = Strahlursprung
export const TARGET = SEATS.map(([x, y]) => [x, y - 62]);
export const HAENGE = [642, 264]; // Aufhaengung des Theatermonds

// ---------- Weg ----------
function roundPts(wp, rad = 28) {
  const out = [wp[0]];
  for (let i = 1; i < wp.length - 1; i++) {
    const a = wp[i - 1], b = wp[i], c = wp[i + 1];
    const u = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const i1 = u(b, a), o1 = u(b, c);
    for (let k = 0; k <= 6; k++) { const t = k / 6, m = 1 - t; const p0 = [b[0] + i1[0] * rad, b[1] + i1[1] * rad], p2 = [b[0] + o1[0] * rad, b[1] + o1[1] * rad]; out.push([m * m * p0[0] + 2 * m * t * b[0] + t * t * p2[0], m * m * p0[1] + 2 * m * t * b[1] + t * t * p2[1]]); }
  }
  out.push(wp.at(-1)); return out;
}
function densify(pts, step = 12) {
  const out = [];
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(l / step));
    for (let k = i > 1 ? 1 : 0; k <= n; k++) out.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n, (bx - ax) / l, (by - ay) / l]);
  }
  return out;
}
export const WPX = (() => { const p = WP.map(([c, r]) => T(c, r)); p[0] = [-350, 310]; p[p.length - 1] = [412, 510]; return p; })();
export const ROUTE = roundPts(WPX);
export const SPINE = densify(ROUTE);
const pathDist = (x, y) => Math.min(...SPINE.map((p) => Math.hypot(p[0] - x, p[1] - y)));
function ribbon(half, jit, sd) {
  const side = (s) => SPINE.map((p, i) => { const w = half + Math.sin(i * .83 + sd + s) * jit + Math.sin(i * .29 + s * 2 + sd) * jit; return [p[0] - p[3] * w * s, p[1] + p[2] * w * s]; });
  return smooth([...side(1), ...side(-1).reverse()]);
}
function path() {
  let s = P(ribbon(24, 2, 1), '#14132f', 0, { opacity: .55 });
  s += P(ribbon(20, 1.8, 2), C.pathE, 2.8) + P(ribbon(16.5, 1.5, 3), '#c4ab8c') + P(ribbon(13.5, 1.8, 4), C.path);
  SPINE.forEach((p, i) => {
    if (i % 3 === 0) s += P(blob(p[0] + R(-6, 6), p[1] + R(-6, 6), R(4, 9), R(3, 6), 6, .3), rnd() < .6 ? C.pathL : '#cdb593', 0, { opacity: .85 });
    if (i % 2 === 1) s += E(p[0] + R(-11, 11), p[1] + R(-11, 11), R(.9, 2.1), R(.8, 1.5), '#8d7260', 0, { opacity: .75 });
    if (i % 4 === 2) { const s2 = (i / 4 | 0) % 2 ? 4 : -4, x = p[0] - p[3] * s2, y = p[1] + p[2] * s2; s += E(x, y, p[2] ? 3.6 : 2.3, p[2] ? 2.3 : 3.6, '#b79a7c', 0, { opacity: .7 }); }
    if (i % 17 === 8) { const side = (i % 2) ? 1 : -1; s += star(p[0] - p[3] * 14 * side, p[1] + p[2] * 14 * side, 3, '#ffffff', .8); }
  });
  return s;
}

// ---------- Himmel und Huegel ----------
export const HILL = [[-205, 700], [-236, 560], [-212, 470], [-246, 380], [-222, 300], [-236, 232], [-196, 160], [-120, 118], [-96, 52], [-30, 10], [60, -30], [460, -40], [860, -30], [940, 14], [1004, 60], [1020, 124], [1100, 160], [1140, 236], [1118, 320], [1150, 392], [1116, 470], [1140, 556], [1110, 700]];
const inPoly = (pl, x, y) => { let c = false; for (let i = 0, j = pl.length - 1; i < pl.length; j = i++) { const [a, b] = pl[i], [d, e] = pl[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
function sky() {
  let s = P('M-340 -10H1240V670H-340Z', C.sky);
  for (let i = 0; i < 9; i++) s += E(R(-340, 1240), R(0, 320), R(70, 170), R(18, 44), C.sky2, 0, { opacity: .7 });
  for (let i = 0; i < 150; i++) { const x = i % 2 ? R(-338, -90) : R(920, 1238), y = R(-6, 420); s += i % 9 === 0 ? star(x, y, R(4, 7)) : Ci(x, y, R(.7, 1.7), C.silver, 0, { opacity: f(R(.35, .95)) }); }
  s += halo(-168, 62, 78, 70, C.silver, .09) + Ci(-168, 62, 34, '#eef1fb', 2.6) + Ci(-180, 52, 9, '#c9cfe9') + Ci(-156, 74, 6, '#c9cfe9') + Ci(-154, 48, 4, '#c9cfe9') + L('M-192 74q10 14 28 14', '#c9cfe9', 3);
  for (const [x, y, w, h] of [[-300, 330, 90, 120], [-240, 360, 80, 80], [1190, 300, 100, 140], [1120, 340, 90, 90], [1010, 90, 80, 70]]) s += P(`M${x - w} ${y}Q${x - w * .4} ${y - h * .5} ${x - w * .1} ${y - h}L${x + w * .12} ${y - h * .82}Q${x + w * .5} ${y - h * .4} ${x + w} ${y}Z`, C.mount, 2.2) + P(`M${x - w * .28} ${y - h * .73}L${x - w * .1} ${y - h}L${x + w * .12} ${y - h * .82}L${x + w * .02} ${y - h * .68}L${x - w * .08} ${y - h * .78}Z`, C.silver2, 0, { opacity: .6 });
  for (let i = 0; i < 46; i++) { const x = i % 2 ? R(-340, -200) : R(1100, 1240), y = R(340, 660); s += E(x, y, R(26, 56), R(10, 22), i % 3 ? C.cloud : '#3f417c', 0, { opacity: .75 }); }
  return s;
}
// ---------- Sitzreihen ----------
const CX = 450, CY = 540, NEXP = 2.5;
function arc(Rr, n = 80, wob = 1.6) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = Math.PI + Math.PI * i / n, c = Math.cos(t), s = Math.sin(t);
    const w = Math.sin(i * .9 * 80 / n + Rr) * wob + Math.sin(i * .23 * 80 / n + Rr * .1) * wob;
    out.push([CX + Math.sign(c) * Math.abs(c) ** (2 / NEXP) * (Rr + w), CY + Math.sign(s) * Math.abs(s) ** (2 / NEXP) * (Rr * 1.04 + w)]);
  }
  return out;
}
const legs = (Rr) => [[CX - Rr, 566], ...arc(Rr), [CX + Rr, 566]];
function theatre() {
  const h = smooth(HILL);
  let s = P(smooth(HILL.map(([x, y]) => [x, y + 12])), '#211f40', 3) + P(h, C.g1, 3);
  for (let i = 0; i < 60; i++) { const x = R(-220, 1120), y = R(0, 650); if (inPoly(HILL, x, y)) s += P(blob(x, y, R(16, 46), R(8, 22), 8, .25), rnd() < .5 ? C.g2 : C.gd, 0, { opacity: .55 }); }
  const STEP = 40;
  for (let k = 15; k >= 0; k--) {
    const Rr = 122 + k * STEP, col = C.row[k % 2];
    s += P(line(legs(Rr + STEP - 4)) + line(legs(Rr).reverse()).replace('M', 'L') + 'Z', col);
    s += L(line(legs(Rr + 2)), C.riser, 7) + L(line(legs(Rr - 2)), K, 1.6) + L(line(legs(Rr + 7)), C.rowL, 2.6, { opacity: .85 });
    const a = arc(Rr + 8, 200), b = arc(Rr + STEP - 6, 200);
    for (let i = 3 + (k * 5) % 7; i < 198; i += Math.max(5, Math.round(3400 / Rr)) + (rnd() * 4 | 0)) {
      s += L(`M${f(a[i][0])} ${f(a[i][1])}L${f(b[i + 1][0])} ${f(b[i + 1][1])}`, C.joint, 1.8);
      if (rnd() < .28) s += L(`M${f(a[i][0] + 6)} ${f(a[i][1] + 9)}l${f(R(3, 8))} ${f(R(3, 8))}l${f(R(-3, 6))} ${f(R(2, 6))}`, C.joint, 1.2, { opacity: .8 });
      if (rnd() < .2) s += P(blob((a[i][0] + b[i][0]) / 2 + 8, (a[i][1] + b[i][1]) / 2 + 4, R(5, 11), R(3, 6), 7, .35), '#4f6a70', 0, { opacity: .75 });
    }
  }
  return s;
}
// Treppen: fuenf Strahlbahnen vom Spiegel zu den Zuschauern
function stairs() {
  let s = '';
  SEATS.forEach(([x, y]) => {
    const dx = x - 450, dy = y - 30 - 505, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    const pt = (d, w) => [450 + ux * d - uy * w, 505 + uy * d + ux * w];
    s += P(poly([pt(108, -11), pt(l, -20), pt(l, 20), pt(108, 11)]), '#9a8798', 2.2);
    for (let d = 116; d < l; d += 15) { const w = 9 + 9 * (d - 108) / (l - 108); s += L(line([pt(d, -w), pt(d, w)]), C.riser, 2.6) + L(line([pt(d + 3, -w + 2), pt(d + 3, w - 2)]), C.stL, 1.5, { opacity: .7 }); }
  });
  return s;
}
function orchestra() {
  let s = E(450, 512, 118, 108, C.riser) + E(450, 509, 114, 104, '#8e7c92', 2.6) + E(450, 508, 104, 95, '#a8959c', 1.6) + E(450, 508, 78, 71, '#4b4580', 2) + E(450, 508, 71, 65, '#39376c');
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; s += L(`M${f(450 + Math.cos(a) * 79)} ${f(508 + Math.sin(a) * 72)}L${f(450 + Math.cos(a) * 103)} ${f(508 + Math.sin(a) * 94)}`, C.riser, 1.3); }
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + .31, x = 450 + Math.cos(a) * 91, y = 508 + Math.sin(a) * 83; s += Ci(x, y, 7.5, C.silver, 1.6) + (i % 5 ? Ci(x + (i % 5 - 2.5) * 2.6, y, 6.4, '#4b4580') : ''); }
  s += halo(450, 500, 132, 118, C.silver, .05);
  for (let i = 0; i < 34; i++) { const a = R(0, 6.28), r = R(.45, .95); s += Ci(450 + Math.cos(a) * 71 * r, 508 + Math.sin(a) * 65 * r, R(.8, 1.8), C.silver, 0, { opacity: .7 }); }
  return s;
}
function stage() {
  let s = P('M-150 566Q150 560 340 574Q450 626 560 574Q760 560 1050 566L1066 630Q450 640 -164 630Z', '#6b5c80', 2.6);
  for (let x = -146; x < 1044; x += 58) for (const y of [572, 602]) { const xx = x + (y > 590 ? 29 : 0); if (Math.hypot((xx + 27 - 450) / 120, (y + 12 - 508) / 110) < 1.04) continue; s += P(`M${xx} ${f(y + R(-2, 2))}q27 -3 53 0l1 25q-27 3 -55 0Z`, rnd() < .5 ? '#77668a' : '#817090', 1.3, { stroke: C.joint }); }
  s += P('M-164 628Q450 640 1066 628L1060 650Q450 662 -158 650Z', C.stD, 2.8) + L('M-156 633Q450 645 1058 633', C.stL, 2.6);
  for (let x = -138; x < 1040; x += 46) s += P(`M${x} 638q9 -3 18 0l0 20q-9 3 -18 0Z`, '#4a3d64', 1.8) + L(`M${x + 23} 640v15`, C.stL, 2, { opacity: .5 });
  s += P('M-345 662Q-200 650 -100 660Q450 676 1000 660Q1120 650 1245 664L1245 680L-345 680Z', C.gd, 2.6);
  return s;
}
// ---------- Bauten ----------
const shadow = (x, y, rx, ry = rx * .34, op = .42) => E(x, y, rx, ry, '#100f2a', 0, { opacity: op });
export function column(x, y, h, w = 22, broken = false) {
  const hw = w / 2, t = y - h; let s = shadow(x + 7, y + 1, hw * 1.8);
  s += P(`M${x - hw} ${y - 7}Q${x - hw * .82} ${(y + t) / 2} ${x - hw * .8} ${t + 8}L${x + hw * .8} ${t + 8}Q${x + hw * .82} ${(y + t) / 2} ${x + hw} ${y - 7}Z`, C.m, 2.4);
  s += P(`M${x + hw * .15} ${y - 9}L${x + hw * .15} ${t + 10}L${x + hw * .72} ${t + 10}L${x + hw * .9} ${y - 9}Z`, C.mD);
  for (const k of [-.45, -.1]) s += L(`M${f(x + hw * k)} ${y - 11}L${f(x + hw * k * .9)} ${t + 14}`, k < -.2 ? C.mL : C.mD, f(Math.max(1.3, w * .08)));
  s += P(`M${x - hw - 5} ${y}L${x - hw - 3} ${y - 7}Q${x} ${y - 10} ${x + hw + 3} ${y - 7}L${x + hw + 5} ${y}Q${x} ${y + 3} ${x - hw - 5} ${y}Z`, C.m, 2.4);
  if (broken) s += P(`M${x - hw * .8} ${t + 9}L${x - hw * .6} ${t - 2}L${x - hw * .1} ${t + 4}L${x + hw * .3} ${t - 6}L${x + hw * .8} ${t + 9}Z`, C.mL, 2.4);
  else s += P(`M${x - hw * .9} ${t + 10}L${x - hw - 4} ${t + 2}L${x + hw + 4} ${t + 2}L${x + hw * .9} ${t + 10}Z`, C.gold, 2) + P(`M${x - hw - 6} ${t + 2}L${x - hw - 5} ${t - 6}Q${x} ${t - 9} ${x + hw + 5} ${t - 6}L${x + hw + 6} ${t + 2}Z`, C.mL, 2.4);
  return s;
}
function throne([x, y]) {
  let s = shadow(x + 6, y - 2, 46, 13, .5);
  s += P(`M${x - 40} ${y - 4}L${x - 35} ${y - 32}Q${x} ${y - 37} ${x + 35} ${y - 32}L${x + 40} ${y - 4}Q${x} ${y + 3} ${x - 40} ${y - 4}Z`, C.st, 2.8);
  s += P(`M${x + 14} ${y - 33}L${x + 34} ${y - 31}L${x + 38} ${y - 5}L${x + 18} ${y - 2}Z`, C.stD);
  s += P(`M${x - 38} ${y - 30}L${x - 36} ${y - 38}Q${x} ${y - 43} ${x + 36} ${y - 38}L${x + 38} ${y - 30}Q${x} ${y - 25} ${x - 38} ${y - 30}Z`, C.stL, 2.4);
  s += P(`M${x - 22} ${y - 22}h44v13q-22 4 -44 0Z`, C.indigo, 1.8) + Ci(x, y - 16, 4.5, C.silver, 1.2) + Ci(x + 2.4, y - 17, 3.6, C.indigo);
  for (const d of [-1, 1]) s += P(`M${x + d * 38} ${y - 36}q${d * 10} -4 ${d * 8} -20q${-d * 2} -8 ${-d * 10} -4l${-d * 2} 24Z`, C.m, 2.2) + Ci(x + d * 41, y - 55, 3.5, C.gold, 1.6);
  return s;
}
function mask(x, y, sad, tilt = 0, k = 1) {
  const p = (dx, dy) => `${f(x + (dx - dy * tilt) * k)} ${f(y + dy * k)}`;
  let s = shadow(x + 6, y - 6, 45, 14, .5);
  for (const [dx, dy, r] of [[-31, -62, 11], [-34, -46, 11], [-31, -30, 10], [31, -62, 11], [34, -46, 11], [31, -30, 10], [-18, -76, 12], [0, -82, 12], [18, -76, 12]]) s += Ci(x + (dx - dy * tilt) * k, y + dy * k, r * k, C.mD, 2.4) + L(`M${p(dx - 5, dy - 3)}q${f(5 * k)} ${f(-6 * k)} ${f(10 * k)} 0`, C.m, 2);
  s += P(`M${p(-30, -68)}Q${p(0, -82)} ${p(30, -68)}Q${p(34, -34)} ${p(18, -14)}Q${p(0, -1)} ${p(-18, -14)}Q${p(-34, -34)} ${p(-30, -68)}Z`, C.m, 3);
  s += P(`M${p(14, -72)}Q${p(32, -66)} ${p(30, -44)}Q${p(28, -20)} ${p(8, -6)}Q${p(22, -30)} ${p(14, -72)}Z`, C.mD);
  s += L(`M${p(-22, -68)}Q${p(-6, -76)} ${p(8, -74)}`, C.mL, 3.5);
  for (const d of [-1, 1]) {
    s += sad ? P(`M${p(d * 5, -55)}Q${p(d * 14, -58)} ${p(d * 22, -46)}Q${p(d * 14, -40)} ${p(d * 6, -46)}Z`, '#241d40', 2.2)
      : P(`M${p(d * 5, -46)}Q${p(d * 14, -62)} ${p(d * 23, -48)}Q${p(d * 14, -52)} ${p(d * 5, -46)}Z`, '#241d40', 2.2);
    s += L(sad ? `M${p(d * 4, -60)}L${p(d * 22, -55)}` : `M${p(d * 5, -60)}Q${p(d * 15, -70)} ${p(d * 24, -58)}`, K, 2.6);
  }
  s += L(`M${p(-2, -50)}L${p(-5, -34)}Q${p(0, -30)} ${p(6, -34)}`, C.mS, 2.4);
  s += sad ? P(`M${p(-17, -12)}Q${p(-12, -30)} ${p(0, -29)}Q${p(12, -30)} ${p(17, -12)}Q${p(0, -22)} ${p(-17, -12)}Z`, '#241d40', 2.6)
    : P(`M${p(-19, -27)}Q${p(0, -20)} ${p(19, -27)}Q${p(14, -8)} ${p(0, -8)}Q${p(-14, -8)} ${p(-19, -27)}Z`, '#241d40', 2.6);
  s += L(`M${p(18, -70)}L${p(14, -61)}L${p(20, -54)}L${p(17, -46)}`, C.mS, 1.6);
  return s;
}
export function brazier(x, y, k = 1) {
  let s = shadow(x + 4, y, 16 * k, 6 * k);
  const legsd = `M${f(x - 11 * k)} ${y}L${f(x - 3 * k)} ${f(y - 26 * k)}M${f(x + 11 * k)} ${y}L${f(x + 3 * k)} ${f(y - 26 * k)}M${x} ${y - 3}L${x} ${f(y - 26 * k)}`;
  s += L(legsd, K, f(6 * k)) + L(legsd, C.goldD, f(3 * k));
  s += P(`M${f(x - 15 * k)} ${f(y - 34 * k)}Q${f(x - 11 * k)} ${f(y - 21 * k)} ${x} ${f(y - 21 * k)}Q${f(x + 11 * k)} ${f(y - 21 * k)} ${f(x + 15 * k)} ${f(y - 34 * k)}Z`, C.gold, 2.4) + E(x, y - 34 * k, 15 * k, 4 * k, C.goldD, 2);
  return s;
}
const BRAZ = []; const braz = (x, y, k) => { BRAZ.push([x, f(y - 36 * k), k]); return halo(x, y - 6, 34 * k, 16 * k, C.flame, .08) + brazier(x, y, k); };
function parodos() {
  let s = shadow(96, 288, 58, 14, .5);
  for (const x of [52, 100]) { s += P(`M${x} 288L${x + 3} 204Q${x + 15} 200 ${x + 27} 204L${x + 30} 288Q${x + 15} 292 ${x} 288Z`, C.st, 2.8) + P(`M${x + 18} 206L${x + 26} 206L${x + 29} 287L${x + 19} 289Z`, C.stD); for (const y of [228, 252, 272]) s += L(`M${x + 2} ${y}q14 4 27 0`, C.joint, 1.8); s += L(`M${x + 6} 208l2 70`, C.stL, 2.4); }
  s += P('M46 218L48 202Q91 196 134 202L136 218Q91 212 46 218Z', C.stL, 2.8) + P('M44 202L91 173L138 202Q91 196 44 202Z', C.m, 2.8) + P('M64 197L91 181L118 197Q91 193 64 197Z', C.indigo, 1.8) + Ci(91, 191, 4.6, C.silver, 1.4) + Ci(93, 190, 3.8, C.indigo);
  s += P('M80 288V236Q91 222 102 236V288Z', '#241d40', 2.4);
  s += shadow(112, 368, 68, 9, .45) + P('M50 366L52 340Q110 334 166 340L170 366Q110 372 50 366Z', C.st, 2.8) + P('M48 340L50 332Q110 326 168 332L170 340Q110 335 48 340Z', C.stL, 2.4);
  for (const x of [78, 108, 138]) s += L(`M${x} 342l1 24`, C.joint, 1.8);
  s += L('M58 350h14m22 6h16m20 -5h18', C.joint, 1.4);
  s += column(64, 364, 30, 14) + column(154, 364, 26, 14, true);
  s += column(150, 206, 76, 20) + column(194, 206, 58, 20, true);
  s += mask(214, 330, true, .12, .85);
  return s;
}
// ---------- Goettermaschine: Theaterkran (Kacheln 14..16 x 5..7) ----------
function machina() {
  const [hx, hy] = HAENGE;
  let s = shadow(676, 362, 66, 14, .5);
  // Drehbuehne aus Holz
  s += E(670, 350, 58, 17, C.woodD, 2.8) + E(670, 344, 58, 17, C.wood, 2.8) + E(670, 344, 42, 11.5, C.woodL, 1.8) + L('M628 344h84M670 328v32M640 334l60 20M700 334l-60 20', C.woodD, 1.6);
  // Zahnrad / Winde
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; s += Ci(712 + Math.cos(a) * 19, 332 + Math.sin(a) * 19, 4.6, C.goldD, 1.8); }
  s += Ci(712, 332, 19, C.gold, 2.6) + Ci(712, 332, 11, C.goldD, 2) + L('M701 332h22M712 321v22', C.goldL, 2.6) + Ci(712, 332, 3.6, K);
  // Stuetzen und Ausleger
  const beam = (d, w) => L(d, K, w + 5) + L(d, C.wood, w) + L(d, C.woodL, 2.4);
  s += beam('M656 344L694 262', 10) + beam('M724 340L696 264', 10) + beam('M672 312L712 312', 6);
  s += beam(`M${hx - 6} ${hy + 2}L694 260L720 271`, 9);
  for (const [x, y] of [[694, 262], [hx, hy], [672, 310], [712, 310]]) s += Ci(x, y, 6, C.gold, 2.2) + Ci(x, y, 2, K);
  // Gegengewicht: Steinblock am Seil
  s += L('M718 270v24', K, 3.4) + L('M718 270v24', C.rope, 1.6) + P('M706 294L728 294L731 316Q718 320 703 316Z', C.st, 2.6) + P('M721 295L727 295L730 315L722 317Z', C.stD) + Ci(718, 293, 4, C.goldD, 1.8);
  // Seil zur Winde, Wimpel
  s += L('M694 262Q716 290 712 313', C.rope, 1.6) + L('M694 262V250', K, 3) + P('M694 250Q706 249 718 254Q706 254 700 262L694 260Z', C.indigo, 1.8) + Ci(701, 255, 2.2, C.silver);
  // Rollenkiste mit Theatersachen
  s += shadow(630, 364, 20, 6) + P('M614 362l2 -20q14 -4 28 0l2 20q-16 4 -32 0Z', C.woodL, 2.4) + L('M617 350q13 3 28 0', C.goldD, 3) + P('M622 340q2 -14 10 -12q8 -2 6 12Z', '#b2523f', 2) + L('M640 340l8 -18', K, 4) + L('M640 340l8 -18', C.gold, 2) + Ci(649, 320, 4, C.goldL, 1.6);
  return s;
}
// ---------- Olivenbaum, der die Raenge sprengt (0..2 x 11..13 + Wurzeln) ----------
export const OELLAMPEN = [[62, 572], [130, 570], [182, 582]];
function olive() {
  let s = shadow(116, 600, 82, 20, .5);
  // gesprengte Sitzbloecke
  for (const [x, y, w, a] of [[52, 586, 34, -8], [158, 580, 30, 12], [150, 606, 36, -5], [44, 610, 28, 9]]) s += P(`M${x} ${y}l${w} ${a * .6}l-3 ${-18}l${-w + 2} ${-a * .4 + 1}Z`, C.st, 2.6) + L(`M${x + 4} ${y - 15}l${w - 8} ${a * .3}`, C.stL, 2.4);
  const root = (d, w) => L(d, K, w + 5) + L(d, C.wood, w);
  s += root('M106 590Q132 606 160 592Q176 586 200 600', 9) + root('M100 592Q84 612 56 606', 9) + root('M112 594Q128 610 158 608Q184 606 196 572', 6) + root('M100 586Q70 588 56 570', 7);
  s += P('M84 602Q100 582 94 562Q80 548 72 530L90 534Q100 546 106 548Q104 530 112 514L126 518Q116 540 124 552Q136 544 148 528L160 536Q140 556 132 570Q130 590 146 602Q128 598 118 604Q104 596 84 602Z', C.wood, 3);
  s += L('M100 596q10 -18 2 -38q-10 -12 -20 -24M118 598q-6 -20 6 -42q10 -8 24 -20', C.woodL, 3.4) + L('M108 594q4 -16 -2 -30M126 566l-6 18', C.woodD, 2.6) + E(112, 570, 5, 9, '#2a1a30', 2);
  // Kronen
  for (const [x, y, rx, ry] of [[66, 528, 36, 27], [164, 524, 36, 26], [112, 514, 46, 30], [42, 556, 22, 17], [190, 550, 22, 16], [86, 540, 26, 17], [142, 542, 26, 16]]) {
    s += P(blob(x, y + 3, rx, ry, 13, .16), '#2c4650', 2.6) + P(blob(x - 3, y - 3, rx * .82, ry * .72, 11, .2), C.olive);
    for (let i = 0; i < 17; i++) { const px = x + R(-rx * .7, rx * .6), py = y + R(-ry * .8, ry * .4); s += P(`M${f(px)} ${f(py)}q5 -5 9 -1q-4 5 -9 1Z`, i % 3 ? C.oliveL : C.silver2); }
  }
  for (const [x, y] of OELLAMPEN) s += L(`M${x} ${y - 16}v12`, C.rope, 1.6) + halo(x, y, 14, 12, C.flame, .14) + P(`M${x - 6} ${y - 4}q6 14 12 0Z`, '#b56a50', 2) + E(x, y - 4, 6, 2.2, C.flameL, 1.2);
  return s;
}
// ---------- Vergessene Riesensandale und Programmrolle (18..19 x 12..13) ----------
function sandal() {
  let s = shadow(814, 594, 42, 16, .5);
  s += P('M782 572Q776 540 792 534Q806 530 808 548Q810 562 816 574Q826 592 812 600Q794 606 788 592Z', '#8d5a44', 3) + P('M786 570Q782 544 794 539Q804 537 803 550Q806 564 812 576Q819 590 809 594Q797 598 793 588Z', '#b98060', 1.6);
  const strap = (d) => L(d, K, 9) + L(d, '#8a4060', 5.5);
  s += strap('M784 552Q798 540 808 556') + strap('M788 574Q802 562 816 578') + strap('M794 543L800 569') + Ci(798, 558, 4.5, C.gold, 2);
  s += P('M820 548l26 -6q8 4 6 12l-24 7q-10 -1 -8 -13Z', C.mL, 2.4) + E(848, 548, 4.5, 7.5, C.st, 2) + L('M826 551l18 -4M827 555l14 -3', C.stD, 1.4) + L('M832 546q4 8 1 14', '#b2523f', 3);
  return s;
}
// die Maus, die als Einzige noch Zuschauerin ist
function maus(x, y) {
  return P(`M${x - 12} ${y}h24l-2 -6h-20Z`, C.st, 1.6) + L(`M${x - 6} ${y - 7}q-10 2 -9 -5`, '#c9a7a0', 1.6) + E(x, y - 11, 6.5, 6, '#b7aec0', 1.6) + Ci(x + 3, y - 18, 4.2, '#b7aec0', 1.4) + Ci(x, y - 22.4, 2.4, '#e7b8b4', 1.2) + Ci(x + 6, y - 22, 2.4, '#e7b8b4', 1.2) + Ci(x + 5, y - 18, 1, K) + halo(x + 14, y - 9, 8, 7, C.flame, .2) + P(`M${x + 11} ${y - 6}q3 5 7 0Z`, C.gold, 1.2) + E(x + 14.5, y - 9, 1.8, 3, C.flameL, 1);
}
function owl(x, y) { return P(`M${x - 9} ${y}Q${x - 12} ${y - 20} ${x - 7} ${y - 25}L${x - 9} ${y - 31}L${x - 2} ${y - 27}Q${x} ${y - 28} ${x + 2} ${y - 27}L${x + 9} ${y - 31}L${x + 7} ${y - 25}Q${x + 12} ${y - 20} ${x + 9} ${y}Z`, '#b9a58c', 2.2) + Ci(x - 4, y - 19, 4, C.goldL, 1.4) + Ci(x + 4, y - 19, 4, C.goldL, 1.4) + Ci(x - 4, y - 19, 1.6, K) + Ci(x + 4, y - 19, 1.6, K) + P(`M${x - 2} ${y - 15}L${x} ${y - 11}L${x + 2} ${y - 15}Z`, C.gold, 1) + L(`M${x - 5} ${y - 8}q2 3 4 0q2 3 4 0`, '#7c6a5a', 1.4); }
function cypress(x, y, h) {
  const w = h * .2; let s = shadow(x + w * .6, y, w * 1.3, w * .45);
  s += P(`M${x - 4} ${y}l1 -10h6l1 10Z`, '#4a3550', 2);
  s += P(`M${f(x - w * .5)} ${y - 8}Q${f(x - w * 1.3)} ${f(y - h * .3)} ${f(x - w * .5)} ${f(y - h * .62)}Q${f(x - w * .3)} ${f(y - h * .85)} ${x} ${y - h}Q${f(x + w * .4)} ${f(y - h * .84)} ${f(x + w * .6)} ${f(y - h * .62)}Q${f(x + w * 1.3)} ${f(y - h * .28)} ${f(x + w * .5)} ${y - 8}Q${x} ${y - 2} ${f(x - w * .5)} ${y - 8}Z`, C.cyp, 2.6);
  s += L(`M${f(x - w * .45)} ${f(y - h * .2)}Q${f(x - w * .75)} ${f(y - h * .45)} ${f(x - w * .15)} ${f(y - h * .76)}`, C.cypL, 4) + L(`M${f(x - w * .1)} ${f(y - h * .12)}q-4 -10 0 -18M${f(x + w * .2)} ${f(y - h * .34)}q-4 -10 0 -18`, C.cypL, 2.4);
  return s;
}
const rockS = (x, y, r) => shadow(x + 4, y + r * .3, r * 1.2) + P(blob(x, y, r, r * .66, 8, .2), C.rock, 2.4) + P(blob(x - r * .2, y - r * .22, r * .55, r * .25, 6, .2), C.rockL);
function bush(x, y, r) { return shadow(x + 3, y + 3, r) + P(blob(x, y - r * .4, r, r * .7, 11, .2), '#4d6660', 2.2) + P(blob(x - r * .25, y - r * .65, r * .5, r * .3, 7, .25), '#7a9180'); }
function amphora(x, y, k = 1) { return shadow(x + 3, y, 10 * k) + P(`M${f(x - 4 * k)} ${y}Q${f(x - 12 * k)} ${f(y - 10 * k)} ${f(x - 9 * k)} ${f(y - 18 * k)}Q${f(x - 6 * k)} ${f(y - 23 * k)} ${f(x - 3 * k)} ${f(y - 23 * k)}L${f(x - 4 * k)} ${f(y - 28 * k)}L${f(x + 4 * k)} ${f(y - 28 * k)}L${f(x + 3 * k)} ${f(y - 23 * k)}Q${f(x + 6 * k)} ${f(y - 23 * k)} ${f(x + 9 * k)} ${f(y - 18 * k)}Q${f(x + 12 * k)} ${f(y - 10 * k)} ${f(x + 4 * k)} ${y}Z`, '#b56a50', 2.2) + L(`M${f(x - 9 * k)} ${f(y - 13 * k)}h${f(18 * k)}`, C.goldL, 1.8); }
function margin() {
  let s = '';
  for (let x = -20; x <= 940; x += 74) if (![144, 440, 736].some((m) => Math.abs(x - m) < 60)) s += column(x, 44, 70, 22, x % 3 === 0);
  for (const [x, y, h] of [[-188, 250, 104], [-160, 270, 134], [-128, 256, 90], [-206, 470, 112], [-178, 488, 82], [-84, 150, 96], [-52, 130, 72], [-214, 640, 130], [-180, 662, 100], [-30, 232, 70], [996, 190, 112], [1028, 210, 146], [1062, 196, 96], [1090, 440, 120], [1060, 470, 86], [950, 130, 80], [1096, 640, 126], [1062, 660, 96], [932, 232, 74]]) s += cypress(x, y, h);
  for (const [x, y, r] of [[-226, 312, 20], [-200, 540, 26], [-170, 552, 15], [1108, 268, 24], [1122, 516, 28], [1090, 532, 14], [-100, 120, 16], [978, 96, 18], [-140, 650, 22], [1030, 650, 18], [-60, 188, 12], [960, 560, 13]]) s += rockS(x, y, r);
  for (const [x, y, r] of [[-190, 290, 20], [-150, 296, 13], [-222, 508, 17], [1000, 240, 18], [1100, 480, 20], [-70, 170, 16], [970, 150, 14], [-108, 648, 18], [1000, 656, 16], [-120, 566, 14], [930, 578, 12]]) s += bush(x, y, r);
  s += shadow(-112, 436, 52, 14, .5) + P('M-160 434L-122 362Q-116 356 -108 362L-68 434Q-114 444 -160 434Z', '#b2523f', 2.8) + P('M-116 358L-122 438Q-138 437 -146 435Z', '#d8704e') + P('M-117 388L-130 438L-102 438Z', '#2d2144', 2.2) + L('M-118 364l-8 -16M-112 364l8 -16', K, 2.6) + P('M-126 348l-16 4l16 6Z', C.silver2, 1.8);
  s += halo(-50, 448, 40, 20, C.flame, .12) + L('M-62 450l24 -8M-62 442l24 8', '#5d3a2a', 6) + Ci(-60, 452, 4, C.stD, 1.4) + Ci(-40, 452, 4, C.stD, 1.4);
  BRAZ.push([-50, 442, .9]);
  s += shadow(980, 372, 48, 14, .5) + P('M944 368L948 334Q980 328 1012 334L1016 368Q980 376 944 368Z', C.st, 2.8) + P('M940 336L942 325Q980 318 1018 325L1020 336Q980 330 940 336Z', C.stL, 2.4) + L('M952 346q8 8 16 0t16 0t16 0', C.indigo, 3);
  s += amphora(958, 326, .9) + P('M974 318q12 14 24 0Z', C.gold, 2.2) + E(986, 318, 12, 3.4, C.waterL, 1.8) + amphora(1036, 376, 1.2) + amphora(930, 380, .9) + amphora(-78, 440, .9);
  s += column(-92, 312, 88, 28, true) + column(-44, 334, 36, 24, true) + P(blob(-70, 346, 20, 10, 7, .2), C.mD, 2.4) + column(1062, 322, 100, 28) + owl(1062, 214) + column(1104, 346, 44, 24, true);
  s += braz(-26, 262, 1.1) + braz(928, 268, 1.1) + braz(-24, 620, 1.2) + braz(926, 620, 1.2) + braz(1000, 478, 1);
  return s;
}
function kissen(x, y, col, a = 0) {
  const pf = (dy) => `M${x - 24} ${y - 10 - a + dy}Q${x} ${y - 6 + dy} ${x + 24} ${y - 10 + a + dy}Q${x + 17} ${y + a * .3 + dy} ${x + 25} ${y + 11 + a + dy}Q${x} ${y + 7 + dy} ${x - 25} ${y + 11 - a + dy}Q${x - 17} ${y - a * .3 + dy} ${x - 24} ${y - 10 - a + dy}Z`;
  let s = shadow(x + 4, y + 13, 27, 8, .42) + P(pf(5), '#3a2850', 2.8) + P(pf(0), col, 2.8) + L(`M${x - 17} ${y - 5 - a * .6}Q${x} ${y - 2} ${x + 17} ${y - 5 + a * .6}`, '#f7ecdd', 2.4, { opacity: .55 }) + Ci(x, y + 1, 3, C.gold, 1.6);
  for (const [dx, dy] of [[-24, -10 - a], [24, -10 + a], [-25, 11 - a], [25, 11 + a]]) s += Ci(x + dx, y + dy, 2.8, C.gold, 1.5);
  return s;
}
function spuren() {
  let s = kissen(-64, 388, '#8a4060', 3) + kissen(968, 300, '#3f6a8a', -3) + kissen(-96, 540, '#b2523f', -2) + kissen(1010, 566, '#8a4060', 2) + kissen(14, 118, '#3f6a8a', -4);
  // umgekippter Riesenbecher
  s += shadow(1004, 420, 22, 7) + P('M990 408L1020 400Q1028 410 1022 421L996 424Q986 418 990 408Z', C.gold, 2.6) + E(1022, 410.5, 5, 11, C.goldD, 2) + P('M1026 416Q1040 420 1050 432Q1036 434 1024 424Z', '#8a4060', 0, { opacity: .8 });
  return s;
}
function fieldDetail() {
  let s = '';
  for (const [x, y, k] of [[96, 130, 1], [292, 68, .8], [640, 196, .9], [820, 205, 1], [318, 596, .7], [610, 570, 1], [830, 380, .8], [190, 470, .9], [560, 262, .7], [262, 190, .8]]) {
    s += L(`M${f(x - 18 * k)} ${f(y - 3)}l${f(11 * k)} ${f(5 * k)}l${f(4 * k)} ${f(-4 * k)}l${f(10 * k)} ${f(7 * k)}l${f(12 * k)} ${f(-2 * k)}M${f(x - 3 * k)} ${f(y - 2)}l${f(-2 * k)} ${f(10 * k)}`, '#352d5c', 2.4);
    s += P(blob(x + 13 * k, y + 9 * k, 5 * k, 3.4 * k, 6, .3), C.st, 1.6) + P(blob(x + 20 * k, y + 6 * k, 3 * k, 2.4 * k, 6, .3), C.stL, 1.4);
    s += L(`M${f(x - 6 * k)} ${f(y + 6 * k)}q-2 -6 -5 -7M${f(x - 6 * k)} ${f(y + 6 * k)}q1 -7 0 -10M${f(x - 6 * k)} ${f(y + 6 * k)}q3 -5 6 -6`, '#8aa596', 1.7);
  }
  for (let i = 0; i < 90; i++) { const x = R(52, 848), y = R(52, 620); if (pathDist(x, y) < 28) continue; s += L(`M${f(x)} ${f(y)}q-2 -4 -4 -5M${f(x)} ${f(y)}q0 -5 1 -7M${f(x)} ${f(y)}q2 -3 5 -4`, '#6f8a80', 1.5); }
  for (let i = 0; i < 70; i++) { const x = R(30, 870), y = R(40, 630); if (pathDist(x, y) < 27) continue; s += E(x, y, R(1.5, 3.4), R(1, 2.2), rnd() < .5 ? C.rockL : C.stD, 1); }
  return s;
}
function spring() {
  const [mx, my] = MIRROR; let s = shadow(455, 552, 54, 22, .55);
  s += E(450, 533, 45, 33, C.stD, 3) + E(450, 526, 45, 32, C.stL, 2.8) + E(450, 527, 36, 24.5, C.water, 2.4) + E(450, 529, 27, 17, '#3a63ab') + E(443, 524, 12, 5, C.waterL, 0, { opacity: .8 });
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; s += L(`M${f(450 + Math.cos(a) * 37)} ${f(526 + Math.sin(a) * 26)}L${f(450 + Math.cos(a) * 44)} ${f(526 + Math.sin(a) * 31.5)}`, K, 1.3); }
  s += P('M438 528L442 498Q450 494 458 498L462 528Q450 534 438 528Z', C.m, 2.6) + P('M452 498L458 499L462 527L454 530Z', C.mD);
  s += P(`M${mx - 42} ${my - 6}C${mx - 46} ${my + 48} ${mx + 46} ${my + 48} ${mx + 42} ${my - 6}C${mx + 30} ${my + 30} ${mx - 30} ${my + 30} ${mx - 42} ${my - 6}Z`, C.gold, 2.8);
  s += halo(mx, my, 56, 56, C.silver, .08) + Ci(mx, my, 33, C.gold, 3) + Ci(mx, my, 27.5, '#c6d4fb', 2.4) + Ci(mx + 3, my + 3, 23, '#e8eeff') + L(`M${mx - 18} ${my - 8}Q${mx - 8} ${my - 22} ${mx + 8} ${my - 20}`, '#ffffff', 4.5) + Ci(mx + 9, my + 6, 5, '#c6d4fb') + Ci(mx - 6, my + 11, 3, '#c6d4fb');
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; s += Ci(mx + Math.cos(a) * 30.3, my + Math.sin(a) * 30.3, 1.9, C.goldL, 1); }
  s += star(mx, my - 38, 8, C.goldL);
  return s;
}
export function scene() {
  BRAZ.length = 0;
  let s = sky() + theatre() + stairs() + orchestra() + stage() + fieldDetail() + path();
  s += margin() + spuren() + parodos() + mask(T(7, 4)[0] + 20, 249, true, 0, .94) + mask(T(11, 4)[0] + 20, 249, false, 0, .94) + SEATS.map(throne).join('');
  s += machina() + braz(T(7, 12)[0], T(7, 12)[1] + 16, .95) + braz(T(12, 12)[0], T(12, 12)[1] + 16, .95) + spring() + maus(342, 640) + olive() + sandal();
  return s;
}

// ---------- Zuschauer (Ursprung = Fusspunkt) ----------
export function zuschauer(i, awake) {
  const b = -36;
  const hx = awake ? 0 : [5, 4, 0, -4, -5][i], hy = awake ? -98 : -86;
  const M = awake ? '#e9e2ee' : '#c3b6c6', Ml = awake ? '#ffffff' : '#e6dad6', Md = awake ? '#a9a3cc' : '#8d7fa0';
  const robe = ['#8f86a8', '#a98ea6', '#7f8cb4', '#9a8aa0', '#86809c'][i];
  let s = '';
  if (awake) s += halo(0, -70, 52, 62, C.silver, .09);
  s += P(`M-28 ${b}Q-33 -66 -18 -80Q0 -90 18 -80Q33 -66 28 ${b}Z`, robe, 2.8);
  s += P(`M-24 ${b}Q-26 -64 -13 -78Q0 -84 13 -78Q26 -64 24 ${b}Z`, M, 2.6) + P(`M8 -78Q24 -66 24 ${b}L12 ${b}Q16 -60 8 -78Z`, Md);
  s += P(`M-27 ${b + 2}Q-29 ${b - 16} -10 ${b - 17}Q0 ${b - 12} 10 ${b - 17}Q29 ${b - 16} 27 ${b + 2}Q0 ${b + 8} -27 ${b + 2}Z`, M, 2.4);
  s += L(`M-14 -74Q0 -58 12 -44M-18 -62Q-10 -50 -12 -40M15 -50q2 6 1 12M-4 -38v7`, Md, 2.2) + L('M-19 -68Q-22 -56 -21 -46', Ml, 2.8);
  const arm = (d, x, y) => P(`M${d * 17} -74Q${d * 30} -66 ${x + d * 4} ${y}Q${x} ${y + 6} ${x - d * 5} ${y + 2}Q${d * 20} -62 ${d * 9} -68Z`, M, 2.4) + Ci(x, y + 1, 4.6, Ml, 1.8);
  const head = () => {
    let h = P(`M${hx - 6} ${hy + 12}L${hx + 6} ${hy + 12}L${hx + 7} -78L${hx - 7} -78Z`, Md, 2);
    if (i === 1) h += P(`M${hx - 18} ${hy + 20}Q${hx - 22} ${hy - 22} ${hx} ${hy - 20}Q${hx + 22} ${hy - 22} ${hx + 18} ${hy + 20}Z`, robe, 2.4);
    h += E(hx, hy, 13.5, 15.5, Ml, 2.6) + P(`M${hx + 5} ${hy - 14}Q${hx + 17} ${hy} ${hx + 6} ${hy + 14}Q${hx + 11} ${hy} ${hx + 5} ${hy - 14}Z`, Md);
    if (i === 0) h += P(`M${hx - 12} ${hy + 4}Q${hx - 14} ${hy + 22} ${hx - 2} ${hy + 30}Q${hx + 2} ${hy + 22} ${hx + 6} ${hy + 28}Q${hx + 15} ${hy + 18} ${hx + 12} ${hy + 4}Q${hx} ${hy + 13} ${hx - 12} ${hy + 4}Z`, Ml, 2.2) + L(`M${hx - 5} ${hy + 14}q1 8 4 11M${hx + 5} ${hy + 13}q1 6 -1 10`, Md, 1.6) + P(`M${hx - 13} ${hy - 6}Q${hx - 10} ${hy - 20} ${hx + 2} ${hy - 16}Q${hx - 8} ${hy - 12} ${hx - 13} ${hy - 6}Z`, Md, 1.6);
    if (i === 1) h += L(`M${hx - 13} ${hy - 7}Q${hx} ${hy - 17} ${hx + 13} ${hy - 7}`, C.gold, 3);
    if (i === 2) { for (const d of [-1, 1]) for (let k = 0; k < 4; k++) h += P(`M${f(hx + d * (3 + k * 3.6))} ${f(hy - 15 + k * k * 1.2)}q${d * 8} -6 ${d * 9} 1q${-d * 5} 6 ${-d * 9} -1Z`, awake ? C.gold : '#b8a06a', 1.3); h += Ci(hx, hy - 17, 3, C.silver, 1.4); }
    if (i === 3) for (const [dx, dy] of [[-11, -9], [-4, -15], [5, -15], [12, -8], [-13, 0], [13, 1]]) h += Ci(hx + dx, hy + dy, 5.4, Md, 1.8);
    if (i === 4) h += P(`M${hx - 15} ${hy + 3}Q${hx - 17} ${hy - 20} ${hx} ${hy - 19}Q${hx + 17} ${hy - 20} ${hx + 15} ${hy + 3}L${hx + 9} ${hy + 6}L${hx + 9} ${hy - 5}L${hx - 9} ${hy - 5}L${hx - 9} ${hy + 6}Z`, '#8b86ad', 2.4) + P(`M${hx - 3} ${hy - 19}Q${hx - 2} ${hy - 31} ${hx + 14} ${hy - 24}Q${hx + 6} ${hy - 23} ${hx + 3} ${hy - 19}Z`, '#8a4060', 2);
    if (awake) { for (const d of [-1, 1]) h += halo(hx + d * 5.5, hy - 1, 8, 6, '#cfe0ff', .28) + E(hx + d * 5.5, hy - 1, 3.6, 2.8, '#ffffff', 1.4); h += L(`M${hx - 3} ${hy + 8}h6`, K, 1.8); }
    else h += L(`M${hx - 9} ${hy + 1}q4 3 7 0M${hx + 2} ${hy + 1}q4 3 7 0M${hx - 3} ${hy + 9}q3 1 6 0`, K, 1.8);
    return h + L(`M${hx} ${hy}l-1.5 5h3`, Md, 1.4);
  };
  if (i === 0) s += L(`M31 ${b + 6}L25 -92`, K, 7) + L(`M31 ${b + 6}L25 -92`, '#a58a72', 3.6) + Ci(24.6, -96, 5.5, C.gold, 2) + arm(1, 28, -62) + arm(-1, -10, -50) + head();
  if (i === 1) s += head() + arm(-1, -12, -52) + arm(1, 12, -52) + P('M-19 -56q19 24 38 0Z', C.gold, 2.6) + E(0, -56, 19, 5, awake ? '#eaf2ff' : C.waterL, 2.2) + (awake ? halo(0, -58, 26, 12, C.silver, .2) : '');
  if (i === 2) s += head() + arm(-1, -30, awake ? -86 : -52) + arm(1, 30, awake ? -86 : -52) + P('M-9 -58h18v15h-18Z', Ml, 2) + L('M-6 -53h12M-6 -48h9', Md, 1.6) + E(-9, -50.5, 3, 9, C.gold, 1.8) + E(9, -50.5, 3, 9, C.gold, 1.8);
  if (i === 3) s += head() + arm(-1, -14, -54) + P('M4 -44Q2 -74 12 -78L16 -74Q10 -70 11 -56L27 -56Q28 -70 22 -74L26 -78Q36 -72 34 -44Q20 -38 4 -44Z', C.gold, 2.4) + L('M14 -68v22M19 -68v22M24 -68v22M11 -68h16', C.mL, 1.4) + arm(1, 30, -52);
  if (i === 4) s += head() + arm(1, 12, -48) + L(`M30 ${b + 6}V-108`, K, 6) + L(`M30 ${b + 6}V-108`, '#a58a72', 3) + P('M30 -120L36 -108L30 -104L24 -108Z', C.silver, 2) + arm(-1, -18, -56) + Ci(-22, -52, 19, '#7a74a6', 2.8) + Ci(-22, -52, 13, C.st, 2) + Ci(-22, -52, 5, C.gold, 1.8) + Ci(-19, -54, 4, '#7a74a6');
  return s;
}
// ---------- Schattenbilder ----------
const sil = '#e4ecff';
const person = (x, y, k = 1) => Ci(x, y - 11 * k, 4.6 * k, sil) + P(`M${f(x - 7 * k)} ${f(y + 4 * k)}Q${f(x - 7 * k)} ${f(y - 6 * k)} ${x} ${f(y - 6 * k)}Q${f(x + 7 * k)} ${f(y - 6 * k)} ${f(x + 7 * k)} ${f(y + 4 * k)}Z`, sil);
export const BILDER = [
  ['Sechs am Tisch', () => [[-34, -6], [-12, -12], [12, -12], [34, -6]].map(([x, y]) => person(x, y)).join('') + E(0, 2, 34, 10, sil) + E(0, 0, 26, 6, '#8fa2e0') + person(-22, 16) + person(22, 16)],
  ['Ein Tor, das zugeht', () => P('M-34 24V-10Q-34 -34 0 -34Q34 -34 34 -10V24H26V-9Q26 -26 0 -26Q-26 -26 -26 -9V24Z', sil) + P('M-24 24V-9Q-20 -20 -8 -23L-8 24Z', sil) + P('M24 24V-9Q20 -20 8 -23L8 24Z', sil) + L('M-18 2h6M18 2h-6', '#8fa2e0', 3)],
  ['Der sechste Stuhl bleibt leer', () => [-32, -16, 0, 16, 32].map((x, i) => person(x, i % 2 ? -8 : -2)).join('') + P('M40 -8h12v24h-3v-9h-6v9h-3Z', sil) + L('M-44 18h100', sil, 3)],
  ['Die Schale zerbricht', () => P('M-32 -6Q-28 20 -4 22L-10 8L-2 -6Z', sil) + P('M32 -10Q30 16 8 22L2 6L10 -10Z', sil) + L('M-14 -14q-6 -8 -2 -16M2 -16q-4 -8 2 -16M16 -18q4 -6 2 -12', sil, 3.4)],
  ['Eine Faust klopft von drinnen', () => P('M-22 26V-6Q-22 -18 -14 -18Q-10 -26 -2 -22Q4 -28 10 -22Q18 -26 20 -16Q28 -14 26 -2Q24 14 14 26Z', sil) + L('M-12 -14v14M-2 -16v15M9 -16v14', '#8fa2e0', 2.4) + L('M34 -20q9 8 6 20M44 -28q14 14 8 34M-34 -18q-8 8 -6 18', sil, 3)],
];
// Theatermond an der Goettermaschine (Ursprung = Aufhaengung), mit schlafender Katze
function theatermond() {
  let s = L('M0 0L-17 38M0 0L14 30', K, 3.2) + L('M0 0L-17 38M0 0L14 30', C.rope, 1.6);
  s += halo(0, 56, 38, 36, C.silver, .09);
  s += P('M16 30C-8 22 -30 40 -28 60C-26 82 2 94 24 78C2 82 -12 72 -12 58C-12 44 0 34 16 30Z', '#e8eeff', 2.8);
  s += P('M16 30C-2 30 -18 42 -20 56C-20 46 -6 32 16 30Z', '#ffffff') + Ci(-19, 62, 3.6, '#b9c6ee', 1.2) + Ci(-8, 76, 2.6, '#b9c6ee', 1) + L('M-22 48l8 3M-6 80l3 -8', C.goldD, 2);
  // Katze, die in der Sichel schlaeft
  s += P('M-10 72Q-10 60 2 60Q14 60 14 72Q4 78 -10 72Z', '#d98a4a', 2) + Ci(9, 63, 6.5, '#d98a4a', 2) + P('M4 59l0 -7l5 4ZM11 57l6 -4l-1 8Z', '#d98a4a', 1.6) + L('M6 64q2 2 4 0M12 63q1.5 1.5 3 0', K, 1.3) + L('M-9 71Q-20 74 -17 86', K, 6) + L('M-9 71Q-20 74 -17 86', '#d98a4a', 3.2) + L('M-2 62l1 5M3 61l0 5', '#a55d30', 2);
  return s;
}
const figs = {};
for (let i = 0; i < 5; i++) { figs[`zuschauer-${i + 1}`] = zuschauer(i, false); figs[`zuschauer-${i + 1}-wach`] = zuschauer(i, true); figs[`bild-${i + 1}`] = BILDER[i][1](); }
figs.theatermond = theatermond();
figs.flamme = halo(0, -6, 17, 15, C.flame, .14) + P('M-9 0Q-12 -10 -4 -13Q-5 -20 1 -26Q2 -17 7 -14Q12 -8 8 0Q0 4 -9 0Z', C.flame, 2) + P('M-4 0Q-6 -7 0 -14Q6 -7 4 0Q0 2 -4 0Z', C.flameL) + E(0, -3, 2, 3, '#fff5cf');
figs.stern = star(0, 0, 7) + Ci(0, 0, 2, '#ffffff');
figs.schnuppe = L('M0 0L-64 -27', C.silver, 2, { opacity: .5 }) + L('M0 0L-30 -13', '#ffffff', 3.4, { opacity: .85 }) + star(0, 0, 8);
figs.motte = halo(0, 0, 7, 6, '#ffe6a6', .2) + P('M0 0Q-6 -7 -7 -1Q-6 2 0 0Q6 -7 7 -1Q6 2 0 0Z', '#f4ead2', .9);
figs.kringel = E(0, 0, 15, 8, 'none', 0, { stroke: '#dfe8ff', 'stroke-width': 2, opacity: .85 });
figs.nebel = E(0, 0, 90, 17, '#8d8fd0', 0, { opacity: .09 }) + E(30, -8, 60, 14, '#8d8fd0', 0, { opacity: .09 }) + E(-36, 6, 56, 12, '#8d8fd0', 0, { opacity: .09 });
figs.lid = Ci(-4, 0, 4.4, '#b9a58c', 1) + Ci(4, 0, 4.4, '#b9a58c', 1);
figs.rauch = Ci(0, 0, 8, '#8d8fb8', 0, { opacity: .35 }) + Ci(6, -5, 6, '#8d8fb8', 0, { opacity: .3 });
figs.glanz = star(0, 0, 13, '#ffffff') + star(9, 9, 5, '#ffffff', .8);
figs.zzz = L('M0 0h7l-7 8h7M10 -12h5l-5 6h5', '#dfe8ff', 2);
export const FIG = figs;

export const POS = {
  zuschauer: SEATS, spiegel: MIRROR, ziel: TARGET, theatermond: HAENGE, oellampen: OELLAMPEN,
  flamme: [], stern: [[-262, 40], [-296, 168], [-120, 24], [-210, 210], [970, 30], [1050, 64], [1150, 40], [1196, 196], [1090, 110], [-320, 300], [-60, 36], [952, 60]],
  kringel: [[437, 529], [464, 536]], glanz: [[436, 446], [474, 478]], motte: [[-24, 215], [928, 222], [112, 540], [-24, 560], [1000, 428]],
  nebel: [[-240, 420], [1130, 430], [-200, 130], [1100, 110], [200, 656], [760, 656]], lid: [[1062, 195]], rauch: [[-50, 420]], schnuppe: [[-130, 120], [1140, 90], [-240, 250]], zzz: [[656, 318]],
};
export const MOTION = {
  strahl: { ursprung: MIRROR, ziele: TARGET, halbBreiteStart: 10, halbBreiteEnde: 46, farbe: '#dfe8ff', lagen: [[1, 0.17], [0.66, 0.15], [0.28, 0.24]], rand: { breite: 1.8, alpha: 0.55 }, endfleck: { rx: 52, ry: 30, alpha: 0.2 }, staub: { anzahl: 34, r: [0.9, 2.6], tempoPxS: 26, alpha: [0.35, 0.9] }, atmen: { periodeS: 4, alphaFaktor: [0.85, 1.1] }, schwenkS: 1.2, schwenkKurve: 'easeInOutCubic', schwenkBreiteFaktor: 0.55, ladenS: 6 },
  gegnerImStrahl: { silber: 0.3, ring: { rx: 16, ry: 6, farbe: '#eef3ff', breite: 2.2 }, tempoFaktorPlatzhalter: 0.7, schadenFaktorPlatzhalter: 1.3 },
  bild: { dauerS: 4.5, einS: 0.6, ausS: 1.2, anteilAufStrahl: 0.56, alpha: 0.7, skala: 1.3 },
  zuschauer: { wachNachS: 0.9, tippRingPeriodeS: 1.8, tippRing: { rx: 46, ry: 15, dy: -10 } },
  theatermond: { periodeS: 5.2, ausschlagGrad: 5 }, oellampe: { periodeS: 0.5, alpha: [0.5, 1] }, zzz: { periodeS: 3.4, hub: 22 },
  flamme: { periodeS: 0.42, skalaY: [0.9, 1.14] }, stern: { periodeS: 2.6 }, schnuppe: { alleS: 7, dauerS: 1.1, weg: [120, 50] },
  motte: { periodeS: 3.2, radius: [18, 9] }, kringel: { periodeS: 2.8, skala: [0.3, 1.5] }, glanz: { periodeS: 3.5 }, nebel: { periodeS: 11, weg: 40 }, rauch: { periodeS: 4, hub: 60 }, lid: { alleS: 6, dauerS: 0.18 }, mondstaub: { anzahl: 60, tempoPxS: 7, r: [0.8, 2], bereich: [-200, 0, 1100, 640], farbe: '#dfe8ff' },
};

const sceneBody = scene();
for (const b of BRAZ) POS.flamme.push(b);
export const SCENE = sceneBody;
export function stats() {
  const all = BLOCKS.flatMap((b) => b.tiles), set = new Set(all.map(String));
  return { all, set, frei: 280 - pathTiles.size - set.size, clash: [...set].filter((k) => pathTiles.has(k)), doppelt: all.length - set.size };
}
if (process.argv[1]?.endsWith('gen.mjs')) {
  fs.writeFileSync(D + 'mondspiegel-scene.svg', wrap(sceneBody));
  for (const [n, b] of Object.entries(figs)) fs.writeFileSync(D + `figures/${n}.svg`, wrap(b, '-80 -140 160 180', 160, 180));
  fs.writeFileSync(D + 'mondspiegel-motion.json', JSON.stringify(MOTION, null, 1));
  fs.writeFileSync(D + 'mondspiegel-positions.json', JSON.stringify(POS, null, 1));
  const s = stats();
  fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ gruppen: BLOCKS, anzahlKacheln: s.set.size, wegKacheln: pathTiles.size, freieBauplaetze: s.frei, obstacles: s.all }, null, 1));
  console.log({ weg: pathTiles.size, hindernisse: s.set.size, doppelt: s.doppelt, frei: s.frei, aufWeg: s.clash });
}
