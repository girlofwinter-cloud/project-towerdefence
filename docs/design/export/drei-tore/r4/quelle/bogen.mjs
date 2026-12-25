import fs from 'fs';
import { chromium, wrap, D, shots, view } from './compose.mjs';
import { compose } from './mech.mjs';
const W = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/docs/design/export/';
const foes = JSON.parse(fs.readFileSync(D + 'tmp/foes.json'));
const gegner = fs.readFileSync(D + 'tmp/gegner.svgfrag', 'utf8');
const states = [
  ['1 bereit: alle Maeuler offen, Siegel leuchten', {}],
  ['2 Prophezeiung: Gegner im Rauch, Lichtfaeden zu den offenen Toren', { proph: ['links', 'oben', 'rechts'], foes }],
  ['3 Antippen (hier links): Faden, Ring aus der Quelle, Kiefer mahlen, Staub', { zu: { links: .55 }, strahl: 'links', stoss: 1.5, staubAn: 'links', seal: { links: 'wirkt', oben: 'leer', rechts: 'leer' } }],
  ['4 wirkt: Maul zu, Augen aus, Weg liegt still im Nebel', { zu: { links: 1 }, seal: { links: 'wirkt', oben: 'leer', rechts: 'leer' } }],
  ['5 wirkt oben, Gegner nur aus zwei Toren', { zu: { oben: 1 }, seal: { oben: 'wirkt', links: 'leer', rechts: 'leer' } }],
  ['6 Welle vorbei: Maul oeffnet, Siegel fuellen sich', { zu: { rechts: .3 }, staubAn: 'rechts', seal: { oben: 'laedt', links: 'laedt', rechts: 'laedt' } }],
];
const b = await chromium.launch();
try {
  const cells = states.map(([t, o], i) => { const inner = compose(o).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); const x = (i % 2) * 1010, y = Math.floor(i / 2) * 580; return `<svg x="${x}" y="${y + 34}" width="1000" height="540" viewBox="-50 0 1000 540">${inner}</svg><text x="${x + 8}" y="${y + 25}" font-family="sans-serif" font-size="23" font-weight="bold" fill="#fff">${t}</text>`; }).join('');
  const p = await b.newPage({ viewport: { width: 1515, height: 1305 } }); await p.setContent(`<body style="margin:0;background:#1d1420"><svg xmlns="http://www.w3.org/2000/svg" width="1515" height="1305" viewBox="0 0 2020 1740">${cells}</svg></body>`); await p.screenshot({ path: D + 'mechanik.png' });
  // Vergleich Ort
  const jpg = 'data:image/jpeg;base64,' + fs.readFileSync(W + 'alte-welt/orte-ansicht/orakel.jpg').toString('base64');
  const neu = 'data:image/png;base64,' + fs.readFileSync(D + 'vorschau-1280.png').toString('base64');
  await p.setViewportSize({ width: 1812, height: 560 }); await p.setContent(`<body style="margin:0;background:#1d1420;display:flex;gap:12px;font:bold 20px sans-serif;color:#fff"><div><img src="${jpg}" width="804" height="536"><div>Weltkarte: Orakel</div></div><div><img src="${neu}" width="858" height="536"><div>Drei Tore, Runde 2</div></div></body>`); await p.waitForTimeout(200); await p.screenshot({ path: D + 'vergleich-ort.png', clip: { x: 0, y: 0, width: 1674, height: 560 } });
  // Vergleich mit Nachbarkarten
  await shots([{ svg: fs.readFileSync(W + 'karawanenrast/karawanenrast-scene.svg', 'utf8').replace(/<svg[^>]*>/, (m) => { const vb = m.match(/viewBox="([^"]*)"/)[1]; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="1" height="1">`; }), out: D + 'tmp/karawane.png', ...view(1280, 800) }], b);
  const src = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  const vier = [['Karawanenrast', D + 'tmp/karawane.png'], ['Drei Tore (neu)', D + 'vorschau-1280.png'], ['Windkreis', W + 'windkreis/r3/vorschau-1280.png'], ['Orogas klopft', W + 'orogas-klopft/r3/vorschau-1280.png']];
  await p.setViewportSize({ width: 1292, height: 1060 }); await p.setContent(`<body style="margin:0;background:#1d1420;font:bold 18px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:640px 640px;gap:6px 12px">${vier.map(([n, f]) => `<div><img src="${src(f)}" width="640" height="400"><div>${n}</div></div>`).join('')}</div><div style="display:flex;gap:4px;margin-top:10px">${vier.map(([, f]) => `<img src="${src(f)}" width="320" height="200">`).join('')}</div></body>`); await p.waitForTimeout(300); await p.screenshot({ path: D + 'vergleich.png' });
} finally { await b.close(); }
