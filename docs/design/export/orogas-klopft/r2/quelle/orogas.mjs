import { C, S, blob, rng, f1, NO, flat } from './r1/lib.mjs';
import { moos } from './r1/teile.mjs';
const I = C.ink;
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
export function finger(s, r, x, y, len, h) {
  s.path(`M${x - 8} ${y - h / 2}Q${x + len * 0.4} ${y - h / 2 - 4} ${x + len - 6} ${y - h / 2}Q${x + len + 6} ${y} ${x + len - 6} ${y + h / 2}Q${x + len * 0.4} ${y + h / 2 + 3} ${x - 8} ${y + h / 2}Z`, C.skin, { sw: 2.8 });
  flat(s, `M${x - 4} ${y - h / 2 + 2}Q${x + len * 0.4} ${y - h / 2 - 1} ${x + len - 8} ${y - h / 2 + 2}Q${x + len * 0.4} ${y - 1} ${x - 4} ${y - 1}Z`, C.skinL);
  s.line(`M${x + len * 0.3} ${y - h / 2 + 1}q4 ${h / 2} 0 ${h - 2}M${x + len * 0.66} ${y - h / 2 + 1}q4 ${h / 2} 0 ${h - 2}`, C.skinD, 1.8);
  s.path(`M${x + len - 13} ${y - h * 0.24}Q${x + len - 3} ${y - h * 0.3} ${x + len - 2} ${y + 1}Q${x + len - 5} ${y + h * 0.28} ${x + len - 13} ${y + h * 0.22}Z`, C.beardL, { sw: 1.6 });
}
export function gesicht(s, r) {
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
  for (let i = -3; i <= 3; i++) { const x = X + i * 12, y = 228 + i * i * 1.15; s.circ(x, y, 2.2, C.goldD, { stroke: null, nostroke: true }); }
  for (let i = 0; i < 12; i++) { const k = i < 6 ? -1 : 1, j = i % 6; const x = X + k * (10 + j * 8.6), y = 209 + j * j * 0.9; s.path(`M${x} ${y}q${k * 4} -14 ${k * 15} -13q${-k * 1} 12 ${-k * 15} 13Z`, j % 2 ? C.mossL : C.moss, { sw: 1.8 }); }
  for (const [x, y] of [[X - 36, 214], [X - 46, 232], [X + 42, 222]]) { for (let k = 0; k < 5; k++) s.circ(x + Math.cos(k * 1.257) * 4.6, y + Math.sin(k * 1.257) * 4.6, 3.8, C.cream, { stroke: I, sw: 1.3 }); s.circ(x, y, 2.6, C.gold, NO); }
  // Brosche
  s.circ(X - 48, 412, 11, C.gold, { stroke: I, sw: 2.6 }); s.line(`M${X - 52} 418Q${X - 48} 410 ${X - 44} 405`, C.goldD, 2);
  // Haende: er haelt sich schuechtern am Rahmen fest
  [[362, 30], [380, 36], [398, 34]].forEach(([y, l]) => finger(s, r, 778, y, l, 17));
}
