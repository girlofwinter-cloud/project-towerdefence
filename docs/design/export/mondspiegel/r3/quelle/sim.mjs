// Flaeche lokal nachstellen (Loecher ersetzen) und Zahlen fuer den Bericht
import fs from 'fs';
import { pathData } from './weg.mjs';
import { zielPol } from './compose.mjs';
import { POS, M } from './figs.mjs';
import { HIN, stats } from './hin.mjs';
const D = new URL('../', import.meta.url).pathname;
const html = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
const js = html.split('data-dc-script')[1].split('>').slice(1).join('>').split('</script>')[0];
const Comp = new Function('DCLogic', 'window', js + '; return Component;')(class { constructor() { this.props = {}; } setState(u) { Object.assign(this.state, typeof u === 'function' ? u(this.state) : u); } }, {});
const c = new Comp(); c.state.t = 0; c.tip(3); c.state.t = 2; const v = c.renderVals();
let body = html.split('<x-dc>')[1].split('</x-dc>')[0].replace(/<\/?helmet>/g, '');
body = body.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (_, k, b) => v[k] ? b : '').replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (_, k, b) => v[k] ? b : '').replace(/\{\{ (\w+) \}\}/g, (_, k) => typeof v[k] === 'function' ? '' : v[k]);
const files = { 'a5ab': D + 'mondspiegel-scene.svg', '05e9': D + 'shots/tuerme.png', '8ba1': 'hoplit', a255: 'zentaur', '6d2b': 'golem', c64b: 'amazone', '4c6d': 'minotaur', acb4: 'talos' };
body = body.replace(/\/_blob\/(\w{4})\w+/g, (_, k) => { let p = files[k]; if (!p.includes('/')) p = D + `shots/g-${p}.svg`; return `data:image/${p.endsWith('png') ? 'png' : 'svg+xml'};base64,${fs.readFileSync(p).toString('base64')}`; });
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1580, height: 680 } }); const err = []; p.on('pageerror', (e) => err.push(e.message));
await p.setContent(body); await p.waitForTimeout(900); await p.screenshot({ path: D + 'shots/flaeche.png' }); await b.close();
// Zahlen
const cl = pathData().cl;
const len = [0, 1, 2, 3, 4].map((i) => { const [a, l] = zielPol(i), [ox, oy] = POS.spiegel; let s = 0; for (let k = 1; k < cl.length; k++) { const [x, y] = cl[k]; const dx = x - ox, dy = y - oy, d = dx * Math.cos(a) + dy * Math.sin(a), q = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); if (x > 50 && d > 10 && d < l + 20 && q < M.strahl.start + (M.strahl.ende - M.strahl.start) * d / l + 8) s += Math.hypot(x - cl[k - 1][0], y - cl[k - 1][1]); } return +(s / 40).toFixed(1); });
const st = stats(); console.log('Kacheln Weg im Strahl', len, 'frei', st.frei, 'gesperrt', st.gesperrt, 'amWeg', st.freiAmWeg, 'top', JSON.stringify(st.top.slice(0, 5)), 'fehler', err);
fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ gesperrt: st.gesperrt, frei: st.frei, freiAmWeg: st.freiAmWeg, bauten: HIN.map(({ name, tile, size, kacheln }) => ({ name, tile, size, kacheln })), obstacles: HIN.flatMap((h) => h.kacheln) }, null, 1));
