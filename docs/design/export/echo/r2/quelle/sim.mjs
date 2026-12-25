// Grobe Ansicht der Flaeche ausserhalb von Claude Design: Listen und Platzhalter einsetzen, Assets lokal
import fs from 'fs';
const D = new URL('../', import.meta.url).pathname;
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const s = fs.readFileSync(D + 'flaeche/project/Szene.dc.html', 'utf8');
const C = new Function('DCLogic', s.split(/<script type="text\/x-dc"[^>]*>/)[1].split('</script>')[0] + ';return Component')(class { constructor() { this.props = {}; } setState(f) { Object.assign(this.state, typeof f === 'function' ? f(this.state) : f); } });
const c = new C(); c.tipp(6, 10); if (process.argv[2] === 'ruf') c.renderVals().rufe(); const v = c.renderVals();
let body = s.split('<x-dc>')[1].split('</x-dc>')[0].replace(/<\/?helmet>/g, '');
body = body.replace(/<sc-for list="\{\{ (\w+) \}\}" as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g, (_, l, as, t) => v[l].map((o) => t.replace(new RegExp(`\\{\\{ ${as}\\.(\\w+) \\}\\}`, 'g'), (m, k) => (typeof o[k] === 'function' ? '' : o[k]))).join(''));
body = body.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (_, k, t) => (v[k] ? t : ''));
const rest = body.match(/\{\{[^}]*\}\}/g); console.log('offen', rest && rest.length);
const q = fs.readFileSync(D + 'quelle/flaeche.mjs', 'utf8');
const map = { scene: 'echo-scene.svg' };
for (const [, n, h] of q.matchAll(/'?((?:echo-)?(?:arrow|cannon|frost|sniper|lightning))'?: B\('(\w+)'\)/g)) body = body.split('/_blob/' + h).join('file://' + D + `sprites/${n}.png`);
body = body.split('/_blob/211ca2bc8c83884a90b83aa098f36ba0').join('file://' + D + 'echo-scene.svg');
fs.mkdirSync(D + 'tmp', { recursive: true }); fs.writeFileSync(D + 'tmp/sim.html', '<!doctype html><meta charset="utf-8"><body style="margin:0">' + body);
const b = await chromium.launch();
try { const p = await b.newPage({ viewport: { width: 1580, height: 680 } }); p.on('pageerror', (e) => console.log(e.message));
  await p.goto('file://' + D + 'tmp/sim.html');
  if (process.argv[2] === 'ruf') { await p.waitForTimeout(500); await p.screenshot({ path: D + 'tmp/ruf.png' }); }
  else { await p.waitForTimeout(3300); await p.screenshot({ path: D + 'tmp/sim1.png' }); await p.waitForTimeout(4900); await p.screenshot({ path: D + 'tmp/sim2.png' }); }
} finally { await b.close(); }
