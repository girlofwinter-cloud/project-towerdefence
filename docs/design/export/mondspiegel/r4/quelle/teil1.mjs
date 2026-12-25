// Teil 1: Himmel, Meer, drei Gipfel (Weltkarte), Halbrund mit Sitzreihen
import { P, L, E, Ci, f, R, smooth, blob, poly, star, halo, K } from './lib.mjs';
export const MX = 450, MY = 522; // Mitte des Halbrunds = Quelle
export const REIHEN = 8;
export const rx = (k) => 126 + k * 67, ry = (k) => 92 + k * 46;
export const bogen = (k, d = 0, a0 = 172, a1 = 368) => { const pts = []; for (let a = a0; a <= a1 + 0.01; a += 7) { const t = a * Math.PI / 180; pts.push([MX + Math.cos(t) * (rx(k) + d), MY + Math.sin(t) * (ry(k) + d * 0.8)]); } return smooth(pts, false); };
export function himmel() {
  let o = P('M-340 -10H1240V670H-340Z', '#17293f');
  o += P('M-340 -10H1240V40Q900 24 600 34T100 30T-340 44Z', '#111f34');
  o += P('M-340 56Q-60 40 220 60T760 52T1240 58V120H-340Z', '#22405a');
  o += P('M-340 82Q-100 70 140 86T640 80T1240 84V130H-340Z', '#2b5263');
  // Meer (Weltkarte: tuerkis), Mondglanz
  o += P('M-340 96Q200 90 500 98T1240 94V330H-340Z', '#1f4b59');
  for (let i = 0; i < 46; i++) { const x = R(-330, 1220), y = R(104, 300); o += L(`M${f(x)} ${f(y)}q6 -4 12 0t12 0`, i % 3 ? '#5f9c9a' : '#a9d8cd', 2, { opacity: f(R(.3, .7)) }); }
  // Sterne (kleine, in Gruppen)
  for (const [cx, cy, n] of [[-240, 20, 14], [-40, 30, 9], [150, 20, 8], [520, 18, 12], [640, 34, 6], [860, 16, 10], [1100, 30, 16]]) for (let i = 0; i < n; i++) { const x = cx + R(-70, 70), y = Math.max(-4, cy + R(-22, 26)); o += Ci(x, y, R(.7, 1.6), i % 4 ? '#dfeaf2' : '#fff6a1', 0, { opacity: f(R(.35, .95)) }); }
  return o;
}
export function mond(x = 318, y = 34) {
  let o = halo(x, y, 96, 80, '#cfeee6', .09) + Ci(x, y, 25, '#f6eed6', 0) + P(`M${x + 3} ${y - 25}A25 25 0 0 1 ${x + 3} ${y + 25}A32 32 0 0 0 ${x + 3} ${y - 25}Z`, '#ddd2b6');
  o += Ci(x - 9, y - 6, 5, '#e6dcc0') + Ci(x - 3, y + 11, 3.4, '#e6dcc0') + Ci(x + 6, y - 2, 2.6, '#d3c7aa');
  return o;
}
function gipfel(cx, base, w, h, col, sh, li, sw = 3) {
  const top = base - h;
  const d = `M${cx - w / 2} ${base}C${cx - w * .3} ${base - h * .18} ${cx - w * .19} ${top} ${cx} ${top}C${cx + w * .19} ${top} ${cx + w * .28} ${base - h * .24} ${cx + w / 2} ${base}Z`;
  let o = P(d, col, sw);
  o += P(`M${cx + 4} ${top + 3}C${cx + w * .18} ${top + 6} ${cx + w * .27} ${base - h * .24} ${cx + w * .485} ${base - 2}L${cx + w * .14} ${base - 2}C${cx + w * .22} ${base - h * .45} ${cx + w * .1} ${base - h * .75} ${cx + 4} ${top + 3}Z`, sh);
  o += P(`M${cx - w * .19} ${base - h * .6}C${cx - w * .13} ${base - h * .92} ${cx - w * .05} ${top + 2} ${cx} ${top + 3}C${cx - w * .08} ${base - h * .8} ${cx - w * .12} ${base - h * .55} ${cx - w * .26} ${base - h * .25}C${cx - w * .24} ${base - h * .4} ${cx - w * .22} ${base - h * .5} ${cx - w * .19} ${base - h * .6}Z`, li);
  o += L(`M${cx - w * .2} ${base - h * .64}C${cx - w * .13} ${base - h * .96} ${cx - w * .05} ${top} ${cx} ${top}`, '#e8f6ee', 2.2, { opacity: .85 });
  for (let i = 0; i < 4; i++) { const x = cx + R(-.28, .3) * w, y = base - R(.1, .45) * h; o += L(`M${f(x)} ${f(y)}q${f(R(4, 12))} ${f(R(14, 26))} ${f(R(-4, 8))} ${f(R(30, 46))}`, '#6d6968', 2, { opacity: .6 }); }
  return o;
}
export function kueste() {
  let o = '';
  // Kueste und Fels vor den Gipfeln
  o += L('M-340 232Q-200 206 -90 236T110 214Q260 200 340 176T560 172Q700 196 800 214T1010 240Q1130 222 1240 236', '#bfe3d6', 6, { opacity: .7 });
  o += P('M-340 240Q-200 214 -90 244T110 222Q260 208 340 184T560 180Q700 204 800 222T1010 248Q1130 230 1240 244V680H-340Z', '#756e68', 3);
  o += P('M-340 330Q-160 296 0 330T240 300H660Q760 330 900 322T1240 340V680H-340Z', '#6b655f', 0);
  return o;
}
export function gipfelAlle() {
  let o = gipfel(-280, 260, 260, 190, '#8d8a89', '#646873', '#b3ab9b');
  o += gipfel(-70, 300, 340, 270, '#a59c90', '#70717a', '#cfc3a8');
  o += gipfel(1180, 270, 280, 200, '#8d8a89', '#646873', '#b3ab9b');
  o += gipfel(960, 320, 380, 300, '#a59c90', '#70717a', '#cfc3a8');
  o += gipfel(470, 168, 300, 160, '#8f8a86', '#686b75', '#bcb29e', 2.6);
  return o;
}
// Sternbild der Weltkarte: fuenf Sterne, je einer zu einem Zuschauer
export const STERNBILD = [[118, 62], [232, 24], [392, 38], [604, 20], [748, 46]];
export function sternbild() {
  let o = L('M' + STERNBILD.map((p) => p.join(' ')).join('L'), '#f7e6a6', 1.6, { opacity: .5 });
  for (const [x, y] of STERNBILD) o += halo(x, y, 16, 16, '#fff6a1', .1) + star(x, y, 9, '#fff3b0');
  return o;
}
export function halbrund() {
  const O = REIHEN - 1;
  // Schale: Felsboden bis zum unteren Bildrand
  const rand = []; for (let a = 180; a <= 360; a += 6) { const t = a * Math.PI / 180; rand.push([MX + Math.cos(t) * (rx(O) + 44 + R(-9, 9)), MY + Math.sin(t) * (ry(O) + 34 + R(-7, 7))]); }
  let d = smooth(rand, false) + `C${MX + rx(O) + 90} 580 ${MX + rx(O) + 70} 640 ${MX + rx(O) + 20} 680H${MX - rx(O) - 20}C${MX - rx(O) - 70} 640 ${MX - rx(O) - 90} 580 ${f(rand[0][0])} ${f(rand[0][1])}Z`;
  let o = P(d, '#aa9170', 3.2);
  // aussen der Fels (Raender breit), Gesteinsflecken
  for (let i = 0; i < 26; i++) { const x = R(-330, 1230), y = R(380, 660); if (x > 20 && x < 880) continue; o += P(blob(x, y, R(30, 70), R(14, 30), 8, .2), i % 2 ? '#8d806f' : '#b1a088', 0, { opacity: .7 }); }
  // Terrassen: je Ring eine ruhige Tonflaeche
  const TON = ['#bea173', '#ae9067', '#c1a677', '#a98c66', '#b99d71', '#a28864', '#b0966d', '#9c8361'];
  for (let k = O; k >= 0; k--) o += P(bogen(k, 0, 166, 374) + `L${f(MX + rx(k) * .9)} ${f(MY + 60)}Q${MX} ${f(MY + 130)} ${f(MX - rx(k) * .9)} ${f(MY + 60)}Z`, TON[k]);
  // Sitzbaenke: Schatten unter der Stufe, Setzstufe, helle Kante (Weltkarte)
  for (let k = O; k >= 0; k--) {
    const aus = k >= 5 ? 1 : .72;
    o += L(bogen(k, -19), '#3c4258', 11, { opacity: f(.34 * aus) });
    o += L(bogen(k, -8), '#d0ac75', 14, { opacity: f(.95 * aus) });
    o += L(bogen(k, -13.6), '#6c5c4e', 1.6, { opacity: f(.55 * aus) });
    o += L(bogen(k, 1), '#f1dcae', 6.5, { opacity: f(.92 * aus) });
    o += L(bogen(k, 3), '#fdf3da', 2, { opacity: f(.85 * aus) });
    // Fugen
    for (let a = 184 + (k % 2) * 6; a < 358; a += 1500 / (rx(k)) + 4) { const t = a * Math.PI / 180, x = MX + Math.cos(t) * (rx(k) - 8), y = MY + Math.sin(t) * (ry(k) - 6.4); o += L(`M${f(x)} ${f(y - 4)}l${f(R(-1, 1))} 9`, '#7a6452', 1.7, { opacity: f(.7 * aus) }); }
  }
  // Treppengaenge wie auf der Weltkarte: zwei steile Aufgaenge zwischen den Baenken
  for (const a of [236, 304, 201, 339]) { const t = a * Math.PI / 180; for (let q = 0; q < 44; q++) { const k = -0.3 + q * 0.168, x = MX + Math.cos(t) * (rx(k)), y = MY + Math.sin(t) * (ry(k)); if (k > 6.9) break; const nx = -Math.sin(t) * 11, ny = Math.cos(t) * 11 * .8; o += L(`M${f(x - nx)} ${f(y - ny)}L${f(x + nx)} ${f(y + ny)}`, '#7a6452', 1.6, { opacity: .5 }) + L(`M${f(x - nx)} ${f(y - ny - 2.4)}L${f(x + nx)} ${f(y + ny - 2.4)}`, '#f3e6c6', 2.2, { opacity: .6 }); } }
  // Bankenden: gebrochene Quader, unregelmaessig
  for (let k = 1; k <= O; k += 1) for (const s of [-1, 1]) { const x = MX + s * rx(k) * .985 + R(-6, 6), y = MY + R(8, 40); if (R(0, 1) < .55) continue; o += P(`M${f(x - 13)} ${f(y)}l3 ${f(-R(8, 15))}l${f(R(12, 18))} -2l7 ${f(R(9, 14))}l-6 5Z`, '#c9b592', 2.2) + L(`M${f(x - 8)} ${f(y - 8)}l11 -2`, '#f6e8cd', 2.2); }
  return o;
}
// Licht: Mond von oben links, warmes Sandlicht in grossen weichen Flaechen, kuehle Gegenseite
export function bodenlicht() {
  let o = '';
  const patch = (x, y, a, b, c, op) => { if (y - b < 108) b = Math.max(24, y - 108); for (const [k, q] of [[1, .5], [.72, .55], [.46, .6]]) o += P(blob(x + R(-8, 8), y + R(-6, 6), a * k, b * k, 11, .14), c, 0, { opacity: f(op * q) }); };
  patch(300, 190, 280, 150, '#f6e2b6', .3); patch(180, 330, 190, 110, '#f6e2b6', .24); patch(540, 120, 200, 70, '#efe6c8', .2);
  patch(450, 520, 150, 100, '#8fe6d6', .2);
  patch(820, 520, 250, 190, '#2c4058', .34); patch(20, 600, 230, 120, '#2c4058', .3); patch(900, 240, 170, 130, '#2c4058', .22);
  return o;
}
