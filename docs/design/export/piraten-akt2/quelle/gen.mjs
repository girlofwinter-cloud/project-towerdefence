// Generator Pirateninseln Akt II "Die Nacht der Entführung"
import fs from 'fs';
import {R, parseFigure} from './lib.mjs';
const {boxOf} = await import(R+'/src/svg-figure.js');
const { MAPS } = await import(R+'/src/config.js');
const EX = R+'/docs/design/export/';
const OUT = './out/';
const INK='#2b1a10', GINK='#10243a';
let seed=333; const rnd=()=>((seed=(seed*16807)%2147483647)/2147483647);
const rr=(a,b)=>a+(b-a)*rnd();
const f=(n)=>Math.round(n*10)/10;
const P=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
const st=(c,w,extra='')=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}`;
const C=(x,y,r,fill,extra='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" ${extra}/>`;
const E=(x,y,rx,ry,fill,extra='')=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" ${extra}/>`;
const Re=(x,y,w,h,fill,extra='',rx=0)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${rx?` rx="${rx}"`:''} fill="${fill}" ${extra}/>`;

// ---------- Nachtfärbung für wiederverwendete Teile ----------
function toHsl(h){const n=parseInt(h.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;
  let hu=0,s=0; if(d){s=d/(1-Math.abs(2*l-1)); hu=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4; hu*=60; if(hu<0)hu+=360;} return [hu,s,l];}
function toHex(h,s,l){const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2; const [r,g,b]=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];
  return '#'+[r,g,b].map(v=>Math.round((v+m)*255).toString(16).padStart(2,'0')).join('');}
const KEEP=new Set([INK,GINK]);
function night(col){ const c=col.toLowerCase(); if(KEEP.has(c))return c; if(c.length!==7)return c;
  if(c==='#ffd45a'||c==='#ffd36a') return '#6fe8b4';
  let [h,s,l]=toHsl(c);
  if(l>0.82) return toHex(226,0.28,0.62+(l-0.82)*0.6);
  // Warmes (Holz, Rot, Gold) kalt ziehen: Richtung 260, Grün Richtung 180
  if(h<70||h>320){ h=265; s*=0.22; l=l*0.62+0.03; } else { h=h*0.35+195*0.65; s*=0.38; l=l*0.52+0.03; }
  return toHex(h,s,Math.max(0.05,l)); }
const nightSvg=(s)=>s.replace(/#[0-9a-fA-F]{6}\b/g,night);

// ---------- Geometrie ----------
const T=40, M=50;
const cx=(c)=>M+T*c+T/2, cy=(r)=>M+T*r+T/2;
function smoothClosed(pts){ // quadratisch durch Kantenmitten
  const n=pts.length; let d=`M${f((pts[n-1][0]+pts[0][0])/2)} ${f((pts[n-1][1]+pts[0][1])/2)}`;
  for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n]; d+=`Q${f(a[0])} ${f(a[1])} ${f((a[0]+b[0])/2)} ${f((a[1]+b[1])/2)}`;} return d+'Z';}
function outline(cells){ // Randschleife einer Kachelmenge (Rasterkoordinaten)
  const S=new Set(cells.map(String)), E2=new Map();
  for(const [c,r] of cells){ const add=(a,b)=>E2.set(a.join(','),b);
    if(!S.has([c,r-1]+''))add([c,r],[c+1,r]); if(!S.has([c+1,r]+''))add([c+1,r],[c+1,r+1]);
    if(!S.has([c,r+1]+''))add([c+1,r+1],[c,r+1]); if(!S.has([c-1,r]+''))add([c,r+1],[c,r]); }
  const start=E2.keys().next().value; let k=start; const loop=[];
  do{ const b=E2.get(k); loop.push(k.split(',').map(Number)); k=b.join(','); }while(k!==start && loop.length<999);
  return loop; }
function islandPts(cells, grow, wob){
  const L=outline(cells), n=L.length, pts=[];
  for(let i=0;i<n;i++){ const a=L[i], b=L[(i+1)%n], p=L[(i-1+n)%n];
    const A=[M+T*a[0],M+T*a[1]], B=[M+T*b[0],M+T*b[1]];
    const dx=Math.sign(b[0]-a[0]), dy=Math.sign(b[1]-a[1]);
    for(let s=0;s<4;s++){ const t=s/4; pts.push([A[0]+(B[0]-A[0])*t, A[1]+(B[1]-A[1])*t, dy, -dx]); } } // Außennormale (Uhrzeigersinn)
  // Ecken: Normale mitteln, Punkte glätten
  let q=pts.map((p,i)=>{const prev=pts[(i-1+pts.length)%pts.length]; let nx=(p[2]+prev[2])/2, ny=(p[3]+prev[3])/2; return [p[0]+nx*grow,p[1]+ny*grow,nx,ny];});
  q=q.map((p,i)=>{const a=q[(i-1+q.length)%q.length], b=q[(i+1)%q.length]; return [p[0]*0.6+(a[0]+b[0])*0.2, p[1]*0.6+(a[1]+b[1])*0.2, p[2], p[3]];});
  return q.map((p)=>{const w=rr(-wob,wob); return [p[0]+p[2]*w, p[1]+p[3]*w];});
}
const extend=(cells,extra)=>{const S=new Map(cells.map(c=>[String(c),c])); for(const c of extra)S.set(String(c),c); return [...S.values()];};
const rect=(c0,c1,r0,r1)=>{const o=[];for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)o.push([c,r]);return o;};
const [west,mid,east]=MAPS.pirates.islands;
const ISL=[west, extend(mid,[...rect(9,11,14,16),...rect(8,12,15,16)]),
  extend(east,[...rect(20,26,1,16),...rect(22,26,-3,0),...rect(17,19,14,16),...rect(19,21,0,0)])];

// ---------- Weg wie Küstenwache ----------
const WP=MAPS.pirates.waypoints.map(([c,r])=>[cx(c),cy(r)]);
WP[0]=[cx(0)-4,cy(3)]; WP[WP.length-1]=[1150,cy(3)];
function centerline(wp,rad=22){ const pts=[wp[0]];
  for(let i=1;i<wp.length-1;i++){const a=wp[i-1],b=wp[i],c=wp[i+1];
    const u=[Math.sign(a[0]-b[0]),Math.sign(a[1]-b[1])], v=[Math.sign(c[0]-b[0]),Math.sign(c[1]-b[1])];
    const s=[b[0]+u[0]*rad,b[1]+u[1]*rad], e=[b[0]+v[0]*rad,b[1]+v[1]*rad]; pts.push(s);
    for(let k=1;k<6;k++){const t=k/6; pts.push([(1-t)**2*s[0]+2*t*(1-t)*b[0]+t*t*e[0],(1-t)**2*s[1]+2*t*(1-t)*b[1]+t*t*e[1]]);} pts.push(e);}
  pts.push(wp[wp.length-1]);
  const out=[]; for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(d/6));
    for(let k=0;k<n;k++)out.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);} out.push(pts.at(-1)); return out; }
const CL=centerline(WP);
const normals=CL.map((p,i)=>{const a=CL[Math.max(0,i-1)],b=CL[Math.min(CL.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return [-dy/l,dx/l];});
function bandPath(half,wob){ let w=0; const L=[],Rr=[];
  CL.forEach((p,i)=>{ if(i%3===0)w=rr(-wob,wob); const [nx,ny]=normals[i]; const wl=half+w*0.8+rr(-0.4,0.4), wr=half-w*0.6+rr(-0.4,0.4);
    L.push([p[0]+nx*wl,p[1]+ny*wl]); Rr.push([p[0]-nx*wr,p[1]-ny*wr]); });
  const all=[...L,...Rr.reverse()]; return 'M'+all.map(p=>`${f(p[0])} ${f(p[1])}`).join('L')+'Z'; }

// ---------- Farben ----------
const COL={ foam:'#cbd2ff', shallow:'#2c3270', rim:'#3a4256', land:'#1e2a34', mott:'#2a3846', mott2:'#17222c', tuft:'#0e1620',
  shade:'#151b22', pathEdge:'#3a3428', path:'#6d6654', pathLight:'#827c66', pathDash:'#453b2c', stone:'#39362c', stoneLit:'#9a9c88',
  wood:'#6d5a54', wood2:'#57474a', rail:'#453844', post:'#35293a', gold:'#f2c14e', gold2:'#ffe27a', ghost:'#7dffc0', ghost2:'#9ff5d0', violet:'#8f7ad0' };

const S=[];
S.push(Re(-190,-10,1280,680,'url(#pirate-ghost-sea)'));
// Mond hinter der Nachtfähre (blass, kalt)
const MX=424, MY=108;
S.push(C(MX,MY,92,'#b9b4ee','opacity="0.06"'), C(MX,MY,76,'#c9c6f4','opacity="0.09"'));
S.push(C(MX,MY,62,'#d3d2ee',st(GINK,3.2)));
S.push(P(`M${MX} ${MY-62}A62 62 0 0 1 ${MX+62} ${MY}A62 62 0 0 1 ${MX} ${MY+62}A48 48 0 0 0 ${MX} ${MY-62}Z`,'#b3b0da'));
for(const [x,y,r] of [[-28,-20,11],[-12,26,7],[18,-34,6],[30,14,9],[-40,14,5]]) S.push(C(MX+x,MY+y,r,'#aaa8d4',st(GINK,1.2,'opacity="0.8"')));
// Mondspur im Wasser
for(let i=0;i<9;i++){ const y=188+i*20, w=rr(30,70); S.push(Re(MX-w/2+rr(-18,8)-18,y,w,3,'#c9c6f4',`opacity="${f(0.42-i*0.04)}"`,1.5)); }
// Wellenstriche
for(let i=0;i<120;i++){ const x=rr(-180,1080), y=rr(0,660), w=rr(7,15); S.push(P(`M${f(x)} ${f(y)}Q${f(x+w/2)} ${f(y-3.5)} ${f(x+w)} ${f(y)}`,'none',st(COL.violet,1.6,`opacity="${f(rr(0.18,0.4))}"`))); }
// ---------- Küsten ----------
const outer=ISL.map(c=>smoothClosed(islandPts(c,5,2.6)));
const inner=ISL.map(c=>smoothClosed(islandPts(c,-2.5,1.8)));
for(const d of outer) S.push(P(d,COL.shallow,st(COL.foam,21,'stroke-dasharray="8.8 7.2" opacity="0.8"')));
for(const d of outer) S.push(P(d,'none',`stroke="${COL.shallow}" stroke-width="15.5" stroke-linejoin="round"`));
for(const d of outer) S.push(P(d,COL.rim,st(INK,3.4)));
for(const d of inner) S.push(P(d,COL.land,st(INK,2)));
const inIsl=(x,y,m=8)=>ISL.some(cells=>{const s=new Set(cells.map(String)); return [[-m,0],[m,0],[0,-m],[0,m]].every(([a,b])=>s.has([Math.floor((x+a-M)/T),Math.floor((y+b-M)/T)]+''));});
const nearPath=(x,y,m)=>CL.some(p=>Math.abs(p[0]-x)<m&&Math.abs(p[1]-y)<m);
// Flecken, Büschel
let n=0; while(n<70){const x=rr(60,1080),y=rr(40,660); if(!inIsl(x,y,30))continue; n++; S.push(E(x,y,rr(18,38),rr(9,18),rnd()<0.6?COL.mott:COL.mott2,'opacity="0.5"'));}
n=0; while(n<230){const x=rr(60,1080),y=rr(20,660); if(!inIsl(x,y,7)||nearPath(x,y,23))continue; n++;
  S.push(P(`M${f(x-4)} ${f(y)}L${f(x-5.5)} ${f(y-5)}M${f(x)} ${f(y)}L${f(x)} ${f(y-7)}M${f(x+4)} ${f(y)}L${f(x+5.5)} ${f(y-5)}`,'none',st(COL.tuft,1.8)));}
n=0; while(n<60){const x=rr(60,1080),y=rr(20,660); if(!inIsl(x,y,7)||nearPath(x,y,23))continue; n++; S.push(C(x,y,rr(0.9,1.8),'#7e8aa6','opacity="0.55"'));}
// ---------- Weg ----------
S.push(P(bandPath(19.5,1.6),COL.shade,'opacity="0.75"'));
S.push(P(bandPath(16.6,1.7),COL.path,st(INK,3)));
S.push(P(bandPath(13.4,1.5),'none',st(COL.pathEdge,2.2,'opacity="0.55"')));
for(let i=4;i<CL.length-6;i+=rnd()<0.5?5:8){ const len=2+Math.floor(rnd()*3), o=rr(-5,5); const pts=CL.slice(i,i+len).map((p,j)=>[p[0]+normals[i+j][0]*o,p[1]+normals[i+j][1]*o]);
  if(pts.length>1) S.push(P('M'+pts.map(p=>`${f(p[0])} ${f(p[1])}`).join('L'),'none',st(COL.pathLight,f(rr(8,12)),'opacity="0.55"')));}
for(let i=3;i<CL.length-5;i+=7){ const side=rnd()<0.5?-1:1, o=side*rr(8,11); const pts=CL.slice(i,i+3).map((p,j)=>[p[0]+normals[i+j][0]*o,p[1]+normals[i+j][1]*o]);
  S.push(P('M'+pts.map(p=>`${f(p[0])} ${f(p[1])}`).join('L'),'none',st(COL.pathDash,f(rr(1.7,2.5)),'opacity="0.5"')));}
for(let i=2;i<CL.length;i+=6){ const o=rr(-10,10), x=CL[i][0]+normals[i][0]*o+rr(-3,3), y=CL[i][1]+normals[i][1]*o, r=rr(0.9,2.4);
  S.push(E(x,y,r*1.3,r,rnd()<0.6?COL.stone:COL.stoneLit,'opacity="0.75"')); }
// ---------- Stege wie Küstenwache (quer liegende Bohlen, Pfosten mit Kappen) ----------
function steg(x0,x1,ym){ const y0=ym-21, y1=ym+21, o=[];
  o.push(E((x0+x1)/2,y1+5,(x1-x0)/2+6,7,'#05071a','opacity="0.45"'));
  o.push(Re(x0,y0,x1-x0,y1-y0,COL.wood,st(INK,3.2),3));
  for(let x=x0+9;x<x1-3;x+=10){ o.push(P(`M${f(x+rr(-0.8,0.8))} ${y0+2}L${f(x+rr(-0.8,0.8))} ${y1-2}`,'none',st(INK,1.6,'opacity="0.75"')));
    o.push(P(`M${f(x+3)} ${y0+5}L${f(x+3)} ${f(y0+rr(10,22))}`,'none',st('#8b7a78',1.4,'opacity="0.7"'))); }
  for(const y of [y0-1.5,y1-3.5]) o.push(Re(x0-2,y,x1-x0+4,5,COL.rail,st(INK,2),2));
  for(const x of [x0-1,x1+1]) for(const y of [y0+1,y1-1]){ o.push(Re(x-4.5,y-10,9,13,COL.post,st(INK,2.4),3), Re(x-4.5,y-10,9,4,'#8d80a8',st(INK,1.4),2)); }
  return o; }
S.push(...steg(46,100,cy(3)), ...steg(324,416,cy(10)), ...steg(566,614,cy(7)));

// ---------- wiederverwendet: Pirateninseln-Teile in Nachtfarben ----------
const SRC=(await import(R+'/src/scenes/pirates-scene.js')).PIRATES_SCENE.split('\n').filter(l=>/^<(path|rect|circle|ellipse|line)/.test(l));
const boxed=SRC.filter(l=>!(/fill="none"/.test(l)&&/#e8fbff/i.test(l))).map(l=>{const e=parseFigure(l).all; return e.length?{l,b:boxOf(e)}:null;}).filter(Boolean);
const pick=(fn)=>boxed.filter(({b})=>fn(b,b[2]-b[0],b[3]-b[1])).map(o=>nightSvg(o.l));
const lit=(s)=>s.replace(/#[0-9a-fA-F]{6}\b/g,(c)=>{if(KEEP.has(c.toLowerCase()))return c; const [h,sa,l]=toHsl(c); return toHex(h,sa,Math.min(0.85,l*1.45+0.04));});
const pickLit=(fn)=>pick(fn).map(lit);
// Schiff "Die Möwe" (Start links) als Geisterfassung
const shipEls=boxed.filter(({b},i)=>b[0]>=-175&&b[2]<=36&&b[1]>=24&&b[3]<=283&&(b[2]-b[0])<215).map(o=>nightSvg(o.l));
const ship=[...shipEls];
ship.push(E(-98,100,7,10,'#15102a',st(GINK,1.6)), P('M-52 122L-44 134L-38 126L-34 144L-50 150L-56 136Z','#15102a',st(GINK,1.6)), E(-38,82,5,6,'#15102a',st(GINK,1.6)),
  P('M-140 222L-128 236L-134 250','none',st(GINK,3)), P('M-20 220L-10 238L-18 252','none',st(GINK,3)),
  C(-148,182.8,3.2,COL.ghost), C(-127.6,182.8,3.2,COL.ghost));
// Hindernisse der Akt-I-Karte (gleiche Kacheln): tote Palmen und Felsen
const obstEls=[];
for(const [c,r] of MAPS.pirates.obstacles){ const x=M+T*c, y=M+T*r;
  obstEls.push(...pickLit((b,w,h)=>b[0]>=x-14&&b[2]<=x+54&&b[1]>=y-40&&b[3]<=y+44&&w<50&&h<70)); }
// Rand rechts und unten: Palmen, Zelt, Kompass, Büsche, Truhe
const rimEls=pick((b,w,h)=>((b[0]>=852&&w<130&&h<130&&!(b[0]>=920&&b[1]>=455&&b[3]<=580&&b[2]<=1052)) || (b[1]>=600&&w<60&&h<50)));
const goalEls=pick((b,w,h)=>b[0]>=806&&b[2]<=900&&b[1]>=140&&b[3]<=232&&w<90&&h<80);
S.push(...ship);
S.push(...obstEls, ...rimEls, ...goalEls.filter(l=>!rimEls.includes(l)));

// "Der leere Haken": Alvas Laternenpfahl ohne Licht, mit ihrem grünen Schal
S.push(E(876,128,15,5,'#05071a','opacity="0.45"'),
  P('M872 128C872 104 871 84 874 64L881 64C879 86 879 106 880 128Z','#4a4058',st(INK,2.8)),
  P('M877 66C880 56 896 55 899 68','none',st(INK,6)), P('M877 66C880 56 896 55 899 68','none',st('#8d80a8',2.4)),
  P('M899 68L899 76','none',st(INK,2.4)), P('M895 76Q899 74 903 76Q904 81 899 82Q895 82 895 79','none',st(INK,2.4)),
  P('M874 92Q862 96 856 108Q852 118 858 126Q860 118 864 112Q868 122 866 130Q874 122 874 108Q877 102 880 100Z','#2f7a62',st(INK,2.4)),
  P('M871 94L881 93L881 101L871 102Z','#3f9478',st(INK,2)), P('M858 116L863 108','none',st('#f2c14e',1.6)));
// Alvas Laterne hängt am Haken (flach nach assets/sprecher/alva-laterne.svg): Bügel, Messingdach, grünes Glas, Restflamme, Boden
S.push(C(899,97,19,'#ffd395','opacity="0.12"'), C(899,97,12,'#ffd395','opacity="0.18"'),
  P('M893 87Q891 76 899 76Q907 76 905 87','none',st(INK,3.6)), P('M893 87Q891 76 899 76Q907 76 905 87','none',st('#c49354',1.6)),
  P('M891 91L907 91L906 106Q899 109 892 106Z','#3e6661',st(INK,2.2)),
  E(899,100,5,6,'#f8b86c','opacity="0.6"'), P('M899 95Q903 100 901 103Q897 104 897 100Z','#ffe27a',''),
  P('M888 92Q890 87 895 86Q899 83 903 86Q908 87 910 92Q899 95 888 92Z','#c49354',st(INK,2)),
  P('M889 106Q899 110 909 106L908 110Q899 114 890 110Z','#a96b40',st(INK,2)));
// "Alvas Haarblume" liegt am Ufer der Westinsel (verloren beim Fortgehen)
S.push(...[0,1,2,3,4].map(i=>{const a=i*Math.PI*2/5; return E(316+Math.cos(a)*4.4,352+Math.sin(a)*4.4,3.4,3.4,COL.gold,st(INK,1.2));}), C(316,352,2.4,'#2f7a62',st(INK,1)));

// Rand: tote Bäume, Gräber, Felsen (props.js in Nachtfarben)
const { PROPS, propSvg, moveElements, propPalette } = await import(R+'/src/props.js');
const prop=(name,x,y,s=1,variant=null)=>{ const inner=propSvg(name,{mode:'nacht',variant}); const [ax,ay]=PROPS[name].foot; return moveElements(inner, x-ax*s, y-ay*s, s); };
const rim=[];
for(const [x,y,s,v] of [[975,128,0.8,'augen'],[1062,300,0.95,'augen'],[1022,520,1.0,null],[1050,60,0.75,null],[1040,640,0.9,'augen'],[560,668,0.75,null],[470,668,0.7,'augen']]) rim.push(prop('kahlbaum',x,y,s,v));
for(const [x,y,s] of [[-176,330,0.9],[-150,540,1.15],[-30,600,0.8],[300,650,0.8],[100,24,0.7],[760,14,0.8],[1036,200,0.8],[240,676,0.6]]) rim.push(prop('fels',x,y,s));
S.push(...rim);
fs.writeFileSync(OUT+'_ship.txt', String(shipEls.length));

// Friedhof der Piraten rechts außen
const grab=(x,y,s=1)=>[E(x,y+1,12*s,4*s,'#05071a','opacity="0.45"'), P(`M${f(x-9*s)} ${y}L${f(x-9*s)} ${f(y-16*s)}Q${f(x-9*s)} ${f(y-25*s)} ${x} ${f(y-25*s)}Q${f(x+9*s)} ${f(y-25*s)} ${f(x+9*s)} ${f(y-16*s)}L${f(x+9*s)} ${y}Z`,'#8890ae',st(INK,2.6)),
  P(`M${x} ${f(y-20*s)}L${x} ${f(y-8*s)}M${f(x-4*s)} ${f(y-16*s)}L${f(x+4*s)} ${f(y-16*s)}`,'none',st(INK,2))];
S.push(...grab(930,396),...grab(958,388,0.85),...grab(985,402,0.9),...grab(944,430,0.8),...grab(1010,426),...grab(1030,548,0.9),...grab(1056,566,0.8),...grab(996,560,0.85));

// Ferne Geleitflotte (klein, blass) und Klippen im Meer
const fern=(x,y,s,o)=>{const p=(a,b)=>`${f(x+a*s)} ${f(y+b*s)}`; return [E(x,y+3*s,22*s,3*s,COL.ghost2,`opacity="${o*0.3}"`),
  P(`M${p(-20,-6)}L${p(20,-6)}L${p(13,3)}L${p(-14,3)}Z`,'#2a2a58',st('#8e88c6',1.4,`opacity="${o}"`)),
  P(`M${p(-6,-6)}L${p(-6,-34)}M${p(8,-6)}L${p(8,-28)}`,'none',st('#8e88c6',1.6,`opacity="${o}"`)),
  P(`M${p(-16,-30)}L${p(2,-33)}L${p(2,-14)}L${p(-3,-18)}L${p(-8,-13)}L${p(-16,-17)}Z`,'#8e88c6',`opacity="${o*0.8}"`),
  P(`M${p(5,-26)}L${p(18,-24)}L${p(17,-12)}L${p(12,-15)}L${p(5,-11)}Z`,'#8e88c6',`opacity="${o*0.7}"`), C(x-20*s,y-9*s,2*s,COL.ghost,`opacity="${o}"`)];};
S.push(...fern(-110,52,1,0.9),...fern(-40,30,0.7,0.7),...fern(168,26,0.6,0.6),...fern(712,40,0.75,0.75),...fern(792,22,0.5,0.55));

// Kielspur der Nachtfähre: Schaum und Alvas goldene Funken bis zur Brücke
const wakeA=[[356,238],[322,262],[358,310],[372,350],[380,388],[368,414]];
const wd=`M356 236C318 258 340 290 360 312C384 340 388 370 374 418`;
S.push(P(wd,'none',st(COL.foam,13,'opacity="0.10"')), P(wd,'none',st(COL.foam,2.2,'stroke-dasharray="12 9" opacity="0.6"')),
  P(`M352 224C300 250 318 298 338 322C356 346 360 380 350 408`,'none',st(COL.foam,1.8,'stroke-dasharray="7 11" opacity="0.45"')));
for(const [x,y,r] of [[360,252,3],[340,270,2.4],[352,296,2.8],[372,322,2.2],[382,344,2.6],[376,366,1.9],[386,386,2],[370,402,1.6],[378,424,1.4]]) S.push(C(x,y,r*2.1,COL.gold,'opacity="0.18"'), C(x,y,r*0.8,COL.gold2));

fs.writeFileSync(OUT+'piraten-akt2-scene.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-190 -10 1280 680" width="1280" height="680">\n${S.join('\n')}\n</svg>\n`);
console.log('Szene', S.length, 'Schiffsteile', shipEls.length, 'Hind', obstEls.length, 'Rand', rimEls.length, 'Ziel', goalEls.length);

// =================== Figuren (bewegt) ===================
const FIG={};
const fig=(name,els,vb='-140 -200 280 260')=>{ const [a,b,w,h]=vb.split(' '); FIG[name]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}"><!-- Ursprung (0,0) = Anker; ${name} -->\n${els.join('')}\n</svg>\n`; };
// --- Die Nachtfähre (Flaggschiff der Nekromantin), Bug rechts, Ursprung = Wasserlinie Mitte ---
const HULL='M-112 -66L-92 -68L-86 -60L-66 -62L-62 -34Q0 -26 60 -34Q94 -42 122 -66Q116 -30 94 -6L86 2L74 -2L66 9L48 2L32 11L14 3L-4 12L-22 4L-42 11L-58 3L-74 10L-86 0Q-108 -16 -112 -66Z';
const sail=(d,fill='#a7a2d4')=>[P(d,fill,st(GINK,2.8,'opacity="0.95"'))];
const ferry=[E(2,10,128,13,COL.ghost2,'opacity="0.13"'), E(2,9,116,11,'none',st(COL.foam,2,'stroke-dasharray="7 6" opacity="0.75"')),
  P(HULL,'none',st(COL.ghost,11,'opacity="0.30"')),
  // Masten und Takelage
  P('M-80 -60L-80 -156M2 -32L2 -188M66 -32L66 -146','none',st(GINK,7)), P('M-80 -60L-80 -156M2 -32L2 -188M66 -32L66 -146','none',st('#8d86b8',3.4)),
  P('M2 -184L-110 -66M2 -184L118 -66M66 -144L120 -64M-80 -154L2 -184L66 -144','none',st('#8d86b8',1.2,'opacity="0.7"')),
  P('M-106 -141L-52 -141M-36 -170L40 -170M38 -128L96 -128M-34 -108L38 -108','none',st(GINK,5.4)),
  ...sail('M-106 -140Q-80 -146 -53 -140Q-48 -118 -55 -96L-64 -104L-72 -92L-82 -104L-92 -94L-104 -100Q-98 -120 -106 -140Z','#8f8ac0'),
  ...sail('M-36 -169Q2 -176 40 -169Q46 -146 38 -122L28 -132L20 -120L8 -131L-4 -119L-12 -130L-26 -121L-36 -128Q-30 -148 -36 -169Z'),
  ...sail('M38 -127Q68 -134 96 -127Q104 -104 94 -80L84 -90L76 -76L66 -90L54 -80L40 -86Q48 -106 38 -127Z','#8f8ac0'),
  E(-80,-120,6,8,'#141034'), E(18,-148,9,6,'#141034'), E(-14,-140,4,6,'#141034'), E(78,-108,5,9,'#141034'),
  // Flagge
  P('M2 -188L2 -200L36 -196L28 -190L38 -183L2 -186Z','#4a2a70',st(GINK,2)), C(14,-192,3.6,'#eafff6'), C(12.8,-192.4,1,'#4a2a70'), C(15.4,-192.4,1,'#4a2a70'),
  // Rumpf
  P(HULL,'#1d1838',st(GINK,3.6)),
  P('M-62 -34Q0 -26 60 -34Q94 -42 122 -66L118 -52Q92 -30 60 -22Q0 -14 -64 -22Z','#322a5c',st(GINK,2)),
  P('M-108 -44L-66 -40M-98 -20Q0 -2 96 -18','none',st('#5a4e92',2)),
  P('M-92 -66L-92 -40M-70 -62L-70 -38M-40 -28L-40 -4M20 -26L20 -2M70 -32L70 -10','none',st(GINK,1.6,'opacity="0.7"'))];
for(const x of [-52,-30,-8,14,36,58]) ferry.push(Re(x,-13,9,8,'#0b1f24',st('#8ff5cc',1.4),2), Re(x+2.2,-11,4.6,4,COL.ghost));
for(const x of [-104,-88]) ferry.push(Re(x,-52,9,11,'#0b1f24',st('#8ff5cc',1.4),3), Re(x+2.2,-49.6,4.6,6.4,COL.ghost));
// Bugfigur: Schädel
ferry.push(P('M112 -58Q126 -70 140 -76','none',st(GINK,5)), P('M112 -58Q126 -70 140 -76','none',st('#8d86b8',2)),
  C(122,-60,7.4,'#e4e8f4',st(GINK,2.2)), Re(118.6,-54.6,7,4.6,'#e4e8f4',st(GINK,1.4),1.5), C(119.6,-61,1.9,'#10243a'), C(125.2,-61,1.9,'#10243a'));
// Reling
for(let x=-56;x<=52;x+=12) ferry.push(P(`M${x} -31L${x} -40`,'none',st(GINK,3)));
ferry.push(P('M-60 -40Q0 -33 58 -40','none',st(GINK,3.4)), P('M-60 -40Q0 -33 58 -40','none',st('#8d86b8',1.4)));
// Die Nekromantin am Heck (Farben aus dem Sprecherbild)
const nx0=-86, ny0=-66;
ferry.push(P(`M${nx0-15} ${ny0}Q${nx0-11} ${ny0-22} ${nx0-7} ${ny0-28}L${nx0+7} ${ny0-28}Q${nx0+10} ${ny0-18} ${nx0+15} ${ny0}Q${nx0} ${ny0+4} ${nx0-15} ${ny0}Z`,'#4d2f7c',st(GINK,2.6)),
  P(`M${nx0} ${ny0-24}L${nx0} ${ny0}`,'none',st('#ff5ccf',1.6)),
  P(`M${nx0-11} ${ny0-27}Q${nx0-12} ${ny0-44} ${nx0+1} ${ny0-46}Q${nx0+8} ${ny0-50} ${nx0+14} ${ny0-45}Q${nx0+9} ${ny0-43} ${nx0+10} ${ny0-36}Q${nx0+12} ${ny0-28} ${nx0+8} ${ny0-25}Q${nx0} ${ny0-22} ${nx0-11} ${ny0-27}Z`,'#654595',st(GINK,2.4)),
  E(nx0+1.5,ny0-33,6.4,7.4,'#9fd09a',st(GINK,1.6)), E(nx0-0.8,ny0-34,1.6,1.2,'#ff4fc8'), E(nx0+4.4,ny0-34,1.6,1.2,'#ff4fc8'), P(`M${nx0-1} ${ny0-29}Q${nx0+2} ${ny0-27.4} ${nx0+4.6} ${ny0-29}`,'none',st(GINK,1)),
  P(`M${nx0+18} ${ny0}L${nx0+20} ${ny0-42}`,'none',st(GINK,4.6)), P(`M${nx0+18} ${ny0}L${nx0+20} ${ny0-42}`,'none',st('#9a6a44',2)),
  P(`M${nx0+12} ${ny0-50}Q${nx0+13} ${ny0-40} ${nx0+20} ${ny0-42}Q${nx0+28} ${ny0-40} ${nx0+28} ${ny0-50}`,'none',st(GINK,4)),
  C(nx0+20,ny0-49,8,'#ff5ccf','opacity="0.28"'), C(nx0+20,ny0-49,4.6,'#ff7ad8',st(GINK,1.8)), C(nx0+18.6,ny0-50.4,1.4,'#ffffff'),
  E(nx0+17,ny0-20,3.2,3.2,'#9fd09a',st(GINK,1.4)));
fig('nachtfaehre',ferry,'-140 -210 290 240');
// --- Alvas Lichtkäfig (Aufhängung am Großmast, Ursprung = Käfigmitte) ---
const halo=[C(0,0,40,COL.gold,'opacity="0.07"'), C(0,0,31,COL.gold,'opacity="0.12"'), C(0,0,24,COL.gold2,'opacity="0.18"')];
fig('alva-schein',halo,'-50 -50 100 100');
const cage=[P('M0 -40L0 -27','none',st(GINK,4.4)), P('M0 -40L0 -27','none',st('#d79a2b',1.8,'stroke-dasharray="4 2"')),
  // Glut hinter Alva
  P('M-18 22L-18 -6Q-18 -25 0 -26Q18 -25 18 -6L18 22Z','#ffd96b',st(INK,0)),
  E(0,4,12,17,'#fff3b8'),
  // Alva: Haar, Gesicht, grünes Kleid, Hände am Gitter
  P('M-9 -6Q-10 -18 0 -18Q11 -18 10 -5Q12 4 14 8Q6 8 5 3Q-4 6 -6 3Q-8 9 -13 9Q-9 2 -9 -6Z','#b5532a',st(INK,1.8)),
  E(0,-7,6,6.8,'#f6cda6',st(INK,1.6)), P('M-6 -9Q-3 -15 3 -13Q6 -11 6.4 -8Q1 -9 -1 -12Q-3 -9 -6 -9Z','#b5532a'),
  C(-2.4,-6.4,1.1,INK), C(2.6,-6.4,1.1,INK), P('M-1.6 -3Q0 -4 1.8 -3','none',st(INK,0.9)),
  C(-6.6,-11,1.8,COL.gold,st(INK,0.8)),
  P('M-5 0Q0 2 5 0Q9 8 11 20L-11 20Q-9 8 -5 0Z','#2f7a62',st(INK,1.8)), P('M-3.4 1L0 6L3.4 1Z','#f3e6c8',st(INK,1)),
  E(-10,5,2.6,2.6,'#f6cda6',st(INK,1.2)), E(10,5,2.6,2.6,'#f6cda6',st(INK,1.2)),
  // Gitter, Kuppel, Boden
  P('M-10 -22L-10 22M10 -22L10 22','none',st(INK,3.6)), P('M-10 -22L-10 22M10 -22L10 22','none',st('#e2a93a',1.6)),
  P('M-18 22L-18 -6Q-18 -25 0 -26Q18 -25 18 -6L18 22','none',st(INK,5)), P('M-18 22L-18 -6Q-18 -25 0 -26Q18 -25 18 -6L18 22','none',st('#e2a93a',2.4)),
  P('M-18 7Q0 12 18 7','none',st(INK,3.4)), P('M-18 7Q0 12 18 7','none',st('#e2a93a',1.4)),
  Re(-22,20,44,7,'#c98a2a',st(INK,2.4),2.5), P('M-12 27L0 33L12 27Z','#8a5a1e',st(INK,2)), C(0,-27,3.6,'#ffe27a',st(INK,1.8))];
fig('alva-kaefig',cage,'-50 -50 100 100');
fig('alva-funke',[C(0,0,4.6,COL.gold,'opacity="0.3"'), C(0,0,2.3,COL.gold2,st(INK,0.8))],'-10 -10 20 20');
fig('alva-glanz',[Re(-13,-1.6,26,3.2,COL.gold,'opacity="0.75"',1.6), Re(-6,-1,12,2,COL.gold2,'',1)],'-20 -8 40 16');
// Schädel der Nekromantin (schweben um das Heck)
fig('schaedel',[C(0,0,12,'#ff5ccf','opacity="0.16"'), C(0,-1,6.4,'#e4e8f4',st(GINK,2)), Re(-3.2,3.4,6.4,4,'#e4e8f4',st(GINK,1.4),1.5), C(-2.4,-1.4,1.8,'#6a1f66'), C(2.4,-1.4,1.8,'#6a1f66'), C(-2.4,-1.4,0.8,'#ff7ad8'), C(2.4,-1.4,0.8,'#ff7ad8')],'-20 -20 40 40');

// --- Knochenhai (Ersatz Hai/Orca; gleiche Maße, Gruppe spout = Geisterhauch) ---
const hai=(open)=>{ const o=[E(0,8,19,4.6,'none',st(COL.foam,1.8,'stroke-dasharray="5.6 4"')), E(0,7,22,7,COL.ghost,'opacity="0.18"')];
  o.push(P('M-14.4 0L-8 -23C-6 -17 -2 -15 -1 -10C1 -8 2 -5 2 -2Z','#cfe0e4',st(GINK,2)), P('M-9 -13L-4 -11M-10 -7L-2 -6','none',st(GINK,1.2)));
  const body= open?'M-22.1 9.6C-20.2 -3.8 -2.9 -10 11.5 -7.2C18.2 -6 22.6 -6.6 25 -9L21.1 9.6Z':'M-22.1 9.6C-20.2 -3.8 -2.9 -10 11.5 -5.4C19.2 -2 22.6 4.4 21.6 9.6Z';
  o.push(P(body,'#9fc2c8',st(GINK,2.4)), P('M-18 2C-10 -6 4 -8 16 -3','none',st('#e6fff4',1.6)));
  o.push(P('M-16 3Q-14 -2 -13 9M-10 0Q-7 4 -8 9M-4 -2Q-1 3 -2 9','none',st('#10243a',2.6)), P('M-16 3Q-14 -2 -13 9M-10 0Q-7 4 -8 9M-4 -2Q-1 3 -2 9','none',st(COL.ghost,1)));
  if(open) o.push(P('M-3 3.6Q9.6 -3.4 24.4 -7.6Q19.2 2 21.1 9.6Q7.7 9.6 -3 3.6Z','#14102e',st(GINK,1.4)),
    P('M-1 2.4L1 5L2.8 1.4L4.8 4.2L6.8 0.4L8.8 3.2L10.8 -0.4L12.8 2.4L14.8 -1.4L16.8 1.6L18.6 -2.6L20.4 0.4L22.6 -5Z','#eafff6',st(GINK,0.9)),
    P('M0 5.4L2 3.6L4 6.8L6 4.8L8 8L10 6L12 9L14 7L16 9.4L18 7.4L20 9.2Z','#eafff6',st(GINK,0.9)));
  else o.push(P('M-3 4Q8 10 20 3','#14102e',st(GINK,1.4)), P('M0 5.6L1.8 8L3.6 6.4L5.4 9L7.2 7L9 9.2L10.8 6.8L12.6 8.4L14.4 5.8L16.2 7L18 4.4','none',st('#eafff6',1.1)));
  o.push(C(8,open?-4.4:-1.6,3.2,'#0b1f24',st(GINK,1)), C(8,open?-4.4:-1.6,1.8,COL.ghost), C(8.6,open?-5:-2.2,0.6,'#ffffff'));
  o.push(P('M-21.1 9.6L21.1 9.6','none',st(COL.foam,1.9)));
  return o; };
const puffs='<g data-part="spout">'+[[6,-14,3.4],[2,-19,2.6],[10,-20,2.8],[6,-26,2]].map(([x,y,r])=>C(x,y,r,COL.ghost2,st(GINK,1.2))).join('')+'</g>';
fig('knochenhai',[...hai(false),puffs],'-30 -34 60 54');
fig('knochenhai-biss',hai(true),'-30 -30 60 50');
// --- Seelenstrudel (Ursprung = Anker 590,271.6; eye0/eye1 drehen) ---
const spiral=(x)=>P(`M${x} -4.4A1 1 0 1 1 ${x+2} -4.4A2 2 0 1 1 ${x-2} -4.4A3 3 0 1 1 ${x+4} -4.4A4 4 0 1 1 ${x-4} -4.4`,'none',st('#dffff0',1.3));
fig('seelenstrudel',[E(0,0,25,19,COL.violet,'opacity="0.16"'), E(0,0,21,16,'none',st(COL.foam,2,'stroke-dasharray="4.8 4.8"')),
  E(0,0,18,12.6,'#241d55',st(INK,2.8)), E(0,0,13,8.4,'none',st(COL.ghost,1.8,'stroke-dasharray="6 3.2"')), E(0,1,7,4.4,'#05061a'),
  E(-6.8,-4.4,5,5,'#0b1f24',st(COL.ghost,1.2)), E(6.8,-4.4,5,5,'#0b1f24',st(COL.ghost,1.2)),
  P('M-6 6.4Q-3 3.6 0 6Q3 8.4 6.4 5.4','none',st(COL.ghost2,1.6)),
  '<g data-part="eye0">'+spiral(-6.8)+'</g>','<g data-part="eye1">'+spiral(6.8)+'</g>'],'-28 -22 56 44');
fig('kringel',[P('M-9.5 2.2C-6.6 -3.7 -1.5 -3.7 0 0C0.7 2.9 -2.9 3.7 -3.7 0.7','none',st(COL.foam,1.9))],'-14 -7 28 14');
// --- Wellenfahne (Start): zerfetzte Flagge mit Zahlfeld ---
fig('fahne-nacht',['<g data-part="pole">'+E(0,0,12,4,'none',st(COL.foam,1.8,'stroke-dasharray="4 3"'))+Re(-3,-46,5,46,'#4a4058',st(INK,2.2),2)+C(-0.5,-48,3.6,COL.ghost,st(INK,1.6))+'</g>',
  '<g data-part="cloth">'+P('M2 -44L32 -41L27 -34L34 -27L25 -25L29 -15L19 -18L14 -11L2 -15Z','#3a2464',st(INK,2.4))+'</g>'],'-20 -56 60 66');
// --- Wiederverwendung Geisterflotte (1:1) ---
const G=EX+'kuestenwacht-geisterflotte/figures/';
for(const n of ['irrlicht','funke-geist','nebel-band','fledermaus','geistersegler','geisterwrack','hindernis-geisterwrack','hindernis-grabstein','hindernis-anker','hindernis-irrlichtfels','g-ring','g-glitzer'])
  FIG[n]=fs.readFileSync(G+n+'.svg','utf8');
fs.rmSync(OUT+'figures',{recursive:true,force:true}); fs.mkdirSync(OUT+'figures');
for(const [n,s] of Object.entries(FIG)) fs.writeFileSync(OUT+'figures/'+n+'.svg', s.endsWith('\n')?s:s+'\n');

// =================== Positionen ===================
const pos=[]; const p=(figur,x,y,klasse,extra={})=>pos.push({figur,x:f(x),y:f(y),klasse,...extra});
const SH={x:452,y:244};
p('nebel-band',-60,96,'drift',{phase_s:-1,skala:1.3}); p('nebel-band',120,30,'drift2',{phase_s:-6}); p('nebel-band',660,30,'drift',{phase_s:-4,skala:1.1});
p('nachtfaehre',SH.x,SH.y,'bob');
p('alva-schein',SH.x+2,SH.y-74,'licht');
p('alva-kaefig',SH.x+2,SH.y-74,'bob');
p('alva-funke',SH.x-12,SH.y-90,'ember'); p('alva-funke',SH.x+16,SH.y-84,'ember',{phase_s:-0.8}); p('alva-funke',SH.x+2,SH.y-104,'ember',{phase_s:-1.6});
for(const [x,y,ph,s] of [[2,15,0,1.3],[-10,26,-1,1],[16,35,-2,0.85],[-2,46,-0.5,0.65]]) p('alva-glanz',SH.x+x,SH.y+y,'glitzer',{phase_s:ph,skala:s});
p('schaedel',SH.x-118,SH.y-112,'bob',{phase_s:-0.4}); p('schaedel',SH.x-62,SH.y-134,'bob',{phase_s:-1.5,skala:0.8});
p('nebel-band',250,4,'drift2',{phase_s:-9,skala:0.8});
// Begleiter
p('geistersegler',-120,392,'bob',{phase_s:-1,skala:1.5}); p('geisterwrack',-96,608,'bob',{skala:1.3}); p('geisterwrack',330,618,'bob',{phase_s:-1.4,skala:0.8});
p('nebel-band',-70,330,'drift2',{phase_s:-3,skala:1.3}); p('nebel-band',-20,560,'drift',{phase_s:-7,skala:1.5}); p('nebel-band',560,652,'drift2',{phase_s:-2,skala:1.2});
for(const [x,y,ph] of [[-90,230,0],[-40,470,-1.1],[20,616,-2],[312,560,-0.7],[628,646,-1.6],[1052,372,-0.3],[958,366,-1.9],[874,44,-1.2],[100,44,-2.2]]) p('irrlicht',x,y,'bob',{phase_s:ph});
for(const [x,y,ph,s] of [[150,48,0,1.8],[640,62,-3,1.6],[1000,150,-5,2],[-100,150,-7,1.8]]) p('fledermaus',x,y,'gull',{phase_s:ph,skala:s});
for(const [x,y] of [[344,328],[616,560],[334,560],[-60,520]]) p('g-ring',x,y,'ring',{phase_s:-(x%3)});
for(const [x,y,ph] of [[176,640,0],[358,388,0],[354,246,-1.1],[564,120,-2.2],[584,392,0],[-140,460,-1.1],[588,610,-2.2],[20,30,0],[620,40,-1.1]]) p('kringel',x,y,'curl',{phase_s:ph});
// Neue Hindernisse Akt II [Spalte, Zeile]
const NEU=[['hindernis-geisterwrack',5,8],['hindernis-grabstein',11,12],['hindernis-irrlichtfels',15,4],['hindernis-anker',15,12]];
for(const [n,c,r] of NEU) p(n,cx(c),cy(r),'static',{skala:1.15,kachel:[c,r]});
p('irrlicht',cx(15)+10,cy(4)-18,'bob',{phase_s:-0.6}); p('irrlicht',cx(5)-12,cy(8)-18,'bob',{phase_s:-1.7});
p('funke-geist',cx(5),cy(8)-6,'ember'); p('funke-geist',cx(11)-6,cy(12),'ember',{phase_s:-1.2});
fs.writeFileSync(OUT+'positions.json', '[\n'+pos.map(o=>JSON.stringify(o)).join(',\n')+'\n]\n');

const motion={
 hinweis:'Klassen und Werte wie COAST_MOTION (config.js); neu nur licht. Hai/Strudel/Kringel/Fahne: Anker und Zeiten aus PIRATE_MOTION unverändert. Kein Schnee, kein Polarlicht.',
 meer:{verlauf:'pirate-ghost-sea',richtung:'oben nach unten',stops:[[0,'#1b1544'],[0.55,'#0e1236'],[1,'#060a22']]},
 bob:{periode:2.6,hub_px:3.2}, curl:{periode:3.2}, ember:{periode:2.4,verschiebung:[12,-40]}, ring:{periode:3.6}, glitzer:{periode:3,deckkraft:[0.1,1]},
 gull:{periode:9}, drift:{periode:9,verschiebung:[18,-6]}, drift2:{periode:16,verschiebung:[-26,4]},
 licht:{periode:2.4,deckkraft:[0.62,1],bewegung:'hin und zurück, Sinus; zusätzlich y wie bob (gleiche Phase wie Käfig und Schiff)',reduced_motion:0.85},
 bob_gekoppelt:['nachtfaehre','alva-schein','alva-kaefig'],
 knochenhai:{anker:[381.2,526],skala:1.4,bob:3.2,periode:2.6,hauch:{periode:3.4,origin:[6,-8],keys:[[0,0,0.3,0.3],[0.1,1,1,1],[0.35,0,1.2,1.3]]}},
 seelenstrudel:{anker:[590,271.6],augen:[[-6.8,-4.4],[6.8,-4.4]],drehung_s:6},
 fahne:{fuss:[70,128],pivot:[2,-32],periode:1.2,skala:[0.9,1.08],zahl:[15,-27,16]},
 neue_hindernisse:NEU.map(([n,c,r])=>({figur:n,kachel:[c,r]})),
};
fs.writeFileSync(OUT+'piraten-akt2-motion.json', JSON.stringify(motion,null,1)+'\n');
console.log('Figuren', Object.keys(FIG).length, 'Positionen', pos.length);
