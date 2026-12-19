import { writeFileSync } from 'node:fs';
const ink = '#2b1a10';
const tower = (x, y, pen) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="2" rx="20" ry="6" fill="#000" opacity=".22"/>
<path d="M-15 0 L-13 -42 L13 -42 L15 0 Z" fill="#c9bfae" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M-9 -2 L-8 -40 L-3 -40 L-4 -2 Z" fill="#fff" opacity=".25"/>
<path d="M-17 -42 L-17 -52 L-10 -52 L-10 -47 L-4 -47 L-4 -52 L4 -52 L4 -47 L10 -47 L10 -52 L17 -52 L17 -42 Z" fill="#b5aa97" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
<rect x="-4" y="-30" width="8" height="12" rx="3" fill="${ink}"/>
${pen ? `<path d="M0 -52 L0 -76" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><path d="M0 -75 Q12 -72 22 -76 L19 -67 L22 -60 Q11 -64 0 -61 Z" fill="${pen}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>` : ''}</g>`;
const grass = `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc15a"/><stop offset="1" stop-color="#5f9a3e"/></linearGradient><radialGradient id="f"><stop offset="0" stop-color="#fff6a8"/><stop offset="1" stop-color="#ffd45a" stop-opacity="0"/></radialGradient></defs><rect width="300" height="170" rx="14" fill="url(#g)"/><path d="M0 128 Q90 108 170 124 T300 112 L300 140 Q200 150 140 140 T0 150 Z" fill="#d9bf8a" opacity=".85"/>`;
const wrap = (b) => `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="170" viewBox="0 0 300 170">${b}</svg>`;
const fly = (pts) => pts.map(([x, y, r], i) => `<g><circle cx="${x}" cy="${y}" r="${r * 5}" fill="url(#f)"/><circle cx="${x}" cy="${y}" r="${r * 1.5}" fill="#fff6a8" stroke="#ffd45a" stroke-width="1"/></g>`).join('');
const T = (pen) => `${tower(95, 112, pen)}${tower(215, 128, pen)}`;
writeFileSync('svg/szene-turm.svg', wrap(grass + T(null)));
writeFileSync('svg/szene-glueh.svg', wrap(grass + T(null) + fly([[60,70,2.6],[120,60,2.2],[150,95,2.6],[185,50,2.2],[248,80,2.6],[270,115,2.2],[75,120,2],[170,128,2.4],[40,100,2],[230,40,2]])));
writeFileSync('svg/szene-wimpel-rot.svg', wrap(grass + T('#c4452f')));
writeFileSync('svg/szene-wimpel-blau.svg', wrap(grass + T('#3f7fbf')));
writeFileSync('svg/szene-wimpel-gruen.svg', wrap(grass + T('#4f8a34')));
writeFileSync('svg/szene-wimpel-gold.svg', wrap(grass + T('#e0a31c')));
// Weltkartenausschnitt: Tag und Mondlicht (Laternen leuchten, kein Abdunkeln, nur kuehle Tönung)
const karte = (moon) => {
  const house = (x, y, lit) => `<g transform="translate(${x} ${y})"><path d="M-16 0 L-16 -20 L0 -34 L16 -20 L16 0 Z" fill="#e9d9b4" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M-19 -19 L0 -37 L19 -19 Z" fill="#b5503a" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><rect x="-5" y="-14" width="10" height="14" rx="2" fill="${lit ? '#ffd45a' : '#7a4520'}" stroke="${ink}" stroke-width="2"/></g>`;
  const lamp = (x, y) => `<g transform="translate(${x} ${y})">${moon ? '<circle cx="0" cy="-18" r="22" fill="url(#f)"/>' : ''}<path d="M0 0 V-16" stroke="${ink}" stroke-width="3"/><rect x="-5" y="-26" width="10" height="11" rx="2" fill="${moon ? '#fff6a8' : '#cdbb8f'}" stroke="${ink}" stroke-width="2.2"/></g>`;
  return wrap(`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${moon ? '#8fb0a8' : '#a8cf74'}"/><stop offset="1" stop-color="${moon ? '#6a8f95' : '#78ad4c'}"/></linearGradient><radialGradient id="f"><stop offset="0" stop-color="#fff6a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffd45a" stop-opacity="0"/></radialGradient></defs><rect width="300" height="170" rx="14" fill="url(#g)"/>
<path d="M-10 120 Q80 96 150 118 T310 98 L310 128 Q220 140 150 134 T-10 144 Z" fill="${moon ? '#c9c2a8' : '#e4cf9a'}"/>
${house(70, 100, moon)}${house(150, 84, moon)}${house(235, 104, moon)}${lamp(105, 128)}${lamp(195, 122)}${lamp(40, 138)}${lamp(268, 140)}
${moon ? '<path d="M250 14 A14 14 0 1 0 262 38 A11 11 0 1 1 250 14 Z" fill="#f4f8ff" stroke="#2b1a10" stroke-width="2"/>' : ''}`);
};
writeFileSync('svg/karte-tag.svg', karte(false)); writeFileSync('svg/karte-mond.svg', karte(true));
