// Ersatz-Sichtprobe: Vorlage mit den Werten aus renderVals fuellen (ohne DC-Laufzeit) und Momentaufnahmen machen.
import fs from 'fs';
import { D, chromium } from './compose.mjs';
const src = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
const style = src.match(/<style>([\s\S]*?)<\/style>/)[1];
const body = src.match(/<\/helmet>([\s\S]*?)<\/x-dc>/)[1];
const code = src.match(/data-dc-script[^>]*>([\s\S]*?)<\/script>/)[1];
const C = new Function('DCLogic', code + '; return Component;')(class { constructor(p) { this.props = p; } setState(s) { Object.assign(this.state, s); } });
const asset = { '968fa547a3def5c218d8b800badfc888': D + 'orogas-klopft-scene.svg', '5eb183b73f4dbf7cf45fd86d5b9c7ceb': D + 'shots/tuerme.png' };
function fill(state, ansicht = 'desktop') {
  const c = new C({ ansicht }); Object.assign(c.state, state); const v = c.renderVals();
  let h = body; let prev;
  do { prev = h; h = h.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>((?:(?!<sc-if)[\s\S])*?)<\/sc-if>/g, (m, k, i) => (v[k] ? i : '')); } while (h !== prev);
  h = h.replace(/<sc-for[\s\S]*?<\/sc-for>/, v.stufen.map((s) => `<button>${s.text}</button>`).join(''));
  h = h.replace(/\{\{ (\w+) \}\}/g, (m, k) => String(v[k] ?? m)).replace(/\/_blob\/(\w+)/g, (m, id) => `file://${asset[id]}`);
  return `<!doctype html><meta charset="utf-8"><style>${style}</style><body>${h}`;
}
const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
const shot = async (name, state, ansicht, w, hh, ms) => { await p.setViewportSize({ width: w, height: hh }); fs.writeFileSync(D + 'shots/check.html', fill(state, ansicht)); await p.goto('file://' + D + 'shots/check.html'); await p.waitForTimeout(ms); await p.screenshot({ path: D + `shots/${name}.png` }); };
await shot('dc-ruhe', {}, 'desktop', 1280, 880, 2500);
await shot('dc-knall', { knock: true, bereit: false, n: 1 }, 'desktop', 1280, 880, 500);
await shot('dc-offen', { n: 0 }, 'quer', 844, 390, 2000);
console.log('Holes offen:', (fill({}).match(/\{\{/g) || []).length, errs);
await b.close();
