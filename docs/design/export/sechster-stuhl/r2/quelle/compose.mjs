import { inner, wrap, D } from './snap.mjs';
import { F, POS, MOTION as M, write } from './fig.mjs';
import { SEATS } from './geo.mjs';
export const at = (n, x, y, k = 1, extra = '') => `<g transform="translate(${x} ${y}) scale(${k})"${extra}>${F[n]}</g>`;
const flach = (n, x, y, k = 1) => at(n, x, y, k);
export const bahnSterne = () => { const b = M.sternenbahn; let o = ''; for (let i = 0; i < b.anzahl; i++) { const a = i / b.anzahl * Math.PI * 2 + Math.sin(i * 7.3) * 0.08; o += at('glitzer', +(b.cx + Math.cos(a) * b.rx).toFixed(1), +(b.cy + Math.sin(a) * b.ry).toFixed(1), +(0.45 + 0.6 * Math.abs(Math.sin(i * 2.1))).toFixed(2)); } return o; };
export const deko = (ohneSchnuppe) => ['nebel', 'wolke', 'stern', 'dampf', 'flamme', 'funke', 'sternschnuppe'].filter((k) => !(ohneSchnuppe && k === 'sternschnuppe')).map((k) => POS[k].map(([x, y, s]) => flach(k, x, y, s)).join('')).join('');
export const seat = (g) => { const s = SEATS.find((e) => e[0] === g); return [70 + s[1] * 40, 70 + s[2] * 40]; };
// st: je Stuhl 'frei' | 'ok' | 'matt'; tuerme: fertige Bild-/SVG-Stuecke
export function compose({ st = {}, towers = '', foes = '', finale = false, over = '', grid = false } = {}) {
  write();
  let under = '', ov = '';
  for (const [g] of SEATS) { const [x, y] = seat(g), z = st[g] || 'frei';
    if (z === 'ok') under += at('ring-' + g, x, y + 4);
    if (z === 'ok') ov += at('fx-' + g, x, y);
    if (z === 'matt') ov += at('matt', x, y);
    if (z === 'frei' && !finale) ov += at('frei-zeiger', x, y - (y < 300 ? 60 : 14), 0.85);
  }
  const ok = SEATS.filter(([g]) => g !== 'orogas' && st[g] === 'ok').map(([g]) => g);
  let bahnen = ok.map((g) => at('bahn-' + g, 0, 0)).join('');
  if (ok.length === 5 && !finale) bahnen += at('sternbild', 450, 250, 0.9);
  let o = inner(D + 'sechster-stuhl-scene.svg') + bahnSterne() + (finale ? at('glanz', 522, 300) + at('orogas', 522, 160, M.finale.orogasSkala) + at('tafel-vorn', 0, 0) : '') + under + deko() + bahnen + foes + towers + ov + over;
  if (grid) { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; o += `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1"/>`; }
  return wrap(o);
}
