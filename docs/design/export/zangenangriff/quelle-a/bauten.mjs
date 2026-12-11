import { C, INK, f, wimpel, lampion, kuerbis, halo, pool, mast, ballen, fass } from './lib.mjs';

export const WALLS = { creme: [C.cream, C.creamD], honig: ['#ecc66e', '#c9a04a'], lehm: ['#d9a77a', '#b3825a'], rose: ['#e6b7a0', '#c58f78'], salbei: ['#c3cf9c', '#97a672'] };
export const ROOFS = { rost: ['#b6502f', '#8a3a22', '#d9744a'], braun: ['#8a5a2b', '#64401e', '#b0804a'], moos: ['#6f7f3a', '#4f5c28', '#93a458'], stroh: ['#d9b25a', '#b08a3a', '#ecd078'] };
const SHUT = [C.red, C.green, C.blue, '#d9892a'];

// Fachwerkhaus, Fuß (x, y) Mitte unten, w Breite, H Wandhöhe, R Dachhöhe
export function haus(S, o, rnd = Math.random) {
  const { x, y, w, H, R, wall = WALLS.creme, roof = ROOFS.rost, stroh = false, floors = 1, door = true, wreath = true, smoke = false, lean = 0, lit = 1, bunting = false, shut = 0, kuerb = 0 } = o;
  const xl = x - w / 2, xr = x + w / 2, yt = y - H, ex = 7, ay = yt - R, ax = x + lean, lx = xl - ex, rx = xr + ex, ey = yt + 3;
  S.shadow(x + 7, y + 1, w * 0.62, 5);
  // Schornstein (hinter dem Dach)
  const cx = x + w * 0.26, cw = 10, ctop = yt - R * 0.7 - 10;
  S.rect(cx - cw / 2, ctop, cw, R * 0.45 + 10, 1.5, '#9a5a3a', { stroke: INK, sw: 2.3 });
  S.rect(cx - cw / 2 - 1.5, ctop - 2.4, cw + 3, 4, 1, '#7a4a30', { stroke: INK, sw: 1.8 });
  if (smoke) S.mark('rauch-faden', cx, ctop - 5, 'rise', { phase_s: -(rnd() * 6) });
  // Wand
  S.path(`M${f(xl)} ${f(y)} Q${f(xl - 1.2)} ${f(y - H / 2)} ${f(xl + 0.5)} ${f(yt)} L${f(xr - 0.5)} ${f(yt)} Q${f(xr + 1.2)} ${f(y - H / 2)} ${f(xr)} ${f(y)} Z`, wall[0], { sw: 3 });
  S.path(`M${f(x + w * 0.22)} ${f(y - 1.5)} L${f(xr - 1.6)} ${f(y - 1.5)} Q${f(xr + 0.2)} ${f(y - H / 2)} ${f(xr - 1)} ${f(yt + 1)} L${f(x + w * 0.22)} ${f(yt + 1)} Z`, wall[1], { stroke: null, op: 0.7 });
  S.rect(xl + 1, y - 4.5, w - 2, 3.5, 0, 'rgba(60,34,12,.3)', { stroke: null });
  // Fachwerk: Pfosten, Riegel, Streben
  const fh = H / floors; let b = '';
  const posts = Math.max(2, Math.round(w / 30));
  for (let k = 0; k <= posts; k++) { const px = xl + 2.5 + (w - 5) * k / posts; b += `M${f(px)} ${f(y - 2)} V${f(yt + 1)}`; }
  for (let k = 1; k < floors; k++) b += `M${f(xl + 1)} ${f(y - fh * k)} H${f(xr - 1)}`;
  b += `M${f(xl + 1)} ${f(yt + 4)} H${f(xr - 1)}`;
  for (let k = 0; k < posts; k += 2) { const a = xl + 2.5 + (w - 5) * k / posts, c = xl + 2.5 + (w - 5) * (k + 1) / posts; b += `M${f(a)} ${f(y - 2)} L${f(c)} ${f(y - fh * 0.5)} M${f(c)} ${f(yt + 4)} L${f(a)} ${f(y - fh * 0.5)}`; }
  S.path(b, null, { stroke: C.timber, sw: 2.7, cap: 'butt' });
  // Fenster, Tür
  const winW = 12, winH = Math.min(15, fh * 0.4), cols = Math.max(1, Math.round(w / 32));
  for (let fl = 0; fl < floors; fl++) {
    const fy = y - fh * fl;
    for (let c = 0; c < cols; c++) {
      const cx2 = xl + w * (c + 0.5) / cols;
      if (fl === 0 && door && c === Math.floor(cols / 2) && cols % 2 === 1) {
        const dw = 15, dh = Math.min(27, fh * 0.64);
        S.path(`M${f(cx2 - dw / 2)} ${f(y)} V${f(y - dh + 6)} Q${f(cx2 - dw / 2)} ${f(y - dh)} ${f(cx2)} ${f(y - dh)} Q${f(cx2 + dw / 2)} ${f(y - dh)} ${f(cx2 + dw / 2)} ${f(y - dh + 6)} V${f(y)} Z`, C.timberL, { sw: 2.5 });
        S.path(`M${f(cx2)} ${f(y - dh)} V${f(y)}`, null, { stroke: 'rgba(43,26,16,.5)', sw: 1.3 }); S.circ(cx2 + 3.8, y - dh * 0.42, 1.3, C.light);
        if (wreath) erntekranz(S, cx2, y - dh - 5, 0.62);
        if (kuerb) { kuerbis(S, cx2 - dw / 2 - 5, y + 1, 4.6); }
        continue;
      }
      const isLit = rnd() < lit, wy = fy - fh * 0.5 - winH / 2, wx = cx2 - winW / 2;
      if (shut) { const sc = SHUT[Math.floor(rnd() * SHUT.length)]; S.rect(wx - 5, wy - 0.5, 4.4, winH + 1, 1, sc, { stroke: INK, sw: 1.5 }); S.rect(wx + winW + 0.6, wy - 0.5, 4.4, winH + 1, 1, sc, { stroke: INK, sw: 1.5 }); }
      S.rect(wx, wy, winW, winH, 2, isLit ? C.light : '#7a6a58', { stroke: INK, sw: 2.2 });
      if (isLit) S.rect(wx + 1.2, wy + winH * 0.55, winW - 2.4, winH * 0.45 - 1.2, 1, '#ff9f2e', { op: 0.55, stroke: null });
      S.path(`M${f(cx2)} ${f(wy + 1)} V${f(wy + winH - 1)} M${f(wx + 1)} ${f(wy + winH * 0.45)} H${f(wx + winW - 1)}`, null, { stroke: INK, sw: 1.3, cap: 'butt' });
      S.rect(wx - 1.5, wy + winH, winW + 3, 2.6, 1, C.timberL, { stroke: INK, sw: 1.2 });
      if (isLit && w > 60) S.circ(cx2, wy + winH / 2, 12, C.glow, { op: 0.14 });
    }
  }
  // Dach
  const rows = Math.max(2, Math.floor(R / 9));
  S.path(`M${f(lx)} ${f(ey)} Q${f((lx + ax) / 2 - 3)} ${f((ey + ay) / 2 - 2)} ${f(ax)} ${f(ay)} Q${f((rx + ax) / 2 + 3)} ${f((ey + ay) / 2 - 2)} ${f(rx)} ${f(ey)} Q${f(x)} ${f(ey + 5)} ${f(lx)} ${f(ey)} Z`, roof[0], { sw: 3 });
  S.path(`M${f(ax)} ${f(ay + 1)} Q${f((rx + ax) / 2 + 2)} ${f((ey + ay) / 2 - 1)} ${f(rx - 1.5)} ${f(ey - 0.5)} Q${f(x + 4)} ${f(ey + 3)} ${f(ax)} ${f(ey + 2)} Z`, roof[1], { stroke: null });
  let rt = '';
  for (let k = 1; k <= rows; k++) { const t = k / (rows + 1), y0 = ay + (ey - ay) * t, hw = (w / 2 + ex) * t * 0.92; rt += `M${f(ax - hw + 2)} ${f(y0)} Q${f(ax - hw / 2)} ${f(y0 + 3.4)} ${f(ax)} ${f(y0 + 0.4)} Q${f(ax + hw / 2)} ${f(y0 + 3.4)} ${f(ax + hw - 2)} ${f(y0)}`; }
  S.path(rt, null, { stroke: stroh ? C.thatchD : 'rgba(43,26,16,.38)', sw: 1.3 });
  S.path(`M${f(ax)} ${f(ay + 2)} Q${f(ax - (ax - lx) * 0.45)} ${f(ay + (ey - ay) * 0.5)} ${f(lx + 6)} ${f(ey - 1)}`, null, { stroke: roof[2], sw: 2.2, op: 0.85 });
  if (stroh) { let z = `M${f(lx)} ${f(ey)}`; for (let px = lx; px < rx; px += 5) z += `l2.5 3.6 l2.5 -3.6`; S.path(z, roof[0], { stroke: INK, sw: 1.4 }); }
  if (bunting) wimpel(S, [[lx + 4, ey + 4], [x, ey + 6], [rx - 4, ey + 4]], { sag: 3, gap: 12, size: 4.2 });
  return { lx, rx, ey, ax, ay, xl, xr, y, yt };
}

// Erntekranz: Ring aus Ähren und Laub mit Schleife, Mitte (x, y)
export function erntekranz(S, x, y, s = 1) {
  const r = 6.4 * s;
  S.ell(x, y, r * 1.12, r, 'none', { stroke: INK, sw: 6.4 * s });
  S.ell(x, y, r * 1.12, r, 'none', { stroke: C.hay, sw: 4.2 * s });
  for (let i = 0; i < 9; i++) { const a = i * 0.7; const px = x + Math.cos(a) * r * 1.12, py = y + Math.sin(a) * r; S.circ(px, py, 1.5 * s, i % 3 === 0 ? C.leafR : i % 3 === 1 ? C.leafO : C.hayD, { stroke: INK, sw: 0.8 }); }
  S.path(`M${f(x - 1.2 * s)} ${f(y + r + 2.6 * s)} L${f(x - 4.4 * s)} ${f(y + r + 8 * s)} L${f(x)} ${f(y + r + 6.4 * s)} L${f(x + 4.4 * s)} ${f(y + r + 8 * s)} L${f(x + 1.2 * s)} ${f(y + r + 2.6 * s)} Z`, C.red, { sw: 1.2 });
  S.circ(x, y + r + 2.6 * s, 1.9 * s, C.red, { stroke: INK, sw: 1 });
}

// Torturm des Dorfs: das Ziel. Tür (offen, warmes Licht innen) bei (x, y); Weg endet an der Tür
export function torturm(S, x, y) {
  const w = 60, H = 56, R = 46, xl = x - w / 2, xr = x + w / 2, yt = y - H;
  S.shadow(x + 8, y + 2, 44, 5);
  // Steinsockel + Fachwerk-Obergeschoss
  S.path(`M${f(xl - 1)} ${f(y)} Q${f(xl - 2)} ${f(y - H * 0.4)} ${f(xl)} ${f(y - H * 0.5)} L${f(xr)} ${f(y - H * 0.5)} Q${f(xr + 2)} ${f(y - H * 0.4)} ${f(xr + 1)} ${f(y)} Z`, '#c7b79a', { sw: 3 });
  S.path(`M${f(x + 8)} ${f(y - 1.5)} L${f(xr + 0.5)} ${f(y - 1.5)} Q${f(xr + 1.5)} ${f(y - H * 0.4)} ${f(xr)} ${f(y - H * 0.5 + 1)} L${f(x + 8)} ${f(y - H * 0.5 + 1)} Z`, '#9d8d72', { stroke: null, op: 0.75 });
  S.path(`M${f(xl + 3)} ${f(y - 14)} H${f(x - 12)} M${f(x + 12)} ${f(y - 14)} H${f(xr - 3)} M${f(xl + 3)} ${f(y - 24)} H${f(xr - 3)} M${f(xl + 12)} ${f(y - 14)} V${f(y - 24)} M${f(xr - 12)} ${f(y - 14)} V${f(y - 24)}`, null, { stroke: 'rgba(43,26,16,.5)', sw: 1.5 });
  S.path(`M${f(xl - 3)} ${f(y - H * 0.5)} L${f(xl + 1)} ${f(yt)} L${f(xr - 1)} ${f(yt)} L${f(xr + 3)} ${f(y - H * 0.5)} Z`, C.cream, { sw: 3 });
  S.path(`M${f(x + 8)} ${f(y - H * 0.5)} L${f(xr + 3)} ${f(y - H * 0.5)} L${f(xr - 1)} ${f(yt)} L${f(x + 8)} ${f(yt)} Z`, C.creamD, { stroke: null, op: 0.7 });
  S.path(`M${f(xl + 3)} ${f(yt + 1)} V${f(y - H * 0.5 - 1)} M${f(x)} ${f(yt + 1)} V${f(y - H * 0.5 - 1)} M${f(xr - 3)} ${f(yt + 1)} V${f(y - H * 0.5 - 1)} M${f(xl)} ${f(yt + 6)} H${f(xr)} M${f(xl + 3)} ${f(yt + 6)} L${f(x)} ${f(y - H * 0.5 - 1)}`, null, { stroke: C.timber, sw: 2.6, cap: 'butt' });
  // Tür: großer Torbogen, offen, Licht innen
  const dw = 30, dh = 31;
  S.path(`M${f(x - dw / 2 - 3)} ${f(y)} V${f(y - dh + 8)} Q${f(x - dw / 2 - 3)} ${f(y - dh - 3)} ${f(x)} ${f(y - dh - 3)} Q${f(x + dw / 2 + 3)} ${f(y - dh - 3)} ${f(x + dw / 2 + 3)} ${f(y - dh + 8)} V${f(y)} Z`, '#a99a80', { sw: 2.8 });
  S.path(`M${f(x - dw / 2)} ${f(y)} V${f(y - dh + 8)} Q${f(x - dw / 2)} ${f(y - dh)} ${f(x)} ${f(y - dh)} Q${f(x + dw / 2)} ${f(y - dh)} ${f(x + dw / 2)} ${f(y - dh + 8)} V${f(y)} Z`, '#5a3a22', { sw: 1.6 });
  S.path(`M${f(x - dw / 2 + 3)} ${f(y)} V${f(y - dh + 9)} Q${f(x - dw / 2 + 3)} ${f(y - dh + 3)} ${f(x)} ${f(y - dh + 3)} Q${f(x + dw / 2 - 3)} ${f(y - dh + 3)} ${f(x + dw / 2 - 3)} ${f(y - dh + 9)} V${f(y)} Z`, '#ffb347', { stroke: null, op: 0.9 });
  S.ell(x, y - 6, 8, 6, C.light, { op: 0.8 });
  S.path(`M${f(x - dw / 2 + 4)} ${f(y - 2)} H${f(x + dw / 2 - 4)}`, null, { stroke: INK, sw: 1.4, op: 0.5 });
  // Dach, Wetterfahne
  const lx = xl - 7, rx = xr + 7, ey = yt + 3, ax = x + 2, ay = yt - R;
  S.path(`M${f(lx)} ${f(ey)} Q${f(x - 13)} ${f(ey - R * 0.55)} ${f(ax)} ${f(ay)} Q${f(x + 14)} ${f(ey - R * 0.55)} ${f(rx)} ${f(ey)} Q${f(x)} ${f(ey + 5)} ${f(lx)} ${f(ey)} Z`, C.roofR, { sw: 3 });
  S.path(`M${f(ax)} ${f(ay + 1)} Q${f(x + 14)} ${f(ey - R * 0.55)} ${f(rx - 1.5)} ${f(ey - 0.5)} Q${f(x + 4)} ${f(ey + 3)} ${f(ax)} ${f(ey + 2)} Z`, C.roofRD, { stroke: null });
  let rt = ''; for (let k = 1; k <= 4; k++) { const t = k / 5, y0 = ay + (ey - ay) * t, hw = (w / 2 + 7) * t * 0.9; rt += `M${f(ax - hw + 2)} ${f(y0)} Q${f(ax)} ${f(y0 + 3.6)} ${f(ax + hw - 2)} ${f(y0)}`; }
  S.path(rt, null, { stroke: 'rgba(43,26,16,.38)', sw: 1.3 });
  S.path(`M${f(ax)} ${f(ay - 1)} V${f(ay - 15)}`, null, { stroke: INK, sw: 2.6 }); S.circ(ax, ay - 16, 3.2, C.yellow, { stroke: INK, sw: 1.6 });
  S.mark('fahne-2', ax + 1, ay - 13, 'wave');
  // großer Erntekranz über dem Tor
  erntekranz(S, x, yt + 20, 1.05);
  // Lampions am Torbogen
  lampion(S, x - dw / 2 - 8, y - dh + 6, 0.8); lampion(S, x + dw / 2 + 8, y - dh + 6, 0.8);
  wimpel(S, [[lx + 2, ey + 3], [x, ey + 7], [rx - 2, ey + 3]], { sag: 4, gap: 11, size: 4.4 });
}

// Windmühle: Turm mit Haube, Nabe bei (x, y - h); Flügel sind eine eigene animierte Figur (muehle-fluegel, Klasse spin)
export function muehle(S, x, y, h = 110) {
  S.shadow(x + 10, y + 1, 42, 5);
  const wb = 40, wt = 26;
  S.path(`M${f(x - wb / 2)} ${f(y)} Q${f(x - wb / 2 + 2)} ${f(y - h * 0.5)} ${f(x - wt / 2)} ${f(y - h)} L${f(x + wt / 2)} ${f(y - h)} Q${f(x + wb / 2 - 2)} ${f(y - h * 0.5)} ${f(x + wb / 2)} ${f(y)} Z`, C.cream, { sw: 3 });
  S.path(`M${f(x + 5)} ${f(y - 1.5)} L${f(x + wb / 2 - 0.5)} ${f(y - 1.5)} Q${f(x + wb / 2 - 2)} ${f(y - h * 0.5)} ${f(x + wt / 2 - 0.5)} ${f(y - h + 1)} L${f(x + 5)} ${f(y - h + 1)} Z`, C.creamD, { stroke: null, op: 0.75 });
  for (let k = 1; k <= 4; k++) { const yy = y - h * k / 5, hw = wb / 2 - (wb - wt) / 2 * (k / 5); S.path(`M${f(x - hw + 1)} ${f(yy)} Q${f(x)} ${f(yy + 3)} ${f(x + hw - 1)} ${f(yy)}`, null, { stroke: 'rgba(43,26,16,.3)', sw: 1.3 }); }
  S.path(`M${f(x - 9)} ${f(y)} V${f(y - 14)} Q${f(x - 9)} ${f(y - 22)} ${f(x)} ${f(y - 22)} Q${f(x + 9)} ${f(y - 22)} ${f(x + 9)} ${f(y - 14)} V${f(y)} Z`, C.timberL, { sw: 2.5 });
  S.rect(x - 4.6, y - h * 0.5, 9.2, 12, 2, C.light, { stroke: INK, sw: 2 });
  S.path(`M${f(x - 18)} ${f(y - h)} Q${f(x - 12)} ${f(y - h - 26)} ${f(x + 3)} ${f(y - h - 32)} Q${f(x + 15)} ${f(y - h - 24)} ${f(x + 18)} ${f(y - h)} Q${f(x)} ${f(y - h + 5)} ${f(x - 18)} ${f(y - h)} Z`, C.roofR, { sw: 3 });
  S.path(`M${f(x + 3)} ${f(y - h - 31)} Q${f(x + 15)} ${f(y - h - 24)} ${f(x + 17)} ${f(y - h - 0.5)} Q${f(x + 8)} ${f(y - h + 3)} ${f(x + 2)} ${f(y - h + 2)} Z`, C.roofRD, { stroke: null });
  S.circ(x + 1, y - h + 6, 4, C.woodD, { stroke: INK, sw: 2 });
  S.mark('muehle-fluegel', x + 1, y - h + 6, 'spin');
}

// Scheune mit offenem Tor und Heu, Fuß Mitte (x, y)
export function scheune(S, x, y, w = 120, H = 50, R = 40) {
  const xl = x - w / 2, xr = x + w / 2, yt = y - H, lx = xl - 8, rx = xr + 8, ey = yt + 3, ay = yt - R;
  S.shadow(x + 10, y + 1, w * 0.6, 5);
  S.path(`M${f(xl)} ${f(y)} L${f(xl + 0.5)} ${f(yt)} L${f(xr - 0.5)} ${f(yt)} L${f(xr)} ${f(y)} Z`, '#b5603a', { sw: 3 });
  S.path(`M${f(x + w * 0.24)} ${f(y - 1.5)} L${f(xr - 1.6)} ${f(y - 1.5)} L${f(xr - 1)} ${f(yt + 1)} L${f(x + w * 0.24)} ${f(yt + 1)} Z`, '#8f4328', { stroke: null, op: 0.7 });
  let br = ''; for (let px = xl + 8; px < xr - 4; px += 8) br += `M${f(px)} ${f(y - 2)} V${f(yt + 2)}`;
  S.path(br, null, { stroke: 'rgba(43,26,16,.28)', sw: 1.4, cap: 'butt' });
  // Tor: offen, Heu innen
  const dw = 40, dh = 36;
  S.rect(x - dw / 2 - 3, y - dh - 3, dw + 6, dh + 3, 2, C.cream, { stroke: INK, sw: 2.6 });
  S.rect(x - dw / 2, y - dh, dw, dh, 1, '#5a3a22', { stroke: INK, sw: 1.6 });
  S.path(`M${f(x - dw / 2 + 1)} ${f(y - 1)} V${f(y - dh * 0.55)} Q${f(x - 8)} ${f(y - dh * 0.72)} ${f(x)} ${f(y - dh * 0.6)} Q${f(x + 10)} ${f(y - dh * 0.74)} ${f(x + dw / 2 - 1)} ${f(y - dh * 0.5)} V${f(y - 1)} Z`, C.hay, { stroke: null });
  S.path(`M${f(x - dw / 2 + 3)} ${f(y - 8)} l6 -4 M${f(x + 2)} ${f(y - 14)} l7 -3 M${f(x - 10)} ${f(y - 4)} l8 -3`, null, { stroke: C.hayD, sw: 1.5 });
  S.path(`M${f(x - dw / 2 - 3)} ${f(y - dh - 3)} L${f(x + dw / 2 + 3)} ${f(y)} M${f(x + dw / 2 + 3)} ${f(y - dh - 3)} L${f(x - dw / 2 - 3)} ${f(y)}`, null, { stroke: C.cream, sw: 3.2 });
  S.path(`M${f(x - dw / 2 - 3)} ${f(y - dh - 3)} L${f(x + dw / 2 + 3)} ${f(y)} M${f(x + dw / 2 + 3)} ${f(y - dh - 3)} L${f(x - dw / 2 - 3)} ${f(y)}`, null, { stroke: INK, sw: 0.9, op: 0.6 });
  // Dach
  S.path(`M${f(lx)} ${f(ey)} Q${f(x - w * 0.3)} ${f(ey - R * 0.7)} ${f(x)} ${f(ay)} Q${f(x + w * 0.3)} ${f(ey - R * 0.7)} ${f(rx)} ${f(ey)} Q${f(x)} ${f(ey + 5)} ${f(lx)} ${f(ey)} Z`, C.roofR, { sw: 3 });
  S.path(`M${f(x)} ${f(ay + 1)} Q${f(x + w * 0.3)} ${f(ey - R * 0.7)} ${f(rx - 1.5)} ${f(ey - 0.5)} Q${f(x + 4)} ${f(ey + 3)} ${f(x)} ${f(ey + 2)} Z`, C.roofRD, { stroke: null });
  let rt = ''; for (let k = 1; k <= 5; k++) { const t = k / 6, y0 = ay + (ey - ay) * t, hw = (w / 2 + 8) * t * 0.92; rt += `M${f(x - hw + 2)} ${f(y0)} Q${f(x)} ${f(y0 + 3.6)} ${f(x + hw - 2)} ${f(y0)}`; }
  S.path(rt, null, { stroke: 'rgba(43,26,16,.36)', sw: 1.3 });
  // Heuluke im Giebel
  S.rect(x - 8, yt - 20, 16, 14, 2, '#5a3a22', { stroke: INK, sw: 2 }); S.path(`M${f(x - 7)} ${f(yt - 7)} Q${f(x)} ${f(yt - 13)} ${f(x + 7)} ${f(yt - 7)} Z`, C.hay, { stroke: null });
  S.path(`M${f(x)} ${f(ay - 1)} V${f(ay - 10)}`, null, { stroke: INK, sw: 2.6 });
}
