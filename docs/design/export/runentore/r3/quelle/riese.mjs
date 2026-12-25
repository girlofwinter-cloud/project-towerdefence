// Orogas: das schlafende Felsgesicht der Weltkarte, ORIGINALPFADE aus assets/welten/alte-welt/insel-grund.svg
// (Elemente 1092..1179 in Dokumentreihenfolge: Huegel, Kopf, Brauen, Auge, Nase, Lippen, Baumbart, Baeume).
// Nur verschoben, gespiegelt, gleichmaessig skaliert und leicht in den Morgendunst gemischt. Nichts neu gezeichnet.
import fs from 'fs';
const src = fs.readFileSync('/private/tmp/claude-501/s/470520097575/scratchpad/wt/assets/welten/alte-welt/insel-grund.svg', 'utf8');
const ELS = src.match(/<(path|ellipse|circle|rect|polygon|line|polyline)\b[^>]*?\/?>/g).slice(1092, 1180);
export const R = { s: 0.44, x: 783, y: 20, u1: 820, v0: 302, kontur: 1.85, dunst: 0.2, dunstLinie: 0.24, himmel: '#c4dbd2' };
// waagrecht gespiegelt (Gesichtszuege links, Scheitel rechts): so bleibt das Profil frei von der Knopfleiste
const X = (u) => +(R.x + (R.u1 - u) * R.s).toFixed(2), Y = (v) => +(R.y + (v - R.v0) * R.s).toFixed(2);
const mix = (hex, t) => { const a = parseInt(hex.slice(1), 16), b = parseInt(R.himmel.slice(1), 16); return '#' + [16, 8, 0].map((k) => Math.round(((a >> k) & 255) * (1 - t) + ((b >> k) & 255) * t).toString(16).padStart(2, '0')).join(''); };
// Pfad umrechnen: grosse Buchstaben verschieben und skalieren, kleine nur skalieren
const pfad = (d) => d.replace(/([MLQCZmlqcz])([^MLQCZmlqcz]*)/g, (m, c, rest) => { const n = (rest.match(/-?(\d*\.\d+|\d+)(e-?\d+)?/g) || []).map(Number); const rel = c === c.toLowerCase(); return c + n.map((v, i) => rel ? +(v * (i % 2 ? R.s : -R.s)).toFixed(3) : (i % 2 ? Y(v) : X(v))).join(' '); });
const um = (el) => {
  if (!/^<(path|ellipse|circle)\b/.test(el) || /transform=/.test(el) || / d="[^"]*[HVSTAhvsta]/.test(el)) throw new Error('nicht unterstuetzt: ' + el.slice(0, 120));
  return el.replace(/ (d|cx|cy|r|rx|ry|stroke-width|fill|stroke)="([^"]*)"/g, (m, k, v) => {
    if (k === 'd') return ` d="${pfad(v)}"`;
    if (k === 'cx') return ` cx="${X(+v)}"`; if (k === 'cy') return ` cy="${Y(+v)}"`;
    if (k === 'r' || k === 'rx' || k === 'ry') return ` ${k}="${+(+v * R.s).toFixed(2)}"`;
    if (k === 'stroke-width') return ` stroke-width="${+(+v * R.s * R.kontur).toFixed(2)}"`;
    if (!v.startsWith('#')) return m;
    return ` ${k}="${mix(v, k === 'stroke' ? R.dunstLinie : R.dunst)}"`;
  }).replace(/([^/])>$/, '$1/>');
};
export const GESICHT = ELS.map(um);
export function riese(s) { GESICHT.forEach((e) => s.add(e)); }
// Atemdunst ueber der Nase (Original etwa 668/285)
export const ATEM = [X(668), Y(285)].map(Math.round);
