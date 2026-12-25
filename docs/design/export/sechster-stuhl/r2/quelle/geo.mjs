export const WP=[[-1,3],[16,3],[16,11],[3,11],[3,7],[5,7]];
export const pathTiles=()=>{const s=[];for(let i=1;i<WP.length;i++){let[c,r]=WP[i-1];const[c1,r1]=WP[i];const dc=Math.sign(c1-c),dr=Math.sign(r1-r);for(;;){if(c>=0&&!s.includes(c+','+r))s.push(c+','+r);if(c===c1&&r===r1)break;c+=dc;r+=dr;}}return s;};
export const SEATS=[['anemor',7,5],['pyrrheus',10,5],['chionea',13,5],['selandra',7,9],['brontar',10,9],['orogas',13,9]];
export const TAFEL=[];for(let r=6;r<=8;r++)for(let c=6;c<=13;c++)TAFEL.push([c,r]);
const box=(c0,c1,r0,r1)=>{const o=[];for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)o.push([c,r]);return o;};
export const HIN=[
 {name:'Goettertafel',kacheln:TAFEL},
 {name:'Tempel mit Freitreppe',kacheln:[...box(6,13,0,1),...box(8,11,2,2)]},
 {name:'Saeulentor am Eingang',kacheln:box(0,5,2,2)},
 {name:'Olivenhain mit Trockenmauer',kacheln:[...box(0,5,4,4),...box(3,4,5,5)]},
 {name:'Riesenkrater',kacheln:box(14,15,4,5)},
 {name:'Sternenwarte',kacheln:box(4,5,9,10)},
 {name:'Amphorenlager des Mundschenks',kacheln:box(14,15,9,10)},
 {name:'Feuerschalen am Tafelkopf',kacheln:[[5,6],[5,8]]},
 {name:'Gestuerzte Riesensaeule',kacheln:box(1,2,8,9)},
 {name:'Treppe in die Wolken',kacheln:box(7,10,12,13)},
 {name:'Saeulenstumpf und Kruege',kacheln:box(13,14,12,12)},
 {name:'Reiselager',kacheln:box(0,1,12,13)},
 {name:'Felsnadel Nordost',kacheln:box(18,19,0,1)},
];
export function pruefe(){const p=new Set(pathTiles()),seen=new Set(),bad=[];for(const h of HIN)for(const k of h.kacheln){const s=k.join(',');if(seen.has(s))bad.push('doppelt '+s);if(p.has(s))bad.push('Weg '+s);seen.add(s);}for(const [n,c,r] of SEATS)if(seen.has(c+','+r))bad.push('Stuhl '+n);return{bad,hin:seen,n:seen.size,weg:p.size,frei:280-seen.size-p.size};}
