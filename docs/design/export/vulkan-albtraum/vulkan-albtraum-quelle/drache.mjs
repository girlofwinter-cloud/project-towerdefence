// Albtraum-Drache "Glimmer, erwacht" (neue Figuren, aufgerichtet, brüllend) und Feuer. Alle Figuren: viewBox -70..70, Anker (0,0).
const INK = '#140809', MAIN = '#e8582e', SH = '#b43224', DEEP = '#7a1a1c', RIM = '#ffb472', BELLY = '#ffa52e', BONE = '#e8dcc2';
const st = (w = 2.4) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P = (d, fill, w = 2.4, extra = '') => `<path d="${d}" fill="${fill}" ${w ? st(w) : ''}${extra}/>`;
const L = (d, col, w, op = 0.9) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
const E = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${extra}/>`;

export const koerper = () => [
  E(0, 33, 46, 6, 'rgba(6,2,6,.5)'),
  // Rückenstacheln (hinter dem Rumpf)
  ...[[-40, -8, -10, -9], [-30, -22, -8, -10], [-16, -31, -4, -12], [-3, -41, -3, -12], [4, -54, -2, -12]].map(([x, y, dx, dy]) => P(`M${x} ${y + 8} L${x + dx} ${y + dy} L${x + 9} ${y} Z`, DEEP, 1.8)),
  // Rumpf: aufgerichtet, Hals nach oben
  P('M-40 22 C-46 0 -38 -22 -16 -30 C-4 -34 2 -44 6 -58 L22 -54 C20 -40 28 -30 32 -18 C36 -2 30 18 18 26 L-6 30 L-30 30 C-38 30 -40 26 -40 22 Z', MAIN, 2.8),
  // Hinterkeule
  P('M-36 16 C-38 -4 -20 -10 -8 0 C0 10 -2 24 -12 28 C-24 32 -34 28 -36 16 Z', SH, 2.2),
  // Bauchplatten (Glut)
  P('M22 -53 C21 -38 30 -28 33 -16 C36 0 31 18 19 25 L11 22 C22 14 26 -2 22 -16 C19 -28 14 -40 14 -52 Z', BELLY, 1.6),
  ...[-40, -30, -20, -10, 0, 10].map((y, i) => L(`M${i < 2 ? 17 : 21} ${y} L${i < 2 ? 25 : 31} ${y - 1}`, INK, 1.1, 0.7)),
  // Vorderarm erhoben mit Klauen
  P('M24 -12 C32 -22 40 -32 50 -30 L53 -23 C45 -21 38 -12 30 -2 Z', MAIN, 2.2),
  P('M50 -30 L58 -37 L56 -28 Z M53 -24 L62 -27 L55 -20 Z M46 -31 L50 -40 L51 -30 Z', BONE, 1.4),
  // Hinterfuß mit Krallen
  P('M-20 28 C-16 24 -2 24 8 28 L10 33 L-22 33 Z', SH, 2),
  P('M8 28 L16 31 L8 33 Z M3 29 L10 36 L1 33 Z M-3 29 L2 37 L-6 33 Z', BONE, 1.3),
  // Rim-Light
  L('M-43 8 C-46 -12 -36 -26 -16 -33 C-4 -37 2 -47 6 -58', RIM, 2.2, 0.95),
  L('M32 -18 C28 -28 21 -38 22 -53', RIM, 1.4, 0.6),
  ...[[-6, -12], [2, -4], [-12, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#ffd45c" opacity="0.8"/>`),
].join('\n');

export const kopf = () => [
  P('M0 -12 L-24 -8 L-26 14 L0 16 Z', MAIN, 2.4), // Halsansatz
  // Rachen (Glut), dann Unterkiefer, dann Oberkiefer
  P('M8 0 L64 -6 L66 26 Z', '#ff9a1f', 0),
  P('M12 2 L56 0 L58 20 Z', '#ffe27a', 0, ' opacity="0.8"'),
  P('M4 6 L58 31 C64 33 68 28 64 24 L24 6 Z', SH, 2.4),
  P('M40 17 l3 -7 l3 9 M48 21 l3 -7 l3 9 M56 25 l3 -6 l2 8', '#fff3d2', 1.2),
  P('M-6 -12 C2 -27 22 -31 40 -25 L62 -15 C68 -12 68 -5 63 -3 L30 -2 L6 5 C-4 7 -9 -2 -6 -12 Z', MAIN, 2.6),
  P('M58 -4 l2 9 l3.4 -9 M48 -3 l2 8 l3 -8 M38 -3 l2 7 l3 -7', '#fff3d2', 1.2),
  // Hörner, Stacheln
  P('M-2 -23 C-14 -35 -26 -36 -36 -48 C-22 -45 -10 -41 4 -27 Z', BONE, 2.2),
  P('M6 -24 C0 -34 -6 -40 -8 -50 C0 -44 8 -38 14 -27 Z', '#b8aa90', 2),
  P('M-8 -8 L-18 -14 L-10 -2 Z M-12 0 L-22 -2 L-12 8 Z', DEEP, 1.6),
  // Auge: leuchtend gelb, wütend
  E(26, -16, 9, 7, '#fff060', ' opacity="0.3"'),
  E(26, -16, 5, 3.6, '#fff36a', ` stroke="${INK}" stroke-width="1.6"`),
  `<rect x="25.2" y="-18.6" width="1.8" height="5.2" rx="0.9" fill="${INK}"/>`,
  L('M14 -25 L36 -17', INK, 3.4, 1),
  `<circle cx="61" cy="-9" r="1.6" fill="#ffd45c"/>`,
  L('M0 -22 C10 -29 28 -30 40 -24 L62 -15', RIM, 1.8, 0.95),
].join('\n');

const wingPts = (s, tipUp) => { const m = (x) => x * s; return { P0: [m(-4), 2], P1: [m(-28), -22], P2: [m(-66), -34 * tipUp], F1: [m(-64), -4], F2: [m(-46), 16], F3: [m(-22), 24] }; };
export const fluegel = (s = 1, tipUp = 1, col = MAIN, col2 = SH, ink = INK) => {
  const p = wingPts(s, tipUp), q = (a) => a.join(' ');
  const mem = `M${q(p.P0)} L${q(p.P1)} L${q(p.P2)} Q${p.F1[0] + 6 * s} ${p.P2[1] + 22} ${q(p.F1)} Q${p.F1[0] + 6 * s} ${p.F1[1] + 18} ${q(p.F2)} Q${p.F2[0] + 6 * s} ${p.F2[1] + 8} ${q(p.F3)} Q${p.F3[0] + 8 * s} ${p.F3[1] - 6} ${q(p.P0)} Z`;
  return [
    `<path d="${mem}" fill="${col}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>`,
    `<path d="M${q(p.P1)} L${q(p.F1)} L${q(p.F2)} L${q(p.F3)} L${q(p.P0)} Z" fill="${col2}" opacity="0.55"/>`,
    ...[p.P2, p.F1, p.F2, p.F3].map((e) => L(`M${q(p.P1)} L${q(e)}`, '#ffd8b0', 1.7, 0.9)),
    L(`M${q(p.P0)} L${q(p.P1)} L${q(p.P2)}`, RIM, 3, 1),
    L(`M${q(p.P0)} L${q(p.P1)} L${q(p.P2)}`, ink, 0.8, 0.6),
    `<path d="M${q(p.P2)} l${-6 * s} -7 l${2 * s} 9 Z" fill="${BONE}" stroke="${ink}" stroke-width="1.2"/>`,
  ].join('\n');
};
export const fluegelFern = () => fluegel(-0.72, 1.2, '#a8281c', DEEP);

export const schwanz = () => [
  P('M0 -9 C24 -8 44 -2 58 -6 C70 -9 72 -20 62 -27 L60 -34 L68 -26 C78 -16 72 -2 58 4 C44 8 28 8 14 10 C8 10 2 10 0 9 Z', MAIN, 2.6),
  P('M60 -27 L66 -40 L68 -26 Z', DEEP, 1.8),
  L('M2 -8 C24 -7 44 -1 58 -5 C69 -8 71 -19 62 -26', RIM, 2, 0.9),
  P('M10 -4 l4 -8 l4 8 M26 -3 l4 -8 l4 8 M42 -2 l4 -8 l4 8', DEEP, 1.4),
].join('\n');

// Feuer: Zunge nach +x, Länge 66; vier Schichten rot / orange / gelb / weiß
const T = [[0, -3], [[8, -12], [18, -20], [30, -24]], [[34, -30], [40, -26], [40, -22]], [[46, -25], [52, -21], [54, -15]], [[58, -17], [66, -13], [68, -7]], [[74, -3], [76, 0], [78, 0]], [[74, 3], [70, 6], [66, 8]], [[62, 12], [58, 16], [54, 14]], [[48, 18], [40, 22], [34, 20]], [[24, 18], [12, 12], [0, 4]]];
const flame = (sx, sy, fill, stroke) => { const k = 0.84; const f = (v) => Math.round(v * 10) / 10; const pt = ([x, y]) => `${f(x * sx * k)} ${f(y * sy * k)}`; let d = `M${pt(T[0])}`; for (const c of T.slice(1)) d += `C${c.map(pt).join(' ')}`; return `<path d="${d} Z" fill="${fill}" ${stroke ? st(1.8) : ''}/>`; };
export const feuerStoss = () => [flame(1, 0.34, '#e63c10', true), flame(0.9, 0.34 * 0.72, '#ff7a1f'), flame(0.74, 0.34 * 0.5, '#ffd45c'), flame(0.52, 0.34 * 0.3, '#fff0b4')].join('\n');
export const maulFlamme = () => [P('M0 6 C-4 -2 2 -8 6 -14 C8 -8 10 -6 10 -2 C14 -10 20 -10 24 -14 C22 -6 24 0 20 6 C14 10 6 10 0 6 Z', '#e63c10', 1.6), P('M4 4 C2 -2 6 -4 8 -8 C10 -4 12 -2 12 2 C16 -4 18 -4 20 -6 C19 -1 19 2 16 4 C12 7 8 7 4 4 Z', '#ffd45c', 0)].join('\n');
export const feuerball = () => [
  P('M-40 0 C-30 -8 -18 -12 -6 -12 L-6 12 C-18 12 -30 8 -40 0 Z', '#e63c10', 1.8),
  P('M-30 0 C-22 -5 -14 -8 -6 -8 L-6 8 C-14 8 -22 5 -30 0 Z', '#ff7a1f', 0),
  `<circle cx="6" cy="0" r="14" fill="#e63c10" ${st(2.2)}/>`, `<circle cx="7" cy="0" r="10" fill="#ff9a2a"/>`, `<circle cx="8" cy="0" r="6" fill="#ffd45c"/>`, `<circle cx="9" cy="0" r="3" fill="#fff0b4"/>`,
].join('\n');
const sp = (n, seed) => { let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; const o = []; for (let i = 0; i < n; i++) { const x = 8 + r() * 58, y = (r() - 0.5) * 2 * (3 + x * 0.1); o.push(`<circle cx="${Math.round(x)}" cy="${Math.round(y)}" r="${(0.9 + r() * 1.1).toFixed(1)}" fill="${['#ffd45c', '#ffb02a', '#fff0b4'][i % 3]}"/>`); } return o.join(''); };
export const funkenflug = () => sp(16, 4711);
export const glutwolke = () => [E(-14, 6, 20, 13, '#2c1a1e', ` stroke="${INK}" stroke-width="1.6"`), E(8, -4, 24, 16, '#3a2227', ` stroke="${INK}" stroke-width="1.6"`), E(26, 6, 18, 12, '#2c1a1e', ` stroke="${INK}" stroke-width="1.6"`), E(0, 10, 30, 6, '#ff7a1f', ' opacity="0.35"'), E(-4, 0, 12, 6, '#ff5a1a', ' opacity="0.3"')].join('\n');
export const flammeGlut = () => [
  P('M0 12 C-14 8 -17 -6 -9 -20 C-7 -12 -3 -10 -2 -17 C1 -30 8 -34 9 -34 C8 -22 15 -16 13 -2 C18 -8 20 -4 18 2 C15 10 8 12 0 12 Z', '#e63c10', 1.8),
  P('M-18 12 C-26 6 -24 -6 -20 -14 C-18 -8 -14 -6 -14 -2 C-10 4 -12 10 -8 12 Z', '#ff5a1a', 1.5),
  P('M2 10 C-8 6 -9 -3 -4 -12 C-2 -6 0 -5 2 -10 C4 -18 8 -22 8 -22 C8 -14 12 -9 10 0 C12 4 8 10 2 10 Z', '#ff9a2a', 0),
  P('M2 8 C-3 5 -3 0 0 -5 C2 -1 3 -2 4 -6 C6 -2 7 2 6 5 C5 8 4 9 2 8 Z', '#ffd45c', 0),
].join('\n');
