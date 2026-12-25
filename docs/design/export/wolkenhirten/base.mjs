import fs from 'fs';
const R='/private/tmp/claude-501/s/470520097575/scratchpad/bau7/';
const {chromium}=await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1580,height:680}});
for(const [n,d] of [['pruefung','pruefung-der-fuenf/r4/pruefung-der-fuenf'],['stuhl','sechster-stuhl/r2/sechster-stuhl'],['orogas','orogas-klopft/r3/orogas-klopft']]){
 const s=fs.readFileSync(R+'docs/design/export/'+d+'-scene.svg','utf8');
 const h=JSON.parse(fs.readFileSync(R+'docs/design/export/'+d.replace(/[^/]+$/,'')+'hindernisse.json'));
 let g=''; for(const gr of h.gruppen) for(const [c,r] of gr.kacheln) g+=`<rect x="${50+c*40}" y="${50+r*40}" width="40" height="40" fill="none" stroke="#e00" stroke-width="1"/>`;
 for(let x=-300;x<=1200;x+=100) g+=`<text x="${x}" y="8" font-size="11">${x}</text><path d="M${x} 0V8" stroke="#000"/>`;
 await p.setContent('<body style="margin:0">'+s.replace('</svg>',g+'</svg>')); await p.screenshot({path:n+'-base.png'});
}
await b.close();
