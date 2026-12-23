import fs from 'fs';
import { D, REPO, chromium, inner } from './compose.mjs';
const { parseFigure } = await import(REPO + 'src/svg-figure.js');
const files = ['strasse-der-riesen-scene.svg', ...fs.readdirSync(D + 'figures').map((f) => 'figures/' + f)];
for (const f of files) { const t = fs.readFileSync(D + f, 'utf8'); const P = parseFigure(t); const bad = /NaN|undefined|<g\b|url\(|transform=|<use/.test(t); console.log(f, P.all.length, bad ? 'FEHLER' : 'ok'); }
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const cr = (a, b) => ((Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05)).toFixed(2);
console.log('Kontrast mid/boden', cr('#a3764f', '#d8b45a'), 'earth/boden', cr('#8d6041', '#d8b45a'), 'mid/bodenLL', cr('#a3764f', '#f7df94'));
// Ueberdeckung der Objekte durch die Turm-Probe (Alpha > 128 im Rechteck der Zeichnung)
const boxes = { saeule: [410, 536, 160, 68], hand: [40, 82, 95, 115], treppe: [772, 8, 80, 122], olive: [610, 170, 85, 80], koloss: [396, 0, 146, 284], kolossGesicht: [444, 4, 52, 76], kopf: [50, 280, 125, 128], schild: [650, 332, 80, 80], schwert: [810, 370, 40, 160], lagerFuesse: [372, 248, 200, 36], kelch: [208, 538, 82, 72] };
const b = await chromium.launch(); const p = await b.newPage(); await p.setContent('<body>');
const res = await p.evaluate(async ({ url, boxes }) => { const im = new Image(); im.src = url; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const k = im.width / 1580; return Object.fromEntries(Object.entries(boxes).map(([n, [a, b2, w, h]]) => { const d = x.getImageData((a + 340) * k, (b2 + 10) * k, w * k, h * k).data; let m = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) m++; return [n, Math.round(100 * m / (d.length / 4))]; })); }, { url: 'data:image/png;base64,' + fs.readFileSync(D + 'turm-probe.png').toString('base64'), boxes });
console.log(res); await b.close();
