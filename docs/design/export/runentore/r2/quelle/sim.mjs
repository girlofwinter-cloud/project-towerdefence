// Flaeche lokal nachstellen (sc-if aufgeloest, Holes aus renderVals) und je Zustand ein Bild
import fs from 'fs';
import { chromium } from './render.mjs';
import { D } from './compose.mjs';
const src = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
const style = src.match(/<style>([\s\S]*?)<\/style>/)[1], body = src.match(/<\/helmet>([\s\S]*)<\/x-dc>/)[1];
const script = src.match(/data-props='[^']*'>([\s\S]*?)<\/script>/)[1];
const C = new Function('window', `class DCLogic{constructor(p){this.props=p}setState(o){Object.assign(this.state,o)}}${script};return Component`)({});
const c = new C({});
const bild = async (p, name) => { const v = c.renderVals(); let h = body; let prev; do { prev = h; h = h.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>((?:(?!<sc-if)[\s\S])*?)<\/sc-if>/g, (m, k, x) => v[k] ? x : ''); } while (h !== prev);
  const miss = []; h = h.replace(/\{\{ (\w+) \}\}/g, (m, k) => { if (!(k in v)) miss.push(k); return typeof v[k] === 'function' ? '' : v[k]; });
  if (miss.length) console.log('fehlt', [...new Set(miss)].join(' '));
  h = h.replace(/\/_blob\/0b455\w+/g, '../runentore-scene.svg').replace(/\/_blob\/3511d\w+/g, '../quelle/tuerme-ebene.png');
  fs.writeFileSync(D + 'shots/sim.html', `<!doctype html><meta charset="utf-8"><style>${style}</style>${h}`); await p.goto('file://' + D + 'shots/sim.html'); await p.waitForTimeout(900); await p.screenshot({ path: D + `shots/${name}.png` }); };
const lauf = (s) => { for (let i = 0; i < s * 20; i++) c.takt(.05); };
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1580, height: 760 } }); p.on('pageerror', (e) => console.log('ERR', e.message));
lauf(3); await bild(p, 'sim-laedt'); lauf(6); console.log(c.state.phase); c.renderVals().tippen(); let n = 0; while (c.state.phase !== 'runde' && n++ < 800) c.takt(.05); lauf(1.2); console.log(c.state.phase, c.state.gruppe); await bild(p, 'sim-runde'); n = 0; while (c.state.phase === 'runde' && n++ < 800) c.takt(.05); console.log('danach', c.state.phase, 'nach', n / 20, 's');
await b.close(); fs.unlinkSync(D + 'shots/sim.html');
