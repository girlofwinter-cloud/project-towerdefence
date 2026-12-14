import { createRequire } from 'node:module';
export const R='/Users/yuki/project-towerdefence';
export const { chromium } = createRequire(R+'/')('playwright');
export const { GRADIENTS, parseFigure } = await import(R+'/src/svg-figure.js');
export function withDefs(svg){
  let d='';
  for (const [id,g] of Object.entries(GRADIENTS)) {
    const stops=g.stops.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('');
    d+= g.type==='linear'?`<linearGradient id="${id}" x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}">${stops}</linearGradient>`
      :`<radialGradient id="${id}" cx="${g.cx}" cy="${g.cy}" r="${g.r}">${stops}</radialGradient>`;
  }
  d+='<linearGradient id="pirate-ghost-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1544"/><stop offset="0.55" stop-color="#0e1236"/><stop offset="1" stop-color="#060a22"/></linearGradient>';
  return svg.replace(/(<svg[^>]*>)/,`$1<defs>${d}</defs>`);
}
let br;
export async function shot(svg,w,h,file,clip){
  br ??= await chromium.launch(); const p=await br.newPage({viewport:{width:w,height:h}});
  await p.setContent(`<style>body{margin:0;background:#000}svg{width:${w}px;height:${h}px;display:block}</style>${withDefs(svg)}`);
  await p.screenshot({path:file, ...(clip?{clip}:{})}); await p.close();
}
export async function done(){ await br?.close(); }
