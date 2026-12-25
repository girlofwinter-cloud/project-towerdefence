import fs from 'fs'; import { chromium, D } from './snap.mjs';
const src = fs.readFileSync(D + 'flaeche/project/Szene.dc.html', 'utf8');
const code = src.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/)[1];
const Comp = new Function('DCLogic', code + ';return Component;')(class { constructor(p) { this.props = p || {}; } setState(s) { Object.assign(this.state, s); } });
const get = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1580, height: 680 } });
for (const start of ['Spiel', 'Alle passend', 'Ende']) {
  const vals = new Comp({ start }).renderVals();
  let t = src.match(/<x-dc>([\s\S]*?)<\/x-dc>/)[1].replace(/<helmet>|<\/helmet>/g, '');
  t = t.replace(/<sc-for list="\{\{ wahl \}\}"[^>]*>([\s\S]*?)<\/sc-for>/, (m, body) => vals.wahl.map((w) => body.replace(/\{\{ w\.(\w+) \}\}/g, (x, k) => typeof w[k] === 'function' ? '' : w[k])).join(''));
  t = t.replace(/<sc-if value="\{\{ ([\w.]+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (m, p, body) => get(vals, p) ? body : '').replace(/\{\{ ([\w.]+) \}\}/g, (m, p) => { const v = get(vals, p); return typeof v === 'function' ? '' : v; });
  t = t.replace('/_blob/482ab319996d3f05e69d89c34cbf3783', 'data:image/svg+xml;base64,' + fs.readFileSync(D + 'sechster-stuhl-scene.svg').toString('base64')).replaceAll('/_blob/a9cc63f78e41f8c0f0b496e616c86902', 'data:image/png;base64,' + fs.readFileSync(D + 'quelle/tuerme.png').toString('base64'));
  const errs = []; pg.removeAllListeners('console'); pg.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 100)));
  await pg.setContent(`<!doctype html><meta charset="utf-8"><body>${t}</body>`); await pg.waitForTimeout(5200);
  await pg.screenshot({ path: D + `shots/sim-${start[0]}.png` });
  console.log(start, errs.length, errs[0] || '');
}
await b.close();
