import {pathTiles,pruefe,SEATS} from './geo.mjs';
const P=pathTiles().map(k=>k.split(',').map(Number));const i=pruefe();
const free=[];for(let r=0;r<14;r++)for(let c=0;c<20;c++){const k=c+','+r;if(pathTiles().includes(k)||i.hin.has(k))continue;const n=P.filter(([a,b])=>Math.hypot(a-c,b-r)<=3).length;const adj=P.some(([a,b])=>Math.abs(a-c)<=1&&Math.abs(b-r)<=1);free.push({k,n,adj,seat:SEATS.find(s=>s[1]===c&&s[2]===r)?.[0]});}
const PT=pathTiles();const first=PT.slice(0,6);const nb=first.map(k=>{const[c,r]=k.split(',').map(Number);return[[c,r-1],[c,r+1]].filter(([a,b])=>free.some(f=>f.k===a+','+b)).length});
console.log(i.bad,'gesperrt',i.n,'frei',free.length,'direkt am Weg',free.filter(f=>f.adj).length,'erste6',nb.join());console.log(free.sort((a,b)=>b.n-a.n).slice(0,9).map(f=>f.k+':'+f.n+(f.seat?' '+f.seat:'')).join(' | '));
