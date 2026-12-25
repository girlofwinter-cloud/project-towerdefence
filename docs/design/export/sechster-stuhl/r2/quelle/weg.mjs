import { tc, rng, f1 } from './lib.mjs';
import { WP, pathTiles } from './geo.mjs';
export function centerline(){
  const P=WP.map(([c,r])=>tc(c,r)); P[0]=[-345,P[0][1]];
  const R=34,out=[];
  for(let i=1;i<P.length-1;i++){const a=P[i-1],b=P[i],c=P[i+1];const l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]);const u1=[(b[0]-a[0])/l1,(b[1]-a[1])/l1],u2=[(c[0]-b[0])/l2,(c[1]-b[1])/l2];const r1=Math.min(R,l1/2),r2=Math.min(R,l2/2);const p1=[b[0]-u1[0]*r1,b[1]-u1[1]*r1],p2=[b[0]+u2[0]*r2,b[1]+u2[1]*r2];for(let t=0;t<=1.001;t+=.1)out.push([(1-t)**2*p1[0]+2*(1-t)*t*b[0]+t*t*p2[0],(1-t)**2*p1[1]+2*(1-t)*t*b[1]+t*t*p2[1]]);}
  const poly=[P[0],...out,P[P.length-1]],res=[poly[0]];
  for(let i=1;i<poly.length;i++){const[x0,y0]=poly[i-1],[x1,y1]=poly[i],L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(L/5));for(let k=1;k<=n;k++)res.push([x0+(x1-x0)*k/n,y0+(y1-y0)*k/n]);}
  return res;
}
const noise=(seed,f)=>{const r=rng(seed);const ph=[r()*6.28,r()*6.28,r()*6.28];return s=>Math.sin(s*f+ph[0])*.5+Math.sin(s*f*2.3+ph[1])*.3+Math.sin(s*f*5.1+ph[2])*.2;};
export function pathData(){
  const cl=centerline(),n=cl.length;
  const nrm=cl.map((p,i)=>{const a=cl[Math.max(0,i-1)],b=cl[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;return[-dy/L,dx/L];});
  let s=0;const arc=cl.map((p,i)=>{if(i)s+=Math.hypot(p[0]-cl[i-1][0],p[1]-cl[i-1][1]);return s;});
  const nL=noise(11,.045),nR=noise(29,.05),nM=noise(7,.11),nM2=noise(41,.09);
  const poly=(extra,ka=0,kb=0,step=1)=>{const L=[],Rr=[];for(let i=0;i<n;i+=(i+step>=n&&i<n-1?n-1-i:step)){const w=16.5+extra,a=w+2.2*nL(arc[i])+ka*nM(arc[i]),b=w+2.2*nR(arc[i])+kb*nM2(arc[i]);L.push([cl[i][0]+nrm[i][0]*a,cl[i][1]+nrm[i][1]*a]);Rr.push([cl[i][0]-nrm[i][0]*b,cl[i][1]-nrm[i][1]*b]);}return'M'+[...L,...Rr.reverse()].map(p=>`${f1(p[0])} ${f1(p[1])}`).join('L')+'Z';};
  return{cl,nrm,arc,groove:poly(3.6),edge:poly(.4),earth:poly(-3.2,.7,.7),mid:poly(-8.4,2.4,2.4,2)};
}
export function distToPath(cl,x,y){let m=1e9;for(const p of cl){const d=Math.hypot(p[0]-x,p[1]-y);if(d<m)m=d;}return m;}
