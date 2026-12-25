// Flaeche nachstellen: Logik ausfuehren, sc-if und Holes ersetzen, im Browser ansehen
import fs from 'fs'; import { chromium, D } from './render.mjs';
const h = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
const js = h.split("data-dc-script")[1].replace(/^[^>]*>/, '').split('</script>')[0];
const C = new Function('class DCLogic{constructor(){this.props={}}setState(s){Object.assign(this.state,s)}}' + js + ';return Component')();
const c = new C(); c.welle(); c.renderVals().tap4(); c.renderVals().weiter();
const v = c.renderVals();
let body = h.split('</helmet>')[1].split('</x-dc>')[0];
const css = h.match(/<style>([\s\S]*?)<\/style>/)[1];
body = body.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (m, k, inner) => v[k] ? inner : '').replace(/\{\{ (\w+) \}\}/g, (m, k) => typeof v[k] === 'function' ? '' : v[k]);
const A = { '/_blob/ed980679079998c4c5a8c319c8934017': D + 'singende-steine-scene.svg', '/_blob/8e9c53fcf5ee57e4b0e52f543a29f0bd': D + 'quelle/tuerme.png' };
for (const [u, f] of Object.entries(A)) body = body.replaceAll(u, 'file://' + f);
fs.writeFileSync(D + 'tmp/sim.html', `<!doctype html><meta charset="utf-8"><style>${css}</style>${body}`);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); const err = []; p.on('pageerror', (e) => err.push(e.message));
await p.goto('file://' + D + 'tmp/sim.html'); await p.waitForTimeout(700); await p.screenshot({ path: D + 'tmp/sim.png' }); await b.close();
console.log(v.status, err);
