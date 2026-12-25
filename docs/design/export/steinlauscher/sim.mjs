import fs from 'fs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const b = await chromium.launch();
for (const [id, sz] of [['runentore', 'runentore'], ['singende-steine', 'singende-steine']]) {
  const D = `/private/tmp/claude-501/s/470520097575/scratchpad/designs/${id}-r3/`, h = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
  const body = h.slice(h.indexOf("data-dc-script"), h.lastIndexOf('</script>')), js = body.slice(body.indexOf("}'>") + 3);
  const C = new Function('DCLogic', 'window', js + '\nreturn Component;')(class { setState(x) { Object.assign(this.state, typeof x === 'function' ? x(this.state) : x); } }, {});
  const c = new C({}); c.state.leben = 2; const v = c.renderVals();
  let t = h.slice(h.indexOf('</helmet>') + 9, h.indexOf('</x-dc>'));
  t = t.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (m, k, inner) => (v[k] ? inner : '')).replace(/\{\{ (\w+) \}\}/g, (m, k) => (typeof v[k] === 'function' ? '' : v[k]));
  let i = 0; t = t.replace(/\/_blob\/[0-9a-f]+/g, () => 'file://' + (i++ === 0 ? D + sz + '-scene.svg' : D + 'quelle/tuerme-ebene.png'));
  fs.writeFileSync(D + 'shots/sim.html', `<!doctype html><meta charset="utf-8"><style>${h.slice(h.indexOf('<style>') + 7, h.indexOf('</style>'))}</style>${t}`);
  const p = await b.newPage({ viewport: { width: 1580, height: 760 } }); const err = []; p.on('pageerror', (e) => err.push(e.message));
  await p.goto('file://' + D + 'shots/sim.html'); await p.waitForTimeout(700); await p.screenshot({ path: D + 'shots/sim.png' }); await p.close(); console.log(id, err);
}
await b.close();
