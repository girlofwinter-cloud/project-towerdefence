// Die fuenf Reiche: gemalte Bodenflaechen mit weichem Uebergang (ohne Kontur), kleine passende Einzelheiten.
import { S, C, blob, rng, rr, f1 } from './lib.mjs';
import { N, flat, funke, brocken, wolke } from './teile.mjs';
export function reiche(s, farPath) {
  const reich = (cx, cy, rx, ry, col, seed) => {
    [[1.1, .2], [1.03, .28], [.96, .4], [.88, .55], [.78, .7]].forEach(([k, o]) => flat(s, blob(cx, cy, rx * k, ry * k, 18, .08, rng(seed)), col, o));
    const q = rng(seed + 1);
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + q() * .3, k = rr(q, .92, 1.08); flat(s, blob(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k, rr(q, 9, 22), rr(q, 6, 12), 8, .25, q), col, .3); }
    return q;
  };
  const inn = (q, cx, cy, rx, ry, n, min, f) => { let got = 0; for (let i = 0; i < n * 12 && got < n; i++) { const x = rr(q, cx - rx, cx + rx), y = rr(q, cy - ry, cy + ry); if (Math.hypot((x - cx) / rx, (y - cy) / ry) > .95 || !farPath(x, y, min)) continue; got++; f(x, y, q, got); } };
  const flecken = (q, cx, cy, rx, ry, a, b, n = 12) => inn(q, cx, cy, rx * .85, ry * .85, n, 0, (x, y, _, i) => flat(s, blob(x, y, rr(q, 18, 40), rr(q, 9, 19), 9, .28, q), i % 2 ? a : b, .5));
  let q;
  // Anemor: Wiesengruen
  q = reich(262, 540, 140, 90, '#b4d283', 4);
  flecken(q, 262, 540, 140, 90, '#cbe39a', '#9cc270');
  inn(q, 262, 540, 135, 86, 46, 26, (x, y) => s.line(`M${f1(x - 3)} ${f1(y)}q0 -5 -2 -8M${f1(x)} ${f1(y)}q1 -6 3 -10M${f1(x + 3)} ${f1(y)}q2 -4 7 -6`, '#5f8c42', 1.6));
  inn(q, 262, 540, 130, 82, 20, 27, (x, y, _, i) => { s.circ(x, y, 2.8, ['#ffffff', '#f3a7c0', '#ffd95a'][i % 3], { stroke: '#7a6a3a', sw: .8 }); s.circ(x, y, 1, '#c98a22', N); });
  inn(q, 262, 540, 120, 76, 5, 30, (x, y) => s.line(`M${f1(x - 13)} ${f1(y + 3)}C${f1(x - 4)} ${f1(y - 3)} ${f1(x + 8)} ${f1(y - 4)} ${f1(x + 9)} ${f1(y - 9)}C${f1(x + 9)} ${f1(y - 13)} ${f1(x + 2)} ${f1(y - 12)} ${f1(x + 4)} ${f1(y - 8)}`, '#f4fce4', 2, { op: .9 }));
  // Pyrrheus: Terrakotta mit Steinplatten
  q = reich(450, 494, 106, 106, '#dc9e7c', 9);
  for (let j = 0, y = 424; y < 584; y += 19, j++) for (let x = 366 + (j % 2) * 12; x < 540; x += 26) { if (Math.hypot((x - 450) / 88, (y - 502) / 86) > 1 || !farPath(x, y, 30) || q() < .12) continue; const w = rr(q, 10.5, 12), h = rr(q, 7.4, 8.4); s.path(`M${f1(x - w)} ${f1(y - h)}Q${f1(x)} ${f1(y - h - 2)} ${f1(x + w)} ${f1(y - h + 1)}L${f1(x + w - 1)} ${f1(y + h)}Q${f1(x)} ${f1(y + h + 1)} ${f1(x - w + 1)} ${f1(y + h - 1)}Z`, ['#ebbf9f', '#d8977a', '#e3ab8a'][Math.floor(q() * 3)], { stroke: '#a96a50', sw: 1.2, op: .92 }); s.line(`M${f1(x - w + 3)} ${f1(y - h + 2.4)}h${f1(w)}`, '#f7d7ba', 1.6); }
  for (const [x, y] of [[372, 452], [520, 470], [384, 556], [506, 560], [452, 596]]) if (farPath(x, y, 24)) { const d = `M${x - 14} ${y - 4}l9 6l7 -3l5 7l8 -1`; s.line(d, '#8a3a1c', 4.4); s.line(d, '#ff8a26', 2.4); s.line(d, '#ffe08a', .9); }
  // Chionea: Eisblau mit Frost
  q = reich(718, 524, 142, 96, '#c6e4fa', 5);
  flecken(q, 718, 524, 142, 96, '#f4fbff', '#aed3f0', 14);
  s.path(blob(806, 526, 34, 20, 12, .12, rng(8)), '#8fc8ee', { stroke: '#ffffff', sw: 3 }); s.line('M784 520q14 -8 30 -5M814 536q10 -2 14 -8', '#ffffff', 2.4);
  inn(q, 718, 524, 136, 90, 30, 27, (x, y) => s.line(`M${f1(x - 4)} ${f1(y)}h8M${f1(x - 2)} ${f1(y - 3.4)}l4 6.8M${f1(x + 2)} ${f1(y - 3.4)}l-4 6.8`, '#6aa6d6', 1.2));
  for (const [x, y, h] of [[596, 590, 16], [846, 478, 22], [858, 486, 13], [800, 596, 19], [590, 462, 12], [746, 600, 13], [852, 560, 17], [690, 594, 11]]) if (farPath(x, y, 24)) { s.ell(x, y + 1, 10, 3, '#86b0d4', { ...N, op: .7 }); s.path(`M${x - 7} ${y}L${x - 2} ${y - h}L${x + 2} ${y - h * .5}L${x + 6} ${y - h * .82}L${x + 8} ${y}Z`, '#eefaff', { stroke: '#4a7ea8', sw: 1.4 }); flat(s, `M${x - 1} ${y - h + 3}L${x + 1} ${y - 2}L${x - 5} ${y - 2}Z`, '#8fc8ee'); }
  // Selandra: zartes Violett mit Mondbahnen
  q = reich(636, 322, 176, 96, '#c3b2ee', 14);
  flecken(q, 636, 322, 176, 96, '#e3dbfa', '#b7a6e4', 10);
  const mond = (x, y, k, ph) => { s.circ(x, y, 6.4 * k, '#f8f5ff', { stroke: '#7a66ac', sw: 1.2 }); if (ph) s.path(`M${f1(x + 1 * k)} ${f1(y - 5 * k)}C${f1(x - 7 * k)} ${f1(y - 5 * k)} ${f1(x - 7 * k)} ${f1(y + 5 * k)} ${f1(x + 1 * k)} ${f1(y + 5 * k)}C${f1(x + (ph - 2) * 3 * k)} ${f1(y + 2 * k)} ${f1(x + (ph - 2) * 3 * k)} ${f1(y - 2 * k)} ${f1(x + 1 * k)} ${f1(y - 5 * k)}Z`, '#9480c8', { nostroke: true, stroke: null }); };
  // Mondphasen in zwei Bahnen (rechts um die Statue, oben ueber der Tafel)
  for (const bahn of [[[694, 266], [716, 289], [724, 318], [718, 346], [697, 366]], [[484, 290], [500, 271], [524, 260], [552, 257], [580, 262]]]) bahn.forEach(([x, y], i) => { mond(x, y, .8 + .3 * (i % 3 === 2), [1.2, 2, 2.8, 2, 1.2][i]); const n = bahn[i + 1]; if (n) for (const t of [.38, .62]) s.circ(x + (n[0] - x) * t, y + (n[1] - y) * t, 1.5, '#f8f5ff', { stroke: '#8a76ba', sw: .6 }); });
  inn(q, 636, 326, 146, 72, 12, 26, (x, y) => funke(s, +f1(x), +f1(y), .55, '#ffffff'));
  // Brontar: Gewittergraublau, fuellt die linke Weite
  q = reich(138, 280, 172, 134, '#aab7d2', 21);
  flecken(q, 138, 280, 172, 134, '#c4cde2', '#8f9cbc', 20);
  for (const [x, y, rx] of [[92, 372, 46], [262, 322, 34], [60, 190, 30]]) flat(s, blob(x, y, rx, rx * .42, 11, .22, q), '#6f7aa0', .34);
  for (const [x, y, w] of [[52, 232, 18], [74, 368, 24], [296, 372, 16]]) if (farPath(x, y, 24)) { s.path(blob(x, y, w, w * .32, 9, .3, q), '#8fa6cc', { stroke: '#d6e0f2', sw: 1.4 }); s.line(`M${x - w * .5} ${y - 1}q${w * .4} -3 ${w * .8} -1`, '#eef4ff', 1.6); }
  // drei Einschlaege: verbrannter Fels, Funken, kleine Blitze
  for (const [x, y, k] of [[64, 296, 1.25], [112, 388, 1], [300, 318, .9]]) if (farPath(x, y, 22)) {
    flat(s, blob(x, y + 9 * k, 24 * k, 9 * k, 11, .3, q), '#4d5378', .55);
    for (let i = 0; i < 6; i++) { const a = i * 1.047 + .4; s.line(`M${f1(x + Math.cos(a) * 12 * k)} ${f1(y + 9 * k + Math.sin(a) * 5 * k)}l${f1(Math.cos(a) * 11 * k)} ${f1(Math.sin(a) * 4 * k + 2)}l${f1(Math.cos(a) * 8 * k)} ${f1(Math.sin(a) * 3 * k - 1)}`, '#4d5378', 1.6); }
    s.path(`M${f1(x + 3 * k)} ${f1(y - 15 * k)}L${f1(x - 7 * k)} ${f1(y + 2 * k)}L${f1(x)} ${f1(y + 1 * k)}L${f1(x - 3 * k)} ${f1(y + 12 * k)}L${f1(x + 8 * k)} ${f1(y - 5 * k)}L${f1(x + 1 * k)} ${f1(y - 4 * k)}L${f1(x + 8 * k)} ${f1(y - 15 * k)}Z`, '#ffe27a', { stroke: '#6a5a30', sw: 1.3 });
    for (const [dx, dy] of [[-16, -2], [15, 2], [10, -16]]) funke(s, +f1(x + dx * k), +f1(y + dy * k), .45, '#fff6a1');
  }
  for (const [x, y, w, h, k] of [[66, 212, 78, 22, 31], [266, 366, 62, 18, 32]]) wolke(s, x, y, w, h, k, { col: '#8f97b6', unter: '#6d749a', linie: '#555c82', saum: false, op: .92 });
  inn(q, 138, 280, 160, 124, 20, 24, (x, y) => s.line(`M${f1(x)} ${f1(y)}l-3 8`, '#6f7ea6', 1.5, { op: .7 }));
  for (const [x, y, k] of [[20, 196, .9], [282, 390, .7], [0, 396, .8]]) brocken(s, x, y, k, 13);
}
