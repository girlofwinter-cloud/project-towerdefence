// Bauteile: Säule (ionisch, nach dem Inselbild), Thron, Tempelgiebel, Pilgerboot, Seerose u. a.
import { C, S, f1, smooth, blob, rng, star4 } from './lib.mjs';

// Säule: (x, base) = Fußmitte, w = Schaftbreite, h = Höhe bis Kapitell; broken = Bruchkante statt Kapitell
export function saeule(s, x, base, w, h, { broken = false, shadow = true, gold = true } = {}) {
  const hw = w / 2, top = base - h;
  if (shadow) s.ell(x - w * 0.55, base + w * 0.14, w * 1.35, w * 0.34, C.shade, { op: 0.3 });
  // Plinthe und Basis
  s.path(`M${x - hw * 1.55} ${base}L${x - hw * 1.45} ${base - w * 0.24}H${x + hw * 1.45}L${x + hw * 1.55} ${base}Q${x} ${base + w * 0.14} ${x - hw * 1.55} ${base}Z`, C.m, { sw: 2.6 });
  s.path(`M${x - hw * 1.22} ${base - w * 0.24}Q${x - hw * 1.3} ${base - w * 0.44} ${x - hw * 1.02} ${base - w * 0.48}H${x + hw * 1.02}Q${x + hw * 1.3} ${base - w * 0.44} ${x + hw * 1.22} ${base - w * 0.24}Z`, C.mL, { sw: 2.2 });
  const b = base - w * 0.48, tp = broken ? top : top + w * 0.34;
  const bruch = broken ? `L${x - hw * 0.5} ${tp + w * 0.26}L${x - hw * 0.1} ${tp - w * 0.1}L${x + hw * 0.35} ${tp + w * 0.34}L${x + hw * 0.88} ${tp + w * 0.04}` : `L${x + hw * 0.84} ${tp}`;
  s.path(`M${x - hw * 0.98} ${b}L${x - hw * 0.86} ${tp}${bruch}L${x + hw * 0.98} ${b}Q${x} ${b + w * 0.1} ${x - hw * 0.98} ${b}Z`, C.m, { sw: 2.6 });
  s.flat(`M${x + hw * 0.34} ${b}L${x + hw * 0.3} ${tp + w * 0.2}L${x + hw * 0.76} ${tp + w * 0.2}L${x + hw * 0.88} ${b}Z`, C.mD);
  s.flat(`M${x - hw * 0.78} ${b - 1}L${x - hw * 0.68} ${tp + w * 0.2}L${x - hw * 0.34} ${tp + w * 0.2}L${x - hw * 0.4} ${b - 1}Z`, C.mL);
  for (const k of [-0.1, 0.3, 0.64]) s.line(`M${x + hw * k} ${b - 3}L${x + hw * k * 0.9} ${tp + w * 0.4}`, C.mS, Math.max(1.1, w * 0.05), 0.8);
  if (h > 90) s.line(`M${x - hw * 0.9} ${base - h * 0.45}q${hw * 0.8} ${w * 0.1} ${hw * 1.8} -1M${x - 2} ${base - h * 0.45}l${-w * 0.14} ${w * 0.22}l${w * 0.1} ${w * 0.2}`, C.mLine, 1.6);
  if (broken) return;
  if (gold) { s.rect(x - hw * 0.92, tp - w * 0.02, w * 0.92, w * 0.2, C.gold, { stroke: C.ink, sw: 2 }); }
  // Kapitell mit Voluten
  s.path(`M${x - hw * 1.28} ${top + w * 0.3}Q${x} ${top + w * 0.14} ${x + hw * 1.28} ${top + w * 0.3}L${x + hw * 1.3} ${top + w * 0.02}H${x - hw * 1.3}Z`, C.mL, { sw: 2.4 });
  for (const sg of [-1, 1]) { s.circ(x + sg * hw * 1.08, top + w * 0.2, w * 0.19, C.mL, { stroke: C.ink, sw: 2 }); s.circ(x + sg * hw * 1.08, top + w * 0.2, w * 0.07, C.mD); }
  s.rect(x - hw * 1.45, top - w * 0.14, w * 1.45, w * 0.16, C.m, { stroke: C.ink, sw: 2.2 });
}

// Thron (Rückansicht frontal): (x, base) Fußmitte, k Maßstab (Breite 26*k, Höhe 36*k). seat = Kissenfarbe
export function thron(s, x, base, k, seat, { gold = C.gold, op = 1, body = C.mL } = {}) {
  const o = { stroke: C.ink, sw: 1.7 * Math.min(1.2, k), op };
  s.path(`M${x - 11 * k} ${base - 12 * k}L${x - 10 * k} ${base - 28 * k}Q${x - 9 * k} ${base - 37 * k} ${x} ${base - 38 * k}Q${x + 9 * k} ${base - 37 * k} ${x + 10 * k} ${base - 28 * k}L${x + 11 * k} ${base - 12 * k}Z`, gold, o);
  s.path(`M${x - 6.5 * k} ${base - 13 * k}V${base - 27 * k}Q${x} ${base - 34 * k} ${x + 6.5 * k} ${base - 27 * k}V${base - 13 * k}Z`, seat, { ...o, sw: 1.2 });
  s.circ(x, base - 39 * k, 2.6 * k, gold, { ...o, sw: 1.2 });
  s.path(`M${x - 13 * k} ${base - 14 * k}H${x + 13 * k}L${x + 12 * k} ${base - 8 * k}H${x - 12 * k}Z`, body, o);
  for (const sg of [-1, 1]) {
    s.path(`M${x + sg * 12 * k} ${base - 8 * k}L${x + sg * 11 * k} ${base}H${x + sg * 7 * k}L${x + sg * 7 * k} ${base - 8 * k}Z`, body, o);
    s.path(`M${x + sg * 9 * k} ${base - 14 * k}V${base - 21 * k}H${x + sg * 15 * k}V${base - 18 * k}H${x + sg * 12 * k}V${base - 14 * k}Z`, gold, { ...o, sw: 1.3 });
  }
}

// Kleines Pilgerboot aus Schilf (Riesenmaß)
export function boot(s, x, y, dir = 1, sail = C.cream) {
  s.ell(x, y + 5, 20, 4, C.shade, { op: 0.3 });
  s.path(`M${x - 17 * dir} ${y - 3}Q${x - 8 * dir} ${y + 9} ${x + 8 * dir} ${y + 5}Q${x + 15 * dir} ${y + 1} ${x + 20 * dir} ${y - 8}Q${x + 8 * dir} ${y - 1} ${x - 17 * dir} ${y - 3}Z`, C.wood, { sw: 2.2 });
  s.line(`M${x - 2} ${y - 1}V${y - 20}`, C.ink, 2.4);
  s.path(`M${x - 1} ${y - 20}Q${x + 12 * dir} ${y - 14} ${x + 10 * dir} ${y - 5}L${x - 1} ${y - 5}Z`, sail, { sw: 1.8 });
  s.circ(x - 9 * dir, y - 8, 3, '#e8b988', { stroke: C.ink, sw: 1.4 });
  s.path(`M${x - 13 * dir} ${y - 1}Q${x - 9 * dir} ${y - 9} ${x - 5 * dir} ${y - 1}Z`, C.tent, { sw: 1.5 });
}

export function seerose(s, x, y, k, flower = false) {
  s.path(`M${x} ${y}L${x + 10 * k} ${y - 3 * k}Q${x + 12 * k} ${y + 6 * k} ${x} ${y + 6 * k}Q${x - 12 * k} ${y + 5 * k} ${x - 10 * k} ${y - 2 * k}Q${x - 5 * k} ${y - 6 * k} ${x + 4 * k} ${y - 5 * k}Z`, C.moss, { sw: 1.6 });
  if (!flower) return;
  for (const [dx, dy] of [[-4, -1], [4, -1], [0, -4], [-2, 2], [2, 2]]) s.ell(x + dx * k, y + dy * k - 2, 2.8 * k, 2 * k, '#fdeef0', { stroke: C.ink, sw: 1 });
  s.circ(x, y - 2, 1.7 * k, C.gold);
}

export function fels(s, x, y, k) {
  s.ell(x - 3 * k, y + 3 * k, 17 * k, 4.5 * k, C.shade, { op: 0.3 });
  s.path(`M${x - 14 * k} ${y}L${x - 9 * k} ${y - 11 * k}L${x + 3 * k} ${y - 14 * k}L${x + 13 * k} ${y - 7 * k}L${x + 14 * k} ${y}Q${x} ${y + 4 * k} ${x - 14 * k} ${y}Z`, C.stone, { sw: 2.2 });
  s.flat(`M${x - 8 * k} ${y - 10 * k}L${x + 3 * k} ${y - 13 * k}L${x + 1 * k} ${y - 6 * k}Z`, C.stoneL);
  s.flat(`M${x + 4 * k} ${y - 12 * k}L${x + 12 * k} ${y - 6 * k}L${x + 13 * k} ${y - 1}L${x + 5 * k} ${y}Z`, C.stoneD);
}

export function busch(s, x, y, k, col = '#6f9a58') {
  s.ell(x - 5 * k, y + 2, 20 * k, 4 * k, C.shade, { op: 0.28 });
  s.path(`M${x - 17 * k} ${y}Q${x - 24 * k} ${y - 12 * k} ${x - 12 * k} ${y - 16 * k}Q${x - 6 * k} ${y - 28 * k} ${x + 5 * k} ${y - 21 * k}Q${x + 18 * k} ${y - 24 * k} ${x + 17 * k} ${y - 11 * k}Q${x + 24 * k} ${y - 2 * k} ${x + 12 * k} ${y}Q${x} ${y + 4 * k} ${x - 17 * k} ${y}Z`, col, { sw: 2.4 });
  s.flat(`M${x - 13 * k} ${y - 13 * k}Q${x - 5 * k} ${y - 25 * k} ${x + 5 * k} ${y - 19 * k}Q${x - 3 * k} ${y - 17 * k} ${x - 13 * k} ${y - 13 * k}Z`, '#a5c474');
}

export function zypresse(s, x, y, k = 1) {
  s.ell(x - 14 * k, y + 2, 22 * k, 4.5 * k, C.shade, { op: 0.26 });
  s.path(`M${x - 3 * k} ${y}V${y - 10 * k}H${x + 3 * k}V${y}Z`, C.wood, { sw: 2 });
  s.path(`M${x} ${y - 70 * k}Q${x + 14 * k} ${y - 48 * k} ${x + 13 * k} ${y - 26 * k}Q${x + 11 * k} ${y - 7 * k} ${x} ${y - 6 * k}Q${x - 11 * k} ${y - 7 * k} ${x - 13 * k} ${y - 26 * k}Q${x - 14 * k} ${y - 48 * k} ${x} ${y - 70 * k}Z`, '#4f8a5c', { sw: 2.4 });
  s.flat(`M${x + 1} ${y - 66 * k}Q${x + 12 * k} ${y - 46 * k} ${x + 11 * k} ${y - 26 * k}Q${x + 10 * k} ${y - 12 * k} ${x + 3 * k} ${y - 9 * k}Q${x + 7 * k} ${y - 30 * k} ${x + 1} ${y - 66 * k}Z`, '#79ab68');
}
