// Mini-Renderer für Main.dc.html (nur lokale Prüfung)
import fs from 'fs';
import { chromium } from '/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs';
const B = '/private/tmp/claude-501/s/241141583913/scratchpad/weltkarte/v3/';
const src = fs.readFileSync(B + 'canvas/project/V3-Weltkarte.dc.html', 'utf8');
const script = /data-dc-script[^>]*>([\s\S]*?)<\/script>/.exec(src)[1];
const body = /<x-dc>([\s\S]*?)<\/x-dc>/.exec(src)[1];
const helmet = /<helmet>([\s\S]*?)<\/helmet>/.exec(body)[1];
const markup = body.replace(/<helmet>[\s\S]*?<\/helmet>/, '');
const look = (scope, path) => { if (path === 'true') return true; if (path === 'false') return false; return path.split('.').reduce((o, k) => (o == null ? o : o[k]), scope); };
function expand(html, scope) {
  for (;;) {
    const m = /<sc-(for|if)\b([^>]*)>/.exec(html); if (!m) break;
    const tag = 'sc-' + m[1]; let depth = 1, i = m.index + m[0].length; const re = new RegExp(`<(/?)${tag}\\b`, 'g'); re.lastIndex = i; let end = -1, mm;
    while ((mm = re.exec(html))) { depth += mm[1] ? -1 : 1; if (!depth) { end = mm.index; break; } }
    const inner = html.slice(i, end); const closeEnd = html.indexOf('>', end) + 1;
    const attr = (n) => { const r = new RegExp(n + '="\\{\\{\\s*([^}]*?)\\s*\\}\\}"').exec(m[2]); return r && r[1]; };
    let out = '';
    if (m[1] === 'for') { const list = look(scope, attr('list')) || []; const as = /as="(\w+)"/.exec(m[2])[1]; list.forEach((it, k) => { out += expand(inner, { ...scope, [as]: it, $index: k }); }); }
    else { const v = look(scope, attr('value')); if (Array.isArray(v) ? v.length : v) out = expand(inner, scope); }
    html = html.slice(0, m.index) + out + html.slice(closeEnd);
  }
  return html.replace(/\s*on\w+="\{\{[^}]*\}\}"/g, '').replace(/\{\{\s*([^}]*?)\s*\}\}/g, (_, p) => { const v = look(scope, p); return v == null || typeof v === 'function' ? '' : String(v); });
}
export async function shot(props, out, w, h, state = {}) {
  class DCLogic { constructor() { this.props = props; this.state = state; } setState(s) { Object.assign(this.state, s); } }
  const C = new Function('DCLogic', script + '\nreturn Component;')(DCLogic);
  const c = new C(); const vals = c.renderVals();
  let html = expand(markup, vals);
  const MAP = { f058399b110a872ea0839238a0dadb1f: B + 'out/weltkarte-scene.svg', '7d02d590c92814dc31031af8904a0e36': B + 'out/weltkarte-akt2-delta.svg', '4779eeb005ff9fb854c03d7aa6b6bf52': B + 'out/feuer-stoss.svg', '74d4c205fa6b50e2f72949b47b9f94bb': B + '../v2/export/figures/siegesfahne.svg', '5601e0392a2483ba1ba5ed0c94529c6d': B + '../v2/export/figures/wagen.svg', '4c13c9074a92d5efcbc363e5379e739e': B + '../v2/export/figures/leuchtfeuer.svg', '5fb73b52639081a498fff643b09bd05b': B + '../v2/export/figures/drache.svg' };
  const NB = { '1fde7a2e62ed8c51f49a3958143b9e4d': 'nebel-ice', '29987d9a0b8a1b3966034ad2a3de3306': 'nebel-volcano', 'e201981d367a5390249053acb1c6ad2a': 'nebel-graveyard', '0b740f5638d8b34029e3a1429d4c3f3d': 'nebel-fork', 'cd533bf121b10dd784a1d4dea910fc3c': 'nebel-race', 'f5abcbd2fb4215db0ccb9ab9e7f4d6f4': 'nebel-mine', 'e0ee0fc3a495a8088e1e9a2e8c718372': 'nebel-coast', 'ebf105cad9742e21dee52124b27bd683': 'nebel-pirates', 'b3f27433fba23b94ec819ef03f07cd8f': 'fluch-ice', 'a19371b0ff2ffe3beefd8074ff4db20a': 'fluch-volcano', '5d2e0d3ae8cb416537eddeb7b0396a0b': 'fluch-graveyard', 'ed3528e21c9037c9b9c95fbda23ec5ba': 'fluch-fork', 'adc53acadc200cc3621b597dc2a85de5': 'fluch-race', '2b0b4f2664b513ce838b2aa1aba3752c': 'fluch-mine', '204a211c3e6b01e96178e1d9a8cdb29e': 'fluch-coast', '33e842bb4987a75a84cdf2c7ed1de55b': 'fluch-pirates' };
  for (const [k, v] of Object.entries(NB)) MAP[k] = B + 'out/' + v + '.svg';
  html = html.replace(/\/_blob\/([0-9a-f]+)/g, (m0, id) => MAP[id] ? 'file://' + MAP[id] : m0);
  fs.writeFileSync(B + 'out/preview.html', `<html><head><meta charset="utf-8"><style>${helmet.replace(/<\/?style>/g, '').replace(/<link[^>]*>/g, '')}</style></head><body style="margin:0">${html}</body></html>`);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto('file://' + B + 'out/preview.html'); await p.waitForTimeout(500);
  await p.screenshot({ path: B + 'out/' + out + '.png' }); await b.close();
}
const cases = {
  d1: [{ device: 'desktop', act: '1' }, 1280, 800], dsel: [{ device: 'desktop', act: '1', sel: 'fork' }, 1280, 800],
  q1: [{ device: 'quer', act: '1' }, 844, 390], k1: [{ device: 'klein', act: '1' }, 667, 375],
  qsel: [{ device: 'quer', act: '1', sel: 'graveyard' }, 844, 390],
  story: [{ device: 'desktop', act: '1', story: true, sel: 'fork' }, 1280, 800], a2: [{ device: 'desktop', act: '2', sel: 'volcano' }, 1280, 800],
  w: [{ device: 'breit', act: '1' }, 1920, 1080], a2q: [{ device: 'quer', act: '2' }, 844, 390],
};
for (const k of process.argv.slice(2)) { const [p, w, h] = cases[k]; await shot(p, 'p-' + k, w, h); }
