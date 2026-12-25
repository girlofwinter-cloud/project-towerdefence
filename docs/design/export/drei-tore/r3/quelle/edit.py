p='scene.mjs'; s=open(p).read()
def sub(a,b):
    global s
    assert a in s,a
    s=s.replace(a,b,1)
sub("import { glyphs, zypresse,","import { C as SC } from './sdr/lib.mjs';\nimport { haus, segel, stand, krugreihe, leine, herd, ofen } from './volk.mjs';\nimport { BACH_L, BACH_R } from './leben.mjs';\nimport { glyphs, zypresse,")
sub("export const QUELLE","Object.assign(SC, { cyp: '#2f6e3a', cypD: '#1c4a2c', cypL: '#5ea444', olive: '#86a63e', oliveD: '#56792c', oliveL: '#bed264', meadowD: '#5a7c34' });\nexport const QUELLE")
sub("const shadow = (x, y, rx, ry, op = .26)","const shadow = (x, y, rx, ry, op = .32)")
sub("weich(-120, 620, 620, 460, C.warm, .14, 3, 6);","weich(-120, 620, 640, 470, C.warm, .3, 3, 6);")
sub("weich(1100, 0, 820, 580, '#6a548e', .15, 25, 6);","weich(1100, 0, 820, 580, '#4a52a0', .25, 25, 6);")
sub("weich(1000, 60, 560, 420, C.cool, .1, 5, 5);","weich(1000, 60, 560, 420, C.cool, .15, 5, 5);")
sub("weich(1120, 300, 300, 260, C.cool, .09, 6);","weich(1120, 300, 300, 260, C.cool, .13, 6);")
sub("i % 2 ? '#ead5b4' : '#bd9f8e', .66","i % 2 ? '#fbe3ba' : '#b98272', .66")
sub("  // Orchestra-Ring um die Quelle","""  // Gruen in Gruppen: ueberwachsene Stufen, Wiesenflecken, Hangwiesen im Rand
  const wiese = (x, y, rx, ry, seed, op = .92) => { const q = rng(seed); const pts = 16;
    flat(s, blob(x, y + 3, rx * 1.05, ry * 1.1, pts, .2, rng(seed + 1)), C.grassD, .55 * op);
    flat(s, blob(x, y, rx, ry, pts, .2, rng(seed + 1)), C.grass, op);
    flat(s, blob(x - rx * .14, y - ry * .16, rx * .66, ry * .6, 12, .2, q), C.grassL, .8 * op);
    for (let i = 0; i < Math.round(rx / 7); i++) { const px = x + rr(q, -rx * .85, rx * .85), py = y + rr(q, -ry * .7, ry * .7); if (distWeg(px, py) > 24) tuft(s, px, py, q() < .6 ? C.grassD : '#cbd85c', rr(q, .6, .95)); } };
  wiese(330, 478, 112, 44, 101); wiese(440, 505, 74, 34, 103); wiese(622, 462, 46, 62, 105, .8);
  wiese(130, 560, 74, 62, 107); wiese(150, 400, 56, 74, 109); wiese(120, 290, 52, 34, 111, .85);
  wiese(762, 500, 74, 82, 113); wiese(790, 330, 48, 60, 115, .85); wiese(548, 330, 62, 30, 117, .75); wiese(330, 265, 66, 44, 119, .8);
  wiese(230, 640, 130, 24, 121); wiese(640, 642, 150, 24, 123); wiese(300, 352, 30, 18, 125, .7); wiese(720, 130, 40, 20, 127, .6);
  wiese(-30, 500, 100, 190, 131); wiese(930, 560, 90, 130, 133); wiese(945, 320, 74, 74, 135); wiese(-30, 330, 80, 46, 137);
  wiese(-230, 340, 150, 90, 139); wiese(-220, 600, 140, 80, 141); wiese(1120, 340, 150, 90, 143); wiese(1130, 610, 140, 80, 145);
  // Orchestra-Ring um die Quelle""")
a = s.index("  const himmel = (yk, col, op = 1)")
b = s.index("  // ---------- 4 Raenge im Rand")
s = s[:a] + """  const himmel = (yk, col, op = 1) => flat(s, `M-340 -10H1240V${yk}H-340Z`, col, op);
  himmel(20, C.sky4); himmel(11, C.sky3); himmel(3, C.sky2); himmel(-3, C.sky1);
  for (const [x, y, w, col] of [[-250, 2, 70, '#ffd08a'], [-40, 7, 96, '#ff9a8a'], [290, 0, 70, '#ffc4a0'], [520, 8, 80, '#ffd08a'], [760, 1, 90, '#ff9a8a'], [1100, 6, 80, '#ffc4a0']]) flat(s, `M${x - w / 2} ${y + 4}q${w * .1} -9 ${w * .3} -5q${w * .16} -10 ${w * .34} -2q${w * .26} -4 ${w * .36} 7Z`, col, .9);
  // Meer (wie auf der Weltkarte): tuerkis, mit Inseln und Sonnenglitzer
  flat(s, 'M-340 17H1240V64H-340Z', C.sea); flat(s, 'M-340 17H1240V22H-340Z', '#ffd9a0', .75); flat(s, 'M-340 30H1240V64H-340Z', C.seaL, .55);
  for (const [x, y, w] of [[-270, 18, 70], [6, 18, 36], [430, 17, 30], [846, 18, 64], [1150, 18, 80]]) ink(s, `M${x - w / 2} ${y + 2}q${w * .2} -12 ${w * .45} -10q${w * .2} -4 ${w * .55} 10Z`, '#6a5a96', 1.8);
  for (let i = 0; i < 90; i++) { const x = rr(R, -340, 1240), y = rr(R, 22, 42); ln(s, `M${f1(x)} ${f1(y)}h${f1(rr(R, 5, 16))}`, R() < .6 ? '#bff0e4' : '#fff0c8', 1.5, .8); }
  for (const [x, y, r] of [[-300, -2, 2.4], [70, -3, 2], [396, 2, 1.8], [642, -2, 2], [1012, -3, 2.2]]) flat(s, stern4(x, y, r * 1.6), C.hLL, .9);
  // Galerie des Quellenvolks: Mauer, Masten, Sonnensegel, dahinter das Meer
  const galerie = (x0, x1) => { ink(s, `M${x0} 44H${x1}V64H${x0}Z`, C.crD, 2.4); flat(s, `M${x0 + 2} 46H${x1 - 2}V50H${x0 + 2}Z`, C.cr); for (let x = x0 + 12; x < x1; x += 26) ln(s, `M${x} 51V63`, C.brown, 1.6, .8); ink(s, `M${x0 - 3} 40H${x1 + 3}V45H${x0 - 3}Z`, C.terra, 1.8); };
  galerie(-340, -96); galerie(84, 398); galerie(542, 818); galerie(996, 1240);
  for (const [x, y] of [[140, 8], [246, 6], [318, 10], [588, 10], [682, 6], [762, 8]]) { ln(s, `M${x} ${y - 2}V44`, INK, 3.6); ln(s, `M${x} ${y - 2}V44`, C.wood, 1.6); s.circ(x, y - 3, 2.4, C.gold, { stroke: INK, sw: 1.4 }); }
  for (const [x0, x1, c] of [[186, 242, C.wine], [330, 386, C.terra], [556, 622, C.terra], [690, 744, C.wine]]) { ln(s, `M${x0 + 3} 24V44M${x1 - 3} 24V44`, C.woodD, 2); segel(s, x0, x1, 16, 8, c); }
""" + s[b:]
sub("  // ---------- 6 Die fuenf Zuschauer","""  // Bach mit Teich links, Rinne und Becken rechts (nur im Rand)
  const bach = (pts, w) => { const d = sm(pts, false); ln(s, d, INK, w + 9); ln(s, d, C.crD, w + 6); ln(s, d, C.watD, w); ln(s, d, C.wat, w * .7); ln(s, d, C.watL, w * .18, .8); };
  const becken = (x, y, rx, ry) => { s.ell(x, y + 3, rx + 7, ry + 6, C.shade, { op: .3 }); s.ell(x, y, rx + 5, ry + 4, C.crD, { stroke: INK, sw: 2.6 }); s.ell(x, y + 1, rx, ry, C.watD, { stroke: INK, sw: 2 }); s.ell(x, y + 2.5, rx - 4, ry - 3, C.wat, {}); s.ell(x - rx * .25, y, rx * .4, ry * .35, C.watL, { op: .8 }); };
  bach(BACH_L, 15); bach(BACH_R, 11); becken(-16, 612, 38, 20); becken(862, 502, 26, 15);
  for (const [x, y] of [[-34, 606], [2, 618], [868, 508]]) { s.ell(x, y, 7, 4, C.leafL, { stroke: INK, sw: 1.4 }); s.circ(x + 1, y - 2, 2.6, C.pink, { stroke: INK, sw: 1 }); }
  for (const [x, y] of [[0, 470], [-10, 396]]) { ink(s, `M${x - 26} ${y - 5}Q${x} ${y - 19} ${x + 30} ${y - 5}V${y + 5}Q${x} ${y - 8} ${x - 26} ${y + 5}Z`, C.cr, 2.4); ln(s, `M${x - 12} ${y - 10}v8M${x + 2} ${y - 12}v8M${x + 16} ${y - 10}v8`, C.brown, 1.4); }
  // ---------- 6 Die fuenf Zuschauer""")
sub("L${x1 + 6} ${base - 61}Z`, C.cr, 2.8);","L${x1 + 6} ${base - 61}Z`, C.terra, 2.8);")
sub("L${x1 - 8} ${base - 63}Z`, C.crD);","L${x1 - 8} ${base - 63}Z`, C.terraL);")
sub("  // Gebrochene Saeule (11,5)","  segel(s, 524, 549, 222, 8, C.wine); segel(s, 590, 615, 222, 8, C.wine);\n  // Gebrochene Saeule (11,5)")
sub("glyphs(s, [[630, 272], [644, 273], [658, 272], [672, 273]], .9, '#8a4a3a', .9);","ink(s, 'M636 262H664V277Q650 271 636 277Z', C.wine, 2); ln(s, 'M638 272q12 -5 24 0', C.saff, 2);")
a = s.index("  // Pilgerzelt (5..6,10..11)")
b = s.index("  // Zypressenpaar an der Quelle")
s = s[:a] + """  // Haus der Toepfer (5..6,10..11): Flachdach, Sonnensegel, Ofen, Kruege, Leine
  { haus(s, 278, 512, 54, 44); leine(s, 305, 334, 482); ofen(s, 317, 511); krugreihe(s, 276, 529, 2); herd(s, 306, 529); }
""" + s[b:]
a = s.index("  olive(s, -232, 368, .9);")
b = s.index("  saeule(968, 612, 52, 26, 31);")
s = s[:a] + """  olive(s, -232, 368, .9); olive(s, 1150, 388, .82);
  // Doerfer des Quellenvolks: links am Bach, rechts der Markt, weit aussen Terrassenhaeuser
  haus(s, -62, 384, 50, 38, { segelCol: C.wine });
  haus(s, -196, 404, 56, 46, { segelCol: '#23899a', tuer: C.wine }); haus(s, -256, 444, 46, 36, { segelCol: C.saff }); haus(s, -190, 564, 52, 40, { segelCol: C.terra });
  haus(s, 964, 382, 48, 38, { segelCol: '#23899a', tuer: C.wine }); haus(s, 1092, 392, 54, 46, { segelCol: C.wine }); haus(s, 1152, 438, 44, 36, { segelCol: C.saff }); haus(s, 1106, 566, 56, 42, { segelCol: C.terra });
  stand(s, 912, 452, C.wine, 'obst'); stand(s, 916, 564, '#23899a', 'krug'); krugreihe(s, 950, 470, 2); krugreihe(s, 868, 598, 4); krugreihe(s, -98, 488, 3); krugreihe(s, -108, 612, 4);
  leine(s, -58, -2, 529); ofen(s, -142, 640); herd(s, 1000, 640); stand(s, -122, 584, C.terra, 'krug');
  olive(s, 952, 634, .7); olive(s, -100, 336, .7);
""" + s[b:]
sub("  return s;\n}","""  // Bluehende Buesche und Blumen in Gruppen, flach und bebaubar
  const bluehbusch = (x, y, k, col, seed) => { const q = rng(seed); shadow(x, y + 3, 17 * k, 5 * k, .28); for (const [dx, dy, r] of [[-11, -5, 10], [10, -5, 10], [0, -12, 12], [0, -3, 11]]) s.circ(x + dx * k, y + dy * k, r * k, C.leaf, { stroke: INK, sw: 2 }); for (let i = 0; i < 16; i++) { const a = q() * 6.28, d = q(); s.circ(x + Math.cos(a) * d * 17 * k, y - 8 * k + Math.sin(a) * d * 11 * k, rr(q, 2, 3.4) * k, q() < .7 ? col : '#ffb4d0', {}); } };
  [[-6, 298, 1, C.pink], [26, 318, .7, C.pink], [-70, 562, .9, C.wine], [-108, 424, .8, C.pink], [906, 300, .9, C.pink], [978, 416, .9, C.wine], [972, 512, .8, C.pink], [846, 650, .8, C.pink], [52, 646, .85, C.wine], [-150, 330, 1, C.pink], [1180, 500, 1, C.pink], [1040, 300, 1, C.wine], [-280, 520, 1.1, C.pink], [46, 506, .55, C.pink], [872, 350, .6, C.wine]].forEach(([x, y, k, c], i) => bluehbusch(x, y, k, c, 200 + i));
  const bluete = (x, y, col, mitte) => { for (let i = 0; i < 5; i++) s.circ(x + Math.cos(i * 1.256) * 2.6, y + Math.sin(i * 1.256) * 2, 2, col, {}); s.circ(x, y, 1.3, mitte, {}); };
  const beet = (cx, cy, n, col, seed, rx = 26, ry = 12) => { const q = rng(seed); for (let i = 0; i < n; i++) { const x = cx + rr(q, -rx, rx), y = cy + rr(q, -ry, ry); if (distWeg(x, y) < 27) continue; ln(s, `M${f1(x)} ${f1(y + 5)}v-4`, C.grassD, 1.4); bluete(x, y, col, col === C.saff ? C.terra : C.saff); } };
  [[120, 560, 12, C.red], [164, 584, 7, C.white], [140, 392, 8, C.viol], [168, 430, 6, C.white], [118, 282, 6, C.red], [300, 470, 9, C.red], [372, 494, 7, C.white], [452, 516, 8, C.viol], [350, 455, 5, C.saff], [632, 446, 7, C.red], [612, 488, 5, C.white], [768, 470, 12, C.red], [742, 540, 8, C.saff], [786, 560, 7, C.white], [792, 318, 9, C.viol], [552, 326, 8, C.saff], [344, 262, 7, C.red], [236, 642, 14, C.red], [330, 646, 8, C.white], [600, 644, 12, C.viol], [700, 646, 10, C.saff], [-34, 450, 9, C.saff], [36, 588, 8, C.red], [938, 620, 10, C.red], [890, 330, 6, C.white], [-200, 300, 12, C.red], [-220, 640, 10, C.saff], [1100, 320, 12, C.viol], [1140, 640, 10, C.red]].forEach(([x, y, n, c], i) => beet(x, y, n, c, 300 + i));
  return s;
}""")
open(p,'w').write(s)
p='mech.mjs'; s=open(p).read()
s=s.replace("import { rng, rr, stern4 } from './lib.mjs';","""import { rng, rr, stern4 } from './lib.mjs';
import { F as VF } from './volk.mjs';
import { A, pose } from './leben.mjs';
export const akteur = (a, t) => { const q = pose(a, t); if (q.al < .02) return ''; return `<g transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${q.rot.toFixed(1)}) scale(${(q.s * q.sx).toFixed(2)} ${(q.s * q.sy).toFixed(2)})"${q.al < 1 ? ` opacity="${q.al.toFixed(2)}"` : ''}>${VF[a.fig]}</g>`; };
export const leben = (t, luft) => A.filter((a) => !!a.luft === luft).sort((a, b) => a.y - b.y).map((a) => akteur(a, t)).join('');""")
s=s.replace("grid = false, fx = true }","grid = false, fx = true, zeit = 2.2 }")
s=s.replace("o += KOEPFE(zu) + (fx ? ambient({ t, zu }) : '');","o += KOEPFE(zu) + (fx ? ambient({ t, zu }) : '') + leben(zeit, false);")
s=s.replace("+ siegel(seal) + over;","+ leben(zeit, true) + siegel(seal) + over;")
open(p,'w').write(s)
p='export.mjs'; s=open(p).read()
s=s.replace("import { FIG, POS } from './figs.mjs';","import { FIG, POS } from './figs.mjs';\nimport { F as VF } from './volk.mjs';\nimport { A } from './leben.mjs';\nObject.assign(FIG, VF);")
s=s.replace("/private/tmp/claude-501/s/470520097575/scratchpad/wt/src/svg-figure.js","/private/tmp/claude-501/s/470520097575/scratchpad/bau7/src/svg-figure.js")
s=s.replace("reduzierteBewegung: '","leben: { hinweis: 'Belebte Teile: Liste in drei-tore-positions.json (leben), Bewegung = pose(a,t) aus quelle/leben.mjs. p = Periode s, ph = Phase, amp = Weite, v = px/s, rot in Grad.', akteure: A.length },\n  reduzierteBewegung: '",1)
s=s.replace("feld: [50, 50, 40], ...POS }","feld: [50, 50, 40], ...POS, leben: A }")
s=s.replace("'Drei Tore (Runde 2)'","'Drei Tore (Runde 3, mehr Leben)'").replace("'Pilgerzelt'","'Haus der Toepfer'")
open(p,'w').write(s)
p='hindernisse.mjs'; s=open(p).read().replace("'Pilgerzelt'","'Haus der Toepfer'"); open(p,'w').write(s)
