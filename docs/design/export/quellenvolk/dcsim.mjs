import fs from 'fs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const S = '/private/tmp/claude-501/s/470520097575/scratchpad/designs/';
const b = await chromium.launch();
for (const [m, file, ids] of [
  ['mondspiegel', 'Main.dc.html', { '84977a07432d9f39af405d696f900fe7': 'mondspiegel-scene.svg', '986b7f7ee8de1250f94493469e11fb14': 'shots/tuerme.png', '88abcb33341df3963d400158a48bdd29': 'shots/g-hoplit.svg', 'd58baef6ffa8376be344a7e55dc125c6': 'shots/g-zentaur.svg', '405dadbe0cd1f919f838d88a2c534081': 'shots/g-golem.svg', '4fb820f77d2952ddebaac0fee5c90001': 'shots/g-amazone.svg', '896188ce8e762390281571fac4932a25': 'shots/g-minotaur.svg', '232760bc05a1d20ae7c3a1f613ae89af': 'shots/g-talos.svg' }],
  ['echo', 'Szene.dc.html', { 'e8485485743fd976659df14c80ca2b4c': 'echo-scene.svg' }],
]) {
  const D = S + m + '-r3/';
  const src = fs.readFileSync(D + 'flaeche/project/' + file, 'utf8');
  const css = src.match(/<style>([\s\S]*?)<\/style>/)[1];
  const code = src.match(/data-dc-script[^>]*>([\s\S]*?)<\/script>/)[1];
  const C = new Function('DCLogic', 'window', code + ';return Component')(class { constructor(p) { this.props = p; } setState() {} }, {});
  for (const welle of [false, true]) {
    let body = src.split('</helmet>')[1].split('</x-dc>')[0];
    const c = new C({ welle }); c.props = { welle }; const v = c.renderVals();
    body = body.replace(/<sc-for list="\{\{ (\w+) \}\}" as="(\w+)"[^>]*>((?:(?!<sc-for)[\s\S])*?)<\/sc-for>/g, (x, k, as, inner) => (v[k] || []).map((it) => inner.replace(new RegExp(`\\{\\{ ${as}\\.(\\w+) \\}\\}`, 'g'), (y, p) => (typeof it[p] === 'function' ? '' : it[p]))).join(''));
    for (let i = 0; i < 6; i++) body = body.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>((?:(?!<sc-if)[\s\S])*?)<\/sc-if>/g, (x, k, inner) => (v[k] ? inner : ''));
    body = body.replace(/\{\{ (\w+) \}\}/g, (x, k) => (typeof v[k] === 'function' ? '' : v[k]));
    for (const [id, f] of Object.entries(ids)) body = body.split('/_blob/' + id).join('data:image/' + (f.endsWith('svg') ? 'svg+xml' : 'png') + ';base64,' + fs.readFileSync(D + f).toString('base64'));
    const p = await b.newPage({ viewport: { width: 1580, height: 680 } });
    await p.setContent(`<!doctype html><style>body{margin:0}${css}</style>${body}`);
    await p.waitForTimeout(2500); await p.screenshot({ path: S + `volk-gemein/dc-${m}-${welle ? 'welle' : 'ruhe'}.png` });
    console.log(m, welle, 'ruhe', v.ruhe, 'Animationen', await p.evaluate(() => document.getAnimations().length), 'sc-', (body.match(/sc-(if|for)/g) || []).length);
    await p.close();
  }
}
await b.close();
