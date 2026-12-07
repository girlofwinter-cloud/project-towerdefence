import { INK, C, f, Frame, poly, smooth, blobPts, heart, star5, prop } from './lib.mjs';
const sh = (S, x, y, rx, ry) => S.ell(x, y, rx, ry, 'rgba(12,18,48,.4)');
const P = (S, pts, fill, o = {}) => S.path('M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z', fill, { stroke: INK, sw: 3, ...o });
const T = { wood: '#5a3a34', woodL: '#7a4e40', woodD: '#3e2a28', shingle: '#6b4a42', shingleL: '#8a6254' };

// Schindelstreifen: Reihen von Halbkreisen auf einem Trapez
function shingles(S, x0, x1, y, rows, h, col) {
  for (let r = 0; r < rows; r++) { const yy = y + r * h; let d = ''; const n = Math.max(3, Math.round((x1 - x0) / 10)); for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; d += `M${f(a)} ${f(yy)}Q${f((a + b) / 2)} ${f(yy + h * 1.1)} ${f(b)} ${f(yy)}`; } S.path(d, null, { stroke: col, sw: 1.6, op: 0.9 }); }
}
const snowTop = (S, pts) => S.path(smooth(pts, true, 1), C.sn, { stroke: INK, sw: 2.4 });
const dragon = (S, x, y, dir) => { // Drachenkopf-First (Stabkirche)
  S.path(`M${f(x)} ${f(y)}Q${f(x + 8 * dir)} ${f(y - 4)} ${f(x + 12 * dir)} ${f(y - 14)}Q${f(x + 14 * dir)} ${f(y - 18)} ${f(x + 10 * dir)} ${f(y - 19)}`, null, { stroke: INK, sw: 6.4 });
  S.path(`M${f(x)} ${f(y)}Q${f(x + 8 * dir)} ${f(y - 4)} ${f(x + 12 * dir)} ${f(y - 14)}Q${f(x + 14 * dir)} ${f(y - 18)} ${f(x + 10 * dir)} ${f(y - 19)}`, null, { stroke: C.gold, sw: 3 });
};

// Riesen-Stabkirche (Nordlicht-Kirche): Fuß mittig x 110, Grundlinie 372, Breite 120 (Kachel [0..2, 3..7])
export function stabkirche(S, cx = 110, by = 372) {
  sh(S, cx + 4, by + 2, 66, 7);
  // Sockel
  P(S, [[cx - 60, by + 1], [cx + 60, by + 1], [cx + 58, by - 8], [cx - 58, by - 8]], '#6c6f8c', { sw: 2.8 });
  // Stufe 1: Langhaus mit Arkaden
  P(S, [[cx - 56, by - 7], [cx + 56, by - 7], [cx + 54, by - 44], [cx - 54, by - 44]], T.wood);
  for (let i = 0; i < 9; i++) { const px = cx - 48 + i * 12; S.rect(px - 2, by - 43, 4, 35, 1, T.woodD); }
  for (let i = 0; i < 8; i++) { const px = cx - 42 + i * 12; if (i === 3 || i === 4) continue; S.path(`M${f(px - 3)} ${f(by - 14)}L${f(px - 3)} ${f(by - 28)}Q${f(px)} ${f(by - 35)} ${f(px + 3)} ${f(by - 28)}L${f(px + 3)} ${f(by - 14)}Z`, C.gold, { stroke: INK, sw: 1.6 }); }
  // Portal
  S.path(`M${f(cx - 10)} ${f(by - 7)}L${f(cx - 10)} ${f(by - 28)}Q${f(cx)} ${f(by - 40)} ${f(cx + 10)} ${f(by - 28)}L${f(cx + 10)} ${f(by - 7)}Z`, '#ffd25a', { stroke: INK, sw: 3 });
  S.path(`M${f(cx)} ${f(by - 7)}L${f(cx)} ${f(by - 36)}`, null, { stroke: C.woodL, sw: 2 });
  S.circ(cx, by - 40, 4.4, C.red, { stroke: INK, sw: 1.6 });
  S.lights.fenster.push({ x: cx - 10, y: by - 34, w: 20, h: 27 });
  // Dach 1
  P(S, [[cx - 66, by - 40], [cx + 66, by - 40], [cx + 48, by - 66], [cx - 48, by - 66]], T.shingle);
  shingles(S, cx - 56, cx + 56, by - 62, 3, 7, T.woodD);
  snowTop(S, [[cx - 66, by - 40], [cx - 48, by - 66], [cx - 24, by - 63], [cx, by - 68], [cx + 24, by - 63], [cx + 48, by - 66], [cx + 66, by - 40], [cx + 50, by - 46], [cx + 30, by - 43], [cx + 8, by - 50], [cx - 14, by - 44], [cx - 36, by - 49], [cx - 54, by - 44]]);
  dragon(S, cx - 66, by - 40, -1); dragon(S, cx + 66, by - 40, 1);
  // Stufe 2
  P(S, [[cx - 38, by - 64], [cx + 38, by - 64], [cx + 36, by - 100], [cx - 36, by - 100]], T.wood);
  for (let i = 0; i < 6; i++) S.rect(cx - 33 + i * 13, by - 99, 3.4, 34, 1, T.woodD);
  for (const dx of [-17, 17]) { S.path(`M${f(cx + dx - 6)} ${f(by - 72)}L${f(cx + dx - 6)} ${f(by - 88)}Q${f(cx + dx)} ${f(by - 96)} ${f(cx + dx + 6)} ${f(by - 88)}L${f(cx + dx + 6)} ${f(by - 72)}Z`, C.gold, { stroke: INK, sw: 2 }); S.lights.fenster.push({ x: cx + dx - 6, y: by - 94, w: 12, h: 22 }); }
  // Dach 2
  P(S, [[cx - 48, by - 96], [cx + 48, by - 96], [cx + 32, by - 124], [cx - 32, by - 124]], T.shingle);
  shingles(S, cx - 40, cx + 40, by - 120, 3, 7, T.woodD);
  snowTop(S, [[cx - 48, by - 96], [cx - 32, by - 124], [cx, by - 128], [cx + 32, by - 124], [cx + 48, by - 96], [cx + 30, by - 102], [cx + 10, by - 108], [cx - 12, by - 102], [cx - 32, by - 108]]);
  dragon(S, cx - 48, by - 96, -1); dragon(S, cx + 48, by - 96, 1);
  // Stufe 3 (Turmstube)
  P(S, [[cx - 24, by - 122], [cx + 24, by - 122], [cx + 22, by - 150], [cx - 22, by - 150]], T.wood);
  S.circ(cx, by - 138, 8.5, C.gold, { stroke: INK, sw: 2.8 }); S.path(`M${f(cx - 8.5)} ${f(by - 138)}L${f(cx + 8.5)} ${f(by - 138)}M${f(cx)} ${f(by - 146.5)}L${f(cx)} ${f(by - 129.5)}`, null, { stroke: INK, sw: 1.6 });
  S.lights.fenster.push({ x: cx - 7, y: by - 145, w: 14, h: 14 });
  // Spitzdach + Spitze
  P(S, [[cx - 30, by - 146], [cx + 30, by - 146], [cx + 3, by - 188], [cx - 3, by - 188]], T.shingle);
  shingles(S, cx - 20, cx + 20, by - 166, 2, 7, T.woodD);
  snowTop(S, [[cx - 30, by - 146], [cx - 12, by - 168], [cx - 3, by - 188], [cx + 3, by - 188], [cx + 12, by - 168], [cx + 30, by - 146], [cx + 12, by - 152], [cx - 12, by - 152]]);
  S.path(`M${cx} ${by - 188}L${cx} ${by - 200}`, null, { stroke: INK, sw: 4.6 }); S.path(`M${cx} ${by - 188}L${cx} ${by - 200}`, null, { stroke: C.gold, sw: 2 });
  S.path(star5(cx, by - 202, 7, 3.2), C.gold, { stroke: INK, sw: 2 });
  S.lights.kerzen.push({ x: cx, y: by - 202, r: 7, kind: 'stern' });
  // Kränze an den Pfosten
  for (const dx of [-30, 30]) { S.circ(cx + dx, by - 22, 5.4, 'none', { stroke: INK, sw: 6.6 }); S.circ(cx + dx, by - 22, 5.4, 'none', { stroke: C.teal, sw: 4 }); S.circ(cx + dx + 2, by - 26, 1.8, C.red); }
  // Herzgirlande an Dach 1
  for (let i = 0; i < 8; i++) S.path(heart(cx - 56 + i * 16, by - 38, 3.2), i % 2 ? C.sn : C.red, { stroke: INK, sw: 1.3 });
}

// Riesen-Julbock als Wahrzeichen (hochgereckt, Comic-Formen): Fußlinie 372, Kacheln [17..19, 3..7] (x 730..850)
export function giantGoat(S, by = 372) {
  const x0 = 790;
  sh(S, x0 + 4, by + 2, 64, 7);
  const straw = (d, fill = C.straw, sw = 3) => S.path(d, fill, { stroke: INK, sw });
  // Beine (Strohbündel)
  for (const [lx, lc] of [[746, C.strawD], [768, C.straw], [812, C.strawD], [834, C.straw]]) { straw(`M${lx - 8} ${by}L${lx - 7} ${by - 44}L${lx + 7} ${by - 44}L${lx + 8} ${by}Z`, lc); S.path(`M${lx - 8} ${by - 3}L${lx + 8} ${by - 3}`, null, { stroke: INK, sw: 4 }); for (let k = 0; k < 3; k++) S.path(`M${lx - 4 + k * 4} ${by - 6}L${lx - 3 + k * 4} ${by - 38}`, null, { stroke: C.strawL, sw: 1.2, op: 0.9 }); }
  // Körper
  straw(smooth([[734, by - 70], [742, by - 98], [780, by - 108], [826, by - 100], [850, by - 84], [846, by - 58], [820, by - 40], [770, by - 38], [742, by - 46]], true));
  S.path(smooth([[746, by - 96], [784, by - 104], [824, by - 96]], false), null, { stroke: C.strawL, sw: 4 });
  for (let k = 0; k < 9; k++) S.path(`M${744 + k * 12} ${by - 82 + (k % 2) * 4}L${750 + k * 12} ${by - 52}`, null, { stroke: C.strawD, sw: 1.6, op: 0.8 });
  // Hals (hochgereckt) + Kopf
  straw(`M822 ${by - 96}L830 ${by - 150}L852 ${by - 150}L850 ${by - 84}Z`);
  for (let k = 0; k < 4; k++) S.path(`M${826 + k * 7} ${by - 94 - k * 3}L${828 + k * 7} ${by - 146}`, null, { stroke: C.strawD, sw: 1.4, op: 0.8 });
  straw(smooth([[826, by - 150], [830, by - 172], [846, by - 182], [866, by - 170], [872, by - 156], [856, by - 146], [838, by - 146]], true));
  S.circ(850, by - 166, 3.6, INK); S.circ(850.9, by - 167, 1.2, '#fff'); S.circ(864, by - 160, 2.2, INK);
  S.path(`M846 ${by - 146}L842 ${by - 128}L850 ${by - 134}Z`, C.strawD, { stroke: INK, sw: 2 });
  // Hörner (groß geschwungen)
  for (const [a, b, c, d2] of [[836, by - 180, 822, by - 198, 834, by - 204], [856, by - 182, 872, by - 198, 860, by - 206]]) { S.path(`M${a} ${b}Q${c} ${d2 + 4} ${c + 2} ${d2 - 6}`, null, { stroke: INK, sw: 9 }); S.path(`M${a} ${b}Q${c} ${d2 + 4} ${c + 2} ${d2 - 6}`, null, { stroke: C.strawL, sw: 5 }); }
  // Schweif
  S.path(`M736 ${by - 80}Q722 ${by - 90} 728 ${by - 104}`, null, { stroke: INK, sw: 8 }); S.path(`M736 ${by - 80}Q722 ${by - 90} 728 ${by - 104}`, null, { stroke: C.strawD, sw: 4 });
  // Band mit Schleife und Glocke
  P(S, [[826, by - 134], [854, by - 140], [854, by - 128], [828, by - 122]], C.red, { sw: 2.6 });
  P(S, [[840, by - 128], [816, by - 140], [818, by - 118]], C.red, { sw: 2.4 }); P(S, [[840, by - 128], [866, by - 118], [866, by - 138]], C.redD, { sw: 2.4 });
  S.circ(840, by - 128, 4.4, C.red, { stroke: INK, sw: 2.2 });
  S.circ(846, by - 114, 4.6, C.gold, { stroke: INK, sw: 2 }); S.circ(846, by - 112, 1.2, INK);
  // Decke mit Herzmuster über dem Rücken
  P(S, [[770, by - 106], [818, by - 102], [816, by - 78], [772, by - 80]], '#3f6fb0', { sw: 2.6 });
  for (const [hx, hy] of [[782, by - 96], [794, by - 90], [806, by - 96], [788, by - 84], [804, by - 82]]) S.path(heart(hx, hy, 3.4), C.sn, { stroke: INK, sw: 1.2 });
  // Lichtstrang am Rücken
  S.lights.ketten.push({ x: 782, y: by - 106, n: 6, w: 40 });
}

// Glögg-Langhaus (Rand unten): x 534..766, Grundlinie 614, Kacheln [12..17, 12..13]
export function hall(S, x0 = 534, x1 = 766, by = 614) {
  const w = x1 - x0, cx = (x0 + x1) / 2;
  sh(S, cx, by + 3, w / 2 + 6, 7);
  const wall = '#c98f3d', wallL = '#e0aa52', wallD = '#9a6a2a';
  P(S, [[x0, by], [x1, by], [x1 + 1, by - 36], [x0 - 1, by - 36]], wall);
  P(S, [[x1 - 26, by], [x1, by], [x1 + 1, by - 36], [x1 - 26, by - 36]], wallD, { stroke: null, op: 0.3 });
  for (let k = 1; k < 3; k++) S.path(`M${x0 + 2} ${by - k * 12}L${x1 - 2} ${by - k * 12}`, null, { stroke: wallD, sw: 1.3, op: 0.7 });
  // Dach, lang, mit Rasen und Schnee
  P(S, [[x0 - 10, by - 32], [x0 + 20, by - 66], [x1 - 20, by - 66], [x1 + 10, by - 32]], C.turf);
  S.path(`M${x0 - 6} ${by - 34}L${x1 + 6} ${by - 34}`, null, { stroke: C.turfD, sw: 3, op: 0.8 });
  const sn = [[x0 - 10, by - 32]]; for (let i = 0; i <= 12; i++) sn.push([x0 + 20 + (w - 40) * i / 12, by - 66 + (i % 2) * -3]); sn.push([x1 + 10, by - 32]); for (let i = 12; i >= 0; i--) sn.push([x0 + (w) * i / 12, by - 38 - (i % 3) * 7]);
  snowTop(S, sn);
  // Schornsteine mit Rauch
  for (const u of [0.22, 0.52, 0.8]) { const sx = x0 + w * u; P(S, [[sx - 6, by - 56], [sx + 6, by - 56], [sx + 6, by - 82], [sx - 6, by - 82]], '#8a6a5a', { sw: 2.6 }); snowTop(S, [[sx - 8, by - 80], [sx - 2, by - 88], [sx + 4, by - 87], [sx + 8, by - 80], [sx, by - 83]]); S.circ(sx + 2, by - 92, 5, '#c7d3ee', { op: 0.55 }); S.circ(sx + 7, by - 101, 6.5, '#c7d3ee', { op: 0.45 }); S.lights.kamine.push({ x: sx + 2, y: by - 92 }); }
  // Fenster
  for (const u of [0.1, 0.33, 0.66, 0.9]) { const wx = x0 + w * u; S.rect(wx - 9, by - 29, 18, 16, 2, C.cream, { stroke: INK, sw: 2.4 }); S.rect(wx - 7, by - 27, 14, 12, 1, C.gold, { stroke: INK, sw: 1.4 }); S.path(`M${wx} ${by - 27}L${wx} ${by - 15}M${wx - 7} ${by - 21}L${wx + 7} ${by - 21}`, null, { stroke: C.woodL, sw: 1.5 }); S.lights.fenster.push({ x: wx - 7, y: by - 27, w: 14, h: 12 }); }
  // Doppeltür mit Strohstern
  S.path(`M${cx - 15} ${by}L${cx - 15} ${by - 22}Q${cx} ${by - 36} ${cx + 15} ${by - 22}L${cx + 15} ${by}Z`, T.wood, { stroke: INK, sw: 3 });
  S.path(`M${cx} ${by}L${cx} ${by - 30}`, null, { stroke: INK, sw: 2 });
  S.path(star5(cx, by - 42, 7, 3.2), C.straw, { stroke: INK, sw: 2 });
  // Schild mit dampfender Tasse (Glögg)
  S.path(`M${cx - 66} ${by - 22}L${cx - 66} ${by - 54}`, null, { stroke: INK, sw: 6 }); S.path(`M${cx - 66} ${by - 22}L${cx - 66} ${by - 54}`, null, { stroke: C.woodL, sw: 3 });
  S.rect(cx - 90, by - 56, 48, 30, 4, '#f0e2c0', { stroke: INK, sw: 2.8 });
  S.path(`M${cx - 78} ${by - 44}L${cx - 76} ${by - 33}L${cx - 56} ${by - 33}L${cx - 54} ${by - 44}Z`, C.red, { stroke: INK, sw: 2 }); S.path(`M${cx - 54} ${by - 41}Q${cx - 46} ${by - 40} ${cx - 54} ${by - 35}`, null, { stroke: INK, sw: 2 });
  S.path(`M${cx - 72} ${by - 48}Q${cx - 68} ${by - 53} ${cx - 72} ${by - 56}M${cx - 62} ${by - 48}Q${cx - 58} ${by - 53} ${cx - 62} ${by - 56}`, null, { stroke: '#c7d3ee', sw: 2 });
  // Herz-Girlande unter dem Dach
  for (let i = 0; i < 13; i++) S.path(heart(x0 + 8 + i * ((w - 16) / 12), by - 33, 3), i % 2 ? C.sn : C.red, { stroke: INK, sw: 1.2 });
  S.lights.ketten.push({ x: x0, y: by - 34, n: 13, w });
  // Holzstapel + Fass vor der Hütte
  for (const [bx, s] of [[x0 + 14, 1]]) { void bx; void s; }
}
