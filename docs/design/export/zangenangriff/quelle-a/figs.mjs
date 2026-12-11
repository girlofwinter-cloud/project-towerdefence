// Animierte Einzelteile (eigener Ursprung), eigene SVG je Teil; Küstenwacht-Teile werden kopiert
import fs from 'node:fs';
import { Scene, C, INK, f, mensch, kuerbis } from './lib.mjs';
const wrap = (name, els) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; ${name} -->\n${els.join('')}\n</svg>\n`;
export function makeFigures() {
  const out = {};
  // Mühlenflügel: vier Arme mit Gitterflügeln um die Nabe, Ursprung = Nabe
  { const S = new Scene(); const tilt = 0.35;
    for (let k = 0; k < 4; k++) {
      const a = tilt + k * Math.PI / 2, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, P = (t, o) => [ux * t + nx * o, uy * t + ny * o];
      const q = (t0, o0, t1, o1) => [P(t0, o0), P(t1, o0), P(t1, o1), P(t0, o1)];
      const pts = q(10, 1.5, 54, 12).map(([x, y]) => [f(x), f(y)]);
      S.path(`M${pts.map((p) => p.join(' ')).join('L')}Z`, '#f3e1b8', { sw: 2.2 });
      for (let t = 18; t < 54; t += 9) { const [x0, y0] = P(t, 1.5), [x1, y1] = P(t, 12); S.path(`M${f(x0)} ${f(y0)} L${f(x1)} ${f(y1)}`, null, { stroke: 'rgba(43,26,16,.55)', sw: 1.3 }); }
      const [sx, sy] = P(0, 0), [ex, ey] = P(56, 0); S.path(`M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)}`, null, { stroke: INK, sw: 5.4 }); S.path(`M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)}`, null, { stroke: C.timberL, sw: 3 });
    }
    S.circ(0, 0, 4.4, C.woodD, { stroke: INK, sw: 2 });
    out['muehle-fluegel'] = wrap('muehle-fluegel', S.out); }
  // Dorfbewohner (Klasse walk): Kürbisträger, Bäuerin mit Korb
  { const S = new Scene(); mensch(S, 0, 0, { s: 1.1, dir: 1, coat: '#e0803a', pose: 'carry', item: 'kuerbis', hat: 'haube', pants: '#5a4630' }); out['dorfbewohner-1'] = wrap('dorfbewohner-1', S.out); }
  { const S = new Scene(); mensch(S, 0, 0, { s: 1.1, dir: -1, coat: '#5f8a3a', pose: 'stand', item: 'korb', hat: 'strohhut', pants: '#4a3a28' }); out['dorfbewohner-2'] = wrap('dorfbewohner-2', S.out); }
  // Laub (Klasse drift) in drei Farben
  [['laub-1', C.leafO], ['laub-2', C.leafR], ['laub-3', C.leafY]].forEach(([n, c]) => { const S = new Scene(); S.path('M-4 0Q0 -5.4 4.4 -0.6Q0 3.8 -4 0Z', c, { sw: 1.4 }); S.path('M-3 0.2L3 -0.8', null, { stroke: 'rgba(43,26,16,.6)', sw: 0.9 }); out[n] = wrap(n, S.out); });
  // Lampion-Licht (Klasse glitzer): kleines warmes Aufleuchten über dem statischen Lampion
  { const S = new Scene(); S.circ(0, 0, 10, '#ffb347', { op: 0.38 }); S.circ(0, 0, 5, '#ffe27a', { op: 0.6 }); out['licht-lampion'] = wrap('licht-lampion', S.out); }
  return out;
}
