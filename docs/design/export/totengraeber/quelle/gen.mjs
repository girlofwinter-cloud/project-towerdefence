// Generator der fünf Grabstellen (B-367). Eine Quelle: Palette je Karte + Look (normal/albtraum) -> SVG je Karte und Look.
// Aufruf: node gen.mjs <ausgabeordner>. Koordinaten: Box 40 x 22 Entwurfs-px, Fuß (20, 22), Hinweise ragen nach oben/seitlich über die Box.
import fs from 'node:fs';
const INK = '#2b1a10';
const f1 = (n) => +n.toFixed(2);
const P = (d, fill, o = {}) => `<path d="${d}" fill="${fill}"${o.sw === 0 ? '' : ` stroke="${o.st || INK}" stroke-width="${o.sw ?? 2.5}" stroke-linejoin="round" stroke-linecap="round"`}/>`;
const L = (d, st, sw, o = {}) => `<path d="${d}" fill="none" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${o.op ? ` opacity="${o.op}"` : ''}/>`;
const C = (x, y, r, fill, sw = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${sw ? ` stroke="${INK}" stroke-width="${sw}"` : ''}/>`;
// Holz-/Eisenstab mit Kontur: ink dick darunter, Farbe darüber
const stick = (d, col, w = 3) => L(d, INK, w + 2.5) + L(d, col, w);
// Grube und Schein (nm = Augenfarbe des Albtraum-Stils, sonst kein Schein; Alpha wie ENEMY_STYLE.digger.pitGlowAlpha)
const PIT_D = 'M8 17 Q20 11 32 17 Q20 21 8 17 Z';
const HEAP_D = 'M26 20 Q30 9 38 11 Q42 16 40 21 Z';
const glow = (nm, d = PIT_D) => (nm ? `<path d="${d}" fill="${nm}" fill-opacity="0.35"/>` : '');
const shadow = `<ellipse cx="20" cy="22" rx="19" ry="2.6" fill="rgba(20,30,40,0.28)"/>`;

// ---------- Zwergenmine: eingestürzter Stollen ----------
function mine(c, nm) {
  const heap = P('M1 21 Q3 10 11 8 Q15 3 22 5 Q31 4 35 11 Q40 15 39 21 Q20 25 1 21 Z', c.dirt);
  const crest = L('M7 15 Q12 9 19 8', c.dirtHi, 2.2);
  const rockL = P('M4 21 L6 13 Q10 10 15 13 L17 21 Z', c.rock) + L('M8 15 L11 13', c.rockHi, 2);
  const rockR = P('M26 21 L28 14 Q33 11 37 15 L38 21 Z', c.rock) + L('M30 15 L33 13.5', c.rockHi, 2);
  const rockT = P('M17 9 L19 4 Q22 2 25 5 L26 9 Z', c.rock) + L('M20 5.5 L22 4.5', c.rockHi, 1.8);
  const beams = stick('M12 0 L21 12', c.wood, 2.8) + stick('M31 1 L23 11', c.wood, 2.8) + L('M12 0 L10.5 -2 M12 0 L14 -1.5', INK, 1.4);
  const helmet = P('M24 10 Q24 2 30.5 2 Q37 2 37 10 Z', c.brass, { sw: 2 }) + L('M24.5 8 H36.5', INK, 1.6) + C(30.5, 3.6, 1.9, c.lamp, 1.2);
  const pick = stick('M8 11 L4 0', c.wood, 2) + stick('M0 1 Q3.5 -5 9 -1', c.iron, 1.8);
  const closed = shadow + heap + crest + beams + rockL + rockT + helmet + rockR + pick;
  const dust = C(2, 17, 1.5, c.dirtHi, 1) + C(39, 8, 1.4, c.dirtHi, 1) + C(35, 3, 1.2, c.rockHi, 1) + L('M3 12 q-2 -3 0 -6 M38 15 q3 -2 2 -6', c.dust, 1.6, { op: 0.8 });
  const pit = P(PIT_D, c.pit, { sw: 2 }) + glow(nm) + C(15.5, 17, 1.3, c.lamp, 0) + `<ellipse cx="15.5" cy="16.4" rx="3" ry="1.6" fill="${c.lamp}" fill-opacity="0.28"/>`;
  const open = shadow + P('M1 21 Q3 12 10 10 Q20 6 30 10 Q38 13 39 21 Q20 25 1 21 Z', c.dirt) + pit
    + stick('M8 8 L31 19', c.wood, 3) + P(HEAP_D, c.dirtHi, { sw: 2 }) + P('M27 21 L28 16 Q32 13 36 16 L37 21 Z', c.rock, { sw: 2 }) + L('M30 17 L33 15.5', c.rockHi, 1.6)
    + P('M3 21 L5 15 Q8 13 11 15 L12 21 Z', c.rock, { sw: 2 }) + pick;
  return { closed, digging: closed + dust, open };
}

// ---------- Eiswelt: Schneewehe mit Eisscholle ----------
function ice(c, nm) {
  const drift = P('M1 21 Q4 12 12 9 Q16 4 22 5 Q32 5 36 12 Q41 16 39 21 Q20 25 1 21 Z', c.snow)
    + `<path d="M3 18 Q20 24 38 19 Q40 21 39 21 Q20 25 1 21 Z" fill="${c.snowShade}"/>` + L('M8 13 Q12 9 18 8', c.snowShade, 2);
  const hint = P('M17 16 Q17 9 22 9 Q27 9 27 16 Z', c.under, { sw: 0 }) + L('M17.5 11 Q14.5 8 15.5 4.5 M26.5 11 Q29.5 8 28.5 4.5', c.under, 2.2);
  const slab = `<path d="M10 14 L14 5 L27 3 L33 10 L29 17 L14 18 Z" fill="${c.iceB}" fill-opacity="0.78" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`
    + P('M14 5 L27 3 L25 8 L16 9 Z', c.iceA, { sw: 0 }) + L('M17 12.5 L22 10.5 M24 14 L27 12', '#ffffff', 1.8, { op: 0.9 });
  const axe = stick('M36 11 L37.5 0', c.wood, 2) + stick('M34 -1 Q37.5 -6 42 -1', c.iron, 1.8);
  const closed = shadow + drift + hint + slab + axe;
  const dust = L('M4 11 l-2 -3 M2 17 l-3 0 M38 17 l3 -1', c.iceA, 1.8) + C(1, 13, 1.1, '#ffffff', 0.8) + C(40, 10, 1.2, '#ffffff', 0.8) + C(36, 3, 1.1, '#ffffff', 0.8);
  const pit = P(PIT_D, c.pit, { sw: 2 }) + glow(nm) + C(15, 16.6, 0.9, c.glint, 0) + C(22, 17.3, 1, c.glint, 0) + C(27, 16.3, 0.8, c.glint, 0) + L('M20 14 L20 11 M11 17 L8 18.5 M30 17 L33 18.5', c.iceA, 1.4);
  const open = shadow + P('M1 21 Q3 12 10 10 Q20 6 30 10 Q38 13 39 21 Q20 25 1 21 Z', c.snow) + `<path d="M3 18 Q20 24 38 19 Q40 21 39 21 Q20 25 1 21 Z" fill="${c.snowShade}"/>` + pit
    + P(HEAP_D, c.snow, { sw: 2 }) + `<path d="M28 19 Q33 20 39 19.5 Q40 21 38 21 H28 Z" fill="${c.snowShade}"/>`
    + `<path d="M1 20 L4 8 L12 5 L14 13 L8 19 Z" fill="${c.iceB}" fill-opacity="0.8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>` + P('M4 8 L12 5 L11 9 L5 11 Z', c.iceA, { sw: 0 }) + L('M6 15 L9 12', '#ffffff', 1.5, { op: 0.9 })
    + `<path d="M31 17 L34 12 L38 14 L36 18 Z" fill="${c.iceB}" fill-opacity="0.8" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>` + axe;
  return { closed, digging: closed + dust, open };
}

// ---------- Vulkan: Aschespalte mit Glut ----------
function volcano(c, nm) {
  const heap = P('M1 21 Q3 11 12 8 Q17 4 22 5 Q32 4 36 11 Q41 15 39 21 Q20 25 1 21 Z', c.ash) + L('M7 15 Q12 9 19 8', c.ashHi, 2.2);
  const crack = L('M10 21 L15 15 L13 11 L20 9 L22 13 L27 10 L26 5', INK, 4.6) + L('M10 21 L15 15 L13 11 L20 9 L22 13 L27 10 L26 5', c.lava2, 2) + L('M13 11 L20 9', c.lava3, 1);
  const rock = P('M3 21 L5 14 Q9 11 13 15 L14 21 Z', c.rock) + L('M7 15 L10 13.5', c.ashHi, 1.8);
  const rockR = P('M30 21 L31 15 Q35 13 38 16 L39 21 Z', c.rock, { sw: 2 });
  const stake = stick('M32 12 L33 -2 M29 1 H37', c.char, 2) + C(33, -3.2, 1.5, c.lava2, 1);
  const embers = C(9, 8, 1, c.lava2, 0) + C(31, 6, 0.9, c.lava3, 0) + C(17, 3, 0.9, c.lava2, 0);
  const closed = shadow + heap + crack + rock + rockR + stake + embers;
  const dust = C(1, 14, 1.6, c.lava2, 1) + C(39, 9, 1.4, c.lava3, 1) + C(24, 0, 1.3, c.lava2, 1) + L('M6 6 q-2 -3 1 -5 M35 2 q3 -2 1 -5', c.smoke, 2, { op: 0.65 });
  const pit = P('M6 18 Q20 10 34 18 Q20 22 6 18 Z', c.pit, { sw: 2 }) + `<path d="M10 17.6 Q20 13 30 17.6 Q20 20.4 10 17.6 Z" fill="${c.lava1}"/><path d="M15 17.6 Q20 15.6 25 17.6 Q20 19.2 15 17.6 Z" fill="${c.lava3}"/>` + glow(nm, 'M6 18 Q20 10 34 18 Q20 22 6 18 Z') + L('M5 19 L1 17.5 M35 19 L39 17', c.lava2, 1.4);
  const open = shadow + P('M1 21 Q3 12 10 10 Q20 6 30 10 Q38 13 39 21 Q20 25 1 21 Z', c.ash) + pit + P(HEAP_D, c.ashHi, { sw: 2 }) + rock + stake
    + C(12, 7, 1.1, c.lava2, 0) + C(26, 4, 1.2, c.lava3, 0) + C(33, 8, 0.9, c.lava2, 0);
  return { closed, digging: closed + dust, open };
}

// ---------- Pirateninseln: vergrabener Schatz ----------
function pirates(c, nm) {
  const mound = P('M1 21 Q3 12 11 9 Q16 5 22 6 Q31 5 36 11 Q41 15 39 21 Q20 25 1 21 Z', c.sand) + L('M8 14 Q13 9 20 8', c.sandHi, 2.4)
    + L('M5 19 Q9 21 14 19.5 M27 20 Q32 21.5 36 19', c.sandLo, 1.8) + `<path d="M3 18 Q20 24 38 19 Q40 21 39 21 Q20 25 1 21 Z" fill="${c.sandLo}" fill-opacity="0.45"/>`;
  const star = P('M33 13.5 L34.2 15.4 L36.4 15.6 L34.8 17 L35.3 19.2 L33 18 L30.7 19.2 L31.2 17 L29.6 15.6 L31.8 15.4 Z', c.star, { sw: 1.3 });
  const coin = C(9, 17, 2.2, c.gold, 1.3) + L('M8 16.4 L9.6 16', '#fff3d2', 0.9);
  const xmark = stick('M14 -3 L26 8', c.wood, 2.4) + stick('M26 -3 L14 8', c.wood, 2.4);
  const closed = shadow + mound + star + coin + xmark;
  const dust = C(1, 17, 1.5, c.sandHi, 1) + C(40, 11, 1.4, c.sandHi, 1) + C(37, 3, 1.2, c.sand, 1) + L('M4 11 q-2 -3 0 -6 M38 6 q3 -2 2 -5', c.dust, 1.7, { op: 0.85 });
  const chest = P('M10 16 H30 V21 Q20 23.2 10 21 Z', c.chest, { sw: 2 }) + P('M10.5 16 Q20 8.6 29.5 16 Z', c.chestHi, { sw: 2 }) + L('M15 15 V21.8 M25 15 V21.8', c.gold, 1.7) + C(20, 17.5, 1.4, c.gold, 1)
    + C(14, 14.4, 1.5, c.gold, 1) + C(20, 12.8, 1.6, c.gold, 1) + C(25.5, 14.2, 1.5, c.gold, 1);
  const pit = P(PIT_D, c.pit, { sw: 2 }) + glow(nm);
  const open = shadow + P('M1 21 Q3 12 10 10 Q20 6 30 10 Q38 13 39 21 Q20 25 1 21 Z', c.sand) + L('M4 19 Q8 21 12 19.5', c.sandLo, 1.8) + `<path d="M3 18 Q20 24 38 19 Q40 21 39 21 Q20 25 1 21 Z" fill="${c.sandLo}" fill-opacity="0.45"/>`
    + `<path d="M7 19 Q20 8 33 19 Q20 24 7 19 Z" fill="${c.pit}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` + glow(nm, 'M7 19 Q20 8 33 19 Q20 24 7 19 Z') + chest
    + P(HEAP_D, c.sandHi, { sw: 2 }) + `<path d="M28 19 Q33 20 39 19.5 Q40 21 38 21 H28 Z" fill="${c.sandLo}" fill-opacity="0.5"/>` + star
    + stick('M4 -2 L9 9', c.wood, 2.4) + stick('M13 -2 L4 8', c.wood, 2.4) + coin.replace('cx="9"', 'cx="36"').replace('cy="17"', 'cy="9"').replace('M8 16.4 L9.6 16', 'M35 8.4 L36.6 8');
  void pit;
  return { closed, digging: closed + dust, open };
}

// ---------- Erntefest: Maulwurfshügel auf dem Feld ----------
function fork(c, nm) {
  const hill = P('M3 21 Q4 11 13 8 Q17 3 22 5 Q32 5 36 12 Q40 16 38 21 Q20 25 3 21 Z', c.soil) + L('M9 14 Q13 9 20 7.5', c.soilHi, 2.3)
    + C(8, 17, 1.8, c.soilHi, 1.2) + C(31, 17.5, 2, c.soilHi, 1.2) + C(14, 12.5, 1.3, c.soilHi, 1) + C(29, 11, 1.4, c.soilHi, 1);
  const grass = L('M3 21 l-1 -4 M3 21 l2 -3 M38 21 l1 -4 M38 21 l-2 -3', c.grass, 1.8);
  const nose = C(27.5, 8.4, 1.9, c.nose, 1.2) + L('M25 6 l-1.5 -2 M30 6 l1.5 -2', INK, 1.1);
  const post = stick('M19 6 L19.5 -6 M14.5 -1 H24.5', c.wood, 2.2);
  const hat = P('M14.5 -6 H24.5 Q23.5 -7.5 19.5 -7.5 Q15.5 -7.5 14.5 -6 Z', c.straw, { sw: 1.6 }) + P('M16.8 -7 Q19.5 -13 22.2 -7 Z', c.straw, { sw: 1.6 });
  const rag = P('M24 -1 L29 0 L26.5 2.5 L24.5 1 Z', c.cloth, { sw: 1.4 });
  const closed = shadow + hill + grass + nose + post + hat + rag;
  const dust = C(2, 15, 1.4, c.soilHi, 1) + C(40, 14, 1.5, c.soilHi, 1) + C(35, 4, 1.2, c.soil, 1) + L('M5 9 q-2 -3 0 -5 M36 7 q3 -2 2 -5', c.dust, 1.7, { op: 0.8 });
  const open = shadow + P('M3 21 Q4 12 11 10 Q20 6 29 10 Q37 13 38 21 Q20 25 3 21 Z', c.soil) + L('M9 15 Q12 11 18 10', c.soilHi, 2) + P(PIT_D, c.pit, { sw: 2 }) + glow(nm)
    + C(15, 17, 0.8, c.straw, 0) + P(HEAP_D, c.soilHi, { sw: 2 }) + grass
    + stick('M21 6 L24.5 -5 M19.5 -1 H30', c.wood, 2.2) + rag.replace('M24 -1', 'M28 -1').replace('L29 0', 'L33 0').replace('L26.5 2.5', 'L30.5 2.5').replace('L24.5 1', 'L28.5 1')
    + P('M32 12 Q36 6 40 9 Q40 13 36 13 Z', c.straw, { sw: 1.8 }) + L('M33.5 11 H38', c.cloth, 1.4);
  return { closed, digging: closed + dust, open };
}

const NM = { mine: '#d8ff5a', ice: '#e6b8ff', volcano: '#ffb02a', pirates: '#d8ff5a', fork: '#ffb02a' };
const PAL = {
  mine: {
    normal: { dirt: '#7a3a26', dirtHi: '#a8583c', rock: '#c08060', rockHi: '#e0b08a', wood: '#8a5326', brass: '#d79a2b', lamp: '#ffe27a', iron: '#9a9a90', pit: '#1a1412', dust: '#e0b08a' },
    albtraum: { dirt: '#3a2e4a', dirtHi: '#5a4a6e', rock: '#6a5a7e', rockHi: '#9a8ab8', wood: '#5a4030', brass: '#8a8a70', lamp: '#d8ff5a', iron: '#7a7a8a', pit: '#0e0a16', dust: '#9a8ab8' },
  },
  ice: {
    normal: { snow: '#ffffff', snowShade: '#cfe1ee', iceA: '#e8fbff', iceB: '#8fd8f2', under: 'rgba(47,69,96,0.6)', wood: '#8a5326', iron: '#b4c7d9', pit: '#10243c', glint: '#bff0ff' },
    albtraum: { snow: '#c8d0ee', snowShade: '#8a94c4', iceA: '#cdd8ff', iceB: '#6a7ed0', under: 'rgba(20,24,60,0.7)', wood: '#4a3a3a', iron: '#8a94b8', pit: '#0a0c24', glint: '#e6b8ff' },
  },
  volcano: {
    normal: { ash: '#3a2d2a', ashHi: '#5a4a48', rock: '#4f3f3c', char: '#241a18', lava1: '#ff7a1f', lava2: '#ffb04a', lava3: '#ffe58a', pit: '#1a1010', smoke: '#a89890' },
    albtraum: { ash: '#33282a', ashHi: '#5e4644', rock: '#3d2e30', char: '#140e0e', lava1: '#ff4a1f', lava2: '#ff8a2a', lava3: '#ffd070', pit: '#0e0808', smoke: '#6a5a58' },
  },
  pirates: {
    normal: { sand: '#e9cf8e', sandHi: '#f6e3a8', sandLo: '#c9a45e', gold: '#f2c14e', star: '#ee8a4a', wood: '#8a5326', rag: '#c9402b', chest: '#8a5326', chestHi: '#a86a30', pit: '#4a3418', dust: '#f6e3a8' },
    albtraum: { sand: '#aeb8c4', sandHi: '#e4ecf4', sandLo: '#7a8898', gold: '#d8ff5a', star: '#9ab0c8', wood: '#4a4a52', rag: '#7a4a5a', chest: '#4a4a5a', chestHi: '#626278', pit: '#1c2430', dust: '#e4ecf4' },
  },
  fork: {
    normal: { soil: '#6a4426', soilHi: '#8a5a2b', grass: '#71904a', nose: '#e9a0a0', wood: '#8a5326', straw: '#e8c88e', cloth: '#e0803a', pit: '#1a1412', dust: '#c08a3c' },
    albtraum: { soil: '#3a2a30', soilHi: '#5a4048', grass: '#4a5a3a', nose: '#c08088', wood: '#3a2a22', straw: '#9a8a6a', cloth: '#c9562f', pit: '#0e0a0c', dust: '#5a4048' },
  },
};
const FN = { mine, ice, volcano, pirates, fork };
const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
for (const id of Object.keys(FN)) for (const look of ['normal', 'albtraum']) {
  const st = FN[id](PAL[id][look], look === 'albtraum' ? NM[id] : null);
  const grp = (n, body, hide) => `<g id="${n}" data-part="${n}"${hide ? ' display="none"' : ''}>${body}</g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -22 52 46" width="52" height="46">\n<!-- ${id} ${look}: Grabstelle, Box 40x22 (0,0 bis 40,22), Fuß (20,22); Zustände als Gruppen closed/digging/open (übereinander, nur eine zeichnen) -->\n`
    + grp('closed', st.closed) + '\n' + grp('digging', st.digging, true) + '\n' + grp('open', st.open, true) + '\n</svg>\n';
  fs.writeFileSync(`${out}/${id}-grabstelle${look === 'albtraum' ? '-albtraum' : ''}.svg`, svg);
  for (const s of ['closed', 'digging', 'open']) fs.writeFileSync(`${out}/${id}-${look}-${s}.svg`.replace(/^/, ''), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -22 52 46" width="52" height="46">${st[s]}</svg>\n`);
}
