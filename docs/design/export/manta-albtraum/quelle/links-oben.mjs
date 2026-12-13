// Manta Bay, Normal und Albtraum: Fahrerlager links oben (flach, Bauplätze bleiben). Entwurfs-px (Kachel 57, Feld ab 0,0).
// Zelt (tent), Transporter (truck), Wagen (car), Figuren (crew, fan) 1:1 aus Stand 25c9f00 / heutigem painted-manta*.js; Matte neu.
const ink = '#193542', dark = '#112b39', cream = '#fff8dc', white = '#fffef1', coral = '#f04931', gold = '#ffbd36', mint = '#4de6cb';
export const LAGER = {
  // HOCH (nur Kacheln x<=3, y<=3: vorgeschlagene neue Hindernisse)
  tents: [[114, 172, 4, gold, 1.55], [194, 170, -5, '#125489', 1.28]],
  truck: [116, 98, -4, 1],
  flags: [[64, 222, coral], [222, 122, mint]],
  // FLACH (Bauplätze bleiben)
  pad: [126, 292, 58], car: [126, 292, -24],
  rugs: [[52, 262, 62, coral], [212, 262, -38, '#2886b9'], [296, 232, 76, gold], [258, 310, -8, coral]],
  fans: [[56, 236], [212, 236], [236, 282], [318, 252], [282, 300], [246, 150], [62, 316], [196, 326]],
  crew: [[84, 318, 40, coral], [176, 270, 220, mint], [262, 196, -90, coral], [300, 188, 120, mint], [66, 134, 200, gold]],
  tyres: [[270, 172], [316, 208], [44, 296]],
  mat: [288, 188],
};
const n = (v) => Math.round(v * 100) / 100;
const g = (x, y, r = 0, k = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(k)})">`;
const p = (d, f = 'none', s = 'none', w = 1, o = 1, t = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" opacity="${o}" ${t}/>`;
const line = (d, s, w = 1, o = 1, t = '') => p(d, 'none', s, w, o, `stroke-linecap="round" stroke-linejoin="round" ${t}`);
const rect = (x, y, w, h, f, r = 0, s = 'none', sw = 1, o = 1) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" opacity="${o}"/>`;
const el = (x, y, w, h, f, s = 'none', sw = 1, o = 1) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w)}" ry="${n(h)}" fill="${f}" stroke="${s}" stroke-width="${sw}" opacity="${o}"/>`;
export const tent = (x, y, r, col, k = 1) => g(x, y, r, k)
  + p('M-22 -14L34 -8L40 30L-18 32Z', dark, 'none', 1, 0.28)
  + p('M-27 -25Q0 -18 27 -25Q20 0 27 25Q0 18 -27 25Q-20 0 -27 -25Z', col, ink, 2.6)
  + p('M-27 -25Q0 -18 27 -25L0 -3Z', cream, 'none', 1, 0.82)
  + p('M-27 -25Q-20 0 -27 25L0 -3Z', cream, 'none', 1, 0.45)
  + p('M27 -25Q20 0 27 25L0 -3Z', ink, 'none', 1, 0.2)
  + line('M-27 -25L0 -3L27 -25M-27 25L0 -3L27 25', ink, 1.2, 0.55)
  + line('M0 -3V-22', ink, 2.6) + p('M0 -22L14 -18L0 -13Z', gold, ink, 1.4) + '</g>';
export const truck = (x, y, r, col, c2) => {
  let s = g(x, y, r) + rect(-42, -9, 96, 32, dark, 4, 'none', 1, 0.3);
  for (const xx of [-40, -24, 6, 33]) for (const yy of [-18, 12]) s += rect(xx, yy, 13, 6, '#191a23', 2);
  s += rect(-46, -15, 70, 30, col, 2, ink, 2.4) + rect(-42, -11, 62, 22, 'url(#mb-pearl)', 1, ink, 1.2) + line('M-30 -11V11M-14 -11V11M2 -11V11', '#8bb4b6', 1.6)
    + `<use href="#mb-ray" transform="translate(-11 0) rotate(90) scale(0.14)"/>`
    + rect(27, -13, 20, 26, col, 5, ink, 2.4) + rect(37, -10, 6, 20, 'url(#mb-glass)', 2, ink, 1.4) + rect(29, -8, 6, 16, c2, 1, ink, 1);
  return s + '</g>';
};
const car = (x, y, r, col, c2, num, k = 1) => {
  let s = g(x, y, r, k) + rect(-30, -9, 59, 23, '#112334', 6, 'none', 1, 0.49);
  for (const sign of [-1, 1]) {
    s += `<g transform="scale(1 ${sign})">` + p('M-25 3L-15 12L-7 3M5 3L17 11L23 2', ink, dark, 1.8);
    for (const [xx, ww] of [[-23, 12], [12, 11]]) s += rect(xx, 7, ww, 7, '#191a23', 2, '#0e1117');
    s += '</g>';
  }
  s += rect(-29, -13, 7, 26, col, 1, dark, 1.6)
    + p('M-23 -3L-13 -4Q-7 -10 3 -9L10 -7L12 -3L26 -2V2L12 3L10 7L3 9Q-7 10 -13 4L-23 3Z', col, dark, 1.5)
    + p('M-14 -3Q-6 -9 7 -8L1 -5ZM-14 3Q-6 9 7 8L1 5Z', c2)
    + p('M23 -11L29 -12L31 -9L29 -3V3L31 9L29 12L23 11L26 3V-3Z', col, dark, 1.3)
    + el(3, 0, 7, 4.7, dark) + el(2, 0, 3.8, 3.6, c2, ink)
    + `<text x="-11" y="2.4" font-family="Arial, sans-serif" font-weight="900" font-size="7" text-anchor="middle" fill="${white}">${num}</text>`;
  return s + '</g>';
};
const crew = (x, y, r, col) => g(x, y, r) + el(2, 3, 6, 6, ink, 'none', 1, 0.5) + rect(-6, -3, 12, 8, col, 3, ink, 1.4)
  + el(-5, -3, 2, 2.6, dark) + el(5, -3, 2, 2.6, dark) + el(0, 0, 4.4, 4, col, ink, 1.4) + '</g>';
const fan = (x, y, col, skin) => el(x + 2, y + 3, 6, 5, ink, 'none', 1, 0.35) + el(x, y, 5, 5, col, ink, 1.4) + el(x, y - 2, 3, 3, skin, ink, 1);
const tyre = (x, y) => `<use href="#mb-tyre" transform="translate(${x} ${y}) scale(0.62)"/>`;

const towel = (x, y, r, col) => g(x, y, r) + rect(-8, -14, 16, 28, col, 3, ink, 1.6) + line('M-8 -6H8M-8 6H8', cream, 2.4) + el(0, -5, 4, 4, '#be7b4e', ink, 1.2) + '</g>';
const flag = (x, y, col) => g(x, y) + el(2, 1, 5, 3, ink, 'none', 1, 0.35) + line('M0 0V-34', ink, 4) + line('M0 0V-34', cream, 1.6)
  + p('M1 -34Q10 -38 17 -32Q22 -30 27 -32L24 -20Q16 -17 11 -21Q6 -23 1 -20Z', col, ink, 1.8) + '</g>';
const bunting = (x0, y0, x1, y1) => {
  let s = line(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 18} ${x1} ${y1}`, ink, 1.6, 0.8);
  for (let i = 1; i < 8; i++) { const t = i / 8, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + 36 * t * (1 - t); s += p(`M${n(x - 5)} ${n(y)}h10l-5 10Z`, [coral, gold, mint, white][i % 4], ink, 1); }
  return s;
};

export function lagerSvg() {
  const [px, py, pr] = LAGER.pad, [mx, my] = LAGER.mat;
  let s = '<g id="manta-lager">';
  // Festboden unter den Zelten und Werkzeugmatte: flach
  s += p('M58 128Q146 110 232 126Q246 176 230 226Q146 244 62 228Q46 178 58 128Z', '#d9c08c', '#9a8a58', 2.2, 0.9);
  for (let y = 146; y < 228; y += 20) s += line(`M62 ${y}Q146 ${y - 8} 230 ${y}`, '#b59a66', 1.2, 0.5);
  s += rect(mx - 36, my - 26, 72, 52, '#8f857c', 6, ink, 2) + rect(mx - 30, my - 20, 60, 40, 'none', 3, cream, 2, 0.8);
  // Läufer vom Festboden zum Vorführ-Rund
  s += p(`M112 228H140L142 ${py - pr + 6}H110Z`, coral, ink, 1.8) + line(`M116 230V${py - pr + 4}M136 230V${py - pr + 4}`, gold, 1.8);
  // Vorführ-Rund des Siegerwagens
  s += el(px, py, pr, pr * 0.9, '#c9b489', ink, 2.4) + el(px, py, pr - 8, (pr - 8) * 0.9, '#8f857c', cream, 2.5);
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832; s += line(`M${n(px + Math.cos(a) * (pr - 7))} ${n(py + Math.sin(a) * (pr - 7) * 0.9)}L${n(px + Math.cos(a) * (pr - 1))} ${n(py + Math.sin(a) * (pr - 1) * 0.9)}`, i % 2 ? coral : white, 5, 0.95); }
  s += `<use href="#mb-ray" transform="translate(${px} ${py + 2}) rotate(${LAGER.car[2] + 90}) scale(0.66)" opacity="0.35"/>` + car(...LAGER.car, coral, gold, 1, 1.25);
  for (const t of LAGER.rugs) s += towel(...t);
  // Werkzeug und Reifen auf der Matte
  for (const [x, y] of LAGER.tyres) for (const [dx, dy] of [[-7, -3], [7, -2], [0, 6]]) s += tyre(x + dx, y + dy);
  s += rect(mx - 22, my - 8, 20, 12, coral, 2, ink, 1.6) + line(`M${mx + 4} ${my + 6}l20 -12M${mx + 8} ${my + 12}l20 -12`, ink, 3);
  // Hohe Teile (Hindernisse): Transporter, zwei Pagodenzelte, Wimpelkette, Fahnen
  const [tx, ty, tr, tk] = LAGER.truck;
  s += `<g transform="translate(${tx} ${ty}) scale(${tk}) translate(${-tx} ${-ty})">${truck(tx, ty, tr, coral, mint)}</g>`;
  for (const t of LAGER.tents) s += tent(...t);
  s += bunting(114, 138, 194, 141) + bunting(62, 188, 114, 138);
  for (const f of LAGER.flags) s += flag(...f);
  LAGER.crew.forEach(([x, y, r, c]) => { s += crew(x, y, r, c); });
  LAGER.fans.forEach(([x, y], i) => { s += fan(x, y, [coral, gold, mint][i % 3], ['#fbc194', '#be7b4e', '#5b3730'][i % 3]); });
  return s + '</g>';
}
// Nur für die Einzeldatei: die Verläufe und Formen, die im Spiel schon in den Szene-Defs stehen
export const LAGER_DEFS = '<defs><linearGradient id="mb-pearl" x2=".28" y2="1"><stop offset="0" stop-color="#fffff6"/><stop offset=".33" stop-color="#fffce3"/><stop offset=".67" stop-color="#d5e6db"/><stop offset="1" stop-color="#8bb4b6"/></linearGradient>'
  + '<linearGradient id="mb-glass" x2="1" y2="0"><stop offset="0" stop-color="#184055"/><stop offset=".25" stop-color="#208698"/><stop offset=".5" stop-color="#80dad3"/><stop offset=".75" stop-color="#165574"/><stop offset="1" stop-color="#11394f"/></linearGradient>'
  + '<g id="mb-tyre"><ellipse cx="2" cy="3" rx="10" ry="9" fill="#362f29" opacity="0.54"/><ellipse cx="0" cy="0" rx="9" ry="8" fill="#292930" stroke="#171b23" stroke-width="2"/><ellipse cx="0" cy="0" rx="6.6" ry="6" fill="#343441" stroke="#ffbd36" stroke-width="1.2"/><ellipse cx="0" cy="0" rx="4" ry="3.8" fill="#090e18"/></g>'
  + '<g id="mb-ray"><path d="M-6 -10Q-14 -24 -15 -10C-15 -28 -30 -4 -68 -8C-50 -1 -45 15 -26 16Q-10 18 -3 25Q0 37 -9 55Q3 39 2 25Q11 17 26 16C42 16 53 -2 68 -8C30 -4 15 -28 15 -10Q14 -24 6 -10L0 -11Z" fill="#173a4e"/></g></defs>';
