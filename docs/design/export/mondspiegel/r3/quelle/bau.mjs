// Hindernis-Analyse: welche freien Kacheln treffen wie viel Weg
import fs from 'fs';
const w = JSON.parse(fs.readFileSync(new URL('../../../bau7/docs/design/export/mondspiegel/weg.json', import.meta.url)));
export const WP = w.waypoints;
export const path = (() => { const a = []; for (let i = 1; i < WP.length; i++) { let [c, r] = WP[i - 1]; const [c1, r1] = WP[i], dc = Math.sign(c1 - c), dr = Math.sign(r1 - r); while (c !== c1 || r !== r1) { if (c >= 0 && !a.some(p => p[0] === c && p[1] === r)) a.push([c, r]); c += dc; r += dr; } } a.push(WP.at(-1)); return a; })();
export const isPath = (c, r) => path.some(p => p[0] === c && p[1] === r);
export const score = (c, r, R = 2.5) => path.filter(([a, b]) => Math.hypot(a - c, b - r) <= R).length;
if (process.argv[1].endsWith('bau.mjs')) { console.log('Weg', path.length); for (let r = 0; r < 14; r++) console.log(String(r).padStart(2), Array.from({ length: 20 }, (_, c) => isPath(c, r) ? ' ##' : String(score(c, r)).padStart(3)).join('')); }
