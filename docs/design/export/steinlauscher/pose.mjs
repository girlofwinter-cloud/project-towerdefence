// Gemeinsame Bewegung der Akteure (Format wie Drei Tore R3): { fig, x, y, art, p, ph, amp, pts, v, s, sx, luft }. Reine Funktionen.
export function pose(a, t) {
  const TAU = Math.PI * 2, wrap = (v) => v - Math.floor(v), clamp = (v) => Math.max(0, Math.min(1, v));
  const along = (pts, u) => { const l = [0]; for (let i = 1; i < pts.length; i++) l.push(l[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const d = u * l[l.length - 1]; let i = 1; while (i < pts.length - 1 && l[i] < d) i++; const k = (d - l[i - 1]) / (l[i] - l[i - 1]); const m = pts[i - 1], n = pts[i]; return [m[0] + (n[0] - m[0]) * k, m[1] + (n[1] - m[1]) * k, n[0] - m[0], n[1] - m[1], l[l.length - 1]]; };
  const q = { x: a.x, y: a.y, sx: a.sx ?? 1, sy: 1, s: a.s ?? 1, rot: 0, al: a.al ?? 1 };
  const w = a.p ? (TAU * t) / a.p + (a.ph ?? 0) : 0;
  switch (a.art) {
    case 'atmen': q.sy = 1 + a.amp * Math.sin(w); break;
    case 'huepfen': { const v = Math.max(0, Math.sin(w)); q.y -= a.amp * v * v; q.sy = 1 + .04 * Math.sin(w * 2); break; }
    case 'wiegen': q.rot = a.amp * Math.sin(w); break;
    case 'wehen': q.sx *= 1 + .16 * Math.sin(w); q.rot = 6 * Math.sin(w * .5 + 1); break;
    case 'nicken': q.rot = -a.amp * Math.max(0, Math.sin(w)); break;
    case 'schlagen': { const u = wrap(t / a.p + (a.ph ?? 0)); q.rot = u < .72 ? -a.amp * Math.sin(u / .72 * Math.PI / 2) : -a.amp * (1 - (u - .72) / .1); if (u > .82) q.rot = 0; break; }
    case 'kreisen': q.x += a.rx * Math.cos(w); q.y += a.ry * Math.sin(w); if (a.dreh) q.sx = Math.sin(w) > 0 ? 1 : -1; break;
    case 'steigen': { const u = wrap(t / a.p + a.ph); q.y -= a.h * u; q.x += a.drift * u + 3 * Math.sin(u * 7); q.s *= .35 + .75 * u; q.al = a.al * (1 - u) * clamp(u * 6); break; }
    case 'flackern': q.sy = 1 + .14 * Math.sin(w) + .06 * Math.sin(w * 2.7); break;
    case 'gehen': { const len = along(a.pts, 0)[4], u = wrap(t * a.v / len + a.ph); const r = along(a.pts, u); q.x = r[0]; q.y = r[1] - 1.6 * Math.abs(Math.sin(t * 6 + a.ph * 40)); q.sx = r[2] < -2 ? -1 : 1; if (a.links) q.sx = -q.sx; q.al = clamp(Math.min(u, 1 - u) * 16); break; }
    case 'fliessen': { const len = along(a.pts, 0)[4], u = wrap(t * a.v / len + a.ph); const r = along(a.pts, u); q.x = r[0]; q.y = r[1]; q.rot = Math.atan2(r[3], r[2]) * 180 / Math.PI; q.al = (a.al ?? 1) * clamp(Math.min(u, 1 - u) * 7); break; }
    case 'glitzern': { const v = Math.max(0, Math.sin(w)); q.al = v * v; q.s *= .5 + .7 * v; break; }
    case 'ring': { const u = wrap(t / a.p + a.ph); q.s *= .5 + .9 * u; q.al = (a.al ?? 1) * (1 - u) * clamp(u * 5); break; }
    case 'flattern': q.x += a.rx * Math.sin(w) + 6 * Math.sin(w * 3); q.y += a.ry * Math.sin(w * 2) - 3 * Math.abs(Math.sin(t * 9 + a.ph)); q.sx = .25 + .75 * Math.abs(Math.sin(t * 13 + a.ph)); break;
    case 'wehtfort': { const u = wrap(t / a.p + a.ph); q.x += a.dx * u; q.y += a.dy * u + 14 * Math.sin(u * 14); q.rot = 720 * u; q.al = clamp(Math.min(u, 1 - u) * 6); break; }
    case 'schwarm': { const v = wrap(t / a.p) / .34; if (v > 1) q.al = 0; else { q.x = a.x + a.dx * v - a.i * 19 - (a.i % 2) * 8; q.y = a.y + a.dy * v + (a.i % 3) * 17 - 60 * Math.sin(Math.PI * v); q.sy = .35 + .65 * Math.abs(Math.sin(t * 11 + a.i)); q.al = clamp(Math.min(v, 1 - v) * 6); q.s = .75; } break; }
  }
  return q;
}
