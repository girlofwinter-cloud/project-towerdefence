// Staerke freier Kacheln (Wegkacheln im Radius 3), freie Plaetze am Weg.
import fs from 'fs';
import { PATH, HINDERNISSE } from './layout.mjs';
const obs = new Set(HINDERNISSE.flatMap((h) => h.kacheln.map((k) => k.join(','))));
const path = [...PATH].map((k) => k.split(',').map(Number)); const out = [];
for (let c = 0; c < 20; c++) for (let r = 0; r < 14; r++) { const k = c + ',' + r; if (PATH.has(k) || obs.has(k)) continue; out.push({ c, r, v: path.filter(([a, b]) => Math.hypot(a - c, b - r) <= 3).length, am: path.some(([a, b]) => Math.abs(a - c) + Math.abs(b - r) === 1) }); }
out.sort((a, b) => b.v - a.v);
export const info = { freie_bauplaetze: out.length, freiAmWeg: out.filter((x) => x.am).length, staerksteFreie: out.slice(0, 5).map((x) => `[${x.c},${x.r}] ${x.v} Wegkacheln`) };
const F = new URL('../hindernisse.json', import.meta.url).pathname; const j = JSON.parse(fs.readFileSync(F));
fs.writeFileSync(F, JSON.stringify({ ...j, ...info, hinweis: 'Alle Kacheln [Spalte, Zeile]. weg.json bleibt; obstacles durch alle ersetzen.' }));
console.log(info);
