// Steinbauten "aus dem Gelaende": Farben, Kontur (2,6 px, #2b1a10) und Schatten wie die Monumente der Grundkarte.
const INK = '#2b1a10', SH = '#46346e';
const H = '#d9c6ab', HL = '#f4e5c6', HD = '#b09a90', CRD = '#c7ad88';
const f = (n) => Math.round(n * 10) / 10;
const k = (s, d, fill, sw = 2.6) => s.path(d, fill, { stroke: INK, sw, cap: 'round' });
const fl = (s, d, col, op = 1) => s.path(d, col, { stroke: null, nostroke: true, op });
const ln = (s, d, col, sw = 1.8, op = 1) => s.line(d, col, sw, { op });
// flache Steinterrasse: Deckflaeche + Stirnseite mit Fugen; (x,y) = Mitte der Deckflaeche
export function podest(s, x, y, w, t = 20, h = 8) {
  const l = x - w / 2, r = x + w / 2;
  fl(s, `M${f(l + 6)} ${f(y + t / 2 + h - 2)}H${f(r + 14)}L${f(r + 6)} ${f(y - t / 4)}H${f(r - 4)}Z`, SH, .28);
  k(s, `M${f(l)} ${f(y + t / 2 - 3)}V${f(y + t / 2 + h)}H${f(r)}V${f(y + t / 2 - 3)}Z`, HD);
  k(s, `M${f(l + 5)} ${f(y - t / 2)}H${f(r - 3)}L${f(r)} ${f(y + t / 2)}H${f(l)}Z`, H);
  ln(s, `M${f(l + 3)} ${f(y + t / 2 - 2)}H${f(r - 2)}`, HL, 2);
  for (let v = l + 16; v < r - 8; v += 22) ln(s, `M${f(v)} ${f(y + t / 2 + 1)}v${f(h - 2)}`, '#7a5f66', 1.5);
}
// Quaderhaus: Flachdach mit Gesims, Bogentuer mit Vorhang, warmes Fenster; (x,y) = Fusspunkt Mitte
export function steinhaus(s, x, y, w, h, tuch = '#9c2c4c') {
  const l = x - w / 2, r = x + w / 2, t = y - h;
  fl(s, `M${f(r)} ${f(y)}L${f(r + 18)} ${f(y - 4)}L${f(r + 14)} ${f(t + 14)}L${f(r)} ${f(t)}Z`, SH, .3);
  k(s, `M${f(l)} ${f(y)}V${f(t)}H${f(r)}V${f(y)}Z`, H);
  fl(s, `M${f(x + w * .18)} ${f(t + 2)}H${f(r - 1.5)}V${f(y - 1.5)}H${f(x + w * .18)}Z`, HD, .75);
  for (let i = 1; i < 4; i++) { const yy = t + (h * i) / 4; ln(s, `M${f(l + 2)} ${f(yy)}H${f(r - 2)}`, '#917868', 1.4, .6); for (let v = l + 8 + (i % 2) * 7; v < r - 4; v += 16) ln(s, `M${f(v)} ${f(yy)}v${f(h / 4 - 2)}`, '#917868', 1.4, .5); }
  k(s, `M${f(l - 4)} ${f(t + 2)}V${f(t - 6)}H${f(r + 4)}V${f(t + 2)}Z`, HL);
  k(s, `M${f(l - 1)} ${f(t - 6)}V${f(t - 11)}H${f(r + 1)}V${f(t - 6)}Z`, CRD, 2.2);
  const dx = l + w * .14, dw = w * .28;
  k(s, `M${f(dx)} ${f(y)}V${f(y - h * .42)}Q${f(dx + dw / 2)} ${f(y - h * .72)} ${f(dx + dw)} ${f(y - h * .42)}V${f(y)}Z`, '#3a1622', 2.2);
  fl(s, `M${f(dx + 1.5)} ${f(y - h * .44)}Q${f(dx + dw / 2)} ${f(y - h * .66)} ${f(dx + dw * .6)} ${f(y - h * .5)}Q${f(dx + dw * .2)} ${f(y - h * .3)} ${f(dx + 1.5)} ${f(y - h * .08)}Z`, tuch);
  const wx = x + w * .14, wy = y - h * .66;
  k(s, `M${f(wx)} ${f(wy)}h10v11h-10Z`, '#ffcf6a', 2);
  ln(s, `M${f(wx - 2)} ${f(wy + 13)}h14`, '#7a5f66', 2.6);
}
export function matte(s, x, y, col, w = 20) {
  k(s, `M${f(x - w / 2 + 3)} ${f(y - 4)}H${f(x + w / 2 + 2)}L${f(x + w / 2 - 2)} ${f(y + 4)}H${f(x - w / 2 - 2)}Z`, col, 1.6);
  ln(s, `M${f(x - w / 2 + 3)} ${f(y)}H${f(x + w / 2 - 2)}`, '#f6e8cd', 1.3, .8);
}
// Steinplatten-Gang: liegt flach, unregelmaessig wie der Fels darunter
export function gang(s, x0, x1, y, seed = 5, a = .8) {
  let q = seed; const R = () => ((q = (q * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let x = x0; x < x1;) { const w = 14 + R() * 30, dy = R() * 8 - 4; s.path(`M${f(x + 5)} ${f(y - 5 + dy)}L${f(x + w - 3)} ${f(y - 6 + dy)}L${f(x + w + 1)} ${f(y + dy)}L${f(x + w - 5)} ${f(y + 6 + dy)}L${f(x + 3)} ${f(y + 5 + dy)}L${f(x)} ${f(y - 1 + dy)}Z`, R() < .5 ? '#e4cba9' : '#cbb094', { stroke: '#8a6a66', sw: 1.3, op: a }); x += w + 2 + R() * 14; }
}
// Steinmast mit Kugel (Sonnensegel und Laternen haengen daran)
export function mast(s, x, y, h) {
  fl(s, `M${f(x + 3)} ${f(y)}L${f(x + 26)} ${f(y - 8)}L${f(x + 24)} ${f(y - 14)}L${f(x)} ${f(y - 6)}Z`, SH, .3);
  k(s, `M${f(x - 5)} ${f(y)}L${f(x - 3)} ${f(y - h)}H${f(x + 3)}L${f(x + 5)} ${f(y)}Z`, H, 2.4);
  k(s, `M${f(x - 8)} ${f(y + 3)}V${f(y - 5)}H${f(x + 8)}V${f(y + 3)}Z`, CRD, 2.2);
  s.circ(x, y - h - 5, 5.5, '#f2c14e', { stroke: INK, sw: 2.2 });
}
// durchhaengendes Sonnensegel mit Zackensaum zwischen zwei Masten
export function segeltuch(s, x0, y0, x1, y1, col, streif = '#f6e8cd') {
  const n = 8, pt = (i, d) => { const u = i / n; return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + Math.sin(Math.PI * u) * 14 + d]; };
  for (let i = 0; i < n; i++) { const a = pt(i, 0), b = pt(i + 1, 0), c = pt(i + 1, 13), e = pt(i, 13); k(s, `M${a.map(f)}L${b.map(f)}L${c.map(f)}Q${f((c[0] + e[0]) / 2)} ${f((c[1] + e[1]) / 2 + 7)} ${e.map(f)}Z`.replace(/,/g, ' '), i % 2 ? streif : col, 1.8); }
}
// Wasser: aus dem Fels, in steingefasster Rinne, gedeckt (Petrol wie die Quelle)
export function rinne(s, d, w = 9) {
  ln(s, d, INK, w + 9); ln(s, d, CRD, w + 5); ln(s, d, '#8a6e78', w + 1); ln(s, d, '#3f6a70', w - 1); ln(s, d, '#4f9a9a', w * .5); ln(s, d, '#a9dcd0', 1.6, .7);
}
export function quellfels(s, x, y) {
  k(s, `M${x - 70} ${y - 14}L${x - 52} ${y - 40}L${x - 26} ${y - 56}L${x + 6} ${y - 52}L${x + 12} ${y - 30}L${x - 30} ${y - 8}Z`, HD);
  fl(s, `M${x - 52} ${y - 37}L${x - 26} ${y - 53}L${x + 2} ${y - 50}L${x - 22} ${y - 38}Z`, H);
  fl(s, `M${x + 10} ${y + 6}L${x + 46} ${y - 2}L${x + 30} ${y - 24}L${x + 12} ${y - 20}Z`, SH, .28);
  k(s, `M${x - 40} ${y + 6}L${x - 34} ${y - 28}L${x - 16} ${y - 44}L${x + 8} ${y - 40}L${x + 26} ${y - 22}L${x + 30} ${y + 6}Q${x} ${y + 12} ${x - 40} ${y + 6}Z`, HD);
  fl(s, `M${x - 33} ${y - 26}L${x - 16} ${y - 42}L${x + 6} ${y - 38}L${x - 8} ${y - 26}Z`, H);
  k(s, `M${x - 14} ${y + 4}V${y - 14}Q${x} ${y - 32} ${x + 14} ${y - 14}V${y + 4}Z`, H, 2.4);
  k(s, `M${x - 8} ${y + 4}V${y - 11}Q${x} ${y - 22} ${x + 8} ${y - 11}V${y + 4}Z`, '#27494f', 1.8);
  s.circ(x, y - 27, 4, '#f2c14e', { stroke: INK, sw: 1.8 });
  ln(s, `M${x} ${y - 14}Q${x + 2} ${y - 4} ${x} ${y + 6}`, '#a9dcd0', 4); ln(s, `M${x - 1} ${y - 12}V${y + 2}`, '#e4fff6', 1.4);
}
export function trog(s, x, y, w = 44) {
  fl(s, `M${x - w / 2 + 8} ${y + 16}H${x + w / 2 + 12}L${x + w / 2 + 4} ${y}H${x - w / 2}Z`, SH, .28);
  k(s, `M${x - w / 2} ${y - 8}H${x + w / 2}V${y + 10}H${x - w / 2}Z`, H);
  k(s, `M${x - w / 2 + 5} ${y - 4}H${x + w / 2 - 5}V${y + 3}H${x - w / 2 + 5}Z`, '#3f6a70', 1.8);
  ln(s, `M${x - 10} ${y - 1}h12`, '#a9dcd0', 1.6);
}
// Theatermasken-Gestell (neu)
export function masken(s, x, y) {
  fl(s, `M${x - 20} ${y + 1}H${x + 34}L${x + 28} ${y - 6}H${x - 20}Z`, SH, .28);
  ln(s, `M${x - 24} ${y}V${y - 36}M${x + 24} ${y}V${y - 36}M${x - 27} ${y - 33}H${x + 27}`, INK, 5.6); ln(s, `M${x - 24} ${y}V${y - 36}M${x + 24} ${y}V${y - 36}M${x - 27} ${y - 33}H${x + 27}`, '#a4672f', 2.4);
  [[-14, '#f4e5c6', 1], [0, '#cc5c32', -1], [14, '#f4e5c6', -1]].forEach(([dx, c, m]) => {
    const X = x + dx, Y = y - 29;
    k(s, `M${X - 6} ${Y}Q${X} ${Y - 3} ${X + 6} ${Y}Q${X + 7} ${Y + 12} ${X} ${Y + 15}Q${X - 7} ${Y + 12} ${X - 6} ${Y}Z`, c, 1.8);
    ln(s, `M${X - 3.6} ${Y + 4}h2.4M${X + 1.2} ${Y + 4}h2.4M${X - 3} ${Y + 10}q3 ${m * 3} 6 0`, INK, 1.6);
  });
}
