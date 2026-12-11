// Vulkan Albtraum "Der Drache ist erwacht": Delta auf der Normal-Szene (../../vulkan/vulkan-quelle). node albtraum.mjs <ausgabeordner>
// Vorgehen: gleiche Funktionen wie scene.mjs, Nachtgrade auf alle Tagfarben, Delta-Teile an Marken (M0 unter Weg, M1 unter Brücke, M2 oben).
import fs from 'node:fs';
import { WP, Scene, rng, f } from '../../vulkan/vulkan-quelle/lib.mjs';
import { ground, buildPath, riverCl, lava, pools, bridge } from '../../vulkan/vulkan-quelle/boden.mjs';
import * as O from '../../vulkan/vulkan-quelle/objekte.mjs';
import * as R from '../../vulkan/vulkan-quelle/rand.mjs';
const N = '../../vulkan';
const out = process.argv[2]; if (out && process.argv[1].endsWith('albtraum.mjs')) fs.mkdirSync(out, { recursive: true });

// ---------- Nachtgrade ----------
export const MAP = new Map(Object.entries({
  // Boden: schwarz-rote Kruste
  '#5d4640': '#2d2729', '#765a51': '#3b3436', '#8a6b5f': '#494143', '#47342f': '#201b1d', '#382826': '#181214', '#6b4a3f': '#342d2f',
  // Weg: Asche bleibt der hellste Streifen im Feld
  '#c2a58e': '#a4958d', '#dcc6b0': '#c4aaa0', '#8a6b5a': '#6a5049', '#5f4639': '#44302d',
  // Lava heißer
  '#ffc23a': '#ffd45c', '#ffe58a': '#fff0b4', '#e0541a': '#e63c10', '#2a1a17': '#120a0d', '#4a2a22': '#2a1216', '#6a3e30': '#3c1c1e',
  // Fluchgold
  '#f2c14e': '#b5d24a', '#ffe27a': '#e4f58a', '#b9851d': '#6f8f1f', '#7a5410': '#44600f',
  // Drache: erwacht, glutrot-schwarz, Glutbauch
  '#d4503a': '#4a1620', '#ee7a56': '#d4401c', '#9a3326': '#2a0c14', '#f2c98a': '#ff8a2a', '#d9a468': '#d4561a', '#ffffff': '#ffe05a', '#e8dcc2': '#cfc4ae', '#b5a488': '#8f8068', '#8a7a62': '#6a5c4a',
  '#2b1a10': '#0f0709',
  // Schatten
  'rgba(30,12,10,.34)': 'rgba(6,2,6,.46)', 'rgba(30,12,10,.22)': 'rgba(6,2,6,.32)',
}).map(([k, v]) => [k.toLowerCase(), v]));
const KEEP = new Set(['#ff7a1f', '#ff5a1a', '#ffb02a', '#fff0b0', '#fff4c0', '#fff3d2', '#ff7a86', '#d83a4a', '#c8553d', '#e27a5a'].map((s) => s.toLowerCase()));
const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; };
const rgb = (h, s, l) => { const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, k = (t) => { t = ((t % 360) + 360) % 360 / 360; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; return '#' + [k(h + 120), k(h), k(h - 120)].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join(''); };
const cache = new Map();
export function nacht(hex) {
  const m = hex.toLowerCase(); if (MAP.has(m)) return MAP.get(m); if (KEEP.has(m)) return hex; if (cache.has(m)) return cache.get(m);
  const [h, s, l] = hsl(parseInt(m.slice(1, 3), 16), parseInt(m.slice(3, 5), 16), parseInt(m.slice(5, 7), 16));
  let o; if (s > 0.55 && l > 0.35 && (h < 40 || h > 340)) o = hex; else o = rgb(h < 70 || h > 300 ? 8 : 255, Math.min(0.32, s * 0.7 + 0.06), 0.05 + 0.52 * Math.pow(l, 1.25));
  cache.set(m, o); return o;
}
export const grade = (t) => t.replace(/rgba\([^)]*\)/g, (m) => MAP.get(m.toLowerCase().replace(/\s/g, '')) || m).replace(/#[0-9a-fA-F]{6}\b/g, nacht);

// ---------- Delta-Teile ----------
const GL = '#ff5a1a', GC = '#ffc23a', DK = '#0f0709', BONE = '#d9ccb0', BONED = '#8f8068';
function crack(S, r, x, y, a, n, len = 14) {
  let d = `M${f(x)} ${f(y)}`; const pts = [[x, y]];
  for (let i = 0; i < n; i++) { a += (r() - 0.5) * 1.1; x += Math.cos(a) * len * (0.7 + r() * 0.6); y += Math.sin(a) * len * (0.7 + r() * 0.6); d += `L${f(x)} ${f(y)}`; pts.push([x, y]); if (r() < 0.22 && i > 1) { let bx = x, by = y, ba = a + (r() < 0.5 ? 0.9 : -0.9), bd = `M${f(bx)} ${f(by)}`; for (let j = 0; j < 2; j++) { bx += Math.cos(ba) * 9; by += Math.sin(ba) * 9; ba += (r() - 0.5) * 0.8; bd += `L${f(bx)} ${f(by)}`; } S.path(bd, 'none', { stroke: DK, sw: 2.4, op: 0.5 }); S.path(bd, 'none', { stroke: GL, sw: 1.1, op: 0.75 }); } }
  S.path(d, 'none', { stroke: DK, sw: 3.4, op: 0.55 }); S.path(d, 'none', { stroke: GL, sw: 1.7, op: 0.8 }); S.path(d, 'none', { stroke: GC, sw: 0.6, op: 0.85 });
}
function skull(S, x, y, s = 1, rot = 0) {
  const t = (v) => v * s;
  S.ell(x + t(1), y + t(5), t(8), t(2.2), 'rgba(6,2,6,.4)', { stroke: null });
  S.ell(x, y, t(6.6), t(5.8), BONE, { stroke: DK, sw: 1.4 }); S.rect(x - t(3.6), y + t(3), t(7.2), t(4), t(1.6), BONE, { stroke: DK, sw: 1.2 });
  S.ell(x - t(2.6), y - t(0.4), t(1.9), t(2.1), DK, { stroke: null }); S.ell(x + t(2.6), y - t(0.4), t(1.9), t(2.1), DK, { stroke: null });
  S.circ(x - t(2.6), y - t(0.2), t(0.9), '#ffb02a', { stroke: null }); S.circ(x + t(2.6), y - t(0.2), t(0.9), '#ffb02a', { stroke: null });
  for (const k of [-1.6, 0, 1.6]) S.path(`M${f(x + t(k))} ${f(y + t(4.4))}v${f(t(2.6))}`, 'none', { stroke: DK, sw: 0.8 });
}
function bones(S, r, x, y, n = 3, sz = 1) {
  for (let i = 0; i < n; i++) { const a = r() * Math.PI, l = (7 + r() * 6) * sz, cx = x + (r() - 0.5) * 16 * sz, cy = y + (r() - 0.5) * 8 * sz, dx = Math.cos(a) * l / 2, dy = Math.sin(a) * l / 2;
    S.path(`M${f(cx - dx)} ${f(cy - dy)}L${f(cx + dx)} ${f(cy + dy)}`, 'none', { stroke: DK, sw: 3.8 * sz }); S.path(`M${f(cx - dx)} ${f(cy - dy)}L${f(cx + dx)} ${f(cy + dy)}`, 'none', { stroke: BONE, sw: 2.2 * sz });
    for (const sg of [-1, 1]) S.circ(cx + dx * sg, cy + dy * sg, 1.7 * sz, BONE, { stroke: DK, sw: 0.9 }); }
}
function gerippe(S, x, y, s = 1) { // Ritter-Gerippe, vom Drachen gefällt: Schädel, Wirbelsäule, Rippenbögen
  S.ell(x + 4 * s, y + 8 * s, 26 * s, 6 * s, 'rgba(6,2,6,.4)', { stroke: null });
  S.path(`M${f(x - 4 * s)} ${f(y)}Q${f(x + 14 * s)} ${f(y + 4 * s)} ${f(x + 34 * s)} ${f(y - 1 * s)}`, 'none', { stroke: DK, sw: 4.4 * s }); S.path(`M${f(x - 4 * s)} ${f(y)}Q${f(x + 14 * s)} ${f(y + 4 * s)} ${f(x + 34 * s)} ${f(y - 1 * s)}`, 'none', { stroke: BONE, sw: 2.6 * s });
  for (let i = 0; i < 4; i++) { const px = x + (6 + i * 6.4) * s, up = i % 2 ? -1 : 1; S.path(`M${f(px)} ${f(y + 1.5 * s)}q${f(2 * s)} ${f(-12 * s * up)} ${f(8 * s)} ${f(-6 * s * up)}`, 'none', { stroke: DK, sw: 3.4 * s }); S.path(`M${f(px)} ${f(y + 1.5 * s)}q${f(2 * s)} ${f(-12 * s * up)} ${f(8 * s)} ${f(-6 * s * up)}`, 'none', { stroke: BONE, sw: 1.8 * s }); }
  skull(S, x - 11 * s, y - 1 * s, 0.9 * s);
  S.path(`M${f(x + 38 * s)} ${f(y - 6 * s)}l${f(18 * s)} ${f(10 * s)}`, 'none', { stroke: DK, sw: 3.6 * s }); S.path(`M${f(x + 38 * s)} ${f(y - 6 * s)}l${f(18 * s)} ${f(10 * s)}`, 'none', { stroke: '#7c6e78', sw: 1.8 * s }); // rostiges Schwert
}
const D = { M0: new Scene(), M1: new Scene(), M2: new Scene() };
for (const S of Object.values(D)) { S.anims = []; S.lights = { fackeln: [], glanz: [], lava: [] }; }
const r = rng(7311);
{ // M0: flache Glut-Höfe und Ruß unter Weg und Objekten (nur Außenrand und Boden, keine Fläche über Bauplätzen)
  const S = D.M0;
  for (const [x, y, rx, ry] of [[852, 576, 175, 95], [880, 290, 95, 55], [880, 290, 62, 36], [1010, 120, 70, 90]]) S.ell(x, y, rx, ry, '#ff3a10', { stroke: null, op: 0.1 });
  for (let i = 0; i < 40; i++) { const x = -330 + r() * 1560, y = -10 + r() * 680; if (x > 40 && x < 860 && y > 40 && y < 620) continue; S.ell(x, y, 14 + r() * 40, 5 + r() * 12, '#0a0508', { stroke: null, op: 0.3 + r() * 0.2 }); }
}
{ // M0b: Ascheschichten (flach, unter dem Weg) und Aschestaub entlang des Weges
  const S = D.M0, rr = rng(2024);
  for (let i = 0; i < 46; i++) { const x = -330 + rr() * 1560, y = -10 + rr() * 680; S.ell(x, y, 22 + rr() * 52, 7 + rr() * 16, rr() < 0.5 ? '#6f6769' : '#4a4345', { stroke: null, op: 0.16 + rr() * 0.16 }); }
  for (let k = 0; k < WP.length - 1; k++) { const [a, b] = [WP[k], WP[k + 1]]; const ax = 70 + 40 * a[0], ay = 70 + 40 * a[1], bx = 70 + 40 * b[0], by = 70 + 40 * b[1], len = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / len, ny = (bx - ax) / len; for (let i = 0; i < len / 34; i++) { const t = rr(), sd = rr() < 0.5 ? -1 : 1, o = (22 + rr() * 10) * sd; S.ell(ax + (bx - ax) * t + nx * o, ay + (by - ay) * t + ny * o, 9 + rr() * 14, 4 + rr() * 5, '#8a807f', { stroke: null, op: 0.32 }); } }
}
{ // M1: Risse, sparsam, nur im Außenrand und wenige im Feld an Hindernissen; nur die Lava leuchtet stärker
  const S = D.M1;
  for (const [x, y, a, n] of [[-210, 160, 0.3, 5], [-120, 380, -0.4, 6], [-60, 560, 0.6, 5], [120, 640, -0.2, 5], [330, -70, 0.9, 5], [560, 630, 0.2, 4], [1090, 80, 2.4, 5], [1150, 300, 3.5, 6], [1080, 470, 2.8, 5], [1180, 560, 3.3, 4], [250, 10, 1.4, 3], [670, 12, 1.7, 3]]) crack(S, r, x, y, a, n);
}
{ // M2: Knochen, Schädel, verbrannte Ruinen, Fluchgold-Glut (oben auf der Szene)
  const S = D.M2;
  gerippe(S, -170, 270, 1.2); gerippe(S, 1000, 628, 0.85); gerippe(S, 40, 650, 0.9);
  for (const [x, y, sz] of [[-90, 90, 1.2], [-250, 470, 1], [905, 410, 1], [1120, 235, 1.1], [215, 650, 1], [470, -40, 1.1], [1010, 640, 1]]) { skull(S, x, y, sz); bones(S, r, x + 14, y + 8, 2, 0.9); }
  bones(S, r, 90, 392, 2, 0.8); bones(S, r, 520, 14, 2, 0.8);
  // Aschenwacht [0..1,2..3] x 50..130, y 130..210: verkohlt, Glut in den Fugen
  S.ell(90, 175, 48, 34, '#0a0508', { stroke: null, op: 0.42 });
  for (let i = 0; i < 9; i++) S.circ(58 + r() * 66, 140 + r() * 62, 1.1 + r() * 1.1, i % 3 ? '#ff7a1f' : '#ffc23a', { stroke: null, op: 0.9 });
  // Aschenesse [5..7,12..13] x 250..370, y 530..610: Brandspuren
  S.ell(310, 575, 62, 36, '#0a0508', { stroke: null, op: 0.38 });
  for (let i = 0; i < 8; i++) S.circ(262 + r() * 96, 540 + r() * 60, 1.1 + r() * 1.1, i % 3 ? '#ff7a1f' : '#ffc23a', { stroke: null, op: 0.9 });
  // Aschehaufen mit Glutnestern, verkohlte Stümpfe (nur Außenrand)
  for (const [x, y, w] of [[-200, 40, 1], [-110, 440, 1.2], [-250, 600, 1], [930, 460, 1.1], [1090, 400, 1.2], [150, 655, 1], [1130, 120, 1]]) {
    S.ell(x + 2, y + 8 * w, 34 * w, 8 * w, 'rgba(6,2,6,.35)', { stroke: null }); S.path(`M${f(x - 30 * w)} ${f(y + 8 * w)} C${f(x - 18 * w)} ${f(y - 12 * w)} ${f(x + 10 * w)} ${f(y - 16 * w)} ${f(x + 32 * w)} ${f(y + 8 * w)} Z`, '#6a6264', { stroke: DK, sw: 1.8 }); S.path(`M${f(x - 18 * w)} ${f(y)} C${f(x - 8 * w)} ${f(y - 11 * w)} ${f(x + 6 * w)} ${f(y - 12 * w)} ${f(x + 16 * w)} ${f(y - 2 * w)}`, 'none', { stroke: '#9c9293', sw: 2, op: 0.8 });
    for (let i = 0; i < 4; i++) S.circ(x - 14 * w + r() * 28 * w, y - 4 * w + r() * 8 * w, 1.2 + r() * 1.2, i % 2 ? '#ff7a1f' : '#ffc23a', { stroke: null, op: 0.95 });
  }
  for (const [x, y] of [[-150, 210], [-60, 330], [-230, 380], [1060, 520], [-120, 600], [1120, 330], [60, 540]]) { S.ell(x + 1, y + 6, 12, 3.4, 'rgba(6,2,6,.4)', { stroke: null }); S.path(`M${f(x - 7)} ${f(y + 5)} L${f(x - 6)} ${f(y - 12)} L${f(x - 2)} ${f(y - 16)} L${f(x + 2)} ${f(y - 11)} L${f(x + 7)} ${f(y - 14)} L${f(x + 7)} ${f(y + 5)} Z`, '#1a1214', { stroke: DK, sw: 1.8 }); S.path(`M${f(x - 3)} ${f(y + 4)} L${f(x - 2)} ${f(y - 8)}`, 'none', { stroke: '#ff5a1a', sw: 1, op: 0.85 }); S.ell(x, y - 12, 4, 1.6, '#6a6264', { stroke: null, op: 0.7 }); }
  // Ascheschicht auf Hort und Gerippen, Fluchgold bestäubt
  S.ell(808, 282, 40, 18, '#8a8284', { stroke: null, op: 0.3 }); S.ell(792, 268, 22, 9, '#8a8284', { stroke: null, op: 0.3 });
  for (const [x, y, w] of [[-170, 270, 1.2], [1000, 628, 0.85], [40, 650, 0.9]]) S.ell(x + 18 * w, y - 2, 30 * w, 7 * w, '#8a8284', { stroke: null, op: 0.3 });
  // Hort [18..19,4..5] x 770..850, y 250..330: Fluchgold glimmt grün
  S.ell(810, 292, 46, 26, '#a6e04a', { stroke: null, op: 0.16 });
}
import { pathToFileURL } from 'node:url';
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
// ---------- Szene ----------
const S = new Scene(); S.anims = []; S.lights = { fackeln: [], glanz: [], lava: [] };
const mark = (k) => S.out.push(`@@${k}@@`);
ground(S); mark('M0');
const cl = buildPath(S);
R.hinten(S, cl);
const rc = riverCl(); lava(S, rc); pools(S);
R.wasserfall(S); mark('M1');
bridge(S);
O.alle(S);
R.vorn(S, cl); mark('M2');
let body = grade(S.out.join('\n'));
for (const k of ['M0', 'M1', 'M2']) body = body.replace(`@@${k}@@`, D[k].out.join('\n'));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${body}\n</svg>\n`;
fs.writeFileSync(`${out}/vulkan-albtraum-scene.svg`, svg);
// Brücke als eigene Ebene (gleich wie Normal, nachtgegradet)
const B = new Scene(); B.anims = []; B.lights = { fackeln: [], glanz: [], lava: [] }; bridge(B);
fs.writeFileSync(`${out}/vulkan-albtraum-bruecke.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${grade(B.out.join('\n'))}\n</svg>\n`);
console.log('Szene Elemente', (svg.match(/<(path|ellipse|circle|rect)\b/g) || []).length);
}
