// Bewegte Teile (Ursprung 0,0 = Anker)
import { C, S, f, rng, rr, poly, smooth, stern4, taper } from './lib.mjs';
import { geom, stein } from './stones.mjs';
import { wolken, TORE } from './scene.mjs';
const make = (fn) => { const s = new S(); fn(s); return s.toString().replace(/\n/g, ''); };
export const FIG = {};
// schwebende Steine des Halbkreises; Anker = untere Spitze
export const STEINE = [
  { id: 'gross', src: 2, x: 450, y: 157, sx: 1.22, sy: .92, spitz: .4, sw: 3.4 },
  { id: 'west', src: 1, x: 170, y: 232, sx: 1.0, sy: .72, sw: 2.6 },
  { id: 'riss-w', src: 0, x: 312, y: 250, sx: .82, sy: .66, sw: 2.2 },
  { id: 'mitte', src: 4, x: 471, y: 317, sx: 1.05, sy: .86, sw: 2.6 },
  { id: 'riss-o', src: 3, x: 630, y: 262, sx: .72, sy: .56, sw: 2.2 },
  { id: 'ost', src: 3, x: 731, y: 236, sx: .92, sy: .66, sw: 2.6 },
  { id: 'aussen-w', src: 5, x: -42, y: 424, sx: 1.4, sy: 1.25, sw: 2.6 },
  { id: 'aussen-o', src: 6, x: 932, y: 408, sx: 1.5, sy: 1.3, sw: 2.6 },
];
for (const st of STEINE) {
  const g = geom(st.src, st.sx, st.sy, 0, st.spitz || 0); st.h = g.h; st.w = g.w;
  FIG['stein-' + st.id] = make((s) => { for (const [k, op] of [[.95, .07], [.74, .09], [.56, .1]]) s.e(g.M[0], g.M[1], g.w * k, g.h * k * .72, C.mint, 0, { op }); stein(s, g, 0, 0, { sw: st.sw }); for (const [dx, dy, r] of [[-.4, 8, 3.4], [.34, 11, 2.4], [.02, 16, 1.6]]) s.p(poly([[dx * g.w - r, dy], [dx * g.w, dy - r], [dx * g.w + r, dy + 1], [dx * g.w, dy + r]]), C.pet, 1.4); });
}
// Runentore: hinterer Stein, Lichtfilm, vorderer Stein. Anker = Kachelmitte
export const HINTEN = [17, -19], VORN = [-18, 39];
for (const [i, t] of TORE.entries()) {
  const gh = geom(t.src[0], 1, 1, 0, .2), gv = geom(t.src[1], 1, 1, 0, .1);
  const Gh = geom(t.src[0], 27 / gh.w, 82 / gh.h, [.07, -.02, .05, .02][i], .2), Gv = geom(t.src[1], 24 / gv.w, 50 / gv.h, [-.08, -.03, -.06, -.02][i], .1);
  const paar = t.id[0] === 'b' ? 2 : 1;
  FIG[`tor-${t.id}-hinten`] = make((s) => { stein(s, Gh, HINTEN[0], HINTEN[1], { sw: 2.6, risse: true }); for (let k = 0; k < paar; k++) { const x = HINTEN[0] + (k - (paar - 1) / 2) * 13, y = HINTEN[1] - Gh.h - 10; s.p(poly([[x, y - 6], [x + 5, y], [x, y + 6], [x - 5, y]]), C.tuerk, 1.6); s.c(x - 1, y - 1.5, 1.4, '#f4fffa'); } });
  FIG[`tor-${t.id}-vorn`] = make((s) => stein(s, Gv, VORN[0], VORN[1], { sw: 2.4 }));
}
const film = (col, hell, op) => make((s) => { for (const [rx, ry, o] of [[34, 50, .1], [27, 44, .18], [22, 38, .42], [15, 29, .4]]) s.e(0, -8, rx, ry, col, 0, { op: o * op }); s.e(0, -8, 8, 18, hell, 0, { op: .55 * op }); s.e(0, -8, 22, 38, null, 0, { stroke: C.ink, sw: 4.6, op: .55 }); s.e(0, -8, 22, 38, null, 0, { stroke: hell, sw: 2.4, op: Math.min(1, .95 * op) }); });
FIG['film'] = film('#3fe0d0', '#eafff6', 1);
FIG['film-matt'] = film('#6fa9b0', '#bfe0dc', .75);
FIG['film-um'] = film('#ffbf4d', '#fff4cf', 1.15);
// Wirbel: drei Bogenarme im Kreis, beim Abspielen: translate scale(1,2) rotate scale(1,.5)
const wirbel = (col, dir) => make((s) => { for (let a = 0; a < 3; a++) { const P = []; for (let i = 0; i <= 8; i++) { const t = i / 8, w = a * 2.094 + dir * t * 3.4, r = 2 + t * 18; P.push([Math.cos(w) * r, Math.sin(w) * r]); } s.p(taper(P, 2.6, 2.6, .7), col, 0, { op: .9 }); } s.c(0, 0, 2.4, col); });
FIG['wirbel'] = wirbel('#f4fffa', 1); FIG['wirbel-um'] = wirbel('#fff8dc', -1);
// Ladering: 8 Steinchen um den Fuss des Tipp-Tors
for (let n = 0; n <= 8; n++) FIG['ladung-' + n] = make((s) => { for (let i = 0; i < 8; i++) { const w = Math.PI * (-.08 + i / 7 * 1.16), x = Math.cos(w) * 34, y = Math.sin(w) * 17 + 20, an = i < n; s.p(poly([[x - 4.5, y], [x, y - 6], [x + 4.5, y], [x, y + 4]]), an ? C.gold : C.petD, 1.6); if (an) s.c(x, y - 2, 1.4, '#fffaf0'); } });
FIG['ring-geladen'] = make((s) => { s.e(0, 18, 42, 22, null, 0, { stroke: C.gold, sw: 9, op: .25 }); s.e(0, 18, 42, 22, null, 0, { stroke: C.ink, sw: 5 }); s.e(0, 18, 42, 22, null, 0, { stroke: C.gold, sw: 2.8 }); for (const [x, y, r] of [[-36, -30, 7], [34, -40, 5], [40, 6, 6]]) s.p(stern4(x, y, r), '#fff6a1', 1, { stroke: C.petDD }); });
// Lichtfunken der Spruenge
const funke = (col, hof, r) => make((s) => { s.c(0, 0, r * 2.2, hof, 0, { op: .3 }); s.p(stern4(0, 0, r * 1.7), col, 0); s.c(0, 0, r * .55, '#ffffff'); });
FIG.funke = funke('#c9fff0', C.tuerk, 3.6); FIG['funke-gold'] = funke('#ffe9a0', '#ffbf4d', 4);
FIG.punkt = make((s) => { s.c(0, 0, 7, C.tuerk, 0, { op: .3 }); s.c(0, 0, 3.6, '#1d8f98', 0, { op: .75 }); s.c(0, 0, 2.3, '#eafff6'); });
FIG['punkt-gold'] = make((s) => { s.c(0, 0, 8, '#ffbf4d', 0, { op: .35 }); s.c(0, 0, 4.2, '#b9761c', 0, { op: .8 }); s.c(0, 0, 2.7, '#fff4cf'); });
FIG.glanz = make((s) => { s.c(0, 0, 7, C.mint, 0, { op: .2 }); s.p(stern4(0, 0, 7), '#f4fffa', 0); });
FIG['glanz-gold'] = make((s) => { s.c(0, 0, 8, '#ffd57a', 0, { op: .28 }); s.p(stern4(0, 0, 8), '#fff6c8', 0); });
FIG.tau = make((s) => { s.c(0, 0, 3.4, '#f4fffa', 0, { op: .25 }); s.c(0, 0, 1.6, '#f6fffb'); });
// Wolken im Meer, Dunst
FIG.wolke = make((s) => wolken(s, 0, 0, 96, 22, 5, .85));
FIG['wolke-klein'] = make((s) => wolken(s, 0, 0, 52, 13, 9, .7));
FIG.schleier = make((s) => { for (const [x, y, rx, ry] of [[-44, 3, 34, 8], [-12, -2, 46, 12], [30, 2, 40, 9], [56, 0, 22, 6]]) for (let i = 0; i < 4; i++) s.e(x, y, rx * (1 - i * .2), ry * (1 - i * .2), '#f4f1de', 0, { op: .11 }); });
FIG.vogel = make((s) => s.l('M-9 1Q-5 -5 0 0Q5 -5 9 1', C.ink, 2.2));
FIG.blatt = make((s) => { s.p('M-5 0Q0 -4 6 0Q0 4 -5 0Z', '#c3cf7a', 1); });
FIG.runenschein = make((s) => { for (const [r, o] of [[30, .1], [20, .13], [11, .18]]) s.e(0, 0, r, r * 1.15, '#fff6a1', 0, { op: o }); });
// Atem des schlafenden Orogas: drei kleine Dunstballen vor Nase und Mund
FIG.atem = make((s) => { for (const [x, y, r] of [[0, 0, 13], [13, -11, 9], [22, -22, 6]]) for (let i = 0; i < 3; i++) s.e(x, y, r * (1 - i * .24) * 1.25, r * (1 - i * .24), '#fdfaec', 0, { op: .26 }); });
