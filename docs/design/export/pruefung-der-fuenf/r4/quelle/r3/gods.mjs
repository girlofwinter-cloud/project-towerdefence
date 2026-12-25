// Fuenf Goetterkolosse aus Cremestein. Ursprung = Mitte Sockelunterkante, Box etwa -62..62 x -148..6. Licht von oben links.
import { C, S, f1 } from './lib.mjs';
import { flat, N, funke } from './teile.mjs';
export const GODC = { anemor: ['#6fbf8c', '#cdf0d4'], pyrrheus: ['#e8742c', '#ffc98a'], chionea: ['#5fabdc', '#d8f3ff'], selandra: ['#9a82d0', '#e6dcff'], brontar: ['#e8b21c', '#ffec8a'] };
export const NAMES = ['anemor', 'pyrrheus', 'chionea', 'selandra', 'brontar'];
const INK = C.ink, LINE = '#7a5f66';
// Erwacht: volle Farben nach den Portraets. Wartend: Cremestein.
const VOLL = {
  anemor: { skin: '#f0bd8e', skinD: '#c5835a', hair: '#8a4a28', hairD: '#d08a50', cloth: '#f7ecd6', torso: '#f7ecd6', lip: '#b8584c', eye: '#5f8f3c' },
  pyrrheus: { skin: '#dd9a68', skinD: '#a86441', hair: '#b8441c', hairD: '#ee7b32', cloth: '#f3e3c4', torso: '#dd9a68', lip: '#a84e40', eye: '#8a4a10', mantel: '#93262a', schurz: '#cb7740' },
  chionea: { skin: '#f8dcc8', skinD: '#cfa08e', hair: '#f6ecd4', hairD: '#c9b98e', cloth: '#e4f0fb', torso: '#e4f0fb', lip: '#b56a70', eye: '#2f7fc4' },
  selandra: { skin: '#f5d0ae', skinD: '#c9997a', hair: '#c9bbe8', hairD: '#8d78b8', cloth: '#fdfaff', torso: '#fdfaff', lip: '#b0606a', eye: '#5a7a6a' },
  brontar: { skin: '#e2a878', skinD: '#ab7048', hair: '#8d827e', hairD: '#554a4c', cloth: '#f4e6c4', torso: '#f4e6c4', lip: '#a05a4a', eye: '#3a6aa8', mantel: '#4b4570' },
};
const STEIN = { l: '#fbf1de', m: '#eaddc2', d: '#c0a98c', dd: '#9d8487' };
function pal(god, st) {
  const [g, gl] = GODC[god];
  if (st === 'stein') return { ...STEIN, skin: '#eaddc2', skinD: '#c0a98c', hair: '#d6c3a2', hairD: '#9d8487', cloth: '#eaddc2', torso: '#eaddc2', tuch: '#c7b095', tuchL: '#ddcbae', gold: '#cfb27c', lip: '#9d8487', eye: null, mantel: '#c0a98c', schurz: '#c0a98c' };
  const v = VOLL[god];
  return { l: '#fff8ea', m: v.torso, d: v.torso === v.skin ? v.skinD : '#d9c4a0', dd: v.hairD, tuch: g, tuchL: gl, gold: '#f2c14e', mantel: v.mantel || g, schurz: v.schurz || '#f2c14e', ...v };
}
const P = (s, d, fill, sw = 2.4) => s.path(d, fill, { sw });
const L = (s, d, col = LINE, sw = 1.5, op = 1) => s.line(d, col, sw, { op });
const spiegel = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${-x} ${y}`);
function hand(s, p, x, y, rot, k = 1) {
  const c = Math.cos(rot), n = Math.sin(rot), Q = (u, v) => `${f1(x + (u * c - v * n) * k)} ${f1(y + (u * n + v * c) * k)}`;
  P(s, `M${Q(-6, -4)}Q${Q(1, -7)} ${Q(7, -4)}Q${Q(10, 0)} ${Q(7, 4)}Q${Q(2, 7)} ${Q(-5, 4)}Z`, p.skin, 1.8);
  L(s, `M${Q(0, -1.6)}L${Q(7.6, -.8)}M${Q(0, 1.6)}L${Q(7, 2.2)}`, LINE, 1);
}
function arm(s, p, d, band, fill) { P(s, d, fill || p.skin, 2.4); if (band) { P(s, band, p.gold, 1.8); } }
function sockel(s, p0, god, st) {
  const p = { ...p0, ...(st === 'freund' ? { l: '#fff3cc', m: '#ffdf9a', d: '#dfab5c' } : st === 'prueft' ? { l: '#fffaf0', m: '#f6e8cd', d: '#c7ad88' } : STEIN) };
  P(s, 'M-52 6L-48 -8H48L52 6Z', p.d, 2.8); P(s, 'M-44 -8V-22H44V-8Z', p.m, 2.8); P(s, 'M-48 -28H48L44 -22H-44Z', p.l, 2.4);
  flat(s, 'M24 -21H43V-9H24Z', p.d, .8); L(s, 'M-41 -19H-10', C.crL, 2.2);
  L(s, 'M-30 -8l4 6l-3 5M33 -27l-4 7', LINE, 1.5);
  // Siegel des Gottes am Sockel
  s.circ(0, -13, 9.5, st === 'stein' ? p.d : p.tuch, { stroke: INK, sw: 2 }); s.circ(0, -13, 6.5, null, { stroke: p.gold, sw: 1.6 });
  siegel(s, god, 0, -13, 1, st === 'stein' ? LINE : '#fffaf0');
}
export function siegel(s, god, x, y, k = 1, col = '#fffaf0') {
  const X = (u) => f1(x + u * k), Y = (v) => f1(y + v * k);
  if (god === 'anemor') L(s, `M${X(-5)} ${Y(1)}Q${X(1)} ${Y(3)} ${X(3)} ${Y(-1)}Q${X(3.6)} ${Y(-5)} ${X(-.5)} ${Y(-3.6)}M${X(-4)} ${Y(4.2)}H${X(3)}`, col, 1.7 * k);
  if (god === 'pyrrheus') flat(s, `M${X(0)} ${Y(-5.4)}C${X(5)} ${Y(-1)} ${X(5)} ${Y(5)} ${X(0)} ${Y(5)}C${X(-5)} ${Y(5)} ${X(-4)} ${Y(0)} ${X(-1.6)} ${Y(-1.4)}Q${X(-1)} ${Y(-3)} ${X(0)} ${Y(-5.4)}Z`, col);
  if (god === 'chionea') L(s, `M${X(0)} ${Y(-5)}V${Y(5)}M${X(-4.4)} ${Y(-2.5)}L${X(4.4)} ${Y(2.5)}M${X(-4.4)} ${Y(2.5)}L${X(4.4)} ${Y(-2.5)}`, col, 1.5 * k);
  if (god === 'selandra') flat(s, `M${X(1.6)} ${Y(-5.4)}C${X(-7)} ${Y(-4)} ${X(-6)} ${Y(6)} ${X(2.6)} ${Y(5)}C${X(-2)} ${Y(2.6)} ${X(-2.4)} ${Y(-2)} ${X(1.6)} ${Y(-5.4)}Z`, col);
  if (god === 'brontar') flat(s, `M${X(1.5)} ${Y(-6)}L${X(-3.6)} ${Y(1)}H${X(-.4)}L${X(-1.8)} ${Y(6)}L${X(3.8)} ${Y(-1.4)}H${X(.6)}Z`, col);
}
function gesicht(s, p, st, o = {}) {
  const y = o.y ?? -108, w = o.w ?? 11.5;
  P(s, `M-5.5 ${y + 8}Q-5 ${y + 17} -7 ${y + 21}H7Q5 ${y + 17} 5.5 ${y + 8}Z`, p.skin, 2);
  flat(s, `M-5 ${y + 12}Q0 ${y + 17} 5 ${y + 11}V${y + 15}Q0 ${y + 20} -5 ${y + 15}Z`, p.skinD, .55);
  const face = `M${-w} ${y - 4}C${-w - .5} ${y + 6} ${-w * .6} ${y + 12} 0 ${y + 14.5}C${w * .6} ${y + 12} ${w + .5} ${y + 6} ${w} ${y - 4}C${w - 2} ${y - 17} ${-w + 2} ${y - 17} ${-w} ${y - 4}Z`;
  P(s, face, p.skin, 2.2);
  flat(s, `M${w - 1} ${y - 5}C${w} ${y + 6} ${w * .6} ${y + 11} 2 ${y + 13.4}Q${w * .55} ${y + 5} ${w * .55} ${y - 6}Z`, p.skinD, .5);
  L(s, `M${-w + 3} ${y - 6}Q${-w * .25} ${y - 10} -1 ${y - 4}M${w - 3} ${y - 6}Q${w * .3} ${y - 10} 1.6 ${y - 4}`, LINE, o.brauen ?? 1.7);
  L(s, `M.6 ${y - 4}L-.6 ${y + 3.4}L2.4 ${y + 4}`, LINE, 1.4);
  for (const sx of [-1, 1]) {
    const x = sx * 5;
    if (st === 'stein') L(s, `M${x - 3.2} ${y - 2}Q${x} ${y + .8} ${x + 3.2} ${y - 2}`, INK, 1.4);
    else {
      s.path(`M${x - 3.4} ${y - 1.4}Q${x} ${y - 5} ${x + 3.4} ${y - 1.4}Q${x} ${y + 1.2} ${x - 3.4} ${y - 1.4}Z`, '#fffaf0', { stroke: INK, sw: 1.1 });
      s.circ(x, y - 1.7, 1.9, p.eye, N); s.circ(x, y - 1.7, .9, INK, N); s.circ(x - .6, y - 2.4, .7, '#ffffff', N);
    }
  }
  if (st === 'freund') L(s, `M-4.2 ${y + 7}Q0 ${y + 10.6} 4.4 ${y + 6.8}`, INK, 1.4);
  else L(s, `M-3.4 ${y + 8}Q0 ${y + 7} 3.4 ${y + 8}`, INK, 1.4);
  if (st !== 'stein') L(s, `M-2.4 ${y + 9.4}Q0 ${y + 10.4} 2.4 ${y + 9.4}`, p.lip, 1.6);
}
function lorbeer(s, p, y, w) { for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { const x = k * (w - i * 3.1), yy = y - i * 2.1; P(s, `M${x} ${yy + 2}Q${x + k * 3.4} ${yy - 4} ${x - k * 2.6} ${yy - 6}Q${x - k * 4} ${yy - 1} ${x} ${yy + 2}Z`, p.gold, 1.2); } }

const FIG = {
  anemor(s, p, st) {
    // wehendes Tuch nach rechts
    P(s, 'M14 -86C34 -98 40 -78 56 -90C62 -96 61 -106 52 -108C70 -112 74 -92 66 -82C56 -68 40 -78 30 -66L18 -60Z', p.tuch);
    L(s, 'M22 -82C36 -90 46 -76 60 -90Q66 -98 58 -104', p.tuchL, 2.4);
    // Gewand
    P(s, 'M-22 -82Q-28 -58 -30 -28H30Q28 -58 22 -82Z', p.cloth);
    flat(s, 'M10 -76Q16 -52 14 -30H28Q26 -56 21 -79Z', p.d, .75);
    for (const d of ['M-16 -56Q-18 -42 -21 -30', 'M-6 -52Q-3 -40 -7 -29', 'M7 -54Q6 -40 9 -29']) L(s, d, LINE, 1.5);
    P(s, 'M-22 -90Q-10 -95 0 -93Q12 -95 22 -90L18 -66H-18Z', p.m);
    L(s, 'M-12 -83Q-6 -79 0 -83Q6 -79 12 -83M0 -83V-70', LINE, 1.3);
    P(s, 'M10 -93C20 -90 24 -86 22 -82C6 -76 -8 -64 -16 -52L-24 -54C-16 -70 -4 -86 10 -93Z', p.tuch);
    L(s, 'M12 -87C0 -79 -10 -68 -18 -56', p.tuchL, 2);
    P(s, 'M-19 -62Q0 -58 19 -62V-55Q0 -51 -19 -55Z', p.gold, 2);
    // Arm in der Huefte (links), Hand am Tuch (rechts)
    arm(s, p, 'M-21 -90C-34 -88 -41 -76 -40 -69C-38 -62 -27 -58 -18 -57L-17 -66C-24 -68 -31 -69 -30 -72C-29 -76 -24 -80 -19 -82Z', 'M-34 -67L-27 -70L-24 -62L-31 -60Z');
    hand(s, p, -18, -61, .2);
    arm(s, p, 'M20 -91C32 -90 38 -76 33 -69C28 -64 18 -72 10 -82L15 -88C22 -80 25 -77 27 -78C28 -81 24 -84 18 -83Z', 'M17 -78L23 -83L28 -76L22 -71Z');
    hand(s, p, 11, -85, 3.7, .9);
    s.circ(17, -90, 4.6, p.gold, { stroke: INK, sw: 1.8 });
    // Locken
    const locke = (x, y, r, d) => { s.circ(x, y, r, p.hair, { stroke: INK, sw: 2 }); L(s, `M${x - d * r * .5} ${y + r * .2}Q${x - d * r * .2} ${y - r * .7} ${x + d * r * .4} ${y - r * .2}Q${x + d * r * .5} ${y + r * .4} ${x} ${y + r * .2}`, p.dd, 1.2); };
    for (const [x, y, r] of [[-13, -116, 6], [-15, -107, 5], [13, -116, 6], [15, -107, 5.4], [-12, -100, 4], [13, -100, 4]]) locke(x, y, r, x < 0 ? -1 : 1);
    gesicht(s, p, st, { brauen: 1.4 });
    for (const [x, y, r, d] of [[-9, -120, 6, -1], [0, -124, 6.6, 1], [9, -120, 6, 1]]) locke(x, y, r, d);
    P(s, 'M-12 -114Q0 -120 12 -114V-111Q0 -116.6 -12 -111Z', p.gold, 1.4);
    for (const k of [-1, 1]) { P(s, spiegelIf(k, 'M12 -114C15 -126 23 -129 28 -130C26 -126 28 -124 25 -121C25 -118 22 -117 21 -115C19 -112 15 -111 12 -110Z'), p.l, 1.8); L(s, spiegelIf(k, 'M15 -114Q20 -121 25 -125M16 -112Q20 -114 22 -117'), LINE, 1); }
  },
  pyrrheus(s, p, st) {
    P(s, 'M-30 -90C-44 -78 -46 -52 -42 -28H42C46 -52 44 -78 30 -90Z', p.mantel);
    L(s, 'M-36 -70Q-39 -50 -35 -30M36 -70Q39 -50 35 -30', INK, 1.4, .5);
    P(s, 'M-30 -90Q-12 -97 0 -95Q12 -97 30 -90L22 -62L20 -28H-20L-22 -62Z', p.m);
    L(s, 'M-18 -84Q-9 -77 0 -84Q9 -77 18 -84', LINE, 1.5);
    P(s, 'M-17 -76Q0 -80 17 -76L21 -54L24 -28H-24L-21 -54Z', p.schurz);
    flat(s, 'M8 -74L17 -73L22 -30H12Z', INK, .18); L(s, 'M-15 -72Q0 -76 15 -72', C.crL, 2);
    P(s, 'M-8 -66H8Q11 -65 9 -62L4 -61V-59L7 -56H-7L-4 -59V-61Q-10 -61 -8 -66Z', p.l, 1.4);
    P(s, 'M-23 -52Q0 -48 23 -52V-45Q0 -41 -23 -45Z', p.d, 1.8); s.circ(0, -46, 5, p.gold, { stroke: INK, sw: 1.6 });
    // Hammer ueber der linken Schulter
    P(s, 'M-47 -73L-12 -105L-7 -100L-42 -67Z', p.d, 1.8);
    P(s, 'M-23 -112L-10 -124Q-6 -127 -2 -123L6 -115Q8 -111 4 -108L-8 -97Q-12 -95 -15 -99L-23 -106Q-26 -109 -23 -112Z', p.m);
    flat(s, 'M-9 -122L5 -112L-8 -99L-10 -105L0 -114Z', p.d, .9); L(s, 'M-19 -110L-9 -119', C.crL, 2);
    arm(s, p, 'M-27 -90C-43 -91 -52 -78 -50 -67C-48 -60 -39 -59 -35 -66L-31 -79C-34 -74 -35 -71 -37 -69C-39 -77 -33 -84 -22 -82Z');
    arm(s, p, 'M-48 -72C-46 -62 -38 -60 -34 -64L-24 -86L-33 -92Z', 'M-46 -76L-35 -80L-32 -71L-42 -66Z'); hand(s, p, -30, -89, -.7, 1.1);
    arm(s, p, 'M27 -90C42 -90 51 -76 47 -66C43 -57 31 -54 23 -53V-63C29 -64 36 -66 36 -70C34 -75 28 -78 23 -80Z', 'M31 -65L40 -68L41 -57L33 -54Z'); hand(s, p, 22, -57, .1, 1.1);
    s.circ(25, -87, 5.6, p.gold, { stroke: INK, sw: 1.8 });
    for (const [x, y, r] of [[-12, -115, 6], [12, -115, 6], [-13, -108, 4.4], [13, -108, 4.4], [-5, -122, 6], [6, -122, 6]]) s.circ(x, y, r, p.hair, { stroke: INK, sw: 2 });
    gesicht(s, p, st, { w: 12.4, brauen: 2.4 });
    P(s, 'M-12.6 -108C-13 -94 -8 -87 0 -86C8 -87 13 -94 12.6 -108C9 -100 7 -99 5 -100Q0 -97 -5 -100C-7 -99 -9 -100 -12.6 -108Z', p.hair, 2);
    L(s, st === 'freund' ? 'M-4 -101Q0 -97.6 4 -101' : 'M-3.6 -100H3.6', INK, 1.4); L(s, 'M-6 -96q2 4 1 7M0 -95v6M6 -96q-2 4 -1 7', p.dd, 1.2);
    P(s, 'M-9 -119Q0 -123 9 -119Q4 -114 0 -117Q-4 -113 -9 -119Z', p.hair, 1.4);
    lorbeer(s, p, -113, 13);
  },
  chionea(s, p, st) {
    // langes glattes Haar hinter allem
    P(s, 'M-12 -121C-22 -110 -20 -86 -28 -62Q-20 -56 -12 -62L-8 -96H8L12 -62Q20 -56 28 -62C20 -86 22 -110 12 -121Z', p.hair);
    L(s, 'M-17 -108Q-17 -86 -22 -66M17 -108Q17 -86 22 -66', p.dd, 1.4);
    P(s, 'M-18 -90C-32 -70 -36 -48 -40 -28H40C36 -48 32 -70 18 -90Z', p.tuch);
    flat(s, 'M16 -86C28 -68 32 -48 36 -30H24Q22 -58 14 -80Z', INK, .12);
    P(s, 'M-14 -90Q0 -95 14 -90L11 -64L17 -28H-17L-11 -64Z', p.cloth);
    for (const d of ['M-5 -58L-9 -30', 'M4 -58L7 -30', 'M0 -58V-30']) L(s, d, LINE, 1.4);
    L(s, 'M-16 -86C-28 -68 -31 -48 -34 -32M16 -86C28 -68 31 -48 34 -32', p.gold, 2.2);
    P(s, 'M-11 -66H11V-60H-11Z', p.gold, 1.8);
    for (const k of [-1, 1]) arm(s, p, spiegelIf(k, 'M13 -90C24 -86 27 -76 24 -68C21 -62 10 -61 3 -63L4 -71C10 -71 17 -71 17 -74C17 -78 14 -82 10 -84Z'), null, p.cloth);
    hand(s, p, -2, -68, .25, .9); hand(s, p, 3, -67, 2.9, .9);
    // hoher Kragen
    for (const k of [-1, 1]) P(s, spiegelIf(k, 'M7 -90C11 -93 14 -99 19 -99C19 -94 17 -88 13 -85Z'), p.tuchL, 2);
    s.circ(0, -87, 5, p.l, { stroke: INK, sw: 1.6 }); siegel(s, 'chionea', 0, -87, .8, p.eye || p.dd);
    gesicht(s, p, st, { w: 9.8, brauen: 1.2 });
    P(s, 'M-10.4 -110C-10 -124 10 -124 10.4 -110C6 -118 2 -119 0 -121C-2 -119 -6 -118 -10.4 -110Z', p.hair, 1.8);
    P(s, 'M-12 -119L-12 -130L-7 -124L-5 -138L-1.6 -126L0 -146L1.6 -126L5 -138L7 -124L12 -130L12 -119Q0 -125 -12 -119Z', st === 'stein' ? p.l : p.tuchL, 1.8);
    L(s, 'M-3 -126L0 -138', '#ffffff', 1.6); s.circ(0, -122, 1.8, p.gold, { stroke: INK, sw: .8 });
  },
  selandra(s, p, st) {
    // Mondscheibe
    if (st !== 'stein') { for (const [r, o] of [[34, .16], [29, .22]]) s.circ(0, -110, r, p.tuchL, { ...N, op: o }); }
    s.circ(0, -110, 25, st === 'stein' ? p.d : st === 'freund' ? '#ffe9b0' : '#f4f0ff', { stroke: st === 'stein' ? INK : p.tuch, sw: 2.4 });
    s.circ(-9, -122, 4, p.d, { ...N, op: .3 }); s.circ(12, -118, 3, p.d, { ...N, op: .3 });
    P(s, 'M-19 -89C-26 -66 -26 -48 -32 -28H32C26 -48 26 -66 19 -89Z', p.cloth);
    flat(s, 'M9 -80Q14 -52 20 -30H30Q24 -56 18 -86Z', p.d, .7);
    for (const d of ['M-14 -62Q-17 -46 -22 -30', 'M-6 -60Q-4 -46 -9 -30', 'M5 -60Q8 -46 7 -30']) L(s, d, LINE, 1.5);
    P(s, 'M-19 -89Q-8 -82 0 -89Q8 -82 19 -89L15 -68H-15Z', p.m);
    P(s, 'M13 -91C28 -80 30 -56 34 -36L22 -40C18 -60 16 -74 6 -86Z', p.tuch, 2.2); L(s, 'M14 -86C24 -74 26 -60 29 -42', p.tuchL, 2);
    P(s, 'M-16 -68Q0 -64 16 -68V-62Q0 -58 -16 -62Z', p.gold, 1.8);
    for (const k of [-1, 1]) arm(s, p, spiegelIf(k, 'M17 -89C27 -82 27 -66 20 -58C15 -53 7 -55 2 -59L5 -66C10 -63 15 -63 16 -68C17 -73 16 -78 13 -81Z'), k < 0 ? 'M-24 -76L-17 -78L-16 -72L-23 -69Z' : null);
    hand(s, p, -2, -61, .5, .85); hand(s, p, 3, -58, 2.6, .85);
    for (const [x, y, r] of [[-11, -114, 5.4], [11, -114, 5.4], [-12, -107, 4], [12, -107, 4]]) s.circ(x, y, r, p.hair, { stroke: INK, sw: 1.8 });
    gesicht(s, p, st, { w: 10.4, brauen: 1.2 });
    P(s, 'M-11 -108C-12 -128 12 -128 11 -108C7 -117 3 -117 0 -120C-3 -117 -7 -117 -11 -108Z', p.hair, 2);
    s.ell(0, -127, 8, 6, p.hair, { stroke: INK, sw: 2 }); L(s, 'M-6 -127Q0 -123 6 -128M-9 -116Q-4 -122 0 -122Q4 -122 9 -116', p.dd, 1.2);
    P(s, 'M-9 -129C-8 -117 8 -117 9 -129C4 -122 -4 -122 -9 -129Z', st === 'stein' ? p.l : '#fffaf0', 1.8);
  },
  brontar(s, p, st) {
    P(s, 'M-32 -92C-46 -76 -46 -52 -44 -28H44C46 -52 46 -76 32 -92Z', p.mantel);
    for (const k of [-1, 1]) P(s, spiegelIf(k, 'M14 -125C28 -116 22 -100 30 -90C22 -86 16 -90 12 -94Z'), p.hair, 2.2);
    P(s, 'M-28 -91Q-10 -97 0 -95Q10 -97 28 -91L20 -58L22 -28H-22L-20 -58Z', p.m);
    L(s, 'M-18 -84Q-9 -78 0 -83Q9 -78 18 -84', LINE, 1.5);
    P(s, 'M-22 -58Q0 -52 22 -60L30 -28H-30Z', p.tuch);
    for (const d of ['M-14 -52L-18 -30', 'M-2 -50V-30', 'M10 -52L15 -30']) L(s, d, INK, 1.3, .55);
    P(s, 'M10 -95C24 -92 30 -86 27 -81C12 -74 -2 -66 -14 -55L-22 -58C-12 -76 -4 -90 10 -95Z', p.tuch); L(s, 'M12 -89C0 -82 -10 -70 -17 -61', p.tuchL, 2);
    P(s, 'M-22 -61Q0 -56 22 -61V-54Q0 -49 -22 -54Z', p.gold, 2); s.circ(0, -55, 5.5, p.gold, { stroke: INK, sw: 1.6 }); siegel(s, 'brontar', 0, -55, .75, INK);
    // Blitzstab links
    L(s, 'M-43 -30V-112', INK, 7); L(s, 'M-43 -31V-111', p.gold, 3.6);
    P(s, 'M-41 -144L-54 -121H-45L-50 -106L-33 -128H-42L-34 -144Z', st === 'stein' ? p.d : '#ffe259', 2.2);
    arm(s, p, 'M-26 -91C-40 -91 -49 -80 -47 -70C-45 -63 -35 -63 -31 -69L-28 -78C-31 -76 -34 -74 -35 -73C-36 -80 -29 -84 -22 -83Z', 'M-46 -80L-37 -83L-34 -74L-43 -70Z'); hand(s, p, -42, -72, 2.9, 1.1);
    arm(s, p, 'M26 -91C40 -90 47 -76 44 -67C40 -59 29 -56 22 -55V-64C28 -65 33 -68 33 -71C32 -76 27 -79 22 -81Z', 'M29 -66L37 -69L39 -59L31 -56Z'); hand(s, p, 21, -59, .1, 1.05);
    s.circ(24, -87, 5.6, p.gold, { stroke: INK, sw: 1.8 }); siegel(s, 'brontar', 24, -87, .7, INK);
    gesicht(s, p, st, { w: 12, brauen: 2.6 });
    // Bart mit Wellen
    P(s, 'M-12 -107C-16 -96 -17 -86 -10 -80C-9 -76 -4 -76 -2 -79Q0 -73 2 -79C4 -76 9 -76 10 -80C17 -86 16 -96 12 -107C8 -99 6 -99 4 -100Q0 -97 -4 -100C-6 -99 -8 -99 -12 -107Z', p.hair, 2);
    L(s, st === 'freund' ? 'M-4 -100.6Q0 -97.4 4 -100.6' : 'M-3.4 -99.4H3.4', INK, 1.4);
    L(s, 'M-8 -94q-3 5 1 9M-1 -93q-3 6 0 10M7 -94q3 5 -1 9', p.dd, 1.3);
    P(s, 'M-10 -101Q-4 -105 0 -102Q4 -105 10 -101Q4 -99 0 -100.6Q-4 -99 -10 -101Z', p.hair, 1.3);
    P(s, 'M-13 -109C-16 -130 16 -130 13 -109C10 -120 4 -119 0 -122C-4 -119 -10 -120 -13 -109Z', p.hair, 2);
    lorbeer(s, p, -114, 14); P(s, 'M2 -130L-4 -119H0L-2 -112L6 -122H2L6 -130Z', p.gold, 1.2);
  },
};
function spiegelIf(k, d) { return k > 0 ? d : d.replace(/([MLCQ])([^MLCQZHV]*)/g, (m, c, rest) => c + rest.trim().split(/\s+/).map((v, i) => (i % 2 ? v : String(-v))).join(' ') + ' ').replace(/H(-?[\d.]+)/g, (m, x) => 'H' + -x); }

export function gott(god, st) {
  const s = new S(), p = pal(god, st);
  s.ell(10, 6, 62, 12, C.dune, { ...N, op: .28 });
  if (st === 'freund') { for (const [r, o] of [[52, .16], [43, .2]]) s.circ(0, -96, r, '#ffe59a', { ...N, op: o }); s.circ(0, -96, 47, null, { stroke: '#f2c14e', sw: 3, op: .95 }); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; funke(s, +f1(Math.cos(a) * 55), +f1(-96 + Math.sin(a) * 53), i % 2 ? .5 : .8, '#fff6a1'); } }
  FIG[god](s, p, st);
  sockel(s, p, god, st);
  // Licht von links oben am Sockel
  if (st === 'stein') { L(s, 'M-20 -50l7 9l-3 8M24 -84l-5 8', LINE, 1.4); for (const [x, y, rx] of [[-38, -28, 9], [-32, -26, 6], [40, 3, 10]]) s.ell(x, y, rx, 4, '#8fa67e', { stroke: '#647d68', sw: 1.4 }); }
  return s.toString();
}
