// Nur Pruefung: die Markup-Teile der Flaeche lokal nachstellen (sc-if aufgeloest, Assets als Dateien).
import fs from 'fs'; import { createRequire } from 'module';
const D = new URL('../', import.meta.url).pathname;
const { chromium } = createRequire('/Users/yuki/project-towerdefence/package.json')('playwright');
const src = fs.readFileSync(D + 'flaeche/project/Szene.dc.html', 'utf8');
const style = src.match(/<style>([\s\S]*?)<\/style>/)[1], body = src.match(/<\/helmet>([\s\S]*)<\/x-dc>/)[1];
const files = { '04b36': 'himmel', '3d94b': 'riese', '3b42f': 'riese-wolken', e08de: 'welt' };
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1580, height: 680 } });
for (const [name, on, waits] of [['sim-spielen', ['blau', 'voll', 'saftRuhe', 'showLoop', 'l8'], [7000]], ['sim-runde', ['rosa', 'runde', 'showDemo', 'l0'], [4200, 2600]]]) {
  let h = body.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (m, k, c) => on.includes(k) ? c : '').replace(/\/_blob\/(\w{5})\w+/g, (m, k) => files[k] ? `ebene-${files[k]}.svg` : 'tuerme.png').replace(/\{\{ \w+ \}\}/g, '');
  fs.writeFileSync(D + `quelle/${name}.html`, `<!doctype html><meta charset="utf-8"><style>${style}</style>${h}`);
  await p.goto('file://' + D + `quelle/${name}.html`);
  let i = 0; for (const w of waits) { await p.waitForTimeout(w); await p.screenshot({ path: D + `quelle/${name}-${i++}.png` }); }
  fs.unlinkSync(D + `quelle/${name}.html`);
}
await b.close();
