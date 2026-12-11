// Nachtfarbton für alle Farben, die aus dem Tag-Code stammen (haus(), person(), Props); die Albtraum-Deltas (nm.mjs) und INK/Lichter bleiben.
import { C, INK } from './lib.mjs';
export const NIGHT = {
  s0: '#9fb2e0', s1: '#7384ba', s2: '#59689f', s3: '#414f86', s4: '#2f3b6c',
  i0: '#d6efff', i1: '#93c6ee', i2: '#6399d2', i3: '#406fae', i4: '#2b4b88', i5: '#1d3262',
  path: '#a4cdea', pathL: '#d8eefb', pathD: '#4d72a4', pathDD: '#304c80',
  sea: '#6b86c0', seaL: '#97b2e0', seaD: '#46599a',
  water: '#16294f', waterD: '#0e1b3a', waterL: '#4a7ec4',
  pine: '#1f3350', pineL: '#2e4a6c', pineD: '#17263c', pineS: '#86a4c8',
  shade: 'rgba(14,20,60,.34)', shadeS: 'rgba(14,20,60,.24)',
};
const KEEP = new Set([INK, C.light, C.lightL, C.lightD, '#6ee0ff', '#9fe8ff', '#8fe8ff', '#7fe0ff', '#bff0ff', '#8a4aff', '#d8f4ff'].map((s) => s.toLowerCase()));
const OVR = new Map(Object.entries(NIGHT).filter(([, v]) => v.startsWith('#')).map(([k, v]) => [C[k].toLowerCase(), v]));
const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; };
const rgb = (h, s, l) => { const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, k = (t) => { t = (t + 360) % 360 / 360; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; return '#' + [k(h + 120), k(h), k(h - 120)].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join(''); };
const FIX = new Map([['#ffffff', '#dbe8ff'], ['#fff', '#dbe8ff'], ['#fff3d2', '#b4c2dc']]);
const cache = new Map();
export function nachtFarbe(hex) {
  const m = hex.toLowerCase();
  if (KEEP.has(m)) return hex;
  if (OVR.has(m)) return OVR.get(m);
  if (FIX.has(m)) return FIX.get(m);
  if (cache.has(m)) return cache.get(m);
  const [h, s, l] = hsl(parseInt(m.slice(1, 3), 16), parseInt(m.slice(3, 5), 16), parseInt(m.slice(5, 7), 16));
  const L = 0.1 + 0.6 * Math.pow(l, 1.4);
  let out;
  if (s < 0.1) out = rgb(228, 0.16, L);
  else if ((h < 18 || h > 340) && s > 0.35) out = rgb(335, Math.min(0.4, 0.2 + s * 0.3), 0.12 + l * 0.36); // Rot: Weinrot
  else if (h < 75) out = rgb(262, 0.16 + 0.1 * s, L); // Holz, Gold: graues Violett
  else if (h < 170) out = rgb(185, 0.26, L); // Grün: Frostgrün
  else out = rgb(h < 215 && h > 160 ? h + (222 - h) * 0.6 : h, Math.min(0.5, s * 0.8), L);
  cache.set(m, out); return out;
}
export const nachtFarben = (svg) => svg.replace(/#[0-9a-fA-F]{6}\b/g, (m) => nachtFarbe(m)).replace(/rgba\(52,96,148,\.(\d+)\)/g, 'rgba(14,20,60,.34)');
