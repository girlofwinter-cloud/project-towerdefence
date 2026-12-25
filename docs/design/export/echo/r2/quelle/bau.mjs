const WL=[[9,-1],[9,2],[3,2],[3,6],[7,6],[7,9],[2,9],[2,12],[8,12]];
export const path=(()=>{const s=new Set();for(let i=1;i<WL.length;i++){let [c,r]=WL[i-1];const [c1,r1]=WL[i];for(;;){if(r>=0){s.add(c+','+r);s.add((19-c)+','+r);}if(c===c1&&r===r1)break;c+=Math.sign(c1-c);r+=Math.sign(r1-r);}}return [...s].map(k=>k.split(',').map(Number));})();
export const isPath=(c,r)=>path.some(([a,b])=>a===c&&b===r);
export const score=(c,r,R=3)=>path.filter(([a,b])=>Math.hypot(a-c,b-r)<=R).length;
