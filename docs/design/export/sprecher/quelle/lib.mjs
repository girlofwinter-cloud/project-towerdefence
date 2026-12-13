export const K = '#39212a';
export const P = (d, fill = 'none', s = null, w = 3, x = '') => `<path d="${d}" fill="${fill}"${s ? ` stroke="${s}" stroke-width="${w}"` : ''}${x ? ' ' + x : ''}/>`;
export const L = (d, s, w = 2, x = '') => P(d, 'none', s, w, x);
export const E = (cx, cy, rx, ry, fill, s = null, w = 2, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${s ? ` stroke="${s}" stroke-width="${w}"` : ''}${x ? ' ' + x : ''}/>`;
export const G = (t, body) => `<g transform="${t}">${body}</g>`;
export const lin = (id, stops, x1 = .2, y1 = 0, x2 = .7, y2 = 1) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map((c, i) => `<stop offset="${(i / (stops.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
export const rad = (id, color, a = .8) => `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${a}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
export const svg = (title, defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="660" height="760" viewBox="0 0 660 760" stroke-linecap="round" stroke-linejoin="round">\n<title>${title}</title>\n<defs>\n${defs.join('\n')}\n</defs>\n${body}\n</svg>\n`;

// Geschlossene, ruhige Hände: eine glatte Form, Finger und Daumen nur durch wenige Linien angedeutet.
// Griff um einen senkrechten Schaft (um 0/0, rund 18 x 19 Einheiten)
export const gripHand = (fill, hi, w) =>
  P('M-3.6 -9.2 Q9.6 -10.4 9.6 0 Q9.6 9.6 -2 9.6 Q-8.4 9.4 -8.2 0 Q-8.2 -8.4 -3.6 -9.2Z', fill, K, w)
  + L('M-8 -3.6 Q-4.4 -4.6 -.6 -4 M-8.2 1.2 Q-4.4 .2 0 .8 M-7.4 5.8 Q-4 4.8 -.4 5.4', K, w * .65)
  + L('M7 -5.6 Q3 -3.4 -1.6 -6.8', K, w * .65)
  + L('M-1 -7.8 Q4.6 -8.4 7 -5.8 M7.4 0 Q7.6 4.6 4.4 6.8', hi, w, 'opacity=".75"');
// locker geschlossene Faust von vorn (Daumen liegt rechts an)
export const fistHand = (fill, hi, w) =>
  P('M-9 -1.6 Q-9 -9.4 0 -9.4 Q9.4 -9.4 9.4 -.6 Q9.4 8.4 .6 8.6 Q-8.8 8.8 -9 -1.6Z', fill, K, w)
  + L('M-4.4 4.6 Q-4.8 6.4 -4.4 7.8 M0 5.2 V8.4 M4.4 4.6 Q4.8 6.2 4.4 7.4', K, w * .65)
  + L('M9 -3.4 Q7.4 2.6 .8 1.4', K, w * .65)
  + L('M-6.4 -5.4 Q-3.4 -7.8 1.4 -7.4 M-6.6 1.6 Q-6.4 3.4 -5.4 4.6', hi, w, 'opacity=".75"');
