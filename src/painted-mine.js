// B-282: Bergwerk Variante 2 "Canyon" (Bauvorlage docs/design/elemente/Karte-Bergwerk.md): Gleisweg, natürlich geformter
// Berg mit Gipfeln, Zwergengesicht-Stollentore, Bergtor mit Felswand oben, Zwergensiedlung mit Canyonwänden, Seilbahn,
// zwei Festungen an den Ausgängen und Bronzegong als Wellenanzeige im oberen Rand.
// Reine Funktionen (kein DOM, in Node testbar), nur Zeichnen. Maße wie die Bauvorlage in Rahmen-px (Bild 900 x 660,
// Feld ab FRAME_MARGIN, Kachel = TILE); render-painted.js setzt die Gruppen mit frameGroup in seine Entwurfs-Einheiten.
// Nur der Gleisweg rechnet in Entwurfs-px (gleiche Teilstücke und Verlängerungen wie die anderen Wege).
// Neu gegenüber den anderen Karten (begründet in der Bauvorlage: kommt in keiner Karte vor): Berg, Tore, Gleis,
// Canyonwände, Siedlung, Zwerge, Gong, Seilbahn. Wiederverwendet: Wegschichtung, Teilstücke, Büschel, Kiesel, weiche
// Bodenflecken, Bodenschatten, Laternen-Glow; Rauch kommt aus der Bewegungsschicht (nm-maps/mine.js, Art smoke).
import { TILE, PAINTED_STYLE, FRAME_MARGIN as M, NM_MOTION } from './config.js';

const U = PAINTED_STYLE.unit;
const K = TILE / U; // Entwurfs-px -> Rahmen-px
const T = TILE;
const f = (n) => Math.round(n * 10) / 10;
const key = (c, r) => `${c},${r}`;
// Mitte einer Kachel in Rahmen-px
export const tileMid = (c, r) => [M + T * c + T / 2, M + T * r + T / 2];
// Rahmen-px <-> Entwurfs-px (Feld ab 0,0)
const toDesign = (x, y) => [(x - M) / K, (y - M) / K];
const boxToDesign = ([x0, y0, x1, y1]) => [...toDesign(x0, y0), ...toDesign(x1, y1)];
// Gruppe in Rahmen-px innerhalb der Entwurfs-Gruppe von render-painted.js
export const frameGroup = (svg) => `<g transform="scale(${f((1 / K) * 1000) / 1000}) translate(${-M} ${-M})">${svg}</g>`;

function rng(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

// ---------- Berg (Bauvorlage "Berg") ----------
export const MINE_BODY = [[408, 318], [430, 298], [480, 284], [560, 278], [640, 282], [700, 292], [738, 318], [742, 348], [733, 358], [688, 362],
  [684, 400], [676, 420], [640, 430], [590, 426], [540, 432], [500, 442], [490, 470], [502, 520], [484, 560], [440, 580], [380, 586], [320, 582],
  [272, 568], [256, 540], [254, 490], [258, 454], [206, 448], [200, 420], [214, 392], [222, 382], [290, 376], [360, 378], [404, 374], [414, 372], [414, 326]];
// Gipfel: [Spitze x, Spitze y, Fuß links x, Fuß rechts x, Fuß y]
export const MINE_PEAKS = [[560, 222, 488, 640, 360], [470, 262, 414, 530, 345], [655, 250, 595, 720, 340], [520, 292, 460, 590, 380],
  [612, 298, 552, 680, 392], [490, 332, 440, 560, 422], [580, 340, 520, 650, 428], [650, 350, 610, 684, 418], [232, 404, 204, 262, 452],
  [300, 392, 256, 360, 470], [360, 384, 300, 420, 482], [440, 384, 396, 500, 472], [480, 352, 450, 540, 445], [290, 452, 258, 350, 548],
  [350, 432, 292, 420, 572], [420, 440, 360, 482, 578], [468, 470, 420, 502, 550]];
const VEINS = [0, 2, 4, 6, 10, 11, 14, 15];
export const MOUNT_CRYSTALS = [[600, 404, 0.8], [330, 540, 0.8], [430, 520, 0.7]]; // Spieltest Mensch 04.12.: höchstens 3 am Berg
// Flanken mit festem Versatz j_k = sin(i * 7.3 + k * 2.1) (fertige Polygone wie PEAK_POLYS der Bauvorlage)
function peakPoly([ax, ay, bl, br, by], i) {
  const j = [0, 1, 2, 3, 4, 5].map((k) => Math.sin(i * 7.3 + k * 2.1));
  const L = [], R = [];
  for (let k = 1; k <= 3; k++) {
    const t = k / 4;
    L.push([f(bl + (ax - bl) * t + j[k - 1] * 3), f(by + (ay - by) * t + j[k + 2] * 2)]);
    R.push([f(ax + (br - ax) * t + j[k] * 3), f(ay + (by - ay) * t + j[k + 1] * 2)]);
  }
  return [[bl, by], ...L, [ax - 3, ay + 3], [ax, ay], [ax + 3, ay + 3], ...R, [br, by]];
}
export const PEAK_POLYS = MINE_PEAKS.map(peakPoly);
// Startpunkte (x0, y0) der Erzadern (oben am Gipfel), Rahmen-px; B-287b: Lichtschein im Albtraum
export const VEIN_STARTS = VEINS.map((i) => { const [ax, ay, bl, , by] = MINE_PEAKS[i]; return [f(ax - (ax - bl) * 0.15), f(ay + (by - ay) * 0.3)]; });

export function inPoly(x, y, poly) {
  let c = false;
  for (let i = 0, k = poly.length - 1; i < poly.length; k = i++) {
    const [xi, yi] = poly[i], [xk, yk] = poly[k];
    if ((yi > y) !== (yk > y) && x < ((xk - xi) * (y - yi)) / (yk - yi) + xi) c = !c;
  }
  return c;
}
// Liegt der Rahmen-Punkt im gemalten Berg (Fuß oder Gipfel)?
export const inMountain = (x, y) => inPoly(x, y, MINE_BODY) || PEAK_POLYS.some((p) => inPoly(x, y, p));

// Geschlossene Catmull-Rom-Kurve (Bergfuß)
function smoothPath(pts) {
  const n = pts.length;
  let d = `M${pts[0].join(' ')}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`;
  }
  return d + ' Z';
}

// ---------- Lagen im Rand (Bauvorlage "Rand: Zwergensiedlung", Rahmen-px) ----------
export const MINE_LAYOUT = {
  homes: { l: [92, 156, 220, 300, 372], r: [84, 150, 228, 300, 360] },
  statue: [22, 120, 0.8],
  forgeLeft: [26, 438], smith: [14, 452],
  crystalRight: [884, 120, 1.1], miner: [885, 196], // B-283: Hauer 11 px weiter außen (Vorlage 874), sonst ragt die schwingende Hacke ins Feld
  oreRight: [880, 400], guard: [878, 430],
  housesBottom: [[150, 646, 40, 1, false], [262, 646, 40, 2, true], [650, 646, 40, 1, false], [760, 648, 38, 2, false]],
  oreBottom: [[200, 650], [700, 652]], forgeBottom: [360, 650], cart: [540, 650],
  housesTop: [[170, 44, 40, 1], [270, 46, 38, 2], [740, 44, 40, 1]], forgeTop: [640, 46],
  horn: [498, 44], lantern: [468, 34], portal: 430,
  ropeway: { masts: [60, 450, 840], buckets: [150, 330, 560, 740] },
  fortressSmoke: [[14, 440], [888, 408]],
  fortressScaleX: 0.88,
};
// Rauch über Schornsteinen, Essen und Festungen in Spiel-px (Feld ab 0,0) für die Bewegungsschicht
export function mineSmokePoints() {
  const L = MINE_LAYOUT;
  const house = ([x, y, w]) => [x + w / 2 - 8, y - 48];
  const forge = ([x, y]) => [x + 10, y - 42];
  const pts = [...L.fortressSmoke, forge(L.forgeLeft), forge(L.forgeBottom), forge(L.forgeTop), ...L.housesBottom.map(house), ...L.housesTop.map(house)];
  return pts.map(([x, y]) => [f(x - M), f(y - M)]);
}

// ---------- Szene ----------
// Tore (Öffnungen und Ausgänge der Stollen), Gong (als Wellenfahne, Box im Rand) und Festungen (als Burgen) der Karte.
// Lagen in Entwurfs-px wie die übrigen Teile der Szene; Tore zusätzlich mit Kachel.
// Wellenanzeige als Gong-Fahne aus G (box, disc in Rahmen-px), auch für die Küstenwache (theme.painted.gong)
export function gongFlag(G) {
  const [gx, gy] = toDesign(G.disc[0], G.disc[1]);
  return { kind: 'gong', tx: f(gx), ty: f(gy), s: 1, box: boxToDesign(G.box) };
}
export function mineScene(map, pal) {
  const lanes = [[map.waypoints, map.tunnels || []], ...(map.extraPaths || []).map((w, i) => [w, map.extraTunnels?.[i] || []])];
  const gates = [];
  const add = (c, r, kind) => { if (!gates.some((g) => g.c === c && g.r === r)) gates.push({ c, r, kind }); };
  for (const [wp, tunnels] of lanes) for (const [i] of tunnels) add(wp[i][0], wp[i][1], 'profile');
  for (const [wp, tunnels] of lanes) for (const [, j] of tunnels) add(wp[j][0], wp[j][1], 'face');
  const G = pal.gong;
  const box = boxToDesign(G.box);
  const [gx, gy] = toDesign(G.disc[0], G.disc[1]);
  const gong = { kind: 'gong', tx: f(gx), ty: f(gy), s: 1, box };
  return { gates, gong };
}
// Festung am Ausgang (edge: Seite und Kantenpunkt in Entwurfs-px): Felsmassiv vom Bildrand bis höchstens zur Feldkante,
// Tor auf Höhe des Wegs; Box ganz im Rand (Banner bis 112 px über dem Tor, Fels bis 90 px darunter)
export function fortressAt(edge) {
  const y = f(edge.y * K + M), left = edge.side === 'left';
  const box = boxToDesign(left ? [0, y - 112, M, y + 90] : [M + 20 * T, y - 112, 2 * M + 20 * T, y + 90]);
  return { kind: 'fortress', side: left ? 'l' : 'r', y, tx: f(box[0]), ty: f(box[1]), s: 1, box };
}

// ---------- Formen (Rahmen-px) ----------
function tuft(x, y, col, sc = 1) {
  const k = sc * 5;
  return `<path d="M${f(x - k)} ${f(y)} Q${f(x - k * 0.6)} ${f(y - k * 1.2)} ${f(x - k * 0.2)} ${f(y - k * 1.6)} M${f(x)} ${f(y)} L${f(x + k * 0.1)} ${f(y - k * 2)} M${f(x + k)} ${f(y)} Q${f(x + k * 0.7)} ${f(y - k * 1.1)} ${f(x + k * 0.3)} ${f(y - k * 1.5)}" fill="none" stroke="${col}" stroke-width="${f(1.6 * sc)}" stroke-linecap="round"/>`;
}
// B-287b: crystal, lantern, bucketSvg und hash3 nutzt auch der Albtraum-Look (nm-maps/mine.js)
export function crystal(x, y, sc, C) {
  const [a, b] = C.crystal, INK = C.ink;
  return `<g class="m-crystal">${[[-6, 0, 14, -0.3], [0, 2, 20, 0], [6, 1, 13, 0.35]].map(([dx, dy, h, ang]) => {
    const bx = x + dx * sc, by = y + dy * sc, tx = bx + Math.sin(ang) * h * sc, ty = by - Math.cos(ang) * h * sc, w = 4 * sc;
    return `<path d="M${f(bx - w)} ${f(by)} L${f(tx - w * 0.6)} ${f(ty + 3 * sc)} L${f(tx)} ${f(ty)} L${f(tx + w * 0.6)} ${f(ty + 3 * sc)} L${f(bx + w)} ${f(by)} Z" fill="${a}" stroke="${INK}" stroke-width="${f(Math.max(1, 1.6 * sc))}" stroke-linejoin="round"/>`
      + `<path d="M${f(bx)} ${f(by)} L${f(tx)} ${f(ty)}" stroke="${b}" stroke-width="${f(1.4 * sc)}"/>`;
  }).join('')}</g>`;
}
function boulder(x, y, sc, C) {
  const w = 18 * sc, h = 13 * sc, [rl, r, rd] = C.rock, INK = C.ink;
  return `<g><ellipse cx="${f(x + 2 * sc)}" cy="${f(y + h * 0.75)}" rx="${f(w * 1.05)}" ry="${f(h * 0.35)}" fill="${INK}" opacity="0.22"/>`
    + `<path d="M${f(x - w)} ${f(y + h * 0.6)} Q${f(x - w * 1.05)} ${f(y - h * 0.4)} ${f(x - w * 0.35)} ${f(y - h)} Q${f(x + w * 0.3)} ${f(y - h * 1.25)} ${f(x + w * 0.85)} ${f(y - h * 0.3)} Q${f(x + w * 1.1)} ${f(y + h * 0.4)} ${f(x + w * 0.7)} ${f(y + h * 0.7)} Z" fill="${r}" stroke="${INK}" stroke-width="${f(Math.min(3, 2 * sc))}" stroke-linejoin="round"/>`
    + `<path d="M${f(x - w * 0.6)} ${f(y - h * 0.3)} Q${f(x - w * 0.3)} ${f(y - h * 0.9)} ${f(x + w * 0.3)} ${f(y - h * 0.8)}" fill="none" stroke="${rl}" stroke-width="${f(3 * sc)}" stroke-linecap="round"/>`
    + `<path d="M${f(x + w * 0.1)} ${f(y + h * 0.65)} Q${f(x + w * 0.7)} ${f(y + h * 0.4)} ${f(x + w * 0.8)} ${f(y - h * 0.1)}" fill="none" stroke="${rd}" stroke-width="${f(3 * sc)}" stroke-linecap="round" opacity="0.8"/>`
    + `<path d="M${f(x - w * 0.75)} ${f(y - h * 0.35)} Q${f(x - w * 0.4)} ${f(y - h * 1.05)} ${f(x + w * 0.05)} ${f(y - h * 0.95)} Q${f(x - w * 0.2)} ${f(y - h * 0.55)} ${f(x - w * 0.75)} ${f(y - h * 0.35)} Z" fill="${C.rune}" stroke="${INK}" stroke-width="1"/></g>`;
}
export function lantern(x, y, C) {
  const INK = C.ink;
  return `<g class="m-lantern"><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 14}" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="${y - 4}" r="11" fill="url(#m-glow)"/>`
    + `<rect x="${x - 3.5}" y="${y - 9}" width="7" height="9" rx="1.5" fill="${C.goldA}" stroke="${INK}" stroke-width="1.5"/>`
    + `<path d="M${x - 4.5} ${y - 9} L${x} ${y - 13} L${x + 4.5} ${y - 9}" fill="${C.dwarf.boot}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/></g>`;
}
function oreCart(x, y, C) {
  const INK = C.ink;
  return `<g><rect x="${x - 13}" y="${y - 10}" width="26" height="13" rx="2" fill="${C.gravel[2]}" stroke="${INK}" stroke-width="2"/>`
    + `<path d="M${x - 11} ${y - 10} q4 -7 9 -4 q5 -6 9 -1 q4 -3 4 5 Z" fill="${C.crystal[0]}" stroke="${INK}" stroke-width="1.6"/><path d="M${x - 13} ${y - 4} H${x + 13}" stroke="${C.gravel[1]}" stroke-width="1.5"/>`
    + `<circle cx="${x - 7}" cy="${y + 4}" r="3.6" fill="${C.rail}" stroke="${INK}" stroke-width="1.5"/><circle cx="${x + 7}" cy="${y + 4}" r="3.6" fill="${C.rail}" stroke="${INK}" stroke-width="1.5"/></g>`;
}
// Zwerg (Grundfigur, Fußpunkt 0,0, ohne Maßstab): o = { smock, beard, tool, dir, horns, lampHelm }.
// B-283: Die Zwerge stehen nicht mehr im festen Bild, sondern in der Bewegungsschicht (nm-maps/mine.js, Maßstab
// DWARF_SCALE). Darum getrennt: body (wippt, mit Axt und Horn), tool (Hammer, Hacke: schwingt um die Hand pivot),
// lamp (Schein der Grubenlampe [x, y, r], m-glow als weicher Fleck). Ohne transform (svg-figure.js liest keine):
// der gedrehte Hammerkopf steht als Vieleck da.
export const DWARF_SCALE = 1.35;
export function dwarfFigure(o, C) {
  const x = 0, y = 0, D = C.dwarf, INK = C.ink, s = o.dir || 1, [wd] = C.wood;
  const rot = (px, py) => { const a = (45 * s * Math.PI) / 180, cx = 12 * s, cy = -24; return `${f(cx + (px - cx) * Math.cos(a) - (py - cy) * Math.sin(a))} ${f(cy + (px - cx) * Math.sin(a) + (py - cy) * Math.cos(a))}`; };
  const hx = 10 * s - 4;
  const tool = {
    hammer: `<line x1="${x + 4 * s}" y1="${y - 13}" x2="${x + 13 * s}" y2="${y - 22}" stroke="${wd}" stroke-width="2.4" stroke-linecap="round"/><path d="M${rot(hx, -27)} L${rot(hx + 8, -27)} L${rot(hx + 8, -21)} L${rot(hx, -21)} Z" fill="${D.helm}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`,
    pick: `<line x1="${x + 4 * s}" y1="${y - 12}" x2="${x + 14 * s}" y2="${y - 24}" stroke="${wd}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x + 7 * s} ${y - 27} Q${x + 15 * s} ${y - 29} ${x + 21 * s} ${y - 20}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M${x + 7 * s} ${y - 27} Q${x + 15 * s} ${y - 29} ${x + 21 * s} ${y - 20}" fill="none" stroke="${D.helm}" stroke-width="2" stroke-linecap="round"/>`,
    axe: `<line x1="${x + 8 * s}" y1="${y + 1}" x2="${x + 8 * s}" y2="${y - 30}" stroke="${wd}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x + 8 * s} ${y - 29} q${7 * s} -2 ${8 * s} 6 q${-4 * s} 1 ${-8 * s} 3 Z" fill="${D.axe}" stroke="${INK}" stroke-width="1.4"/>`,
    horn: `<path d="M${x + 3 * s} ${y - 19} q${10 * s} -2 ${16 * s} -10 l${3 * s} 4 q${-8 * s} 8 ${-18 * s} 9 Z" fill="${C.horn}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`,
    push: '',
  }[o.tool || 'push'];
  const swings = o.tool === 'hammer' || o.tool === 'pick';
  const body = `<ellipse cx="${x}" cy="${y + 1}" rx="9" ry="2.6" fill="${INK}" opacity="0.25"/>`
    + `<rect x="${x - 6}" y="${y - 5}" width="5" height="6" rx="1.5" fill="${D.boot}" stroke="${INK}" stroke-width="1.4"/><rect x="${x + 1}" y="${y - 5}" width="5" height="6" rx="1.5" fill="${D.boot}" stroke="${INK}" stroke-width="1.4"/>`
    + `<path d="M${x - 8} ${y - 4} Q${x - 9} ${y - 17} ${x} ${y - 18} Q${x + 9} ${y - 17} ${x + 8} ${y - 4} Z" fill="${o.smock}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
    + `<rect x="${x - 8}" y="${y - 9}" width="16" height="3" fill="${D.belt}" stroke="${INK}" stroke-width="1"/><rect x="${x - 1.5}" y="${y - 9.5}" width="3" height="4" fill="${C.gold}" stroke="${INK}" stroke-width="0.8"/>`
    + `<circle cx="${x}" cy="${y - 22}" r="6" fill="${D.skin}" stroke="${INK}" stroke-width="1.6"/>`
    + `<path d="M${x - 6} ${y - 21} Q${x - 7} ${y - 9} ${x + 1 * s} ${y - 7} Q${x + 7} ${y - 10} ${x + 6} ${y - 21} Q${x} ${y - 17} ${x - 6} ${y - 21} Z" fill="${o.beard}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`
    + `<circle cx="${x + 2 * s}" cy="${y - 20.5}" r="1.6" fill="${D.cheek}" stroke="${INK}" stroke-width="0.6"/>`
    + `<path d="M${x - 6.5} ${y - 24} Q${x - 6} ${y - 31} ${x} ${y - 31} Q${x + 6} ${y - 31} ${x + 6.5} ${y - 24} Z" fill="${D.helm}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`
    + `<path d="M${x - 7.5} ${y - 24} H${x + 7.5}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/><path d="M${x - 7.5} ${y - 24} H${x + 7.5}" stroke="${C.rune}" stroke-width="1"/>`
    + (o.horns ? `<path d="M${x - 6} ${y - 28} q-6 -1 -6 -7 q3 3 7 3 Z M${x + 6} ${y - 28} q6 -1 6 -7 q-3 3 -7 3 Z" fill="${C.horn}" stroke="${INK}" stroke-width="1.2"/>` : '')
    + (o.lampHelm ? `<circle cx="${x}" cy="${y - 28}" r="2" fill="${C.goldLight}" stroke="${INK}" stroke-width="0.8"/>` : '')
    + (swings ? '' : tool);
  return { body, tool: swings ? tool : '', pivot: swings ? [4 * s, o.tool === 'hammer' ? -13 : -12] : null, lamp: o.lampHelm ? [0, -28, 7] : null };
}

// Ausgangstor (GATE_S): Zwergengesicht frontal, Öffnung nach Süden; Augen ruhig (Warnung zeichnet render.js darüber)
function gateFace(cx, cy, C) {
  const INK = C.ink, [s0, s1, s2] = C.carved, [rl, r] = C.rock;
  return `<g class="m-gate"><ellipse cx="${cx + 2}" cy="${cy + 17}" rx="24" ry="6" fill="${INK}" opacity="0.22"/>`
    + `<path d="M${cx - 23} ${cy + 18} Q${cx - 25} ${cy - 10} ${cx - 12} ${cy - 21} Q${cx} ${cy - 27} ${cx + 12} ${cy - 21} Q${cx + 25} ${cy - 10} ${cx + 23} ${cy + 18} Z" fill="${r}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`
    + `<path d="M${cx - 16} ${cy - 15} Q${cx - 4} ${cy - 25} ${cx + 10} ${cy - 19}" fill="none" stroke="${rl}" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M${cx - 17} ${cy - 6} Q${cx - 17} ${cy - 20} ${cx} ${cy - 21} Q${cx + 17} ${cy - 20} ${cx + 17} ${cy - 6} Z" fill="${s0}" stroke="${INK}" stroke-width="2"/>`
    + `<path d="M${cx - 18} ${cy - 6} H${cx + 18}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M${cx - 18} ${cy - 6} H${cx + 18}" stroke="${C.rune}" stroke-width="1.6" stroke-linecap="round"/>`
    + `<path d="M${cx - 15} ${cy - 5} Q${cx - 19} ${cy + 14} ${cx - 8} ${cy + 19} H${cx + 8} Q${cx + 19} ${cy + 14} ${cx + 15} ${cy - 5} Z" fill="${s1}" stroke="${INK}" stroke-width="2"/>`
    + `<path d="M${cx - 12} ${cy + 2} v12 M${cx + 12} ${cy + 2} v12 M${cx - 6} ${cy + 15} v4 M${cx + 6} ${cy + 15} v4" stroke="${s2}" stroke-width="1.6"/>`
    + `<g class="m-eyes"><rect x="${cx - 11}" y="${cy - 4}" width="6" height="3" rx="1" fill="${C.eye}" stroke="${INK}" stroke-width="1"/><rect x="${cx + 5}" y="${cy - 4}" width="6" height="3" rx="1" fill="${C.eye}" stroke="${INK}" stroke-width="1"/></g>`
    + `<path d="M${cx - 8} ${cy + 19} V${cy + 7} Q${cx} ${cy - 1} ${cx + 8} ${cy + 7} V${cy + 19} Z" fill="${INK}"/>`
    + `<path d="M${cx - 4} ${cy + 1} Q${cx} ${cy + 4} ${cx + 4} ${cy + 1}" fill="none" stroke="${INK}" stroke-width="1.8"/></g>`;
}
// Eingangstor (GATE_W): Zwergenkopf im Profil, blickt nach Westen, Mund = Stollen
function gateProfile(cx, cy, C) {
  const INK = C.ink, [s0, s1, s2] = C.carved;
  return `<g class="m-gate"><ellipse cx="${cx + 4}" cy="${cy + 22}" rx="24" ry="5" fill="${INK}" opacity="0.25"/>`
    + `<path d="M${cx - 16} ${cy - 6} Q${cx - 18} ${cy - 26} ${cx + 2} ${cy - 28} Q${cx + 22} ${cy - 28} ${cx + 22} ${cy - 8} L${cx + 22} ${cy + 22} H${cx - 12} Z" fill="${s0}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`
    + `<path d="M${cx - 18} ${cy - 10} Q${cx - 16} ${cy - 30} ${cx + 4} ${cy - 31} Q${cx + 24} ${cy - 30} ${cx + 24} ${cy - 10} Z" fill="${s1}" stroke="${INK}" stroke-width="2.2"/>`
    + `<path d="M${cx - 20} ${cy - 10} H${cx + 25}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M${cx - 20} ${cy - 10} H${cx + 25}" stroke="${C.rune}" stroke-width="2" stroke-linecap="round"/>`
    + `<path d="M${cx - 14} ${cy - 8} L${cx - 24} ${cy + 1} L${cx - 14} ${cy + 3}" fill="${s0}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    + `<rect x="${cx - 9}" y="${cy - 7}" width="7" height="3.5" rx="1.5" fill="${C.eye}" stroke="${INK}" stroke-width="1"/>`
    + `<path d="M${cx - 21} ${cy + 22} V${cy + 9} Q${cx - 21} ${cy + 4} ${cx - 12} ${cy + 4} Q${cx - 2} ${cy + 4} ${cx - 2} ${cy + 12} V${cy + 22} Z" fill="${INK}"/>`
    + `<path d="M${cx - 2} ${cy + 4} Q${cx + 16} ${cy + 2} ${cx + 22} ${cy + 22} H${cx - 2} Z" fill="${s1}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M${cx + 4} ${cy + 8} Q${cx + 10} ${cy + 14} ${cx + 10} ${cy + 22} M${cx + 12} ${cy + 6} Q${cx + 17} ${cy + 12} ${cx + 17} ${cy + 20}" fill="none" stroke="${s2}" stroke-width="1.6"/>`
    + `<path d="M${cx - 24} ${cy + 5} Q${cx - 12} ${cy + 2} ${cx} ${cy + 6}" fill="none" stroke="${s2}" stroke-width="2.2" stroke-linecap="round"/>`
    + `<path d="M${cx + 8} ${cy - 22} l3 4 l3 -4 M${cx + 16} ${cy - 22} v6" fill="none" stroke="${C.rune}" stroke-width="1.3" stroke-linecap="round"/></g>`;
}

function house(x, y, w, roofKind, rune, C) {
  const h = 24, [s0, s1, s2] = C.carved, rf = roofKind === 2 ? C.roof2 : C.roof, INK = C.ink;
  const l = x - w / 2, r = x + w / 2, t = y - h, dx = f(x - w * 0.12);
  return `<g class="m-house"><ellipse cx="${x + 3}" cy="${y + 2}" rx="${w / 2 + 4}" ry="4" fill="${INK}" opacity="0.22"/>`
    + `<rect x="${r - 12}" y="${t - 22}" width="8" height="16" fill="${s1}" stroke="${INK}" stroke-width="1.8"/>`
    + `<path d="M${l} ${y} V${t} H${r} V${y} Z" fill="${s0}" stroke="${INK}" stroke-width="2.2"/>`
    + `<path d="M${l} ${t + 8} H${r} M${l} ${t + 16} H${r} M${l + 10} ${t} V${t + 8} M${r - 9} ${t + 8} V${t + 16} M${l + 6} ${t + 16} V${y}" stroke="${s2}" stroke-width="1.2"/>`
    + `<path d="M${l - 5} ${t + 2} L${f(x - w * 0.18)} ${t - 14} H${f(x + w * 0.18)} L${r + 5} ${t + 2} Z" fill="${rf[0]}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`
    + `<path d="M${l + 2} ${t - 3} H${r - 2} M${f(x - w * 0.3)} ${t - 9} H${f(x + w * 0.3)}" stroke="${rf[1]}" stroke-width="1.6"/>`
    + `<path d="M${dx - 6} ${y} V${y - 9} Q${dx} ${y - 17} ${dx + 6} ${y - 9} V${y} Z" fill="${C.wood[0]}" stroke="${INK}" stroke-width="1.8"/><circle cx="${dx + 3}" cy="${y - 6}" r="1" fill="${C.gold}"/>`
    + `<rect x="${f(x + w * 0.12)}" y="${t + 6}" width="8" height="7" rx="1.5" fill="${C.eye}" stroke="${INK}" stroke-width="1.5"/>`
    + (rune ? `<path d="M${dx - 2} ${y - 19} l2 -3 l2 3" fill="none" stroke="${C.rune}" stroke-width="1.2"/>` : '') + '</g>';
}
function forge(x, y, C) {
  const INK = C.ink, [, s1, s2] = C.carved;
  return `<g class="m-forge"><ellipse cx="${x + 3}" cy="${y + 2}" rx="26" ry="4" fill="${INK}" opacity="0.22"/>`
    + `<rect x="${x - 4}" y="${y - 20}" width="20" height="20" fill="${s1}" stroke="${INK}" stroke-width="2"/><circle cx="${x + 6}" cy="${y - 12}" r="16" fill="url(#m-glowO)"/>`
    + `<rect x="${x}" y="${y - 15}" width="12" height="7" rx="2" fill="${C.ember}" stroke="${INK}" stroke-width="1.4"/>`
    + `<rect x="${x + 6}" y="${y - 40}" width="8" height="20" fill="${s2}" stroke="${INK}" stroke-width="1.8"/>`
    + `<path d="M${x - 24} ${y} V${y - 26} M${x + 18} ${y} V${y - 30}" stroke="${INK}" stroke-width="4"/><path d="M${x - 24} ${y} V${y - 26} M${x + 18} ${y} V${y - 30}" stroke="${C.wood[1]}" stroke-width="2"/>`
    + `<path d="M${x - 28} ${y - 24} L${x + 22} ${y - 32} L${x + 22} ${y - 27} L${x - 28} ${y - 19} Z" fill="${C.roof[0]}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M${x - 16} ${y - 4} h12 l-2 4 h-8 Z M${x - 13} ${y - 9} h10 v5 h-10 Z" fill="${C.rail}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/></g>`;
}
function oreHeap(x, y, k, rnd, C) {
  let g = `<g><ellipse cx="${x + 2}" cy="${y + 1}" rx="${f(16 * k)}" ry="${f(4 * k)}" fill="${C.ink}" opacity="0.22"/><path d="M${f(x - 15 * k)} ${y} Q${f(x - 10 * k)} ${f(y - 14 * k)} ${x} ${f(y - 16 * k)} Q${f(x + 10 * k)} ${f(y - 14 * k)} ${f(x + 15 * k)} ${y} Z" fill="${C.rock[2]}" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/>`;
  for (let i = 0; i < 6; i++) g += `<circle cx="${f(x + (rnd() * 18 - 9) * k)}" cy="${f(y - (3 + rnd() * 8) * k)}" r="${f((1.5 + rnd() * 1.1) * k)}" fill="${C.crystal[0]}" stroke="${C.ink}" stroke-width="0.8"/>`;
  return g + '</g>';
}
function rails(d0, C) {
  return `<path d="${d0}" fill="none" stroke="${C.wood[0]}" stroke-width="9" stroke-dasharray="3 6"/><path d="${d0}" fill="none" stroke="${C.ink}" stroke-width="9" stroke-opacity="0.15"/>`
    + `<path d="${d0}" fill="none" stroke="${C.rail}" stroke-width="1.6" transform="translate(0 -3)"/><path d="${d0}" fill="none" stroke="${C.rail}" stroke-width="1.6" transform="translate(0 3)"/>`;
}

// Canyonwand (side 'l'/'r'): vom Bildrand (in die Seitenzonen hinein) bis zur Innenkante x 30–50, Knick alle 30–55 px
function cliffSide(side, rnd, C) {
  const L = side === 'l', X = (a) => f(L ? a : 2 * M + 20 * T - a);
  const pts = [[X(-600), -5000], [X(-5), -5000]];
  let y = -10;
  while (y < 680) { pts.push([X(30 + rnd() * 20), f(y)]); y += 30 + rnd() * 25; }
  pts.push([X(-5), 5000], [X(-600), 5000]);
  let g = `<path d="M${pts.map((p) => p.join(' ')).join(' L')} Z" fill="${C.rock[1]}" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/>`;
  for (let k = 0; k < 18; k++) {
    const yy = rnd() * 660;
    g += `<path d="M${X(-2)} ${f(yy)} Q${X(14)} ${f(yy + rnd() * 8 - 4)} ${X(26 + rnd() * 12)} ${f(yy + rnd() * 6 - 3)}" fill="none" stroke="${rnd() < 0.5 ? C.rock[0] : C.rock[2]}" stroke-width="${f(2 + rnd() * 2)}" stroke-linecap="round" opacity="0.8"/>`;
  }
  return g;
}
// Eine Felswohnung (Tür unten Mitte bei x, y): Rundtür, Bogen, Fenster mit Glut, Balkon
function homeSvg(x, y, C) {
  const INK = C.ink;
  return `<path d="M${x - 8} ${y} V${y - 12} Q${x} ${y - 22} ${x + 8} ${y - 12} V${y} Z" fill="${C.wood[0]}" stroke="${INK}" stroke-width="2"/><path d="M${x - 11} ${y - 13} Q${x} ${y - 27} ${x + 11} ${y - 13}" fill="none" stroke="${C.carved[0]}" stroke-width="3"/>`
    + `<rect x="${x - 3}" y="${y - 13}" width="6" height="5" rx="1" fill="${C.eye}" stroke="${INK}" stroke-width="1.2"/><circle cx="${x}" cy="${y - 10}" r="9" fill="url(#m-glowO)" opacity="0.6"/>`
    + `<path d="M${x - 14} ${y + 1} H${x + 14}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 14} ${y + 1} H${x + 14}" stroke="${C.wood[2]}" stroke-width="3" stroke-linecap="round"/>`;
}
// Felswohnungen in der Canyonwand: Rundtür, Bogen, Fenster, Balkon, Leiter zur nächsten Wohnung
function cliffHomes(side, C) {
  const L = side === 'l', X = (a) => (L ? a : 2 * M + 20 * T - a), ys = MINE_LAYOUT.homes[side], INK = C.ink;
  let g = '';
  ys.forEach((y, i) => {
    const x = X(i % 2 ? 26 : 18);
    g += homeSvg(x, y, C);
    if (i < ys.length - 1) g += `<path d="M${x + 9} ${y + 2} L${X(i % 2 ? 18 : 26) + 9} ${ys[i + 1] - 4}" stroke="${C.wood[1]}" stroke-width="1.6"/>`;
  });
  return g;
}
// Steinwächter: gemeißelter Zwergenkopf, Augen crystal (Form um (24, 120) entworfen, hier um den Anker skaliert)
function statue(C) {
  const [ax, ay, s] = MINE_LAYOUT.statue, x = 24, y = 120, [s0, s1, s2] = C.carved, INK = C.ink;
  return `<g class="m-statue" transform="translate(${ax} ${ay}) scale(${s}) translate(${-x} ${-y})"><ellipse cx="${x + 6}" cy="${y + 72}" rx="30" ry="6" fill="${INK}" opacity="0.25"/>`
    + `<path d="M${x - 30} ${y - 40} Q${x - 30} ${y - 66} ${x} ${y - 68} Q${x + 30} ${y - 66} ${x + 30} ${y - 40} Z" fill="${s1}" stroke="${INK}" stroke-width="2.6"/>`
    + `<path d="M${x - 32} ${y - 40} H${x + 32}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 32} ${y - 40} H${x + 32}" stroke="${C.rune}" stroke-width="2.5" stroke-linecap="round"/>`
    + `<path d="M${x - 26} ${y - 39} V${y - 18} Q${x - 26} ${y - 8} ${x} ${y - 8} Q${x + 26} ${y - 8} ${x + 26} ${y - 18} V${y - 39} Z" fill="${s0}" stroke="${INK}" stroke-width="2.4"/>`
    + `<path d="M${x - 18} ${y - 30} h10 M${x + 8} ${y - 30} h10" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
    + `<rect x="${x - 17}" y="${y - 27}" width="8" height="4" rx="2" fill="${C.crystal[0]}" stroke="${INK}" stroke-width="1"/><rect x="${x + 9}" y="${y - 27}" width="8" height="4" rx="2" fill="${C.crystal[0]}" stroke="${INK}" stroke-width="1"/>`
    + `<path d="M${x - 4} ${y - 26} L${x} ${y - 16} L${x + 4} ${y - 26}" fill="${s1}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`
    + `<path d="M${x - 28} ${y - 18} Q${x - 34} ${y + 30} ${x - 10} ${y + 66} L${x} ${y + 56} L${x + 10} ${y + 66} Q${x + 34} ${y + 30} ${x + 28} ${y - 18} Q${x} ${y - 4} ${x - 28} ${y - 18} Z" fill="${s1}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`
    + `<path d="M${x - 16} ${y - 4} Q${x - 18} ${y + 26} ${x - 8} ${y + 50} M${x} ${y - 2} V${y + 52} M${x + 16} ${y - 4} Q${x + 18} ${y + 26} ${x + 8} ${y + 50}" fill="none" stroke="${s2}" stroke-width="2"/>`
    + `<rect x="${x - 4}" y="${y + 22}" width="8" height="6" fill="${C.rune}" stroke="${INK}" stroke-width="1.3"/></g>`;
}
// Kübel mit Kristallen am Seil, Aufhängung oben Mitte (x, y); B-283: wandert in der Bewegungsschicht
export function bucketSvg(x, y, C) {
  return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 9}" stroke="${C.ink}" stroke-width="1.6"/><path d="M${x - 10} ${y + 9} H${x + 10} L${x + 7} ${y + 23} H${x - 7} Z" fill="${C.wood[1]}" stroke="${C.ink}" stroke-width="1.8" stroke-linejoin="round"/>${crystal(x, y + 11, 0.45, C)}`;
}
// Seil (Rahmen-px): Pfad, Kurve [x0, y0, Kontrollpunkt-y, x1] für die Bewegungsschicht, Aufhängung der Kübel
export const ROPE = { d: 'M60 616 Q450 628 840 616', curve: [60, 616, 628, 840], hang: 621 };
// Lastenseilbahn im unteren Rand: Seil, drei Dreibock-Masten (Kübel: Bewegungsschicht, B-283)
function ropeway(C) {
  const R = MINE_LAYOUT.ropeway, INK = C.ink;
  let g = `<g class="m-ropeway"><path d="${ROPE.d}" fill="none" stroke="${INK}" stroke-width="2"/>`;
  for (const x of R.masts) g += `<path d="M${x - 9} 662 L${x} 610 L${x + 9} 662" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M${x - 9} 662 L${x} 610 L${x + 9} 662" fill="none" stroke="${C.wood[1]}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="${x}" cy="612" r="3.5" fill="${C.rail}" stroke="${INK}" stroke-width="1.2"/>`;
  return g + '</g>';
}
// Bergtor (Eingang oben): Felswand über den ganzen oberen Rand (bis in die Seitenzonen), Portal mit Runen, Laterne rechts
function bergtor(rnd, C) {
  const cx = MINE_LAYOUT.portal, [s0, , s2] = C.carved, INK = C.ink;
  let g = `<g class="m-bergtor"><path d="M-600 -400 H1500 V18 L905 18 Q860 30 820 22 Q780 36 730 26 Q690 34 650 24 Q600 36 560 26 Q520 40 470 30 L452 44 H408 L392 30 Q350 40 300 28 Q260 38 220 26 Q170 36 130 24 Q90 34 50 22 Q20 30 -5 20 L-600 20 Z" fill="${C.rock[1]}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  g += `<path d="M30 12 Q120 18 200 10 M620 12 Q720 20 860 8" fill="none" stroke="${C.rock[0]}" stroke-width="4" stroke-linecap="round"/>`;
  for (const x of [80, 170, 270, 540, 610, 700, 790, 870]) g += boulder(x, f(24 + rnd() * 10), f(0.55 + rnd() * 0.25), C);
  g += `<path d="M${cx - 34} 48 V8 L${cx - 26} -2 H${cx + 26} L${cx + 34} 8 V48 Z" fill="${s0}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`
    + `<path d="M${cx - 34} 22 H${cx - 22} M${cx + 22} 22 H${cx + 34} M${cx - 34} 36 H${cx - 22} M${cx + 22} 36 H${cx + 34}" stroke="${s2}" stroke-width="1.6"/>`
    + `<path d="M${cx - 19} 50 V18 L${cx - 12} 10 H${cx + 12} L${cx + 19} 18 V50 Z" fill="${INK}"/>`
    + `<path d="M${cx - 26} 6 H${cx + 26}" stroke="${INK}" stroke-width="2"/><path d="M${cx - 16} 3 l3 -3 l3 3 M${cx - 4} 0 v4 M${cx + 4} 0 l4 4 M${cx + 13} 4 l3 -4 l3 4" fill="none" stroke="${C.rune}" stroke-width="1.4" stroke-linecap="round"/>`;
  const [lx, ly] = MINE_LAYOUT.lantern;
  return g + lantern(lx, ly, C) + '</g>';
}
// Zwergenfestung am Wegende (side 'l'/'r', Tor auf Höhe y), horizontal auf fortressScaleX gestaucht (bleibt im Rand)
function fortress(side, y, C) {
  const L = side === 'l', W = 2 * M + 20 * T, ex = L ? 0 : W, sgn = L ? 1 : -1, X = (a) => f(ex + sgn * a);
  const [s0, s1, s2] = C.carved, INK = C.ink, sx = MINE_LAYOUT.fortressScaleX;
  let g = `<g class="m-fortress" transform="translate(${ex} 0) scale(${sx} 1) translate(${-ex} 0)">`;
  g += `<path d="M${X(-604)} ${y - 92} L${X(30)} ${y - 96} Q${X(56)} ${y - 84} ${X(54)} ${y - 54} L${X(52)} ${y - 26} L${X(48)} ${y + 28} Q${X(58)} ${y + 58} ${X(44)} ${y + 84} L${X(-604)} ${y + 90} Z" fill="${C.rock[1]}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  g += `<path d="M${X(8)} ${y - 86} Q${X(30)} ${y - 92} ${X(46)} ${y - 70}" fill="none" stroke="${C.rock[0]}" stroke-width="4" stroke-linecap="round"/>`;
  g += `<path d="M${X(20)} ${y + 40} Q${X(40)} ${y + 50} ${X(44)} ${y + 76}" fill="none" stroke="${C.rock[2]}" stroke-width="4" stroke-linecap="round"/>`;
  g += `<path d="M${X(-2)} ${y - 74} H${X(42)} V${y + 22} H${X(-2)} Z" fill="${s0}" stroke="${INK}" stroke-width="2.4"/>`;
  for (let i = 0; i < 4; i++) g += `<rect x="${f(Math.min(+X(i * 11), +X(i * 11 + 7)))}" y="${y - 82}" width="7" height="9" fill="${s0}" stroke="${INK}" stroke-width="2"/>`;
  g += `<path d="M${X(-2)} ${y - 50} H${X(42)} M${X(-2)} ${y - 26} H${X(42)} M${X(20)} ${y - 74} V${y - 50} M${X(10)} ${y - 50} V${y - 26} M${X(32)} ${y - 50} V${y - 26}" stroke="${s2}" stroke-width="1.5"/>`;
  g += `<path d="M${X(14)} ${y + 22} V${y - 8} L${X(20)} ${y - 15} H${X(42)} V${y + 22} Z" fill="${INK}"/>`;
  g += `<path d="M${X(8)} ${y - 10} L${X(18)} ${y - 22} H${X(46)} V${y - 12} H${X(22)} L${X(14)} ${y - 4} Z" fill="${s1}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
  g += `<path d="M${X(26)} ${y - 20} l${3 * sgn} 5 l${3 * sgn} -5 M${X(36)} ${y - 20} v6 m-3 -3 h6" fill="none" stroke="${C.rune}" stroke-width="1.4" stroke-linecap="round"/>`;
  g += `<rect x="${f(Math.min(+X(8), +X(16)))}" y="${y - 64}" width="8" height="10" rx="1" fill="${C.eye}" stroke="${INK}" stroke-width="1.6"/>`;
  g += `<rect x="${f(Math.min(+X(28), +X(36)))}" y="${y - 64}" width="8" height="10" rx="1" fill="${C.eye}" stroke="${INK}" stroke-width="1.6"/>`;
  return g + '</g>';
}
// Bronzegong (Box gong.box): Pfosten, Querbalken, Scheibe mit Ring und Glanz; die Wellenzahl zeichnet render.js
function gongSvg(G, C) {
  const [x0, y0, x1, y1] = G.box, [cx, cy, r] = G.disc, INK = C.ink, pl = x0 + 4, pr = x1 - 4;
  return `<g class="m-gong"><path d="M${pl} ${y0 + 2} V${y1 - 2} M${pr} ${y0 + 2} V${y1 - 2}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M${pl} ${y0 + 2} V${y1 - 2} M${pr} ${y0 + 2} V${y1 - 2}" stroke="${C.wood[1]}" stroke-width="2" stroke-linecap="round"/>`
    + `<path d="M${x0} ${y0 + 4} H${x1}" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/><path d="M${x0} ${y0 + 4} H${x1}" stroke="${C.wood[2]}" stroke-width="2.5" stroke-linecap="round"/>`
    + `<path d="M${cx - 7} ${y0 + 5} V${y0 + 10} M${cx + 7} ${y0 + 5} V${y0 + 10}" stroke="${INK}" stroke-width="1.4"/>`
    + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.gong}" stroke="${INK}" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="${r - 5}" fill="none" stroke="${C.gold}" stroke-width="1.6"/>`
    + `<path d="M${cx - 10} ${cy - 8} Q${cx - 5} ${cy - 13} ${cx + 2} ${cy - 13}" stroke="${C.goldLight}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
}

// ---------- SVG-Teile ----------
// Verläufe der Szene (Rahmen-px)
export function mineDefs(C) {
  return `<filter id="m-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="28"/></filter>`
    + `<radialGradient id="m-glow"><stop offset="0" stop-color="${C.goldLight}" stop-opacity="0.9"/><stop offset="1" stop-color="${C.goldA}" stop-opacity="0"/></radialGradient>`
    + `<radialGradient id="m-glowO"><stop offset="0" stop-color="${C.eye}" stop-opacity="0.95"/><stop offset="1" stop-color="${C.goldB}" stop-opacity="0"/></radialGradient>`
    + `<linearGradient id="m-light" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${2 * M + 20 * T}" y2="${2 * M + 14 * T}"><stop offset="0" stop-color="${C.sun}" stop-opacity="0.16"/><stop offset="0.55" stop-color="${C.sun}" stop-opacity="0"/><stop offset="1" stop-color="${C.dusk}" stop-opacity="0.1"/></linearGradient>`;
}

// Abstand eines Punkts zur Strecke a-b
function distSeg(px, py, [ax, ay], [bx, by]) {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l)) : 0;
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}
// Sichtbare Wegstücke (Entwurfs-px der Szene) in Rahmen-px
const framePieces = (paths) => paths.map((pts) => pts.map(([x, y]) => [x * K + M, y * K + M]));
const distPath = (pieces, x, y) => Math.min(...pieces.flatMap((pl) => pl.slice(1).map((b, i) => distSeg(x, y, pl[i], b))));

// Boden: 40 weiche Flecken, 9 Gesteinsschichten, Kleindeko (Kiesel, Büschel, Moos, Risse, Lichtpunkte, höchstens 8 kleine
// Kristalle ohne Glow). Kleindeko nicht auf dem Weg (>= 26 px zur Mitte), nicht auf Berg- und Torkacheln. Rahmen-px.
export const FIELD_CRYSTALS_MAX = 3; // Spieltest Mensch 04.12.: Feld ruhig (war 8)
export function mineGroundSvg(sc, obstacles, C) {
  const rnd = rng(23), pieces = framePieces(sc.paths), INK = C.ink;
  const gates = sc.mine.gates.map((g) => tileMid(g.c, g.r));
  const free = (x, y) => distPath(pieces, x, y) > 26 && gates.every(([gx, gy]) => Math.hypot(x - gx, y - gy) > 28)
    && !obstacles.has(key(Math.floor((x - M) / T), Math.floor((y - M) / T))) && !inMountain(x, y) && !PEAK_POLYS.some((p) => inPoly(x, y + 6, p)) && x > 56 && x < 844;
  const s = [`<g class="m-ground"><g filter="url(#m-soft)">`];
  for (let i = 0; i < 40; i++) s.push(`<ellipse cx="${f(rnd() * 900)}" cy="${f(rnd() * 660)}" rx="${f(60 + rnd() * 90)}" ry="${f(40 + rnd() * 60)}" fill="${C.blot[Math.floor(rnd() * 5)]}" opacity="${f(0.35 + rnd() * 0.35)}"/>`);
  s.push('</g>');
  for (let i = 0; i < 3; i++) { // Gesteinsschichten (Spieltest Mensch 04.12.: ein Drittel)
    const y = 60 + rnd() * 540, x = 60 + rnd() * 640, w = 80 + rnd() * 100;
    s.push(`<path d="M${f(x)} ${f(y)} q${f(w / 3)} ${f(rnd() * 12 - 6)} ${f(w / 2)} ${f(rnd() * 6 - 3)} t${f(w / 2)} ${f(rnd() * 8 - 4)}" fill="none" stroke="${C.strata}" stroke-width="2" stroke-opacity="0.35" stroke-linecap="round"/>`);
  }
  let crystals = 0;
  for (let i = 0; i < 64; i++) { // Kleindeko (Spieltest Mensch 04.12.: ein Drittel, Boden ruhig)
    const x = 56 + rnd() * 788, y = 56 + rnd() * 548, t = rnd();
    if (!free(x, y)) continue;
    const pick = (list) => list[Math.floor(rnd() * list.length)];
    if (t < 0.32 && t >= 0.14) continue; // Spieltest Mensch 04.12.: weniger Kiesel und Büschel (Feld zu voll)
    if (t < 0.14) s.push(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(2.2 + rnd() * 2)}" ry="${f(1.6 + rnd() * 1.2)}" fill="${pick(C.pebble)}" stroke="${INK}" stroke-width="1"/>`);
    else if (t < 0.55 && t >= 0.44) continue;
    else if (t < 0.55) { const k = 0.7 + rnd() * 0.3; if (distPath(pieces, x, y) > 44) s.push(tuft(x, y, C.tuft, k)); } // kein Gras direkt am Gleis
    else if (t < 0.7) s.push(`<g><circle cx="${f(x)}" cy="${f(y)}" r="${f(4 + rnd() * 3)}" fill="${C.moss}" opacity="0.55"/><circle cx="${f(x + 3)}" cy="${f(y - 2)}" r="${f(2 + rnd() * 2)}" fill="${C.moss}" opacity="0.6"/></g>`);
    else if (t < 0.82) { const a = rnd() * 6; s.push(`<path d="M${f(x)} ${f(y)} l${f(Math.cos(a) * 7)} ${f(Math.sin(a) * 7)} l${f(rnd() * 8 - 4)} ${f(3 + rnd() * 3)} l${f(3 + rnd() * 4)} ${f(rnd() * 4 - 2)}" fill="none" stroke="${C.crack}" stroke-width="1.2" stroke-opacity="0.55" stroke-linecap="round"/>`); }
    else if (t < 0.9) s.push(`<circle cx="${f(x)}" cy="${f(y)}" r="1.4" fill="${C.goldLight}" opacity="0.9"/>`);
    else if (crystals < FIELD_CRYSTALS_MAX) { crystals++; s.push(crystal(x, y, 0.45, C)); }
  }
  return s.join('') + '</g>';
}

// Gleisweg (Entwurfs-px wie die anderen Wege): Schatten, Kontur, Rand, Gleisbett, Mitte als je EIN Pfad über alle Teilstücke,
// darüber Schwellen, zwei Schienen auf Gehrung, Schotter neben den Schienen und Büschel an den Kanten
export const RAIL_WIDTHS = [45, 37, 32, 27, 13]; // Rahmen-px (Bauvorlage "Gleisweg")
export function railPathSvg(pieces, c) {
  const C = c.mine, [groove, ink, edge, earth, mid] = c.path, q = 1 / K, rnd = rng(31);
  const w = RAIL_WIDTHS.map((v) => f(v * q));
  const d = pieces.map((pts) => 'M ' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(' L ')).join(' ');
  const out = [`<g class="path">`,
    `<path d="${d}" fill="none" stroke="${groove}" stroke-width="${w[0]}" stroke-linejoin="round" stroke-opacity="0.55"/>`,
    `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w[1]}" stroke-linejoin="round"/>`,
    `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${w[2]}" stroke-linejoin="round"/>`,
    `<path d="${d}" fill="none" stroke="${earth}" stroke-width="${w[3]}" stroke-linejoin="round"/>`,
    `<path d="${d}" fill="none" stroke="${mid}" stroke-width="${w[4]}" stroke-linejoin="round" stroke-opacity="0.8"/>`];
  const sleepers = [], railsOut = [], gravel = [];
  for (const pts of pieces) {
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], L = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / L, uy = (by - ay) / L;
      // Schwellen alle 11 px quer, Länge 22 px
      for (let t = 6 * q; t < L - 2 * q; t += 11 * q) {
        const x = ax + ux * t, y = ay + uy * t, h = 11 * q;
        sleepers.push(`M${f(x - uy * h)} ${f(y + ux * h)} L${f(x + uy * h)} ${f(y - ux * h)}`);
      }
      // Schotter: Länge/9 Punkte, Querversatz 9–12 px (nicht zwischen den Schienen)
      for (let k = 0, n = Math.floor(L / (9 * q)); k < n; k++) {
        const t = rnd() * L, o = (rnd() * 24 - 12) * q;
        if (Math.abs(o) < 9 * q) continue;
        gravel.push(`<circle cx="${f(ax + ux * t - uy * o)}" cy="${f(ay + uy * t + ux * o)}" r="${f((0.8 + rnd() * 1.3) * q)}" fill="${C.gravel[Math.floor(rnd() * 3)]}"/>`);
      }
      // Spieltest Mensch 04.12.: kein Gras an den Gleisen mehr; Zufallszahlen der früheren Büschel weiter ziehen,
      // damit Schotter und Schwellen der folgenden Teilstücke unverändert bleiben
      for (let k = 0; k < L / (70 * q); k++) { rnd(); rnd(); }
    }
    // Schienen ±6 px, Ecken auf Gehrung (Versatz = 6 * (n1 + n2))
    const nrm = (i) => { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = Math.hypot(bx - ax, by - ay) || 1; return [-(by - ay) / L, (bx - ax) / L]; };
    for (const off of [-6 * q, 6 * q]) {
      const op = pts.map(([x, y], i) => {
        const n1 = nrm(Math.max(0, i - 1)), n2 = nrm(Math.min(pts.length - 2, i));
        const nx = i === 0 ? n2[0] : i === pts.length - 1 ? n1[0] : n1[0] + n2[0];
        const ny = i === 0 ? n2[1] : i === pts.length - 1 ? n1[1] : n1[1] + n2[1];
        return `${f(x + nx * off)} ${f(y + ny * off)}`;
      });
      railsOut.push('M ' + op.join(' L '));
    }
  }
  const sd = sleepers.join(' '), rd = railsOut.join(' ');
  out.push(`<path class="m-sleepers" d="${sd}" stroke="${C.wood[0]}" stroke-width="${f(4.2 * q)}" stroke-linecap="round"/>`,
    `<path d="${sd}" stroke="${C.wood[2]}" stroke-width="${f(2.2 * q)}" stroke-linecap="round"/>`,
    `<path class="m-rails" d="${rd}" fill="none" stroke="${C.rail}" stroke-width="${f(2.8 * q)}" stroke-linejoin="miter"/>`,
    `<path d="${rd}" fill="none" stroke="${C.railShine}" stroke-width="${f(1 * q)}" stroke-opacity="0.8"/>`,
    ...gravel, '</g>');
  return out.join('');
}

// Berg: Schlagschatten, Fuß, Schichtlinien, Gipfel (hinten zuerst) mit Schattenflanke, Lichtkante und Kappe, Geröll,
// Erzadern (ohne Glow), Kristalle, Erzrutsche (ohne Gipfelbanner). Rahmen-px.
function mountainSvg(pieces, rnd, C) {
  const body = smoothPath(MINE_BODY), INK = C.ink, [rl, r, rd] = C.rock;
  let g = `<g class="m-mountain"><path d="${body}" transform="translate(6 8)" fill="${INK}" opacity="0.22"/>`
    + `<path d="${body}" fill="${r}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  for (let i = 0; i < 14; i++) {
    const [x, y] = MINE_BODY[Math.floor(rnd() * MINE_BODY.length)];
    g += `<path d="M${f(x + rnd() * 20 - 10)} ${f(y - 4 - rnd() * 10)} q${f(10 + rnd() * 10)} ${f(rnd() * 6 - 3)} ${f(22 + rnd() * 14)} 0" fill="none" stroke="${rl}" stroke-width="2" stroke-opacity="0.5" stroke-linecap="round"/>`;
  }
  const order = MINE_PEAKS.map((_, i) => i).sort((a, b) => MINE_PEAKS[a][4] - MINE_PEAKS[b][4] || a - b);
  for (const i of order) {
    const [ax, ay, bl, br, by] = MINE_PEAKS[i], pp = PEAK_POLYS[i];
    g += `<path class="m-peak" d="M${pp.map((p) => p.join(' ')).join(' L')} Z" fill="${r}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
    const right = pp.slice(pp.length >> 1);
    g += `<path d="M${ax} ${ay} L${right.map((p) => p.join(' ')).join(' L')} L${f(ax + (br - ax) * 0.15)} ${by} Q${ax + 4} ${f((ay + by) / 2)} ${ax} ${ay} Z" fill="${rd}" opacity="0.85"/>`;
    g += `<path d="M${ax - 4} ${ay + 6} Q${f(ax - (ax - bl) * 0.3)} ${f(ay + (by - ay) * 0.35)} ${f(bl + (ax - bl) * 0.35)} ${f(by - (by - ay) * 0.2)}" fill="none" stroke="${rl}" stroke-width="3.5" stroke-linecap="round"/>`;
    g += `<path d="M${ax + 1} ${ay + 4} Q${ax + 3} ${f((ay + by) / 2)} ${f(ax + (br - ax) * 0.15)} ${by - 2}" fill="none" stroke="${INK}" stroke-width="1.4" opacity="0.55"/>`;
    g += `<path d="M${ax - 6} ${ay + 9} L${ax} ${ay + 1} L${ax + 6} ${ay + 9} L${ax + 2} ${ay + 7} L${ax - 1} ${ay + 11} Z" fill="${C.peak}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>`;
  }
  for (let i = 0; i < 60; i++) {
    const k = Math.floor(rnd() * MINE_BODY.length), [x0, y0] = MINE_BODY[k], [x1, y1] = MINE_BODY[(k + 1) % MINE_BODY.length], t = rnd();
    const x = x0 + (x1 - x0) * t + rnd() * 6 - 3, y = y0 + (y1 - y0) * t - rnd() * 6;
    const rx = 2.5 + rnd() * 2.5, ry = 2 + rnd() * 1.2, fill = rnd() < 0.5 ? rl : r;
    if (distPath(pieces, x, y) < 22) continue;
    g += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" stroke="${INK}" stroke-width="1"/>`;
  }
  for (const [x0, y0] of VEIN_STARTS) {
    g += `<path class="m-vein" d="M${x0} ${y0} l-5 8 l4 5 l-6 9 l3 6" fill="none" stroke="${C.vein}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f(x0 - 4)}" cy="${f(y0 + 19)}" r="1.8" fill="${C.vein}"/>`;
  }
  for (const [x, y, k] of MOUNT_CRYSTALS) g += crystal(x, y, k, C);
  g += `<path d="M500 404 L520 440 L540 432" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M500 404 L520 440 L540 432" fill="none" stroke="${C.wood[2]}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return g + '</g>';
}

// ---------- Felsterrassen im Seitenrand (Rahmen-px) ----------
// Die Canyonwände setzen sich nach außen in gestaffelten Terrassen bis zum Bildrand fort (Seitenzonen ext in Rahmen-px,
// wie die Randwälder der anderen Karten): Kante je Terrasse alle TERRACES.width px, Zufall je Kante und Rasterplatz
// (gleicher Rand bei jeder Fenstergröße). Sparsam darauf: Felswohnungen mit Leiter, Stolleneingänge, Laternen.
// Alles liegt außerhalb des Canvas ab TERRACES.first px (Festungen, Wächter, Felswohnungen der Canyonwand bleiben frei).
// Spieltest Mensch 05.12.: ruhiger, höchstens max Schichten je Seite, dahinter ruhige Felsfläche bis zum Bildrand
export const TERRACES = { first: 44, width: 160, max: 3, jag: 20, rowStep: 40, decoStep: 110, home: 0.12, adit: 0.06, lamp: 0.07, ledge: 0.5 };
export function hash3(i, j, k) {
  let h = (Math.imul(i + 7919, 73856093) ^ Math.imul(j + 104729, 19349663) ^ Math.imul(k + 31, 83492791)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 3266489917) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
// Kanten (Abstand a nach außen ab Bildkante, y) und Deko je Seite; a > 0 = außerhalb des Canvas
export function rimTerraces(ext = {}) {
  const Tz = TERRACES, H = 2 * M + 14 * T, y0 = -(ext.t || 0) - 80, y1 = H + (ext.b || 0) + 80;
  const out = { l: [], r: [] };
  for (const side of ['l', 'r']) {
    const reach = (side === 'l' ? ext.l : ext.r) || 0, sd = side === 'l' ? 0 : 1;
    for (let k = 0; k < Tz.max && Tz.first + k * Tz.width < reach; k++) {
      const base = Tz.first + k * Tz.width, edge = [];
      for (let j = Math.floor(y0 / Tz.rowStep) - 1; j * Tz.rowStep <= y1 + Tz.rowStep; j++) {
        edge.push([f(base + hash3(k, j, sd) * Tz.jag), f(j * Tz.rowStep + (hash3(k, j, sd + 2) - 0.5) * 16)]);
      }
      const deco = [];
      for (let j = Math.floor(y0 / Tz.decoStep); j * Tz.decoStep <= y1; j++) {
        const r = (q) => hash3(k, j, 10 + sd * 10 + q), y = f(j * Tz.decoStep + r(0) * 60), a = f(base + Tz.jag + 16 + r(1) * (Tz.width - Tz.jag - 32));
        const v = r(2);
        if (r(7) < Tz.ledge) deco.push({ kind: 'ledge', a: f(base + Tz.jag + 4 + r(4) * 20), y: f(y + 40 + r(5) * 30), light: r(6) < 0.5, j });
        if (v < Tz.home) deco.push({ kind: 'home', a, y, ladder: r(3) < 0.6, j });
        else if (v < Tz.home + Tz.adit) deco.push({ kind: 'adit', a, y, j });
        else if (v < Tz.home + Tz.adit + Tz.lamp) deco.push({ kind: 'lamp', a, y, j });
      }
      out[side].push({ edge, deco });
    }
  }
  return out;
}
// B-287b/c: Zusatz im Außenrand ganz sichtbar? need = { side 'l'/'r', a Abstand nach außen, y, fit?, corner? } in Rahmen-px,
// ext = Seitenzonen in Rahmen-px. Sichtbar, wenn die Seitenzone bis a + fit reicht; corner: nicht im Eckbereich der Bildecken
export function rimFits(need, ext = {}) {
  const R = NM_MOTION.rim, reach = (need.side === 'l' ? ext.l : ext.r) || 0;
  if (reach < need.a + (need.fit ?? R.fit)) return false;
  if (!need.corner || reach - need.a >= R.corner) return true;
  return need.y + (ext.t || 0) >= R.corner && 2 * M + 14 * T + (ext.b || 0) - need.y >= R.corner;
}
// Stolleneingang: gemeißelter Bogen, dunkle Öffnung, Holzstempel (Fuß unten Mitte bei x, y)
function aditSvg(x, y, C) {
  const INK = C.ink, [s0, , s2] = C.carved;
  return `<path d="M${x - 15} ${y} V${y - 14} Q${x} ${y - 32} ${x + 15} ${y - 14} V${y} Z" fill="${s0}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`
    + `<path d="M${x - 9} ${y} V${y - 12} Q${x} ${y - 24} ${x + 9} ${y - 12} V${y} Z" fill="${INK}"/>`
    + `<path d="M${x - 9} ${y} V${y - 12} M${x + 9} ${y} V${y - 12} M${x - 10} ${y - 13} H${x + 10}" stroke="${C.wood[1]}" stroke-width="2.4" stroke-linecap="round"/>`
    + `<path d="M${x - 15} ${y - 6} H${x - 11} M${x + 11} ${y - 6} H${x + 15}" stroke="${s2}" stroke-width="1.4"/>`;
}
// Holzleiter (oben bei x, y, h px lang)
function ladderSvg(x, y, h, C) {
  let g = `<path d="M${x - 4} ${y} V${y + h} M${x + 4} ${y} V${y + h}" stroke="${C.ink}" stroke-width="3.6" stroke-linecap="round"/><path d="M${x - 4} ${y} V${y + h} M${x + 4} ${y} V${y + h}" stroke="${C.wood[1]}" stroke-width="1.8" stroke-linecap="round"/>`;
  for (let t = 5; t < h; t += 7) g += `<path d="M${x - 4} ${y + t} H${x + 4}" stroke="${C.wood[2]}" stroke-width="1.6"/>`;
  return g;
}
// Terrassen: außen zuletzt gezeichnet (Fläche vom Bildrand bis zur Kante), dazu Schatten am Fuß, Lichtkante, Deko
// opts (B-287b/c, Albtraum): fit = Deko nur ganz im sichtbaren Rand, avoid = [[x, y], …] ohne Deko im Umkreis 30 px
function terracesSvg(ext, C, opts = {}) {
  const W = 2 * M + 20 * T, INK = C.ink, [rl, r, rd] = C.rock, T2 = rimTerraces(ext);
  let g = '<g class="m-terraces">';
  for (const side of ['l', 'r']) {
    const X = (a) => f(side === 'l' ? -a : W + a), far = 1e4;
    for (const { edge, deco } of T2[side]) {
      const line = edge.map(([a, y]) => `${X(a)} ${y}`).join(' L');
      const top = edge[0][1], bot = edge.at(-1)[1];
      g += `<path d="M${line}" transform="translate(${side === 'l' ? 7 : -7} 0)" fill="none" stroke="${rd}" stroke-width="8" stroke-opacity="0.45" stroke-linejoin="round"/>`;
      g += `<path class="m-terrace" d="M${X(far)} ${top} L${line} L${X(far)} ${bot} Z" fill="${r}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
      g += `<path d="M${line}" transform="translate(${side === 'l' ? -5 : 5} 0)" fill="none" stroke="${rl}" stroke-width="3" stroke-opacity="0.8" stroke-linejoin="round"/>`;
      for (const d of deco) {
        const x = +X(d.a);
        if (opts.fit && !rimFits({ side, a: d.a, y: d.y }, ext)) continue;
        if (opts.avoid?.some(([ax, ay]) => Math.hypot(ax - x, ay - d.y) < 30)) continue;
        if (d.kind === 'home') g += homeSvg(x, d.y, C) + (d.ladder ? ladderSvg(x + 10, d.y + 2, 30, C) : '');
        else if (d.kind === 'adit') g += aditSvg(x, d.y, C);
        else if (d.kind === 'ledge') g += `<path d="M${x} ${d.y} q${side === 'l' ? -14 : 14} -3 ${side === 'l' ? -30 : 30} 1" fill="none" stroke="${d.light ? rl : rd}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`;
        else g += lantern(x, d.y, C);
      }
    }
  }
  return g + '</g>';
}

// Alles über Weg und Boden: Berg, Tore, Bergtor, Siedlung, Festungen, Gong, Licht-Farbstich. Rahmen-px.
// ext: Seitenzonen in Rahmen-px (render-painted.js; ohne = nur Canvas, dann keine Terrassen)
export function mineOverSvg(sc, c, ext = {}, opts = {}) {
  const C = c.mine, L = MINE_LAYOUT, rnd = rng(47), pieces = framePieces(sc.paths);
  const s = [mountainSvg(pieces, rnd, C)];
  for (const g of sc.mine.gates) {
    const [x, y] = tileMid(g.c, g.r);
    s.push(g.kind === 'profile' ? gateProfile(x, y, C) : gateFace(x, y, C));
  }
  s.push(bergtor(rnd, C)); // B-283: Zwerge, Lore und Kübel zeichnet die Bewegungsschicht (mineFigures)
  // Rand links und rechts: Canyonwände, Felswohnungen, Steinwächter, Schmiede, Zwerge, Kristalle, Erz
  s.push(cliffSide('l', rnd, C), cliffSide('r', rnd, C), cliffHomes('l', C), cliffHomes('r', C), statue(C));
  s.push(forge(...L.forgeLeft, C));
  s.push(crystal(...L.crystalRight, C), oreHeap(...L.oreRight, 0.9, rnd, C));
  // Unten: Gleis, Häuserzeile mit Schmiede und Erzhaufen, Lore mit Schieber, Seilbahn
  s.push(rails('M90 654 H810', C));
  const [h1, h2, h3, h4] = L.housesBottom;
  s.push(house(h1[0], h1[1], h1[2], h1[3], h1[4], C), oreHeap(...L.oreBottom[0], 1, rnd, C), house(h2[0], h2[1], h2[2], h2[3], h2[4], C), forge(...L.forgeBottom, C));
  s.push(house(h3[0], h3[1], h3[2], h3[3], h3[4], C), oreHeap(...L.oreBottom[1], 1, rnd, C), house(h4[0], h4[1], h4[2], h4[3], h4[4], C));
  s.push(ropeway(C));
  // Oben (meist unter der Spielleiste)
  for (const [x, y, w, roof] of L.housesTop) s.push(house(x, y, w, roof, false, C));
  s.push(forge(...L.forgeTop, C));
  for (const fo of sc.castles) s.push(fortress(fo.side, fo.y, C));
  s.push(terracesSvg(ext, C, opts)); // nach den Festungen: deren Fels läuft unter den Terrassen aus
  for (const fl of sc.flags) if (fl.kind === 'gong') s.push(gongSvg(c.gong, C));
  s.push(`<rect x="-600" y="-400" width="2100" height="1460" fill="url(#m-light)"/>`);
  return s.join('');
}

// B-283: bewegte Teile der Siedlung für die Bewegungsschicht (nm-maps/mine.js), SVG ohne transform in Figur-px
// (Fußpunkt bzw. Aufhängung bei 0,0), Lagen at in Rahmen-px. Zwerge: Schmied, Hauer, Wache, Hornbläser (wippen),
// Lore mit Schieber-Zwerg (fährt, Zwerg wippt), Kübel der Seilbahn (wandern am Seil). Auge: Augenmitten des Steinwächters.
export function mineFigures(C) {
  const L = MINE_LAYOUT, D = C.dwarf;
  const dw = (id, at, o) => ({ id, at, ...dwarfFigure({ smock: D.smock[o.i], beard: D.beard[o.i], ...o }, C) });
  const dwarves = [
    dw('smith', L.smith, { i: 0, tool: 'hammer' }),
    dw('miner', L.miner, { i: 1, tool: 'pick', dir: -1, lampHelm: true }),
    dw('guard', L.guard, { i: 2, tool: 'axe', dir: -1, horns: true }),
    dw('horn', L.horn, { i: 4, tool: 'horn', horns: true }),
  ];
  const pusher = dwarfFigure({ smock: D.smock[3], beard: D.beard[3] }, C);
  const cart = { at: L.cart, cart: oreCart(0, 0, C), pusher: { ...pusher, offset: [-24, 8] } };
  const buckets = L.ropeway.buckets.map((x) => ({ at: [x, ROPE.hang], svg: bucketSvg(0, 0, C) }));
  const [ax, ay, k] = L.statue; // Augen im Wächter: Mitte (x ± 13, y - 25) um (24, 120), Maßstab k
  const eyes = [-13, 13].map((dx) => [f(ax + dx * k), f(ay - 25 * k)]);
  return { dwarves, cart, buckets, eyes };
}
