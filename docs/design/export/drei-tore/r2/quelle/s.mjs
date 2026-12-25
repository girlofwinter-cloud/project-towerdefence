import{pathTiles,SPRING,score}from'./geo.mjs';
for(let r=0;r<14;r++){let l=String(r).padStart(2)+' ';for(let c=0;c<20;c++){const k=c+','+r;l+=SPRING.includes(k)?' QQ':pathTiles.has(k)?' ##':String(score(c,r)).padStart(3)}console.log(l)}
