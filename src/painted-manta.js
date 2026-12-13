// Manta Bay, gemalte Szene nach Entwurf B (Riff-Insel, Boxengasse an der Startgeraden, Manta-Dach über der Lagune).
// Reine Funktionen (kein DOM), Lagen in Entwurfs-px (Kachel = 57, Feld ab 0,0). Große Deko nur auf gesperrten Kacheln
// (Boxen, Lagune, Kies, Reifen) und außerhalb des Felds, damit jeder Bauplatz frei sichtbar bleibt.
import { PAINTED_STYLE, MANTA_TRACK } from './config.js';
import { raceScene, raceSvg } from './painted-race.js';

const U = PAINTED_STYLE.unit;
const ink = '#193542', dark = '#112b39', cream = '#fff8dc', white = '#fffef1';
const coral = '#f04931', gold = '#ffbd36', mint = '#4de6cb';

export function mantaScene(map, paths, c, box) {
  let seed = 291;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const u = (a, b) => a + (b - a) * rnd();
  const ri = (a, b) => Math.floor(u(a, b));
  const pick = (list) => list[ri(0, list.length)];
  const n = (v) => Math.round(v * 100) / 100;

  const v = [];
  const add = (s) => v.push(s);
  const p = (d, f = 'none', s = 'none', w = 1, o = 1, t = '') => add(`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" opacity="${n(o)}" ${t}/>`);
  const line = (d, s, w = 1, o = 1, t = '') => p(d, 'none', s, w, o, `stroke-linecap="round" stroke-linejoin="round" ${t}`);
  const rect = (x, y, w, h, f, r = 0, s = 'none', sw = 1, o = 1) => add(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" opacity="${n(o)}"/>`);
  const el = (x, y, w, h, f, s = 'none', sw = 1, o = 1) => add(`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w)}" ry="${n(h)}" fill="${f}" stroke="${s}" stroke-width="${sw}" opacity="${n(o)}"/>`);
  const g = (x = 0, y = 0, r = 0, k = 1, o = 1, ky = k) => add(`<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(k)} ${n(ky)})" opacity="${o}">`);
  const end = () => add('</g>');
  const url = (id) => `url(#mb-${id})`;
  const use = (id, x, y, r = 0, k = 1, o = 1) => add(`<use href="#mb-${id}" transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(k)})" opacity="${o}"/>`);
  const grad = (id, colors, radial = false, horiz = false) => {
    const tag = radial ? 'radialGradient' : 'linearGradient';
    const list = colors.split(' ');
    add(`<${tag} id="mb-${id}"${radial ? '' : horiz ? ' x2="1" y2="0"' : ' x2=".28" y2="1"'}>`
      + list.map((col, j) => `<stop offset="${n(j / (list.length - 1))}" stop-color="#${col}"/>`).join('') + `</${tag}>`);
  };
  const txt = (x, y, text, size, color) => add(`<text x="${n(x)}" y="${n(y)}" font-family="Arial, sans-serif" font-weight="900" font-size="${size}" text-anchor="middle" fill="${color}">${text}</text>`);
  const all = `x="${n(box.x)}" y="${n(box.y)}" width="${n(box.w)}" height="${n(box.h)}"`;

  // ---------- Verläufe, Muster, Formen ----------
  add('<defs>');
  grad('deep', '087999 155581 07395d'); grad('reef', '51dac1 16b7ad 077f93 065779', true);
  grad('pool', '104362 006b80 18afa9 80e2c4', true); grad('sand', 'fff0b5 f5cc80 e5a563');
  grad('lawn', 'cee16c 9ec859 78ae51'); grad('green', 'c4d857 75b93d 26814c 135544');
  grad('stone', 'a38f74 5c6060 334349'); grad('ivory', 'fffff9 fff4ca e4d8b7 a7b9b3');
  grad('pearl', 'fffff6 fffce3 d5e6db 8bb4b6'); grad('wing', '85acb5 fffbf1 ffffed c9dbd8 6194a0', false, true);
  grad('roof', 'ffbf47 ff642e ce3035 882340'); grad('glass', '184055 208698 80dad3 165574 11394f', false, true);
  grad('glass2', '0d2f47 2a7f96 69c5c1 174963'); grad('tarmac', 'c7b8a3 a8907c 84796d');
  grad('boat', 'ebffff fffced e9dbc1 8db7b7', false, true);
  const pat = (id, w, h, ang = 0) => add(`<pattern id="mb-${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}" patternTransform="rotate(${ang})">`);
  pat('cut', 76, 26, 28); rect(0, 0, 38, 26, '#edff92', 0, 'none', 1, 0.14);
  for (let i = 0; i < 10; i++) { const x = u(0, 76), y = u(0, 24); line(`M${n(x)} ${n(y)}l-1 2`, pick(['#f5f799', '#356943']), 1.3, 0.28); }
  add('</pattern>');
  pat('ripples', 223, 175, -9);
  for (let i = 0; i < 70; i++) p(`M${ri(0, 207)} ${ri(0, 168)}q8 -3 ${ri(10, 26)} 0q-12 -1 -18 2Z`, pick(['#b9ffdf', '#fffbd6', '#05395f']), 'none', 1, u(0.09, 0.4));
  add('</pattern>');
  pat('pavers', 31, 22); line('M0 22V0H31', '#56483e', 1, 0.4); line('M1 22V1H31', cream, 1, 0.6); add('</pattern>');
  pat('mesh', 8, 7); line('M0 0L8 7M8 0L0 7', dark, 0.8, 0.55); add('</pattern>');
  pat('gravel', 18, 18); rect(0, 0, 18, 18, '#dcc9a0');
  for (const [x, y, r, col] of [[3, 4, 2, '#a48d68'], [12, 6, 1.6, '#f3e8cc'], [7, 12, 1.8, '#a48d68'], [15, 15, 1.4, '#f3e8cc']]) el(x, y, r, r, col);
  add('</pattern>');
  const sym = (id) => add(`<g id="mb-${id}">`);
  sym('ray');
  p('M-6 -10Q-14 -24 -15 -10C-15 -28 -30 -4 -68 -8C-50 -1 -45 15 -26 16Q-10 18 -3 25Q0 37 -9 55Q3 39 2 25Q11 17 26 16C42 16 53 -2 68 -8C30 -4 15 -28 15 -10Q14 -24 6 -10L0 -11Z', dark);
  p('M-12 -9L-4 -4L-11 -5L-28 -10ZM12 -9L4 -4L11 -5L28 -10Z', cream);
  end();
  sym('rock');
  el(3, 4, 19, 14, '#123b43', 'none', 1, 0.55);
  p('M-20 1L-14 -10L1 -15L13 -12L19 -3L15 10L0 14L-14 11Z', url('stone'), '#233b3d', 2);
  p('M-19 0L-14 -10L1 -14L10 -11L-6 -8L-11 0L-15 6Z', '#ceb698');
  p('M-9 5L-6 -7L9 -10L14 -4L6 0L4 6Z', '#7c7970');
  end();
  for (let i = 0; i < 3; i++) {
    sym(`palm${i}`);
    el(10, 13, 31, 23, '#113634', 'none', 1, 0.34);
    line('M8 11Q5 0 0 -3', '#573d2c', 7); line('M6 11Q5 4 0 -3', '#dda45b', 3);
    for (let j = 0; j < 10; j++) {
      g(0, 0, j * 36 + u(-9, 9), j < 7 ? u(0.77, 1.21) : u(0.58, 0.78));
      p('M-1 4Q-14 -7 -8 -19L-5 -14L-7 -23Q-4 -33 7 -39Q3 -32 5 -25L2 -20L6 -23L6 -12L3 -9L6 -10Q6 -2 -1 4Z', url('green'), '#184d3a', 1.45);
      p('M0 0Q-6 -24 6 -37Q-8 -24 -3 -12Z', '#def077');
      end();
    }
    for (const [x, y] of [[0, 2], [4, 0], [-3, -2]]) el(x, y, 3, 3, '#ecad35', '#764728');
    end();
  }
  sym('buoy'); el(2, 3, 5, 4, ink, 'none', 1, 0.5); el(0, 0, 4, 4, coral, '#7c3d33'); el(-1, -1, 2, 2, cream); end();
  sym('tyre');
  el(2, 3, 10, 9, '#362f29', 'none', 1, 0.54); el(0, 0, 9, 8, '#292930', '#171b23', 2); el(0, 0, 6.6, 6, '#343441', gold, 1.2); el(0, 0, 4, 3.8, '#090e18');
  end();
  add('</defs>');

  // ---------- Meer und Riff ----------
  add(`<rect ${all} fill="${url('deep')}"/>`);
  el(1100, 300, 510, 900, url('reef')); el(534, 852, 683, 267, url('reef')); el(412, -15, 743, 253, url('reef'));
  add(`<rect ${all} fill="${url('ripples')}"/>`);

  // ---------- Insel: Küste liegt ganz außerhalb des Felds ----------
  const left = n(box.x - 80);
  const coast = `M${left} -92Q-200 -118 0 -84Q180 -60 330 -88Q470 -108 560 -66Q640 -40 720 -78Q860 -112 1000 -82Q1150 -96 1196 -20`
    + `C1218 70 1176 130 1208 220Q1226 300 1186 380C1170 450 1224 500 1196 590Q1180 660 1210 730Q1214 850 1090 858`
    + `C960 852 900 892 780 866Q680 846 590 872Q500 902 390 892C250 906 120 896 0 880Q-150 900 ${left} 872Z`;
  for (const [col, w, o] of [['#6dffdc', 92, 0.12], ['#60ffe8', 66, 0.26], ['#bcffe3', 48, 0.45], ['#ffffe9', 34, 0.57], ['#379e9f', 25, 0.45], ['#e6ffff', 18, 0.92], ['#dfad68', 10, 1]]) line(coast, col, w, o);
  p(coast, url('sand'));
  line(coast, white, 7, 0.95, 'stroke-dasharray="53 6 3 8 24 11 2 2 9 2"');
  const turf = `M${left} -38Q-150 -62 30 -28Q200 -8 360 -30Q520 -52 660 -18Q800 -44 940 -24Q1080 -40 1148 6`
    + `C1166 100 1142 170 1160 260Q1170 330 1146 410C1140 500 1172 560 1148 640Q1140 720 1158 790Q1100 828 990 812`
    + `Q860 798 760 822Q640 806 540 820Q470 850 390 858Q250 872 110 856Q-60 842 ${left} 836Z`;
  p(turf, url('lawn'), '#b6b954', 12);
  p(turf, url('cut'));

  // ---------- Kiesbett (nicht bebaubar) als zusammenhängende Flächen ----------
  const gravel = map.gravel || [];
  const has = new Set(gravel.map((t) => t.join()));
  const bed = (grow, fill) => {
    for (const [col, row] of gravel) {
      rect(col * U + 3 - grow, row * U + 3 - grow, U - 6 + 2 * grow, U - 6 + 2 * grow, fill, 18);
      if (has.has(`${col + 1},${row}`)) rect((col + 0.5) * U, row * U + 3 - grow, U, U - 6 + 2 * grow, fill);
      if (has.has(`${col},${row + 1}`)) rect(col * U + 3 - grow, (row + 0.5) * U, U - 6 + 2 * grow, U, fill);
      if (has.has(`${col + 1},${row}`) && has.has(`${col},${row + 1}`) && has.has(`${col + 1},${row + 1}`)) rect((col + 0.5) * U, (row + 0.5) * U, U, U, fill);
    }
  };
  bed(3, '#8a7a55');
  bed(0, url('gravel'));

  // ---------- Lagune mit Mantas ----------
  const pool = `M${left} 646Q-200 626 -20 640Q180 632 330 642Q420 640 418 706C408 750 430 810 360 836Q260 858 140 838Q40 826 -90 842Q-200 856 ${left} 834Z`;
  line(pool, '#9baf4c', 22); line(pool, '#f1cb7f', 16); line(pool, '#ffecaf', 9);
  p(pool, url('pool'), '#fffddf', 5);
  p(pool, url('ripples'));
  for (const [x, y, k, r] of [[52, 712, 0.78, -43], [-96, 756, 1, 29], [386, 776, 0.5, 66]]) { use('ray', x + 5, y + 7, r, k, 0.2); use('ray', x, y, r, k, 0.85); }

  // ---------- Grün, Felsen und Mantas am Rand ----------
  const grove = (x, y, k = 1) => {
    for (let j = 0; j < 14; j++) {
      g(x + ri(-46, 47) * k, y + ri(-18, 19) * k, ri(0, 360), k * u(0.4, 0.9));
      p('M-11 15Q-22 12 -19 2Q-28 -13 -14 -14Q-11 -27 -1 -21Q11 -24 15 -13Q26 -9 18 2Q20 11 8 11Q6 21 -11 15Z', url('green'), '#345937', 2);
      for (let h = ri(0, 3); h > 0; h--) el(ri(-9, 9), ri(-9, 9), 3, 3, pick([gold, coral, cream]));
      end();
    }
    for (const [dx, dy, kk] of [[-30, -6, 0.55], [26, -8, 0.7], [-1, 5, 0.95]]) use(`palm${ri(0, 3)}`, x + dx * k, y + dy * k, dx, kk * k);
  };
  for (const [x, y] of [[1166, 40], [1180, 300], [1172, 700], [1010, 838], [560, 842], [120, -62], [640, -58], [-200, 40], [-210, 300]]) {
    for (let j = 0; j < 3; j++) use('rock', x + ri(-34, 35), y + ri(-16, 17), ri(0, 180), n(u(0.5, 1.2)));
  }
  for (const [x, y, k] of [[-190, -40, 1.3], [-30, -68, 0.9], [330, -66, 0.8], [840, -62, 0.95], [1090, -46, 1.1], [1180, 120, 0.85], [1180, 470, 0.8], [1190, 640, 0.95],
    [1100, 840, 0.9], [870, 846, 0.75], [470, 860, 0.7], [-200, 170, 1.1], [-190, 390, 1], [-215, 620, 1.2]]) grove(x, y, k);
  for (const [x, y, k, r] of [[505, -160, 0.8, 128], [720, 952, 0.8, -26], [1290, 231, 1.4, 26], [1310, 520, 0.8, 15]]) use('ray', x, y, r, k, 0.38);

  // ---------- Boxenanlage entlang der Startgeraden ----------
  const crew = (x, y, r, col) => {
    g(x, y, r);
    el(2, 3, 6, 6, ink, 'none', 1, 0.5);
    rect(-6, -3, 12, 8, col, 3, ink, 1.4);
    for (const t of [-5, 5]) el(t, -3, 2, 2.6, dark);
    el(0, 0, 4.4, 4, col, ink, 1.4);
    end();
  };
  const car = (x, y, r, col, c2, num, k = 1) => {
    g(x, y, r, k);
    rect(-30, -9, 59, 23, '#112334', 6, 'none', 1, 0.49);
    for (const sign of [-1, 1]) {
      g(0, 0, 0, 1, 1, sign);
      p('M-25 3L-15 12L-7 3M5 3L17 11L23 2', ink, dark, 1.8);
      for (const [xx, ww] of [[-23, 12], [12, 11]]) rect(xx, 7, ww, 7, '#191a23', 2, '#0e1117');
      end();
    }
    rect(-29, -13, 7, 26, col, 1, dark, 1.6);
    p('M-23 -3L-13 -4Q-7 -10 3 -9L10 -7L12 -3L26 -2V2L12 3L10 7L3 9Q-7 10 -13 4L-23 3Z', col, dark, 1.5);
    p('M-14 -3Q-6 -9 7 -8L1 -5ZM-14 3Q-6 9 7 8L1 5Z', c2);
    p('M23 -11L29 -12L31 -9L29 -3V3L31 9L29 12L23 11L26 3V-3Z', col, dark, 1.3);
    el(3, 0, 7, 4.7, dark); el(2, 0, 3.8, 3.6, c2, ink);
    txt(-11, 2.4, num, 7, white);
    end();
  };
  const tarmac = `M${left} 514H336L360 540L346 632H${left}Z`;
  p(tarmac, url('tarmac'), ink, 3);
  p(tarmac, url('pavers'));
  line(`M${left} 548H342`, white, 2);
  line(`M${left} 543H352`, gold, 2);
  for (let i = -2; i <= 3; i++) {
    const x = i * 90 + 24;
    const [col, c2, num] = [[coral, gold, 7], [ink, mint, 4], ['#125489', gold, 9]][((i % 3) + 3) % 3];
    rect(x - 42, 550, 84, 42, '#2c3638', 3, 'none', 1, 0.24);
    rect(x - 42, 600, 84, 30, ink, 3, dark, 2);
    rect(x - 40, 601, 80, 6, col);
    for (const j of [-36, 26]) { rect(x + j, 578, 11, 20, col, 1, ink, 1.5); line(`M${x + j + 3} 583h5`, mint, 1); }
    if (i % 2 === 0) {
      car(x, 571, 0, col, c2, num, 0.85);
      for (const dx of [-17, 16]) for (const sign of [-1, 1]) crew(x + dx, 571 + sign * 17, sign < 0 ? 180 : 0, col);
      crew(x + 33, 571, -88, col);
    } else {
      for (let j = 0; j < 3; j++) use('tyre', x - 11 + j * 11, 580, 0, 0.53);
      crew(x + 21, 566, -110, col); crew(x - 23, 584, 53, col);
    }
  }

  // ---------- Freitragendes Mantadach über der Lagune ----------
  g(200, 668, 0, 0.82);
  for (const x of [-176, -91, 0, 91, 176]) { el(x + 4, 67, 13, 9, ink, 'none', 1, 0.6); rect(x - 7, 1, 14, 66, url('wing'), 3, ink, 2); }
  const shape = 'M-243 110Q-212 -2 -82 -8Q-46 -16 -22 5L22 5Q46 -16 82 -8Q212 -2 243 110C147 70 115 108 62 116Q18 121 4 169L0 191L-4 169Q-18 121 -62 116C-115 108 -147 70 -243 110Z';
  p(shape, '#092834', 'none', 1, 0.55, 'transform="translate(9 26)"');
  p(shape, url('glass2'), ink, 4, 1, 'transform="translate(0 11)"');
  p(shape, url('pearl'), ink, 4);
  for (const h of [-1, 1]) {
    g(0, 0, 0, h, 1, 1);
    p('M24 7Q48 -13 81 -6Q209 -2 240 107Q177 66 44 81Z', url('ivory'));
    p('M26 8Q109 -30 214 66Q139 21 55 35Z', white);
    p('M47 85Q146 58 239 106Q174 79 92 104L55 112Z', '#75a9b5');
    p('M65 -7Q193 -6 241 106Q179 36 104 22Z', url('roof'), '#8f3840', 1.6);
    p('M118 15Q197 41 231 92Q188 44 148 41Z', gold);
    p('M77 36Q166 32 214 90Q166 63 84 77Z', url('glass2'), ink, 2);
    for (let j = 0; j < 7; j++) line(`M${84 + 15 * j} ${n(35 + j * j * 0.72)}l${n(12 + j * 1.5)} ${n(39 - 4.1 * j)}`, cream, 2.3, 0.83);
    p('M13 18Q32 -21 71 -16Q47 15 52 69Q65 91 83 108Q35 119 11 151Z', url('pearl'), ink, 2.5);
    p('M31 13Q42 -9 66 -13Q44 10 46 58Z', url('roof'));
    end();
  }
  p('M0 -8C62 20 34 114 0 183C-34 114 -62 20 0 -8Z', url('wing'), ink, 3);
  p('M0 1C40 22 30 88 0 148C-30 88 -40 22 0 1Z', url('glass'), ink, 3);
  for (let j = 0; j < 8; j++) { const y = 17 + j * 15, dx = n(25 - ((j - 3.1) / 3.2) ** 2 * 12); line(`M${-dx} ${y}Q0 ${y + 10} ${dx} ${y}`, cream, 1.8, 0.78); }
  p('M-94 15Q0 -5 94 15L88 49Q0 35 -88 49Z', ink, dark, 3);
  line('M-90 17Q0 -2 90 17', mint, 3);
  txt(1, 34, 'MANTA BAY', 24, cream);
  end();

  // ---------- Tribünen mit Sonnensegeln (nur außerhalb des Felds) ----------
  const stand = (x, y, num, r, k) => {
    g(x, y, r, k);
    const L = num * 66;
    rect(-6, -3, L + 20, 99, '#173135', 9, 'none', 1, 0.42);
    rect(-3, -8, L + 6, 91, ink, 4, dark, 2);
    const colors = [coral, gold, cream, mint, '#2886b9', '#ff7928', '#27384b', white];
    for (let i = 0; i < num; i++) {
      g(i * 66, 0);
      for (let j = 0; j < 5; j++) {
        rect(2, j * 10, 62, 8, ['#338898', '#ce5436'][i % 2], 1, dark);
        for (let xx = 6; xx < 64; xx += 8) {
          if (rnd() < 0.1) continue;
          const yy = j * 10 + ri(2, 6);
          el(xx, yy + 1, 4, 3.4, pick(colors), ink, 0.9);
          el(xx, yy, 2.5, 2.5, pick(['#fbc194', '#5b3730', '#be7b4e', cream, coral, gold]), ink, 0.65);
        }
      }
      rect(0, -6, 66, 8, [coral, ink][i % 2], 0, dark);
      p('M-2 28Q33 40 68 27L66 82H0Z', url('pearl'), ink, 2.4);
      p('M-1 29Q30 42 67 28L33 79Z', url('ivory'));
      p('M0 29L33 79H0Z', i % 2 === 0 ? url('roof') : url('glass'));
      line('M0 30L33 79L66 29M33 36V79', white, 2.3);
      el(33, 79, 4, 4, white, ink, 1.6);
      end();
    }
    end();
  };
  stand(150, -96, 6, 0, 0.9);
  stand(1236, 150, 5, 90, 0.95);
  stand(1010, 898, 5, 180, 0.95);

  // ---------- Anzeige, Rasenzeichen, Reifen ----------
  const board = (x, y, k) => {
    g(x, y, 0, k);
    rect(-48, -14, 105, 47, '#273d32', 5, 'none', 1, 0.48);
    for (const dx of [-43, 41]) rect(dx - 3, 0, 7, 29, url('wing'), 1, ink, 2);
    rect(-52, -20, 104, 42, ink, 4, dark, 3);
    rect(-48, -16, 96, 34, '#0a1e2b', 2, '#839c9a');
    txt(-25, 7, '07', 23, gold); txt(21, -3, 'RUNDE', 9, cream); txt(21, 12, '18/42', 13, mint);
    line('M-3 -12V13', coral, 2);
    end();
  };
  board(560, -52, 0.95);
  g(690, 690, -12, 0.9, 0.42);
  use('ray', 0, 0, 0, 0.89);
  line('M-52 -27A57 57 0 0 1 54 -25M-56 14Q-41 46 -16 50M15 50Q47 39 56 13', cream, 6);
  end();
  for (const [col, row] of map.obstacles.slice(-2)) {
    g((col + 0.5) * U, (row + 0.5) * U, -14, 1.2);
    for (const [dx, dy] of [[-10, -6], [6, -8], [-8, 8], [8, 8], [0, -1]]) use('tyre', dx, dy);
    end();
  }

  // ---------- Katamarane, Bojen, Gischt ----------
  const boat = (x, y, r, k, col) => {
    g(x, y, r, k);
    for (const dx of [-18, 18]) {
      g(dx, 0);
      p('M-3 32Q-21 91 -37 115Q-9 96 2 42L7 104Q18 89 4 31Z', '#aeffed', 'none', 1, 0.43);
      p('M0 -52Q9 -39 5 40Q0 45 -5 40Q-9 -39 0 -52Z', url('boat'), ink, 1.8);
      rect(-4, 19, 8, 17, col, 2, ink, 1.2);
      end();
    }
    rect(-15, -18, 30, 44, url('mesh'), 0, ink, 2);
    line('M-20 23H20M-20 -17H20', cream, 4);
    p('M0 -53Q-24 -33 -28 6L0 -9Z', url('pearl'), ink, 1.5);
    p('M0 -13Q-40 8 -34 39L4 34Z', url('ivory'), ink, 1.9);
    p('M0 -13Q-25 0 -32 18L3 25Z', col);
    line('M0 -47L4 39', ink, 2);
    use('ray', -11, 13, 35, 0.18);
    crew(9, 17, 5, col);
    end();
  };
  boat(1300, 606, 21, 1.2, coral); boat(1262, 772, 32, 0.84, gold); boat(1360, 420, 11, 0.7, mint); boat(770, 946, 73, 0.9, coral);
  for (const [x, y] of [[1244, 30], [1250, 68], [1240, 106], [1248, 300], [1252, 338], [330, 944], [364, 940], [398, 948]]) use('buoy', x, y);

  // ---------- Fahrbahn (wie Grand-Prix-Ring), Leitplanken, Rennwagen ----------
  const guard = (d) => {
    for (const [col, w] of [[ink, 8], ['#a3b2ac', 5], [cream, 2]]) line(d, col, w);
    line(d, ink, 6, 0.75, 'stroke-dasharray="1 19"');
  };
  guard(`M${left} 424H352Q368 424 370 404V210`);
  guard('M430 22H566Q590 24 592 50V300');
  guard('M1046 8V190M1058 290V452Q1056 516 990 530H760');
  add(raceSvg(raceScene(map, MANTA_TRACK), paths, c));
  car(-58, 484.5, 0, coral, gold, 7, 1);
  car(997.5, 300, -90, ink, mint, 4, 1);

  // Licht wie auf den anderen Karten
  add(`<rect ${all} fill="url(#p-sun)"/>`);
  add(`<rect ${all} filter="url(#p-grain)" opacity="${c.grainOpacity}"/>`);
  return v.join('');
}
