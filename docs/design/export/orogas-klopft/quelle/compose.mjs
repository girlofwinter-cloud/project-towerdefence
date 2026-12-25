// Zusammensetzen fuer Vorschauen: Szene + Figuren eines Torzustands (n = liegende Riegel, 0 = offen).
import fs from 'fs';
import { createRequire } from 'module';
export const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
export const { chromium } = await import(fs.existsSync(REPO + 'node_modules/playwright/index.mjs') ? REPO + 'node_modules/playwright/index.mjs' : '/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
export const D = new URL('../', import.meta.url).pathname;
export const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const fig = (n) => inner(D + `figures/${n}.svg`).trim();
export const P = JSON.parse(fs.readFileSync(D + 'orogas-klopft-positions.json'));
export const at = (n, x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">${fig(n)}</g>`;
export const BOLT_ORDER = P.riegel.map((b) => b.god);
export function torLagen(n) { // Namen der Tor-Figuren in Zeichenreihenfolge
  const fallen = BOLT_ORDER.slice(0, 5 - n), da = BOLT_ORDER.slice(5 - n);
  const o = n === 0 ? ['gesicht', 'tor-0', 'winkhand'] : [`tor-${n}`, `ritzen-${n}`];
  if (n >= 1 && n <= 3) o.push(`auge-${n}`);
  for (const g of da) o.push(`riegel-${g}`);
  for (const g of fallen) o.push(`liegt-${g}`);
  if (n === 1 || n === 2) o.push(`finger-${n}`);
  return o;
}
export const tor = (n) => torLagen(n).map((f) => at(f, ...P.tor)).join('');
export const deko = () => [...P.gebaeude, ...P.stimmung].filter(([, , , c]) => c !== 'dampf').map(([n, x, y, , , sc = 1]) => at(n, x, y, sc)).join('');
export const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })();
export function compose({ n = 5, over = '', grid = false } = {}) {
  let o = inner(D + 'orogas-klopft-scene.svg') + tor(n) + deko() + over;
  if (grid) o += `<path d="${GRID}" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
export async function shots(jobs, browser) {
  const b = browser || await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0;overflow:hidden">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await p.close(); if (!browser) await b.close();
}
export const view = (W, H) => { const k = H / 660; const vw = W / k; return { clip: [450 - vw / 2, 0, vw, 660], scale: k }; };
