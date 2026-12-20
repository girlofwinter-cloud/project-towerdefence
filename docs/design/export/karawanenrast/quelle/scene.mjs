import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1, tc, tl, T, OX, OY } from './lib.mjs';
import { pathData, distToPath } from './weg.mjs';
import * as O from './objekte.mjs';
const OUT = new URL('../export/', import.meta.url).pathname;
const VB = [-340, -10, 1580, 680];
const OBST = JSON.parse(fs.readFileSync(new URL('../caravan.json', import.meta.url))).obstacles;
const LANT = JSON.parse(fs.readFileSync(new URL('../caravan.json', import.meta.url))).lanterns;
const s = new S(); const R = rng(2026);
const PD = pathData();
const onObst = (x, y, m = 6) => OBST.some(([c, r]) => x > OX + c * T - m && x < OX + c * T + T + m && y > OY + r * T - m && y < OY + r * T + T + m);
const inField = (x, y) => x > OX && x < OX + 20 * T && y > OY && y < OY + 14 * T;
const farPath = (x, y, m = 30) => distToPath(PD.cl, x, y) > m;

// ---- 1 Boden ----
s.rect(-700, -320, 2300, 1320, null, C.sand, { stroke: null, nostroke: true });
const patch = (cx, cy, rx, ry, col, op) => s.path(blob(cx, cy, rx, ry, 9, 0.18, R), col, { stroke: null, nostroke: true, op });
patch(-100, 300, 460, 280, C.sandL, 0.5); patch(250, 120, 380, 190, C.sandL, 0.34); patch(560, 30, 360, 150, C.sandL, 0.3);
patch(420, 330, 260, 150, C.sandD, 0.26); patch(830, 160, 320, 200, C.sandD, 0.3); patch(980, 560, 380, 200, C.sandD, 0.34); patch(300, 640, 420, 150, C.sandD, 0.3);
patch(760, 520, 220, 120, C.sandL, 0.34); patch(120, 520, 300, 130, C.sandL, 0.3); patch(1080, 60, 280, 160, '#d27a6a', 0.2);
// Sonne unten links (flache Stufen) und violetter Abendhauch oben rechts, nur Farbwechsel, kein Abdunkeln
patch(-60, 520, 320, 200, '#ff6a2a', 0.16); patch(140, 650, 380, 120, '#ff7a30', 0.14); patch(-200, 300, 200, 260, '#ff7a30', 0.1);
for (const [r, o] of [[260, 0.12], [190, 0.18], [125, 0.26]]) s.circ(-45, 648, r, '#ff7a2e', { op: o });
s.circ(-45, 648, 56, '#ffb347', { stroke: null, nostroke: true, op: 0.98 }); s.circ(-45, 648, 38, '#ffe9a0', { op: 0.95 });
s.path(blob(1040, 30, 300, 160, 9, 0.12, R), '#8a4a96', { stroke: null, nostroke: true, op: 0.3 }); s.path(blob(960, 10, 170, 90, 9, 0.12, R), '#7a3e8e', { stroke: null, nostroke: true, op: 0.22 }); s.path(blob(560, -40, 720, 80, 9, 0.1, R), '#8a4a96', { stroke: null, nostroke: true, op: 0.22 }); s.path(blob(1200, 330, 150, 340, 9, 0.12, R), '#8a4a96', { stroke: null, nostroke: true, op: 0.2 });

// ---- 2 Dünen (Kamm = Lichtkante, Leeseite = dune-shadow nach rechts oben) ----
function dune(x0, y0, x1, y1, bulge, depth, op = 0.26, hi = 0.85) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; const dx = x1 - x0, dy = y1 - y0; const L = Math.hypot(dx, dy); const nx = -dy / L, ny = dx / L;
  const cx = mx + nx * bulge, cy = my + ny * bulge;
  const sx = depth * 1.15, sy = -depth * 0.86;
  s.path(`M${f1(x0)} ${f1(y0)}Q${f1(cx)} ${f1(cy)} ${f1(x1)} ${f1(y1)}L${f1(x1 + sx * 0.4)} ${f1(y1 + sy * 0.4)}Q${f1(cx + sx)} ${f1(cy + sy)} ${f1(x0 + sx * 0.4)} ${f1(y0 + sy * 0.4)}Z`, C.dune, { stroke: null, nostroke: true, op });
  s.path(`M${f1(x0 - 2)} ${f1(y0 + 2)}Q${f1(cx - 2)} ${f1(cy + 2)} ${f1(x1 - 2)} ${f1(y1 + 2)}`, null, { stroke: C.sandLL, sw: 3.6, cap: 'round', op: hi });
  s.path(`M${f1(x0)} ${f1(y0)}Q${f1(cx)} ${f1(cy)} ${f1(x1)} ${f1(y1)}`, null, { stroke: C.sandD, sw: 1.8, cap: 'round', op: 0.7 });
}
// Rand: große Dünen (mit Kontur-Kamm)
const RAND = [
  [-340, 150, -120, 90, -26, 44, 0.3], [-300, 460, -120, 400, 20, 36, 0.28], [-120, 640, 20, 590, -20, 28, 0.26], [-340, 620, -200, 560, 24, 30, 0.24],
  [60, 18, 300, 8, -14, 26, 0.26], [600, 22, 840, 12, 12, 26, 0.24], [420, 654, 640, 632, -14, 22, 0.26], [800, 648, 1000, 600, -26, 34, 0.3],
  [880, 120, 1060, 70, -22, 38, 0.3], [900, 360, 1090, 300, 26, 40, 0.3], [880, 620, 1180, 560, 30, 44, 0.3], [1040, 460, 1240, 400, -30, 44, 0.28], [960, 220, 1240, 150, 20, 40, 0.26], [-340, 330, -250, 250, 20, 30, 0.2],
  [-60, 82, 130, 36, 12, 24, 0.22], [220, 650, 380, 640, -10, 20, 0.2],
];
RAND.forEach((d) => dune(...d));
// Feld: sehr zarte Kämme (kein Kontrast gegen Türme)
const FLD = [[170, 70, 340, 50, -14, 20], [430, 80, 640, 60, 12, 22], [660, 90, 820, 70, -10, 18], [90, 380, 160, 360, -8, 14], [250, 330, 330, 360, -8, 14], [420, 340, 520, 320, 10, 16], [770, 450, 830, 520, 8, 16], [610, 560, 790, 590, 10, 16], [140, 590, 330, 590, -14, 18], [600, 500, 700, 470, -10, 14], [380, 520, 400, 600, 8, 14]];
FLD.forEach((d) => dune(...d, 0.1, 0.35));
// Rippelmuster im Sand (kleine Wellenstriche), nicht auf dem Weg und nicht in Hindernis-Kacheln
for (let i = 0; i < 190; i++) {
  const x = rr(R, -330, 1220), y = rr(R, -4, 664);
  if (inField(x, y) && (onObst(x, y, 10) || !farPath(x, y, 30))) continue;
  if (!inField(x, y) && !farPath(x, y, 30)) continue;
  if (x < 150 && y > 230 && y < 430 && x > -160) continue;
  const w = rr(R, 10, 20);
  s.line(`M${f1(x)} ${f1(y)}q${f1(w * 0.25)} -3.2 ${f1(w * 0.5)} 0t${f1(w * 0.5)} 0`, R() < 0.5 ? C.sandD : C.sandLL, 1.7, { op: R() < 0.5 ? 0.5 : 0.7 });
}
// ---- 3 Rand-Objekte hinten: kleine Karawane auf dem Kamm oben, Skelett, Kakteen, Felsen ----
for (let i = 0; i < 6; i++) { const x = 380 + i * 24, y = 28 - Math.sin(i * 0.9) * 2; s.path(`M${x - 7} ${y}L${x - 7} ${y - 5}Q${x - 5} ${y - 8} ${x - 2} ${y - 6}Q${x} ${y - 10} ${x + 2} ${y - 6}Q${x + 5} ${y - 6} ${x + 6} ${y - 8}L${x + 7} ${y - 13}L${x + 9} ${y - 13}L${x + 8} ${y - 6}L${x + 8} ${y}L${x + 6.4} ${y}L${x + 6.4} ${y - 4}L${x + 3} ${y - 4}L${x + 3} ${y}L${x + 1.6} ${y}L${x + 1.6} ${y - 4}L${x - 3} ${y - 4}L${x - 3} ${y}L${x - 4.6} ${y}L${x - 4.6} ${y - 4}L${x - 5.4} ${y}Z`, '#8a5a58', { stroke: null, nostroke: true, op: 0.9 }); }
O.rippen(s, 925, 520); O.fels(s, 888, 596, 1.2); O.fels(s, 1010, 420, 1.6); O.fels(s, 1075, 436, 1.0);
O.kaktus(s, 1006, 250, 1.3); O.kaktus(s, 1040, 262, 0.9, 1); O.kaktus(s, 958, 60, 1.0); O.kaktus(s, 560, 662, 1.1, 1); O.kaktus(s, 96, 645, 1.2); O.fels(s, 300, 662, 1.0); O.fels(s, -250, 480, 1.5); O.kaktus(s, -200, 190, 1.4);
O.amphore(s, 888, 330, 1.2); O.amphore(s, 900, 338, 0.9);
// ---- 4 Weg ----
s.path(PD.groove, C.pathGroove, { stroke: null, nostroke: true }); s.path(PD.edge, C.pathEdge, { stroke: null, nostroke: true }); s.path(PD.earth, C.pathEarth, { stroke: null, nostroke: true }); s.path(PD.mid, C.pathMid, { stroke: null, nostroke: true });
// Belag: Kiesel, Spurrillen als kurze Flecken (keine Mittellinie), Hufspuren
const cl = PD.cl;
for (let i = 0; i < 150; i++) {
  const k = Math.floor(R() * cl.length), p = cl[k], nn = PD.nrm[k], off = rr(R, -11, 11);
  const x = p[0] + nn[0] * off, y = p[1] + nn[1] * off;
  const kind = R();
  if (kind < 0.5) s.ell(x, y, rr(R, 1.4, 2.6), rr(R, 1, 1.8), R() < 0.5 ? C.pathL : C.pathEdge, { op: R() < 0.5 ? 0.75 : 0.5 });
  else if (kind < 0.8) s.path(`M${f1(x - 5)} ${f1(y)}q5 -2.4 10 0`, null, { stroke: C.pathL, sw: 1.8, cap: 'round', op: 0.6 });
  else s.ell(x, y, rr(R, 3, 5), rr(R, 1.6, 2.6), C.pathGroove, { op: 0.16 });
}
for (let k = 14; k < cl.length - 6; k += 17) { // Hufabdrücke und Stiefel, abwechselnd links/rechts
  const p = cl[k], nn = PD.nrm[k], side = (k / 17) % 2 ? 6 : -6; const x = p[0] + nn[0] * side, y = p[1] + nn[1] * side;
  if ((k / 17) % 3 === 0) { s.ell(x - 1.6, y, 1.6, 2.4, C.pathGroove, { op: 0.4 }); s.ell(x + 1.6, y, 1.6, 2.4, C.pathGroove, { op: 0.4 }); } else s.ell(x, y, 2.4, 3.6, C.pathGroove, { op: 0.3 });
}
// ---- 5 Hindernisse und große Bauten ----
O.riesenfinger(s);
// Lager: Großzelt auf (0,5)(1,5)(0,6)(1,6), kleines Zelt und Gepäck im Rand
O.kleineszelt(s, 24, 304, 46, 36, C.cream, C.tent);
O.grosszelt(s, 90, 322, 82, 56);
O.ballen(s, 38, 264); O.ballen(s, 10, 270); O.amphore(s, 4, 340, 1.0); O.amphore(s, 16, 346, 0.8);
// Lagerfeuer-Platz (Feuer selbst = Figur): Steinring, Sitzstämme, Lichtpfützen
const FX = 22, FY = 398;
for (const [rx, ry, o] of [[100, 36, 0.1], [70, 26, 0.14], [42, 16, 0.2]]) s.ell(FX, FY - 2, rx, ry, '#ff9f2e', { op: o });
s.ell(FX, FY + 2, 32, 6, C.dune, { op: 0.28 });
for (const dx of [-34, 34]) { s.rect(FX + dx - 12, FY - 8, 24, 11, 5, C.wood, { stroke: C.ink, sw: 2.6 }); s.ell(FX + dx + (dx < 0 ? 10 : -10), FY - 2.5, 3.4, 4.6, '#c88a4c', { stroke: C.ink, sw: 1.6 }); }
for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, sx = FX + Math.cos(a) * 25, sy = FY - 6 + Math.sin(a) * 8.5; if (Math.sin(a) < 0.2) s.ell(sx, sy, 5.4, 3.4, '#8a8f8a', { stroke: C.ink, sw: 1.8 }); }
s.path(`M${FX - 18} ${FY - 4}L${FX + 16} ${FY - 14}`, null, { stroke: C.ink, sw: 8, cap: 'round' }); s.path(`M${FX - 18} ${FY - 4}L${FX + 16} ${FY - 14}`, null, { stroke: C.wood, sw: 4.4, cap: 'round' });
s.path(`M${FX + 18} ${FY - 4}L${FX - 16} ${FY - 14}`, null, { stroke: C.ink, sw: 8, cap: 'round' }); s.path(`M${FX + 18} ${FY - 4}L${FX - 16} ${FY - 14}`, null, { stroke: '#c88a4c', sw: 4.4, cap: 'round' });
// Oase: Ufer, Gras, Wasser (Kacheln (9,11) (10,11) (11,11) (9,12) (10,12))
O.shadowPoly && 0;
s.path(smooth([[402, 500], [440, 484], [492, 484], [534, 494], [542, 522], [504, 538], [494, 568], [450, 580], [408, 570], [396, 534]]), C.sandL, { sw: 3 });
s.path(smooth([[408, 504], [442, 491], [490, 491], [528, 500], [534, 520], [498, 533], [488, 560], [450, 571], [412, 562], [404, 534]]), C.grassL, { stroke: C.ink, sw: 0 + 2.6 });
s.path(smooth([[414, 508], [444, 498], [486, 498], [520, 506], [524, 520], [492, 528], [480, 552], [450, 562], [418, 554], [412, 530]]), C.grass, { stroke: null, nostroke: true });
s.path(smooth([[424, 516], [456, 508], [494, 512], [502, 526], [474, 538], [452, 548], [428, 542], [420, 528]]), C.water, { sw: 2.8 });
s.path(smooth([[432, 520], [458, 514], [490, 518], [484, 528], [460, 536], [440, 538], [430, 530]]), C.waterL, { stroke: null, nostroke: true, op: 0.55 });
s.path(smooth([[444, 530], [468, 526], [484, 530], [468, 541], [448, 542]]), C.waterD, { stroke: null, nostroke: true, op: 0.55 });
for (const [x, y] of [[418, 556], [506, 540], [486, 566], [534, 504], [402, 520]]) for (let j = 0; j < 4; j++) s.path(`M${x + j * 3 - 4} ${y}Q${x + j * 3 - 5} ${y - 12} ${x + j * 3 - 2} ${y - 16}`, null, { stroke: C.palmD, sw: 2.2, cap: 'round' });
O.fels(s, 520, 562, 0.8); O.fels(s, 404, 548, 0.7);
// Bauplatz-Tupfen: Grasbüschel und Kiesel (klein)
for (let i = 0; i < 90; i++) {
  const x = rr(R, OX + 6, OX + 20 * T - 6), y = rr(R, OY + 6, OY + 14 * T - 6);
  if (onObst(x, y, 12) || !farPath(x, y, 27)) continue;
  if (x < 140 && y > 240 && y < 420) continue;
  if (R() < 0.6) { s.path(`M${f1(x - 4)} ${f1(y)}Q${f1(x - 3)} ${f1(y - 5)} ${f1(x - 5)} ${f1(y - 8)}M${f1(x)} ${f1(y)}Q${f1(x)} ${f1(y - 7)} ${f1(x + 1)} ${f1(y - 10)}M${f1(x + 4)} ${f1(y)}Q${f1(x + 3)} ${f1(y - 5)} ${f1(x + 6)} ${f1(y - 8)}`, null, { stroke: '#a8742c', sw: 1.8, cap: 'round' }); }
  else { s.ell(x, y, rr(R, 2.2, 3.4), rr(R, 1.4, 2.2), C.sandD, { stroke: C.ink, sw: 1.2, op: 0.9 }); }
}
O.felsbogen(s); O.riesenkrug(s); O.haendlerzelt(s); O.treppe(s); O.steinhand(s); O.riesenkrebs(s); O.saeule(s); O.obelisk(s);
// Laternen: Pfosten an den festgelegten Kacheln
for (const [c, r] of LANT) { const [x, y] = tc(c, r); O.laternePfosten(s, x, y); }
// Sterne am oberen rechten Rand (statisch klein; Funkeln = Figuren)
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="${VB[2]}" height="${VB[3]}">\n${s}\n</svg>\n`;
fs.writeFileSync(OUT + 'karawanenrast-scene.svg', SCENE);
console.log('scene', SCENE.length);

// ---- Lichtkreise (separate Ebene): zwei flache Stufen, gestrichelter Rand ----
const lk = new S();
const LK = { fill: ['rgba(255,236,150,.20)', 'rgba(255,240,170,.17)'], innerRatio: 0.62, ring: { dash: [7, 6], strokePx: 2.2, color: 'rgba(255,250,222,.95)' }, rimShade: 'rgba(120,52,70,.35)' };
for (const [c, r] of LANT) {
  const [x, y] = tc(c, r), R2 = 2 * T;
  lk.add(`<circle cx="${x}" cy="${y}" r="${R2}" fill="${LK.fill[0]}"/>`);
  lk.add(`<circle cx="${x}" cy="${y}" r="${f1(R2 * LK.innerRatio)}" fill="${LK.fill[1]}"/>`);
  lk.add(`<circle cx="${x}" cy="${y}" r="${R2 + 2}" fill="none" stroke="${LK.rimShade}" stroke-width="2" stroke-dasharray="7 6"/>`);
  lk.add(`<circle cx="${x}" cy="${y}" r="${R2}" fill="none" stroke="${LK.ring.color}" stroke-width="${LK.ring.strokePx}" stroke-dasharray="${LK.ring.dash.join(' ')}"/>`);
}
fs.writeFileSync(OUT + 'karawanenrast-lichtkreise.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="${VB[2]}" height="${VB[3]}">\n${lk}\n</svg>\n`);
// ---- Figuren ----
const fig = (name, vb, body) => fs.writeFileSync(`${OUT}figures/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${vb.split(' ')[2]}" height="${vb.split(' ')[3]}">\n${body}\n</svg>\n`);
fig('palme-a', '-44 -100 88 106', O.palmeSvg(3, 76, 1)); fig('palme-b', '-44 -100 88 106', O.palmeSvg(8, 68, -1)); fig('palme-c', '-44 -100 88 106', O.palmeSvg(5, 56, 1));
const kr = O.kamelSvg('ruht'), ks = O.kamelSvg('steht');
fig('kamel-ruht', '-40 -64 90 74', `${kr.statik}<g data-part="schwanz">${kr.schwanz}</g><g data-part="kopf">${kr.kopf}</g>`);
fig('kamel-steht', '-50 -90 110 100', `${ks.statik}<g data-part="schwanz">${ks.schwanz}</g><g data-part="kopf">${ks.kopf}</g>`);
fig('laterne-lampe', '-14 -4 28 32', O.lampeSvg());
{ const f = new S(); // Flamme Lagerfeuer
  f.path('M-13 -2Q-17 -20 -4 -30Q-6 -18 2 -24Q2 -36 6 -42Q17 -24 14 -2Q0 4 -13 -2Z', C.flame, { sw: 2.6 });
  f.path('M-7 -1Q-9 -14 -1 -20Q1 -28 4 -30Q11 -16 8 -1Q0 2 -7 -1Z', C.flameM, { stroke: null, nostroke: true });
  f.path('M-3 0Q-4 -8 1 -12Q5 -6 3 0Z', C.flameC, { stroke: null, nostroke: true });
  fig('feuer-flamme', '-24 -52 48 56', f.toString()); }
{ const f = new S(); f.path('M0 0L0 -22', null, { stroke: C.ink, sw: 3.4, cap: 'round' }); f.path('M0 0L0 -22', null, { stroke: C.woodD, sw: 1.6, cap: 'round' }); f.path('M0 -22Q10 -26 18 -22Q10 -20 18 -14Q8 -18 0 -14Z', C.tent, { sw: 2 }); fig('wimpel', '-6 -30 32 34', f.toString()); }
{ const f = new S(); f.path('M-8 0Q-3 -4 2 0Q7 4 12 0', null, { stroke: C.sunCore, sw: 2, cap: 'round' }); fig('wasserglanz', '-12 -6 28 12', f.toString()); }
{ const f = new S(); f.path('M0 -5Q0.6 -0.6 5 0Q0.6 0.6 0 5Q-0.6 0.6 -5 0Q-0.6 -0.6 0 -5Z', '#fff3b8', { stroke: null, nostroke: true }); fig('stern', '-6 -6 12 12', f.toString()); }
{ const f = new S(); f.ell(0, 0, 14, 3, '#fff0c8', { op: 0.5 }); f.ell(0, 0, 8, 1.6, '#fff0c8', { op: 0.6 }); fig('dunst-flimmern', '-16 -5 32 10', f.toString()); }

const KAMEL_AT = [['kamel-ruht', 46, 372, 'flip'], ['kamel-steht', -2, 352, 'flip']];
const positions = {
  _info: 'Rahmen-px (Kachel 40, Feld ab 50,50). Ursprung der Figur = Fuß. phase_s versetzt die Animation. Klassen siehe karawanenrast-motion.json.',
  palmen: [['palme-a', 424, 524, 'wedel', 0], ['palme-b', 510, 516, 'wedel', 1.1], ['palme-c', 496, 566, 'wedel', 2.3]],
  kamele: KAMEL_AT.map(([n, x, y, fl]) => [n, x, y, 'kamel', 0, fl]),
  feuer: [['feuer-flamme', FX, FY - 6, 'flackern', 0]],
  laternen: LANT.map(([c, r], i) => { const [x, y] = tc(c, r); return ['laterne-lampe', x + 12, y + 12 - 53 + 5, 'laterne', i * 0.37]; }),
  wimpel: [['wimpel', 90, 322 - 56 - 8, 'wimpel', 0]],
  wasserglanz: [[444, 522], [478, 520], [462, 534], [490, 526], [436, 530]].map(([x, y], i) => ['wasserglanz', x, y, 'glanz', i * 0.7]),
  sterne: [[905, 12], [948, 34], [990, 8], [1030, 44], [1070, 18], [1110, 52], [930, 66]].map(([x, y], i) => ['stern', x, y, 'funkeln', i * 0.5]),
  dunst: [[260, 300], [640, 250], [820, 420], [180, 460]].map(([x, y], i) => ['dunst-flimmern', x, y, 'dunst', i * 1.3]),
};
fs.writeFileSync(OUT + 'karawanenrast-positions.json', JSON.stringify(positions, null, 1));
fs.writeFileSync(OUT + 'lichtkreis-werte.json', JSON.stringify(LK, null, 1));
