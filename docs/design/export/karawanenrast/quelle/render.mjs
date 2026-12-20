import fs from 'fs';
import { compose, shots } from './compose.mjs';
const D = new URL('../', import.meta.url).pathname; const G = '/Users/yuki/project-towerdefence/docs/design/export/gegner-akt3/';
const tw = 'data:image/png;base64,' + fs.readFileSync(D + 'export/turm-probe.png').toString('base64');
const towersImg = `<image href="${tw}" x="-340" y="-10" width="1580" height="680"/>`;
const en = (n, x, y, sc = 0.7) => { const s = fs.readFileSync(G + n + '.svg', 'utf8'); const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/); const w = +vb[1] * sc, h = +vb[2] * sc; return s.replace(/<svg [^>]*>/, `<svg x="${x - w / 2}" y="${y - h * 0.78}" width="${w}" height="${h}" viewBox="0 0 ${vb[1]} ${vb[2]}" overflow="visible">`); };
const E = [['shade', 190, 520], ['strider', 190, 468], ['rune', 190, 410], ['golem', 190, 340], ['harpy', 190, 270], ['nyktar', 190, 205], ['striderHidden', 300, 150], ['shade', 450, 150], ['strider', 530, 430], ['rune', 600, 230], ['golem', 700, 230], ['harpy', 750, 330], ['shade', 750, 420], ['strider', 750, 500], ['nyktar', 750, 570], ['golem', 350, 330], ['shade', 350, 270], ['harpy', 420, 430]];
const probeEn = E.map(([n, x, y]) => en(n, x, y)).join('');
const arg = process.argv[2] || 'alle';
fs.mkdirSync(D + 'render', { recursive: true });
const base = compose({}); const probe = compose({ probe: towersImg + probeEn, grid: true });
const probeNoGrid = compose({ probe: probeEn });
fs.writeFileSync(D + 'render/probe.svg', probe);
const FR = (w, h) => { // Rahmen 900x660 skaliert ins Fenster (Höhe/Breite wie im Spiel: Rahmen in Fenster einpassen, Rand füllt den Rest)
  return null; };
// Ansichten: Sichtbereich in SVG-Einheiten (Szene deckt das Fenster, Rahmen 900x660 zentriert bei x 50..850)
const view = (W, H) => { const k = H / 660; const vw = W / k; return { clip: [450 - vw / 2, 0, vw, 660], scale: k }; };
const V = { '1280': [1280, 800], '1920': [1920, 1080], '2560': [2560, 1440], '844': [844, 390] };
const jobs = [];
for (const [n, [W, H]] of Object.entries(V)) { const v = view(W, H); jobs.push({ svg: base, out: D + `render/szene-${n}.png`, clip: v.clip, scale: v.scale }); }
jobs.push({ svg: probe, out: D + 'render/probe-tuerme-gegner.png', clip: [-10, -10, 920, 680], scale: 1.4 });
jobs.push({ svg: compose({ probe: towersImg }), out: D + 'render/probe-tuerme.png', clip: [-10, -10, 920, 680], scale: 1.4 });
jobs.push({ svg: compose({ probe: probeEn }), out: D + 'render/probe-gegner.png', clip: [-10, -10, 920, 680], scale: 1.4 });
// Zooms: Tor/Wegstart, Steinhand, Laternen, Lager, Oase
jobs.push({ svg: base, out: D + 'render/zoom-hand.png', clip: [540, 240, 260, 200], scale: 3.5 });
jobs.push({ svg: base, out: D + 'render/zoom-lager.png', clip: [-150, 220, 300, 190], scale: 3 });
jobs.push({ svg: base, out: D + 'render/zoom-oase.png', clip: [380, 440, 190, 150], scale: 4 });
jobs.push({ svg: compose({ probe: probeEn }), out: D + 'render/zoom-laterne-gegner.png', clip: [90, 380, 240, 200], scale: 3.5 });
jobs.push({ svg: base, out: D + 'render/zoom-wegstart.png', clip: [-200, 480, 320, 150], scale: 3 });
jobs.push({ svg: base, out: D + 'render/zoom-wegende.png', clip: [640, 520, 240, 160], scale: 3 });
jobs.push({ svg: base, out: D + 'render/zoom-bogen-obelisk.png', clip: [220, 180, 110, 130], scale: 4 });
await shots(jobs); console.log('ok');
// Gegner-Probe als transparente Ebene (PNG, 2x) für die Fläche
{ const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs'); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1580, height: 680 }, deviceScaleFactor: 2 });
  await p.setContent(`<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${probeEn}</svg></body>`); await p.screenshot({ path: D + 'export/gegner-probe.png', omitBackground: true }); await b.close(); }
