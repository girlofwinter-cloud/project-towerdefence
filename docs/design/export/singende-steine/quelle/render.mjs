import fs from 'fs'; import { createRequire } from 'module';
const req = createRequire('/Users/yuki/project-towerdefence/package.json'); export const { chromium } = req('playwright');
export const D = new URL('../', import.meta.url).pathname;
export const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const POS = JSON.parse(fs.readFileSync(D + 'singende-steine-positions.json'));
export const fig = (n) => inner(D + `figures/${n}.svg`);
export const at = (x, y, b, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">${b}</g>`;
export const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1"/>`; })();
export function stillFigs() {
  let o = '';
  for (const k of ['blumen', 'pilze', 'deckel', 'klangspiel', 'baender', 'voegel', 'falter']) for (const [n, x, y] of POS[k]) o += at(x, y, fig(n));
  return o;
}
export function mech(states, towers = []) {
  let under = '', over = '';
  POS.steine.forEach((s, i) => {
    const st = states[i], [cx, cy] = s.mitte;
    if (st === 'singt') under += at(cx, cy, fig('kreis'));
    if (st === 'fest') under += at(cx, cy, fig('kreis-fest'));
    if (st === 'singt' || st === 'fest') { under += at(cx, cy, fig('klangring'), .55); over += at(s.x, s.y, fig(`stein-${s.nr}-singt`)) + at(s.x + 24, s.kopf - 4, fig('note-a')) + at(s.x - 26, s.kopf + 8, fig('note-b')); }
    if (st === 'fest') over += at(s.x, s.y + s.rune + 22, fig('fest-band')) + at(s.x, s.kopf - 18, fig('fest-siegel'));
    if (st === 'next') over += at(s.x, s.y, fig(`stein-${s.nr}-glimm`)) + at(s.x + 18, s.kopf, fig('lied-funke'));
  });
  for (const t of towers) if (POS.steine.some((s, i) => (states[i] === 'singt' || states[i] === 'fest') && Math.hypot(t.x - s.mitte[0], t.y - s.mitte[1]) <= 104)) under += at(t.x, t.y + 13, fig('turm-schein'));
  return { under, over };
}
export function compose({ states = ['singt', 'singt', 'singt', 'next', 'still', 'still', 'still'], extra = '', grid = false, towers = [], top = '' } = {}) {
  const m = mech(states, towers);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${inner(D + 'singende-steine-scene.svg')}${m.under}${stillFigs()}${m.over}${extra}${grid ? GRID : ''}${top}</svg>`;
}
export async function shots(jobs) {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await b.close();
}
