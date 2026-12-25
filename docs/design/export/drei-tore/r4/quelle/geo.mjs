export const WP={links:[[-1,2],[3,2],[3,6],[10,6],[10,8],[4,8],[4,12],[15,12],[15,9],[13,9]],
 oben:[[10,-1],[10,1],[7,1],[7,4],[10,4],[10,6],[10,8],[4,8],[4,12],[15,12],[15,9],[13,9]],
 rechts:[[20,2],[16,2],[16,6],[10,6],[10,8],[4,8],[4,12],[15,12],[15,9],[13,9]]};
export const pathTiles=(()=>{const s=new Set();for(const w of Object.values(WP))for(let i=1;i<w.length;i++){let[c,r]=w[i-1];const[c1,r1]=w[i];for(;;){if(c>=0&&c<20&&r>=0&&r<14)s.add(c+','+r);if(c===c1&&r===r1)break;c+=Math.sign(c1-c);r+=Math.sign(r1-r);}}return s;})();
export const SPRING=['11,9','12,9','11,10','12,10'];
export const score=(c,r)=>[...pathTiles].reduce((a,k)=>{const[x,y]=k.split(',').map(Number);return a+(Math.hypot(x-c,y-r)<=2.6?1:0)},0);
