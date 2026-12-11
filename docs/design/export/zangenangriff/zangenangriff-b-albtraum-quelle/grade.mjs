// Nachtfarbton für alle Farben, die aus der Tag-Szene (zangenangriff-b-scene.svg) stammen und nicht schon als Nacht-Palette gesetzt sind.
// Lichtquellen (LIGHT), Kontur INK und die Nacht-Palette C bleiben unverändert.
import fs from 'node:fs';
import { C, INK, LIGHT } from './lib-b.mjs';
import { C as CT } from '../zangenangriff-b-quelle/lib-b.mjs';
const TAG = fs.readFileSync(new URL('../zangenangriff-b-scene.svg', import.meta.url), 'utf8');
const DAY = new Set((TAG.match(/#[0-9a-fA-F]{6}\b/g) || []).map((s) => s.toLowerCase()));
const KEEP = new Set([INK, ...Object.values(LIGHT), ...Object.values(C).filter((v) => v.startsWith('#'))].map((s) => s.toLowerCase()));
const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; };
const rgb = (h, s, l) => { const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, k = (t) => { t = (t + 360) % 360 / 360; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; return '#' + [k(h + 120), k(h), k(h - 120)].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join(''); };
// Tag-Palette -> Nacht-Palette (gleicher Name), damit abgeleitete Figuren und übrige Teile dieselben Töne tragen
const NAME = new Map(Object.entries(CT).filter(([k, v]) => typeof v === 'string' && v.startsWith('#') && C[k] && C[k].startsWith('#')).map(([k, v]) => [v.toLowerCase(), C[k]]));
const cache = new Map();
export function nachtFarbe(hex) {
  const m = hex.toLowerCase();
  if (KEEP.has(m) || !DAY.has(m)) return hex;
  if (NAME.has(m) && !KEEP.has(m)) return NAME.get(m);
  if (cache.has(m)) return cache.get(m);
  const [h, s, l] = hsl(parseInt(m.slice(1, 3), 16), parseInt(m.slice(3, 5), 16), parseInt(m.slice(5, 7), 16));
  const L = 0.05 + 0.6 * Math.pow(l, 2.1);
  let out;
  if (s < 0.12) out = rgb(236, 0.18, L); // Grautöne: bläulich
  else if ((h < 18 || h > 345) && s > 0.35) out = rgb(h * 0.55, Math.min(0.62, 0.3 + s * 0.4), 0.07 + l * 0.38); // Rot: Ziegel dunkelrot
  else if (h < 75) out = rgb(236, 0.3 + 0.18 * s, L); // Gold, Holz, Stroh, Putz, Kürbis: Indigo
  else if (h < 170) out = rgb(250, 0.3, L); // Grün: kühles Violett-Indigo
  else out = rgb(h, Math.min(0.55, s * 0.8), L);
  cache.set(m, out); return out;
}
export const nachtFarben = (svg) => svg.replace(/#[0-9a-fA-F]{6}\b/g, (m) => nachtFarbe(m));
