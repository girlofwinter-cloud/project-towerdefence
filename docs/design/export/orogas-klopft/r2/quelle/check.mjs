// Ersatz-Sichtprobe: Vorlage mit renderVals fuellen (ohne DC-Laufzeit).
import fs from 'fs';
import { D, chromium } from './compose.mjs';
const src = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
const style = src.match(/<style>([\s\S]*?)<\/style>/)[1], body = src.match(/<\/helmet>([\s\S]*?)<\/x-dc>/)[1], code = src.match(/data-dc-script[^>]*>([\s\S]*?)<\/script>/)[1];
const C = new Function('DCLogic', code + '; return Component;')(class { constructor(p) { this.props = p; } setState(s) { Object.assign(this.state, s); } });
const asset = { b19d4ac32546f4d9bbac15a14a1f0cff: D + 'orogas-klopft-scene.svg', e53b2adce8e37c9151ddf00ca33bbb70: D + 'shots/tuerme.png' };
const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
for (const [name, state, ansicht, w, h, ms] of [['dc-ruhe', {}, 'desktop', 1280, 880, 2500], ['dc-knall', { knock: true, bereit: false, n: 1 }, 'desktop', 1280, 880, 500], ['dc-offen', { n: 0 }, 'quer', 844, 390, 2000]]) {
  const c = new C({ ansicht }); Object.assign(c.state, state); const v = c.renderVals();
  let html = body, prev;
  do { prev = html; html = html.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>((?:(?!<sc-if)[\s\S])*?)<\/sc-if>/g, (m, k, i) => (v[k] ? i : '')); } while (html !== prev);
  html = html.replace(/<sc-for[\s\S]*?<\/sc-for>/, v.stufen.map((s) => `<button>${s.text}</button>`).join('')).replace(/\{\{ (\w+) \}\}/g, (m, k) => String(v[k] ?? m)).replace(/\/_blob\/(\w+)/g, (m, id) => `file://${asset[id]}`);
  await p.setViewportSize({ width: w, height: h }); fs.writeFileSync(D + 'shots/check.html', `<!doctype html><meta charset="utf-8"><style>${style}</style><body>${html}`); await p.goto('file://' + D + 'shots/check.html'); await p.waitForTimeout(ms); await p.screenshot({ path: D + `shots/${name}.png` });
  console.log(name, 'offene Holes', (html.match(/\{\{/g) || []).length);
}
console.log(errs); await b.close();
