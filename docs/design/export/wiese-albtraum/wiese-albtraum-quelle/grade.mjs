// Nachtfarbton für alle Farben, die noch aus dem Tag-Code stammen (haus(), person(), wimpel() u. a. aus Zangenangriff) und nicht schon Albtraum-Palette sind.
// Lichtquellen (LIGHT), Kontur INK und die Albtraum-Palette C bleiben unverändert. Grundlage: die Tag-Szene wiese-v1-scene.svg.
import fs from 'node:fs';
import { C, INK, LIGHT } from './lib.mjs';
const TAG = fs.readFileSync(new URL('../../wiese/wiese-v1-scene.svg', import.meta.url), 'utf8');
const DAY = new Set((TAG.match(/#[0-9a-fA-F]{6}\b/g) || []).map((s) => s.toLowerCase()));
const KEEP = new Set([INK, ...Object.values(LIGHT), ...Object.values(C).filter((v) => v.startsWith('#')), '#161222', '#241c34', '#3a3050', '#6c5a8a', '#8a8ea0', '#5a6a3a', '#4a3a60', '#4a3a42', '#2e2430', '#6a5a3a', '#5e6e7a', '#7a6272', '#4e6a60', '#a8b4a8', '#9fb4e8'].map((s) => s.toLowerCase()));
const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; };
const rgb = (h, s, l) => { const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, k = (t) => { t = (t + 360) % 360 / 360; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; return '#' + [k(h + 120), k(h), k(h - 120)].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join(''); };
// Sonderfälle aus haus()/person() (Tag-Code mit festen Farben): Fensterglas wird dunkel (leuchtende Fenster zeichnet fensterLicht), Weiß-Glanz bläulich
const FIX = new Map([['#bfe3e6', '#1b2230'], ['#fff3d2', '#a8b4c0'], ['#ffffff', '#c8d4f0'], ['#fff', '#c8d4f0']]);
const cache = new Map();
export function nachtFarbe(hex) {
  const m = hex.toLowerCase();
  if (KEEP.has(m)) return hex;
  if (FIX.has(m)) return FIX.get(m);
  if (!DAY.has(m)) return hex;
  if (cache.has(m)) return cache.get(m);
  const [h, s, l] = hsl(parseInt(m.slice(1, 3), 16), parseInt(m.slice(3, 5), 16), parseInt(m.slice(5, 7), 16));
  const L = 0.08 + 0.62 * Math.pow(l, 1.5);
  let out;
  if (s < 0.12) out = rgb(250, 0.12, L); // Grautöne: bläulich
  else if ((h < 18 || h > 340) && s > 0.35) out = rgb(335, Math.min(0.4, 0.2 + s * 0.3), 0.1 + l * 0.36); // Rot: dunkles Weinrot
  else if (h < 75) out = rgb(280, 0.16 + 0.1 * s, L); // Gold, Holz, Stroh: graues Violett
  else if (h < 170) out = rgb(160, 0.26, L); // Grün: Moorgrün
  else out = rgb(h, Math.min(0.45, s * 0.7), L);
  cache.set(m, out); return out;
}
export const nachtFarben = (svg) => svg.replace(/#[0-9a-fA-F]{3,6}\b/g, (m) => (m.length === 4 ? (FIX.get(m.toLowerCase()) || m) : nachtFarbe(m)));
