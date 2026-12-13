// Manta Bay, Bucht am Meer: Inselkontur, Brücken über das Wasser, Küstenleben. Reine Zeichenfunktionen im
// Koordinatensystem von mantaScene (Entwurfs-px, Kachel 57, Feld 0..1140 x 0..798). Nichts davon liegt auf Strecke oder Boxengasse.
const ink = '#193542', dark = '#112b39', cream = '#fff8dc', white = '#fffef1';
const coral = '#f04931', gold = '#ffbd36', mint = '#4de6cb';

// Insel (Entwurfs-px, Uhrzeigersinn). Straße und Box liegen ganz auf Land; die beiden Landzungen laufen weit über jeden
// Bildrand hinaus (Start links, Ziel oben). Manta Bay = offenes Meer im Südwesten, dazu Buchten im Norden, Süden, Osten.
export const ISLE = [
  // Nordufer der West-Landzunge
  [-3000, 392], [-520, 400], [-390, 386], [-270, 410], [-170, 392], [-96, 404],
  // Westküste nach Norden
  [-48, 360], [-72, 290], [-30, 228], [-52, 168], [-20, 108], [-48, 40], [-22, -28],
  // Nordwest-Bucht
  [36, -36], [66, -4], [76, 40], [128, 68], [168, 76], [214, 70], [262, 54], [272, 30], [280, 0], [312, -30],
  // Nordküste mit kleiner Bucht
  [420, -20], [516, -52], [600, -44], [662, -36], [690, -2], [744, 12], [792, -4], [806, -30], [860, -34],
  // Ziel-Landzunge nach Norden
  [908, -66], [920, -150], [896, -300], [912, -3000], [1088, -3000], [1092, -300], [1076, -150], [1100, -60],
  // Ostküste
  [1158, -16], [1172, 56], [1152, 118], [1208, 162], [1246, 224], [1230, 330], [1244, 440], [1206, 502], [1152, 540],
  [1160, 606], [1184, 648], [1176, 676], [1152, 704], [1146, 740], [1150, 790], [1140, 846],
  // Südküste mit Bucht
  [1044, 884], [960, 852], [886, 882], [806, 858], [764, 830], [760, 794], [708, 780], [646, 788], [586, 780], [564, 802], [560, 836], [526, 862], [492, 866],
  // Ostufer der Manta Bay
  [466, 824], [456, 764], [452, 712], [414, 686], [404, 650], [360, 637], [240, 640], [120, 636], [20, 640],
  // Südufer der West-Landzunge
  [-60, 668], [-140, 650], [-240, 678], [-340, 652], [-520, 672], [-3000, 664],
];
export function smoothPath(pts) {
  const at = (i) => pts[(i + pts.length) % pts.length];
  const r = (v) => Math.round(v * 10) / 10;
  let d = `M${at(0)[0]} ${at(0)[1]}`;
  for (let i = 0; i < pts.length; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    // Catmull-Rom; Griffe begrenzt, damit die langen Landzungen nicht ausbeulen
    const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 3;
    const h = (a, b) => { const dx = (b[0] - a[0]) / 6, dy = (b[1] - a[1]) / 6, l = Math.hypot(dx, dy); const k = l > len ? len / l : 1; return [dx * k, dy * k]; };
    const h1 = h(p0, p2), h2 = h(p1, p3);
    d += `C${r(p1[0] + h1[0])} ${r(p1[1] + h1[1])} ${r(p2[0] - h2[0])} ${r(p2[1] - h2[1])} ${p2[0]} ${p2[1]}`;
  }
  return d + 'Z';
}
export const COAST = smoothPath(ISLE);

// Alle Bewegungswerte an einer Stelle (Entwurfs-px, Sekunden). bob/drift/ring/flag wie COAST_MOTION (Küstenwache).
// Ruhelage = Anfangswert; prefers-reduced-motion: alles steht in der Ruhelage.
export const MANTA_MOTION = {
  bob: { dur: 2.6, dy: 3.2, rot: 1.4 },            // Boote, Bojen, Fähre: heben und leicht rollen
  sway: { dur: 3.6, rot: 2.8 },                    // Palmenkronen im Wind, Drehpunkt Stammfuß
  flag: { dur: 1.2, sx: 0.8 },                     // Fahnen: Breite 1 -> 0.8 -> 1, Drehpunkt Mast
  drift: { dur: 9, dx: 18, dy: -6 },               // Fischschwärme, Schildkröten, Wellenstriche
  glide: { dur: 16, dx: -46, dy: 16, rot: 6 },     // Manta-Schatten ziehen
  ring: { dur: 2.4, scale: [0.9, 1.1] },           // Wasserringe um Sprungstellen und Pfeiler
  leap: { dur: 9, dy: -30, show: 0.22 },           // springender Manta: 2 s sichtbar, 7 s abgetaucht
  jump: { dur: 5, dx: 26, dy: -16, rot: 22, show: 0.34 }, // Delfine: Bogen, dann weg
  orbit: { dur: 8, r: 14 },                        // Möwen kreisen
  hop: { dur: 0.9, dy: -3.5 },                     // einzelne Zuschauer hüpfen
  float: { dur: 16, dx: -44, dy: 10 },             // Zeppelin samt Schatten
  rotor: { dur: 0.7 },                             // Helikopter am Boden, Rotor dreht (Vierteldrehung je 0.7 s)
  surf: { dur: 6, dash: 120 },                     // Schaumstriche wandern die Küste entlang
  swell: { dur: 3.2, width: [26, 46], alpha: [0.08, 0.3] }, // Brandung atmet
};
const P = (v) => v.join(';');
function smil(kind, M) {
  const m = M[kind], d = `dur="${m.dur}s" repeatCount="indefinite"`;
  const tr = (type, values, keys = '') => `<animateTransform attributeName="transform" type="${type}" values="${values}" ${keys ? `keyTimes="${keys}" ` : ''}additive="sum" ${d}/>`;
  const op = (values, keys) => `<animate attributeName="opacity" values="${values}" keyTimes="${keys}" ${d}/>`;
  switch (kind) {
    case 'bob': return tr('translate', P(['0 0', `0 ${-m.dy}`, '0 0', `0 ${m.dy}`, '0 0'])) + tr('rotate', P([0, m.rot, 0, -m.rot, 0]));
    case 'sway': return tr('rotate', P([0, m.rot, 0, -m.rot * 0.5, 0]));
    case 'flag': return tr('scale', P(['1 1', `${m.sx} 1`, '1 1']));
    case 'drift': return tr('translate', P(['0 0', `${m.dx} ${m.dy}`, '0 0']));
    case 'glide': return tr('translate', P(['0 0', `${m.dx} ${m.dy}`, '0 0'])) + tr('rotate', P([0, m.rot, 0]));
    case 'float': return tr('translate', P(['0 0', `${m.dx} ${m.dy}`, '0 0']));
    case 'ring': return tr('scale', P([1, m.scale[1], 1, m.scale[0], 1]));
    case 'orbit': return tr('translate', P(['0 0', `${m.r} ${-m.r}`, `${2 * m.r} 0`, `${m.r} ${m.r}`, '0 0']));
    case 'hop': return tr('translate', P(['0 0', `0 ${m.dy}`, '0 0']));
    case 'leap': return tr('translate', P(['0 0', `0 ${m.dy}`, '0 8', '0 8', '0 0']), '0;0.11;0.22;0.9;1') + op('1;1;0;0;1', `0;${m.show * 0.8};${m.show};0.93;1`);
    case 'jump': return tr('translate', P(['0 0', `${m.dx / 2} ${m.dy}`, `${m.dx} 6`, '-8 6', '0 0']), '0;0.17;0.34;0.9;1') + tr('rotate', P([0, 0, m.rot, -m.rot, 0]), '0;0.17;0.34;0.9;1') + op('1;1;0;0;1', `0;0.27;${m.show};0.92;1`);
    case 'rotor': return tr('rotate', P([0, 90]));
    default: return '';
  }
}

export function bayKit(h, motion = false) {
  const { add, p, line, rect, el, g, end, use, url, n, u, ri, pick, split, cut } = h;
  const M = MANTA_MOTION;
  let count = 0;
  // Bewegliche Gruppe mit Drehpunkt (x, y). Ohne motion nur markiert (data-mb), mit motion mit SMIL (Vorschau).
  const anim = (kind, x, y, draw) => {
    const phase = n((count++ * 0.77) % M[kind].dur);
    const from = split ? cut.mark() : 0;
    add(`<g transform="translate(${n(x)} ${n(y)})"><g class="mb-anim" data-mb="${kind}" data-x="${n(x)}" data-y="${n(y)}" data-phase="${phase}">`);
    if (motion) add(smil(kind, M).replace(/dur="/g, `begin="-${phase}s" dur="`));
    add(`<g transform="translate(${n(-x)} ${n(-y)})">`);
    draw();
    add('</g></g></g>');
    if (split) split.sprites.push({ kind, x, y, phase, svg: cut.take(from), below: false });
  };

  // ---------- Formen ----------
  const defs = () => {
    add('<g id="mb-dolphin">');
    p('M-34 3Q-18 -15 8 -13Q24 -11 30 -4Q36 -3 42 0Q43 4 38 4L31 4Q16 13 -8 9Q-22 8 -32 7Q-40 14 -50 15Q-44 8 -43 4Q-46 -1 -50 -8Q-40 -5 -34 3Z', '#78b2cc', ink, 2.4);
    p('M-4 -13Q0 -27 14 -28Q9 -20 12 -12Z', '#5b93ae', ink, 2);
    p('M-24 6Q0 13 30 2Q14 12 -8 9Z', '#e8f6f2');
    p('M-22 -4Q-4 -12 18 -9', 'none', '#a9d0da', 3, 1);
    el(23, -4, 1.8, 1.8, dark);
    add('</g><g id="mb-turtle">');
    for (const [x, y, r] of [[13, -15, -35], [13, 15, 35], [-15, -12, 35], [-15, 12, -35]]) el(x, y, r && Math.abs(x) > 14 ? 8 : 12, 5, '#7fb37a', ink, 1.6);
    el(24, 0, 8, 6.5, '#8fc184', ink, 1.8);
    el(0, 0, 19, 15, '#6c7f3f', ink, 2.4);
    p('M-8 -8L6 -9L12 0L6 9L-8 8L-13 0Z', '#98a853', '#4b5c2e', 1.6);
    line('M-8 -8L-12 -12M6 -9L9 -13M12 0H18M6 9L9 13M-8 8L-12 12M-13 0H-18', '#4b5c2e', 1.4);
    add('</g><g id="mb-fish">');
    p('M9 0Q0 -6 -7 -1L-13 -5V5L-7 1Q0 6 9 0Z', '#0d4f66');
    add('</g>');
  };

  // ---------- Wasser: Schelf, Riff, Schaum ----------
  const shelf = (d, k = 1) => {
    for (const [col, w, o] of [['#6dffdc', 150, 0.09], ['#6dffdc', 96, 0.13], ['#60ffe8', 66, 0.25], ['#bcffe3', 46, 0.42], ['#ffffe9', 32, 0.55], ['#379e9f', 23, 0.45], ['#e6ffff', 16, 0.92], ['#dfad68', 8, 1]]) line(d, col, n(w * k), o);
  };
  const foam = (d) => {
    const s = M.surf, w = M.swell;
    add(`<path d="${d}" fill="none" stroke="${white}" stroke-width="${w.width[0]}" opacity="${w.alpha[0]}" data-mb="swell">${motion ? `<animate attributeName="stroke-width" values="${w.width[0]};${w.width[1]};${w.width[0]}" dur="${w.dur}s" repeatCount="indefinite"/><animate attributeName="opacity" values="${w.alpha[0]};${w.alpha[1]};${w.alpha[0]}" dur="${w.dur}s" repeatCount="indefinite"/>` : ''}</path>`);
    if (split) return;
    add(`<path d="${d}" fill="none" stroke="${white}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="53 6 3 8 24 11 2 2 9 2" opacity="0.95" data-mb="surf">${motion ? `<animate attributeName="stroke-dashoffset" values="0;-${s.dash}" dur="${s.dur}s" repeatCount="indefinite"/>` : ''}</path>`);
  };
  const reef = (x, y, k = 1) => {
    el(x, y, 62 * k, 30 * k, '#08495e', 'none', 1, 0.3);
    for (let i = 0; i < 16; i++) {
      const cx = x + u(-46, 46) * k, cy = y + u(-20, 20) * k, r = u(5, 12) * k;
      const col = pick(['#c2786c', '#b59a5c', '#7d6c9c', '#3f9478', '#3f9478', '#2c7f86']);
      p(`M${n(cx - r)} ${n(cy)}q${n(-r * 0.1)} ${n(-r * 0.8)} ${n(r * 0.7)} ${n(-r * 0.6)}q${n(r * 0.4)} ${n(-r * 0.5)} ${n(r * 0.8)} 0q${n(r * 0.7)} ${n(r * 0.2)} ${n(r * 0.4)} ${n(r * 0.8)}q${n(-r * 0.2)} ${n(r * 0.6)} ${n(-r)} ${n(r * 0.4)}q${n(-r * 0.8)} ${n(r * 0.1)} ${n(-r * 0.9)} ${n(-r * 0.6)}Z`, col, '#0c4150', 1.2, 0.55);
      if (i % 3 === 0) el(cx - r * 0.2, cy - r * 0.25, r * 0.3, r * 0.2, '#ffeccc', 'none', 1, 0.35);
    }
    el(x, y, 58 * k, 28 * k, '#12a9a6', 'none', 1, 0.2);
  };
  const swell = (x, y, k = 1, r = -12) => {
    g(x, y, r, k);
    line('M-46 0Q-30 -9 -12 -1Q4 6 22 -3', '#dafff4', 3, 0.5);
    line('M-14 14Q0 7 14 13Q26 18 42 10', '#dafff4', 2.4, 0.34);
    end();
  };
  const ripple = (x, y, k = 1) => {
    add(`<ellipse cx="${x}" cy="${y}" rx="${34 * k}" ry="${20 * k}" fill="none" stroke="#e8fbff" stroke-width="3" stroke-dasharray="22 14 6 18" opacity="0.7"/>`);
    add(`<ellipse cx="${x}" cy="${y}" rx="${50 * k}" ry="${30 * k}" fill="none" stroke="#e8fbff" stroke-width="2" stroke-dasharray="14 34" opacity="0.4"/>`);
  };

  // ---------- Tiere ----------
  const dolphin = (x, y, r, k = 1) => {
    ripple(x - 34 * k, y + 16 * k, 0.6 * k);
    el(x + 8, y + 26 * k, 30 * k, 7 * k, dark, 'none', 1, 0.25);
    use('dolphin', x, y, r, k);
    for (const [dx, dy] of [[-48, 4], [-42, 20], [-56, 16], [-34, 26]]) el(x + dx * k, y + dy * k, 3 * k, 3 * k, white, 'none', 1, 0.9);
  };
  const turtle = (x, y, r, k = 1) => {
    el(x, y, 30 * k, 21 * k, '#7ff0d0', 'none', 1, 0.18);
    use('turtle', x, y, r, k, 0.92);
  };
  const school = (x, y, r, count = 9) => {
    g(x, y, r);
    for (let i = 0; i < count; i++) use('fish', u(-38, 38), u(-18, 18), ri(-8, 9), n(u(0.7, 1.05)), 0.6);
    end();
  };
  const gull = (x, y, r = 0, k = 1) => {
    g(x, y, r, k);
    line('M-14 4Q-7 -7 0 1Q7 -7 14 4', ink, 6);
    line('M-14 4Q-7 -7 0 1Q7 -7 14 4', white, 3);
    end();
  };
  // Springender Manta (Wahrzeichen der Bucht): Körper über dem Wasser, Schatten versetzt, Spritzkranz
  const leap = (x, y, r, k) => {
    el(x + 18 * k, y + 56 * k, 54 * k, 18 * k, dark, 'none', 1, 0.3);
    anim('ring', x, y + 40 * k, () => {
      ripple(x, y + 40 * k, 1.5 * k);
      for (let i = 0; i < 18; i++) { const a = (i / 18) * 6.283; el(x + Math.cos(a) * u(46, 66) * k, y + 40 * k + Math.sin(a) * u(18, 28) * k, u(2, 5) * k, u(2, 5) * k, white, '#8fd6d8', 1); }
    });
    anim('leap', x, y, () => {
      g(x, y, r, k);
      p('M-6 -10Q-14 -24 -15 -10C-15 -28 -30 -4 -68 -8C-50 -1 -45 15 -26 16Q-10 18 -3 25Q0 37 -9 55Q3 39 2 25Q11 17 26 16C42 16 53 -2 68 -8C30 -4 15 -28 15 -10Q14 -24 6 -10L0 -11Z', '#173a4e', '#eafcf6', 6);
      p('M-6 -10Q-14 -24 -15 -10C-15 -28 -30 -4 -68 -8C-50 -1 -45 15 -26 16Q-10 18 -3 25Q0 37 -9 55Q3 39 2 25Q11 17 26 16C42 16 53 -2 68 -8C30 -4 15 -28 15 -10Q14 -24 6 -10L0 -11Z', '#173a4e', ink, 2.5);
      p('M-12 -9Q-22 -7 -40 -7Q-24 0 -5 -3ZM12 -9Q22 -7 40 -7Q24 0 5 -3Z', cream);
      p('M-44 1Q-22 11 -5 14M44 1Q22 11 5 14', 'none', '#3f7488', 3, 1);
      for (const s of [-1, 1]) el(s * 11, -11, 2.2, 2.2, cream);
      end();
    });
  };

  // ---------- Pflanzen, Menschen, Strand ----------
  const umbrella = (x, y, col, k = 1) => {
    g(x, y, u(-20, 20), k);
    el(7, 9, 19, 15, ink, 'none', 1, 0.3);
    el(0, 0, 19, 19, cream, ink, 2);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, b = a + Math.PI / 4; p(`M0 0L${n(19 * Math.cos(a))} ${n(19 * Math.sin(a))}A19 19 0 0 1 ${n(19 * Math.cos(b))} ${n(19 * Math.sin(b))}Z`, col); }
    el(0, 0, 3, 3, white, ink, 1.4);
    end();
  };
  const towel = (x, y, r, col) => {
    g(x, y, r);
    rect(-8, -14, 16, 28, col, 3, ink, 1.6);
    line('M-8 -6H8M-8 6H8', cream, 2.4);
    el(0, -5, 4, 4, '#be7b4e', ink, 1.2);
    end();
  };
  const fan = (x, y, col) => {
    el(x + 2, y + 3, 6, 5, ink, 'none', 1, 0.35);
    el(x, y, 5, 5, col, ink, 1.4);
    el(x, y - 2, 3, 3, pick(['#fbc194', '#be7b4e', '#5b3730']), ink, 1);
  };
  const flag = (x, y, col, k = 1) => {
    g(x, y, 0, k);
    el(2, 1, 5, 3, ink, 'none', 1, 0.35);
    line('M0 0V-34', ink, 4); line('M0 0V-34', cream, 1.6);
    p('M1 -34Q10 -38 17 -32Q22 -30 27 -32L24 -20Q16 -17 11 -21Q6 -23 1 -20Z', col, ink, 1.8);
    end();
  };
  const bunting = (x0, y0, x1, y1) => {
    line(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 18} ${x1} ${y1}`, ink, 1.6, 0.8);
    for (let i = 1; i < 8; i++) { const t = i / 8, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + 36 * t * (1 - t); p(`M${n(x - 5)} ${n(y)}h10l-5 10Z`, [coral, gold, mint, white][i % 4], ink, 1); }
  };

  // ---------- Bauten am Wasser ----------
  // Steg aus Planken von (x0,y0) nach (x1,y1), mit Pfählen
  const jetty = (x0, y0, x1, y1, w = 20) => {
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), ang = Math.atan2(dy, dx) * 180 / Math.PI;
    g(x0, y0, ang);
    rect(4, -w / 2 + 9, len, w, dark, 3, 'none', 1, 0.3);
    for (let x = 6; x < len; x += 40) for (const s of [-1, 1]) el(x, s * (w / 2 + 2), 4, 4, '#7a5533', ink, 1.6);
    rect(0, -w / 2, len, w, '#c99a62', 3, ink, 2.4);
    for (let x = 8; x < len - 3; x += 9) line(`M${x} ${n(-w / 2 + 2)}V${n(w / 2 - 2)}`, '#7a5533', 1.3, 0.75);
    line(`M3 ${n(-w / 2 + 3)}H${n(len - 3)}`, cream, 1.6, 0.55);
    end();
  };
  const yacht = (x, y, r, k, col) => {
    g(x, y, r, k);
    el(7, 10, 17, 44, dark, 'none', 1, 0.3);
    p('M0 -46Q18 -24 16 8L13 36Q0 42 -13 36L-16 8Q-18 -24 0 -46Z', url('boat'), ink, 2.2);
    p('M0 -34Q11 -18 10 4L-10 4Q-11 -18 0 -34Z', '#e2c08a', '#8a6a45', 1.4);
    rect(-9, 0, 18, 24, url('pearl'), 6, ink, 1.8);
    rect(-7, 3, 14, 7, url('glass'), 3, ink, 1.2);
    line('M-14 30H14', col, 5);
    line('M0 -40V-10', ink, 1.6);
    end();
  };
  const speedboat = (x, y, r, k, col) => {
    g(x, y, r, k);
    p('M-10 18Q-16 60 -44 100Q-12 80 0 36Q12 80 44 100Q16 60 10 18Z', '#c9fff2', 'none', 1, 0.55);
    line('M-3 36Q-5 70 -2 112M5 40Q10 66 8 94', white, 3, 0.7, 'stroke-dasharray="14 8 3 9"');
    el(5, 7, 13, 28, dark, 'none', 1, 0.3);
    p('M0 -32Q15 -12 12 22Q0 27 -12 22Q-15 -12 0 -32Z', col, ink, 2.2);
    p('M0 -24Q6 -10 5 4L-5 4Q-6 -10 0 -24Z', white);
    rect(-7, 4, 14, 9, url('glass'), 3, ink, 1.4);
    fan(0, 17, gold);
    end();
  };
  // Leuchtturm auf Felsinsel (rot-weiß, ohne Lichtkegel: Tag)
  const lighthouse = (x, y, k = 1) => {
    g(x, y, 0, k);
    p('M-8 6L78 40Q84 56 68 58L-18 22Z', dark, 'none', 1, 0.26);
    el(0, 14, 35, 17, url('stone'), ink, 2.4);
    el(0, 10, 29, 13, '#cbbb9d', ink, 1.6);
    p('M-20 8L-12 -72H12L20 8Q0 16 -20 8Z', url('ivory'), ink, 2.6);
    p('M-18.6 -7L-16.6 -28Q0 -22 16.6 -28L18.6 -7Q0 0 -18.6 -7ZM-14.8 -49L-13 -68Q0 -64 13 -68L14.8 -49Q0 -44 -14.8 -49Z', coral);
    p('M4 -70H12L20 8Q14 11 9 12Z', '#193542', 'none', 1, 0.18);
    rect(-5, -4, 10, 14, ink, 4);
    rect(-17, -78, 34, 8, ink, 2);
    rect(-11, -96, 22, 18, url('glass'), 2, ink, 2.2);
    rect(-5, -93, 9, 13, '#ffe58a', 2);
    p('M-16 -96Q-12 -112 0 -115Q12 -112 16 -96Z', url('roof'), ink, 2.4);
    line('M0 -115V-125', ink, 2.4); el(0, -126, 3, 3, gold, ink, 1.4);
    end();
  };
  // Fähre mit zwei Ersatzwagen (Anlieferung zum Rennwochenende)
  const barge = (x, y, r, car) => {
    g(x, y, r);
    p('M78 -26Q120 -34 156 -54Q138 -14 90 -4L90 4Q138 14 156 54Q120 34 78 26Z', '#c9fff2', 'none', 1, 0.45);
    rect(-76, -26, 160, 66, dark, 20, 'none', 1, 0.28);
    p('M-92 0Q-80 -34 -52 -34H70Q82 -34 82 -22V22Q82 34 70 34H-52Q-80 34 -92 0Z', url('wing'), ink, 3);
    rect(-52, -26, 100, 52, url('tarmac'), 4, ink, 2);
    line('M-48 0H44', cream, 2, 0.8, 'stroke-dasharray="8 7"');
    rect(52, -20, 24, 40, url('pearl'), 6, ink, 2.2);
    rect(56, -14, 8, 28, url('glass'), 3, ink, 1.4);
    car(-22, -13, 180, coral, gold, 7, 0.72);
    car(8, 13, 180, '#125489', mint, 4, 0.72);
    fan(-70, -10, gold); fan(-68, 12, mint);
    end();
  };
  // Manta-Zeppelin über der Bucht (Fernsehbild), Schatten weit versetzt = Höhe
  const blimp = (x, y, r, k) => {
    anim('float', x, y, () => {
      g(x + 44 * k, y + 96 * k, r, k); el(0, 0, 74, 28, dark, 'none', 1, 0.2); end();
      g(x, y, r, k);
      p('M-56 -8L-92 -44Q-98 -24 -80 -6ZM-56 8L-92 44Q-98 24 -80 6Z', url('roof'), ink, 2.6);
      p('M-82 0Q-72 -42 0 -42Q70 -40 86 0Q70 40 0 42Q-72 42 -82 0Z', url('pearl'), ink, 3);
      p('M-46 -36Q-34 0 -46 36Q-34 40 -22 41Q-10 0 -22 -41Q-34 -40 -46 -36ZM34 -40Q46 0 34 40Q46 38 56 34Q68 0 56 -34Q46 -38 34 -40Z', url('roof'), '#8f3840', 1.6);
      p('M82 -12Q92 0 82 12Q86 0 82 -12Z', ink, ink, 2);
      line('M-80 0H-60', ink, 3);
      use('ray', 6, 0, 90, 0.42);
      el(56, -10, 14, 5, white, 'none', 1, 0.75);
      end();
    });
  };
  const sandbar = (x, y, rx, ry) => {
    el(x, y, rx + 46, ry + 36, '#6dffdc', 'none', 1, 0.16);
    el(x, y, rx + 24, ry + 18, '#bcffe3', 'none', 1, 0.4);
    const d = `M${x - rx} ${y}C${x - rx} ${y - ry * 0.9} ${x - rx * 0.3} ${y - ry * 1.15} ${x + rx * 0.2} ${y - ry * 0.85}C${x + rx * 0.9} ${y - ry * 0.7} ${x + rx * 1.1} ${y - ry * 0.1} ${x + rx * 0.85} ${y + ry * 0.45}C${x + rx * 0.5} ${y + ry * 1.1} ${x - rx * 0.2} ${y + ry * 0.8} ${x - rx * 0.6} ${y + ry * 0.8}C${x - rx * 0.9} ${y + ry * 0.7} ${x - rx} ${y + ry * 0.4} ${x - rx} ${y}Z`;
    line(d, '#e6ffff', 14, 0.9); line(d, '#dfad68', 7);
    p(d, url('sand'));
    foam(d);
  };
  // ---------- Rennwochenende an Land ----------
  const helipad = (x, y) => {
    el(x + 4, y + 6, 56, 44, dark, 'none', 1, 0.25);
    el(x, y, 56, 44, url('tarmac'), ink, 3);
    el(x, y, 44, 34, 'none', cream, 4);
    el(x + 12, y + 14, 36, 13, dark, 'none', 1, 0.32);
    g(x, y - 2, -20);
    line('M-20 -18H18M-20 18H18', ink, 3);
    p('M-14 -4L-48 -2V3L-14 6Z', url('pearl'), ink, 2);
    p('M-50 -10L-44 0L-50 10L-54 0Z', coral, ink, 1.6);
    p('M-18 -12Q0 -18 18 -11Q30 0 18 11Q0 18 -18 12Q-26 0 -18 -12Z', url('pearl'), ink, 2.4);
    p('M6 -10Q20 -8 24 0Q20 8 6 10Q12 0 6 -10Z', url('glass'), ink, 1.6);
    p('M-16 -10Q-4 -13 4 -12V-6L-18 -6ZM-16 10Q-4 13 4 12V6L-18 6Z', coral);
    end();
    anim('rotor', x - 2, y - 2, () => {
      el(x - 2, y - 2, 40, 40, white, 'none', 1, 0.13);
      line(`M${x - 40} ${y - 2}H${x + 36}M${x - 2} ${y - 40}V${y + 36}`, ink, 3.5, 0.75);
    });
    el(x - 2, y - 2, 5, 5, gold, ink, 1.6);
  };
  // Teamzelt als Spitzdach (Pagode): zwei Licht- und zwei Schattenflächen, Volant, Wimpel auf der Spitze
  const tent = (x, y, r, col) => {
    g(x, y, r);
    p('M-22 -14L34 -8L40 30L-18 32Z', dark, 'none', 1, 0.28);
    p('M-27 -25Q0 -18 27 -25Q20 0 27 25Q0 18 -27 25Q-20 0 -27 -25Z', col, ink, 2.6);
    p('M-27 -25Q0 -18 27 -25L0 -3Z', cream, 'none', 1, 0.82);
    p('M-27 -25Q-20 0 -27 25L0 -3Z', cream, 'none', 1, 0.45);
    p('M27 -25Q20 0 27 25L0 -3Z', ink, 'none', 1, 0.2);
    line('M-27 -25L0 -3L27 -25M-27 25L0 -3L27 25', ink, 1.2, 0.55);
    line('M0 -3V-22', ink, 2.6);
    p('M0 -22L14 -18L0 -13Z', gold, ink, 1.4);
    end();
  };
  const truck = (x, y, r, col, c2) => {
    g(x, y, r);
    rect(-42, -9, 96, 32, dark, 4, 'none', 1, 0.3);
    for (const xx of [-40, -24, 6, 33]) for (const yy of [-18, 12]) rect(xx, yy, 13, 6, '#191a23', 2);
    rect(-46, -15, 70, 30, col, 2, ink, 2.4);
    rect(-42, -11, 62, 22, url('pearl'), 1, ink, 1.2);
    line('M-30 -11V11M-14 -11V11M2 -11V11', '#8bb4b6', 1.6);
    use('ray', -11, 0, 90, 0.14);
    rect(27, -13, 20, 26, col, 5, ink, 2.4);
    rect(37, -10, 6, 20, url('glass'), 2, ink, 1.4);
    rect(29, -8, 6, 16, c2, 1, ink, 1);
    end();
  };
  const podium = (x, y) => {
    el(x + 5, y + 16, 62, 24, dark, 'none', 1, 0.25);
    el(x, y + 8, 62, 30, url('ivory'), ink, 2.6);
    for (const [dx, dy, w, h, col, col2] of [[-36, 0, 30, 24, '#c9d2d4', '#125489'], [32, 4, 30, 20, '#d99a5b', ink], [-2, -8, 34, 34, gold, coral]]) {
      rect(x + dx - w / 2, y + dy, w, h, col, 4, ink, 2.2);
      fan(x + dx, y + dy + 6, col2);
      el(x + dx + 8, y + dy + 4, 3, 3, white, ink, 1);
    }
    for (let i = 0; i < 26; i++) rect(x + u(-64, 64), y + u(-34, 40), 4, 4, pick([coral, gold, mint, white]), 1);
  };
  return { anim, defs, shelf, foam, reef, swell, ripple, dolphin, turtle, school, gull, leap, umbrella, towel, fan, flag, bunting, jetty, yacht, speedboat, lighthouse, barge, blimp, sandbar, helipad, tent, truck, podium };
}
