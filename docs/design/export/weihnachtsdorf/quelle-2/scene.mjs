import fs from 'node:fs';
import { INK, C, f, rng, Scene, Frame, poly, smooth, blobPts, heart, star5, glint, tc, tileX, tileY, prop } from './lib.mjs';
import { stabkirche, giantGoat, hall } from './big.mjs';
import { moveElements } from '/Users/yuki/towerdefence-weihnacht/src/props.js';
import { cabin, goat, gifts, snowman, gingerbread, bonfire, woodpile, sled, birch, pines, laterne, tree } from './parts.mjs';

export function build() {
  const S = new Scene(); const r = rng(2412);
  const X0 = -430, X1 = 1330, Y0 = -140, Y1 = 800;
  // ---- Grund ----
  S.rect(X0 - 200, Y0 - 100, X1 - X0 + 400, Y1 - Y0 + 200, 0, C.g0);
  // große weiche Flecken (gemalt, kein Kachelmuster)
  for (let i = 0; i < 34; i++) {
    const cx = X0 + r() * (X1 - X0), cy = Y0 + 40 + r() * (Y1 - Y0 - 40);
    const light = r() < 0.55;
    S.path(smooth(blobPts(cx, cy, 70 + r() * 110, 30 + r() * 50, 9, 0.28, r), true), light ? C.gL : C.gD, { op: light ? 0.55 : 0.5 });
  }
  // Schneewehen mit hellem Kamm (Rand und Feld sparsam)
  for (let i = 0; i < 26; i++) {
    const cx = X0 + r() * (X1 - X0), cy = 20 + r() * 700, w = 40 + r() * 70;
    S.path(`M${f(cx - w)} ${f(cy)}Q${f(cx)} ${f(cy - 12 - r() * 8)} ${f(cx + w)} ${f(cy + 2)}`, null, { stroke: C.gHi, sw: 3.2, op: 0.5 });
    S.path(`M${f(cx - w * 0.6)} ${f(cy + 5)}Q${f(cx)} ${f(cy - 5)} ${f(cx + w * 0.7)} ${f(cy + 7)}`, null, { stroke: C.gD, sw: 3, op: 0.5 });
  }

  // ---- gefrorener Fjord oben mit Nordlicht-Spiegelung ----
  const shore = [[-460, 30], [-330, 40], [-200, 33], [-100, 40], [10, 33], [120, 40], [230, 34], [340, 41], [450, 35], [560, 41], [670, 36], [780, 42], [850, 38], [878, 50], [888, 74], [905, 94], [960, 104], [1040, 98], [1130, 106], [1230, 99], [1360, 104]];
  const shoreY = (x) => { for (let i = 0; i + 1 < shore.length; i++) if (x <= shore[i + 1][0]) { const [a, b] = [shore[i], shore[i + 1]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 104; };
  const lakeTop = -260;
  const lakePts = [[-460, lakeTop], [1360, lakeTop], ...[...shore].reverse()];
  // Eis
  S.path('M' + lakePts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z', C.ice, { stroke: INK, sw: 3.6 });
  // Tiefe (heller zur Ufermitte)
  for (let i = 0; i < 14; i++) { const cx = X0 + r() * (X1 - X0); S.path(smooth(blobPts(cx, 0 + r() * 10, 90 + r() * 80, 18 + r() * 14, 8, 0.25, r), true), C.iceM, { op: 0.5 }); }
  // Nordlicht-Spiegelung: senkrechte Vorhänge
  const curtains = [[C.aG, 0.55], [C.aT, 0.5], [C.aV, 0.42], [C.aP, 0.34], [C.aG, 0.5]];
  for (let x = -420, i = 0; x < 1340; x += 21 + r() * 20, i++) {
    const [col, op] = curtains[Math.floor(r() * curtains.length)];
    const bot = shoreY(x) - 5 - r() * 12, w = 10 + r() * 18, top = -230;
    const sway = (r() - 0.5) * 16;
    S.path(`M${f(x - w)} ${top}Q${f(x - w * 0.6 + sway)} ${f((top + bot) / 2)} ${f(x - w * 0.35)} ${f(bot - 6)}Q${f(x)} ${f(bot + 3)} ${f(x + w * 0.35)} ${f(bot - 6)}Q${f(x + w * 0.6 + sway)} ${f((top + bot) / 2)} ${f(x + w)} ${top}Z`, col, { op });
    if (r() < 0.6) S.path(`M${f(x - w * 0.3)} ${top}Q${f(x + sway * 0.7)} ${f((top + bot) / 2)} ${f(x - w * 0.12)} ${f(bot - 8)}L${f(x + w * 0.12)} ${f(bot - 8)}Q${f(x + sway * 0.7 + w * 0.3)} ${f((top + bot) / 2)} ${f(x + w * 0.3)} ${top}Z`, '#d9ffe9', { op: 0.35 });
  }
  // Eisrisse und Schneewehen auf dem Eis, Glitzer
  for (let i = 0; i < 26; i++) { const cx = X0 + r() * (X1 - X0), cy = shoreY(cx) - 8 - r() * 30; S.path(`M${f(cx)} ${f(cy)}l${f(8 + r() * 12)} ${f(-3 + r() * 6)}l${f(6 + r() * 8)} ${f(-4 + r() * 4)}`, null, { stroke: '#cdeaf0', sw: 1.8, op: 0.7 }); }
  // Ufer: Schneelippe (heller Rand innen) und Eisschollen-Brocken
  S.path('M' + shore.map(([x, y]) => `${f(x)} ${f(y - 4)}`).join('L'), null, { stroke: C.sn, sw: 4, op: 0.85 });
  S.path('M' + shore.map(([x, y]) => `${f(x)} ${f(y + 3)}`).join('L'), null, { stroke: C.gHi, sw: 3, op: 0.7 });
  for (const [x, w] of [[120, 16], [330, 12], [610, 18], [770, 12], [1010, 18]]) { const y = shoreY(x) - 9; S.path(smooth(blobPts(x, y, w, w * 0.45, 7, 0.16, r), true), C.sn, { stroke: INK, sw: 2.4 }); S.path(smooth(blobPts(x + 2, y + 2, w * 0.55, w * 0.22, 6, 0.1, r), true), '#9fbbe0', { op: 0.7 }); }
  // Eisangler-Hütte (leuchtendes Fenster) und Loch auf dem Eis rechts
  cabin(S, 1010, 90, { w: 38, h: 24, rh: 15, s: 0.9, win: 1, door: true, hearts: false, rot: -2, seed: 4 });
  for (let x = 952; x < 1000; x += 12) S.path(`M${x} 94l${f(3 + (x % 5))} 3`, null, { stroke: C.snD, sw: 1.5, op: 0.7 });
  // Angelloch mit Eimer
  S.ell(912, 70, 11, 4.5, '#0e2a3c', { stroke: INK, sw: 2.2 }); S.ell(912, 69, 9, 3, C.iceL, { op: 0.35 });
  // Boot, eingefroren (links im See)
  { const bx = 690, by = 26; S.ell(bx, by + 7, 28, 5, 'rgba(8,24,40,.35)'); S.path(`M${bx - 28} ${by - 2}Q${bx - 20} ${by + 11} ${bx} ${by + 12}Q${bx + 20} ${by + 11} ${bx + 28} ${by - 2}Q${bx} ${by + 2} ${bx - 28} ${by - 2}Z`, '#a8512f', { stroke: INK, sw: 2.8 }); S.path(`M${bx - 22} ${by + 1}Q${bx} ${by + 6} ${bx + 22} ${by + 1}`, null, { stroke: '#d77a45', sw: 2 }); S.path(`M${bx - 16} ${by - 1}Q${bx - 8} ${by - 8} ${bx} ${by - 6}Q${bx + 10} ${by - 9} ${bx + 18} ${by - 1}Q${bx} ${by + 1} ${bx - 16} ${by - 1}Z`, C.sn, { stroke: INK, sw: 1.8 }); }

  // ---- Wege (beide Bögen): ausgetretene Pfade mit welligen Rändern und wechselnder Breite ----
  const wayA = [[-460, 150], [350, 150], [350, 270], [550, 270], [550, 150], [1340, 150]];
  const wayB = [[-460, 510], [350, 510], [350, 390], [550, 390], [550, 510], [1340, 510]];
  const RC = 24; // Eckenradius der Mittellinie
  function centerline(pts) {
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i], a = pts[i - 1], b = pts[i + 1];
      const d1 = [Math.sign(p[0] - a[0]), Math.sign(p[1] - a[1])], d2 = [Math.sign(b[0] - p[0]), Math.sign(b[1] - p[1])];
      const s0 = [p[0] - d1[0] * RC, p[1] - d1[1] * RC], e0 = [p[0] + d2[0] * RC, p[1] + d2[1] * RC];
      out.push(s0);
      for (let k = 1; k < 6; k++) { const t = k / 6 * Math.PI / 2; const c = [s0[0] + d2[0] * RC, s0[1] + d2[1] * RC]; const ux = -d2[0], uy = -d2[1], vx = d1[0], vy = d1[1]; out.push([c[0] + ux * RC * Math.cos(t) + vx * RC * Math.sin(t), c[1] + uy * RC * Math.cos(t) + vy * RC * Math.sin(t)]); }
      out.push(e0);
    }
    out.push(pts[pts.length - 1]);
    // dichter abtasten
    const dense = [out[0]];
    for (let i = 1; i < out.length; i++) { const [x0, y0] = out[i - 1], [x1, y1] = out[i]; const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 16)); for (let k = 1; k <= n; k++) dense.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]); }
    return dense;
  }
  const trodden = (pts, seed) => {
    const rr = rng(seed); const cl = centerline(pts); const L = [], R = [], cen = [];
    let ph1 = rr() * 6, ph2 = rr() * 6;
    cl.forEach(([x, y], i) => {
      const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)];
      const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1; const nx = -ty / l, ny = tx / l;
      const sOff = i * 16;
      const wl = 20 + 2.2 * Math.sin(sOff / 55 + ph1) + 1.3 * Math.sin(sOff / 21 + ph2) + (rr() - 0.5) * 0.9;
      const wr = 20 + 2.2 * Math.sin(sOff / 61 + ph2) + 1.3 * Math.sin(sOff / 19 + ph1) + (rr() - 0.5) * 0.9;
      L.push([x + nx * wl, y + ny * wl]); R.push([x - nx * wr, y - ny * wr]); cen.push([x, y, nx, ny, wl, wr]);
    });
    return { L, R, cen };
  };
  const edgeD = (arr) => smooth(arr, false, 1);
  for (const [way, seed] of [[wayA, 31], [wayB, 77]]) {
    const { L, R, cen } = trodden(way, seed);
    const poly2 = [...L, ...R.slice().reverse()];
    const body = 'M' + poly2.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z';
    // Schneefransen außen (weiche Häubchen am Rand, wie Grasfransen)
    const rr = rng(seed + 5);
    for (let i = 2; i < cen.length - 2; i += 2) for (const side of [1, -1]) { if (rr() < 0.45) continue; const [x, y, nx, ny, wl, wr] = cen[i]; const w = side > 0 ? wl : wr; S.ell(x + side * nx * (w + 2.5), y + side * ny * (w + 2.5), 5 + rr() * 4, 3.2 + rr() * 2, rr() < 0.5 ? C.sn : C.snD, { op: 0.9 }); }
    S.path(body, C.path, { stroke: INK, sw: 3.4 });
    // Randschatten und heller, abgetretener Mittelstreifen aus Flecken (keine Linie)
    S.path(edgeD(L), null, { stroke: C.pathD, sw: 4, op: 0.55 }); S.path(edgeD(R), null, { stroke: C.pathD, sw: 4, op: 0.55 });
    for (let i = 1; i < cen.length - 1; i += 2) { const [x, y] = cen[i]; if (rr() < 0.4) continue; S.path(smooth(blobPts(x + (rr() - 0.5) * 8, y + (rr() - 0.5) * 8, 10 + rr() * 8, 6 + rr() * 5, 7, 0.3, rr), true), rr() < 0.7 ? C.pathL : C.pathD, { op: rr() < 0.7 ? 0.55 : 0.35 }); }
    // Pfützen aus Schmelzwasser, Steinchen, Stiefelabdrücke
    for (let i = 3; i < cen.length - 3; i += 7) { const [x, y] = cen[i]; if (rr() < 0.5) continue; S.path(smooth(blobPts(x, y, 7 + rr() * 5, 3.4 + rr() * 2, 7, 0.22, rr), true), '#7f98b8', { stroke: C.pathD, sw: 1.4, op: 0.9 }); S.path(`M${f(x - 3)} ${f(y - 1)}l5 -1`, null, { stroke: '#d6e6f8', sw: 1.4, op: 0.8 }); }
    for (let i = 1; i < cen.length - 1; i += 3) { const [x, y, nx, ny] = cen[i]; const o = (rr() - 0.5) * 22; S.ell(x + nx * o, y + ny * o, 1.8 + rr() * 1.8, 1.2 + rr(), rr() < 0.5 ? C.pathD : '#e0cfae', { op: 0.85 }); }
  }
  // Schnee am Wegrand: kleine Schneehäufchen an den Kanten (innerhalb der Kontur-Außenseite, nur Rand/Feld klein)
  // ---- Lichtinseln (leise, nur Rand) ----
  const glows = [[-6, 124, 34], [-6, 558, 34], [870, 110, 34], [870, 552, 34]];
  for (const [x, y, rr] of glows) { S.ell(x, y + 6, rr * 1.4, rr * 0.7, C.gold, { op: 0.16 }); S.ell(x, y + 6, rr * 0.8, rr * 0.4, C.gold, { op: 0.16 }); }

  // ---- Frostblumen: große, blasse Eiskristall-Muster im Schnee (wie Fensterfrost), tragen die Identität der Karte ----
  const flake = (cx, cy, R, rot, col, op) => {
    let d = '';
    for (let a = 0; a < 6; a++) {
      const t = (rot + a * 60) * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t), nx = -uy, ny = ux;
      d += `M${f(cx)} ${f(cy)}L${f(cx + ux * R)} ${f(cy + uy * R)}`;
      for (const k of [0.45, 0.72]) { const bx = cx + ux * R * k, by = cy + uy * R * k, bl = R * (0.34 - k * 0.14); d += `M${f(bx)} ${f(by)}L${f(bx + (ux * 0.6 + nx * 0.8) * bl)} ${f(by + (uy * 0.6 + ny * 0.8) * bl)}M${f(bx)} ${f(by)}L${f(bx + (ux * 0.6 - nx * 0.8) * bl)} ${f(by + (uy * 0.6 - ny * 0.8) * bl)}`; }
    }
    S.path(d, null, { stroke: col, sw: 4.2, op });
    S.circ(cx, cy, R * 0.12, col, { op });
  };
  for (const [x, y, R, rot] of [[150, 215, 62, 8], [452, 210, 52, 20], [262, 450, 70, 0], [452, 452, 50, 12], [700, 335, 66, 22], [150, 330, 46, 5], [190, 575, 56, 14], [700, 570, 66, 3], [330, 590, 44, 30], [600, 70, 40, 10], [780, 215, 56, 18], [-120, 230, 70, 0], [-110, 440, 60, 14], [980, 550, 70, 8], [980, 205, 50, 20]]) flake(x, y, R, rot, '#6d84bf', 0.38);
  // ---- Feld: nur kleine Dinge (Glitzer, Schneehäufchen, Stiefelspuren) ----
  const onPath = (x, y) => [wayA, wayB].some((w) => w.some((p, i) => i && Math.abs(Math.min(w[i - 1][0], p[0]) - 0) >= 0 && x >= Math.min(w[i - 1][0], p[0]) - 26 && x <= Math.max(w[i - 1][0], p[0]) + 26 && y >= Math.min(w[i - 1][1], p[1]) - 26 && y <= Math.max(w[i - 1][1], p[1]) + 26));
  const nearObs = (x, y) => [[190, 270], [710, 270], [190, 390], [710, 390]].some(([a, b]) => Math.hypot(x - a, y - b) < 32) || (x > 40 && x < 180 && y > 165 && y < 380) || (x > 725 && x < 855 && y > 165 && y < 380) || (x > 525 && x < 775 && y > 525) || (x > 405 && x < 495 && y > 285 && y < 375);
  for (let i = 0, n = 0; i < 700 && n < 64; i++) {
    const x = 56 + r() * 788, y = 56 + r() * 548;
    if (onPath(x, y) || nearObs(x, y)) continue; n++;
    if (r() < 0.5) S.path(glint(x, y, 2.4 + r() * 1.6), C.glit, { op: 0.8 });
    else { S.path(`M${f(x - 5)} ${f(y + 2)}Q${f(x)} ${f(y - 3)} ${f(x + 5)} ${f(y + 2)}`, null, { stroke: C.gHi, sw: 2, op: 0.55 }); S.path(`M${f(x - 3)} ${f(y + 4)}Q${f(x + 1)} ${f(y + 2)} ${f(x + 5)} ${f(y + 4)}`, null, { stroke: C.gD, sw: 2, op: 0.5 }); }
  }
  for (let i = 0, n = 0; i < 900 && n < 22; i++) {
    const x = 62 + r() * 776, y = 62 + r() * 536;
    if (onPath(x, y) || nearObs(x, y) || false) continue; n++;
    if (n % 3) { S.ell(x, y + 2, 9, 2.6, 'rgba(12,18,48,.3)'); S.path(`M${f(x - 8)} ${f(y + 1)}Q${f(x - 9)} ${f(y - 8)} ${f(x - 2)} ${f(y - 8)}Q${f(x + 2)} ${f(y - 12)} ${f(x + 6)} ${f(y - 7)}Q${f(x + 10)} ${f(y - 4)} ${f(x + 8)} ${f(y + 1)}Z`, C.sn, { stroke: INK, sw: 2.2 }); S.path(`M${f(x - 3)} ${f(y - 4)}l-2 3M${f(x + 2)} ${f(y - 5)}l1 3`, null, { stroke: '#4a7a5a', sw: 1.6 }); S.circ(x + 3, y - 3, 1.5, C.red); }
    else { S.ell(x, y + 2, 8, 2.4, 'rgba(12,18,48,.3)'); S.path(`M${f(x - 7)} ${f(y + 1)}L${f(x - 5)} ${f(y - 6)}L${f(x + 2)} ${f(y - 9)}L${f(x + 8)} ${f(y - 3)}L${f(x + 7)} ${f(y + 1)}Z`, '#8b96b8', { stroke: INK, sw: 2.2 }); S.path(`M${f(x - 5)} ${f(y - 6)}L${f(x + 2)} ${f(y - 9)}L${f(x + 5)} ${f(y - 6)}L${f(x)} ${f(y - 5)}Z`, C.sn); }
  }
  // Stiefelspuren (Paare) quer durch den Markt
  for (let k = 0; k < 9; k++) { const x = 392 + k * 20, y = 336 + Math.sin(k * 0.9) * 6; S.ell(x, y, 3.2, 1.8, C.gD, { op: 0.55 }); S.ell(x + 8, y + 7, 3.2, 1.8, C.gD, { op: 0.55 }); }
  // Marktplatz: festgetretener Schnee unter dem Baum (leicht heller, keine Fläche über Bauplätzen)
  S.path(smooth(blobPts(450, 354, 58, 20, 10, 0.06, r), true), C.gL, { stroke: C.gHi, sw: 2, op: 0.85 });

  // ---- Rand-Objekte, sortiert nach Fußlinie (Maler) ----
  const items = [];
  const add = (y, fn) => items.push([y, fn]);
  // oben links (zwischen See und Weg A)
  add(118, () => cabin(S, -112, 118, { w: 66, h: 38, rh: 28, rot: -1.5, s: 1, win: 2, seed: 5 }));
  add(112, () => laterne(S, -6, 124, 0.8));
  add(120, () => woodpile(S, -40, 120, { s: 0.9, w: 30 }));
  // links Mitte
  add(330, () => cabin(S, -100, 330, { w: 104, h: 54, rh: 38, rot: 1.8, s: 1, win: 2, seed: 9 }));
  add(345, () => woodpile(S, -170, 345, { s: 1, w: 36 }));
  add(446, () => sled(S, -30, 446, { s: 1, flip: 1 }));
  add(250, () => pines(S, -150, 236, 3, 0.95, r, 30));
  add(214, () => birch(S, -30, 226, 0.95, r));
  add(450, () => bonfire(S, -118, 440, 1));
  add(475, () => pines(S, -190, 482, 2, 1.05, r, 36));
  // links unten
  add(612, () => goat(S, -125, 618, { s: 1.15, rot: -2 }));
  add(655, () => pines(S, -150, 668, 4, 1.15, r, 30));
  add(640, () => birch(S, 10, 640, 1, r));
  add(668, () => pines(S, 20, 690, 2, 1.1, r, 40));
  // unten (Rand)
  add(700, () => cabin(S, 160, 704, { w: 90, h: 50, rh: 34, rot: -2, s: 1, win: 2, seed: 11 }));
  add(672, () => pines(S, 270, 676, 3, 1.1, r, 34));
  add(668, () => birch(S, 350, 666, 1.05, r));
  add(690, () => pines(S, 480, 700, 4, 1.15, r, 38));
  add(676, () => woodpile(S, 730, 672, { s: 1, w: 34 }));
  add(664, () => pines(S, 800, 676, 2, 1, r, 34));
  // rechts oben (unter dem See, über Weg A) nur Ufer
  add(104, () => pines(S, 1090, 120, 2, 0.95, r, 40));
  // rechts Mitte
  add(300, () => cabin(S, 960, 316, { w: 108, h: 56, rh: 40, rot: -1.6, s: 1, win: 2, seed: 15 }));
  add(220, () => pines(S, 905, 226, 2, 0.95, r, 34));
  add(222, () => pines(S, 1080, 232, 2, 1, r, 34));
  add(430, () => cabin(S, 1052, 442, { w: 70, h: 42, rh: 28, rot: 2.6, s: 1, win: 2, wall: '#c0653c', wallL: '#d8844f', wallD: '#8f4527', seed: 17 }));
  add(430, () => bonfire(S, 925, 436, 1));
  add(380, () => sled(S, 1010, 394, { s: 0.9, flip: -1 }));
  // rechts unten
  add(570, () => pines(S, 905, 580, 3, 1.05, r, 32));
  add(600, () => birch(S, 985, 596, 1.1, r));
  add(640, () => pines(S, 920, 668, 4, 1.2, r, 36));
  add(640, () => laterne(S, 870, 552, 0.8));
  add(110, () => laterne(S, 870, 110, 0.8));
  add(552, () => laterne(S, -6, 560, 0.8));
  // Außenrand weiter weg
  for (let k = 0; k < 3; k++) { add(300 + k * 50, () => pines(S, -300 - (k % 2) * 40, 300 + k * 50, 2, 1 + (k % 3) * 0.1, r, 38)); add(300 + k * 50, () => pines(S, 1170 + (k % 2) * 40, 250 + k * 56, 2, 1 + (k % 3) * 0.1, r, 38)); }
  /*add(600, () => cabin(S, -330, 540, { w: 90, h: 50, rh: 34, rot: 2, s: 1, win: 2, seed: 21 })); */
  /*add(250, () => cabin(S, 1200, 270, { w: 96, h: 52, rh: 36, rot: -2, s: 1, win: 2, seed: 22 })); */
  add(700, () => pines(S, -300, 700, 3, 1.15, r, 36)); add(700, () => pines(S, 1150, 700, 3, 1.15, r, 36));
  add(130, () => pines(S, -300, 140, 2, 1, r, 38));
  // Felsen und Tannen am Ufer
  add(110, () => S.add(prop('fels', 1110, 112, 1.2, { variant: 'schnee', mode: 'nacht' })));
  add(116, () => S.add(prop('fels', -170, 122, 1.1, { variant: 'schnee', mode: 'nacht' })));
  items.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());

  // ---- Große Wahrzeichen im Feld ----
  stabkirche(S, 110, 372); giantGoat(S, 372); hall(S, 534, 766, 614);
  // ---- Hindernisse ----
  gingerbread(S, ...[190, 286]);
  gifts(S, 710, 284, { s: 1.15, kind: 0 });
  gifts(S, 190, 404, { s: 1.15, kind: 1 });
  snowman(S, 710, 404, 1.1);
  // ---- Markt: Baum + Kleinteile ----
  { const T = new Scene(); tree(T, 450, 372, r); const k = 0.8; S.add(moveElements(T.out.join('\n'), 450 * (1 - k), 372 * (1 - k), k)); for (const q of T.lights.kerzen) S.lights.kerzen.push({ x: f(450 + (q.x - 450) * k), y: f(372 + (q.y - 372) * k), r: q.r, kind: q.kind }); }
  gifts(S, 424, 374, { s: 0.55, kind: 0 }); gifts(S, 478, 376, { s: 0.5, kind: 1 });
  // Strohsterne am Boden (klein)
  
  return S;
}
const rnd = (t) => t.replace(/(\d)\.(\d)\d{2,}/g, '$1.$2');
export const svgOf = (S) => rnd(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-190 -10 1280 680" width="1280" height="680">\n${S.out.join('\n')}\n</svg>\n`);
if (process.argv[2]) {
  const S = build(); const out = process.argv[2];
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(`${out}/weihnachtsdorf-2-scene.svg`, svgOf(S));
  fs.writeFileSync(`${out}/weihnachtsdorf-2-lichter.json`, JSON.stringify(S.lights));
  console.log(S.out.length, 'Elemente', (svgOf(S).length / 1024).toFixed(0), 'KB', Object.fromEntries(Object.entries(S.lights).map(([k, v]) => [k, v.length])));
}
