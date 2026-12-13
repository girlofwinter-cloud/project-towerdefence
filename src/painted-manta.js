// Manta Bay, gemalte Szene nach Entwurf B: Insel in der Bucht, Boxengasse an der Startgeraden, Manta-Dach am Ufer.
// Reine Funktionen (kein DOM), Lagen in Entwurfs-px (Kachel = 57, Feld ab 0,0). Große Deko nur auf gesperrten Kacheln
// Gestaltung frei von den Spiel-Kacheln (13.12.): die Sperrkacheln folgen beim Einbau dieser Zeichnung.
import { PAINTED_STYLE, MANTA_TRACK } from './config.js';
import { raceScene, raceSvg } from './painted-race.js';
import { bayKit, smoothPath, COAST, MANTA_MOTION } from './painted-manta-bucht.js';

export { MANTA_MOTION };

const U = PAINTED_STYLE.unit;
const ink = '#193542', dark = '#112b39', cream = '#fff8dc', white = '#fffef1';
const coral = '#f04931', gold = '#ffbd36', mint = '#4de6cb';

export function mantaScene(map, paths, c, box, motion = false, split = null) {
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
  // split: { sprites: [], top: '', defs: '' } wird gefüllt; bewegliche Gruppen fehlen dann im Standbild
  const cut = split && { mark: () => v.length, take: (from) => v.splice(from).join('') };
  const bay = bayKit({ add, p, line, rect, el, g, end, use, url, n, u, ri, pick, split, cut }, motion);
  const { anim } = bay;
  bay.defs();
  add('</defs>');

  // ---------- Meer ----------
  add('<radialGradient id="mb-shoal">' + [[0, '51dac1', 1], [0.34, '16b7ad', 1], [0.68, '077f93', 0.85], [1, '065779', 0]].map(([o, c, a]) => `<stop offset="${o}" stop-color="#${c}" stop-opacity="${a}"/>`).join('') + '</radialGradient>');
  add(`<rect ${all} fill="${url('deep')}"/>`);
  el(1100, 380, 560, 900, url('shoal')); el(30, 420, 520, 720, url('shoal')); el(534, 852, 760, 300, url('shoal')); el(412, -15, 820, 280, url('shoal'));
  add(`<rect ${all} fill="${url('ripples')}"/>`);
  for (const [x, y, k] of [[-330, 40, 1], [-140, 240, 0.8], [-380, 250, 1.1], [-330, 790, 0.9], [-110, 880, 0.8], [-300, 930, 1.2], [200, -130, 0.9], [760, -110, 0.8], [1330, -60, 1], [1470, 140, 1.2],
    [1330, 330, 0.8], [1470, 520, 1], [1250, 700, 0.8], [1400, 880, 1.2], [380, 960, 1], [880, 990, 1.1], [-480, 160, 1.2], [-500, 770, 1], [1580, 320, 1], [1540, 800, 1.1], [-260, 90, 0.9], [1320, 700, 1]]) anim('drift', x, y, () => bay.swell(x, y, k));
  for (const [x, y, k] of [[-160, 70, 0.9], [-270, 250, 1.1], [-120, 300, 0.7], [-350, 870, 1], [-90, 900, 0.8], [330, 925, 0.9], [1330, 100, 1], [1280, 570, 0.8], [1360, 850, 1.1], [620, -110, 0.9], [-440, 750, 1], [1500, 420, 1]]) bay.reef(x, y, k);

  // ---------- Insel: unregelmäßige Küste, das Meer greift hinein ----------
  const user = (id, x1, y1, x2, y2, colors) => add(`<linearGradient id="mb-${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">`
    + colors.split(' ').map((col, j, a) => `<stop offset="${n(j / (a.length - 1))}" stop-color="#${col}"/>`).join('') + '</linearGradient>');
  add('<defs>');
  user('beach', 0, 0, 500, 900, 'fff0b5 f5cc80 e5a563');
  user('meadow', 0, 0, 500, 900, 'cee16c 9ec859 78ae51');
  add(`<clipPath id="mb-isle"><path d="${COAST}"/></clipPath></defs>`);
  bay.shelf(COAST);
  p(COAST, url('meadow'));
  add(`<g clip-path="url(#mb-isle)">`);
  p(COAST, url('cut'));
  const blob = (x, y, rx, ry, fill, o = 1, edge = 'none') => {
    const pts = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 6.283, k = u(0.72, 1.2); return [n(x + Math.cos(a) * rx * k), n(y + Math.sin(a) * ry * k)]; });
    p(smoothPath(pts), fill, edge, 2, o);
  };
  for (const [x, y, rx, ry] of [[60, 270, 110, 70], [330, 60, 70, 60], [650, 250, 70, 120], [860, 90, 60, 80], [760, 610, 160, 50], [240, 320, 130, 40], [1090, 420, 60, 140], [960, 630, 90, 60], [520, 640, 70, 60]]) blob(x, y, rx, ry, '#4f8f3c', 0.3);
  for (const [x, y, rx, ry] of [[150, 260, 90, 34], [780, 290, 90, 60], [1110, 190, 30, 80], [590, 660, 80, 30], [880, 640, 90, 30], [360, 30, 60, 26], [860, 380, 40, 40]]) blob(x, y, rx, ry, '#e6f08a', 0.32);
  line(COAST, '#8fae48', 62, 0.75);
  line(COAST, url('beach'), 46);
  for (const [x, y, rx, ry] of [[208, 80, 90, 18], [712, 778, 100, 22], [456, 728, 24, 80], [1140, 700, 34, 40], [-40, 130, 40, 70], [1190, 530, 40, 44], [736, 14, 70, 16]]) blob(x, y, rx, ry, url('beach'));
  add('</g>');
  bay.foam(COAST);

  // ---------- Manta Bay: offenes Meer, Mantas ziehen herein ----------
  el(190, 790, 250, 130, url('shoal'), 'none', 1, 0.7);
  for (const [x, y, k] of [[20, 730, 0.6], [330, 840, 0.75], [130, 890, 0.9]]) bay.reef(x, y, k);
  anim('drift', 352, 800, () => bay.turtle(352, 800, -150, 0.8));
  for (const [x, y, k, r] of [[96, 716, 0.66, -43], [368, 764, 0.55, 66], [30, 808, 0.75, 62], [200, 868, 0.55, 80]]) anim('glide', x, y, () => { use('ray', x + 5, y + 7, r, k, 0.2); use('ray', x, y, r, k, 0.85); });
  anim('drift', 260, 862, () => bay.school(260, 862, 160, 9));

  // ---------- Sandwege und Flaches ----------
  const trail = (d) => { line(d, '#8f9d4a', 19, 0.45); line(d, '#e9d199', 14, 0.95); line(d, '#c9a96c', 3, 0.8, 'stroke-dasharray="2 17"'); };
  trail('M-60 340C10 330 40 250 110 236C190 220 200 290 268 300C330 310 360 340 340 388');
  trail('M268 300C300 240 320 180 310 110C306 60 330 30 380 18');
  trail('M690 250C720 260 730 310 790 322C850 336 850 380 880 420');
  trail('M786 190C820 160 830 90 880 60C900 44 920 40 946 46');
  trail('M680 616C690 640 760 640 800 628C860 610 900 668 964 660C1000 655 1020 620 1070 600C1120 580 1150 560 1140 500');
  trail('M556 580C520 600 500 640 512 700C520 750 490 790 500 830');
  trail('M1130 326C1150 250 1130 160 1124 80');

  // Kiesbetten an den äußeren Kurven (geschwungen wie im Entwurf, nicht in Kacheln)
  const runoff = (x, y, sx, sy, k = 1) => p(`M${n(x - sx * 96 * k)} ${n(y + sy * 34)}C${n(x - sx * 40)} ${n(y + sy * 90 * k)} ${n(x + sx * 90 * k)} ${n(y + sy * 90 * k)} ${n(x + sx * 90 * k)} ${n(y - sy * 40)}C${n(x + sx * 88 * k)} ${n(y - sy * 80 * k)} ${n(x + sx * 40)} ${n(y - sy * 96 * k)} ${n(x + sx * 34)} ${n(y - sy * 96 * k)}L${n(x)} ${n(y)}Z`, url('gravel'), '#8a7a55', 3);
  runoff(427, 85, -1, -1, 0.85); runoff(541, 85, 1, -1); runoff(541, 484, -1, 1, 0.9); runoff(940, 484, 1, 1);

  // Blumen, Kiesel, Seesterne
  for (const [x, y] of [[20, 190], [190, 290], [70, 390], [356, 260], [380, 100], [636, 410], [840, 260], [880, 180], [1070, 40], [1110, 440], [1000, 570], [850, 560], [540, 560], [470, 620], [690, 640], [930, 740], [1040, 610], [-90, 380], [-240, 640]]) {
    const col = pick([cream, gold, coral, cream]);
    for (let j = 0; j < 9; j++) { const fx = x + u(-22, 22), fy = y + u(-13, 13); el(fx, fy, 2.6, 2.6, col, '#4c7a3a', 1); if (j % 3 === 0) el(fx, fy, 0.9, 0.9, '#c2761f'); }
  }
  for (const [x, y] of [[224, 90], [1064, 668], [-30, 180], [500, 850]]) p(`M${x} ${y - 5}L${x + 1.5} ${y - 1.5}L${x + 5} ${y - 1.5}L${x + 2} ${y + 1.5}L${x + 3.5} ${y + 5}L${x} ${y + 3}L${x - 3.5} ${y + 5}L${x - 2} ${y + 1.5}L${x - 5} ${y - 1.5}L${x - 1.5} ${y - 1.5}Z`, coral, '#9b3a2c', 1);
  // Zuschauer auf Picknickdecken
  for (const [x, y, r, col] of [[60, 330, -16, coral], [366, 216, 12, '#2886b9'], [712, 396, -8, gold], [884, 250, 18, coral], [870, 690, 8, '#2886b9'], [1010, 560, -20, gold]]) {
    bay.towel(x, y, r + 90, col);
    for (const [dx, dy] of [[-17, -7], [15, 9], [2, -13]]) bay.fan(x + dx, y + dy, pick([coral, gold, mint, white]));
  }

  // ---------- Grün und Felsen ----------
  const stones = (x, y, count = 3, k = 0.85) => { for (let j = 0; j < count; j++) use('rock', x + ri(-24, 25), y + ri(-12, 13), ri(0, 180), n(u(0.55, 1.05) * k)); };
  const grove = (x, y, k = 1) => {
    for (let j = 0; j < 14; j++) {
      g(x + ri(-46, 47) * k, y + ri(-18, 19) * k, ri(0, 360), k * u(0.4, 0.9));
      p('M-11 15Q-22 12 -19 2Q-28 -13 -14 -14Q-11 -27 -1 -21Q11 -24 15 -13Q26 -9 18 2Q20 11 8 11Q6 21 -11 15Z', url('green'), '#345937', 2);
      for (let h = ri(0, 3); h > 0; h--) el(ri(-9, 9), ri(-9, 9), 3, 3, pick([gold, coral, cream]));
      end();
    }
    anim('sway', x, y + 10 * k, () => { for (const [dx, dy, kk] of [[-30, -6, 0.55], [26, -8, 0.7], [-1, 5, 0.95]]) use(`palm${ri(0, 3)}`, x + dx * k, y + dy * k, dx, kk * k); });
  };
  // Felsgruppen
  for (const [x, y, c, k] of [[838, 44, 4, 1.05], [876, 366, 3, 0.9], [1150, 372, 4, 1], [996, 692, 5, 1.2], [478, 780, 3, 0.9],
    [1220, 160, 3, 0.85], [1232, 488, 3, 0.85], [1166, 618, 3, 0.8], [1010, 866, 3, 0.9], [-190, 404, 3, 0.8], [-330, 652, 3, 0.8], [1074, -120, 3, 0.8], [806, -30, 3, 0.8]]) stones(x, y, c, k);
  // Palmenhaine
  for (const [x, y, k] of [
    // Nordwesten
    [-22, 112, 0.7], [320, 46, 1], [330, -4, 0.7],
    // Nordosten
    [864, 20, 1], [866, 392, 0.8], [700, 350, 0.62],
    // Süden
    [880, 570, 0.9], [1010, 800, 1.05], [930, 816, 0.8], [806, 800, 0.7],
    // Osten
    [1128, 6, 0.85], [1194, 404, 0.8], [1180, 250, 0.75], [1184, 472, 0.75],
    // Ufer und Landzungen
    [-58, 110, 0.55], [-30, 330, 0.66], [-200, 414, 0.62], [-320, 402, 0.55], [-440, 420, 0.66], [-120, 646, 0.6], [-380, 646, 0.66], [928, -110, 0.6], [1070, -40, 0.55], [920, -250, 0.7], [1072, -220, 0.66], [930, -420, 0.8], [1064, -380, 0.7]]) grove(x, y, k);
  for (const [x, y, k, r] of [[505, -150, 0.8, 128], [720, 970, 0.8, -26], [1375, 190, 1.4, 26], [1335, 520, 0.8, 15], [-240, 260, 1.1, -70], [-250, 810, 0.8, 40], [150, -90, 0.6, 150]]) anim('glide', x, y, () => use('ray', x, y, r, k, 0.42));

  // Ab hier bis zu den Autos liegt alles über Hainen und Meeresleben (Maske für deren Bildchen)
  const topFrom = v.length, spritesBelowTop = split?.sprites.length ?? 0;
  // ---------- Boxengasse entlang der Startgeraden (auf Land bis zum Bildrand) ----------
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
  const tarmac = 'M-3000 514H336L360 540L346 632H-3000Z';
  p(tarmac, url('tarmac'), ink, 3);
  p(tarmac, url('pavers'));
  line('M-3000 548H342', white, 2);
  line('M-3000 543H352', gold, 2);
  for (let i = 0; i <= 3; i++) {
    const x = i * 90 + 24;
    const [col, c2, num] = [[coral, gold, 7], [ink, mint, 4], ['#125489', gold, 9]][i % 3];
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

  // Fahrerlager auf der verlängerten Boxengasse (flach abgestellt, nur links vom Feld)
  bay.truck(-112, 570, 0, coral, gold); bay.truck(-236, 608, 0, '#125489', mint); bay.truck(-372, 572, 180, gold, coral);
  for (const [x, y] of [[-176, 564], [-304, 604]]) for (let j = 0; j < 3; j++) use('tyre', x + j * 11, y, 0, 0.55);
  for (const [x, y, col] of [[-164, 600, coral], [-42, 590, gold], [-298, 566, mint], [-430, 608, coral]]) crew(x, y, u(0, 360), col);

  // ---------- Manta-Dach: Pavillon am Ufer der Bucht (auf Pfählen) ----------
  g(228, 668, 0, 0.7);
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

  // ---------- Tribünen: an Land, direkt an der Strecke ----------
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
  stand(112 + 5 * 66 * 0.66, 352 + 82 * 0.66, 5, 180, 0.66); // Startgerade, Zuschauer schauen nach Süden
  stand(604, 150 + 4 * 66 * 0.68, 4, -90, 0.68);             // innen rechts der Haarnadel, schaut nach Westen
  stand(566, 548, 4, 0, 0.72);                               // unter der Mittelschleife, schaut nach Norden
  stand(1062, 58 + 4 * 66 * 0.66, 4, -90, 0.66);             // an der Zielgeraden
  for (const [x, y, col] of [[104, 408, coral], [340, 408, mint], [606, 338, gold], [560, 606, coral], [770, 606, mint], [1064, 56, coral]]) anim('flag', x, y, () => bay.flag(x, y, col, 0.85));
  
  // Anzeigetafel, Helikopterplatz, Fahrerlager, Siegerpodest, Strandbar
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
  board(640, 108, 0.75);
  bay.helipad(784, 196);
  bay.tent(252, 232, 6, '#125489'); bay.tent(150, 326, 4, gold);
  bay.truck(248, 300, -12, coral, mint);
  for (const [x, y] of [[206, 290], [224, 266], [196, 340], [280, 262], [128, 296]]) anim('hop', x, y, () => bay.fan(x, y, pick([coral, gold, mint])));
  bay.podium(902, 668);
  for (const [x, y, col] of [[676, 740, coral], [724, 752, gold], [770, 736, '#2886b9'], [640, 728, mint]]) { bay.umbrella(x, y, col, 0.9); bay.fan(x + 24, y + 10, col); bay.fan(x - 20, y + 14, cream); }
  for (const [x, y] of [[360, 396], [644, 420], [1112, 300], [880, 520]]) { g(x, y, 0, 0.85); for (const [dx, dy] of [[-10, -6], [6, -8], [-8, 8], [8, 8], [0, -1]]) use('tyre', dx, dy); end(); }

  // ---------- Katamarane, Bojen ----------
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
  for (const [x, y, r, k, col] of [[1318, 610, 21, 1.15, coral], [1262, 786, 32, 0.84, gold], [1366, 420, 11, 0.7, mint], [790, 974, 73, 0.9, coral], [1300, 250, -8, 0.8, gold]]) anim('bob', x, y, () => boat(x, y, r, k, col));
  for (const [x, y] of [[1244, 30], [1262, 70], [1300, 106], [1300, 330], [1302, 368], [360, 916], [396, 910], [432, 914], [-140, 340], [-262, 930]]) anim('bob', x, y, () => use('buoy', x, y));
  seaLife();

  // ---------- Fahrbahn (wie Grand-Prix-Ring), Leitplanken, Rennwagen ----------
  const guard = (d) => {
    for (const [col, w] of [[ink, 8], ['#a3b2ac', 5], [cream, 2]]) line(d, col, w);
    line(d, ink, 6, 0.75, 'stroke-dasharray="1 19"');
  };
  guard('M-3000 424H86'); guard('M352 424Q368 424 370 404V210');
  guard('M430 22H566Q590 24 592 50V300');
  guard('M1046 -3000V8V190'); guard('M1058 290V452Q1056 516 990 530H790');
  add(raceSvg(raceScene(map, MANTA_TRACK), paths, c));
  car(-58, 484.5, 0, coral, gold, 7, 1);
  car(997.5, 300, -90, ink, mint, 4, 1);
  if (split) { split.top = v.slice(topFrom).join(''); for (const sp of split.sprites.slice(0, spritesBelowTop)) sp.below = true; }

  // ---------- Bucht-Leben auf dem Wasser ----------
  function seaLife() {
    // Westen: Leuchtturm, springender Manta, Zuschauerboote
    bay.sandbar(-258, 126, 62, 34);
    for (let j = 0; j < 4; j++) use('rock', -266 + ri(-40, 40), 134 + ri(-10, 18), ri(0, 180), n(u(0.6, 1.1)));
    grove(-298, 112, 0.55);
    bay.lighthouse(-236, 118, 1.05);
    anim('ring', -236, 17, () => el(-236, 17, 9, 9, '#fff6b8', 'none', 1, 0.45));
    bay.jetty(-196, 138, -120, 168, 14);
    anim('bob', -132, 196, () => bay.yacht(-132, 196, 118, 0.62, mint));
    bay.leap(-122, 262, -18, 0.82);
    for (const [x, y, r, k] of [[-372, 250, -18, 0.95], [-336, 278, -10, 0.72]]) anim('jump', x, y, () => bay.dolphin(x, y, r, k));
    for (const [x, y, r, k, col] of [[-236, 344, 82, 0.78, coral], [-340, 350, 104, 0.6, gold]]) anim('bob', x, y, () => { bay.yacht(x, y, r, k, col); for (const [dx, dy] of [[-8, -2], [6, 3], [18, -1]]) bay.fan(x + dx * k, y + dy, pick([coral, gold, mint, white])); });
    anim('drift', -330, 790, () => bay.school(-330, 790, 24)); anim('drift', -120, 900, () => bay.school(-120, 900, -12, 7));
    // Steg am Südufer der Landzunge (Boote, keine Tribüne)
    bay.jetty(-60, 694, -300, 694, 22); bay.jetty(-60, 654, -60, 694, 18);
    for (const [x, col] of [[-96, coral], [-182, gold], [-268, mint]]) { bay.jetty(x, 702, x, 762, 14); anim('bob', x + 30, 742, () => bay.yacht(x + 30, 742, 180, 0.6, col)); }
    anim('flag', -300, 692, () => bay.flag(-300, 692, gold, 0.9));
    anim('bob', -250, 842, () => bay.barge(-250, 842, -8, car));
    anim('bob', -60, 824, () => bay.speedboat(-60, 824, 62, 0.75, coral));
    anim('drift', -96, 142, () => bay.turtle(-96, 142, 30, 0.85));
    anim('drift', -378, 180, () => bay.turtle(-378, 180, -40, 1));
    bay.sandbar(-420, 884, 70, 40); grove(-420, 872, 0.75); bay.umbrella(-372, 892, coral, 0.8);
    bay.sandbar(-455, 60, 48, 28); grove(-455, 50, 0.65);
    // Buchten im Norden und Süden
    bay.jetty(152, 84, 156, 40, 14); anim('bob', 190, 22, () => bay.yacht(190, 22, 26, 0.55, coral));
    anim('drift', 150, -24, () => bay.school(150, -24, 70, 5));
    anim('bob', 666, 836, () => bay.speedboat(666, 830, 76, 0.55, gold)); anim('drift', 620, 872, () => bay.turtle(620, 872, 30, 0.7));
    anim('drift', 746, -50, () => bay.turtle(746, -50, 120, 0.55));
    // Osten
    bay.sandbar(1390, 36, 74, 40); grove(1424, 14, 0.7);
    for (const [x, y, col] of [[1342, 30, coral], [1380, 56, '#2886b9']]) bay.umbrella(x, y, col, 0.9);
    bay.towel(1362, 58, -24, coral); bay.towel(1406, 52, 18, '#2886b9');
    for (const [x, y, col] of [[1330, 46, gold], [1356, 26, white], [1398, 30, coral], [1420, 50, mint]]) anim('hop', x, y, () => bay.fan(x, y, col));
    anim('flag', 1326, 32, () => bay.flag(1326, 32, gold, 0.9)); anim('flag', 1446, 44, () => bay.flag(1446, 44, coral, 0.9));
    bay.blimp(1400, 190, -152, 0.88);
    for (const [x, y, r, k] of [[1350, 320, 196, 0.9], [1404, 350, 204, 0.66]]) anim('jump', x, y, () => bay.dolphin(x, y, r, k));
    anim('bob', 1420, 500, () => bay.speedboat(1420, 500, -28, 0.8, gold));
    anim('drift', 1232, 578, () => bay.turtle(1232, 578, 150, 0.9));
    anim('drift', 1290, 700, () => bay.school(1290, 700, 150, 10));
    bay.sandbar(1440, 748, 56, 34); grove(1428, 732, 0.62); bay.umbrella(1466, 764, gold, 0.75); bay.towel(1444, 772, 30, coral);
    bay.sandbar(1220, 964, 60, 32); grove(1220, 952, 0.7);
    anim('bob', 486, 918, () => bay.speedboat(486, 918, 84, 0.6, mint));
    // Strandgäste
    for (const [x, y, col] of [[262, 84, coral], [690, 764, '#2886b9'], [1228, 140, coral], [1206, 522, gold], [1052, 858, gold]]) bay.umbrella(x, y, col, 0.6);
    for (const [x, y] of [[236, 94], [284, 76], [716, 766], [664, 768], [1244, 176], [1190, 508], [-36, 150], [-50, 136], [760, 64], [712, 72]]) bay.fan(x, y, pick([coral, gold, mint, white]));
    for (const [x, y, k, r] of [[-210, 48, 0.9, -8], [-182, 66, 0.65, 6], [40, 784, 0.8, 14], [1310, 138, 0.8, -12], [1340, 156, 0.6, 8], [720, -80, 0.6, 0], [-350, 450, 0.9, 10]]) anim('orbit', x, y, () => bay.gull(x, y, r, k));
  }

  // Licht wie auf den anderen Karten
  add(`<rect ${all} fill="url(#p-sun)"/>`);
  add(`<rect ${all} filter="url(#p-grain)" opacity="${c.grainOpacity}"/>`);
  if (split) split.defs = [...v.join('').matchAll(/<defs>[\s\S]*?<\/defs>|<radialGradient[\s\S]*?<\/radialGradient>/g)].map((m) => m[0]).join('');
  return v.join('');
}
