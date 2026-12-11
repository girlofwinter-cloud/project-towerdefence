import { C, INK, f, prop, wimpel, lampion, kuerbis, apfel, ballen, fass, kiste, mensch, tuft, halo, pool, baum, rng } from './lib.mjs';
import { erntekranz } from './bauten.mjs';

// Festtafel mit Tuch, Speisen und Bänken; Mitte (x, y) = Boden vor der Tafel, Breite w
export function tisch(S, x, y, w = 90, { cloth = [C.cloth, C.red], seed = 1 } = {}) {
  const r = rng(seed), xl = x - w / 2, xr = x + w / 2;
  S.shadow(x + 6, y + 1, w * 0.56, 4);
  // Beine
  [xl + 4, xr - 4].forEach((lx) => S.path(`M${f(lx)} ${f(y - 4)} V${f(y + 0.5)}`, null, { stroke: INK, sw: 4.6 })), [xl + 4, xr - 4].forEach((lx) => S.path(`M${f(lx)} ${f(y - 4)} V${f(y + 0.5)}`, null, { stroke: C.timberL, sw: 2.4 }));
  // Platte (Oberseite hell) und Tuch (vorn herabhängend mit Zipfeln)
  S.path(`M${f(xl - 2)} ${f(y - 13)} L${f(xr + 2)} ${f(y - 13)} L${f(xr + 4)} ${f(y - 6)} L${f(xl - 4)} ${f(y - 6)} Z`, cloth[0], { sw: 2.2 });
  let d = `M${f(xl - 4)} ${f(y - 6)} L${f(xr + 4)} ${f(y - 6)}`; const n = Math.round(w / 12), sw = (w + 8) / n;
  d = `M${f(xl - 4)} ${f(y - 6)} H${f(xr + 4)} V${f(y - 1)}`; for (let i = n; i > 0; i--) d += ` q${f(-sw / 4)} 5 ${f(-sw / 2)} 1 q${f(-sw / 4)} 3 ${f(-sw / 2)} -1`; d += 'Z';
  S.path(d, cloth[0], { sw: 2.2 });
  for (let i = 0; i < n; i += 2) S.path(`M${f(xl - 4 + sw * i)} ${f(y - 6)} h${f(sw)} v5 q${f(-sw / 4)} 4 ${f(-sw / 2)} 1 q${f(-sw / 4)} 3 ${f(-sw / 2)} -1 Z`, cloth[1], { stroke: null, op: 0.55 });
  // Speisen
  const items = ['brot', 'kuerbis', 'krug', 'apfel', 'torte', 'brot', 'krug', 'apfel', 'kuerbis'];
  for (let i = 0; i < Math.floor(w / 15); i++) {
    const px = xl + 9 + i * ((w - 18) / Math.max(1, Math.floor(w / 15) - 1)), k = items[(i + Math.floor(r() * 3)) % items.length], py = y - 9.5;
    if (k === 'brot') { S.ell(px, py - 2.4, 5.6, 3.1, '#d9953c', { stroke: INK, sw: 1.4 }); S.path(`M${f(px - 2.4)} ${f(py - 4)} l1.6 2 M${f(px + 0.4)} ${f(py - 4.4)} l1.6 2.2`, null, { stroke: '#a3631c', sw: 1.1 }); }
    else if (k === 'kuerbis') kuerbis(S, px, py + 1, 3.6);
    else if (k === 'krug') { S.rect(px - 2.8, py - 8, 5.6, 8.2, 1.6, '#c98a4a', { stroke: INK, sw: 1.3 }); S.ell(px, py - 8, 2.8, 1, C.cloth, { stroke: INK, sw: 0.9 }); }
    else if (k === 'apfel') { apfel(S, px - 2, py + 1.2, 2.6); apfel(S, px + 2.4, py + 1.2, 2.6); }
    else { S.ell(px, py - 1.6, 6, 2.8, '#e8a93a', { stroke: INK, sw: 1.4 }); S.ell(px, py - 3, 4.2, 1.6, '#f6c27a', { stroke: null }); }
  }
}
export function bank(S, x, y, w = 80) {
  S.rect(x - w / 2, y - 7, w, 4.4, 1.4, C.timberL, { stroke: INK, sw: 1.8 });
  [x - w / 2 + 6, x + w / 2 - 6].forEach((lx) => S.path(`M${f(lx)} ${f(y - 3)} V${f(y + 1.5)}`, null, { stroke: INK, sw: 3.4 }));
}

// Bühne mit Pavillondach (Herbststoff), Mitte (x, y) = Vorderkante am Boden
export function buehne(S, x, y, w = 110) {
  const xl = x - w / 2, xr = x + w / 2, top = y - 16;
  S.shadow(x + 8, y + 2, w * 0.58, 5);
  // Hinterwand: Stoffbahn mit Girlande
  S.path(`M${f(xl + 4)} ${f(top)} L${f(xl + 4)} ${f(top - 44)} L${f(xr - 4)} ${f(top - 44)} L${f(xr - 4)} ${f(top)} Z`, '#c98a3c', { sw: 2.4 });
  let v = ''; for (let px = xl + 14; px < xr - 6; px += 12) v += `M${f(px)} ${f(top - 1)} V${f(top - 43)}`; S.path(v, null, { stroke: 'rgba(43,26,16,.2)', sw: 5 });
  S.path(`M${f(xl + 6)} ${f(top - 44)} H${f(xr - 6)}`, null, { stroke: INK, sw: 0 });
  erntekranz(S, x, top - 26, 1.5);
  // Plattform
  S.path(`M${f(xl - 3)} ${f(top)} L${f(xr + 3)} ${f(top)} L${f(xr + 5)} ${f(top + 4)} L${f(xl - 5)} ${f(top + 4)} Z`, '#c68a4e', { sw: 2.4 });
  S.rect(xl - 5, top + 4, w + 10, 12, 1.5, C.wood, { stroke: INK, sw: 2.6 });
  let pb = ''; for (let px = xl + 4; px < xr; px += 11) pb += `M${f(px)} ${f(top + 5)} V${f(y - 1)}`; S.path(pb, null, { stroke: 'rgba(43,26,16,.4)', sw: 1.4, cap: 'butt' });
  // Pfosten und Dach
  [xl + 2, xr - 2].forEach((px) => { S.path(`M${f(px)} ${f(top + 2)} V${f(top - 64)}`, null, { stroke: INK, sw: 6 }); S.path(`M${f(px)} ${f(top + 2)} V${f(top - 64)}`, null, { stroke: C.timberL, sw: 3.2 }); });
  const ry = top - 62, n = 6, sw = (w + 14) / n;
  S.path(`M${f(xl - 8)} ${f(ry + 12)} L${f(xl + 4)} ${f(ry - 10)} L${f(xr - 4)} ${f(ry - 10)} L${f(xr + 8)} ${f(ry + 12)} Z`, C.cream, { sw: 2.8 });
  for (let i = 0; i < n; i += 2) { const xa = xl - 8 + sw * i, xb = xa + sw; S.path(`M${f(xl + 4 + (xa - xl + 8) * (w - 8) / (w + 16))} ${f(ry - 10)} h${f(sw * (w - 8) / (w + 16))} L${f(xb)} ${f(ry + 12)} L${f(xa)} ${f(ry + 12)} Z`, '#e0803a', { stroke: null }); }
  let sc = `M${f(xl - 8)} ${f(ry + 12)}`; for (let i = 0; i < n; i++) sc += ` q${f(sw / 2)} 8 ${f(sw)} 0`;
  S.path(sc, null, { stroke: INK, sw: 2.6 });
  S.path(`M${f(xl + 4)} ${f(ry - 10)} L${f(xr - 4)} ${f(ry - 10)}`, null, { stroke: INK, sw: 2.8 });
  S.path(`M${f(xl - 8)} ${f(ry + 12)} L${f(xl + 4)} ${f(ry - 10)} M${f(xr + 8)} ${f(ry + 12)} L${f(xr - 4)} ${f(ry - 10)}`, null, { stroke: INK, sw: 2.8 });
  lampion(S, xl + 10, ry + 22, 0.8); lampion(S, x, ry + 24, 0.8); lampion(S, xr - 10, ry + 22, 0.8);
  wimpel(S, [[xl - 6, ry + 14], [x, ry + 20], [xr + 6, ry + 14]], { sag: 3, gap: 11, size: 4 });
  // Musikanten
  mensch(S, x - 28, top - 1, { s: 1.1, dir: 1, coat: '#3b6ea8', hat: 'huet', pose: 'play', item: 'fiedel', pants: '#5a4630' });
  mensch(S, x + 2, top - 1, { s: 1.1, dir: -1, coat: '#c4452f', hat: 'strohhut', pose: 'play', pants: '#4a3a28' });
  S.ell(x - 7, top - 12.5, 6, 4.6, '#d9a45a', { stroke: INK, sw: 1.8 }); S.ell(x - 7, top - 14.2, 6, 2, C.cloth, { stroke: INK, sw: 1.1 });
  mensch(S, x + 32, top - 1, { s: 1.1, dir: -1, coat: '#5f8a3a', hat: 'haube', pose: 'dance', apron: true, pants: '#5a4630' });
}

// Dorfbrunnen auf einer Kachel: Steinring, Wasser, Dach mit Eimer, Kranz
export function brunnen(S, x, y) {
  S.shadow(x + 3, y + 2, 20, 4.4);
  S.path(`M${f(x - 16)} ${f(y - 2)} Q${f(x - 17)} ${f(y - 15)} ${f(x - 13)} ${f(y - 17)} L${f(x + 13)} ${f(y - 17)} Q${f(x + 17)} ${f(y - 15)} ${f(x + 16)} ${f(y - 2)} Q${f(x)} ${f(y + 7)} ${f(x - 16)} ${f(y - 2)} Z`, C.stoneL, { sw: 2.8 });
  S.ell(x, y - 17, 15, 6.6, C.stoneL, { stroke: INK, sw: 2.6 });
  S.ell(x, y - 17.4, 11.6, 4.6, '#4f9ac0', { stroke: INK, sw: 1.6 });
  S.path(`M${f(x - 6)} ${f(y - 18)} q3 -2 6 0`, null, { stroke: '#d9f0fa', sw: 1.3 });
  S.path(`M${f(x + 5)} ${f(y - 2)} Q${f(x + 15)} ${f(y - 12)} ${f(x + 16)} ${f(y - 3)}`, C.stone, { stroke: null, op: 0.7 });
  for (let k = 0; k < 4; k++) S.path(`M${f(x - 12 + k * 8)} ${f(y - 14 + (k % 2) * 3)} h4`, null, { stroke: 'rgba(43,26,16,.4)', sw: 1.3 });
  [x - 14, x + 14].forEach((px) => { S.path(`M${f(px)} ${f(y - 15)} V${f(y - 40)}`, null, { stroke: INK, sw: 5 }); S.path(`M${f(px)} ${f(y - 15)} V${f(y - 40)}`, null, { stroke: C.timberL, sw: 2.6 }); });
  S.path(`M${f(x - 20)} ${f(y - 37)} L${f(x)} ${f(y - 51)} L${f(x + 20)} ${f(y - 37)} Q${f(x)} ${f(y - 34)} ${f(x - 20)} ${f(y - 37)} Z`, C.roofR, { sw: 2.6 });
  S.path(`M${f(x)} ${f(y - 50)} L${f(x + 19)} ${f(y - 37.5)} Q${f(x + 8)} ${f(y - 35)} ${f(x)} ${f(y - 36)} Z`, C.roofRD, { stroke: null });
  S.path(`M${f(x)} ${f(y - 36)} V${f(y - 27)}`, null, { stroke: INK, sw: 1.6 });
  S.rect(x - 3.4, y - 27, 6.8, 7, 1.4, C.timberL, { stroke: INK, sw: 1.6 });
  wimpel(S, [[x - 18, y - 36], [x, y - 33], [x + 18, y - 36]], { sag: 2, gap: 9, size: 3.2 });
  kuerbis(S, x - 17, y + 2, 4.4); kuerbis(S, x + 15, y + 3, 3.6, '#e8a93a', '#c08a3c');
  S.mark('glitzer', x - 3, y - 17.5, 'glitzer', { phase_s: -0.6 });
}

// Festbaum auf einer Kachel: Linde mit Girlanden, Lampions und Erntekranz am Stamm
export function festbaum(S, x, y) {
  S.add(prop('laubbaum', x, y, 0.86, { leaf: 'gold' }));
  wimpel(S, [[x - 23, y - 35], [x, y - 30], [x + 22, y - 37]], { sag: 6, gap: 10, size: 3.6 });
  wimpel(S, [[x - 18, y - 48], [x + 2, y - 43], [x + 20, y - 50]], { sag: 5, gap: 10, size: 3.4 });
  lampion(S, x - 19, y - 31, 0.7); lampion(S, x + 19, y - 33, 0.7); lampion(S, x + 3, y - 40, 0.7, C.red);
  erntekranz(S, x + 1, y - 19, 0.8);
  S.path(`M${f(x - 10)} ${f(y - 2)} l-5 3 M${f(x + 11)} ${f(y - 2)} l5 3`, null, { stroke: C.leafO, sw: 1.8 });
}

// Strohmann im Festschmuck (eine Kachel): Pfahl, Kürbiskopf, Strohhut, Schleife
export function strohmann(S, x, y) {
  S.shadow(x + 2, y + 1, 15, 3.6);
  S.path(`M${f(x - 8)} ${f(y)} Q${f(x - 11)} ${f(y - 8)} ${f(x - 6)} ${f(y - 11)} L${f(x + 6)} ${f(y - 11)} Q${f(x + 11)} ${f(y - 8)} ${f(x + 8)} ${f(y)} Z`, C.hay, { sw: 2 });
  S.path(`M${f(x - 5)} ${f(y - 1)} v-8 M${f(x)} ${f(y - 1)} v-9 M${f(x + 5)} ${f(y - 1)} v-8`, null, { stroke: C.hayD, sw: 1.3 });
  S.path(`M${f(x)} ${f(y - 8)} V${f(y - 44)}`, null, { stroke: INK, sw: 5 }); S.path(`M${f(x)} ${f(y - 8)} V${f(y - 44)}`, null, { stroke: C.timberL, sw: 2.6 });
  S.path(`M${f(x - 21)} ${f(y - 30)} H${f(x + 21)}`, null, { stroke: INK, sw: 5 }); S.path(`M${f(x - 21)} ${f(y - 30)} H${f(x + 21)}`, null, { stroke: C.timberL, sw: 2.6 });
  S.path(`M${f(x - 18)} ${f(y - 32)} L${f(x - 6)} ${f(y - 34)} L${f(x - 5)} ${f(y - 14)} L${f(x + 5)} ${f(y - 14)} L${f(x + 6)} ${f(y - 34)} L${f(x + 18)} ${f(y - 32)} L${f(x + 20)} ${f(y - 24)} L${f(x + 12)} ${f(y - 26)} L${f(x + 6)} ${f(y - 24)} L${f(x + 7)} ${f(y - 10)} L${f(x - 7)} ${f(y - 10)} L${f(x - 6)} ${f(y - 24)} L${f(x - 12)} ${f(y - 26)} L${f(x - 20)} ${f(y - 24)} Z`, C.blue, { sw: 2.2 });
  S.path(`M${f(x - 5)} ${f(y - 22)} h5 v5 h-5z M${f(x + 3)} ${f(y - 16)} h4 v4 h-4z`, C.yellow, { stroke: INK, sw: 1 });
  [[-21, -24], [21, -24]].forEach(([dx, dy]) => S.path(`M${f(x + dx)} ${f(y + dy)} l${dx < 0 ? -3 : 3} 4 M${f(x + dx)} ${f(y + dy)} l${dx < 0 ? 1 : -1} 5 M${f(x + dx)} ${f(y + dy)} l${dx < 0 ? -5 : 5} 0`, null, { stroke: C.hayD, sw: 1.8 }));
  S.ell(x, y - 41, 8.4, 7.4, C.pump, { stroke: INK, sw: 2 });
  S.path(`M${f(x - 5)} ${f(y - 43)} l3 -2 l1 3 Z M${f(x + 5)} ${f(y - 43)} l-3 -2 l-1 3 Z`, INK, { stroke: INK, sw: 0.8 });
  S.path(`M${f(x - 4.4)} ${f(y - 38)} l2 2 l2 -1.4 l2 1.4 l2 -2`, null, { stroke: INK, sw: 1.5 });
  S.ell(x, y - 48.5, 12, 3, C.hay, { stroke: INK, sw: 1.8 }); S.path(`M${f(x - 6)} ${f(y - 49)} Q${f(x)} ${f(y - 58)} ${f(x + 6)} ${f(y - 49)} Z`, C.hay, { stroke: INK, sw: 1.8 }); S.path(`M${f(x - 5.6)} ${f(y - 50)} H${f(x + 5.6)}`, null, { stroke: C.red, sw: 2 });
  S.path(`M${f(x - 3)} ${f(y - 30)} l-4 5 l4 -1 l4 5 l1 -5 Z`, C.red, { sw: 1.2 });
}

// Umgestürzter Heuwagen (eine Kachel): auf der Seite, ein Rad ab, Heu und Kürbisse verstreut
export function heuwagenKaputt(S, x, y) {
  S.shadow(x + 2, y + 2, 24, 4.6);
  // Heu, das herausgequollen ist
  S.path(`M${f(x - 20)} ${f(y)} Q${f(x - 22)} ${f(y - 9)} ${f(x - 10)} ${f(y - 12)} Q${f(x - 4)} ${f(y - 18)} ${f(x + 6)} ${f(y - 12)} Q${f(x + 20)} ${f(y - 12)} ${f(x + 22)} ${f(y - 1)} Q${f(x)} ${f(y + 5)} ${f(x - 20)} ${f(y)} Z`, C.hay, { sw: 2.2 });
  S.path(`M${f(x - 15)} ${f(y - 3)} l6 -4 M${f(x - 4)} ${f(y - 9)} l6 -2 M${f(x + 8)} ${f(y - 4)} l7 -3 M${f(x + 2)} ${f(y - 1)} l6 -2`, null, { stroke: C.hayD, sw: 1.5 });
  // Wagenkasten auf der Seite (Bretter nach oben)
  S.path(`M${f(x - 14)} ${f(y - 26)} L${f(x + 8)} ${f(y - 32)} L${f(x + 12)} ${f(y - 12)} L${f(x - 10)} ${f(y - 8)} Z`, C.timberL, { sw: 2.6 });
  S.path(`M${f(x - 13)} ${f(y - 20)} L${f(x + 10)} ${f(y - 25.5)} M${f(x - 12)} ${f(y - 14)} L${f(x + 11)} ${f(y - 19)}`, null, { stroke: 'rgba(43,26,16,.55)', sw: 1.6 });
  S.path(`M${f(x + 8)} ${f(y - 32)} L${f(x + 12)} ${f(y - 12)}`, null, { stroke: INK, sw: 2.6 });
  // Deichsel
  S.path(`M${f(x - 12)} ${f(y - 18)} L${f(x - 26)} ${f(y - 30)}`, null, { stroke: INK, sw: 4.4 }); S.path(`M${f(x - 12)} ${f(y - 18)} L${f(x - 26)} ${f(y - 30)}`, null, { stroke: C.timberL, sw: 2.2 });
  // Rad nach oben (noch dran, schief)
  S.ell(x + 15, y - 24, 8.4, 11.6, 'none', { stroke: INK, sw: 6.2 }); S.ell(x + 15, y - 24, 8.4, 11.6, 'none', { stroke: C.timberL, sw: 3.4 });
  S.path(`M${f(x + 15)} ${f(y - 35.6)} V${f(y - 12.4)} M${f(x + 6.6)} ${f(y - 24)} H${f(x + 23.4)} M${f(x + 9)} ${f(y - 30)} L${f(x + 21)} ${f(y - 18)} M${f(x + 21)} ${f(y - 30)} L${f(x + 9)} ${f(y - 18)}`, null, { stroke: C.timber, sw: 1.7 });
  // abgebrochenes Rad liegt davor
  S.ell(x - 4, y + 5, 10, 4.4, 'none', { stroke: INK, sw: 5 }); S.ell(x - 4, y + 5, 10, 4.4, 'none', { stroke: C.timberL, sw: 2.6 });
  S.path(`M${f(x - 14)} ${f(y + 5)} H${f(x + 6)} M${f(x - 4)} ${f(y + 0.6)} V${f(y + 9.4)}`, null, { stroke: C.timber, sw: 1.3 });
  kuerbis(S, x - 20, y + 7, 4.4); kuerbis(S, x + 20, y + 6, 3.8); apfel(S, x + 8, y + 9, 2.6); apfel(S, x + 13, y + 8, 2.4);
}

// Marktstand mit Herbststoff, Fuß Mitte (x, y)
export function stand(S, x, y, { w = 54, stripes = [C.pump, C.cloth], wares = 'kuerbis' } = {}) {
  const hw = w / 2, aT = y - 50, aB = y - 38;
  S.shadow(x + 5, y + 1, w * 0.6, 4);
  [x - hw + 3, x + hw - 3].forEach((px) => { S.path(`M${f(px)} ${f(y - 4)} V${f(aT + 2)}`, null, { stroke: INK, sw: 5 }); S.path(`M${f(px)} ${f(y - 4)} V${f(aT + 2)}`, null, { stroke: C.timberL, sw: 2.6 }); });
  S.rect(x - hw + 5, y - 38, w - 10, 20, 1, '#7a4d27', { stroke: null, op: 0.55 });
  S.rect(x - hw, y - 16, w, 14, 2, C.wood, { stroke: INK, sw: 2.6 });
  S.path(`M${f(x - hw + 3)} ${f(y - 9)} H${f(x + hw - 3)}`, null, { stroke: 'rgba(43,26,16,.4)', sw: 1.4 });
  const gx = [-0.65, -0.25, 0.15, 0.55].map((k) => x + k * hw);
  gx.forEach((px, i) => { if (wares === 'kuerbis') kuerbis(S, px, y - 16, i % 2 ? 4 : 5, i % 2 ? '#e8a93a' : C.pump, i % 2 ? '#c08a3c' : C.pumpD); else { apfel(S, px - 2, y - 16, 3.4); apfel(S, px + 3, y - 16, 3.2); apfel(S, px, y - 22, 3.2); } });
  const n = 6, sw = (w + 8) / n, ax0 = x - hw - 4;
  for (let i = 0; i < n; i++) { const xa = ax0 + sw * i, xb = xa + sw; const tx0 = x - (hw - 2) + ((xa - ax0) / (w + 8)) * (w - 4), tx1 = x - (hw - 2) + ((xb - ax0) / (w + 8)) * (w - 4); S.path(`M${f(tx0)} ${f(aT)} L${f(tx1)} ${f(aT)} L${f(xb)} ${f(aB)} Q${f((xa + xb) / 2)} ${f(aB + 6)} ${f(xa)} ${f(aB)} Z`, stripes[i % 2], { sw: 2 }); }
  S.path(`M${f(x - hw - 4)} ${f(aB)} L${f(x - hw + 2)} ${f(aT)} H${f(x + hw - 2)} L${f(x + hw + 4)} ${f(aB)}`, null, { stroke: INK, sw: 2.6 });
}

// Kochstelle: Kessel auf Dreibein, Feuer (animiert), Holz
export function kochstelle(S, x, y) {
  S.shadow(x + 3, y + 1, 18, 4);
  S.ell(x, y, 16, 5.4, '#6a5a48', { stroke: INK, sw: 2 });
  [[-9, -1], [8, 0]].forEach(([dx, dy]) => { S.rect(x + dx - 7, y + dy - 4, 14, 5, 2, C.wood, { stroke: INK, sw: 1.8 }); });
  [-13, 0, 13].forEach((dx) => S.path(`M${f(x + dx * 0.4)} ${f(y - 22)} L${f(x + dx)} ${f(y - 2)}`, null, { stroke: INK, sw: 3 }));
  S.path(`M${f(x - 12)} ${f(y - 21)} Q${f(x - 14)} ${f(y - 8)} ${f(x - 6)} ${f(y - 5)} H${f(x + 6)} Q${f(x + 14)} ${f(y - 8)} ${f(x + 12)} ${f(y - 21)} Z`, '#4a4a52', { sw: 2.4 });
  S.ell(x, y - 21, 12, 3.6, '#6a3a1e', { stroke: INK, sw: 2 });
  S.ell(x - 2, y - 21.4, 9, 2.2, '#e8a93a', { op: 0.9 });
  S.path(`M${f(x - 9)} ${f(y - 16)} Q${f(x - 10)} ${f(y - 11)} ${f(x - 6)} ${f(y - 8)}`, null, { stroke: '#7a7a82', sw: 2, op: 0.8 });
  S.mark('flamme-2', x - 4, y - 3, 'flick'); S.mark('flamme-3', x + 5, y - 3, 'flick', { phase_s: -0.2 });
  S.mark('rauch-faden-2', x + 1, y - 24, 'rise', { phase_s: -2 });
}

// Strohgarbe (Erntegarbe)
export function garbe(S, x, y, s = 1) {
  S.shadow(x + 1, y + 1, 9 * s, 2.4 * s);
  S.path(`M${f(x - 8 * s)} ${f(y)} Q${f(x - 5 * s)} ${f(y - 14 * s)} ${f(x - 1 * s)} ${f(y - 26 * s)} Q${f(x + 5 * s)} ${f(y - 14 * s)} ${f(x + 9 * s)} ${f(y)} Q${f(x)} ${f(y + 3 * s)} ${f(x - 8 * s)} ${f(y)} Z`, C.hay, { sw: 2.2 });
  S.path(`M${f(x - 5 * s)} ${f(y - 2 * s)} Q${f(x - 3 * s)} ${f(y - 12 * s)} ${f(x - 1 * s)} ${f(y - 24 * s)} M${f(x + 4 * s)} ${f(y - 2 * s)} Q${f(x + 2 * s)} ${f(y - 12 * s)} ${f(x)} ${f(y - 22 * s)}`, null, { stroke: C.hayD, sw: 1.3 });
  S.path(`M${f(x - 5.4 * s)} ${f(y - 10 * s)} Q${f(x + 1)} ${f(y - 7 * s)} ${f(x + 6.4 * s)} ${f(y - 10 * s)}`, null, { stroke: C.red, sw: 2.4 * s });
  for (let k = 0; k < 5; k++) S.path(`M${f(x - 1 * s + (k - 2) * 1.2 * s)} ${f(y - 25 * s)} l${f((k - 2) * 1.4 * s)} ${f(-4 * s)}`, null, { stroke: C.hayD, sw: 1.4 });
}

// Zaunstück (Prop zaun, 1 Kachel) und abgebrochene Pfosten
export const zaun = (S, x, y, s = 0.72) => S.add(prop('zaun', x, y, s));
export function zaunKaputt(S, x, y, lean = 14) {
  S.shadow(x, y + 1, 14, 3);
  S.path(`M${f(x - 3)} ${f(y)} L${f(x - 2)} ${f(y - 16)} L${f(x + 3)} ${f(y - 15)} L${f(x + 3)} ${f(y)} Z`, C.timberL, { sw: 2.2 });
  S.path(`M${f(x + 6)} ${f(y + 1)} l${f(lean)} ${f(-2)} l${f(2)} ${f(5)} l${f(-lean)} ${f(2)} Z`, C.timberL, { sw: 2 });
  S.path(`M${f(x - 12)} ${f(y - 4)} l12 3 l-1 4 l-12 -3 Z`, C.timberL, { sw: 1.8 });
}
// Bruchsteinwand-Stück (Trockenmauer), Fuß (x, y), Länge w, Höhe h
export function mauer(S, x, y, w, h = 18, seed = 3) {
  const r = rng(seed);
  S.shadow(x + w / 2 + 4, y + 2, w * 0.56, 4);
  for (let row = 0; row < Math.ceil(h / 9); row++) {
    let px = x + (row % 2 ? 6 : 0) - 8;
    while (px < x + w) { const bw = 11 + r() * 9, by = y - 9 * (row + 1); S.path(`M${f(px + 1)} ${f(by + 9)} Q${f(px)} ${f(by + 3)} ${f(px + 2)} ${f(by + 1)} L${f(px + bw - 2)} ${f(by + 0.4)} Q${f(px + bw + 0.4)} ${f(by + 4)} ${f(px + bw - 1)} ${f(by + 9)} Z`, r() < 0.5 ? C.stoneL : r() < 0.5 ? C.stone : '#a69f94', { sw: 1.8 }); px += bw; }
  }
}
export function stein(S, x, y, s = 1, tone = 0) { S.shadow(x + 1, y + 1, 8 * s, 2 * s); S.path(`M${f(x - 7 * s)} ${f(y)} L${f(x - 6 * s)} ${f(y - 6 * s)} L${f(x - 1 * s)} ${f(y - 9 * s)} L${f(x + 5 * s)} ${f(y - 7 * s)} L${f(x + 8 * s)} ${f(y - 1 * s)} Z`, tone ? C.stone : C.stoneL, { sw: 2 * Math.min(1, s + 0.3) }); S.path(`M${f(x - 5 * s)} ${f(y - 5 * s)} L${f(x - 1 * s)} ${f(y - 8 * s)} L${f(x + 1 * s)} ${f(y - 4 * s)} Z`, '#d6d6dc', { stroke: null, op: 0.8 }); }

// Kürbisbeet-Reihe am unteren Rand (kaputt = zerschlagen)
export function kuerbisReihe(S, x0, x1, y, { seed = 1, kaputt = 0 } = {}) {
  const r = rng(seed);
  for (let x = x0; x <= x1; x += 21 + r() * 5) {
    const broken = x < x0 + (x1 - x0) * kaputt;
    // Ranke und Blätter
    S.path(`M${f(x - 18)} ${f(y - 4)} Q${f(x - 8)} ${f(y - 9 - r() * 3)} ${f(x)} ${f(y - 3)}`, null, { stroke: C.stem, sw: 2.2 });
    [-12, 8].forEach((dx, i) => S.path(`M${f(x + dx)} ${f(y - 4)} q${f(-5)} ${f(-9)} ${f(3 + i * 2)} ${f(-9)} q${f(7)} ${f(1)} ${f(-3)} ${f(9)} Z`, broken ? '#8a8a3a' : C.green, { sw: 1.4 }));
    if (broken) { S.ell(x, y - 2, 9 + r() * 3, 3.6, C.pumpD, { stroke: INK, sw: 1.4, op: 0.95 }); S.ell(x - 1, y - 2.6, 5, 2, C.pump); S.circ(x + 3, y - 3, 1, '#fff2c8'); S.circ(x - 4, y - 2, 0.9, '#fff2c8'); }
    else kuerbis(S, x, y, 6.4 + r() * 3.6, r() < 0.2 ? '#e8a93a' : C.pump, r() < 0.2 ? '#c08a3c' : C.pumpD);
  }
}
