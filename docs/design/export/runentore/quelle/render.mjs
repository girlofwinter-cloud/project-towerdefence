// Vorschauen (ein Browserlauf). Figuren statisch nach positions.json.
import fs from 'fs';
import { createRequire } from 'module';
const D = new URL('../', import.meta.url).pathname;
const WT = D + '../../wt/';
const { chromium } = createRequire('/Users/yuki/project-towerdefence/package.json')('playwright');
export const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const P = JSON.parse(fs.readFileSync(D + 'runentore-positions.json'));
export const fg = (n, x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">${inner(D + `figures/${n}.svg`)}</g>`;
export function stand(tor = 'geladen') {
  let o = '';
  for (const k of ['wolken', 'brocken', 'wirbel', 'runen', 'voegel']) for (const [n, x, y, , , sc] of P[k]) o += fg(n, x, y, sc);
  for (const [pair, pts] of [['a', P.spuren.a], [tor === 'um' || tor === 'runde' ? 'um' : 'b', tor === 'um' || tor === 'runde' ? P.spuren.um : P.spuren.b]]) { const [[x0, y0], [x1, y1]] = pts; for (let i = 1; i < 7; i++) { const t = i / 7; o += fg('funke-' + pair, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.sin(Math.PI * t) * 40, .8); } }
  for (const [[x0, y0], [x1, y1]] of P.spuren.saft) for (let i = 1; i < 8; i++) { const t = i / 8; o += fg('saft', x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.sin(Math.PI * t) * 70, .75); }
  const B = P.torB, um = tor === 'um' || tor === 'runde';
  o += fg(um ? 'wirbel-b-um' : 'wirbel-b', B.x, B.y) + (um ? fg('tor-um-rand', B.x, B.y) : '') + (tor === 'geladen' ? fg('tor-geladen', B.x, B.y) : '');
  o += fg(um ? 'zeichen-b-um' : 'zeichen-b', B.x, B.zeichenY) + fg(tor === 'laedt' ? 'ladung-3' : tor === 'runde' ? 'ladung-0' : 'ladung-8', B.x, B.ladungY) + (tor === 'runde' ? fg('kranz', B.x, B.kranzY) : '');
  return o;
}
export const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })();
export const compose = ({ tor = 'geladen', over = '', grid = false } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${inner(D + 'runentore-scene.svg')}${stand(tor)}${over}${grid ? `<path d="${GRID}" fill="none" stroke="#000" stroke-opacity=".35"/>` : ''}</svg>`;
export async function shots(jobs, page) {
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await page.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await page.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await page.screenshot({ path: j.out });
  }
}
export const view = (W, H) => { const k = H / 660; return { clip: [450 - W / k / 2, 0, W / k, 660], scale: k }; };
if (process.argv[1].endsWith('render.mjs')) {
  const b = await chromium.launch(); const p = await b.newPage();
  const want = process.argv.slice(2);
  const all = { 1280: view(1280, 800), 844: view(844, 390), 1920: view(1920, 1080), 2560: view(2560, 1440) };
  const jobs = Object.entries(all).map(([n, v]) => ({ name: n, svg: compose(), out: D + (n === '1280' || n === '844' ? `vorschau-${n}.png` : `quelle/v-${n}.png`), ...v }));
  jobs.push({ name: 'z1', svg: compose(), out: D + 'quelle/z1.png', clip: [-20, 0, 440, 330], scale: 2.4 });
  jobs.push({ name: 'z2', svg: compose(), out: D + 'quelle/z2.png', clip: [-20, 340, 440, 330], scale: 2.4 });
  jobs.push({ name: 'z3', svg: compose(), out: D + 'quelle/z3.png', clip: [360, 330, 440, 340], scale: 2.4 });
  jobs.push({ name: 'z4', svg: compose(), out: D + 'quelle/z4.png', clip: [590, 0, 440, 340], scale: 2.4 });
  await shots(jobs.filter((j) => !want.length || want.includes(j.name)), p);
  await b.close();
}
