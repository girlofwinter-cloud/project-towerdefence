// Flaeche lokal nachstellen: Logik ausfuehren, sc-if und Holes ersetzen, im Browser ansehen
import fs from 'fs'; import { chromium } from './render.mjs'; import { D } from './compose.mjs';
const h = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
const js = h.split("data-dc-script data-props='")[1].replace(/^[^>]*>/, '').split('</script>')[0];
const C = new Function('class DCLogic{constructor(){this.props={}}setState(s){Object.assign(this.state,typeof s==="function"?s(this.state):s)}}' + js + ';return Component')();
const css = h.match(/<style>([\s\S]*?)<\/style>/)[1];
const A = { '/_blob/d098655d8509d0e1d160d98a3fbd6977': D + 'singende-steine-scene.svg', '/_blob/ebcd25b31dd6933429b697075581b72f': D + 'quelle/tuerme-ebene.png' };
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1580, height: 760 } });
for (const [name, act] of [['f1', () => {}], ['f2', (c) => { c.renderVals().tap0(); c.renderVals().tuerme(); c.renderVals().welle(); c.tick(.8); c.tick(.0); }]]) {
  const c = new C(); act(c); const v = c.renderVals();
  let body = h.split('</helmet>')[1].split('</x-dc>')[0];
  body = body.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (m, k, inner) => v[k] ? inner : '').replace(/\{\{ (\w+) \}\}/g, (m, k) => typeof v[k] === 'function' ? '' : v[k]);
  for (const [u, fl] of Object.entries(A)) body = body.replaceAll(u, 'file://' + fl);
  fs.writeFileSync(D + 'shots/sim.html', `<!doctype html><meta charset="utf-8"><style>${css}</style>${body}`);
  const err = []; p.on('pageerror', (e) => err.push(e.message));
  await p.goto('file://' + D + 'shots/sim.html'); await p.waitForTimeout(900); await p.screenshot({ path: D + 'shots/' + name + '.png' });
  console.log(name, v.status, err, /\{\{|NaN|undefined/.test(body) ? 'REST' : 'ok');
}
await b.close();
