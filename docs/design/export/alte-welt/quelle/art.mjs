import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
for(const dir of ['png','pruefung','orte']) fs.mkdirSync(dir,{recursive:true})
import {smooth,blob,ink,path,ell,inkE,shadow,prop,rr,f,inside,sample,distPoly,rect} from '../alte-welt/docs/design/export/weltkarte/weltkarte-quelle/lib.mjs'
import {moveElements as shift} from '../alte-welt/src/props.js'
import {parseFigure} from '../alte-welt/src/svg-figure.js'
// Only structural groups pass through the coordinate mapper. All coordinates stay baked into the shapes.
const m=(svg,...args)=>svg.split(/(<\/?g\b[^>]*>)/).map((part,i)=>i%2?part:shift(part,...args)).join('')
const fx=(name,body,i=0)=>'<g data-fx="'+name+'" data-i="'+i+'">'+body+'</g>'
const series=(name,shape,coords)=>coords.map((a,i)=>fx(name,m(shape,...a),i)).join('')

import sharp from './ref.cjs'
const read=n=>fs.readFileSync(n,'utf8'), write=(n,s)=>fs.writeFileSync(n,s), E='../alte-welt/docs/design/export/',world=read(E+'weltebenen/welt2-entdeckt.svg'),part=k=>world.split('id="'+k+'"')[1].split('>').slice(1).join('>').split('</g>')[0],inner=s=>s.slice(s.indexOf('>')+1,s.lastIndexOf('</svg>')),fig=k=>inner(read(E+'weltebenen/figures/'+k+'.svg'))
const K='#2b1a10', W='#fff3d2', G='#f2c14e', B='#50777a',T='#64dcd0',I='#f6e8cd',S='#c7ad88',H='#fffaf0',V='#917868',L='#fff6a1',F='#509996',N='#567378'
const p=(d,c,a=1)=>path(d,c,{opacity:a}), b=(d,c,w=4)=>ink(d,c,w*.69),l=(d,c=K,w=3,a=1)=>path(d,'none',{stroke:c,'stroke-width':w*.74,'stroke-linecap':'round','stroke-linejoin':'round',opacity:a}),e=(x,y,r,h,c,a=1)=>ell(x,y,r,h,c,{opacity:a}),o=(x,y,r,h,c,w=3)=>inkE(x,y,r,h,c,w*.72), rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),at=(s,arr)=>arr.map(a=>m(s,...a)).join(''),star=(x,y,r,c=L)=>m(p('M0 -15Q1 -2 10 0Q1 2 0 15Q-2 2 -10 0Q-1 -2 0 -15Z',c),x,y,r/15)
function svg(s,v='0 -100 2400 1200',w=v.split(' ')[2],h=v.split(' ')[3]){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+v+'" width="'+w+'" height="'+h+'">'+s+'</svg>'}
function save(n,s){if(/undefined|NaN/.test(s)||!parseFigure(s).all.length||parseFigure(s).all.some(a=>a.box.some(isNaN)))throw Error(n);write(n+'.svg',s)}
const rune=l('M-10 -9L-3 -15L9 -8L4 -1L-5 -3L-6 10L0 14L10 6M-11 0L-10 3',L,3.8)+e(1,5,2,2,W)
const marks=[rune,...[
'M-12 5Q-4 -1 -9 -12Q6 -16 11 -4L4 10L0 4M-6 10L-5 12',
'M-12 -4Q-4 -18 9 -9L3 -4L11 7Q0 15 -7 8L-5 1',
'M-11 -7L0 -14L10 -10L6 2L-2 -2L-7 11L7 9',
'M-9 -12Q9 -12 11 2L1 12L-9 5L-2 0L3 3',
'M-12 -9L-4 -14L11 -6L8 9L0 5L1 -3L-9 3L-6 12'
].map(d=>l(d,L,4.3)+e(-12,0,1.9,2,W))]
const spark=star(0,0,14)+star(13,-11,5,W)
const tent=shadow(3,0,20,5)+b('M-18 0Q-9 -8 -6 -20L7 -18Q10 -9 19 -1L4 2Z','#da5340',2)+b('M-18 0L-6 -20L4 2Z',W,1.7)+p('M-11 0L-6 -13L-3 1Z',K)+l('M-6 -21L7 -19M1 -17L11 -2',G,2)
const torch=l('M0 0L0 -16',K,2.4)+o(0,-16,3.6,5,G,1.7)+fx('laterne',e(0,-16,10,11,L,.4)+e(0,-17,3,5,H)+star(0,-19,7,L))
const camp=m(tent,0,0)+m(tent,27,-4,.71)+m(torch,-24,0)+m(torch,46,-2,.75)
const flutes=l('M-9 -22L-7 -102M-1 -20L1 -104M8 -24L9 -99',S,3.2)
const pillar=b('M-16 -9L-13 -115L14 -114L17 -8Z',I)+p('M7 -109L15 -108L16 -9L5 -11Z',S)+l('M-12 -20L-10 -101',H,4)+flutes+l('M-14 -53L15 -54M4 -54L-2 -46L2 -41',K,1.8)+b('M-23 -1L-22 -10L-17 -12L-17 -18L17 -18L19 -11L24 -10L24 0Q2 3 -23 -1Z',I,3.5)+l('M-17 -10L19 -10',S)+b('M-17 -105L-20 -118L21 -117L16 -104Z',G,3)+b('M-25 -128Q0 -131 25 -127L24 -117L-24 -116Z',H,3.6)+at(o(0,0,7,7,I,2.3)+e(0,0,3,3,S),[[-16,-114],[16,-114]])
const stair=rep(7,i=>{let w=49+i*5,y=(i-7)*9;return b('M-'+w+' '+y+'l'+2*w+' -1l5 10l-'+(2*w+10)+' 1Z',I,2.6)+l('M-'+(w-1)+' '+(y+2)+'l'+(w*1.6)+' -1',H,2.5)+l('M'+(w-13)+' '+(y+1)+'l4 7',S,2)})
const roof=b('M-135 -3L-139 -18L-4 -80Q75 -46 138 -19L134 -4Z',I,5)+b('M-110 -18L-4 -65L109 -19Z',B,3)+l('M-134 -18L-4 -78L133 -19',H,4)+l('M-124 -10L126 -11',S,4)+o(-2,-39,19,19,G)+o(-2,-39,11,11,'#cc722c',2)+star(-2,-39,11)+rep(3,i=>at(p('M0 0l17 -2l-13 -5Z',G),[[28+17*i,-28,.96-i*.19],[-46-12*i,-28,.96-i*.19]]))
const gate=b('M-75 0L-74 -96C-72 -191 76 -186 76 -92L78 0L41 0L39 -92C39 -148 -40 -147 -40 -90L-39 0Z',I,5)+l('M-62 -99C-57 -172 61 -164 63 -96',H,7)+l('M-68 -119L-41 -107M-44 -148L-23 -119M45 -146L23 -120M68 -118L40 -108',S,4)+b('M-16 -168L15 -168L10 -123L-10 -122Z',G)+m(marks[5],0,-144,.81)+at(pillar,[[-58,0,.79],[58,0,.79]])
const dome=b('M-85 -4Q-81 -74 -2 -92Q74 -78 85 -5Z',F,5)+p('M-78 -9Q-67 -70 -3 -88Q-43 -61 -41 -10Z',T)+p('M23 -79Q55 -50 53 -8L80 -8Q71 -63 23 -79',B)+l('M-57 -10Q-53 -60 0 -89Q-22 -60 -19 -9M20 -8Q22 -58 0 -89Q55 -53 56 -10',G,4)+b('M-90 -11L90 -12L89 0L-90 1Z',G)+o(0,-92,12,8,G)+o(0,-107,6,11,L)
const stoneWith=mark=>b('M-19 -9L-23 -76L-14 -94L12 -99L23 -86L19 -14L4 0Z',N,4)+p('M-20 -76L-12 -91L11 -95L3 -84L-10 -80L-12 -11L-17 -19Z','#739b95')+l('M-13 -76L10 -82L15 -72M18 -27L4 -17L-11 -24',G,3)+m(mark,0,-51,1.28)+e(0,-49,17,20,T,.19)
const stone=stoneWith(marks[3])
const cypress=shadow(3,0,12,4)+l('M0 -19L0 0',K,5)+b('M-1 -7Q-23 -9 -12 -42Q-8 -68 1 -82Q9 -73 13 -41Q23 -11 -1 -7Z','#517e70',3.3)+p('M-10 -19Q-16 -41 1 -75Q-4 -50 -2 -34Z','#9eb779')+l('M-7 -27L-3 -33M5 -45L7 -53','#b6c977',2.4)
const bird=l('M-13 -5Q-4 -6 0 1Q4 -8 13 -9',N,3)
const wings=b('M0 0Q-81 -3 -113 -96Q-82 -73 -34 -71Q10 -67 0 0Z',G,4)+b('M-2 -2Q-72 -9 -95 -52Q-42 -34 -6 -44Z',I,3)+b('M-6 -4Q-56 2 -72 -22Q-42 -15 -10 -27Z',H,3)+l('M-93 -76Q-68 -60 -33 -59',H,5)
// Spielstand weicht ab: orte/karawanenrast.svg hat seit 22.12. die Steinhand der Karte (karawanenrast/quelle/objekte.mjs), nicht diese Hand.
const hand=shadow(0,1,145,21)+b('M-134 -5L-97 -39L-106 -93L-134 -125Q-146 -151 -127 -159Q-115 -163 -93 -134L-93 -187Q-88 -211 -72 -203L-55 -158L-48 -213Q-40 -232 -23 -219L-9 -164L7 -199Q26 -214 36 -194L30 -151L49 -171Q71 -181 73 -156L61 -113L40 -83L81 -104Q118 -130 133 -104Q139 -91 111 -80L74 -40L40 -24L35 -2Z',I,5)+p('M-128 -149L-92 -122L-70 -82L-37 -65L-61 -127L-35 -119L-14 -81L-1 -114L43 -122L12 -76L-5 -43L35 -58L84 -92L112 -105L70 -62L31 -35L23 -5L-96 -5L-75 -39L-99 -89Z',S)+l('M-92 -134L-70 -96M-55 -158L-45 -114M-9 -164L-9 -120M30 -151L16 -116M40 -83Q1 -68 0 -43M-86 -160L-68 -166M-43 -182L-23 -185M7 -159L24 -157M50 -136L63 -130',K,3.5)+l('M-82 -186L-72 -155M-37 -209L-31 -191M20 -188L16 -167M58 -155L52 -143M85 -94L111 -107',H,6)+b('M-103 -45Q-37 -19 44 -34L40 -10L-114 -14Z',F,4)+l('M-97 -38Q-48 -18 40 -28',G,5)+o(-35,-24,15,15,G)+star(-35,-24,12)
const sun=o(0,0,32,32,G,4)+o(0,0,22,22,'#ff9345',2.7)+m(rune,0,0,1.14)+star(-23,-20,13)
const temple=shadow(0,0,140,21)+b('M-104 -5L-99 -129L98 -128L109 -5Z',B)+l('M-61 -8L-61 -116M65 -8L61 -119',F,14)+m(dome,0,-141,.89)+at(pillar,[[-109,0],[-66,0],[64,0],[108,0]])+m(gate,0,0,.7)+m(roof,0,-120)+m(spark,0,-55)
const seat=b('M-17 0L-19 -33L16 -35L19 0Z',S,3)+b('M-12 -17L-8 -42L7 -44L14 -10Z',I,3)+o(0,-51,9,11,H)+l('M-10 -25L8 -16',S,3)
const amph=shadow(0,0,155,25)+rep(4,i=>{let r=157-24*i,h=79-11*i,y=-70+i*21;return b('M-'+r+' '+y+'c0 -'+h*1.35+' '+(2*r)+' -'+h*1.35+' '+2*r+' 0l-4 23l-'+(2*r-8)+' 0Z',S,4)+l('M-'+r+' '+y+'c0 -'+h*1.35+' '+(2*r)+' -'+h*1.35+' '+2*r+' 0',I,13)+l('M-'+r+' '+(y-3)+'c0 -'+h*1.35+' '+(2*r)+' -'+h*1.35+' '+2*r+' 0',H,3)+rep(7,j=>{let a=(j+1)*Math.PI/8,x=f(r*Math.cos(a)),v=f(y-h*Math.sin(a));return l('M'+x+' '+v+'l0 13',V,2.6)})})+at(seat,[[-131,-104],[-82,-134],[0,-146],[82,-134],[131,-104]])+o(0,0,99,28,I,4)+o(0,-5,73,18,B)+o(0,-7,51,13,T,2)+e(0,-7,24,7,W)+fx('quelle',l('M-27 -12Q-21 -48 1 -62Q23 -41 26 -11',T,5)+star(0,-41,31))+star(31,-61,11)+star(-42,-39,8)+
rep(6,i=>fx(i%2?'tropfenRechts':'tropfenLinks',e(i%2?7:-7,-30,3.8,5,H)+e(i%2?10:-10,-41,2.4,3,T),Math.floor(i/2)))
const pool=e(0,0,128,28,'#84ead5')+o(0,-4,105,24,F)+e(0,-3,85,18,N)+[[-93,-5,.82],[-58,-19,1.02],[0,-28,1.38],[61,-21,1],[96,-3,.74],[-66,14,.49],[67,14,.54]].map((a,i)=>m(stoneWith(marks[[0,1,3,2,4,5,3][i]])+fx('runen',e(0,-50,20,30,L,.29)+m(marks[[0,1,3,2,4,5,3][i]].replaceAll(L,H).replace('stroke-width="3.18"','stroke-width="5"'),0,-51,1.28)+star(9,-73,11,W),[1,2,3,4,5,0,6][i]).replace('<g ','<g opacity=".24" '),...a)).join('')+l('M-57 -2Q-8 12 51 -3',T,3)+star(0,-3,16)
const ruin=e(0,0,148,19,'#35b5ad')+e(0,0,121,13,F)+at(pillar,[[-109,0],[113,0,.77]])+m(gate.replace(m(marks[5],0,-144,.81),m(marks[2],0,-144,.81)),0,0,1.03)+b('M-144 -127L-144 -144L-7 -206L52 -179L39 -162L47 -147L25 -150L15 -128Z',I,4)+b('M-116 -144L-7 -192L35 -173L19 -164L24 -148Z',F,3)+l('M-140 -144L-8 -203L48 -179',H,4)+o(-8,-167,17,17,G)+star(-8,-167,14)+m(surfR(),0,1)+m(surfR(),86,5,.53)+m(surfR(),-90,9,.57)+at(spark,[[-53,-118,.74],[73,-88,.6]])
function surfR(){return l('M-83 -4Q-63 2 -12 -3T81 -2M-52 6L34 7',W,3)}
const names=['Karawanenrast','Straße der Riesen','Versunkene Hallen','Runenhain','Orakel','Götterberg'],ids=['karawanenrast','riesenstrasse','hallen','runenhain','orakel','goetterberg'],A=[[595,793],[901,897],[1450,863],[1830,668],[1665,359],[859,424]]
const dune=b('M-97 0Q-39 -45 15 -42Q42 -39 99 -3Q37 -17 -7 -8Q-66 -5 -97 0Z','#f9d791',2.2)+p('M13 -40Q-5 -14 -77 -4Q-4 -14 77 -9Q33 -23 13 -40','#d99c5f')+l('M-70 -12Q-24 -36 11 -39',H,4)
const surf=l('M-55 1Q-32 6 -4 3T55 -1M-35 9L0 10',W,3,.8)
const isle=b('M-83 -1Q-48 -32 10 -24Q55 -32 79 0Q52 20 -7 13Q-76 16 -83 -1Z','#f5d399',4)+m(surf,24,12)
const olive=shadow(0,0,20,5)+l('M-3 -1Q5 -16 -3 -28M1 -12L12 -25',K,6)+b('M-18 -16Q-35 -19 -26 -35Q-28 -49 -11 -48Q0 -62 12 -46Q28 -49 27 -32Q35 -14 10 -17Q3 -10 -18 -16Z','#779b69',3.3)+p('M-25 -33Q-24 -47 -10 -45Q1 -58 11 -43Q19 -45 24 -35Q10 -42 4 -33Q-9 -38 -14 -28Z','#adbf79')+l('M-17 -35l6 -3M2 -44l4 2',H,2.6)
function forest(x,y,w,h,n,size=1){let a=[];for(let i=0;i<n;i++){let px=x+rr(-w,w),py=y+rr(-h,h);if(distPoly(rt,px,py)>45&&distPoly(rt,px,py-39)>36&&distPoly(rt,px,py-70)>25&&inside(lc,px,py)&&!inside(ll,px,py))a.push([px,py,rr(.52,1.23)*size,i%3?olive:cypress])}return a.sort((a,b)=>a[1]-b[1]).map(([x,y,s,t])=>m(t,x,y,s)).join('')}
const mist=p('M-175 2Q-156 -11 -64 -10Q-35 -26 0 -12Q39 -18 74 -8Q166 -6 179 2Q46 12 -175 2Z','#e7f6ce',.65)
const fall=i=>b('M-22 0Q-15 58 -37 118L30 118Q12 64 18 2Z','#48c7c1',3)+p('M-17 1Q-12 68 -31 117L-9 116L1 32L0 1Z','#baf7dd')+l('M10 19L14 95M-10 14L-15 69',W,4)+
rep(3,j=>fx('strom',l('M-8 9L-9 37M7 3L7 22',H,6)+e(-2,26,3,6,H),j+i*3))+
fx('gischt',rep(8,j=>e(-34+j*10,115+rr(-5,5),10,rr(6,14),W))+m(surf,0,122),i)+
rep(4,j=>fx('spritzer',e(-29+j*18,106,4,5,H),j+i*4))
const relief=b('M-25 1L-20 -17L-8 -22L16 -20L28 0Z',I,3)+p('M-8 -20L14 -19L23 -2L-3 -3Z',S)
const cloud=b('M-159 1Q-169 -17 -119 -18Q-122 -49 -79 -41Q-46 -89 -7 -53Q37 -79 62 -40Q102 -55 115 -24Q153 -28 166 -4Q132 9 67 5Q-69 24 -159 1Z','#d4d7da',3)+p('M-154 0Q-162 -13 -114 -16Q-114 -46 -78 -36Q-47 -84 -7 -48Q37 -74 60 -34Q97 -53 113 -18Q140 -26 161 -4Q114 -14 57 -7Q9 -22 -21 -7Q-67 -14 -77 0Z',W)
const rightWing=wings.replace(/\bd="([^"]+)"/g,(a,d)=>{let i=0;return 'd="'+d.replace(/-?[0-9.]+/g,n=>i++%2?n:-Number(n))+'"'})
const beam=p('M-21 -2L-21 -53Q-20 -72 0 -73Q21 -72 21 -53L21 -1Z','#ec8a30')+p('M-13 0L-11 -50Q0 -80 11 -50L13 0Z',L)+star(0,-29,26,W)+l('M-20 1L21 1',W,5)
const emblem=(i,r=16)=>o(0,0,r,r,G)+o(0,0,r*.78,r*.78,i===1?'#bf714a':F,2)+m(marks[i],0,0,r/22)
const mirror=s=>s.replace(/\bd="([^"]+)"/g,(a,d)=>{let i=0;return 'd="'+d.replace(/-?[0-9.]+/g,n=>i++%2?n:-Number(n))+'"'}).replace(/cx="([^"]+)"/g,(_,n)=>'cx="'+(-n)+'"')
const both=s=>s+mirror(s)
const marble='#fbf1db',shade='#cbb698',etch='#a89072'
const foot=b('M51 -112L106 -110L112 -56Q137 -21 127 -6Q103 5 53 -2Q43 -6 46 -20L53 -54Z',marble,4.6)+p('M85 -103L104 -102L110 -54Q128 -29 127 -12L95 -23L79 -21Q90 -46 85 -103',shade)+b('M50 -70Q80 -64 110 -71L113 -53Q84 -45 50 -53Z','#c97c54',3)+l('M53 -65Q81 -59 109 -66',G,4)+l('M48 -18Q55 -30 68 -19Q79 -27 87 -19Q94 -24 102 -17Q111 -21 116 -15L126 -13M68 -19L67 -3M87 -19L88 -2M102 -17L104 -3M116 -15L119 -5',etch,2.7)
const face=b('M-42 -53Q-59 -70 -49 -81L-42 -80C-40 -146 43 -141 43 -80Q60 -82 43 -55L35 -28Q8 10 -16 -3Q-40 -16 -42 -53Z',marble,4.5)+p('M7 -109L39 -88L42 -56L33 -29Q16 -3 -3 -3L10 -13L17 -29L12 -53L24 -64L14 -72Z',shade)+both(l('M6 -62Q16 -71 30 -64',etch,3.8)+l('M9 -56Q19 -49 29 -56M25 -54L31 -53',K,3.8))+l('M-2 -55Q-3 -44 -9 -35L-2 -32L4 -33M-13 -21Q-3 -17 11 -22',K,3.2)+l('M-6 -15L4 -15',etch,2.6)+b('M-45 -75Q-60 -96 -42 -110Q-41 -126 -23 -126Q-9 -140 7 -131Q24 -134 33 -122Q50 -119 48 -104Q60 -90 43 -73Q1 -86 -45 -75Z',I,4.5)+p('M6 -129Q21 -132 31 -120Q48 -117 46 -103Q56 -92 43 -79L23 -86Q30 -108 6 -129',shade)+both(l('M2 -123Q13 -118 16 -98Q19 -114 27 -112Q37 -110 34 -98Q39 -106 45 -101',etch,2.6))+b('M-46 -86Q-4 -102 46 -87L44 -74Q-5 -87 -46 -74Z',G,3)+l('M-42 -83Q-6 -96 43 -84',L,4)+m(emblem(1,11),0,-87)
const giant=both(shadow(90,0,67,13)+foot)+
b('M-36 -388Q-95 -380 -108 -348Q-114 -313 -131 -297L-171 -298L-187 -278Q-140 -239 -110 -251L-77 -279L-73 -240Q-112 -176 -117 -93L-43 -91Q-2 -174 44 -91L118 -94L87 -249L98 -276Q108 -236 110 -225L143 -229L128 -323Q119 -380 72 -384L32 -390L24 -430L-31 -427Z',marble,5)+
p('M-181 -279L-114 -274L-90 -307L-78 -280L-110 -253Q-145 -245 -181 -279M-33 -420L25 -426L32 -389L80 -381L64 -349L2 -372Z',shade)+
p('M42 -371Q78 -346 79 -262L96 -293L113 -237L113 -227L141 -229L126 -323Q111 -380 73 -382ZM21 -291L83 -261L116 -96L45 -94Q19 -148 -31 -131L1 -181Z',shade)+
l('M-93 -351Q-55 -283 -76 -247M-96 -301L-78 -280M-151 -272L-160 -282M-138 -271L-143 -282',etch,3)+
b('M-103 -350Q-96 -382 -48 -387Q-29 -324 75 -300L79 -260Q-63 -273 -103 -350Z',I)+p('M-90 -364Q-44 -291 72 -281L76 -264Q-47 -276 -90 -364',shade)+l('M-70 -374Q-28 -308 64 -295M-85 -358Q-56 -312 -3 -296',etch,2.6)+
l('M-41 -369Q10 -321 52 -377Q31 -365 14 -365M42 -356L20 -330M-87 -106Q-78 -179 -55 -229M-62 -104L-34 -198L-37 -156M-11 -232L-20 -144M15 -223L28 -156M49 -213Q68 -162 75 -102M78 -207L98 -107',etch,3)+
b('M-110 -126Q-76 -117 -40 -123Q-2 -143 34 -124Q79 -117 110 -126L118 -94Q70 -84 26 -95Q-9 -102 -41 -93Q-80 -85 -117 -93Z',I,3.8)+l('M-111 -111Q-77 -103 -36 -111Q-5 -120 30 -113Q85 -103 110 -111',G,6)+b('M-79 -256Q5 -241 88 -255L92 -231Q7 -217 -81 -232Z','#c97650')+l('M-75 -250Q-2 -237 85 -249M-76 -237Q3 -225 86 -236',G,3)+m(emblem(1,21),5,-239)+m(emblem(1,19),-74,-355)+
// Relaxed fingers and folded thumb, with wrist hidden under the bronze cuff
b('M111 -235Q110 -224 103 -215L97 -194Q98 -187 104 -190L111 -202L109 -173Q112 -165 118 -171Q122 -159 128 -169Q136 -164 137 -176Q143 -172 145 -183L148 -211L140 -239Z',marble,4.2)+
p('M133 -224Q144 -204 132 -170L136 -178L143 -181L146 -210L140 -225Z',shade)+
l('M118 -171L121 -198M128 -169L130 -197M137 -176L139 -198M111 -202L115 -211',K,2.4)+
b('M106 -245Q126 -241 143 -250L146 -231Q126 -221 108 -226Z','#c97c54',3.4)+l('M109 -239Q127 -235 141 -243',G,4)+
b('M-223 -301Q-171 -310 -121 -302Q-135 -273 -201 -284Z',I)+o(-172,-302,51,6,G)+e(-172,-302,39,3,L)+fx('schale',e(-172,-307,33,7,L,.56)+m(spark,-172,-326,1.2)+star(-192,-314,7,H)+star(-151,-321,9,W))+m(face,0,-391)
const chair=b('M-16 -23L-19 -66Q-20 -81 0 -81Q18 -81 18 -67L16 -23Z',I,3.8)+b('M-13 -32L-14 -65Q-13 -76 0 -75Q13 -75 13 -64L12 -32Z',S,2)+b('M-16 -26L-14 -12L-7 -12L-6 -26M7 -25L8 -12L15 -12L16 -26',I,3)+b('M-16 -35L16 -35L22 -26L21 -19L-21 -19L-22 -26Z',H,3)+l('M-20 -26L20 -26',etch,3)+both(b('M14 -27L13 -42L20 -42L21 -27Z',G,2.4))
const council=rep(5,i=>m(chair+b('M-12 -29L-12 -46Q0 -61 12 -46L13 -29Z',['#70bdb2','#cd7756','#9dc6d5','#ae98bf','#e4ac43'][i],2.7)+o(0,-58,9,10,H)+m(marks[i],0,-39,.54),-139+i*47,0))+m(chair,140,3,1.19)+both(b('M78 -21L80 5L93 5L95 -21Z',I,3))+b('M-171 -32Q-50 -40 165 -32L180 -23L179 -13L-177 -13L-179 -23Z',I)+l('M-176 -23Q-32 -19 177 -23',S,4)+rep(6,i=>o(i===5?139:i*47-139,-28,12,3,i===5?H:G,1.5))
const massif=b('M564 419C608 298 723 288 779 181C809 123 864 180 923 100Q1051 -72 1177 64C1242 135 1281 71 1331 164C1403 302 1451 192 1556 392Q1317 516 1105 476Q790 536 564 419Z','#e7dfee',4.2)+
p('M1060 22C1189 9 1188 127 1272 115C1336 107 1332 247 1436 278Q1506 296 1552 391Q1392 446 1245 453Q1250 344 1151 229Z','#bbaec9')+
p('M564 417Q740 307 787 190Q779 302 722 364Q856 327 886 265L828 425Z','#d4c9e0')+
p('M811 162C870 166 918 109 945 82Q901 164 870 186Q896 179 920 153Q870 236 778 269Z','#f8f2f1')+
l('M1304 203Q1326 285 1399 321M1316 275L1339 314M762 295L730 335M884 211Q855 270 805 297','#a491af',3)+
e(1062,157,211,179,L,.19)+e(1062,157,159,145,L,.32)
// Solid rock continues below the lip of the terrace. The lower flight meets the path at (859,409).
const ascent=rep(12,i=>{
 const x=922-5.3*i,y=296+8.8*i,w=32+i*2.35
 return m(b('M-'+w+' 0Q0 1 '+w+' 0l-3 10h-'+(w*2+5)+'Z',I,2.5)+l('M-'+(w-2)+' 3L'+(w-7)+' 3',H,3.8)+l('M'+(w-13)+' 2l-4 7',S,3),x,y)
})
const mount=
b('M766 382Q834 308 862 202L1253 202Q1267 295 1356 366Q1279 385 1197 367Q1058 348 936 393Q852 396 766 382Z','#e7d5be',3.4)+
p('M856 287L1267 276Q1299 326 1350 365L1260 351L1236 321L1240 351L1175 328L1121 353L1100 326L1051 368L1041 322L987 332L950 374L972 306L839 316Z','#bca694')+
l('M1001 307L974 346L953 353M1177 305L1205 338M1260 316L1286 343M813 356L849 318',etch,3.2)+
b('M843 281L865 193Q1045 186 1253 192L1279 281Z','#decaab')+
b('M860 202Q1060 198 1257 202L1260 217Q1037 213 858 218Z',I,3)+


b('M843 281L876 256L1249 256L1279 281L1275 301Q1071 307 846 300Z',I)+l('M850 283Q1025 290 1272 283',etch,3)+
m(wings,972,147,.95)+m(rightWing,1150,147,.95)+m(temple,1061,207,.76)+m(beam,1061,206,.85)+fx('strahlen',p('M1056 176L1040 134L1061 166L1064 120L1069 165L1095 143L1073 176L1104 181L1070 185L1085 206L1061 193L1036 206L1050 184L1018 180Z',L,.71)+star(1061,179,25,H))+m(stair,1061,245,.65)+
at(pillar,[[887,213,.92],[1235,212,.92]])+
m(council,1061,286)+m(emblem(5,14),1061,291)+at(spark,[[1002,61,.87],[1157,94,.85],[939,123,.7],[1198,62,.6]])+
fx('wolkenWest',at(cloud,[[808,365,.51],[985,370,.51]]))+
fx('wolkenOst',at(cloud,[[1200,376,.67],[1355,383,.55],[1435,381,.34]]))+
ascent+m(torch,799,398)+m(torch,937,396)
const ridge=b('M-214 0C-175 -96 -137 -80 -99 -154C-70 -211 -39 -171 -4 -221C62 -317 94 -165 128 -148C185 -121 174 -58 233 -6Q34 32 -214 0Z','#d5c7ba',3.6)+p('M34 -250Q75 -248 113 -163C164 -120 173 -89 188 -65L229 -7Q156 7 69 6Q112 -77 67 -159Q87 -141 93 -111Q83 -194 34 -250','#ad9f98')+p('M-187 -24Q-163 -72 -113 -111Q-86 -182 -54 -174Q-99 -136 -85 -117Q-103 -118 -122 -68Z','#ede0ca')
// Orogas lies facing the sky. The ridge makes one continuous brow, nose, lips and chin.
const profile=b('M401 481Q431 388 493 374C497 306 545 275 600 283Q636 285 653 317C662 332 697 300 708 300Q724 301 715 333Q710 342 729 345Q746 347 743 360Q757 362 753 373C751 388 785 378 792 404Q802 440 838 476Q631 516 401 481Z','#dbc59e',4)+
p('M426 462Q496 405 569 419Q610 433 681 391Q712 419 749 378Q757 396 775 395L812 469L507 479Z','#baa37f')+
p('M499 375Q507 289 584 285Q623 284 644 310Q601 293 555 321L565 311Q527 323 499 375M665 325Q697 309 708 303Q719 304 713 312Z','#f8e6bb')+
l('M567 338Q596 309 631 326M598 366Q626 385 655 352M607 370L597 373M684 342Q697 349 707 338M710 365Q720 373 742 360','#604832',4.5)+
l('M719 378L735 375M593 389Q609 394 620 389','#aa8a6c',3)+
b('M661 445Q687 387 718 399Q742 391 756 382Q800 379 822 429Q841 462 861 476L679 478Z','#88975c',3)+
at(olive,[[715,419,.5],[749,409,.52],[775,416,.58],[796,433,.58],[694,436,.5],[728,446,.71],[760,441,.74],[783,458,.61],[812,464,.68],[690,468,.6],[747,471,.7],[520,365,.65],[551,329,.55],[574,315,.44],[486,399,.69]]) 
const sleep=fx('orogas',profile)+b('M388 491Q433 442 485 447Q568 392 637 446Q680 469 747 439Q813 423 891 494Q638 531 388 491Z','#aab875',3.3)+p('M395 490Q466 459 508 466Q572 420 647 456Q597 412 540 430Q465 458 441 450Z','#d6da8a')
const coast=[[330,676],[405,558],[380,449],[469,327],[548,269],[645,183],[813,151],[928,100],[1133,98],[1271,130],[1440,136],[1579,164],[1741,142],[1894,230],[1962,321],[2072,437],[2055,505],[2115,606],[2058,705],[1973,750],[1869,814],[1760,804],[1648,894],[1462,940],[1285,935],[1160,966],[1010,951],[901,966],[759,930],[641,931],[514,877],[415,857],[375,780]]
const lake=[[1240,573],[1336,510],[1456,539],[1532,493],[1598,560],[1569,629],[1653,700],[1585,777],[1488,821],[1368,818],[1267,779],[1227,685]]
let land=smooth(coast,true),sea=smooth(lake,true)
let base=part('chart-sea').replaceAll('#83afa6','#84c2c6').replaceAll('#a7c7ad','#9cced0').replaceAll('#73a69d','#77b6bf')+rep(3,i=>fx('wellen',part('chart-wave-'+i),i))
base+=l(land,'#bcf0da',100,.32)+l(land,'#cff5e2',60,.54)+l(land,'#fff6dc',32,.9)+fx('brandung',l(smooth(coast.map(([x,y])=>[1200+(x-1200)*1.022,500+(y-500)*1.05]),true),H,4,.86).replace('<path ','<path stroke-dasharray="83 24 11 68 142 44 14 29" '))+
fx('saum',l(smooth(coast.map(([x,y])=>[1200+(x-1200)*1.033,500+(y-500)*1.066]),true),'#f5fff9',5,.7).replace('<path ','<path stroke-dasharray="28 65 6 19 107 86" stroke-dashoffset="95" '))+
m(b(land,'#ac8169',4),0,11)+b(land,'#e2cc88',4)
function slice(i,j,end,c){let cmds=land.slice(0,-1).split('C');return p('M'+coast[i].join(' ')+'C'+cmds.slice(i+1,j+1).join('C')+end+'Z',c)}
base+=slice(1,21,'Q1646 757 1549 804Q1260 870 1080 728C851 568 618 644 405 558','#bdc779')+
slice(3,19,'C1748 757 1825 454 1477 479Q1127 446 954 531Q541 582 469 327','#93b381')+
slice(5,16,'Q1870 411 1580 434Q1342 496 1222 438Q943 410 645 183','#c3b4be')+
slice(14,20,'C1769 754 1689 719 1720 562Q1758 410 1962 321','#94b6a1')+
slice(21,25,'Q1109 861 1270 793Q1475 799 1553 729Q1661 700 1760 804','#e9d8a6')+
slice(28,32,'Q360 620 542 597C764 564 904 740 759 930','#f4d38b')+l(land,K,4.4)
const route=[A[0],[693,803],[779,854],A[1],[1043,878],[1076,819],[1113,814],[1136,881],[1253,899],[1360,861],A[2],[1556,872],[1656,834],[1701,777],[1810,738],A[3],[1732,652],[1650,603],[1653,530],[1717,463],[1736,398],A[4],[1563,379],[1485,431],[1344,444],[1154,413],[995,401],A[5]]
base+=at(dune,[[470,672,.76],[655,643,1.22],[740,739,.93],[458,802,.6],[588,866,.93],[748,900,.51],[829,737,.62]])
base+=l(sea,'#f8e4ae',26)+b(sea,'#97e4ce',3.8)+p(smooth(lake.map(([x,y])=>[1440+(x-1440)*.91,660+(y-660)*.85]),true),'#59c9bf')+p(blob(1440,667,129,76,15,.13),'#3ba9a6')
const track=smooth(route),lc=sample(coast,true),ll=sample(lake,true),rt=sample(route)
for(let i=0;i<870;i++){
 let x=rr(280,2150),y=rr(100,975),water=inside(ll,x,y),island=inside(lc,x,y)
 if(!island&&!water)continue
 if(water){if(distPoly(ll,x,y)>32&&i%3)continue;base+=l('M'+f(x)+' '+f(y)+'q9 -3 19 0t16 0',W,rr(1.7,3),.65);continue}
 if(distPoly(lc,x,y)<19||distPoly(rt,x,y)<25)continue
 let color=y>600&&x<1160?'#ab532c':y<381&&x>1420?'#493354':'#35635a'
 base+=i%6?e(x,y,rr(1,6),rr(1,2.7),i%3?color:H,.29):p('M'+f(x)+' '+f(y)+'l-5 -8l7 5l4 -8l-1 9l8 -3l-6 6Z',color,.6)
}
const roadway=l(track,'#b28b61',32)+l(track,'#e7bd80',27)+l(track,'#ffebba',21)+rep(rt.length,i=>{let [x,y]=rt[i];return e(x+rr(-8,8),y+rr(-8,8),rr(1,4),rr(.8,2),'#c59055',.56)})
base+=at(isle,[[197,468,.89],[299,235,.73],[2211,385,1.04],[1975,907,.86],[277,865,.57]])+at(pillar,[[180,463,.58],[212,469,.28],[2214,378,.75],[1975,904,.43]])+m(face,299,233,.39)+at(prop('palme',0,0,1),[[269,864,.53],[463,781,.81],[439,788,.51],[717,752,.86],[742,758,.53],[536,868,.44],[1857,791,.5],[1815,792,.37],[688,599,.47]])
base+=at(ridge,[[686,358,1.05],[842,319,.89],[1804,348,.89],[1630,335,1.09],[1471,329,.82]])+m(ridge.replaceAll('#d5c7ba','#a9c5ad').replaceAll('#ad9f98','#89a598').replaceAll('#ede0ca','#d4e0bd'),1910,537,.73)
base+=at(cypress,[[453,443,.72],[498,386,.74],[525,356,.55],[545,346,.39],[756,434,.75],[1933,444,.72],[1955,443,1],[1970,458,.61],[2023,616,.8],[1798,494,.56],[1941,724,.94],[1924,728,.65],[1958,678,.72],[1714,706,.51],[1596,446,.4],[1576,443,.49],[798,786,.54],[773,775,.74]])+massif+m(sleep,88,70,.822)+
at(olive,[[461,459,.66],[849,806,.65],[822,801,.42],[775,774,.53],[851,580,.54],[826,580,.35],[1631,767,.61],[1664,760,.42]])+
forest(1984,591,46,87,12,.73)+forest(1871,438,53,28,8,.66)+at(mist,[[1937,475,.94],[1811,546,.7],[1951,653,.78],[647,469,.63]])+
[[[450,221],[480,207,.7],[501,224,.54]],[[1880,153],[1908,141,.65]],[[765,543,.78],[789,529,.56]],[[1428,555,.74],[1452,548,.48]]].map((flock,i)=>fx('flug',series('fluegel',bird,flock),i)).join('')+
at(relief,[[833,611,.54],[778,600,.73],[1664,701,.56],[878,790,.61],[1276,857,.63],[1304,851,.41],[1564,830,.39],[1759,417,.59],[1819,386,.41],[432,730,.37],[1233,507,.54]])+
at(pillar,[[931,740,.94],[893,742,.46],[1290,748,.82],[1589,706,.52],[1611,705,.86],[1527,585,.65],[1499,586,.38]])+
at(surf,[[1282,747,.72],[1600,708,.68],[1515,587,.78]])+
[[737,807],[791,887],[1061,860],[1123,843],[1197,879],[1558,845],[1680,772],[1692,621],[1630,530],[1689,466],[1577,406],[1478,410],[1347,423]].map((a,i)=>m(torch.replace('data-i="0"','data-i="'+i+'"'),...a)).join('')+roadway+
b('M1254 503Q1290 451 1348 471Q1393 488 1437 474Q1502 443 1557 450Q1608 452 1622 502Q1576 477 1531 491Q1465 533 1390 507Q1331 486 1254 503Z','#a3b87c',2.4)+p('M1256 503Q1320 484 1390 505Q1456 530 1532 488Q1581 475 1624 503Q1613 498 1596 494Q1532 477 1491 522Q1432 546 1389 514Q1308 482 1256 503','#cbd183')+p('M1268 491Q1294 457 1347 473Q1394 491 1439 474Q1502 445 1558 452Q1510 452 1458 478Q1394 504 1340 478Q1305 465 1268 491','#d8df9b')+o(1331,482,33,6,T,2)+o(1562,468,29,5,T,2)+m(fall(0),1330,482,.61)+m(fall(1),1563,468,.52)+at(surf,[[1327,481,.45],[1562,468,.41]])+m(part('chart-f-fregatte'),1295,612,.69)+fx('fahrt',fx('schaukeln',m(part('chart-f-kutter'),1994,816,.81),1))+fx('fahrt',fx('schaukeln',m(part('chart-f-kutter'),257,731,.75),2),1)+
l('M1518 151L1567 117L1617 136L1712 81L1765 108',W,1.8,.85)+at(spark,[[1518,151,.62],[1567,117,.61],[1617,136,.52],[1712,81,.92],[1765,108,.76],[1561,726,.69],[1344,674,.58],[1506,628,.72]])
// A broken votive portrait lies in the long grass.
const relic=shadow(11,1,71,9)+b('M-34 -3Q-59 -15 -44 -47Q-37 -65 -12 -61L35 -51Q50 -46 53 -23L35 -1Z',I)+p('M-32 -4Q-4 -9 14 -19L49 -26L34 -3Z',S)+b('M-31 -1Q-61 -3 -59 -20Q-69 -38 -57 -48Q-54 -69 -37 -65Q-18 -76 -4 -60Z',I)+l('M-48 -5Q-59 -15 -45 -24Q-61 -35 -42 -43Q-46 -54 -29 -58',etch,3)+b('M-31 -3L-13 -65L-3 -63L-21 -2Z',G,2.7)+o(-11,-17,6,9,G)+o(-4,-43,6,9,G)+star(-4,-43,10,W)+l('M9 -45L21 -30L15 -24M30 -34Q33 -23 26 -18',K,3.8)+m(relief,53,0,.62)+m(relief,84,1,.33)
const grass=l('M-5 0Q-5 -7 -10 -10M0 0L2 -15M6 0Q6 -8 12 -9','#748246',2.5)+e(1,-15,2.2,2,W)
base+=at(grass,[[470,522,.8],[510,538,.5],[735,545,.85],[794,567,.68],[862,606,.63],[896,661,.79],[1240,549,.6],[1725,751,.74],[1738,768,.43],[1841,769,.71],[1680,693,.82],[912,803,.69],[815,727,.76],[1884,731,.7],[1955,703,.43],[1150,932,.55],[1288,831,.69],[1348,919,.68],[978,837,.69]])+at(surf,[[1370,594,.53],[1425,574,.27],[1330,644,.56],[1261,675,.42],[1571,615,.43],[1602,741,.51],[1482,714,.54],[1456,680,.26]])+m(relic,811,706,.79)
base+=series('glitzern',spark,[[1264,646,.86],[1344,586,.72],[1413,553,.68],[1558,617,.9],[1444,693,.82],[1551,771,.77],[1383,787,.57],[1324,727,.63]])
const local=[
m(hand,-12,-67,.99)+m(camp,3,-49,.84)+m(tent,58,-62,.96)+m(torch,83,-56)+fx('lichtkern',fx('puls',e(-10,-323,38,38,L,.36)+m(sun,-10,-323,.95))).replace('<g ','<g id="lichtkern" ')+at(spark,[[34,-321,.72],[-46,-333,.67],[-23,-272,.77]]),
m(giant,194,-54)+m(camp,20,-62,.63)+m(tent,212,-107,.54),
p('M-103 -93L-100 -57L-84 -51L-82 -90M83 -93L84 -56L96 -59L98 -93M-65 -90L-63 -56L-46 -54L-45 -93M46 -90L45 -57L59 -55L66 -94M-108 -57L-3 -40L108 -58Z',W,.62)+m(ruin,0,-94,.92)+m(stair,0,-28,1.04)+m(surf,79,-67,.38)+m(surf,-91,-67,.58)+fx('barke',fx('schaukeln',m(part('chart-f-kutter'),139,-124,.45),3))+m(emblem(2,15),-7,-248)+at(surf,[[-106,-79,.73],[97,-75,.61]]),
m(pool,0,-80,1.1)+m(camp,99,-48,.78)+m(mist,-8,-57,.61),
m(amph,0,-81,.94)+m(torch,62,-55)+m(tent,84,-50,.86)+m(emblem(4,14),0,-69),
m(mount,-859,-424)]
const order=[5,0,1,2,3,4]
const places=local.map((s,i)=>m(s,...A[i]))
const group=(id,s)=>'<g id="'+id+'" data-part="'+id+'">'+s+'</g>'
const ship=m(part('chart-f-fregatte'),1295,612,.69)
base=base.replace(ship,group('segler',fx('segler',fx('schaukeln',ship))))
save('insel-grund',svg(base))
ids.forEach((id,i)=>save('orte/'+id,svg(local[i],i===5?'-325 -445 1040 560':i===1?'-220 -620 620 690':'-210 -410 420 476')))
async function png(file,s,w,h){await sharp(Buffer.from(s),{unlimited:true}).resize(w,h,{fit:'fill'}).png().toFile(file+'.png')}

// Round 3 cloud field. Stagger two smaller banks across the guardian.
const fog=inner(read(E+'weltkarte/nebel-ice.svg')).replaceAll('#c3d0db','#a1b5c7').replaceAll('#e1ebf3','#d5dfe6').replaceAll('#f4f8fb','#fff4d8').replaceAll('#2b1a10','#60637a')
const bank=m(fog,-860,-300)
const clouds=[[1704,325,1.42],[1512,404,1.09],[1893,395,1.13],[1737,451,1.09],[1375,493,.81],[1822,558,1.13],[1838,600,1.45],[1666,628,.95],[1935,689,1.03],[1780,736,1.13],[1615,795,.84],[1404,803,1.54],[1228,886,1.04],[1491,901,.91],[1098,427,1.01],[943,707,1],[1126,749,1.4],[933,846,1.09],[1062,909,.99],[843,899,.81],[1460,691,1.08]].map((a,i)=>{
 const layer=fx('nebel',m(bank,...a),i)
 return i===14?layer+fx('nebel',m(bank,1180,581,1.12),7):layer
}).join('')
save('insel-nebel',svg(clouds))
let devices=[[1280,800,16,52,6],[1920,1080,20,60,8],[2560,1440,26,68,10],[844,390,4,44,4],[667,375,4,44,4]]
const {animationen,reducedMotion,ablauf}=JSON.parse(read('insel-motion.json'))
const motion={viewBox:[0,-100,2400,1200],sicher:[400,0,2000,1000],geraete:devices,route:track,ebenen:order.map(i=>ids[i]),orte:ids.map((id,i)=>({id,name:names[i],x:A[i][0],y:A[i][1],datei:'orte/'+id+'.svg'})),animationen,reducedMotion,ablauf}
write('insel-motion.json',JSON.stringify(motion,null,2)+'\n')
const text=(x,y,n,size,c=K,weight=800)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" font-family="Arial, sans-serif" font-weight="'+weight+'" text-anchor="middle">'+n+'</text>'
function flag(name,i){
 const raw=fig(name),start=raw.indexOf('<path d="M2 -'),end=raw.indexOf('<circle cx="0"')
 if(start<0||end<=start)throw Error(name)
 return raw.slice(0,start)+fx('fahne',raw.slice(start,end),i)+raw.slice(end)
}
function markers(early,small){
 return A.map(([x,y],i)=>{
 let locked=early&&i>0,w=(small?1.39:1)*[188,221,238,148,111,161][i],h=small?54:38
 return '<g transform="translate('+x+' '+y+')">'+m(flag(locked?'marker-unerreicht':i?'marker-sammeln':'marker-ziel',i),-w/2-9,5,small?1.09:.93)+shadow(3,7,w*.53,h*.49)+b('M-'+w/2+' -'+h/2+'q'+w/2+' -3 '+w+' 0l-4 '+h+'q-'+w/2+' 4 -'+(w-8)+' 0Z',locked?'#524658':i?'#ffedbd':G,4)+(small?'<g transform="scale(.74 1)">'+text(0,13.3,names[i],39,locked?W:K)+'</g>':text(0,7.6,names[i],21.5,locked?W:K))+'</g>'
 }).join('')
}
function framed(w,h,r){if(r===4)return '<rect x="2" y="2" width="'+(w-4)+'" height="'+(h-4)+'" fill="none" stroke="'+K+'" stroke-width="4"/>'
 let d=r/22,a=56*d,raw=fig('rahmen-akt3'),tile=(x,y,ww,hh,v)=>'<svg x="'+x+'" y="'+y+'" width="'+ww+'" height="'+hh+'" viewBox="'+v+'" preserveAspectRatio="none" overflow="hidden">'+raw+'</svg>'
 const edge=(z,t)=>{let n=Math.round((z-2*a)/40/d),len=(z-2*a)/n;return rep(n,i=>t?tile(a+len*i,0,len+.5,r,'70 0 40 22'):tile(0,a+len*i,r,len+.5,'0 70 22 40'))}
 let top=edge(w,true),side=edge(h,false),corner=tile(0,0,a,a,'0 0 56 56')
 return top+side+corner+'<g transform="translate('+w+' 0) scale(-1 1)">'+corner+side+'</g><g transform="translate(0 '+h+') scale(1 -1)">'+corner+top+'</g><g transform="translate('+w+' '+h+') scale(-1 -1)">'+corner+'</g>'
}

save('insel-scene',svg(base+order.map(i=>group(ids[i],places[i])).join('')))
const landscape=base+order.map(i=>'<g transform="translate('+A[i].join(' ')+')">'+local[i]+'</g>').join('')
function scene(early,small){return landscape+(early?group('schleier',clouds):'')+markers(early,small)}
for(let early of [false,true]){
 let k=early?'anfang':'entdeckt'
 save('insel-'+k,svg(scene(early,false)))
 for(let [w,h,r,bar,gap] of devices.slice(0,4)){
 if(early&&w!==1280&&w!==844)continue
 let rh=h-bar-gap-2*r,rw=w-2*r,s=Math.max(Math.min(rw/1600,rh/1000),rw/2400,rh/1200),sh=h-bar-gap,y=h-bar/2
 let ui=rect(0,sh,w,bar+gap,K)+rect(0,sh+gap,w,bar,'#7a4520')+text(w/2,y+bar*.15,'AKT III   ·   DIE ALTE WELT',bar*.41,W)+text(w*.14,y+bar*.12,'‹   Welten',bar*.34,W)+text(w*.86,y+bar*.12,early?'Anfang':'Entdeckt',bar*.34,'#ffe27a')
 let result=svg('<g transform="translate('+w/2+' '+sh/2+') scale('+s+') translate(-1200 -500)">'+scene(early,w<1000)+'</g>'+framed(w,sh,r)+ui,'0 0 '+w+' '+h)
 await png('png/'+k+'-'+w+'x'+h,result,w,h)
 }
}
const source=read('../alte-welt/src/figures.js').split('const TOWER_SVG = {')[1].split('l2:')[0]
const tower=[...source.matchAll(/`([^`]+)`/g)].map(t=>t[1]).join('').replaceAll('url(#s1-stone)','#c7b293').replaceAll('url(#s1-wood)','#a4672f')
const set=[['Säule',pillar,169,452],['Bogenportal',gate,486,452],['Kuppel',dome,861,452],['Schriftstein',stone,1187,452],['Sonnengiebel',roof,230,1055],['Riesentreppe',stair,586,1055],['Wächter',giant,1050,1055]]
let kit=rect(0,0,1440,1210,'#ffefcc')+p('M0 0H1440V126Q770 141 0 124Z',B)+text(720,61,'DIE ALTE WELT',42,W)+text(720,102,'AKT III    ·    BAUKASTEN    /    07 FORMEN',20,G)+at(spark,[[435,55,1.54],[1000,55,1.54]])+l('M62 457Q756 466 1379 457M62 1061Q740 1067 1379 1061','#bb8963',3)
for(let [i,[name,shape,x,y]] of set.entries()){
 let tx=x+[80,142,146,84,187,154,207][i]
 kit+=e(x,y, [54,118,123,49,185,123,163][i],12,S,.22)+group('teil-'+(i+1),m(shape,x,y,.97))+m(tower,tx-12,y-30,.36)+text(x,y+53,name,26)
}
kit+=text(720,1168,'Gleicher Maßstab   ·   Pfeilturm Stufe 1 zum Vergleich',21,V)+l('M110 1165L405 1165M1035 1165L1330 1165',S,2)
save('baukasten',svg(kit,'0 0 1440 1210'))
await png('png/baukasten',svg(kit,'0 0 1440 1210'),1440,1210)
const html=`<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Die Alte Welt · Akt III</title>
<style>*{box-sizing:border-box}body{margin:0;background:#2b1a10;color:#fff3d2;font:bold 16px Arial;overflow:hidden}main{overflow:hidden;position:relative}#welt{position:absolute;inset:0;width:100%;height:100%}#kit{width:100%;height:100%;object-fit:contain}nav{display:flex;align-items:center;justify-content:center;gap:12px;background:#7a4520}b{margin-right:4vw}button{color:inherit;background:#593420;border:2px solid #2b1a10;font:inherit;border-radius:8px;min-height:44px;padding:0 16px;cursor:pointer}button[aria-pressed=true]{color:#2b1a10;background:#f2c14e}button:focus-visible{outline:3px solid #fff3d2}@media(max-height:500px){nav{gap:4px}button{padding:0 10px;font-size:14px}}@media(max-width:600px){b{display:none}}</style>
<main><svg id="welt" xmlns="http://www.w3.org/2000/svg"><g id="karte"><g id="grund">${base}</g><g id="orte">${landscape.slice(base.length)}</g><g id="schleier">${clouds}</g><g id="namen"></g></g><g id="rand"></g></svg><img hidden id="kit" alt="Baukasten" src="baukasten.svg"></main>
<nav><b>AKT III · DIE ALTE WELT</b><button>Anfang</button><button>Entdeckt</button><button>Baukasten</button></nav>
<script>
const data=${JSON.stringify(motion)}, labels=${JSON.stringify([markers(true,true),markers(false,true),markers(true,false),markers(false,false)])},frames=${JSON.stringify(devices.map(([w,h,r,b,g])=>framed(w,h-b-g,r)))};
const $=id=>document.getElementById(id),buttons=[...document.querySelectorAll('button')];let state=1;
function render(i=state){
state=i;const w=innerWidth,h=innerHeight,j=h<=500?(w<=700?4:3):w>=2200?2:w>=1600?1:0,[ww,hh,r,b,g]=data.geraete[j],rh=h-b-g-2*r,rw=w-2*r,s=Math.max(Math.min(rw/1600,rh/1000),rw/2400,rh/1200);
document.querySelector('main').style.height=h-b-g+'px';Object.assign(document.querySelector('nav').style,{height:b+'px',marginTop:g+'px'});
$('welt').style.display=i===2?'none':'block';$('kit').hidden=i!==2;
$('karte').setAttribute('transform','translate('+w/2+' '+(h-b-g)/2+') scale('+s+') translate(-1200 -500)');
$('schleier').style.display=i?'none':'block';$('namen').innerHTML=labels[(w<1000?0:2)+Math.min(i,1)];
$('rand').innerHTML=frames[j];$('rand').setAttribute('transform','scale('+w/ww+' '+(h-b-g)/(hh-b-g)+')');
buttons.forEach((v,n)=>v.setAttribute('aria-pressed',String(n===i)))}
buttons.forEach((v,i)=>v.onclick=()=>render(i));onresize=()=>render();render();
// CSS selectors survive a change of state, device or SVG subtree.
const style=document.createElement('style');document.head.appendChild(style)
function applyMotion(config){
 const rules=config.animationen.map(({id,ms,origin,easing,frames,delays})=>{
 const selector='#karte [data-fx="'+id+'"]'
 const keys=Object.entries(frames).map(([time,css])=>time+'%{'+css+'}').join('')
 return '@keyframes welt_'+id+'{'+keys+'}'+selector+'{transform-box:fill-box;transform-origin:'+origin+';animation:welt_'+id+' '+ms+'ms '+easing+' infinite}'+delays.map((v,i)=>selector+'[data-i="'+i+'"]{animation-delay:'+v+'ms}').join('')
 }).join('')
 style.textContent='@media (prefers-reduced-motion:no-preference){'+rules+'}'
}
applyMotion(data)
if(location.protocol!=='file:'){
 fetch('insel-motion.json',{cache:'no-store'}).then(r=>r.json()).then(applyMotion).catch(()=>{})
}
</script></html>`
write('index.html',html)
new Function(html.split('<script>')[1].split('</script>')[0])
