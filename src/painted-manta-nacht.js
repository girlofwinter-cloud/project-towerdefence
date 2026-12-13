// Manta Bay im Albtraum "Nachtrennen an der Bucht" (B-326, docs/design/elemente/Karte-Manta-Bay-Albtraum.md):
// Delta auf die Normal-Szene. Nur Zeichnen, reine Funktionen (kein DOM, in Node testbar), Entwurfs-px (Kachel 57).
// Reihenfolge: Farben der Normal-Szene in die Nacht, Ebenen an festen Ankern, Schatten mit Kegeln, Lichter darüber.
// Bewegtes (Feuerwerk, Blitze, Funkeln, zwei schwenkende Kegel) zeichnet painted-manta-motion.js.
import { MANTA_NIGHT, MANTA_TRACK } from './config.js';
import { LAGER, lagerSvg } from './painted-manta-lager.js';
import { COAST } from './painted-manta-bucht.js';

export const P = MANTA_NIGHT;
const n = (v) => Math.round(v * 10) / 10;

// ---------- Farben ----------
const FIX = {
  '#193542': '#0a1226', '#112b39': '#081022', '#112334': '#081022',
  '#5a5e68': P.asphalt, '#6c707a': '#515878', '#3a6a2c': '#0b1a30', '#2b1a10': '#0a1022', '#f6f1e4': '#dfe4ff', '#c4452f': '#d8476a',
  '#c4d857': '#3a9c8e', '#75b93d': '#227078', '#26814c': '#175866', '#135544': '#0e3c4c', '#def077': '#78e6cc', '#345937': '#0a2436', '#dcc9a0': '#3c4064', '#a48d68': '#2c2f4e', '#f3e8cc': '#575b86', // Kiesbett
  '#cee16c': '#1d4558', '#9ec859': '#163650', '#78ae51': '#102842', '#8fae48': '#143049', '#edff92': '#3f7f8a', // Wiese
  '#fff0b5': '#5a5585', '#f5cc80': '#46406c', '#e5a563': '#352f58', '#dfad68': '#4a3f68', '#e9d199': '#4c4876', '#c9a96c': '#39345c', '#8f9d4a': '#122c44',
  '#087999': '#0c3a62', '#155581': '#0b2a4a', '#07395d': '#081d38',
  '#6dffdc': '#35f0d8', '#60ffe8': '#2fe6e0', '#bcffe3': '#47d9cf', '#ffffe9': '#8ff7ea', '#e6ffff': '#7de8ee', '#379e9f': '#14707f',
};
const toHsl = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l];
};
const toHex = (h, s, l) => {
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const k = (t) => { t = ((t % 360) + 360) % 360 / 360; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return '#' + [k(h + 120), k(h), k(h - 120)].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
};
export function nachtFarbe(hex) {
  const m = hex.toLowerCase();
  if (FIX[m]) return FIX[m];
  const [h, s, l] = toHsl(m);
  if (s < 0.14 || (l > 0.9 && s < 0.5)) return toHex(228, 0.3, 0.07 + 0.5 * l ** 1.4);
  if (h >= 70 && h < 165) return toHex(200 + (h - 70) * 0.12, 0.5, 0.06 + 0.24 * l ** 1.1);
  if (h >= 165 && h < 250) return s > 0.5 && l > 0.55 ? toHex(h, 0.7, l * 0.64) : toHex(212, Math.min(0.65, s), 0.05 + 0.36 * l);
  if (h >= 25 && h < 70) return s > 0.9 && l > 0.5 && l < 0.68 ? toHex(h, 0.95, l * 0.84) : toHex(258, 0.24, 0.08 + 0.38 * l);
  if (h >= 250 && h < 330) return toHex(h, s, l * 0.66);
  return toHex(h < 25 ? h - 16 : h, s * 0.72, l * 0.66); // Rot und Orange: Richtung Beere
}
// Texte und Masken bleiben hell (START, ZIEL, MANTA BAY; Aussparung der Mittellinie)
export const nachtFarben = (svg) => svg.split(/(<text[\s\S]*?<\/text>|<mask[\s\S]*?<\/mask>)/).map((t, i) => (i % 2 ? t : t.replace(/#[0-9a-fA-F]{6}\b/g, nachtFarbe))).join('');

// ---------- Bausteine (Halo ohne Filter: konzentrische Kreise, wie Weihnachtsdorf halo/pool) ----------
const c = (x, y, r, f, o = 1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}" opacity="${o}"/>`;
const L = (d, s, w, o = 1, t = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" opacity="${o}" stroke-linecap="round" stroke-linejoin="round" ${t}/>`;
export const neon = (d, col, w = 2, t = '') => L(d, col, w * 5.5, 0.09, t) + L(d, col, w * 2.8, 0.22, t) + L(d, col, w, 1, t) + L(d, P.light, w * 0.34, 0.75, t);
export const lamp = (x, y, col, r = 2.6) => c(x, y, r * 3.4, col, 0.14) + c(x, y, r * 1.9, col, 0.3) + c(x, y, r, col) + c(x, y, r * 0.45, P.light);
export const strand = (x0, y0, x1, y1, sag = 16, step = 17, cols = [P.gold, P.pink, P.teal]) => {
  let s = L(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag} ${x1} ${y1}`, '#05081a', 1.2, 0.9);
  const k = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / step));
  for (let i = 0; i <= k; i++) { const t = i / k; s += lamp(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 2 * sag * t * (1 - t), cols[i % cols.length], 2.2); }
  return s;
};
const stern = (x, y, r, col, o = 1) => `<path d="M${n(x)} ${n(y - r)}L${n(x + r * 0.28)} ${n(y - r * 0.28)}L${n(x + r)} ${n(y)}L${n(x + r * 0.28)} ${n(y + r * 0.28)}L${n(x)} ${n(y + r)}L${n(x - r * 0.28)} ${n(y + r * 0.28)}L${n(x - r)} ${n(y)}L${n(x - r * 0.28)} ${n(y - r * 0.28)}Z" fill="${col}" opacity="${o}"/>`;
const gast = (x, y, col, skin = '#e8b48c') => `<ellipse cx="${x + 2}" cy="${y + 4}" rx="6.5" ry="5" fill="#03061a" opacity="0.5"/><circle cx="${x}" cy="${y}" r="5.6" fill="${col}" stroke="#0a1226" stroke-width="1.6"/><circle cx="${x}" cy="${y - 2}" r="3" fill="${skin}" stroke="#0a1226" stroke-width="1"/>`;
let seed = 41;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// ---------- Wasser: Spiegelungen und Meeresleuchten (unter der Insel) ----------
function spiegel(x, y, col, len = 60, w = 14) {
  let s = '';
  for (let i = 0; i < len / 7; i++) { const yy = y + i * 7, ww = w * (1 - i / (len / 5)) * (0.6 + rnd() * 0.8), dx = (rnd() - 0.5) * 8; s += L(`M${n(x + dx - ww)} ${n(yy)}q${n(ww)} -2.4 ${n(2 * ww)} 0`, col, 2.4, n(0.62 - i * 0.05 > 0.14 ? 0.62 - i * 0.05 : 0.14)); }
  return s;
}
export function wasserEbene(coast, coastPts) {
  seed = 41;
  let s = '<g id="nacht-wasser">' + L(coast, '#35f0d8', 86, 0.07) + L(coast, '#35f0d8', 58, 0.1);
  // Plankton-Punkte entlang der Küste, nach außen gestreut
  coastPts.forEach(([x, y, nx, ny], i) => { if (i % 2) return; const d = 20 + rnd() * 26; const px = x + nx * d, py = y + ny * d; s += c(px, py, 3.6, '#4de6cb', 0.18) + c(px, py, 1.3, '#bffff1', n(0.5 + rnd() * 0.5)); });
  // Spiegelungen: Manta-Dach (Bucht), Boxengasse, Yachten
  for (const [x, col] of [[74, P.pink], [128, P.gold], [186, P.teal], [228, P.gold], [272, P.teal], [330, P.gold], [384, P.pink]]) s += spiegel(x, 742 + (x % 3) * 8, col, 70, 13);
  for (const [x, y, col] of [[30, 660, P.gold], [118, 652, P.teal], [290, 654, P.pink], [418, 700, P.gold], [190, 40, P.pink], [1196, 250, P.gold], [1214, 280, P.pink], [-132, 232, P.teal], [-236, 380, P.pink], [1318, 650, P.pink]]) s += spiegel(x, y, col, 46, 10);
  return s + '</g>';
}

// ---------- Boden: Fahrerlager-Gala links oben, Ehrenweg (flach, unter Haine und Bauten) ----------
export function bodenEbene() {
  const [px, py, pr] = LAGER.pad;
  let s = '<g id="nacht-boden">';
  // Ehrensterne entlang des Sandwegs (flach, golden)
  for (const [x, y] of [[-14, 340], [20, 312], [38, 272], [204, 298], [240, 250], [262, 232], [310, 292], [334, 348], [236, 130], [282, 142]]) s += stern(x, y, 9, P.gold, 0.18) + stern(x, y, 6, P.gold, 0.95) + stern(x, y, 2.4, P.light);
  // Vorführ-Rund des Siegerwagens: Neonringe im Boden (kein Flächenlicht: nur Linien und Punkte)
  const ring = (r) => `M${px - r} ${py}a${r} ${n(r * 0.9)} 0 1 0 ${2 * r} 0a${r} ${n(r * 0.9)} 0 1 0 ${-2 * r} 0`;
  s += neon(ring(pr + 4), P.pink, 2.2) + neon(ring(pr - 5), P.teal, 1.2);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; s += lamp(px + Math.cos(a) * (pr + 12), py + Math.sin(a) * (pr + 12) * 0.9, i % 2 ? P.gold : P.light, 2); }
  for (let y = 232; y <= 236; y += 8) s += lamp(108, y, P.gold, 2) + lamp(144, y, P.gold, 2);
  return s + '</g>';
}

// ---------- Boxengasse: roter Teppich ----------
export function teppichEbene() {
  seed = 7;
  let s = '<g id="nacht-teppich"><path d="M-200 518H340L346 541H-200Z" fill="#b01a4e" stroke="#0a1226" stroke-width="2"/>'
    + L('M-200 521.5H340', P.gold, 2, 0.95) + L('M-200 538H343', P.gold, 2, 0.95) + L('M-200 530H340', '#e0407a', 9, 0.45);
  for (let x = -190; x <= 340; x += 44) s += L(`M${x} 518q22 7 44 0`, '#ff7ab8', 2, 0.9) + lamp(x, 517, P.gold, 2.4);
  const k = [P.gold, P.pink, P.light, P.teal, '#9b7bff'];
  [-160, -96, -38, 16, 62, 112, 150, 206, 252, 300].forEach((x, i) => { s += gast(x, 529 + (i % 3) * 3, k[i % 5], ['#e8b48c', '#8a5a44', '#c98f66'][i % 3]); });
  return s + '</g>';
}

// ---------- Lichter über allem Gemalten ----------
// Fahrbahnkanten: Mittellinie mit Eckradius abtasten, parallel versetzen, Schleifen an Innenecken entfernen
export function bahn(pts, R) {
  const out = [[pts[0][0], pts[0][1]]];
  const unit = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const seg = (a, b) => { const k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6)); for (let i = 1; i <= k; i++) out.push([a[0] + (b[0] - a[0]) * i / k, a[1] + (b[1] - a[1]) * i / k]); };
  const corners = [];
  let cur = pts[0];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], d1 = unit(pts[i - 1], p), d2 = unit(p, pts[i + 1]), a = [p[0] - d1[0] * R, p[1] - d1[1] * R], b = [p[0] + d2[0] * R, p[1] + d2[1] * R];
    seg(cur, a); const from = out.length - 1;
    for (let j = 1; j <= 10; j++) { const t = j / 10; out.push([0, 1].map((q) => (1 - t) ** 2 * a[q] + 2 * (1 - t) * t * p[q] + t * t * b[q])); }
    corners.push([Math.max(0, from - 4), out.length + 6]); cur = b;
  }
  seg(cur, pts.at(-1));
  return { out, corners };
}
// lueckig: Innenschleifen bleiben als null stehen, damit Curb-Abschnitte dieselben Indizes haben
export function versatz(line, off) {
  const res = [];
  for (let i = 0; i < line.length; i++) {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const q = [line[i][0] - (b[1] - a[1]) / l * off, line[i][1] + (b[0] - a[0]) / l * off];
    let ok = true;
    for (let j = Math.max(0, i - 40); j < Math.min(line.length, i + 40); j++) if (Math.hypot(q[0] - line[j][0], q[1] - line[j][1]) < Math.abs(off) - 0.5) { ok = false; break; }
    res.push(ok ? q : null);
  }
  return res;
}
const dOf = (pts) => 'M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');

const standFrames = [[376, 430, 180], [592, 394, -90], [584, 540, 0]];
export const standPunkt = ([ox, oy, r], lx, ly) => { const a = r * Math.PI / 180; return [n(ox + Math.cos(a) * lx - Math.sin(a) * ly), n(oy + Math.sin(a) * lx + Math.cos(a) * ly)]; };
// Kamerablitz-Plätze: in den Sitzreihen der drei Tribünen
export function blitzPunkte() {
  seed = 97;
  const res = [];
  for (const f of standFrames) for (let i = 0; i < 14; i++) res.push(standPunkt(f, 6 + rnd() * 186, 2 + rnd() * 46));
  for (const p of [[20, 520], [130, 521], [232, 540], [70, 118], [232, 232]]) res.push(p);
  return res;
}

export function lichtEbene(wege, radius) {
  seed = 13;
  let s = '<g id="nacht-licht">';
  // Neon-Curbs: Türkis an beiden Fahrbahnkanten, Pink-Gold auf den Curbs der Ecken
  for (const pts of wege) {
    const { out, corners } = bahn(pts, radius);
    for (const off of [-30, 30]) s += neon(dOf(versatz(out, off).filter(Boolean)), P.teal, 1.8);
    for (const [a, b] of corners) for (const off of [-36, 36]) { const q = versatz(out, off).slice(a, b).filter(Boolean); if (q.length > 2) s += neon(dOf(q), P.pink, 2.4); }
  }
  // Startampel: schlanker Lichtbalken über der Startlinie, fünf Lampen
  s += '<rect x="108" y="446" width="13" height="78" rx="5" fill="#0a1226" stroke="#dfe4ff" stroke-width="1.6"/>';
  for (let i = 0; i < 5; i++) s += lamp(114.5, 457 + i * 14, i < 4 ? '#ff3b4d' : P.teal, 3.6);
  // Tribünen: LED-Kante rundum und Dachlichter
  standFrames.forEach((f, k) => {
    const q = [[-3, -8], [201, -8], [201, 83], [-3, 83]].map(([x, y]) => standPunkt(f, x, y));
    s += neon(dOf(q) + 'Z', [P.pink, P.teal, P.gold][k], 1.6);
    for (const lx of [33, 99, 165]) s += lamp(...standPunkt(f, lx, 79), P.light, 2.6);
  });
  // Boxen: Lichtleiste über jeder Garage, Scheinwerfer der zwei Boxenwagen und der Wagen auf der Strecke
  for (let i = 0; i < 4; i++) s += neon(`M${i * 90 - 14} 600H${i * 90 + 62}`, [P.gold, P.teal, P.pink, P.gold][i], 1.8);
  const kegel = (x, y, r, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M29 -9L74 -20Q80 -9 72 -3L30 -5ZM29 9L74 20Q80 9 72 3L30 5Z" fill="${P.light}" opacity="0.26"/>${lamp(29, -8, P.light, 2.2)}${lamp(29, 8, P.light, 2.2)}${lamp(-27, -8, '#ff3b4d', 1.8)}${lamp(-27, 8, '#ff3b4d', 1.8)}</g>`;
  s += kegel(-58, 484.5, 0) + kegel(997.5, 300, -90) + kegel(24, 571, 0, 0.85) + kegel(204, 571, 0, 0.85);
  // Fahrerlager links oben: Siegerwagen, Zelte mit Licht an der Traufe, Transporter
  s += `<g transform="translate(${LAGER.car[0]} ${LAGER.car[1]}) rotate(${LAGER.car[2]}) scale(1.25)">${lamp(29, -8, P.light, 2)}${lamp(29, 8, P.light, 2)}${lamp(-27, -8, '#ff3b4d', 1.8)}${lamp(-27, 8, '#ff3b4d', 1.8)}</g>`;
  LAGER.tents.forEach(([x, y, r, , k], i) => {
    const col = i ? P.teal : P.gold;
    s += `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">` + neon('M-27 -25Q0 -18 27 -25Q20 0 27 25Q0 18 -27 25Q-20 0 -27 -25Z', col, 1.2) + lamp(0, -3, P.light, 3.2);
    for (const [dx, dy] of [[-27, -25], [27, -25], [27, 25], [-27, 25], [0, -21.5], [23.5, 0], [0, 21.5], [-23.5, 0]]) s += lamp(dx, dy, P.gold, 1.6);
    s += '</g>';
  });
  const [tx, ty, tr] = LAGER.truck;
  s += `<g transform="translate(${tx} ${ty}) rotate(${tr})">${neon('M-44 -15H22M-44 15H22', P.pink, 1.2)}${lamp(46, -9, P.light, 2.2)}${lamp(46, 9, P.light, 2.2)}${lamp(-45, -11, '#ff3b4d', 1.8)}${lamp(-45, 11, '#ff3b4d', 1.8)}</g>`;
  s += neon(`M${LAGER.mat[0] - 30} ${LAGER.mat[1] - 20}h60v40h-60Z`, P.teal, 0.9);
  // Lichterketten: Fahrerlager, Strandbar, Boxengassen-Ufer, Stege, Ufer Nord
  s += strand(62, 190, 114, 146, 8) + strand(114, 146, 194, 148, 14) + strand(194, 148, 234, 196, 8);
  s += strand(-200, 634, -10, 636, 9) + strand(-10, 636, 58, 640, 6) + strand(588, 752, 700, 734, 12) + strand(700, 734, 806, 752, 12);
  s += strand(-60, 690, -300, 690, 10, 20) + strand(150, 84, 156, 44, 0, 14, [P.gold]) + strand(1324, 30, 1450, 46, 12);
  // Manta-Dach als Neon-Manta (Blickfang): Koordinaten des Pavillons (g(228,668,0,0.7))
  const shape = 'M-243 110Q-212 -2 -82 -8Q-46 -16 -22 5L22 5Q46 -16 82 -8Q212 -2 243 110C147 70 115 108 62 116Q18 121 4 169L0 191L-4 169Q-18 121 -62 116C-115 108 -147 70 -243 110Z';
  s += '<g id="neon-manta" transform="translate(228 668) scale(0.7)">' + neon(shape, P.teal, 4);
  for (const h of [1, -1]) {
    s += `<g transform="scale(${h} 1)">` + neon('M65 -7Q193 -6 241 106Q179 36 104 22', P.pink, 3.4) + neon('M44 81Q140 62 240 107', P.gold, 2.4)
      + neon('M26 8Q109 -30 214 66', P.pink, 2) + neon('M13 18Q32 -21 71 -16Q47 15 52 69Q65 91 83 108', P.teal, 2.2);
    for (let j = 0; j < 7; j++) s += L(`M${84 + 15 * j} ${n(35 + j * j * 0.72)}l${n(12 + j * 1.5)} ${n(39 - 4.1 * j)}`, j % 2 ? P.gold : P.pink, 3.4, 0.9);
    s += '</g>';
  }
  s += neon('M0 -8C62 20 34 114 0 183C-34 114 -62 20 0 -8Z', P.gold, 2.6) + neon('M-94 15Q0 -5 94 15L88 49Q0 35 -88 49Z', P.pink, 2.6)
    + `<text x="1" y="34" font-family="Arial, sans-serif" font-weight="900" font-size="24" text-anchor="middle" fill="#fff8dc" stroke="${P.pink}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">MANTA BAY</text></g>`;
  // Anzeigetafel, Helikopterplatz, Podest, Sonnenschirme
  s += neon('M593 70H687V108H593Z', P.teal, 1.4);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832; s += lamp(784 + Math.cos(a) * 50, 196 + Math.sin(a) * 39, i % 2 ? P.teal : P.light, 2.4); }
  s += neon('M840 676a62 30 0 1 0 124 0a62 30 0 1 0 -124 0', P.gold, 2) + lamp(900, 652, P.light, 3.5) + lamp(866, 664, P.teal, 2.8) + lamp(934, 668, P.pink, 2.8);
  for (const [x, y, col] of [[676, 740, P.pink], [724, 752, P.gold], [770, 736, P.teal], [640, 728, P.teal]]) s += neon(`M${x - 17} ${y}a17 17 0 1 0 34 0a17 17 0 1 0 -34 0`, col, 1.2) + lamp(x, y, P.light, 2.2);
  // Leuchtturm: Lampe (ohne Kegel über das Feld)
  s += `<path d="M-246 17L-360 -20L-356 44Z" fill="${P.light}" opacity="0.16"/>` + lamp(-236, 20, '#ffe58a', 8);
  return s + '</g>';
}

// ---------- Yachten und Boote beleuchten (in der jeweiligen Gruppe, fährt beim Schaukeln mit) ----------
const bootsLicht = (hulls, mast) => hulls.map(([x, y, col]) => lamp(x, y, col, 2.4)).join('') + mast;
export const YACHT_LICHT = {
  yacht: () => `<path d="M0 -46Q18 -24 16 8L13 36Q0 42 -13 36L-16 8Q-18 -24 0 -46Z" fill="none" stroke="${P.teal}" stroke-width="6" opacity="0.22"/>`
    + bootsLicht([[0, -44, P.light], [11, -26, P.gold], [-11, -26, P.gold], [15, -2, P.gold], [-15, -2, P.gold], [14, 20, P.pink], [-14, 20, P.pink], [11, 36, P.gold], [-11, 36, P.gold], [0, 40, P.teal]], strand(0, -40, 0, 24, 0, 11, [P.light, P.gold])) + `<rect x="-7" y="3" width="14" height="7" rx="3" fill="#ffe9a8"/>`,
  katamaran: () => bootsLicht([[-18, -50, P.light], [18, -50, P.light], [-24, -20, P.gold], [24, -20, P.gold], [-24, 12, P.pink], [24, 12, P.pink], [-18, 40, P.teal], [18, 40, P.teal]], strand(-20, -17, 20, -17, 4, 8) + strand(-20, 23, 20, 23, 4, 8)),
  speed: () => bootsLicht([[0, -30, P.light], [-11, 18, P.pink], [11, 18, P.teal], [0, 20, P.gold]], ''),
  barge: () => strand(-78, -30, 74, -30, 3, 16) + strand(-78, 30, 74, 30, 3, 16),
};
// Findet in der Nacht-SVG jede Boots-Gruppe (translate rotate scale) und hängt die Lichter vor ihrem Ende an
export function mitBootslicht(svg) {
  const marks = [['M0 -46Q18 -24', 'yacht'], ['url(#mb-mesh)', 'katamaran'], ['M0 -32Q15 -12', 'speed'], ['M-92 0Q-80', 'barge']];
  const tag = /<g\b[^>]*>|<\/g>/g, stack = [], ins = [];
  let m;
  while ((m = tag.exec(svg))) {
    if (m[0] !== '</g>') stack.push({ open: m[0], at: m.index + m[0].length });
    else {
      const top = stack.pop();
      if (!top || !/^<g transform="translate\([^)]*\) rotate\([^)]*\) scale/.test(top.open)) continue;
      const body = svg.slice(top.at, m.index);
      const hit = marks.find(([mk]) => body.includes(mk));
      if (hit && !/<g class="mb-anim"/.test(body)) ins.push([m.index, hit[1]]);
    }
  }
  let out = '', last = 0;
  for (const [at, kind] of ins) { out += svg.slice(last, at) + YACHT_LICHT[kind](); last = at; }
  return { svg: out + svg.slice(last), count: ins.length };
}
// Zwei Gala-Yachten zusätzlich im offenen Wasser (Gruppe wie yacht(), mit Bob-Bewegung)
export const GALA = [[30, 752, 74, 0.8, P.pink], [1302, 270, -12, 1.25, P.gold], [-150, 330, 30, 1.05, P.teal]];
export const galaYacht = ([x, y, r, k, col], i) => `<g transform="translate(${x} ${y})"><g class="mb-anim" data-mb="bob" data-x="${x}" data-y="${y}" data-phase="${i * 0.9}"><g transform="translate(${-x} ${-y})"><g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">`
  + '<ellipse cx="7" cy="10" rx="17" ry="44" fill="#03061a" opacity="0.4"/><path d="M0 -46Q18 -24 16 8L13 36Q0 42 -13 36L-16 8Q-18 -24 0 -46Z" fill="#8f9bc8" stroke="#0a1226" stroke-width="2.2"/><path d="M0 -34Q11 -18 10 4L-10 4Q-11 -18 0 -34Z" fill="#6a5580" stroke="#0a1226" stroke-width="1.4"/><rect x="-9" y="0" width="18" height="24" rx="6" fill="#b9c3ea" stroke="#0a1226" stroke-width="1.8"/>'
  + `<path d="M-14 30H14" stroke="${col}" stroke-width="5"/><circle cx="0" cy="30" r="4" fill="#fff8dc"/></g></g></g></g>`;

// ---------- Bewegtes (Figuren, eigener Ursprung 0,0) ----------
export const FIGUREN = {
  'blitz': c(0, 0, 13, P.light, 0.16) + c(0, 0, 6, P.light, 0.45) + stern(0, 0, 12, '#ffffff'),
  'funkel': c(0, 0, 4, P.teal, 0.25) + stern(0, 0, 4.5, '#d8fff6'),
};
for (const [name, col] of [['feuerwerk-gold', P.gold], ['feuerwerk-pink', P.pink], ['feuerwerk-tuerkis', P.teal]]) {
  let s = c(0, 0, 52, col, 0.07) + c(0, 0, 30, col, 0.1);
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * 6.2832 + 0.1, r1 = i % 2 ? 36 : 52, x = Math.cos(a), y = Math.sin(a);
    s += L(`M${n(x * r1 * 0.34)} ${n(y * r1 * 0.34)}Q${n(x * r1 * 0.7)} ${n(y * r1 * 0.7)} ${n(x * r1)} ${n(y * r1 + 4)}`, col, 2.6, 0.9) + c(x * r1, y * r1 + 4, 2.8, P.light) + c(x * (r1 + 9), y * (r1 + 9) + 7, 1.4, col);
  }
  FIGUREN[name] = s + c(0, 0, 4, P.light);
}
export const NB_MOTION = {
  // Feuerwerk: aufgehen und verglühen; still: Ruhelage bei reduced motion
  firework: { dur: 4.2, keys: [0, 0.12, 0.45, 0.7, 1], scale: [0.15, 0.8, 1, 1.08, 1.08], alpha: [0, 1, 0.85, 0, 0], still: { scale: 0.8, alpha: 0.7 } },
  blitz: { dur: 2.6, on: [0, 0.03, 0.09], alpha: [0, 1, 0], scale: 0.85 }, // reduced: aus
  funkel: { dur: 3.0, alpha: [0.2, 1, 0.2], still: 0.6, deck: 0.7 },
  schwenk: 0.5, // schwenkende Kegel erst nach so vielen Grad neu malen
};
export const FEUERWERK = [ // [x, y, Figur, Phase s, Maßstab]; über Wasser
  [20, 50, 'feuerwerk-pink', 0, 1], [262, 6, 'feuerwerk-gold', 1.6, 0.9], [-4, 690, 'feuerwerk-gold', 2.9, 0.72], [1150, 46, 'feuerwerk-tuerkis', 0.8, 1], [1196, 770, 'feuerwerk-pink', 2.2, 0.95],
  [-190, 40, 'feuerwerk-tuerkis', 3.4, 1.2], [1330, 200, 'feuerwerk-gold', 1.1, 1.2], [-240, 290, 'feuerwerk-pink', 2.5, 1.1], [1350, 660, 'feuerwerk-tuerkis', 3.8, 1.1], [690, -60, 'feuerwerk-gold', 2, 1],
];

// ---------- Scheinwerfer: Schatten mit ausgesparten Kegeln (wie Grand-Prix raceNightOverSvg/raceCone, ohne Filter) ----------
// src: Lampe, aim: Lichtfleck, w: halbe Breite am Ziel; sweep: Schwenk ±Grad um src, dur Sekunden (0 = steht)
export const KEGEL = [
  { id: 'tribuene-a', src: [158, 372], aim: [284, 398], w: 60, col: P.flood },
  { id: 'tribuene-b', src: [716, 188], aim: [632, 294], w: 60, col: '#cdf8ff' },
  { id: 'tribuene-c', src: [814, 534], aim: [688, 576], w: 60, col: P.flood },
  { id: 'strandbar', src: [604, 700], aim: [724, 750], w: 60, col: '#ffd9ec' },
  { id: 'podium', src: [990, 612], aim: [904, 668], w: 40, col: P.flood },
  { id: 'fahrerlager', src: [36, 92], aim: [152, 270], w: 62, col: P.flood, sweep: 15, dur: 9 },
  { id: 'yacht', src: [34, 738], aim: [196, 536], w: 48, col: '#cdf8ff', sweep: 17, dur: 11 },
];
// Flutlicht an der Strecke (Stadion-Look): Masten, die die Fahrbahn anstrahlen
for (const [i, src, aim, w] of [[1, [316, 44], [478, 112], 82], [2, [462, 624], [318, 492], 78], [3, [716, 92], [560, 140], 74],
  [4, [870, 312], [770, 446], 84], [5, [1098, 584], [942, 452], 84], [6, [1104, 196], [996, 96], 76]]) KEGEL.push({ id: `mast-${i}`, src, aim, w, col: P.flood, mast: true });
export const SCHATTEN = { farbe: P.shade, grund: 0.56, leute: 0.18, loch: 0.96 };
// Deckkräfte: Loch im Schatten (Keil), Hell-Bild (Keil, Lichtfleck), Strahl an der Lampe (Mast/Leute) und am Ziel
export const LOCH = { keil: 0.55 }, HELL = { keil: 0.28, fleck: 0.96 }, STRAHL = { mast: 0.34, leute: 0.5, ziel: 0.07 };
// Korridor entlang der Fahrbahn (voll hell) und Boxengasse; weich = halbdunkler Saum
export const STRECKE = { breit: 90, saum: 126, wasch: 0.015, box: 'M-700 512H348L372 540L356 636H-700Z' };
export const keil = ({ src: [sx, sy], aim: [ax, ay], w }) => {
  const l = Math.hypot(ax - sx, ay - sy), nx = -(ay - sy) / l, ny = (ax - sx) / l, e = 1.08;
  const bx = sx + (ax - sx) * e, by = sy + (ay - sy) * e;
  return `M${n(sx + nx * 4)} ${n(sy + ny * 4)}L${n(bx + nx * w)} ${n(by + ny * w)}Q${n(sx + (ax - sx) * 1.34)} ${n(sy + (ay - sy) * 1.34)} ${n(bx - nx * w)} ${n(by - ny * w)}L${n(sx - nx * 4)} ${n(sy - ny * 4)}Z`;
};
const fleck = ({ aim: [ax, ay], w }, fill, k = 1, o = 1) => `<ellipse cx="${ax}" cy="${ay}" rx="${n(w * 1.5 * k)}" ry="${n(w * 1.2 * k)}" fill="${fill}" opacity="${o}"/>`;
export const leuteZonen = () => [
  ...standFrames.map((f) => 'M' + [[-6, -10], [204, -10], [204, 96], [-6, 96]].map(([x, y]) => standPunkt(f, x, y).join(' ')).join('L') + 'Z'),
  'M-700 514H346V546H-700Z', 'M-30 548H356V634H-30Z',
  'M20 232C10 130 90 96 200 108S348 150 352 240S270 356 160 358S30 330 20 232Z',
  'M606 748a112 42 0 1 0 224 0a112 42 0 1 0 -224 0', 'M834 674a68 36 0 1 0 136 0a68 36 0 1 0 -136 0',
];
const BOOTE_HELL = [[30, 752, 44], [190, 22, 40], [1302, 270, 62], [-150, 330, 52], [-132, 196, 46]];
// Leute in Tagfarben: nur durch die Lichtflecken sichtbar. Schneidet die Gruppen aus der Normal-Szene und kopiert die
// benutzten Verläufe/Formen unter neuen IDs (die Szene-Defs sind nachts umgefärbt).
function element(svg, at) {
  const name = svg.slice(at + 1).match(/^[a-zA-Z]+/)[0], re = new RegExp(`<${name}\\b[^>]*?(/?)>|</${name}>`, 'g');
  re.lastIndex = at;
  let tiefe = 0, m;
  while ((m = re.exec(svg))) {
    tiefe += m[0].startsWith('</') ? -1 : m[1] ? 0 : 1;
    if (tiefe === 0) return svg.slice(at, re.lastIndex);
  }
  throw new Error('Gruppe offen: ' + svg.slice(at, at + 60));
}
export const GAESTE = [[636, 726], [662, 764], [700, 728], [742, 770], [792, 738], [812, 760], [854, 690], [956, 686], [938, 640], [262, 316], [372, 318], [690, 214], [700, 372], [762, 650], [600, 652]];
const gaeste = () => GAESTE.map(([x, y], i) => gast(x, y, [P.gold, P.pink, '#ffffff', P.teal, '#9b7bff'][i % 5], ['#f0c9a0', '#8a5a44', '#c98f66'][i % 3])).join('');
export function hellTeile(normal, lager) {
  const ab = (marke) => { const i = normal.indexOf(marke); if (i < 0) throw new Error('fehlt: ' + marke); return element(normal, i); };
  const tribuenen = standFrames.map(([x, y, r]) => ab(`<g transform="translate(${x} ${y}) rotate(${r}) scale(1 1)"`)).join('');
  const schirme = [[676, 740], [724, 752], [770, 736], [640, 728]].map(([x, y]) => ab(`<g transform="translate(${x} ${y}) `)).join('');
  const a = normal.indexOf('<ellipse cx="907" cy="684"'), b = normal.indexOf('<g transform="translate(676 740) ');
  if (a < 0 || b < a) throw new Error('Podest fehlt');
  const t0 = normal.indexOf('<path d="M-3000 514H336'), t1 = normal.indexOf('<g transform="translate(228 668)');
  if (t0 < 0 || t1 < t0) throw new Error('Boxengasse fehlt');
  const bahnTag = (ab('<g class="path">') + ab('<g transform="translate(-58 484.5)') + ab('<g transform="translate(997.5 300)'))
    .replace(/<path class="race-layer"[^>]*filter="url\(#p-race-grain\)"[^>]*\/>/, '').replace(/ filter="url\(#p-wob\)"/g, '')
    .replace(/(url\(#|id=")(p-(?:karo|race-[a-z]+))/g, '$1$2-hell');
  let koerper = normal.slice(t0, t1) + bahnTag + lager + tribuenen + normal.slice(a, b) + schirme + teppichEbene().replace('id="nacht-teppich"', 'id="nacht-teppich-hell"') + gaeste();
  const defs = new Map(), sammle = (s) => {
    for (const [, id] of s.matchAll(/(?:url\(#|href="#)(mb-[\w-]+)/g)) {
      if (defs.has(id)) continue;
      const i = normal.search(new RegExp(`<[a-zA-Z]+ id="${id}"`));
      if (i < 0) continue;
      const el = element(normal, i); defs.set(id, el); sammle(el);
    }
  };
  sammle(koerper);
  const um = (s) => s.replace(/(url\(#|href="#|id=")(mb-[\w-]+)/g, (m, p, id) => (defs.has(id) ? `${p}${id}-hell` : m));
  return { defs: [...defs.values()].map(um).join(''), koerper: um(koerper), gaeste: gaeste() };
}
// kegel: welche Kegel Licht geben (im Spiel nur die festen, die schwenkenden zeichnet die Bewegung);
// die Lampen an der Quelle stehen immer. Liefert das SVG und darin die Schatten-Gruppe (für Bildchen und Schwenk).
export function scheinwerferEbene({ pre = 'nk', box = [-700, -300, 2600, 1500], hell = null, strecke = '', kegel = KEGEL } = {}) {
  const [x, y, w, h] = box, all = `x="${x}" y="${y}" width="${w}" height="${h}"`;
  let defs = `<radialGradient id="${pre}-loch"><stop offset="0" stop-color="#000"/><stop offset="0.6" stop-color="#000" stop-opacity="0.9"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;
  kegel.forEach((k, i) => {
    defs += `<linearGradient id="${pre}-k${i}" gradientUnits="userSpaceOnUse" x1="${k.src[0]}" y1="${k.src[1]}" x2="${k.aim[0]}" y2="${k.aim[1]}"><stop offset="0" stop-color="${k.col}" stop-opacity="${STRAHL[k.mast ? 'mast' : 'leute']}"/><stop offset="1" stop-color="${k.col}" stop-opacity="${STRAHL.ziel}"/></linearGradient>`;
  });
  const korr = (col, saum, kern) => `<path d="${strecke}" fill="none" stroke="${col}" stroke-width="${STRECKE.saum}" stroke-linejoin="round" opacity="${saum}"/><path d="${strecke}" fill="none" stroke="${col}" stroke-width="${STRECKE.breit}" stroke-linejoin="round" opacity="${kern}"/>`
    + `<path d="${STRECKE.box}" fill="${col}" opacity="${kern}"/>`;
  const hole = korr('#000', 0.18, 0.5) + `<ellipse cx="228" cy="724" rx="230" ry="110" fill="url(#${pre}-loch)" opacity="0.6"/>` + kegel.map((k) => `<path d="${keil(k)}" fill="#000" opacity="${LOCH.keil}"/>` + fleck(k, `url(#${pre}-loch)`, 1, SCHATTEN.loch)).join('')
    + BOOTE_HELL.map(([bx, by, r]) => `<circle cx="${bx}" cy="${by}" r="${r}" fill="url(#${pre}-loch)"/>`).join('');
  defs += `<mask id="${pre}-m" maskUnits="userSpaceOnUse" ${all}><rect ${all} fill="#fff"/>${hole}</mask>`;
  defs += `<radialGradient id="${pre}-licht"><stop offset="0" stop-color="#fff"/><stop offset="0.68" stop-color="#fff" stop-opacity="0.92"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  defs += `<mask id="${pre}-h" maskUnits="userSpaceOnUse" ${all}><rect ${all} fill="#000"/>` + (strecke ? korr('#fff', 0.1, 0.36) : '') + kegel.map((k) => `<path d="${keil(k)}" fill="#fff" opacity="${HELL.keil}"/>` + fleck(k, `url(#${pre}-licht)`, HELL.fleck)).join('') + '</mask>';
  if (hell) defs += hell.defs;
  const licht = hell ? `<g class="nk-hell" mask="url(#${pre}-h)">${hell.koerper}</g>` : '';
  const schatten = `<g mask="url(#${pre}-m)"><rect ${all} fill="${SCHATTEN.farbe}" opacity="${SCHATTEN.grund}"/>`
    + leuteZonen().map((d) => `<path d="${d}" fill="${SCHATTEN.farbe}" opacity="${SCHATTEN.leute}"/>`).join('') + '</g>';
  const strahlen = kegel.map((k, i) => `<path d="${keil(k)}" fill="url(#${pre}-k${i})"/>`).join(''); // ohne Lichtkreis am Ziel (Mensch 13.12.)
  // schlanke Lampen an der Quelle (steht fest, nur der Strahl schwenkt)
  const mast = (k) => { const a = Math.atan2(k.aim[1] - k.src[1], k.aim[0] - k.src[0]) * 180 / Math.PI + 90;
    return `<g transform="translate(${k.src[0]} ${k.src[1]})"><ellipse cx="10" cy="13" rx="16" ry="9" fill="#020512" opacity="0.6"/><path d="M-7 16L-3 0M7 16L3 0M-6 11L5 6M-5 6L6 11" stroke="#0a1226" stroke-width="4.6" stroke-linecap="round"/><path d="M-7 16L-3 0M7 16L3 0M-6 11L5 6M-5 6L6 11" stroke="#8f9ac4" stroke-width="2" stroke-linecap="round"/>`
      + `<g transform="rotate(${n(a)})"><rect x="-17" y="-8" width="34" height="14" rx="3" fill="#39406a" stroke="#0a1226" stroke-width="2.4"/>${lamp(-10, -2, '#ffe9a0', 3.6)}${lamp(0, -2, '#ffe9a0', 3.6)}${lamp(10, -2, '#ffe9a0', 3.6)}</g></g>`; };
  const lampen = KEGEL.map((k) => k.mast ? mast(k) : `<ellipse cx="${k.src[0] + 3}" cy="${k.src[1] + 5}" rx="9" ry="6" fill="#020512" opacity="0.6"/><circle cx="${k.src[0]}" cy="${k.src[1]}" r="7.5" fill="#39406a" stroke="#0a1226" stroke-width="2.4"/>` + lamp(k.src[0], k.src[1], k.col === P.flood ? '#ffe9a0' : k.col, 4)).join('');
  const wasch = strecke ? `<g class="nk-strecke"><path d="${strecke}" fill="none" stroke="${P.wash}" stroke-width="74" stroke-linejoin="round" opacity="${STRECKE.wasch}"/><path d="${STRECKE.box}" fill="${P.wash}" opacity="0.02"/></g>` : '';
  const dunkel = `<g class="nk-schatten">${schatten}</g>`;
  return { svg: `<defs>${defs}</defs>${dunkel}${licht}${wasch}<g class="nk-strahl">${strahlen}</g><g class="nk-lampen">${lampen}</g>`, schatten: dunkel, defs: `<defs>${defs}</defs>` };
}

// ---------- Zusammenbau ----------
// Küstenpunkte mit Außennormale (Plankton und Funkeln)
function kuestenPunkte() {
  const pts = [], nums = COAST.match(/-?[\d.]+/g).map(Number);
  for (let i = 0, cur = [nums[0], nums[1]]; 2 + i + 6 <= nums.length; i += 6) {
    const [a, b, c2, d, e, f] = nums.slice(2 + i, 8 + i);
    if (Math.abs(cur[0]) < 1700 && Math.abs(cur[1]) < 1200) {
      const k = Math.max(2, Math.round(Math.hypot(e - cur[0], f - cur[1]) / 11));
      for (let j = 0; j < k; j++) {
        const t = j / k, m = 1 - t;
        const at = (q) => m ** 3 * cur[q] + 3 * m * m * t * [a, b][q] + 3 * m * t * t * [c2, d][q] + t ** 3 * [e, f][q];
        const dv = (q) => 3 * m * m * ([a, b][q] - cur[q]) + 6 * m * t * ([c2, d][q] - [a, b][q]) + 3 * t * t * ([e, f][q] - [c2, d][q]);
        const l = Math.hypot(dv(0), dv(1)) || 1;
        pts.push([at(0), at(1), dv(1) / l, -dv(0) / l]); // Uhrzeigersinn-Kontur: (dy, -dx) zeigt nach außen
      }
    }
    cur = [e, f];
  }
  return pts;
}
// Plätze der Figuren: [x, y, Phase s]
export function figurenPlaetze() {
  const blitze = blitzPunkte().map(([x, y], k) => [x, y, Math.round((k * 0.37 % NB_MOTION.blitz.dur) * 100) / 100]);
  let z = 5;
  const zufall = () => (z = (z * 16807) % 2147483647) / 2147483647;
  const funkel = kuestenPunkte().filter((_, k) => k % 7 === 0)
    .map(([x, y, nx, ny]) => { const d = 24 + zufall() * 22; return [Math.round(x + nx * d), Math.round(y + ny * d), Math.round(zufall() * 30) / 10]; })
    .filter(([x, y]) => x > -420 && x < 1560 && y > -200 && y < 1000);
  return { blitze, funkel, feuerwerk: FEUERWERK };
}

const muss = (s, at) => { const i = s.indexOf(at); if (i < 0) throw new Error('Manta-Nacht: Anker fehlt: ' + at.slice(0, 60)); return i; };
const vor = (s, at, add) => { const i = muss(s, at); return s.slice(0, i) + add + s.slice(i); };

// Normal-SVG (buildPaintedSvg, Manta) -> Nacht-SVG. paths: Wege der Szene (Entwurfs-px), far: so weit laufen sie über
// den Canvas hinaus, box: gemalte Fläche { x, y, w, h }. split (Spiel): bewegliche Teile fehlen im Standbild, die zwei
// schwenkenden Kegel auch; split.night bekommt, was die Bewegung dafür braucht.
export function mantaNachtSvg(normal, { paths, far = 0, box, split = null }) {
  let s = nachtFarben(normal).replace(/<rect [^>]*fill="url\(#p-sun\)"\/>/, ''); // kein Sonnenlicht, kein Flächenlicht
  s = vor(s, `<path d="${COAST}" fill="url(#mb-meadow)"`, wasserEbene(COAST, kuestenPunkte()));
  const nachSpur = s.indexOf('/>', muss(s, '<path d="M-3000 543H352')) + 2;
  s = s.slice(0, nachSpur) + teppichEbene() + s.slice(nachSpur);
  const weit = Math.max(700, far); // Wege bis über jeden Bildrand
  const wege = paths.map((p) => p.map((q) => [...q]));
  wege[0][0][0] = -weit;
  wege[0].at(-1)[1] = -weit;
  const hell = hellTeile(normal, lagerSvg());
  const strecke = wege.map((p) => 'M' + bahn(p, MANTA_TRACK.radius).out.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join('L')).join('');
  const kegel = split ? KEGEL.filter((k) => !k.sweep) : KEGEL;
  const nacht = scheinwerferEbene({ hell, strecke, kegel, box: [box.x, box.y, box.w, box.h].map(Math.round) });
  const licht = bodenEbene() + lichtEbene(wege, MANTA_TRACK.radius);
  const yachten = split ? '' : GALA.map(galaYacht).join('');
  // Reihenfolge: Gemaltes (mit Gästen, damit der Kegel nur aufhellt) -> Schatten mit Kegeln -> Lichter (voll hell)
  const korn = s.match(/<rect [^>]*filter="url\(#p-grain\)"[^>]*\/>/)[0];
  s = vor(s, korn, nachtFarben(hell.gaeste) + yachten + '<g id="nacht-kegel">' + nacht.svg + '</g>' + licht);
  s = mitBootslicht(s).svg;
  if (!split) return s;
  split.defs = nachtFarben(split.defs);
  split.shared = nachtFarben(split.shared);
  for (const sp of split.sprites) sp.svg = mitBootslicht(nachtFarben(sp.svg)).svg;
  GALA.forEach((yacht, i) => split.sprites.push({ kind: 'bob', x: yacht[0], y: yacht[1], phase: i * 0.9, svg: mitBootslicht(galaYacht(yacht, i)).svg, below: true }));
  const innen = (doc) => doc.slice(muss(doc, '>') + 1, doc.lastIndexOf('</g></svg>')).replace(/<g transform="translate\([^)]*\) scale\([^)]*\)">/, '');
  split.night = {
    shadow: nacht.defs + nacht.schatten, // dunkelt die Bildchen in Ruhelage ab
    open: innen(s.replace(nacht.schatten, '')), // alles ohne Schatten: scheint im schwenkenden Kegel durch
    hell: nacht.defs + hell.koerper, // Leute und Bauten in Tagfarben
    licht, // Lichter über dem Hell-Bild
    kegel: KEGEL.filter((k) => k.sweep),
    ...figurenPlaetze(),
  };
  return s;
}
