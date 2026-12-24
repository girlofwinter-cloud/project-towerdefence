// Nachstellen der Flaeche (ohne Claude-Design-Laufzeit): Holes aufloesen und im Browser ansehen
import fs from 'fs';
import { D } from './gen.mjs';
import { chromium } from './shot.mjs';
const src = fs.readFileSync(D + 'flaeche/project/Szene.dc.html', 'utf8');
const style = src.match(/<style>([\s\S]*?)<\/style>/)[1];
const tpl = src.match(/<\/helmet>([\s\S]*?)<\/x-dc>/)[1];
const code = src.match(/data-dc-script[^>]*>([\s\S]*?)<\/script>/)[1];
const uri = (f, t) => `data:${t};base64,` + fs.readFileSync(f).toString('base64');
const render = (start, taps = []) => {
  class DCLogic { constructor(p) { this.props = p; } setState(s) { Object.assign(this.state, s); } }
  const C = new Function('DCLogic', code + ';return Component')(DCLogic); const c = new C({ start });
  for (const t of taps) { const v = c.renderVals(); t(v); }
  const v = c.renderVals(); const get = (p, sc) => p.split('.').reduce((o, k) => o?.[k], sc);
  let h = tpl.replace(/<sc-for list="\{\{ wahl \}\}"[^>]*>([\s\S]*?)<\/sc-for>/, (_, inner) => v.wahl.map((w) => inner.replace(/\{\{ w\.(\w+) \}\}/g, (m, k) => typeof w[k] === 'function' ? '' : w[k])).join(''));
  h = h.replace(/<sc-if value="\{\{ ([\w.]+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (_, p, inner) => get(p, v) ? inner : '');
  h = h.replace(/\{\{ ([\w.]+) \}\}/g, (_, p) => typeof get(p, v) === 'function' ? '' : get(p, v));
  return `<style>${style}</style>` + h.replaceAll('/_blob/3c1a4706ad2c13e539df3e45550f9c2b', uri(D + 'sechster-stuhl-scene.svg', 'image/svg+xml')).replaceAll('/_blob/079a0b0b26eabe99a3f75b789b641742', uri(D + 'quelle/_tuerme.png', 'image/png'));
};
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1580, height: 680 } });
const errs = []; p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
for (const [name, start, taps] of [['spiel', 'Spiel', [(v) => v.s4.tap(), (v) => v.s5.tap()]], ['ende', 'Ende', []]]) {
  await p.setContent('<!doctype html><body style="margin:0">' + render(start, taps)); await p.waitForTimeout(3500);
  await p.screenshot({ path: D + `quelle/_sim-${name}.png` });
}
await b.close(); console.log(errs.slice(0, 3));
