// Vergleich, Akteur-Daten, Figuren, Pruefung je Karte: node abschluss.mjs <id>  (aus dem Kartenordner quelle/)
import fs from 'fs';
const id = process.argv[2], D = new URL('../../', import.meta.url).pathname;
const { A, FIG } = await import('../dorf.mjs');
const { pose } = await import('./gemein.mjs');
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const { parseFigure } = await import('/private/tmp/claude-501/s/470520097575/scratchpad/bau7/src/svg-figure.js');
let err = 0;
for (const n of new Set(A.map((a) => a.fig))) { const b = FIG[n]; if (!b) { console.log('fehlt', n); err++; continue; } const k = (b.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length; if (parseFigure(b).all.length !== k || /NaN|undefined/.test(b)) err++; fs.writeFileSync(D + `figures/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 -100 320 200" overflow="visible">\n${b}\n</svg>\n`); }
for (const a of A) for (const t of [0, 1, 30]) if (!Object.values(pose(a, t)).every(Number.isFinite)) err++;
for (const f of [`${id}-positions.json`]) { const j = JSON.parse(fs.readFileSync(D + f)); j.leben = A; fs.writeFileSync(D + f, JSON.stringify(j)); }
const mo = JSON.parse(fs.readFileSync(D + `${id}-motion.json`)); mo.leben = { akteure: A.length, rueckzug: 'hide: true blendet in 1,2 s aus, solange eine Welle laeuft', pose: 'quelle/volk/gemein.mjs' }; fs.writeFileSync(D + `${id}-motion.json`, JSON.stringify(mo, null, 1));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1928, height: 640 } });
const img = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
await p.setContent(`<body style="margin:0;background:#2b1a10;font:700 22px system-ui;color:#fff6e0;display:flex;gap:8px"><div>Bisher<br><img width="960" src="${img(`/private/tmp/claude-501/s/470520097575/scratchpad/bau7/docs/design/export/${id}/r2/vorschau-1280.png`)}"></div><div>Neu, mit Quellenvolk<br><img width="960" src="${img(D + 'vorschau-1280.png')}"></div></body>`);
await p.screenshot({ path: D + 'vergleich.png' }); await b.close();
fs.writeFileSync(D + `vorlagen/Karte-${id}-r3.md`, `# Karte ${id} (Orakel, Quellenvolk)
Nur Optik; Weg, Hindernis-Kacheln, Mechanik, Zustaende wie export/${id}/r2. Muster: drei-tore-r4.
Dateien: ${id}-scene.svg, ${id}-motion.json, ${id}-positions.json (Feld leben), figures/, quelle/.
Akteure: ${A.length}, davon ${A.filter((a) => a.hide).length} mit hide (ziehen sich waehrend der Welle zurueck, 1,2 s Ueberblenden; pose(a,t,welle)).
Format und Zeichnen wie drei-tore (figureSet; sx = s*sx, sy = s*sy, rot in Radiant). pose(): quelle/volk/gemein.mjs (identisch zu drei-tore-r4/quelle/leben.mjs).
Dateien im Spiel: src/scenes/${id}-scene.js, src/painted-${id}.js. Tests: Figuren ohne Verlust, pose() endlich.
Abnahme: vorschau-1280/844.png, gegner-probe.png (volles Feld).
`);
console.log(id, 'Akteure', A.length, 'hide', A.filter((a) => a.hide).length, 'Figuren', new Set(A.map((a) => a.fig)).size, 'Fehler', err);
