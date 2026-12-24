// Blaue Stunde kurz vor Sonnenaufgang: ein Farbgang ueber alle Farben (gleichmaessig, kein Abdunkeln am Rand).
// Lichtquellen (Runen, Tuerkis, Funken, warmer Morgenstreifen) bleiben unveraendert hell.
export const LICHTER = new Set(['#fff6a1', '#fffaf0', '#64dcd0', '#84ead5', '#ffffff', '#f6fffb', '#e8fff4', '#f2fffa', '#f4fffa', '#eafff6', '#e2fff4', '#d8fff0', '#d8ffd8', '#fffde0', '#ffc58c', '#ffdca4', '#ffb27a']);
const WEG = new Set(['#46301f', '#654327', '#8a6340', '#a67d55', '#bd966a', '#d9bd8e']);
const NEBEL = new Set(['#eaf6e6', '#d4efe6', '#cdf3e6', '#e6f8ee', '#dff2e6', '#f3f2d4', '#e4f4e2', '#d6ece6', '#e2f0dc', '#e8f2d8', '#d9ece6', '#eef7ee', '#c3dad6']);
export function farbe(hex) {
  const h = hex.toLowerCase(); if (LICHTER.has(h)) return h;
  const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255];
  const [mul, add] = NEBEL.has(h) ? [[.62, .8, .82], [8, 14, 22]] : WEG.has(h) ? [[.8, .8, .84], [8, 8, 16]] : h === '#f2c14e' ? [[.92, .9, .82], [4, 4, 8]] : h === '#2b1a10' ? [[.6, .7, 1], [2, 6, 14]] : [[.5, .68, .72], [6, 14, 22]];
  return '#' + c.map((v, i) => Math.max(0, Math.min(255, Math.round(v * mul[i] + add[i]))).toString(16).padStart(2, '0')).join('');
}
export const stimmung = (svg) => svg.replace(/#[0-9a-fA-F]{6}(?![0-9a-fA-F])/g, farbe);
