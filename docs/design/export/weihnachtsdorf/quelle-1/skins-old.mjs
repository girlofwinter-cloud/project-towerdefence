// Quelle der Weihnachts-Aufsätze: Teile je Gegnertyp, SVG um den Anker (0,0)
export const INK = '#2b1a10';
const R = '#d6483a', RL = '#ec7365', RD = '#a8362d', W = '#ffffff', WD = '#d9e4ee', G = '#285f52', GL = '#3d8270', Y = '#ffe27a', YD = '#f2c14e', WOOD = '#c88a4c', WOODD = '#8a5326';
const o = (w = 2.5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const star = (cx, cy, r, fill, sw = 1.6) => {
  const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; p.push(`${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`); }
  return `<path d="${p.join('')}Z" fill="${fill}" ${o(sw)}/>`;
};
const bulb = (x, y, c, r = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${o(1.3)}/>`;

// Nikolausmütze (Skelett, Oger-König): Kegel mit Zipfel nach rechts, weißer Saum, Bommel
const santaHat = (w, h, droop, bu = 1) => {
  // w halbe Breite am Saum, Spitze oben, base-Linie y=0 (Saum-Mitte), Saum liegt y -5..+5
  const tipX = droop, tipY = -h;
  return `<path d="M${-w} 1 C${-w - bu} ${-h * 0.45} ${-w * 0.35} ${-h * 0.95} ${tipX * 0.6} ${tipY} C${tipX * 0.9} ${tipY + 1} ${tipX + 5} ${tipY + 4} ${tipX + 6} ${tipY + 9} C${w * 0.6} ${-h * 0.55} ${w + bu} ${-h * 0.2} ${w} 1 Z" fill="${R}" ${o(2.5)}/>`
    + `<path d="M${w * 0.2} ${-h * 0.5} C${w * 0.55} ${-h * 0.45} ${w * 0.8} ${-h * 0.25} ${w - 2} -2 C${w * 0.5} -6 ${w * 0.15} -8 ${w * 0.1} -10 Z" fill="${RD}"/>`
    + `<rect x="${-w - 3}" y="-5" width="${2 * w + 6}" height="11" rx="5.5" fill="${W}" ${o(2.5)}/><path d="M${-w + 2} 3 Q0 6 ${w - 2} 3" fill="none" stroke="${WD}" stroke-width="2" stroke-linecap="round"/>`
    + `<circle cx="${tipX + 6}" cy="${tipY + 10}" r="4.6" fill="${W}" ${o(2.2)}/>`;
};

export const PARTS = {
  grunt: [{
    anchor: 'head', dx: 0, dy: 1, scale: 1,
    svg: `<path d="M-11 -2 C-12 -10 -6 -17 3 -19 C11 -20 17 -16 19 -9 C13 -13 9 -9 11 -2 Z" fill="${R}" ${o(2.5)}/>`
      + `<path d="M-10.5 -7.5 C-5 -11 1 -12 8 -10.5 L9.5 -6.5 C2 -8 -5 -7.5 -11 -4 Z" fill="${W}"/><path d="M-3 -17.5 C1 -15.5 6 -14.5 12 -15.5 L13.6 -11.5 C7 -11 1 -12 -6 -14.5 Z" fill="${W}"/>`
      + `<path d="M-11 -2 C-12 -10 -6 -17 3 -19 C11 -20 17 -16 19 -9 C13 -13 9 -9 11 -2 Z" fill="none" ${o(2.5)}/>`
      + `<rect x="-14" y="-4" width="28" height="9" rx="4.5" fill="${W}" ${o(2.5)}/><path d="M-10 2.5 Q0 5 10 2.5" fill="none" stroke="${WD}" stroke-width="1.8" stroke-linecap="round"/>`
      + `<circle cx="19" cy="-8" r="4.2" fill="${W}" ${o(2.2)}/>`,
  }],
  runner: [{
    anchor: 'neck', dx: -3, dy: 4, scale: 0.88,
    svg: `<path d="M-7 -1 C-13 -3 -19 -8 -25 -7 C-23 -3 -19 -1 -15 0 C-20 1 -26 5 -31 4 C-27 9 -19 9 -12 6 Z" fill="${R}" ${o(2)}/><path d="M-17 -3 L-16 1.5 M-23 -6.5 L-22 -2" stroke="${W}" stroke-width="2.2" stroke-linecap="round"/>`
      + `<path d="M-8 -4 C-3 -6.5 4 -6.5 8.5 -3 C10 0 9 3.5 6 5.5 C1 7.5 -4 6.5 -8 4 C-10 1.5 -10 -2 -8 -4 Z" fill="${R}" ${o(2.4)}/>`
      + `<path d="M-4 -6 L-4 6.5 M1 -6.5 L1 7 M6 -5 L5.5 5.5" stroke="${W}" stroke-width="2.2" stroke-linecap="round"/>`
      + `<path d="M-8 -4 C-3 -6.5 4 -6.5 8.5 -3 C10 0 9 3.5 6 5.5 C1 7.5 -4 6.5 -8 4 C-10 1.5 -10 -2 -8 -4 Z" fill="none" ${o(2.4)}/>`,
  }],
  tank: [{
    anchor: 'head', dx: 0, dy: 3, scale: 1,
    svg: [-1, 1].map((s) => {
      const m = (x) => (s * x).toFixed(1);
      return `<path d="M${m(7)} 2 C${m(9)} -6 ${m(10)} -14 ${m(12)} -22 M${m(9.5)} -8 C${m(13)} -9 ${m(16)} -13 ${m(17)} -18 M${m(11)} -15 C${m(7)} -16 ${m(5)} -19 ${m(4)} -24" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
        + `<path d="M${m(7)} 2 C${m(9)} -6 ${m(10)} -14 ${m(12)} -22 M${m(9.5)} -8 C${m(13)} -9 ${m(16)} -13 ${m(17)} -18 M${m(11)} -15 C${m(7)} -16 ${m(5)} -19 ${m(4)} -24" fill="none" stroke="${WOOD}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    }).join(''),
  }, {
    anchor: 'head', dx: 0, dy: 24, scale: 1,
    svg: `<circle cx="0" cy="0" r="6" fill="${R}" ${o(2.5)}/><circle cx="-2" cy="-2.2" r="1.8" fill="${RL}"/>`,
  }],
  shielded: [{
    anchor: 'hand', dx: -9, dy: 14, scale: 1,
    svg: (() => {
      const pts = []; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = 12.4 + (i % 2 ? 0 : 1.2); pts.push(`${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`); }
      let ic = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ic += `<circle cx="${(Math.cos(a) * 8.4).toFixed(1)}" cy="${(Math.sin(a) * 8.4).toFixed(1)}" r="1.5" fill="${W}"/>`; }
      return `<path d="${pts.join('')}Z" fill="${WOOD}" ${o(2.5)}/><path d="M-7 8 Q0 12 8 7 Q11 4 11 1 Q6 9 -7 8 Z" fill="${WOODD}"/>` + ic
        + `<circle cx="0" cy="0" r="4.6" fill="${R}" ${o(1.8)}/><circle cx="-1.4" cy="-1.5" r="1.3" fill="${RL}"/>` + `<path d="M-3 -9.6 L0 -7 L3 -9.6" fill="none" stroke="${W}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    })(),
  }],
  healer: [{
    anchor: 'head', dx: -8, dy: 5, scale: 1,
    svg: `<path d="M1 1 C-5 0 -10 -3 -11 -8 C-5 -8 0 -5 1 1 Z" fill="${G}" ${o(2)}/><path d="M1 1 C5 -1 9 -5 9 -10 C4 -9 0 -5 1 1 Z" fill="${GL}" ${o(2)}/>`
      + `<circle cx="-2" cy="3.4" r="3" fill="${W}" ${o(1.7)}/><circle cx="3.6" cy="3" r="3" fill="${W}" ${o(1.7)}/><circle cx="0.8" cy="-0.6" r="2.7" fill="${W}" ${o(1.7)}/>`
      + `<path d="M-6 6 Q0 9.5 7 5.5" fill="none" stroke="${R}" stroke-width="2.6" stroke-linecap="round"/>`,
  }],
  mage: [{
    anchor: 'head', dx: 0, dy: 0, scale: 1,
    svg: star(0, -2, 7, Y, 2) + star(-6.5, 12, 4.6, Y, 1.5) + star(7.5, 6, 3.6, W, 1.4) + star(5, 17, 3, Y, 1.3),
  }],
  boss: [{
    anchor: 'head', dx: 1, dy: 21, scale: 1,
    svg: santaHat(20, 33, 14, 5),
  }, {
    anchor: 'neck', dx: 0, dy: 0, scale: 1,
    svg: `<path d="M-23 4 C-25 18 -24 34 -20 44 C-10 50 10 50 20 44 C24 34 25 18 23 4 C15 12 -15 12 -23 4 Z" fill="${R}" ${o(2.8)}/>`
      + `<path d="M12 12 C16 22 17 36 15 46 C19 46 22 45 20 44 C24 34 25 18 23 4 Z" fill="${RD}"/>`
      + `<rect x="-24" y="23" width="48" height="8" rx="2" fill="#4a2f1c" ${o(2.3)}/><rect x="-6.5" y="21.5" width="13" height="11" rx="2.5" fill="${Y}" ${o(2.3)}/><rect x="-2.6" y="25" width="5.2" height="4" rx="1" fill="#4a2f1c"/>`
      + `<path d="M-20 44 C-14 49 -8 46 -2 49 C4 46 10 49 14 46 C17 47 19 46 20 44 L19 40 L-19 40 Z" fill="${W}" ${o(2.5)}/>`
      + `<path d="M-6 5 C-8 20 -8 34 -6 44 M6 5 C8 20 8 34 6 44" fill="none" stroke="${W}" stroke-width="0"/>`
      // Bart: Wolke vom Kinn bis über die Brust
      + `<path d="M-19 -6 C-24 2 -22 10 -18 14 C-16 19 -9 22 -3 20 C0 24 6 23 8 20 C15 21 18 17 17 13 C23 8 23 0 19 -6 C13 -3 8 0 0 0 C-8 0 -13 -3 -19 -6 Z" fill="${W}" ${o(2.6)}/>`
      + `<path d="M-14 7 C-12 12 -10 14 -6 15 M4 16 C8 16 11 14 12 11 M-3 8 C0 11 4 11 6 8" fill="none" stroke="${WD}" stroke-width="2" stroke-linecap="round"/>`,
  }],
  skeleton: [{
    anchor: 'head', dx: 0, dy: 2, scale: 0.8,
    svg: santaHat(16, 24, 10),
  }],
  bat: [{
    anchor: 'neck', dx: 0, dy: -1, scale: 0.8,
    svg: `<path d="M-22 -9 C-14 4 -6 8 0 8 C6 8 14 4 22 -9" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/><path d="M-22 -9 C-14 4 -6 8 0 8 C6 8 14 4 22 -9" fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round"/>`
      + bulb(-17, -2.5, R) + bulb(-9, 3.5, Y) + bulb(0, 7.2, G) + bulb(9, 3.5, R) + bulb(17, -2.5, Y),
  }],
};
export const SKIN_ID = 'weihnacht';
export const jsModule = () => `// Weihnachts-Skin-Satz (B-303): Aufsätze vom designer, SVG um den Anker (0,0). Quelle: docs/design/export/weihnachtsdorf/weihnacht-skins.svg
export default {
  id: 'weihnacht',
  name: 'Weihnachten',
  parts: {
${Object.entries(PARTS).map(([t, ps]) => `    ${t}: [\n${ps.map((p) => `      { anchor: '${p.anchor}', dx: ${p.dx}, dy: ${p.dy}, scale: ${p.scale}, svg: \`${p.svg}\` },\n`).join('')}    ],\n`).join('')}  },
};
`;
