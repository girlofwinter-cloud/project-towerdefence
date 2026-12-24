// Ersatzprobe: Platzhalter mit renderVals() fuellen und im Browser ansehen
import fs from 'fs';
const D = new URL('../', import.meta.url).pathname;
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const t = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
const cls = t.match(/class Component extends DCLogic \{[\s\S]*?\n\}/)[0];
const C = new Function('class DCLogic{constructor(p){this.props=p;this.state={}}setState(s){Object.assign(this.state,s)}} ' + cls + '; return Component;')();
const fill = (zu, proph) => { const c = new C({}); c.state = { zu, proph, laedt: false, staub: null }; const v = c.renderVals(); return '<style>' + t.match(/<style>([\s\S]*?)<\/style>/)[1] + '</style>' + t.match(/<\/helmet>([\s\S]*?)<\/x-dc>/)[1]
  .replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (m, k, b) => v[k] ? b : '').replace(/\{\{ (\w+) \}\}/g, (m, k) => typeof v[k] === 'function' ? '' : v[k])
  .replace('/_blob/da9b2ee7ff16601d8efeee3d72703106', 'data:image/svg+xml;base64,' + fs.readFileSync(D + 'drei-tore-scene.svg').toString('base64')); };
const b = await chromium.launch();
try { const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); p.on('console', (m) => console.log(m.text()));
  await p.setContent('<body style="margin:0">' + fill(null, false)); await p.waitForTimeout(2500); await p.screenshot({ path: D + 'tmp/fl1.png' });
  await p.setContent('<body style="margin:0">' + fill('links', true)); await p.waitForTimeout(3500); await p.screenshot({ path: D + 'tmp/fl2.png' });
} finally { await b.close(); }
