// Das Echo: Generator. Rahmen-px (Kachel 40, Feld ab 50,50), viewBox -340 -10 1580 680. Spiegelachse x=450.
// Idee: Links ist der Ruf, rechts sein Echo: dasselbe Theater, nur Jahrhunderte zu spät angekommen.
// Links zeichnen, mirror() spiegelt; rechts kommen die Unterschiede dazu. Nur absolute M L Q C Z.
import fs from 'fs';
const D = new URL('../', import.meta.url).pathname;
const K = '#2b1a10';
export const C = {
  meadow: '#c5b76c', meadowL: '#d8cb82', meadowD: '#a89c56', floor: '#efe0b8', floorL: '#f8ecca', floorD: '#dfca9a', joint: '#c4ab7a',
  stone: '#ddc396', stoneL: '#f4e2b8', stoneD: '#b8996c', stoneDD: '#8c6f4c',
  marb: '#f6ecd6', marbL: '#fffaec', marbD: '#d3bd97',
  path: '#c2895a', pathL: '#d6a271', pathD: '#9d6a42', edge: '#7a4f30',
  poppy: '#d8432f', poppyL: '#f2775a', poppyD: '#97281f', sky: '#6fb9e0', skyL: '#b8e2f4', skyD: '#3f82b0',
  gold: '#f2c14e', goldL: '#ffe8a0', goldD: '#b98425', bronze: '#b97f3e', bronzeL: '#e3ad62',
  olive: '#7d9150', oliveL: '#a6b86c', oliveD: '#586a38', cyp: '#4f6e42', cypL: '#728f56', trunk: '#8a5a34',
  water: '#4fcfc4', waterD: '#2f8f93', waterL: '#c6f7ea', hole: '#4a2c1c',
};
let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const R = (a, b) => a + (b - a) * rnd();
const f = (n) => Math.round(n * 10) / 10;
const at = (o) => Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => ` ${k}="${v}"`).join('');
const st = (sw, stroke = K) => (sw ? { stroke, 'stroke-width': sw, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } : {});
const P = (d, fill, sw = 0, o = {}) => `<path d="${d}"${at({ fill, ...st(sw), ...o })}/>`;
const L = (d, stroke, sw, o = {}) => `<path d="${d}"${at({ fill: 'none', stroke, 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o })}/>`;
const E = (x, y, rx, ry, fill, sw = 0, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"${at({ fill, ...st(sw), ...o })}/>`;
const Ci = (x, y, r, fill, sw = 0, o = {}) => E(x, y, r, r, fill, sw, o);
const poly = (p, z = true) => 'M' + p.map((q) => `${f(q[0])} ${f(q[1])}`).join('L') + (z ? 'Z' : '');
function smooth(p, closed = true) {
  const n = p.length, Q = (i) => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = Q(i - 1), b = Q(i), c = Q(i + 1), e = Q(i + 2);
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return d + (closed ? 'Z' : '');
}
const blob = (x, y, rx, ry, n = 9, j = 0.14) => smooth(Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, k = 1 + R(-j, j); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }));
const shadow = (x, y, rx, ry, op = 0.26) => E(x, y, rx, ry, '#4a2c14', 0, { opacity: op });
const star = (x, y, r, c = '#fffdf2', op = 1) => P(`M${f(x)} ${f(y - r)}Q${f(x + r * .14)} ${f(y - r * .14)} ${f(x + r * .75)} ${f(y)}Q${f(x + r * .14)} ${f(y + r * .14)} ${f(x)} ${f(y + r)}Q${f(x - r * .14)} ${f(y + r * .14)} ${f(x - r * .75)} ${f(y)}Q${f(x - r * .14)} ${f(y - r * .14)} ${f(x)} ${f(y - r)}Z`, c, 0, { opacity: op });
export function mirror(svg) {
  return svg.replace(/ d="([^"]*)"/g, (_, d) => {
    let cmd = 'M', i = 0;
    return ' d="' + d.replace(/[A-Za-z]|-?\d+(?:\.\d+)?/g, (t) => {
      if (/[A-Za-z]/.test(t)) { cmd = t; i = 0; return t; }
      const isX = i++ % 2 === 0;
      return !isX ? t : String(cmd === cmd.toLowerCase() ? f(-t) : f(900 - +t));
    }) + '"';
  }).replace(/ cx="([^"]*)"/g, (_, x) => ` cx="${f(900 - +x)}"`);
}
const both = (s) => s + mirror(s);

// ---------- Bausteine ----------
function tuft(x, y, c = C.meadowD, k = 1) { return L(`M${f(x)} ${f(y)}Q${f(x - 2 * k)} ${f(y - 4 * k)} ${f(x - 5 * k)} ${f(y - 6 * k)}M${f(x)} ${f(y)}Q${f(x)} ${f(y - 5 * k)} ${f(x + k)} ${f(y - 9 * k)}M${f(x)} ${f(y)}Q${f(x + 2 * k)} ${f(y - 4 * k)} ${f(x + 6 * k)} ${f(y - 6 * k)}`, c, 1.7); }
function poppy(x, y, r = 4) {
  return L(`M${f(x)} ${f(y + r * 2.4)}Q${f(x + 2)} ${f(y + r)} ${f(x)} ${f(y)}`, C.oliveD, 1.6) + Ci(x - r * .55, y - r * .2, r * .8, C.poppy, 1.3) + Ci(x + r * .55, y - r * .2, r * .8, C.poppy, 1.3) + Ci(x, y + r * .25, r * .8, C.poppyL, 1.1) + Ci(x, y, r * .32, K);
}
const leaf = (x, y, a = 1, c = C.olive) => P(`M${f(x)} ${f(y)}Q${f(x - 8 * a)} ${f(y - 9)} ${f(x + a)} ${f(y - 11)}Q${f(x + 9 * a)} ${f(y - 5)} ${f(x)} ${f(y)}Z`, c, 1.5);
function vine(pts) {
  let s = L(smooth(pts, false), C.oliveD, 3);
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 3; k++) { const t = k / 3, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t; s += leaf(x + R(-3, 3), y + R(-1, 4), (k + i) % 2 ? 1 : -1, (k + i) % 3 ? C.olive : C.oliveL); }
  return s;
}
function cypress(x, y, h, w = 26) {
  let s = shadow(x + 3, y + 1, w * .7, w * .22);
  s += P(`M${x} ${y - h}C${x + w * .2} ${f(y - h * .84)} ${x + w * .62} ${f(y - h * .5)} ${x + w * .48} ${f(y - h * .18)}Q${x + w * .4} ${y - 2} ${x} ${y}Q${x - w * .4} ${y - 2} ${x - w * .48} ${f(y - h * .18)}C${x - w * .62} ${f(y - h * .5)} ${x - w * .2} ${f(y - h * .84)} ${x} ${y - h}Z`, C.cyp, 2.6);
  s += P(`M${x - 1} ${f(y - h * .92)}C${f(x - w * .2)} ${f(y - h * .7)} ${f(x - w * .42)} ${f(y - h * .4)} ${f(x - w * .28)} ${f(y - h * .12)}Q${f(x - w * .18)} ${f(y - h * .4)} ${x - 1} ${f(y - h * .92)}Z`, C.cypL);
  for (let i = 1; i < 5; i++) s += L(`M${f(x - w * .06)} ${f(y - h * i / 5.6)}q${f(w * .16)} ${f(-h * .03)} ${f(w * .22)} ${f(-h * .1)}`, '#38522f', 1.8);
  return s;
}
function olive(x, y, k = 1) {
  let s = shadow(x + 6 * k, y + 2, 34 * k, 10 * k);
  s += P(`M${x - 9 * k} ${y}Q${x - 2 * k} ${y - 10 * k} ${x - 9 * k} ${y - 30 * k}L${x - 2 * k} ${y - 31 * k}Q${x + 1 * k} ${y - 20 * k} ${x + 4 * k} ${y - 33 * k}L${x + 11 * k} ${y - 30 * k}Q${x + 2 * k} ${y - 14 * k} ${x + 9 * k} ${y}Q${x} ${y - 4 * k} ${x - 9 * k} ${y}Z`, C.trunk, 2.4);
  for (const [dx, dy, rx, ry, c] of [[-18, -40, 22, 17, C.oliveD], [19, -42, 21, 17, C.oliveD], [0, -55, 27, 20, C.olive], [-12, -36, 17, 13, C.olive], [15, -34, 16, 12, C.olive]]) s += P(blob(x + dx * k, y + dy * k, rx * k, ry * k, 11, .13), c, 2.4);
  for (let i = 0; i < 26; i++) { const lx = x + R(-32, 30) * k, ly = y + R(-68, -34) * k; s += P(`M${f(lx)} ${f(ly)}q${f(4 * k)} ${f(-4 * k)} ${f(9 * k)} ${f(-2 * k)}q${f(-4 * k)} ${f(5 * k)} ${f(-9 * k)} ${f(2 * k)}Z`, rnd() < .6 ? C.oliveL : '#c7d490'); }
  return s;
}
function amphora(x, y, k = 1, col = C.path) {
  let s = shadow(x + 3 * k, y, 12 * k, 4 * k);
  s += P(`M${x - 5 * k} ${y}C${x - 15 * k} ${y - 9 * k} ${x - 13 * k} ${y - 22 * k} ${x - 4 * k} ${y - 26 * k}L${x - 4 * k} ${y - 31 * k}L${x - 6 * k} ${y - 34 * k}L${x + 6 * k} ${y - 34 * k}L${x + 4 * k} ${y - 31 * k}L${x + 4 * k} ${y - 26 * k}C${x + 13 * k} ${y - 22 * k} ${x + 15 * k} ${y - 9 * k} ${x + 5 * k} ${y}Z`, col, 2.2);
  s += L(`M${x - 5 * k} ${y - 31 * k}Q${x - 14 * k} ${y - 31 * k} ${x - 10 * k} ${y - 21 * k}M${x + 5 * k} ${y - 31 * k}Q${x + 14 * k} ${y - 31 * k} ${x + 10 * k} ${y - 21 * k}`, K, 2);
  s += L(`M${x - 10 * k} ${y - 16 * k}Q${x} ${y - 12 * k} ${x + 10 * k} ${y - 16 * k}`, K, 3.4 * k) + L(`M${x - 7 * k} ${y - 21 * k}Q${x - 10 * k} ${y - 14 * k} ${x - 7 * k} ${y - 8 * k}`, '#f0b98a', 2.2);
  return s;
}
function column(x, y, h, w = 22, broken = false) {
  const hw = w / 2, t = y - h; let s = shadow(x + 4, y, w * .9, w * .28);
  s += P(`M${x - hw} ${y - 6}Q${x - hw * .84} ${(y + t) / 2} ${x - hw * .8} ${t + 8}L${x + hw * .8} ${t + 8}Q${x + hw * .84} ${(y + t) / 2} ${x + hw} ${y - 6}Z`, C.marb, 2.4);
  s += P(`M${x + hw * .25} ${y - 7}L${x + hw * .25} ${t + 9}L${x + hw * .74} ${t + 9}L${x + hw * .92} ${y - 7}Z`, C.marbD);
  s += L(`M${f(x - hw * .35)} ${y - 9}L${f(x - hw * .3)} ${t + 12}`, C.marbL, 2.4);
  s += P(`M${x - hw - 5} ${y}L${x - hw - 3} ${y - 7}Q${x} ${y - 10} ${x + hw + 3} ${y - 7}L${x + hw + 5} ${y}Q${x} ${y + 3} ${x - hw - 5} ${y}Z`, C.marb, 2.4);
  if (broken) s += P(`M${x - hw * .8} ${t + 9}L${x - hw * .6} ${t - 2}L${x - hw * .1} ${t + 4}L${x + hw * .35} ${t - 6}L${x + hw * .8} ${t + 9}Z`, C.marbL, 2.4);
  else s += P(`M${x - hw * .9} ${t + 9}L${x - hw - 5} ${t + 1}L${x - hw - 4} ${t - 6}Q${x} ${t - 9} ${x + hw + 4} ${t - 6}L${x + hw + 5} ${t + 1}L${x + hw * .9} ${t + 9}Z`, C.marbL, 2.4) + L(`M${x - hw} ${t + 3}Q${x} ${t + 6} ${x + hw} ${t + 3}`, C.goldD, 2.6);
  return s;
}
// Steinerner Zuschauer (Motiv der Insel-Miniatur)
function spectator(x, y, k = 1, o = {}) {
  const X = (a) => x + a * k, Y = (b) => y + b * k; let s = shadow(x + 4 * k, y, 34 * k, 9 * k);
  s += P(`M${X(-28)} ${Y(0)}L${X(-30)} ${Y(-48)}Q${X(0)} ${Y(-52)} ${X(30)} ${Y(-48)}L${X(28)} ${Y(0)}Q${X(0)} ${Y(4)} ${X(-28)} ${Y(0)}Z`, C.stone, 2.8);
  s += L(`M${X(-25)} ${Y(-43)}Q${X(0)} ${Y(-46)} ${X(25)} ${Y(-43)}`, C.stoneL, 3 * k) + L(`M${X(18)} ${Y(-38)}L${X(14)} ${Y(-28)}L${X(20)} ${Y(-20)}`, C.stoneDD, 1.6);
  s += P(`M${X(-10)} ${Y(-48)}Q${X(0)} ${Y(-53)} ${X(10)} ${Y(-48)}L${X(21)} ${Y(-14)}Q${X(3)} ${Y(-9)} ${X(-19)} ${Y(-18)}Z`, C.marb, 2.6);
  s += L(`M${X(-14)} ${Y(-27)}Q${X(0)} ${Y(-18)} ${X(17)} ${Y(-18)}M${X(-6)} ${Y(-44)}Q${X(4)} ${Y(-34)} ${X(6)} ${Y(-26)}`, C.marbD, 3 * k);
  s += P(`M${X(-24)} ${Y(-12)}Q${X(0)} ${Y(-17)} ${X(24)} ${Y(-12)}L${X(22)} ${Y(-3)}Q${X(0)} ${Y(-6)} ${X(-22)} ${Y(-3)}Z`, C.stoneL, 2.4);
  for (const d of [-9, 9]) s += E(X(d), Y(-2), 7 * k, 3.6 * k, C.marbD, 2);
  if (!o.headless) {
    s += E(X(0), Y(-62), 11.5 * k, 14 * k, C.marbL, 2.6);
    s += L(`M${X(-7)} ${Y(-64)}Q${X(-4)} ${Y(-61)} ${X(-1)} ${Y(-64)}M${X(2)} ${Y(-64)}Q${X(5)} ${Y(-61)} ${X(8)} ${Y(-64)}`, K, 1.5) + (o.hush ? '' : L(`M${X(-3)} ${Y(-55)}Q${X(1)} ${Y(-53)} ${X(4)} ${Y(-55)}`, K, 1.5));
    if (o.hush) s += P(`M${X(-8)} ${Y(-40)}Q${X(-6)} ${Y(-52)} ${X(-1)} ${Y(-52)}L${X(-1)} ${Y(-62)}Q${X(1.5)} ${Y(-65)} ${X(4)} ${Y(-62)}L${X(4)} ${Y(-52)}Q${X(9)} ${Y(-50)} ${X(6)} ${Y(-42)}Z`, C.marbL, 2);
    if (o.wreath) for (const [a, b] of [[-11, -70], [-7, -74], [-1, -76], [5, -75], [10, -71]]) s += E(X(a), Y(b), 4 * k, 2.6 * k, C.olive, 1.2);
  } else s += P(`M${X(-7)} ${Y(-49)}L${X(-5)} ${Y(-55)}L${X(-1)} ${Y(-52)}L${X(3)} ${Y(-57)}L${X(7)} ${Y(-49)}Z`, C.marbD, 2.2);
  return s;
}
const loseHead = (x, y, k = 1) => shadow(x + 2, y + 8 * k, 14 * k, 4 * k) + E(x, y, 13 * k, 11 * k, C.marbL, 2.6) + L(`M${x - 8 * k} ${y - 1}Q${x - 5 * k} ${y + 3} ${x - 2 * k} ${y}M${x + 1} ${y + 2}Q${x + 4 * k} ${y + 6} ${x + 7 * k} ${y + 2}`, K, 1.5);

// ---------- Riesenmaske (Kacheln 5..7 x 3..5 = x 250..370, y 170..290) ----------
function mask(old) {
  let s = shadow(316, 281, 62, 11, .32);
  s += P('M254 268Q310 260 368 267L366 284Q312 293 256 285Z', C.stoneD, 2.8) + P('M261 254Q310 246 360 253L364 268Q312 262 257 269Z', C.stoneL, 2.8);
  for (let i = 0; i < 6; i++) s += L(`M${272 + i * 17} ${272 + (i % 2)}l0 9`, C.stoneDD, 1.8);
  const curls = [[268, 236, 15], [262, 214, 16], [268, 193, 17], [286, 181, 14], [308, 184, 13], [330, 181, 14], [349, 193, 15], [354, 215, 13], [350, 235, 13]];
  curls.forEach(([x, y, r], i) => { if (old && (i === 5 || i === 6)) return; s += Ci(x, y, r, i % 2 ? C.stone : C.stoneD, 2.6) + L(`M${x - r * .5} ${y}Q${x - r * .4} ${y - r * .65} ${x + r * .2} ${y - r * .5}Q${x + r * .6} ${y - r * .1} ${x + r * .1} ${y + r * .2}`, C.stoneL, 2.4); });
  s += P('M272 204C272 186 292 184 312 184C336 184 350 190 350 208C352 236 340 264 314 266C290 266 270 240 272 204Z', C.marb, 3.2);
  s += P('M276 206C276 232 290 258 312 262C292 250 284 228 285 204Q286 192 298 188C284 190 276 196 276 206Z', C.marbD);
  s += L('M296 190Q316 186 336 193', C.marbL, 3.4);
  s += P('M286 206Q298 193 311 204Q299 201 286 206Z', C.stoneD, 2.4) + P('M321 204Q334 193 346 207Q334 201 321 204Z', C.stoneD, 2.4);
  s += P('M289 214Q299 204 310 214Q299 219 289 214Z', C.hole, 2.4) + P('M323 214Q333 204 343 214Q333 219 323 214Z', C.hole, 2.4);
  s += P('M313 207Q314 222 308 228Q316 234 325 229Q320 224 319 207Z', C.marbL, 2.2);
  s += P('M290 234Q300 240 316 236Q334 238 344 232Q346 258 318 261Q290 260 290 234Z', C.bronzeL, 2.8);
  s += P('M297 240Q308 245 318 241Q330 243 337 239Q336 254 318 255Q299 255 297 240Z', C.hole, 2.2);
  s += L('M304 251Q317 245 331 250', C.poppy, 3.6) + L('M294 238Q297 252 307 257', C.goldL, 2);
  s += L('M278 226Q284 234 284 244M346 226Q341 233 341 242', C.marbD, 3);
  if (!old) {
    for (const [x, y] of [[274, 197], [282, 189], [293, 185], [304, 184], [320, 184], [331, 185], [341, 190], [349, 199]]) s += P(`M${x - 7} ${y + 2}Q${x} ${y - 9} ${x + 7} ${y + 2}Q${x} ${y + 6} ${x - 7} ${y + 2}Z`, C.gold, 1.8);
    s += Ci(312, 183, 5.5, C.poppy, 2) + P('M270 232Q258 250 262 270L268 262L274 271Q272 250 280 238Z', C.poppy, 2.2) + L('M272 238Q268 250 269 260', C.poppyL, 2);
    s += E(285, 228, 5, 3, C.poppyL, 0, { opacity: .5 }) + E(343, 228, 4, 3, C.poppyL, 0, { opacity: .5 });
  } else {
    s += P('M322 184L330 196L324 201L338 207L340 198L350 206Q348 188 334 184Z', C.stoneDD, 2.8) + L('M328 192L336 200', C.stoneD, 2);
    s += L('M338 207L332 222L340 231L336 240M324 201L318 207M283 252L294 246L292 238', K, 2.2);
    s += vine([[262, 268], [268, 244], [280, 236], [268, 214], [270, 196], [284, 186]]);
    s += P('M294 184Q308 196 324 184Q322 174 309 176Q297 175 294 184Z', '#b08a4a', 2.2) + L('M296 184q12 6 26 -2M300 180q8 5 18 0', '#7a5a2c', 1.6) + E(304, 180, 4, 5, C.marbL, 1.6) + E(314, 180, 4, 5, C.marbL, 1.6);
  }
  return s;
}
const shard = () => shadow(270, 284, 18, 5) + P('M254 284L262 268L274 272L284 280L278 288L262 289Z', C.stone, 2.6) + L('M262 276Q270 272 276 281', C.stoneL, 2.6) + Ci(289, 287, 4, C.stoneD, 1.8);

// ---------- Die Riesin Echo (Kacheln 4..6 x 10..11 = x 210..330, y 450..530): links ruft sie, rechts lauscht sie ----------
function nymph(listen) {
  let s = shadow(272, 526, 62, 8, .3);
  s += P('M306 456Q282 448 262 462Q246 474 228 468Q214 466 216 478Q226 480 232 486Q214 488 212 502Q224 496 236 500Q220 510 224 522Q246 508 268 514Q292 518 296 500Z', C.stone, 3);
  s += L('M294 462Q272 458 258 470Q242 482 226 476M286 480Q262 478 246 492Q234 500 222 498M284 496Q262 498 248 506', C.stoneD, 3.4) + L('M298 458Q276 452 262 466M280 486Q264 488 254 498', C.stoneL, 2.4);
  s += P('M222 528Q232 506 262 506Q284 496 300 508Q322 510 328 528Q276 536 222 528Z', C.marb, 3) + L('M236 522Q254 508 272 520M282 510Q298 514 306 528M314 514L320 527', C.marbD, 3.4);
  s += L('M270 508Q290 520 308 510', C.skyD, 4.4) + L('M270 508Q290 520 308 510', C.skyL, 1.6);
  s += P('M280 468C282 452 306 450 316 462C322 470 320 476 326 484L320 488Q322 494 318 498Q316 508 304 509C286 510 278 488 280 468Z', C.marbL, 3);
  s += P('M282 470C282 490 292 506 304 508C290 508 279 492 280 470Z', C.marbD);
  s += P('M278 470Q282 450 304 452Q316 454 318 466Q304 460 296 466Q288 470 286 488Q278 482 278 470Z', C.stoneL, 2.4);
  for (const [a, b] of [[288, 456], [298, 453], [308, 456]]) s += leaf(a, b + 4, 1, C.olive);
  s += Ci(297, 456, 3.6, C.poppy, 1.6);
  s += L(listen ? 'M300 476Q306 481 312 476' : 'M300 475Q306 470 312 476', K, 2) + L('M299 469Q306 465 313 469', K, 1.8);
  s += E(297, 488, 5, 3, C.poppyL, 0, { opacity: .55 });
  if (!listen) {
    s += E(314, 494, 4.6, 5.6, C.hole, 2);
    s += P('M300 528Q298 508 312 500Q316 486 326 482Q330 484 327 490Q334 486 334 492L328 500Q334 500 332 505Q324 516 318 528Z', C.marb, 2.8) + L('M314 503Q320 497 327 492M317 508Q324 505 329 503', C.marbD, 2);
  } else {
    s += L('M308 494Q313 498 318 493', K, 2);
    s += P('M254 528Q256 508 270 498Q266 478 276 468Q282 466 282 472Q286 468 289 472Q292 478 288 488Q292 494 286 500Q280 514 278 528Z', C.marb, 2.8) + L('M272 496Q276 484 280 475M278 497Q283 490 285 480', C.marbD, 2);
    s += E(292, 484, 4, 6, C.marbL, 2) + vine([[224, 527], [236, 510], [252, 516], [262, 504]]) + L('M300 454L296 466L303 472', K, 1.8);
  }
  for (const [a, b] of [[214, 524], [322, 456], [218, 456]]) s += poppy(a, b, 3.8);
  return s;
}
// ---------- Buehnentor (Kacheln 6..8 x 0..1) ----------
function gate(old) {
  let s = shadow(352, 126, 62, 8, .3);
  s += P('M292 50Q350 44 408 50L408 122Q350 130 292 122Z', C.stone, 3);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const x = 296 + i * 28 + (r % 2) * 12, y = 56 + r * 17; if (x < 390) s += L(`M${x} ${y}Q${x + 11} ${y - 2} ${x + 22} ${y}`, C.stoneD, 2) + L(`M${x + 24} ${y - 8}l0 8`, C.stoneD, 1.8); }
  s += P('M326 124L326 84Q350 56 374 84L374 124Q350 128 326 124Z', C.hole, 3);
  s += P('M333 122L333 88Q350 68 367 88L367 122Z', '#6a3f26') + P('M340 122L342 98Q350 88 358 98L360 122Z', '#8a5630');
  s += L('M322 86Q350 48 378 86', C.marbL, 7) + L('M322 86Q350 48 378 86', K, 1.4);
  s += column(308, 124, 66, 17) + (old ? column(392, 124, 44, 17, true) : column(392, 124, 66, 17));
  if (!old) s += P('M286 46Q350 36 414 46L410 60Q350 52 290 60Z', C.marbL, 2.8) + P('M300 42L350 12L400 42Q350 36 300 42Z', C.marb, 2.8) + P('M320 39L350 22L380 39Q350 34 320 39Z', C.sky, 2) + Ci(350, 32, 5, C.gold, 1.8);
  else s += P('M286 46Q340 38 372 42L366 50L374 56Q330 52 290 60Z', C.marbL, 2.8) + P('M300 42L350 12L372 25L363 30L368 38Q340 36 300 42Z', C.marb, 2.8) + P('M320 39L348 22L352 30L358 34Q340 34 320 39Z', C.sky, 2) + P('M376 108L394 96L410 106L406 120L384 122Z', C.marb, 2.6) + L('M384 104L398 112', C.marbD, 3) + vine([[294, 118], [300, 92], [296, 70], [310, 50], [330, 44], [344, 56]]);
  return s;
}
function corner(old) {
  let s = olive(82, 122, 1.05);
  if (!old) s += amphora(112, 127, 1.05) + amphora(58, 126, .75, C.skyD);
  else s += amphora(58, 126, .75, C.skyD) + shadow(112, 126, 17, 5) + P('M98 126Q96 112 106 108L112 116L118 110L122 122Q116 130 98 126Z', C.path, 2.4) + P('M118 127L128 118L130 128Z', C.path, 2) + P('M102 130L110 126L112 131Z', C.path, 1.8);
  return s;
}
const banner = (x) => column(x, 366, 68, 20) + L(`M${x - 17} 296L${x + 17} 296`, K, 6) + L(`M${x - 17} 296L${x + 17} 296`, C.goldD, 2.6) + Ci(x, 289, 4.5, C.gold, 1.8);
function cornerLow(old) {
  let s = P(blob(92, 596, 38, 11, 10, .25), C.olive, 2) + shadow(78, 604, 24, 6);
  if (!old) s += P('M58 590Q70 583 92 588L96 604Q76 610 60 603Z', C.marb, 2.6) + E(92, 596, 7, 9, C.marbL, 2.4) + E(92, 596, 3, 4, C.marbD);
  else s += L('M62 604Q52 586 66 576M90 604Q102 588 92 576', K, 8) + L('M62 604Q52 586 66 576M90 604Q102 588 92 576', C.gold, 4) + L('M64 584L92 584', K, 5) + L('M70 586L70 603M77 586L77 603M84 586L80 594', C.goldL, 1.4) + P('M60 600Q76 596 94 600L90 608Q76 612 64 608Z', C.bronze, 2.4);
  for (const [x, y] of [[104, 586], [114, 596], [122, 584], [108, 604], [54, 582]]) s += poppy(x, y, 4.2);
  return s;
}
// ---------- Klangstein, Ehrenplatz, Quelle ----------
function soundstone() {
  let s = shadow(452, 344, 46, 30, .3);
  s += E(450, 335, 40, 35, C.stoneD, 3) + E(450, 329, 40, 34, C.stoneL, 3);
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; s += L(`M${f(450 + Math.cos(a) * 33)} ${f(329 + Math.sin(a) * 28)}L${f(450 + Math.cos(a) * 37)} ${f(329 + Math.sin(a) * 31.5)}`, C.stoneDD, 2.2); }
  s += E(450, 329, 29, 24.5, C.marb, 2.2) + E(450, 329, 22, 18.5, 'none', 0, { stroke: C.skyD, 'stroke-width': 3.4 }) + E(450, 329, 15, 12.5, 'none', 0, { stroke: C.poppy, 'stroke-width': 3 });
  s += E(450, 328, 10, 8.5, C.bronze, 2.4) + E(448, 326, 6, 4.6, C.bronzeL) + E(446.5, 324.5, 2.4, 1.6, C.goldL);
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s += P(`M${450 + a * 27} ${329 + b * 26}L${450 + a * 39} ${329 + b * 34}L${450 + a * 37} ${329 + b * 23}Z`, C.gold, 2);
  return s;
}
function proedria() { // Ehrenplatz (9..10 x 9..10): der fuenfte Zuschauer legt den Finger an die Lippen
  return shadow(452, 484, 44, 9) + P('M410 474Q450 466 490 474L488 488Q450 494 412 488Z', C.stoneD, 2.8)
    + spectator(450, 478, .9, { wreath: true, hush: true })
    + P('M410 466L420 462L422 482L412 484Z', C.marbL, 2.4) + P('M490 466L480 462L478 482L488 484Z', C.marbL, 2.4)
    + Ci(416, 463, 5, C.gold, 2) + Ci(484, 463, 5, C.gold, 2);
}
function quelle() {
  let s = shadow(453, 556, 46, 56, .24);
  s += P(blob(450, 550, 40, 57, 14, .04), C.marb, 3) + P(blob(450, 550, 33, 49, 14, .03), C.waterD, 2.6) + E(450, 548, 27, 40, C.water, 1.8);
  s += E(450, 540, 15, 20, C.waterL, 0, { opacity: .8 }) + E(450, 552, 20, 8, 'none', 0, { stroke: C.waterL, 'stroke-width': 2 }) + E(450, 564, 14, 5, 'none', 0, { stroke: C.waterL, 'stroke-width': 1.6 });
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; s += L(`M${f(450 + Math.cos(a) * 34)} ${f(550 + Math.sin(a) * 50)}L${f(450 + Math.cos(a) * 39)} ${f(550 + Math.sin(a) * 55)}`, C.stoneD, 2); }
  s += P('M443 546L445 522L455 522L457 546Q450 550 443 546Z', C.marbL, 2.4) + E(450, 521, 14, 5.5, C.marb, 2.4) + E(450, 519, 8, 2.6, C.water);
  s += Ci(450, 594, 15, C.gold, 2.8) + Ci(450, 594, 11, C.waterD, 1.6) + L('M444 590Q452 584 457 591Q461 599 452 601Q445 602 446 596Q449 592 453 596', C.goldL, 2.8);
  s += star(450, 505, 12, '#fff6a8') + star(470, 517, 6, '#fff6a8') + star(431, 530, 5, '#fff6a8');
  return s;
}

// ---------- Wege ----------
const T = (c, r) => [70 + 40 * c, 70 + 40 * r];
export const WPL = [[9, -1], [9, 2], [3, 2], [3, 6], [7, 6], [7, 9], [2, 9], [2, 12], [8, 12]];
export const WPR = WPL.map(([c, r]) => [19 - c, r]);
function roundPts(wp, rad = 26) {
  const out = [wp[0]];
  for (let i = 1; i < wp.length - 1; i++) {
    const a = wp[i - 1], b = wp[i], c = wp[i + 1];
    const u = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const i1 = u(b, a), o1 = u(b, c);
    for (let k = 0; k <= 5; k++) { const t = k / 5, m = 1 - t; const p0 = [b[0] + i1[0] * rad, b[1] + i1[1] * rad], p2 = [b[0] + o1[0] * rad, b[1] + o1[1] * rad]; out.push([m * m * p0[0] + 2 * m * t * b[0] + t * t * p2[0], m * m * p0[1] + 2 * m * t * b[1] + t * t * p2[1]]); }
  }
  out.push(wp.at(-1)); return out;
}
function densify(pts, step = 12) {
  const out = [];
  for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay); if (l < .01) continue; const n = Math.max(1, Math.round(l / step));
    for (let k = i > 1 ? 1 : 0; k <= n; k++) out.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n, (bx - ax) / l, (by - ay) / l]); }
  return out;
}
const wpx = WPL.map(([c, r]) => T(c, r)); wpx[0] = [430, -14]; wpx[wpx.length - 1] = [416, 550];
export const SPINE_L = roundPts(wpx);
const DL = densify(SPINE_L);
const pathDist = (x, y) => Math.min(...DL.map((p) => Math.min(Math.hypot(p[0] - x, p[1] - y), Math.hypot(900 - p[0] - x, p[1] - y))));
function ribbon(half, jit, sd) {
  const side = (s) => DL.map((p, i) => { const w = half + Math.sin(i * .83 + sd + s) * jit + Math.sin(i * .29 + s * 2 + sd) * jit; return [p[0] - p[3] * w * s, p[1] + p[2] * w * s]; });
  return smooth([...side(1), ...side(-1).reverse()]);
}
function paths() {
  let s = both(P(ribbon(22.5, 1.5, 1), '#8a6a3c', 0, { opacity: .3 }));
  s += both(P(ribbon(19.6, 1.3, 2), C.edge, 3, { stroke: K }));
  s += both(P(ribbon(15.8, 1.3, 3), C.path));
  let t = '';
  DL.forEach((p, i) => {
    if (i % 2 === 0) t += P(blob(p[0] + R(-7, 7), p[1] + R(-7, 7), R(4, 8), R(3, 6), 6, .3), rnd() < .6 ? C.pathL : '#b57d50', 0, { opacity: .85 });
    if (i % 3 === 1) t += E(p[0] + R(-11, 11), p[1] + R(-11, 11), R(1.2, 2.4), R(1, 1.7), rnd() < .5 ? C.pathD : C.stoneL);
    if (i % 4 === 2) { const side = (i % 8 === 2) ? 1 : -1; t += E(p[0] - p[3] * 5 * side, p[1] + p[2] * 5 * side, Math.abs(p[2]) * 1.6 + 2.2, Math.abs(p[3]) * 1.6 + 2.2, C.pathD, 0, { opacity: .55 }); }
  });
  return s + both(t);
}
// ---------- Boden ----------
const PLAZA = [[36, -14], [200, -14], [450, -12], [700, -14], [864, -14], [880, 90], [870, 200], [884, 330], [868, 450], [882, 560], [864, 674], [700, 674], [450, 672], [200, 674], [36, 674], [18, 560], [32, 450], [16, 330], [30, 200], [20, 90]];
function meadow() {
  let h = '';
  for (let i = 0; i < 46; i++) h += P(blob(R(-340, 40), R(0, 660), R(22, 70), R(12, 34), 8, .3), rnd() < .5 ? C.meadowL : '#b9ac60', 0, { opacity: .75 });
  for (let i = 0; i < 170; i++) h += tuft(R(-336, 30), R(4, 668), rnd() < .5 ? C.meadowD : '#8a8c46', R(.8, 1.3));
  for (let i = 0; i < 26; i++) { const x = R(-336, -250), y = R(10, 650); h += poppy(x, y, R(3, 4.6)) + poppy(x + R(8, 14), y + R(-6, 8), R(2.6, 3.8)); }
  return P('M-340 -10L1240 -10L1240 670L-340 670Z', C.meadow) + both(h);
}
function arc(rx, a0, a1, n = 30, j = 1.2) { return Array.from({ length: n + 1 }, (_, i) => { const t = a0 + (a1 - a0) * i / n; const r = rx + R(-j, j); return [450 - Math.cos(t) * r, 330 + Math.sin(t) * r * 1.62]; }); }
function cavea(old) {
  let s = '';
  for (const [ro, ri] of [[672, 622], [620, 572], [570, 522], [520, 474]]) {
    const T0 = Math.asin(Math.min(1, 372 / (ri * 1.62)));
    s += P(poly([...arc(ri + 3, -T0, T0), ...arc(ri - 7, -T0, T0).reverse()]), '#6d5434', 0, { opacity: .35 });
    s += P(poly([...arc(ro, -T0, T0), ...arc(ri, -T0, T0).reverse()]), old ? '#b09670' : C.stoneD, 3);
    s += P(poly([...arc(ro - 3, -T0, T0), ...arc(ri + 17, -T0, T0).reverse()]), old ? '#d3bc92' : C.stone);
    s += L(poly(arc(ri + 17, -T0, T0), false), old ? '#e8d6ae' : C.stoneL, 5);
    s += L(poly(arc(ri + 14, -T0, T0), false), K, 1.4, { opacity: .6 });
    for (let t = -T0 + .05; t < T0; t += .085) { const c = Math.cos(t), si = Math.sin(t) * 1.62; s += L(`M${f(450 - c * (ri + 20))} ${f(330 + si * (ri + 20))}L${f(450 - c * (ro - 6))} ${f(330 + si * (ro - 6))}`, C.stoneD, 2); }
    for (let i = 0; i < (old ? 34 : 6); i++) { const t = R(-T0, T0), r = R(ri + 16, ro - 8), x = 450 - Math.cos(t) * r, y = 330 + Math.sin(t) * r * 1.62;
      if (old ? i % 3 < 2 : i % 3 === 0) s += P(blob(x, y, R(7, old ? 17 : 10), R(4, old ? 9 : 6), 8, .35), i % 2 ? C.olive : C.oliveD, old ? 1.6 : 0) + tuft(x, y + 2, C.oliveL) + (old && i % 7 === 0 ? poppy(x + 6, y - 5, 3.4) : '');
      else s += L(`M${f(x)} ${f(y)}l${f(R(-5, 5))} ${f(R(3, 7))}l${f(R(1, 7))} ${f(R(1, 5))}`, C.stoneDD, 1.8); }
  }
  for (const t of [-.27, .02, .3]) {
    const c = Math.cos(t), si = Math.sin(t) * 1.62, P0 = (r, off) => [450 - c * r, 330 + si * r + off];
    s += P(poly([P0(476, -10), P0(670, -15), P0(670, 15), P0(476, 10)]), C.marbD, 2.6);
    for (let r = 484; r < 668; r += 14) { const a = P0(r, -11), b = P0(r, 11); s += L(`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`, C.stoneDD, 2) + L(`M${f(a[0] - 3)} ${f(a[1] + 2)}L${f(b[0] - 3)} ${f(b[1] - 2)}`, C.marbL, 2.4); }
  }
  return s;
}
function floor() {
  let s = P(smooth(PLAZA.map(([x, y]) => [x, y + 3])), C.stoneDD, 0, { opacity: .5 }) + P(smooth(PLAZA), C.floor, 3);
  let h = '';
  let ring = 0;
  for (let r = 52; r < 560; r += 46, ring++) {
    const n = Math.max(6, Math.round(Math.PI * r / 74));
    for (let i = 0; i < n; i++) {
      const a0 = Math.PI / 2 + Math.PI * i / n, a1 = Math.PI / 2 + Math.PI * (i + 1) / n, off = (ring % 2) * Math.PI / n * .4;
      const q = [[r + 2, a0], [r + 2, (a0 + a1) / 2], [r + 2, a1], [r + 43, a1], [r + 43, (a0 + a1) / 2], [r + 43, a0]].map(([rr, a]) => { const aa = Math.min(Math.PI * 1.5, Math.max(Math.PI / 2, a + off)); return [450 + Math.cos(aa) * rr, 330 + Math.sin(aa) * rr]; });
      if (!q.every((p) => p[0] <= 450.1 && p[0] > 40 && p[1] > 0 && p[1] < 662)) continue;
      const v = rnd();
      h += P(poly(q), v < .18 ? C.floorD : v < .4 ? C.floorL : ring % 3 === 2 ? '#ead7a8' : C.floor, 0, v < .18 ? { opacity: .65 } : {});
      h += L(poly(q.slice(0, 4), false), C.joint, 1.5, { opacity: .6 });
    }
  }
  for (const [r, c, w] of [[98, C.skyD, 5], [190, C.poppy, 4], [282, C.skyD, 3.4]]) {
    let pts = []; for (let i = 0; i <= 60; i++) { const a = Math.PI / 2 + Math.PI * i / 60, x = 450 + Math.cos(a) * r, y = 330 + Math.sin(a) * r; if (x > 34 && y > -6 && y < 668) pts.push([x, y]); else { if (pts.length > 1) h += L(poly(pts, false), c, w, { opacity: .3 }); pts = []; } }
    if (pts.length > 1) h += L(poly(pts, false), c, w, { opacity: .3 });
  }
  const free = (m) => { for (let i = 0; i < 40; i++) { const x = R(30, 444), y = R(8, 660); if (pathDist(x, y) > 23 + m) return [x, y]; } return null; };
  for (let i = 0; i < 46; i++) { const q = free(8); if (q) h += L(`M${f(q[0])} ${f(q[1])}l${f(R(-6, 6))} ${f(R(2, 7))}l${f(R(2, 8))} ${f(R(0, 4))}`, C.stoneD, 1.4, { opacity: .8 }); }
  for (let i = 0; i < 90; i++) { const q = free(3); if (q) h += tuft(q[0], q[1], rnd() < .5 ? '#a3a05c' : '#8c9450', R(.55, .9)); }
  for (let i = 0; i < 70; i++) { const q = free(2); if (q) h += E(q[0], q[1], R(1.4, 3), R(1, 2), rnd() < .5 ? C.stoneD : '#fffaea'); }
  for (let i = 0; i < 40; i++) { const q = free(5); if (q) h += P(`M${f(q[0])} ${f(q[1])}q3 -4 6 0q-3 3 -6 0Z`, rnd() < .7 ? C.poppy : C.poppyL, 0, { opacity: .85 }); }
  let o = '';
  for (let i = 0; i < 150; i++) { const x = R(474, 870), y = R(8, 660); if (pathDist(x, y) < 27) continue; if (i % 3 === 0) o += P(blob(x, y, R(6, 15), R(3, 8), 7, .4), '#a9b06a', 0, { opacity: .6 }); else if (i % 3 === 1) o += tuft(x, y, '#7d8c46', R(.7, 1)); else o += L(`M${f(x)} ${f(y)}l${f(R(-9, 9))} ${f(R(3, 9))}l${f(R(3, 11))} ${f(R(-1, 6))}l${f(R(-3, 6))} ${f(R(3, 8))}`, '#a5875a', 1.6); }
  return s + both(h) + o;
}
// ---------- Aussenrand ----------
function tent(x, y, col, colD) {
  return shadow(x + 6, y, 52, 11) + P(`M${x - 44} ${y - 2}L${x} ${y - 66}L${x + 44} ${y - 2}Q${x} ${y + 6} ${x - 44} ${y - 2}Z`, C.marb, 3)
    + P(`M${x - 24} ${y - 1}L${x} ${y - 66}L${x - 8} ${y + 1}Z`, col, 2) + P(`M${x + 24} ${y - 1}L${x} ${y - 66}L${x + 36} ${y - 2}Z`, col, 2)
    + P(`M${x - 6} ${y + 1}L${x + 2} ${y - 34}L${x + 14} ${y + 1}Z`, C.hole, 2.4) + L(`M${x} ${y - 66}L${x} ${y - 84}`, K, 3) + P(`M${x} ${y - 84}q14 -3 22 4q-10 1 -22 6Z`, colD, 2);
}
function outer() {
  let s = '';
  for (const [x, y, h] of [[-318, 118, 108], [-290, 140, 84], [-322, 388, 96], [-296, 646, 112], [-264, 660, 80], [-236, 68, 74]]) s += cypress(x, y, h, h * .3);
  s += olive(-300, 242, 1.15) + olive(-308, 520, .95) + olive(-246, 40, .8);
  return both(s);
}
function topRand() {
  let s = '';
  for (const x of [46, 250]) s += shadow(x + 3, 46, 8, 3) + L(`M${x} 46L${x} -2`, K, 7) + L(`M${x} 46L${x} -2`, C.trunk, 3.4) + Ci(x, -2, 4, C.gold, 1.8);
  s += L('M46 2Q148 30 250 2', K, 2.4);
  for (let i = 1; i < 11; i++) { const t = i / 11, x = 46 + 204 * t, y = 2 + 56 * t * (1 - t); s += P(`M${f(x - 7)} ${f(y)}L${f(x + 7)} ${f(y + 1)}L${f(x)} ${f(y + 16)}Z`, [C.poppy, C.marbL, C.sky][i % 3], 1.8); }
  return s;
}

function scene() {
  seed = 7;
  let s = meadow();
  s += cavea(false); s += mirror(cavea(true));
  s += floor() + paths() + outer();
  s += both(shadow(401, 44, 10, 4) + P('M394 44L395 32Q401 28 407 32L408 44Q401 47 394 44Z', C.marb, 2.4) + Ci(401, 27, 6, C.marbL, 2.4));
  s += both(topRand());
  s += gate(false) + mirror(gate(true));
  s += mask(false) + mirror(mask(true)) + mirror(shard());
  s += corner(false) + mirror(corner(true));
  s += banner(70) + mirror(banner(70));
  s += nymph(false) + mirror(nymph(true));
  s += cornerLow(false) + mirror(cornerLow(true));
  s += spectator(-62, 216, 1.55, { wreath: true }) + mirror(spectator(-62, 216, 1.55) + vine([[-100, 214], [-108, 190], [-96, 162], [-78, 150]]));
  s += spectator(-62, 486, 1.55) + mirror(spectator(-62, 486, 1.55, { headless: true })) + loseHead(930, 500, 1.4);
  s += tent(-196, 372, C.poppy, C.poppyD) + mirror(tent(-196, 372, C.sky, C.skyD));
  s += amphora(-150, 380, 1.3) + amphora(-126, 392, 1.0, C.bronze) + mirror(amphora(-148, 382, 1.3));
  s += column(-168, 140, 92, 24) + mirror(column(-168, 140, 54, 24, true)) + P('M1048 150L1090 140L1096 156L1054 166Z', C.marb, 2.8) + E(1093, 148, 6, 9, C.marbL, 2.4);
  s += column(-168, 610, 96, 22) + mirror(column(-168, 610, 70, 22, true) + vine([[-180, 610], [-172, 590], [-176, 566], [-164, 546]]));
  s += soundstone() + proedria() + quelle();
  return s;
}

// ---------- Figuren ----------
const wave = (r, col, sw) => L(`M${-r * .5} ${-r * .87}Q${r} 0 ${-r * .5} ${r * .87}`, col, sw);
const pigeon = (body, wingUp) => {
  let s = wingUp === undefined ? E(1, 7, 9, 3, '#4a2c14', 0, { opacity: .25 }) : '';
  s += P('M-12 -2L-6 -5Q-2 -10 6 -8Q8 -14 13 -12Q17 -9 13 -6Q14 2 4 4Q-4 5 -8 1L-13 3Z', body, 2) + Ci(12, -10, 1.2, K) + P('M16 -10L20 -8L15 -7Z', C.gold, 1.2);
  if (wingUp === undefined) s += P('M-5 -4Q2 -7 7 -2Q2 2 -5 -1Z', '#aab4bd', 1.6) + L('M-1 4L-2 8M5 3L5 8', C.poppy, 1.8);
  else s += wingUp ? P('M-3 -6Q-6 -22 6 -26Q4 -16 7 -5Z', '#dfe6ea', 2) : P('M-4 -3Q-12 12 -1 18Q2 8 8 -2Z', '#dfe6ea', 2);
  return s;
};
const cloth = (col, colD, colL) => P('M-15 0L15 0Q12 18 17 34Q19 48 14 58L7 50L0 60L-6 50L-15 57Q-10 42 -14 28Q-18 14 -15 0Z', col, 2.4) + P('M3 2Q8 18 4 34Q2 44 7 50L10 50Q14 30 11 2Z', colD) + L('M-10 4Q-12 18 -9 32', colL, 3) + Ci(0, 20, 7, C.marbL, 1.8) + L('M-3 18Q2 15 4 19Q5 24 0 23', col, 2);
export const FIG = {
  'taube': pigeon('#f7f3ea'), 'taube-grau': pigeon('#cfd5da'), 'taube-auf': pigeon('#f7f3ea', true), 'taube-ab': pigeon('#f7f3ea', false),
  'tuch-rot': cloth(C.poppy, C.poppyD, C.poppyL), 'tuch-blau': cloth(C.sky, C.skyD, C.skyL),
  'ruf-ring': wave(24, '#fffdf4', 7) + wave(24, C.skyD, 3),
  'welle-ring': E(0, 0, 40, 34, 'none', 0, { stroke: '#fffdf4', 'stroke-width': 5 }) + E(0, 0, 40, 34, 'none', 0, { stroke: C.skyD, 'stroke-width': 2 }),
  'echo-sockel': E(0, 0, 19, 8, C.skyL, 0, { opacity: .55 }) + E(0, 0, 19, 8, 'none', 0, { stroke: '#1f6f9a', 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }) + E(0, 0, 11, 4.6, 'none', 0, { stroke: '#ffffff', 'stroke-width': 1.6 }),
  'schuss': L('M-12 0L4 0', K, 7) + L('M-12 0L4 0', C.gold, 3.6) + Ci(5, 0, 4.6, C.goldL, 2),
  'echo-schuss': [[-12, 6], [-3, 8], [7, 10]].map(([x, r]) => L(`M${x - 3} ${-r}Q${x + 7} 0 ${x - 3} ${r}`, '#1f6f9a', 4.6) + L(`M${x - 3} ${-r}Q${x + 7} 0 ${x - 3} ${r}`, '#e8fbff', 2)).join(''),
  'blatt': P('M-5 0Q-2 -6 5 -2Q2 5 -5 0Z', C.poppy, 1.2),
  'glanz': star(0, 0, 9, '#fffef4'),
  'flirren': L('M-22 0Q-11 -4 0 0Q11 4 22 0', '#fffdf0', 3, { opacity: .75 }),
  'kreis': E(0, 0, 26, 36, 'none', 0, { stroke: '#e8fff8', 'stroke-width': 2.4 }),
  'falter': P('M0 0Q-10 -10 -9 -1Q-9 5 0 1Q9 5 9 -1Q10 -10 0 0Z', C.gold, 1.4) + L('M0 -3L0 3', K, 1.6),
  'eule-auge': E(0, 0, 8, 4.6, '#24140c') + Ci(-3.4, 0, 2.8, C.gold, 1) + Ci(3.4, 0, 2.8, C.gold, 1) + Ci(-3.4, 0, 1.2, K) + Ci(3.4, 0, 1.2, K) + P('M-1.4 2L1.4 2L0 4.6Z', C.bronzeL),
};
const BOX = { 'taube': [-16, -18, 40, 30], 'taube-grau': [-16, -18, 40, 30], 'taube-auf': [-16, -30, 40, 42], 'taube-ab': [-16, -18, 40, 40], 'tuch-rot': [-20, -3, 40, 66], 'tuch-blau': [-20, -3, 40, 66], 'ruf-ring': [-20, -28, 36, 56], 'welle-ring': [-44, -38, 88, 76], 'echo-sockel': [-22, -11, 44, 22], 'schuss': [-18, -9, 34, 18], 'echo-schuss': [-20, -14, 36, 28], 'blatt': [-8, -8, 16, 16], 'glanz': [-10, -10, 20, 20], 'flirren': [-26, -8, 52, 16], 'kreis': [-30, -40, 60, 80], 'falter': [-12, -12, 24, 20], 'eule-auge': [-10, -7, 20, 14] };
export const POS = {
  'tuch-rot': [[70, 297]], 'tuch-blau': [[830, 297]],
  'ruf-ring': { maskeLinks: [346, 247], maskeRechts: [554, 247], riesinLinks: [342, 492] },
  klangstein: [450, 329], quelle: [450, 545], eule: [567, 214],
  taube: [['taube', 392, 40], ['taube-grau', 114, 381], ['taube', -40, 150], ['taube-grau', 926, 150], ['taube', 868, 392], ['taube', 508, 420], ['taube-grau', -130, 560], ['taube', 1010, 436], ['taube', 1030, 452], ['taube-grau', 640, 456]],
  flug: [[-300, 60, 1240, 210, 17], [1240, 470, -340, 340, 22]],
  blatt: [[-280, 90], [-90, 40], [130, 20], [700, 30], [930, 90], [1150, 260], [-200, 480], [820, 620]],
  glanz: [[310, 56], [590, 56], [450, 505], [437, 532], [-62, 120], [962, 390], [-300, 300], [200, 6], [1180, 560]],
  flirren: [[-200, 250], [-240, 600], [1100, 240], [1140, 600], [-110, 40], [1010, 30]],
  falter: [[96, 598], [800, 590], [-280, 180], [668, 520]],
};
export const VB = [-340, -10, 1580, 680];
export const wrap = (body, vb = VB) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${vb[2]}" height="${vb[3]}">\n${body}\n</svg>\n`;

// ---------- Hindernisse ----------
const rect = (c, r, w, h) => Array.from({ length: w * h }, (_, i) => [c + i % w, r + Math.floor(i / w)]);
const mir = (t) => t.map(([c, r]) => [19 - c, r]);
const side = [['Buehnentor', rect(6, 0, 3, 2)], ['Riesenmaske', rect(5, 3, 3, 3)], ['Riesin Echo', rect(4, 10, 3, 2)], ['Oelbaum mit Amphoren', rect(0, 0, 2, 2)], ['Tuchsaeule', rect(0, 6, 1, 2)], ['Mohnwinkel', rect(0, 13, 2, 1)]];
export const GROUPS = [...side.flatMap(([n, t]) => [[`${n} links`, t], [`${n} rechts`, mir(t)]]), ['Klangstein (Buehne)', rect(9, 6, 2, 2)], ['Ehrenplatz mit Zuschauer', rect(9, 9, 2, 2)], ['Quelle', rect(9, 11, 2, 3)]];
export const pathTiles = (() => { const s = new Set(); for (const wp of [WPL, WPR]) for (let i = 1; i < wp.length; i++) { let [c, r] = wp[i - 1]; const [c1, r1] = wp[i]; for (;;) { if (r >= 0) s.add(c + ',' + r); if (c === c1 && r === r1) break; c += Math.sign(c1 - c); r += Math.sign(r1 - r); } } return s; })();
export const blocked = new Set(GROUPS.flatMap(([, t]) => t.map(String)));
export const free = rect(0, 0, 20, 14).filter((t) => !pathTiles.has(String(t)) && !blocked.has(String(t)));

if (process.argv[1]?.endsWith('gen.mjs')) {
  const sc = scene();
  fs.writeFileSync(D + 'echo-scene.svg', wrap(sc.replace(/></g, '>\n<')));
  for (const [n, b] of Object.entries(FIG)) fs.writeFileSync(D + `figures/${n}.svg`, wrap(b, BOX[n]));
  fs.writeFileSync(D + 'echo-positions.json', JSON.stringify({ _info: 'Rahmen-px (Kachel 40, Feld ab 50,50). Ursprung der Figur. flug = [x0,y0,x1,y1,Sekunden]. wegRechts = 900-x.', ...POS, wegLinks: SPINE_L.map((p) => p.map(f)) }));
  const motion = {
    tuch: { periodeS: 2.6, skewDeg: 7, scaleX: [1, 0.86], ursprung: 'oben Mitte' },
    taubePick: { periodeS: 3.2, nickenDeg: 22 },
    taubeFlug: { fluegelschlagS: 0.36, quelle: 'positions.flug' },
    rufRing: { periodeS: 3.6, echoVerzugS: 0.6, ringe: 3, abstandS: 0.22, weg: 60, scale: [0.5, 1.8], deckkraft: [1, 0] },
    blatt: { periodeS: 9, drift: [90, 60], drehungDeg: 540 },
    glanz: { periodeS: 3, scale: [0.3, 1.1], deckkraft: [0, 1] },
    flirren: { periodeS: 2.4, dy: -10, deckkraft: [0, 0.8] },
    quelleKreis: { periodeS: 2.8, scale: [0.25, 1], deckkraft: [0.9, 0], anzahl: 2 },
    falter: { periodeS: 7, radius: [26, 14], fluegelS: 0.25 },
    eule: { periodeS: 6, offen: [0.55, 0.92] },
    mechanik: { zyklusS: 2.4, schuss: { von: 0, bis: 0.4 }, schallZurBuehne: { von: 0.1, bis: 0.85, ringe: 3, abstandS: 0.12, deckkraft: 0.95 }, klangstein: { blitz: 0.9, ringScale: [0.5, 1.9], dauer: 0.6 }, schallZumEcho: { von: 0.95, bis: 1.65 }, echoSchuss: { von: 1.65, bis: 2.1 }, echoTurm: { erscheinenS: 0.5, deckkraft: [0.66, 0.86], periodeS: 2.4, ton: '#8fdcf2', tonAnteil: 0.74, streifenAbstand: 5, streifenLuecke: 1.4, saum: '#1f6f9a' } },
    reducedMotion: 'alle Schleifen stehen; Echo-Turm und Sockelring bleiben sichtbar, Schallweg als stehende gestrichelte Linie',
  };
  fs.writeFileSync(D + 'echo-motion.json', JSON.stringify(motion, null, 1));
  const onPath = [...blocked].filter((k) => pathTiles.has(k));
  const asym = [...blocked, ...pathTiles].filter((k) => { const [c, r] = k.split(',').map(Number); const m = `${19 - c},${r}`; return blocked.has(k) ? !blocked.has(m) : !pathTiles.has(m); });
  const weg = JSON.parse(fs.readFileSync('/private/tmp/claude-501/s/470520097575/scratchpad/wt/docs/design/export/echo/weg.json'));
  const wegOk = JSON.stringify(weg.waypoints) === JSON.stringify(WPL) && JSON.stringify(weg.extraPaths[0]) === JSON.stringify(WPR);
  fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ kachel: '[Spalte, Zeile]', hindernisse: GROUPS.map(([name, kacheln]) => ({ name, kacheln })), gesperrt: blocked.size, wegkacheln: pathTiles.size, freieBauplaetze: free.length, pruefung: { hindernisAufWeg: onPath.length, nichtGespiegelt: asym.length, wegWieWegJson: wegOk } }, null, 1));
  console.log({ blocked: blocked.size, weg: pathTiles.size, frei: free.length, onPath, asym, wegOk, kb: (sc.length / 1024) | 0 });
}
