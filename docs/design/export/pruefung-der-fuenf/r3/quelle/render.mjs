import fs from 'fs';
import { compose, shots, view, chromium, D, at, fig, inner } from './compose.mjs';
const W = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/docs/design/export/';
const F = JSON.parse(fs.readFileSync(D + 'figures/fx-positions.json'));
const NAMES = ['anemor', 'pyrrheus', 'chionea', 'selandra', 'brontar'];
const all = (st) => Object.fromEntries(NAMES.map((n) => [n, st]));
const L = (list) => list.map(([f, x, y, sc]) => at(f, x, y, sc)).join('');
const b = await chromium.launch();
await shots([[1280, 800], [1920, 1080], [2560, 1440], [844, 390]].map(([w, h]) => ({ svg: compose({}), out: D + `vorschau-${w}.png`, ...view(w, h) })), b);
// Mechanik: 1 alle pruefen, 2 Lichtbahn (Anemor wird Freund), 3 Hilfen, 4 alle Freunde
const sm = { anemor: 'freund', pyrrheus: 'prueft', chionea: 'stein', selandra: 'stein', brontar: 'stein' };
const v = view(800, 500);
const panels = [
  compose({ states: all('prueft') }),
  compose({ states: { ...sm, pyrrheus: 'freund' }, over: L(F.bahn.pyrrheus) + L(F.bahn.anemor.filter((_, i) => i % 2)) }),
  compose({ states: all('freund'), over: L(F.hilfe.anemor) + L(F.hilfe.pyrrheus) + L(F.hilfe.chionea) + L(F.hilfe.selandra) + L(F.hilfe.brontar) }),
  compose({ states: all('freund'), over: at('fx-torlicht', 550, 108, 1) + NAMES.map((n) => L(F.bahn[n])).join('') }),
];
const files = panels.map((svg, i) => ({ svg, out: D + `shots/m${i}.png`, ...v }));
await shots(files, b);
const uri = (f) => 'data:image/' + (f.endsWith('jpg') ? 'jpeg' : 'png') + ';base64,' + fs.readFileSync(f).toString('base64');
const p = await b.newPage({ viewport: { width: 1600, height: 1072 } });
const cap = ['1  Pruefung: jeder Gott erwacht, sein Wetter liegt um ihn', '2  Ein Gott gibt nach: Lichtbahn zum Stuhl und zum Tempelsiegel', '3  Hilfe wirkt (alle fuenf zugleich gezeigt, im Spiel einzeln)', '4  Grosser Moment: der fuenfte Freund, das Lichttor oeffnet sich'];
const label = 'font:700 17px system-ui;color:#2b1a10;padding:5px 8px';
await p.setContent(`<body style="margin:0;background:#f6e8cd;display:grid;grid-template-columns:800px 800px">${files.map((f, i) => `<div><img src="${uri(f.out)}" width="800" style="display:block"><div style="${label}">${cap[i]}</div></div>`).join('')}</body>`);
await p.screenshot({ path: D + 'mechanik.png', fullPage: true });
// Vergleich mit dem Ort
await p.setViewportSize({ width: 1600, height: 535 });
await p.setContent(`<body style="margin:0;background:#f6e8cd;display:flex;gap:8px;padding:6px">${[[W + 'alte-welt/orte-ansicht/goetterberg.jpg', 'Weltkarte: Goetterberg', 750], [D + 'vorschau-1280.png', 'Die Pruefung der Fuenf (Runde 3)', 820]].map(([f, t, w]) => `<div style="width:${w}px"><img src="${uri(f)}" style="width:${w}px;height:500px;object-fit:cover"><div style="${label}">${t}</div></div>`).join('')}</body>`);
await p.screenshot({ path: D + 'vergleich-ort.png' });
// Vergleich mit den Vorbildern, gleich gerendert aus den Szenen
await shots([{ svg: fs.readFileSync(W + 'karawanenrast/karawanenrast-scene.svg', 'utf8'), out: D + 'shots/kara.png', ...view(1280, 800) }], b);
const fern = [['Karawanenrast', D + 'shots/kara.png'], ['Die Pruefung der Fuenf (R3)', D + 'vorschau-1280.png'], ['Der Windkreis (R3)', W + 'windkreis/r3/vorschau-1280.png'], ['Orogas klopft (R3)', W + 'orogas-klopft/r3/vorschau-1280.png']].filter(([, f]) => fs.existsSync(f));
await p.setViewportSize({ width: 1600, height: 800 });
await p.setContent(`<body style="margin:0;background:#f6e8cd;padding:6px"><div style="display:grid;grid-template-columns:repeat(4,394px);gap:5px">${fern.map(([t, f]) => `<div><img src="${uri(f)}" width="394"><div style="${label}">${t}</div></div>`).join('')}</div><div style="display:flex;gap:6px;margin-top:10px">${fern.map(([, f]) => `<img src="${uri(f)}" width="200">`).join('')}</div></body>`);
await p.screenshot({ path: D + 'vergleich.png', fullPage: true });
console.log(fern.length); await b.close();
{
  const b2 = await chromium.launch(); const p2 = await b2.newPage({ viewport: { width: 1950, height: 450 } });
  const S = '/private/tmp/claude-501/s/470520097575/scratchpad/designs/';
  const u = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  await p2.setContent(`<body style="margin:0;background:#f6e8cd;display:flex;gap:9px;padding:6px">${[['Runde 1', W + 'pruefung-der-fuenf/vorschau-1280.png'], ['Runde 2', S + 'pruefung-der-fuenf-r2/vorschau-1280.png'], ['Runde 3', D + 'vorschau-1280.png']].map(([t, f]) => `<div><img src="${u(f)}" width="640" style="display:block"><div style="font:700 18px system-ui;color:#2b1a10;padding:6px">${t}</div></div>`).join('')}</body>`);
  await p2.screenshot({ path: D + 'vergleich-runden.png' }); await b2.close();
}
