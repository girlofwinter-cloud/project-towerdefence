import { pruefe, staerke } from './hindernisse.mjs';
const i = pruefe(); console.log(i.hindernisse, i.weg, i.frei, i.bad);
const s = staerke(); console.log('top', s.slice(0, 40).map((x) => `${x.c},${x.r}:${x.v}${x.zu ? 'X' : ''}`).join(' '));
console.log('top frei', s.filter((x) => !x.zu).slice(0, 25).map((x) => `${x.c},${x.r}:${x.v}`).join(' '), 'am Weg frei', s.filter((x) => x.am && !x.zu).length);
for (let r = 0; r < 14; r++) { let l = ''; for (let c = 0; c < 20; c++) { const x = s.find((q) => q.c === c && q.r === r); l += !x ? ' ##' : x.zu ? ' XX' : String(x.v).padStart(3); } console.log(String(r).padStart(2), l); }
