// B-282: Bergwerk. B-287a: Albtraum-Palette (painted), Licht/Grusel/Geister folgen (B-287b/c). Bewegung im Normal-Look (Bauvorlage
// Karte-Bergwerk, Zustände): Rauch über Schornsteinen, Essen und Festungen (smoke, wie Grillrauch und Grabnebel),
// Glut der Essen und Laterne am Bergtor glimmen (pulse, wie die Friedhofslaternen). Lagen aus src/painted-mine.js.
// B-283: Zwerge wippen (bob, Form figure; Hammer und Hacke schwingen dabei), Lore mit Schieber und Seilbahn-Kübel
// fahren hin und her (slide, neu: keine vorhandene Art fährt hin und zurück), Augen des Steinwächters flackern (pulse).
// Die bewegten Teile stehen nicht mehr im festen Bild (mineOverSvg), Figuren aus mineFigures.
import { MINE_LAYOUT, mineSmokePoints, mineFigures, dwarfFigure, DWARF_SCALE, ROPE, MOUNT_CRYSTALS, VEIN_STARTS, TERRACES, rimTerraces, rimFits, hash3, crystal, lantern, bucketSvg } from '../painted-mine.js';
import { FRAME_MARGIN as M, MAPS, NM_MOTION } from '../config.js';
import { parseFigure } from '../svg-figure.js';

const SMOKE = mineSmokePoints(); // Spiel-px
// Glut in den Essen (Mitte der Esse) und Laterne am Bergtor, Spiel-px
const forgeGlow = ([x, y]) => [x + 6 - M, y - 12 - M];
const GLOW = [MINE_LAYOUT.forgeLeft, MINE_LAYOUT.forgeBottom, MINE_LAYOUT.forgeTop].map(forgeGlow);
const [lx, ly] = MINE_LAYOUT.lantern;

// B-283: Figuren (Rahmen-px -> Spiel-px), Zwerge im Maßstab DWARF_SCALE; Grubenlampe mit Schein gold-light (wie m-glow)
const C = MAPS.mine.theme.painted.mine;
const FIG = mineFigures(C);
const els = (svg) => parseFigure(svg).all;
const dwarfPart = (id, d, extra = {}) => ({
  id, els: els(d.body), k: DWARF_SCALE, dir: d.pivot && d.pivot[0] < 0 ? -1 : 1,
  tool: d.tool ? els(d.tool) : null, pivot: d.pivot, lamp: d.lamp ? [...d.lamp, C.goldLight, 0.9] : null, ...extra,
});
const DWARVES = FIG.dwarves.map((d) => [d.at[0] - M, d.at[1] - M, [dwarfPart(`mine-${d.id}`, d)]]);
const { cart, pusher } = FIG.cart;
const CART = [[FIG.cart.at[0] - M, FIG.cart.at[1] - M, [
  { id: 'mine-cart', els: els(cart) },
  dwarfPart('mine-pusher', pusher, { dx: pusher.offset[0], dy: pusher.offset[1], bob: { amp: 2, period: 2.4 } }),
]]];
const BUCKETS = FIG.buckets.map((b) => [b.at[0] - M, b.at[1] - M, [{ id: 'mine-bucket', els: els(b.svg) }]]);
const [r0, r1, rc, r2] = ROPE.curve;
const ROPE_CURVE = [r0 - M, r1 - M, rc - M, r2 - M];
const STATUE_EYES = [FIG.eyes.map(([x, y]) => [x - M, y - M])];

// ---------- B-287b: Albtraum, Licht und Grusel im Rand (Bauvorlage Karte-Bergwerk-Albtraum, Rahmen-px) ----------
const INK = '#2b1a10';
const N = {
  web: '#d8dce8', bone: '#d6ccb8', crystalGlow: '#5ff0d0', veinGlow: '#ff9a3a', veinDot: '#ffe8a0', lamp: '#9af07a', // nm-mine-*
  ember: '#ff7a3a', eyeCore: '#bffff0', metal: '#8a90a0', lampOff: '#3a3440', dust: '#c8c0d8',
};
const f = (n) => Math.round(n * 10) / 10;
const W = 2 * M + 800, H = 2 * M + 560; // Bild 900 x 660
// Grubenlaternen an den Toren: Eingang (9,7), Ausgang (16,7), Ausgang (4,10). Ausgang (16,7) 2 px nach links (Vorlage 731):
// Mitte sonst auf der bebaubaren Kachel (17,7)
export const GATE_LAMPS = [[403, 340], [729, 352], [251, 472]];
// Kristallgruppen im Rand [x, y, s] (Glow); MOUNT_CRYSTALS und die Gruppe rechts sind schon im Bild
const RIM_CRYSTALS = [[-48, 150, 1.0], [-36, 350, 0.9], [944, 300, 1.0], [950, 540, 0.9], [470, 652, 0.7], [-56, 560, 0.8]];
const EMBER = [36, 430];
// Grusel (nur Rand): Knochen [x, y, Winkel, Länge], Schädel, umgekippte Loren [x, y, Grad], Kristalle ohne Glow, Werkzeug
const BONES = [[-20, 628, 0.4, 16], [-52, 640, -0.9, 13], [912, 590, 2.6, 16], [955, 606, 0.3, 12], [442, 652, 0.2, 12], [-60, 300, 1.2, 14], [950, 380, -0.7, 14]];
const SKULLS = [[-40, 612], [936, 628], [428, 640]];
const CARTS = [[104, 650, -100], [818, 652, 95], [-40, 498, 170]];
const SPILL = [[118, 640], [132, 646], [95, 656]];
const PICKS = [[226, 656, -15], [-30, 410, 60]], HAMMERS = [[905, 470, 30]], DEAD_LAMP = [-26, 470, 80];
// Spinnweben [x, y, r, a0, a1, Deckkraft]: Bergtor-Portal, Seilbahnmasten, Felswohnungen
const H2 = Math.PI / 2;
const WEBS = [[411, 4, 16, 0, H2], [449, 4, 16, H2, Math.PI], [60, 612, 16, 0, H2], [840, 612, 16, H2, Math.PI],
  ...[[10, 80], [18, 144], [10, 208], [18, 288], [10, 360]].map(([x, y]) => [x, y, 11, 0, H2, 0.5]),
  ...[[890, 72], [882, 138], [890, 216], [882, 288], [890, 348]].map(([x, y]) => [x, y, 11, H2, Math.PI, 0.5])];
// Außenrand: need für rimFits (Rahmen-px), null = im Bild
const outer = (x, y, extra = {}) => (x < 0 ? { side: 'l', a: -x, y, ...extra } : x > W ? { side: 'r', a: x - W, y, ...extra } : null);
const fits = (x, y, ext, extra) => { const nd = outer(x, y, extra); return !nd || rimFits(nd, ext); };
// B-287c: Geister-Zwerge im Außenrand [x, y, Form] (Rahmen-px), nur ganz sichtbar (Seitenzone >= a + 40).
// Hauer links a 90, y 260 (Vorlage a 124, y 280; Mensch 05.12.: bei 1920x1080 links 2 Geister sichtbar), >= 40 px
// Abstand zu den festen Randteilen und zum Schmied
const GHOST_FIT = 40;
export const GHOST_RIM = [[-90, 260, { tool: 'pick', dir: 1, lampHelm: true }], [-140, 560, { tool: 'axe', horns: true }],
  [W + 124, 240, { tool: 'hammer', dir: -1 }], [W + 130, 520, { tool: 'push', dir: -1 }]];
const nearGhost = (x, y) => GHOST_RIM.some(([gx, gy]) => Math.hypot(gx - x, gy - y) < 30);

// Zeichenhilfen (aus der Bauvorlage, Abschnitt Formen/SVG)
function web(x, y, r, a0, a1, op = 0.55) {
  const n = 6, ang = [...Array(n)].map((_, i) => a0 + ((a1 - a0) * i) / (n - 1));
  const pt = (a, rr) => [x + Math.cos(a) * rr, y + Math.sin(a) * rr];
  let d = ang.map((a) => { const [px, py] = pt(a, r); return `M${f(x)} ${f(y)} L${f(px)} ${f(py)}`; }).join(' ');
  for (const k of [0.3, 0.55, 0.8, 1]) {
    const rr = r * k;
    d += ' M' + ang.map((a, i) => {
      const [px, py] = pt(a, rr);
      if (!i) return `${f(px)} ${f(py)}`;
      const [qx, qy] = pt((ang[i - 1] + a) / 2, rr * 0.82);
      return `Q${f(qx)} ${f(qy)} ${f(px)} ${f(py)}`;
    }).join(' ');
  }
  return `<path class="m-web" d="${d}" fill="none" stroke="${N.web}" stroke-width="0.9" stroke-linecap="round" opacity="${op}"/>`;
}
function bone(x, y, ang, len = 16) {
  const col = N.bone, dx = (Math.cos(ang) * len) / 2, dy = (Math.sin(ang) * len) / 2, nx = -Math.sin(ang) * 2.2, ny = Math.cos(ang) * 2.2;
  const knob = (px, py) => `<circle cx="${f(px + nx)}" cy="${f(py + ny)}" r="2.6" fill="${col}" stroke="${INK}" stroke-width="1.2"/><circle cx="${f(px - nx)}" cy="${f(py - ny)}" r="2.6" fill="${col}" stroke="${INK}" stroke-width="1.2"/>`;
  return `<g class="m-bone"><line x1="${f(x - dx)}" y1="${f(y - dy)}" x2="${f(x + dx)}" y2="${f(y + dy)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${knob(x - dx, y - dy)}${knob(x + dx, y + dy)}`
    + `<line x1="${f(x - dx)}" y1="${f(y - dy)}" x2="${f(x + dx)}" y2="${f(y + dy)}" stroke="${col}" stroke-width="2.8" stroke-linecap="round"/></g>`;
}
function skull(x, y) {
  const col = N.bone;
  return `<g class="m-skull"><ellipse cx="${x + 1}" cy="${y + 7}" rx="8" ry="2.2" fill="${INK}" opacity="0.3"/><path d="M${x - 6} ${y + 2} Q${x - 7} ${y - 8} ${x} ${y - 8} Q${x + 7} ${y - 8} ${x + 6} ${y + 2} L${x + 4} ${y + 6} H${x - 4} Z" fill="${col}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`
    + `<circle cx="${x - 2.5}" cy="${y - 1.5}" r="1.8" fill="${INK}"/><circle cx="${x + 2.5}" cy="${y - 1.5}" r="1.8" fill="${INK}"/><path d="M${x - 2} ${y + 4} v2 M${x} ${y + 4} v2 M${x + 2} ${y + 4} v2" stroke="${INK}" stroke-width="0.8"/></g>`;
}
function cartTipped(x, y, rot, C) { // umgekippte Lore, Erz verschüttet
  const [, g1, g2] = C.gravel;
  return `<g class="m-cart-tipped" transform="translate(${x} ${y}) rotate(${rot})"><ellipse cx="0" cy="6" rx="16" ry="3" fill="${INK}" opacity="0.25"/><rect x="-13" y="-10" width="26" height="13" rx="2" fill="${g2}" stroke="${INK}" stroke-width="2"/>`
    + `<path d="M-13 -4 H13" stroke="${g1}" stroke-width="1.5"/><circle cx="-7" cy="4" r="3.6" fill="${C.rail}" stroke="${INK}" stroke-width="1.5"/><circle cx="7" cy="4" r="3.6" fill="${C.rail}" stroke="${INK}" stroke-width="1.5"/></g>`;
}
function pickaxe(x, y, ang, C) {
  const wood = C.wood[2];
  return `<g class="m-tool" transform="translate(${x} ${y}) rotate(${ang})"><line x1="-10" y1="0" x2="10" y2="0" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/><line x1="-10" y1="0" x2="10" y2="0" stroke="${wood}" stroke-width="2.4" stroke-linecap="round"/>`
    + `<path d="M6 -8 Q11 -1 8 8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M6 -8 Q11 -1 8 8" fill="none" stroke="${N.metal}" stroke-width="2" stroke-linecap="round"/></g>`;
}
function hammer(x, y, ang, C) {
  const wood = C.wood[2];
  return `<g class="m-tool" transform="translate(${x} ${y}) rotate(${ang})"><line x1="-9" y1="0" x2="7" y2="0" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/><line x1="-9" y1="0" x2="7" y2="0" stroke="${wood}" stroke-width="2.4" stroke-linecap="round"/>`
    + `<rect x="6" y="-5" width="6" height="10" rx="1" fill="${N.metal}" stroke="${INK}" stroke-width="1.4"/></g>`;
}
// Grubenlaterne an einem Strich (ink 2 px von y−13 bis y−24)
const hungLamp = (x, y, C) => `<line x1="${x}" y1="${y - 13}" x2="${x}" y2="${y - 24}" stroke="${INK}" stroke-width="2"/>${lantern(x, y, C)}`;
// Glow-Mitte einer Kristallgruppe [x, y−8·s, r 34·s]
const crystalGlow = ([x, y, s]) => [x, f(y - 8 * s), f(34 * s)];

// Außenrand: Zusätze je Terrasse k und Rasterzeile j (nur Zeilen ohne Normal-Deko). Raster über den Bereich ohne ext.t/b
// (oben/unten keine Zusätze), alle Terrassen; show = ganz sichtbar und nicht im Eckbereich (rimFits), need = dasselbe für
// die Bewegung. Nichts im Umkreis 30 px um die Außenrand-Geister. So haben Bild und Bewegung dieselben Zusätze.
const RIM_MAX = 2000;
export function nightRim(ext = {}) {
  const T2 = rimTerraces({ l: RIM_MAX, r: RIM_MAX }), Tz = TERRACES, out = [];
  for (const side of ['l', 'r']) {
    const sd = side === 'l' ? 0 : 1, X = (a) => f(side === 'l' ? -a : W + a);
    T2[side].forEach(({ edge, deco }, k) => {
      const base = Tz.first + k * Tz.width, used = new Set(deco.map((d) => d.j));
      let glows = 0;
      const add = (o) => {
        if (nearGhost(o.x, o.y)) return;
        if (o.glow) { if (glows >= 3) return; glows++; }
        const need = { side, a: Math.abs(o.x - (side === 'l' ? 0 : W)), y: o.y, ...(o.kind === 'lamp' ? {} : { corner: true }) };
        out.push({ side, k, ...o, need, show: rimFits(need, ext) });
      };
      // Laternen der Terrasse (Deko lamp) zählen zuerst; sichtbar wie die Terrassen-Deko (terraceOpts.fit, ohne Eckregel)
      for (const d of deco) if (d.kind === 'lamp') add({ kind: 'lamp', x: +X(d.a), y: d.y, glow: [+X(d.a), f(d.y - 4), 22] });
      // gleiche Zeilen wie die Normal-Deko (rimTerraces ohne ext.t/b: y0 = −80, y1 = H + 80)
      for (let j = Math.floor(-80 / Tz.decoStep); j * Tz.decoStep <= H + 80; j++) {
        if (used.has(j)) continue;
        const y = f(j * Tz.decoStep + hash3(k, j, 10 + sd * 10) * 60), q = hash3(k, j, 40 + sd);
        const x = +X(base + Tz.jag + 24 + hash3(k, j, 41 + sd) * (Tz.width - Tz.jag - 48));
        if (q < 0.18) {
          const s = f(0.8 + 0.3 * hash3(k, j, 42));
          add({ kind: 'crystal', x, y, s, glow: crystalGlow([x, y, s]) });
        } else if (q < 0.32) {
          const [ea, ey] = edge.reduce((b, p) => (Math.abs(p[1] - y) < Math.abs(b[1] - y) ? p : b));
          add({ kind: 'web', x: +X(ea), y: ey, r: f(14 + 8 * hash3(k, j, 43)), a0: sd ? 0 : H2, a1: sd ? H2 : Math.PI });
        } else if (q < 0.42) add({ kind: 'bones', x, y });
        else if (q < 0.48) add({ kind: 'cart', x, y, rot: sd ? -100 : 95 });
      }
    });
  }
  return out;
}
const rimItemSvg = (o, C) => (o.kind === 'lamp' ? '' // die Laterne zeichnet schon die Terrasse (painted-mine.js)
  : o.kind === 'crystal' ? crystal(o.x, o.y, o.s, C)
    : o.kind === 'web' ? web(o.x, o.y, o.r, o.a0, o.a1, 0.5)
      : o.kind === 'bones' ? skull(o.x, o.y) + bone(o.x + 12, o.y + 6, 0.3, 14)
        : cartTipped(o.x, o.y, o.rot, C));

// Festes Bild über der Szene (svgFrame): Adern-Schein, Laternen, Kristalle, Augenkerne, stille Seilbahn, Grusel, Außenrand
function nightFrameSvg(sc, c, ext = {}) {
  const C = c.mine, e = { l: ext.l || 0, t: ext.t || 0, r: ext.r || 0, b: ext.b || 0 };
  let g = '<g class="m-night">';
  // Erzadern: Schein (5 px, weich), darüber Kern und Punkt
  g += '<g class="m-vein-glow">' + VEIN_STARTS.map(([x0, y0]) => {
    const d = `M${x0} ${y0} l-5 8 l4 5 l-6 9 l3 6`;
    return `<path d="${d}" fill="none" stroke="${N.veinGlow}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.35" filter="url(#m-vein-blur)"/>`
      + `<path d="${d}" fill="none" stroke="${C.vein}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f(x0 - 4)}" cy="${f(y0 + 19)}" r="1.8" fill="${N.veinDot}"/>`;
  }).join('') + '</g>';
  // Seilbahn steht still: Kübel an ihren Lagen, Kübel 3 um 14° gekippt
  MINE_LAYOUT.ropeway.buckets.forEach((x, i) => {
    g += `<g class="m-bucket"${i === 2 ? ` transform="rotate(14 ${x} ${ROPE.hang})"` : ''}>${bucketSvg(x, ROPE.hang, C)}</g>`;
  });
  for (const [x, y] of GATE_LAMPS) g += hungLamp(x, y, C);
  for (const [x, y, s] of RIM_CRYSTALS) if (fits(x, y, e)) g += crystal(x, y, s, C);
  for (const [x, y] of FIG.eyes) g += `<circle cx="${x}" cy="${y}" r="2" fill="${N.eyeCore}"/>`;
  // Grusel und Verfall
  for (const [x, y, r, a0, a1, op] of WEBS) g += web(x, y, r, a0, a1, op);
  // Teile im Außenrand nur ganz sichtbar (rimFits)
  for (const [x, y, rot] of CARTS) if (fits(x, y, e)) g += cartTipped(x, y, rot, C);
  for (const [x, y] of SPILL) g += crystal(x, y, 0.35, C);
  for (const [x, y, a, l] of BONES) if (fits(x, y, e)) g += bone(x, y, a, l);
  for (const [x, y] of SKULLS) if (fits(x, y, e)) g += skull(x, y);
  for (const [x, y, a] of PICKS) if (fits(x, y, e)) g += pickaxe(x, y, a, C);
  for (const [x, y, a] of HAMMERS) if (fits(x, y, e)) g += hammer(x, y, a, C);
  const [dx, dy, da] = DEAD_LAMP;
  if (fits(dx, dy, e)) g += `<g class="m-lamp-off" transform="rotate(${da} ${dx} ${dy})">${lantern(dx, dy, { ...C, goldA: N.lampOff, goldLight: N.lampOff }).replace(/<circle [^>]*url\(#m-glow\)[^>]*\/>/, '')}</g>`;
  // Ecken-Spinnweben an den echten Bildecken
  g += web(-e.l, -e.t, 70, 0, H2) + web(W + e.r, -e.t, 70, H2, Math.PI) + web(-e.l, H + e.b, 60, -H2, 0) + web(W + e.r, H + e.b, 60, Math.PI, 1.5 * Math.PI);
  // Außenrand: Zusätze auf den Terrassen (nur sichtbare Terrassen)
  g += '<g class="m-rim-night">' + nightRim(e).filter((o) => o.show).map((o) => rimItemSvg(o, C)).join('') + '</g>';
  return g + '</g>';
}
// Mitten aller festen Zusätze [x, y, Art] in Rahmen-px (Tests: nichts auf bebaubaren Kacheln, Außenrand)
export const NIGHT_DECO = [
  ...GATE_LAMPS.map(([x, y]) => [x, y, 'lamp']), ...RIM_CRYSTALS.map(([x, y]) => [x, y, 'crystal']),
  ...MINE_LAYOUT.ropeway.buckets.map((x) => [x, ROPE.hang, 'bucket']), ...WEBS.map(([x, y]) => [x, y, 'web']),
  ...BONES.map(([x, y]) => [x, y, 'bone']), ...SKULLS.map(([x, y]) => [x, y, 'skull']), ...CARTS.map(([x, y]) => [x, y, 'cart']),
  ...SPILL.map(([x, y]) => [x, y, 'spill']), ...PICKS.map(([x, y]) => [x, y, 'tool']), ...HAMMERS.map(([x, y]) => [x, y, 'tool']),
  [DEAD_LAMP[0], DEAD_LAMP[1], 'lamp-off'], [EMBER[0], EMBER[1], 'ember'],
];
// Glow-Mitten der Bewegung (Spiel-px), [x, y, r]
const game = ([x, y, r]) => [f(x - M), f(y - M), r];
const RIM = nightRim({ l: RIM_MAX, r: RIM_MAX });
const CRYSTAL_SPOTS = [...MOUNT_CRYSTALS, MINE_LAYOUT.crystalRight, ...RIM_CRYSTALS];
export const NIGHT_GLOWS = {
  crystals: CRYSTAL_SPOTS.map(crystalGlow).map(game),
  crystalNeed: CRYSTAL_SPOTS.map(([x, y]) => outer(x, y)),
  veins: VEIN_STARTS.map(([x0, y0]) => game([x0 - 2, y0 + 14])),
  lamps: [...GATE_LAMPS, MINE_LAYOUT.lantern].map(([x, y]) => game([x, y - 4])),
  rimLamps: RIM.filter((o) => o.kind === 'lamp').map((o) => game(o.glow)),
  rimLampNeed: RIM.filter((o) => o.kind === 'lamp').map((o) => o.need),
  rimCrystals: RIM.filter((o) => o.kind === 'crystal').map((o) => game(o.glow)),
  rimCrystalNeed: RIM.filter((o) => o.kind === 'crystal').map((o) => o.need),
};

// ---------- B-287c: Geister-Zwerge und Stollen-Augen ----------
// Geister-Palette C_GHOST (Bauvorlage): Kontur nm-mine-ghost-line, helle Teile nm-mine-ghost, dunkle nm-mine-ghost-shade;
// übrige Farben nach Luminanz (0.3R + 0.59G + 0.11B) / 255 > 0.45 -> hell
const GHOST = { line: '#5f93b0', light: '#eefaff', shade: '#b8def0' };
const GHOST_LIGHT = new Set(['cream', 'skin', 'helm', 'axe', 'beard', 'horn', 'gold', 'rune', 'goldLight', 'crystal', 'railShine']);
const GHOST_SHADE = new Set(['cheek', 'boot', 'belt', 'smock', 'wood', 'gravel', 'rail']);
const lum = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255)) / 255; };
function ghostColor(key, v) {
  if (Array.isArray(v)) return v.map((x) => ghostColor(key, x));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, ghostColor(k, x)]));
  if (typeof v !== 'string' || v[0] !== '#') return v;
  if (key === 'ink') return GHOST.line;
  if (GHOST_LIGHT.has(key)) return GHOST.light;
  if (GHOST_SHADE.has(key)) return GHOST.shade;
  return lum(v) > 0.45 ? GHOST.light : GHOST.shade;
}
export const C_GHOST = ghostColor('mine', C);
const GFIG = mineFigures(C_GHOST);
const ghostPart = (id, d, extra = {}) => ({ ...dwarfPart(id, d), lamp: d.lamp ? [...d.lamp, C_GHOST.goldLight, 0.9] : null, halo: true, ...extra });
const GHOST_DWARVES = GFIG.dwarves.map((d) => [d.at[0] - M, d.at[1] - M, [ghostPart(`mine-ghost-${d.id}`, d)]]);
const GHOST_CART = [[GFIG.cart.at[0] - M, GFIG.cart.at[1] - M, [
  { id: 'mine-ghost-cart', els: els(GFIG.cart.cart) },
  ghostPart('mine-ghost-pusher', GFIG.cart.pusher, { dx: GFIG.cart.pusher.offset[0], dy: GFIG.cart.pusher.offset[1], bob: { amp: 2, period: 4.2 } }),
]]];
const D0 = C_GHOST.dwarf;
const GHOST_RIM_FIGS = GHOST_RIM.map(([x, y, o], i) => [x - M, y - M,
  [ghostPart(`mine-ghost-rim${i}`, dwarfFigure({ smock: D0.smock[0], beard: D0.beard[0], ...o }, C_GHOST))]]);
const GHOST_RIM_NEED = GHOST_RIM.map(([x, y]) => outer(x, y, { fit: GHOST_FIT }));
// Stollen-Augen: je Tor ein Paar tief im Mund (Paarmitte, Abstand gap), Perioden 5,0 / 6,3 / 7,6 s, geschlossen 8 %
export const GATE_EYES = [[418, 364, 5.0], [710, 363, 6.3], [230, 483, 7.6]];
const EYE = { color: '#d8ff5a', rx: 1.9, ry: 1.3, gap: 3, glow: 10, glowAlpha: [0.5, 0.9], glowPeriod: 3.2, compactScale: 1.5 }; // nm-eye-moss
const eyeEntry = (x, y, period, count, need) => ({ kind: 'blink', count, ...EYE, period, closed: f(0.08 * period), at: [[f(x - M), f(y - M)]], ...(need ? { need: [need] } : {}) });
// Augen in den Stolleneingängen der Terrassen (x−3 / x+3, y−6), Periode 5,0 + 1,3·(j mod 3) s; nur ganz sichtbar
const RIM_ADITS = (() => {
  const T2 = rimTerraces({ l: RIM_MAX, r: RIM_MAX }), out = [];
  for (const side of ['l', 'r']) for (const { deco } of T2[side]) for (const d of deco) {
    if (d.kind !== 'adit') continue;
    const x = side === 'l' ? -d.a : W + d.a;
    if (!nearGhost(x, d.y)) out.push([x, d.y - 6, 5.0 + 1.3 * (((d.j % 3) + 3) % 3), { side, a: d.a, y: d.y }]);
  }
  return out;
})();

export default {
  // B-287a (Bauvorlage Karte-Bergwerk-Albtraum, Tokens nm-mine-*): kalte Mondnacht, violetter Fels, dunkle Fenster (eye),
  // grünliche Laternen über goldA/goldLight. Keine Abdunkel-Fläche, Formen unverändert. `mine` wird beim Mischen ganz
  // ersetzt, darum vollständig (dwarf wie normal).
  painted: {
    ground: ['#44485e', '#3a3e54', '#30344a'], // nm-mine-1..3
    sun: ['#8ab0d0', '#1a1430'], // nm-mine-moon, nm-mine-dusk
    path: ['#1e1824', '#2b1a10', '#262030', '#665a74', '#665a74'], // nm-mine-path-groove, ink, -edge; Gleisbett und Mitte nm-mine-carved-b (Gegner-Kontur ≥ 0,25, Mensch 05.12.)
    pathDots: ['#5e5866', '#221c24'], // nm-mine-gravel-b/a
    dots: ['#7a7088', '#3a3040', '#5a5068'], // nm-mine-pebble-a/b/c
    rock: ['#5e4e6e', '#8a7c98'],
    cliff: ['#8a7c98', '#5e4e6e', '#8a7c98', '#3a2c48', '#3a2c48'],
    stone: ['#8a8094', '#665a74', '#463a54'], // nm-mine-carved-a/b/c
    mine: {
      ink: '#2b1a10', cream: '#fff3d2', gold: '#a89050', goldLight: '#b8f0a0', goldA: '#8ad890', goldB: '#5a3a30', horn: '#e3d2b0',
      base: '#3a3e54', blot: ['#44485e', '#363a50', '#4a4c64', '#30344a', '#50526a'], strata: '#8a84a0',
      pebble: ['#7a7088', '#3a3040', '#5a5068'], crack: '#1e1824', tuft: '#4a5a4a', moss: '#4a4a3a',
      crystal: ['#6ff0d8', '#f0fffc'],
      gravel: ['#221c24', '#5e5866', '#3a3440'], rail: '#2a2a30', railShine: '#9aa4b0', wood: ['#3a2c2e', '#4a3a36', '#5a4842'],
      rock: ['#8a7c98', '#5e4e6e', '#3a2c48'], peak: '#b4acc8', carved: ['#8a8094', '#665a74', '#463a54'],
      rune: '#7a8a6a', vein: '#ffc860', eye: '#26202e', flag: '#34405a',
      roof: ['#2a3440', '#3a4654'], roof2: ['#3a2630', '#4a3438'], sun: '#8ab0d0', dusk: '#1a1430',
      smoke: ['#a0a8b8', '#5a5a6a'], gong: '#7a6a48', ember: '#6a3a3a',
      dwarf: C.dwarf, // wie normal; Geister-Palette C_GHOST folgt mit B-287c
    },
  },
  noCliffs: true, // wie normal: keine Klippen-Plateaus im Rand
  defs: '<filter id="m-vein-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>',
  svgFrame: nightFrameSvg,
  gateLamps: GATE_LAMPS.map(([x, y]) => [x - M, y - M]), // Spiel-px, Warnung am Ausgang (render.js)
  terraceOpts: { fit: true, avoid: GHOST_RIM.map(([x, y]) => [x, y]) }, // Terrassen-Deko nur ganz sichtbar, frei um die Geister
  // B-287b: Lichtinseln (Bauvorlage „Licht“), Glow-Radius je Punkt (dritter Wert); Geister und Stollen-Augen folgen (B-287c)
  motion: [
    // B-287c: Stollen-Augen der Tore (blink mit Glow, Handy × 1,5)
    ...GATE_EYES.map(([x, y, per]) => eyeEntry(x, y, per, [1, 1])),
    { kind: 'pulse', count: [10, 6], color: N.crystalGlow, alpha: [0.45, 0.85], period: 3.6, at: NIGHT_GLOWS.crystals, need: NIGHT_GLOWS.crystalNeed }, // nm-mine-crystal-glow
    { kind: 'pulse', count: [8, 4], color: N.veinGlow, alpha: [0.35, 0.85], r: 12, period: 4.0, at: NIGHT_GLOWS.veins },  // nm-mine-vein-glow
    { kind: 'pulse', count: [4, 4], color: N.lamp, alpha: [0.45, 0.8], r: 22, period: 2.6, at: NIGHT_GLOWS.lamps },       // nm-mine-lamp
    { kind: 'pulse', count: [1, 1], color: N.ember, alpha: [0.3, 0.7], r: 16, period: 3.0, at: [game([...EMBER])] },      // nm-mine-ember
    { kind: 'pulse', count: [1, 1], color: N.crystalGlow, alpha: [0.2, 0.9], r: 8, period: 1.8, at: STATUE_EYES },       // Augen Steinwächter
    // Außenrand (Seitenzonen): Laternen und Kristalle der Terrassen; auf dem Handy nicht (dort keine Terrassen-Glows nötig)
    { kind: 'pulse', count: [NIGHT_GLOWS.rimLamps.length, 0], color: N.lamp, alpha: [0.45, 0.8], r: 22, period: 2.6, at: NIGHT_GLOWS.rimLamps, need: NIGHT_GLOWS.rimLampNeed },
    { kind: 'pulse', count: [NIGHT_GLOWS.rimCrystals.length, 0], color: N.crystalGlow, alpha: [0.45, 0.85], period: 3.6, at: NIGHT_GLOWS.rimCrystals, need: NIGHT_GLOWS.rimCrystalNeed },
    // B-287c: Geister-Zwerge (gleiche Lagen und Bewegung wie normal, langsamer), Lore mit Schieber 7 s je Richtung
    { kind: 'bob', shape: 'figure', ghost: { alpha: NM_MOTION.ghost.alpha }, count: [4, 4], amp: 2, period: 4.2, swing: { range: [-35, 25], period: 2.8 }, at: GHOST_DWARVES },
    { kind: 'slide', ghost: { alpha: NM_MOTION.ghost.cartAlpha }, count: [1, 1], range: [-60, 120], period: 14, at: GHOST_CART },
    // Außenrand: vier Geister und die Augen der Terrassen-Stollen, nur ganz sichtbar, nicht auf dem Handy
    { kind: 'bob', shape: 'figure', ghost: { alpha: NM_MOTION.ghost.alpha }, count: [4, 0], amp: 2, period: 4.2, swing: { range: [-35, 25], period: 2.8 }, at: GHOST_RIM_FIGS, need: GHOST_RIM_NEED },
    ...RIM_ADITS.map(([x, y, per, need]) => eyeEntry(x, y, per, [1, 0], need)),
  ],
  // Summe Desktop 22, Handy 16 (vier Zwerge einzeln, der Schieber fährt mit der Lore)
  day: [
    { kind: 'smoke', count: [8, 4], color: '#e8d8c8', alpha: 0.7, r: 5, lift: 22, period: 2.4, hideStill: true, at: SMOKE }, // map-mine-smoke
    { kind: 'pulse', count: [3, 1], color: '#ff9a3c', base: 0.5, r: 12, period: 1.3, at: GLOW },                       // map-mine-ember
    { kind: 'pulse', count: [1, 1], color: '#ffe27a', base: 0.6, r: 10, period: 1.3, at: [[lx - M, ly - 4 - M]] },    // gold-light
    // B-283 (Bauvorlage „Zustände“): Zwerge wippen 2 px in 2,4 s, Hammer und Hacke schwingen −35°…25° in 0,9 s
    { kind: 'bob', shape: 'figure', count: [4, 4], amp: 2, period: 2.4, swing: { range: [-35, 25], period: 0.9 }, at: DWARVES },
    { kind: 'slide', count: [1, 1], range: [-60, 120], period: 7, at: CART },                                         // Lore, 7 s
    { kind: 'slide', count: [4, 4], range: [-40, 40], period: 6, rope: ROPE_CURVE, at: BUCKETS },                     // Seilbahn, 6 s
    { kind: 'pulse', count: [1, 1], color: '#5fd0c0', base: 0.8, r: 6, period: 1.3, at: STATUE_EYES },               // map-mine-crystal
  ],
};
