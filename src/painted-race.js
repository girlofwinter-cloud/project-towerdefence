// B-267: Grand-Prix-Ring, Asphaltweg mit Curbs und Markierungen (Bauvorlage docs/design/elemente/Karte-Rennstrecke.md,
// Abschnitte Weg-Geometrie, Markierungen, Formen/SVG). Reine Funktionen (kein DOM, in Node testbar), nur Zeichnen.
// Lagen in Entwurfs-px wie render-painted.js (Kachel = U, Feld ab 0,0); marks/curbs der Szene zusätzlich in Spiel-px.
// Neu gegenüber den anderen Karten (begründet): gerundete Mittellinie (Asphalt hat Kurven statt Erdweg-Ecken), Curbs
// und Karo-Muster (Rennstrecken-Merkmale, kein vorhandener Effekt passt). Grasschatten nutzt p-wob, Körnung wie p-grain.
import { TILE, PAINTED_STYLE, RACE_TRACK as RT, RACE_DECO as RD, RACE_NIGHT as RN } from './config.js';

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
export function raceScene(map, track = RT) {
  const T = track;
  const wp = (map.waypoints || []).map(([c, r]) => [(c + 0.5) * U, (r + 0.5) * U]);
  const R = T.radius, [curbIn, curbOut] = T.curb, [bFar, bNear, bSide, bW] = T.brake;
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
  const g = T.grid;
  g.slots.forEach(([x, y], i) => marks.push({ kind: 'slot', n: i + 1, rect: toGame([x, y, x + g.size[0], y + g.size[1]]) }));
  marks.push({ kind: 'start', rect: toGame(T.startLine) }, { kind: 'finish', rect: toGame(T.finishLine) });
  for (const [text, x, y, rot] of T.labels) {
    const w = text.length * T.charW;
    // y ist die Grundlinie: Großbuchstaben reichen ca. 0,8 Schriftgröße darüber, 0,2 darunter
    const rect = rotRect([-w / 2, -T.textH * 0.8, w / 2, T.textH * 0.2], x, y, rot);
    labels.push({ text, x, y, rot, w, rect });
    marks.push({ kind: 'label', text, rect: toGame(rect) });
  }
  // Kurvenschrift: mittig auf dem Stück, Lage der Zeichen als Punkte auf der Mittellinie (Test: liegt auf dem Weg)
  for (const [text, tiles] of T.curveLabels) {
    const cp = tiles.map(([c, r]) => [(c + 0.5) * U, (r + 0.5) * U]);
    const sm = roundedSampler(cp, R), w = text.length * T.charW, s0 = (sm.total - w) / 2;
    const pts = Array.from({ length: text.length + 1 }, (_, i) => sm.at(s0 + (i * w) / text.length));
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
    const rect = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    labels.push({ text, curve: roundedPath(cp, R), offset: sm.total / 2, w, rect });
    marks.push({ kind: 'label', text, curve: true, pts: pts.map(toGame), rect: toGame(rect) });
  }
  return { track: T, corners, curbs, marks, runoffs: raceRunoffs(wp, T), draw: { brakes, labels } };
}

// B-270: Kiesbett-Auslaufzonen (T.runoff) als geschlossene Umrisse in Entwurfs-px; pts zusätzlich in Spiel-px (Test).
// Fächer um den Bogenmittelpunkt C = P - d1*R + d2*R, außen von Richtung -d2 (Einlauf) bis d1 (Auslauf).
function raceRunoffs(wp, T) {
  const R = T.radius, ro = T.runoff, ri = ro.inner, [e0, e1] = ro.entry;
  const out = [];
  for (const [col, row, rOut, exit] of ro.corners) {
    const i = wp.findIndex((p) => p[0] === (col + 0.5) * U && p[1] === (row + 0.5) * U);
    if (i < 1 || i >= wp.length - 1) continue;
    const p = wp[i], d1 = unit(wp[i - 1], p), d2 = unit(p, wp[i + 1]);
    const c = along(along(p, d1, -R), d2, R);
    const a0 = Math.atan2(-d2[1], -d2[0]);
    let da = Math.atan2(d1[1], d1[0]) - a0;
    if (da > Math.PI) da -= 2 * Math.PI;
    if (da < -Math.PI) da += 2 * Math.PI;
    const n = Math.max(1, Math.ceil(Math.abs(da) / (ro.arcStep * Math.PI / 180)));
    const arc = (r) => Array.from({ length: n + 1 }, (_, k) => [c[0] + r * Math.cos(a0 + (da * k) / n), c[1] + r * Math.sin(a0 + (da * k) / n)]);
    const pts = [
      along(along(c, d2, -ri), d1, -(e0 + e1)), // Einlauf: schräge Spitze innen
      along(along(c, d2, -rOut), d1, -e0),      // Einlauf: gerade Außenkante
      ...arc(rOut),
      along(along(c, d1, rOut), d2, exit),      // Auslauf außen
      along(along(c, d1, ri), d2, exit + ro.chamfer), // Abschrägung bis zur Innenkante
      ...arc(ri).reverse(),
    ];
    out.push({ corner: toGame(p), pts: pts.map(toGame), d: 'M' + pts.map(pt).join(' L') + ' Z' });
  }
  return out;
}

// Aussparungen der Mittellinie (Entwurfs-px): Startgerade und je gap vor/nach jedem Schriftzug, quer über die ganze Fahrbahn
function lineGaps(rs, pts) {
  const T = rs.track;
  const half = T.widths[1] / 2, gap = T.line.gap, [s0, s1] = T.line.start, y = pts[1]?.[1] ?? 0;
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
  const T = rs.track;
  const C = c.race, [groove, rim, edge, asphalt, mid] = c.path, [wG, wK, wL, wC, wA, wM] = T.widths;
  const d = paths.map((pts) => roundedPath(pts, T.radius)).join(' ');
  const curbD = rs.curbs.map((cb) => cb.d).join(' ');
  const k = T.karo;
  // Schichten 2–7: gleiche d, kein transform, butt, round (beide Kanten gleich)
  const layer = (stroke, w, extra = '') => `<path class="race-layer" d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="butt" stroke-linejoin="round"${extra}/>`;
  const defs = '<defs>'
    + `<pattern id="p-karo" width="${2 * k}" height="${2 * k}" patternUnits="userSpaceOnUse"><rect width="${2 * k}" height="${2 * k}" fill="${C.line}"/><rect width="${k}" height="${k}" fill="${C.karoDark}"/><rect x="${k}" y="${k}" width="${k}" height="${k}" fill="${C.karoDark}"/></pattern>`
    // Körnung wie p-grain, nur auf der Asphaltfläche (in SourceGraphic)
    + `<filter id="p-race-grain" filterUnits="userSpaceOnUse" x="${-BIG}" y="${-BIG}" width="${2 * BIG}" height="${2 * BIG}"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="2"/><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 0 0.05  0 0 0 0.6 -0.2"/><feComposite in2="SourceGraphic" operator="in"/></filter>`
    + `<mask id="p-race-mid" maskUnits="userSpaceOnUse" x="${-BIG}" y="${-BIG}" width="${2 * BIG}" height="${2 * BIG}"><rect x="${-BIG}" y="${-BIG}" width="${2 * BIG}" height="${2 * BIG}" fill="#fff"/>`
    + lineGaps(rs, paths[0] || []).map((r) => rect(r, 'fill="#000"')).join('') + '</mask></defs>';
  // B-270: Kiesbett unter dem ganzen Weg (also unter den Curbs), über Gras und Mähmuster
  const ro = T.runoff, gv = C.gravel, gs = ro.grain;
  const runoff = rs.runoffs?.length ? `<g class="race-runoff" opacity="${ro.alpha}"><defs><pattern id="p-race-gravel" width="${gs}" height="${gs}" patternUnits="userSpaceOnUse">`
    + `<rect width="${gs}" height="${gs}" fill="${gv[0]}"/>${ro.dots.map(([x, y, r, k]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${gv[1 + k]}"/>`).join('')}</pattern></defs>`
    + `<path d="${rs.runoffs.map((z) => z.d).join(' ')}" fill="url(#p-race-gravel)" stroke="${OL}" stroke-opacity="${ro.outline[0]}" stroke-width="${ro.outline[1]}" stroke-linejoin="round"/></g>` : '';
  const out = [`<g class="path">${defs}`, runoff,
    `<path d="${d}" fill="none" stroke="${groove}" stroke-width="${wG}" stroke-linecap="butt" stroke-linejoin="round" filter="url(#p-wob)"/>`,
    layer(rim, wK), layer(edge, wL),
    `<path class="curb" d="${curbD}" fill="none" stroke="${C.line}" stroke-width="${wC}" stroke-linecap="butt" stroke-linejoin="round"/>`,
    `<path class="curb" d="${curbD}" fill="none" stroke="${C.red}" stroke-width="${wC}" stroke-dasharray="${T.curbDash.join(' ')}" stroke-linecap="butt" stroke-linejoin="round"/>`,
    layer(asphalt, wA), layer(mid, wM, ` opacity="${T.midAlpha}"`),
    layer('#000', wA, ` filter="url(#p-race-grain)" opacity="${T.grainAlpha}"`)];
  // Mittellinie (gestrichelt, Aussparungen per Maske)
  out.push(`<path class="race-mid" d="${d}" fill="none" stroke="${C.line}" stroke-width="${T.line.w}" stroke-dasharray="${T.line.dash.join(' ')}" stroke-linecap="butt" opacity="${T.line.alpha}" mask="url(#p-race-mid)"/>`);
  // Bremsspuren
  out.push(`<path class="race-brake" d="${rs.draw.brakes.map(([a, b]) => `M${pt(a)} L${pt(b)}`).join(' ')}" stroke="${C.rubber}" stroke-width="${T.brake[3]}" stroke-linecap="round" fill="none"/>`);
  // Startaufstellung: geschlossene Kästen, Ziffer mittig
  const g = T.grid, [sw, sh] = g.size;
  out.push(...g.slots.map(([x, y], i) => rect([x, y, x + sw, y + sh], `rx="2" fill="none" stroke="${C.line}" stroke-width="${g.w}"`)
    + `<text x="${f(x + sw / 2)}" y="${f(y + sh / 2 + g.digit * 0.36)}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${g.digit}" fill="${C.line}">${i + 1}</text>`));
  // Start- und Ziellinie (Karo)
  for (const [x0, y0, x1, y1] of [T.startLine, T.finishLine]) out.push(`<g transform="translate(${x0} ${y0})">${rect([0, 0, x1 - x0, y1 - y0], 'fill="url(#p-karo)"')}</g>`);
  // Schriftzüge
  const lstyle = `font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${T.font}" letter-spacing="${T.spacing}" fill="${C.line}" stroke="${OL}" stroke-width="${T.outline}" stroke-linejoin="round" paint-order="stroke"`;
  rs.draw.labels.forEach((l, i) => {
    if (!l.curve) return;
    // Kurvenschrift: senkrecht mittig auf der Mittellinie (dy = halbe Versalhöhe)
    out.push(`<path id="race-curve-${i}" d="${l.curve}" fill="none"/>`
      + `<text class="race-label" dy="${f(T.font * 0.36)}" text-anchor="middle" ${lstyle}><textPath href="#race-curve-${i}" startOffset="${f(l.offset)}">${l.text}</textPath></text>`);
  });
  for (const l of rs.draw.labels) {
    if (l.curve) continue;
    out.push(`<text class="race-label" x="${l.x}" y="${l.y}"${l.rot ? ` transform="rotate(${l.rot} ${l.x} ${l.y})"` : ''} text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${T.font}" letter-spacing="${T.spacing}" textLength="${l.w}" lengthAdjust="spacingAndGlyphs" fill="${C.line}" stroke="${OL}" stroke-width="${T.outline}" stroke-linejoin="round" paint-order="stroke">${l.text}</text>`);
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
// Neu gegenüber den anderen Karten (begründet): Tribünen, Ampel, Zielbogen, Rennleitung, Landeplatz und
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
  add('control', box(T.x - T.roof[0] / 2 - 2, T.mastTop - 2, T.x + T.roof[0] / 2 + 2, T.textY + 3));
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

// Startampel neben der Wellenfahne: Mast, Kasten, 5 Lampen (aus) senkrecht
function lightsSvg(C) {
  const L = RD.lights, [lx0, ly0, lx1, ly1] = L.box;
  return `<g class="race-lights">${shadow(L.lampX, L.foot, 6, 2.5, C)}${vline(L.lampX, ly1, L.foot, 7, OL)}${vline(L.lampX, ly1, L.foot, 3, C.steel)}`
    + rect([lx0, ly0, lx1, ly1], `rx="5" fill="${C.karoDark}" stroke="${OL}" stroke-width="3"`)
    + L.lamps.map((y) => `<circle cx="${L.lampX}" cy="${y}" r="${L.r}" fill="${C.lampOff}" stroke="${OL}" stroke-width="1.5"/>`).join('') + '</g>';
}

// Rennleitung gemalt (Bauvorlage Karte-Rennstrecke-Rennleitung, Variante A Kanzelturm; Vorbild painted-mine.js):
// bauchige Wände mit Licht-/Schattenkante, Fenster mit Spiegelstrichen, Dach mit Schwung. Werte relativ zu X/foot.
const p2 = (n) => Math.round(n * 100) / 100;
const p = (x, y) => `${p2(x)} ${p2(y)}`;
// Höhen aus RACE_DECO.control: by Sockel oben, sy Schaft oben, ky Karo oben, cb Kanzel unten, gy Kanzel oben, ry Dach oben
function controlLevels() {
  const T = RD.control, by = T.foot - T.base[1], sy = by - T.shaft[1], ky = sy - T.karoH, cb = ky - T.deck[1], gy = cb - T.glass[2];
  return { by, sy, ky, cb, gy, ry: gy + 2 - T.roof[2] }; // Dach: Traufe gy + 2 (deckt die Glaskante), roof[2] hoch
}
// Fenster [x0, y0, x1, y1]: zwei im Schaft (rechts der Mitte, neben dem Streifen), zwei im Sockel
function controlWindows() {
  const X = RD.control.x, { by, sy } = controlLevels();
  return [[X - 4, sy + 9, X + 10, sy + 25], [X - 4, sy + 35, X + 10, sy + 51], [X - 26, by + 13, X - 12, by + 25], [X + 12, by + 13, X + 26, by + 25]];
}
// Wand: unten links/rechts, oben links/rechts, Bauch b (Seiten nach außen, oben leicht gewölbt); tones = [Licht, Schatten]
function wall([blx, bly], [brx, bry], [tlx, tly], [trx, try_], fill, tones, b) {
  const d = `M${p(blx, bly)} Q${p((blx + tlx) / 2 - b, (bly + tly) / 2)} ${p(tlx, tly)} Q${p((tlx + trx) / 2, tly - b * 0.7)} ${p(trx, try_)} Q${p((trx + brx) / 2 + b, (try_ + bry) / 2)} ${p(brx, bry)} Q${p((blx + brx) / 2, bry + 0.8)} ${p(blx, bly)} Z`;
  const [li, da] = tones, i = 3.1;
  return `<path d="${d}" fill="${fill}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
    + `<path d="M${p(blx + i, bly - i - 2)} Q${p((blx + tlx) / 2 - b + i, (bly + tly) / 2)} ${p(tlx + i, tly + i)} Q${p(tlx + (trx - tlx) * 0.3, tly - b * 0.5 + i)} ${p(tlx + (trx - tlx) * 0.55, tly - b * 0.6 + i)}" fill="none" stroke="${li}" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>`
    + `<path d="M${p(trx - i, try_ + i + 2)} Q${p((trx + brx) / 2 + b - i, (try_ + bry) / 2)} ${p(brx - i, bry - i)} Q${p(brx - (brx - blx) * 0.3, bry + 0.6 - i)} ${p(brx - (brx - blx) * 0.5, bry + 0.5 - i)}" fill="none" stroke="${da}" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>`;
}
// Fenster: gerundete Q-Ecken (r 2,2); Tag mit Glasverlauf und Spiegelstrichen (cream), nachts warm (fill)
function win([x0, y0, x1, y1], C, warm) {
  const r = 2.2, w = x1 - x0, h = y1 - y0, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const d = `M${p(x0 + r, y0)} Q${p(mx, y0 - 0.8)} ${p(x1 - r, y0)} Q${p(x1, y0)} ${p(x1, y0 + r)} Q${p(x1 + 0.6, my)} ${p(x1, y1 - r)} Q${p(x1, y1)} ${p(x1 - r, y1)} Q${p(mx, y1 + 0.6)} ${p(x0 + r, y1)} Q${p(x0, y1)} ${p(x0, y1 - r)} Q${p(x0 - 0.6, my)} ${p(x0, y0 + r)} Q${p(x0, y0)} ${p(x0 + r, y0)} Z`;
  if (warm) return `<path d="${d}" fill="${warm}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`;
  return `<path d="${d}" fill="url(#p-race-glass)" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M${p(x0 + 2.5, y1 - 2.5)} L${p(x0 + w * 0.48, y0 + 2.5)}" stroke="${C.cream}" stroke-width="${h > 14 ? 2.2 : 1.8}" stroke-linecap="round" opacity="0.85"/>`
    + `<path d="M${p(x0 + w * 0.5, y1 - 2.5)} L${p(x0 + w * 0.68, y0 + h * 0.45)}" stroke="${C.cream}" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>`;
}
// Sprossen der Kanzel (Tag und Nacht gleich)
const cabMullions = (X, cb, gy) => `<path d="M${p(X - 10, cb)} Q${p(X - 12, cb - 17)} ${p(X - 12.5, gy + 0.5)} M${p(X + 10, cb)} Q${p(X + 12, cb - 17)} ${p(X + 12.5, gy + 0.5)}" fill="none" stroke="${OL}" stroke-width="2"/>`;
const stains = (pts, col) => pts.map(([x, y, rx]) => `<ellipse cx="${p2(x)}" cy="${p2(y)}" rx="${rx}" ry="${p2(rx * 0.55)}" fill="${col}" opacity="0.45"/>`).join('');
const joints = (d, col) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>`;
const tufts = (pts, col) => pts.map(([x, y]) => `<path d="M${p(x - 4, y)} Q${p(x - 4, y - 4)} ${p(x - 6, y - 7)} M${p(x, y)} Q${p(x, y - 5)} ${p(x + 1, y - 9)} M${p(x + 4, y)} Q${p(x + 4, y - 4)} ${p(x + 6, y - 6)}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`).join('');

// Kanzelturm Tag: Schatten, Gras, Mast, Schaft (Beton, Streifen level-3, Fenster), Karo-Band, Sockel (Band, Fenster, Tür),
// Balkon, schräge Glaskanzel, Flachdach, Aufschrift
function controlSvg(c) {
  const C = c.race, T = RD.control, X = T.x, F = T.foot, { by, sy, ky, cb, gy, ry } = controlLevels();
  const [cl, cd] = C.concreteTone, [ol] = C.orangeTone, [rl, rd] = C.redTone, orange = C.teams[0], hb = T.base[0] / 2, hs = T.shaft[0] / 2;
  const ms = (by + sy) / 2, st = T.stripe, hd = T.deck[0] / 2 - 1, [gb, gt] = T.glass.map((v) => v / 2);
  const a = X - 33, b = a + T.roof[0], m = (a + b) / 2, rc = X - T.roof[1] / 2, rdx = X + T.roof[1] / 2, y = gy + 2;
  return '<g class="race-control">'
    + `<ellipse cx="${X + 3}" cy="${F + 1}" rx="${hb + 6}" ry="6.5" fill="${OL}" opacity="0.12"/><ellipse cx="${X + 2}" cy="${F}" rx="${hb + 2}" ry="4.5" fill="${OL}" opacity="0.2"/>`
    + tufts([[X - 29, F + 1], [X + 29, F + 1]], c.path[0])
    // Fahnenmast (Stahl mit Lichtkante, Knauf) und Halter des Rotlichts
    + `<path d="M${p(X, ry + 1)} V${p2(T.mastTop)}" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M${p(X, ry + 1)} V${p2(T.mastTop)}" stroke="${C.steel}" stroke-width="2" stroke-linecap="round"/>`
    + `<path d="M${p(X - 0.6, ry - 2)} V${p2(T.mastTop + 3)}" stroke="${C.steelLight}" stroke-width="0.9" stroke-linecap="round"/>`
    + `<ellipse cx="${X}" cy="${T.mastTop}" rx="2.4" ry="2" fill="${C.steel}" stroke="${OL}" stroke-width="1.5"/>`
    + vline(T.beacon[0], ry + 1, T.beacon[1] + 3, 3, OL)
    // Schaft (oben 2 px schmaler) mit Streifen links, Fuge, Flecken, Fenstern, Karo-Band
    + wall([X - hs - 1, by + 1], [X + hs + 1, by + 1], [X - hs + 1, sy - 1], [X + hs - 1, sy - 1], C.concrete, [cl, cd], 1.2)
    + `<path d="M${p(X - 18.6, by)} Q${p(X - 19, ms)} ${p(X - 16.7, sy)} L${p(X - 17.5 + st, sy - 0.2)} Q${p(X - 18.7 + st, ms)} ${p(X - 18.2 + st, by)} Z" fill="${orange}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M${p(X - 15.4, by - 4)} Q${p(X - 15.7, ms)} ${p(X - 14, sy + 3)}" fill="none" stroke="${ol}" stroke-width="1.8" stroke-linecap="round"/>`
    + joints(`M${p(X - 8, ms)} Q${p(X + 3, ms - 1)} ${p(X + 15, ms + 0.5)}`, cd) + stains([[X + 13, by - 6, 3], [X - 7, sy + 6, 2]], cd)
    + controlWindows().slice(0, 2).map((r) => win(r, C)).join('')
    + `<path d="M${p(X - hs, ky)} Q${p(X, ky - 1.2)} ${p(X + hs, ky)} L${p(X + hs + 0.4, sy)} Q${p(X, sy - 1)} ${p(X - hs - 0.4, sy)} Z" fill="url(#p-karo)" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`
    // Sockel (oben 2 px schmaler) mit orangem Band, Fenstern, Tür, Fugen, Flecken
    + wall([X - hb, F], [X + hb, F], [X - hb + 2, by], [X + hb - 2, by], C.concrete, [cl, cd], 1.6)
    + `<path d="M${p(X - hb + 2, by)} Q${p(X, by - 2.2)} ${p(X + hb - 2, by)} L${p(X + hb - 1.5, by + 6.5)} Q${p(X, by + 4.8)} ${p(X - hb + 1.6, by + 6.5)} Z" fill="${orange}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M${p(X - 25, by + 1.8)} Q${p(X - 7, by + 0.3)} ${p(X + 9, by + 1)}" fill="none" stroke="${ol}" stroke-width="1.6" stroke-linecap="round"/>`
    + controlWindows().slice(2).map((r) => win(r, C)).join('')
    + `<path d="M${p(X - 7, F)} V${p2(by + 20)} Q${p(X - 7, by + 15)} ${p(X, by + 15)} Q${p(X + 7, by + 15)} ${p(X + 7, by + 20)} V${p2(F)} Z" fill="${C.ads[1]}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M${p(X - 4.5, F - 2)} V${p2(by + 20)} Q${p(X - 4.5, by + 17.5)} ${p(X - 1, by + 17.3)}" fill="none" stroke="${rl}" stroke-width="1.6" stroke-linecap="round"/><circle cx="${X + 4}" cy="${p2((by + 15 + F) / 2 + 3)}" r="1.1" fill="${OL}"/>`
    + joints(`M${p(X - 25, F - 9)} H${p2(X - 14)} M${p(X + 14, F - 9)} H${p2(X + 25)}`, cd) + stains([[X - 19, F - 4, 3.5], [X + 22, by + 9, 2.5]], cd)
    // Balkon (Platte mit runden Enden)
    + `<path d="M${p(X - hd, cb)} Q${p(X, cb - 1.4)} ${p(X + hd, cb)} Q${p(X + hd + 2.5, cb + 3)} ${p(X + hd, ky + 0.5)} Q${p(X, ky - 0.2)} ${p(X - hd, ky + 0.5)} Q${p(X - hd - 2.5, cb + 3)} ${p(X - hd, cb)} Z" fill="${C.concrete}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
    + `<path d="M${p(X - hd + 2, cb + 1.6)} Q${p(X, cb + 0.4)} ${p(X + hd - 4, cb + 1.6)}" fill="none" stroke="${cl}" stroke-width="1.6" stroke-linecap="round"/>`
    // Kanzel schräg nach außen, bauchig, Sprossen, Spiegelungen, Glaskante unten
    + `<path d="M${p(X - gb, cb)} Q${p(X - gb - 4, cb - 16)} ${p(X - gt + 0.5, gy + 1.5)} Q${p(X, gy - 1)} ${p(X + gt - 0.5, gy + 1.5)} Q${p(X + gb + 4, cb - 16)} ${p(X + gb, cb)} Q${p(X, cb + 1.5)} ${p(X - gb, cb)} Z" fill="url(#p-race-glass)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
    + cabMullions(X, cb, gy)
    + `<path d="M${p(X - 23.5, cb - 6)} L${p(X - 18, gy + 6)} M${p(X - 18.5, cb - 5)} L${p(X - 14.5, gy + 14)}" stroke="${C.cream}" stroke-width="2.3" stroke-linecap="round" opacity="0.85"/>`
    + `<path d="M${p(X - 5, cb - 5)} L${p(X - 0.5, gy + 7)}" stroke="${C.cream}" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/><path d="M${p(X + 15, cb - 5)} L${p(X + 18.5, gy + 13)}" stroke="${C.cream}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>`
    + `<path d="M${p(X - 27, cb - 2)} Q${p(X, cb - 1)} ${p(X + 26.5, cb - 2)}" fill="none" stroke="${C.glass[1]}" stroke-width="2" opacity="0.9"/>`
    // Flachdach mit Schwung: Lichtkante oben, Schattenkante unter der Traufe
    + `<path d="M${p(a, y)} Q${p(a + 1, y - 6)} ${p(rc, ry)} Q${p(m, ry - 2.5)} ${p(rdx, ry)} Q${p(b - 1, y - 6)} ${p(b, y)} Q${p(m, y - 2.8)} ${p(a, y)} Z" fill="${C.red}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
    + `<path d="M${p(rc + 2.5, ry + 2.3)} Q${p(m, ry - 0.3)} ${p(rdx - 4, ry + 2.2)}" fill="none" stroke="${rl}" stroke-width="2.4" stroke-linecap="round"/>`
    + `<path d="M${p(a + 4, y - 2.2)} Q${p(m, y - 4.6)} ${p(b - 4, y - 2.2)}" fill="none" stroke="${rd}" stroke-width="2" stroke-linecap="round" opacity="0.85"/>`
    + label(X, T.textY, T.text, T.font, C.cream, 0, T.maxW, 3) + '</g>';
}

// Rand-Deko als SVG (Entwurfs-px), Normal-Look; c = Palette der Karte. arch: false = ohne Zielbogen (B-278: der liegt
// im Albtraum über der Dunkelheit und kommt dort aus raceArchSvg). night: Albtraum-Rest unter der Dunkelheit (B-279): ohne Tribünen,
// Startampel, Grill, Hubschrauber und Streckenposten (Tribünen und Ampel kommen nachts aus raceNightDecoSvg)
export function raceDecoSvg(c, { arch = true, night = false } = {}) {
  const C = c.race;
  const out = ['<g class="race-deco">', `<defs><linearGradient id="p-race-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.glass[0]}"/><stop offset="1" stop-color="${C.glass[1]}"/></linearGradient></defs>`];
  if (!night) {
  const { heads, cheer } = raceCrowd();
  const jump = new Set(cheer);
  const crowd = heads.map((h, i) => (jump.has(i) ? '' : `<ellipse cx="${h.x}" cy="${h.y + RD.head.bodyDy}" rx="${RD.head.body[0]}" ry="${RD.head.body[1]}" fill="${C.shirts[h.shirt]}" stroke="${OL}" stroke-width="1.2"/>`
    + `<circle cx="${h.x}" cy="${h.y}" r="${RD.head.r}" fill="${C.skins[h.skin]}" stroke="${OL}" stroke-width="1.2"/>`)).join('');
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
  }
  if (!night) out.push(lightsSvg(C));
  out.push(controlSvg(c));
  out.push(...RD.rails.slice(1).map((r) => rail(r, C)));
  // Grill (Rauch in der Bewegungsschicht)
  const [qx, qy] = RD.grill.at, [qw, qh] = RD.grill.size;
  if (!night) out.push(`<g class="race-grill">${shadow(qx, qy, qw / 2 + 2, 2.5, C)}<path d="M${qx - qw / 2 + 3} ${qy} L${qx - qw / 2 + 5} ${qy - qh / 2} M${qx + qw / 2 - 3} ${qy} L${qx + qw / 2 - 5} ${qy - qh / 2}" stroke="${OL}" stroke-width="2"/>`
    + `<path d="M${qx - qw / 2} ${qy - qh} H${qx + qw / 2} Q${qx + qw / 2} ${qy - qh / 2} ${qx} ${qy - qh / 2} Q${qx - qw / 2} ${qy - qh / 2} ${qx - qw / 2} ${qy - qh} Z" fill="${C.karoDark}" stroke="${OL}" stroke-width="2"/>`
    + `<path d="M${qx - qw / 2 + 2} ${qy - qh - 1} H${qx + qw / 2 - 2}" stroke="${C.red}" stroke-width="2" stroke-dasharray="3 2"/></g>`);
  // Landeplatz mit Hubschrauber (ohne Rotorblätter)
  const P2 = RD.pad, [px, py] = P2.at;
  out.push(`<g class="race-pad"><circle cx="${px}" cy="${py}" r="${P2.r}" fill="${C.pad}" stroke="${OL}" stroke-width="3"/>`
    + `<circle cx="${px}" cy="${py}" r="${P2.ring}" fill="none" stroke="${C.line}" stroke-width="2.5" stroke-dasharray="${P2.dash.join(' ')}"/>`
    + (night ? '' : shadow(P2.heli[0], P2.heli[1] + 16 * P2.scale, 24 * P2.scale, 5, C) + heli(P2.heli, P2.scale, C)) + '</g>');
  // Reifenstapel im Rand (Form des Hindernisses)
  const ts = RD.tireScale;
  for (const [x, y] of RD.tires) out.push(`<g class="race-tires" transform="translate(${f(x - (TIRES.w / 2) * ts)} ${f(y - TIRES.h * ts)}) scale(${ts})">${TIRES.svg(c)}</g>`);
  // Streckenposten
  if (!night) for (const m of RD.marshals) out.push(marshal(m, C));
  if (arch) out.push(raceArchSvg(c));
  out.push('</g>');
  return out.join('');
}

// Zielbogen an der Ausfahrt: Pfosten, Karo-Banner mit Schild „ZIEL“, Herzwimpel; text = Schriftfarbe des Schilds
export function raceArchSvg(c, text = c.race.cream) {
  const C = c.race;
  const A = RD.arch, [bx0, by0, bx1, by1] = A.banner, bcx = (bx0 + bx1) / 2, bcy = (by0 + by1) / 2;
  return `<g class="race-arch">${A.feet.map((y) => shadow(A.x, y, 5, 2, C)).join('')}`
    + A.feet.map((y) => `<path d="M${A.x} ${y} V${by0}" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M${A.x} ${y} V${by0}" stroke="${C.steel}" stroke-width="3" stroke-linecap="round"/>`).join('')
    + `<path d="M${A.pennants[0]} ${A.pennantY - A.pennantR} H${A.pennants.at(-1)}" stroke="${OL}" stroke-width="1.5"/>`
    + A.pennants.map((x) => `<path d="M${x - A.pennantR} ${A.pennantY - A.pennantR} H${x + A.pennantR} L${x} ${A.pennantY + A.pennantR} Z" fill="${C.heart}" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`).join('')
    + rect(A.banner, `fill="url(#p-karo)" stroke="${OL}" stroke-width="3"`)
    + rect([bcx - A.sign[0] / 2, bcy - A.sign[1] / 2, bcx + A.sign[0] / 2, bcy + A.sign[1] / 2], `rx="2" fill="${OL}"`)
    + label(bcx - A.font * 0.36, bcy, 'ZIEL', A.font, text, 90, A.sign[1] - 4) + '</g>';
}

// ---------- B-278: Albtraum, Nacht-Boden mit Lichtinseln (Bauvorlage Karte-GrandPrixRing-Albtraum, Maße RACE_NIGHT) ----------
// Alles im gemalten Rasterbild (keine Kosten je Bild). Wiederverwendet: gerundeter Weg (roundedSampler), Tag-Deko und Zielbogen,
// Weichzeichnung wie nm-soft der anderen Albtraum-Karten. Neu (begründet): Dunkelheit als Fläche mit Löchern (Maske), weil die
// Vorlage gleichmäßige Nacht mit Lichtinseln verlangt (keine Vignette); Kegel und Tönung im Mischmodus screen (Licht hellt auf,
// statt Farbe zu überdecken). Farben aus der Albtraum-Palette c.race.night (Tokens race-night-*).
const nightStops = (list, color) => list.map(([o, a]) => `<stop offset="${o}" stop-color="${color}" stop-opacity="${a}"/>`).join('');

// Lichtinsel i in Entwurfs-px: Mitte, Halbachsen, Stärke
export function raceIsland(i) {
  const [c, r, rx, ry, k] = RN.islands[i];
  return { x: c * U, y: r * U, rx: rx * U, ry: ry * U, k };
}

// Flutlichtmast: Winkel der Lampenbank (Grad) = Richtung Kopf -> Inselmitte - 90
export function raceMastAngle(m) {
  const t = raceIsland(m.island);
  const a = (Math.atan2(t.y - m.head[1], t.x - m.head[0]) * 180) / Math.PI - 90;
  return a <= -180 ? a + 360 : a; // Bereich -180..180 wie die Vorlage
}

// Lichtkegel eines Masts als Viereck: Kopf ±half quer zur Richtung bis Inselmitte ±w
export function raceCone(m) {
  const t = raceIsland(m.island), d = unit(m.head, [t.x, t.y]), n = [-d[1], d[0]];
  const w = RN.cone.widthK * Math.hypot(t.rx * n[0], t.ry * n[1]), h = RN.cone.half;
  return [along(m.head, n, h), along([t.x, t.y], n, w), along([t.x, t.y], n, -w), along(m.head, n, -h)];
}

// Reflektoren beidseits der gerundeten Mittellinie (waypoints in Kacheln), Enden um extend verlängert, nur in box
export function raceReflectors(waypoints) {
  const R = RN.reflect, pts = waypoints.map(([c, r]) => [(c + 0.5) * U, (r + 0.5) * U]);
  pts[0] = along(pts[0], unit(pts[1], pts[0]), R.extend);
  pts[pts.length - 1] = along(pts.at(-1), unit(pts.at(-2), pts.at(-1)), R.extend);
  const sm = roundedSampler(pts, RT.radius), [x0, y0, x1, y1] = R.box, out = [];
  for (let s = R.from; s <= sm.total; s += R.step) {
    const p = sm.at(s), d = unit(sm.at(Math.max(s - 0.5, 0)), sm.at(Math.min(s + 0.5, sm.total)));
    for (const k of [-1, 1]) {
      const q = [p[0] - d[1] * R.side * k, p[1] + d[0] * R.side * k];
      if (q[0] >= x0 && q[0] <= x1 && q[1] >= y0 && q[1] <= y1) out.push(q);
    }
  }
  return out;
}

// Über Weg und Tupfen (svgOver): Tag-Deko ohne Zielbogen, Tönung der Inseln, Dunkelheit mit Löchern, Reflektoren, Kegel 0-3
export function raceNightOverSvg(c, reflectors) {
  const N = c.race.night, B = BIG, isl = RN.islands.map((_, i) => raceIsland(i)), cones = RN.masts.filter((m) => m.cone);
  const all = `x="${-B}" y="${-B}" width="${2 * B}" height="${2 * B}"`;
  const ell = (e, attrs) => `<ellipse cx="${f(e.x)}" cy="${f(e.y)}" rx="${f(e.rx)}" ry="${f(e.ry)}" ${attrs}${e.k < 1 ? ` opacity="${e.k}"` : ''}/>`;
  const defs = '<defs>'
    + `<radialGradient id="p-rn-hole">${nightStops(RN.hole, '#000')}</radialGradient>`
    + `<radialGradient id="p-rn-tint">${nightStops(RN.tint, N.glow)}</radialGradient>`
    + `<filter id="p-rn-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${RN.cone.blur}"/></filter>`
    + `<mask id="p-rn-holes" maskUnits="userSpaceOnUse" ${all}><rect ${all} fill="#fff"/>${isl.map((e) => ell(e, 'class="race-hole" fill="url(#p-rn-hole)"')).join('')}</mask>`
    + cones.map((m, i) => { const t = raceIsland(m.island); return `<linearGradient id="p-rn-cone-${i}" gradientUnits="userSpaceOnUse" x1="${m.head[0]}" y1="${m.head[1]}" x2="${f(t.x)}" y2="${f(t.y)}">${nightStops(RN.cone.stops, N.glow)}</linearGradient>`; }).join('')
    + '</defs>';
  const R = RN.reflect;
  return `<g class="race-night">${defs}${raceDecoSvg(c, { arch: false, night: true })}`
    + `<g class="race-tints" style="mix-blend-mode:screen">${isl.map((e) => ell(e, 'class="race-tint" fill="url(#p-rn-tint)"')).join('')}</g>`
    + `<rect class="race-night-shade" ${all} fill="${N.shade}" opacity="${RN.shade}" mask="url(#p-rn-holes)"/>`
    + `<g opacity="${R.glowAlpha}" filter="url(#p-rn-soft)">${reflectors.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${R.glow}" fill="${N.neon}"/>`).join('')}</g>`
    + reflectors.map(([x, y]) => `<circle class="race-reflector" cx="${f(x)}" cy="${f(y)}" r="${R.r}" fill="${N.neon}"/>`).join('')
    + `<g class="race-cones" opacity="${RN.cone.alpha}" filter="url(#p-rn-soft)" style="mix-blend-mode:screen">`
    + cones.map((m, i) => `<path class="race-cone" d="M${raceCone(m).map(pt).join(' L')} Z" fill="url(#p-rn-cone-${i})"/>`).join('') + '</g></g>';
}

// Flutlichtmast (Entwurfs-px): zwei Beine mit Zickzack-Streben, Lampenbank zur Insel gedreht (Formen MAST_BANK, MAST_NEON)
function mastSvg(m, N, C) {
  const M = RN.mast, [fx, fy] = m.foot, [hx, hy] = m.head, top = hy + M.legTop;
  const legs = [-1, 1].map((k) => `M${fx + k * M.leg} ${fy} L${hx + k * M.leg} ${top}`).join(' ');
  const zig = [];
  for (let y = fy, i = 0; y >= top; y -= M.strut, i++) zig.push(`${i ? 'L' : 'M'}${fx + (i % 2 ? M.leg : -M.leg)} ${y}`);
  const lamps = [-24, -12, 0, 12, 24].flatMap((x) => [-6, 4].map((y) => `<circle cx="${x}" cy="${y}" r="4.3" fill="${N.lamp}" stroke="${OL}" stroke-width="1.2"/>`)).join('');
  return `<g class="race-mast"><path d="${legs}" stroke="${OL}" stroke-width="5" stroke-linecap="round" fill="none"/>`
    + `<path d="${legs}" stroke="${C.steel}" stroke-width="2" stroke-linecap="round" fill="none"/>`
    + `<path d="${zig.join(' ')}" stroke="${C.steel}" stroke-width="1.4" fill="none"/>`
    + `<g transform="translate(${hx} ${hy}) rotate(${f(raceMastAngle(m))})">`
    + `<path d="M-29 -15 H29 Q33 -15 33 -11 V9 Q33 13 29 13 H-29 Q-33 13 -33 9 V-11 Q-33 -15 -29 -15 Z" fill="${N.bank}" stroke="${OL}" stroke-width="3"/>`
    + `${lamps}<path d="M-33 13 h66" stroke="${N.neon}" stroke-width="3"/></g></g>`;
}

// Figuren-Ebene (svgDeco, über der Dunkelheit): Rand nachts (B-279), 5 Flutlichtmasten, Zielbogen mit Lichterkette und Neon-Schrift
export function raceNightDecoSvg(c) {
  const C = c.race, N = C.night, L = RN.bulbs, bulbs = [];
  for (const x of L.x) for (let y = L.y[0]; y <= L.y[1]; y += L.step) bulbs.push([x, y]);
  return `<g class="race-night-deco">${raceNightRimSvg(c)}${RN.masts.map((m) => mastSvg(m, N, C)).join('')}${raceArchSvg(c, N.neon)}`
    + `<g opacity="${L.glowAlpha}" filter="url(#p-rn-soft)">${bulbs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${L.glow}" fill="${N.gold}"/>`).join('')}</g>`
    + bulbs.map(([x, y]) => `<circle class="race-bulb" cx="${x}" cy="${y}" r="${L.r}" fill="${N.bulb}" stroke="${OL}" stroke-width="${L.outline}"/>`).join('') + '</g>';
}

// ---------- B-279: Rand nachts (Tribünen, LED-Banden, Videowand, Rennleitung, Startampel, Landeplatz), Maße RACE_NIGHT ----------
// Über der Dunkelheit im Rasterbild. Wiederverwendet: Publikum (Hemd/Haut wie Tag), Muster-Tribüne oben, Startampel (lightsSvg),
// Schriften (label), Karo-Muster, Weichzeichnung. Neu (begründet, Vorlage): Handys als Lichtpunkte, LED-Schrift mit Schein-Kopie.
const person = (x, y, shirt, skin, C) => `<ellipse cx="${f(x)}" cy="${f(y + RD.head.bodyDy)}" rx="${RD.head.body[0]}" ry="${RD.head.body[1]}" fill="${C.shirts[shirt]}" stroke="${OL}" stroke-width="1.2"/>`
  + `<circle cx="${f(x)}" cy="${f(y)}" r="${RD.head.r}" fill="${C.skins[skin]}" stroke="${OL}" stroke-width="1.2"/>`;
const nightRnd = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
// Neonlinie mit weichem Schein: [Strich, Schein-Breite, Schein-Deckkraft, Weichzeichnung 3 oder 7]
const neonLine = (d, [w, gw, ga, blur], color) => `<path d="${d}" stroke="${color}" stroke-width="${gw}" opacity="${ga}" filter="url(#p-rn-soft${blur === 7 ? '7' : ''})" fill="none"/>`
  + `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none"/>`;

// Köpfe der Nacht-Tribünen (Entwurfs-px) mit Handy-Markierung: links alle, oben nur die Handy-Köpfe (Rest als Muster)
export function raceNightCrowd() {
  const S = RN.stand, T = RN.top, rnd = nightRnd(RD.seed + 2), left = [];
  S.cols.forEach((x, i) => {
    for (let y = S.row0 + (i % 2) * S.shift; y <= S.box[3] - 6; y += S.step) left.push({ x, y, shirt: Math.floor(rnd() * 8), skin: Math.floor(rnd() * 4), phone: rnd() < S.phones });
  });
  const grid = [];
  T.rows.forEach((y, r) => {
    for (let k = Math.ceil((T.phoneX[0] - (r % 2) * T.shift) / T.step); k * T.step + (r % 2) * T.shift <= T.phoneX[1]; k++) grid.push([k * T.step + (r % 2) * T.shift, y]);
  });
  const top = [];
  while (top.length < T.phones) {
    const [x, y] = grid[Math.floor(rnd() * grid.length)];
    if (!top.some((h) => h.x === x && h.y === y)) top.push({ x, y, phone: true });
  }
  return { left, top };
}

// Marken für die Bewegungsschicht (Spiel-px): Handys, Ampel-Lampen, Rotlicht, Mastköpfe (B-280)
export function raceNightMarks() {
  const { left, top } = raceNightCrowd(), P = RN.phone, g = ([x, y]) => [f(x * K), f(y * K)];
  return {
    phone: [...left.filter((h) => h.phone), ...top].map((h) => g([h.x + P.dx, h.y + P.dy])),
    lamp: raceMarks().lamp,
    beacon: [g(RD.control.beacon)],
    masts: RN.masts.map((m) => g(m.head)),
  };
}

// Rand-Teile nachts als Rechtecke (Entwurfs-px): Reserve und Tests; Masten als gedrehte Lampenbank (Ecken)
export function raceNightParts() {
  const out = [{ kind: 'nightStand', box: RN.reserve[0] }, { kind: 'screen', box: RN.reserve[1] }];
  const T = RN.top;
  out.push({ kind: 'topStand', box: [T.box[0], T.box[1] - 2, T.box[2], T.led.y[1] + 0.75] });
  for (const p of raceDecoParts()) if (p.kind === 'lights' || p.kind === 'control' || p.kind === 'pad') out.push(p);
  for (const m of RN.masts) {
    const a = (raceMastAngle(m) * Math.PI) / 180, [hx, hy] = m.head;
    const pts = [[-33, -15], [33, -15], [33, 13], [-33, 13]].map(([x, y]) => [hx + x * Math.cos(a) - y * Math.sin(a), hy + x * Math.sin(a) + y * Math.cos(a)]);
    out.push({ kind: 'mast', pts, box: [hx - RN.mastReserve, hy - RN.mastReserve, hx + RN.mastReserve, Math.max(hy + RN.mastReserve, m.foot[1] + 2)] });
  }
  return out;
}

const phoneSvg = (h, N) => { const P = RN.phone, x = h.x + P.dx, y = h.y + P.dy; return `<circle cx="${f(x)}" cy="${f(y)}" r="${P.glow}" fill="${N.rimA}" opacity="${P.glowAlpha}" filter="url(#p-rn-soft)"/>`
  + `<rect class="race-phone" x="${f(x - P.size[0] / 2)}" y="${f(y - P.size[1] / 2)}" width="${P.size[0]}" height="${P.size[1]}" rx="1" fill="${N.cream}"/>`; };

function nightStandSvg(C, N, left) {
  const S = RN.stand, [x0, y0, x1, y1] = S.box, [r0, r1] = S.roof, [ly0, lstep, ln] = S.lamps, [bw, bh] = S.lampBox;
  let lines = '';
  for (let x = x0 + S.lines; x < x1; x += S.lines) lines += vline(x, y0 + 2, y1 - 2, 3, N.standLine, 'butt');
  const lamps = Array.from({ length: ln }, (_, i) => ly0 + i * lstep).map((y) => rect([(r0 + r1) / 2 - bw / 2, y - bh / 2, (r0 + r1) / 2 + bw / 2, y + bh / 2], `rx="2" fill="${N.bank}" stroke="${OL}" stroke-width="1.2"`)
    + `<circle cx="${(r0 + r1) / 2}" cy="${y}" r="${S.lampR}" fill="${N.lamp}"/>`).join('');
  const L = RN.leds, [lx0, lx1] = L.x;
  const leds = L.texts.map(([t, col], i) => {
    const ay = y0 + i * L.h, cx = (lx0 + lx1) / 2 + L.font * 0.36, cy = ay + L.h / 2;
    return rect([lx0, ay, lx1, ay + L.h], `fill="${N.led}" stroke="${OL}" stroke-width="1.5"`)
      + `<g opacity="${L.glowAlpha}" filter="url(#p-rn-soft)">${label(cx, cy, t, L.font, N[col], -90, L.w)}</g>` + label(cx, cy, t, L.font, N[col], -90, L.w);
  }).join('');
  const [rx0, ry0, rx1, ry1] = RN.rail;
  return `<g class="race-night-stand">${rect(S.box, `rx="${S.rx}" fill="${N.stand}" stroke="${OL}" stroke-width="3"`)}${lines}`
    + left.map((h) => person(h.x, h.y, h.shirt, h.skin, C)).join('')
    + rect(S.box, `rx="${S.rx}" fill="${N.crowdShade}" opacity="${S.shade}"`)
    + left.filter((h) => h.phone).map((h) => phoneSvg(h, N)).join('')
    + rect([r0, y0, r1, y1], `fill="${N.roof}" stroke="${OL}" stroke-width="3"`) + lamps
    + neonLine(`M${x0} ${y0} V${y1}`, S.neon, N.neon) + neonLine(`M${S.band.x} ${y0} V${y1}`, S.band.neon, N.neon)
    + `<g class="race-leds">${leds}</g>`
    + rail([rx0, ry0, rx1, ry1], C) + '</g>';
}

function nightScreenSvg(N) {
  const V = RN.screen, [x0, y0, x1, y1] = V.box, [gp, ga, gb] = V.glow, i = V.inset, [fx, fy, fw, fh, fs] = V.flag;
  const text = ([t, size, w, dx, dy], fill, outline) => label(x0 + dx, y0 + dy + size * 0.36, t, size, fill, 0, w, outline);
  return `<g class="race-screen">${rect([x0 - gp, y0 - gp, x1 + gp, y1 + gp], `rx="${V.rx + gp}" fill="${N.neon}" opacity="${ga}" filter="url(#p-rn-soft${gb === 7 ? '7' : ''})"`)}`
    + V.feet.map((dx) => vline(x0 + dx, y1, y1 + V.foot[0], V.foot[1], OL)).join('')
    + rect(V.box, `rx="${V.rx}" fill="${N.led}" stroke="${OL}" stroke-width="3"`)
    + rect([x0 + i, y0 + i, x1 - i, y1 - i], `rx="2" fill="${N.screen}"`)
    + vline(x0 + fx, y0 + fy, y0 + fy + fs, 2, N.line, 'butt') + rect([x0 + fx, y0 + fy, x0 + fx + fw, y0 + fy + fh], `fill="url(#p-karo)" stroke="${OL}" stroke-width="1"`)
    + text(V.title, N.cream, 3)
    + `<g opacity="${RN.leds.glowAlpha}" filter="url(#p-rn-soft)">${text(V.sub, N.neon, 0)}</g>${text(V.sub, N.neon, 0)}</g>`;
}

function nightTopSvg(C, N, top) {
  const T = RN.top, [x0, , x1, y1] = T.box, n = T.tile / T.step, py = T.rows[0] - 8, h = y1 - py;
  const rnd = nightRnd(RD.seed + 3);
  let tile = T.rows.map((y) => `<path d="M0 ${y - py + 6} H${T.tile}" stroke="${N.standLine}" stroke-width="3"/>`).join('');
  T.rows.forEach((y, r) => {
    for (let k = 0; k <= n; k++) {
      const x = k * T.step + (r % 2) * T.shift;
      if (x > T.tile) continue;
      tile += person(x, y - py, Math.floor(rnd() * 8), Math.floor(rnd() * 4), C);
    }
  });
  const L = T.led;
  let words = '';
  for (let k = Math.floor((x0 - L.x0) / L.step); L.x0 + k * L.step < x1; k++) {
    const i = ((k % L.words.length) + L.words.length) % L.words.length, t = L.words[i], col = k % 2 ? N.gold : N.neon;
    const cx = L.x0 + k * L.step + L.step / 2, cy = (L.y[0] + L.y[1]) / 2 + L.font * 0.36;
    words += `<g opacity="${L.glowAlpha}" filter="url(#p-rn-soft)">${label(cx, cy, t, L.font, col, 0, t.length * L.charW)}</g>` + label(cx, cy, t, L.font, col, 0, t.length * L.charW);
  }
  return `<g class="race-night-top"><defs><pattern id="p-rn-crowd" x="0" y="${py}" width="${T.tile}" height="${h}" patternUnits="userSpaceOnUse">${tile}</pattern></defs>`
    + rect(T.box, `fill="${N.stand}" stroke="${OL}" stroke-width="3"`) + rect(T.box, 'fill="url(#p-rn-crowd)"')
    + rect(T.box, `fill="${N.crowdShade}" opacity="${T.shade}"`) + top.map((hd) => phoneSvg(hd, N)).join('')
    + rect([x0, L.y[0], x1, L.y[1]], `fill="${N.led}" stroke="${OL}" stroke-width="1.5"`) + words
    + neonLine(`M${x0} ${T.neonY} H${x1}`, RN.stand.neon, N.neon) + '</g>';
}

function nightControlSvg(C, N) {
  const T = RD.control, X = T.x, [, , gh] = T.glass, Q = RN.control, { cb, gy } = controlLevels(), i = Q.inset;
  // Kanzel warm als eingerücktes Trapez (Einzug Q.inset = 3 an den Seiten, Bauchung wie die Tag-Kanzel)
  const cab = `M${p(X - 21.4, cb - i)} Q${p(X - 24.6, cb - 16)} ${p(X - 26, gy + 4.4)} Q${p(X, gy + 2.4)} ${p(X + 26, gy + 4.4)}`
    + ` Q${p(X + 24.6, cb - 16)} ${p(X + 21.4, cb - i)} Q${p(X, cb - 1.8)} ${p(X - 21.4, cb - i)} Z`;
  return `<g class="race-control-lit"><defs><radialGradient id="p-rn-window"><stop offset="0" stop-color="${N.warm}" stop-opacity="${Q.glow[2]}"/><stop offset="1" stop-color="${N.warm}" stop-opacity="0"/></radialGradient></defs>`
    + `<ellipse cx="${X}" cy="${p2(cb - gh / 2)}" rx="${T.glass[1] / 2 + Q.glow[0]}" ry="${gh / 2 + Q.glow[1]}" fill="url(#p-rn-window)"/>`
    + `<path d="${cab}" fill="${N.warm}" opacity="${Q.glass}"/>`
    + Q.heads.map(([dx, dy]) => `<circle cx="${X + dx}" cy="${cb + dy}" r="${Q.headR}" fill="${N.figure}"/>`).join('')
    + cabMullions(X, cb, gy)
    + controlWindows().map((r) => win(r, C, N.warm)).join('')
    + label(X, T.textY, T.text, T.font, N.cream, 0, T.maxW, 3)
    + `<circle class="race-beacon" cx="${T.beacon[0]}" cy="${T.beacon[1]}" r="${Q.beaconR}" fill="${N.red}" stroke="${OL}" stroke-width="1"/></g>`;
}

function nightLightsSvg(C, N) {
  const L = RD.lights, [r, dx, dy] = RN.lampHi;
  return lightsSvg(C) + L.lamps.map((y) => `<circle cx="${L.lampX + dx}" cy="${y + dy}" r="${r}" fill="${N.lampHi}"/>`).join('');
}

function nightPadSvg(N) {
  const P = RN.pad, [px, py] = RD.pad.at;
  const pts = Array.from({ length: P.n }, (_, i) => [px + P.r * Math.cos((i * 2 * Math.PI) / P.n), py + P.r * Math.sin((i * 2 * Math.PI) / P.n)]);
  return `<g class="race-pad-lights"><g opacity="${P.glowAlpha}" filter="url(#p-rn-soft)">${pts.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${P.glow}" fill="${N.good}"/>`).join('')}</g>`
    + pts.map(([x, y]) => `<circle class="race-pad-light" cx="${f(x)}" cy="${f(y)}" r="${P.core}" fill="${N.padLight}" stroke="${OL}" stroke-width="1"/>`).join('') + '</g>';
}

// Rand nachts (über der Dunkelheit): Tribüne links, Videowand, obere Tribüne, Rennleitung hell, Startampel, Landeplatz-Lichter
export function raceNightRimSvg(c) {
  const C = c.race, N = C.night, { left, top } = raceNightCrowd();
  return '<g class="race-night-rim"><defs><filter id="p-rn-soft7" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter></defs>'
    + nightStandSvg(C, N, left) + nightScreenSvg(N) + nightTopSvg(C, N, top) + nightControlSvg(C, N) + nightLightsSvg(C, N) + nightPadSvg(N) + '</g>';
}
