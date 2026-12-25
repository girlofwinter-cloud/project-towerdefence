// Flaeche lokal nachstellen (kein Claude Design): Vorlage mit renderVals fuellen, Logik mitlaufen lassen, Bild pruefen
import fs from 'fs'; import { chromium } from './render.mjs'; import { D } from './compose.mjs';
const h = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
const code = h.split(/<script type="text\/x-dc"[^>]*>/)[1].split('</script>')[0];
const Component = new Function('window', 'DCLogic', 'setInterval', 'clearInterval', code + '; return Component;')({}, class { constructor(p) { this.props = p; } setState(s) { Object.assign(this.state, s); } }, () => 0, () => {});
const c = new Component({});
const style = h.match(/<style>([\s\S]*?)<\/style>/)[1];
const tpl = h.split('</helmet>')[1].split('</x-dc>')[0].replace(/\/_blob\/a14ede640f0ddf664f8fe67168529f51/g, 'file://' + D + 'windkreis-scene.svg').replace(/\/_blob\/7a102d58ca9800eaf6d3a485e62701f9/g, 'file://' + D + 'quelle/tuerme-ebene.png');
const fill = () => { const v = c.renderVals(); let t = tpl; const re = /<sc-if value="\{\{ (\w+) \}\}"[^>]*>((?:(?!<sc-if)[\s\S])*?)<\/sc-if>/; let m; while ((m = re.exec(t))) { if (v[m[1]] === undefined) throw new Error('Loch ' + m[1]); t = t.slice(0, m.index) + (v[m[1]] ? m[2] : '') + t.slice(m.index + m[0].length); } return t.replace(/\{\{ (\w+) \}\}/g, (_, k) => { if (v[k] === undefined) throw new Error('Loch ' + k); return typeof v[k] === 'function' ? '' : v[k]; }); };
const b = await chromium.launch();
try {
  const pg = await b.newPage({ viewport: { width: 1580, height: 760 } });
  const snap = async (name) => { const f = D + 'shots/sim.html'; fs.writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>${style}</style>${fill()}`); await pg.goto('file://' + f); await pg.waitForTimeout(800); await pg.screenshot({ path: D + `shots/${name}.png` }); };
  const lauf = (s) => { for (let i = 0; i < s * 20; i++) c.takt(0.05); };
  lauf(3); await snap('sim-a');
  c.renderVals().drehen(); lauf(0.8); await snap('sim-dreht');
  lauf(8); c.renderVals().tuerme(); await snap('sim-laedt'); c.renderVals().tuerme();
  lauf(8); await snap('sim-b');
  c.renderVals().sagAn(); lauf(1.2); await snap('sim-ansage');
  console.log(c.state.wind, c.state.phase);
} finally { await b.close(); }
