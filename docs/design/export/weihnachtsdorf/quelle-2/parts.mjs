import { INK, C, f, Frame, poly, line, smooth, blobPts, heart, star5, glint, prop } from './lib.mjs';

const shadow = (S, x, y, rx, ry = rx * 0.22) => S.ell(x, y, rx, ry, 'rgba(12,18,48,.38)');

// Schneekappe: weiche Haube mit Zacken unten, in lokalen Koordinaten entlang einer Linie a->b
function snowCap(S, fr, pts, o = {}) {
  const d = smooth(pts.map((q) => fr.p(q)), true, 1);
  S.path(d, C.sn, { stroke: INK, sw: o.sw ?? 2.4 });
}

// Holzhaus mit Rasendach (Fachwerk-frei, nordisch): w Breite, h Wandhöhe, rh Dachhöhe
export function cabin(S, x, y, { w = 80, h = 44, rh = 34, rot = 0, s = 1, wall = C.wall, wallL = C.wallL, wallD = C.wallD, win = 2, door = true, chimney = true, hearts = true, seed = 1, smoke = true } = {}) {
  const fr = new Frame(x, y, rot, s);
  const W = w / 2;
  shadow(S, x + 3, y + 3, w * 0.62 * s, 6 * s);
  // Sockel aus Stein
  S.path(poly(fr, [[-W - 1, 2], [W + 1, 2], [W + 1, -6], [-W - 1, -6]]), '#6c6f8c', { stroke: INK, sw: 2.6 });
  // Wand
  S.path(poly(fr, [[-W, -5], [W, -5], [W + 1, -h], [-W - 1, -h]]), wall, { stroke: INK, sw: 3 });
  S.path(poly(fr, [[W - 12, -5], [W, -5], [W + 1, -h], [W - 12, -h]]), wallD, { op: 0.35 });
  for (let k = 1; k < 4; k++) S.path(line(fr, [[-W + 2, -5 - k * (h - 5) / 4], [W - 2, -5 - k * (h - 5) / 4]]), null, { stroke: C.log, sw: 1.3, op: 0.6 });
  S.path(line(fr, [[-W + 3, -h + 7], [-W + 22, -h + 7]]), null, { stroke: wallL, sw: 2, op: 0.7 });
  // Dach (Giebel mit Überstand), Rasen + Schneehaube
  const ov = 9;
  S.path(poly(fr, [[-W - ov, -h + 5], [0, -h - rh], [W + ov, -h + 5], [W + ov - 3, -h + 11], [-W - ov + 3, -h + 11]]), C.turf, { stroke: INK, sw: 3 });
  S.path(poly(fr, [[-W - ov + 4, -h + 7], [0, -h - rh + 6], [W + ov - 4, -h + 7], [W + ov - 6, -h + 10], [-W - ov + 6, -h + 10]]), C.turfL, { op: 0.45 });
  S.path(line(fr, [[-W - ov + 3, -h + 11], [W + ov - 3, -h + 11]]), null, { stroke: C.turfD, sw: 3, op: 0.8 });
  // Schnee auf dem Dach: Haube mit Wellenkante
  const sn = [[-W - ov + 2, -h + 4], [-W * 0.6, -h - rh * 0.42], [-W * 0.18, -h - rh * 0.8], [0, -h - rh - 2], [W * 0.18, -h - rh * 0.8], [W * 0.6, -h - rh * 0.42], [W + ov - 2, -h + 4], [W * 0.7, -h - rh * 0.1], [W * 0.38, -h - rh * 0.34], [W * 0.1, -h - rh * 0.3], [-W * 0.22, -h - rh * 0.52], [-W * 0.55, -h - rh * 0.16], [-W * 0.8, -h - rh * 0.06]];
  snowCap(S, fr, sn, { sw: 2.6 });
  S.path(smooth([[-W * 0.5, -h - rh * 0.42].map((v, i) => fr.p([-W * 0.5, -h - rh * 0.42])[i]), fr.p([-W * 0.2, -h - rh * 0.72]), fr.p([-W * 0.05, -h - rh * 0.9])], false), null, { stroke: C.snD, sw: 2, op: 0.9 });
  // Schornstein
  if (chimney) {
    const cx = W * 0.5;
    S.path(poly(fr, [[cx - 6, -h - rh * 0.35], [cx + 6, -h - rh * 0.35], [cx + 6, -h - rh - 6], [cx - 6, -h - rh - 6]]), '#8a6a5a', { stroke: INK, sw: 2.6 });
    snowCap(S, fr, [[cx - 8, -h - rh - 4], [cx - 3, -h - rh - 12], [cx + 4, -h - rh - 11], [cx + 8, -h - rh - 4], [cx, -h - rh - 6]], { sw: 2.2 });
    if (smoke) { const [sx, sy] = fr.p([cx + 1, -h - rh - 14]); S.circ(sx + 1, sy, 5 * s, '#c7d3ee', { op: 0.55 }); S.circ(sx + 6, sy - 9 * s, 6.5 * s, '#c7d3ee', { op: 0.45 }); S.circ(sx + 13, sy - 19 * s, 8 * s, '#c7d3ee', { op: 0.34 }); S.lights.kamine.push({ x: f(sx), y: f(sy) }); }
  }
  // Fenster
  const ws = win === 2 ? [-W * 0.52, W * 0.2 + (door ? 0 : 0)] : win === 1 ? [-W * 0.45] : [];
  const winC = [];
  const wxs = door ? (win >= 2 ? [-W * 0.55, W * 0.52] : [-W * 0.5]) : (win >= 2 ? [-W * 0.45, W * 0.45] : [0]);
  for (const wx of wxs) {
    const ww = 13, wh = 14, wy = -h + 9;
    S.path(poly(fr, [[wx - ww / 2 - 2, wy - 2], [wx + ww / 2 + 2, wy - 2], [wx + ww / 2 + 2, wy + wh + 2], [wx - ww / 2 - 2, wy + wh + 2]]), C.cream, { stroke: INK, sw: 2.4 });
    S.path(poly(fr, [[wx - ww / 2, wy], [wx + ww / 2, wy], [wx + ww / 2, wy + wh], [wx - ww / 2, wy + wh]]), C.gold, { stroke: INK, sw: 1.6 });
    S.path(line(fr, [[wx, wy], [wx, wy + wh]]), null, { stroke: C.woodL, sw: 1.5 });
    S.path(line(fr, [[wx - ww / 2, wy + wh / 2], [wx + ww / 2, wy + wh / 2]]), null, { stroke: C.woodL, sw: 1.5 });
    // Schnee auf der Fensterbank
    S.path(line(fr, [[wx - ww / 2 - 3, wy + wh + 3], [wx + ww / 2 + 3, wy + wh + 3]]), null, { stroke: C.sn, sw: 3.6 });
    const [lx, ly] = fr.p([wx - ww / 2, wy]);
    S.lights.fenster.push({ x: f(lx), y: f(ly), w: f(ww * s), h: f(wh * s) });
  }
  if (door) {
    const dx = wxs.length === 2 ? (wxs[1] > 0 ? 0 : 0) : 0;
    const dxx = win >= 2 ? W * 0.02 : W * 0.35;
    S.path(poly(fr, [[dxx - 8, -4], [dxx + 8, -4], [dxx + 8, -26], [dxx - 8, -26]]), C.wood, { stroke: INK, sw: 2.6 });
    S.path(`M${fr.p([dxx - 8, -26]).map(f).join(' ')}Q${fr.p([dxx, -35]).map(f).join(' ')} ${fr.p([dxx + 8, -26]).map(f).join(' ')}Z`, C.woodL, { stroke: INK, sw: 2.2 });
    S.circ(...fr.p([dxx + 4, -14]), 1.4, C.gold);
    // Kranz an der Tür: kleiner Kranz mit roter Schleife
    S.circ(...fr.p([dxx, -21]), 5.2, 'none', { stroke: INK, sw: 6.4 });
    S.circ(...fr.p([dxx, -21]), 5.2, 'none', { stroke: C.teal, sw: 4 });
    S.circ(...fr.p([dxx + 2, -25]), 1.7, C.red);
  }
  // Herz-Girlande am Dachrand (Julehjerter, rot/weiß)
  if (hearts) {
    const n = Math.max(3, Math.round(w / 15));
    const pts = [];
    for (let i = 0; i < n; i++) { const u = -W - ov + 8 + i * ((w + 2 * ov - 16) / (n - 1)); pts.push(fr.p([u, -h + 14 + (i % 2) * 0])); }
    for (let i = 0; i < n; i++) { const [hx, hy] = pts[i]; S.path(heart(hx, hy + 4 * s, 3.4 * s), i % 2 ? C.sn : C.red, { stroke: INK, sw: 1.4 }); }
  }
  return fr;
}

// Julbock (Strohbock, wie in Gävle): Körper aus Strohballen, rotes Band
export function goat(S, x, y, { s = 1, rot = 0 } = {}) {
  const fr = new Frame(x, y, rot, s);
  shadow(S, x + 4, y + 2, 38 * s, 7 * s);
  const strawBody = (pts, fill = C.straw) => S.path(poly(fr, pts), fill, { stroke: INK, sw: 3 });
  // Beine
  for (const lx of [-26, -14, 14, 26]) strawBody([[lx - 5, 0], [lx + 5, 0], [lx + 4, -22], [lx - 4, -22]], C.strawD);
  // Körper
  S.path(smooth([[-34, -26], [-30, -46], [-6, -52], [22, -50], [36, -44], [38, -28], [20, -20], [-14, -20]].map((q) => fr.p(q)), true), C.straw, { stroke: INK, sw: 3 });
  S.path(smooth([[-26, -44], [-6, -49], [14, -47]].map((q) => fr.p(q)), false), null, { stroke: C.strawL, sw: 3.4 });
  for (let k = 0; k < 6; k++) S.path(line(fr, [[-26 + k * 11, -34], [-22 + k * 11, -25]]), null, { stroke: C.strawD, sw: 1.4, op: 0.8 });
  // Hals + Kopf
  strawBody([[22, -42], [38, -62], [48, -58], [38, -34]]);
  S.path(smooth([[34, -60], [38, -74], [52, -76], [60, -66], [54, -56], [40, -54]].map((q) => fr.p(q)), true), C.straw, { stroke: INK, sw: 3 });
  S.path(smooth([[44, -76], [38, -90], [46, -96]].map((q) => fr.p(q)), false), null, { stroke: INK, sw: 6.4 });
  S.path(smooth([[44, -76], [38, -90], [46, -96]].map((q) => fr.p(q)), false), null, { stroke: C.strawD, sw: 3.6 });
  S.path(smooth([[54, -76], [60, -90], [52, -97]].map((q) => fr.p(q)), false), null, { stroke: INK, sw: 6.4 });
  S.path(smooth([[54, -76], [60, -90], [52, -97]].map((q) => fr.p(q)), false), null, { stroke: C.strawD, sw: 3.6 });
  S.circ(...fr.p([50, -66]), 2.2, INK); S.circ(...fr.p([57, -64]), 1.7, INK);
  S.path(line(fr, [[-34, -28], [-38, -34], [-34, -38]]), null, { stroke: C.strawD, sw: 5 });
  // rotes Band mit Schleife
  S.path(poly(fr, [[26, -50], [34, -48], [38, -30], [30, -32]]), C.red, { stroke: INK, sw: 2.4 });
  S.path(poly(fr, [[36, -46], [48, -52], [48, -40]]), C.red, { stroke: INK, sw: 2.2 });
  S.path(poly(fr, [[36, -46], [24, -52], [24, -40]]), C.redD, { stroke: INK, sw: 2.2 });
  S.circ(...fr.p([36, -46]), 3, C.red, { stroke: INK, sw: 2 });
}

// Geschenkstapel (Packpapier, Schnur, Zweig)
export function gifts(S, x, y, { s = 1, kind = 0 } = {}) {
  shadow(S, x, y + 1, 19 * s, 4.5 * s);
  const box = (bx, by, w, h, fill, rib, ribC = C.red) => {
    S.path(`M${f(bx - w / 2)} ${f(by)}L${f(bx - w / 2 + 1)} ${f(by - h)}L${f(bx + w / 2 - 1)} ${f(by - h)}L${f(bx + w / 2)} ${f(by)}Z`, fill, { stroke: INK, sw: 2.6 });
    S.rect(bx - w / 2 + 1, by - h, w - 2, 4, 1, 'rgba(255,255,255,.28)');
    S.path(`M${f(bx)} ${f(by)}L${f(bx)} ${f(by - h)}`, null, { stroke: ribC, sw: 3.4, cap: 'butt' });
    if (rib) S.path(`M${f(bx - w / 2)} ${f(by - h * 0.45)}L${f(bx + w / 2)} ${f(by - h * 0.45)}`, null, { stroke: ribC, sw: 3, cap: 'butt' });
    S.path(`M${f(bx)} ${f(by - h)}C${f(bx - 7)} ${f(by - h - 9)} ${f(bx - 9)} ${f(by - h - 2)} ${f(bx)} ${f(by - h)}C${f(bx + 7)} ${f(by - h - 9)} ${f(bx + 9)} ${f(by - h - 2)} ${f(bx)} ${f(by - h)}Z`, ribC, { stroke: INK, sw: 1.8 });
  };
  if (kind === 0) { box(x - 7 * s, y, 20 * s, 15 * s, C.kraft, true); box(x + 10 * s, y, 15 * s, 12 * s, '#4f7fb8', true, C.gold); box(x - 2 * s, y - 15 * s, 14 * s, 10 * s, C.sn, true, C.red); S.path(`M${f(x - 2 * s)} ${f(y - 27 * s)}l-3 -4 M${f(x - 2 * s)} ${f(y - 27 * s)}l3 -4`, null, { stroke: C.turfD, sw: 2 }); }
  else { box(x + 6 * s, y, 22 * s, 16 * s, '#d0583e', true, C.sn); box(x - 11 * s, y, 15 * s, 12 * s, C.kraft, true, C.turf); box(x + 3 * s, y - 16 * s, 13 * s, 10 * s, '#4f7fb8', true, C.gold); S.circ(x + 3 * s, y - 29 * s, 2.2, C.red); }
}

// Schneemann mit Nisselue (rote Wollmütze), Schal, Karottennase
export function snowman(S, x, y, s = 1) {
  shadow(S, x, y + 1, 17 * s, 4 * s);
  S.circ(x, y - 9 * s, 12 * s, C.sn, { stroke: INK, sw: 2.8 });
  S.path(`M${f(x - 9 * s)} ${f(y - 4 * s)}Q${f(x - 4 * s)} ${f(y + 3 * s)} ${f(x + 5 * s)} ${f(y + 1 * s)}`, null, { stroke: C.snD, sw: 2 });
  S.circ(x, y - 25 * s, 9.5 * s, C.sn, { stroke: INK, sw: 2.8 });
  S.circ(x, y - 38 * s, 7.5 * s, C.sn, { stroke: INK, sw: 2.8 });
  S.path(`M${f(x - 8 * s)} ${f(y - 42 * s)}Q${f(x)} ${f(y - 56 * s)} ${f(x + 8 * s)} ${f(y - 42 * s)}Z`, C.red, { stroke: INK, sw: 2.4 });
  S.rect(x - 8.5 * s, y - 43 * s, 17 * s, 4 * s, 1.5, C.sn, { stroke: INK, sw: 1.8 });
  S.circ(x, y - 56 * s, 2.4 * s, C.sn, { stroke: INK, sw: 1.5 });
  S.circ(x - 2.8 * s, y - 38.5 * s, 1.2, INK); S.circ(x + 2.8 * s, y - 38.5 * s, 1.2, INK);
  S.path(`M${f(x)} ${f(y - 36 * s)}L${f(x + 8 * s)} ${f(y - 34 * s)}L${f(x)} ${f(y - 33 * s)}Z`, '#f08a2e', { stroke: INK, sw: 1.5 });
  S.path(`M${f(x - 2.6 * s)} ${f(y - 31.5 * s)}Q${f(x)} ${f(y - 29.5 * s)} ${f(x + 2.6 * s)} ${f(y - 31.5 * s)}`, null, { stroke: INK, sw: 1.3 });
  S.path(`M${f(x - 8 * s)} ${f(y - 31 * s)}Q${f(x)} ${f(y - 26 * s)} ${f(x + 8 * s)} ${f(y - 31 * s)}L${f(x + 7 * s)} ${f(y - 27 * s)}Q${f(x)} ${f(y - 22 * s)} ${f(x - 7 * s)} ${f(y - 27 * s)}Z`, C.red, { stroke: INK, sw: 2.2 });
  S.path(`M${f(x + 5 * s)} ${f(y - 27 * s)}L${f(x + 9 * s)} ${f(y - 16 * s)}L${f(x + 4 * s)} ${f(y - 17 * s)}Z`, C.redD, { stroke: INK, sw: 1.8 });
  for (const dy of [-26, -19]) S.circ(x, y + dy * s - 1, 1.3, INK);
  S.path(`M${f(x - 11 * s)} ${f(y - 24 * s)}L${f(x - 22 * s)} ${f(y - 33 * s)}M${f(x - 18 * s)} ${f(y - 30 * s)}L${f(x - 21 * s)} ${f(y - 24 * s)}`, null, { stroke: INK, sw: 3 });
  S.path(`M${f(x + 11 * s)} ${f(y - 24 * s)}L${f(x + 21 * s)} ${f(y - 19 * s)}`, null, { stroke: INK, sw: 3 });
}

// Lebkuchenhaus (eine Kachel): braune Wände, Zuckerguss-Dach, Gummibärchen
export function gingerbread(S, x, y) {
  shadow(S, x, y + 1, 21, 4.5);
  S.path(`M${x - 16} ${y}L${x - 16} ${y - 20}L${x + 16} ${y - 20}L${x + 16} ${y}Z`, '#b06f3c', { stroke: INK, sw: 2.8 });
  S.path(`M${x + 6} ${y}L${x + 6} ${y - 20}L${x + 16} ${y - 20}L${x + 16} ${y}Z`, '#8d5528', { op: 0.5 });
  S.path(`M${x - 21} ${y - 17}L${x} ${y - 38}L${x + 21} ${y - 17}Z`, '#7a4a28', { stroke: INK, sw: 2.8 });
  S.path(`M${x - 18} ${y - 18}Q${x - 14} ${y - 12} ${x - 10} ${y - 18}Q${x - 6} ${y - 11} ${x - 1} ${y - 18}Q${x + 4} ${y - 11} ${x + 9} ${y - 18}Q${x + 14} ${y - 11} ${x + 18} ${y - 18}L${x + 12} ${y - 24}L${x} ${y - 36}L${x - 12} ${y - 24}Z`, C.sn, { stroke: INK, sw: 2.2 });
  S.rect(x - 13, y - 14, 8, 8, 1.5, C.gold, { stroke: INK, sw: 1.8 });
  S.path(`M${x - 9} ${y - 14}L${x - 9} ${y - 6}`, null, { stroke: C.woodL, sw: 1.3 });
  S.path(`M${x + 2} ${y}L${x + 2} ${y - 11}Q${x + 7} ${y - 16} ${x + 12} ${y - 11}L${x + 12} ${y}Z`, '#5a3418', { stroke: INK, sw: 2 });
  S.circ(x - 6, y - 24, 2.1, C.red, { stroke: INK, sw: 1.2 }); S.circ(x + 5, y - 28, 2.1, C.aG, { stroke: INK, sw: 1.2 }); S.circ(x + 12, y - 21, 2, C.gold, { stroke: INK, sw: 1.2 });
  S.lights.fenster.push({ x: x - 13, y: y - 14, w: 8, h: 8 });
}

// Feuerstelle mit Holz und Flammen (Wärmeinsel im Rand)
export function bonfire(S, x, y, s = 1) {
  shadow(S, x, y + 2, 26 * s, 6 * s);
  S.circ(x, y - 1, 1, 'none');
  S.ell(x, y - 1, 24 * s, 8 * s, '#6c6f8c', { stroke: INK, sw: 2.6 });
  S.ell(x, y - 2, 18 * s, 5 * s, '#2a2230');
  for (const a of [-28, 0, 28]) { const r = a * Math.PI / 180; S.path(`M${f(x - Math.cos(r) * 17 * s)} ${f(y - 2 - Math.sin(r) * 6 * s + a * 0.05)}L${f(x + Math.cos(r) * 17 * s)} ${f(y - 2 + Math.sin(r) * 6 * s)}`, null, { stroke: INK, sw: 7.6 * s }); S.path(`M${f(x - Math.cos(r) * 17 * s)} ${f(y - 2 - Math.sin(r) * 6 * s + a * 0.05)}L${f(x + Math.cos(r) * 17 * s)} ${f(y - 2 + Math.sin(r) * 6 * s)}`, null, { stroke: C.woodL, sw: 4.4 * s }); }
  S.path(`M${f(x - 13 * s)} ${f(y - 3 * s)}Q${f(x - 15 * s)} ${f(y - 20 * s)} ${f(x - 5 * s)} ${f(y - 30 * s)}Q${f(x - 6 * s)} ${f(y - 18 * s)} ${f(x)} ${f(y - 40 * s)}Q${f(x + 4 * s)} ${f(y - 22 * s)} ${f(x + 12 * s)} ${f(y - 28 * s)}Q${f(x + 15 * s)} ${f(y - 14 * s)} ${f(x + 13 * s)} ${f(y - 3 * s)}Z`, '#f08a2e', { stroke: INK, sw: 2.6 });
  S.path(`M${f(x - 7 * s)} ${f(y - 3 * s)}Q${f(x - 8 * s)} ${f(y - 14 * s)} ${f(x)} ${f(y - 25 * s)}Q${f(x + 2 * s)} ${f(y - 14 * s)} ${f(x + 8 * s)} ${f(y - 17 * s)}Q${f(x + 9 * s)} ${f(y - 8 * s)} ${f(x + 7 * s)} ${f(y - 3 * s)}Z`, C.gold);
  S.lights.laternen.push({ x: f(x), y: f(y - 16 * s), r: f(16 * s), kind: 'feuer' });
}

// Holzstapel
export function woodpile(S, x, y, { s = 1, w = 34 } = {}) {
  shadow(S, x, y + 1, w * 0.62 * s, 4 * s);
  const rows = 3; const r = 5.2 * s;
  for (let k = 0; k < rows; k++) { const n = Math.round(w / (2 * r)) - k % 2; for (let i = 0; i < n; i++) { const cx = x - (n - 1) * r + i * 2 * r, cy = y - r - k * 1.7 * r; S.circ(cx, cy, r, k % 2 ? C.woodL : '#8a6038', { stroke: INK, sw: 2 * s }); S.circ(cx, cy, r * 0.45, '#c79a62'); } }
  const top = y - r - (rows - 1) * 1.7 * r - r;
  S.path(`M${f(x - w / 2 - 2)} ${f(top + 3)}Q${f(x - w * 0.2)} ${f(top - 5 * s)} ${f(x)} ${f(top - 1)}Q${f(x + w * 0.25)} ${f(top - 6 * s)} ${f(x + w / 2 + 2)} ${f(top + 3)}Q${f(x + w * 0.2)} ${f(top + 6 * s)} ${f(x)} ${f(top + 4)}Q${f(x - w * 0.25)} ${f(top + 7 * s)} ${f(x - w / 2 - 2)} ${f(top + 3)}Z`, C.sn, { stroke: INK, sw: 2.2 });
}

// Pferdeschlitten mit Geschenken
export function sled(S, x, y, { s = 1, flip = 1 } = {}) {
  shadow(S, x, y + 1, 30 * s, 5 * s);
  const X = (u) => x + u * s * flip, Y = (v) => y + v * s;
  S.path(`M${f(X(-30))} ${f(Y(-4))}Q${f(X(-36))} ${f(Y(-12))} ${f(X(-28))} ${f(Y(-14))}L${f(X(28))} ${f(Y(-3))}Q${f(X(34))} ${f(Y(-1))} ${f(X(28))} ${f(Y(1))}L${f(X(-24))} ${f(Y(1))}Z`, C.red, { stroke: INK, sw: 3 });
  S.path(`M${f(X(-26))} ${f(Y(-10))}L${f(X(24))} ${f(Y(-3))}`, null, { stroke: C.redD, sw: 2 });
  S.path(`M${f(X(-30))} ${f(Y(4))}Q${f(X(-38))} ${f(Y(4))} ${f(X(-36))} ${f(Y(-6))}L${f(X(34))} ${f(Y(5))}`, null, { stroke: INK, sw: 5 });
  S.path(`M${f(X(-30))} ${f(Y(4))}Q${f(X(-38))} ${f(Y(4))} ${f(X(-36))} ${f(Y(-6))}L${f(X(34))} ${f(Y(5))}`, null, { stroke: '#c8cfdc', sw: 2 });
  // Fracht
  S.rect(X(-16) - (flip < 0 ? 12 : 0), Y(-25), 12, 11, 1.5, C.kraft, { stroke: INK, sw: 2.2 });
  S.path(`M${f(X(-10))} ${f(Y(-25))}L${f(X(-10))} ${f(Y(-14))}`, null, { stroke: C.red, sw: 2.6, cap: 'butt' });
  S.rect(X(0) - (flip < 0 ? 15 : 0), Y(-30), 15, 15, 1.5, '#4f7fb8', { stroke: INK, sw: 2.2 });
  S.path(`M${f(X(7.5))} ${f(Y(-30))}L${f(X(7.5))} ${f(Y(-15))}M${f(X(0))} ${f(Y(-22.5))}L${f(X(15))} ${f(Y(-22.5))}`, null, { stroke: C.gold, sw: 2.6, cap: 'butt' });
}

// Birke (Nacht): weißer Stamm mit Rindenstrichen, flieder Krone
export function birch(S, x, y, s = 1, r = Math.random) {
  shadow(S, x + 3, y + 1, 18 * s, 4.4 * s);
  S.path(`M${f(x - 4 * s)} ${f(y)}L${f(x - 3 * s)} ${f(y - 40 * s)}L${f(x + 4 * s)} ${f(y - 40 * s)}L${f(x + 5 * s)} ${f(y)}Z`, C.birch, { stroke: INK, sw: 2.8 * Math.sqrt(s) });
  for (const [dy, dx] of [[-8, -1], [-17, 1], [-27, -2], [-34, 1]]) S.path(`M${f(x + dx * s - 2.5 * s)} ${f(y + dy * s)}l${f(5 * s)} ${f(-0.6 * s)}`, null, { stroke: INK, sw: 2 * s });
  const blob = (cx, cy, rx, ry, fill) => S.path(smooth(blobPts(x + cx * s, y + cy * s, rx * s, ry * s, 7, 0.14, r), true), fill, { stroke: INK, sw: 2.8 * Math.sqrt(s) });
  blob(-9, -50, 13, 12, C.lilac); blob(11, -52, 13, 12, C.lilac); blob(0, -64, 15, 14, C.lilacL);
  S.path(`M${f(x - 8 * s)} ${f(y - 70 * s)}Q${f(x)} ${f(y - 76 * s)} ${f(x + 8 * s)} ${f(y - 70 * s)}`, null, { stroke: '#f2eafa', sw: 3.6 * s, op: 0.9 });
  S.path(`M${f(x - 10 * s)} ${f(y - 44 * s)}Q${f(x - 4 * s)} ${f(y - 40 * s)} ${f(x + 2 * s)} ${f(y - 44 * s)}`, null, { stroke: C.lilacD, sw: 2.4 * s, op: 0.8 });
}
// Tannengruppe: n Tannen um (x,y), Größe s, zufällige Versetzung
export function pines(S, x, y, n, s, r, spread = 34) {
  const items = Array.from({ length: n }, (_, i) => ({ dx: (i - (n - 1) / 2) * spread * (0.8 + r() * 0.4) + (r() - 0.5) * 10, dy: (r() - 0.5) * 22 - (i % 2) * 10, sc: s * (0.8 + r() * 0.4) }));
  items.sort((a, b) => a.dy - b.dy);
  for (const it of items) S.add(prop('tanne', x + it.dx, y + it.dy, it.sc, { variant: 'schnee', mode: 'nacht' }));
}

// Laterne (Index laterne, Nacht) mit Strohstern-Kranz
export function laterne(S, x, y, scale = 0.8) {
  S.add(prop('laterne', x, y, scale, { mode: 'nacht' }));
  const cy = y - 33 * scale, r = 8 * scale;
  S.circ(x, cy, r, 'none', { stroke: INK, sw: 6.4 * scale + 1 });
  S.circ(x, cy, r, 'none', { stroke: C.teal, sw: 4 * scale + 0.8 });
  S.path(heart(x, cy + r * 0.5, 2.6 * scale + 1), C.red, { stroke: INK, sw: 1.2 });
  S.lights.laternen.push({ x, y: f(y - 62 * scale), r: f(14 * scale) });
}

// Weihnachtsbaum (Mittelpunkt): vierstufige Fichte, Papierherzen, Strohsterne, Kerzen, Stern. Fuß (x,y), Breite ~76
export function tree(S, x, y, r) {
  shadow(S, x, y + 2, 40, 7.5);
  S.path(`M${x - 5} ${y}L${x - 4} ${y - 14}L${x + 5} ${y - 14}L${x + 6} ${y}Z`, C.wood, { stroke: INK, sw: 2.8 });
  const tiers = [[38, 20, 18], [31, 36, 17], [24, 52, 16], [16.5, 66, 15], [9, 76, 14]];
  const cols = [['#1e5a47', '#27705a'], ['#226650', '#2f7f64'], ['#2a7459', '#389470'], ['#318466', '#43a37c'], ['#38926f', '#4fb88a']];
  tiers.forEach(([hw, by, h], i) => {
    const yb = y - by, yt = yb - h - 3;
    const edge = []; const k = 4 + Math.round(hw / 10);
    for (let j = 0; j <= k; j++) { const t = j / k; edge.push([x - hw + 2 * hw * t, yb + (j % 2 ? -3 : 2) + Math.sin(t * Math.PI) * 3]); }
    const pts = [[x, yt - 2], [x + hw * 0.5, yt + h * 0.4], ...edge.reverse(), [x - hw * 0.5, yt + h * 0.4]];
    S.path(smooth(pts, true, 0.55), cols[i][0], { stroke: INK, sw: 2.8 });
    S.path(smooth([[x - hw * 0.12, yt + 2], [x - hw * 0.5, yt + h * 0.5], [x - hw * 0.62, yb - 3], [x - hw * 0.3, yb - 4], [x - hw * 0.18, yt + h * 0.5]], true, 0.5), cols[i][1], { op: 0.6 });
    // Schneehaube auf der Stufe
    S.path(smooth([[x, yt - 1], [x + hw * 0.34, yt + h * 0.42], [x + hw * 0.1, yt + h * 0.34], [x - hw * 0.12, yt + h * 0.48], [x - hw * 0.36, yt + h * 0.4]], true, 0.6), C.sn, { stroke: INK, sw: 1.8, op: 1 });
  });
  // Schmuck
  const hearts = [[-24, -28, 0], [20, -30, 1], [-9, -46, 1], [12, -50, 0], [-14, -62, 0], [6, -70, 1], [-27, -18, 1], [28, -17, 0], [0, -32, 0], [-3, -84, 1]];
  for (const [dx, dy, w] of hearts) S.path(heart(x + dx, y + dy, 3.6), w ? C.sn : C.red, { stroke: INK, sw: 1.5 });
  for (const [dx, dy] of [[-18, -38], [24, -40], [-5, -57], [17, -64], [-12, -76], [8, -27]]) { S.circ(x + dx, y + dy, 2.5, C.gold, { stroke: INK, sw: 1.3 }); }
  // Kerzen (warmes Weiß mit Flamme)
  const candles = [[-30, -20], [31, -22], [-17, -34], [18, -46], [-8, -50], [-20, -60], [10, -64], [0, -80]];
  for (const [dx, dy] of candles) { const cx = x + dx, cy = y + dy; S.rect(cx - 1.6, cy - 5, 3.2, 6, 0.8, C.sn, { stroke: INK, sw: 1.2 }); S.path(`M${f(cx)} ${f(cy - 12)}Q${f(cx + 3)} ${f(cy - 8)} ${f(cx)} ${f(cy - 5.5)}Q${f(cx - 3)} ${f(cy - 8)} ${f(cx)} ${f(cy - 12)}Z`, C.gold, { stroke: INK, sw: 1 }); S.lights.kerzen.push({ x: f(cx), y: f(cy - 8), r: 3 }); }
  // Strohstern oben
  S.path(star5(x, y - 96, 11, 5.2), C.gold, { stroke: INK, sw: 2.6 });
  S.path(star5(x, y - 96, 5.5, 2.6), C.sn, { op: 0.8 });
  S.lights.kerzen.push({ x, y: y - 96, r: 7, kind: 'stern' });
}
