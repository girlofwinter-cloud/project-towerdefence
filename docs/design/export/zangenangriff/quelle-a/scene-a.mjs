import fs from 'node:fs';
import { Scene, C, INK, f, rng, prop, baum, tanne, busch, tuft, wimpel, lampion, mast, kuerbis, apfel, ballen, fass, kiste, mensch, halo, pool } from './lib.mjs';
import { ground, paths, groundDetail, LINES, claw, furrow } from './ground.mjs';
import { haus, WALLS, ROOFS, erntekranz, torturm, muehle, scheune } from './bauten.mjs';
import { tisch, bank, buehne, brunnen, festbaum, strohmann, heuwagenKaputt, stand, kochstelle, garbe, zaun, zaunKaputt, mauer, stein, kuerbisReihe } from './fest.mjs';

const inField = (x, y, pad = 0) => x > 50 - pad && x < 850 + pad && y > 50 - pad && y < 610 + pad;
export function blockedFactory() { const L = LINES(); return (x, y, pad = 0) => L.some((cl) => cl.some((p) => Math.abs(p[0] - x) < 26 + pad && Math.abs(p[1] - y) < 26 + pad)); }

// Kleine Dinge, die im Feld liegen dürfen: flach oder winzig (Bodenmalerei). Kein Hindernis.
function bodenGeschichten(S, r) {
  // zertrampelte Beete: dunkle Erde mit geknickten Kohlköpfen (Bodenmalerei, keine Hindernisse)
  const beet = (x, y, w) => {
    S.ell(x, y, w, w * 0.34, '#8a6a3a', { op: 0.5 }); S.ell(x + 2, y - 1, w * 0.84, w * 0.26, '#6e4d2a', { op: 0.4 });
    for (let i = -2; i <= 2; i++) S.path(`M${f(x - w * 0.8)} ${f(y + i * 4)} Q${f(x)} ${f(y + i * 4 + 2)} ${f(x + w * 0.8)} ${f(y + i * 4 - 1)}`, null, { stroke: '#4a3220', sw: 1.4, op: 0.5 });
    for (let i = 0; i < 5; i++) { const px = x - w * 0.6 + i * w * 0.3 + (r() - 0.5) * 6, py = y + (r() - 0.5) * 7; S.ell(px, py, 3.6, 2.2, i % 2 ? '#7f9a3e' : '#9ab04e', { stroke: 'rgba(43,26,16,.55)', sw: 1 }); S.path(`M${f(px - 3)} ${f(py)} l-4 2`, null, { stroke: '#7f9a3e', sw: 1.4 }); }
  };
  beet(170, 222, 34); beet(640, 232, 30); beet(250, 480, 32);
  // abgeerntete Stoppelstreifen (Bodenmalerei)
  const stoppel = (x, y, w, h) => { S.ell(x, y, w, h, C.ochre, { op: 0.42 }); S.ell(x, y, w * 0.8, h * 0.78, C.ochreD, { op: 0.16 }); for (let k = -2; k <= 2; k++) S.path(`M${f(x - w * 0.82)} ${f(y + k * h * 0.34)} Q${f(x)} ${f(y + k * h * 0.34 + 2)} ${f(x + w * 0.82)} ${f(y + k * h * 0.34 - 1)}`, null, { stroke: C.ochreD, sw: 1.5, op: 0.5, dash: '5 4' }); };
  stoppel(320, 86, 74, 18); stoppel(722, 452, 58, 22); stoppel(380, 566, 70, 18); stoppel(800, 270, 22, 40);
  // Fußspuren zu Fuß fliehender Dörfler (kleine Abdrücke) und Wagenspuren
  [[60, 250], [90, 262], [126, 252], [150, 268]].forEach(([x, y], i) => S.ell(x, y, 3.2, 1.8, '#7d5632', { op: 0.35 }));
  furrow(S, 30, 458, 140, 468, 0.4); furrow(S, 32, 464, 142, 474, 0.4);
  // verstreute Äpfel, Kürbisse und ein verlorener Hut
  [[78, 188, 'a'], [96, 196, 'a'], [214, 272, 'k'], [315, 190, 'a'], [352, 176, 'k'], [528, 258, 'a'], [562, 236, 'a'], [405, 468, 'k'], [372, 478, 'a'], [610, 392, 'a'], [740, 468, 'k'], [720, 514, 'a'], [270, 600, 'a'], [236, 590, 'k']].forEach(([x, y, k]) => k === 'a' ? apfel(S, x, y, 2.4) : kuerbis(S, x, y, 3.4));
  S.ell(120, 440, 6.4, 2.4, C.hay, { stroke: INK, sw: 1.3 }); S.path(`M${f(116)} ${f(439)} Q${f(120)} ${f(432)} ${f(124)} ${f(439)} Z`, C.hay, { stroke: INK, sw: 1.3 });
  S.path(`M${f(512)} ${f(302)} l12 2 l-1 3 l-12 -2 Z`, '#f3b84a', { sw: 1.2 });
}

// verwüstete Festwiese links (y 270 bis 440), zwischen den Wegen: umgeworfene Tafel, Scherben, Flucht
function festwieseVerwuestet(S, items) {
  const I = (y, fn) => items.push({ y, fn });
  // umgekippte Tafel
  I(372, () => {
    const x = -62, y = 372;
    S.shadow(x + 2, y + 1, 40, 5);
    S.path(`M${f(x - 34)} ${f(y - 3)} Q${f(x - 8)} ${f(y - 9)} ${f(x + 30)} ${f(y - 2)} Q${f(x + 18)} ${f(y + 6)} ${f(x - 20)} ${f(y + 5)} Z`, C.cloth, { sw: 2 });
    S.path(`M${f(x - 28)} ${f(y - 1)} q8 4 14 -1 q10 5 18 0 q9 3 14 0`, null, { stroke: C.red, sw: 2.2, op: 0.7 });
    S.path(`M${f(x - 24)} ${f(y - 14)} L${f(x + 26)} ${f(y - 28)} L${f(x + 30)} ${f(y - 21)} L${f(x - 20)} ${f(y - 7)} Z`, '#c68a4e', { sw: 2.4 });
    S.path(`M${f(x - 22)} ${f(y - 10)} L${f(x + 28)} ${f(y - 24.5)}`, null, { stroke: 'rgba(43,26,16,.5)', sw: 1.4 });
    [[-18, -8, -14, -2], [20, -20, 24, -12]].forEach(([a, b, c, d]) => { S.path(`M${f(x + a)} ${f(y + b)} L${f(x + c)} ${f(y + d)}`, null, { stroke: INK, sw: 5 }); S.path(`M${f(x + a)} ${f(y + b)} L${f(x + c)} ${f(y + d)}`, null, { stroke: C.timberL, sw: 2.8 }); });
    S.path(`M${f(x + 34)} ${f(y - 30)} L${f(x + 38)} ${f(y - 8)}`, null, { stroke: INK, sw: 4.6 }); S.path(`M${f(x + 34)} ${f(y - 30)} L${f(x + 38)} ${f(y - 8)}`, null, { stroke: C.timberL, sw: 2.4 });
    // Scherben und Essen
    [[-40, 6], [-30, 11], [34, 8], [46, 3], [10, 12]].forEach(([dx, dy], i) => { if (i < 3) { S.ell(x + dx, y + dy, 4.6, 1.8, C.cloth, { stroke: INK, sw: 1.2 }); } else apfel(S, x + dx, y + dy, 2.6); });
    S.ell(x + 22, y + 10, 6, 3, '#d9953c', { stroke: INK, sw: 1.4 });
    S.path(`M${f(x - 6)} ${f(y + 8)} q6 -4 12 0 q-4 4 -12 0 Z`, '#e8a93a', { stroke: INK, sw: 1.2 });
  });
  I(392, () => { bank(S, -112, 392, 40); S.path(`M${f(-92)} ${f(386)} l22 8 l-2 4 l-22 -8 Z`, C.timberL, { sw: 2 }); });
  I(318, () => { S.ell(-30, 318, 18, 5.6, C.cloth, { stroke: INK, sw: 1.6, op: 0.95 }); S.path(`M${f(-44)} ${f(318)} q8 -3 14 0 q8 3 14 0 q8 -3 14 0`, null, { stroke: C.red, sw: 2, op: 0.8 }); });
  I(414, () => { ballen(S, -136, 414, 12); ballen(S, -112, 424, 10); fass(S, -14, 424, 1.1); fass(S, 10, 430, 1, '#a8703a'); });
  I(300, () => { kuerbis(S, -92, 300, 7); kuerbis(S, -78, 304, 5); kuerbis(S, -62, 296, 4.4, '#e8a93a', '#c08a3c'); apfel(S, -50, 302, 3); });
  I(354, () => { S.path(`M${f(-8)} ${f(354)} l16 -4 M${f(-6)} ${f(360)} l18 0`, null, { stroke: C.hayD, sw: 1.6 }); });
  // Fliehende: Mutter mit Kind, Bauer mit Kürbis
  I(338, () => mensch(S, -4, 338, { s: 1.12, dir: 1, coat: '#8a4552', pose: 'run', hat: 'kopftuch', apron: true, pants: '#5a4630' }));
  I(342, () => mensch(S, -22, 342, { s: 0.72, dir: 1, coat: '#3b6ea8', pose: 'run', hair: '#c9873a', pants: '#5a4630' }));
  I(300, () => mensch(S, 26, 300, { s: 1.1, dir: 1, coat: '#5f8a3a', pose: 'run', hat: 'strohhut', item: 'kuerbis', pants: '#4a3a28' }));
  I(396, () => mensch(S, -166, 396, { s: 1.1, dir: 1, coat: '#c4452f', pose: 'run', hair: '#2a1a10', pants: '#5a4630' }));
}

export function build() {
  const S = new Scene();
  const r = rng(21), rr = rng(77);
  const blocked = blockedFactory();
  ground(S);
  paths(S);
  groundDetail(S, 11, inField, blocked);
  // Spuren der Monster: Krallen auf den Wegen
  const L = LINES();
  [[-300, 150], [-220, 143], [-150, 156], [-80, 146], [-10, 154], [70, 147], [150, 155], [226, 148]].forEach(([x, y], i) => claw(S, x, y, -0.05 + (i % 2 ? 0.12 : -0.12), 1.0));
  [[-260, 553], [-180, 545], [-100, 556], [-20, 546], [60, 555], [140, 548]].forEach(([x, y], i) => claw(S, x, y, 0.03 + (i % 2 ? 0.1 : -0.1), 1.45, C.pathRim, 0.72));
  furrow(S, -200, 536, -60, 541); furrow(S, -196, 566, -56, 561);
  bodenGeschichten(S, r);
  const items = [];
  const I = (y, fn) => items.push({ y, fn });

  // ---- Waldrand oben links (schneller Schwarm kommt aus dem Wald) ----
  const leafs = ['orange', 'red', 'gold', 'orange', 'red', 'green'];
  for (let k = 0; k < 64; k++) {
    const x = -420 + rr() * 432, y = -100 + rr() * 212; if (y < 116 && x > -60 && y > 60 && false) continue;
    if (y > 108 && y < 252) continue;
    const dense = 1 - Math.min(1, (x + 420) / 520);
    if (rr() > 0.5 + dense * 0.4) continue;
    const s = x > -40 ? 0.86 : 0.95 + rr() * 0.3;
    I(y, () => { if (rr() < 0.2) tanne(S, x, y, s * 0.92); else baum(S, x, y, s, leafs[Math.floor(rr() * leafs.length)]); });
  }
  for (let k = 0; k < 22; k++) { const x = -420 + rr() * 432, y = 256 + rr() * 56; I(y, () => (rr() < 0.3 ? tanne(S, x, y, 0.9 + rr() * 0.2) : baum(S, x, y, 0.95 + rr() * 0.3, leafs[Math.floor(rr() * 6)]))); }
  [[-34, 212], [-90, 222], [-150, 214], [-24, 118]].forEach(([x, y], i) => I(y, () => busch(S, x, y, 0.76 + (i % 2) * 0.1, i % 2 ? 'orange' : 'green')));
  // Augenpaar im Gebüsch (der Schwarm lauert)
  I(224, () => { S.circ(-98, 205, 1.9, '#ffe27a', { stroke: INK, sw: 0.9 }); S.circ(-92, 205, 1.9, '#ffe27a', { stroke: INK, sw: 0.9 }); });
  // Verteidiger: Dorfbewohner mit Heugabel halten die Eingänge
  I(236, () => mensch(S, -52, 238, { s: 1.12, dir: -1, coat: '#5f8a3a', hat: 'strohhut', pose: 'fork', item: 'gabel', pants: '#4a3a28' }));
  // Festbogen am Waldweg: halb eingerissen
  I(118, () => { mast(S, -12, 114, 64, 5.2); wimpel(S, [[-12, 52], [-20, 62], [-28, 80]], { sag: 4, gap: 9, size: 4 }); erntekranz(S, -12, 70, 0.9); lampion(S, -3, 70, 0.8); });
  I(196, () => { S.shadow(-12, 197, 8, 2.4); S.path(`M${f(-15)} ${f(196)} L${f(-13)} ${f(178)} L${f(-8)} ${f(180)} L${f(-9)} ${f(196)} Z`, C.timberL, { sw: 2.2 }); S.path(`M${f(-8)} ${f(185)} L${f(-46)} ${f(204)} L${f(-44)} ${f(209)} L${f(-5)} ${f(190)} Z`, C.timberL, { sw: 2.2 }); wimpel(S, [[-42, 207], [-30, 206], [-18, 200]], { sag: -2, gap: 7, size: 3.6 }); lampion(S, -52, 212, 0.9); });
  zaunKaputt(S, -140, 112, 10); // wird hinter den Bäumen sichtbar

  // ---- Steinbruch unten links (die schwere Kolonne kommt aus dem Fels) ----
  I(512, () => mauer(S, -250, 508, 230, 27, 5));
  I(512, () => { mauer(S, -10, 508, 40, 18, 9); stein(S, -18, 516, 1.2); stein(S, 6, 520, 0.8, 1); });
  I(606, () => { mauer(S, -250, 602, 190, 27, 8); stein(S, -48, 610, 1.4); stein(S, -30, 618, 0.9, 1); stein(S, -12, 612, 1.0); });
  I(470, () => { prop; S.add(prop('fels', -150, 470, 2.4)); }); I(492, () => S.add(prop('fels', -300, 492, 3.0))); I(452, () => S.add(prop('fels', -50, 458, 1.6))); I(478, () => S.add(prop('fels', -380, 478, 3.0)));
  I(690, () => S.add(prop('fels', -200, 690, 3.4))); I(680, () => S.add(prop('fels', -350, 680, 3.0))); I(640, () => S.add(prop('fels', -120, 650, 2.2))); I(700, () => S.add(prop('fels', -20, 700, 2.4)));
  [[-85, 450], [-210, 462], [-330, 520]].forEach(([x, y]) => I(y, () => busch(S, x, y, 0.7, 'orange')));
  I(640, () => { tanne(S, -330, 640, 1.2); tanne(S, -255, 650, 1.1); baum(S, -420, 650, 1.1, 'red'); });
  // zerborstener Wegweiser / Karren (Spuren)
  I(574, () => { zaunKaputt(S, -168, 576, 18); });
  S.circ(-60, 552, 0.01, C.sun); // Platzhalter entfernt unten

  // ---- Festwiese links (zerstört) ----
  festwieseVerwuestet(S, items);

  // ---- Oberer Rand: Baumreihe angeschnitten, Masten mit Wimpelkette ----
  for (let x = 40; x < 880; x += 62 + Math.floor(rr() * 30)) { if (x > 290 && x < 330) continue; I(40, () => baum(S, x + rr() * 10, 38 + rr() * 8, 0.92 + rr() * 0.25, leafs[Math.floor(rr() * 6)])); }
  // ---- Unterer Rand: Kürbisbeet (links zertrampelt), Zaun, Ballen ----
  I(648, () => { kuerbisReihe(S, 60, 560, 645, { seed: 3, kaputt: 0.34 }); });
  I(655, () => { ballen(S, 640, 654, 13); ballen(S, 668, 652, 12); ballen(S, 654, 640, 11); garbe(S, 700, 652, 1); garbe(S, 722, 654, 0.9); garbe(S, 742, 650, 1.05); });
  I(660, () => { baum(S, 30, 676, 1.0, 'orange'); baum(S, 800, 680, 1.0, 'gold'); });

  // ---- Die vier Hindernis-Kacheln ----
  I(130, () => festbaum(S, 470, 126));
  I(170, () => brunnen(S, 510, 164));
  I(530, () => heuwagenKaputt(S, 670, 516));
  I(330, () => strohmann(S, 110, 324));

  // ---- Dorf rechts: Torturm (Ziel), Festplatz, Häuser, Mühle, Scheune ----
  I(574, () => torturm(S, 881, 574));
  I(598, () => { mensch(S, 926, 600, { s: 1.12, dir: -1, coat: '#3b6ea8', hat: 'huet', pose: 'fork', item: 'gabel', pants: '#4a3a28' }); mensch(S, 952, 596, { s: 1.12, dir: -1, coat: '#8a4552', hat: 'kopftuch', pose: 'fork', item: 'gabel', apron: true, pants: '#5a4630' }); kuerbis(S, 906, 606, 5); kuerbis(S, 972, 608, 4.4); garbe(S, 988, 600, 0.9); });
  I(124, () => haus(S, { x: 900, y: 122, w: 58, H: 32, R: 28, wall: WALLS.creme, roof: ROOFS.rost, smoke: true, bunting: true, shut: 1 }, rr));
  I(116, () => haus(S, { x: 984, y: 114, w: 70, H: 36, R: 30, wall: WALLS.honig, roof: ROOFS.braun, stroh: true, smoke: true, shut: 1, kuerb: 1 }, rr));
  I(330, () => buehne(S, 942, 332, 92));
  I(404, () => bank(S, 905, 396, 58));
  I(412, () => tisch(S, 905, 412, 58, { seed: 2 }));
  I(424, () => bank(S, 905, 425, 58));
  I(448, () => tisch(S, 982, 446, 66, { seed: 4, cloth: [C.cloth, C.pump] }));
  I(398, () => { mensch(S, 893, 398, { s: 1, dir: 1, coat: '#c4452f', pose: 'sit', hat: 'strohhut', pants: '#5a4630' }); mensch(S, 918, 398, { s: 1, dir: -1, coat: '#5f8a3a', pose: 'sit', hat: 'haube', pants: '#5a4630', apron: true }); });
  I(440, () => { mensch(S, 968, 440, { s: 1, dir: 1, coat: '#3b6ea8', pose: 'sit', pants: '#5a4630', item: 'krug' }); mensch(S, 998, 440, { s: 1, dir: -1, coat: '#8a4552', pose: 'sit', hat: 'kopftuch', pants: '#5a4630' }); });
  I(376, () => { mensch(S, 958, 376, { s: 1.0, dir: 1, coat: '#e0803a', pose: 'dance', hat: 'kopftuch', apron: true, pants: '#5a4630' }); mensch(S, 978, 378, { s: 1.0, dir: -1, coat: '#3b6ea8', pose: 'dance', hat: 'huet', pants: '#4a3a28' }); mensch(S, 1006, 372, { s: 0.7, dir: -1, coat: '#c4452f', pose: 'dance', pants: '#4a3a28' }); });
  I(512, () => { kochstelle(S, 970, 514); mensch(S, 994, 516, { s: 1.0, dir: -1, coat: '#8a4552', pose: 'stand', apron: true, hat: 'haube', pants: '#5a4630' }); });
  I(484, () => stand(S, 1022, 488, { w: 50, stripes: [C.pump, C.cloth], wares: 'kuerbis' }));
  I(566, () => { fass(S, 1010, 572, 1.1); fass(S, 1030, 578, 1); kiste(S, 1000, 592, 22, 11, (x, y) => { apfel(S, x - 5, y + 1, 3); apfel(S, x + 4, y + 1, 3); }); });
  // Erntekranz-Mast
  I(262, () => { S.shadow(1022, 264, 10, 2.6); S.path(`M${f(1022)} ${f(262)} V${f(160)}`, null, { stroke: INK, sw: 6 }); S.path(`M${f(1022)} ${f(262)} V${f(160)}`, null, { stroke: C.timberL, sw: 3.2 }); erntekranz(S, 1022, 182, 1.6); [-1, 1].forEach((dx) => S.path(`M${f(1022)} ${f(166)} Q${f(1022 + dx * 12)} ${f(196)} ${f(1022 + dx * 10)} ${f(226)}`, null, { stroke: dx < 0 ? C.red : C.yellow, sw: 2.2 })); S.mark('fahne-4', 1023, 160, 'wave'); });
  I(160, () => haus(S, { x: 1112, y: 166, w: 74, H: 40, R: 32, wall: WALLS.lehm, roof: ROOFS.moos, bunting: true, shut: 1 }, rr));
  I(232, () => muehle(S, 1226, 236, 118));
  I(330, () => haus(S, { x: 1150, y: 336, w: 84, H: 42, R: 34, wall: WALLS.salbei, roof: ROOFS.rost, smoke: true, shut: 1, kuerb: 1 }, rr));
  I(630, () => scheune(S, 1150, 640, 128, 54, 42));
  I(470, () => stand(S, 1112, 478, { w: 54, stripes: ['#c4452f', C.cloth], wares: 'apfel' }));
  [[1080, 560], [1190, 532]].forEach(([x, y]) => I(y, () => baum(S, x, y, 1.1, 'orange')));
  [[1030, 66], [1090, 60], [1180, 70], [1260, 60]].forEach(([x, y], i) => I(y, () => baum(S, x, y, 1.0, leafs[i % 4])));
  I(640, () => { baum(S, 1040, 690, 1.1, 'red'); baum(S, 1270, 676, 1.1, 'gold'); });
  I(300, () => { mensch(S, 880, 278, { s: 1, dir: 1, coat: '#c4452f', pose: 'run', hat: 'strohhut', pants: '#4a3a28' }); });
  I(470, () => { mensch(S, 1070, 530, { s: 1.0, dir: 1, coat: '#3b6ea8', pose: 'run', hair: '#c9873a', pants: '#5a4630' }); mensch(S, 1052, 534, { s: 0.7, dir: 1, coat: '#e0803a', pose: 'run', pants: '#5a4630' }); });

  // Animierte Teile (nicht in der statischen Szene): Fahnen an Masten, Laub im Waldrand, Dorfbewohner
  S.mark('fahne-1', -12, 52, 'wave'); S.mark('fahne-3', 60, 17, 'wave', { phase_s: -0.4 }); S.mark('fahne-2', 360, 17, 'wave', { phase_s: -0.8 }); S.mark('fahne-1', 660, 17, 'wave', { phase_s: -0.2 });
  [[-150, 70], [-80, 40], [-30, 90], [-210, 20], [-120, 270], [-60, 285]].forEach(([x, y], i) => S.mark(`laub-${(i % 3) + 1}`, x, y, 'drift', { phase_s: -(i * 1.7) }));
  S.mark('dorfbewohner-1', 1052, 288, 'walk'); S.mark('dorfbewohner-2', 1090, 420, 'walk', { phase_s: -5 });
  // alles nach Tiefe (y) zeichnen
  items.sort((a, b) => a.y - b.y).forEach((it) => it.fn());

  // Wimpelketten und Lampions über allem (Ketten zwischen Masten und Dach)
  [[60, 8], [210, 6], [360, 10], [510, 5], [660, 9], [810, 6]].forEach((p, i, a) => { mast(S, p[0], 52, 36, 4); if (i + 1 < a.length) wimpel(S, [[p[0], 16], [a[i + 1][0], 16]], { sag: 9, gap: 14, size: 4.6 }); });
  wimpel(S, [[868, 100], [900, 86], [950, 80], [1020, 92]], { sag: 6, gap: 13, size: 4.4 });
  wimpel(S, [[1022, 168], [990, 206], [942, 232], [900, 250]], { sag: 6, gap: 12, size: 4.2 });
  return S;
}
export function svgOf(S) { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${S.out.join('\n')}\n</svg>\n`; }
if (process.argv[1].endsWith('scene-a.mjs')) { const S = build(); fs.writeFileSync(process.argv[2] || 'a.svg', svgOf(S)); fs.writeFileSync((process.argv[2] || 'a.svg').replace('.svg', '-anim.json'), JSON.stringify(S.anim)); console.log('Elemente', S.out.length, 'Anim', S.anim.length); }
