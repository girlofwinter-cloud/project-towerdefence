// Statische Ansicht der Flaeche (Platzhalter eingesetzt, Animationen angehalten) zur Kontrolle.
import fs from 'fs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const s = fs.readFileSync('../flaeche/project/Main.dc.html', 'utf8'); const code = s.split('data-dc-script')[1].split('</script>')[0];
class DCLogic { constructor(p) { this.props = p; } setState() {} }
const v = new (new Function('DCLogic', code.slice(code.indexOf('class Component')) + ';return Component;')(DCLogic))({}).renderVals();
const css = s.match(/<style>([\s\S]*?)<\/style>/)[1];
let tpl = s.split('<x-dc>')[1].split('</x-dc>')[0].replace(/<helmet>[\s\S]*?<\/helmet>/, '');
tpl = tpl.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (m, k) => { const x = k.split('.').reduce((o, p) => o?.[p], v); return typeof x === 'function' ? '' : x; })
  .replace(/\/_blob\/\w+/, 'data:image/svg+xml;base64,' + fs.readFileSync('../pruefung-der-fuenf-scene.svg').toString('base64'));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 944 } });
await p.setContent(`<style>${css} *{animation-play-state:paused!important}</style>${tpl}`); await p.screenshot({ path: '../tmp/flaeche.png' }); await b.close();
