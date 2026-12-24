// Figuren (animiert oder vom Zustand abhaengig): Torfluegel, Riegel, Auge, Finger, Gesicht, Effekte. Schreibt figures/*.svg, positions, motion.
import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1, NO, flat, poly } from './lib.mjs';
import { GODS, symbol, moos, stein } from './teile.mjs';
import { G, yArch, BOLTS, GAP } from './geo.mjs';
const D = new URL('../', import.meta.url).pathname, I = C.ink;
fs.mkdirSync(D + 'figures', { recursive: true });
for (const f of fs.readdirSync(D + 'figures')) fs.unlinkSync(D + 'figures/' + f);
const save = (name, fn, ox = 0, oy = 0) => {
  const s = new S(); fn(s, rng(name.length * 97 + name.charCodeAt(name.length - 1)));
  const body = ox || oy ? `<g transform="translate(${-ox} ${-oy})">\n${s}\n</g>` : `${s}`;
  fs.writeFileSync(D + `figures/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">\n${body}\n</svg>\n`);
};
const gate = (name, fn) => save(name, fn, G.cx, G.cy);
const archPts = (x0) => { const p = []; for (let x = x0; x < G.xR; x += 6) p.push([x, yArch(x)]); p.push([G.xR, G.spring]); return p; };
const leaf = (xa) => poly([[xa, G.bottom], ...archPts(xa), [G.xR, G.bottom]]);

// ---------- Torfluegel je Zustand (n = liegende Riegel) ----------
function haut(s, r, x0, x1) { // sein Gesicht dicht hinter dem Spalt
  const P = poly([[x0, G.bottom], ...archPts(x0).filter(([x]) => x < x1), [x1, yArch(x1)], [x1, G.bottom]]);
  s.path(P, C.skin, { sw: 2.6 });
  const w = x1 - x0;
  flat(s, `M${x0 + 3} ${262}Q${x0 + w * 0.5} ${236} ${x1 - 3} ${250}V${272}Q${x0 + w * 0.5} ${262} ${x0 + 3} ${282}Z`, C.skinL, 0.7);
  for (let y = 306; y < 436; y += 22) for (let x = x0 + 9; x < x1 - 4; x += 16) { s.path(blob(x + (y % 3) * 3, y, 11, 12, 8, 0.15, r), C.beard, { sw: 1.8 }); s.line(`M${x - 3} ${y + 1}q0 -7 7 -5q4 3 0 6`, C.beardD, 1.6); }
  s.line(`M${x0 + 5} ${318}q${w * 0.3} -8 ${w * 0.55} 4`, C.skinD, 2);
}
for (let n = 1; n <= 5; n++) gate(`tor-${n}`, (s, r) => {
  const g = GAP[n], xa = G.xL + g;
  if (g >= 24) { haut(s, r, G.xL + 2, xa + 4); s.path(poly([[xa, yArch(xa)], [xa + 4, yArch(xa + 4)], [xa + 4, G.bottom], [xa, G.bottom]]), C.shade, { ...NO, op: 0.5 }); }
  s.path(leaf(xa), C.wood, { sw: 3.4 });
  for (let x = xa + 24; x < G.xR - 8; x += 26) { s.line(`M${x} ${f1(yArch(x) + 4)}V${G.bottom - 2}`, C.woodD, 3.2); flat(s, `M${x + 3} ${f1(Math.max(yArch(x + 3), yArch(x + 8)) + 6)}h5V${G.bottom - 4}h-5z`, C.woodL); }
  // Bronzebaender mit Nieten
  for (const y of [210, 250, 290, 330, 370, 420]) {
    const x0 = Math.max(xa + 2, y < G.spring ? G.cx - G.rx * Math.sqrt(1 - ((y - G.spring) / G.ry) ** 2) + 3 : xa + 2), x1 = y < G.spring ? G.cx + G.rx * Math.sqrt(1 - ((y - G.spring) / G.ry) ** 2) - 3 : G.xR - 2;
    if (x1 - x0 < 12) continue;
    s.path(`M${f1(x0)} ${y - 4}H${f1(x1)}V${y + 4}H${f1(x0)}Z`, C.bronze, { sw: 1.8 });
    for (let x = x0 + 8; x < x1 - 4; x += 20) s.circ(x, y, 2.6, C.bronzeL, { stroke: I, sw: 1 });
  }
  // Tuerkante: man sieht die Dicke
  s.path(poly([[xa, yArch(xa)], [xa + 8, yArch(xa + 8) + 3], [xa + 8, G.bottom], [xa, G.bottom]]), C.woodL, { sw: 2.2 });
});
gate('tor-0', (s) => { // ganz offen: nur noch die Kante des Fluegels rechts
  s.path(`M${G.xR - 14} ${f1(yArch(G.xR - 14))}Q${G.xR - 2} ${230} ${G.xR} ${G.spring}V${G.bottom}H${G.xR - 14}Z`, C.wood, { sw: 3 });
  s.path(`M${G.xR - 14} ${f1(yArch(G.xR - 14))}l5 3V${G.bottom}h-5z`, C.woodL, { sw: 1.8 });
  for (const y of [250, 330, 420]) s.path(`M${G.xR - 14} ${y - 4}H${G.xR}v8h-14z`, C.bronze, { sw: 1.6 });
});
// ---------- Licht in den Ritzen (pulsiert) ----------
for (let n = 1; n <= 5; n++) gate(`ritzen-${n}`, (s) => {
  const xa = G.xL + GAP[n], k = [0, 1, 1, 0.95, 0.85, 0.6][n];
  const outline = poly([[xa, G.bottom - 1], ...archPts(xa), [G.xR, G.bottom - 1]]).replace('Z', '');
  s.line(outline, C.glow, 9 * k, { op: 0.45 }); s.line(outline, C.glowL, 3 * k);
  const seams = [[832, 206, 250], [890, 258, 318], [862, 344, 402], [928, 300, 344], [830, 396, 436], [896, 410, 438]];
  for (const [x, y0, y1] of seams.slice(0, 2 + (5 - n))) if (x > xa + 10) { s.line(`M${x} ${y0}l1 ${(y1 - y0) / 2}l-2 ${(y1 - y0) / 2}`, C.glow, 7 * k, { op: 0.45 }); s.line(`M${x} ${y0}l1 ${(y1 - y0) / 2}l-2 ${(y1 - y0) / 2}`, C.glowL, 2.2); }
  // Strahlen aus dem Spalt
  const len = 22 + (5 - n) * 8;
  for (const [y, dy] of [[250, -8], [318, 0], [384, 9]]) flat(s, `M${xa - 1} ${y - 4}L${xa - len} ${y + dy - 9}L${xa - len} ${y + dy + 9}L${xa - 1} ${y + 4}Z`, C.glowL, 0.22 * k + 0.05);
});
// ---------- Auge(n) ----------
export function auge(s, x, y, w, h, zu = false, brow = true) {
  if (!zu) {
    s.path(`M${x - w / 2} ${y}Q${x} ${y - h * 0.62} ${x + w / 2} ${y}Q${x} ${y + h * 0.58} ${x - w / 2} ${y}Z`, C.cream, { sw: 2.4 });
    s.circ(x - w * 0.06, y, h * 0.31, '#7b9a46', { stroke: I, sw: 1.4 }); s.circ(x - w * 0.06, y, h * 0.16, I, NO); s.circ(x - w * 0.14, y - h * 0.13, h * 0.1, '#ffffff', NO);
    s.path(`M${x - w / 2 - 1} ${y - 1}Q${x} ${y - h * 0.72} ${x + w / 2 + 1} ${y - 1}Q${x} ${y - h * 0.3} ${x - w / 2 - 1} ${y - 1}Z`, C.skinL, { sw: 2.2 }); // schweres Lid
  } else {
    s.path(`M${x - w / 2} ${y}Q${x} ${y - h * 0.62} ${x + w / 2} ${y}Q${x} ${y + h * 0.58} ${x - w / 2} ${y}Z`, C.skinL, { sw: 2.2 });
    s.line(`M${x - w / 2} ${y}Q${x} ${y + h * 0.36} ${x + w / 2} ${y}`, I, 2.4);
  }
  s.line(`M${x - w * 0.45} ${y + h * 0.66}Q${x} ${y + h * 0.82} ${x + w * 0.45} ${y + h * 0.64}`, C.skinD, 1.8);
  if (brow) { s.path(`M${x - w * 0.66} ${y - h * 0.62}Q${x - w * 0.1} ${y - h * 1.35} ${x + w * 0.66} ${y - h * 0.8}Q${x + w * 0.1} ${y - h * 0.8} ${x - w * 0.66} ${y - h * 0.62}Z`, C.mossL, { sw: 2 }); }
}
const AUGEN = { 3: [[797, 250, 28, 20]], 2: [[800, 250, 31, 22]], 1: [[809, 252, 36, 25]] };
for (const [n, list] of Object.entries(AUGEN)) { gate(`auge-${n}`, (s) => list.forEach((a) => auge(s, ...a))); gate(`lid-${n}`, (s) => list.forEach((a) => auge(s, ...a, true))); }
// ---------- Finger um die Kante ----------
export function finger(s, r, x, y, len, h) {
  s.path(`M${x - 8} ${y - h / 2}Q${x + len * 0.4} ${y - h / 2 - 4} ${x + len - 6} ${y - h / 2}Q${x + len + 6} ${y} ${x + len - 6} ${y + h / 2}Q${x + len * 0.4} ${y + h / 2 + 3} ${x - 8} ${y + h / 2}Z`, C.skin, { sw: 2.8 });
  flat(s, `M${x - 4} ${y - h / 2 + 2}Q${x + len * 0.4} ${y - h / 2 - 1} ${x + len - 8} ${y - h / 2 + 2}Q${x + len * 0.4} ${y - 1} ${x - 4} ${y - 1}Z`, C.skinL);
  s.line(`M${x + len * 0.3} ${y - h / 2 + 1}q4 ${h / 2} 0 ${h - 2}M${x + len * 0.66} ${y - h / 2 + 1}q4 ${h / 2} 0 ${h - 2}`, C.skinD, 1.8);
  s.path(`M${x + len - 13} ${y - h * 0.24}Q${x + len - 3} ${y - h * 0.3} ${x + len - 2} ${y + 1}Q${x + len - 5} ${y + h * 0.28} ${x + len - 13} ${y + h * 0.22}Z`, C.beardL, { sw: 1.6 });
}
gate('finger-2', (s, r) => { [[378, 38], [397, 46], [416, 42]].forEach(([y, l]) => finger(s, r, G.xL + GAP[2], y, l, 18)); moos(s, G.xL + GAP[2] + 8, 372, 9, 4, r); });
gate('finger-1', (s, r) => { [[348, 40], [367, 52], [387, 56], [407, 46]].forEach(([y, l]) => finger(s, r, G.xL + GAP[1], y, l, 19)); moos(s, G.xL + GAP[1] + 10, 342, 10, 4, r); });
// ---------- Riegel ----------
function riegel(s, god, x0, y0, x1, y1) {
  const L = Math.hypot(x1 - x0, y1 - y0), u = [(x1 - x0) / L, (y1 - y0) / L], n = [-u[1], u[0]];
  const at = (t, k = 0) => [x0 + u[0] * t + n[0] * k, y0 + u[1] * t + n[1] * k];
  const q = (t0, t1, k0, k1) => poly([at(t0, k0), at(t1, k0), at(t1, k1), at(t0, k1)]);
  s.path(q(3, L + 3, -4, 13), C.shade, { ...NO, op: 0.34 });
  s.path(q(0, L, -8, 8), C[god], { sw: 2.8 });
  flat(s, q(2, L - 2, -6.2, -3), C.cream, 0.75); flat(s, q(2, L - 2, 3, 6.6), C.shade, 0.35);
  for (const t of [8, L - 8]) { s.path(q(t - 6, t + 6, -10, 10), C.bronzeD, { sw: 2.4 }); for (const k of [-5.6, 5.6]) { const [px, py] = at(t, k); s.circ(px, py, 2.2, C.bronzeL, NO); } }
  for (const t of [Math.min(42, L * 0.45), L - 34]) { const [px, py] = at(t); s.circ(px, py, 10.5, C.cream, { stroke: I, sw: 2.4 }); symbol(s, god, px, py, 0.86, C.ink, 2.3); }
}
for (const b of BOLTS) gate(`riegel-${b.god}`, (s) => {
  riegel(s, b.god, 772, b.y, 964, b.y);
  if (b.god === 'brontar') { s.path(`M766 ${b.y - 6}H756V${b.y + 6}H766Z`, C.bronze, { sw: 2.4 }); s.circ(753, b.y, 9, C.gold, { stroke: I, sw: 2.8 }); s.circ(753, b.y, 3.5, C.goldD, NO); }
});
const LIEGT = { anemor: [862, 443, 958, 440], pyrrheus: [756, 446, 850, 441], chionea: [936, 462, 1028, 444], selandra: [990, 450, 1002, 356], brontar: [1010, 452, 1038, 362] };
for (const b of BOLTS) gate(`liegt-${b.god}`, (s) => riegel(s, b.god, ...LIEGT[b.god]));
// ---------- Orogas: das freundliche Gesicht ----------
function gesicht(s, r) {
  const X = 854;
  // Schultern und Gewand
  s.path(`M${X - 68} 440Q${X - 66} 392 ${X - 34} 378L${X + 46} 376Q${X + 80} 394 ${X + 82} 440Z`, C.skin, { sw: 3 });
  s.path(`M${X - 66} 440Q${X - 62} 400 ${X - 38} 386Q${X + 10} 430 ${X + 70} 392Q${X + 80} 410 ${X + 82} 440Z`, C.robe, { sw: 3 });
  s.line(`M${X - 38} 389Q${X + 10} 432 ${X + 68} 396`, C.gold, 5);
  // Haarlocken hinten
  const locke = (x, y, rad, dir) => { s.path(blob(x, y, rad, rad, 8, 0.1, r), C.beard, { sw: 2.6 }); s.line(`M${x - dir * rad * 0.5} ${y + rad * 0.25}q${dir * rad * 0.1} ${-rad * 0.9} ${dir * rad * 0.8} ${-rad * 0.55}q${dir * rad * 0.45} ${rad * 0.35} 0 ${rad * 0.7}q${-dir * rad * 0.45} ${rad * 0.1} ${-dir * rad * 0.35} ${-rad * 0.3}`, C.beardD, 2); flat(s, blob(x - rad * 0.3, y - rad * 0.45, rad * 0.4, rad * 0.25, 6, 0.2, r), C.beardL); };
  for (const [x, y, rad, d] of [[X - 46, 236, 18, -1], [X + 46, 234, 19, 1], [X - 60, 262, 19, -1], [X + 62, 262, 20, 1], [X - 64, 296, 18, -1], [X + 66, 298, 19, 1], [X - 56, 326, 15, -1], [X + 60, 330, 15, 1], [X - 20, 222, 20, -1], [X + 20, 222, 20, 1]]) locke(x, y, rad, d);
  // Ohren, Gesicht
  for (const k of [-1, 1]) s.path(`M${X + k * 46} 274q${k * 16} -6 ${k * 14} 14q${-k * 2} 14 ${-k * 14} 10Z`, C.skinL, { sw: 2.4 });
  s.path(`M${X - 49} 262Q${X - 50} 226 ${X} 224Q${X + 50} 226 ${X + 49} 262Q${X + 54} 320 ${X + 24} 344H${X - 24}Q${X - 54} 320 ${X - 49} 262Z`, C.skin, { sw: 3.2 });
  flat(s, `M${X - 42} 256Q${X - 40} 232 ${X - 4} 229Q${X + 20} 230 ${X + 30} 238Q${X - 10} 240 ${X - 24} 256Q${X - 36} 272 ${X - 42} 300Q${X - 48} 276 ${X - 42} 256Z`, C.skinL);
  s.line(`M${X + 30} 236l6 9l-2 8M${X - 40} 306l8 4l1 9`, C.skinD, 1.8);
  for (const k of [-1, 1]) flat(s, blob(X + k * 30, 298, 11, 8, 8, 0.1, r), '#d89a86', 0.55);
  // Augen, Brauen
  auge(s, X - 22, 270, 24, 17, false, false); auge(s, X + 22, 270, 24, 17, false, false);
  for (const k of [-1, 1]) { s.path(`M${X + k * 6} 255Q${X + k * 22} 238 ${X + k * 41} 251Q${X + k * 38} 256 ${X + k * 34} 254Q${X + k * 20} 248 ${X + k * 6} 255Z`, C.mossL, { sw: 2.2 }); }
  // Nase
  s.path(`M${X - 7} 262Q${X - 9} 282 ${X - 16} 294Q${X - 17} 306 ${X} 306Q${X + 17} 306 ${X + 16} 294Q${X + 9} 282 ${X + 7} 262`, C.skinL, { sw: 2.8 });
  flat(s, `M${X + 4} 272Q${X + 8} 286 ${X + 13} 295Q${X + 13} 302 ${X + 3} 303Q${X + 10} 294 ${X + 4} 272Z`, C.skin);
  // Bart
  s.path(`M${X - 46} 310Q${X - 62} 350 ${X - 38} 372Q${X - 46} 392 ${X - 20} 400Q${X - 14} 426 ${X + 4} 418Q${X + 22} 432 ${X + 30} 404Q${X + 52} 398 ${X + 44} 374Q${X + 66} 352 ${X + 46} 308Q${X + 24} 330 ${X} 320Q${X - 24} 330 ${X - 46} 310Z`, C.beard, { sw: 3.2 });
  for (const [x, y, rad, d] of [[X - 36, 348, 13, -1], [X + 36, 348, 13, 1], [X - 22, 378, 14, -1], [X + 22, 380, 14, 1], [X, 356, 15, 1], [X + 4, 396, 13, 1]]) locke(x, y, rad, d);
  moos(s, X - 8, 388, 15, 9, r); moos(s, X + 34, 366, 10, 6, r); moos(s, X - 42, 336, 9, 5, r);
  // Laecheln und Schnurrbart
  s.path(`M${X - 17} 325Q${X} 340 ${X + 17} 325Q${X} 331 ${X - 17} 325Z`, '#7c3f36', { sw: 2.4 });
  for (const k of [-1, 1]) s.path(`M${X} 308Q${X + k * 20} 300 ${X + k * 34} 315Q${X + k * 44} 324 ${X + k * 54} 314Q${X + k * 56} 334 ${X + k * 36} 333Q${X + k * 20} 322 ${X} 321Z`, C.beardL, { sw: 2.6 });
  // Stirnband, Lorbeer, Blueten
  s.path(`M${X - 48} 244Q${X} 222 ${X + 48} 244L${X + 47} 233Q${X} 209 ${X - 47} 233Z`, C.gold, { sw: 2.6 });
  for (let i = -3; i <= 3; i++) { const x = X + i * 12, y = 228 + i * i * 1.15; s.line(`M${x - 4} ${y + 3}v-6h8v4h-4`, C.goldD, 1.5); }
  for (let i = 0; i < 12; i++) { const k = i < 6 ? -1 : 1, j = i % 6; const x = X + k * (10 + j * 8.6), y = 209 + j * j * 0.9; s.path(`M${x} ${y}q${k * 4} -14 ${k * 15} -13q${-k * 1} 12 ${-k * 15} 13Z`, j % 2 ? C.mossL : C.moss, { sw: 1.8 }); }
  for (const [x, y] of [[X - 36, 214], [X - 46, 232], [X + 42, 222]]) { for (let k = 0; k < 5; k++) s.circ(x + Math.cos(k * 1.257) * 4.6, y + Math.sin(k * 1.257) * 4.6, 3.8, C.cream, { stroke: I, sw: 1.3 }); s.circ(x, y, 2.6, C.gold, NO); }
  // Brosche
  s.circ(X - 48, 412, 11, C.gold, { stroke: I, sw: 2.6 }); s.line(`M${X - 52} 418Q${X - 48} 410 ${X - 44} 405`, C.goldD, 2);
  // Haende: er haelt sich schuechtern am Rahmen fest
  [[362, 30], [380, 36], [398, 34]].forEach(([y, l]) => finger(s, r, 778, y, l, 17));
}
gate('gesicht', gesicht);
gate('lid-0', (s) => { auge(s, 832, 270, 24, 17, true, false); auge(s, 876, 270, 24, 17, true, false); });
save('winkhand', (s, r) => { // rechte Hand winkt ueber die Schwelle
  s.path('M924 396Q920 362 934 352H966Q978 366 972 398Q950 410 924 396Z', C.skin, { sw: 3 });
  [[928, 352, 20], [942, 346, 30], [956, 346, 30], [969, 354, 20]].forEach(([x, y, h]) => s.path(`M${x - 6} ${y + 6}V${y - h + 6}Q${x} ${y - h - 3} ${x + 6} ${y - h + 6}V${y + 6}Z`, C.skin, { sw: 2.4 }));
  flat(s, 'M928 366Q936 356 952 358Q938 368 934 388Q926 380 928 366Z', C.skinL);
  s.path('M922 394Q948 406 974 396L972 410Q948 420 924 408Z', C.bronze, { sw: 2.4 }); s.line('M928 402Q948 410 968 402', C.gold, 3); moos(s, 960, 372, 8, 5, r);
}, G.cx - 20, G.cy);
// ---------- Klopf-Effekte ----------
const RAD = [110, 212, 330, 452, 540, 640];
RAD.forEach((rad, i) => gate(`welle-${i + 1}`, (s, r) => {
  let d = '', pen = false; const P = [];
  for (let a = 95; a <= 265; a += 2) { const t = a * Math.PI / 180; const x = G.cx + Math.cos(t) * rad, y = G.cy + Math.sin(t) * rad * 0.98; const ok = x > -90 && y > -5 && y < 636; if (ok) { d += `${pen ? 'L' : 'M'}${f1(x)} ${f1(y)}`; pen = true; if (a % 14 === 1) P.push([x, y, t]); } else pen = false; }
  const sh = (dx) => d.replace(/([ML])([\d.-]+) /g, (m, c, x) => `${c}${f1(+x + dx)} `);
  s.line(sh(11), C.shade, 9, { op: 0.28 }); s.line(d, C.glow, 11, { op: 0.45 }); s.line(d, C.glowL, 3.5);
  for (const [x, y] of P) { s.path(blob(x - 7, y, 9, 6, 7, 0.35, r), C.cloudLL, { ...NO, op: 0.55 }); stein(s, x - 12 + rr(r, -4, 4), y - 6, 0.38); }
}));
save('staubwolke', (s, r) => { for (const [x, y, rx] of [[-16, 0, 13], [0, -5, 16], [15, 2, 11], [3, 7, 10]]) s.path(blob(x, y, rx, rx * 0.68, 9, 0.2, r), '#f0c9a8', { stroke: C.rock, sw: 1.4, op: 0.8 }); });
save('kiesel', (s) => { s.path('M-4 1L-2 -4L4 -3L5 3L0 5Z', C.rockLL, { sw: 1.8 }); s.path('M7 -9l4 1l-1 4l-4 -1z', C.rockL, { sw: 1.4 }); });
save('gong-klang', (s) => { for (const [r, o] of [[38, .9], [50, .6], [62, .35]]) { s.line(`M${-r * 0.5} ${-r * 0.86}Q${-r * 1.15} 0 ${-r * 0.5} ${r * 0.86}`, C.goldL, 3, { op: o }); s.line(`M${r * 0.5} ${-r * 0.86}Q${r * 1.15} 0 ${r * 0.5} ${r * 0.86}`, C.goldL, 3, { op: o }); } });
save('tee-ringe', (s) => { s.ell(0, 0, 9, 2.4, null, { stroke: C.bronzeL, sw: 1.6 }); s.ell(0, 0, 18, 4.6, null, { stroke: C.glowL, sw: 1.4 }); });
save('klopfstern', (s) => { s.path('M0 -15L4 -5L15 0L4 5L0 15L-4 5L-15 0L-4 -5Z', C.glowL, { stroke: C.goldD, sw: 1.8 }); });
save('bereit-ring', (s) => { s.circ(0, 0, 22, null, { stroke: C.glow, sw: 7, op: 0.45 }); s.circ(0, 0, 21, null, { stroke: C.glowL, sw: 2.6 }); });
save('taumel', (s) => { for (const [x, y] of [[-12, 0], [0, -6], [12, 0]]) s.path(`M${x} ${y - 6}L${x + 2} ${y - 1.6}L${x + 6.6} ${y - 1.4}L${x + 3} ${y + 1.6}L${x + 4.2} ${y + 6}L${x} ${y + 3.6}L${x - 4.2} ${y + 6}L${x - 3} ${y + 1.6}L${x - 6.6} ${y - 1.4}L${x - 2} ${y - 1.6}Z`, C.gold, { sw: 1.4 }); });
// ---------- Stimmung ----------
for (const g of GODS) save(`fahne-${g}`, (s) => {
  s.path('M0 0Q16 -6 30 0Q42 5 52 2L42 15L54 30Q42 34 30 28Q16 22 0 28Z', C[g], { sw: 2.6 });
  flat(s, 'M28 1Q40 6 50 4L42 11Q36 10 30 9Z', C.cream, 0.55); flat(s, 'M2 22Q18 17 32 24Q42 28 50 29Q40 32 30 27Q16 21 2 26Z', C.shade, 0.3);
  symbol(s, g, 18, 13, 1.05, C.ink, 2.2);
});
save('flamme', (s) => {
  s.path('M-11 0Q-14 -12 -5 -18Q-4 -10 0 -12Q-3 -24 5 -31Q6 -19 11 -15Q16 -7 10 1Q0 5 -11 0Z', C.flame, { sw: 2.2 });
  flat(s, 'M-6 0Q-8 -8 -2 -12Q0 -6 3 -8Q2 -16 6 -20Q8 -10 9 -6Q8 1 -6 0Z', C.flameM); flat(s, 'M-2 0Q-2 -6 2 -9Q6 -3 3 0Z', C.flameC);
});
save('dampf', (s) => { s.line('M0 0q-9 -10 0 -19q8 -9 0 -19', C.cream, 4.4, { op: 0.7 }); });
save('funkel', (s) => { s.path('M0 -9Q1.5 -1.5 9 0Q1.5 1.5 0 9Q-1.5 1.5 -9 0Q-1.5 -1.5 0 -9Z', '#fff8d0', { stroke: C.goldD, sw: 1.1 }); });
save('vogel', (s) => { s.path('M-12 -2Q-6 -8 0 -1Q6 -8 12 -2Q6 -3 2 3Q0 5 -2 3Q-6 -3 -12 -2Z', C.cream, { sw: 1.8 }); });
save('falter', (s) => { for (const k of [-1, 1]) { s.path(`M0 0Q${k * 4} -10 ${k * 10} -7Q${k * 11} -1 ${k * 2} 1Q${k * 9} 3 ${k * 6} 7Q${k * 2} 7 0 1Z`, C.selandra, { sw: 1.5 }); s.circ(k * 6, -4, 1.6, C.cream, NO); } s.line('M0 -3V5', I, 2); });
save('maus', (s) => { // klopft an ihrer eigenen kleinen Tuer zurueck
  s.ell(5, 1, 8, 2.4, C.shade, { op: 0.35 }); s.line('M10 -2q8 0 7 -7', '#a58a86', 1.6);
  s.path('M-1 0Q-2 -9 5 -10Q12 -9 11 0Z', '#c9b4ac', { sw: 1.6 }); s.circ(2, -12, 4.4, '#c9b4ac', { stroke: I, sw: 1.5 }); s.circ(5, -16, 2.8, '#e0a8a0', { stroke: I, sw: 1.3 }); s.circ(0, -13, 0.9, I, NO);
});
save('mausarm', (s) => { s.line('M0 0L-6 -3', I, 3.6); s.line('M0 0L-6 -3', '#c9b4ac', 1.6); });
save('wolke', (s) => {
  s.path('M-70 0Q-74 -16 -48 -16Q-46 -34 -22 -30Q-6 -48 18 -34Q42 -40 48 -20Q72 -20 70 0Q0 12 -70 0Z', C.cloud, { sw: 2.4 });
  flat(s, 'M-54 -14Q-48 -30 -22 -27Q-6 -44 16 -31Q38 -36 44 -20Q14 -24 0 -22Q-22 -10 -54 -14Z', C.cloudL); flat(s, 'M-16 -31Q-4 -41 10 -33Q-4 -34 -16 -31Z', C.cloudLL);
});

// ---------- Positionen und Bewegung ----------
const P = {
  _info: 'Eintrag: [Figur, x, y, Bewegung, Verzug s, Massstab]. Rahmen-px. Tor-Figuren haben ihren Ursprung in (868,318).',
  tor: [G.cx, G.cy],
  stimmung: [
    ['wolke', -230, 130, 'wolke', 0, 1], ['wolke', -270, 372, 'wolke', 11, 1.3], ['wolke', -190, 560, 'wolke', 23, 1.1], ['wolke', 20, 678, 'wolke', 7, .8], ['wolke', 520, 684, 'wolke', 31, .7], ['wolke', -250, 30, 'wolke', 17, .8],
    ['fahne-anemor', -64, 478, 'fahne', 0, 1], ['fahne-pyrrheus', -28, 506, 'fahne', .4, 1], ['fahne-chionea', 12, 458, 'fahne', .8, 1], ['fahne-selandra', 992, 196, 'fahne', 1.2, 1], ['fahne-brontar', 998, 392, 'fahne', 1.6, 1],
    ['flamme', 211, 197, 'flackern', 0, 1.25], ['flamme', 199, 199, 'flackern', .3, .75], ['flamme', 224, 199, 'flackern', .6, .8], ['flamme', 46, 619, 'flackern', .2, .9], ['flamme', 748, 252, 'flackern', .5, .62], ['flamme', 988, 252, 'flackern', .1, .62],
    ['dampf', 318, 462, 'dampf', 0, 1], ['dampf', 334, 464, 'dampf', 1.4, .8], ['dampf', 299, 454, 'dampf', 2.3, .7],
    ['funkel', 211, 2, 'funkel', 0, 1], ['funkel', 169, 36, 'funkel', 1.3, .8], ['funkel', 89, 388, 'funkel', 2.1, .9], ['funkel', 650, 433, 'funkel', 3.2, 1], ['funkel', 914, 66, 'funkel', .7, 1.1], ['funkel', 543, 110, 'funkel', 2.6, .8],
    ['vogel', 300, 34, 'kreisen', 0, .9], ['vogel', 330, 22, 'kreisen', 3, .7], ['vogel', -190, 210, 'kreisen', 6, 1],
    ['falter', 548, 194, 'falter', 0, .9], ['falter', 506, 160, 'falter', 2.5, .7], ['falter', 62, 440, 'falter', 1.2, .7],
  ],
  gebaeude: [['maus', 756, 449, 'still', 0, 1], ['mausarm', 757, 441, 'klopfen', 0, 1]],
  staubfall: [[780, 190], [858, 160], [936, 196], [750, 244], [758, 446], [952, 444]],
  gong: [89, 399], tee: [325, 469], schlussstein: [868, 180],
  wellen: [1, 2, 3, 4, 5, 6],
  riegel: BOLTS,
};
const M = {
  _info: 'Sekunden, Rahmen-px, Deckkraft 0..1. Bei prefers-reduced-motion steht alles, Wellen/Staub/Partikel aus.',
  wolke: { periodeS: 46, wegPx: 60 }, fahne: { periodeS: 1.7, stauchung: 0.82, neigungGrad: 5 }, flackern: { periodeS: 0.55, skalaY: 1.18 },
  dampf: { periodeS: 3.6, steigPx: 34 }, funkel: { periodeS: 4.2 }, kreisen: { periodeS: 16, rx: 70, ry: 18 }, falter: { periodeS: 7, wegPx: 18, flugelS: 0.28 },
  ritzen: { periodeS: 2.4, deckkraft: [0.55, 1] }, goldstaub: { anzahl: 80, lebenS: 9, radiusPx: [1.4, 2.8], farbe: '#ffe6a0', driftPx: [-70, -30] },
  lidschlag: { periodeS: 5.2, dauerS: 0.18 }, winken: { periodeS: 1.4, grad: 12, drehpunkt: [968, 404] },
  leisesKlopfen: { alleS: 3.4, dauerS: 0.5, ausschlagPxJeZustand: [0, 4.5, 3.6, 2.8, 2, 1.4], staubStueck: 3 },
  grossesKlopfen: { beuleS: 0.7, beulePx: 9, wellenVerzugS: 0.11, welleSichtbarS: 0.5, stolpernS: 1.1, stolpernGrad: 22, stolpernHuepfPx: 10, nachklangS: 2.2, ladezeitS: 25, hinweis: 'Zahlen Platzhalter, Werte entscheidet der Mensch' },
  maus: { alleS: 3.4, verzugS: 0.9 },
};
fs.writeFileSync(D + 'orogas-klopft-positions.json', JSON.stringify(P, null, 1));
fs.writeFileSync(D + 'orogas-klopft-motion.json', JSON.stringify(M, null, 1));
console.log('figures', fs.readdirSync(D + 'figures').length);
