// Originalpfade des schlafenden Felsgesichts aus assets/welten/alte-welt/insel-grund.svg (Elementnummern in Dokumentreihenfolge)
import fs from 'fs';
import { chromium } from './render.mjs';
const src = fs.readFileSync('/private/tmp/claude-501/s/470520097575/scratchpad/wt/assets/welten/alte-welt/insel-grund.svg', 'utf8');
const els = src.match(/<(path|ellipse|circle|rect|polygon|line|polyline)\b[^>]*?\/?>/g);
fs.writeFileSync('face-orig.json', JSON.stringify({ n: els.length, els: els.slice(1085, 1180) }));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1360, height: 800 } });
const show = async (a, z, name) => { await p.setContent(`<body style="margin:0;background:#c4dbd2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="420 280 420 220" width="1360" height="712">${els.slice(a, z).join('')}</svg></body>`); await p.screenshot({ path: '../shots/' + name }); };
await show(1092, 1180, 'face.png');
await b.close();
for (const i of [1092, 1093, 1094, 1095, 1096, 1097, 1173, 1174]) console.log(i, els[i]);
