import {pathTiles,SEATS,TAFEL} from './geo.mjs';
const P=pathTiles().map(k=>k.split(',').map(Number));
const R=+process.argv[2]||3;
let out='';for(let r=0;r<14;r++){for(let c=0;c<20;c++){const k=c+','+r;let v;if(pathTiles().includes(k))v=' ##';else if(TAFEL.some(([a,b])=>a===c&&b===r))v=' TT';else{const n=P.filter(([a,b])=>Math.hypot(a-c,b-r)<=R).length;v=String(n).padStart(3);if(SEATS.some(s=>s[1]===c&&s[2]===r))v=' S'+String(n);}out+=v;}out+='\n';}console.log(pathTiles().length);console.log(out);
