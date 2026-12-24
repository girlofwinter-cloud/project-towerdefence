// Flaeche lokal nachstellen: Vorlage mit renderVals fuellen und Zustaende abbilden
import fs from 'fs'; import { chromium, D } from './compose.mjs';
const h = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
const code = h.split(/<script type="text\/x-dc"[^>]*>/)[1].split('</script>')[0];
const Component = new Function('DCLogic', 'setTimeout', 'clearTimeout', code + '; return Component;')(class { constructor(p) { this.props = p; } setState(s) { Object.assign(this.state, s); } }, () => 0, () => {});
const c = new Component({});
const style = h.match(/<style>([\s\S]*?)<\/style>/)[1];
const tpl = h.split('</helmet>')[1].split('</x-dc>')[0].replace('/_blob/2c65e34754edec09e828072d1df315f0', 'file://' + D + 'orogas-klopft-scene.svg').replace('/_blob/9cdc313375cb0fd1b60f67890ee2e99f', 'file://' + D + 'shots/tuerme.png');
const fill = () => { const v = c.renderVals(); let t = tpl; t = t.replace(/<sc-for list[^>]*>[\s\S]*?<\/sc-for>/, v.stufen.map((s) => `<button>${s.text}</button>`).join('')); const re = /<sc-if value="\{\{ (\w+) \}\}"[^>]*>((?:(?!<sc-if)[\s\S])*?)<\/sc-if>/; let m; while ((m = re.exec(t))) { if (v[m[1]] === undefined) throw new Error('Loch ' + m[1]); t = t.slice(0, m.index) + (v[m[1]] ? m[2] : '') + t.slice(m.index + m[0].length); } return t.replace(/\{\{ (\w+) \}\}/g, (_, k) => { if (v[k] === undefined) throw new Error('Loch ' + k); return typeof v[k] === 'function' ? '' : v[k]; }); };
const b = await chromium.launch();
try {
  const pg = await b.newPage({ viewport: { width: 1280, height: 880 } });
  const snap = async (name, ms = 1500) => { const f = D + 'shots/sim.html'; fs.writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>${style}</style>${fill()}`); await pg.goto('file://' + f); await pg.waitForTimeout(ms); await pg.screenshot({ path: D + `shots/${name}.png` }); };
  await snap('sim-a');
  c.klopfen(); await snap('sim-klopf', 500);
} finally { await b.close(); }
