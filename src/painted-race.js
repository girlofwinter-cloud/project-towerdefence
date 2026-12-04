// B-267: Grand-Prix-Ring, Asphaltweg mit Curbs und Markierungen (Bauvorlage docs/design/elemente/Karte-Rennstrecke.md,
// Abschnitte Weg-Geometrie, Markierungen, Formen/SVG). Reine Funktionen (kein DOM, in Node testbar), nur Zeichnen.
// Lagen in Entwurfs-px wie render-painted.js (Kachel = U, Feld ab 0,0); marks/curbs der Szene zusätzlich in Spiel-px.
// Neu gegenüber den anderen Karten (begründet): gerundete Mittellinie (Asphalt hat Kurven statt Erdweg-Ecken), Curbs
// und Karo-Muster (Rennstrecken-Merkmale, kein vorhandener Effekt passt). Grasschatten nutzt p-wob, Körnung wie p-grain.
import { TILE, PAINTED_STYLE, RACE_TRACK as RT, RACE_DECO as RD } from './config.js';

const U = PAINTED_STYLE.unit;
const K = TILE / U; // Entwurfs-px -> Spiel-px
const OL = '#2b1a10'; // ink
const f = (n) => Math.round(n * 10) / 10;
const unit = (q, r) => { const dx = r[0] - q[0], dy = r[1] - q[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
const along = (p, d, s) => [p[0] + d[0] * s, p[1] + d[1] * s];
const pt = (p) => `${f(p[0])} ${f(p[1])}`;
const toGame = (r) => r.map((v) => f(v * K));
const BIG = 4000; // Masken- und Filterbereich (Entwurfs-px), deckt Canvas und Seitenzonen

// Gerundeter Weg: an jeder Ecke P (Einlauf d1, Auslauf d2) L P-d1*R  Q P  P+d2*R (Vorlage „Formen/SVG“)
export function roundedPath(pts, R) {
  let d = `M ${pt(pts[0])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], d1 = unit(pts[i - 1], p), d2 = unit(p, pts[i + 1]);
    d += ` L${pt(along(p, d1, -R))} Q${pt(p)} ${pt(along(p, d2, R))}`;
  }
  return d + ` L${pt(pts.at(-1))}`;
}

// Punkt im Abstand s entlang des gerundeten Wegs (gleiche Form wie roundedPath); liefert auch die Gesamtlänge
export function roundedSampler(pts, R) {
  const parts = []; // [Länge, t -> Punkt]
  const line = (a, b) => parts.push([Math.hypot(b[0] - a[0], b[1] - a[1]), (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]]);
  let cur = pts[0];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], d1 = unit(pts[i - 1], p), d2 = unit(p, pts[i + 1]), a = along(p, d1, -R), b = along(p, d2, R);
    line(cur, a);
    const q = (t) => [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * p[k] + t * t * b[k]);
    let len = 0;
    for (let j = 1; j <= 20; j++) { const u = q((j - 1) / 20), v = q(j / 20); len += Math.hypot(v[0] - u[0], v[1] - u[1]); }
    parts.push([len, q]);
    cur = b;
  }
  line(cur, pts.at(-1));
  const total = parts.reduce((n, [l]) => n + l, 0);
  const at = (s) => {
    for (const [l, fn] of parts) { if (s <= l) return fn(l ? s / l : 0); s -= l; }
    return pts.at(-1);
  };
  return { total, at };
}

// Achsenparalleles Rechteck um ein lokales Rechteck [x0, y0, x1, y1], gedreht um (cx, cy) in 90-Grad-Schritten
function rotRect([x0, y0, x1, y1], cx, cy, deg) {
  const a = (deg * Math.PI) / 180, cs = Math.round(Math.cos(a)), sn = Math.round(Math.sin(a));
  const ps = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => [cx + x * cs - y * sn, cy + x * sn + y * cs]);
  const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

// Szene: Ecken, Curbs, Markierungen. marks/curbs in Spiel-px (Test), draw in Entwurfs-px (SVG).
export function raceScene(map) {
  const wp = (map.waypoints || []).map(([c, r]) => [(c + 0.5) * U, (r + 0.5) * U]);
  const R = RT.radius, [curbIn, curbOut] = RT.curb, [bFar, bNear, bSide, bW] = RT.brake;
  const corners = [], curbs = [], marks = [], brakes = [], labels = [];
  for (let i = 1; i < wp.length - 1; i++) {
    const p = wp[i], d1 = unit(wp[i - 1], p), d2 = unit(p, wp[i + 1]);
    corners.push(p);
    const a = along(p, d1, -curbIn), b = along(p, d2, curbOut);
    curbs.push({ corner: toGame(p), start: toGame(a), end: toGame(b), d: `M${pt(a)} L${pt(along(p, d1, -R))} Q${pt(p)} ${pt(along(p, d2, R))} L${pt(b)}` });
    // Bremsspuren auf dem Einlauf; auf kurzen Geraden beginnen sie erst hinter der Rundung der vorigen Ecke
    const seg = Math.hypot(p[0] - wp[i - 1][0], p[1] - wp[i - 1][1]);
    const from = i > 1 ? Math.min(bFar, seg - R) : bFar;
    const n = [-d1[1], d1[0]];
    for (const s of [-bSide, bSide]) {
      const q0 = along(along(p, d1, -from), n, s), q1 = along(along(p, d1, -bNear), n, s);
      brakes.push([q0, q1]);
      const r = [Math.min(q0[0], q1[0]) - bW / 2, Math.min(q0[1], q1[1]) - bW / 2, Math.max(q0[0], q1[0]) + bW / 2, Math.max(q0[1], q1[1]) + bW / 2];
      marks.push({ kind: 'brake', corner: toGame(p), rect: toGame(r) });
    }
  }
  const g = RT.grid;
  g.slots.forEach(([x, y], i) => marks.push({ kind: 'slot', n: i + 1, rect: toGame([x, y, x + g.size[0], y + g.size[1]]) }));
  marks.push({ kind: 'start', rect: toGame(RT.startLine) }, { kind: 'finish', rect: toGame(RT.finishLine) });
  for (const [text, x, y, rot] of RT.labels) {
    const w = text.length * RT.charW;
    // y ist die Grundlinie: Großbuchstaben reichen ca. 0,8 Schriftgröße darüber, 0,2 darunter
    const rect = rotRect([-w / 2, -RT.textH * 0.8, w / 2, RT.textH * 0.2], x, y, rot);
    labels.push({ text, x, y, rot, w, rect });
    marks.push({ kind: 'label', text, rect: toGame(rect) });
  }
  // Kurvenschrift: mittig auf dem Stück, Lage der Zeichen als Punkte auf der Mittellinie (Test: liegt auf dem Weg)
  for (const [text, tiles] of RT.curveLabels) {
    const cp = tiles.map(([c, r]) => [(c + 0.5) * U, (r + 0.5) * U]);
    const sm = roundedSampler(cp, R), w = text.length * RT.charW, s0 = (sm.total - w) / 2;
    const pts = Array.from({ length: text.length + 1 }, (_, i) => sm.at(s0 + (i * w) / text.length));
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
    const rect = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    labels.push({ text, curve: roundedPath(cp, R), offset: sm.total / 2, w, rect });
    marks.push({ kind: 'label', text, curve: true, pts: pts.map(toGame), rect: toGame(rect) });
  }
  return { corners, curbs, marks, draw: { brakes, labels } };
}

// Aussparungen der Mittellinie (Entwurfs-px): Startgerade und je gap vor/nach jedem Schriftzug, quer über die ganze Fahrbahn
function lineGaps(rs, pts) {
  const half = RT.widths[1] / 2, gap = RT.line.gap, [s0, s1] = RT.line.start, y = pts[1]?.[1] ?? 0;
  const out = [[s0, y - half, s1, y + half]];
  for (const l of rs.draw.labels) {
    const [x0, y0, x1, y1] = l.rect, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (l.curve) out.push([x0 - gap, y0 - gap, x1 + gap, y1 + gap]); // Kurvenschrift: Hülle der Zeichen, gap > halbe Breite
    else out.push(l.rot ? [cx - half, y0 - gap, cx + half, y1 + gap] : [x0 - gap, cy - half, x1 + gap, cy + half]);
  }
  return out;
}

const rect = ([x0, y0, x1, y1], attrs) => `<rect x="${f(x0)}" y="${f(y0)}" width="${f(x1 - x0)}" height="${f(y1 - y0)}" ${attrs}/>`;

// Asphaltweg als SVG: rs = raceScene, paths = Wege in Entwurfs-px (Enden schon über den Bildrand verlängert), c = Palette
export function raceSvg(rs, paths, c) {
  const C = c.race, [groove, rim, edge, asphalt, mid] = c.path, [wG, wK, wL, wC, wA, wM] = RT.widths;
  const d = paths.map((pts) => roundedPath(pts, RT.radius)).join(' ');
  const curbD = rs.curbs.map((cb) => cb.d).join(' ');
  const k = RT.karo;
  // Schichten 2–7: gleiche d, kein transform, butt, round (beide Kanten gleich)
  const layer = (stroke, w, extra = '') => `<path class="race-layer" d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="butt" stroke-linejoin="round"${extra}/>`;
  const defs = '<defs>'
    + `<pattern id="p-karo" width="${2 * k}" height="${2 * k}" patternUnits="userSpaceOnUse"><rect width="${2 * k}" height="${2 * k}" fill="${C.line}"/><rect width="${k}" height="${k}" fill="${C.karoDark}"/><rect x="${k}" y="${k}" width="${k}" height="${k}" fill="${C.karoDark}"/></pattern>`
    // Körnung wie p-grain, nur auf der Asphaltfläche (in SourceGraphic)
    + `<filter id="p-race-grain" filterUnits="userSpaceOnUse" x="${-BIG}" y="${-BIG}" width="${2 * BIG}" height="${2 * BIG}"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="2"/><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 0 0.05  0 0 0 0.6 -0.2"/><feComposite in2="SourceGraphic" operator="in"/></filter>`
    + `<mask id="p-race-mid" maskUnits="userSpaceOnUse" x="${-BIG}" y="${-BIG}" width="${2 * BIG}" height="${2 * BIG}"><rect x="${-BIG}" y="${-BIG}" width="${2 * BIG}" height="${2 * BIG}" fill="#fff"/>`
    + lineGaps(rs, paths[0] || []).map((r) => rect(r, 'fill="#000"')).join('') + '</mask></defs>';
  const out = [`<g class="path">${defs}`,
    `<path d="${d}" fill="none" stroke="${groove}" stroke-width="${wG}" stroke-linecap="butt" stroke-linejoin="round" filter="url(#p-wob)"/>`,
    layer(rim, wK), layer(edge, wL),
    `<path class="curb" d="${curbD}" fill="none" stroke="${C.line}" stroke-width="${wC}" stroke-linecap="butt" stroke-linejoin="round"/>`,
    `<path class="curb" d="${curbD}" fill="none" stroke="${C.red}" stroke-width="${wC}" stroke-dasharray="${RT.curbDash.join(' ')}" stroke-linecap="butt" stroke-linejoin="round"/>`,
    layer(asphalt, wA), layer(mid, wM, ` opacity="${RT.midAlpha}"`),
    layer('#000', wA, ` filter="url(#p-race-grain)" opacity="${RT.grainAlpha}"`)];
  // Mittellinie (gestrichelt, Aussparungen per Maske)
  out.push(`<path class="race-mid" d="${d}" fill="none" stroke="${C.line}" stroke-width="${RT.line.w}" stroke-dasharray="${RT.line.dash.join(' ')}" stroke-linecap="butt" opacity="${RT.line.alpha}" mask="url(#p-race-mid)"/>`);
  // Bremsspuren
  out.push(`<path class="race-brake" d="${rs.draw.brakes.map(([a, b]) => `M${pt(a)} L${pt(b)}`).join(' ')}" stroke="${C.rubber}" stroke-width="${RT.brake[3]}" stroke-linecap="round" fill="none"/>`);
  // Startaufstellung: geschlossene Kästen, Ziffer mittig
  const g = RT.grid, [sw, sh] = g.size;
  out.push(...g.slots.map(([x, y], i) => rect([x, y, x + sw, y + sh], `rx="2" fill="none" stroke="${C.line}" stroke-width="${g.w}"`)
    + `<text x="${f(x + sw / 2)}" y="${f(y + sh / 2 + g.digit * 0.36)}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${g.digit}" fill="${C.line}">${i + 1}</text>`));
  // Start- und Ziellinie (Karo)
  for (const [x0, y0, x1, y1] of [RT.startLine, RT.finishLine]) out.push(`<g transform="translate(${x0} ${y0})">${rect([0, 0, x1 - x0, y1 - y0], 'fill="url(#p-karo)"')}</g>`);
  // Schriftzüge
  const lstyle = `font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${RT.font}" letter-spacing="${RT.spacing}" fill="${C.line}" stroke="${OL}" stroke-width="${RT.outline}" stroke-linejoin="round" paint-order="stroke"`;
  rs.draw.labels.forEach((l, i) => {
    if (!l.curve) return;
    // Kurvenschrift: senkrecht mittig auf der Mittellinie (dy = halbe Versalhöhe)
    out.push(`<path id="race-curve-${i}" d="${l.curve}" fill="none"/>`
      + `<text class="race-label" dy="${f(RT.font * 0.36)}" text-anchor="middle" ${lstyle}><textPath href="#race-curve-${i}" startOffset="${f(l.offset)}">${l.text}</textPath></text>`);
  });
  for (const l of rs.draw.labels) {
    if (l.curve) continue;
    out.push(`<text class="race-label" x="${l.x}" y="${l.y}"${l.rot ? ` transform="rotate(${l.rot} ${l.x} ${l.y})"` : ''} text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${RT.font}" letter-spacing="${RT.spacing}" textLength="${l.w}" lengthAdjust="spacingAndGlyphs" fill="${C.line}" stroke="${OL}" stroke-width="${RT.outline}" stroke-linejoin="round" paint-order="stroke">${l.text}</text>`);
  }
  out.push('</g>');
  return out.join('');
}

// Reifenstapel (Hindernis), Box 46 x 46, Fuß (23, 46): 3 Stapel aus Reifen 18 x 8, je Reifen 7 px höher, Band rot oder weiß
const TIRE_STACKS = [[-10, 10, 3, 'red'], [10, 12, 3, 'line'], [0, 20, 4, 'red']];
function tireStack(x, y, n, band, C) {
  let s = `<g transform="translate(${23 + x} ${23 + y})">`;
  for (let i = 0; i < n; i++) s += `<rect x="-9" y="${-7 - 7 * i}" width="18" height="8" rx="3.5" fill="${C.tire}" stroke="${OL}" stroke-width="1.8"/>`;
  const top = -7 * n;
  return s + `<path d="M-9 -10 h18" stroke="${C[band]}" stroke-width="2.5"/>`
    + `<ellipse cx="0" cy="${top}" rx="9" ry="3.5" fill="${C.tireHi}" stroke="${OL}" stroke-width="1.8"/><ellipse cx="0" cy="${top}" rx="4" ry="1.6" fill="${C.karoDark}"/></g>`;
}
export const TIRES = {
  w: 46, h: 46,
  svg: (c) => '<ellipse cx="23" cy="44" rx="20" ry="4" fill="rgba(20,30,10,0.35)"/>' + TIRE_STACKS.map(([x, y, n, b]) => tireStack(x, y, n, b, c.race)).join(''),
};


// ---------- B-268: Rand-Deko (Bauvorlage „Rand-Deko“, Maße RACE_DECO) ----------
// Neu gegenüber den anderen Karten (begründet): Tribünen, Ampel, Zielbogen, Rennleitung, Garagen, Boxengasse, Landeplatz und
// Streckenposten gibt es auf keiner Karte; wiederverwendet: Reifenstapel (TIRES), Karo-Muster (p-karo), Schatten wie Wiese.
const FONT = 'font-family="Arial Black, Arial, sans-serif" font-weight="900"';
const box = (x0, y0, x1, y1) => [x0, y0, x1, y1];


// Publikum: alle Köpfe der Haupttribüne (Entwurfs-px) mit Hemd und Haut aus einem festen Zufall; cheer = Index der springenden Köpfe
export function raceCrowd() {
  let s = RD.seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const heads = [];
  const S = RD.stand, y1 = S.box[3] - 6;
  S.cols.forEach((x, i) => { for (let y = S.row0 + (i % 2) * S.shift; y <= y1; y += S.step) heads.push({ x, y, shirt: Math.floor(rnd() * 8), skin: Math.floor(rnd() * 4) }); });
  // springende Köpfe: zuerst die der oberen Tribüne (feste Lücken im Muster), dann links ohne Wiederholung, Reihenfolge = Zufall
  const left = heads.length, cheer = [];
  for (const [x, y] of RD.top.cheer) { cheer.push(heads.length); heads.push({ x, y, shirt: Math.floor(rnd() * 8), skin: Math.floor(rnd() * 4) }); }
  while (cheer.length < Math.min(RD.cheer, heads.length)) {
    const i = Math.floor(rnd() * left);
    if (!cheer.includes(i)) cheer.push(i);
  }
  return { heads, cheer };
}

// Rand-Deko als Rechtecke (Entwurfs-px): Tests (Überhang, Wegkacheln) und dayReserve (dort keine Randbäume)
export function raceDecoParts() {
  const out = [];
  const add = (kind, b) => out.push({ kind, box: b });
  const hw = RD.railW[0] / 2;
  add('stand', box(RD.stand.box[0], RD.stand.box[1] - 4, RD.rails[0][0] + hw, RD.stand.box[3] + 5));
  add('topStand', box(RD.top.box[0], RD.top.box[1] - 4, RD.top.box[2], RD.top.ads.y[1] + 4));
  const L = RD.lights;
  add('lights', box(L.box[0], L.box[1], L.box[2], L.foot + 2));
  const A = RD.arch;
  add('arch', box(A.banner[0], A.pennantY - A.pennantR, A.banner[2] + 1, A.feet[1] + 2));
  const T = RD.control;
  add('control', box(T.x - T.roof[0] / 2 - 2, T.mastTop - 2, T.x + T.base[0] / 2 + 4, T.textY + 3));
  const G = RD.garages;
  add('garages', box(G.x[0], G.y, G.x[1], G.y + G.nums.length * (G.h + G.gap) - G.gap + 3));
  add('pit', box(RD.pit.x - RD.pit.w / 2, RD.pit.y[0], RD.pit.x + RD.pit.w / 2, RD.pit.y[1]));
  const [gx, gy] = RD.grill.at, [gw, gh] = RD.grill.size;
  add('grill', box(gx - gw / 2 - 2, gy - gh - 2, gx + gw / 2 + 2, gy + 6));
  const P2 = RD.pad;
  add('pad', box(P2.at[0] - P2.r - 2, P2.at[1] - P2.r - 2, P2.at[0] + P2.r + 2, P2.at[1] + P2.r + 2));
  const [mw, mh] = RD.marshalBox;
  for (const [x, y] of RD.marshals) add('marshal', box(x - mw / 2, y - mh, x + mw / 2, y + 3));
  const ts = RD.tireScale;
  for (const [x, y] of RD.tires) add('tires', box(x - (TIRES.w / 2) * ts, y - TIRES.h * ts, x + (TIRES.w / 2) * ts, y + 2 * ts));
  for (const [x0, y0, x1, y1] of RD.rails) add('rail', box(x0 - hw, y0 - hw, x1 + hw, y1 + hw));
  return out;
}

// Marken für die Bewegungsschicht (Spiel-px, Feld ab 0,0): springende Köpfe, Ampel-Lampen (von oben nach unten)
export function raceMarks() {
  const { heads, cheer } = raceCrowd();
  return {
    crowd: cheer.map((i) => [f(heads[i].x * K), f(heads[i].y * K)]),
    lamp: RD.lights.lamps.map((y) => [f(RD.lights.lampX * K), f(y * K)]),
  };
}

const shadow = (cx, cy, rx, ry, C) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${rx}" ry="${ry}" fill="${C.shadow}"/>`;
const rail = ([x0, y0, x1, y1], C) => `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${OL}" stroke-width="${RD.railW[0]}" stroke-linecap="round"/>`
  + `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${C.steel}" stroke-width="${RD.railW[1]}" stroke-linecap="round"/>`;
const label = (x, y, text, size, fill, rot = 0, maxW = 0, outline = 0) => {
  const w = maxW && text.length * size * 0.72 > maxW ? ` textLength="${maxW}" lengthAdjust="spacingAndGlyphs"` : '';
  const o = outline ? ` stroke="${OL}" stroke-width="${outline}" stroke-linejoin="round" paint-order="stroke"` : '';
  return `<text x="${f(x)}" y="${f(y)}"${rot ? ` transform="rotate(${rot} ${f(x)} ${f(y)})"` : ''} text-anchor="middle" ${FONT} font-size="${size}" fill="${fill}"${w}${o}>${text}</text>`;
};
const vline = (x, y0, y1, w, color, cap = 'round') => `<path d="M${f(x)} ${f(y0)} V${f(y1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="${cap}"/>`;

// Streckenposten (Box 18 x 44, Fuß (0,0)): Schatten, Beine, Weste, Kopf, Fahnenstock (Tuch in der Bewegungsschicht)
const marshal = ([x, y], C) => `<g class="race-marshal" transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="7" ry="2.5" fill="${C.shadow}"/>`
  + `<path d="M-4 0 V-10 M4 0 V-10" stroke="${OL}" stroke-width="3" stroke-linecap="round"/><rect x="-6" y="-22" width="12" height="13" rx="4" fill="${C.vest}" stroke="${OL}" stroke-width="2"/>`
  + `<circle cx="0" cy="-27" r="5" fill="${C.skins[0]}" stroke="${OL}" stroke-width="2"/><path d="M5 -18 L12 -38" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/></g>`;

// Hubschrauber (Mitte Rumpf): Heck, Kufen, Rumpf, Kanzel, Rotormast mit Nabe; Rotorblätter in der Bewegungsschicht
const heli = ([x, y], s, C) => `<g class="race-heli" transform="translate(${x} ${y}) scale(${s})">`
  + `<path d="M-22 -6 H-48 M-48 -6 L-54 -18" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M-22 -6 H-48 M-48 -6 L-54 -18" stroke="${C.red}" stroke-width="3" stroke-linecap="round"/>`
  + `<path d="M-16 6 V14 M10 6 V14 M-24 14 H18" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`
  + `<path d="M-24 -4 q0 -18 22 -18 h6 q14 2 14 18 q0 10 -14 10 h-14 q-14 0 -14 -10 z" fill="${C.red}" stroke="${OL}" stroke-width="3"/>`
  + `<path d="M4 -19 q12 3 13 15 h-13 z" fill="url(#p-race-glass)" stroke="${OL}" stroke-width="2"/>`
  + `<path d="M0 -22 V-30" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-30" r="3" fill="${C.steel}" stroke="${OL}" stroke-width="2"/></g>`;

// Rennwagen von vorn im Garagentor (Tor ab x, Boden yb, Breite w): Haube in Teamfarbe, Scheibe, Räder
const car = (x, yb, w, team, C) => {
  const m = x + w / 2, r = w / 2 - 4;
  return `<path d="M${f(x + 2)} ${yb - 5} H${f(x + 8)} M${f(x + w - 8)} ${yb - 5} H${f(x + w - 2)}" stroke="${C.tire}" stroke-width="7"/>`
    + `<path d="M${f(m - r)} ${yb - 4} V${yb - 13} Q${f(m - r)} ${yb - 27} ${f(m)} ${yb - 27} Q${f(m + r)} ${yb - 27} ${f(m + r)} ${yb - 13} V${yb - 4} Z" fill="${team}" stroke="${OL}" stroke-width="1.5"/>`
    + `<path d="M${f(m - r + 5)} ${yb - 15} Q${f(m - r + 5)} ${yb - 23} ${f(m)} ${yb - 23} Q${f(m + r - 5)} ${yb - 23} ${f(m + r - 5)} ${yb - 15} Z" fill="url(#p-race-glass)" stroke="${OL}" stroke-width="1.2"/>`;
};

// Haupttribüne oben: Grund, Publikum als Muster (Sitzreihen und Köpfe), Lücken für die springenden Köpfe, Dachkante, Werbebanden
function topStandSvg(C) {
  const T = RD.top, [x0, y0, x1, y1] = T.box, H = RD.head, n = T.tile, w = n * T.step, py = T.rows[0] - 8, h = T.rows.length * 13;
  let s = RD.seed + 1;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const person = (x, y, shirt, skin) => `<ellipse cx="${x}" cy="${y + H.bodyDy}" rx="${H.body[0]}" ry="${H.body[1]}" fill="${C.shirts[shirt]}" stroke="${OL}" stroke-width="1.2"/>`
    + `<circle cx="${x}" cy="${y}" r="${H.r}" fill="${C.skins[skin]}" stroke="${OL}" stroke-width="1.2"/>`;
  let tile = T.rows.map((y) => `<path d="M0 ${y - py + 6} H${w}" stroke="${C.standLine}" stroke-width="3"/>`).join('');
  T.rows.forEach((y, r) => {
    const first = [];
    for (let k = 0; k < n; k++) {
      const x = k * T.step + (r % 2) * T.shift, sh = Math.floor(rnd() * 8), sk = Math.floor(rnd() * 4);
      if (k === 0) first.push(sh, sk);
      tile += person(x, y - py, sh, sk);
    }
    if (r % 2 === 0) tile += person(w, y - py, ...first); // Kopf an der Kachelkante (Muster nahtlos)
  });
  // Lücke je springendem Kopf: Tribünengrund und Sitzreihe übermalen (Nachbarn bleiben frei)
  const gaps = T.cheer.map(([x, y]) => rect([x - 5.5, y - 4.4, x + 5.5, y + 8.6], `fill="${C.stand}"`) + `<path d="M${x - 5.5} ${y + 6} H${x + 5.5}" stroke="${C.standLine}" stroke-width="3"/>`).join('');
  const A = T.ads, AD = RD.ads, k0 = Math.floor(x0 / A.w);
  let ads = '';
  for (let k = k0; k * A.w < x1; k++) {
    const i = ((k % 5) + 5) % 5, ax = k * A.w;
    ads += rect([ax, A.y[0], ax + A.w, A.y[1]], `fill="${C.ads[i]}" stroke="${OL}" stroke-width="1.5"`)
      + label(ax + A.w / 2, A.y[0] + AD.font * 0.8, AD.texts[i], AD.font, C.cream, 0, A.maxText);
  }
  return `<g class="race-stand-top"><defs><pattern id="p-race-crowd" x="0" y="${py}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${tile}</pattern></defs>`
    + `<rect x="${x0}" y="${A.y[1]}" width="${x1 - x0}" height="4" fill="${C.shadow}"/>`
    + rect(T.box, `fill="${C.stand}" stroke="${OL}" stroke-width="3"`) + rect(T.box, 'fill="url(#p-race-crowd)"') + gaps
    + `<path d="M${x0} ${y0 + 3.5} H${x1}" stroke="${OL}" stroke-width="${RD.stand.roof[0]}"/>`
    + `<path d="M${x0} ${y0 + 3.5} H${x1}" stroke="${C.red}" stroke-width="${RD.stand.roof[1]}" stroke-dasharray="${RD.stand.roof[2]} ${RD.stand.roof[2]}"/>`
    + ads + '</g>';
}

// Rand-Deko als SVG (Entwurfs-px), Normal-Look; c = Palette der Karte
export function raceDecoSvg(c) {
  const C = c.race;
  const out = ['<g class="race-deco">', `<defs><linearGradient id="p-race-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.glass[0]}"/><stop offset="1" stop-color="${C.glass[1]}"/></linearGradient></defs>`];
  const { heads, cheer } = raceCrowd();
  const jump = new Set(cheer);
  const crowd = heads.map((h, i) => (jump.has(i) ? '' : `<ellipse cx="${h.x}" cy="${h.y + RD.head.bodyDy}" rx="${RD.head.body[0]}" ry="${RD.head.body[1]}" fill="${C.shirts[h.shirt]}" stroke="${OL}" stroke-width="1.2"/>`
    + `<circle cx="${h.x}" cy="${h.y}" r="${RD.head.r}" fill="${C.skins[h.skin]}" stroke="${OL}" stroke-width="1.2"/>`)).join('');
  // Boxengasse vor den Garagen: Band ink, Asphalt, Pfeile nach unten, Aufschrift senkrecht
  const PT = RD.pit;
  out.push(`<g class="race-pit">${vline(PT.x, PT.y[0], PT.y[1], PT.w, OL, 'butt')}${vline(PT.x, PT.y[0] + 4, PT.y[1] - 4, PT.asphalt, c.path[3], 'butt')}`);
  for (let y = PT.y[0] + PT.every / 2; y < PT.y[1]; y += PT.every) {
    if (Math.abs(y - (PT.y[0] + PT.y[1]) / 2) < PT.every / 2) continue; // Platz für die Aufschrift
    out.push(`<path d="M${PT.x - PT.arrow / 2} ${y - PT.arrow / 2} L${PT.x} ${y + PT.arrow / 2} L${PT.x + PT.arrow / 2} ${y - PT.arrow / 2}" fill="none" stroke="${C.line}" stroke-width="2.5" stroke-linejoin="round"/>`);
  }
  out.push(label(PT.x + PT.font * 0.36, (PT.y[0] + PT.y[1]) / 2, PT.text, PT.font, C.line, -90) + '</g>');
  // Haupttribüne links (senkrecht): Grund, Sitzreihen, Köpfe, Dachkante außen; davor Werbebanden und Leitplanke
  const S = RD.stand, [x0, y0, x1, y1] = S.box;
  out.push(`<g class="race-stand">${shadow(x1 + 2, (y0 + y1) / 2, 4, (y1 - y0) / 2, C)}${rect(S.box, `fill="${C.stand}" stroke="${OL}" stroke-width="3"`)}`
    + S.cols.map((x) => vline(x + 6, y0 + 2, y1 - 2, 3, C.standLine, 'butt')).join('') + crowd
    + vline(x0 + S.roof[0] / 2, y0, y1, S.roof[0], OL, 'butt')
    + `<path d="M${x0 + S.roof[0] / 2} ${y0} V${y1}" stroke="${C.red}" stroke-width="${S.roof[1]}" stroke-dasharray="${S.roof[2]} ${S.roof[2]}"/>`);
  const AD = RD.ads, [ax0, ax1] = AD.x;
  AD.texts.forEach((t, i) => {
    const ay = y0 + i * AD.h;
    out.push(rect([ax0, ay, ax1, ay + AD.h], `fill="${C.ads[i]}" stroke="${OL}" stroke-width="1.5"`)
      + label((ax0 + ax1) / 2 + AD.font * 0.36, ay + AD.h / 2, t, AD.font, C.cream, -90, AD.maxText));
  });
  out.push(rail(RD.rails[0], C) + '</g>');
  out.push(topStandSvg(C));
  // Startampel neben der Wellenfahne: Mast, Kasten, 5 Lampen (aus) senkrecht
  const L = RD.lights, [lx0, ly0, lx1, ly1] = L.box;
  out.push(`<g class="race-lights">${shadow(L.lampX, L.foot, 6, 2.5, C)}${vline(L.lampX, ly1, L.foot, 7, OL)}${vline(L.lampX, ly1, L.foot, 3, C.steel)}`
    + rect([lx0, ly0, lx1, ly1], `rx="5" fill="${C.karoDark}" stroke="${OL}" stroke-width="3"`)
    + L.lamps.map((y) => `<circle cx="${L.lampX}" cy="${y}" r="${L.r}" fill="${C.lampOff}" stroke="${OL}" stroke-width="1.5"/>`).join('') + '</g>');
  // Rennleitung rechts als Turm: Sockel (Beton, Fenster, Tür), Schaft (level-3, Fenster, Karo-Band), Glaskanzel, Dach, Mast, Aufschrift
  const T = RD.control, X = T.x, [bw, bh] = T.base, [sw, sh] = T.shaft, [gw, gh] = T.glass, [rw0, rw1, rh] = T.roof;
  const by = T.foot - bh, sy = by - sh, gy = sy - gh, ry = gy - rh;
  out.push(`<g class="race-control">${shadow(X, T.foot, bw / 2 + 4, 5, C)}`
    + vline(X, ry, T.mastTop, 5, OL) + vline(X, ry, T.mastTop, 2, C.steel)
    + vline(T.beacon[0], ry + 4, T.beacon[1] + 3, 3, OL)
    + rect([X - sw / 2, sy, X + sw / 2, by], `fill="${C.teams[0]}" stroke="${OL}" stroke-width="3"`)
    + [0.22, 0.52].map((k) => rect([X - 7, sy + sh * k, X + 7, sy + sh * k + 20], `rx="2" fill="url(#p-race-glass)" stroke="${OL}" stroke-width="2"`)).join('')
    + rect([X - sw / 2, by - T.karoH, X + sw / 2, by], `fill="url(#p-karo)" stroke="${OL}" stroke-width="2"`)
    + rect([X - bw / 2, by, X + bw / 2, T.foot], `fill="${C.concrete}" stroke="${OL}" stroke-width="3"`)
    + rect([X - bw / 2, by, X + bw / 2, by + 7], `fill="${C.teams[0]}" stroke="${OL}" stroke-width="2"`)
    + [-1, 1].map((k) => rect([X + k * 24 - 11, by + 15, X + k * 24 + 11, by + 31], `fill="url(#p-race-glass)" stroke="${OL}" stroke-width="2"`) + vline(X + k * 24, by + 15, by + 31, 1.5, OL, 'butt')).join('')
    + `<path d="M${X - 8} ${T.foot} V${by + 18} H${X + 8} V${T.foot}" fill="${C.ads[1]}" stroke="${OL}" stroke-width="2"/>`
    + rect([X - gw / 2, gy, X + gw / 2, sy], `fill="url(#p-race-glass)" stroke="${OL}" stroke-width="3"`)
    + `<path d="M${X - gw / 6} ${gy} V${sy} M${X + gw / 6} ${gy} V${sy}" stroke="${OL}" stroke-width="2"/>`
    + `<path d="M${X - rw0 / 2} ${gy} L${X - rw1 / 2} ${ry} H${X + rw1 / 2} L${X + rw0 / 2} ${gy} Z" fill="${C.red}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
    + label(X, T.textY, T.text, T.font, C.cream, 0, bw + 8, 3) + '</g>');
  // Garagen: Beton, Dachstreifen Teamfarbe, offenes Tor mit Rennwagen, Nummernschild
  const G = RD.garages, [gx0, gx1] = G.x, [dw, dh] = G.door;
  out.push('<g class="race-garages">' + G.nums.map((n, i) => {
    const y = G.y + i * (G.h + G.gap), dx = gx0 + 4, yb = y + G.h;
    return rect([gx0, y, gx1, yb], `fill="${C.concrete}" stroke="${OL}" stroke-width="3"`)
      + rect([gx0, y, gx1, y + G.roof], `fill="${C.teams[i]}" stroke="${OL}" stroke-width="2"`)
      + rect([dx, yb - dh, dx + dw, yb], `fill="${C.pitDark}" stroke="${OL}" stroke-width="2"`) + car(dx, yb, dw, C.teams[i], C)
      + `<circle cx="${gx1 - G.plate - 3}" cy="${y + G.roof + (G.h - G.roof) / 2}" r="${G.plate}" fill="${C.cream}" stroke="${OL}" stroke-width="2"/>`
      + label(gx1 - G.plate - 3, y + G.roof + (G.h - G.roof) / 2 + G.font * 0.36, n, G.font, OL);
  }).join('') + '</g>');
  out.push(...RD.rails.slice(1).map((r) => rail(r, C)));
  // Grill (Rauch in der Bewegungsschicht)
  const [qx, qy] = RD.grill.at, [qw, qh] = RD.grill.size;
  out.push(`<g class="race-grill">${shadow(qx, qy, qw / 2 + 2, 2.5, C)}<path d="M${qx - qw / 2 + 3} ${qy} L${qx - qw / 2 + 5} ${qy - qh / 2} M${qx + qw / 2 - 3} ${qy} L${qx + qw / 2 - 5} ${qy - qh / 2}" stroke="${OL}" stroke-width="2"/>`
    + `<path d="M${qx - qw / 2} ${qy - qh} H${qx + qw / 2} Q${qx + qw / 2} ${qy - qh / 2} ${qx} ${qy - qh / 2} Q${qx - qw / 2} ${qy - qh / 2} ${qx - qw / 2} ${qy - qh} Z" fill="${C.karoDark}" stroke="${OL}" stroke-width="2"/>`
    + `<path d="M${qx - qw / 2 + 2} ${qy - qh - 1} H${qx + qw / 2 - 2}" stroke="${C.red}" stroke-width="2" stroke-dasharray="3 2"/></g>`);
  // Landeplatz mit Hubschrauber (ohne Rotorblätter)
  const P2 = RD.pad, [px, py] = P2.at;
  out.push(`<g class="race-pad"><circle cx="${px}" cy="${py}" r="${P2.r}" fill="${C.pad}" stroke="${OL}" stroke-width="3"/>`
    + `<circle cx="${px}" cy="${py}" r="${P2.ring}" fill="none" stroke="${C.line}" stroke-width="2.5" stroke-dasharray="${P2.dash.join(' ')}"/>`
    + shadow(P2.heli[0], P2.heli[1] + 16 * P2.scale, 24 * P2.scale, 5, C) + heli(P2.heli, P2.scale, C) + '</g>');
  // Reifenstapel im Rand (Form des Hindernisses)
  const ts = RD.tireScale;
  for (const [x, y] of RD.tires) out.push(`<g class="race-tires" transform="translate(${f(x - (TIRES.w / 2) * ts)} ${f(y - TIRES.h * ts)}) scale(${ts})">${TIRES.svg(c)}</g>`);
  // Streckenposten
  for (const m of RD.marshals) out.push(marshal(m, C));
  // Zielbogen an der Ausfahrt: Pfosten, Karo-Banner mit Schild „ZIEL“, Herzwimpel
  const A = RD.arch, [bx0, by0, bx1, by1] = A.banner, bcx = (bx0 + bx1) / 2, bcy = (by0 + by1) / 2;
  out.push(`<g class="race-arch">${A.feet.map((y) => shadow(A.x, y, 5, 2, C)).join('')}`
    + A.feet.map((y) => `<path d="M${A.x} ${y} V${by0}" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M${A.x} ${y} V${by0}" stroke="${C.steel}" stroke-width="3" stroke-linecap="round"/>`).join('')
    + `<path d="M${A.pennants[0]} ${A.pennantY - A.pennantR} H${A.pennants.at(-1)}" stroke="${OL}" stroke-width="1.5"/>`
    + A.pennants.map((x) => `<path d="M${x - A.pennantR} ${A.pennantY - A.pennantR} H${x + A.pennantR} L${x} ${A.pennantY + A.pennantR} Z" fill="${C.heart}" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`).join('')
    + rect(A.banner, `fill="url(#p-karo)" stroke="${OL}" stroke-width="3"`)
    + rect([bcx - A.sign[0] / 2, bcy - A.sign[1] / 2, bcx + A.sign[0] / 2, bcy + A.sign[1] / 2], `rx="2" fill="${OL}"`)
    + label(bcx - A.font * 0.36, bcy, 'ZIEL', A.font, C.cream, 90, A.sign[1] - 4) + '</g>');
  out.push('</g>');
  return out.join('');
}
