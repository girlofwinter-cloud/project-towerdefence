// B-246: Nachtfriedhof Variante B "Gräberallee, Moorpfad" (Bauvorlage docs/design/elemente/Karte-Nachtfriedhof-B.md).
// Reine Funktionen (kein DOM, in Node testbar). Lagen in Entwurfs-Einheiten wie render-painted.js (Kachel = U, Feld ab 0,0).
// Flächen, Zaun und Tore kommen aus den Kartendaten (Friedhofkacheln, Nebenwege, Hauptweg); Gräber, Laternen und Gruft
// stehen fest auf den Friedhöfen (Lagen in Kacheln, GY_LAYOUT). Nur Optik, keine Spielwerte.
import { TILE, COLS, ROWS, PAINTED_STYLE } from './config.js';
import { pathTiles } from './path.js';
import { moundPlace } from './render-digger.js';

const U = PAINTED_STYLE.unit;
const OL = '#2b1a10'; // ink
const f = (n) => Math.round(n * 10) / 10;
const key = (c, r) => `${c},${r}`;
const inField = (c, r) => c >= 0 && r >= 0 && c < COLS && r < ROWS;

// Maße in Kacheln (Bauvorlage, Abschnitt Maße)
const FENCE_IN = 0.15;   // Zaun nach innen versetzt
const GATE_IN = 0.1;     // Torpfosten nach innen versetzt
const GATE_BOW = 0.46;   // Kontrollpunkt des Torbogens: Tormitte + so weit Richtung Hauptweg
const MOUND_FREE = 0.55; // Sperrzone um den Fuß eines Grabhügels (keine Pfützen, Wurzeln, Fransen)
const MUD = { puddles: 9, roots: 26, tufts: 170 };
const FOG_RY = 0.32;     // ry = 0,32 * rx

// Feste Figuren je Friedhof (Reihenfolge wie MAPS.graveyard.graveyards), Lagen in Kacheln (Fuß).
// Laternen: [x, y, Richtung] (-1 = gespiegelt, Lampe zeigt zur Tormitte)
export const GY_LAYOUT = [
  {
    aisle: [[9.8, 3.5], [12.6, 3.5]],
    lanterns: [[10.2, 3.48, 1], [10.2, 3.98, 1]],
    crypt: [14.1, 3.75],
    graves: [
      ['grave', 12.55, 2.85], ['stonecross', 13.15, 2.85], ['grave', 13.15, 3.85],
      ['grave', 12.5, 4.75], ['stonecross', 13.1, 4.75], ['grave', 13.7, 4.75], ['stonecross', 14.3, 4.75],
      ['cross', 10.55, 3.97], ['cross', 11.05, 3.97], ['cross', 11.55, 3.97], ['crossSmall', 10.8, 3.52], ['crossSmall', 11.3, 3.52],
    ],
    fog: [[13.3, 4.9, 2.1], [11.0, 3.75, 1.45]],
  },
  {
    aisle: [[2.7, 13.5], [6.5, 13.5], [6.5, 11.8]],
    lanterns: [[6.2, 12.55, 1], [6.8, 12.55, -1]],
    crypt: null,
    graves: [
      ['stonecross', 0.4, 12.85], ['grave', 1.0, 12.85], ['stonecross', 1.6, 12.85], ['grave', 2.25, 12.85],
      ['grave', 0.5, 13.85], ['stonecross', 1.1, 13.85],
      ['cross', 3.4, 13.95], ['cross', 4.0, 13.95], ['cross', 4.6, 13.95], ['cross', 5.2, 13.95],
    ],
    fog: [[2.5, 13.8, 2.3], [5.8, 13.8, 1.45]],
  },
];
// Nebelband im Rand: [x, y, rx, ry] in Kacheln (oben Mitte, rechts)
const FOG_BANDS = [[6.25, -0.62, 7.9, 0.54], [20.62, 9.6, 0.6, 4.2]];

// Lampenmitte einer Laterne (Fuß + (0,09 k, -0,25 k), gespiegelt nach links), in Spiel-px (Albtraum-Bewegung)
export const lanternLights = () => GY_LAYOUT.flatMap((y) => y.lanterns.map(([x, yy, dir]) => [f((x + 0.09 * dir) * TILE), f((yy - 0.25) * TILE)]));
// Gruft-Tür (Mitte) in Spiel-px: Fuß der Gruft, 0,2 k darüber
export const cryptDoors = () => GY_LAYOUT.filter((y) => y.crypt).map((y) => [f(y.crypt[0] * TILE), f((y.crypt[1] - 0.2) * TILE)]);

// ---------- Formen (Ursprung = Fußpunkt, Inhalt nach oben; Y = Palette yard) ----------
const SHADOW = 'rgba(6,4,14,.4)';
// h: Formhöhe (Maßstab = Zielhöhe * U / h), box: Rahmen um den Fuß in Form-px (für Tests und Sortierung)
const FIGS = {
  grave: {
    h: 78, tall: 0.55, box: [-31.3, -69.8, 31.3, 3.5],
    svg: (Y) => `<ellipse rx="15" ry="3.5" fill="${SHADOW}"/><g transform="translate(-30,-78)">`
      + `<path d="M0 78 Q30 66 60 78 Z" fill="${Y.cross[1]}" stroke="${OL}" stroke-width="2.5"/>`
      + `<path d="M12 76 V34 Q12 10 30 10 Q48 10 48 34 V76 Z" fill="url(#p-gy-grave)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`
      + `<path d="M18 70 V36 Q18 20 28 16" stroke="${Y.stoneLight}" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`
      + `<path d="M22 40 H38 M22 48 H36" stroke="${OL}" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>`
      + `<path d="M12 74 Q18 68 24 74 M38 74 Q44 70 48 74" stroke="${Y.mossStone}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
  },
  stonecross: {
    h: 60, tall: 0.5, box: [-17.1, -57.5, 17.1, 3],
    svg: (Y) => `<ellipse rx="13" ry="3" fill="${SHADOW}"/><g transform="translate(-20,-60)">`
      + `<path d="M16 58 V26 H6 V16 H16 V4 H24 V16 H34 V26 H24 V58 Z" fill="url(#p-gy-grave)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
      + `<path d="M19 52 V20 M9 20 H16" stroke="${Y.stoneLight}" stroke-width="2.2" opacity=".5"/>`
      + `<path d="M4 60 Q20 52 36 60 Z" fill="${Y.cross[1]}" stroke="${OL}" stroke-width="2.2"/></g>`,
  },
  cross: {
    h: 40, tall: 0.42, box: [-11.2, -37.2, 11.2, 2.5],
    svg: (Y) => `<ellipse rx="9" ry="2.5" fill="${SHADOW}"/><g transform="translate(-12,-40)">`
      + `<path d="M10 40 V4 H14 V40 Z M2 13 H22 V18 H2 Z" fill="${Y.cross[0]}" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`
      + `<path d="M11.5 36 V8" stroke="${Y.cross[1]}" stroke-width="1.4"/></g>`,
  },
  crypt: {
    h: 128, tall: 1.35, box: [-60, -116, 60, 8],
    svg: (Y) => `<ellipse rx="56" ry="7" fill="rgba(6,4,14,.45)"/><g transform="translate(-60,-128)">`
      + `<path d="M10 128 V54 H110 V128 Z" fill="url(#p-gy-crypt)" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`
      + `<path d="M10 74 H110 M10 96 H40 M80 96 H110 M10 112 H34 M86 112 H110" stroke="${Y.crypt[1]}" stroke-width="2"/>`
      + `<path d="M2 58 L60 14 L118 58 Z" fill="${Y.roof}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`
      + `<path d="M14 52 L60 20" stroke="${Y.crypt[0]}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`
      + `<path d="M54 40 H66 M60 32 V48" stroke="${Y.grave[0]}" stroke-width="3.5" stroke-linecap="round"/>`
      + `<path d="M42 128 V92 a18 20 0 0 1 36 0 V128 Z" fill="${Y.door}" stroke="${OL}" stroke-width="3"/>`
      + (Y.doorGlow ? `<path d="M46 128 V94 a14 16 0 0 1 28 0 V128 Z" fill="${Y.doorGlow}" opacity=".5"/><ellipse cx="60" cy="128" rx="34" ry="8" fill="url(#p-gy-red)"/>` : '')
      + `<path d="M18 128 V60 M102 128 V60" stroke="${OL}" stroke-width="7"/><path d="M18 128 V60 M102 128 V60" stroke="${Y.crypt[0]}" stroke-width="3"/>`
      + `<path d="M14 126 Q24 116 32 126 M90 126 Q98 118 108 126" stroke="${Y.moss}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
  },
  // Laterne: Lichthof (nicht in box, darf über Bauplätze scheinen), Pfahl, Haken, Lampe
  lantern: {
    h: 36, tall: 0.42, box: [-8, -33.5, 13, 2.5],
    svg: (Y) => '<circle cx="0" cy="-34" r="30" fill="url(#p-gy-lamp)"/>'
      + `<ellipse rx="8" ry="2.5" fill="rgba(6,4,14,.4)"/>`
      + `<path d="M-2 0 V-30 H2 V0 Z" fill="#2a2a40" stroke="${OL}" stroke-width="2"/>`
      + `<path d="M0 -30 Q8 -32 8 -26" fill="none" stroke="${OL}" stroke-width="2.4"/>`
      + `<path d="M4 -26 H12 L11 -16 H5 Z" fill="${Y.lantern}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`
      + `<path d="M4 -26 L8 -30 L12 -26" fill="#2a2a40" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`,
  },
};
FIGS.crossSmall = { ...FIGS.cross, tall: 0.36 };
const CLASS = { grave: 'grave', stonecross: 'stonecross', cross: 'cross', crossSmall: 'cross', crypt: 'crypt', lantern: 'lantern' };

// Kapellenruine (Hindernis, Fuß (34,84) unten Mitte, Farben aus Palette c bzw. c.yard)
export const CHAPEL = {
  w: 68, h: 86,
  svg: (c) => {
    const Y = c.yard;
    return `<ellipse cx="34" cy="84" rx="30" ry="6" fill="rgba(6,4,14,.45)"/>`
      + `<path d="M6 84 V36 L34 10 L62 36 V84 Z" fill="url(#p-gy-crypt)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`
      + `<path d="M6 36 L34 10 L50 24 L44 30 L40 26 L34 34 Z" fill="${Y.roof}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
      + `<path d="M62 36 L56 32 L58 44 L52 48 L62 60" fill="${c.ground[2]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
      + `<path d="M24 84 V58 a10 12 0 0 1 20 0 V84 Z" fill="${Y.door}" stroke="${OL}" stroke-width="3"/>`
      + `<circle cx="34" cy="40" r="6" fill="${Y.doorGlow ?? Y.lantern}" stroke="${OL}" stroke-width="2.4"/><path d="M34 34 V46 M28 40 H40" stroke="${OL}" stroke-width="1.6"/>`
      + `<path d="M10 80 Q16 72 22 80 M48 80 Q54 74 60 80" stroke="${Y.moss}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  },
};

// Kahler Baum (Randwald und Hindernis), Fuß bei (36, 105.6); big: großes Astloch (Albtraum, Augen)
const GNARL_BRANCHES = ['M56 112 C44 98 30 94 20 78 C14 68 18 58 10 50', 'M58 98 C60 78 52 64 58 46 C62 34 54 24 60 12', 'M64 106 C78 94 92 92 100 76 C106 64 116 62 114 50',
  'M20 78 C12 80 6 74 8 68', 'M100 76 C110 80 116 74 112 68', 'M58 46 C48 42 44 34 46 28', 'M60 64 C70 58 74 50 80 48'];
const GNARL_ROOTS = 'M44 174 C34 168 26 172 18 176 M76 174 C86 168 94 172 102 176';
const gnarlSvg = (c, big) => '<g transform="scale(.6)">'
  + `<ellipse cx="60" cy="176" rx="46" ry="8" fill="rgba(6,4,14,.4)"/>`
  + GNARL_BRANCHES.map((d) => `<path d="${d}" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c.trunk[1]}" stroke-width="6.5" fill="none" stroke-linecap="round"/>`).join('')
  + `<path d="${GNARL_ROOTS}" stroke="${OL}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${GNARL_ROOTS}" stroke="${c.trunk[1]}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
  + `<path d="M42 176 C50 160 52 140 50 122 C48 108 50 98 58 92 C66 98 70 108 68 122 C66 140 70 160 80 176 Z" fill="url(#p-gy-bark)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`
  + '<path d="M54 168 C56 150 55 132 56 116" stroke="#8a8ab0" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>'
  + `<ellipse cx="59" cy="138" rx="${big ? 8.5 : 6}" ry="${big ? 11.5 : 8}" fill="#0c0814" stroke="${OL}" stroke-width="2.5"/></g>`;
export const GNARL = { w: 72, h: 107, svg: (c) => gnarlSvg(c, false) };
// Albtraum: großes Astloch, darin blinzeln rote Augen (Bewegungsschicht blink)
export const EYE_GNARL = { ...GNARL, svg: (c) => gnarlSvg(c, true), eyes: [[35.4, 82.2]] };

// ---------- Szene ----------
// Umriss einer Kachelmenge: Kanten im Uhrzeigersinn (Bildschirm, y nach unten), zusammengefasst je Richtung und Art.
// Art der Kante nach dem Nachbarn draußen: 'border' (Feldrand), 'gate' (Hauptweg), sonst 'fence'.
function outline(tiles, main) {
  const next = new Map();
  for (const k of tiles) {
    const [c, r] = k.split(',').map(Number);
    const sides = [[[c, r], [c + 1, r], [c, r - 1]], [[c + 1, r], [c + 1, r + 1], [c + 1, r]], [[c + 1, r + 1], [c, r + 1], [c, r + 1]], [[c, r + 1], [c, r], [c - 1, r]]];
    for (const [a, b, [nc, nr]] of sides) {
      if (tiles.has(key(nc, nr))) continue;
      const kind = !inField(nc, nr) ? 'border' : main.has(key(nc, nr)) ? 'gate' : 'fence';
      next.set(key(...a), { a, b, kind });
    }
  }
  // Ring ablaufen (einfache Fläche ohne Löcher)
  const first = next.values().next().value;
  const ring = [];
  for (let e = first; e && (ring.length === 0 || e !== first); e = next.get(key(...e.b))) {
    ring.push(e);
    if (ring.length > next.size) break;
  }
  // Gerade Kanten gleicher Art zusammenfassen
  const dir = (e) => [Math.sign(e.b[0] - e.a[0]), Math.sign(e.b[1] - e.a[1])];
  const same = (x, y) => x.kind === y.kind && dir(x).join() === dir(y).join();
  const merged = [];
  for (const e of ring) {
    const last = merged.at(-1);
    if (last && same(last, e)) last.b = e.b; else merged.push({ ...e });
  }
  if (merged.length > 1 && same(merged.at(-1), merged[0])) { merged[0].a = merged.at(-1).a; merged.pop(); }
  // Beginn nach einer Kante, die kein Zaun ist (Zaunzüge laufen dann ohne Umbruch)
  const s = merged.findIndex((e, i) => e.kind === 'fence' && merged[(i + merged.length - 1) % merged.length].kind !== 'fence');
  return s > 0 ? [...merged.slice(s), ...merged.slice(0, s)] : merged;
}

// Endpunkte jeder Kante nach innen versetzt (Gehrung mit den Nachbarkanten), in Kacheln
function insetEdges(edges) {
  const inset = (e) => (e.kind === 'fence' ? FENCE_IN : e.kind === 'gate' ? GATE_IN : 0);
  const n = (e) => { const [dx, dy] = [Math.sign(e.b[0] - e.a[0]), Math.sign(e.b[1] - e.a[1])]; return [-dy, dx]; }; // nach innen
  const shift = (p, e) => [p[0] + n(e)[0] * inset(e), p[1] + n(e)[1] * inset(e)];
  // Schnitt zweier achsenparalleler, senkrechter Linien; parallel: Punkt der eigenen Linie
  const meet = (e, o, p) => {
    const ne = n(e), no = n(o);
    if (ne[0] * no[0] + ne[1] * no[1] !== 0) return shift(p, e);
    const q = shift(p, e), r = shift(p, o);
    return ne[0] !== 0 ? [q[0], r[1]] : [r[0], q[1]];
  };
  return edges.map((e, i) => {
    const prev = edges[(i + edges.length - 1) % edges.length], nxt = edges[(i + 1) % edges.length];
    return { ...e, p: meet(e, prev, e.a), q: meet(e, nxt, e.b), n: n(e) };
  });
}

// Hauptweg-Kacheln im Feld mit Laufrichtung ('h' waagerecht, 'v' senkrecht)
function mainTiles(waypoints) {
  const out = new Map();
  for (let i = 0; i + 1 < waypoints.length; i++) {
    const [c1, r1] = waypoints[i], [c2, r2] = waypoints[i + 1];
    const dc = Math.sign(c2 - c1), dr = Math.sign(r2 - r1);
    for (let c = c1, r = r1; ; c += dc, r += dr) {
      if (inField(c, r) && !out.has(key(c, r))) out.set(key(c, r), { c, r, dir: dr ? 'v' : 'h' });
      if (c === c2 && r === r2) break;
    }
  }
  return [...out.values()];
}

// Begrenzungsrahmen einer gedrehten, skalierten Form (Entwurfs-px)
function boxOf(fig, x, y, s, rot, flip) {
  const [x0, y0, x1, y1] = FIGS[fig].box;
  const a = (rot * Math.PI) / 180, cs = Math.cos(a), sn = Math.sin(a);
  const pts = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([px, py]) => {
    const qx = px * flip * s, qy = py * s;
    return [x + qx * cs - qy * sn, y + qx * sn + qy * cs];
  });
  return [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))];
}

// Szene der Friedhöfe und des Moorwegs. map: MAPS.graveyard (Daten), rnd: Zufall der Karte (deterministisch)
export function graveyardScene(map, rnd) {
  const main = pathTiles(map.waypoints || []);
  const sideTiles = new Set();
  const yards = (map.graveyards || []).filter((g) => g.tiles?.length).map((g, i) => {
    const tiles = new Set(g.tiles.map(([c, r]) => key(c, r)));
    const side = [];
    for (const k of pathTiles(g.waypoints || [])) { if (!main.has(k) && !tiles.has(k)) { tiles.add(k); side.push(k); sideTiles.add(k); } }
    const edges = insetEdges(outline(tiles, main));
    const poly = edges.map((e) => e.a);
    // Zaunzüge: zusammenhängende Zaunkanten
    const fences = [];
    let run = null;
    for (const e of edges) {
      if (e.kind !== 'fence') { run = null; continue; }
      if (!run) { run = [e.p]; fences.push(run); }
      run.push(e.q);
    }
    // Tore: Pfosten A, B und Kontrollpunkt Richtung Hauptweg (gegen die Innen-Normale)
    const gates = edges.filter((e) => e.kind === 'gate').map((e) => {
      const mx = (e.p[0] + e.q[0]) / 2, my = (e.p[1] + e.q[1]) / 2;
      return { a: e.p, b: e.q, k: [mx - e.n[0] * GATE_BOW, my - e.n[1] * GATE_BOW] };
    });
    // Halme (40) und Blümchen (10) der Moos-Allee auf den Nebenweg-Kacheln
    const at = () => {
      const [c, r] = side[Math.floor(rnd() * side.length)].split(',').map(Number);
      return [f((c + 0.12 + rnd() * 0.76) * U), f((r + 0.3 + rnd() * 0.62) * U)];
    };
    const halms = side.length ? Array.from({ length: 40 }, at) : [];
    const flowers = side.length ? Array.from({ length: 10 }, at) : [];
    return { tiles: [...tiles], side, poly, fences, gates, halms, flowers, layout: GY_LAYOUT[i] || null };
  });
  // Figuren auf den Friedhöfen (Fuß, Maßstab, Neigung -4..+4 Grad), Lagen in Entwurfs-px
  const figs = [];
  const add = (fig, kx, ky, rot = 0, flip = 1) => {
    const F = FIGS[fig], s = (F.tall * U) / F.h, x = kx * U, y = ky * U;
    figs.push({ fig, kind: CLASS[fig], x: f(x), y: f(y), s: Math.round(s * 1000) / 1000, rot, flip, box: boxOf(fig, x, y, s, rot, flip) });
  };
  for (const y of yards) {
    const L = y.layout;
    if (!L) continue;
    for (const [fig, kx, ky] of L.graves) add(fig, kx, ky, Math.round((rnd() * 8 - 4) * 10) / 10);
    if (L.crypt) add('crypt', ...L.crypt);
    for (const [kx, ky, dir] of L.lanterns) add('lantern', kx, ky, 0, dir);
  }
  // Moorweg: Pfützen, Wurzeln, Grasfransen auf Hauptweg-Kacheln, nicht an den Grabhügeln
  const ways = mainTiles(map.waypoints || []);
  const onMain = (x, y) => main.has(key(Math.floor(x / U), Math.floor(y / U))) && inField(Math.floor(x / U), Math.floor(y / U));
  const mounds = (map.graveMounds || []).map(([c, r, side]) => {
    const p = moundPlace({ x: (c + 0.5) * TILE, y: (r + 0.5) * TILE, side });
    return [(p.x / TILE) * U, (p.y / TILE) * U];
  });
  const free = (x, y) => mounds.every(([mx, my]) => Math.hypot(mx - x, my - y) >= MOUND_FREE * U);
  const pickTile = () => ways[Math.floor(rnd() * ways.length)];
  const mud = { puddles: [], roots: [], tufts: [] };
  const tries = (n, fn) => { for (let i = 0, k = 0; i < n && k < n * 20; k++) if (fn()) i++; };
  if (ways.length) {
    tries(MUD.puddles, () => {
      const t = pickTile();
      const x = (t.c + 0.29 + rnd() * 0.42) * U, y = (t.r + 0.29 + rnd() * 0.42) * U;
      const rx = 10.7 + rnd() * 7.1, ry = 5.9 + rnd() * 2.4;
      if (!free(x, y)) return false;
      mud.puddles.push({ x: f(x), y: f(y), rx: f(rx), ry: f(ry) });
      return true;
    });
    tries(MUD.roots, () => {
      const t = pickTile(), side = rnd() < 0.5 ? -1 : 1, along = (rnd() - 0.5) * 0.8;
      const a = 4.75 + rnd() * 7.15, c = 2.4 + rnd() * 11.9, d = 14.3 + rnd() * 7.1;
      // Wegrand quer zur Laufrichtung (knapp innen, damit der Punkt auf der Kachel liegt), Biegung nach innen
      const cross = side * 0.48 * U, mid = [(t.c + 0.5) * U, (t.r + 0.5) * U];
      const h = t.dir === 'h';
      const x = mid[0] + (h ? along * U : cross), y = mid[1] + (h ? cross : along * U);
      const q = h ? [a, -side * 9.5, c, -side * d] : [-side * 9.5, a, -side * d, c];
      const ex = x + q[2], ey = y + q[3];
      if (!onMain(x, y) || !onMain(ex, ey) || !free(x, y) || !free(ex, ey)) return false;
      mud.roots.push({ x: f(x), y: f(y), q: q.map(f), end: [f(ex), f(ey)] });
      return true;
    });
    // Kanten zu Kacheln, die weder Haupt- noch Nebenweg sind
    const edges = [];
    for (const t of ways) {
      for (const [dc, dr] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
        const k = key(t.c + dc, t.r + dr);
        if (!main.has(k) && !sideTiles.has(k)) edges.push([t, dc, dr]);
      }
    }
    if (edges.length) {
      tries(MUD.tufts, () => {
        const [t, dc, dr] = edges[Math.floor(rnd() * edges.length)];
        // Farbe: dunkel 0 oder 1, gut ein Viertel hell (helle Halme wie die Allee, Entwurf)
        const along = (rnd() - 0.5) * 0.92, v = rnd(), color = v < 0.3 ? 0 : v < 0.72 ? 1 : 2;
        const x = (t.c + 0.5 + dc * 0.52 + (dc ? 0 : along)) * U, y = (t.r + 0.5 + dr * 0.52 + (dr ? 0 : along)) * U + 4.75;
        if (!free(x, y)) return false;
        mud.tufts.push({ x: f(x), y: f(y), color });
        return true;
      });
    }
  }
  return { yards, figs, mud };
}

// ---------- SVG ----------
const pts = (list) => list.map(([x, y]) => `${f(x * U)} ${f(y * U)}`);
const polyD = (poly) => `M ${pts(poly).join(' L ')} Z`;
const lineD = (list) => `M ${pts(list).join(' L ')}`;
const TUFT = (x, y) => `M${x} ${y} q-2.4 -7.1 -7.1 -9.5 M${x} ${y} q0 -8.3 1.2 -13 M${x} ${y} q2.4 -7.1 7.1 -9.5`;

// Verläufe, Filter und Clip der Friedhöfe (in defs)
export function graveyardDefs(gy, c) {
  const Y = c.yard;
  return `<linearGradient id="p-gy-grave" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${Y.grave[0]}"/><stop offset="1" stop-color="${Y.grave[1]}"/></linearGradient>`
    + `<linearGradient id="p-gy-crypt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${Y.crypt[0]}"/><stop offset="1" stop-color="${Y.crypt[1]}"/></linearGradient>`
    + `<linearGradient id="p-gy-bark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c.trunk[1]}"/><stop offset="1" stop-color="${c.trunk[0]}"/></linearGradient>`
    + `<radialGradient id="p-gy-lamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${Y.lantern}" stop-opacity=".55"/><stop offset=".5" stop-color="${Y.lantern}" stop-opacity=".18"/><stop offset="1" stop-color="${Y.lantern}" stop-opacity="0"/></radialGradient>`
    + '<radialGradient id="p-gy-red" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff3a3a" stop-opacity=".55"/><stop offset="1" stop-color="#ff3a3a" stop-opacity="0"/></radialGradient>'
    + '<filter id="p-gy-blur" x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="9"/></filter>'
    + `<clipPath id="p-gy-clip">${(gy?.yards || []).map((y) => `<path d="${polyD(y.poly)}"/>`).join('')}</clipPath>`;
}

// Friedhof-Flächen und Moos-Allee (unter dem Weg). all: Attribute des Bild-Rechtecks
export function yardsSvg(gy, c, all) {
  const Y = c.yard;
  const out = gy.yards.map((y) => `<g class="yard"><path d="${polyD(y.poly)}" fill="${Y.ground}"/></g>`);
  out.push(`<rect ${all} filter="url(#p-mot)" opacity=".35" clip-path="url(#p-gy-clip)"/>`);
  const aisles = gy.yards.filter((y) => y.layout).map((y) => lineD(y.layout.aisle)).join(' ');
  const halms = gy.yards.flatMap((y) => y.halms).map(([x, y]) => TUFT(x, y)).join(' ');
  out.push(`<g class="aisle"><path d="${aisles}" fill="none" stroke="${Y.aisle}" stroke-width="35.6" stroke-linecap="round" stroke-linejoin="round" filter="url(#p-wob)"/>`
    + (halms ? `<path d="${halms}" stroke="${Y.aisleTuft}" stroke-width="2.4" fill="none" opacity=".85" stroke-linecap="round"/>` : '')
    + gy.yards.flatMap((y) => y.flowers).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.85" fill="${Y.aisleFlower}" stroke="${OL}" stroke-width="1.2"/>`).join('')
    + '</g>');
  return out.join('');
}

// Moorweg (eine Gruppe class="path", alle Hauptwege als Teilstücke) und Pfützen, Wurzeln, Fransen
export function mudSvg(d, gy, c) {
  const M = c.mud;
  let s = `<g class="path"><g filter="url(#p-wob)">`
    + `<path d="${d}" fill="none" stroke="rgba(6,4,14,.3)" stroke-width="69" stroke-linejoin="round" transform="translate(0,4.75)"/>`
    + `<path d="${d}" fill="none" stroke="${OL}" stroke-width="64" stroke-linejoin="round"/>`
    + `<path d="${d}" fill="none" stroke="${M.edge}" stroke-width="59.4" stroke-linejoin="round"/>`
    + `<path d="${d}" fill="none" stroke="${M.core}" stroke-width="47.5" stroke-linejoin="round"/>`
    + `<path d="${d}" fill="none" stroke="${M.wet}" stroke-width="16.6" stroke-linejoin="round" opacity=".55" transform="translate(-8.3,0)"/>`
    + `<path d="${d}" fill="none" stroke="${M.wet}" stroke-width="16.6" stroke-linejoin="round" opacity=".55" transform="translate(8.3,0)"/></g>`
    + `<path d="${d}" fill="none" stroke="${M.clod}" stroke-width="3.1" stroke-dasharray="3.6 20.2" stroke-linecap="round" stroke-linejoin="round" opacity=".8" transform="translate(0,-10.7)"/>`
    + `<path d="${d}" fill="none" stroke="${M.clod}" stroke-width="2.6" stroke-dasharray="2.4 27.3" stroke-linecap="round" stroke-linejoin="round" opacity=".7" transform="translate(3.6,10.7)"/></g>`;
  const { puddles, roots, tufts } = gy.mud;
  s += '<g class="mud">';
  for (const p of puddles) {
    s += `<ellipse cx="${p.x}" cy="${p.y}" rx="${p.rx}" ry="${p.ry}" fill="${M.puddle[0]}" stroke="${OL}" stroke-width="1.9"/>`
      + `<path d="M${f(p.x - 5.9)} ${f(p.y - 1.8)} q4.75 -2.4 10.7 -1.2" stroke="${M.puddle[1]}" stroke-width="2.4" fill="none" opacity=".75" stroke-linecap="round"/>`;
  }
  const rd = roots.map((r) => `M${r.x} ${r.y} q${r.q.join(' ')}`).join(' ');
  if (rd) s += `<path d="${rd}" stroke="${M.root[0]}" stroke-width="5.9" fill="none" stroke-linecap="round"/><path d="${rd}" stroke="${M.root[1]}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  for (const [k, color] of [M.tuft[0], M.tuft[1], c.yard.aisleTuft].entries()) {
    const td = tufts.filter((t) => t.color === k).map((t) => TUFT(t.x, t.y)).join(' ');
    if (td) s += `<path d="${td}" stroke="${color}" stroke-width="2.4" fill="none" opacity=".85" stroke-linecap="round"/>`;
  }
  return s + '</g>';
}

// Zaun, Torbögen und Nebel (über dem Weg, unter Licht und Figuren)
export function fenceSvg(gy, c, all) {
  const Y = c.yard, [iron, tip] = Y.fence;
  const out = [];
  for (const y of gy.yards) {
    for (const run of y.fences) {
      const d = lineD(run);
      out.push('<g class="fence">'
        + `<path d="${d}" fill="none" stroke="rgba(6,4,14,.35)" stroke-width="7" transform="translate(0,4.75)"/>`
        + `<path d="${d}" fill="none" stroke="${iron}" stroke-width="14.25" stroke-dasharray="2.85 6.65" stroke-linejoin="miter"/>`
        + `<path d="${d}" fill="none" stroke="${iron}" stroke-width="3.1" transform="translate(0,-3.6)"/>`
        + `<path d="${d}" fill="none" stroke="${iron}" stroke-width="3.1" transform="translate(0,3.6)"/>`
        + `<path d="${d}" fill="none" stroke="${tip}" stroke-width="1.2" stroke-dasharray="1.66 7.84" transform="translate(0.6,-7.7)"/>`
        + pts(run).map((p) => { const [x, yy] = p.split(' ').map(Number); return `<circle cx="${x}" cy="${yy}" r="6.5" fill="${iron}" stroke="${OL}" stroke-width="1.9"/><circle cx="${f(x - 1.4)}" cy="${f(yy - 1.8)}" r="1.9" fill="${tip}"/>`; }).join('')
        + '</g>');
    }
    for (const g of y.gates) {
      const d = `M ${pts([g.a])[0]} Q ${pts([g.k])[0]} ${pts([g.b])[0]}`;
      out.push(`<g class="gate"><path d="${d}" stroke="${OL}" stroke-width="7.1" fill="none"/><path d="${d}" stroke="${tip}" stroke-width="2.4" fill="none"/></g>`);
    }
  }
  // Nebel: auf den Friedhöfen (geclippt), Nebelband im Rand
  const fog = gy.yards.filter((y) => y.layout).flatMap((y) => y.layout.fog).map(([x, yy, rx]) => `<ellipse cx="${f(x * U)}" cy="${f(yy * U)}" rx="${f(rx * U)}" ry="${f(rx * FOG_RY * U)}"/>`).join('');
  out.push(`<g class="fog" fill="${Y.fog}" opacity="${Y.fogAlpha}" filter="url(#p-gy-blur)" clip-path="url(#p-gy-clip)">${fog}</g>`);
  out.push(`<g class="fog-band" fill="${Y.fog}" opacity="${Y.fogBand}" filter="url(#p-gy-blur)">${FOG_BANDS.map(([x, yy, rx, ry]) => `<ellipse cx="${f(x * U)}" cy="${f(yy * U)}" rx="${f(rx * U)}" ry="${f(ry * U)}"/>`).join('')}</g>`);
  return out.join('');
}

// Eine Friedhof-Figur (Grab, Kreuz, Gruft, Laterne)
export function yardFigSvg(t, c) {
  const flip = t.flip === -1 ? `scale(${-t.s} ${t.s})` : `scale(${t.s})`;
  return `<g class="${t.kind}" transform="translate(${t.x} ${t.y})${t.rot ? ` rotate(${t.rot})` : ''} ${flip}">${FIGS[t.fig].svg(c.yard)}</g>`;
}
