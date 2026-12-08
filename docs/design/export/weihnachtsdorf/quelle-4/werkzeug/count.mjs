import fs from 'node:fs';
const wps = [[[-1,2],[7,2],[7,5],[12,5],[12,2],[20,2]],[[-1,11],[7,11],[7,8],[12,8],[12,11],[20,11]]];
const path = new Set();
for (const w of wps) for (let i=1;i<w.length;i++){ const [a,b]=[w[i-1],w[i]]; const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])); for(let k=0;k<=n;k++){ const c=a[0]+Math.sign(b[0]-a[0])*k, r=a[1]+Math.sign(b[1]-a[1])*k; if(c>=0&&c<20&&r>=0&&r<14) path.add(c+','+r);} }
const cov = JSON.parse(fs.readFileSync(process.argv[2],'utf8')); const blocked = new Set(); let n=0;
for (const [k,v] of Object.entries(cov)) if (Array.isArray(v)) for (const t of v){ if (path.has(t.join(','))) console.log('AUF WEG', k, t); blocked.add(t.join(',')); }
for (const t of [[3,5],[16,5],[3,8],[16,8]]) blocked.add(t.join(','));
console.log('Wegkacheln', path.size, 'verdeckt+Hindernisse', blocked.size, 'Bauplaetze', 280-path.size-blocked.size);
