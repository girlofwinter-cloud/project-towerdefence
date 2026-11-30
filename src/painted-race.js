// B-267: Grand-Prix-Ring, Asphaltweg mit Curbs und Markierungen (Bauvorlage docs/design/elemente/Karte-Rennstrecke.md,
// Abschnitte Weg-Geometrie, Markierungen, Formen/SVG). Reine Funktionen (kein DOM, in Node testbar), nur Zeichnen.
// Lagen in Entwurfs-px wie render-painted.js (Kachel = U, Feld ab 0,0); marks/curbs der Szene zusätzlich in Spiel-px.
// Neu gegenüber den anderen Karten (begründet): gerundete Mittellinie (Asphalt hat Kurven statt Erdweg-Ecken), Curbs
// und Karo-Muster (Rennstrecken-Merkmale, kein vorhandener Effekt passt). Grasschatten nutzt p-wob, Körnung wie p-grain.
import { TILE, PAINTED_STYLE, RACE_TRACK as RT } from './config.js';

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
  g.slots.forEach(([x, y], i) => marks.push({ kind: 'slot', n: i + 1, rect: toGame([x, y, x + g.size, y + g.size]) }));
  marks.push({ kind: 'start', rect: toGame(RT.startLine) }, { kind: 'finish', rect: toGame(RT.finishLine) });
  for (const [text, x, y, rot] of RT.labels) {
    const w = text.length * RT.charW;
    // y ist die Grundlinie: Großbuchstaben reichen ca. 0,8 Schriftgröße darüber, 0,2 darunter
    const rect = rotRect([-w / 2, -RT.textH * 0.8, w / 2, RT.textH * 0.2], x, y, rot);
    labels.push({ text, x, y, rot, w, rect });
    marks.push({ kind: 'label', text, rect: toGame(rect) });
  }
  return { corners, curbs, marks, draw: { brakes, labels } };
}

// Aussparungen der Mittellinie (Entwurfs-px): Startgerade und je gap vor/nach jedem Schriftzug, quer über die ganze Fahrbahn
function lineGaps(rs, pts) {
  const half = RT.widths[1] / 2, gap = RT.line.gap, [s0, s1] = RT.line.start, y = pts[1]?.[1] ?? 0;
  const out = [[s0, y - half, s1, y + half]];
  for (const l of rs.draw.labels) {
    const [x0, y0, x1, y1] = l.rect, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    out.push(l.rot ? [cx - half, y0 - gap, cx + half, y1 + gap] : [x0 - gap, cy - half, x1 + gap, cy + half]);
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
  // Startaufstellung: Winkel mit Öffnung nach links, Ziffer mittig
  const g = RT.grid;
  out.push(...g.slots.map(([x, y], i) => `<path d="M${x} ${y} H${x + g.size} V${y + g.size} H${x}" fill="none" stroke="${C.line}" stroke-width="${g.w}" stroke-linejoin="round"/>`
    + `<text x="${x + g.size / 2}" y="${f(y + g.size / 2 + g.digit * 0.36)}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${g.digit}" fill="${C.line}">${i + 1}</text>`));
  // Start- und Ziellinie (Karo)
  for (const [x0, y0, x1, y1] of [RT.startLine, RT.finishLine]) out.push(`<g transform="translate(${x0} ${y0})">${rect([0, 0, x1 - x0, y1 - y0], 'fill="url(#p-karo)"')}</g>`);
  // Schriftzüge
  for (const l of rs.draw.labels) {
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
