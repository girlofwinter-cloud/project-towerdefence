import { INK, f, R, rr, smooth, blob, path, ink, ell, circ, inkE, rect, shadow, prop } from './lib.mjs';

// Ein Haus: Fuß auf (x,y), Breite w, Wandhöhe h
function house(x, y, w, h, wall, wallS, roof, roofL, o = {}) {
  const L = [];
  L.push(shadow(x + 6, y + 2, w * 0.62, 5, 0.3));
  L.push(ink(`M${x - w / 2} ${y}L${x - w / 2 + 1} ${y - h}L${x + w / 2 - 1} ${y - h - 1}L${x + w / 2} ${y}Z`, wall, 3));
  L.push(path(`M${x + w * 0.12} ${y - 1}L${x + w * 0.12} ${y - h}L${x + w / 2 - 2} ${y - h - 1}L${x + w / 2 - 1} ${y - 1}Z`, wallS, { opacity: 0.6 }));
  const rh = o.rh ?? h * 0.8;
  L.push(ink(`M${x - w / 2 - 7} ${y - h + 4}Q${x - w * 0.22} ${y - h - rh * 0.55} ${x - 1} ${y - h - rh}Q${x + w * 0.24} ${y - h - rh * 0.55} ${x + w / 2 + 7} ${y - h + 3}Q${x} ${y - h + 9} ${x - w / 2 - 7} ${y - h + 4}Z`, roof, 3));
  L.push(path(`M${x - w * 0.36} ${y - h - rh * 0.25}Q${x - w * 0.16} ${y - h - rh * 0.7} ${x - 2} ${y - h - rh * 0.9}`, 'none', { stroke: roofL, 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: 0.85 }));
  L.push(ink(`M${x - 6} ${y}L${x - 6} ${y - h * 0.5}Q${x - 1} ${y - h * 0.62} ${x + 5} ${y - h * 0.5}L${x + 5} ${y}Z`, o.door ?? '#7a4520', 2.5));
  const win = o.win ?? '#fff3d2';
  L.push(rect(x - w / 2 + 6, y - h * 0.72, 8, 8, win, { stroke: INK, 'stroke-width': 2, rx: 1.5 }));
  L.push(rect(x + w / 2 - 15, y - h * 0.72, 8, 8, win, { stroke: INK, 'stroke-width': 2, rx: 1.5 }));
  return { svg: L.join(''), lights: [[x - w / 2 + 10, y - h * 0.72 + 4], [x + w / 2 - 11, y - h * 0.72 + 4]], chim: [x + w * 0.25, y - h - rh * 0.55] };
}
const patch = (g, g2, rx = 108, ry = 46, e = INK) => ink(blob(0, 0, rx, ry, 14, 0.07), g, 3.5) + ell(2, 20, rx * 0.86, ry * 0.4, g2, { opacity: 0.55 }) + ell(-rx * 0.35, -ry * 0.35, rx * 0.4, ry * 0.18, '#ffffff', { opacity: 0.16 });
const tuft = (x, y, c = '#4f8f3c') => path(`M${x - 4} ${y}Q${x - 3} ${y - 6} ${x - 5} ${y - 9}Q${x - 1} ${y - 6} ${x} ${y - 10}Q${x + 1} ${y - 5} ${x + 5} ${y - 8}Q${x + 3} ${y - 3} ${x + 4} ${y}Z`, c, { opacity: 0.9 });
const flowers = (xs, cols) => xs.map(([x, y], i) => circ(x, y, 2.6, cols[i % cols.length], { stroke: INK, 'stroke-width': 1 })).join('');
const gl = (L, lights, a) => { lights.forEach((p) => L.push(p)); };

export const PLACES = {};
// ---------- Wiese (Lindenbach) ----------
PLACES.meadow = () => {
  const o = [], lights = [], anims = [];
  o.push(patch('#8cc457', '#66a840'));
  o.push(ink(`M-30 22Q-8 14 18 20Q34 26 14 34Q-14 38 -30 30Z`, '#7fd0e6', 2.5), path(`M-18 24Q-6 21 6 24`, 'none', { stroke: '#e8fbff', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  // Mühle
  o.push(shadow(-58, 2, 22, 5, 0.3));
  o.push(ink(`M-76 0L-70 -50L-48 -50L-42 0Z`, '#efe4cc', 3), path(`M-58 0L-56 -50L-48 -50L-42 0Z`, '#cdbd9c', { opacity: 0.6 }));
  o.push(ink(`M-74 -48Q-59 -78 -44 -48Q-59 -43 -74 -48Z`, '#c2352b', 3));
  o.push(ink(`M-62 0L-62 -16Q-59 -22 -55 -16L-55 0Z`, '#7a4520', 2.5));
  o.push(rect(-61, -38, 8, 8, '#fff3d2', { stroke: INK, 'stroke-width': 2, rx: 1.5 }));
  o.push(circ(-59, -52, 4.5, '#7a4520', { stroke: INK, 'stroke-width': 2.5 }));
  anims.push({ kind: 'spin', x: -59, y: -52, dur: 14, parts: [['M0 0L-4 -40L4 -40Z M0 0L40 -4L40 4Z M0 0L4 40L-4 40Z M0 0L-40 4L-40 -4Z', '#fff3d2', INK, 2.5], ['M-1.5 -40H1.5V-6H-1.5Z M-40 -1.5V1.5H-6V-1.5Z M-1.5 6H1.5V40H-1.5Z M6 -1.5V1.5H40V-1.5Z', INK, 'none', 0]] });
  // Häuser
  const h1 = house(-8, -2, 40, 26, '#fff3d2', '#e0cfa8', '#c2352b', '#e8604e');
  const h2 = house(34, 10, 34, 22, '#fff3d2', '#e0cfa8', '#d9a23a', '#f2c14e');
  o.push(h1.svg, h2.svg); lights.push(...h1.lights, ...h2.lights);
  anims.push({ kind: 'rise', x: h1.chim[0], y: h1.chim[1] });
  o.push(prop('laubbaum', 80, 8, 0.8)); o.push(prop('laubbaum', -92, 20, 0.5));
  o.push(prop('busch', 62, 28, 0.55));
  [[-88, 30], [50, 36], [-40, 36], [0, 30], [92, 30]].forEach(([x, y]) => o.push(tuft(x, y)));
  o.push(flowers([[-20, 40], [-4, 38], [64, 40], [-70, 34], [26, 34], [76, 22]], ['#ff8aa0', '#fff3d2', '#f2c14e']));
  // Schafe
  [[-30, 36], [72, 38]].forEach(([x, y]) => o.push(inkE(x, y, 7, 5, '#fff3d2', 2), inkE(x - 6, y - 1, 3, 3, '#4a3a38', 1.5)));
  return { svg: o.join(''), lights, anims };
};
// ---------- Eiswelt ----------
PLACES.ice = () => {
  const o = [], lights = [], anims = [];
  o.push(patch('#f4fbff', '#cfe6f2'));
  o.push(ink('M-34 -4L2 -88Q8 -98 14 -88L56 -4Q26 8 -34 -4Z', '#a6dcef', 3));
  o.push(path('M2 -88Q8 -98 14 -88L56 -4Q38 2 22 -4Q20 -50 2 -88Z', '#6fb6d8', { opacity: 0.7 }));
  o.push(ink('M-10 -52L2 -88Q8 -98 14 -88L26 -56L16 -62L8 -50L0 -62Z', '#ffffff', 3));
  o.push(ink('M-84 6L-56 -46Q-50 -52 -44 -46L-14 6Q-48 14 -84 6Z', '#cfeaf7', 3), ink('M-62 -34L-56 -46Q-50 -52 -44 -40L-52 -34L-56 -40Z', '#ffffff', 2.5));
  o.push(ink('M-40 -8Q-62 6 -90 14Q-64 24 -30 14Q-18 8 -22 -6Z', '#d8f2fb', 3), path('M-70 12Q-52 6 -36 -2', 'none', { stroke: '#8fd0e8', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  o.push(inkE(-8, 24, 40, 12, '#bfeaf7', 3), path('M-34 22Q-10 16 14 22', 'none', { stroke: '#ffffff', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
  o.push(prop('eisschiff', -8, 28, 0.3));
  o.push(prop('tanne', -92, 14, 0.5, { variant: 'schnee' }), prop('tanne', -78, 26, 0.42, { variant: 'schnee' }), prop('tanne', 70, 12, 0.5, { variant: 'schnee' }), prop('tanne', 86, 24, 0.42, { variant: 'schnee' }));
  o.push(prop('kristall', 48, 24, 0.7), prop('kristall', 62, 30, 0.5), prop('kristall', -52, 36, 0.5));
  // Iglu
  o.push(ink('M30 30Q30 8 52 8Q74 8 74 30Z', '#ffffff', 3), path('M38 22Q52 16 66 22M34 28H70', 'none', { stroke: '#a6dcef', 'stroke-width': 2 }), ink('M46 30Q46 20 52 20Q58 20 58 30Z', '#2a3a58', 2.5));
  lights.push([52, 27]);
  o.push(prop('fels', 100, 30, 0.5, { variant: 'schnee' }));
  return { svg: o.join(''), lights, anims };
};
// ---------- Vulkan (Drachenhort von Glutfels) ----------
PLACES.volcano = () => {
  const o = [], lights = [], anims = [];
  o.push(patch('#7a6458', '#4a3a38'));
  o.push(ink('M-98 8Q-60 -10 -34 -52Q-24 -88 -20 -96Q0 -104 20 -96Q26 -86 38 -52Q64 -8 100 8Q0 20 -98 8Z', '#7a4a3a', 3.5));
  o.push(path('M20 -96Q26 -86 38 -52Q64 -8 100 8Q50 14 16 12Q30 -40 20 -96Z', '#4a2a24', { opacity: 0.55 }));
  o.push(ink('M-22 -96Q0 -86 22 -96Q0 -112 -22 -96Z', '#ff9a2a', 3), ell(0, -97, 12, 4, '#ffd45a'));
  o.push(path('M-6 -92Q-14 -70 -8 -50Q-18 -30 -12 -10', 'none', { stroke: '#ff7a1f', 'stroke-width': 6, 'stroke-linecap': 'round' }), path('M-6 -92Q-14 -70 -8 -50Q-18 -30 -12 -10', 'none', { stroke: '#ffd45a', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
  o.push(path('M10 -88Q22 -64 16 -44Q28 -24 34 -4', 'none', { stroke: '#ff7a1f', 'stroke-width': 5, 'stroke-linecap': 'round' }), path('M10 -88Q22 -64 16 -44Q28 -24 34 -4', 'none', { stroke: '#ffd45a', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  // Höhle mit Schatz
  o.push(ink('M-32 8Q-32 -22 -12 -22Q8 -22 8 8Z', '#1a1010', 3));
  o.push(ell(-12, 4, 16, 4, '#f2c14e'), circ(-20, 2, 3, '#ffe27a'), circ(-8, 0, 3, '#ffe27a'), circ(-14, -3, 2.5, '#ff6b5a'), circ(-3, 4, 2.5, '#6fdbe0'));
  lights.push([-12, -8]);
  // schlafender Drache links
  o.push(shadow(-76, 20, 30, 6, 0.3));
  o.push(ink('M-104 18Q-100 -6 -78 -6Q-56 -6 -52 18Q-78 26 -104 18Z', '#c2352b', 3), path('M-98 18Q-78 22 -56 18Q-56 12 -60 12Q-78 18 -98 12Z', '#f2c14e', { opacity: 0.9 }));
  o.push(ink('M-92 -4L-84 -26L-76 -6Z M-76 -6L-66 -24L-60 -4Z', '#8a2a20', 3));
  o.push(ink('M-56 12Q-40 4 -34 12Q-32 22 -44 22Q-52 22 -56 18Z', '#d9483a', 3), path('M-46 12Q-42 14 -38 12', 'none', { stroke: INK, 'stroke-width': 2, 'stroke-linecap': 'round' }), path('M-36 10L-33 6M-40 8L-38 4', 'none', { stroke: INK, 'stroke-width': 2, 'stroke-linecap': 'round' }));
  anims.push({ kind: 'rise', x: 0, y: -108, big: 1 }, { kind: 'rise', x: -36, y: 8, small: 1 });
  o.push(prop('kahlbaum', 84, 22, 0.45), prop('kahlbaum', 66, 32, 0.34), prop('fels', 96, 34, 0.55));
  o.push(ink('M54 12Q60 4 66 12Q70 22 60 22Q52 22 54 12Z', '#ff9a2a', 2.5));
  return { svg: o.join(''), lights, anims };
};
// ---------- Nachtfriedhof ----------
PLACES.graveyard = () => {
  const o = [], lights = [], anims = [];
  o.push(patch('#4b6b57', '#34503f'));
  o.push(ell(0, 12, 100, 20, '#9fc2ac', { opacity: 0.18 }));
  // Kapelle
  o.push(shadow(8, 4, 40, 6, 0.35));
  o.push(ink('M-26 0L-24 -46L30 -48L32 0Z', '#8d8aa0', 3), path('M8 0L8 -47L30 -48L32 0Z', '#5a5670', { opacity: 0.55 }));
  o.push(ink('M-32 -42Q-8 -92 4 -98Q14 -92 38 -44Q4 -38 -32 -42Z', '#3a3550', 3), path('M-22 -48Q-6 -80 2 -92', 'none', { stroke: '#6a6490', 'stroke-width': 3, 'stroke-linecap': 'round' }));
  o.push(ink('M-6 0L-6 -26Q4 -36 14 -26L14 0Z', '#1a1428', 3), ink('M2 -64Q6 -72 10 -64L10 -54L2 -54Z', '#c9f08a', 2.5, { opacity: 0.95 }));
  lights.push([6, -60, 'green']); lights.push([4, -14, 'green']);
  o.push(path('M4 -98L4 -112M-2 -106H10', 'none', { stroke: INK, 'stroke-width': 3, 'stroke-linecap': 'round' }));
  // Gräber
  const stone = (x, y, s = 1, cross = false) => shadow(x + 3, y + 1, 9 * s, 3, 0.3) + (cross ? ink(`M${x - 3 * s} ${y}V${y - 18 * s}H${x - 8 * s}V${y - 22 * s}H${x - 3 * s}V${y - 28 * s}H${x + 3 * s}V${y - 22 * s}H${x + 8 * s}V${y - 18 * s}H${x + 3 * s}V${y}Z`, '#b9b6c8', 2.5) : ink(`M${x - 9 * s} ${y}V${y - 16 * s}Q${x} ${y - 28 * s} ${x + 9 * s} ${y - 16 * s}V${y}Z`, '#b9b6c8', 2.5) + path(`M${x - 4 * s} ${y - 14 * s}H${x + 4 * s}`, 'none', { stroke: '#6a6490', 'stroke-width': 2 }));
  o.push(stone(-62, 14, 0.9), stone(-38, 24, 1), stone(-84, 26, 0.8, true), stone(50, 20, 1), stone(74, 30, 0.9, true), stone(30, 34, 0.8));
  // Zaun
  let fz = ''; for (let i = 0; i < 9; i++) { const x = -96 + i * 12; fz += `M${x} 38V28L${x + 2.5} 24L${x + 5} 28V38Z`; }
  o.push(ink(fz, '#2a2438', 2), path('M-98 33H12', 'none', { stroke: INK, 'stroke-width': 3 }));
  o.push(prop('kahlbaum', 92, 14, 0.5, { mode: 'nacht', variant: 'augen' }), prop('tanne', -100, 14, 0.52, { mode: 'nacht' }), prop('tanne', -86, 4, 0.42, { mode: 'nacht' }), prop('tanne', 100, 34, 0.42, { mode: 'nacht' }));
  o.push(prop('laterne', -12, 36, 0.5, { mode: 'nacht' })); lights.push([-12, 6, 'green']);
  anims.push({ kind: 'rise', x: 44, y: 12, ghost: 1 });
  return { svg: o.join(''), lights, anims };
};
// ---------- Erntefest (Dorf) ----------
PLACES.fork = () => {
  const o = [], lights = [], anims = [];
  o.push(patch('#ecc664', '#d9a840'));
  // Bühne
  o.push(shadow(0, 6, 46, 7, 0.3));
  o.push(ink('M-44 6L-44 -10H44V6Z', '#c88a4c', 3), path('M-44 -4H44', 'none', { stroke: '#8a5326', 'stroke-width': 2 }));
  o.push(ink('M-40 -10V-42M40 -10V-42', 'none', 4));
  const cols = ['#c2352b', '#fff3d2'];
  for (let i = 0; i < 6; i++) { const x0 = -50 + i * 16.7; o.push(ink(`M${f(x0)} -42L${f(x0 + 16.7)} -42L${f(x0 + 8.3 * 0 + (i - 2.5) * 2.2 + 8)} -62Z`.replace(/L[\d.-]+ -62Z/, `L${f(-0 + (i - 2.5) * 4.5 + 4)} -66Z`), cols[i % 2], 2.5)); }
  o.push(ink('M-52 -42Q0 -34 52 -42', 'none', 3), circ(0, -68, 4, '#f2c14e', { stroke: INK, 'stroke-width': 2 }));
  o.push(ink('M0 -72V-86', 'none', 3), ink('M0 -86L16 -81L0 -76Z', '#ff8a2a', 2.5));
  anims.push({ kind: 'flag', x: 0, y: -81 });
  o.push(inkE(-14, -16, 4, 5, '#c2352b', 2), inkE(2, -16, 4, 5, '#2a6ab0', 2), inkE(18, -16, 4, 5, '#3d9447', 2));
  lights.push([-30, -22], [30, -22]);
  // Häuser
  const h1 = house(-76, 12, 34, 22, '#fff3d2', '#e0cfa8', '#c2352b', '#e8604e'); o.push(h1.svg); lights.push(...h1.lights);
  const h2 = house(78, 16, 32, 20, '#fff3d2', '#e0cfa8', '#c2352b', '#e8604e'); o.push(h2.svg); lights.push(...h2.lights);
  anims.push({ kind: 'rise', x: h1.chim[0], y: h1.chim[1] });
  // Maibaum
  o.push(ink('M104 22V-56', 'none', 4), ink('M104 -56m-12 0a12 5 0 1 0 24 0a12 5 0 1 0 -24 0', '#f2c14e', 2.5));
  o.push(path('M92 -54Q88 -30 94 -10M116 -54Q122 -30 114 -8M104 -50Q100 -32 106 -14', 'none', { stroke: '#e8604e', 'stroke-width': 2.5 }), path('M96 -52Q92 -28 99 -6M112 -52Q108 -32 110 -4', 'none', { stroke: '#2a6ab0', 'stroke-width': 2.5 }));
  // Kürbisse, Heu
  [[-34, 30], [-20, 36], [-46, 38], [-28, 42]].forEach(([x, y], i) => o.push(inkE(x, y, 8, 6, i % 2 ? '#ff8a2a' : '#f26a1a', 2), path(`M${x} ${y - 6}V${y - 9}`, 'none', { stroke: '#3d7a2a', 'stroke-width': 2.5, 'stroke-linecap': 'round' })));
  o.push(inkE(34, 34, 12, 12, '#e8c060', 2.5), path('M34 34m-7 0a7 7 0 1 1 7 7', 'none', { stroke: '#a8802a', 'stroke-width': 2 }));
  // Girlande
  o.push(path('M-60 -20Q-30 -6 -8 -30', 'none', { stroke: INK, 'stroke-width': 1.6 }));
  [[-52, -15, '#c2352b'], [-40, -11, '#f2c14e'], [-28, -11, '#2a6ab0'], [-18, -16, '#3d9447']].forEach(([x, y, c]) => o.push(ink(`M${x - 4} ${y}L${x + 4} ${y}L${x} ${y + 9}Z`, c, 1.5)));
  // Herbstbäume
  const aut = (x, y, s, c1, c2) => shadow(x, y, 14 * s, 4, 0.28) + ink(`M${x - 3 * s} ${y}L${x - 2 * s} ${y - 14 * s}H${x + 3 * s}L${x + 4 * s} ${y}Z`, '#6b4524', 2.5) + inkE(x, y - 24 * s, 17 * s, 15 * s, c1, 3) + inkE(x - 5 * s, y - 28 * s, 9 * s, 7 * s, c2, 0, { stroke: 'none' });
  o.push(aut(-102, 28, 0.9, '#e8741a', '#f2a83a'), aut(60, 40, 0.8, '#f2b02a', '#ffd45a'));
  return { svg: o.join(''), lights, anims };
};
// ---------- Grand-Prix-Ring ----------
PLACES.race = () => {
  const o = [], lights = [], anims = [];
  o.push(patch('#7fbf55', '#5a9a40'));
  // Tribüne
  o.push(shadow(0, -30, 70, 5, 0.3));
  o.push(ink('M-70 -28L-60 -56H60L70 -28Z', '#c9c4b4', 3));
  for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) o.push(circ(-52 + i * 9.5 + r * 2, -34 - r * 8, 2.6, ['#c2352b', '#2a6ab0', '#f2c14e', '#fff3d2', '#3d9447'][(i + r * 2) % 5], { stroke: INK, 'stroke-width': 1 }));
  o.push(ink('M-76 -54Q0 -76 76 -54L72 -48Q0 -66 -72 -48Z', '#c2352b', 3));
  o.push(ink('M0 -66V-84', 'none', 3), ink('M0 -84L14 -80L0 -75Z', '#fff3d2', 2.5)); anims.push({ kind: 'flag', x: 0, y: -80 });
  // Strecke
  o.push(inkE(0, 14, 98, 38, '#c9c4b4', 3.5));
  o.push(ell(0, 14, 93, 33, 'none', { stroke: '#c2352b', 'stroke-width': 6 }), ell(0, 14, 93, 33, 'none', { stroke: '#fff3d2', 'stroke-width': 6, 'stroke-dasharray': '10 10' }));
  o.push(ell(0, 14, 84, 26, '#5a5e68', { stroke: INK, 'stroke-width': 3 }));
  o.push(ell(0, 14, 60, 12, '#7fbf55', { stroke: INK, 'stroke-width': 3 }), ell(0, 14, 84, 26, 'none', { stroke: '#fff3d2', 'stroke-width': 1.5, 'stroke-dasharray': '6 8', opacity: 0.8 }));
  const car = (x, y, c) => ink(`M${x - 11} ${y}L${x - 9} ${y - 7}Q${x} ${y - 11} ${x + 9} ${y - 7}L${x + 12} ${y}Z`, c, 2.5) + circ(x - 6, y + 1, 3, '#2a2a30', { stroke: INK, 'stroke-width': 1.5 }) + circ(x + 7, y + 1, 3, '#2a2a30', { stroke: INK, 'stroke-width': 1.5 });
  o.push(car(-40, 38, '#c2352b'), car(46, 40, '#2a6ab0'));
  // Startbogen
  o.push(ink('M80 30V6M96 28V4', 'none', 4), ink('M78 6Q88 -4 98 4V-4Q88 -14 78 -6Z', '#fff3d2', 2.5));
  [0, 1, 2, 3].forEach((i) => { o.push(rect(79 + i * 5, -5 + Math.sin(i) * 0, 5, 5, i % 2 ? '#fff3d2' : '#2b1a10')); });
  // Reifenstapel & Fahnen
  o.push(inkE(-100, 30, 7, 4, '#3a3a40', 2), inkE(-100, 24, 7, 4, '#3a3a40', 2), inkE(-100, 18, 7, 4, '#3a3a40', 2));
  o.push(prop('laubbaum', -96, 6, 0.42), prop('busch', 100, 42, 0.5));
  return { svg: o.join(''), lights, anims };
};
// ---------- Zwergenmine ----------
PLACES.mine = () => {
  const o = [], lights = [], anims = [];
  o.push(patch('#b8a88a', '#8f7f66'));
  o.push(ink('M-104 8Q-96 -34 -58 -52Q-20 -80 20 -62Q70 -54 94 -14Q104 0 98 10Q0 22 -104 8Z', '#9a9486', 3.5), path('M20 -62Q70 -54 94 -14Q104 0 98 10Q40 16 30 8Q50 -30 20 -62Z', '#6a6458', { opacity: 0.5 }), path('M-80 -20Q-60 -46 -30 -56', 'none', { stroke: '#d9d4c4', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.8 }));
  // Stollen
  o.push(ink('M-34 12L-34 -16Q-20 -30 -6 -16L-6 12Z', '#150e0c', 3));
  o.push(ink('M-40 14V-20M0 14V-20', 'none', 5, { stroke: '#6e4528' }), ink('M-46 -18H6', 'none', 5, { stroke: '#8a5a30' }));
  o.push(ink('M-40 14V-20M0 14V-20M-46 -18H6', 'none', 3, { stroke: INK, 'stroke-width': 7, opacity: 0 }));
  o.push(path('M-40 14V-20M0 14V-20', 'none', { stroke: '#a0683c', 'stroke-width': 3.5 }), path('M-46 -18H6', 'none', { stroke: '#a0683c', 'stroke-width': 3.5 }));
  lights.push([-20, -6]);
  o.push(circ(10, -20, 3, '#ffe27a', { stroke: INK, 'stroke-width': 1.5 }));
  // Schienen & Lore
  o.push(path('M-20 14L-4 40M-8 14L10 40', 'none', { stroke: '#4a3a38', 'stroke-width': 3 }), path('M-16 22H-2M-8 32H8', 'none', { stroke: '#6e4528', 'stroke-width': 3 }));
  o.push(ink('M4 28L8 40H34L38 28Z', '#6e4528', 3), circ(14, 42, 3.5, '#2a2a30', { stroke: INK, 'stroke-width': 2 }), circ(30, 42, 3.5, '#2a2a30', { stroke: INK, 'stroke-width': 2 }));
  o.push(ink('M8 28L12 20L18 26L24 16L30 26L36 22L38 28Z', '#ffd45a', 2.5), circ(18, 24, 2, '#fff3d2'));
  // Förderturm
  o.push(shadow(68, 12, 20, 4, 0.3), ink('M54 12L66 -40L78 12M60 -6H72M57 4H75', 'none', 3.5, { stroke: '#8a5a30' }), ink('M54 12L66 -40L78 12', 'none', 3), circ(66, -42, 10, '#6e4528', { stroke: INK, 'stroke-width': 3 }), circ(66, -42, 3, '#d9b868', { stroke: INK, 'stroke-width': 2 }));
  anims.push({ kind: 'spin', x: 66, y: -42, dur: 8, parts: [['M-8 -1.5H8V1.5H-8Z M-1.5 -8H1.5V8H-1.5Z', INK, 'none', 0]] });
  o.push(prop('kristall', -78, 22, 0.75), prop('kristall', -66, 30, 0.5), prop('fels', 90, 32, 0.55), prop('fels', -96, 34, 0.5));
  o.push(ink('M30 -40L50 -40L50 -26L30 -26Z', '#d9b868', 2.5), path('M33 -34H47', 'none', { stroke: INK, 'stroke-width': 2 }), ink('M40 -26V-14', 'none', 3));
  return { svg: o.join(''), lights, anims };
};
// ---------- Küstenwache ----------
PLACES.coast = () => {
  const o = [], lights = [], anims = [];
  o.push(ell(-60, 14, 100, 36, '#bfe8dc', { opacity: 0.55 }));
  o.push(ink(blob(10, 0, 96, 42, 14, 0.06), '#d8cc90', 3.5), ell(14, 20, 84, 16, '#b8a868', { opacity: 0.5 }), ell(-24, -14, 30, 9, '#ffffff', { opacity: 0.18 }));
  o.push(ink('M-58 8Q-52 -14 -20 -16Q30 -18 56 -6Q74 2 70 14Q0 28 -58 8Z', '#a8a3b0', 3), path('M30 -16Q56 -6 70 14Q40 18 30 8Z', '#7c7788', { opacity: 0.5 }));
  // Leuchtturm
  o.push(shadow(14, 6, 18, 4, 0.3));
  o.push(ink('M-2 4L4 -96H28L34 4Z', '#fff3d2', 3));
  [[-70, -52], [-30, -8]].forEach(([a, b]) => o.push(path(`M${1 + (a + 96) * 0.0} ${a}L${33} ${a - 0}V${b}H${1}Z`, '#c2352b', { opacity: 0 })));
  o.push(path('M1 -62L32 -62L31.4 -46L1.6 -46Z M2.4 -26L33 -26L33.4 -12L3.2 -12Z', '#c2352b'));
  o.push(ink('M-2 4L4 -96H28L34 4Z', 'none', 3));
  o.push(ink('M-1 -98H33V-90H-1Z', '#6e4528', 3), ink('M2 -96V-112H30V-96Z', '#ffe27a', 3), path('M16 -112V-96', 'none', { stroke: INK, 'stroke-width': 2 }));
  o.push(ink('M0 -112Q16 -132 32 -112Z', '#c2352b', 3)); lights.push([16, -104, 'beam']);
  o.push(ink('M11 4V-12Q16 -18 21 -12V4Z', '#7a4520', 2.5));
  // Wachhaus + Kanone
  const h = house(-34, 14, 30, 18, '#d8d2c0', '#a8a3b0', '#2a6ab0', '#5a9ad0'); o.push(h.svg); lights.push(...h.lights);
  o.push(ink('M50 18L66 12', 'none', 5, { stroke: '#4a4a52' }), circ(52, 20, 6, '#6e4528', { stroke: INK, 'stroke-width': 2.5 }));
  // Steg und Boot
  o.push(ink('M-112 28H-62V34H-112Z', '#c88a4c', 3), path('M-104 28V34M-92 28V34M-80 28V34M-68 28V34', 'none', { stroke: INK, 'stroke-width': 1.6 }));
  o.push(ink('M-108 28V40M-70 28V40', 'none', 3));
  anims.push({ kind: 'bob', x: -96, y: 44, parts: [['M-16 0Q0 12 16 0L12 -4H-12Z', '#fff3d2', INK, 2.5], ['M-1 -4V-30L12 -6Z', '#c2352b', INK, 2.5], ['M-2 -4V-32', 'none', INK, 2.5]] });
  o.push(ink('M60 -8V-30', 'none', 3), ink('M60 -30L74 -26L60 -22Z', '#2a6ab0', 2.5)); anims.push({ kind: 'flag', x: 60, y: -26, c: '#2a6ab0' });
  o.push(prop('palme', 86, 26, 0.5));
  return { svg: o.join(''), lights, anims };
};
// ---------- Pirateninseln ----------
PLACES.pirates = () => {
  const o = [], lights = [], anims = [];
  o.push(ell(0, 12, 124, 50, '#6fdbe0', { opacity: 0.5 }), ell(0, 12, 108, 42, '#8ae6e8', { opacity: 0.5 }));
  o.push(ink(blob(0, 0, 90, 38, 12, 0.08), '#f0d890', 3.5), ell(4, 14, 76, 14, '#d9b868', { opacity: 0.6 }), ell(-20, -12, 28, 8, '#ffffff', { opacity: 0.2 }));
  o.push(prop('palme', -50, 6, 0.62), prop('palme', -26, 14, 0.5), prop('palme', 62, 10, 0.55));
  // Wrack
  o.push(shadow(34, 22, 36, 5, 0.3));
  o.push(ink('M10 14Q14 30 40 32Q66 30 70 12L60 10Q40 20 18 10Z', '#6e4528', 3), path('M18 16H62M22 22H58', 'none', { stroke: INK, 'stroke-width': 1.6, opacity: 0.6 }));
  o.push(ink('M36 12V-42M54 12L52 -14', 'none', 4, { stroke: '#4a3020' }));
  o.push(ink('M38 -38Q56 -34 52 -8Q44 -14 38 -6Z', '#2a2a34', 2.5), circ(46, -24, 3.2, '#fff3d2'), path('M42 -19H50', 'none', { stroke: '#fff3d2', 'stroke-width': 2 }));
  anims.push({ kind: 'flag', x: 36, y: -42, c: '#2a2a34' });
  // Schatz
  o.push(ink('M-8 24L-8 14Q0 8 8 14L8 24Z', '#8a5326', 2.5), path('M-8 18H8', 'none', { stroke: '#f2c14e', 'stroke-width': 2.5 }), circ(0, 19, 1.8, '#f2c14e'));
  o.push(path('M-24 30L-14 40M-14 30L-24 40', 'none', { stroke: '#c2352b', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  o.push(ink('M-12 -2L-12 -26', 'none', 3), ink('M-12 -26L4 -22L-12 -16Z', '#2a2a34', 2.5), circ(-6, -22, 2, '#fff3d2')); anims.push({ kind: 'flag', x: -12, y: -22, c: '#2a2a34' });
  // Haiflosse
  anims.push({ kind: 'bob', x: 96, y: 40, parts: [['M-10 0Q-2 -6 -4 -22Q10 -8 14 0Z', '#8a96a8', INK, 2.5], ['M-18 3Q-8 0 -2 3M6 3Q14 0 22 3', 'none', '#ffffff', 2]] });
  o.push(path('M-118 32Q-110 28 -102 32M104 -4Q112 -8 120 -4', 'none', { stroke: '#ffffff', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: 0.8 }));
  return { svg: o.join(''), lights, anims };
};
// ---------- Weihnachtsdorf (Event) ----------
PLACES.xmas = () => {
  const o = [], lights = [], anims = [];
  o.push(ell(0, 10, 94, 38, '#bfe8f0', { opacity: 0.55 }));
  o.push(ink(blob(0, 0, 80, 34, 12, 0.07), '#fbfdff', 3.5), ell(4, 16, 66, 11, '#cfe3ee', { opacity: 0.6 }));
  const h1 = house(-38, 10, 32, 22, '#e8c8a0', '#c8a078', '#fbfdff', '#cfe3ee', { win: '#ffd45a', rh: 18 }); o.push(h1.svg); lights.push(...h1.lights);
  const h2 = house(46, 14, 28, 20, '#c88a6a', '#a0684a', '#fbfdff', '#cfe3ee', { win: '#ffd45a', rh: 16 }); o.push(h2.svg); lights.push(...h2.lights);
  anims.push({ kind: 'rise', x: h1.chim[0], y: h1.chim[1] });
  o.push(prop('tanne', 4, 22, 0.78, { variant: 'schnee' }));
  [[-8, -22, '#ff6b5a'], [10, -34, '#ffd45a'], [4, -10, '#6fdbe0'], [-4, -42, '#ffd45a'], [14, -18, '#ff6b5a'], [-6, -30, '#fff3d2']].forEach(([x, y, c]) => o.push(circ(4 + x * 0.9, y + 6, 3, c, { stroke: INK, 'stroke-width': 1.2 })));
  o.push(ink('M4 -70L7 -62L15 -62L9 -57L11 -49L4 -54L-3 -49L-1 -57L-7 -62L1 -62Z', '#ffd45a', 2), lights.push([4, -60, 'star']) && '');
  o.push(inkE(-70, 28, 8, 7, '#fff', 2.5), inkE(-70, 17, 5.5, 5, '#fff', 2.5), circ(-72, 16, 0.9, INK), circ(-68, 16, 0.9, INK), path('M-70 18L-62 19', 'none', { stroke: '#ff8a2a', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  o.push(ink('M30 34H42V42H30Z', '#c2352b', 2.5), ink('M50 36H60V43H50Z', '#2a6ab0', 2.5), path('M36 34V42M55 36V43', 'none', { stroke: '#ffd45a', 'stroke-width': 1.6 }));
  return { svg: o.join(''), lights, anims };
};
